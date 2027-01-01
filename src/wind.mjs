// Local viewer only. Static shelter and station coordinates are computed once.
// Wind blows along the quay and out over the bay, parallel to the roof flags.
const east = 12 / 13, seaward = 5 / 13

// Follow the reverse wind direction through the hall and the tower. Average
// over a small fan so the boundary of a building's wake is gradual. Heights,
// horizontal coordinates, recovery lengths and tip deflections are in metres.
function prepare(centers) {
  const sites = new Float32Array(4 * centers.length)
  const blocks = [
    [-100.5, 100.5, -22.8, 22.8, 16],
    [-17, 17, -22.8, 22.8, 20],
    [-5.1, 5.1, 11.9, 22.1, 57]
  ]
  for (let i = 0; i < centers.length; i++) {
    const [x, y, z] = centers[i]
    let shade = 0
    for (let ray = -3; ray <= 3; ray++) {
      let blocked = 0
      const a = Math.atan2(seaward, east) + ray * 0.065
      const u = 1 / Math.cos(a), v = 1 / Math.sin(a)
      for (const [left, right, back, front, height] of blocks) {
        const near = Math.max(0, (x - right) * u, (back - z) * v)
        const far = Math.min((x - left) * u, (front - z) * v)
        if (far <= near) continue
        const below = Math.min(1, Math.max(0, (height + 1 - y) / 6))
        const cover = Math.min(1, (far - near) / 6)
        const recovery = Math.exp(-near / (height * 3.7))
        blocked = Math.max(blocked, cover * below * recovery)
      }
      shade += blocked * (4 - Math.abs(ray)) / 16
    }
    sites.set([east * x - seaward * z, seaward * x + east * z, y, 1 - 0.76 * shade], i * 4)
  }
  return sites
}

// Station coordinates are downwind distance, crosswind distance, altitude,
// and exposure. An 8 m/s gust envelope crosses a row of palms. Low frequencies
// model the crown's delayed bend and transverse return. Fast eddies drive the
// cloth and individual leaflets. Absolute time keeps the result seekable.
const field = `
@group(0) @binding(0) var<storage, read> sites: array<vec4f>;
@group(0) @binding(1) var<uniform> clock: vec4f;
@group(0) @binding(2) var<storage, read_write> offsets: array<vec4f>;

@compute @workgroup_size(64)
fn wind(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= arrayLength(&sites)) { return; }
  let p = sites[i];
  let t = clock.x;
  let u = p.x - 8.0 * t - 0.29 * p.z;
  let v = p.y;
  let swell = 0.5 + 0.5 * sin(0.055 * u + 0.032 * v + 0.67 * sin(0.102 * v - 0.26 * t));
  let pressure = 0.59 + 0.41 * swell * swell;
  let leverage = 0.73 + 0.27 * clamp(p.z / 14.0, 0.0, 1.0);
  let load = pressure * leverage * p.w;
  let curl = sin(0.29 * u + 0.18 * v - 0.47 * t);
  let bend = load * (0.33 * sin(0.148 * u + 0.019 * v + 0.48 * curl)
                   + 0.13 * sin(0.238 * u - 0.083 * v - 0.37 * t));
  let sway = load * (0.11 * sin(0.122 * u - 0.133 * v + 0.51 * t)
                   + 0.055 * curl);
  let lift = load * (0.052 * cos(0.238 * u - 0.083 * v - 0.37 * t)
                   + 0.03 * sin(0.453 * u + 0.52 * v));
  let flick = pressure * (0.55 + 0.45 * p.w)
            * (0.69 * sin(1.49 * u + 0.79 * v + 1.28 * curl)
             + 0.31 * sin(2.77 * u - 1.04 * v + 0.31 * p.z));
  offsets[i] = vec4f((12.0 * bend + 5.0 * sway) / 13.0, lift,
                     (12.0 * sway - 5.0 * bend) / 13.0, flick);
}
`

// Same phases as the compute kernel for a continuous handoff on device loss.
function sampleCPU(sites, data, t) {
  const { sin, cos } = Math
  for (let i = 0; i < sites.length; i += 4) {
    const v = sites[i+1], y = sites[i+2], exposure = sites[i+3]
    const u = sites[i] - 8 * t - 0.29 * y
    const swell = 0.5 + 0.5 * sin(0.055*u + 0.032*v + 0.67*sin(0.102*v - 0.26*t))
    const pressure = 0.59 + 0.41*swell*swell
    const leverage = 0.73 + 0.27*Math.min(1, Math.max(0, y/14))
    const load = pressure * leverage * exposure
    const curl = sin(0.29*u + 0.18*v - 0.47*t)
    const bend = load * (0.33*sin(0.148*u + 0.019*v + 0.48*curl)
                       + 0.13*sin(0.238*u - 0.083*v - 0.37*t))
    const sway = load * (0.11*sin(0.122*u - 0.133*v + 0.51*t) + 0.055*curl)
    const lift = load * (0.052*cos(0.238*u - 0.083*v - 0.37*t) + 0.03*sin(0.453*u + 0.52*v))
    const flick = pressure * (0.55 + 0.45*exposure)
                * (0.69*sin(1.49*u + 0.79*v + 1.28*curl) + 0.31*sin(2.77*u - 1.04*v + 0.31*y))
    data[i] = east*bend + seaward*sway
    data[i+1] = lift
    data[i+2] = east*sway - seaward*bend
    data[i+3] = flick
  }
}

/**
 * @param {Array<[number,number,number]>} centers Crown/flag centers in the
 * full-size Y-up waterfront coordinate system, before recipe scaling.
 * @returns A stable, immediately readable [dx,dy,dz,flutter] array per site.
 * A busy GPU retains the last complete sample and drops redundant submissions.
 */
export async function createWind(centers) {
  const sites = prepare(centers)
  const data = new Float32Array(sites.length)
  const seconds = new Float32Array(4)
  let frames = 0, closed = false, busy = false, submit, device
  let latest = 0
  sampleCPU(sites, data, 0)

  // The device is private to this computation. Destruction also cancels an
  // outstanding mapAsync and frees buffers after partial setup failures.
  function release() {
    submit = undefined
    const owned = device
    device = undefined
    owned?.destroy()
  }
  function fallback() {
    if (!device || closed) return
    release()
    sampleCPU(sites, data, latest)
    frames++
  }

  if (sites.length && globalThis.navigator?.gpu) {
    try {
      const adapter = await navigator.gpu.requestAdapter()
      if (adapter) {
        const gpu = device = await adapter.requestDevice({label:'Embarcadero wind'})
        gpu.lost.then(fallback, fallback)
        gpu.addEventListener('uncapturederror', fallback)
        const module = gpu.createShaderModule({label:'Bay wind', code:field})
        const pipeline = await gpu.createComputePipelineAsync({
          layout:'auto', compute:{module, entryPoint:'wind'}
        })
        const usage = GPUBufferUsage, size = data.byteLength
        const source = gpu.createBuffer({size, usage:usage.STORAGE | usage.COPY_DST})
        const timer = gpu.createBuffer({size:16, usage:usage.UNIFORM | usage.COPY_DST})
        const target = gpu.createBuffer({size, usage:usage.STORAGE | usage.COPY_SRC})
        const staging = gpu.createBuffer({size, usage:usage.MAP_READ | usage.COPY_DST})
        gpu.queue.writeBuffer(source, 0, sites)
        const group = gpu.createBindGroup({
          layout:pipeline.getBindGroupLayout(0),
          entries:[source, timer, target].map((buffer,binding) => ({binding,resource:{buffer}}))
        })
        const groups = Math.ceil(sites.length / 256)
        if (device === gpu) submit = async t => {
          busy = true
          try {
            seconds[0] = t
            gpu.queue.writeBuffer(timer, 0, seconds)
            const encoder = gpu.createCommandEncoder()
            const pass = encoder.beginComputePass()
            pass.setPipeline(pipeline)
            pass.setBindGroup(0, group)
            pass.dispatchWorkgroups(groups)
            pass.end()
            encoder.copyBufferToBuffer(target, 0, staging, 0, size)
            gpu.queue.submit([encoder.finish()])
            await staging.mapAsync(GPUMapMode.READ)
            if (!closed && gpu === device) {
              data.set(new Float32Array(staging.getMappedRange()))
              staging.unmap()
              frames++
            }
          } catch {
            fallback()
          } finally {
            busy = false
          }
        }
      }
    } catch {
      release()
    }
  }

  return {
    data,
    update(timeSeconds) {
      if (closed || !Number.isFinite(timeSeconds)) return
      latest = timeSeconds
      if (!submit) {
        sampleCPU(sites, data, latest)
        frames++
      } else if (!busy) {
        void submit(latest)
      }
    },
    dispose() {
      closed = true
      release()
    },
    get frames() { return frames },
    get backend() { return submit ? 'webgpu' : 'cpu' }
  }
}
