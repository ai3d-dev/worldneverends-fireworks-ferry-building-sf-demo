/* WNE Engine browser component distributed with the Ferry Building demo. See runtime/NOTICE.md. */
import * as F from "three";
import { Bone as fs, Box3 as Ce, BufferGeometry as zo, CatmullRomCurve3 as Vo, Color as Ut, DataTexture as zt, DirectionalLight as lo, DoubleSide as us, DynamicDrawUsage as ds, Euler as Ua, Float32BufferAttribute as fo, FloatType as Na, Frustum as hs, Group as ps, HemisphereLight as ms, InstancedBufferAttribute as Ho, InstancedMesh as Oa, Int8BufferAttribute as gs, LinearFilter as So, LinearMipmapLinearFilter as qa, MathUtils as on, Matrix3 as vs, Matrix4 as le, MeshBasicMaterial as ys, Object3D as As, PCFShadowMap as ws, PointLight as Wa, Quaternion as ze, RGBAFormat as Va, RGFormat as xs, Raycaster as bs, RedFormat as Ms, RepeatWrapping as Is, SRGBColorSpace as Cs, ShaderChunk as ko, Sphere as Nt, SphereGeometry as Ko, TorusGeometry as zs, Triangle as Rn, TubeGeometry as Yo, Vector2 as Ss, Vector3 as O, Vector4 as Bo } from "three";
var $o = Object.defineProperty, Ke = (e, t, n) => () => {
  if (n) throw n[0];
  try {
    return e && (t = e(e = 0)), t;
  } catch (o) {
    throw n = [o], o;
  }
}, ks = (e, t) => {
  let n = Object.setPrototypeOf({}, null);
  for (var o in e)
    $o(n, o, {
      get: e[o],
      enumerable: !0
    });
  return t & 1 || $o(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, Cn = /candle[_-]?(?:flame|fire|glow|light)|(?:lamp|flame|fire)[_-]?candle/i, zn = /flame$|^(?:hearth)?fire$/i, Sn = /^(?:wick|candle)$/i, qn = /candle(?:[_-]?(?:body|wax))?\d*$/i, an = /unlit|extinguished|snuffed|flameless|blown[_-]?out|off$/i;
function Ha(e, t, n) {
  if (n > 65536) return [];
  const { index: o, attributes: { position: a } } = e, r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  function s(f) {
    if (!r.has(f)) {
      const u = [
        a.getX(f),
        a.getY(f),
        a.getZ(f)
      ].map((d) => Math.round(d * 1e6)).join(",");
      i.has(u) || i.set(u, f), r.set(f, i.get(u));
    }
    for (; r.get(f) !== f; )
      r.set(f, r.get(r.get(f))), f = r.get(f);
    return f;
  }
  for (let f = t; f < t + n; f += 3) {
    const u = s(o.getX(f));
    r.set(s(o.getX(f + 1)), u), r.set(s(o.getX(f + 2)), u);
  }
  const l = /* @__PURE__ */ new Map(), c = new O();
  for (const f of r.keys()) {
    const u = s(f);
    if (!l.has(u)) {
      if (l.size >= 256) return [];
      l.set(u, {
        vertices: [],
        bounds: new Ce(),
        foot: new Ce()
      });
    }
    const { vertices: d, bounds: h, foot: p } = l.get(u);
    d.push(f), c.fromBufferAttribute(a, f), c.y < h.min.y && p.makeEmpty(), c.y <= h.min.y && p.expandByPoint(c), h.expandByPoint(c);
  }
  return [...l.values()];
}
function Bs(e, t, n) {
  const o = e.x * t[5], a = e.y * t[6], r = e.z * t[7], i = Math.max(o, r);
  return a < 8e-3 || a > 0.36 || i > (n ? 0.22 : 0.18) || Math.min(o, r) < i * 0.58 ? !1 : a <= 6 * i && (a >= 1.38 * i || n && i <= 0.08 && a >= 0.85 * i);
}
function Ds(e, t) {
  const { geometry: n, userData: { objectIndices: o } } = e;
  if (!o?.length || !n.index?.count) return [];
  const a = n.userData.name, r = t.slots?.[a], i = [];
  let s;
  function l(f, u = "") {
    const d = t.materials[f];
    if (!(!d || d[2] === 0 || (typeof d == "string" ? d : d[0]) === "#000000" || an.test(f) || an.test(u))) {
      if (Cn.test(f) || Cn.test(u)) return "candle";
      if (!/^(?:leaf|spark|ember|gem)$/i.test(u)) {
        if (zn.test(f) || zn.test(u)) {
          if (s ??= Object.keys(t.materials).some((h) => /wax$|^candle$|candle[_-]?(?:flame|fire)/i.test(h)), s) return "candle";
          if (Array.isArray(d) && d[1] > 0) return "flame";
        }
        if ((Sn.test(f) || Sn.test(u)) && Array.isArray(d) && d[1] > 0) return "flame";
      }
    }
  }
  const c = r ? n.groups : [{
    materialIndex: 0,
    start: 0,
    count: n.index.count
  }];
  for (const { materialIndex: f, start: u, count: d } of c) {
    const h = r && !an.test(a) && l(r[f]);
    if (r && !h) continue;
    const p = [], m = [];
    for (let w = 0; w < o.length; w++) {
      const C = h || l(t.objects[o[w]][1], a);
      C && (m[w] = C === "candle", p.push(w));
    }
    if (!p.length) continue;
    const g = Ha(n, u, d);
    if (g.length * p.length > 65536) continue;
    let v;
    for (const { vertices: w, bounds: C, foot: b } of g) {
      if (w.length < 4) continue;
      const A = C.getSize(new O()), x = p.filter((I) => Bs(A, t.objects[o[I]], m[I]));
      x.length && (v && (x.length !== v.length || x.some((I, z) => I !== v[z])) || (v = x, i.push({
        slot: f,
        base: b.getCenter(new O()),
        width: Math.max(A.x, A.z),
        height: A.y,
        instances: x,
        vertices: w
      })));
    }
  }
  return i;
}
function* Es(e, t) {
  const { geometry: n, userData: { objectIndices: o } } = e;
  if (!o?.length || !n.index?.count) return;
  const a = n.userData.name, r = t.slots?.[a];
  if (an.test(a) || Cn.test(a) || zn.test(a)) return;
  const i = qn.test(a), s = r ? n.groups : [{
    start: 0,
    count: n.index.count
  }];
  for (const { materialIndex: l, start: c, count: f } of s) {
    if (r && !i && !qn.test(r[l])) continue;
    const u = [];
    for (let h = 0; h < o.length; h++) {
      const p = r ? r[l] : t.objects[o[h]][1];
      if (!qn.test(p) && !(i && (!r || /wax$/i.test(p)))) continue;
      const m = t.materials[p];
      !m || m[2] === 0 || an.test(p) || Cn.test(p) || zn.test(p) || /wick$/i.test(p) || Array.isArray(m) && m[1] > 0 && (Sn.test(p) || Sn.test(a)) || u.push(h);
    }
    if (!u.length) continue;
    const d = Ha(n, c, f);
    if (!(d.length * u.length > 65536))
      for (const { bounds: h, vertices: p } of d) {
        if (p.length < 4) continue;
        const m = h.getSize(new O()), g = h.getCenter(new O());
        g.y = h.max.y;
        for (const v of u) {
          const [, , , , , w, C, b] = t.objects[o[v]], A = Math.max(w * m.x, b * m.z), x = C * m.y;
          A < 8e-3 || A > 0.3 || x < 8e-3 || x > 1 || Math.min(w * m.x, b * m.z) < A * 0.55 || (yield {
            base: g,
            n: v,
            width: A
          });
        }
      }
  }
}
function Ps(e) {
  const t = [], n = [];
  for (let s = -1; s <= 16; s++) {
    const l = s < 0 ? -0.125 : s / 16, c = s <= 0 ? 0.048 : 0.5 * Math.sin(Math.PI * l ** 0.61) ** 0.92 * (1.34 - 0.96 * l);
    for (let f = 0; f < 12; f++) {
      const u = 2 * Math.PI * f / 12;
      if (t.push(Math.cos(u) * c, l, Math.sin(u) * c), s >= 0) {
        const d = (s + 1) * 12 + f, h = (s + 1) * 12 + (f + 1) % 12;
        n.push(d - 12, d, h, h, h - 12, d - 12);
      }
    }
  }
  const r = t.length / 3;
  t.push(-1, -1, -1, 1, -1, -1, 1, -1, 1, -1, -1, 1), n.push(r, r + 1, r + 2, r, r + 2, r + 3);
  const i = new F.BufferGeometry();
  return i.setIndex(n), i.setAttribute("position", new F.Float32BufferAttribute(t, 3)), i.setAttribute("flicker", new F.InstancedBufferAttribute(new Float32Array(e * 4), 4).setUsage(F.DynamicDrawUsage)), i;
}
var Fs = `
 #include <clipping_planes_pars_vertex>
 attribute vec4 flicker;
 varying vec4 flame;
 varying vec2 halo;
 void main(){
   float h=position.y;
   vec3 p=position;
   vec4 mvPosition;
   if(h<-.5){
     halo=p.xz;
     mvPosition=modelViewMatrix*instanceMatrix*vec4(.16*flicker.x,.36,.16*flicker.y,1.);
     // Retain a warm footprint when the flame itself is subpixel.
     float farGlow=smoothstep(25.,75.,-mvPosition.z/max(.001,instanceMatrix[1].y));
     mvPosition.xy+=halo*instanceMatrix[1].y*mix(2.65,3.55,farGlow);
     flame=vec4(-1.,0.,flicker.z*(1.+2.7*farGlow),0.);
   }else{
     halo=vec2(0.);
     p.xz+=flicker.xy*(h*h)+vec2(flicker.w,-flicker.w*.6)*sin(h*6.28)*h;
     mvPosition=modelViewMatrix*instanceMatrix*vec4(p,1.);
     vec2 eye=(mvPosition.xyz*mat3(modelViewMatrix)).xz;
     vec2 across=vec2(eye.y,-eye.x)/max(.0001,length(eye));
     flame=vec4(h,dot(position.xz,across),flicker.z,length(position.xz));
   }
   gl_Position=projectionMatrix*mvPosition;
   #include <clipping_planes_vertex>
 }
`, js = `
 #include <clipping_planes_pars_fragment>
 varying vec4 flame;
 varying vec2 halo;
 void main(){
   #include <clipping_planes_fragment>
   float h=flame.x,energy=flame.z;
   if(h<-.5){
     float d=length(halo);
     float a=(1.-smoothstep(.06,1.,d))*exp(-5.7*d);
     gl_FragColor=vec4(vec3(.52,.135,.014)*a*energy,0.);
   }else{
     float side=abs(flame.y)/max(.002,flame.w);
     float core=(1.-smoothstep(.06,.94,side))*(1.-smoothstep(.35,.98,h));
     vec3 gold=mix(vec3(2.4,.285,.009),vec3(5.8,3.15,.69),core);
     float base=1.-smoothstep(.025,.24,h);
     vec3 rgb=mix(gold,vec3(.09,.16,.58),base);
     float wick=(1.-smoothstep(.035,.062,abs(flame.y)))*(1.-smoothstep(.13,.17,h));
     rgb=mix(rgb,vec3(.02,.006,.003)+vec3(1.,.12,.01)*smoothstep(.10,.16,h),h<0.?1.:wick);
     float alpha=mix(.98,1.-smoothstep(.68,1.,side),.62);
     alpha*=mix(1.,.52,base)*(1.-smoothstep(.79,1.,h));
     gl_FragColor=vec4(rgb*energy,h<0.?1.:max(wick,alpha));
   }
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   if(h>=-.5)gl_FragColor.rgb*=gl_FragColor.a;
 }
`;
function _s(e) {
  const t = new F.ShaderMaterial({
    vertexShader: Fs,
    fragmentShader: js,
    transparent: !0,
    premultipliedAlpha: !0,
    depthWrite: !1,
    clipping: !0
  }), n = new F.InstancedMesh(Ps(e), t, e);
  return n.name = "Candle flames", n.userData.visitOnly = !0, n.frustumCulled = !1, n.raycast = () => {
  }, n.instanceMatrix.setUsage(F.DynamicDrawUsage), n;
}
function Gs(e, t, n) {
  const o = t * 37.71, a = Math.sin(2.24 * e + 0.6 * Math.sin(4.1 * e)), r = Math.sin(11.4 * e + o + 1.26 * Math.sin(4.47 * e + 3.6 * o)), i = Math.sin(23.6 * e + 2.3 * o + r), s = 0.52 * r + 0.28 * i + 0.2 * Math.sin(36.2 * e - o);
  return n.x = 0.115 * a + 0.205 * Math.sin(7.3 * e + o + i * 0.44) + 0.12 * r, n.z = 0.18 * Math.sin(8.65 * e - 3.4 * o) + 0.09 * i, n.height = 0.99 + 0.06 * Math.sin(o * 1.7) + 0.165 * s - 0.14 * Math.abs(n.x), n.energy = 1 + 0.24 * s + 0.045 * a, n.curl = 0.096 * i, n;
}
var Jo = 64, jt = 4096, Jt = 0.01;
function Bt(e, t, n, o, a, r, i, s, l, c, f) {
  if (a < Jt && s < Jt && f < Jt || n > a && r > s && l > f || n < -a && r < -s && l < -f || o > a && i > s && c > f || o < -a && i < -s && c < -f) return;
  let u = 0, d = 63;
  const h = Jo / 2;
  if (a > 0 && s > 0 && f > 0 && (Math.ceil(h * Math.min(n / a, r / s, l / f) - 0.5) > Math.floor(h * Math.max(n / a, r / s, l / f) - 0.5) || (u = Math.max(0, Math.ceil(h * (1 + Math.min(o / a, i / s, c / f)) - 0.5)), d = Math.min(63, Math.floor(h * (1 + Math.max(o / a, i / s, c / f)) - 0.5)), u > d)) || (e.pixels -= (d - u + 1) * 2, e.pixels < 0)) return;
  const p = i * f - s * c, m = s * l - r * f, g = r * c - i * l, v = c * a - f * o, w = f * n - l * a, C = l * o - c * n, b = o * s - a * i, A = a * r - n * s, x = n * i - o * r, I = n * p + o * m + a * g;
  if (!I) return;
  const z = Math.sign(I), D = -1e-8 * Math.abs(I), y = p + v + b;
  for (let B = u; B <= d; B++) {
    const M = (B + 0.5) / h - 1, S = t + B * Jo, P = M * m + g, k = M * w + C, E = M * A + x;
    let G = -1, R = 1;
    if (z * p > 0) G = Math.max(G, -P / p);
    else if (p) R = Math.min(R, -P / p);
    else if (z * P < D) continue;
    if (z * v > 0) G = Math.max(G, -k / v);
    else if (v) R = Math.min(R, -k / v);
    else if (z * k < D) continue;
    if (z * b > 0) G = Math.max(G, -E / b);
    else if (b) R = Math.min(R, -E / b);
    else if (z * E < D) continue;
    const _ = Math.ceil(h * (1 + G) - 0.50000001), T = Math.floor(h * (1 + R) - 0.49999999);
    if (!(_ > T)) {
      if (e.pixels -= T - _ + 1, e.pixels < 0) return;
      for (let j = _; j <= T; j++) {
        const L = I / (((j + 0.5) / h - 1) * y + P + k + E);
        L >= Jt && L < e.depth[S + j] && (e.depth[S + j] = L);
      }
    }
  }
}
function Rs(e, t, n, o) {
  const { center: { x: a, y: r, z: i }, range: s } = e, l = t.x - a, c = n.x - a, f = o.x - a, u = Math.min(l, c, f), d = Math.max(l, c, f);
  if (u > s || d < -s) return;
  const h = t.y - r, p = n.y - r, m = o.y - r, g = Math.min(h, p, m), v = Math.max(h, p, m);
  if (g > s || v < -s) return;
  const w = t.z - i, C = n.z - i, b = o.z - i, A = Math.min(w, C, b), x = Math.max(w, C, b);
  if (A > s || x < -s) return;
  const I = Math.max(0, u, -d), z = Math.max(0, g, -v), D = Math.max(0, A, -x);
  if (I * I + z * z + D * D > s * s) return;
  const y = Math.max(Jt, I, z, D);
  d >= y && Bt(e, 0, h, w, l, p, C, c, m, b, f), -u >= y && Bt(e, jt, h, w, -l, p, C, -c, m, b, -f), v >= y && Bt(e, jt * 2, l, w, h, c, C, p, f, b, m), -g >= y && Bt(e, jt * 3, l, w, -h, c, C, -p, f, b, -m), x >= y && Bt(e, jt * 4, l, h, w, c, p, C, f, m, b), -A >= y && Bt(e, jt * 5, l, h, -w, c, p, -C, f, m, -b);
}
function Ls(e, t, n) {
  const o = t.map(({ center: c, range: f }) => ({
    center: c,
    range: f,
    depth: new Float32Array(6 * jt).fill(f),
    pixels: 9e5,
    triangles: 4e4
  })), a = new O(), r = new O(), i = new O(), s = new Ce(), l = new le();
  e.traverseVisible((c) => {
    if (!c.isMesh || !c.castShadow || c.isSkinnedMesh || c.userData.visitOnly || c.userData.liveCast) return;
    const { geometry: f, material: u, userData: d } = c, { position: h, candleVertex: p, candleInstance: m } = f.attributes;
    if (!h) return;
    const g = Math.min(f.drawRange.start + f.drawRange.count, (f.index ?? h).count), v = Array.isArray(u) ? f.groups : [{
      start: 0,
      count: g,
      materialIndex: 0
    }], w = [];
    for (const { start: b, count: A, materialIndex: x } of v) {
      const I = Array.isArray(u) ? u[x] : u;
      !I?.visible || c.skipShadowSlots & 1 << x || I.transparent || I.opacity < 1 || I.transmission > 0.5 || I.userData.water || I.userData.pathEmission >= 0.5 || I.emissiveIntensity > 0 && I.emissive?.getHex() || w.push({
        start: Math.max(b, f.drawRange.start),
        end: Math.min(b + A, g),
        candle: I.userData.candle ? 1 << x : 0
      });
    }
    if (!w.length) return;
    const C = [];
    for (const { start: b, end: A, candle: x } of w) for (let I = b; I < A; I += 288) {
      const z = Math.min(A, I + 288), D = new Ce();
      for (let y = I; y < z; y++) D.expandByPoint(a.fromBufferAttribute(h, f.index?.getX(y) ?? y));
      C.push({
        start: I,
        end: z,
        candle: x,
        bounds: D
      });
    }
    f.boundingBox || f.computeBoundingBox();
    for (let b = 0; b < (c.isInstancedMesh ? c.count : 1); b++) {
      if (d.movingInstances?.has(b) || d.hiddenInstances?.has(b)) continue;
      c.isInstancedMesh ? (c.getMatrixAt(b, l), l.premultiply(c.matrixWorld)) : l.copy(c.matrixWorld), s.copy(f.boundingBox).applyMatrix4(l);
      const A = o.filter((x) => x.pixels >= 0 && x.triangles >= 0 && s.distanceToPoint(x.center) < x.range);
      if (A.length)
        for (const { start: x, end: I, candle: z, bounds: D } of C) {
          s.copy(D).applyMatrix4(l);
          const y = A.filter((M) => M.pixels >= 0 && M.triangles >= 0 && s.distanceToPoint(M.center) < M.range);
          if (!y.length) continue;
          const B = z && m?.getX(b) & z;
          for (let M = x; M + 2 < I; M += 3) {
            const S = f.index?.getX(M) ?? M, P = f.index?.getX(M + 1) ?? M + 1, k = f.index?.getX(M + 2) ?? M + 2;
            if (!(B && B & p.getX(S) & p.getX(P) & p.getX(k))) {
              a.fromBufferAttribute(h, S).applyMatrix4(l), r.fromBufferAttribute(h, P).applyMatrix4(l), i.fromBufferAttribute(h, k).applyMatrix4(l);
              for (const E of y) E.pixels >= 0 && --E.triangles >= 0 && Rs(E, a, r, i);
            }
          }
        }
    }
  });
  for (const [c, f] of o.entries()) f.pixels >= 0 && f.triangles >= 0 && n(c, f.depth);
}
var Ne = 4096, Wn = 3, Je = 3;
function Xo(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const [a, { center: r, range: i }] of t.entries()) {
    const s = Math.floor(r.x / Je), l = Math.floor(r.y / Je), c = Math.floor(r.z / Je);
    for (let f = s - 1; f <= s + 1; f++) for (let u = l - 1; u <= l + 1; u++) for (let d = c - 1; d <= c + 1; d++) {
      const h = Math.max(f * Je - r.x, 0, r.x - (f + 1) * Je), p = Math.max(u * Je - r.y, 0, r.y - (u + 1) * Je), m = Math.max(d * Je - r.z, 0, r.z - (d + 1) * Je);
      if (h * h + p * p + m * m > (i + 0.08) ** 2) continue;
      const g = f * 73 + u * 179 + d * 283 & 1023;
      n.has(g) || n.set(g, /* @__PURE__ */ new Set()), n.get(g).add(a);
    }
  }
  e.fill(0, Ne, Ne * 2);
  let o = 0;
  for (const [a, r] of n) {
    e[Ne + 4 * a] = o, e[Ne + 4 * a + 1] = r.size;
    for (const i of r) e[2 * Ne + o++] = i;
  }
}
var Ts = `
 uniform highp sampler2D candleMap;
 uniform float candleShadow;
 float candleTap(ivec2 p,int face){
   return texelFetch(candleMap,ivec2(p.y*16+(p.x>>2),face),0)[p.x&3];
 }
 float candleFilter(vec2 uv,int face,float z,float bias){
   ivec2 p=ivec2(uv);
   vec4 d=vec4(candleTap(p,face),candleTap(p+ivec2(1,0),face),
               candleTap(p+ivec2(0,1),face),candleTap(p+ivec2(1),face));
   vec4 visible=smoothstep(vec4(z-bias*2.),vec4(z-bias),d);
   vec2 f=fract(uv);
   vec2 v=mix(visible.xz,visible.yw,f.x);
   return mix(v.x,v.y,f.y);
 }
 float candleVisibility(vec3 toSurface,vec3 shift,int id,float cosine){
   // A finite flame moves only millimetres. Parallax the lookup about
   // nearby blockers instead of rendering six shadow views per frame.
   float span=length(toSurface);
   vec3 ray=toSurface+shift*clamp(span*4.-1.,0.,4.);
   vec3 a=abs(ray);
   float z=max(max(a.x,a.y),a.z);
   int axis=a.x==z?0:(a.y==z?1:2);
   vec2 plane=axis==0?ray.yz:(axis==1?ray.xz:ray.xy);
   int face=3+id*6+axis*2+(ray[axis]<0.?1:0);
   vec2 uv=clamp(plane*(32./max(z,.0001))+31.5,0.,62.999);
   float bias=.003+z*(.01+.045*(1.-cosine));
   float lit=candleFilter(uv,face,z,bias);
   #ifdef CANDLE_CLOSE_FILTER
    // A broad wick softens nearby shadows across the wax. Keep the
    // ordinary filter at a distance and in densely lit rooms.
    if(span<.6){
      float total=0.;
      for(int i=0;i<4;i++){
        vec2 offset=vec2(.55,1.15);
        if(i>=2)offset=vec2(-offset.y,offset.x);
        if((i&1)==1)offset=-offset;
        total+=candleFilter(clamp(uv+offset,0.,62.999),face,z,bias*1.4);
      }
      lit=mix((lit+total)*.2,lit,smoothstep(.32,.6,span));
    }
   #endif
   return mix(1.,lit,candleShadow);
 }
`, Qs = `
 #if defined(RE_Direct)
 {
   vec3 surface=cameraPosition+(vec4(geometryPosition,0.)*viewMatrix).xyz;
   ivec3 tile=ivec3(floor(surface/3.));
   int key=(tile.x*73+tile.y*179+tile.z*283)&1023;
   ivec2 list=ivec2(texelFetch(candleMap,ivec2(key,1),0).xy);
   for(int j=list.x;j<list.x+list.y;j++){
     int id=int(texelFetch(candleMap,ivec2(j>>2,2),0)[j&3]);
     vec4 anchor=texelFetch(candleMap,ivec2(id*3,0),0);
     vec4 flame=texelFetch(candleMap,ivec2(id*3+1,0),0);
     vec3 delta=anchor.xyz-surface+flame.xyz;
     float d2=dot(delta,delta);
     if(d2>=anchor.w*anchor.w||d2<1.e-9||flame.w<=0.)continue;
     directLight.direction=mat3(viewMatrix)*delta*inversesqrt(d2);
     float cosine=dot(geometryNormal,directLight.direction);
     if(cosine<=0.)continue;
     vec4 tint=texelFetch(candleMap,ivec2(id*3+2,0),0);
     float lit=1.;
     if(receiveShadow&&candleShadow>0.&&tint.w>0.)
       lit=candleVisibility(surface-anchor.xyz,flame.xyz,id,cosine);
     // A small emitting area bounds irradiance on the wick and wax.
     float falloff=1.-smoothstep(.36,1.,d2/(anchor.w*anchor.w));
     directLight.color=tint.rgb*(lit*flame.w*falloff/(.018+d2));
     directLight.visible=true;
     RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
   }
 }
 #endif
`;
function Us(e, t) {
  const n = new Float32Array((Wn + 6 * t.length) * Ne), o = new zt(n, Ne / 4, n.length / Ne, Va, Na), a = { value: 1 }, r = e.children.find((c) => c.isDirectionalLight), i = new O();
  let s = !1;
  o.onUpdate = () => {
    s = !0;
  };
  function l() {
    Xo(n, t);
    for (const [c, f] of t.entries())
      f.center.toArray(n, c * 12), n[c * 12 + 3] = f.range, f.color.toArray(n, c * 12 + 8), n[c * 12 + 11] = 0;
    Ls(e, t, (c, f) => {
      n.set(f, (Wn + c * 6) * Ne), n[c * 12 + 11] = 1;
    }), s = !1, o.clearUpdateRanges();
  }
  return l(), {
    texture: o,
    bind(c) {
      t.length <= 6 && (c.defines = {
        ...c.defines,
        CANDLE_CLOSE_FILTER: 1
      }), c.uniforms.candleMap = { value: o }, c.uniforms.candleShadow = a, c.fragmentShader = Ts + c.fragmentShader.replace("IncidentLight directLight;", "$&" + Qs);
    },
    update(c, f) {
      if (f) l();
      else if (c) {
        Xo(n, t);
        for (const [u, d] of t.entries())
          d.center.toArray(n, u * 12), d.center.equals(d.rest) || (n[u * 12 + 11] = 0);
        if (s) {
          o.clearUpdateRanges();
          for (let u = 0; u < Wn; u++) o.addUpdateRange(u * Ne, Ne);
        }
      }
      a.value = Math.min(1, r?.shadow.intensity ?? 1) * 0.92;
      for (const [u, d] of t.entries())
        i.subVectors(d.position, d.center).toArray(n, u * 12 + 4), n[u * 12 + 7] = d.energy;
      s && !o.updateRanges.length && o.addUpdateRange(0, t.length * 12), o.needsUpdate = !0;
    }
  };
}
var Ka = 18e5;
function Ns(e, t, n, o, a = !1) {
  const r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map(), s = [];
  let l = o?.triangles ?? 0;
  for (const [c, [f, u, d, h, p, m, g, v, w = 0, C = 0, b = 0]] of e.objects.entries()) {
    const A = n[f], x = o?.skins.get(c);
    if (!A) throw Error("Missing WNE Forms shape " + f);
    if (e.textureSets && (!A.index.count || !A.attributes.uv) && (e.slots?.[f] ?? [u]).some((G) => t?.[G]?.textureSet)) throw Error("Texture sets require triangles with explicit UVs on " + f);
    if (r.add(x ? c : f + "|" + u), l += A.index.count / 3 + (A.userData.edges?.length ?? 0) / 2 + (A.index.count ? 0 : A.attributes.position.count), l > 18e5) throw Object.assign(Error("This world exceeds the geometry limit of " + Ka.toLocaleString("en-US") + " placed primitives. Remove copies or simplify repeated shapes."), { code: "geometry" });
    if (r.size + (o?.groups ?? 0) > 320) throw Object.assign(Error("This world exceeds 320 drawing groups. Reuse shapes and materials."), { code: "geometry" });
    const I = e.materials[u], [z, D = 0, y = 1] = typeof I == "string" ? [I] : I, B = e.surfaces?.[u], M = A.userData.edges || !A.index.count, S = a && B?.kind === "water" && !e.slots?.[f], P = x ? c : JSON.stringify([
      f,
      D,
      y,
      M ? t?.[u] : B
    ]) + (S ? "|" + u : "");
    i.has(P) || i.set(P, {
      shape: f,
      e: D,
      o: y,
      surf: B,
      skin: x,
      items: []
    });
    const { items: k } = i.get(P);
    if (M && k.length >= 192) throw Error("Line instance budget exceeded");
    const E = {
      x: d,
      y: h,
      z: p,
      w: m,
      h: g,
      d: v,
      a: w,
      b: C,
      f: b,
      col: new Ut(z),
      i: c,
      finishOrdinal: k.length
    };
    k.push(E), D > 0.35 && s.length < 160 && Math.max(m, g, v) > 0.145 && s.push({
      item: E,
      hex: z
    });
  }
  return a && Os(i, e, n, Math.min(8, 320 - i.size - (o?.groups ?? 0))), {
    batches: i,
    glows: s,
    placed: l
  };
}
function Os(e, t, n, o) {
  for (const a of [...e.values()]) {
    if (!o) break;
    const { items: r, shape: i, surf: s, skin: l } = a;
    if (l || r.length < 2) continue;
    const c = t.slots?.[i];
    if (c ? c.length !== 1 || t.surfaces?.[c[0]]?.kind !== "water" : s?.kind !== "water") continue;
    const f = n[i];
    if (f.userData.edges || !f.index.count || r.some((p) => p.a || p.f)) continue;
    f.boundingBox || f.computeBoundingBox();
    const u = /* @__PURE__ */ new Map();
    for (const p of r) {
      const m = Math.round(100 * (p.y + f.boundingBox.max.y * p.h));
      if (u.has(m) || u.set(m, []), u.get(m).push(p), u.size > o + 1) break;
    }
    if (u.size < 2 || u.size > o + 1) continue;
    const [d, ...h] = u.values();
    a.items = d;
    for (const p of h) e.set(/* @__PURE__ */ Symbol(), {
      ...a,
      items: p
    });
    o -= h.length;
  }
}
function Do(e, t) {
  const n = new zo();
  return n.index = e.index, n.attributes = {
    ...e.attributes,
    ...t
  }, n.groups = e.groups, n.drawRange = e.drawRange, n.userData = e.userData, n;
}
function qs(e, t) {
  if (!Object.keys(t).length) return e;
  const n = Do(e.geometry, t);
  return e.geometry = n, e.addEventListener("dispose", () => {
    n.index = null, n.attributes = t, n.dispose();
  }), e;
}
function Ws(e) {
  let t = 0, n = 0;
  for (const { count: o, materialIndex: a } of e.geometry.groups) {
    if (!o) continue;
    const r = e.material[a];
    r.opacity < 1 || r.transmission > 0.5 || r.userData.pathEmission >= 0.5 ? n |= 1 << a : t |= 1 << a;
  }
  e.castShadow = !!t, e.skipShadowSlots = n;
}
var Vs = class extends Oa {
  onBeforeShadow(e, t, n, o, a, r, i) {
    i && this.skipShadowSlots & 1 << i.materialIndex && (this.shadowCount = this.count, this.count = 0);
  }
  onAfterShadow() {
    this.shadowCount !== void 0 && (this.count = this.shadowCount, this.shadowCount = void 0);
  }
  copy(e, t) {
    super.copy(e, t), this.skipShadowSlots = e.skipShadowSlots;
    const n = {};
    for (const o of ["finishOrdinal", "finishOrigin"]) {
      const a = e.geometry.attributes[o];
      a && (n[o] = a.clone());
    }
    return qs(this, n);
  }
};
function Hs(e, t, n) {
  const o = Array.isArray(t) ? t : [t], a = {};
  if (o.some((i) => i.userData.materialDetail) && (a.finishOrdinal = new Ho(Float32Array.from(n, (i) => i.finishOrdinal), 1)), o.some((i) => i.userData.finishOrigin)) {
    const i = a.finishOrigin = new Ho(new Float32Array(n.length * 3), 3);
    n.forEach(({ x: s, y: l, z: c }, f) => i.setXYZ(f, s, l, c));
  }
  const r = Object.keys(a).length ? Do(e, a) : e;
  return new Vs(r, t, n.length);
}
function Ks(e, t, n) {
  const { geometry: o } = e, a = /* @__PURE__ */ new Set(), r = new Uint16Array(o.attributes.position.count), i = new Uint16Array(e.count);
  for (const { slot: s, vertices: l, instances: c } of t) {
    a.add(s);
    for (const f of l) r[f] |= 1 << s;
    for (const f of c) i[f] |= 1 << s;
  }
  e.geometry = Do(o, {
    candleVertex: new F.BufferAttribute(r, 1),
    candleInstance: new F.InstancedBufferAttribute(i, 1)
  });
  for (const s of a) {
    const l = Array.isArray(e.material), c = l ? e.material[s] : e.material, f = c.clone(), u = c.customProgramCacheKey(), d = c.onBeforeCompile;
    f.userData.candle = !0, f.customProgramCacheKey = () => u + "/candle/" + s, f.applySurface = f.onBeforeCompile = function(h, ...p) {
      d.call(this, h, ...p), h.vertexShader = `attribute float candleVertex,candleInstance;
` + h.vertexShader.replace("#include <project_vertex>", `$&
    if((int(candleVertex)&int(candleInstance)&${1 << s})!=0)gl_Position=vec4(2.,2.,2.,1.);`);
    }, l ? e.material[s] = f : e.material = f;
  }
  for (const [s, l] of (n.slots?.[o.userData.name] ?? []).entries()) {
    const c = e.material[s], f = /wax$/i.test(l);
    if (!f && (n.surfaces?.[l]?.kind !== "glass" || !c.transparent || c.transmission > 0)) continue;
    const u = c.clone(), d = c.onBeforeCompile, h = c.customProgramCacheKey();
    u.customProgramCacheKey = () => h + (f ? "/candle-wax" : "/candle-glass"), u.onBeforeCompile = function(p, ...m) {
      d.call(this, p, ...m), p.fragmentShader = p.fragmentShader.replace("#include <lights_fragment_end>", f ? `$&
    reflectedLight.directDiffuse/=1.+.22*max3(reflectedLight.directDiffuse);` : `$&
    reflectedLight.directDiffuse*=.045;
    reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(3.));`);
    }, e.material[s] = u;
  }
  e.userData.candles = !0;
}
function Ys(e, t) {
  const n = [];
  for (const o of e.children) {
    if (!o.isPointLight || !o.intensity || o.color.b >= o.color.r) continue;
    const a = t.filter((s) => s.center.distanceTo(o.position) < Math.max(0.07, s.h * 0.7));
    if (!a.length) {
      const s = t.filter((c) => c.center.distanceTo(o.position) < 0.75);
      if (s.length < 3) continue;
      const l = new F.Vector3();
      for (const c of s) l.add(c.center);
      if (l.divideScalar(s.length).distanceTo(o.position) > 0.33) continue;
      a.push(...s);
    }
    const r = a.length === 1 ? 0.45 : 0.16, i = o.intensity;
    for (const s of a) s.power = Math.min(1.45, Math.max(s.power, r * i / a.length));
    n.push({
      light: o,
      here: a,
      power: i * (1 - r),
      rest: o.position.clone()
    });
  }
  return n;
}
function $s(e, t) {
  const n = [], o = /* @__PURE__ */ new Set(), a = new F.Matrix4(), r = new F.Vector3();
  function i(m, g, v, w, C, b) {
    const A = w.clone();
    A.y += 0.39 * C, n.push({
      mesh: m,
      n: g,
      source: v,
      h: C,
      w: b,
      base: w,
      center: A,
      position: A.clone(),
      rest: A.clone(),
      seed: (t.seed ?? 0) % 997 + n.length * 1.739,
      range: Math.min(2.8, 1.2 + 7 * C),
      power: Math.min(0.59, 0.09 + 1.65 * C),
      color: new F.Color(16752715)
    });
  }
  for (const m of e.children) {
    if (!m.isInstancedMesh) continue;
    const g = Ds(m, t);
    if (g.length && !(n.length + g.reduce((v, w) => v + w.instances.length, 0) > 128)) {
      Ks(m, g, t);
      for (const v of g) for (const w of v.instances) {
        const C = m.userData.objectIndices[w];
        o.add(C), m.getMatrixAt(w, a), r.setFromMatrixScale(a);
        const b = v.height * r.y, A = Math.min(b * 0.39, v.width * Math.max(r.x, r.z) * 0.77);
        i(m, w, v, v.base.clone().applyMatrix4(a), b, A);
      }
    }
  }
  for (const m of e.children)
    if (!(!m.isInstancedMesh || n.length >= 128))
      for (const g of Es(m, t)) {
        const { n: v, width: w } = g;
        if (m.getMatrixAt(v, a), r.setFromMatrixScale(a), a.elements[5] < 0.94 * r.y) continue;
        const C = g.base.clone().applyMatrix4(a);
        if (n.some((A) => Math.abs(A.base.y - C.y) <= Math.max(0.03, A.h * 0.5) && Math.hypot(A.base.x - C.x, A.base.z - C.z) <= w * 0.55 + 2e-3)) continue;
        const b = Math.max(0.028, Math.min(0.075, 0.023 + w * 0.45));
        if (i(m, v, g, C, b, b * 0.34), n.length === 128) break;
      }
  if (!n.length) return;
  for (const m of e.children) m.isSprite && o.has(m.userData.glowIndex) && m.scale.setScalar(0);
  const s = Ys(e, n), l = _s(n.length);
  e.updateMatrixWorld(!0);
  const c = Us(e, n);
  e.add(l);
  const f = {}, u = new F.Vector3(), d = new F.Vector3();
  let h;
  function p(m) {
    let g = !1;
    const v = l.geometry.attributes.flicker;
    for (const [C, b] of n.entries()) {
      const { mesh: A, n: x, base: I, center: z, h: D, w: y, position: B, source: M } = b;
      A.getMatrixAt(x, a);
      const S = !A.visible || A.userData.hiddenInstances?.has(x);
      I.copy(M.base).applyMatrix4(a), d.copy(I).y += 0.39 * D, !S && !z.equals(d) && (z.copy(d), g = !0);
      const { x: P, z: k, energy: E, height: G, curl: R } = Gs(m, b.seed, f);
      b.energy = S ? 0 : E * b.power, B.set(z.x + y * P * 0.23, z.y + D * 0.32 * (G - 1), z.z + y * k * 0.23), S ? a.makeScale(0, 0, 0) : a.makeScale(y, D * G, y), l.setMatrixAt(C, a.setPosition(I)), v.setXYZW(C, P, k, E, R);
    }
    l.instanceMatrix.needsUpdate = v.needsUpdate = !0;
    for (const { here: C, light: b, rest: A, power: x } of s) {
      let I = 0;
      u.set(0, 0, 0);
      for (const z of C)
        I += z.energy / z.power, u.add(d.subVectors(z.center, z.rest));
      b.position.copy(A).addScaledVector(u, 1 / C.length), b.intensity = x * I / C.length;
    }
    const w = h !== void 0 && performance.now() - h > 180;
    c.update(g, w), w && (h = void 0);
  }
  return p(0), {
    count: n.length,
    plumes: l,
    lighting: c,
    update: p,
    invalidate() {
      h = performance.now();
    }
  };
}
function Js(e, t) {
  const n = e.behaviors;
  if (!t || !Array.isArray(n) || n.length > 2) return;
  const o = n.find((s) => s?.type === "fireworks" && s.when === t);
  if (!o) return;
  const { origin: a, interval: r, seed: i } = o;
  if (Array.isArray(a) && a.length === 3 && a.every((s) => Number.isFinite(s) && Math.abs(s) <= 1e4) && Number.isFinite(r) && r >= 1 && r <= 30 && Number.isInteger(i) && i >= 0 && i <= 4294967295) return {
    origin: a,
    interval: r,
    seed: i
  };
}
var Ln = (e = -1e6, t = 1e6) => ({
  type: "number",
  minimum: e,
  maximum: t
}), Eo = (e, t) => ({
  ...Ln(e, t),
  type: "integer"
}), Ya = (e) => ({
  type: "string",
  minLength: 1,
  maxLength: e,
  pattern: "^[^\\u0000-\\u001f\\u007f-\\u009f\\u202a-\\u202e\\u2066-\\u2069]+$"
}), mn = (e) => ({ const: e }), Xs = (...e) => ({
  type: "array",
  prefixItems: e,
  minItems: e.length,
  maxItems: e.length
}), Zs = (...e) => ({ anyOf: e }), $a = (e, t, n = 0) => ({
  type: "array",
  items: e,
  maxItems: t,
  minItems: n
}), _t = (e) => ({
  type: "object",
  properties: e,
  additionalProperties: !1,
  required: Object.keys(e)
});
function Xt(e, t, n) {
  if (e.anyOf && !e.type) return e.anyOf.some((o) => !Xt(o, t, n)) ? null : n;
  if ("const" in e) return e.const === t ? null : n;
  if (e.enum) return e.enum.includes(t) ? null : n;
  if (e.type === "array") {
    if (!Array.isArray(t) || t.length < e.minItems || t.length > e.maxItems) return n;
    for (let o = 0; o < t.length; o++) {
      const a = Xt(e.items ?? e.prefixItems[o], t[o], n + "[" + o + "]");
      if (a) return a;
    }
  } else if (e.type === "object") {
    if (!t || Object.getPrototypeOf(t) !== Object.prototype) return n;
    const o = Object.keys(t);
    if (o.length < e.minProperties || o.length > e.maxProperties) return n;
    for (const a of e.required ?? []) if (!Object.hasOwn(t, a)) return n + "." + a;
    if (e.anyOf && !e.anyOf.some((a) => a.required.every((r) => Object.hasOwn(t, r)))) return n;
    for (const a of o) {
      if (e.propertyNames && Xt(e.propertyNames, a, n)) return n + " key";
      const r = e.properties && Object.hasOwn(e.properties, a) ? e.properties[a] : e.additionalProperties;
      if (!r) return n + " unknown field";
      const i = Xt(r, t[a], n + "." + a);
      if (i) return i;
    }
  } else if (e.type === "boolean") {
    if (typeof t != "boolean") return n;
  } else if (e.type === "string") {
    if (typeof t != "string" || !t.trim() || !t.isWellFormed() || t.length > e.maxLength || e.pattern && !new RegExp(e.pattern).test(t)) return n;
  } else if (!Number.isFinite(t) || t < e.minimum || t > e.maximum || t <= e.exclusiveMinimum || e.type === "integer" && !Number.isSafeInteger(t)) return n;
  return null;
}
var bn = Eo(0, 23999), Vn = Ln(-100, 100), ei = $a(Zs({
  ..._t({
    type: mn("move"),
    by: Xs(Vn, Vn, Vn),
    object: bn
  }),
  required: ["type", "by"]
}, {
  ..._t({
    type: mn("rotate"),
    degrees: Ln(-360, 360),
    object: bn
  }),
  required: ["type", "degrees"]
}, {
  ..._t({
    type: { enum: [
      "show",
      "hide",
      "toggle",
      "reset"
    ] },
    object: bn
  }),
  required: ["type"]
}, _t({
  type: mn("score"),
  points: Eo(-1e3, 1e3)
}), _t({
  type: mn("message"),
  text: Ya(160)
})), 8, 1), ti = $a({
  ..._t({
    object: bn,
    trigger: { enum: [
      "use",
      "enter",
      "leave"
    ] },
    label: Ya(32),
    radius: Ln(0.25, 50),
    once: { type: "boolean" },
    minScore: Eo(0, 999999),
    actions: ei
  }),
  required: [
    "object",
    "trigger",
    "actions"
  ],
  if: { properties: { trigger: { enum: ["enter", "leave"] } } },
  then: { required: ["radius"] }
}, 64);
function ni({ objects: e, interactions: t = [] }) {
  const n = /* @__PURE__ */ new Set();
  for (const [o, { object: a, trigger: r, radius: i, actions: s }] of t.entries()) {
    const l = "recipe.interactions[" + o + "]";
    if (!Array.isArray(e) || a >= e.length) throw Error("Unknown object in " + l);
    if (r !== "use" && i === void 0) throw Error("Missing radius in " + l);
    const c = a + ":" + r;
    if (n.has(c)) throw Error("Duplicate object and trigger in " + l);
    n.add(c);
    for (const [f, u] of s.entries()) if (u.object !== void 0 && u.object >= e.length) throw Error("Unknown object in " + l + ".actions[" + f + "]");
  }
}
function oi(e) {
  if (!("interactions" in e)) return;
  if (!Object.hasOwn(e, "interactions")) throw Error("Invalid recipe.interactions");
  const t = Xt(ti, e.interactions, "recipe.interactions");
  if (t) throw Error("Invalid " + t);
  ni(e);
}
var Hn = (e) => Array.isArray(e) && e.length === 3 && [
  0,
  1,
  2
].every((t) => Number.isFinite(e[t]) && Math.abs(e[t]) <= 1e7), ai = [
  0,
  0,
  0
], ri = (e, t) => e && e.length === t.length && e.every((n, o) => n === t[o]);
function si({ indexOf: e, position: t, measure: n, apply: o, available: a, pinPoint: r, count: i }) {
  const s = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), c = [], f = (z) => l.get(z)?.offset ?? s.get(z)?.offset ?? ai;
  function u(z, D) {
    if (s.get(z)?.group) return !1;
    const y = f(D);
    return f(z).every((B, M) => Math.abs(B - y[M]) < 1e-4);
  }
  function d(z) {
    const D = Array.isArray(z) ? z : [z];
    if (!(!D.length || D.length > i)) {
      for (const y of D) if (!Number.isInteger(y) || y < 0 || y >= i) return;
      return [...new Set(D)].sort((y, B) => y - B);
    }
  }
  function h(z) {
    const D = d(z);
    if (!D) return null;
    const y = new Ce();
    for (const B of D) if (!n(B, y)) return null;
    return y.isEmpty() ? null : y;
  }
  function p(z) {
    c.push(z.map((D) => [D, s.get(D)])), c.length > 32 && c.shift();
  }
  function m(z, D) {
    l.delete(z), D ? s.set(z, D) : s.delete(z), o(z, D?.offset, !!D?.group);
  }
  function g(z) {
    const D = d(z);
    if (!D || D.some((y) => s.get(y)?.group || !a(y))) return !1;
    p(D);
    for (const y of D) m(y, {
      offset: f(y).slice(),
      group: D
    });
    return !0;
  }
  function v(z, D, y, B, M) {
    const S = d(z);
    if (!S || !Hn(D)) return !1;
    const P = s.get(S[0])?.group;
    if (B ? !ri(P, S) : S.some((j) => s.get(j)?.group)) return !1;
    const k = h(S);
    if (!k) return !1;
    const E = k.getCenter(new O());
    E.y = k.min.y;
    const G = Number.isInteger(M) ? new O().fromArray(f(M)).sub(new O().fromArray(f(S[0]))) : new O().fromArray(D).sub(E), R = S.map((j) => G.clone().add(new O().fromArray(f(j))).toArray());
    if (!R.every(Hn)) return !1;
    const _ = B ? Math.min(0.32, Math.max(0.02, (k.max.y - k.min.y) * 0.18)) : 0, T = B ? Math.sqrt(2 * _ / 9.81) : Math.min(0.9, 0.2 + 0.14 * Math.sqrt(G.length()));
    return p(S), S.forEach((j, L) => {
      const Q = R[L];
      if (y) return m(j, { offset: Q });
      const U = B ? [
        Q[0],
        Q[1] + _,
        Q[2]
      ] : f(j).slice();
      s.set(j, { offset: Q }), l.set(j, {
        start: U,
        offset: U.slice(),
        elapsed: 0,
        duration: T,
        drop: B
      }), B && o(j, U, !1);
    }), !0;
  }
  function w(z, D) {
    if (!l.size || !Number.isFinite(z) || z < 0) return !1;
    for (const [y, B] of l) {
      B.elapsed += z;
      const M = D ? 1 : Math.min(1, B.elapsed / B.duration), S = B.drop ? M * M : M * M * (3 - 2 * M), { start: P, offset: k } = B, E = s.get(y).offset;
      for (let G = 0; G < 3; G++) k[G] = M === 1 ? E[G] : P[G] + (E[G] - P[G]) * S;
      o(y, k, !1), M === 1 && l.delete(y);
    }
    return !0;
  }
  function C() {
    const z = c.pop();
    if (!z) return !1;
    for (const [D, y] of z) m(D, y);
    return !0;
  }
  function b() {
    const z = s.size > 0;
    for (const D of s.keys()) m(D);
    return c.length = 0, z;
  }
  function A() {
    const z = /* @__PURE__ */ new Set();
    for (const D of s.values()) D.group && z.add(D.group);
    return [...z].map((D) => D.slice());
  }
  function x() {
    if (s.size)
      return {
        offsets: Array.from(s, ([z, D]) => [z, ...D.offset]),
        bag: A()
      };
  }
  function I(z) {
    if (!Array.isArray(z?.offsets) || z.offsets.length > i || !Array.isArray(z.bag) || z.bag.length > i) return !1;
    const D = /* @__PURE__ */ new Map();
    for (const y of z.offsets) {
      if (!Array.isArray(y) || y.length !== 4 || !Number.isInteger(y[0]) || y[0] < 0 || y[0] >= i || D.has(y[0])) return !1;
      const [B, ...M] = y;
      if (!Hn(M) || !a(B)) return !1;
      D.set(B, { offset: M });
    }
    for (const y of z.bag) {
      const B = d(y);
      if (!B) return !1;
      for (const M of B) {
        const S = D.get(M);
        if (!S || S.group) return !1;
        S.group = B;
      }
    }
    b();
    for (const [y, B] of D) m(y, B);
    return !0;
  }
  return {
    indexOf: e,
    position: t,
    pinPoint: r,
    bounds: h,
    together: u,
    take: g,
    undo: C,
    advance: w,
    reset: b,
    snapshot: x,
    restore: I,
    move: (z, D, y, B) => v(z, D, y, !1, B),
    drop: (z, D, y, B) => v(z, D, y, !0, B),
    get bag() {
      return A();
    },
    get canUndo() {
      return !!c.length;
    },
    get changed() {
      return !!s.size;
    }
  };
}
function ii(e, t, { visitors: n = !1 } = {}) {
  let o = Object.hasOwn(t, "interactions") && !!t.interactions?.length;
  if (o) try {
    oi(t);
  } catch {
    o = !1;
  }
  if (!o && !n) return;
  const a = /* @__PURE__ */ new Map();
  function r(_) {
    return a.has(_) || a.set(_, {}), a.get(_);
  }
  if (o) for (const _ of t.interactions) {
    r(_.object).authored = !0;
    for (const T of _.actions) {
      if (T.type === "message" || T.type === "score") continue;
      const j = r(T.object ?? _.object);
      j.travel = Math.max(j.travel ?? 0, T.type === "move" ? Math.hypot(...T.by) : 0);
    }
  }
  const i = /* @__PURE__ */ new WeakSet(), s = new le(), l = new O(), c = t.objects.length, f = [], u = new Nt(), d = new Nt();
  let h, p, m = 0;
  function g(_, T, j, L, Q) {
    T || (i.add(_), f.push(_));
    const U = Q || L || j.halo || _.geometry.userData.edges || !_.geometry.index.count, N = a.get(j.i) ?? (n && U ? r(j.i) : null);
    if (N)
      return N.travel !== void 0 && (j.interactive = !0), Object.assign(N, {
        mesh: _,
        n: T,
        item: j,
        skin: L
      }), N.travel;
  }
  function v(_) {
    if (!Number.isInteger(_) || _ < 0 || _ >= c) return;
    const T = a.get(_);
    if (T?.mesh) return T;
    if (!n) return;
    h || (h = new Uint16Array(c), p = new Uint16Array(c), f.forEach((Q, U) => Q.userData.objectIndices.forEach((N, q) => {
      h[N] = U, p[N] = q;
    })));
    const j = f[h[_]], L = p[_];
    if (j?.userData.objectIndices[L] === _)
      return Object.assign(r(_), {
        mesh: j,
        n: L,
        item: { i: _ }
      });
  }
  function w(_, T, j) {
    const L = a.get(_) ?? (n ? r(_) : null);
    L && (L.flame = {
      sprite: T,
      dy: j
    });
  }
  function C(_) {
    if (!i.has(_?.object) || _.object.userData.visitOnly) return;
    const { object: { userData: T }, instanceId: j } = _;
    return T.objectIndices?.[j] ?? T.objectIndex;
  }
  function b(_, T, j = !1) {
    const L = v(_);
    if (!L || L.taken || L.hidden && !j) return null;
    const { mesh: Q, n: U } = L;
    return Q.geometry.boundingSphere || Q.geometry.computeBoundingSphere(), L.hidden ? x(L) : Q.getMatrixAt(U, s), T.copy(Q.geometry.boundingSphere.center).applyMatrix4(s).applyMatrix4(Q.matrixWorld);
  }
  function A(_, T) {
    const j = v(_);
    if (!j) return !1;
    const { mesh: L, n: Q } = j;
    j.base ? x(j) : L.getMatrixAt(Q, s), s.premultiply(L.matrixWorld);
    const { index: U, userData: N, attributes: { position: q } } = L.geometry;
    if (U.count || N.edges) {
      for (let V = 0; V < U.count; V++) T.expandByPoint(l.fromBufferAttribute(q, U.getX(V)).applyMatrix4(s));
      for (const V of N.edges ?? []) T.expandByPoint(l.fromBufferAttribute(q, V).applyMatrix4(s));
    } else for (let V = 0; V < q.count; V++) T.expandByPoint(l.fromBufferAttribute(q, V).applyMatrix4(s));
    return !0;
  }
  function x({ base: _, shift: T, angle: j, visitor: L }) {
    l.setFromMatrixPosition(_).add(T), L && l.add(L), s.makeRotationY(j).multiply(_).setPosition(l);
  }
  const I = new O(0, 1, 0), z = new O();
  function D(_, T, j = !1) {
    const L = a.get(_);
    if (!L?.base) return T;
    const { base: Q, angle: U, shift: N, mesh: q, visitor: V } = L;
    return l.setFromMatrixPosition(Q), q.worldToLocal(z.fromArray(T)), j && (z.sub(N), V && z.sub(V)), z.sub(l).applyAxisAngle(I, j ? -U : U).add(l), j || (z.add(N), V && z.add(V)), q.localToWorld(z).toArray();
  }
  function y(_) {
    const { mesh: T, n: j, item: L, skin: Q, flame: U } = _, N = _.hidden || _.taken;
    x(_), N ? s.makeScale(0, 0, 0).setPosition(l) : _.visitor && (T.geometry.boundingSphere || T.geometry.computeBoundingSphere(), d.copy(T.geometry.boundingSphere).applyMatrix4(s), T.boundingSphere?.union(d), u.union(d.applyMatrix4(T.matrixWorld))), T.setMatrixAt(j, s), T.instanceMatrix.needsUpdate = !0, L.line && (L.line.visible = !N, L.line.matrix.copy(s), L.line.matrixWorldNeedsUpdate = !0), L.halo && (L.halo.visible = !N, Q ? L.halo.position.copy(T.geometry.boundingSphere.center).applyMatrix4(s) : L.halo.position.copy(l)), U && (U.sprite.visible = !N, U.sprite.position.copy(l).y += U.dy);
  }
  function B(_) {
    if (_.base) return;
    const { mesh: T, n: j, item: L } = _;
    _.base = new le(), T.getMatrixAt(j, _.base), _.shift = new O(), _.angle = 0, L.reapplyInteraction = () => {
      T.getMatrixAt(j, _.base), y(_);
    }, T.placementUpdates?.set(j, L.reapplyInteraction);
  }
  function M(_) {
    const { mesh: T, n: j } = _;
    _.hidden || _.taken ? (T.userData.hiddenInstances ??= /* @__PURE__ */ new Set()).add(j) : T.userData.hiddenInstances?.delete(j), y(_), T.castShadow && (e.r.shadowMap.needsUpdate = !0), (T.castShadow || T.userData.candles) && e.candles?.invalidate(), e.invalidateReflection?.();
  }
  function S(_, { offset: T, yaw: j, hidden: L }) {
    const Q = a.get(_);
    !Q?.mesh || Q.travel === void 0 || (B(Q), Q.shift.fromArray(T), Q.angle = j * Math.PI / 180, Q.hidden = L, M(Q));
  }
  function P(_, T, j) {
    const L = v(_);
    L && (B(L), L.visitor || (L.visitor = new O(), m++), T ? L.visitor.fromArray(T) : L.visitor.setScalar(0), L.taken = j, M(L), T || (L.visitor = void 0, --m === 0 && u.makeEmpty(), L.travel === void 0 && (L.base = L.shift = L.item.reapplyInteraction = void 0, L.mesh.placementUpdates?.delete(L.n))), e.lampGrid?.relocate(_, L.visitor, j));
  }
  function k() {
    const _ = [];
    for (const [T, { shift: j, angle: L, hidden: Q, visitor: U, taken: N }] of a)
      if (!(!j || !(j.lengthSq() || L || Q || U))) {
        if (_.length === 512) return null;
        _.push({
          object: T,
          offset: j.toArray(),
          angle: L,
          hidden: !!Q,
          ...U ? {
            visitorOffset: U.toArray(),
            taken: !!N
          } : {}
        });
      }
    return _.length ? _.sort((T, j) => T.object - j.object) : void 0;
  }
  function E(_) {
    for (const { object: T, offset: j, angle: L, hidden: Q, visitorOffset: U, taken: N } of _) {
      const q = v(T);
      if (!q) throw Error("A placement in this annotation could not be rendered.");
      B(q), q.shift.fromArray(j), q.angle = L, q.hidden = Q, q.taken = N, U && (q.visitor = new O().fromArray(U)), M(q), U && e.lampGrid?.relocate(T, q.visitor, N);
    }
  }
  const G = n ? si({
    indexOf: C,
    position: b,
    measure: A,
    apply: P,
    available: (_) => !!v(_),
    pinPoint: D,
    count: c
  }) : void 0;
  function R(_) {
    const T = a.get(_);
    return !!T?.authored || T?.travel !== void 0;
  }
  return {
    bind: g,
    bindLine: (_) => i.add(_),
    bindFlame: w,
    has: R,
    indexOf: C,
    position: b,
    apply: S,
    pinPoint: D,
    authored: o,
    visitor: G,
    range: u,
    snapshotPoses: k,
    restorePoses: E
  };
}
function ci(e) {
  return [
    [
      -10,
      -4,
      1,
      0,
      12,
      16751400
    ],
    [
      11,
      -8,
      4,
      0.52,
      9,
      1507278
    ],
    [
      3,
      4,
      -2,
      1.6 * e,
      14,
      16742534
    ],
    [
      -14,
      -9,
      6,
      2.65 * e,
      8,
      16764016
    ],
    [
      16,
      -1,
      1,
      3.5 * e,
      13,
      16755781
    ],
    [
      -4,
      -5,
      2,
      4.5 * e,
      12,
      7523071
    ],
    [
      -17,
      1,
      -2,
      6 * e,
      12,
      16745630
    ],
    [
      12,
      -6,
      5,
      6 * e + 0.3,
      10,
      16766324
    ],
    [
      0,
      6,
      -3,
      6 * e + 0.8,
      14,
      16761194
    ]
  ];
}
function li() {
  const t = (/* @__PURE__ */ new Uint8Array(16384)).fill(255);
  for (let o = 0; o < 64; o++) for (let a = 0; a < 64; a++) {
    const r = Math.hypot(a + 0.5 - 32, o + 0.5 - 32) / 32;
    t[(o * 64 + a) * 4 + 3] = Math.round(255 * Math.max(0, 1 - r) / (1 + 5.2 * r));
  }
  const n = new F.DataTexture(t, 64, 64);
  return n.magFilter = n.minFilter = F.LinearFilter, n.needsUpdate = !0, n;
}
function fi(e, { origin: t, interval: n, seed: o }, { low: a = !1 } = {}) {
  const r = new F.Group();
  r.userData.visitOnly = !0, r.visible = !1, r.position.fromArray(t);
  const i = () => (o = Math.imul(1664525, o) + 1013904223 >>> 0) / 4294967296, s = new F.Color(16758082), l = li(), c = {
    transparent: !0,
    depthWrite: !1,
    blending: F.AdditiveBlending,
    fog: !1
  }, f = ci(n).map(([M, S, P, k, E, G]) => {
    const R = new F.Sprite(new F.SpriteMaterial({
      ...c,
      map: l,
      color: G
    }));
    R.position.set(M, S, P), R.visible = !1, R.renderOrder = -11, R.raycast = () => {
    }, r.add(R);
    const _ = [];
    for (let T = 0; T < 150; T++) {
      const j = i() * Math.PI * 2, L = i() * 2 - 1, Q = E * (T < 32 ? 0.52 : 0.94) * (0.86 + 0.28 * i()), U = Math.sqrt(1 - L * L) * Q, N = T < 32 ? s : new F.Color(G).lerp(s, i() * 0.22), q = 1.65 + i() * 1.15, V = i() * Math.PI * 2;
      (!a || T % 3 === 0) && _.push({
        dx: U * Math.cos(j),
        dy: L * Q,
        dz: U * Math.sin(j),
        tint: N,
        life: q,
        phase: V
      });
    }
    return {
      x: M,
      y: S,
      z: P,
      start: k,
      halo: R,
      sparks: _
    };
  }), u = n * f.length, d = a ? 6 : 12, h = f.length * f[0].sparks.length, p = new Uint16Array(h * d * 2);
  for (let M = 0; M < h; M++) for (let S = 0; S < d; S++) {
    const P = (M * d + S) * 2;
    p[P] = M * (d + 1) + S, p[P + 1] = p[P] + 1;
  }
  const m = new F.BufferGeometry(), g = () => new F.BufferAttribute(new Float32Array(h * (d + 1) * 3), 3).setUsage(F.DynamicDrawUsage), v = g(), w = g();
  m.setIndex(new F.BufferAttribute(p, 1)), m.setAttribute("position", v), m.setAttribute("color", w), m.boundingSphere = new F.Sphere(new F.Vector3(0, -8, 0), 50);
  const C = new F.LineSegments(m, new F.LineBasicMaterial({
    ...c,
    vertexColors: !0
  }));
  C.renderOrder = -10, C.raycast = () => {
  }, r.add(C), e.add(r);
  let b, A, x = !1;
  function I(M, S, P, k, E) {
    v.setXYZ(b, M, S, P), w.setXYZ(b++, E * k.r, E * k.g, E * k.b);
  }
  const z = new Float64Array(d + 1), D = new Float64Array(d + 1);
  function y(M, S = !0) {
    if (x || (r.visible = S && Number.isFinite(M), !r.visible || M === A)) return;
    A = M, b = 0;
    const P = M % u + 2.65;
    for (const { x: k, y: E, z: G, start: R, sparks: _, halo: T } of f) {
      const j = (P - R + 2 * u) % u - 1.35;
      if (T.visible = j >= 0 && j < 2.8, j < 0) for (let L = 0; L <= d; L++) {
        const Q = Math.max(0, 1 + (j - 0.384 * L / d) / 1.35);
        I(k * Q, (E + 30) * Q * (1.6 - 0.6 * Q) - 30, G, s, 9 * (1 - L / d) ** 4);
      }
      else if (T.visible) {
        T.scale.setScalar(5 + j * 12), T.material.opacity = 0.85 * Math.exp(-1.6 * j);
        const L = Math.min(j, 0.42 + 0.32 * j);
        for (let Q = 0; Q <= d; Q++) {
          const U = z[Q] = j - Q * L / d;
          D[Q] = (1 - Math.exp(-1.12 * U)) / 1.12;
        }
        for (const { dx: Q, dy: U, dz: N, tint: q, life: V, phase: K } of _) {
          if (j >= V) continue;
          const Z = 6 * Math.min(1, (V - j) * 1.2) * (0.73 + 0.27 * Math.cos(K + j * 16));
          for (let J = 0; J <= d; J++) {
            const $ = z[J], te = D[J];
            I(k + Q * te + 0.38 * $ * $, E + U * te - 1.72 * $ * $, G + N * te, q, Z * (1 - J / d) ** 2);
          }
        }
      }
    }
    if (C.visible = b > 0, m.setDrawRange(0, b / (d + 1) * d * 2), b) for (const k of [v, w])
      k.clearUpdateRanges(), k.addUpdateRange(0, b * 3), k.needsUpdate = !0;
  }
  function B() {
    if (!x) {
      x = !0, r.removeFromParent();
      for (const M of r.children) M.material.dispose();
      l.dispose(), m.dispose();
    }
  }
  return {
    update: y,
    dispose: B
  };
}
var Ja = `
float inkHash(vec2 p){
 vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
 v+=dot(v,v.yzx+33.33);
 return fract((v.x+v.y)*v.z);
}
float wash(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(inkHash(i),inkHash(i+vec2(1,0)),f.x),
            mix(inkHash(i+vec2(0,1)),inkHash(i+1.),f.x),f.y);
}
`, ui = `
 vec2 p=inkPoint.xz;
 vec2 t=vec2(.14,-.41)*clockTime;
 vec2 flow=vec2(1.41*p.x+.32*p.y,3.9*p.y);
 float a=wash(flow*.46+t);
 float b=wash(flow+a*1.56-t*.72);
 float h=wash(flow*1.96+b*1.25+t);
 float plane=.56*a+.32*b+.12*h;
 float day=smoothstep(.22,.49,lit.r);
 float shine=smoothstep(.46,.49,plane)+.52*smoothstep(.62,.65,plane);
 vec3 deep=vec3(.006,.046,.139);
 vec3 tide=mix(vec3(.006,.616,.696),tint,.41);
 vec3 paint=mix(deep,tide,(.083+.34*shine)*(.36+.64*day));
 paint+=vec3(.003,.116,.155)*day;
 float glint=sin(15.*p.y+2.6*a+6.1*b-clockTime*1.9)*.5+.5;
 float side=abs(eye.x+.37*eye.z+.37*(b-.5));
 float lane=1.-smoothstep(.01,.34,side);
 float edge=smoothstep(.89,.988,glint)*smoothstep(.28,.68,h)*(.13+.87*day);
 float gold=smoothstep(.55,.67,.49*b+.36*h+.15*a)*lane;
 paint+=vec3(.23,.84,.91)*edge+vec3(1.6,1.17,.49)*gold;
 paint+=vec3(1.54,1.62,1.5)*smoothstep(.78,.86,plane)*(.26+.74*day);
 #ifdef VIVID
 // Distinguish the lit surface from the water in the shade of the galleries.
 paint*=mix(vec3(.48,.54,.79),vec3(.60,1.26,1.17),day);
 paint+=vec3(.18,.31,.27)*edge;
 #endif
 outgoingLight=paint;
`, di = `
 vec3 n=normalize(normal*mat3(viewMatrix));
 vec2 lay=vec2(inkPoint.x+.59*inkPoint.z,inkPoint.y+.27*inkPoint.z);
 float under=wash(lay*1.91);
 float dab=wash(lay*vec2(3.6,19.)+under*2.6);
 float bristle=under*.69+dab*.31;
 float value=dot(lit,vec3(.53,.35,.12))+.112*(bristle-.5);
 float light=smoothstep(.205,.253,value);
 float bright=smoothstep(.695,.747,value);
 float bounce=.44+.56*max(n.y,0.)+.21*smoothstep(.14,.32,n.x+n.z*.44);
 float v=dot(tint,vec3(.24,.67,.09));
 vec3 hue=max(vec3(.0),mix(vec3(v),tint,1.18));
 float red=smoothstep(.58,.84,1.-max(tint.g,tint.b)/max(.001,tint.r))*smoothstep(.025,.215,tint.r);
 vec3 shade=hue*vec3(.375,.51,1.22)*bounce+vec3(.003,.011,.059)*(.29+.84*bounce);
 shade+=vec3(.212,.004,.006)*red;
 shade*=.82+.37*under;
 vec3 sun=hue*vec3(1.43,1.09,.97)+vec3(.039,.013,.013);
 #ifdef VIVID
 shade*=vec3(.47,.55,.73);
 shade+=vec3(.13,.001,.001)*red;
 sun*=vec3(1.19,1.02,.88);
 #endif
 vec3 paint=mix(shade,sun,light);
 paint+=bright*(hue*vec3(.92,.76,.52)+vec3(.063,.032,.016));
 paint*=.9+.16*bristle+.06*smoothstep(.65,.69,dab);
 // Narrow light on the turning edge of a form, wider on polished surfaces.
 float edge=1.-max(0.,dot(n,eye));
 float rim=smoothstep(.66,.72,edge)*smoothstep(-.05,.28,n.x+.67*n.y);
 vec3 shine=reflect(-eye,n);
 float band=shine.y+.15*shine.x+.14*(bristle-.5);
 float gleam=smoothstep(.44,.48,band)*(1.-smoothstep(.74,.77,band));
 float glint=smoothstep(.82,.87,dot(shine,normalize(vec3(.34,.24,.93))));
 paint+=mix(vec3(.38,.51,.98),vec3(1.,.77,.42),light)*rim*(.058+.22*light+.25*alloy);
 paint+=alloy*(tint*.62+vec3(.097,.034,.009)+vec3(1.,.8,.48)*(gleam*.85+glint*.96));
 paint+=(1.-alloy)*glint*light*vec3(.21,.15,.127)*polish;
 paint+=smoothstep(.96,1.16,value)*min(lit.r,3.)*vec3(.091,.031,.01);
 outgoingLight=paint;
`;
function Tn(e) {
  return e === "anime" || e === "anime-vivid";
}
function hi(e, t, n, o, a) {
  const r = a.palette === "monochrome", i = a.preset === "anime-vivid", s = new F.MeshLambertMaterial(e), l = t?.kind === "water";
  return s.customProgramCacheKey = () => (l ? "cel-lagoon" : "cel") + (i ? "-vivid" : ""), i && (s.defines = {
    ...s.defines,
    VIVID: 1
  }), s.onBeforeCompile = (c) => {
    Object.assign(c.uniforms, {
      clockTime: o,
      radiance: { value: n },
      alloy: { value: t?.metalness ?? 0 },
      polish: { value: 1 - (t?.roughness ?? 0.84) },
      gray: { value: r ? 1 : 0 }
    }), c.vertexShader = `varying vec3 inkPoint;
` + c.vertexShader.replace("#include <project_vertex>", `
   #include <project_vertex>
   inkPoint=(instanceMatrix*vec4(position,1.)).xyz;
  `), c.fragmentShader = `varying vec3 inkPoint;
uniform float clockTime,radiance,alloy,polish,gray;
` + Ja + c.fragmentShader.replace("#include <lights_lambert_fragment>", `
    #include <lights_lambert_fragment>
    material.diffuseColor=vec3(1.);
   `).replace("#include <opaque_fragment>", `
    vec3 lit=reflectedLight.directDiffuse;
    vec3 eye=normalize(cameraPosition-inkPoint);
    vec3 tint=pow(max(diffuseColor.rgb,vec3(0.)),vec3(.82));
    ${l ? ui : di}
    outgoingLight+=radiance*tint;
    if(any(isnan(outgoingLight))||any(isinf(outgoingLight)))outgoingLight=diffuseColor.rgb;
    outgoingLight=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.276,.63,.094))),gray);
    #include <opaque_fragment>
   `);
  }, s;
}
function pi() {
  return new F.ShaderMaterial({
    side: F.BackSide,
    depthWrite: !1,
    vertexShader: `varying vec3 d;
   void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(d,1.);}`,
    fragmentShader: Ja + `
   varying vec3 d;
   void main(){
    vec3 r=normalize(d);
    float y=max(.0,r.y);
    vec3 col=mix(vec3(1.,.821,.689),vec3(.054,.435,.97),smoothstep(0.,.36,y));
    col=mix(col,vec3(.028,.154,.691),smoothstep(.24,1.,y));
    vec2 p=3.1*r.xz/(.2+y);
    float u=.63*wash(p)+.27*wash(2.63*p)+.1*wash(6.83*p);
    u+=.047*wash(13.16*p)+.026*wash(26.4*p);
    float fog=smoothstep(.56,.582,u)*smoothstep(.01,.2,y);
    vec3 c=mix(vec3(.72,.791,1.),vec3(1.13,1.12,1.06),smoothstep(.617,.63,u));
    col=mix(col,c,fog);
    col+=vec3(1.4,.84,.32)*pow(max(0.,dot(r,normalize(vec3(.68,.49,-.82)))),14.);
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`
  });
}
var mi = `
 varying vec2 st;
 uniform sampler2D inkColor,inkDepth;
 uniform vec2 size;
 uniform bool mono,resolveFour;
 uniform float exposure;
 float z(vec2 uv){return texture2D(inkDepth,uv).r;}
 vec4 sampleCel(vec2 uv){
  vec4 raw=texture2D(inkColor,uv);
  if(raw.a<=.00001)return vec4(0.);
  // Catch narrow ridges at one texel, then widen the major contours.
  vec2 x=vec2(1./size.x,0.),y=vec2(0.,1./size.y);
  float depth=z(uv);
  float stepSize=5.*size.x;
  vec2 slope=(vec2(z(uv-x)+z(uv+x),z(uv-y)+z(uv+y))-2.*depth)*stepSize;
  float fine=smoothstep(.65,5.,max(slope.x,slope.y));
  // Bold Atlas ink. Major edges are two pixels wide on a 256px tile.
  const float boldWidth=8./1024.;
  // Normalize by the radius so a wider sample does not ink shallow slopes.
  float radius=max(1.,floor(.5+size.x*boldWidth));
  x*=radius;y*=radius;
  vec4 d=vec4(z(uv-x),z(uv+x),z(uv-y),z(uv+y));
  vec2 breaks=(d.xz+d.yw-2.*depth)*stepSize/radius;
  float edge=smoothstep(.62,2.8,max(breaks.x,breaks.y));
  float fold=smoothstep(1.2,6.,-min(breaks.x,breaks.y));
  // Clear depth just beyond the silhouette gives a solid inside outline.
  // Widen the outside contour by 25%. Keep colour in narrow flags and spires
  // where both sides of the stroke would otherwise meet.
  vec2 bx=x*1.25,by=y*1.25;
  vec4 rim=step(vec4(.999),vec4(z(uv-bx),z(uv+bx),z(uv-by),z(uv+by)));
  float border=max(max(rim.x,rim.y),max(rim.z,rim.w));
  float narrow=max(rim.x*rim.y,rim.z*rim.w);
  vec3 col=exposure*raw.rgb/raw.a;
  col=min(col,vec3(.66))+max(col-.66,vec3(0.))/(1.+max(col-.66,vec3(0.))*2.59);
  #ifdef VIVID
   float v=dot(col,vec3(.25,.63,.12));
   col=pow(clamp(mix(vec3(v),col,1.21),.001,1.),vec3(1.075));
   col+=vec3(.002,.004,.019);
  #else
   col+=vec3(.006,.011,.029);
  #endif
  float stroke=max(.88*fine,max(.998*edge,.57*fold));
  stroke=max(border,stroke)*(1.-.22*narrow);
  col=mix(col,vec3(.0003,.001,.006),stroke);
  if(mono)col=vec3(dot(col,vec3(.27,.64,.09)));
  return vec4(col*raw.a,raw.a);
 }
 void main(){
  vec4 pixel;
  if(!resolveFour){
   pixel=sampleCel(st);
  }else{
   vec2 d=.5/size;
   pixel=.25*(sampleCel(st+d)+sampleCel(st-d)+sampleCel(st+vec2(d.x,-d.y))+sampleCel(st+vec2(-d.x,d.y)));
  }
  gl_FragColor=vec4(pixel.rgb/max(pixel.a,.00001),pixel.a);
  #include <colorspace_fragment>
  gl_FragColor.rgb*=gl_FragColor.a;
 }
`;
function gi(e, t) {
  const { r: n, c: o, s: a, draw: r, dispose: i } = e, s = o.isOrthographicCamera, l = t.style.palette === "monochrome", [c, f] = a.children.filter((C) => C.isDirectionalLight), u = t.mini[3];
  c.position.copy(c.target.position).addScaledVector(new F.Vector3(0.89, 1, 0.59), u), c.color.set(16768961), c.intensity = 5.26, f.color.set(10268671), f.intensity = 0.65, a.fog = null, n.toneMapping = F.NoToneMapping;
  for (const C of a.children) C.userData.sky && (C.isPoints && (C.visible = !1), C.isMesh && (C.material.dispose(), C.material = pi()));
  const d = new F.Scene(), h = new F.OrthographicCamera(-1, 1, 1, -1, 0.01, 2), p = new F.Vector2(), m = new F.WebGLRenderTarget(1, 1, {
    type: n.extensions.has("EXT_color_buffer_float") ? F.HalfFloatType : F.UnsignedByteType,
    depthTexture: new F.DepthTexture(1, 1)
  }), g = { value: !1 }, v = new F.ShaderMaterial({
    defines: t.style.preset === "anime-vivid" ? { VIVID: 1 } : {},
    depthTest: !1,
    depthWrite: !1,
    uniforms: {
      resolveFour: g,
      inkColor: { value: m.texture },
      inkDepth: { value: m.depthTexture },
      size: { value: p },
      inv: { value: o.projectionMatrixInverse },
      basis: { value: o.matrixWorld },
      span: { value: Math.max(1, u) },
      mono: { value: l },
      exposure: { value: 1 },
      bloomGain: { value: 1 },
      relight: { value: !1 },
      sunDir: { value: new F.Vector3() },
      sunTint: { value: new F.Color() },
      haze: { value: 0 },
      horizon: { value: new F.Color() },
      fillTint: { value: new F.Color() }
    },
    vertexShader: `varying vec2 st;
   void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: s ? mi : `
   varying vec2 st;
   uniform sampler2D inkColor,inkDepth;
   uniform mat4 inv,basis;
   uniform vec2 size;
   uniform float span,exposure,bloomGain,haze;
   uniform vec3 sunDir,sunTint,horizon,fillTint;
   uniform bool relight;
   uniform bool mono;
   float depthAt(vec2 uv){return 1.-texture2D(inkDepth,uv).r;}
   void main(){
    vec2 dx=vec2(1./size.x,0.),dy=vec2(0.,1./size.y);
    float depth=depthAt(st);
    vec4 q=inv*vec4(st*2.-1.,1.-depth*2.,1.);
    vec3 pos=q.xyz/q.w;
    float dist=length(pos);
    vec3 ray=mat3(basis)*normalize(pos);
    float crease=max(depthAt(st+dx)+depthAt(st-dx),depthAt(st+dy)+depthAt(st-dy))-2.*depth;
    float line=smoothstep(.003,.048,crease/max(depth,.00012));
    vec3 col=texture2D(inkColor,st).rgb;
    vec3 glow=vec3(.0);
    vec3 soft=vec3(.0);
    vec2 stepper=vec2(.863,.505);
    for(int j=0;j<8;j++){
     stepper=mat2(-.737,-.676,.676,-.737)*stepper;
     vec2 delta=stepper/size;
     vec3 light=texture2D(inkColor,st+delta*(1.4+float(j)*.0027*size.y)).rgb;
     glow+=min(vec3(3.),max(light-.67,vec3(0.)));
     soft+=texture2D(inkColor,st+.875*delta).rgb;
    }
    col=mix(col,soft*.125,.27);
    col=mix(col,vec3(.001,.003,.016),line*.85);
    float air=smoothstep(.17,1.18,dist/span)*.095;
    #ifdef VIVID
    // Keep the ink and the shadows deep. Let distant silhouettes recede
    // without spreading a milky wash across the entire image.
    air*=.18;
    col=mix(col,soft*.125,.06);
    #endif
    if(depth>.000001)col=mix(col,vec3(.17,.47,.965),air);
    #ifdef VIVID
    col+=glow*.011*bloomGain;
    #else
    col+=glow*.023*bloomGain;
    #endif
    if(relight){
     float shine=pow(max(0.,dot(ray,sunDir)),18.);
     col+=sunTint*.35*shine*smoothstep(.07,.51,dist/span);
    }else{
     float shine=pow(max(0.,dot(ray,normalize(vec3(.57,.385,-.87)))),18.);
     #ifdef VIVID
     shine*=.39;
     #endif
     col+=vec3(1.02,.41,.19)*shine*.25*smoothstep(.07,.51,dist/span);
     float backlight=pow(max(0.,dot(ray,normalize(vec3(.63,.47,-.78)))),13.);
     float axis=dot(ray,normalize(vec3(.71,-.69,.12)));
     float cut=pow(abs(cos(axis*29.+.9)),22.)*.27+pow(abs(cos(axis*13.)),15.)*.49;
     col+=vec3(1.,.67,.45)*backlight*cut*smoothstep(.04,.55,dist/span);
    }
    if(depth>.000001)col=mix(horizon,col*fillTint,exp(-haze*haze*dist*dist));
    col*=exposure*(1.08-1.32*dot(st-.5,st-.5));
    col=min(col,vec3(.68))+max(col-.68,vec3(0.))/(1.+max(col-.68,vec3(0.))*2.67);
    #ifdef VIVID
    float luma=dot(col,vec3(.25,.63,.12));
    col=clamp(mix(vec3(luma),col,1.16),vec3(.0008),vec3(1.));
    col=pow(col,vec3(1.10));
    #endif
    if(mono)col=vec3(dot(col,vec3(.27,.64,.09)));
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`
  });
  e.ink = v.uniforms;
  const w = new F.Mesh(new F.PlaneGeometry(2, 2), v);
  return w.frustumCulled = !1, d.add(w), e.draw = (C = 0, b, A) => {
    n.getDrawingBufferSize(p), g.value = s && p.x <= 512, g.value && p.multiplyScalar(2), m.setSize(p.x, p.y), n.setRenderTarget(m);
    try {
      r(C, !1, A), e.primary = {
        draws: n.info.render.calls,
        triangles: n.info.render.triangles
      };
    } finally {
      n.setRenderTarget(null);
    }
    n.render(d, h);
  }, e.dispose = () => {
    m.dispose(), v.dispose(), w.geometry.dispose(), i();
  }, e;
}
function vi(e, t) {
  const { index: n, faceMaterials: o } = e;
  if (!t) {
    if (o?.some((c) => c !== 0)) throw Error("Missing material assignments for " + e.name);
    return {
      index: n,
      groups: []
    };
  }
  const a = Array(t.length).fill(0);
  for (let c = 0; c < n.length / 3; c++) {
    const f = o?.[c] ?? 0;
    if (!t[f]) throw Error("Undefined material slot " + f + " on " + e.name);
    a[f] += 3;
  }
  let r = 0;
  const i = [], s = a.map((c, f) => {
    const u = r;
    return i.push(r), r += c, {
      start: u,
      count: c,
      slot: f,
      material: t[f]
    };
  }).filter((c) => c.count), l = new Uint32Array(n.length);
  for (let c = 0; c < n.length; c += 3) {
    const f = o?.[c / 3] ?? 0;
    l.set(n.subarray(c, c + 3), i[f]), i[f] += 3;
  }
  return {
    index: l,
    groups: s
  };
}
function yi(e, t) {
  if (!t.programs?.courtPaving || !(t.surfaces?.terrazzo?.roughness <= 0.4) || t.slots?.courtPaving) return;
  const n = t.objects.findIndex(([o, a, r, i, s, l, c, f]) => o === "courtPaving" && a === "terrazzo" && r === 0 && i === 0 && s === 0 && l === 1 && c === 1 && f === 1);
  if (!(n < 0))
    return e.children.find((o) => o.isInstancedMesh && o.count === 1 && o.userData.objectIndices?.[0] === n && !Array.isArray(o.material));
}
function Ai(e, t, n) {
  const o = e.material, a = o.clone();
  return a.customProgramCacheKey = () => o.customProgramCacheKey() + "/terrazzo", a.onBeforeCompile = (r, i) => {
    o.onBeforeCompile(r, i), r.uniforms.courtMirror = { value: t.texture }, r.uniforms.courtCamera = { value: n }, r.vertexShader = `varying vec3 courtPoint;
` + r.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
 courtPoint=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;`), r.fragmentShader = `uniform sampler2D courtMirror; uniform mat4 courtCamera; varying vec3 courtPoint;
` + r.fragmentShader.replace("#include <opaque_fragment>", `
    vec4 projectedCourt=courtCamera*vec4(courtPoint,1.);
    vec2 courtST=.5+.5*projectedCourt.xy/max(.0001,projectedCourt.w);
    // A satin finish scatters the bright shop lights into soft streaks.
    vec2 border=min(courtST,1.-courtST);
    float edgeFade=smoothstep(.0,.045,min(border.x,border.y));
    vec2 blur=vec2(.0019,.0058);
    vec3 gloss=texture2D(courtMirror,courtST).rgb*2.;
    gloss+=texture2D(courtMirror,courtST+blur).rgb;
    gloss+=texture2D(courtMirror,courtST-blur).rgb;
    gloss+=texture2D(courtMirror,courtST+vec2(blur.x,-blur.y)).rgb;
    gloss+=texture2D(courtMirror,courtST+vec2(-blur.x,blur.y)).rgb;
    float grazing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    float weight=(.035+.22*pow(grazing,3.))*edgeFade*(1.-roughnessFactor);
    outgoingLight=mix(outgoingLight,min(vec3(3.),gloss/6.),weight);
    #include <opaque_fragment>`);
  }, e.material = a, () => {
    e.material = o, a.dispose();
  };
}
function Xa({ kind: e, direction: t, conditions: n }, o) {
  const a = o.getSize(new F.Vector3()), r = Math.min(a.x, a.z), i = F.MathUtils.smoothstep(r, 12, 155), [s, l, c, f, u] = n ?? {
    ocean: [
      0.032 + 0.205 * i,
      0.47 - 0.19 * i,
      0.21,
      0.64 + 0.66 * i,
      0.23 + 0.77 * i
    ],
    river: [
      0.01 + 0.011 * i,
      1.08,
      0.82,
      0.78,
      0.36
    ],
    lake: [
      0.011 + 0.029 * i,
      0.85,
      0,
      0.65 + 0.21 * i,
      0
    ],
    pool: [
      7e-3,
      1.65,
      0,
      0.46,
      0
    ],
    quiet: [
      3e-3,
      1.37,
      0,
      0.27,
      0
    ]
  }[e], [d, h] = t;
  return {
    flow: [d * c, h * c],
    uniforms: {
      waterWind: { value: new F.Vector4(d, h, s * Math.min(1, r / 7), l) },
      waterFlow: { value: new F.Vector4(c, f, u, e === "river" ? 1 : 0) }
    }
  };
}
var wi = [
  0.976,
  1.43,
  0.71
], xi = [
  0.217,
  -0.51,
  -0.96
], bi = [
  1,
  0.54,
  0.34
], Mi = [
  0.4,
  2.8,
  1.3
], Za = `
  uniform vec4 waterWind,waterFlow;
  vec4 swellAt(vec2 p,float t){
    vec2 d=waterWind.xy,side=vec2(-d.y,d.x);
    float k=waterWind.w;
    vec2 q=vec2(dot(d,p)-waterFlow.x*t,dot(side,p));
    vec3 kx=k*vec3(${wi}),kz=k*vec3(${xi});
    vec3 w=sqrt(9.81*sqrt(kx*kx+kz*kz));
    vec3 phase=kx*q.x+kz*q.y-w*t+vec3(${Mi});
    vec3 amp=waterWind.z*vec3(${bi});
    vec3 rise=sin(phase)*amp,run=cos(phase)*amp;
    vec2 slope=-dot(run,kx)*d-dot(run,kz)*side;
    float height=rise.x+rise.y+rise.z;
    float crest=dot(rise,vec3(1.,1.4,1.1))/max(.001,waterWind.z);
    return vec4(slope,height,crest);
  }
`;
function Ii(e, t) {
  const n = e.geometry;
  if (t !== "ocean" && t !== "river" && t !== "lake" || e.count !== 1 || n.userData.custom || n.index?.count !== 36 || n.attributes.color || n.userData.edges) return;
  const o = new F.Matrix4();
  if (e.getMatrixAt(0, o), o.elements[5] <= 0 || Math.abs(o.elements[1]) + Math.abs(o.elements[9]) > 1e-4) return;
  const a = n.boundingBox.getSize(new F.Vector3()), r = n.boundingBox.getCenter(new F.Vector3()), i = new F.Vector3().setFromMatrixScale(o), s = a.x * i.x, l = a.y * i.y, c = a.z * i.z;
  if (Math.min(s, c) < 4 || l > Math.min(s, c) * 0.1) return;
  const f = new F.Vector3(), u = n.attributes.position;
  for (let p = 0; p < u.count; p++) {
    f.fromBufferAttribute(u, p).sub(r);
    for (const m of [
      "x",
      "y",
      "z"
    ]) if (Math.abs(Math.abs(f[m]) * 2 - a[m]) > 1e-5) return;
  }
  const d = (p) => Math.min(144, Math.ceil(p * 1.4)), h = new F.BoxGeometry(a.x, a.y, a.z, d(s), 1, d(c));
  return h.translate(r.x, r.y, r.z), h.clearGroups(), h.addGroup(0, h.index.count, 0), h.userData = n.userData, h.boundingBox = n.boundingBox.clone(), h.computeBoundingSphere(), {
    original: n,
    geometry: h,
    extent: new F.Vector4(r.x, r.z, a.x, a.z)
  };
}
function Ci(e) {
  return Za + `uniform float tick;
uniform vec4 waterGrid;
` + e.replace("#include <begin_vertex>", `
    #include <begin_vertex>
    vec2 span=waterGrid.zw;
    vec2 axis=vec2(length(instanceMatrix[0].xz),length(instanceMatrix[2].xz));
    vec2 delta=cameraPosition.xz-instanceMatrix[3].xz;
    vec2 eye=vec2(dot(delta,instanceMatrix[0].xz),dot(delta,instanceMatrix[2].xz))/(axis*axis);
    vec2 halfWidth=.5*span*axis;
    vec2 offset=clamp((waterGrid.xy-eye)*axis,-halfWidth,halfWidth);
    vec2 uvGrid=(position.xz-waterGrid.xy)/span+.5;
    vec2 left=asinh((offset-halfWidth)/19.);
    vec2 right=asinh((offset+halfWidth)/19.);
    vec2 warped=19.*sinh(mix(left,right,uvGrid));
    transformed.xz=waterGrid.xy+(warped-offset)/axis;
    vec2 waterXZ=(instanceMatrix*vec4(transformed,1.)).xz;
    // Fade displacement where the stretched grid cannot resolve a crest.
    float detail=1.-smoothstep(14.,42.,length(warped)*waterWind.w);
    transformed.y+=detail*swellAt(waterXZ,tick).z/max(.00001,instanceMatrix[1].y);`);
}
var er = Za + `
  vec4 waves(vec2 p,float t){
    vec2 d=waterWind.xy;
    mat2 basis=mat2(d.x,-d.y,d.y,d.x);
    vec2 q=basis*p-vec2(waterFlow.x,0.)*t;
    vec4 gust=texture2D(waveField,q*.008-vec2(.012,.002)*t)-.502;
    q+=gust.rg*vec2(.78,.58);
    vec4 a=texture2D(waveField,q*vec2(.052,.031)-vec2(.082,.006)*t)-.502;
    mat2 turn=mat2(.91,.4146,-.4146,.91);
    vec4 b=texture2D(waveField,turn*(q+a.rg*.18)*vec2(.137,.091)-vec2(.136,.025)*t)-.502;
    vec4 c=texture2D(waveField,(q+b.rg*.13)*vec2(.41,.24)-vec2(.216,-.026)*t)-.502;
    vec4 e=texture2D(waveField,q*vec2(1.06,.73)-vec2(.34,.04)*t)-.502;
    vec2 slope=vec2(.20,.116)*a.rg+vec2(.158,.12)*(b.rg*turn)
              +vec2(.126,.092)*c.rg+vec2(.079,.065)*e.rg;
    vec4 train=swellAt(p,t);
    train*=1.-smoothstep(.09,1.2,length(fwidth(p))*waterWind.w);
    slope*=waterFlow.y*(.71+.53*smoothstep(-.18,.22,gust.a));
    return vec4(train.xy+slope*basis,.44*a.b+.76*b.b+.66*c.b,
                train.w*.52+.72*a.a+.36*b.a+.18*gust.a);
  }
`, zi = `
  float aeration(vec2 p,float t,float crest,float nearBed,float wake){
    if(waterFlow.z<=0. && wake<=.001)return 0.;
    vec2 d=waterWind.xy;
    vec2 q=p-(.18+waterFlow.x)*d*t;
    vec4 wash=texture2D(waveField,q*.026,-.35)-.502;
    vec4 lace=texture2D(waveField,(q+wash.rg*.63)*.112,-.42)-.502;
    vec4 salt=texture2D(waveField,(q+lace.rg*.26)*.48,-.42)-.502;
    float seam=1.06*wash.a+.67*lace.a+.5*salt.a+.3*salt.g;
    float bank=nearBed;
    #ifdef WATER_BANK
      vec2 shoreUV=(p-bankBounds.xy)*bankBounds.zw;
      vec2 back=d*bankBounds.zw*(.8+1.3*waterFlow.w);
      float atRock=texture2D(bankMap,shoreUV).r;
      float lee=texture2D(bankMap,shoreUV-back).r;
      bank=max(bank,max(atRock,lee*.72)*smoothstep(.0,.006,interior(shoreUV)));
    #endif
    float spilling=smoothstep(.60,1.18,crest+.29*wash.g+.35*bank);
    float contact=bank*(.56+.37*crest+.49*wash.r);
    float white=max(contact,spilling*.72*(1.-waterFlow.w))*waterFlow.z;
    float bubbles=white+wake;
    return smoothstep(.36,.89,bubbles+seam)*smoothstep(.015,.22,bubbles);
  }
`, se = 96, ut = 9216, vt = 60, Si = `
  uniform sampler2D wakeMap;
  uniform vec4 wakeTiles[2];
  vec4 waterWake(vec2 p){
    vec4 result=vec4(0.);
    for(int i=0;i<2;i++){
      vec4 tile=wakeTiles[i];
      if(tile.w<=0.)continue;
      vec2 uv=.5+(p-tile.xy)*tile.z;
      vec2 border=min(uv,1.-uv);
      if(min(border.x,border.y)<.006)continue;
      vec4 field=texture2D(wakeMap,vec2(uv.x,.5*(uv.y+float(i))));
      result+=vec4((field.rgb*255.-128.)*vec3(.004,.004,.006),field.a)*tile.w;
    }
    return result;
  }
`, tr = new Float32Array(ut);
for (let e = 0; e < ut; e++) {
  const t = e % se, n = Math.floor(e / se), o = Math.max(0, 1 - Math.min(t, n, se - t - 1, se - n - 1) / 8);
  tr[e] = 0.978 - 0.42 * o * o;
}
var uo = new Bo(0, 0, 0, 0);
function Zo(e, t) {
  const n = new Bo(0, 0, 0, 0), o = e * ut * 4;
  let a, r, i, s, l, c, f = 1 / 0, u = 0;
  function d() {
    f = 1 / 0, u = 0, n.w = 0;
  }
  function h(w, C, b, A) {
    return f >= 4 || c !== b || l !== A ? 1 / 0 : Math.max(Math.abs(w - n.x), Math.abs(C - n.y)) / (c * se);
  }
  function p(w, C) {
    const b = Math.round((w - n.x) * 0.5 / c), A = Math.round((C - n.y) * 0.5 / c), x = 1 + Math.max(0, -b), I = 95 - Math.max(0, b), z = 1 + Math.max(0, -A), D = 95 - Math.max(0, A);
    s ??= new Float32Array(ut);
    for (const y of [
      a,
      r,
      i
    ]) {
      s.fill(0);
      for (let B = z; B < D; B++) {
        const M = (B + A) * se + b;
        s.set(y.subarray(M + x, M + I), B * se + x);
      }
      y.set(s);
    }
    n.x += b * c, n.y += A * c;
  }
  function m(w, C, b, A, x, I, z, D) {
    const y = h(w, C, b, A);
    y > 0.37 ? (a ??= new Float32Array(ut), r ??= new Float32Array(ut), i ??= new Float32Array(ut), a.fill(0), r.fill(0), i.fill(0), c = b, l && (l.tiles[e] = uo), l = A, l.tiles[e] = n, n.set(w, C, 1 / (c * se), 0)) : y > 0.3 && p(w, C), f = 0, D && (u = 1.25 * vt);
    const B = (w - n.x) / c + se / 2 - 0.5, M = (C - n.y) / c + se / 2 - 0.5, S = x / c;
    for (let P = Math.max(1, Math.ceil(M - S)); P <= Math.min(94, M + S); P++)
      if (!((P + 0.5 - se / 2) * c + n.y < l.min.z || (P + 0.5 - se / 2) * c + n.y > l.max.z))
        for (let k = Math.max(1, Math.ceil(B - S)); k <= Math.min(94, B + S); k++) {
          if ((k + 0.5 - se / 2) * c + n.x < l.min.x || (k + 0.5 - se / 2) * c + n.x > l.max.x) continue;
          const E = ((k - B) ** 2 + (P - M) ** 2) / (S * S);
          if (E >= 1) continue;
          const G = P * se + k, R = (4 * E - 1) * (1 - E) ** 2 * I;
          a[G] += R, r[G] += R, i[G] = Math.min(1, i[G] + z * (1 - E) ** 2);
        }
  }
  function g(w) {
    if (f >= 4) return;
    if (u = Math.max(0, u - w), f += w / vt, f >= 4) return d();
    const C = (2.4 / (vt * c)) ** 2, b = Math.max(1, Math.ceil((l.min.x - n.x) / c + se / 2 - 0.5)), A = Math.min(94, Math.floor((l.max.x - n.x) / c + se / 2 - 0.5)), x = Math.max(1, Math.ceil((l.min.z - n.y) / c + se / 2 - 0.5)), I = Math.min(94, Math.floor((l.max.z - n.y) / c + se / 2 - 0.5));
    for (let z = 0; z < w; z++) {
      for (let y = x; y <= I; y++) for (let B = b, M = y * se + B; B <= A; B++, M++) {
        const S = a[M], P = a[B === b && b > 1 ? M : M - 1] + a[B === A && A < 94 ? M : M + 1] + a[y === x && x > 1 ? M : M - se] + a[y === I && I < 94 ? M : M + se] - 4 * S;
        r[M] = S + (S - r[M]) * tr[M] + C * P, i[M] *= 0.96;
      }
      const D = r;
      r = a, a = D;
    }
    n.x += l.flow[0] * w / vt, n.y += l.flow[1] * w / vt;
  }
  function v() {
    if (f >= 4) return;
    const w = 0.5 / (4e-3 * c), C = 1 / (6e-3 * c);
    for (let b = 0; b < se; b++) for (let A = 0, x = b * se; A < se; A++, x++) {
      const I = o + x * 4, z = (A + 0.5 - se / 2) * c + n.x, D = (b + 0.5 - se / 2) * c + n.y;
      if (A === 0 || b === 0 || A === 95 || b === 95 || z < l.min.x || z > l.max.x || D < l.min.z || D > l.max.z) {
        t[I] = t[I + 1] = t[I + 2] = 128, t[I + 3] = 0;
        continue;
      }
      const y = a[x - 1], B = a[x + 1], M = a[x - se], S = a[x + se];
      t[I] = 128 + (y - B) * w, t[I + 1] = 128 + (M - S) * w, t[I + 2] = 128 + (4 * a[x] - y - B - M - S) * C, t[I + 3] = 255 * i[x];
    }
    n.w = Math.min(1, 4 - f);
  }
  return {
    reset: d,
    range: h,
    push: m,
    advance: g,
    pack: v,
    get age() {
      return f;
    },
    get evictionAge() {
      return u ? -u / vt : f;
    }
  };
}
function ki(e) {
  const t = [], n = new le();
  e.geometry.boundingBox || e.geometry.computeBoundingBox();
  for (let o = 0; o < e.count; o++)
    e.getMatrixAt(o, n), t.push(e.geometry.boundingBox.clone().applyMatrix4(n));
  return t;
}
function Bi(e, t, n, o) {
  const a = new Set((t.animation ?? []).filter(([, p]) => p === "bob").map(([p]) => p)), r = [], i = /* @__PURE__ */ new Set(), s = n.map(() => ({})), l = [], c = new le(), f = new Ce(), u = new O(), d = new O();
  function h(p, m) {
    const g = p.geometry;
    g.boundingBox || g.computeBoundingBox(), g.boundingBox.getSize(u), p.getMatrixAt(m, c);
    const v = c.elements, w = u.x * Math.hypot(v[0], v[1], v[2]), C = u.z * Math.hypot(v[8], v[9], v[10]), b = Math.min(1.65, 0.35 + 0.16 * Math.min(w, C)), A = [], x = p.userData.waterlines?.get(m);
    if (x) for (const I of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) A.push({ local: new O(I * x.length, x.height, z * x.beam) });
    else {
      const I = g.boundingBox.getCenter(d);
      for (const z of w > 1.8 ? [-0.4, 0.4] : [0]) for (const D of C > 1.8 ? [-0.4, 0.4] : [0]) A.push({ local: new O(I.x + z * u.x, I.y, I.z + D * u.z) });
    }
    r.push({
      mesh: p,
      index: m,
      points: A,
      radius: b
    });
  }
  if (a.size) {
    for (const p of e.children)
      if (!(!p.isInstancedMesh || o.has(p) || p.userData.surfaceKind === "water"))
        for (const [m, g] of (p.userData.objectIndices ?? []).entries()) {
          if (r.length >= 24) break;
          a.has(g) && h(p, m);
        }
  }
  return (p) => {
    let m = 0;
    for (const g of e.children) {
      const { movingInstances: v, liveCast: w } = g.userData;
      if (v && !i.has(g) && !o.has(g)) {
        i.add(g);
        for (const b of v) {
          if (r.length >= 48) break;
          a.has(g.userData.objectIndices?.[b]) || h(g, b);
        }
      }
      if (!w) continue;
      const C = g.getObjectByName("Live contact");
      for (let b = 0; b < (C?.count ?? 0); b++)
        C.getMatrixAt(b, c), d.setFromMatrixPosition(c), p(l[m++] ??= {}, d, d.y - 0.01, d.y + 1.8, 0.39);
    }
    l.length = m;
    for (const [g, { rig: v, spec: w }] of n.entries()) {
      const C = v.root.position;
      p(s[g], C, C.y, C.y + (w.height ?? 1.8), 0.39);
    }
    for (const { mesh: g, index: v, points: w, radius: C } of r) {
      g.getMatrixAt(v, c), f.copy(g.geometry.boundingBox).applyMatrix4(c);
      for (const b of w) p(b, d.copy(b.local).applyMatrix4(c), g.visible ? f.min.y : 1 / 0, f.max.y, C);
    }
  };
}
function Di({ scene: e, recipe: t, actors: n = [] }) {
  const o = new Uint8ClampedArray(ut * 8), a = new zt(new Uint8Array(o.buffer), se, 192);
  a.magFilter = a.minFilter = So, a.needsUpdate = !0;
  const r = [Zo(0, o), Zo(1, o)], i = [], s = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
  let c, f, u = 0, d = 0, h = !1;
  function p({ water: v, level: w, bounds: C, impacts: b, flow: A = [0, 0] }) {
    const x = [uo, uo];
    s.add(v);
    const I = i.length + v.count > 64 ? [C] : ki(v);
    for (const { min: z, max: D } of I) i.push({
      min: z,
      max: D,
      level: w,
      impacts: b,
      flow: A,
      tiles: x
    });
    return b && !l.has(b) && l.set(b, b.value.map(() => new O(0, 0, -10))), { uniforms: {
      wakeMap: { value: a },
      wakeTiles: { value: x }
    } };
  }
  function m(v, w, C, b, A, x, I, z) {
    const D = i.find(({ min: E, max: G, level: R, impacts: _ }) => (z ? _ === z : x <= R && R <= I) && v >= E.x && v <= G.x && w >= E.z && w <= G.z);
    if (!D) return;
    const y = C > 0.84 ? 0.32 : 0.1, [B, M] = r, S = B.range(v, w, y, D), P = M.range(v, w, y, D), k = Math.min(S, P) <= 0.37 ? S < P ? B : M : B.evictionAge > M.evictionAge ? B : M;
    !z && Math.min(S, P) > 0.37 && k.evictionAge < 0.2 || (k.push(v, w, y, D, C, b, A, z), h = !0);
  }
  function g(v, w, C, b, A) {
    if (d && C <= b && v.previous) {
      const x = v.previous, I = w.x - x.x, z = w.z - x.z, D = Math.hypot(I, z), y = D + Math.abs(w.y - x.y);
      if (y > 1e-4 && y < d * 20 + 0.12) {
        const B = Math.min(8, Math.max(1, Math.ceil(D / (A * 0.4)))), M = Math.min(0.075, 0.13 * y / B), S = Math.min(0.82, y / d * 0.12) * Math.min(1, y / B / 0.085);
        for (let P = 1; P <= B; P++) m(x.x + I * P / B, x.z + z * P / B, A, M, S, C, b);
      }
    }
    v.previous ??= new O(), v.previous.copy(w);
  }
  return {
    surface: p,
    update(v, w = !1) {
      if (d = v - f, f = v, w || !(d >= 0 && d <= 0.25)) {
        d = u = 0;
        for (const b of r) b.reset();
      }
      u += d * vt;
      const C = Math.floor(u + 1e-8);
      u -= C, h = !1;
      for (const b of r) b.advance(C);
      c ??= Bi(e, t, n, s), c(g);
      for (const [b, A] of l) for (let x = 0; x < A.length; x++) {
        const I = b.value[x];
        I.equals(A[x]) || (A[x].copy(I), !w && I.z >= 0 && m(I.x, I.y, 0.49, 0.091, 0.16, null, null, b));
      }
      if ((C || h) && r.some((b) => b.age < 4)) {
        for (const b of r) b.pack();
        a.needsUpdate = !0;
      }
    },
    dispose() {
      a.dispose();
    }
  };
}
function Po() {
  const t = new Float32Array(65536), n = new Float32Array(256);
  for (let r = 0; r < 256; r++) n[r] = Math.sin(r * 2 * Math.PI / 256);
  for (let r = 0; r < 40; r++) {
    const i = r * 2.39996, s = 5 + r * 11 % 17, l = Math.round(s * Math.cos(i)), c = Math.round(s * Math.sin(i));
    for (let f = 0, u = 0; f < 256; f++) for (let d = 0; d < 256; d++, u++) t[u] += n[d * l + f * c + 73 * r * r & 255] / s;
  }
  const o = new Uint8ClampedArray(256 * 256 * 4);
  for (let r = 0, i = 0; r < 256; r++) for (let s = 0; s < 256; s++, i++) {
    const l = t[r * 256 + (s - 1 & 255)], c = t[r * 256 + (s + 1 & 255)], f = t[(r - 1 & 255) * 256 + s], u = t[(r + 1 & 255) * 256 + s];
    o[4 * i] = 128 + 260 * (l - c), o[4 * i + 1] = 128 + 260 * (f - u), o[4 * i + 2] = 128 + 1e3 * (4 * t[i] - l - c - f - u), o[4 * i + 3] = 128 + 85 * t[i];
  }
  const a = new F.DataTexture(new Uint8Array(o.buffer), 256, 256);
  return a.wrapS = a.wrapT = F.RepeatWrapping, a.minFilter = F.LinearMipmapLinearFilter, a.magFilter = F.LinearFilter, a.generateMipmaps = !0, a.needsUpdate = !0, a;
}
function Fo(e, t) {
  const n = Array.from({ length: 4 }, () => new F.Vector3(0, 0, -10));
  let o = 0;
  return {
    impacts: { value: n },
    disturb(a) {
      return a?.object !== e || !a.point ? !1 : (n[o].set(a.point.x, a.point.z, t.value), o = (o + 1) % n.length, !0);
    }
  };
}
var Ei = `
  uniform vec3 impacts[4];
  vec2 rippleRings(vec2 p,float now){
    vec2 slope=vec2(0.);
    float resolution=1.-smoothstep(.035,.21,length(fwidth(p)));
    for(int i=0;i<4;i++){
      float age=now-impacts[i].z;
      if(age<0. || age>=3.)continue;
      vec2 d=p-impacts[i].xy;
      float radius=length(d);
      float front=radius-1.38*age;
      float amplitude=.29*exp(-front*front*5.8-1.08*age)*(1.-smoothstep(2.,3.,age));
      slope+=d/max(.06,radius)*amplitude*sin(23.*front-5.*age);
    }
    return resolution*slope;
  }
`, nr = Ei + `
  uniform sampler2D waveField,underColor,underDepth,mirrorDepth;
  uniform mat4 waterProjection,waterInverse;
  uniform vec2 waterPixels;
  uniform bool hasBed;
  // Axial depth from the actual projection, including camera range changes.
  float distanceAt(sampler2D tex,vec2 uv){
    float z=texture2D(tex,uv).x;
    vec4 v=waterInverse*vec4(uv*2.-1.,2.*z-1.,1.);
    return -v.z/v.w;
  }
  float interior(vec2 uv){
    vec2 edge=min(uv,1.-uv);
    return smoothstep(.0,.045,min(edge.x,edge.y));
  }
  #if defined(WATER_CURRENT) && defined(WATER_MIRROR)
  vec2 reflectionUV(vec2 st,vec2 delta,float surface,inout float travel){
    vec2 shift=clamp(delta*travel,vec2(-.07),vec2(.07));
    // Compress only outward bends within two shifts of the frame edge.
    // A quadratic shoulder keeps the lookup monotone all the way to it.
    vec2 room=mix(st,1.-st,step(vec2(0.),shift));
    vec2 edge=1.-clamp(.5*room/max(abs(shift),vec2(.0001)),0.,1.);
    shift*=1.-edge*edge;
    // A ray aimed at the far shore can land on a nearby piling, even
    // one in front of this water point. Use the shorter path for both
    // displacement and blur. Never extend a contact onto the far shore.
    float hitDepth=distanceAt(mirrorDepth,st+shift);
    float ratio=clamp((1.-surface/max(.001,hitDepth))/max(.0001,travel),0.,1.);
    travel*=ratio;
    return st+shift*ratio;
  }
  #endif
  // One refraction step from the flat-bed depth estimate. Reconstruct
  // the actual point to reject rails in front, above-water silhouettes
  // and depth discontinuities. Fall back to the undistorted sight line.
  vec3 refractedBed(vec3 pos,vec3 ray,vec2 screen,float gap,float depth,out float lengthInWater){
    float path=depth/max(.25,-ray.y);
    vec4 clip=waterProjection*vec4(pos+mat3(viewMatrix)*ray*path,1.);
    vec2 uv=.5+.5*clip.xy/max(.001,clip.w);
    vec4 hit=waterInverse*vec4(uv*2.-1.,texture2D(underDepth,uv).x*2.-1.,1.);
    vec3 offset=(hit.xyz/hit.w-pos)*mat3(viewMatrix);
    float valid=interior(uv)*smoothstep(.0,.025,-offset.y)*smoothstep(.0,.025,pos.z-hit.z/hit.w);
    valid*=1.-smoothstep(.10,.6,length(offset-ray*path));
    lengthInWater=mix(gap*length(pos)/max(.001,-pos.z),length(offset),valid);
    return mix(texture2D(underColor,screen).rgb,texture2D(underColor,uv).rgb,valid);
  }
  // Unpolarised dielectric reflectance at an air / water boundary.
  float reflectance(float cosine){
    float a=clamp(cosine,0.,1.);
    float b=sqrt(1.-.75*.75*(1.-a*a));
    vec2 c=vec2(a,.75*a),d=vec2(.75*b,b);
    vec2 f=(c-d)/(c+d);
    return .5*dot(f,f);
  }
`, Pi = `
  vec4 waves(vec2 p,float t){
    vec2 drift=vec2(.069,.19)*t;
    vec4 a=texture2D(waveField,p*vec2(.049,.087)-drift*.052)-.502;
    mat2 turn=mat2(.8,.6,-.6,.8);
    vec2 q=p+vec2(.084,.13)*a.a;
    vec4 b=texture2D(waveField,turn*q*vec2(.187,.28)+drift*.14)-.502;
    vec4 c=texture2D(waveField,q*vec2(.49,.93)-drift*.305)-.502;
    vec2 slope=vec2(.092,.147)*a.rg+(b.rg*turn)*.105+c.rg*.074;
    return vec4(slope,.46*a.b+.82*b.b+.61*c.b,a.a+.42*b.a);
  }
`, Fi = (e, t) => `
  vec4 swell=waves(wPosition.xz,tick);
  vec4 disturbed=${t ? "waterWake(wPosition.xz)" : "vec4(0.)"};
  vec2 gradient=swell.xy+disturbed.xy+${t ? ".55*" : ""}rippleRings(wPosition.xz,${e});
  #ifdef WATER_SKIN
    // Thin floodwater picks up short waves from the body underneath.
    // Do not shade the bottom of the transparent box as a second surface.
    if(!gl_FrontFacing&&cameraPosition.y>wPosition.y)discard;
    vec4 capillary=texture2D(waveField,wPosition.xz*vec2(.39,.78)+.12*swell.w-tick*vec2(.035,.16))-.502;
    gradient+=1.6*swell.xy+vec2(.067,.096)*capillary.rg;
  #endif
  vec3 baseNormal=normal*mat3(viewMatrix);
  float topFace=smoothstep(.65,.95,baseNormal.y);
  vec3 waterNormal=normalize(baseNormal+vec3(gradient.x,0.,gradient.y)*topFace);
  normal=mat3(viewMatrix)*waterNormal;
`, ji = (e, t) => `
  // Reflect the lookup point across the capture plane. This also
  // compensates for displaced crests and shallow transparent overlays.
  vec3 lookupPoint=wPosition;
  #ifdef WATER_MIRROR
    lookupPoint.y=2.*mirrorLevel-wPosition.y;
  #endif
  vec4 p=reflected*vec4(lookupPoint,1.);
  if(${t ? "p.w>.001 && " : ""}cameraPosition.y>wPosition.y && topFace>0.){
    vec3 eye=normalize(cameraPosition-wPosition);
    float fresnel=reflectance(dot(eye,waterNormal));
    vec3 reflectedRay=reflect(-eye,waterNormal);
    #ifdef WATER_MIRROR
    vec2 st=.5+.5*p.xy/p.w;
    // A piling meeting the water barely moves at the contact. Farther
    // away, its reflection is broken up by the full reflected ray angle.
    float travel=clamp(1.-p.w/max(.001,distanceAt(mirrorDepth,st)),0.,1.);
    vec3 bend=reflectedRay-reflect(-eye,vec3(0.,1.,0.));
    vec4 offset=reflected*vec4(bend,0.);
    vec2 delta=.5*(offset.xy-offset.w*p.xy/p.w);
    #ifdef WATER_CURRENT
      vec2 centre=reflectionUV(st,delta,p.w,travel);
      vec3 mirror=texture2D(lake,centre).rgb;
    #else
      vec2 uv=st+clamp(delta*travel,vec2(-.07),vec2(.07));
      vec3 mirror=texture2D(lake,mix(st,uv,interior(uv))).rgb;
    #endif
    #else
    // Other levels and water slots on mixed geometry reflect the filtered
    // sky. Sampling the dominant plane here would pull in the wrong shore.
    vec3 mirror=totalSpecular+.55*totalDiffuse;
    #ifdef USE_ENVMAP
      mirror+=getIBLRadiance(mat3(viewMatrix)*eye,normal,.19);
    #endif
    #endif
    #ifdef WATER_CURRENT
      // The direct-light loop already shadows each lamp separately.
      // Only a blocker along the sun ray can dim glints and caustics.
      float visibility=1.;
      #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
        DirectionalLightShadow shade=directionalLightShadows[0];
        if(receiveShadow)visibility=getShadow(directionalShadowMap[0],shade.shadowMapSize,
          shade.shadowIntensity,shade.shadowBias,shade.shadowRadius,vDirectionalShadowCoord[0]);
      #endif
    #else
      float visibility=getShadowMask();
    #endif
    vec3 key=directionalLights[0].color*visibility;
    vec3 sun=directionalLights[0].direction*mat3(viewMatrix);
    float sparkle=clamp(dot(reflectedRay,sun),0.,1.);
    vec3 glint=key*(.046*pow(sparkle,82.)+1.1*pow(sparkle,1200.));
    float nearBed=0.;
    // Keep local lamps, the author's colour and a little broad sky fill.
    #ifdef WATER_MIRROR
      vec3 body=totalDiffuse*(.66+.44*swell.w)+.24*totalSpecular;
      #ifdef WATER_SKIN
        // Most of the diffuse term already reaches the eye through
        // the lower water layer. Keep reflected lamps and wave focusing.
        float focus=smoothstep(.08,.43,swell.z+disturbed.z+.48*capillary.z);
        body=totalDiffuse*(.12+.22*focus+.06*swell.w)+totalSpecular*(.13+.77*focus);
      #endif
    #else
      // Inlaid model canals can sit millimetres above the base. Keep
      // their authored colour legible where no separate bed is modelled.
      vec3 body=totalDiffuse*clamp(1.04+.47*swell.w+.56*swell.z,.25,1.85)+.24*totalSpecular;
      body+=diffuseColor.rgb*(.23+.4*fresnel);
    #endif
    if(hasBed){
      vec2 screenUV=gl_FragCoord.xy/waterPixels;
      float gap=distanceAt(underDepth,screenUV)-vViewPosition.z;
      if(gap>0. && gap<7.){
        // Project the refracted ray onto the first visible layer. Reject
        // foreground silhouettes rather than pulling them into the water.
        vec3 ray=refract(-eye,waterNormal,.75);
        float depth=gap*max(.0,eye.y)*length(vViewPosition)/vViewPosition.z;
        nearBed=1.-smoothstep(.06,.64,depth);
        float path;
        vec3 bed=refractedBed(-vViewPosition,ray,screenUV,gap,depth,path);
        // Trace sun and eye through the same interface to find where
        // a crest concentrates light on the submerged surface.
        vec3 down=refract(-sun,vec3(0.,1.,0.),.75);
        vec2 entry=wPosition.xz+ray.xz*path-down.xz*depth/max(.25,-down.y);
        float focus=waves(entry,tick).z;
        #ifdef WATER_WAKE
          focus+=waterWake(entry).z;
        #endif
        float bands=smoothstep(.04,.35,focus)*smoothstep(.01,.28,depth);
        bed*=1.+key*bands*.38;
        vec3 through=exp(-vec3(1.52,.75,.54)*path);
        float clarity=.81;
        #ifndef WATER_MIRROR
          clarity=mix(.08,clarity,smoothstep(.16,.55,depth));
        #endif
        body=mix(body,bed,through*clarity*(1.-smoothstep(3.,7.,gap)));
      }
    }
    float weight=.082+.88*fresnel;
    #ifdef WATER_SKIN
      weight=.165+.82*fresnel;
    #endif
    ${e?.scatter ?? ""}
    #ifdef WATER_CURRENT
      // Transmitted light is strongest on the thin, backlit tip.
      float lift=waterFlow.z*smoothstep(.16,1.02,swell.w);
      body+=vec3(.015,.082,.075)*key*lift*(.25+.75*max(0.,dot(-eye,sun)));
      glint+=waterFlow.z*key*(.048*pow(sparkle,28.)+4.1*pow(sparkle,1800.));
      #ifdef WATER_MIRROR
        vec2 spread=vec2(.001,.009)*travel*waterFlow.y*interior(centre);
        mirror=.52*mirror+.24*(texture2D(lake,centre-spread).rgb+texture2D(lake,centre+spread).rgb);
      #endif
    #endif
    vec3 water=mix(body,mirror,weight)+glint+totalEmissiveRadiance;
    #ifdef WATER_CURRENT
      float foam=aeration(wPosition.xz,tick,swell.w,nearBed,disturbed.w);
      #ifdef WATER_PAINT
        vec2 address=(wPosition.xz-foamDomain.xy+gradient*.64)*foamDomain.zw;
        vec2 marks=texture2D(foamPaint,address).rg;
        float paint=marks.r;
        #ifdef WATER_SKIN
          paint=marks.g;
        #endif
        float flecks=smoothstep(.08,.38,swell.z+.27*swell.w+disturbed.z);
        foam=max(foam,paint*(.018+.58*flecks));
      #endif
    #elif defined(WATER_WAKE)
      float foam=smoothstep(.06,.88,disturbed.w);
    #endif
    #if defined(WATER_CURRENT) || defined(WATER_WAKE)
      vec3 light=.27*irradiance+key*(.29+.32*max(0.,dot(waterNormal,sun)));
      water=mix(water,light*vec3(.88,.97,1.),foam*.84);
    #endif
    outgoingLight=mix(outgoingLight,water,topFace);
  }
`, _i = `
   if(cameraPosition.y<wPosition.y && abs(baseNormal.y)>.65){
    // Seen from inside, only a cone of refracted rays reaches the room.
    // Beyond the critical angle the surface mirrors the submerged tank.
    vec3 eye=normalize(cameraPosition-wPosition);
    vec3 n=normalize(vec3(-gradient.x,-1.,-gradient.y));
    float cosine=clamp(dot(n,eye),0.,1.);
    vec3 ray=refract(-eye,n,1./.75);
    float window=smoothstep(.6614,.703,cosine);
    vec3 bent=reflect(-eye,n)-reflect(-eye,vec3(0.,-1.,0.));
    vec2 st=.5+.5*p.xy/max(.001,p.w);
    vec4 delta=reflected*vec4(bent,0.);
    vec2 uv=st+.5*(delta.xy-delta.w*(2.*st-1.));
    vec3 tank=texture2D(lake,mix(st,uv,interior(uv))).rgb;
    vec3 room=vec3(.48,.74,.8);
    if(hasBed && window>0.){
     vec2 screenUV=gl_FragCoord.xy/waterPixels;
     vec4 clip=waterProjection*vec4(-vViewPosition+mat3(viewMatrix)*ray*9.,1.);
     // Limit shear continuously as a ray approaches the viewport edge.
     // Mixing raw UVs with the unbent lookup there would fold the roof.
     vec2 offset=.5+.5*clip.xy/max(.001,clip.w)-screenUV;
     vec2 roomLeft=mix(screenUV,1.-screenUV,step(vec2(0.),offset));
     vec2 through=screenUV+offset*roomLeft/max(roomLeft+abs(offset),vec2(.0001));
     float gap=distanceAt(underDepth,through)-vViewPosition.z;
     room=mix(texture2D(underColor,screenUV).rgb,texture2D(underColor,through).rgb,smoothstep(.01,.3,gap));
    }
    float fresnel=reflectance(sqrt(max(0.,1.-(1.-cosine*cosine)/(.75*.75))));
    outgoingLight=mix(tank,room,window*(1.-fresnel));
   }
`;
function or(e, t, n) {
  const o = n ?? Po(), a = new F.WebGLRenderTarget(1, 1, {
    type: t,
    depthTexture: new F.DepthTexture(1, 1)
  });
  e.depthTexture = new F.DepthTexture(1, 1);
  const r = {
    waveField: { value: o },
    mirrorDepth: { value: e.depthTexture },
    underColor: { value: a.texture },
    underDepth: { value: a.depthTexture },
    waterPixels: { value: new F.Vector2() },
    waterProjection: { value: new F.Matrix4() },
    waterInverse: { value: new F.Matrix4() }
  };
  let i = !0;
  function s(l, c, f) {
    const { width: u, height: d } = f;
    if (!(!i && a.width === u && a.height === d)) {
      a.setSize(u, d), r.waterPixels.value.set(u, d), r.waterProjection.value.copy(c.projectionMatrix), r.waterInverse.value.copy(c.projectionMatrixInverse);
      try {
        l.initRenderTarget(a), l.copyTextureToTexture(f.texture, a.texture), l.copyTextureToTexture(f.depthTexture, a.depthTexture), i = !1;
      } finally {
        l.setRenderTarget(f);
      }
    }
  }
  return {
    shared: r,
    snapshot: s,
    invalidate() {
      i = !0;
    },
    dispose() {
      a.dispose(), n || o.dispose();
    }
  };
}
function Gi(e, t, n) {
  const { shared: o, snapshot: a, invalidate: r, dispose: i } = or(e, t, n);
  function s(l, { impacts: c, level: f, paint: u, mirrorLevel: d, classic: h, swim: p, lagoon: m, mirror: g, mixed: v, motion: w, wake: C, bank: b, grid: A }) {
    const x = { value: !1 }, I = p && g && !l.transparent && !h, z = !m && !p, D = { ...l.defines };
    g && (D.WATER_MIRROR = 1), u && (D.WATER_PAINT = 1), g && l.transparent && f > d + 0.01 && (D.WATER_SKIN = 1, l.forceSinglePass = !0), z && (D.WATER_CURRENT = 1), C && (D.WATER_WAKE = 1), b && (D.WATER_BANK = 1), A && (D.WATER_GRID = 1), m && (D.CUSTOM_LAGOON = 1), l.defines = D, l.onBeforeRender = (M, S, P) => {
      const k = M.getRenderTarget();
      g && o.waterInverse.value.copy(P.projectionMatrixInverse), x.value = !1, !(v || !I && P.position.y <= f || l.transparent || !k?.depthTexture || k === e || k.samples || k.texture.generateMipmaps) && (a(M, P, k), x.value = !0);
    };
    const y = z ? er + zi : m?.waves ?? Pi, B = (u ? `uniform sampler2D foamPaint;
uniform vec4 foamDomain;
` : "") + (g ? `uniform float mirrorLevel;
` : "") + (p ? `uniform float swimTime;
` : "") + (b ? `uniform vec4 bankBounds;
uniform sampler2D bankMap;
` : "") + (C ? Si : "");
    return {
      swimming: !!p,
      underwater: I,
      compile(M) {
        Object.assign(M.uniforms, o, {
          impacts: c,
          hasBed: x,
          mirrorLevel: { value: d }
        }, w.uniforms, C?.uniforms, b, u), p && (M.uniforms.swimTime = p.clock), m && (M.vertexShader = m.vertex(M.vertexShader)), A && (M.uniforms.waterGrid = { value: A.extent }, M.vertexShader = Ci(M.vertexShader)), M.fragmentShader = B + nr + y + M.fragmentShader.replace("#include <shadowmap_pars_fragment>", `#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`).replace("#include <opaque_fragment>", ji(m, g) + (I ? _i : "") + `  #include <opaque_fragment>
`);
      },
      normals: Fi(p ? "swimTime" : "tick", C)
    };
  }
  return {
    bind: s,
    invalidate: r,
    dispose: i
  };
}
var ar = /* @__PURE__ */ Symbol("waveProfile"), Ri = [
  ["quiet", /\b(quiet|mirror|reflecting|still|ink|dew|falls|waterfall|cascade)\b/],
  ["pool", /\b(pools?|tanks?|basin|fountain|baths?)\b/],
  ["river", /\b(river|stream|creek|brook|canal|rapids|nile)\b/],
  ["lake", /\b(lake|lagoon|laguna|tarn|pond|bay|harbou?r|cove|inlet|oasis|reservoir)\b/],
  ["ocean", /\b(ocean|sea|surf|breakers|swell)\b/]
];
function ea(e) {
  return e.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/([A-Z])([A-Z][a-z])/g, "$1 $2").toLowerCase().replace(/[_\d-]+/g, " ").replace(/water\b/g, " water");
}
function ta(e) {
  const t = /(?:^| )(pos|neg) ?([xz])$/.exec(e);
  if (!t) return;
  const n = t[1] === "neg" ? -1 : 1;
  return t[2] === "x" ? [n, 0] : [0, n];
}
function Li(e, t, n, o) {
  const a = e.geometry.userData.name ?? "", r = t.slots?.[a];
  let i;
  if (r) {
    if (o !== void 0 && !r.includes(o) || (i = o === void 0 ? r : [o], !i.length || i.some((u) => t.surfaces?.[u]?.kind !== "water"))) return null;
  } else {
    if (o !== void 0 || e.userData.surfaceKind !== "water") return null;
    i = /* @__PURE__ */ new Set();
    for (const u of e.userData.objectIndices ?? []) i.add(t.objects?.[u]?.[1] ?? "");
    i.size || i.add("");
  }
  if (e.userData.swim) return {
    kind: "pool",
    direction: [-1, 0]
  };
  if (!r && i.size === 1) {
    const u = t.surfaces?.[i.values().next().value]?.[ar];
    if (u) return u;
  }
  const s = ea(a), l = ta(s);
  let c, f;
  for (const u of i) {
    const d = ea(u), h = s + " " + d, p = Ri.find(([, g]) => g.test(h))?.[0] ?? "quiet", m = ta(d) ?? l;
    if (c && c !== p || f && m && (f[0] !== m[0] || f[1] !== m[1])) return {
      kind: "quiet",
      direction: [-1, 0]
    };
    c = p, f ??= m;
  }
  return !f && c === "river" && (f = n && n.max.x - n.min.x > n.max.z - n.min.z ? [1, 0] : [0, 1]), {
    kind: c,
    direction: f ?? [-1, 0]
  };
}
function Ti(e, t, { level: n, bounds: o, profile: a }) {
  const r = a.kind === "river";
  if (!r && a.kind !== "ocean") return;
  const i = r ? 1.25 : 3.8, s = new F.Matrix4(), l = new F.Box3(), c = new F.Box3(), f = new F.Vector3(), u = new F.Vector3(), d = new F.Vector3(), h = new F.Vector3(), p = new F.Vector3(), m = [], g = new Set(t.animation?.map(([S]) => S));
  let v = 4e5;
  for (const S of e.children) {
    if (!S.visible || !S.isInstancedMesh || !S.castShadow || S.userData.surfaceKind === "water") continue;
    const P = S.geometry, k = S.userData.objectIndices;
    if (!(!k || !P.index || t.slots?.[P.userData.name]?.some((E) => t.surfaces?.[E]?.kind === "water"))) {
      P.boundingBox || P.computeBoundingBox();
      for (let E = 0; E < S.count && v > 0; E++) {
        if (g.has(k[E]) || S.userData.movingInstances?.has(E) || (S.getMatrixAt(E, s), l.copy(P.boundingBox).applyMatrix4(s), l.min.y >= n - 0.012 || l.max.y <= n + 0.025 || !o.intersectsBox(l))) continue;
        const { index: G, attributes: { position: R } } = P;
        if (!(G.count / 3 > v)) {
          v -= G.count / 3;
          for (let _ = 0; _ < G.count; _ += 3) {
            f.fromBufferAttribute(R, G.array[_]).applyMatrix4(s), u.fromBufferAttribute(R, G.array[_ + 1]).applyMatrix4(s), d.fromBufferAttribute(R, G.array[_ + 2]).applyMatrix4(s);
            const T = f.y < n, j = u.y < n, L = d.y < n;
            if (T === j && T === L) continue;
            const Q = T === j ? d : T === L ? u : f, U = Q === f ? u : f, N = Q === d ? u : d;
            h.lerpVectors(Q, U, (n - Q.y) / (U.y - Q.y)), p.lerpVectors(Q, N, (n - Q.y) / (N.y - Q.y)), c.expandByPoint(h).expandByPoint(p), m.push(h.x, h.z, p.x, p.z);
          }
        }
      }
    }
  }
  if (!m.length || (c.intersect(o), c.isEmpty())) return;
  c.expandByScalar(i * 2);
  const { min: w, max: C } = c, b = Math.max(i / 10, (C.x - w.x) / 510, (C.z - w.z) / 510), A = Math.ceil((C.x - w.x) / b) + 2, x = Math.ceil((C.z - w.z) / b) + 2, I = new Uint8Array(A * x), z = w.x - b, D = w.z - b;
  for (let S = 0; S < m.length; S += 4) {
    const P = (m[S] - z) / b, k = (m[S + 1] - D) / b, E = (m[S + 2] - m[S]) / b, G = (m[S + 3] - m[S + 1]) / b, R = Math.max(1, Math.ceil(Math.max(Math.abs(E), Math.abs(G)))), _ = E ? (0 - P) / E : 0, T = E ? (A - P) / E : 1, j = G ? (0 - k) / G : 0, L = G ? (x - k) / G : 1, Q = Math.ceil(R * Math.max(0, Math.min(_, T), Math.min(j, L))), U = Math.floor(R * Math.min(1, Math.max(_, T), Math.max(j, L)));
    for (let N = Q; N <= U; N++) {
      const q = Math.floor(P + E * N / R), V = Math.floor(k + G * N / R);
      q > 0 && q < A - 1 && V > 0 && V < x - 1 && (I[q + V * A] = 255);
    }
  }
  const y = Math.min(210, Math.round(255 * b / i)), B = Math.round(y * Math.SQRT2);
  for (const S of [1, -1]) for (let P = 1; P < x - 1; P++) for (let k = 1; k < A - 1; k++) {
    const E = S > 0 ? P * A + k : (x - 1 - P) * A + (A - 1 - k), G = E - S * A;
    I[E] = Math.max(I[E], I[E - S] - y, I[G] - y, I[G - 1] - B, I[G + 1] - B);
  }
  const M = new F.DataTexture(I, A, x, F.RedFormat);
  return M.magFilter = M.minFilter = F.LinearFilter, M.needsUpdate = !0, {
    bankMap: { value: M },
    bankBounds: { value: new F.Vector4(z, D, 1 / (A * b), 1 / (x * b)) }
  };
}
function Qi(e, t, n, o) {
  const a = new F.Box3(), r = new F.Vector3(), i = new F.Matrix4(), s = [];
  let l;
  for (const c of e.children) {
    if (!c.isInstancedMesh || !c.count) continue;
    const f = c.geometry, u = t.slots?.[f.userData.name], d = (C) => t.surfaces?.[C]?.kind === "water";
    if (u ? !u.some(d) : c.userData.surfaceKind !== "water") continue;
    const h = u && u.length > 1;
    if (!n && h) continue;
    f.boundingBox || f.computeBoundingBox();
    const p = new F.Box3();
    let m, g = 0, v = !h;
    for (let C = 0; C < c.count; C++) {
      c.getMatrixAt(C, i), a.copy(f.boundingBox).applyMatrix4(i), p.union(a), a.getSize(r);
      const b = o ? i.elements[13] : a.max.y;
      (r.y > Math.min(r.x, r.z) * 0.15 || Math.abs(b - (m ?? b)) > 0.01) && (v = !1), m = b, g += r.x * r.z;
    }
    if ((!(g > 0) || !Number.isFinite(g)) && (v = !1), !v && !n) continue;
    const w = {
      water: c,
      level: v ? m : p.min.y,
      bounds: p,
      area: g,
      flat: v,
      mixed: h,
      slots: u
    };
    v && g > (l?.area ?? 0) && (l = w), s.push(w);
  }
  return {
    sheets: s,
    dominant: l
  };
}
function Ui(e, t, n, o, a, r, i, s, l, c, f = a.level) {
  const { water: u, level: d } = a, h = u.userData.swim, p = Gi(r, i, h?.field), m = [], g = /* @__PURE__ */ new Map(), v = l?.overlay(e, t, u);
  v && (v.visible = !1);
  const w = o.filter((z) => {
    if (!z.flat) return !1;
    const D = z.level - d;
    if (Math.abs(D) < 0.01) return !0;
    const { min: y, max: B } = z.bounds, M = a.bounds, S = z.water.material;
    return D > 0 && D <= 0.15 && B.y - y.y <= 0.15 && !z.water.userData.swim && (Array.isArray(S) ? S[0] : S).transparent && y.x >= M.min.x && B.x <= M.max.x && y.z >= M.min.z && B.z <= M.max.z;
  }).map((z) => z.water), C = !n.software && a.flat ? Di({
    scene: e,
    recipe: t,
    actors: n.cast?.actors
  }) : null;
  let b, A, x = !1, I = !1;
  for (const z of o) {
    const { water: D, bounds: y, mixed: B, slots: M } = z, S = D.material, P = D.castShadow, k = D.renderOrder, E = w.includes(D), G = D.userData.swim, R = /* @__PURE__ */ new Map(), _ = (Array.isArray(S) ? S : [S]).map((T, j) => {
      const L = Li(D, t, y, M?.[j]);
      if (!L) return T;
      const Q = G?.ripples ?? Fo(D, s);
      R.set(j, Q);
      const U = T.clone(), N = Xa(L, y);
      z === a && a.flat && !v && !n.software && (A = Ii(D, L.kind), A && L.conditions && (n.swellUniforms = N.uniforms), b = Ti(e, t, {
        ...z,
        profile: L
      }));
      const q = p.bind(U, {
        impacts: Q.impacts,
        level: z.level,
        swim: G,
        mirror: E,
        mixed: B,
        motion: N,
        paint: E ? n.foam : null,
        mirrorLevel: f,
        classic: n.classicWater,
        grid: z === a ? A : null,
        lagoon: z === a && v ? l : null,
        wake: z.flat ? C?.surface({
          water: D,
          level: z.level,
          bounds: y,
          impacts: Q.impacts,
          flow: N.flow
        }) : null,
        bank: z === a ? b : null
      });
      return q.underwater && (U.side = F.DoubleSide, G.optics = !0), c(U, T, q), U;
    });
    B || (D.castShadow = !1, _[0].transparent || (D.renderOrder = 11, I = !0)), D.material = Array.isArray(S) ? _ : _[0], g.set(D, R), m.push(() => {
      for (const T of R.keys()) _[T].dispose();
      D.material = S, D.castShadow = P, D.renderOrder = k, G && delete G.optics;
    });
  }
  return {
    waters: w,
    displaced: !!A,
    needsBed: I,
    disturb(z) {
      return g.get(z?.object)?.get(z.face?.materialIndex ?? 0)?.disturb(z) ?? !1;
    },
    update(z) {
      if (n.reducedMotion && !x) for (const D of g.values()) for (const y of D.values()) for (const B of y.impacts.value) B.z = -10;
      x = n.reducedMotion, C?.update(z, x);
    },
    begin() {
      A && (u.geometry = A.geometry);
    },
    end() {
      A && (u.geometry = A.original);
    },
    invalidate: p.invalidate,
    dispose() {
      for (const z of m) z();
      A?.geometry.dispose(), v && (v.visible = !0), b?.bankMap.value.dispose(), C?.dispose(), p.dispose();
    }
  };
}
function Ni(e, t, n, o, a) {
  e.customProgramCacheKey = () => t.customProgramCacheKey() + (a?.swimming ? "/reflection/swim" : "/reflection"), e.onBeforeCompile = (r, i) => {
    t.onBeforeCompile(r, i, a?.normals), r.uniforms.lake = { value: n.texture }, r.uniforms.reflected = { value: o }, r.fragmentShader = `uniform sampler2D lake;
uniform mat4 reflected;
` + r.fragmentShader, a?.compile(r);
  };
}
function Oi(e, t, n, o, a, r, i) {
  const s = { value: !1 }, l = new F.ShaderMaterial({
    side: F.DoubleSide,
    lights: !0,
    uniforms: {
      ...F.UniformsUtils.clone(F.UniformsLib.lights),
      ...o.shared,
      hasBed: s,
      mirror: { value: e.texture },
      reflected: { value: t },
      time: n,
      impacts: a,
      tint: { value: i.color },
      level: { value: r }
    },
    vertexShader: `
    #include <common>
    #include <shadowmap_pars_vertex>
    uniform float time;
    varying vec3 p;
    varying vec2 tilt;
    void main(){
      vec4 worldPosition=modelMatrix*instanceMatrix*vec4(position,1.);
      // Two crossing gravity waves move the waterline by less than 2 cm.
      vec2 k=vec2(1.07,.69),l=vec2(-.74,1.83);
      vec2 phase=vec2(dot(worldPosition.xz,k),dot(worldPosition.xz,l))
        -time*sqrt(9.81*vec2(length(k),length(l)));
      vec2 amplitude=vec2(.011,.007);
      worldPosition.y+=dot(amplitude,sin(phase));
      vec2 run=amplitude*cos(phase);
      tilt=-k*run.x-l*run.y;
      p=worldPosition.xyz;
      vec3 transformedNormal=mat3(viewMatrix)*vec3(tilt.x,1.,tilt.y);
      vec4 mvPosition=viewMatrix*worldPosition;
      #include <shadowmap_vertex>
      gl_Position=projectionMatrix*mvPosition;
    }`,
    fragmentShader: nr + `
    #include <common>
    #include <lights_pars_begin>
    #include <shadowmap_pars_fragment>
    varying vec3 p;
    varying vec2 tilt;
    uniform sampler2D mirror;
    uniform mat4 reflected;
    uniform float level,time;
    uniform vec3 tint;
    // Mip-filter the short wind ripples as they recede. Reuse their
    // curvature for light focused on the submerged timber.
    vec4 ripples(vec2 q){
      vec4 a=texture2D(waveField,q*vec2(.071,.12)-time*vec2(.012,.047))-.502;
      mat2 turn=mat2(.8,.6,-.6,.8);
      q+=.12*a.rg;
      vec4 b=texture2D(waveField,(turn*q)*vec2(.22,.31)+time*vec2(.05,.083))-.502;
      vec4 c=texture2D(waveField,q*vec2(.52,.91)-time*vec2(.028,.14))-.502;
      return vec4(vec2(.077,.148)*a.rg+(b.rg*turn)*.107+.064*c.rg,.69*a.b+.85*b.b+.52*c.b,a.b+.34*b.b);
    }
    void main(){
      vec3 eye=normalize(cameraPosition-p);
      vec4 wave=ripples(p.xz);
      vec2 slope=tilt+wave.xy+rippleRings(p.xz,time);
      vec3 n=normalize(vec3(slope.x,1.,slope.y));
      vec3 ray=reflect(-eye,n);
      vec3 planar=reflect(-eye,vec3(0.,1.,0.));
      vec4 lookup=reflected*vec4(p.x,2.*level-p.y,p.z,1.);
      vec2 st=.5+.5*lookup.xy/max(.001,lookup.w);
      // The ray bends only over the distance beyond the water. A pile
      // entering the surface stays attached to its own reflection.
      float hitDepth=distanceAt(mirrorDepth,st);
      float travel=clamp(1.-lookup.w/max(.001,hitDepth),0.,1.);
      vec4 bend=reflected*vec4(ray-planar,0.);
      vec2 delta=.5*(bend.xy-bend.w*(2.*st-1.))*travel;
      vec2 uv=st+clamp(delta,vec2(-.088),vec2(.088));
      vec3 reflection=texture2D(mirror,mix(st,uv,interior(uv))).rgb;

      vec3 sun=vec3(0.,1.,0.),key=vec3(0.);
      #if NUM_DIR_LIGHTS > 0
        sun=directionalLights[0].direction*mat3(viewMatrix);
        key=directionalLights[0].color;
      #endif
      #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
        DirectionalLightShadow shade=directionalLightShadows[0];
        key*=getShadow(directionalShadowMap[0],shade.shadowMapSize,shade.shadowIntensity,
          shade.shadowBias,shade.shadowRadius,vDirectionalShadowCoord[0]);
      #endif
      vec3 fill=vec3(.28);
      #if NUM_HEMI_LIGHTS > 0
        fill=hemisphereLights[0].skyColor;
      #endif
      // Follow the refracted sight line into the green water. A short
      // scattering length keeps the pattern distinct near the surface.
      vec3 refracted=refract(-eye,n,.75);
      vec3 down=refract(-sun,vec3(0.,1.,0.),.75);
      vec2 crossing=refracted.xz/max(.25,-refracted.y)-down.xz/max(.25,-down.y);
      // A band of converging wave curvatures focuses at a given
      // depth. Fade the narrow bands before they become subpixel.
      vec4 entryWave=ripples(p.xz+.57*crossing);
      float focus=1.-smoothstep(.003,.043,abs(entryWave.w-.08));
      focus*=smoothstep(-.11,.19,entryWave.z)*(1.-smoothstep(.032,.26,length(fwidth(p.xz))));
      float spread=smoothstep(.06,.44,entryWave.z)+.43*smoothstep(.04,.35,wave.z);
      vec3 energy=.76*fill+.07*key*max(0.,dot(n,sun));
      vec3 body=(tint*vec3(.85,.95,.84)+vec3(.008,.009,.005))*energy;
      body+=(.44*fill+.045*key)*vec3(.076,.45,.37)*(.61*focus+.83*spread);
      vec3 pos=(viewMatrix*vec4(p,1.)).xyz;
      if(hasBed){
        vec2 screen=gl_FragCoord.xy/waterPixels;
        float gap=distanceAt(underDepth,screen)+pos.z;
        if(gap>0. && gap<7.){
          float depth=gap*max(.0,eye.y)*length(pos)/max(.001,-pos.z);
          float distanceInWater;
          vec3 bed=refractedBed(pos,refracted,screen,gap,depth,distanceInWater);
          vec2 entry=p.xz+crossing*depth;
          bed*=1.+.32*key*smoothstep(.025,.29,ripples(entry).z)*smoothstep(.02,.25,depth);
          body=mix(body,bed,exp(-vec3(1.76,.85,.61)*distanceInWater)*.83);
        }
      }
      // A lantern remains visible in reflection beyond the cutoff
      // for diffuse lighting. Integrate its small glossy lobe separately.
      float cosine=max(.0,dot(eye,n));
      float fresnel=reflectance(cosine);
      vec3 glint=key*.17*pow(clamp(dot(ray,sun),0.,1.),540.);
      #if NUM_POINT_LIGHTS > 0
        vec3 viewNormal=mat3(viewMatrix)*n;
        vec3 viewEye=normalize(-pos);
        // Short unresolved waves broaden a lantern along the line
        // of sight, preserving a narrower glint across the crests.
        vec3 across=cross(viewNormal,viewEye);
        across*=inversesqrt(max(.001,dot(across,across)));
        float gain=34.*(.025+fresnel)/max(.16,cosine);
        gain*=smoothstep(.04,1.25,hitDepth-lookup.w)*(.16+1.51*smoothstep(-.04,.16,wave.z));
        for(int i=0;i<NUM_POINT_LIGHTS;i++){
          PointLight lamp=pointLights[i];
          vec3 d=lamp.position-pos;
          float r=length(d);
          vec3 h=normalize(d/max(.001,r)+viewEye);
          float lateral=dot(h,across);
          float spec=exp2(-272.*(1.-min(1.,dot(viewNormal,h)))-750.*lateral*lateral);
          glint+=lamp.color*(gain*spec/(1.+r*r));
        }
      #endif
      float weight=.20+.76*fresnel;
      gl_FragColor=vec4(mix(body,min(reflection,vec3(11.)),weight)+glint,1.);
    }`
  });
  return l.userData.water = !0, l.onBeforeRender = (c, f, u) => {
    o.shared.waterInverse.value.copy(u.projectionMatrixInverse);
    const d = c.getRenderTarget();
    s.value = !1, !(u.position.y <= r || !d?.depthTexture || d === e || d.samples || d.texture.isCubeTexture || d.texture.generateMipmaps) && (o.snapshot(c, u, d), s.value = !0);
  }, l;
}
function rr(e, t, n, o, a, r = null, i = !1, s, l = {}) {
  const c = !r && !a && !i, { dominant: f, sheets: u } = Qi(e, t, c, a), d = f ?? u[0];
  if (!d) return null;
  const { water: h, bounds: p } = d, m = c && f && !l.software && yi(e, t), g = m ? 0 : d.level, v = new F.WebGLRenderTarget(1, 1, { type: o }), w = r ? new F.OrthographicCamera() : new F.PerspectiveCamera(), C = new F.Matrix4(), b = { value: 0 }, A = h.material, x = Array.isArray(A) ? A[0] : A, I = h.renderOrder, z = h.castShadow, D = (U, N, q) => Ni(U, N, v, C, q), y = c ? Ui(e, t, l, u, d, v, o, b, s, D, g) : null, B = a && !r ? Fo(h, b) : null, M = B ? or(v, o) : null;
  let S;
  y || (r ? S = r(x, v.texture, C, n, t) : a ? (S = Oi(v, C, b, M, B.impacts, g, x), h.renderOrder = 11) : (S = x.clone(), D(S, x)), h.material = Array.isArray(A) ? [S] : S, h.castShadow = !1);
  const P = y?.waters ?? [h], k = m ? Ai(m, v, C) : null;
  m && P.push(m);
  const E = [], G = new F.Matrix4().multiplyScalar(0), R = [new F.Plane(new F.Vector3(0, 1, 0), -g)], _ = P.some((U) => U.userData.swim?.optics) ? [new F.Plane(new F.Vector3(0, -1, 0), g)] : null;
  y?.displaced && p.expandByVector(new F.Vector3(0, 0.45, 0));
  const T = !!(t.animation?.length || t.characters?.length), j = !m && u.length === 1 && !r && !i && !t.characters?.length && !h.userData.motionBounds ? new F.Frustum() : null, L = new F.Matrix4(), Q = new F.Box3();
  return {
    needsBed: !!M || y?.needsBed,
    invalidateBed: M?.invalidate ?? y?.invalidate,
    disturb: y?.disturb ?? B?.disturb,
    begin: y?.begin,
    end: y?.end,
    prepare(U, N, q) {
      if (!f) return;
      const V = U.clippingPlanes;
      try {
        U.clippingPlanes = R, U.compile(N, q);
      } finally {
        U.clippingPlanes = V;
      }
    },
    invalidate() {
      G.elements.fill(0), y?.invalidate(), M?.invalidate();
    },
    update(U, N, q, V) {
      if (b.value = V, y?.update(V), !f) {
        y?.invalidate();
        return;
      }
      if (N.updateMatrixWorld(), j && (h.updateWorldMatrix(!0, !1), j.setFromProjectionMatrix(L.multiplyMatrices(N.projectionMatrix, N.matrixWorldInverse)), !j.intersectsBox(Q.copy(p).applyMatrix4(h.matrixWorld))))
        return;
      const K = l.enhancedWater && !i, Z = r ? Math.min(1024, U.domElement.width) : Math.min(K ? 1536 : 1152, Math.max(384, Math.floor(U.domElement.width * (K ? 0.86 : 0.62)))), J = r ? Z : Math.min(K ? 1280 : 1024, Math.max(216, Math.floor(Z / N.aspect)));
      if (w.copy(N), w.position.y = 2 * g - N.position.y, r) {
        const { x: re, y: ye, z: ue, w: he } = N.quaternion;
        w.quaternion.set(-re, ye, -ue, he);
      } else w.rotation.set(-N.rotation.x, N.rotation.y, 0, "YXZ");
      w.updateMatrixWorld(), C.multiplyMatrices(w.projectionMatrix, w.matrixWorldInverse);
      const $ = T || l.candles && !l.reducedMotion || q.children.some((re) => re.userData.liveCast);
      if (!$ && G.equals(C) && v.width === Z && v.height === J) return;
      y?.invalidate(), M?.invalidate(), v.setSize(Z, J);
      const te = U.getRenderTarget(), fe = U.clippingPlanes;
      for (const re of P) re.visible && (E.push(re), re.visible = !1);
      try {
        U.clippingPlanes = _ && N.position.y < g ? _ : R, U.setRenderTarget(v), U.render(q, w), $ ? G.elements.fill(0) : G.copy(C);
      } finally {
        for (const re of E) re.visible = !0;
        E.length = 0, U.clippingPlanes = fe, U.setRenderTarget(te);
      }
    },
    dispose() {
      if (k?.(), v.dispose(), y) return y.dispose();
      M?.dispose(), S.dispose(), h.renderOrder = I, h.material = A, h.castShadow = z;
    }
  };
}
var qi = "orthographic", Wi = "mini";
var Vi = "transparent", Hi = {
  preset: "cinematic",
  plane: "largest-horizontal-water",
  maxLights: 8
}, Ki = 1024, Yi = "image/webp", $i = 0.97, Ji = [
  260,
  156,
  54
], Zt = {
  version: 1,
  projection: qi,
  camera: Wi,
  time: 0,
  background: Vi,
  reflections: Hi,
  size: Ki,
  format: Yi,
  quality: $i,
  reviewWidths: Ji
}, Ed = Zt.reflections.maxLights, sr = `
  vec2 tapAt(vec2 uv,vec2 offset){
    return clamp(floor(uv*size)+.5+round(offset),vec2(.5),size-.5)/size;
  }
  vec3 tangentAt(vec3 p,vec2 uv,vec2 axis){
    vec3 a=p-pointAt(tapAt(uv,-axis));
    vec3 b=pointAt(tapAt(uv,axis))-p;
    return abs(a.z)<abs(b.z)?a:b;
  }
  vec3 contactNormal(vec3 p,vec2 uv){
    vec3 plane=cross(tangentAt(p,uv,vec2(1.,0.)),tangentAt(p,uv,vec2(0.,1.)));
    return plane/max(length(plane),1.e-10);
  }
`, ir = `
  vec4 horizonLight(vec2 uv,vec3 p,vec3 n){
    float pixelsPerMetre=proj[1][1]*size.y*.5/max(.001,-p.z);
    float radius=clamp(pixelsPerMetre*1.22,5.,max(5.,.074*size.y));
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    float angle=.785398*jitter;
    vec2 dir=vec2(cos(angle),sin(angle));
    vec4 total=vec4(0.);
    for(int i=0;i<8;i++){
      vec2 best=uv;
      float horizon=0.;
      float spread=fract(jitter+float(i)*.381966);
      #ifdef WIDE_CONTACT
      // Ground the first centimetres separately in the full-size pass.
      // Allocate more samples to the middle, where undersampling produces
      // a moving fringe on broad walls and underneath furniture.
      for(int j=0;j<5;j++){
        float f=(float(j)+.22+.7*spread)*.2;
        float r=1.75+f*f*radius;
      #else
      for(int j=0;j<3;j++){
        float r=j==0?1.55:j==1?2.2+radius*(.09+.24*spread):radius*(.48+.52*spread);
      #endif
        vec2 at=tapAt(uv,dir*r);
        vec3 delta=pointAt(at)-p;
        float span=length(delta);
        float elevation=dot(delta,n)/max(.00001,span);
        float weight=max(0.,elevation-.085)*(1.-smoothstep(.085,1.53,span));
        if(weight>horizon){horizon=weight;best=at;}
      }
      vec3 incoming=texture2D(hdr,best).rgb;
      total+=horizon*vec4(incoming/(.48+incoming),1.);
      dir=mat2(.707107,.707107,-.707107,.707107)*dir;
    }
    return total*.125;
  }
`, Xi = `
  uniform sampler2D contactField;
  uniform vec2 contactSize;
  vec4 resolveLight(vec3 p,vec3 n){
    vec2 grid=(gl_FragCoord.xy-1.5)*.5,cell=floor(grid),fraction=fract(grid);
    vec4 sum=vec4(0.);
    float weight=0.;
    float footprint=max(.002,-2.*p.z/(proj[1][1]*size.y));
    for(int j=0;j<2;j++)for(int i=0;i<2;i++){
      vec2 k=vec2(float(i),float(j));
      vec2 texel=clamp(cell+k,vec2(0.),contactSize-1.);
      vec2 uv=(texel+.5)/contactSize;
      vec3 delta=pointAt(min(texel*2.+1.5,size-.5)/size)-p;
      // Reject other surfaces by distance from the receiver's plane.
      // A depth-only comparison would erode floor contacts at grazing angles.
      float planeError=abs(dot(n,delta))/footprint;
      vec2 w=mix(1.-fraction,fraction,k);
      float confidence=(1.-smoothstep(.35,1.65,planeError))*
        (1.-smoothstep(6.,22.,abs(delta.z)/footprint));
      float a=w.x*w.y*confidence;
      sum+=texture2D(contactField,uv)*a;
      weight+=a;
    }
    vec4 wide=sum/max(.001,weight);
    // Reconstruct sub-pixel seams at native resolution. A thin rail with
    // no matching coarse sample can still touch the floor. Never multiply
    // the two occlusions together or count one blocker twice.
    vec4 edge=vec4(0.);
    vec2 axis=vec2(1.,1.);
    for(int j=0;j<4;j++){
      vec2 at=tapAt(st,axis);
      vec3 delta=pointAt(at)-p;
      float span=length(delta);
      float h=max(0.,dot(n,delta)/max(.00001,span)-.085)*(1.-smoothstep(.076,.48,span));
      vec3 incoming=texture2D(hdr,at).rgb;
      edge+=vec4(incoming/(.48+incoming),1.)*(.25*h);
      axis=vec2(-axis.y,axis.x);
    }
    float blend=smoothstep(.04,.48,weight);
    return mix(edge,mix(wide,edge,.65*smoothstep(.0,.16,edge.a-wide.a)),blend);
  }
`;
function Zi(e) {
  return sr + (e ? Xi : ir) + `
  vec2 neighbour(vec2 offset){return tapAt(st,offset);}
  vec3 softenEdges(vec3 source,out vec3 bloom){
    vec3 average=vec3(0.);
    bloom=vec3(0.);
    vec2 axis=vec2(1.,0.);
    for(int k=0;k<4;k++){
      vec3 sampleColor=texture2D(hdr,neighbour(axis)).rgb;
      bloom+=clamp(sampleColor-.59,0.,4.);
      average+=min(sampleColor,source*2.+.56);
      axis=vec2(-axis.y,axis.x);
    }
    average*=.25;
    vec3 luma=vec3(.213,.715,.072);
    float contrast=abs(dot(luma,average-source))/(dot(luma,source+average)+.055);
    return mix(source,average,.47*smoothstep(.085,.46,contrast));
  }
  vec3 localLight(vec3 source,vec3 p){
    float z=-p.z;
    if(contactGain<=0. || z>=145.)return source;
    vec3 n=contactNormal(p,st);
    vec4 light=${e ? "resolveLight(p,n)" : "horizonLight(st,p,n)"};
    float strength=contactGain*(1.-smoothstep(55.,145.,z));
    float shade=min(.72,1.-exp(-2.75*strength*light.a));
    vec3 diffuse=source/(1.+source*.48);
    vec3 bounce=min(2.5*diffuse,sqrt(diffuse)*.87)*light.rgb*min(strength,1.44);
    return source-diffuse*shade+bounce;
  }
`;
}
var ec = `
  uniform vec4 lamps[LAMP_COUNT];
  uniform float inverseRange2[LAMP_COUNT],shadowGain;
  float lampContact(vec3 p,vec3 n){
    if(shadowGain<=0.||-p.z>=24.)return 0.;
    // Use the same smooth range cutoff and inverse-square decay as the
    // point lights. A small fill floor limits faint lights in a bright room.
    float best=0.,second=0.,total=.5;
    vec3 toLight=vec3(0.);
    for(int i=0;i<LAMP_COUNT;i++){
      vec3 d=lamps[i].xyz-p;
      float d2=max(.01,dot(d,d)),range=d2*inverseRange2[i];
      if(range>=1.)continue;
      float inner=1.-range*range;
      float power=lamps[i].w*max(0.,dot(n,d))*inversesqrt(d2)*inner*inner/d2;
      // A lamp already covered by an Ultra shadow map still contributes
      // fill, but must never produce a second patch.
      total+=abs(power);
      if(power>best){second=best;best=power;toLight=d;}
      else second=max(second,power);
    }
    if(best<.08||second>=best)return 0.;
    float footprint=max(.001,-2.*p.z/(proj[1][1]*size.y));
    // Resolve small props close to their supports. Stop short of the
    // emitter, cap travel at 25 cm and reject unrelated foreground layers.
    vec3 leg=toLight*min(.9,.25/length(toLight));
    float blocked=0.;
    for(int i=0;i<7;i++){
      float t=(float(i)+1.)/7.5;
      vec3 q=p+leg*t*t;
      if(q.z>=-.03)break;
      vec4 clip=proj*vec4(q,1.);
      vec2 uv=clip.xy/clip.w*.5+.5;
      vec2 edge=min(uv,1.-uv);
      float border=min(edge.x,edge.y);
      if(border<=0.)break;
      vec3 hit=pointAt((floor(uv*size)+.5)/size);
      float depthGap=hit.z-q.z;
      float height=dot(hit-p,n);
      float seen=smoothstep(footprint*.6,footprint*2.5,min(depthGap,height))*
        (1.-smoothstep(.009,.067,depthGap))*smoothstep(0.,.025,border);
      blocked=max(blocked,seen*(1.-smoothstep(.35,1.,t)));
    }
    // Fade out as two lamps trade dominance so the shadow cannot flip.
    float dominance=1.-smoothstep(.58,1.,second/best);
    return blocked*dominance*shadowGain*best/total*smoothstep(.08,.24,best)*(1.-smoothstep(14.,24.,-p.z));
  }
`;
function tc({ size: e, inv: t, proj: n, hdr: o, depth: a }, r, i, s, { sun: l, lamps: c = [] }) {
  const f = c.map(() => new F.Vector4()), u = new Float32Array(c.length), d = new F.Scene(), h = new F.WebGLRenderTarget(1, 1, {
    minFilter: F.NearestFilter,
    magFilter: F.NearestFilter,
    depthBuffer: !1
  }), p = new F.ShaderMaterial({
    toneMapped: !1,
    depthTest: !1,
    depthWrite: !1,
    defines: {
      WIDE_CONTACT: 1,
      LAMP_COUNT: c.length
    },
    uniforms: {
      size: e,
      inv: t,
      proj: n,
      hdr: o,
      depth: a,
      lamps: { value: f },
      inverseRange2: { value: u },
      shadowGain: { value: 1 }
    },
    vertexShader: `
   varying vec2 st;
   void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
  `,
    fragmentShader: `
   varying vec2 st;
   uniform sampler2D hdr,depth;
   uniform mat4 proj,inv;
   uniform vec2 size;
   vec3 pointAt(vec2 p){
    vec4 q=inv*vec4(p*2.-1.,texture2D(depth,p).r*2.-1.,1.);
    return q.xyz/q.w;
   }
   ${sr}
   ${ir}
   #if LAMP_COUNT>0
   ${ec}
   #endif
   void main(){
    vec2 uv=min(floor(gl_FragCoord.xy)*2.+1.5,size-.5)/size;
    vec3 p=pointAt(uv);
    if(-p.z>=145.){gl_FragColor=vec4(0.);return;}
    vec3 n=contactNormal(p,uv);
    vec4 light=horizonLight(uv,p,n);
    #if LAMP_COUNT>0
    float shadow=lampContact(p,n);
    // Reuse the bilateral resolve. Shade only the unoccluded fraction
    // and reduce colour bleed where the local source is hidden.
    light.rgb*=1.-shadow;
    light.a+=shadow*(1.-light.a)*.76;
    #endif
    gl_FragColor=light;
   }
  `
  }), m = new F.Mesh(r, p);
  m.frustumCulled = !1, d.add(m);
  const g = new F.Vector2();
  return {
    uniforms: {
      contactSize: { value: g },
      contactField: { value: h.texture }
    },
    draw(v) {
      p.uniforms.shadowGain.value = l.shadow.intensity;
      for (let b = 0; b < c.length; b++) {
        const A = c[b], x = A.color, I = f[b].copy(A.position).applyMatrix4(s.matrixWorldInverse), z = A.intensity * (0.2126 * x.r + 0.7152 * x.g + 0.0722 * x.b);
        I.w = !A.visible || !A.layers.test(s.layers) ? 0 : A.castShadow ? -z : z, u[b] = A.distance ? 1 / (A.distance * A.distance) : 0;
      }
      const { x: w, y: C } = e.value;
      h.setSize(Math.ceil(w / 2), Math.ceil(C / 2)), g.set(h.width, h.height), v.setRenderTarget(h), v.render(d, i);
    },
    dispose() {
      p.dispose(), h.dispose();
    }
  };
}
var Dt = 64, nc = 9e4;
function oc(e) {
  const t = new Float32Array(Dt ** 3);
  let n = (e | 0) ^ 1501852977;
  for (const [a, r] of [
    [4, 0.51],
    [8, 0.27],
    [16, 0.15],
    [32, 0.07]
  ]) {
    const i = a - 1, s = Float32Array.from({ length: a ** 3 }, () => (n = Math.imul(n, 1664525) + 1013904223 >>> 0, n / 4294967296)), l = (u, d, h) => s[(u & i) + a * ((d & i) + a * (h & i))], c = Array.from({ length: Dt }, (u, d) => {
      const h = d * a / Dt, p = Math.floor(h), m = h - p;
      return [p, m * m * (3 - 2 * m)];
    });
    let f = 0;
    for (const [u, d] of c) for (const [h, p] of c) for (const [m, g] of c) {
      const v = (w) => F.MathUtils.lerp(F.MathUtils.lerp(l(m, h, w), l(m + 1, h, w), g), F.MathUtils.lerp(l(m, h + 1, w), l(m + 1, h + 1, w), g), p);
      t[f++] += r * F.MathUtils.lerp(v(u), v(u + 1), d);
    }
  }
  const o = new F.Data3DTexture(Uint8Array.from(t, (a) => Math.round(a * 255)), Dt, Dt, Dt);
  return o.format = F.RedFormat, o.minFilter = o.magFilter = F.LinearFilter, o.wrapS = o.wrapT = o.wrapR = F.RepeatWrapping, o.needsUpdate = !0, o;
}
var ac = `
 in vec2 uvScreen;
 out vec4 volume;
 uniform sampler2D sceneDepth;
 uniform highp sampler3D densityField;
 uniform highp sampler2DShadow shadowDepth;
 uniform mat4 inv,basis,shadowMatrix;
 uniform vec3 keyDirection,keyColor,ambientColor;
 uniform float density,altitude,height,shafts,shadowStrength,phase;
 const int STEPS=24;

 float lobe(float g,float mu){
  return (1.-g*g)*pow(1.+g*g-2.*g*mu,-1.5);
 }
 float visibility(vec3 q){
  vec3 edge=min(q,1.-q);
  float distanceToEdge=min(min(edge.x,edge.y),edge.z);
  if(distanceToEdge<=0.)return 1.;
  float lit=texture(shadowDepth,vec3(q.xy,q.z-.00045));
  return mix(1.,lit,shadowStrength*smoothstep(0.,.035,distanceToEdge));
 }
 void main(){
  float depth=texture(sceneDepth,uvScreen).r;
  vec4 point=inv*vec4(uvScreen*2.-1.,depth*2.-1.,1.);
  vec3 surface=point.xyz/point.w;
  vec3 ray=mat3(basis)*normalize(surface);
  vec3 eye=basis[3].xyz;
  float near=0.,far=length(surface);
  float bottom=altitude-height*1.2,top=altitude+height*4.8;
  if(abs(ray.y)>.0001){
   vec2 planes=(vec2(bottom,top)-eye.y)/ray.y;
   near=max(near,min(planes.x,planes.y));
   far=min(far,max(planes.x,planes.y));
  }else if(eye.y<bottom||eye.y>top){
   far=0.;
  }
  if(far<=near){volume=vec4(0.,0.,0.,1.);return;}

  float stepLen=(far-near)/float(STEPS);
  float jitter=.28+.44*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec3 at=eye+ray*(near+jitter*stepLen);
  vec3 stepRay=ray*stepLen;
  vec3 shadowAt=(shadowMatrix*vec4(at,1.)).xyz;
  vec3 shadowStep=(shadowMatrix*vec4(stepRay,0.)).xyz;
  float mu=clamp(dot(ray,keyDirection),-1.,1.);
  float scatterPhase=.81*lobe(.54,mu)+.19*lobe(-.22,mu);
  vec3 direct=keyColor*(shafts*.18)*scatterPhase;
  vec3 ambient=ambientColor+keyColor*.004;
  float transmittance=1.;
  vec3 scattered=vec3(0.);
  vec3 drift=phase*vec3(-.0027,.0004,.0016);
  float scale=1./max(height*9.,12.);
  for(int i=0;i<STEPS;i++){
   float h=(at.y-altitude)/height;
   vec3 uv=at*vec3(scale,scale*1.7,scale)+drift;
   float noise=texture(densityField,uv).r;
   float detail=texture(densityField,uv.zxy*2.1+vec3(.4,.08,.3)+drift).r;
   float bank=smoothstep(.26,.69,mix(noise,detail,.27));
   float ground=exp(-max(0.,h-.7*(noise-.5))*1.38)*smoothstep(-1.2,-.1,h);
   float air=exp(-max(0.,h)*.55)*smoothstep(-1.2,.3,h)*(1.-smoothstep(3.4,4.8,h));
   float extinction=density*stepLen*(ground*(.08+.92*bank)+.13*air*(.35+.65*noise));
   float through=exp(-extinction);
   if(extinction>.0001){
    vec3 light=ambient;
    if(shafts>0.)light+=direct*visibility(shadowAt);
    scattered+=transmittance*(1.-through)*light;
   }
   transmittance*=through;
   if(transmittance<.015)break;
   shadowAt+=shadowStep;
   at+=stepRay;
  }
  volume=vec4(scattered,transmittance);
 }
`, rc = `
 uniform sampler2D fogLayer;
 uniform vec2 fogSize;
 uniform bool fogActive;
 vec3 compositeFog(vec3 surface,float viewDepth){
  vec2 grid=st*fogSize-.5;
  vec2 cell=floor(grid),f=fract(grid);
  vec4 sum=vec4(0.),nearest=vec4(0.,0.,0.,1.);
  float weight=0.,best=1e6;
  for(int y=0;y<2;y++)for(int x=0;x<2;x++){
   vec2 offset=vec2(float(x),float(y));
   vec2 uv=(clamp(cell+offset,vec2(0.),fogSize-1.)+.5)/fogSize;
   float z=-pointAt(uv).z;
   float difference=abs(z-viewDepth)/max(viewDepth,1.);
   vec2 blend=mix(1.-f,f,offset);
   float w=blend.x*blend.y*(1.-smoothstep(.012,.10,difference));
   vec4 fog=texture2D(fogLayer,uv);
   sum+=fog*w;
   weight+=w;
   if(difference<best){
    best=difference;
    // A subpixel foreground edge may have no matching low-res tap.
    float fraction=min(viewDepth/max(z,.001),1.);
    float transmission=pow(clamp(fog.a,.0001,1.),fraction);
    nearest=vec4(fog.rgb*((1.-transmission)/max(1.-fog.a,.0001)),transmission);
   }
  }
  vec4 fog=mix(nearest,sum/max(weight,.0001),smoothstep(0.,.05,weight));
  return surface*fog.a+fog.rgb;
 }
`;
function sc(e, t, n, o) {
  let a, r, i, s;
  const l = {
    sceneDepth: { value: t },
    densityField: { value: null },
    shadowDepth: { value: null },
    inv: { value: e.projectionMatrixInverse },
    basis: { value: e.matrixWorld },
    shadowMatrix: { value: n.shadow.matrix },
    keyDirection: { value: new F.Vector3() },
    keyColor: { value: new F.Color() },
    ambientColor: { value: new F.Color() },
    density: { value: 0 },
    altitude: { value: 0 },
    height: { value: 3 },
    shafts: { value: 0 },
    shadowStrength: { value: 1 },
    phase: { value: 0 }
  }, c = new F.Camera();
  function f() {
    a = new F.WebGLRenderTarget(1, 1, {
      type: F.HalfFloatType,
      depthBuffer: !1,
      minFilter: F.NearestFilter,
      magFilter: F.NearestFilter
    }), l.densityField.value = oc(o), s = new F.ShaderMaterial({
      glslVersion: F.GLSL3,
      uniforms: l,
      depthTest: !1,
      depthWrite: !1,
      toneMapped: !1,
      vertexShader: `out vec2 uvScreen;
    void main(){uvScreen=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: ac
    }), i = new F.Mesh(new F.PlaneGeometry(2, 2), s), i.frustumCulled = !1, r = new F.Scene(), r.add(i);
  }
  return {
    apply(u, d, h) {
      l.density.value = u.fog * 66e-5, l.altitude.value = u.fogAltitude, l.height.value = u.fogHeight, l.shafts.value = u.rays * 0.01, l.keyDirection.value.copy(d), l.keyColor.value.copy(n.color).multiplyScalar(n.intensity), l.ambientColor.value.copy(h).multiplyScalar(0.23 * u.fill * 0.01);
    },
    draw(u, d, h) {
      const p = n.shadow.map?.depthTexture;
      if (!l.density.value || p?.compareFunction !== F.LessEqualCompare) return null;
      a || f();
      const m = Math.min(1 / 3, Math.sqrt(nc / (d.x * d.y)));
      return a.setSize(Math.max(1, Math.floor(d.x * m)), Math.max(1, Math.floor(d.y * m))), l.shadowDepth.value = p, l.shadowStrength.value = n.shadow.intensity, l.phase.value = h, u.setRenderTarget(a), u.render(r, c), a;
    },
    dispose() {
      a && (a.dispose(), l.densityField.value.dispose(), i.geometry.dispose(), s.dispose());
    }
  };
}
var na = 64e5;
function ic(e, t) {
  const n = e.getContext?.();
  if (!n?.getContextAttributes()?.antialias) return [];
  const o = (i) => n.getInternalformatParameter(n.RENDERBUFFER, i, n.SAMPLES), a = o(t === F.HalfFloatType ? n.RGBA16F : n.RGBA8), r = o(n.DEPTH_COMPONENT24);
  return [4, 2].filter((i) => a?.includes(i) && r?.includes(i));
}
function jo(e, t, n, o, a, r = !1, i, s = []) {
  let l = 0;
  const c = new F.WebGLRenderTarget(1, 1, {
    type: n,
    depthTexture: new F.DepthTexture(1, 1)
  }), f = i && sc(e, c.depthTexture, i.sun, i.seed), u = r && !!i, d = new F.Vector2(), h = new F.Scene(), p = new F.OrthographicCamera(-1, 1, 1, -1, 0.01, 2), m = new F.ShaderMaterial({
    depthTest: !1,
    depthWrite: !1,
    defines: {
      ...r ? { LOCAL_LIGHT: 1 } : {},
      ...o ? { PLAYHOUSE: 1 } : {},
      ...a?.[1] ? { FOCUS: 1 } : {}
    },
    uniforms: {
      hdr: { value: c.texture },
      depth: { value: c.depthTexture },
      size: { value: d },
      focalPlane: { value: new F.Vector2(...a ?? [1, 0]) },
      bloomGain: { value: 1 },
      contactGain: { value: 1 },
      originalBeam: { value: 1 },
      shafts: { value: 0 },
      sunDir: { value: new F.Vector3() },
      sunTint: { value: new F.Color() },
      proj: { value: e.projectionMatrix },
      inv: { value: e.projectionMatrixInverse },
      basis: { value: e.matrixWorld },
      ...f ? {
        fogActive: { value: !1 },
        fogLayer: { value: null },
        fogSize: { value: new F.Vector2() }
      } : {}
    },
    vertexShader: `
      varying vec2 st;
      void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,
    fragmentShader: t + `
      varying vec2 st;
      uniform sampler2D hdr,depth;
      uniform mat4 inv,basis,proj;
      uniform vec3 sunDir,sunTint;
      uniform float bloomGain,contactGain,originalBeam,shafts;
      uniform vec2 size;
      uniform vec2 focalPlane;
      vec3 pointAt(vec2 p){
        vec4 q=inv*vec4(p*2.-1.,texture2D(depth,p).r*2.-1.,1.);
        return q.xyz/q.w;
      }
      ${f ? rc : ""}
      ${r ? Zi(u) : ""}
      void main(){
        vec3 pos=pointAt(st);
        float dist=length(pos);
        vec3 col=texture2D(hdr,st).rgb;
        vec3 bloom=vec3(0.);
        #ifdef LOCAL_LIGHT
        col=softenEdges(col,bloom);
        #else
        float ao=0.;
        vec3 crossN=cross(dFdx(pos),dFdy(pos));
        vec3 n=crossN/max(1e-9,length(crossN));
        #endif
        #ifdef FOCUS
        // Axial distance keeps the focus plane flat. Reject samples across
        // depth breaks so the subject doesn't bleed into the background.
        float z=max(.001,-pos.z);
        float coc=abs(1.-focalPlane.x/z);
        float radius=min(7.,size.y*.019*focalPlane.y*max(0.,coc-.09));
        if(radius>.35){
          vec3 sum=col;
          float weight=1.;
          vec2 disk=vec2(1.,0.);
          for(int j=1;j<=20;j++){
            disk=mat2(-.7374,-.6755,.6755,-.7374)*disk;
            vec2 uv=st+disk*sqrt(float(j)*.05)*radius/size;
            float w=1.-smoothstep(.03,.16,abs(pointAt(uv).z+z)/z);
            sum+=texture2D(hdr,uv).rgb*w;
            weight+=w;
          }
          col=mix(col,sum/weight,smoothstep(.35,1.,radius));
        }
        #elif defined(PLAYHOUSE)
        // The first timber arch sits just in front of the focal range.
        float focus=1.-smoothstep(2.8,5.4,dist);
        if(focus>.01){
          vec3 nearColor=vec3(0.);
          for(int j=0;j<7;j++){
            vec2 v=vec2(cos(float(j)*.898),sin(float(j)*.898));
            nearColor+=texture2D(hdr,st+v*1.3/size).rgb;
          }
          col=mix(col,nearColor/7.,focus*.71);
        }
        #endif
        float jitter=hash12(gl_FragCoord.xy);
        float angle=6.28*jitter;
        vec2 d=vec2(cos(angle),sin(angle));
        // With local lighting the first four samples are already in bloom.
        for(int i=${r ? 5 : 1};i<=16;i++){
          float t=float(i)/16.;
          d=mat2(-.7374,-.6755,.6755,-.7374)*d;
          vec2 off=d/size;
          #ifndef LOCAL_LIGHT
          vec3 v=pointAt(st+off*(1.65+t*t*clamp(250./dist,7.,42.)))-pos;
          float len=length(v)+.0001;
          ao+=max(0.,dot(n,v)/len-.104)*(1.-smoothstep(.012,.65,len));
          #endif
          vec3 bright=texture2D(hdr,st+off*(1.+t*t*size.y*.041)).rgb;
          bloom+=clamp(bright-.59,0.,4.);
        }
        #ifdef LOCAL_LIGHT
        col=localLight(col,pos);
        #else
        if(dist<60.) col*=max(.33,1.-ao*.119*contactGain);
        #endif
        col+=bloom*.0085*bloomGain;
        ${f ? "if(fogActive)col=compositeFog(col,-pos.z);" : ""}
        // Integrate sky visibility along short rays towards the projected
        // light. Fade near screen edges where the depth buffer runs out.
        if(shafts>0. ${f ? "&&!fogActive" : ""}){
          vec3 local=sunDir*mat3(basis);
          float forward=-local.z;
          float toward=dot(local,normalize(pos));
          if(forward>.06 && toward>.3){
            vec4 light=proj*vec4(local,0.);
            vec2 delta=.5+.5*light.xy/light.w-st;
            float visible=0.;
            for(int i=0;i<18;i++){
              float t=(float(i)+jitter)/18.;
              vec2 uv=st+delta*t*.83;
              vec2 bounds=min(uv,1.-uv);
              float fade=smoothstep(.0,.06,min(bounds.x,bounds.y));
              visible+=fade*(1.-.55*t)*step(.999999,texture2D(depth,uv).r);
            }
            col+=sunTint*(visible*.04*shafts)*smoothstep(.3,.95,toward)*smoothstep(.06,.36,forward);
          }
        }
        #ifdef PLAYHOUSE
        vec3 eye=basis[3].xyz;
        vec3 ray=mat3(basis)*pos/dist;
        if(originalBeam>0.){
          // An elliptical opening, sampled in the plane of the upper roof.
          float beam=0.;
          for(int i=0;i<30;i++){
            float t=(float(i)+jitter)/30.*min(dist,31.);
            vec3 at=eye+ray*t;
            vec2 opening=at.xz+vec2(1.04,-.48)*(9.6-at.y)-vec2(10.9,1.38);
            float strand=opening.x+.55*opening.y;
            float stripes=.25+.8*pow(abs(sin(strand*3.4+.67)),14.)+.44*smoothstep(.25,.88,sin(strand*8.3));
            float w=exp(-.39*opening.x*opening.x-.21*opening.y*opening.y)*stripes;
            beam+=w*(.48+.35*n2(opening*1.56))*
              smoothstep(-2.,9.5,at.y);
          }
          col+=vec3(1.,.67,.34)*beam*min(dist,31.)*.0102*originalBeam;
          vec3 lightWell=vec3(9.95,9.5,1.3)-eye;
          float distanceToLight=max(length(lightWell),.0001);
          float gleam=clamp(dot(ray,lightWell/distanceToLight),0.,1.);
          col+=vec3(1.,.7,.38)*smoothstep(.58,1.,dist/distanceToLight)*
            (.094*pow(gleam,66.)+.50*pow(gleam,580.))*originalBeam;
        }
        col*=1.038-.51*dot(st-.5,st-.5);
        float luma=dot(col,vec3(.27,.62,.11));
        col=mix(col,vec3(luma),.126);
        col+=vec3(.0014,.0018,.0025)*(1.-smoothstep(.004,.044,luma));
        #endif
        if(any(isnan(col))||any(isinf(col)))col=texture2D(hdr,st).rgb;
        gl_FragColor=vec4(clamp(col,vec3(0.),vec3(50.)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(jitter-.5)*.017;
      }
    `
  }), g = new F.Mesh(new F.PlaneGeometry(2, 2), m);
  g.frustumCulled = !1, h.add(g);
  const v = u ? tc(m.uniforms, g.geometry, p, e, i) : null;
  return v && Object.assign(m.uniforms, v.uniforms), {
    fog: f,
    resolveMaterial: m,
    uniforms: m.uniforms,
    get samples() {
      return c.samples;
    },
    sampleLimit: s.length ? na / Math.min(...s) : 0,
    async primeComparison(w) {
      await w.compileAsync(h, p), m.dispose(), m.needsUpdate = !0;
    },
    setFullResolution(w, C) {
      l = Math.floor(w) * Math.floor(C);
    },
    poolDepth(w) {
      m.uniforms.immersion = w, m.fragmentShader = `uniform float immersion;
` + m.fragmentShader.replace("if(shafts>0.", "if(immersion<=0.&&shafts>0.").replace("#include <tonemapping_fragment>", `
        // Stop the light path at the interface, even if a transparent
        // sheet writes no depth. This also tints submerged props and hands.
        if(immersion>0.){
          vec3 ray=mat3(basis)*pos/max(dist,.0001);
          float path=min(dist,immersion/max(.0001,ray.y));
          vec3 through=exp(-vec3(.34,.14,.117)*path);
          vec3 scatter=vec3(.007,.106,.118)*(.86+.48*max(ray.y,0.));
          gl_FragColor.rgb=mix(scatter,gl_FragColor.rgb,through);
        }
        #include <tonemapping_fragment>`);
    },
    begin(w) {
      w.getDrawingBufferSize(d);
      const C = Math.max(l, d.x * d.y), b = s.find((A) => A * C <= na) ?? 0;
      b !== c.samples && c.width === d.x && c.height === d.y && c.dispose(), c.samples = b, c.setSize(d.x, d.y), w.setRenderTarget(c);
    },
    finish(w, C = 0) {
      if (v && m.uniforms.contactGain.value > 0 && v.draw(w), f) {
        const b = m.uniforms.immersion?.value > 0 ? null : f.draw(w, d, C);
        m.uniforms.fogActive.value = !!b, b && (m.uniforms.fogLayer.value = b.texture, m.uniforms.fogSize.value.set(b.width, b.height));
      }
      w.setRenderTarget(null), w.render(h, p);
    },
    dispose() {
      v?.dispose(), f?.dispose(), g.geometry.dispose(), m.dispose(), c.dispose();
    }
  };
}
var Ot = `
float hash12(vec2 p) {
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float n2(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),
             mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),f.x),f.y);
}
float cloud(vec2 p){
  mat2 r=mat2(1.62,1.28,-1.28,1.62);
  float a=.5*n2(p);p=r*p;
  a+=.25*n2(p);p=r*p;a+=.125*n2(p);p=r*p;a+=.0625*n2(p);
  return a+.03125*n2(r*p);
}
`;
function cc() {
  return new F.ShaderMaterial({
    side: F.BackSide,
    depthWrite: !1,
    vertexShader: "varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: Ot + `
    varying vec3 ray;
    void main(){
      vec3 dir=normalize(ray);
      float elev=max(.001,dir.y);
      vec3 col=mix(vec3(1.3,1.25,1.),vec3(.074,.32,.69),smoothstep(.02,.42,elev));
      vec2 p=dir.xz/(elev+.04)*4.25;
      float f=cloud(p+cloud(p*.59)*.67);
      float c=smoothstep(.465,.645,f)*smoothstep(.05,.25,elev);
      col=mix(col,mix(vec3(.96,.93,.91),vec3(2.1,1.86,1.46),smoothstep(.49,.69,f)),c);
      col+=vec3(3.,2.,1.)*pow(max(0.,dot(dir,normalize(vec3(.79,.44,-.61)))),12.);
      gl_FragColor=vec4(col*smoothstep(.015,.155,dir.y),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
  });
}
function lc(e) {
  const t = /* @__PURE__ */ new Float32Array(131072);
  for (let o = 0, a = 0; o < 128; o++) for (let r = 0; r < 256; r++) {
    const i = (r / 256 - 0.5) * 2 * Math.PI, s = (o / 128 - 0.5) * Math.PI, l = Math.sin(s), c = Math.sin(i) * Math.cos(s), f = Math.cos(i) * Math.cos(s), u = Math.max(0, f * 0.16 + l * 0.24 + c * 0.957), d = 73 * u ** 121 + 1.5 * u ** 9 + 8 * Math.max(0, f * 0.829 + l * 0.43 - c * 0.35) ** 52, h = e ? l > 0.34 + 0.06 * Math.sin(15 * i) ? 1.75 + 1.3 * l : 0.16 + 0.19 * Math.sin(6 * i) ** 2 + 0.09 * Math.sin(26 * i + 2 * l) : l > 0 ? 1.2 + 1.25 * l : 0.34;
    t[a++] = h + d, t[a++] = h * (l > 0.4 ? 1.03 : 0.72) + d * 0.78, t[a++] = h * (l > 0.4 ? 1.15 : 0.46) + d * 0.45, t[a++] = 1;
  }
  const n = new F.DataTexture(t, 256, 128, F.RGBAFormat, F.FloatType);
  return n.mapping = F.EquirectangularReflectionMapping, n.needsUpdate = !0, n;
}
function fc(e, t) {
  e.userData.clipBelow = -0.82;
  const o = e.onBeforeCompile, a = e.customProgramCacheKey(), r = t === "marble", i = t === "vermilion", s = [
    "oak",
    "cedar",
    "drift",
    "walnut"
  ].includes(t), l = t === "stucco", c = t === "velvet", f = t === "gilt" || t === "gold", u = f ? "gilt" : l ? "lime" : c ? "flag" : s ? "lumber" : r ? "marble" : i ? "paint" : "grain";
  e.customProgramCacheKey = () => a + "/sun/" + u, e.onBeforeCompile = (d, h) => {
    o(d, h), d.vertexShader = `varying vec3 here;
` + d.vertexShader.replace("#include <project_vertex>", `
      #include <project_vertex>
      here=(instanceMatrix*vec4(position,1.)).xyz;`), d.fragmentShader = `varying vec3 here;
` + Ot + d.fragmentShader.replace("#include <color_fragment>", `
        #include <color_fragment>
        if(here.y<${-0.82})discard;
        ${s ? `
          vec2 fibres=here.xz*vec2(.87,5.17)+here.y*vec2(.73,2.05);
          float grain=cloud(fibres*2.21);
          float split=n2(vec2(fibres.x*5.,fibres.y*17.+5.*grain));
          vec3 wallNormal=cross(dFdx(here),dFdy(here));
          wallNormal/=max(length(wallNormal),1e-9);
          float face=1.-smoothstep(.36,.81,abs(wallNormal.y));
          float bark=cloud(vec2((here.x+here.z)*14.,here.y*1.7+grain));
          grain=mix(grain,bark,face);
          split=mix(split,bark,face);

          float worn=cloud(here.xz*vec2(6.,28.)+vec2(2.,12.)*here.y);
          float fleck=n2((here.xz+here.y)*130.);
          diffuseColor.rgb*=.23+.46*grain+.72*split;
          float dust=smoothstep(.66,.90,worn+.17*(fleck-.5));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.24,.19),dust*.38);
          diffuseColor.rgb*=.74+.52*fleck;
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.58,.12))),.15);
          diffuseColor.rgb+=vec3(.049,.044,.036)*smoothstep(.67,.94,split);
        ` : l ? `
          vec2 p=vec2(here.x*.79+here.z,here.y);
          float coarse=cloud(p*1.97);
          float salt=n2(p*75.);
          float mould=smoothstep(.57,.81,coarse+.24*(salt-.5));
          diffuseColor.rgb*=.53+.68*coarse+.18*salt-.57*mould;
        ` : c ? `
          float dye=cloud((here.xy+here.z*.17)*vec2(7.,2.));
          float fray=n2(here.xy*80.);
          diffuseColor.rgb*=.46+.62*dye;
          diffuseColor.rgb+=vec3(.22,.14,.09)*smoothstep(.6,.86,dye+.25*(fray-.5));
        ` : r ? `
          vec2 stone=vec2(dot(here.xz,vec2(.96,.48)),here.y);
          vec2 bend=stone+vec2(cloud(stone*4.),cloud(stone*6.))*.28;
          float vein=abs(sin(4.2*(bend.x-bend.y)+cloud(bend*9.)*2.8+cloud(bend*46.)*.68));
          float calcite=1.-smoothstep(.042,.158,vein);
          diffuseColor.rgb*=.38+1.17*cloud(bend*3.);
          diffuseColor.rgb+=vec3(.74,.58,.42)*calcite*pow(cloud(stone*2.4)+.12,2.);
        ` : i ? `
          float stain=cloud(here.xy*1.27);
          float pits=cloud(here.xy*14.7);
          diffuseColor.rgb*=.14+1.71*stain*stain+.46*pits;
          diffuseColor.rgb+=vec3(.032,.014,.004)*smoothstep(.69,.81,pits);
        ` : ""}
      `).replace("#include <opaque_fragment>", `
        {
        vec3 pos=here;
        float rad=length(pos.xz-vec2(0.,9.));
        float gallery=smoothstep(12.7,16.1,rad)*(1.-smoothstep(8.1,9.8,pos.y));
        float shade=1.-gallery*(.52+.28*smoothstep(1.6,3.12,mod(pos.y,3.12)));
        shade*=1.-.73*smoothstep(15.7,16.6,pos.z)*(1.-smoothstep(3.96,4.56,pos.y));
        // Directional pools of light at the eaves and breaks in the galleries.
        vec2 sunSpace=pos.xz-pos.y*vec2(.85,.32);
        float breaks=cloud(sunSpace*vec2(.67,.46));
        float stripe=smoothstep(.43,.57,breaks+.093*sin(sunSpace.x*3.+sunSpace.y*.41));
        float openStage=smoothstep(-1.8,.06,pos.z)*(1.-smoothstep(3.,5.,pos.z));
        float lightBank=exp(-.18*pow(abs(sunSpace.x-3.1+.31*sunSpace.y),2.));
        float direct=clamp(openStage*(.62*lightBank+.67*stripe)+gallery*(breaks*.32+.68*stripe),0.,1.);
        shade*=mix(1.,.62+direct*1.13,clamp(gallery+openStage,0.,1.));
        float glow=1.-smoothstep(.1,1.55,abs(pos.y-.78));
        float key=glow*openStage*(.45+.55*stripe);
        shade*=1.+.74*key;
        float under=smoothstep(-.5,.35,pos.y)*(1.-smoothstep(.36,.66,pos.y));
        shade*=1.-under*openStage*.44;
        // Broken sunlight falls across the decking where the eaves project.
        float yard=smoothstep(2.55,4.1,pos.z)*(1.-smoothstep(1.14,1.27,abs(pos.x)));
        float sunPatch=cloud(pos.xz*vec2(.93,.54));
        shade*=mix(1.,.55+.83*smoothstep(.38,.7,sunPatch+.071*sin(pos.z*6.)),yard);
        shade*=1.-.42*smoothstep(13.1,15.3,rad)*(1.-smoothstep(7.5,9.6,pos.y));

        float below=1.-smoothstep(-.54,.55,pos.y);
        shade*=1.-below*.85*(1.-smoothstep(2.57,3.,pos.z));
        shade*=1.-.71*smoothstep(4.56,8.,pos.y)*(1.-smoothstep(-1.95,.4,pos.z));
        shade*=1.-.72*(1.-smoothstep(-3.32,-2.1,pos.z));
        shade*=1.-.52*smoothstep(.52,1.1,abs(pos.x))*(1.-smoothstep(1.13,1.25,abs(pos.x)))*smoothstep(2.72,3.81,pos.z);
        shade*=1.-.5*(1.-smoothstep(.57,1.36,length(vec2(abs(pos.x)-4.35,pos.z-.45))))*(1.-smoothstep(.72,1.55,pos.y));
        // Discard invalid fragments before they obscure the surface behind
        // them and spread through linear filtering on software WebGL.
        if(any(isnan(outgoingLight))||any(isinf(outgoingLight)))discard;
        outgoingLight*=shade;
        ${f ? `
          float sun=1.-smoothstep(1.95,2.04,length((pos-vec3(0.,5.97,-2.))*vec3(.5,.5,3.)));
          outgoingLight=mix(outgoingLight, outgoingLight*vec3(1.45,1.,.46)+diffuseColor.rgb*.52,sun);
        ` : ""}
        // Damp pilings pick up broken caustics below the boards.
        float caustic=pow(max(0.,1.-abs(n2(pos.xy*vec2(9.,23.)+pos.z)-.5)*3.),5.);
        outgoingLight+=diffuseColor.rgb*vec3(.9,.59,.21)*(.3+1.7*caustic)*below*smoothstep(-.4,2.,pos.z);
        outgoingLight+=diffuseColor.rgb*vec3(.23,.19,.12)*key;
        }
        #include <opaque_fragment>`);
  };
}
function uc(e, t, n) {
  const o = /* @__PURE__ */ new Set();
  for (const [f, u] of Object.entries(t.slots ?? {})) u.some((d) => t.surfaces?.[d]?.kind === "glass") && u.some((d) => {
    const h = t.materials[d];
    return Array.isArray(h) && h[1] > 1;
  }) && o.add(f);
  if (!o.size) return;
  const a = document.createElement("canvas");
  a.width = a.height = 128;
  const r = a.getContext("2d"), i = r.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [f, u] of [
    [0, 1],
    [0.09, 0.38],
    [0.22, 0.1],
    [0.45, 0.035],
    [1, 0]
  ]) i.addColorStop(f, "rgba(255,255,255," + u + ")");
  r.fillStyle = i, r.fillRect(0, 0, 128, 128);
  const s = new F.CanvasTexture(a), l = new F.SpriteMaterial({
    map: s,
    color: new F.Color(2.48, 0.68, 0.042),
    blending: F.AdditiveBlending,
    depthWrite: !1,
    fog: !1
  });
  let c = 0;
  for (const f of e.children) {
    if (!f.isInstancedMesh || f.userData.candles || !o.has(f.geometry.userData.name)) continue;
    f.castShadow = !1;
    const u = f.instanceMatrix.array;
    for (let d = 0; d < f.count && c < 160; d++, c++) {
      const h = d * 16, p = Math.hypot(u[h], u[h + 1], u[h + 2]), m = new F.Sprite(l);
      m.position.fromArray(u, h + 12), m.position.y -= 0.059 * p, n?.bindFlame(f.userData.objectIndices?.[d], m, -0.059 * p), m.scale.setScalar(1.28 * p), e.add(m);
    }
  }
  return s;
}
function cr(e, t, n, o, a = !1) {
  const [r, i] = e.children.filter((c) => c.isDirectionalLight);
  o ? (r.position.set(32, 32, 20), r.target.position.set(-1, 1, 6)) : r.position.x = 2 * r.target.position.x - r.position.x, r.color.set(o ? 16768942 : n.sun ?? 16768942), r.intensity = o ? 6.05 : 3.4, i.position.set(-0.3, 0.61, 1), i.color.set(16772570), i.intensity = 0.47;
  const s = e.children.find((c) => c.isHemisphereLight);
  s.color.set(o ? 13032703 : n.sky ?? 13032703), s.groundColor.set(15246195), s.intensity = o ? 0.44 : n.ambient ?? 0.72, t.shadowMap.type = F.PCFShadowMap, r.shadow.mapSize.setScalar(Math.min(o ? 3072 : 2048, t.capabilities.maxTextureSize)), r.shadow.normalBias = 0.012, r.shadow.bias = -9e-5, r.shadow.radius = 2, e.fog = new F.FogExp2(13545866, o ? 54e-4 : n.haze ?? e.fog?.density ?? 36e-4);
  const l = t.extensions.has("EXT_color_buffer_float");
  return l && !a && (e.environment = lc(o)), e.environmentIntensity = 0.275, t.toneMapping = F.ACESFilmicToneMapping, t.toneMappingExposure = o ? 1.03 : n.exposure ?? 1, l ? F.HalfFloatType : F.UnsignedByteType;
}
function _o(e, t, n) {
  if (e.updateProjectionMatrix(), !n) return;
  const [o, , a, r] = t, i = Math.hypot(e.position.x - o, e.position.z - a), s = e.rotation.y - r, l = Math.abs(Math.atan2(Math.sin(s), Math.cos(s))), c = F.MathUtils.clamp((4 - i) * 0.3, 0, 1) * Math.max(0, 1 - l * 1.8);
  e.projectionMatrix.elements[8] = -n * c, e.projectionMatrixInverse.copy(e.projectionMatrix).invert();
}
var oa = /* @__PURE__ */ new WeakSet();
function dc(e, t, n, o, a = e.interactionObjects) {
  if (oa.has(e)) return e;
  const { s: r, c: i, r: s, update: l, dispose: c } = e, f = t.style?.treatment === "playhouse", u = cr(r, s, t.environment ?? {}, f, e.generalCinematic), d = /* @__PURE__ */ new Set();
  for (const A of r.children) {
    if (A.userData.sky && (A.isPoints && (A.visible = !1), A.isMesh && (A.material.dispose(), A.material = cc())), !f || !A.isInstancedMesh || A.userData.visitOnly) continue;
    const x = t.slots?.[A.geometry.userData.name], I = Array.isArray(A.material) ? A.material : [A.material];
    for (const [z, D] of I.entries())
      d.has(D) || (d.add(D), fc(D, x?.[z]));
  }
  const h = rr(r, t, Ot, u, f, null, !!n, o, e);
  h?.disturb && (e.disturb = h.disturb);
  const p = e.generalCinematic && !e.software && u === F.HalfFloatType ? {
    sun: r.children.find((A) => A.isDirectionalLight),
    seed: t.seed,
    lamps: r.children.filter((A) => A.isPointLight)
  } : void 0, m = e.generalCinematic && !e.software && !h?.needsBed ? ic(s, u) : [], g = (n?.lens ?? jo)(i, Ot, u, f, t.style.focus, e.generalCinematic, p, m), v = f ? uc(r, t, a) : null, w = new F.MeshBasicMaterial({
    color: 1121314,
    side: F.DoubleSide,
    fog: !1,
    toneMapped: !1,
    polygonOffset: !0,
    polygonOffsetFactor: 1.2,
    polygonOffsetUnits: 2
  }), C = new F.MeshBasicMaterial({
    color: 16766871,
    side: F.DoubleSide,
    wireframe: !0,
    fog: !1,
    toneMapped: !1,
    transparent: !0,
    opacity: 0.47,
    depthWrite: !1
  });
  e.film = g, e.invalidateReflection = h?.invalidate, e.invalidateWaterBed = h?.invalidateBed, e.prepareReflection = h?.prepare;
  function b() {
    const A = r.children.filter((I) => I.visible && (I.isSprite || I.userData.sky)), x = s.autoClear;
    try {
      for (const I of A) I.visible = !1;
      r.overrideMaterial = w, s.render(r, i), e.primary = {
        draws: s.info.render.calls,
        triangles: s.info.render.triangles
      }, s.autoClear = !1, r.overrideMaterial = C, s.render(r, i);
    } finally {
      for (const I of A) I.visible = !0;
      s.autoClear = x, r.overrideMaterial = null;
    }
  }
  return e.draw = (A = 0, x = !1, I) => {
    if (e.pickOverride = x ? w : null, l(A, I), _o(i, t.spawn, t.style?.framing?.[1]), x) return b();
    (!n || n.reflected(i)) && h?.update(s, i, r, A), g.begin(s), h?.begin?.();
    try {
      s.render(r, i);
    } finally {
      h?.end?.();
    }
    e.primary = {
      draws: s.info.render.calls,
      triangles: s.info.render.triangles
    }, g.finish(s, A);
  }, e.dispose = () => {
    w.dispose(), C.dispose(), v?.dispose(), g.dispose(), h?.dispose(), r.environment?.dispose(), c();
  }, oa.add(e), e;
}
async function hc(e) {
  const t = [], n = e.style?.preset ?? "classic", o = n === "classic" || n === "cinematic";
  if (o && e.fixtures.some((a) => a.type === "area")) {
    const { RectAreaLightUniformsLib: a } = await import("three/addons/lights/RectAreaLightUniformsLib.js");
    F.UniformsLib.LTC_HALF_1 || a.init();
  }
  for (const a of e.fixtures) {
    const { type: r, color: i, intensity: s, position: l, target: c, width: f, height: u } = a;
    if (r === "area" && o) {
      const d = new F.RectAreaLight(i, s, f, u);
      d.position.fromArray(l), l[0] === c[0] && l[2] === c[2] && d.up.set(0, 0, -1), d.lookAt(...c), t.push(d);
    } else {
      const d = r === "spot" ? new F.SpotLight(i, s, a.distance, F.MathUtils.degToRad(a.angle), a.penumbra) : new F.SpotLight(i, Math.min(1e4, s * f * u), 0, Math.PI * 0.48, 1);
      d.position.fromArray(l), d.target.position.fromArray(c), t.push(d, d.target);
    }
  }
  return t;
}
var pc = 48;
function mc(e, t, n) {
  if (t?.length !== 2 || e.groups.length !== 2) return;
  const o = t.map((d) => n[d]), a = o.findIndex((d) => Array.isArray(d) && d[1] > 1 && (d[2] ?? 1) === 1);
  if (a < 0) return;
  const r = o[1 - a];
  if (Array.isArray(r) && (r[1] > 0 || (r[2] ?? 1) < 1)) return;
  const [i, s] = o[a];
  if (i.toLowerCase() === "#000000") return;
  const l = new O(), c = [new Ce(), new Ce()];
  for (const { start: d, count: h, materialIndex: p } of e.groups) for (let m = d; m < d + h; m++)
    l.fromBufferAttribute(e.attributes.position, e.index.getX(m)), c[p].expandByPoint(l);
  const f = c[a], u = c[1 - a];
  return {
    color: i,
    emission: s,
    tip: f.getCenter(new O()),
    size: f.getSize(new O()),
    post: u.getSize(new O()),
    base: u.min.y,
    top: u.max.y
  };
}
function gc(e, t, n) {
  const o = new Set(e.animation?.map((i) => i[0]));
  for (const i of e.characters ?? []) for (const [s] of i.attachments ?? []) o.add(s);
  const a = [], r = /* @__PURE__ */ new Map();
  for (const { shape: i, skin: s, items: l } of t.values()) {
    if (s) continue;
    r.has(i) || r.set(i, mc(n[i], e.slots?.[i], e.materials));
    const c = r.get(i);
    if (!c) continue;
    const { color: f, emission: u, tip: d, size: h, post: p, base: m, top: g } = c;
    for (const { i: v, x: w, y: C, z: b, w: A, h: x, d: I, a: z, b: D, f: y, interactive: B } of l) {
      if (B || o.has(v) || z || y || Math.min(A, x, I) <= 0) continue;
      const M = (d.y - m) * x, S = Math.max(h.x * A, h.z * I);
      if (M < 2 || M > 9 || Math.min(h.x * A, h.z * I) < 0.1 || S < 0.15 || S > Math.min(2, M * 0.4) || h.y * x < 0.1 || h.y * x > M * 0.22 || Math.abs(d.y - g) * x > h.y * x || Math.max(p.x * A, p.z * I) > M * 0.4) continue;
      const P = Math.cos(D), k = Math.sin(D), E = new O(w + d.x * A * P + d.z * I * k, C + d.y * x, b - d.x * A * k + d.z * I * P), G = ([_, T, j]) => Math.hypot(_ - E.x, T - E.y, j - E.z) < Math.min(3, M * 0.5);
      if (e.lights.some(G) || e.fixtures?.some((_) => G(_.position)) || a.some((_) => _.position.distanceToSquared(E) < 1)) continue;
      const R = new Wa(f, Math.min(24, (u - 1) * 8), Math.min(14, M * 2));
      if (R.position.copy(E), R.userData.lampPost = v, a.push(R), a.length > pc) return [];
    }
  }
  return a;
}
var je = 8, vc = 8, aa = 128;
function yc(e) {
  if (!e.length) return;
  const t = Math.floor(Math.min(...e.map((h) => h.position.x - h.distance)) / je), n = Math.floor(Math.min(...e.map((h) => h.position.z - h.distance)) / je), o = 1 + Math.floor(Math.max(...e.map((h) => h.position.x + h.distance)) / je) - t, a = 1 + Math.floor(Math.max(...e.map((h) => h.position.z + h.distance)) / je) - n;
  if (o > aa || a > aa) return;
  const r = /* @__PURE__ */ new Map();
  let i = 1;
  function s(h, p) {
    const { position: { x: m, z: g }, distance: v } = h, w = [];
    for (let C = Math.floor((g - v) / je); C <= Math.floor((g + v) / je); C++) for (let b = Math.floor((m - v) / je); b <= Math.floor((m + v) / je); b++) {
      const A = Math.max(b * je - m, 0, m - (b + 1) * je), x = Math.max(C * je - g, 0, g - (C + 1) * je);
      if (A * A + x * x > v * v) continue;
      if (b < t || C < n || b >= t + o || C >= n + a) return !1;
      const I = b - t + (C - n) * o;
      if (r.get(I)?.length >= p) return !1;
      w.push(I);
    }
    for (const C of w)
      r.has(C) || r.set(C, []), i = Math.max(i, r.get(C).push(h));
    return !0;
  }
  for (const h of e) if (!s(h, vc)) return;
  const l = new Float32Array(o * a * i * 8), c = new zt(l, o * i * 2, a, Va, Na);
  function f() {
    for (const [h, p] of r) for (const [m, { position: g, color: v, distance: w, intensity: C }] of p.entries()) {
      const b = 8 * (h * i + m);
      g.toArray(l, b), l[b + 3] = w, v.toArray(l, b + 4), l[b + 7] = C;
    }
    c.needsUpdate = !0;
  }
  f();
  const u = /* @__PURE__ */ new Map();
  function d(h, p, m) {
    const g = e.find((v) => v.userData.lampPost === h);
    if (g) {
      u.has(g) || u.set(g, g.position.clone()), g.position.copy(u.get(g)), p ? g.position.add(p) : u.delete(g), g.visible = !m;
      for (const v of r.keys()) l.fill(0, v * i * 8, (v + 1) * i * 8);
      r.clear();
      for (const v of e) u.has(v) || s(v, i);
      for (const v of u.keys()) v.visible && s(v, i);
      f();
    }
  }
  return {
    texture: c,
    origin: [t, n],
    stride: i,
    posts: e,
    relocate: d
  };
}
function Ac(e, t) {
  e.uniforms.postMap = { value: t.texture }, e.uniforms.postOrigin = { value: t.origin }, e.fragmentShader = `uniform highp sampler2D postMap;
uniform vec2 postOrigin;
` + e.fragmentShader.replace("IncidentLight directLight;", `
   IncidentLight directLight;
   #if defined(RE_Direct)
    vec3 postWorld = cameraPosition + (vec4(geometryPosition,0.) * viewMatrix).xyz;
    ivec2 tile = ivec2(floor(postWorld.xz / ${je}.0) - postOrigin);
    tile.x *= ${t.stride * 2};
    if(all(greaterThanEqual(tile,ivec2(0))) && all(lessThan(tile,textureSize(postMap,0)))) {
     for(int k=0;k<${t.stride};k++){
      ivec2 uvPost = tile + ivec2(k*2,0);
      vec4 head = texelFetch(postMap,uvPost,0);
      if(head.w==0.)break;
      vec3 delta = (viewMatrix * vec4(head.xyz,1.)).xyz - geometryPosition;
      float d2 = dot(delta,delta);
      if(d2>=head.w*head.w || d2==0.)continue;
      vec4 bulb = texelFetch(postMap,uvPost+ivec2(1,0),0);
      directLight.direction = normalize(delta);
      directLight.color = bulb.rgb * bulb.w * getDistanceAttenuation(sqrt(d2),head.w,2.);
      directLight.visible = true;
      RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
     }
    }
   #endif
  `);
}
function wc(e, t = e.length) {
  return e.slice(0, t).map(([n, o, a, r, i, s]) => {
    const l = new Wa(r, i, s);
    return l.position.set(n, o, a), l;
  });
}
var lr = ko.lights_fragment_begin, kn = lr.match(/#pragma unroll_loop_start\s+for \( int i = 0; i < NUM_POINT_LIGHTS; i \+\+ \)[\s\S]*?#pragma unroll_loop_end/)?.[0], xc = `
 #if NUM_POINT_LIGHT_SHADOWS <= 3
  #if NUM_POINT_LIGHT_SHADOWS > 0
   ${kn?.replace("NUM_POINT_LIGHTS", "NUM_POINT_LIGHT_SHADOWS")}
  #endif
  for (int lamp = NUM_POINT_LIGHT_SHADOWS; lamp < NUM_POINT_LIGHTS; ++lamp) {
   pointLight = pointLights[lamp];
   vec3 delta = pointLight.position - geometryPosition;
   float range = pointLight.distance;
   if (range > 0.0 && dot(delta, delta) >= range * range) continue;
   getPointLightInfo(pointLight, geometryPosition, directLight);
   RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
  }
 #else
  ${kn}
 #endif
`;
function bc(e, t, n, o) {
  if (!n && !o && (t <= 5 || !kn)) return;
  const a = /* @__PURE__ */ new Map();
  return e.traverse((r) => {
    if (r.isMesh)
      for (const i of Array.isArray(r.material) ? r.material : [r.material]) {
        if (a.has(i) || !(i.isMeshStandardMaterial || i.isMeshLambertMaterial || i.isMeshPhongMaterial)) continue;
        const s = i.onBeforeCompile, l = i.customProgramCacheKey, c = i.customProgramCacheKey();
        a.set(i, () => {
          i.onBeforeCompile = s, i.customProgramCacheKey = l, i.needsUpdate = !0;
        }), i.customProgramCacheKey = () => c + "/point-range" + (n ? "/post-grid" + n.stride : "") + (o ? "/candles" : ""), i.onBeforeCompile = function(f, ...u) {
          s.call(this, f, ...u), f.fragmentShader = f.fragmentShader.replace("#include <lights_fragment_begin>", lr).replace(kn, xc), n && Ac(f, n), o?.bind(f);
        }, i.needsUpdate = !0;
      }
  }), () => {
    for (const r of a.values()) r();
    a.clear();
  };
}
function Mc(e, t, n) {
  if (e.coord !== "0,0" || e.hashes?.[e.entry] !== "6ceb8f1c18124397e540a98ef3a17621d7948b06968932dd6806ea20925f2cdc" || e.surfaces?.sea?.kind !== "water" || e.surfaces?.flood?.kind !== "water" || e.slots?.box || !e.objects.some((u) => u[1] === "flood" && u[3] === -2.975) || !e.objects.some((u) => u[0] === "disk" && u[1] === "sea" && u[3] === -3.45)) return;
  const o = [], a = new Set(e.animation?.map((u) => u[0]));
  for (const u of t.values())
    if (!(u.shape !== "box" || u.skin))
      for (const d of u.items) {
        const h = e.objects[d.i][1];
        a.has(d.i) || n?.has(d.i) || d.h > 0.05 || d.d > 0.25 || d.w > 2 || (d.y === -2.925 && (h === "aqua" || h === "foam") || d.y === -3.035 && (h === "sea" || h === "foam") || d.y === -2.98 && h === "foam") && o.push(d);
      }
  if (!o.length || o.length > 256) return;
  const r = new Set(o);
  for (const [u, d] of t) {
    const h = d.items.filter((p) => !r.has(p));
    h.length ? h.length !== d.items.length && (d.items = h) : t.delete(u);
  }
  t.set(/* @__PURE__ */ Symbol(), {
    shape: "box",
    items: o,
    waterMarks: !0,
    e: 0,
    o: 1
  });
  const i = 512, s = 44, l = i / s, c = new Uint8Array(i * i * 2);
  for (const { x: u, z: d, y: h, w: p, d: m, b: g, i: v } of o) {
    const w = u * l + i / 2, C = (d - 1) * l + i / 2, b = Math.ceil(p * l) + 4, A = Math.cos(g), x = Math.sin(g), I = e.objects[v][1] === "foam" ? 255 : 120;
    for (let z = Math.max(0, Math.floor(C - b)); z <= Math.min(511, C + b); z++) for (let D = Math.max(0, Math.floor(w - b)); D <= Math.min(511, w + b); D++) {
      const y = D + 0.5 - w, B = z + 0.5 - C, M = (y * A - B * x) / (p * l * 0.68 + 1), S = (y * x + B * A) / (m * l + 1.3), P = 2 * (z * i + D) + (h === -2.925 ? 1 : 0);
      c[P] = Math.max(c[P], I * Math.max(0, 1 - M * M - S * S));
    }
  }
  const f = new zt(c, i, i, xs);
  return f.generateMipmaps = !0, f.minFilter = qa, f.magFilter = So, f.needsUpdate = !0, {
    foamPaint: { value: f },
    foamDomain: { value: new Bo(-22, -21, 1 / s, 1 / s) }
  };
}
var Ic = "d320444374280dd311e11e98dcbed70f9c00ad782294ee4415fdf3ad1572ccd5", fr = [
  "tide",
  "plazaPool",
  "plazaFalls",
  "harborWhite",
  "opal"
], ur = 15;
async function Cc(e, t) {
  const n = t.programs?.BayWater;
  if (!["classic", "cinematic"].includes(t.style?.preset ?? "classic") || n?.length !== 3004 || !globalThis.crypto?.subtle || !fr.every((a, r) => t.slots?.BayWater?.[r] === a)) return;
  const o = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(n));
  if (Array.from(new Uint8Array(o), (a) => a.toString(16).padStart(2, "0")).join("") === Ic)
    for (const a of e.children) a.isInstancedMesh && a.count === 1 && a.geometry.userData.name === "BayWater" && Ec(a, t.surfaces);
}
function zc(e) {
  const t = e.geometry, n = t.groups.find((s) => s.materialIndex === 2), o = 54;
  if (!n || n.count !== 5670) return;
  const a = new le(), r = new O(), i = [];
  e.getMatrixAt(0, a);
  for (let s = 0; s < ur; s++) {
    const l = new Ss();
    for (let c = 0; c < 7; c++) {
      const f = n.start + (s * 7 + c + 1) * o - 1;
      r.fromBufferAttribute(t.attributes.position, t.index.getX(f)).applyMatrix4(a), l.x += r.x, l.y += r.z;
    }
    i.push(l.multiplyScalar(1 / 7));
  }
  return i;
}
var Sc = `
 float froth=0.;
 float resolution=1.-smoothstep(.045,.36,length(fwidth(bayPoint.xz)));
 for(int i=0;i<${ur};i++){
   vec2 delta=bayPoint.xz-bayJets[i];
   float d2=dot(delta,delta);
   if(d2<14.){
     float r=sqrt(d2);
     float phase=11.*r-10.4*tick+1.5*bayWave.w+float(i);
     float power=.254*(1.-smoothstep(.25,3.7,r))*resolution/(1.+r);
     froth=max(froth,(1.-smoothstep(.22,1.95,r))*(.52+.28*cos(phase)+.42*bayWave.z));
     baySlope+=delta/max(.15,r)*power*(sin(phase)+.52*sin(1.56*phase+3.*tick));
   }
 }
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.53,.65,.67),clamp(froth,0.,1.));
`, kc = `
 #if defined(USE_CLEARCOAT) && defined(USE_ENVMAP)
  vec3 lifted=reflect(-geometryViewDir,geometryClearcoatNormal)*mat3(viewMatrix);
  float skyOpen=smoothstep(-.025,.065,lifted.y);
  vec3 highlight=getIBLRadiance(geometryViewDir,geometryClearcoatNormal,.08);
  clearcoatRadiance+=highlight*skyOpen*1.8;
 #endif
`, Bc = (e) => `
 vec4 bayWave=waves(bayPoint.xz,tick);
 vec2 baySlope=bayWave.xy*${e ? "1.7" : "1.42"};
 ${e ? Sc : ""}
 vec3 ripple=mat3(viewMatrix)*vec3(baySlope.x,0.,baySlope.y);
 normal=normalize(normal+ripple);
 #ifdef USE_CLEARCOAT
  clearcoatNormal=normalize(clearcoatNormal+ripple);
 #endif
`, Dc = `
 vec2 ribbon=vec2((bayPoint.x+bayPoint.z)*.39,bayPoint.y*.093+.46*tick);
 vec4 strand=texture2D(bayField,ribbon)-.502;
 vec4 mist=texture2D(bayField,ribbon*vec2(2.1,2.7)+strand.rg*.11)-.502;
 float bubbles=clamp(.92*strand.a+.46*mist.a,-.42,.45);
 diffuseColor.a=clamp(diffuseColor.a*(1.+bubbles),0.,1.);
 diffuseColor.rgb*=1.+bubbles*.73;
 normal=normalize(normal+mat3(viewMatrix)*vec3(strand.r,strand.g,mist.r)*.57);
`;
function Ec(e, t) {
  const n = zc(e);
  if (!n || !Array.isArray(e.material)) return;
  const o = e.geometry;
  o.boundingBox || o.computeBoundingBox();
  let a;
  e.material = e.material.map((r, i) => {
    const s = t?.[fr[i]], l = i === 2, c = i === 1;
    if (i > 2 || !r.isMeshStandardMaterial) return r;
    if (l) {
      if (s?.kind !== "water" || !r.transparent) return r;
    } else if (s?.kind !== "plain" || !r.isMeshPhysicalMaterial || !r.clearcoat || r.transparent || r.transmission || Math.abs(r.ior - 1.333) > 5e-3) return r;
    a ??= Po();
    const f = r.clone(), u = Xa({
      kind: c ? "pool" : "lake",
      direction: [0.8, -0.6]
    }, o.boundingBox);
    return f.customProgramCacheKey = () => r.customProgramCacheKey() + "/bay/" + i, f.onBeforeCompile = (d, ...h) => {
      r.onBeforeCompile(d, ...h), d.vertexShader = `varying vec3 bayPoint;
` + d.vertexShader.replace("#include <project_vertex>", `$&
 bayPoint=(instanceMatrix*vec4(transformed,1.)).xyz;`), l ? d.uniforms.bayField = { value: a } : Object.assign(d.uniforms, u.uniforms, { waveField: { value: a } }), c && (d.uniforms.bayJets = { value: n });
      const p = l ? `uniform sampler2D bayField;
` : `uniform sampler2D waveField;
` + er + (c ? `uniform vec2 bayJets[15];
` : "");
      l || (d.fragmentShader = d.fragmentShader.replace("#include <lights_fragment_maps>", "$&" + kc)), d.fragmentShader = `varying vec3 bayPoint;
` + p + d.fragmentShader.replace("#include <clearcoat_normal_fragment_maps>", `$&
` + (l ? Dc : Bc(c)));
    }, f;
  }), a && e.addEventListener("dispose", () => a.dispose());
}
var Pc = new F.Vector3(0, 1, 0);
function Fc(e, t, n) {
  const o = [], a = [], r = [];
  function i(f, u, d, h, p, m, g) {
    const v = o.length / 3;
    o.push(...f, ...u, ...d, ...h), a.push(0, 0, g - f[1], p, 0, g - u[1], p, m, g - d[1], 0, m, g - h[1]), r.push(v, v + 1, v + 2, v, v + 2, v + 3);
  }
  for (const { bounds: [f, u, d, h, p, m] } of e) {
    const g = f - d / 2, v = f + d / 2, w = u - h / 2, C = u + h / 2, b = p - m;
    i([
      g,
      m,
      C
    ], [
      v,
      m,
      C
    ], [
      v,
      m,
      w
    ], [
      g,
      m,
      w
    ], d, h, p), i([
      g,
      m,
      w
    ], [
      v,
      m,
      w
    ], [
      v,
      p,
      w
    ], [
      g,
      p,
      w
    ], d, b, p), i([
      v,
      m,
      C
    ], [
      g,
      m,
      C
    ], [
      g,
      p,
      C
    ], [
      v,
      p,
      C
    ], d, b, p), i([
      g,
      m,
      C
    ], [
      g,
      m,
      w
    ], [
      g,
      p,
      w
    ], [
      g,
      p,
      C
    ], h, b, p), i([
      v,
      m,
      w
    ], [
      v,
      m,
      C
    ], [
      v,
      p,
      C
    ], [
      v,
      p,
      w
    ], h, b, p);
  }
  const s = new F.BufferGeometry();
  s.setAttribute("position", new F.Float32BufferAttribute(o, 3)), s.setAttribute("tile", new F.Float32BufferAttribute(a, 3)), s.setIndex(r), s.computeVertexNormals();
  const l = new F.MeshStandardMaterial({
    roughness: 0.39,
    metalness: 0.025,
    polygonOffset: !0,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });
  l.name = "Glazed pool tile", l.onBeforeCompile = (f) => {
    f.uniforms.poolWaves = { value: t }, f.uniforms.poolTime = n, f.vertexShader = `attribute vec3 tile; varying vec3 course,wall;
` + f.vertexShader.replace("#include <begin_vertex>", `
    #include <begin_vertex>
    course=tile;
    wall=position;`), f.fragmentShader = `
   varying vec3 course,wall;
   uniform float poolTime;
   uniform sampler2D poolWaves;
   float grout(float v,float size){
    float edge=abs(fract(v+.5)-.5);
    float line=1.-smoothstep(.006,.024+size*.45,edge);
    return line*(1.-smoothstep(.24,1.,size));
   }
  ` + f.fragmentShader.replace("#include <color_fragment>", `
    #include <color_fragment>
    float depth=course.z;
    vec2 cell=course.xy/.16;
    vec2 size=fwidth(cell);
    float seam=max(grout(cell.x,size.x),grout(cell.y,size.y));
    vec2 tileId=floor(cell);
    float variation=fract(52.982*fract(dot(tileId,vec2(.06711,.00584))));
    float scale=1.-smoothstep(.3,1.4,max(size.x,size.y));
    float cobalt=1.-smoothstep(.076,.08+fwidth(depth),abs(depth-.4));
    vec3 enamel=mix(vec3(.29,.58,.54),vec3(.032,.16,.195),cobalt);
    enamel*=1.+.18*scale*(variation-.5);
    diffuseColor.rgb=mix(enamel,vec3(.077,.17,.14),seam)*exp(-depth*vec3(.32,.135,.09));
   `).replace("#include <opaque_fragment>", `
    // Project the same two moving wave bands onto the bed and uprights.
    vec3 sun=directionalLights[0].direction*mat3(viewMatrix);
    vec2 entry=wall.xz+sun.xz*depth*.88;
    vec2 drift=vec2(.069,.19)*poolTime;
    vec4 swell=texture2D(poolWaves,entry*vec2(.049,.087)-drift*.052)-.502;
    vec2 q=entry+vec2(.084,.13)*swell.a;
    float curve=texture2D(poolWaves,mat2(.8,.6,-.6,.8)*q*vec2(.187,.28)+drift*.14).b-.502;
    float focus=smoothstep(.05,.34,.46*swell.b+.82*curve);
    outgoingLight*=1.+focus*vec3(.9,1.12,1.05)*smoothstep(.04,.5,depth);
    #include <opaque_fragment>`);
  };
  const c = new F.Mesh(s, l);
  return c.name = "Pool lining", c.receiveShadow = !0, c;
}
function jc(e) {
  const t = [];
  function n(r, i, s) {
    const l = i.clone().sub(r), c = l.length();
    if (c < 1e-3) return;
    const f = new F.Quaternion().setFromUnitVectors(Pc, l.normalize());
    t.push(new F.Matrix4().compose(r.clone().lerp(i, 0.5), f, new F.Vector3(s, c, s)));
  }
  for (const { bounds: [r, i, s, l, c, f], exits: u } of e) for (const [d, h, p] of u ?? []) {
    const m = Math.abs(d - r) - s / 2 > Math.abs(h - i) - l / 2, g = m ? Math.sign(d - r) : 0, v = m ? 0 : Math.sign(h - i), w = g ? r + g * s / 2 : F.MathUtils.clamp(d, r - s / 2 + 0.37, r + s / 2 - 0.37), C = v ? i + v * l / 2 : F.MathUtils.clamp(h, i - l / 2 + 0.37, i + l / 2 - 0.37), b = (x, I, z) => new F.Vector3(w + g * x - v * I, z, C + v * x + g * I), A = Math.max(f + 0.09, c - 1.65);
    for (const x of [-0.31, 0.31]) {
      n(b(0.32, x, p), b(0.32, x, p + 0.068), 0.069), n(b(0.32, x, p), b(0.32, x, p + 0.45), 0.031);
      let I = b(0.32, x, p + 0.45);
      for (let z = 1; z <= 12; z++) {
        const D = Math.PI * z / 12, y = b(0.04 + 0.28 * Math.cos(D), x, p + 0.45 + 0.28 * Math.sin(D));
        n(I, y, 0.031), I = y;
      }
      n(I, b(-0.24, x, A), 0.031), n(b(-0.24, x, A), b(0.02, x, A), 0.031);
    }
    for (let x = 0; x < 16 && p - 0.22 - x * 0.29 >= A; x++) {
      const I = p - 0.22 - x * 0.29;
      n(b(-0.24, -0.31, I), b(-0.24, 0.31, I), 0.035);
    }
  }
  if (!t.length) return;
  const o = new F.MeshStandardMaterial({
    color: 11121320,
    roughness: 0.24,
    metalness: 0.7
  });
  o.name = "Polished handrail";
  const a = new F.InstancedMesh(new F.CylinderGeometry(1, 1, 1, 10), o, t.length);
  return t.forEach((r, i) => a.setMatrixAt(i, r)), a.name = "Pool ladders", a.castShadow = a.receiveShadow = !0, a;
}
function _c() {
  const e = new F.InstancedMesh(new F.SphereGeometry(1, 5, 4), new F.MeshBasicMaterial({
    color: 13170674,
    transparent: !0,
    opacity: 0.46,
    depthWrite: !1
  }), 96);
  e.name = "Splash", e.visible = !1, e.frustumCulled = !1, e.raycast = () => {
  };
  const t = new F.Vector3(), n = new F.Object3D();
  let o = -10;
  return {
    drops: e,
    release(a, r, i) {
      t.set(a.x, r, a.z), o = i;
    },
    update(a, r) {
      const i = a - o;
      if (e.visible = !r && i >= 0 && i < 1.18, !e.visible) return;
      let s = 0;
      for (let l = 0; l < e.instanceMatrix.count; l++) {
        const c = l * 2.39996, f = i * (2.45 + 3.22 * (l % 19) / 18 - 4.905 * i);
        if (f < 0) continue;
        const u = 0.34 + 0.14 * (l % 5) / 4 + i * (0.41 + 0.094 * (l % 15)), d = 2e-3 + 12e-4 * (l % 6);
        n.position.set(t.x + Math.cos(c) * u, t.y + f, t.z + Math.sin(c) * u), n.scale.set(d, d * (1 + 0.42 * Math.abs(3.8 - 9.81 * i)), d), n.updateMatrix(), e.setMatrixAt(s++, n.matrix);
      }
      e.count = s, e.instanceMatrix.needsUpdate = !0;
    }
  };
}
function Gc(e, t, n, o, a) {
  const r = n.physics?.pools;
  if (!r?.length) return;
  const i = new F.Group(), s = Po(), l = { value: 0 };
  i.userData.visitOnly = !0, i.add(Fc(r, s, o.time));
  const c = jc(r);
  c && i.add(c);
  const f = _c();
  i.add(f.drops), e.add(i);
  const u = [], d = new F.Box3(), h = new F.Matrix4();
  for (const M of e.children) {
    if (!M.isInstancedMesh) continue;
    const S = M.userData.objectIndices;
    if (!S?.length) continue;
    const P = M.geometry, k = n.slots?.[P.userData.name];
    if (k ? k.every((E) => a?.[E]?.kind === "water") : S.every((E) => a?.[n.objects[E][1]]?.kind === "water")) {
      P.boundingBox || P.computeBoundingBox();
      for (let E = 0; E < M.count; E++) {
        M.getMatrixAt(E, h);
        const { min: G, max: R } = d.copy(P.boundingBox).applyMatrix4(h);
        for (let _ = 0; _ < r.length; _++) {
          if (u[_]) continue;
          const [T, j, , , L] = r[_].bounds;
          Math.abs(R.y - L) < 0.03 && G.x <= T && R.x >= T && G.z <= j && R.z >= j && (u[_] = M);
        }
      }
    }
  }
  const p = r.map(({ bounds: [M, S, P, k, E] }, G) => {
    let R = u[G];
    if (!R) {
      const _ = o.material({
        kind: "water",
        roughness: 0.26,
        metalness: 0.05,
        bump: 0,
        scale: 1
      }, !1, 0, 1, !0, !1, 2129779);
      R = new F.InstancedMesh(new F.PlaneGeometry(P, k).rotateX(-Math.PI / 2), _, 1), R.setMatrixAt(0, new F.Matrix4().makeTranslation(M, E, S)), R.userData = {
        surfaceKind: "water",
        visitOnly: !0
      }, R.name = "Water surface", e.add(R);
    }
    return R.userData.swim ??= {
      field: s,
      clock: l,
      ripples: Fo(R, l)
    }, R;
  }), m = { value: 0 }, g = new F.MeshBasicMaterial({
    color: 3374724,
    opacity: 0.24,
    transparent: !0,
    side: F.DoubleSide,
    depthWrite: !1
  });
  let v, w;
  function C() {
    const M = t.position, S = r.findIndex(({ bounds: [P, k, E, G, R, _] }) => M.y < R && M.y > _ && Math.abs(M.x - P) <= E / 2 && Math.abs(M.z - k) <= G / 2);
    m.value = S < 0 ? 0 : r[S].bounds[4] - M.y, !(S < 0 || p[S].userData.swim.optics) && (v = p[S], w = v.material, v.material = g);
  }
  function b() {
    v && (v.material = w, v = null);
  }
  let A = !1, x = -1, I = !1, z;
  const D = new F.Vector3(), y = new F.Vector3();
  function B(M, S, P) {
    const k = t.position, E = M?.mode === "swim" || M?.mode === "dive";
    if (l.value = P, E && !S) {
      const G = r.findIndex(({ bounds: [R, _, T, j] }) => Math.abs(k.x - R) <= T / 2 && Math.abs(k.z - _) <= j / 2);
      if (G >= 0) {
        const R = p[G], _ = r[G].bounds[4];
        if (z === "jump" && f.release(k, _, P), !A || k.y > _ - 0.48 && P - x > 0.25 && D.distanceToSquared(k) > 0.055) {
          const T = I ? 0.33 : -0.33;
          y.set(k.x + T * Math.cos(t.rotation.y), _, k.z - T * Math.sin(t.rotation.y)), R.userData.swim.ripples.disturb({
            object: R,
            point: y
          }), D.copy(k), x = P, I = !I;
        }
      }
    }
    f.update(P, S), z = M?.mode, A = E;
  }
  return {
    swimmer: B,
    immersion: m,
    begin: C,
    end: b,
    dispose() {
      s.dispose(), g.dispose();
    }
  };
}
var Rc = `
 varying vec3 ray;
 void main(){
   ray=position;
   vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);
   gl_Position=clip.xyww;
 }
`, Lc = `
 varying vec3 ray;
 uniform vec3 sunDirection,sunColor,zenith,horizon;
 uniform float clouds,stars,sunPower,moon,haze;
 uniform bool cumulus;
 #ifdef BAY_WEATHER
   uniform vec2 cloudShift;
 #endif

 float hash(vec2 p){
   vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 float noiseAt(vec2 p){
   vec2 i=floor(p), f=fract(p);
   f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
              mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
 }

 // A stereographic chart avoids both an azimuth seam and a dense pole.
 float starlight(vec3 dir){
   vec2 p=dir.xz*135./(1.+max(0.,dir.y));
   vec2 cell=floor(p);
   float mag=hash(cell);
   vec2 offset=vec2(hash(cell+13.),hash(cell-71.))-.5;
   vec2 delta=fract(p)-.5-.65*offset;
   float d2=dot(delta,delta);
   float size=.04+.036*smoothstep(.985,1.,mag);
   float footprint=length(fwidth(p))*.32;
   float area=size*size+footprint*footprint;
   float core=exp(-d2/area)*size*size/area;
   float halo=.13*exp(-d2*38.)*smoothstep(.994,1.,mag);
   return (core+halo)*smoothstep(.88,1.,mag)*smoothstep(0.,.16,dir.y);
 }

 vec3 luminary(vec3 dir,float toward){
   float d=length(dir-sunDirection);
   float radius=mix(.017,.038,moon);
   float aa=max(.0002,.65*fwidth(d));
   float disk=1.-smoothstep(radius-aa,radius+aa,d);
   float surface=1.;
   if(moon>0. && disk>0.){
     // Project fine lunar markings onto a rounded face.
     vec3 axis=abs(sunDirection.y)>.98?vec3(1.,0.,0.):vec3(0.,1.,0.);
     vec3 right=normalize(cross(sunDirection,axis));
     vec2 uv=vec2(dot(dir,right),dot(dir,cross(right,sunDirection)))/radius;
     float maria=.67*noiseAt(3.7*uv)+.33*noiseAt(13.*uv);
     surface=(.54+.46*sqrt(max(0.,1.-dot(uv,uv))))*(.7+.6*maria);
   }
   float aureole=.019/(.014+d*d*6.)+.45*exp(-26.*d);
   float scatter=pow(toward,8.)*(.20+.55*haze);
   return sunColor*sunPower*(mix(12.,1.65,moon)*disk*surface+
     mix(1.,.20,moon)*aureole+mix(1.,.085,moon)*scatter);
 }

 vec3 cloudLayer(vec3 dir,vec3 sky,float toward){
   // Project onto a high layer and rotate each octave. Fade the finest
   // details at glancing angles where they fall below a pixel.
   vec2 p=dir.xz*2.35/(max(0.,dir.y)+.105)+vec2(9.2,-7.4);
   #ifdef BAY_WEATHER
     p-=cloudShift;
   #endif
   if(cumulus)p*=1.48;
   float footprint=length(fwidth(p));
   mat2 turn=mat2(1.68,1.23,-1.23,1.68);
   if(cumulus){
     // Independent eddies in X and Z keep large banks rounded.
     p+=.43*vec2(noiseAt(.76*p),noiseAt(.76*p+9.3));
   }else p+=.84*noiseAt(.76*p);
   float base=noiseAt(p);
   float density=.5*base+.25*noiseAt(turn*p);
   vec2 q=turn*(turn*p);
   float middle=noiseAt(q);
   density+=.125*middle;
   density+=.125*mix(.68*noiseAt(turn*q)+.32*noiseAt(turn*(turn*q)),
                     .5,smoothstep(.025,.1,footprint));
   float slope=base-noiseAt(p+sunDirection.xz*.34);
   if(cumulus){
     // Resolve the lit rims at two smaller scales. Suppress detail that
     // falls below a pixel, including on the coarser reflection probe.
     vec2 fine=turn*(turn*(turn*q));
     float fringe=noiseAt(fine)-.5;
     float detail=1.-smoothstep(.004,.026,footprint);
     density+=.085*fringe*detail+.044*(noiseAt(turn*fine)-.5)*detail*detail;
     vec2 reach=turn*(turn*(sunDirection.xz*.11));
     slope=.68*slope+.32*(middle-noiseAt(q+reach))+.18*fringe*detail;
   }
   float cutoff=.79-.61*clouds;
   float cover=smoothstep(cutoff-.08,cutoff+.08,density);
   cover*=smoothstep(.01,.18,dir.y)*smoothstep(0.,.09,clouds);
   // The down-sun slope controls self-shadowing within the cloud bank.
   float thick=smoothstep(cutoff-.04,cutoff+.21,density);
   float light=clamp(.55+.92*slope+.31*sunDirection.y-.47*thick,0.,1.);
   vec3 ambient=mix(zenith,horizon,.46)*(.44+.39*light);
   vec3 direct=sunColor*sunPower*mix(1.,.065,moon);
   vec3 cloud=ambient+direct*(.18+light*light*1.35+2.6*(1.-thick)*pow(toward,10.));
   return mix(sky,cloud,cover*(.64+.36*thick));
 }

 void main(){
   vec3 dir=normalize(ray);
   float toward=clamp(dot(dir,sunDirection),0.,1.);
   float height=max(0.,dir.y);
   float air=exp(-height*mix(7.,2.2,haze));
   vec3 sky=mix(zenith,horizon,air);
   sky+=luminary(dir,toward);
   if(stars>0.)sky+=stars*vec3(.87,1.08,1.48)*starlight(dir);
   if(clouds>0.)sky=cloudLayer(dir,sky,toward);
   sky*=.14+.86*smoothstep(-.48,0.,dir.y);
   gl_FragColor=vec4(sky,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }
`, be = Math.fround, gn = (e) => e - Math.floor(e);
function vn(e, t) {
  const n = gn(be(e * be(0.1031))), o = gn(be(t * be(0.103))), a = gn(be(e * be(0.0973))), r = be(33.33), i = be(be(be(n * be(o + r)) + be(o * be(a + r))) + be(a * be(n + r)));
  return gn(be(be(be(n + i) + be(o + i)) * be(a + i)));
}
function Ht(e, t) {
  const n = Math.floor(e), o = Math.floor(t), a = F.MathUtils.smoothstep(e - n, 0, 1), r = F.MathUtils.smoothstep(t - o, 0, 1);
  return F.MathUtils.lerp(F.MathUtils.lerp(vn(n, o), vn(n + 1, o), a), F.MathUtils.lerp(vn(n, o + 1), vn(n + 1, o + 1), a), r);
}
function Tc(e, t, n) {
  const o = e.cloudShift.value.set(t[0], t[1]).multiplyScalar(0.014 * n), a = e.clouds.value, r = e.sunDirection.value;
  if (!a || r.y <= 0.01) return 0;
  const i = e.cumulus.value ? 1.48 : 1, s = (r.x * 2.35 / (r.y + 0.105) + 9.2 - o.x) * i, l = (r.z * 2.35 / (r.y + 0.105) - 7.4 - o.y) * i, c = Ht(0.76 * s, 0.76 * l);
  let f = s + (e.cumulus.value ? 0.43 : 0.84) * c, u = l + (e.cumulus.value ? 0.43 * Ht(0.76 * s + 9.3, 0.76 * l + 9.3) : 0.84 * c), d = 0;
  for (let p = 0.5; p >= 0.125; p *= 0.5) {
    d += p * Ht(f, u);
    const m = 1.68 * f - 1.23 * u;
    u = 1.68 * u + 1.23 * f, f = m;
  }
  d += 0.125 * (0.68 * Ht(f, u) + 0.32 * Ht(1.68 * f - 1.23 * u, 1.68 * u + 1.23 * f));
  const h = 0.79 - 0.61 * a;
  return F.MathUtils.smoothstep(d, h - 0.08, h + 0.08) * F.MathUtils.smoothstep(r.y, 0.01, 0.18) * F.MathUtils.smoothstep(a, 0, 0.09);
}
function Qc(e = !1) {
  const t = new F.ShaderMaterial({
    side: F.BackSide,
    depthWrite: !1,
    vertexShader: Rc,
    fragmentShader: Lc,
    defines: e ? { BAY_WEATHER: 1 } : {},
    uniforms: {
      ...e ? { cloudShift: { value: new F.Vector2() } } : {},
      sunDirection: { value: new F.Vector3(0.6, 0.5, -0.7).normalize() },
      sunColor: { value: new F.Color(16773325) },
      zenith: { value: new F.Color(4624090) },
      horizon: { value: new F.Color(16771012) },
      cumulus: { value: !1 },
      clouds: { value: 0.35 },
      stars: { value: 0 },
      sunPower: { value: 1 },
      moon: { value: 0 },
      haze: { value: 0.2 }
    }
  }), n = new F.Mesh(new F.BoxGeometry(2, 2, 2), t);
  return n.userData.sky = !0, n.renderOrder = 10, n.frustumCulled = !1, n;
}
var Kn = 32, Yn = 1536, ra = 4, Uc = `
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS == 2 && defined(SHADOWMAP_TYPE_PCF)
 vec2 depthSlope(vec3 p, vec2 size) {
  vec3 n = cross(dFdx(p), dFdy(p));
  if (abs(n.z) < 1.e-18) return vec2(0.);
  return clamp(-n.xy / (n.z * size), vec2(-.00065), vec2(.00065));
 }
 float filteredSun(sampler2DShadow map, DirectionalLightShadow light, vec3 p, vec2 slope) {
  if (any(lessThan(p,vec3(0.))) || any(greaterThan(p,vec3(1.)))) return 1.;
  float phi = interleavedGradientNoise(gl_FragCoord.xy) * PI2;
  float error = max(-light.shadowBias, dot(abs(slope), vec2(.95)));
  #ifdef USE_REVERSED_DEPTH_BUFFER
   p.z += error;
  #else
   p.z -= error;
  #endif
  float value = 0.;
  for (int k=0;k<5;k++){
   vec2 offset = vogelDiskSample(k,5,phi) * light.shadowRadius;
   value += texture(map, p + vec3(offset / light.shadowMapSize, dot(slope,offset)));
  }
  return value * .2;
 }
#endif
`, dr = ko.lights_fragment_begin.replace(/directLight\.color \*= .*getShadow\( directionalShadowMap\[ i \].*;/, (e) => `
 #if NUM_DIR_LIGHT_SHADOWS == 2 && defined(SHADOWMAP_TYPE_PCF)
  #if UNROLLED_LOOP_INDEX == 0
   vec3 localCoord = vDirectionalShadowCoord[1].xyz;
   vec3 distantCoord = vDirectionalShadowCoord[0].xyz;
   vec2 localSlope = depthSlope(localCoord, directionalLightShadows[1].shadowMapSize);
   vec2 distantSlope = depthSlope(distantCoord, directionalLightShadow.shadowMapSize);
   if (directLight.visible && receiveShadow) {
    float fade = smoothstep(10.0, 13.8, length(geometryPosition));
    float localSun = 1., distantSun = 1.;
    if (fade < 1.) localSun = filteredSun(directionalShadowMap[1], directionalLightShadows[1], localCoord, localSlope);
    if (fade > 0.) distantSun = filteredSun(directionalShadowMap[0], directionalLightShadow, distantCoord, distantSlope);
    directLight.color *= mix(1., mix(localSun, distantSun, fade), directionalLightShadow.shadowIntensity);
   }
  #endif
 #else
  ${e}
 #endif
`);
function Nc({ s: e, r: t, c: n, software: o, generalCinematic: a }, r) {
  const { camera: i, mapSize: s } = r.shadow, l = Math.max((i.right - i.left) / s.x, (i.top - i.bottom) / s.y);
  if (!a || o || !t.isWebGLRenderer || t.shadowMap.type !== ws || t.capabilities.maxTextureSize < Yn || l < 0.05 || dr === ko.lights_fragment_begin || e.children.some((A) => A !== r && A.isDirectionalLight && A.castShadow)) return;
  const c = new lo(16777215, 0), { shadow: f, target: u } = c;
  c.name = "Local sun depth", c.castShadow = !0, f.intensity = 0, f.mapSize.setScalar(Yn), f.normalBias = 0.012;
  const d = Math.max(128, i.far);
  Object.assign(f.camera, {
    left: -16,
    right: Kn / 2,
    bottom: -16,
    top: Kn / 2,
    near: 0.1,
    far: d * 2
  }), f.camera.updateProjectionMatrix(), f.bias = -5e-3 / (f.camera.far - f.camera.near);
  const h = sa(e);
  if (!h.size) return;
  const p = r.shadow.autoUpdate;
  r.shadow.autoUpdate = !1, r.shadow.needsUpdate = !0, e.add(c, u);
  const m = new le(), g = new O(), v = new O(), w = new O(), C = new O();
  function b() {
    t.shadowMap.needsUpdate && (r.shadow.needsUpdate = !0), f.radius = r.shadow.radius * 0.5, v.subVectors(r.position, r.target.position).normalize(), m.lookAt(v, g, f.camera.up).transpose(), C.copy(n.position).applyMatrix4(m).divideScalar(ra).round().multiplyScalar(ra).applyMatrix4(m.transpose()), (!v.equals(w) || !C.equals(u.position)) && (v.equals(w) || (r.shadow.needsUpdate = !0), w.copy(v), u.position.copy(C), c.position.copy(C).addScaledVector(v, d), t.shadowMap.needsUpdate = !0);
  }
  return b(), {
    update: b,
    texel: Kn / Yn,
    bind: sa,
    dispose() {
      r.shadow.autoUpdate = p, e.remove(c, u), f.dispose();
      for (const A of h.values()) A();
      h.clear();
    }
  };
}
function sa(e) {
  const t = /* @__PURE__ */ new Map();
  return e.traverse((n) => {
    if (!(!n.isMesh || !n.receiveShadow))
      for (const o of Array.isArray(n.material) ? n.material : [n.material]) {
        if (t.has(o) || !(o.isMeshStandardMaterial || o.isMeshLambertMaterial || o.isMeshPhongMaterial)) continue;
        const a = o.onBeforeCompile, r = o.customProgramCacheKey, i = o.customProgramCacheKey();
        t.set(o, () => {
          o.onBeforeCompile = a, o.customProgramCacheKey = r, o.needsUpdate = !0;
        }), o.customProgramCacheKey = () => i + "/local-sun", o.onBeforeCompile = function(s, ...l) {
          a.call(this, s, ...l), s.fragmentShader = s.fragmentShader.replace("#include <shadowmap_pars_fragment>", "$&" + Uc).replace("#include <lights_fragment_begin>", dr);
        }, o.needsUpdate = !0;
      }
  }), t;
}
function Oc(e) {
  const t = new Ce(), n = new le(), o = new le(), a = new le();
  return (r, i, s) => {
    e.updateMatrixWorld(!0), n.makeTranslation(-s.x, -s.y, -s.z).premultiply(i), e.traverseVisible((l) => {
      if (!l.isMesh || !l.castShadow || l.userData.sky) return;
      const c = l.geometry;
      if (c.boundingBox || c.computeBoundingBox(), o.multiplyMatrices(n, l.matrixWorld), !l.isInstancedMesh) {
        r.union(t.copy(c.boundingBox).applyMatrix4(o));
        return;
      }
      for (let f = 0; f < l.count; f++)
        l.getMatrixAt(f, a), r.union(t.copy(c.boundingBox).applyMatrix4(a.premultiply(o)));
    });
  };
}
function qc(e, t, n, o) {
  const a = !t.length && o ? Oc(o) : null, { shadow: r, target: i } = e, { camera: s, mapSize: l, bias: c } = r, { left: f, right: u, bottom: d, top: h, near: p, far: m } = s, g = l.clone(), v = new O(), w = new Ce(), C = new le(), b = new O(), A = new O();
  let x = !1;
  return (I) => {
    if (x && b.equals(I)) return A;
    b.copy(I), C.lookAt(I, i.position, s.up).transpose(), w.makeEmpty(), a?.(w, C, I);
    for (const [M, S, P, k, E, G = E] of t)
      w.expandByPoint(v.set(M - P / 2, E, S - k / 2).sub(I).applyMatrix4(C)), w.expandByPoint(v.set(M + P / 2, E, S - k / 2).sub(I).applyMatrix4(C)), w.expandByPoint(v.set(M - P / 2, G, S + k / 2).sub(I).applyMatrix4(C)), w.expandByPoint(v.set(M + P / 2, G, S + k / 2).sub(I).applyMatrix4(C));
    const { min: z, max: D } = w, y = Math.max(2, (u - f) * 0.03), B = Math.max(0, D.z + p + Math.max(y, (u - f) * 0.4));
    if (A.copy(I).sub(i.position).normalize().multiplyScalar(B).add(I), s.left = Math.min(f, z.x - y), s.right = Math.max(u, D.x + y), s.bottom = Math.min(d, z.y - y), s.top = Math.max(h, D.y + y), s.far = Math.max(m, y - z.z) + B, r.bias = c * ((m - p) / (s.far - p)), s.updateProjectionMatrix(), !x && n > g.x) {
      const M = (S, P) => Math.min(n, Math.ceil(S * P / 256) * 256);
      l.set(M(g.x, (s.right - s.left) / (u - f)), M(g.y, (s.top - s.bottom) / (h - d)));
    }
    return x = !0, A;
  };
}
var Wc = {
  day: {
    label: "Daylight",
    icon: "sun",
    azimuth: 44,
    elevation: 49,
    key: 114,
    fill: 108,
    shadow: 92,
    tint: "#fff0cd",
    zenith: "#3984cf",
    horizon: "#ffebce",
    clouds: 36,
    haze: 15,
    stars: 0,
    rays: 28
  },
  golden: {
    label: "Golden",
    icon: "sunset",
    azimuth: 333,
    elevation: 16,
    key: 132,
    fill: 73,
    shadow: 100,
    tint: "#ffb360",
    zenith: "#596598",
    horizon: "#ff9b54",
    clouds: 39,
    haze: 29,
    stars: 0,
    rays: 70
  },
  dusk: {
    label: "Dusk",
    icon: "sunrise",
    azimuth: 24,
    elevation: 6,
    key: 50,
    fill: 55,
    shadow: 84,
    tint: "#ff919e",
    zenith: "#242656",
    horizon: "#de7082",
    clouds: 29,
    haze: 19,
    stars: 55,
    rays: 26
  },
  night: {
    label: "Night",
    icon: "moonStar",
    azimuth: 336,
    elevation: 27,
    key: 37,
    fill: 46,
    shadow: 95,
    tint: "#b3dbff",
    zenith: "#0a1030",
    horizon: "#385078",
    clouds: 17,
    haze: 11,
    stars: 100,
    rays: 15
  },
  cloud: {
    label: "Cloudy",
    icon: "cloud",
    azimuth: 65,
    elevation: 36,
    key: 29,
    fill: 152,
    shadow: 46,
    tint: "#dae6ff",
    zenith: "#5c7699",
    horizon: "#c2d0db",
    clouds: 87,
    haze: 44,
    stars: 0,
    rays: 0
  }
}, $n = (e) => "#" + e.getHexString(), ia = F.MathUtils.degToRad, ca = F.MathUtils.radToDeg, Vc = (e, t) => new F.Vector3().setFromSphericalCoords(1, ia(90 - t), ia(180 - e));
function Hc(e, t, n, { signal: o, timeout: a = 45e3, targetScene: r } = {}) {
  o?.throwIfAborted();
  const i = e.compile(t, n, r);
  return new Promise((s, l) => {
    let c, f, u = !1;
    const d = (m) => {
      u || (u = !0, clearTimeout(c), clearTimeout(f), o?.removeEventListener("abort", h), m ? l(m) : s());
    }, h = () => d(o.reason), p = () => {
      try {
        for (const m of i) {
          const g = e.properties.get(m).currentProgram;
          (g === void 0 || g.isReady()) && i.delete(m);
        }
        i.size ? c = setTimeout(p, 10) : d();
      } catch (m) {
        d(m);
      }
    };
    if (o?.addEventListener("abort", h, { once: !0 }), o?.aborted) return h();
    f = setTimeout(() => d(Error("Preparing the 3D preview took too long. Try again or use another device.")), a), p();
  });
}
function Kc(e, t, n = !1) {
  const { s: o, r: a, c: r, generalCinematic: i } = e, [s, l] = o.children.filter((oe) => oe.isDirectionalLight), c = o.children.find((oe) => oe.isHemisphereLight), f = o.children.filter((oe) => oe.userData.sky && oe.visible), u = f.find((oe) => oe.isMesh)?.material.uniforms?.skyExposure, d = s.position.clone(), h = d.clone().sub(s.target.position), p = h.clone().normalize(), m = i ? qc(s, t.floors ?? [], e.software ? 0 : Math.min(3072, a.capabilities.maxTextureSize), o) : (oe) => oe, { background: g, fog: v, environment: w, environmentIntensity: C } = o, { toneMapping: b, toneMappingExposure: A } = a, x = {
    sun: s.color.clone(),
    key: s.intensity,
    sky: c.color.clone(),
    ground: c.groundColor.clone(),
    fill: c.intensity,
    rim: l.color.clone(),
    edge: l.intensity,
    shadow: s.shadow.intensity,
    radius: s.shadow.radius
  }, I = !!r.isOrthographicCamera, z = !!e.ink, D = t.mini[3], y = !!e.film || I && t.style?.preset === "cinematic", B = e.film?.fog, M = i && !I && !z && !e.software && t.surfaces?.water?.[ar]?.direction;
  let S, P;
  const k = (t.style?.preset ?? "classic") === "classic" && (n || t.lighting && Object.keys(t.surfaces ?? {}).length > 0) && a.extensions.has("EXT_color_buffer_float"), E = w || k || i && a.extensions.has("EXT_color_buffer_float"), G = !y && !z && !g, R = {
    azimuth: Math.round((ca(Math.atan2(p.x, -p.z)) + 360) % 360),
    elevation: Math.round(ca(Math.asin(p.y))),
    key: 100,
    fill: 100,
    shadow: 100,
    softness: 100,
    tint: $n(x.sun),
    zenith: g ? $n(g) : G ? "#0a1641" : "#428cd9",
    horizon: g ? $n(g) : G ? "#764257" : "#ffeacc",
    clouds: g || G ? 0 : 35,
    stars: G ? 72 : 0,
    haze: Math.min(100, Math.round((v?.density ?? 0) * D * 50)),
    fog: 0,
    fogAltitude: F.MathUtils.clamp(Math.round(t.spawn?.[1] ?? 0), -1e3, 1e3),
    fogHeight: F.MathUtils.clamp(Math.round(D * 0.045), 1, 120),
    ev: 0,
    bloom: y || z ? 100 : 0,
    contact: y ? 100 : 0,
    rays: 0
  }, _ = t.style?.treatment === "playhouse", T = t.lighting ?? { preset: "world" };
  function j(oe) {
    const { preset: ce, ...pe } = oe;
    return ce === "world" ? {
      ...T,
      ...pe
    } : { ...oe };
  }
  function L(oe) {
    const { preset: ce, ...pe } = j({ preset: oe });
    if (ce === "world") return {
      ...R,
      ...pe
    };
    const Se = {
      ...R,
      bloom: 100,
      contact: 100,
      ...Wc[ce]
    };
    return _ && ce === "night" && Object.assign(Se, {
      azimuth: 113,
      elevation: 45,
      fill: 68,
      haze: 22,
      ev: 0.4
    }), {
      ...Se,
      ...pe
    };
  }
  const Q = new F.FogExp2();
  let U, N, q, V, K, Z = !1, J;
  const $ = e.draw;
  function te() {
    if (!E || !K || K === V) return;
    const oe = new F.Scene(), ce = U.clone();
    ce.visible = !0, oe.add(ce);
    const pe = new F.PMREMGenerator(a);
    try {
      q?.dispose(), q = pe.fromScene(oe), V = K, o.environment = q.texture, e.invalidateReflection?.(U.material.uniforms.sunDirection.value, s.color, s.intensity / x.key);
    } finally {
      pe.dispose();
    }
  }
  function fe() {
    Z = !0;
  }
  function re() {
    pt?.dispose(), o.environment = w, q?.dispose(), N?.dispose();
  }
  function ye() {
    Z && (Z = !1, te());
  }
  async function ue(oe, ce) {
    if (e.software || e.ink || !a.extensions.has("KHR_parallel_shader_compile")) return;
    ye();
    const pe = e.film ?? N, Se = a.getRenderTarget();
    try {
      return pe?.begin(a), ce || e.prepareReflection?.(a, o, r), Hc(a, ce ?? o, r, {
        signal: oe,
        targetScene: o
      });
    } finally {
      a.setRenderTarget(Se);
    }
  }
  function he(oe = 0) {
    const { power: ce, intensity: pe, radius: Se, shadow: Y, p: qe } = S, $e = U.material.uniforms, Qe = e.reducedMotion ? 0 : oe, ke = Tc($e, M, Qe), W = 1 - 0.28 * ke;
    s.intensity = pe * W, s.shadow.intensity = Y * (1 - 0.22 * ke), s.shadow.radius = Se * (1 + 0.34 * ke), e.film.uniforms.sunTint.value.copy(s.color).multiplyScalar(ce * W), qe.fog && B?.apply(qe, $e.sunDirection.value, Q.color);
    const ee = Math.floor(Qe * 2);
    P !== void 0 && P !== ee && qe.clouds && e.invalidateReflection?.(), P = ee;
  }
  function ht(oe, ce, pe) {
    if (ce || ye(), !ce && S && he(oe), !N) return $(oe, ce, pe);
    N.begin(a), $(oe, ce, pe), e.primary = {
      draws: a.info.render.calls,
      triangles: a.info.render.triangles
    }, N.finish(a);
  }
  function Ye(oe, ce = !1) {
    const { preset: pe } = j(oe), Se = pe !== "world", Y = {
      ...L(oe.preset),
      ...oe
    }, qe = pe === "night" || !Se && G, $e = Se || Y.azimuth !== R.azimuth || Y.elevation !== R.elevation, Qe = $e || [
      "clouds",
      "stars",
      "zenith",
      "horizon"
    ].some((ne) => Y[ne] !== R[ne]), ke = $e ? Vc(Y.azimuth, Y.elevation) : p, W = m($e ? s.target.position.clone().addScaledVector(ke, h.length()) : d);
    s.position.equals(W) || (s.position.copy(W), a.shadowMap.needsUpdate = !0);
    const ee = new F.Color(Y.zenith), ie = new F.Color(Y.horizon), me = ee.clone().lerp(ie, 0.36), ge = Y.key / 100, Ae = Y.fill / 100;
    s.color.copy(x.sun), (Se || Y.tint !== R.tint) && s.color.set(Y.tint), s.intensity = x.key * ge, s.shadow.intensity = x.shadow * Y.shadow / 100, s.shadow.radius = x.radius * (Y.softness / 100), M && (S = {
      power: ge,
      intensity: s.intensity,
      shadow: s.shadow.intensity,
      radius: s.shadow.radius,
      p: Y
    }), c.color.copy(x.sky), c.groundColor.copy(x.ground), l.color.copy(x.rim), Qe && (c.color.lerp(me, 0.73), c.groundColor.lerp(ie, 0.77), l.color.lerp(me, 0.72)), c.intensity = x.fill * Ae, l.intensity = x.edge * Ae;
    const xe = i || Qe, Be = xe || k && n;
    o.environmentIntensity = (k ? 0.275 : C) * Ae * (Be ? qe ? 4 : 1.65 : 1), o.environment = Be && q ? q.texture : w, o.background = xe ? null : g;
    for (const ne of f) ne.visible = !xe;
    if (K = null, Be) {
      U || (U = Qc(!!M), o.add(U));
      const ne = U.material.uniforms;
      ne.sunDirection.value.copy(ke), ne.sunColor.value.copy(s.color), ne.zenith.value.copy(ee), ne.horizon.value.copy(ie), ne.sunPower.value = Math.min(2, ge * (qe ? 2.3 : 1)), ne.clouds.value = Y.clouds / 100, ne.stars.value = Y.stars / 100, ne.haze.value = Y.haze / 100, ne.moon.value = +qe, ne.cumulus.value = !!i && !Se, K = [
        ke.x,
        ke.y,
        ke.z,
        Y.key,
        Y.tint,
        Y.zenith,
        Y.horizon,
        Y.clouds,
        Y.haze,
        Y.stars,
        qe,
        ne.cumulus.value
      ].join(","), Z = !ce;
    }
    U && (U.visible = xe && !I), Q.color.copy(xe ? ie : v?.color ?? ie), Q.density = Se || Y.haze !== R.haze ? Y.haze * 0.02 / D : v?.density ?? 0;
    const St = xe || Y.haze !== R.haze ? Q : v, ct = 2 ** Y.ev;
    if (z) {
      const ne = e.ink;
      ne.exposure.value = ct, ne.bloomGain.value = Y.bloom / 100, ne.haze.value = St?.density ?? 0, ne.horizon.value.copy(Q.color), ne.sunDir.value.copy(ke), ne.sunTint.value.copy(s.color).multiplyScalar(ge), ne.fillTint.value.setRGB(1, 1, 1), Qe && ne.fillTint.value.lerp(me, 0.38), ne.fillTint.value.multiplyScalar(0.58 + 0.42 * Ae), ne.relight.value = Qe || Y.key !== 100 || Y.tint !== R.tint;
    } else {
      o.fog = I ? null : St;
      const ne = !I && (Y.bloom || Y.contact || Y.rays);
      u && (u.value = ne ? 1 : ct), !y && ne && !N && (N = jo(r, Ot, a.extensions.has("EXT_color_buffer_float") ? F.HalfFloatType : F.UnsignedByteType, !1)), !ne && N && (N.dispose(), N = null, delete e.primary), a.toneMapping = Se && !y ? F.ACESFilmicToneMapping : Y.ev && b === F.NoToneMapping ? F.LinearToneMapping : b, a.toneMappingExposure = A * ct;
      const Wo = e.film ?? N;
      if (Wo) {
        const kt = Wo.uniforms;
        kt.bloomGain.value = Y.bloom / 100, kt.contactGain.value = Y.contact / 100, kt.shafts.value = Y.rays / 100, kt.sunDir.value.copy(ke), kt.sunTint.value.copy(s.color).multiplyScalar(ge), kt.originalBeam.value = Qe ? 0 : ge, B?.apply(Y, ke, Q.color);
      }
    }
    const Vt = [
      xe ? K : "world",
      Y.tint,
      Y.key,
      Y.fill,
      Y.haze,
      Y.shadow,
      Y.softness
    ].join("/");
    J !== Vt && (e.invalidateReflection?.(xe ? ke : null, s.color, ge), J = Vt);
  }
  (i || t.lighting || k) && Ye({ preset: "world" });
  const pt = Nc(e, s);
  return {
    settings: j,
    defaults: L,
    apply: Ye,
    prepare: ue,
    render: ht,
    anime: z,
    localShadow: pt,
    volumetricFog: !!B,
    primeComparison() {
      if (!e.software) return (e.film ?? N)?.primeComparison?.(a);
    },
    softShadows: a.shadowMap.type === F.PCFShadowMap,
    commit: fe,
    dispose: re
  };
}
function Yc(e, t, n, o, { atlasRig: a = !1, mini: r = !1, software: i = !1 } = {}) {
  const s = new lo(t.sun || 16769211, a ? 2.38 : 1.93);
  s.position.copy(n).add(new O(-0.65, 1, 0.44).multiplyScalar(o)), s.target.position.copy(n), s.castShadow = !0;
  const l = o * 0.63;
  Object.assign(s.shadow.camera, {
    left: -l,
    right: l,
    top: l,
    bottom: -l,
    near: 0.1,
    far: o * 3
  }), s.shadow.camera.updateProjectionMatrix(), s.shadow.mapSize.setScalar(r ? 2048 : i ? 1024 : 1536), s.shadow.bias = -23e-5, s.shadow.normalBias = 0.02, s.shadow.radius = 1.2;
  const c = new lo(9027583, a ? 2.15 : 1.34);
  c.position.set(1, 0.5, -1.2);
  const f = new ms(t.sky || 12311039, 10187931, a ? 1.74 : t.ambient ?? 1.22);
  return e.add(s, s.target, c, f), {
    sun: s,
    rim: c
  };
}
function $c(e, t) {
  const { s: n, c: o, r: a, update: r } = e, i = new F.ShaderMaterial({
    side: F.DoubleSide,
    vertexShader: `
   varying vec3 n;
   void main(){
    #include <beginnormal_vertex>
    #include <defaultnormal_vertex>
    n=transformedNormal;
    #include <begin_vertex>
    #include <project_vertex>
    gl_PointSize=2.;
   }`,
    fragmentShader: `
   varying vec3 n;
   void main(){
    vec3 N=n/max(1e-8,length(n));
    if(!gl_FrontFacing)N=-N;
    float key=max(0.,dot(N,normalize(vec3(-.65,1.,.64))));
    float rim=max(0.,dot(N,normalize(vec3(1.,.45,-.32))));
    gl_FragColor=vec4(vec3(.185+.085*N.y+.54*key+.23*rim),1.);
   }`
  });
  i.defaultAttributeValues.normal = [
    0,
    0,
    1
  ];
  const s = new F.Color(9474192), l = jo(o, Ot, F.UnsignedByteType, !1);
  l.uniforms.bloomGain.value = 0, l.uniforms.contactGain.value = 1.45;
  function c(f, u) {
    r(f, u), t.style?.framing && _o(o, t.spawn, t.style.framing[1]);
    const d = n.children.filter((v) => v.visible && (v.userData.sky || v.isSprite)), { overrideMaterial: h, background: p } = n, { toneMapping: m } = a, g = a.getRenderTarget();
    try {
      for (const v of d) v.visible = !1;
      n.background = s, n.overrideMaterial = i, a.toneMapping = F.NoToneMapping, l.begin(a), a.render(n, o), e.primary = {
        draws: a.info.render.calls,
        triangles: a.info.render.triangles
      }, e.pickOverride = i, l.finish(a);
    } finally {
      a.setRenderTarget(g), a.toneMapping = m, n.background = p, n.overrideMaterial = h;
      for (const v of d) v.visible = !0;
    }
  }
  return {
    draw: c,
    dispose() {
      i.dispose(), l.dispose();
    }
  };
}
var Jc = {
  original: {
    label: "Original",
    colors: []
  },
  arcade: {
    label: "Arcade",
    colors: [
      "#100b24",
      "#302264",
      "#4046bd",
      "#dc285e",
      "#ce41c7",
      "#f46a36",
      "#9a8ff8",
      "#00ce91",
      "#20dcf8",
      "#ffd335",
      "#caff78",
      "#fff6ef"
    ]
  },
  "renaissance-gold": {
    label: "Renaissance gold",
    colors: [
      "#110d0c",
      "#291b17",
      "#48251e",
      "#113e3b",
      "#8e2b21",
      "#835135",
      "#428471",
      "#b57748",
      "#d39537",
      "#ecb96b",
      "#f8d99c",
      "#fff4dc"
    ]
  },
  watercolour: {
    label: "Watercolour",
    colors: [
      "#202c43",
      "#45466c",
      "#76587a",
      "#a76670",
      "#548baf",
      "#82a892",
      "#dfa09a",
      "#96c6d8",
      "#f7c78a",
      "#b7dfce",
      "#fde4b5",
      "#fff8e8"
    ]
  },
  monochrome: {
    label: "Monochrome",
    colors: [
      "#101010",
      "#262626",
      "#3c3c3c",
      "#525252",
      "#686868",
      "#7e7e7e",
      "#949494",
      "#a9a9a9",
      "#bebebe",
      "#d3d3d3",
      "#e8e8e8",
      "#fdfdfd"
    ]
  }
}, la = (e) => [
  1,
  3,
  5
].map((t) => parseInt(e.slice(t, t + 2), 16)), Kt = (e) => "#" + e.map((t) => Math.round(t).toString(16).padStart(2, "0")).join(""), Jn = (e, t, n) => e.map((o, a) => o + (t[a] - o) * n), fa = ([e, t, n]) => 0.24 * e + 0.68 * t + 0.08 * n;
function hr(e) {
  const t = Jc[e].colors.map(la);
  return t.length ? (n) => {
    const o = la(n), a = fa(o);
    if (e === "monochrome") return Kt(t[Math.min(11, Math.round(a / 22))]);
    if (e === "arcade") {
      const [s, l, c] = o;
      if (l - s > 30 && c - s > 24) return Kt(t[l > c + 32 ? 7 : 8]);
      if (s - l > 55 && l < 75) return Kt(Jn(t[1], t[3], Math.min(1, a / 96)));
      if (a < 142 && s > c + 15) return Kt(Jn(t[1], t[5], Math.floor(a / 24) / 7));
    }
    let r, i = 1 / 0;
    for (const s of t) {
      const l = s.reduce((c, f, u) => c + (o[u] - f) ** 2, 0) + 2 * (a - fa(s)) ** 2;
      l < i && (r = s, i = l);
    }
    return Kt(Jn(o, r, {
      "renaissance-gold": 0.17,
      arcade: 1,
      watercolour: 0.82
    }[e]));
  } : (n) => n;
}
function Xc(e) {
  if (!e.style) return e;
  const { preset: t, palette: n } = e.style, o = hr(n), a = Object.fromEntries(Object.entries(e.materials).map(([c, f]) => [c, typeof f == "string" ? o(f) : [o(f[0]), ...f.slice(1)]])), r = e.lights.map(([c, f, u, d, ...h]) => [
    c,
    f,
    u,
    o(d),
    ...h
  ]), i = [
    "retro-90s",
    "storybook",
    "minimal"
  ].includes(t), s = i ? Object.fromEntries(Object.entries(e.surfaces ?? {}).filter(([, c]) => c.textureSet || t === "retro-90s" && c.kind === "water").map(([c, f]) => [c, f.textureSet ? {
    kind: "plain",
    textureSet: f.textureSet
  } : f])) : null, l = {
    ...e,
    materials: a,
    lights: r,
    ...i ? { surfaces: s } : {}
  };
  return e.fixtures && (l.fixtures = e.fixtures.map((c) => ({
    ...c,
    color: o(c.color)
  }))), !i && e.surfaces && n !== "original" && (l.surfaces = Object.fromEntries(Object.entries(e.surfaces).map(([c, f]) => [c, f.layer ? {
    ...f,
    layer: {
      ...f.layer,
      color: o(f.layer.color)
    }
  } : f]))), l;
}
var H = 512, It = 511, en = 2 * Math.PI, Zc = (e) => Math.max(0, Math.min(1, e)), ho = (e) => e * e * (3 - 2 * e), ae = (e) => ho(Zc(e)), Xn = (e) => e - H * Math.floor(e / H);
function Ee(e, t) {
  let n = Math.imul(e, 2654435761) ^ Math.imul(t, 2246822507);
  return n = Math.imul(n ^ n >>> 16, 2146121005), n = Math.imul(n ^ n >>> 15, 2221713035), ((n ^ n >>> 16) >>> 0) / 4294967296;
}
function Qt(e, t, n) {
  const o = new Float32Array(e * t), a = new Float32Array(H * H);
  for (let s = 0; s < o.length; s++) o[s] = 2 * Ee(s, n) - 1;
  const r = H / e, i = H / t;
  for (let s = 0; s < H; s++) {
    const l = Math.floor(s / i), c = l * e, f = (l + 1) % t * e, u = ho(s / i - l);
    let d = o[c] * (1 - u) + o[f] * u;
    for (let h = 0; h < e; h++) {
      const p = (h + 1) % e, m = o[c + p] * (1 - u) + o[f + p] * u;
      for (let g = 0; g < r; g++) a[s * H + h * r + g] = d + (m - d) * ho(g / r);
      d = m;
    }
  }
  return a;
}
var Zn, Yt;
function Go() {
  return Zn || (Zn = [
    4,
    8,
    16,
    32,
    64,
    128,
    256,
    512
  ].map((e) => Qt(e, e, e + 1723))), Zn;
}
function eo(e, t, n) {
  const o = [];
  for (let a = 0; a < e; a++) {
    const r = [];
    for (let i = 0; i < t; i++) {
      const s = n + a * 97 + i;
      r.push({
        start: (Ee(s, 412) - 0.5) * 0.42,
        shade: Ee(s, 33) - 0.5,
        tilt: Ee(s, 17) - 0.5,
        wear: Ee(s, 697),
        knot: Ee(s, 83)
      });
    }
    o.push({
      shift: a % 2 * 0.5 + Ee(a, n) * 0.34,
      cells: r
    });
  }
  return o;
}
function yn(e, t, n, o) {
  const a = e[t], r = a.cells, i = r.length, s = n * i / H + a.shift + i, l = Math.floor(s);
  let c = l % i, f = s - l;
  return f < r[c].start ? (c = (c + i - 1) % i, f++) : f > 1 + r[(c + 1) % i].start && (c = (c + 1) % i, f--), o.left = (f - r[c].start) * H / i, o.right = (1 + r[(c + 1) % i].start - f) * H / i, r[c];
}
function el(e) {
  const t = /* @__PURE__ */ new Float32Array(2048);
  for (let n = 0; n < 1024; n++)
    t[2 * n] = 0.1 + 0.8 * Ee(n, e), t[2 * n + 1] = 0.1 + 0.8 * Ee(n, e + 1);
  return t;
}
function tl(e, t, n) {
  const o = Math.floor(e), a = Math.floor(t);
  let r = 2, i = 2;
  for (let l = a - 1; l <= a + 1; l++) for (let c = o - 1; c <= o + 1; c++) {
    const f = (c & 31) + 32 * (l & 31), u = e - c - n[2 * f], d = t - l - n[2 * f + 1], h = u * u + d * d;
    h < r ? (i = r, r = h) : h < i && (i = h);
  }
  const s = Math.max(0, 0.15 + r - i);
  return Math.min(0.8, r - s * s / 0.6);
}
var nl = [
  "timber",
  "bronze",
  "limewash",
  "masonry",
  "shingles",
  "fabric",
  "glass",
  "stone",
  "brass"
];
function ol(e, t) {
  const n = nl.indexOf(e);
  if (n < 0) throw Error("Unknown surface");
  const [o, a, r, i, s, l, c, f] = Go();
  n === 0 && !Yt && (Yt = [
    Qt(4, 128, 9),
    Qt(16, 256, 17),
    Qt(32, 512, 123)
  ]);
  const u = n === 0 ? eo(12, 2, t) : n === 3 ? eo(9, 5, t) : eo(12, 10, t), d = Ee(t + 12, n + 2) * H | 0, h = Ee(t + 78, n + 14) * H | 0, p = new Uint8ClampedArray(H * H * 4), m = new Uint8ClampedArray(H * H * 4), g = new Uint8ClampedArray(H * H * 4), v = {
    left: 0,
    right: 0
  }, w = n === 1 ? el(t + 347) : null;
  for (let C = 0; C < H; C++) for (let b = 0; b < H; b++) {
    const A = (C + h & It) * H + (b + d & It), x = o[A], I = a[A], z = r[A], D = i[A], y = s[A], B = l[A], M = c[A], S = f[A], P = x * 0.54 + I * 0.38 + z * 0.29 + D * 0.18 + y * 0.12 + B * 0.075 + M * 0.05, k = y * 0.46 + B * 0.42 + M * 0.37 + S * 0.34;
    let E = 225, G = 0.5, R = 0.9, _ = 5, T = 0;
    switch (n) {
      case 0: {
        const L = Xn(C + 0.55 * D + 0.26 * M) * 12 / H, Q = Math.floor(L), U = (L - Q) * H / 12, N = yn(u, Q, b + 0.7 * y + 0.25 * S, v), q = Math.min(U, H / 12 - U), V = Math.min(q, Math.min(v.left, v.right) * 1.4), K = ae((1.85 - V + 0.4 * k) / 1.65), Z = ae((3.8 - V + 0.65 * k) / 3.4), J = v.left - (v.left + v.right) * (0.26 + 0.47 * N.knot), $ = U - 21 - 17 * N.tilt - (0.14 + N.shade * 0.35) * J + 1.55 * z + 0.34 * y, te = Math.sqrt((0.24 + 0.35 * N.knot) * J * J + $ * $) * (1 + N.shade * 0.48), fe = ae((27 - te) / 20) * ae((N.wear - 0.52) * 5) * ae(q / 4), re = fe * ae((10 - te + 0.7 * k) / 6), ye = C + 5.5 * x + 2.8 * I + 1.2 * z + 0.42 * y + 0.18 * M + N.shade * 47 + N.tilt * (v.left - 120) * 0.073 - $ * fe * 0.57, ue = (Math.floor(ye) & It) * H + b, he = Yt[0][ue] * 0.63 + Yt[1][ue] * 0.45 + Yt[2][ue] * 0.29, ht = Math.sin(ye * (68 * en / H) + he * 0.73 + 3 * x), Ye = ae((ht - 0.25) * 1.52), pt = ae((he - 0.68 + 0.17 * D) * 5), oe = Math.sin(1.68 * te + 1.9 * D + 0.51 * k), ce = ae((k + 0.44 * I - 0.62) * 4), pe = ae((1.95 - Math.sqrt((Math.min(v.left, v.right) - 6) ** 2 + (q - 8) ** 2)) / 0.9);
        E = 231 + N.shade * 42 + P * 25 - 30 * Ye + he * 23 - 64 * pt + S * 9 - 114 * K - 19 * Z - 82 * re + 27 * oe * fe + 28 * ce - 86 * pe, G = 0.61 + N.tilt * 0.1 + 0.045 * he - 0.035 * Ye - 0.14 * pt - 0.33 * K - 0.13 * Z + 0.025 * S - 0.08 * re - 0.13 * pe, _ = 12 + Ye * 8 - ce * 12 + 12 * re, R = 0.83 + 0.13 * k + 0.15 * Z - 0.13 * Ye + 0.1 * ce;
        break;
      }
      case 1:
      case 8: {
        const L = n === 8, Q = L ? 0.24 : tl(b / 16 + 0.06 * y, C / 16 + 0.06 * B, w), U = ae((P + 0.29 * k + 0.07 * S - (L ? 0.27 : 0.09)) * 4.2), N = ae((k + 0.2 * S - 0.55) * 5), q = ae(1 - Math.abs(9 * z + 2 * D + y + 0.28 * B)) * ae(2 * I);
        E = 238 + 20 * P + 15 * k - 61 * U - 42 * N + q * 17 + (Q - 0.2) * 36, _ = 10 + 10 * I - 47 * U, T = U * 27, G = 0.48 + Q * 0.34 + 0.052 * P + 0.034 * k - 0.075 * N + 0.082 * U - 0.035 * q, R = (L ? 0.54 : 0.68) + 0.31 * U + 0.14 * k + 0.07 * M - 0.23 * q;
        break;
      }
      case 2: {
        const L = ae((P + 0.18 * D + 0.07 * k + 0.14) * 12), Q = ae((0.5 * x + I + 0.32 * z + 0.14 * k - 0.35) * 3), U = ae((k + 0.31 * z - 0.48) * 5);
        E = 212 + 14 * L + 16 * Q + 12 * P + 11 * k - 32 * U, G = 0.42 + 0.09 * L + 0.07 * P + 0.068 * k - 0.11 * U + 0.03 * S, R = 0.95 + 0.05 * k - 0.08 * Q, _ = 7 - 4 * L + U * 9;
        break;
      }
      case 3: {
        const L = Xn(C + 3 * I + 1.8 * z + 1.3 * D + 0.9 * k) * 9 / H, Q = Math.floor(L), U = yn(u, Q, b + 3 * z + 2 * D + 1.3 * k, v), N = (L - Q) * H / 9, q = Math.min(v.left, v.right), V = Math.min(N, H / 9 - N), K = Math.max(0, 8 - q), Z = Math.max(0, 8 - V), J = Math.min(q, V, 8 - Math.sqrt(K * K + Z * Z)), $ = ae((k + 0.21 * D - 0.56) * 5), te = J + 1.55 * B + 0.4 * S - 3 * $, fe = ae((te - 0.65) / 2.6), re = ae((te - 1) / 8), ye = ae((P + 0.25 * k - 0.18) * 5), ue = P * 34 + y * 15 + k * 19 + S * 10 - 45 * $;
        E = 147 + ue * 0.59 + fe * (76 + U.shade * 53 + ue * 0.41 + 20 * re - 28 * ye) - 21 * (1 - re), G = 0.18 + 0.09 * k + 0.075 * P + fe * (0.27 + U.tilt * 0.13 + 0.18 * re + 0.04 * y) - 0.11 * $, _ = 5 + U.tilt * 11 + ye * 8, R = 0.95 + 0.06 * S - 0.07 * ye;
        break;
      }
      case 4: {
        const L = Xn(C + 1.2 * I + 0.42 * B + 0.27 * M) * 12 / H;
        let Q = Math.floor(L), U = (L - Q) * H / 12, N = yn(u, Q, b + 0.36 * y, v);
        const q = () => N.wear * 4 + Math.max(0, 6 - Math.min(v.left, v.right)) * 0.72 + 2 * ae((k - 0.58) * 5);
        let V = U - q();
        V < 0 && (Q = (Q + 11) % 12, N = yn(u, Q, b + 0.36 * y, v), U += H / 12, V = U - q());
        const K = ae((2.25 - Math.min(v.left, v.right) + 0.38 * S) / 2.15), Z = ae((2.8 - V) / 2.1), J = ae((U - 32) / 14), $ = ae((P + 0.35 * k - 0.22) * 5), te = Math.sin(68 * en * b / H + 0.8 * z + N.tilt * 5 + 0.32 * M);
        E = 232 + N.shade * 59 + P * 18 + k * 15 + te * 7 - 78 * K + 41 * Z - 94 * J + 21 * $, G = 0.75 - 8e-3 * U + 0.062 * N.tilt - 0.08 * Z - 0.14 * K + 0.024 * k + 0.018 * te + 0.027 * $, _ = N.tilt * 18 + 6 * $, T = $ * 6, R = 0.87 + 0.12 * k + 0.05 * $;
        break;
      }
      case 5: {
        const L = Math.sin((b + C) * en / 4 + 0.28 * B) * Math.cos(C * en / 8 + 0.42 * M), Q = ae((P + 0.22 * y) * 3);
        E = 213 + 22 * Q + 17 * k + L * 14 + 10 * S, G = 0.49 + 0.067 * L + 0.044 * S + 0.054 * P + 0.039 * M, R = 0.86 + 0.12 * k - 0.1 * Q, _ = 6 + 4 * Q;
        break;
      }
      case 6: {
        const L = ae((M + 0.35 * B + 0.27 * S - 1.1) * 7);
        E = 247 + P * 9 + 6 * k - 29 * L, G = 0.5 + 0.08 * x + 0.035 * I + 0.016 * z + 9e-3 * D + 4e-3 * k - 0.043 * L, R = 0.49 + 0.19 * P + 0.13 * k + 0.39 * L, _ = -2;
        break;
      }
      case 7: {
        const L = Math.abs(I + 0.37 * z + 0.18 * D + 0.09 * y + 0.05 * B + 0.023 * M), Q = ae((0.09 - L) * 14) * ae((x + 0.32) * 2.5), U = ae((0.05 - L) * 24) * ae((-x - 0.12) * 4), N = ae((k + 0.19 * z - 0.54) * 5);
        E = 223 + 36 * P + 14 * D + 19 * k + 10 * S + 36 * Q - 46 * U - 27 * N, G = 0.48 + 0.22 * P + 0.071 * D + 0.08 * k - 0.09 * N + 0.03 * Q - 0.13 * U, R = 0.89 + 0.1 * k - 0.21 * Q, _ = 4 + 11 * I;
      }
    }
    const j = (C * H + b) * 4;
    p[j] = E + _ * 0.44, p[j + 1] = E + T, p[j + 2] = E - _, m[j] = m[j + 1] = m[j + 2] = 255 * G, g[j] = g[j + 1] = g[j + 2] = 255 * R, p[j + 3] = m[j + 3] = g[j + 3] = 255;
  }
  return [
    p,
    m,
    g
  ];
}
function Ro(e) {
  return e.wrapS = e.wrapT = Is, e.magFilter = So, e.minFilter = qa, e.generateMipmaps = !0, e.needsUpdate = !0, e;
}
async function al(e, t = 0, n = ol(e, t | 0)) {
  const [o, a, r] = n.map((i) => Ro(new zt(new Uint8Array(i.buffer), H, H)));
  return o.colorSpace = Cs, {
    map: o,
    bumpMap: a,
    roughnessMap: r
  };
}
function rl(e = 0) {
  const [t, n, o, a, r, i, s, l] = Go(), c = Qt(128, 8, e + 101), f = Qt(512, 16, e + 127), u = Ee(e, 301) * H | 0, d = Ee(e, 309) * H | 0, h = new Uint8ClampedArray(H * H * 4);
  for (let p = 0, m = 0; p < H; p++) for (let g = 0; g < H; g++) {
    const v = (p + d & It) * H + (g + u & It);
    h[m++] = 128 + 80 * t[v] + 50 * n[v] + 32 * o[v] + 24 * a[v] + 12 * r[v], h[m++] = 128 + 66 * a[v] + 48 * r[v] + 36 * i[v] + 23 * s[v] + 14 * l[v], h[m++] = 128 + 82 * c[v] + 51 * f[v] + 25 * i[v], h[m++] = 128 + 86 * l[v] + 54 * s[v] + 34 * i[v];
  }
  return Ro(new zt(new Uint8Array(h.buffer), H, H));
}
function sl(e, t) {
  const [n, o, a, r, i, s, l, c] = Go(), f = Ee(t, 31) * H | 0, u = Ee(t, 59) * H | 0, d = new Uint16Array(H * H), h = /* @__PURE__ */ new Uint32Array(4096);
  for (let g = 0, v = 0; g < H; g++) for (let w = 0; w < H; w++, v++) {
    const C = (g + u & It) * H + (w + f & It), b = n[C], A = o[C], x = a[C], I = r[C], z = i[C], D = s[C], y = l[C];
    let B;
    switch (e) {
      case "noise":
        B = 0.52 * b + 0.31 * A + 0.22 * x + 0.15 * I + 0.11 * z + 0.07 * D + 0.04 * y;
        break;
      case "veins":
        B = Math.abs(A + 0.38 * x + 0.18 * I + 0.08 * z + 0.04 * D + 0.02 * y);
        break;
      case "strata":
        B = Math.sin(12 * en * g / H + 3 * b + 1.5 * A + 0.7 * x + 0.26 * I) + 0.12 * z + 0.08 * D;
        break;
      case "speckle":
        B = 0.13 * A + 0.24 * z + 0.36 * D + 0.6 * y + 0.21 * c[C];
        break;
      default:
        throw Error("Unknown layer mask");
    }
    const M = Math.floor((B + 2) * 1024);
    d[v] = M, h[M]++;
  }
  const p = new Uint8Array(h.length);
  for (let g = 0, v = 0; g < h.length; g++)
    p[g] = Math.floor((v + h[g] / 2) * 256 / d.length), v += h[g];
  const m = new Uint8Array(d.length);
  for (let g = 0; g < m.length; g++) m[g] = p[d[g]];
  return m;
}
function il(e, t = {}) {
  const n = ({ mask: s, coverage: l, softness: c }) => [
    s,
    l,
    c
  ].join("/"), o = new Set(Object.values(t).filter((s) => s.layer).map((s) => n(s.layer))).size <= 40 ? H : H / 2, a = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  function i(s) {
    const { mask: l, coverage: c, softness: f } = s, u = n(s);
    if (!r.has(u)) {
      a.has(l) || a.set(l, sl(l, e));
      const d = Math.min(c, 1 - c) * f, h = /* @__PURE__ */ new Uint8Array(256);
      for (let g = 0; g < 256; g++) {
        const v = d ? ae(0.5 + (c - (g + 0.5) / 256) / (2 * d)) : c;
        h[g] = Math.round(255 * v);
      }
      const p = a.get(l), m = new Uint8Array(o * o);
      if (o === H) for (let g = 0; g < m.length; g++) m[g] = h[p[g]];
      else for (let g = 0, v = 0; g < H; g += 2) for (let w = 0; w < H; w += 2) {
        const C = g * H + w;
        m[v++] = Math.round((h[p[C]] + h[p[C + 1]] + h[p[C + H]] + h[p[C + H + 1]]) / 4);
      }
      r.set(u, Ro(new zt(m, o, o, Ms)));
    }
    return r.get(u);
  }
  return {
    get: i,
    dispose() {
      for (const s of r.values()) s.dispose();
      a.clear(), r.clear();
    }
  };
}
var pr = {
  timber: {
    depth: 0.096,
    edge: 9e-3
  },
  stone: {
    depth: 0.053,
    edge: 0.022
  },
  masonry: {
    depth: 0.12,
    edge: 0.018
  },
  limewash: {
    depth: 0.043,
    edge: 0.012
  },
  shingles: {
    depth: 0.071,
    edge: 5e-3
  },
  brass: {
    depth: 0.022,
    edge: 3e-3
  },
  bronze: {
    depth: 0.032,
    edge: 4e-3
  }
};
function cl({ bumpMap: e, roughnessMap: t }, n) {
  const { data: o, width: a, height: r } = e.image, i = t.image.data.slice(), s = a - 1, l = n === "brass" || n === "bronze", c = n === "timber" ? 1.32 : 1, f = l ? new Int16Array(a) : null;
  for (let u = 0; u < r; u++) {
    const d = u * a, h = (u + r - 1) % r * a, p = (u + 1) % r * a;
    let m = 0;
    if (f) {
      for (let g = 0; g < a; g++) f[g] = i[4 * (p + g) + 1] - i[4 * (h + g) + 1];
      for (let g = -16; g <= 16; g++) m += f[g & s];
    }
    for (let g = 0; g < a; g++) {
      const v = 4 * (d + g), w = o[4 * (d + (g + 1 & s))] - o[4 * (d + (g - 1 & s))], C = o[4 * (p + g)] - o[4 * (h + g)], b = f ? 2 * Math.round(m / 33) : 0;
      f && (m += f[g + 17 & s] - f[g - 16 & s]);
      const A = Math.min(127, Math.max(-127, w)), x = Math.min(127, Math.max(-127, Math.round(C * c + b)));
      i[v] = 128 + A, i[v + 2] = 128 + x, i[v + 3] = Math.min(255, A * A + x * x + 32 >> 6);
    }
  }
  t.image = {
    ...t.image,
    data: i
  }, t.needsUpdate = !0;
}
var ll = `
 #if defined(USE_BUMPMAP) && defined(USE_ROUGHNESSMAP) && !defined(USE_NORMALMAP)
 {
  vec2 meanSlope=(texelRoughness.rb*255.-128.)/512.;
  float variance=max(0.,texelRoughness.a*(255.*64./262144.)-dot(meanSlope,meanSlope));
  vec2 dx=dFdx(vBumpMapUv)*facetScale.x,dy=dFdy(vBumpMapUv)*facetScale.x;
  vec3 pu=dFdx(-vViewPosition),pv=dFdy(-vViewPosition);
  vec3 u=cross(pv,nonPerturbedNormal),v=cross(nonPerturbedNormal,pu);
  float determinant=dot(pu,u);
  vec3 slope=(u*dot(dx,meanSlope)+v*dot(dy,meanSlope))*sign(determinant)/max(abs(determinant),1.e-10);
  normal=normalize(normal-slope*inversesqrt(1.+2.*dot(slope,slope)));
  float alpha=roughnessFactor*roughnessFactor;
  roughnessFactor=sqrt(sqrt(min(1.,alpha*alpha+min(.028,facetScale.y*variance))));
 }
 #else
  #include <normal_fragment_maps>
 #endif
`;
function fl(e, t) {
  const n = pr[t.kind];
  if (!n || !(t.bump > 0)) return;
  e.roughnessMap.userData.facetSlopes || (cl(e, t.kind), e.roughnessMap.userData.facetSlopes = !0);
  const o = t.scale ?? 1, a = o / e.bumpMap.image.width, r = Math.min(7, n.depth * t.bump / a);
  return (i) => {
    i.uniforms.facetScale = { value: [r * o, 0.18 * r * r] }, i.uniforms.finishEdge && (i.uniforms.finishEdge.value = n.edge), i.fragmentShader = `uniform vec2 facetScale;
` + i.fragmentShader.replace("#include <normal_fragment_maps>", ll);
  };
}
var ul = `
  vec3 span=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
  vec3 local=position*span;
  finishPoint=local+fract(finishOrdinal*vec3(.23607,.41421,.61803))*19.;
  #ifdef BOX_FINISH
    // The stock box is a metre wide with a separate normal on each face.
    // Retain signed distances in the face plane for a rounded edge normal.
    vec3 halfBox=.5*span;
    #ifdef MODELED_EDGE
      vec3 faceAxis=finishAxis;
      float limit=.10;
    #else
      vec3 faceAxis=normal;
      float limit=.16;
    #endif
    finishFace=abs(faceAxis.x)>.5?vec4(local.zy,halfBox.zy):
      abs(faceAxis.y)>.5?vec4(local.xz,halfBox.xz):vec4(local.xy,halfBox.xy);
    edgeRadius=min(finishEdge,limit*min(span.x,min(span.y,span.z)));
  #endif
`, dl = `
  // Two oblique projections at different scales break up repetition on
  // long walls. The streak channel follows gravity on upright faces.
  vec3 p=finishPoint;
  vec2 broad=vec2(.84*p.x-.61*p.z,p.y+.47*p.x+.62*p.z);
  vec4 fieldA=texture2D(finishMap,broad*.051)-.5;
  #ifdef LAYERED_FINISH
    // The author's layer already supplies micro-detail. Add broad wear
    // and runoff without another fine texture fetch or competing grain.
    vec4 fieldB=vec4(0.);
  #else
    vec2 fine=vec2(.68*p.x+.93*p.z,.8*p.y-.79*p.x+.39*p.z);
    vec4 fieldB=texture2D(finishMap,fine*.286)-.5;
  #endif
  vec4 runs=texture2D(finishMap,vec2(p.x-.89*p.z+.09*fieldA.g,p.y)*.106)-.5;
  float side=1.-smoothstep(.32,.88,abs((nonPerturbedNormal*mat3(viewMatrix)).y));
  float grain=fieldB.g+.62*fieldB.a+.42*fieldA.a;
  float patchiness=fieldA.r+.52*fieldA.g+.52*fieldB.r;
  float wash=smoothstep(.14,.52,runs.b+.55*patchiness+.24*grain)*side;
  float metal=smoothstep(.15,.54,metalness);
  float amount=mix(.27,.79,smoothstep(.33,.83,roughness));
  #ifdef USE_MAP
    // Retain the original grain, mortar joints and patina on mapped surfaces.
    amount=mix(.24,.58,amount);
  #endif
  float exposed=0.;
  float deposit=wash;
  float relief=.0012*amount*(grain+.73*fieldB.r+.35*runs.b*side);
  vec2 dh=vec2(dFdx(relief),dFdy(relief));
  #ifdef BOX_FINISH
    vec2 edge=max(vec2(0.),finishFace.zw-abs(finishFace.xy));
    vec2 footprint=max(fwidth(finishFace.xy),vec2(.00001));
    float bevel=edgeRadius*(1.+.32*grain);
    vec2 bend=1.-smoothstep(vec2(0.),vec2(bevel)+.52*footprint,edge);
    bend*=min(vec2(1.),bevel/footprint);
    exposed=max(bend.x,bend.y);
    // Edge wear smooths the finish. Use a signed slope, including at
    // corners, so the highlight moves with the camera and light.
    #ifndef MODELED_EDGE
      vec2 slope=.94*sign(finishFace.xy)*bend;
      dh-=vec2(dot(slope,dFdx(finishFace.xy)),dot(slope,dFdy(finishFace.xy)));
    #endif
    float foot=1.-smoothstep(.015,.34+.16*patchiness,finishFace.y+finishFace.w);
    deposit+=side*foot*(.3+wash)*smoothstep(.2,.9,finishFace.w);
  #endif
  vec3 across=cross(dFdy(-vViewPosition),nonPerturbedNormal);
  vec3 along=cross(nonPerturbedNormal,dFdx(-vViewPosition));
  float det=dot(dFdx(-vViewPosition),across);
  vec3 gradient=(across*dh.x+along*dh.y)*sign(det)/max(abs(det),1.e-10);
  #ifdef LAYERED_FINISH
    // Mask the slope after differentiation so mask edges don't acquire
    // spurious relief. The layer's own signed relief is applied last.
    gradient*=1.-layerAmount;
  #endif
  normal=normalize(normal-gradient*inversesqrt(1.+.35*dot(gradient,gradient)));
  float mottling=.36*patchiness+.37*grain;
  vec3 stain=mix(vec3(.31,.33,.35),vec3(.46,.29,.23),metal);
  diffuseColor.rgb*=max(vec3(.35),1.+amount*(mottling-stain*deposit)+.12*exposed);
  roughnessFactor=clamp(roughnessFactor*(1.+amount*(.21*deposit-.23*grain-.19*patchiness)
                        -(.17+.18*metal)*exposed),0.,1.);
  metalnessFactor*=1.-.38*amount*deposit;
`;
function hl(e, t, n, o) {
  const a = `
  varying vec3 finishPoint;
  #ifdef BOX_FINISH
    varying vec4 finishFace;
    varying float edgeRadius;
  #endif
 `;
  n && (e.defines = {
    ...e.defines,
    BOX_FINISH: 1
  }, e.vertexShader = `uniform float finishEdge;
` + e.vertexShader, e.uniforms.finishEdge = { value: 0.026 }), o && (e.defines = {
    ...e.defines,
    LAYERED_FINISH: 1
  }), e.uniforms.finishMap = { value: t }, e.vertexShader = `attribute float finishOrdinal;
` + a + e.vertexShader.replace("#include <uv_vertex>", `#include <uv_vertex>
` + ul), e.fragmentShader = a + `uniform sampler2D finishMap;
` + e.fragmentShader.replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
{` + dl + `}
`);
}
var pl = `
 vec3 layerSize=max(vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),
                         length(instanceMatrix[2].xyz)),vec3(1.e-6));
 layerCoord=(position*layerSize+vec3(finishOrigin.x,0.,finishOrigin.z))/layerScale;
 layerAxis=normalize(normal/layerSize);
`, ml = `
 vec3 coord=layerCoord;
 #ifdef LAYERED_FINISH
   // Vary the spacing of projected noise gently across repeated tiles.
   // Keep authored UVs and directional masks on their original coordinates.
   if(layerDrift>0.)coord+=layerDrift*sin(1.54*coord+.78*coord.yzx-1.11*coord.zxy);
 #endif
 vec3 weights=layerAxis*layerAxis;
 weights*=weights;
 weights/=max(dot(weights,vec3(1.)),1.e-6);
 float layerAmount=dot(weights,vec3(
   texture2D(layerMap,coord.zy).r,
   texture2D(layerMap,coord.xz).r,
   texture2D(layerMap,coord.xy).r));
`, gl = `
 vec3 layerDx=dFdx(-vViewPosition),layerDy=dFdy(-vViewPosition);
 vec3 across=cross(layerDy,nonPerturbedNormal),along=cross(nonPerturbedNormal,layerDx);
 float layerDet=dot(layerDx,across);
 vec3 slope=(across*dFdx(layerAmount)+along*dFdy(layerAmount))*
    (.005*layerRelief*sign(layerDet)/max(abs(layerDet),1.e-10));
 normal=normalize(normal-slope*inversesqrt(1.+dot(slope,slope)));
`;
function vl(e, t, n, o, a) {
  const r = o ? `varying vec2 layerCoord;
` : `varying vec3 layerCoord,layerAxis;
`;
  Object.assign(e.uniforms, {
    layerMap: { value: n },
    layerScale: { value: t.scale },
    layerTint: { value: new Ut(t.color) },
    layerRoughness: { value: t.roughness },
    layerMetalness: { value: t.metalness },
    layerRelief: { value: t.relief }
  }), a && !o && (e.uniforms.layerDrift = { value: t.mask === "noise" ? 0.22 : 0 }), e.vertexShader = r + `uniform float layerScale;
` + e.vertexShader.replace("#include <uv_vertex>", `#include <uv_vertex>
` + (o ? "layerCoord=uv/layerScale;" : pl)), e.fragmentShader = r + `
 uniform sampler2D layerMap;
 uniform vec3 layerTint;
 uniform float layerRoughness,layerMetalness,layerRelief,layerDrift;
 ` + e.fragmentShader.replace("#include <metalnessmap_fragment>", `
  #include <metalnessmap_fragment>
  ${o ? "float layerAmount=texture2D(layerMap,layerCoord).r;" : ml}
 `).replace("#include <normal_fragment_maps>", `
  #include <normal_fragment_maps>
  // materialDetail inserts its base adjustments at the include above.
  // Composite the authored layer afterwards, in all three PBR channels.
  // Keep the underlying grain visible through patina, paint and inlay.
  vec3 layerColor=layerTint;
  float layerMatte=layerRoughness;
  #ifdef USE_MAP
    layerColor*=mix(vec3(1.),sampledDiffuseColor.rgb,.72);
  #endif
  #ifdef USE_ROUGHNESSMAP
    layerMatte*=mix(1.,texelRoughness.g,.42);
  #endif
  diffuseColor.rgb=mix(diffuseColor.rgb,layerColor,layerAmount);
  roughnessFactor=mix(roughnessFactor,layerMatte,layerAmount);
  metalnessFactor=mix(metalnessFactor,layerMetalness,layerAmount);
  ${gl}
 `);
}
function yl(e, t, n) {
  if (e?.treatment !== "playhouse" || n !== "thatch") return null;
  switch (t) {
    case "galleryHouse":
      return "hip";
    case "heavens":
      return "gable";
    case "sheaf":
      return "awning";
    default:
      return null;
  }
}
var Al = {
  hip: `float run=abs(p.z+1.22);
      float along=p.x*14.83/max(1.,13.61-p.z);
      float drop=run/(p.z < -1.22?2.28:2.15);`,
  gable: `float run=abs(p.x);
        float along=p.z;
        float drop=run/8.25;`,
  awning: `float run=abs(p.z-.64);
         float along=reedWorld.x;
         float drop=run/(p.z<.64?6.75:2.7);`
}, ua = `varying vec3 reedLocal,reedWorld;
`, wl = `
 float reedHash(vec2 cell){
   vec3 q=fract(cell.xyx*vec3(.1031,.1030,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 float reedNoise(vec2 coord){
   vec2 cell=floor(coord),f=fract(coord);
   f=f*f*(3.-2.*f);
   vec2 h=vec2(1.,0.);
   return mix(mix(reedHash(cell),reedHash(cell+h),f.x),
              mix(reedHash(cell+h.yx),reedHash(cell+1.),f.x),f.y);
 }
`;
function xl(e, t) {
  e.vertexShader = ua + e.vertexShader.replace("#include <project_vertex>", `
   #include <project_vertex>
   reedLocal=position;
   reedWorld=(instanceMatrix*vec4(position,1.)).xyz;`), e.fragmentShader = ua + wl + e.fragmentShader.replace("#include <color_fragment>", `
   #include <color_fragment>
   vec3 p=reedLocal;
   ${Al[t]}
   vec2 roof=reedWorld.xz;
   mat2 turn=mat2(.8,.6,-.6,.8);
   float stain=.47*reedNoise(turn*roof*.52)+.28*reedNoise(roof*1.26)
              +.15*reedNoise(roof*turn*3.7)+.1*reedNoise(turn*roof*7.3);
   float lint=reedNoise(roof*15.8);
   float drip=smoothstep(.63,1.02,drop+.19*(stain-.5));
   float ridge=1.-smoothstep(.09,.28,run+.07*lint);
   float age=smoothstep(.26,.72,stain+.095*drip+.18*(lint-.5));
   float seam=along+.036*(reedNoise(roof*1.87)-.5);
   float clump=reedNoise(vec2(seam*4.6,run*.83));
   float streak=reedNoise(vec2(seam*17.,run*1.29));
   float fibre=mix(reedNoise(vec2(seam*89.,run*2.7)),.5,smoothstep(.004,.046,fwidth(seam)));
   float course=fract(run*1.18+.23*clump+.14*streak+.39*stain+.067*lint);
   float lip=smoothstep(.68,1.,course)-.52*(1.-smoothstep(.03,.31,course));

   vec3 straw=mix(vec3(.84,1.14,1.88),vec3(.177,.284,.705),age);
   straw=mix(straw,vec3(.12,.227,.258),smoothstep(.63,.775,stain+.095*drip+.177*(lint-.5)));
   float value=.23+.74*clump+.65*streak+1.12*(fibre-.5)+.57*(lint-.5);
   value*=1.+.43*lip+.49*ridge-.61*drip;
   diffuseColor.rgb*=straw*max(.12,value);`);
}
var bl = Object.freeze({
  sets: 16,
  dimension: 2048,
  pixels: 4194304,
  decodedBytes: 25165824,
  encodedBytes: 4194304
}), Et = bl, da = [
  "encoding",
  "width",
  "height",
  "channels",
  "data"
], Ml = /^[a-zA-Z][a-zA-Z0-9_-]{0,63}(?![\s\S])/, Il = /^[A-Za-z0-9+/]+={0,2}(?![\s\S])/, ha = (e) => e !== null && typeof e == "object" && !Array.isArray(e), to = (e, t) => Number.isInteger(e) && e >= 1 && e <= t;
function mr({ width: e, height: t, channels: n }) {
  return e * t * ((n & 1 ? 3 : 0) + (n & 2 ? 1 : 0) + (n & 4 ? 1 : 0) + (n & 8 ? 3 : 0));
}
function Cl(e) {
  if (e === void 0) return [];
  if (!ha(e)) throw Error("Expected a texture set map");
  const t = Object.entries(e);
  if (t.length > Et.sets) throw Error("Too many texture sets");
  let n = 0, o = 0, a = 0;
  for (const [r, i] of t) {
    if (!Ml.test(r) || r === "prototype" || Object.hasOwn(Object.prototype, r)) throw Error("Invalid texture set name");
    if (!ha(i) || Object.keys(i).length !== da.length || !da.every((s) => Object.hasOwn(i, s)) || i.encoding !== "gzip-u8-v1" || !to(i.width, Et.dimension) || !to(i.height, Et.dimension) || !to(i.channels, 15) || typeof i.data != "string") throw Error("Invalid texture set descriptor for " + r);
    if (n += i.width * i.height, o += mr(i), a += i.data.length, n > Et.pixels || o > Et.decodedBytes || a > Et.encodedBytes) throw Error("Texture set budget exceeded");
    if (i.data.length < 4 || i.data.length % 4 || !Il.test(i.data)) throw Error("Invalid texture set base64 for " + r);
  }
  return t;
}
async function zl(e, t) {
  const n = atob(e.data);
  let o = 0;
  const a = new ReadableStream({ pull(c) {
    const f = Math.min(4096, n.length - o), u = new Uint8Array(f);
    for (let d = 0; d < f; d++) u[d] = n.charCodeAt(o++);
    c.enqueue(u), o === n.length && c.close();
  } }).pipeThrough(new DecompressionStream("gzip")).getReader(), r = mr(e), i = t ? new Uint8Array(r) : void 0;
  let s = 0;
  const l = Error("Texture set expands beyond its declared size");
  try {
    for (; ; ) {
      const { done: c, value: f } = await a.read();
      if (c) break;
      if (s + f.length > r)
        throw await a.cancel(), l;
      i?.set(f, s), s += f.length;
    }
  } catch (c) {
    throw c === l ? c : Error("Invalid texture set gzip");
  } finally {
    a.releaseLock();
  }
  if (s !== r) throw Error("Texture set expanded size does not match its descriptor");
  return i;
}
function no(e, t, n, o, a) {
  const r = new Uint8Array(e * 4);
  for (let i = 0; i < e; i++)
    r[4 * i] = n < 0 ? 255 : t[n + i], r[4 * i + 1] = o < 0 ? 255 : t[o + i], r[4 * i + 2] = a < 0 ? 255 : t[a + i], r[4 * i + 3] = 255;
  return r;
}
async function Sl(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, o] of Cl(e)) {
    const { width: a, height: r, channels: i } = o, s = await zl(o, !0), l = {
      width: a,
      height: r
    }, c = a * r;
    let f = 0;
    const u = () => c * f++;
    i & 1 && (l.baseColor = no(c, s, u(), u(), u())), i & 6 && (l.roughnessMetalness = no(c, s, -1, i & 2 ? u() : -1, i & 4 ? u() : -1)), i & 8 && (l.normal = no(c, s, u(), u(), u())), t.set(n, l);
  }
  return t;
}
async function kl(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  if (!e) return o;
  const a = await Sl(e);
  for (const [r, { width: i, height: s, baseColor: l, roughnessMetalness: c, normal: f }] of a) {
    const u = (h) => {
      const p = new F.DataTexture(h, i, s);
      return p.magFilter = F.LinearFilter, p.minFilter = F.LinearMipmapLinearFilter, p.generateMipmaps = !0, p.anisotropy = n ? 1 : 4, p.needsUpdate = !0, p;
    }, d = {};
    if (l && (d.map = u(l), d.map.colorSpace = F.SRGBColorSpace), t && c) {
      const h = u(c);
      e[r].channels & 2 && (d.roughnessMap = h), e[r].channels & 4 && (d.metalnessMap = h);
    }
    t && f && (d.normalMap = u(f)), o.set(r, d);
  }
  return o;
}
function Bl(e, t) {
  const n = new F.MeshPhysicalMaterial(e);
  for (const o of [
    "clearcoat",
    "clearcoatRoughness",
    "ior",
    "specularIntensity",
    "sheen",
    "sheenRoughness",
    "transmission",
    "thickness",
    "attenuationDistance"
  ]) Object.hasOwn(t, o) && (n[o] = t[o]);
  n.specularColor.set(t.specularColor ?? 16777215), n.sheenColor.set(t.sheenColor ?? 16777215), n.attenuationColor.set(t.attenuationColor ?? 16777215);
  for (const o of [
    "r",
    "g",
    "b"
  ]) n.attenuationColor[o] = Math.max(1e-6, n.attenuationColor[o]);
  return n;
}
function Dl(e) {
  return `
    vec2 hz=wPosition.xz;
    float j=sin(4.1*hz.x+1.75*hz.y+tick*.6)*.065+sin(hz.x*8.3+hz.y*2.9-tick*1.13)*.032;
    float k=cos(3.9*hz.y+hz.x*.9-tick*.44)*.086+sin(hz.y*11.6-hz.x*1.7+tick)*.047;
    normal=normalize(normal+mat3(viewMatrix)*vec3(j,0.,k));
    float fres=1.-max(0.,dot(normal,normalize(vViewPosition)));
    float sheen=pow(max(fres,0.),3.);
    vec3 eye=normalize(cameraPosition-wPosition);
    totalEmissiveRadiance+=vec3(.052,.15,.21)*sheen+vec3(.008,.03,.045);
    ${e ? `float strip=sin(dot(hz,vec2(.87,14.))+k*19.+j*38.);
    totalEmissiveRadiance+=diffuseColor.rgb*(.09+.33*step(.68,strip)+.52*step(.96,strip));` : ""}
    float glint=pow(max(0.,1.-abs(eye.x+j*2.3+.28*eye.z)),32.);
    totalEmissiveRadiance+=vec3(.32,.17,.075)*glint*(.22+sheen);`;
}
function El(e, t, n) {
  return !t || !e || e.physical || e.layer?.coverage === 1 || [
    "water",
    "glass",
    "fabric"
  ].includes(e.kind) || (e.kind === "plain" || e.layer) && e.roughness < 0.45 ? null : t === "box" && !n ? "box" : "surface";
}
function Pl(e) {
  if (Tn(e.style?.preset)) return [];
  const t = new Set(Object.values(e.surfaces ?? {}).map((n) => n.kind));
  return t.delete("plain"), t.delete("water"), [...t];
}
async function Fl(e, t, n, o = !1, a) {
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  let s;
  const l = { value: 0 }, c = e.style?.preset, f = Tn(c), u = !c || c === "classic" || c === "cinematic", d = await kl(e.textureSets, u, n), h = il(e.seed, e.surfaces), p = u && e.fixtures?.some((g) => g.type === "area");
  for (const g of Pl(e)) r.set(g, await al(g, e.seed, a?.get(g)));
  function m(g, v, w, C, b, A, x = 16777215, I = null, z = null, D = !1) {
    const y = g?.kind === "water", B = g?.textureSet;
    if (B) {
      if (!d.has(B)) throw Error("Missing texture set " + B);
      if (!A) throw Error("Texture sets require explicit UVs.");
      I = null;
    }
    const M = B ? d.get(B) : I ? null : r.get(g?.kind), S = o && !B && !I && !w && C === 1 ? El(g, z, b) : null, P = !A && !!(M || g?.layer), k = P && !!z, E = JSON.stringify([
      g,
      v,
      w,
      C,
      b,
      A,
      x,
      I,
      S,
      k,
      D
    ]);
    if (i.has(E)) return i.get(E);
    const G = M && k && !t && !w && C === 1 && !g.physical && g.layer?.coverage !== 1 && u && e.style?.treatment !== "playhouse" && fl(M, g), R = {
      color: x,
      vertexColors: v,
      transparent: C < 1,
      opacity: C,
      depthWrite: C >= 1,
      side: C < 1 || b ? F.DoubleSide : F.FrontSide
    };
    if (M && Object.assign(R, M), f) {
      const L = hi(R, g, w, l, e.style);
      return w && (L.userData.pathEmission = w), y && (L.userData.water = !0), i.set(E, L), L;
    }
    B && !u && (g = null), g && Object.assign(R, {
      roughness: g.roughness,
      metalness: g.metalness,
      bumpScale: g.bump
    });
    const _ = g?.physical ? Bl(R, g.physical) : g || p ? new F.MeshStandardMaterial(R) : new F.MeshLambertMaterial(R), T = g?.layer;
    w && (_.userData.pathEmission = w), y && (_.userData.water = !0), S && (_.userData.materialDetail = (T ? "layered-" : "") + S), k && (_.userData.finishOrigin = !0), M && P && (_.userData.surfaceDomain = g.scale ?? 1), T && (_.userData.layered = !0);
    const j = e.style?.preset === "retro-90s";
    return j && (_.flatShading = !0), _.customProgramCacheKey = () => [
      !!M,
      y,
      A,
      I,
      !!T,
      k
    ].join("/") + (S ? "/" + S : "") + (G ? "/facets" : "") + (D ? "/modeled" : ""), _.applySurface = _.onBeforeCompile = (L, Q, U) => {
      L.uniforms.lumen = { value: w }, L.uniforms.tick = l, L.uniforms.domain = { value: g?.scale ?? 1 }, L.fragmentShader = `uniform float lumen;
uniform float tick;
` + L.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
 totalEmissiveRadiance+=lumen*diffuseColor.rgb;`), I && xl(L, I), P && (L.vertexShader = (k ? `attribute vec3 finishOrigin;
` : `#define finishOrigin instanceMatrix[3].xyz
`) + L.vertexShader), D && (L.defines = {
        ...L.defines,
        MODELED_EDGE: 1
      }, L.vertexShader = `attribute vec3 finishAxis;
` + L.vertexShader), M && !A && (L.vertexShader = `uniform float domain;
` + L.vertexShader.replace("#include <uv_vertex>", `
    #include <uv_vertex>
    vec3 extent=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    vec3 pt=position*extent;
    vec3 an=abs(${D ? "finishAxis" : "normal"});
    vec2 uvLocal=an.y>an.x&&an.y>an.z?pt.xz:an.x>an.z?pt.zy:pt.xy;
    if(an.y>max(an.x,an.z)?extent.z>extent.x:extent.y>max(extent.z,extent.x))uvLocal=uvLocal.yx;
    vec2 st=(uvLocal+finishOrigin.xz+finishOrigin.y*.15)/domain;
    vMapUv=st;
    vBumpMapUv=st;
    vRoughnessMapUv=st;`)), T && vl(L, T, h.get(T), A, !!S), S && hl(L, s ??= rl(e.seed), S === "box", !!T), G && G(L), y && (L.vertexShader = `varying vec3 wPosition;
` + L.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
 wPosition=(instanceMatrix*vec4(transformed,1.0)).xyz;`), L.fragmentShader = `varying vec3 wPosition;
` + L.fragmentShader.replace("#include <normal_fragment_maps>", `
    #include <normal_fragment_maps>
    ${U ?? Dl(j)}`));
    }, i.set(E, _), _;
  }
  return {
    material: m,
    time: l,
    dispose() {
      s?.dispose(), h.dispose();
      for (const g of r.values()) for (const v of Object.values(g)) v.dispose();
      for (const g of d.values()) for (const v of new Set(Object.values(g))) v.dispose();
    }
  };
}
var { PI: yt, sin: Xe, cos: Ze, hypot: pa, atan2: ma, acos: ga, sqrt: jl } = Math, va = 2 * yt, An = (e) => e <= 0 ? 0 : e >= 1 ? 1 : e * e * (3 - 2 * e), Bn = Object.freeze({
  idle: 4,
  walk: 1.1,
  run: 0.72,
  wave: 2.4,
  sit: 4,
  jump: 1.65
}), po = {
  walk: {
    travel: 0.49,
    stance: 0.57
  },
  run: {
    travel: 0.44,
    stance: 0.36
  }
};
function _l(e) {
  const t = po[e];
  return t ? t.travel / t.stance : 0;
}
function Gl({ build: e = 1, legs: t = 1 } = {}) {
  const n = 0.38 * t, o = 0.085, a = o + 2 * n, r = 1.32, i = r - a;
  return {
    build: e,
    legs: t,
    segment: n,
    ankleY: o,
    hipY: a,
    hipX: 0.111 * e,
    armX: 0.26 * e,
    armY: r,
    upperArm: 0.28,
    forearm: 0.25,
    shoulderY: 1.35,
    neckY: 1.395,
    headY: 1.44,
    spine: a + 0.23 * i,
    spine1: a + 0.5 * i,
    spine2: a + 0.83 * i
  };
}
function Rl(e = {}) {
  const t = Gl(e), n = new ps(), o = {};
  function a(m, g, v, w, C = 0) {
    const b = new fs();
    return b.name = m, b.position.set(v, w, C), g.add(b), o[m] = b, b;
  }
  const r = a("Hips", n, 0, t.hipY), i = a("Spine", r, 0, t.spine - t.hipY), s = a("Spine1", i, 0, t.spine1 - t.spine), l = a("Spine2", s, 0, t.spine2 - t.spine1), c = a("Neck", l, 0, t.neckY - t.spine2), f = a("Head", c, 0, t.headY - t.neckY), u = [1, -1].map((m) => {
    const g = m > 0 ? "Left" : "Right", v = a(g + "Shoulder", l, m * 0.085 * t.build, t.shoulderY - t.spine2), w = a(g + "Arm", v, m * (t.armX - 0.085 * t.build), t.armY - t.shoulderY), C = a(g + "ForeArm", w, 0, -t.upperArm), b = a(g + "Hand", C, 0, -t.forearm), A = a(g + "UpLeg", r, m * t.hipX, 0), x = a(g + "Leg", A, 0, -t.segment), I = a(g + "Foot", x, 0, -t.segment);
    return a(g + "ToeBase", I, 0, 0.038 - t.ankleY, 0.135), {
      s: m,
      shoulder: v,
      arm: w,
      forearm: C,
      hand: b,
      thigh: A,
      knee: x,
      foot: I
    };
  }), d = new ze();
  function h({ s: m, thigh: g, knee: v, foot: w }, C, b, A) {
    const x = r.rotation.y, I = m * t.hipX * (1 - Ze(x)) - r.position.x, z = r.position.y - t.ankleY - b, D = pa(I, z), y = ma(I, z), B = jl(Math.max(0, (2 * t.segment) ** 2 - D ** 2)), M = Math.max(-B, Math.min(B, C - r.position.z + m * t.hipX * Xe(x))), S = ga(Math.min(1, pa(D, M) / (2 * t.segment))), P = ma(M, D) + S;
    g.rotation.set(-P, 0, y, "ZXY"), g.quaternion.premultiply(d), v.rotation.x = 2 * S, w.rotation.set(P - 2 * S, 0, -y), w.rotateX(A);
  }
  function p(m = "idle", g = 0, v = 1) {
    const w = g / Bn[m], C = w - Math.floor(w), b = va * C, A = Xe(b), x = m === "run", I = x || m === "walk", z = m === "sit";
    let D = 9e-3 * A * t.build, y = t.hipY - (4e-3 - 2e-3 * A) * t.legs, B = 0, M = 0.024 * A, S = 0.017 + 0.012 * A, P = -0.04 * A, k = 0, E = 0, G = 0, R = 0, _ = 0;
    const T = po[m]?.stance;
    if (I)
      D = (x ? 0.013 : 0.024) * t.build * Xe(b - yt * T + yt / 2), y = t.hipY - t.legs * (x ? 0.078 + 0.048 * Ze(2 * b - va * T) : 0.055 - 0.041 * A ** 2), M = -(x ? 0.14 : 0.1) * Ze(b), P = -2 * M, S = x ? 0.21 : 0.06;
    else if (z)
      D = M = 0, y = t.ankleY + t.segment, S += 0.09;
    else if (m === "jump") {
      const L = C * Bn.jump - 0.51, Q = Math.max(-L, L - 0.56);
      k = Math.max(0, 4.905 * L * (0.56 - L)), E = Q < 0 ? Xe(yt * L / 0.56) ** 2 : 0, _ = 0.21 * (1 - An(Q / 0.08)), G = Q < 0 ? 0 : Q < 0.14 ? 1 - (1 - Q / 0.14) ** 2 : 1 - An((Q - 0.14) / 0.34), R = 1 - An(Q / 0.21), D = M = P = 0, y = t.hipY - 4e-3 + k - 2.4525 * 0.56 * 0.14 * G, B = -0.16 * t.legs * G, S = 0.02 + 0.45 * G + 0.1 * E;
    }
    I && v !== 1 && (D *= v, y = t.hipY - 4e-3 + (y - t.hipY + 4e-3) * v, M *= v, P *= v, S = 0.017 + (S - 0.017) * v), r.position.set(D, y, B), r.rotation.y = M, d.copy(r.quaternion).invert(), i.rotation.set(S * 0.55, P * 0.35, 0), s.rotation.set(S * 0.25, P * 0.35, 0), l.rotation.set(S * 0.2, P * 0.3, -D * 0.8), c.rotation.set(-S * 0.38, 0, 0), f.rotation.set(-S * 0.36 + 0.02 * A, -0.72 * (M + P) + 0.055 * A, D * 1.1);
    for (const j of u) {
      const { s: L, shoulder: Q, arm: U, forearm: N, hand: q } = j;
      let V = 0, K = k, Z = 0, J = 0.1 + 0.04 * A, $ = 0.23, te = L * 0.11;
      if (Q.rotation.z = 0, q.rotation.set(0, 0, 0), I) {
        const fe = (C + (L < 0 ? 0.5 : 0)) % 1, re = po[m].travel * 0.5 * t.legs;
        if (fe <= T) V = re * (1 - 2 * fe / T);
        else {
          const ue = (fe - T) / (1 - T), he = Xe(yt * ue) ** 2;
          V = re * (2 * An(ue) - 1 - 2 * ue * (1 - ue) * (1 - 2 * ue) * (1 - T) / T), K = (x ? 0.355 : 0.13) * t.legs * he * (1 + 0.45 * Ze(yt * ue)), Z = (x ? 0.91 : 0.46) * he * (0.66 + Ze(yt * ue));
        }
        const ye = L * Ze(b - 0.18);
        J = x ? 0.36 + 0.81 * ye : 0.115 + 0.42 * ye, $ = x ? 1.38 - 0.23 * ye : 0.32 - 0.12 * ye, q.rotation.x = -0.08;
      } else z ? (V = t.segment, J = -0.23, $ = ga((t.armY - t.hipY - 0.164 - t.upperArm * Ze(0.23 - S)) / (t.forearm + 0.046)) - 0.23 + S, te = -L * 0.06) : m === "jump" && (K += 0.178 * Xe(_) - t.ankleY * (1 - Ze(_)) + 0.13 * E * t.legs, V = 0.178 * (1 - Ze(_)) - t.ankleY * Xe(_) - 0.12 * E * t.legs, Z = _ + 0.35 * E, J = 0.12 + 0.92 * G - 2.56 * R - 0.25 * E, te = L * (0.11 + 0.22 * R));
      I && v !== 1 && (V *= v, K *= v, Z *= v, J = 0.1 + (J - 0.1) * v, $ = 0.23 + ($ - 0.23) * v), h(j, V, K, Z), m === "wave" && L < 0 ? (Q.rotation.z = -0.09, U.rotation.set(-0.13, -1.31, -1.38 + 0.035 * A, "ZXY"), N.rotation.x = -1.58 + 0.38 * Xe(3 * b), q.rotation.x = 0.21 * Xe(3 * b - 0.6)) : (U.rotation.set(J, z ? -L * 0.34 : 0, te, "YXZ"), N.rotation.set(-$, 0, 0));
    }
  }
  return {
    root: n,
    joints: o,
    dimensions: t,
    pose: p
  };
}
function mt(e, t = 12, n = !1) {
  const o = [], a = [], r = (l) => n ? Math.sign(l) * Math.sqrt(Math.abs(l)) : l;
  let i;
  for (const [l, c, f = c, u = 0] of e) {
    const d = [];
    for (let h = 0; h < t; h++) {
      const p = h * Math.PI * 2 / t;
      if (d.push(o.length / 3), o.push(c * r(Math.sin(p)), l, u + f * r(Math.cos(p))), !c) break;
    }
    if (i) for (let h = 0; h < t; h++) {
      const p = (h + 1) % t, m = i[h] ?? i[0], g = i[p] ?? i[0], v = d[h] ?? d[0], w = d[p] ?? d[0];
      m !== g && a.push(m, g, v), v !== w && a.push(v, g, w);
    }
    i = d;
  }
  const s = new zo();
  return s.setAttribute("position", new fo(o, 3)), s.setIndex(a), s.computeVertexNormals(), s;
}
function Ll(e) {
  switch (e) {
    case "bead":
      return new Ko(0.5, 8, 6);
    case "oval":
      return new Ko(0.5, 16, 10);
    case "frame":
      return new zs(0.46, 0.04, 6, 24);
    case "smile":
      return new Yo(new Vo([
        [
          -0.038,
          0.092,
          0.14
        ],
        [
          -0.019,
          0.083,
          0.142
        ],
        [
          0,
          0.081,
          0.143
        ],
        [
          0.019,
          0.083,
          0.142
        ],
        [
          0.038,
          0.092,
          0.14
        ]
      ].map((t) => new O(...t))), 12, 4e-3, 6);
    case "strap":
      return new Yo(new Vo([
        [
          0,
          0.27,
          0.15
        ],
        [
          0,
          0.37,
          0.336
        ],
        [
          0,
          0.64,
          0.405
        ],
        [
          0,
          0.82,
          0.37
        ],
        [
          0,
          0.944,
          0.22
        ],
        [
          0,
          0.955,
          0
        ],
        [
          0,
          0.937,
          -0.265
        ],
        [
          0,
          0.831,
          -0.583
        ]
      ].map((t) => new O(...t))), 20, 0.042, 8);
    case "face":
      return mt([
        [
          0,
          0,
          0,
          0.04
        ],
        [
          9e-3,
          0.05,
          0.069,
          0.038
        ],
        [
          0.029,
          0.092,
          0.102,
          0.021
        ],
        [
          0.07,
          0.133,
          0.133,
          8e-3
        ],
        [
          0.115,
          0.151,
          0.15,
          3e-3
        ],
        [
          0.158,
          0.157,
          0.155
        ],
        [
          0.208,
          0.157,
          0.154
        ],
        [
          0.249,
          0.15,
          0.148
        ],
        [
          0.297,
          0.126,
          0.124
        ],
        [
          0.335,
          0.085,
          0.082
        ],
        [
          0.352,
          0.052,
          0.05
        ],
        [0.36, 0]
      ], 24);
    case "band":
      return mt([
        [-0.5, 0],
        [-0.5, 0.43],
        [-0.39, 0.5],
        [0.39, 0.5],
        [0.5, 0.43],
        [0.5, 0]
      ], 16);
    case "patch":
      return mt([
        [-0.5, 0],
        [-0.5, 0.37],
        [-0.39, 0.5],
        [0.39, 0.5],
        [0.5, 0.37],
        [0.5, 0]
      ], 12, !0);
    case "limb":
      return mt([
        [-0.5, 0],
        [-0.485, 0.24],
        [-0.446, 0.367],
        [-0.37, 0.398],
        [0.2, 0.5],
        [0.354, 0.49],
        [0.44, 0.406],
        [0.485, 0.217],
        [0.5, 0]
      ]);
    case "waist":
      return mt([
        [-0.137, 0],
        [
          -0.118,
          0.289,
          0.311
        ],
        [
          -0.066,
          0.437,
          0.437
        ],
        [
          0.011,
          0.486,
          0.461
        ],
        [
          0.046,
          0.46,
          0.444
        ],
        [
          0.089,
          0.435,
          0.406
        ],
        [
          0.123,
          0.378,
          0.318
        ],
        [0.128, 0]
      ], 16, !0);
    case "shirt":
      return mt([
        [0, 0],
        [
          0.012,
          0.38,
          0.42
        ],
        [
          0.044,
          0.45,
          0.48
        ],
        [
          0.22,
          0.437,
          0.466
        ],
        [
          0.41,
          0.41,
          0.45
        ],
        [
          0.7,
          0.477,
          0.5
        ],
        [
          0.805,
          0.5,
          0.469
        ],
        [
          0.87,
          0.484,
          0.422
        ],
        [
          0.92,
          0.405,
          0.356
        ],
        [
          0.98,
          0.255,
          0.31
        ],
        [1, 0]
      ], 16);
    case "shoe":
      return mt([
        [0, 0],
        [
          6e-3,
          0.41,
          0.464
        ],
        [
          0.027,
          0.491,
          0.496
        ],
        [
          0.063,
          0.493,
          0.49
        ],
        [
          0.082,
          0.461,
          0.443,
          -0.024
        ],
        [
          0.11,
          0.432,
          0.34,
          -0.117
        ],
        [
          0.147,
          0.394,
          0.277,
          -0.175
        ],
        [
          0.152,
          0,
          0,
          -0.175
        ]
      ], 16, !0);
    default:
      throw Error("Unknown humanoid part");
  }
}
var Pt = (e, t, n) => "#" + new Ut(e).lerp(new Ut(t), n).getHexString(), et = "#231c2e", oo = "#fff2d6", Tl = {
  skin: "#e9a575",
  hair: "#42283b",
  top: "#197372",
  pants: "#333553",
  shoes: "#733e31",
  accent: "#ffb23c"
};
function Ql(e, t) {
  const { outfit: n = "jacket", hair: o = "crop", accessories: a = [] } = e, { skin: r, hair: i, top: s, pants: l, shoes: c, accent: f } = {
    ...Tl,
    ...e.colors
  }, { build: u, hipY: d, segment: h, upperArm: p, forearm: m, neckY: g, spine1: v, ankleY: w } = t.dimensions, C = [];
  function b(_, T, j, L, Q, U) {
    C.push({
      joint: _,
      geometry: T,
      color: j,
      position: L,
      scale: Q,
      ...U ? { rotation: U } : {}
    });
  }
  const A = Pt(s, et, 0.46), x = Pt(c, et, 0.58), I = Pt(l, et, 0.43), z = Pt(r, "#da5c4e", 0.45), D = Pt(i, et, 0.43), y = a.includes("cap"), B = a.includes("glasses"), M = a.includes("scarf"), S = a.includes("backpack"), P = [-1, 1], k = (..._) => b("Head", ..._);
  k("face", r, [
    0,
    0,
    0
  ], [
    1,
    1,
    1
  ]), k("bead", r, [
    0,
    0.132,
    0.156
  ], [
    0.035,
    0.038,
    0.037
  ]), k("smile", Pt(et, r, 0.047), [
    0,
    0,
    0
  ], [
    1,
    1,
    1
  ]);
  for (const _ of P)
    o !== "bob" && (k("oval", r, [
      _ * 0.155,
      0.146,
      -1e-3
    ], [
      0.059,
      0.087,
      0.055
    ]), k("bead", z, [
      _ * 0.165,
      0.146,
      0.017
    ], [
      0.027,
      0.052,
      0.02
    ])), k("oval", et, [
      _ * 0.061,
      0.171,
      0.143
    ], [
      0.041,
      0.06,
      0.021
    ], [
      0,
      _ * 0.37,
      0
    ]), k("bead", "#fffdf5", [
      _ * 0.061 - 4e-3,
      0.182,
      0.154
    ], [
      0.012,
      0.012,
      8e-3
    ]), k("bead", D, [
      _ * 0.065,
      0.219,
      0.141
    ], [
      0.069,
      0.015,
      0.014
    ], [
      0,
      _ * 0.4,
      -_ * 0.1
    ]), k("bead", z, [
      _ * 0.096,
      0.124,
      0.118
    ], [
      0.048,
      0.021,
      0.011
    ], [
      0,
      _ * 0.69,
      0
    ]), B && (k("frame", et, [
      _ * 0.066,
      0.17,
      0.167
    ], [
      0.117,
      0.104,
      0.133
    ], [
      0,
      _ * 0.18,
      0
    ]), k("patch", et, [
      _ * 0.141,
      0.178,
      0.08
    ], [
      0.011,
      0.011,
      0.162
    ], [
      0,
      -_ * 0.22,
      0
    ]), k("bead", f, [
      _ * 0.123,
      0.177,
      0.157
    ], [
      0.014,
      0.014,
      0.014
    ]));
  if (B && k("bead", et, [
    0,
    0.174,
    0.177
  ], [
    0.037,
    0.011,
    0.011
  ]), o !== "bald") {
    const _ = o === "bob";
    k("oval", i, [
      0,
      _ ? 0.14 : 0.193,
      -0.064
    ], [
      0.354,
      _ ? 0.423 : 0.332,
      0.285
    ]), k("oval", i, [
      0,
      0.267,
      -0.017
    ], [
      0.354,
      0.225,
      0.356
    ]);
    for (const T of P) k("oval", i, [
      T * (y ? 0.142 : 0.148),
      _ ? 0.145 : 0.232,
      _ || y ? 0.01 : 0.04
    ], [
      _ ? 0.081 : 0.051,
      _ ? 0.3 : 0.151,
      0.166
    ], [
      0.12,
      0,
      T * 0.056
    ]);
    y || (k("oval", i, [
      -0.041,
      0.291,
      0.1
    ], [
      0.272,
      0.11,
      0.139
    ], [
      0,
      -0.26,
      0.365
    ]), k("oval", i, [
      0.103,
      0.277,
      0.091
    ], [
      0.151,
      0.095,
      0.114
    ], [
      0,
      0.54,
      -0.47
    ])), o === "bun" ? (k("oval", f, [
      0,
      y ? 0.133 : 0.322,
      -0.133
    ], [
      0.146,
      0.126,
      0.125
    ]), k("oval", i, [
      0,
      y ? 0.139 : 0.369,
      -0.176
    ], [
      0.19,
      0.175,
      0.182
    ])) : o === "crop" && !y && k("oval", i, [
      0.042,
      0.345,
      0.04
    ], [
      0.207,
      0.076,
      0.153
    ], [
      0,
      0.18,
      -0.28
    ]);
  }
  y && (k("oval", s, [
    0,
    0.295,
    -0.011
  ], [
    0.392,
    0.235,
    0.393
  ]), k("band", A, [
    0,
    0.265,
    -0.011
  ], [
    0.392,
    0.047,
    0.397
  ]), k("oval", s, [
    0,
    0.251,
    0.176
  ], [
    0.316,
    0.029,
    0.238
  ], [
    0.093,
    0,
    0
  ]), k("bead", f, [
    0,
    0.411,
    -0.011
  ], [
    0.044,
    0.024,
    0.044
  ]), k("patch", f, [
    0,
    0.319,
    0.178
  ], [
    0.053,
    0.053,
    0.013
  ], [
    -0.38,
    0,
    0.785
  ]));
  const E = d + 0.081, G = g - E + 0.022, R = (_, T, j, L, Q, U, N, q, V) => b("Spine1", _, T, [
    j * u,
    E + L * G - v,
    Q
  ], [
    U * u,
    N * G,
    q
  ], V);
  if (b("Neck", "band", r, [
    0,
    0.012,
    0
  ], [
    0.151,
    0.178,
    0.144
  ]), b("Hips", "waist", l, [
    0,
    0,
    0
  ], [
    0.447 * u,
    1,
    0.255
  ]), R("shirt", s, 0, 0, 0, 0.449, 1, 0.258), R("band", A, 0, 0.038, 0, 0.414, 0.079, 0.254), R("band", n === "tee" ? f : A, 0, 0.965, 0, 0.239, 0.1, 0.202), n === "jacket") {
    R("patch", A, 0, 0.467, 0.119, 0.032, 0.868, 0.026), M || R("patch", f, 0, 0.845, 0.133, 0.017, 0.067, 0.015);
    for (const _ of P)
      R("patch", A, _ * 0.12, 0.235, 0.092, 0.104, 0.06, 0.025, [
        0,
        _ * 0.42,
        _ * 0.43
      ]), M || R("patch", A, _ * 0.063, 0.876, 0.099, 0.073, 0.203, 0.043, [
        -0.22,
        _ * 0.22,
        -_ * 0.56
      ]);
  } else n === "tunic" && (R("band", c, 0, 0.282, 0, 0.406, 0.113, 0.253), R("patch", f, 0, 0.282, 0.129, 0.093, 0.09, 0.022), R("patch", c, 0, 0.282, 0.139, 0.065, 0.057, 0.016), R("band", f, 0, 0.102, 0, 0.413, 0.029, 0.254));
  if (M)
    b("Neck", "band", f, [
      0,
      -6e-3,
      0
    ], [
      S ? 0.255 * u : 0.329,
      0.111,
      0.311
    ], [
      0.04,
      0,
      -0.064
    ]), b("Neck", "oval", f, [
      0.064 * u,
      -0.043,
      0.123
    ], [
      0.114,
      0.113,
      0.107
    ]), R("patch", f, 0.08, 0.741, 0.135, 0.081, 0.335, 0.037, [
      -0.05,
      0.28,
      0.2
    ]);
  else {
    const _ = n === "jacket" ? 0.078 : 0;
    R("patch", f, _, 0.673, _ ? 0.119 : 0.131, 0.055, 0.099, 0.013, [
      0,
      _ ? 0.31 : 0,
      0.785
    ]), R("bead", oo, _, 0.673, _ ? 0.124 : 0.138, 0.027, 0.049, 0.011);
  }
  if (S) {
    R("patch", c, 0, 0.58, -0.172, 0.353, 0.779, 0.166), R("patch", x, 0, 0.717, -0.253, 0.36, 0.303, 0.058), R("patch", f, 0, 0.576, -0.284, 0.06, 0.098, 0.019);
    for (const _ of P)
      R("strap", c, _ * 0.139, 0, 0, 0.57, 1, 0.26), R("patch", f, _ * 0.139, 0.563, 0.111, 0.055, 0.052, 0.019);
  }
  for (const _ of P) {
    const T = _ === 1 ? "Left" : "Right", j = (Q, ...U) => b(T + Q, ...U), L = n === "tee";
    L ? (j("Arm", "limb", r, [
      0,
      -p / 2,
      0
    ], [
      0.146 * u,
      p + 0.109,
      0.154
    ]), j("Arm", "limb", s, [
      0,
      -0.051,
      0
    ], [
      0.176 * u,
      0.226,
      0.183
    ]), j("Arm", "band", A, [
      0,
      -0.141,
      0
    ], [
      0.163 * u,
      0.047,
      0.174
    ])) : j("Arm", "limb", s, [
      0,
      -0.136,
      0
    ], [
      0.176 * u,
      p + 0.119,
      0.183
    ]), j("ForeArm", "limb", L ? r : s, [
      0,
      -m / 2 + 0.024,
      0
    ], [
      0.142 * u,
      m + 0.063,
      0.146
    ]), L || (j("ForeArm", "band", A, [
      0,
      -m + 0.036,
      0
    ], [
      0.137 * u,
      0.078,
      0.142
    ]), j("ForeArm", "band", f, [
      0,
      -m + 0.059,
      0
    ], [
      0.14 * u,
      0.016,
      0.145
    ])), j("Hand", "oval", r, [
      0,
      -0.046,
      0
    ], [
      0.098 * u,
      0.172,
      0.119
    ]), j("Hand", "bead", r, [
      -_ * 0.021,
      -0.04,
      0.053
    ], [
      0.057,
      0.082,
      0.05
    ], [
      -0.31,
      0,
      0
    ]), j("UpLeg", "limb", l, [
      0,
      -h / 2 - 0.012,
      0
    ], [
      0.219 * u,
      h + 0.136,
      0.236
    ]), j("Leg", "limb", l, [
      0,
      -h / 2 + 0.065,
      0
    ], [
      0.179 * u,
      h + 0.015,
      0.196
    ]), j("Leg", "band", I, [
      0,
      -h + 0.093,
      0
    ], [
      0.164 * u,
      0.078,
      0.182
    ]), j("Leg", "band", f, [
      0,
      -h + 0.071,
      0
    ], [
      0.169 * u,
      0.016,
      0.185
    ]), j("Foot", "band", c, [
      0,
      0.023,
      0
    ], [
      0.133 * u,
      0.094,
      0.145
    ]), j("Foot", "shoe", c, [
      0,
      -w,
      0.045
    ], [
      0.164 * u,
      1,
      0.26
    ]), j("Foot", "patch", x, [
      0,
      -w + 0.02,
      0.045
    ], [
      0.17 * u,
      0.04,
      0.265
    ]), j("Foot", "patch", oo, [
      0,
      -w + 0.034,
      0.045
    ], [
      0.171 * u,
      0.018,
      0.266
    ]);
    for (const [Q, U] of [
      [0.082, 0.051],
      [0.106, 0.026],
      [0.131, 0.012]
    ]) j("Foot", "bead", oo, [
      0,
      U,
      Q
    ], [
      0.104 * u,
      0.016,
      0.019
    ], [
      0.57,
      0,
      0
    ]);
  }
  return C;
}
function At(e, t) {
  if (!e) throw Error("Invalid character skin: " + t);
}
function Ul({ position: e, author_joints: t, author_weights: n }, o) {
  for (const s of [t, n]) At(s?.itemSize === 4 && s.count === e.count, "provide four joint indices and weights per vertex");
  const a = new Uint8Array(t.array.length), r = /* @__PURE__ */ new Map(), i = (s, l, c) => {
    const f = r.get(s);
    f ? f.count++ : r.set(s, {
      code: s,
      count: 1,
      vertex: Math.floor(l / 4),
      influence: l % 4,
      index: c
    });
  };
  for (let s = 0; s < t.array.length; s += 4) {
    let l = 0;
    for (let c = s; c < s + 4; c++) {
      const f = t.array[c], u = n.array[c];
      At(u >= 0 && u <= 1, "weights must be in [0,1]"), At(Number.isInteger(f), "joint index must be an integer at vertex " + s / 4 + " influence " + (c - s)), f < 0 || f >= o ? (u === 0 ? i("unused_joint_index_remapped", c, f) : o === 1 && f >= 0 ? i("single_joint_index_remapped", c, f) : At(!1, "joint index " + f + " outside the palette of " + o + " at vertex " + s / 4 + " influence " + (c - s)), a[c] = 0) : a[c] = f, l += u;
    }
    At(Math.abs(l - 1) < 1e-5, "weights must sum to one");
  }
  return {
    indices: a,
    weights: n.array,
    warnings: [...r.values()]
  };
}
function Nl(e, t, n) {
  const o = Uint32Array.from({ length: e.count }, (s, l) => l);
  function a(s) {
    for (; o[s] !== s; )
      o[s] = o[o[s]], s = o[s];
    return s;
  }
  for (let s = 0; s < t.count; s += 3) {
    const l = a(t.array[s]);
    o[a(t.array[s + 1])] = l, o[a(t.array[s + 2])] = l;
  }
  const r = new Uint8Array(e.count), i = n.armY - n.upperArm - n.forearm;
  for (let s = 0; s < e.count; s++) {
    const l = Math.abs(e.getX(s)), c = e.getY(s);
    (l <= 0.6 * n.armX || c < i - 0.18) && (r[a(s)] |= 1), l >= n.armX * 0.95 && c <= n.armY && c >= i - 0.18 && (r[a(s)] |= 2);
  }
  return (s) => r[a(s)];
}
function Ol({ attributes: { position: e }, index: t }, n, o, a, r) {
  const i = o.dimensions, s = r && t ? Nl(e, t, i) : () => 0, l = (m) => new O().setFromMatrixPosition(m.matrixWorld).applyMatrix4(a), c = n.map((m) => {
    const { name: g } = m, v = g.startsWith("Left"), w = g.startsWith("Right"), C = v ? "Right" + g.slice(4) : "Left" + g.slice(5), b = (v || w) && n.includes(o.joints[C]) ? v ? 1 : -1 : 0, A = m.children.find((M) => M.isBone);
    let x = l(m), I = A && l(A);
    g === "Hips" && (x = l(o.joints.RightUpLeg), I = l(o.joints.LeftUpLeg)), g === "Spine" && (x = l(o.joints.Hips)), g === "Head" && (I = x.clone().add(new O(0, 0.34, 0))), g.endsWith("Hand") && (I = x.clone().add(new O(0, -0.13, 0))), g.endsWith("ToeBase") && (I = x.clone().add(new O(0, 0, 0.04)));
    const z = I.clone().sub(x), D = g.startsWith("Spine") ? i.hipX : 0, y = [];
    n.forEach((M, S) => {
      (M.parent === m || m.parent === M) && y.push(S);
    });
    const B = g.endsWith("Arm") || g.endsWith("Hand") ? 1 : g.endsWith("Shoulder") ? -1 : 2;
    return {
      start: x,
      axis: z,
      length2: z.lengthSq(),
      side: b,
      width: D,
      neighbors: y,
      exclude: B
    };
  }), f = new Uint8Array(e.count * 4), u = new Float32Array(e.count * 4), d = new O(), h = new O(), p = new Float64Array(n.length);
  for (let m = 0; m < e.count; m++) {
    d.fromBufferAttribute(e, m);
    const g = s(m);
    let v = 0;
    for (let x = 0; x < c.length; x++) {
      const { start: I, axis: z, length2: D, side: y, width: B, exclude: M } = c[x];
      if (y * d.x < 0 || M === g) {
        p[x] = 1 / 0;
        continue;
      }
      h.subVectors(d, I), B && (h.x -= Math.max(-B, Math.min(B, h.x)));
      const S = Math.max(0, Math.min(1, h.dot(z) / D));
      p[x] = h.addScaledVector(z, -S).lengthSq(), p[x] < p[v] && (v = x);
    }
    let w = v, C = 0.095 ** 2;
    for (const x of c[v].neighbors) {
      const I = p[x] - p[v];
      I < C && (w = x, C = I);
    }
    const b = 0.5 * (1 - C / 0.095 ** 2), A = b * b * (3 - 2 * b);
    f[m * 4] = v, f[m * 4 + 1] = w, u[m * 4] = 1 - A, u[m * 4 + 1] = A;
  }
  return {
    indices: f,
    weights: u
  };
}
function ql(e, t, n, o) {
  const { root: a } = e, r = o !== void 0, { author_joints: i, author_weights: s } = t.attributes, l = !!i || !!s;
  l && At(r && i && s, "authored weights require a joint palette and both attr(joints,...) and attr(weights,...)"), r && At(Array.isArray(o) && o.length > 0 && new Set(o).size === o.length && o.every((k) => Object.hasOwn(e.joints, k)), "unknown or duplicate joint");
  const c = r ? o.map((k) => e.joints[k]) : Object.values(e.joints);
  a.updateMatrixWorld(!0);
  const f = a.matrixWorld.clone().invert(), u = c.map((k) => new le().multiplyMatrices(f, k.matrixWorld)), d = t.clone().applyMatrix4(n);
  d.attributes.normal || d.computeVertexNormals();
  const { position: h, normal: p, tangent: m } = d.attributes, { indices: g, weights: v, warnings: w = [] } = l ? Ul(d.attributes, c.length) : Ol(d, c, e, f, !r), C = u.map((k) => k.invert()), b = c.map(() => new le()), A = h.array.slice(), x = p.array.slice(), I = m?.array.slice();
  for (const k of [
    h,
    p,
    m
  ]) k?.setUsage(ds);
  const z = new Float64Array(c.length);
  function D({ face: k, barycoord: E }) {
    if (!k || !E) return;
    z.fill(0);
    for (const [R, _] of [
      k.a,
      k.b,
      k.c
    ].entries()) {
      const T = E.getComponent(R), j = _ * 4;
      for (let L = j; L < j + 4; L++) z[g[L]] += T * v[L];
    }
    let G = 0;
    for (let R = 1; R < c.length; R++) z[R] > z[G] && (G = R);
    return c[G].name;
  }
  const y = new le(), B = new O(), M = new O(), S = new O();
  function P() {
    f.copy(a.matrixWorld).invert();
    for (let E = 0; E < c.length; E++) b[E].multiplyMatrices(f, c[E].matrixWorld).multiply(C[E]);
    const k = d.boundingBox ??= new Ce();
    k.makeEmpty();
    for (let E = 0; E < h.count; E++) {
      const G = E * 4;
      let R = b[g[G]];
      if (v[G + 1] || v[G + 2] || v[G + 3]) {
        const _ = R.elements, T = b[g[G + 1]].elements, j = y.elements;
        for (let L = 0; L < 16; L++) j[L] = v[G] * _[L] + v[G + 1] * T[L];
        for (let L = G + 2; L < G + 4; L++) if (v[L]) {
          const Q = b[g[L]].elements;
          for (let U = 0; U < 16; U++) j[U] += v[L] * Q[U];
        }
        R = y;
      }
      B.fromArray(A, E * 3).applyMatrix4(R).toArray(h.array, E * 3), k.expandByPoint(B.fromBufferAttribute(h, E)), M.fromArray(x, E * 3).transformDirection(R).toArray(p.array, E * 3), m && (S.fromArray(I, G).transformDirection(R), S.addScaledVector(M, -M.dot(S)).normalize().toArray(m.array, G));
    }
    h.needsUpdate = p.needsUpdate = !0, m && (m.needsUpdate = !0), k.getBoundingSphere(d.boundingSphere ??= new Nt());
  }
  return {
    geometry: d,
    rest: A,
    update: P,
    jointAt: D,
    warnings: w,
    jointDeltas: r ? b : void 0
  };
}
var { sin: Dn, cos: ln, hypot: ya, atan2: Aa, acos: Wl, PI: Vl } = Math, ao = [{
  id: "Pip",
  height: 1.31,
  r: 3.43,
  phase: 1.21,
  speed: 2.06,
  top: "#ec3430",
  accent: "#ffd365"
}, {
  id: "Lou",
  height: 1.49,
  r: 4.8,
  phase: 2.11,
  speed: 2.54,
  top: "#16a6b5",
  accent: "#e6442d"
}], wa = ({ r: e, phase: t, height: n }) => [
  8.4 + e * ln(t),
  0.045 + 0.055 * n / 1.8,
  -1.5 + e * Dn(t)
];
function Hl(e) {
  if (!e.views?.Skating || e.characters?.length !== 2) return;
  for (const [n, o] of e.characters.entries()) {
    const a = ao[n], r = e.objects[o.attachments?.[0]?.[0]];
    if (o.id !== a.id || o.height !== a.height || o.speed !== a.speed || o.motion !== "idle" || o.player || r?.[1] !== "skateBlade" || o.yaw !== -a.phase || e.views["Patrol01_" + o.id] || wa(a).some((i, s) => Math.abs(i - o.position[s]) > 1e-4)) return;
  }
  const t = ao.map((n) => ({ position: wa(n) }));
  return (n, o) => {
    const a = n === e.characters[0] ? 0 : 1, r = t[a], { phase: i, r: s, speed: l } = ao[a], c = i + l * o / s, f = o * 3.83 + a * Vl, u = s + 0.096 * Dn(f);
    return r.position[0] = 8.4 + ln(c) * u, r.position[2] = -1.5 + Dn(c) * u, r.yaw = -c + 0.083 * ln(f), r.beat = f, r;
  };
}
function Kl(e, { beat: t }) {
  const { joints: n, dimensions: o } = e, a = Dn(t);
  n.Hips.position.set(0.112 * a, o.hipY - 0.089 + 0.041 * a * a, 0), n.Hips.rotation.set(0, 0, 0), n.Spine.rotation.set(0.19, 0.106 * ln(t), 0.126), n.Head.rotation.set(-0.134, -0.23, -0.049);
  for (const r of [-1, 1]) {
    const i = r === 1 ? "Left" : "Right", s = Math.max(0, -r * a), l = 0.031 - 0.32 * s, c = 0.182 * r * s - 0.112 * a, f = n.Hips.position.y - o.ankleY - 0.094 * s * s, u = ya(c, f), d = Aa(c, f), h = Wl(Math.min(1, ya(u, l) / (2 * o.segment))), p = Aa(l, u) + h;
    n[i + "UpLeg"].rotation.set(-p, 0, d, "ZXY"), n[i + "Leg"].rotation.set(h * 2, 0, 0), n[i + "Foot"].rotation.set(p - 2 * h, r * s * 0.23, -d), n[i + "Arm"].rotation.set(-0.14 + r * 0.35 * ln(t), 0, r * (0.97 + 0.21 * s), "ZXY"), n[i + "ForeArm"].rotation.x = -0.28;
  }
}
var { sin: xa, PI: mo } = Math, ot = on.smoothstep, bt = (e, t, n, o, a) => ot(e, t, n) * (1 - ot(e, o, a)), gr = 0.78, Tt = 0.62, Yl = 5.6, $l = 5.45;
function Jl(e, t) {
  const n = Math.min(e, t - e), o = n < Tt ? n * n / (2 * Tt) : n - Tt / 2;
  return gr * (e < t / 2 ? o : t - Tt - o);
}
function Xl(e) {
  const t = e.characters;
  if (!e.views?.Together || t?.length !== 2) return;
  const [n, o] = t, a = n.position[2], r = e.views.Patrol01_Romeo?.[2], i = n.position[1];
  if (!(r > a + 5)) return;
  for (const [f, u] of t.entries()) {
    const d = f ? "Juliet" : "Romeo", h = e.views["Patrol01_" + d], p = f ? 0.447 : -0.447;
    if (u.id !== d || u.player || u.motion !== "idle" || !u.speed || u.position[0] !== p || u.position[1] !== i || u.position[2] !== a || h?.[0] !== p || h[2] !== r || h[1] !== i + 1.6 || e.views["Patrol02_" + d] || e.objects[u.skins?.[0]?.object]?.[0] !== "Verona" + (f ? "Gown" : "Doublet")) return;
  }
  const s = (r - a) / gr + Tt, l = s + Yl, c = t.map((f) => ({
    position: f.position.slice(),
    motion: "walk"
  }));
  return (f, u) => {
    const d = f === o ? -1 : 1, h = ((u - $l + s) % (l * 2) + l * 2) % (l * 2), p = h < l ? 1 : -1, m = h % l, g = m - s, v = Jl(Math.min(m, s), s), w = v / (_l("walk") * f.height / 1.8), C = ot(g, -0.3, 1.06), b = ot(g, 3.84, 5.42), A = bt(g, 0.24, 1.72, 3.14, 4.14), x = bt(g, 1.37, 2.42, 2.82, 3.79), I = bt(g + (d === 1 ? 0.34 : 0), -2.45, -1.53, -0.08, 0.98) + bt(g + (d === 1 ? 0 : 0.45), -6.68, -6.02, -4.98, -4.21), z = Math.min(1, I + C) * (1 - ot(g, 3.52, 4.63)), D = (p === 1 ? 0 : mo) + d * p * (1.33 * C + (mo - 1.33) * b), y = Math.min(ot(m, 0, Tt), 1 - ot(g, -0.62, 0)), B = ot(m, 0.04, 0.71) * (1 - ot(g, 3.43, 4.28)), M = c[d === 1 ? 0 : 1];
    return M.position[2] = p === 1 ? a + v : r - v, Object.assign(M, {
      time: (w + (d === 1 ? 0.11 : 0.46)) * Bn.walk,
      sign: d,
      dir: p,
      yaw: D,
      stride: y,
      look: z,
      lift: A,
      bow: x,
      face: C,
      t: g,
      turn: b,
      clasp: B,
      sway: xa(v * 7.4) * y,
      breath: xa(u * 2)
    });
  };
}
var wn = new O(0, -1, 0), Zl = new O(0, 0, 1), ba = new O(), gt = new O(), xn = new O(), tn = new O(), Ft = new O(), ro = new ze(), wt = new ze(), lt = new ze(), ef = new Ua();
function Ma(e, t, n, o, a, r, i, s, l, c = 0) {
  if (!n) return;
  const { joints: f, root: u, dimensions: d } = e, h = u.scale.x, p = f[t + "Arm"], m = f[t + "ForeArm"], g = f[t + "Hand"];
  p.getWorldPosition(ba), ro.setFromAxisAngle(Zl, i).multiply(wt.setFromAxisAngle(wn, s)), Ft.copy(wn).applyQuaternion(ro).multiplyScalar(-0.086 * h), Ft.x += o, Ft.y += a, Ft.z += r;
  const v = d.upperArm * h, w = d.forearm * h;
  gt.subVectors(Ft, ba);
  const C = on.clamp(gt.length(), Math.abs(v - w) + 1e-3, v + w - 1e-4);
  gt.normalize();
  const b = (C * C + v * v - w * w) / (2 * C);
  xn.set(-c, -1, -0.62 * l), xn.addScaledVector(gt, -xn.dot(gt)).normalize(), tn.copy(gt).multiplyScalar(b).addScaledVector(xn, Math.sqrt(Math.max(0, v * v - b * b))), p.parent.getWorldQuaternion(lt).invert(), wt.setFromUnitVectors(wn, tn.normalize().applyQuaternion(lt)), p.quaternion.slerp(wt, n), p.getWorldQuaternion(lt).invert(), m.getWorldPosition(tn), wt.setFromUnitVectors(wn, gt.subVectors(Ft, tn).normalize().applyQuaternion(lt)), m.quaternion.slerp(wt, n), m.getWorldQuaternion(lt).invert(), g.quaternion.slerp(ro.premultiply(lt), n);
}
function tf(e, t, n) {
  const { sign: o, dir: a, look: r, face: i, lift: s, bow: l, t: c, clasp: f, breath: u, sway: d, position: [, h, p] } = t, { joints: m } = e, g = o === 1, v = o * a === 1 ? "Left" : "Right", w = v === "Left" ? "Right" : "Left", C = n ? 1 - bt(n.elapsed, 0, 0.18, n.duration - 0.23, n.duration) : 1, b = g ? l : bt(c, 1.74, 2.72, 3.1, 3.92), A = r * 0.074 + b * (g ? 0.55 : 0.115), x = o * a * r * (1 - i) * 0.43;
  m.Spine.rotation.x += A * 0.42, m.Spine1.rotation.x += A * 0.36, m.Spine2.rotation.x += A * 0.22, m.Spine1.rotation.y += x * 0.45, m.Spine2.rotation.y += x * 0.55, m.Neck.rotation.y += o * a * r * ((1 - i) * 0.44 + 0.085);
  const I = o * (mo / 2 - a * (0.108 * (1 - i) + 0.04)), z = o * 0.141 + (g ? 0.67 : 0.49) * b + 0.021 * u;
  m.Neck.getWorldQuaternion(lt).invert(), wt.setFromEuler(ef.set(z, I, o * a * (0.085 + 0.05 * s), "YXZ")), m.Head.quaternion.slerp(wt.premultiply(lt), r);
  const D = h + 0.941 + s * 0.309 + l * 0.066 + 0.026 * d + 6e-3 * u, y = a * (0.21 - 0.305 * s + 0.172 * l + 0.047 * d);
  if (Ma(e, v, f * C, -o * 4e-3 - 0.08 * l, D - o * 0.014, p + y, o * (1.16 + 0.41 * s) + (g ? 0.49 * l : 0), 0, a, g ? l * 0.98 : 0), g)
    m[w + "Arm"].rotation.x += l * 0.16;
  else {
    const B = bt(c, 0.66, 1.78, 3.56, 4.63), M = m.Spine2.localToWorld(tn.set(0.045 * a, 9e-3, 0.155));
    Ma(e, w, B * C, M.x, M.y, M.z, 2.77, -a * 1.18, a);
  }
}
var Ia = (e, t) => e.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, "").trim().slice(0, 256) || t;
function* nf({ s: e, c: t, pickOverride: n }, o, a, { meshesOnly: r = !1 } = {}) {
  if (!Number.isFinite(o) || !Number.isFinite(a) || Math.abs(o) > 1 || Math.abs(a) > 1) return;
  const i = new bs(), s = [];
  i.setFromCamera({
    x: o,
    y: a
  }, t);
  const l = i.ray.direction.dot(t.getWorldDirection(new O()));
  i.near = t.near / l, i.far = t.far / l, i.params.Line.threshold = i.params.Points.threshold = 0.025, e.traverseVisible((c) => {
    if (c.userData.sky || !n && c.userData.waterMarks || !c.isMesh && (r || !(c.isLine || c.isPoints))) return;
    if (c.isInstancedMesh && c.instanceMatrix.version && (c.computeBoundingSphere(), c.userData.motionBounds && c.boundingSphere.union(c.userData.motionBounds)), !n || !c.isMesh) return c.raycast(i, s);
    const f = c.material;
    c.material = Array.isArray(f) ? f.map(() => n) : n;
    try {
      c.raycast(i, s);
    } finally {
      c.material = f;
    }
  });
  for (const c of s.sort((f, u) => f.distance - u.distance)) {
    const { object: f, face: u, point: d } = c;
    if (f.userData.hiddenInstances?.has(c.instanceId)) continue;
    const h = Array.isArray(f.material) ? f.material[u?.materialIndex] : f.material;
    if (!(!n && (!h.visible || h.opacity === 0 || d.y < h.userData.clipBelow)) && (yield c, n || !h.transparent || h.opacity >= 1))
      return;
  }
}
function vr(e, t, n, o) {
  return nf(e, t, n, o).next().value ?? null;
}
function of({ object: e, face: t, instanceId: n }) {
  if (!e.isMesh || !t) return null;
  let o = e.matrixWorld;
  if (e.isInstancedMesh) {
    const a = new le();
    e.getMatrixAt(n, a), o = a.premultiply(o);
  }
  return new O().copy(t.normal).applyNormalMatrix(new vs().getNormalMatrix(o));
}
function af(e) {
  return of(e)?.y >= 0.25 ? e.point.toArray() : null;
}
function rf(e, t) {
  const { object: n, face: o, instanceId: a, point: r, index: i } = t, s = o?.materialIndex, l = Array.isArray(n.material) ? n.material[s] : n.material;
  n.isPoints && r.fromBufferAttribute(n.geometry.attributes.position, i).applyMatrix4(n.matrixWorld);
  const c = n.userData.visitOnly ? null : n.userData.objectIndices?.[a] ?? n.userData.objectIndex ?? null;
  if (c === null) {
    const d = n.userData.characterParts?.[a];
    if (d) {
      const h = new Ut();
      return n.getColorAt(a, h), {
        point: r.toArray(),
        objectIndex: c,
        shape: d,
        material: "#" + h.getHexString()
      };
    }
    return {
      point: r.toArray(),
      objectIndex: c,
      shape: Ia(n.name, "node"),
      material: Ia(l.name, "default")
    };
  }
  const [f, u] = e.objects[c];
  return {
    point: r.toArray(),
    objectIndex: c,
    shape: f,
    material: e.slots?.[f]?.[s] ?? u
  };
}
function sf(e, t, n, o) {
  const a = vr(e, n, o);
  return a ? rf(t, a) : null;
}
function cf(e, t) {
  function n(o, a) {
    const r = e.nodes[o];
    r.children ? r.children.forEach((i, s) => n(i, a.children[s])) : a.userData.focusModel = !0;
  }
  e.roots.forEach((o, a) => n(o, t.children[a]));
}
function lf(e) {
  return e.visible && !e.userData.sky && !e.userData.visitOnly && !e.userData.projectionOverlay;
}
function ff(e) {
  return e.isMesh || e.isLine || e.isPoints;
}
function uf(e) {
  for (let t = e; t; t = t.parent) if (!lf(t)) return !1;
  return ff(e);
}
function Ca(e, t, n) {
  if (!uf(t) || t.userData.hiddenInstances?.has(n)) return;
  const o = t.geometry?.attributes.position;
  if (!o) return;
  let a = t.matrixWorld;
  if (t.isInstancedMesh) {
    if (!Number.isInteger(n) || n < 0 || n >= t.count) return;
    const i = new le();
    t.getMatrixAt(n, i), a = i.premultiply(a);
  }
  const r = new O();
  for (let i = 0; i < o.count; i++) e.expandByPoint(r.fromBufferAttribute(o, i).applyMatrix4(a));
}
function df(e, t, n, o, a) {
  const { joints: r } = e, i = t === "jump", s = i ? Object.values(r).map((f) => ({
    bone: f,
    source: f,
    sample: new ze()
  })) : [
    "Shoulder",
    "Arm",
    "ForeArm",
    "Hand"
  ].map((f) => ({
    bone: r[(n ? "Left" : "Right") + f],
    source: r["Right" + f],
    sample: new ze()
  })), l = a ? 0.4 : Bn[t], c = a ? i ? 0.28 : 0.24 : null;
  return {
    clip: t,
    start: o,
    duration: l,
    elapsed: 0,
    rotations: s,
    left: n,
    hips: i ? new O() : null,
    hold: c
  };
}
function hf(e, t, n, o, a) {
  if (!o) return e.pose(t, n, a);
  const { clip: r, duration: i, elapsed: s, hold: l, hips: c, left: f, rotations: u, from: d } = o, h = l === null ? Math.min(on.smoothstep(s, 0, 0.2), on.smoothstep(i - s, 0, 0.24)) : c ? 0.35 : 0.48, { position: p } = e.joints.Hips;
  if (h) {
    e.pose(r, l ?? s), c?.copy(p);
    for (const { source: m, sample: g } of u)
      g.copy(m.quaternion), f && (g.y = -g.y, g.z = -g.z);
  }
  if (e.pose(t, n, a), h) {
    c && p.lerp(c, h);
    for (const { bone: m, sample: g } of u) m.quaternion.slerp(g, h);
  }
  if (d) {
    const m = 1 - on.smoothstep(s, 0, 0.14);
    if (m) {
      p.lerp(d.hips, m);
      for (const { bone: g, sample: v } of d.rotations) g.quaternion.slerp(v, m);
    } else o.from = null;
  }
}
function pf(e, t) {
  const n = [], o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), r = new le(), i = hr(e.style?.palette ?? "original"), s = new As(), l = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  let u = 0, d = 0, h;
  const p = Hl(e), m = p ?? Xl(e);
  for (const z of e.characters) {
    const D = Rl(z), y = {
      spec: z,
      rig: D,
      duet: m
    };
    n.push(y), z.player && (h = y), D.root.scale.setScalar((z.height ?? 1.8) / 1.8);
    for (const [B, M] of z.attachments ?? []) a.set(B, {
      actor: y,
      joint: D.joints[M]
    });
    for (const { object: B, joints: M } of z.skins ?? []) {
      const [S, , P, k, E, G, R, _, T = 0, j = 0, L = 0] = e.objects[B], Q = t[S];
      if (!Q.index.count) throw Error("A character skin needs indexed triangles.");
      if (d += Q.attributes.position.count, d > 65536) throw Error("Character skins exceed 65,536 vertices.");
      s.position.set(P, k, E), s.scale.set(G, R, _), s.rotation.set(T, j, L), s.updateMatrix();
      const U = ql(D, Q, s.matrix, M);
      l.set(B, {
        ...U,
        actor: y,
        root: D.root
      });
    }
    if (!(z.body === !1 || z.skins && z.body !== !0))
      for (const { joint: B, geometry: M, color: S, position: P, scale: k, rotation: E } of Ql(z, D)) {
        if (!o.has(M)) {
          const _ = Ll(M);
          _.userData.name = "humanoid:" + M, o.set(M, {
            g: _,
            items: []
          });
        }
        const { items: G, g: R } = o.get(M);
        s.position.fromArray(P), s.scale.fromArray(k), s.rotation.set(...E ?? [
          0,
          0,
          0
        ]), s.updateMatrix(), G.push({
          actor: y,
          joint: D.joints[B],
          label: z.id + " · " + B,
          color: new Ut(i(S)),
          offset: s.matrix.clone()
        }), u += (R.index ?? R.attributes.position).count / 3;
      }
  }
  const g = /* @__PURE__ */ new Set();
  function v(z, D) {
    for (const y of o.values()) {
      const { items: B, g: M } = y, S = y.mesh = new Oa(M, D.material(null, !1, 0, 1, !1, !1), B.length);
      S.name = M.userData.name, S.castShadow = S.receiveShadow = !0, S.userData.characterParts = B.map((P) => P.label), B.forEach((P, k) => S.setColorAt(k, P.color)), g.add(S), c.set(S, B), z.add(S);
    }
  }
  function w(z, D, y) {
    const B = l.get(y.i), M = a.get(y.i), S = B ?? M;
    S && (M && (M.offset = new le(), z.getMatrixAt(D, M.offset)), Object.assign(S, {
      mesh: z,
      n: D,
      item: y
    }), g.add(z), c.has(z) || c.set(z, []), c.get(z)[D] = S);
  }
  function C({ object: z, instanceId: D }) {
    let y = c.get(z)?.[D];
    if (!y && (z.isLine || z.isPoints)) {
      const B = z.userData.objectIndex, M = l.get(B) ?? a.get(B);
      M?.item?.line === z && (y = M);
    }
    return y;
  }
  function b(z, D) {
    const y = C(z)?.actor;
    if (!y) return !1;
    for (const [B, M] of c) M.forEach((S, P) => {
      S.actor === y && ((!S.item?.line || B.parent) && Ca(D, B, P), S.item?.line && Ca(D, S.item.line));
    });
    return !0;
  }
  const A = new O();
  function x(z, D, y) {
    const B = z && C(z);
    if (!B) return !1;
    const { actor: M } = B, { rig: S } = M;
    let P = B.joint?.name ?? B.jointAt?.(z);
    if (!P) {
      S.root.worldToLocal(A.copy(z.point));
      const { armX: T, hipY: j, neckY: L } = S.dimensions;
      Math.abs(A.x) < T * 0.8 && A.y >= j - 0.12 && A.y < L ? P = "Hips" : A.y >= j - 0.18 && A.y < L && (P = A.x > 0 ? "LeftArm" : "RightArm");
    }
    const k = P === "Hips" || P?.startsWith("Spine") ? "jump" : "wave", E = /^Left(Shoulder|Arm|ForeArm|Hand)$/.test(P), G = f.get(M), R = G && D - G.start < G.duration * 1e3;
    if (R && G.clip === k && G.left === E) return !0;
    const _ = df(S, k, E, D, y);
    return R && !y && (_.from = {
      hips: S.joints.Hips.position.clone(),
      rotations: Object.values(S.joints).map((T) => ({
        bone: T,
        sample: T.quaternion.clone()
      }))
    }), f.set(M, _), !0;
  }
  function I(z, D) {
    for (const y of n) {
      const { spec: B, rig: M } = y, S = m && !y.drive, P = S ? m(B, z) : y.drive, { position: k, yaw: E = 0, motion: G = "idle" } = P ?? B;
      let R = f.get(y);
      R && D !== void 0 && (R.elapsed = Math.max(R.elapsed, (D - R.start) * 1e-3), R.elapsed >= R.duration && (f.delete(y), R = void 0)), M.root.position.fromArray(k), M.root.rotation.y = E, hf(M, G, P?.time ?? z * (B.speed ?? 1) + (B.phase ?? 0), R, P?.stride), S && p ? R || Kl(M, P) : S && tf(M, P, R), M.root.updateMatrixWorld(!0);
    }
    for (const { mesh: y, items: B } of o.values()) for (let M = 0; M < B.length; M++) {
      const { joint: S, offset: P } = B[M];
      y.setMatrixAt(M, r.multiplyMatrices(S.matrixWorld, P));
    }
    for (const { mesh: y, n: B, item: M, root: S, update: P } of l.values())
      P(), y.setMatrixAt(B, S.matrixWorld), M.line && (M.line.matrix.copy(S.matrixWorld), M.line.matrixWorldNeedsUpdate = !0, M.line.geometry.boundingSphere = null), M.halo?.position.copy(y.geometry.boundingSphere.center).applyMatrix4(S.matrixWorld), M.reapplyInteraction?.();
    for (const { mesh: y, n: B, item: M, joint: S, offset: P } of a.values())
      r.multiplyMatrices(S.matrixWorld, P), y.setMatrixAt(B, r), M.line && (M.line.matrix.copy(r), M.line.matrixWorldNeedsUpdate = !0), M.halo?.position.setFromMatrixPosition(r), M.reapplyInteraction?.();
    for (const y of g)
      y.instanceMatrix.needsUpdate = !0, y.boundingSphere = null;
  }
  return {
    actors: n,
    player: h,
    skins: l,
    triangles: u,
    groups: o.size,
    addTo: v,
    bind: w,
    update: I,
    react: x,
    expandActorBounds: b,
    actorAt: (z) => z && C(z)?.actor,
    get interactive() {
      return c.size > 0;
    },
    get reacting() {
      return f.size > 0;
    }
  };
}
function mf() {
  throw Error("This demo uses WNE Forms");
}
var yr = `units("mm")
box = box(1000,1000,1000)
cyl = cyl(500,1000,segs=16)
cone = cone(500,0,1000,segs=16)
roof = cone(707.106781,0,1000,segs=4) | rot(0,0,45)
ball = sphere(500,segs=16,rings=8)
torus = torus(450,50,segs=32,rings=8) | scale(1,1,10)
arch = box(1000,1000,1000) | cut(cyl(400,1400,segs=32,axis=y)) | cut(box(800,1400,610) | move(0,0,-300))
rock = icosphere(587.785252,subdiv=0)
hex = cyl(500,1000,segs=6) | scale(1,1.154700538,1)
wedge = extrude2d([(-500,-500),(500,-500),(0,500)],-500,500) | rot(90,0,0)
pole = cyl(500,1000,segs=8)
spire = cone(500,0,1000,segs=8)
disk = cyl(500,1000,segs=32)
leaf = sphere(500,segs=8,rings=4)
`, X = class extends Error {
}, gf = new Set(yr.trim().split(`
`).slice(1));
function we(e) {
  if (!e) throw new X("Outside bounded WNE Forms subset");
}
function vf(e, t) {
  const n = / *(?:-?(?:0|[1-9][0-9]{0,6})(?:\.[0-9]{1,9})?|[a-z][a-z0-9_]*|"[a-z]+"|[(),=\[\]|])/y;
  let o = 0, a = [];
  for (; o < e.length; ) {
    n.lastIndex = o;
    const y = n.exec(e);
    we(y), a.push(y[0].trim()), o = n.lastIndex;
  }
  o = 0;
  const r = (y) => a[o] === y && !!++o, i = (y) => we(r(y));
  function s(...y) {
    const B = a[o++];
    return we(y.includes(B)), B;
  }
  function l(y = -1e5, B = 1e5) {
    const M = Number(a[o++]);
    return we(M >= y && M <= B), M;
  }
  const c = () => l(1e-3);
  function f(y, B) {
    const M = l(y, B);
    return we(Number.isInteger(M)), M;
  }
  function u(y, B) {
    if (!(a[o] !== "," || a[o + 1] !== y))
      return o += 2, i("="), B();
  }
  function d(y, B, M) {
    i("[");
    let S = 0;
    do
      we(++S <= B), M();
    while (r(","));
    return we(S >= y), i("]"), S;
  }
  function h(y = l, B = 3) {
    i("("), y();
    for (let M = 1; M < B; M++)
      i(","), y();
    i(")");
  }
  const p = () => h(), m = () => h(l, 2), g = () => h(() => l(0, 1)), v = () => s("true", "false");
  function w() {
    if (a[o] === "[") return d(2, 48, p);
    const y = s("bezier", "nurbs");
    i("("), d(y === "bezier" ? 2 : 4, 12, p), y === "nurbs" && u("degree", () => f(2, 3)), u("segs", () => f(3, 48)), i(")");
  }
  function C() {
    const y = s("box", "cyl", "cone", "sphere", "torus");
    return i("("), c(), y !== "sphere" && (i(","), y === "cone" ? l(0) : c()), (y === "box" || y === "cone") && (i(","), c()), y !== "box" && u("segs", () => f(3, 32)), (y === "sphere" || y === "torus") && u("rings", () => f(3, 32)), i(")"), y;
  }
  function b() {
    const y = a[o];
    if (![
      "sheet",
      "loft",
      "extrude2d",
      "revolve",
      "sweep",
      "tube"
    ].includes(y)) return C();
    if (o++, i("("), y === "sheet" || y === "loft") {
      let B;
      const M = y === "sheet";
      d(2, M ? 24 : 16, () => {
        M || (i("("), l(), i(","));
        const S = d(M ? 2 : 3, M ? 24 : 48, M ? p : m);
        we(!B || B === S), B = S, M || i(")");
      }), M ? (i(","), s("t", "thickness"), i("="), c(), u("wrap_u", v)) : u("exact", v);
    } else y === "tube" ? (w(), i(","), i("r"), i("="), c(), u("segs", () => f(6, 16))) : y === "sweep" ? (d(3, 16, m), i(","), w(), u("twist", () => l(-360, 360)), u("scale_end", () => l(0.01, 10))) : y === "extrude2d" ? (d(3, 64, m), i(","), l(), i(","), l()) : (d(2, 32, m), u("segs", () => f(3, 32)));
    return i(")"), y;
  }
  const A = b();
  let x = 0, I = 0;
  const z = /* @__PURE__ */ new Set();
  for (; r("|"); ) {
    const y = s("rot", "scale", "move", "smooth", "flat", "unwrap", "vcolor", "tangents", "bevel", "subsurf", "cut", "add", "intersect", "deform");
    if (we(++x <= 9), i("("), [
      "rot",
      "scale",
      "move"
    ].includes(y)) {
      we(++I <= 3);
      const B = y === "scale" ? () => l(1e-3, 100) : l;
      B(), i(","), B(), i(","), B();
    } else {
      if (y === "flat" && z.has("smooth") || y === "smooth" && z.has("flat")) throw new X("Choose either smooth or flat shading");
      if (we(!z.has(y)), z.add(y), y === "smooth")
        l(0, 180), u("weighted", v);
      else if (y === "unwrap")
        we(++t.unwrap <= 8), D();
      else if (y === "vcolor")
        r("color") ? (i("="), g()) : (i("low"), i("="), g(), i(","), i("high"), i("="), g(), u("axis", () => s("x", "y", "z")));
      else if (y !== "flat" && y !== "tangents") {
        if (x !== 1) throw new X("Place one topology operation directly after the base shape");
        if (we([
          "box",
          "cyl",
          "cone"
        ].includes(A)), y === "bevel")
          we(A === "box"), s("all", "vertical", "top_rim", "bottom_rim"), i(","), c(), u("segs", () => f(1, 4));
        else if (y === "subsurf")
          we(A === "box"), f(1, 2), u("crease", v);
        else if (y === "deform") {
          const B = s('"twist"', '"bend"', '"taper"');
          u("axis", () => s("x", "y", "z")), B === '"taper"' ? u("factor", () => l(-0.85, 2)) : u("angle", () => l(-180, 180)), u("subdivs", () => f(1, 5));
        } else
          we(++t.booleans <= 8 && A === "box"), we([
            "box",
            "cyl",
            "cone"
          ].includes(C())), u("at", p);
      }
    }
    i(")");
  }
  we(o === a.length);
  function D() {
    a[o] !== ")" && (i("angle"), i("="), l(1, 179), u("margin", () => l(0, 0.2)));
  }
}
function yf(e) {
  we(typeof e == "string" && e.length <= 32768 && !/[^\x20-\x7e\n\r]/.test(e) && !/\r(?!\n)/.test(e));
  const t = e.split(`
`).map((a) => a.trim()).filter(Boolean);
  we(t.shift() === 'units("mm")' && t.length && t.length <= 96);
  const n = /* @__PURE__ */ new Set(), o = {
    booleans: 0,
    unwrap: 0
  };
  for (const a of t) {
    const r = /^([a-zA-Z][a-zA-Z0-9_]{0,47}) *= *(.+)$/.exec(a);
    we(r && !n.has(r[1]) && !(r[1] in Object.prototype)), n.add(r[1]), gf.has(a) || vf(r[2], o);
  }
  return [...n];
}
var Lo = "wne-forms-v1", Af = yr.split(`
`).find((e) => e.startsWith("arch = "));
function wf(e) {
  const t = e.match(/-?\d+(?:\.\d+)?|[a-z][a-z0-9_]*|"[a-z]+"|[^ ]/g);
  let n = 0;
  function o(c) {
    if (t[n] !== c) throw Error("Expected " + c + " in form");
    n++;
  }
  function a(c, f) {
    const u = [];
    if (t[n] !== c)
      for (u.push(f()); t[n] === ","; )
        n++, u.push(f());
    return o(c), u;
  }
  function r() {
    const c = t[n];
    return c === "[" || c === "(" ? (n++, a(c === "[" ? "]" : ")", r)) : t[n + 1] === "(" ? i() : (n++, c === "true" || c === "false" ? c === "true" : c.startsWith('"') ? c.slice(1, -1) : /^[-0-9]/.test(c) ? Number(c) : c);
  }
  function i() {
    const c = t[n++], f = [], u = {};
    return o("("), a(")", () => {
      if (t[n + 1] === "=") {
        const d = t[n];
        n += 2, u[d] = r();
      } else f.push(r());
    }), {
      op: c,
      args: f,
      options: u
    };
  }
  const s = i(), l = [];
  for (; n < t.length; )
    o("|"), l.push(i());
  return {
    base: s,
    edits: l
  };
}
function xf(e) {
  const t = yf(e), n = e.split(`
`).map((o) => o.trim()).filter(Boolean).slice(1).map((o, a) => {
    const r = o === Af ? {
      base: {
        op: "arch",
        args: [],
        options: {}
      },
      edits: []
    } : wf(o.slice(o.indexOf("=") + 1));
    return {
      name: t[a],
      ...r
    };
  });
  return {
    profile: Lo,
    forms: n
  };
}
var bf = "AGFzbQEAAAABJAVgA3x8fAF8YAJ8fAF8YAF/AX9gB39/f398f38Bf2ACf38BfwIcAgNlbnYHbGVuZ3RoMwAAA2VudgZhbmdsZTIAAQMEAwIDBAUGAQGABIAEBykEBm1lbW9yeQIABmJ1ZmZlcgACBWJ1aWxkAAMLbWVzaE5vcm1hbHMABAq4LAMlAQF/QQAhAQJAIABBBksNACAAQQJ0QYCAhIAAaigCACEBCyABC5IlBAl/C3wCfgV/QX8hBwJAIAJBgIAISw0AQYCABCABa0GAgAQgAGtyQf//A0sNACADQb/lc2pBwOVzSQ0AIAS9Qv///////////wCDQv/////////3/wBVDQBBfyEHQQAoAqD82IYAIghBf0YNAEEAQYDI0Ac2AqT82IYAQQAgCEEBajYCoPzYhgBBAEEANgKo/NiGAAJAIABFDQAgAEEDcSEJQQAhCgJAIABBBEkNACAAQXxxIQtBACEIQQAhCgNAIAhBsPzohgBqQX82AgAgCEGw/NiGAGpCfzcDACAIQbD8+IYAakF/NgIAIAhBtPzohgBqQX82AgAgCEG0/PiGAGpBfzYCACAIQbj82IYAakF/NgIAIAhBuPzohgBqQX82AgAgCEG4/PiGAGpBfzYCACAIQbz82IYAakF/NgIAIAhBvPzohgBqQX82AgAgCEG8/PiGAGpBfzYCACAIQRBqIQggCyAKQQRqIgpHDQALCyAJRQ0AIApBAnQhCANAIAhBsPzohgBqQX82AgAgCEGw/NiGAGpBfzYCACAIQbD8+IYAakF/NgIAIAhBBGohCCAJQX9qIgkNAAsLAkACQCABDQBBACEMDAELQQAhDUEAIQ4DQAJAIA5BDGwiCEGggOSAAGooAgAiCSANRg0AQX8PCwJAIAhBpIDkgABqKAIAIgwgAk0NAEF/DwsCQCAMIAlBA2pPDQBBfw8LAkAgDCANTSIPDQAgDCANayEJIA1BAnRBoICUgQBqIQgCQANAIAgoAgAgAE8NASAIQQRqIQggCUF/aiIJRQ0CDAALC0F/DwtEAAAAAAAAAAAhEEQAAAAAAAAAACERRAAAAAAAAAAAIRICQCANQQJqIAxPDQAgDUECdCIJQaCAlIEAaigCAEEYbCIIQbCAhIAAaisDACETIAhBqICEgABqKwMAIRQgCEGggISAAGorAwAhFSAJQaiAlIEAaiEIIAwgDWtBfmohC0QAAAAAAAAAACESRAAAAAAAAAAAIRFEAAAAAAAAAAAhEANAIBAgCEF8aigCAEEYbCIJQaCAhIAAaisDACAVoSIWIAgoAgBBGGwiCkGogISAAGorAwAgFKEiF6IgCUGogISAAGorAwAgFKEiGCAKQaCAhIAAaisDACAVoSIZoqGgIRAgESAJQbCAhIAAaisDACAToSIaIBmiIBYgCkGwgISAAGorAwAgE6EiGaKhoCERIBIgGCAZoiAaIBeioaAhEiAIQQRqIQggC0F/aiILDQALCwJAIBIgESAQEICAgIAAIhO9IhtC////////////AIMiHFAgHEJ/fEL/////////B1QgG0IAUyIIcXIgHEKAgICAgICA+P8AUXIgHEKAgICAgICA+P8AVXIgHEKAgICAgICAeHxCgICAgICAgPD/AFQgCHFyRQ0AQX4PCyAOQRhsIghBwPyIhwBqIBA5AwAgCEG4/IiHAGogETkDACAIQbD8iIcAaiASOQMAIA5BA3RBsPzohwBqIBM5AwAgCEHA/IiIAGogECATozkDACAIQbj8iIgAaiARIBOjOQMAIAhBsPyIiABqIBIgE6M5AwAgDkECdEGw/OiIAGpBADYCAAJAIA8NACANIR0DQCAdIghBAnQiCkGw/PiIAGpBfzYCACAIQRhsIglBwPyYiQBqQgA3AwAgCUG4/JiJAGpC/////w83AwAgCUG0/JiJAGogDjYCACAJQbD8mIkAaiIJIApBoICUgQBqKAIAIg82AgAgCEEBaiIdIAxGIR4CQCAFDQAgCSAMIAggCCANRhtBAnRBnICUgQBqKAIAQRhsIgpBqICEgABqKwMAIA9BGGwiC0GogISAAGorAwAiE6EiECANIB0gHhtBAnRBoICUgQBqKAIAIh9BGGwiIEGwgISAAGorAwAgC0GwgISAAGorAwAiEqEiEaIgCkGwgISAAGorAwAgEqEiEiAgQaiAhIAAaisDACAToSIToqEgEiAgQaCAhIAAaisDACALQaCAhIAAaisDACIVoSIUoiAKQaCAhIAAaisDACAVoSIVIBGioSAVIBOiIBAgFKKhEICAgIAAIBUgFKIgECAToqAgEiARoqAQgYCAgAA5AxACQAJAIA9BAnQiC0Gw/OiGAGoiCSgCACIKQX9HDQAgC0Gw/PiGAGogCDYCAAwBCyAKQRhsQbj8mIkAaiAINgIACyAJIAg2AgAgBkUNAAJAAkBBACgCpPzYhgAiCUUNACAfQfeUr694bCAPQbHz3fF5bHMiCEEQdiAIcyEIQQEgCWshCkEAKAKg/NiGACEgA0AgCEEEdEHw//8BcSILQbD82IoAaiEJIAtBvPzYigBqKAIAICBHDQICQCAJKAIAIA9HDQAgCSgCBCAfRg0DCyAIQQFqIQggCkEBaiIKQQFHDQALC0EAQX82AqT82IYAQX0PCyAJICA2AgwgCSAONgIIIAkgHzYCBCAJIA82AgBBAEEAIAprNgKk/NiGAAsgHkUNAAsLIAwhDSAOQQFqIg4gAUcNAAsLIAwgAkcNAAJAIAFFDQAgBQ0AIAZFDQBBACEMA0ACQCAMQQJ0QbD86IgAaiIIKAIADQBBACEdQQAgDDYCsPzYjABBASEHIAhBATYCACAMQQN0QbD86IcAaiEhIAxBGGwiCEGw/IiHAGohHiAIQbD8iIgAaiEfQQAoAqD82IYAIQBBACgCpPzYhgAhCgNAAkAgHUECdEGw/NiMAGooAgBBDGwiCEGggOSAAGooAgAiDiAIQaSA5IAAaigCACINTw0AIA4hIANAICAhCAJAAkACQAJAIApFDQAgCEECdEGggJSBAGooAgAiD0H3lK+veGwgDiAIQQFqIiAgICANRhtBAnRBoICUgQBqKAIAIgtBsfPd8XlscyIIQRB2IAhzIQhBASAKayEJA0AgCEEEdEHw//8BcSIKQbz82IoAaigCACAARw0CAkAgCkGw/NiKAGoiCigCACALRw0AIAooAgQgD0YNBAsgCEEBaiEIIAlBAWoiCUEBRw0ACwtBAEF/NgKk/NiGAEF9DwtBAEEAIAlrNgKk/NiGAAwBC0EAQQAgCWs2AqT82IYAIAooAggiCEECdEGw/OiIAGoiCygCAA0AIB8rAwAgCEEYbCIKQbD8iIgAaisDAKIgHysDCCAKQbj8iIgAaisDAKKgIB8rAxAgCkHA/IiIAGorAwCioETpCyHn/f/vP2MNACALQQE2AgAgB0ECdEGw/NiMAGogCDYCACAeIApBsPyIhwBqKwMAIB4rAwCgOQMAIB4gCkG4/IiHAGorAwAgHisDCKA5AwggHiAKQcD8iIcAaisDACAeKwMQoDkDECAhIAhBA3RBsPzohwBqKwMAICErAwCgOQMAIAdBAWohBwtBACAJayEKICAgDUcNAAtBACAJayEKCyAdQQFqIh0gB0kNAAsgB0EBRg0AAkAgHisDACAeKwMIIB4rAxAQgICAgAAiEr0iG0L///////////8AgyIcUCAcQn98Qv////////8HVCAbQgBTIghxciAcQoCAgICAgID4/wBRciAcQoCAgICAgID4/wBVciAcQoCAgICAgIB4fEKAgICAgICA8P8AVCAIcXJFDQBBfQ8LIAdFDQAgHisDECASoyEQIB4rAwggEqMhESAeKwMAIBKjIRIgB0F+cSEKIAdBAXEhACAhKwMAIRNBsPzYjAAhCANAIAgoAgAiC0EYbCIJQbD8iIgAaiASOQMAIAlBuPyIiABqIBE5AwAgC0EDdEGw/OiHAGogEzkDACAJQcD8iIgAaiAQOQMAIAhBBGooAgAiC0EYbCIJQbD8iIgAaiASOQMAIAlBuPyIiABqIBE5AwAgC0EDdEGw/OiHAGogEzkDACAJQcD8iIgAaiAQOQMAIAhBCGohCCAKQX5qIgoNAAsgAEUNACAIKAIAIglBGGwiCEHA/IiIAGogEDkDACAIQbj8iIgAaiAROQMAIAhBsPyIiABqIBI5AwAgCUEDdEGw/OiHAGogEzkDAAsgDEEBaiIMIAFHDQALCwJAIANFDQAgA0EDbCEOQX8hB0EAIQADQCAAQQJ0Ig9BoIC0gQBqKAIAIgkgAk8NAgJAIAlBAnRBsPz4iABqIg0oAgAiCEF/Rw0AIAlBGGwiCEGw/JiJAGooAgAhASAIQbT8mIkAaigCAEEYbCIIQcD8iIgAaisDACERIAhBuPyIiABqKwMAIRIgCEGw/IiIAGorAwAhEwJAAkACQAJAIAUNACABQQJ0QbD8+IYAaigCACEKAkACQAJAAkACQAJAIAZFDQAgCkF/Rg0EQQAhDEEAKAKk/NiGACEIRAAAAAAAAAAAIRAgCiEJA0AgCEUNBCAJQRhsIglBsPyYiQBqIQsCQCATIAlBtPyYiQBqKAIAIiBBGGwiCUGw/IiIAGorAwCiIBIgCUG4/IiIAGorAwCioCARIAlBwPyIiABqKwMAoqAgBGMNACAQRAAAAAAAAAAAIAxBAEcgIEEMbEGogOSAAGooAgAiCUVyIh0bIRQgDEEBIB0bIQwCQAJAIAkNACAMDQELICBBA3RBsPzohwBqKwMAIhAgFGQNAQsgFCEQCyAIQX9qIQggCygCCCIJQX9HDQALQQAgCDYCpPzYhgAgDEUNAUQAAAAAAAAAACEZQQAhCUQAAAAAAAAAACEYRAAAAAAAAAAAIRcDQCAIIAlGDQQgCkEYbCILQbD8mIkAaiEKAkAgC0G0/JiJAGooAgAiC0EMbEGogOSAAGooAgBFDQAgEyALQRhsIgxBsPyIiABqKwMAIhSiIBIgDEG4/IiIAGorAwAiFaKgIBEgDEHA/IiIAGorAwAiFqKgIARjDQAgC0EDdEGw/OiHAGorAwAiGkQAAAAAAAAwQKIgEGMNACAXIBYgGiAKKwMQoiIaoqAhFyAYIBUgGqKgIRggGSAUIBqioCEZCyAJQQFqIQkgCigCCCIKQX9HDQALIAggCWshCAwCCyAKQX9GDQNBACgCpPzYhgAhCEQAAAAAAAAAACEQC0QAAAAAAAAAACEZRAAAAAAAAAAAIRhEAAAAAAAAAAAhFwNAIAhFDQIgCkEYbCIJQbD8mIkAaiEKAkAgEyAJQbT8mIkAaigCACILQRhsIglBsPyIiABqKwMAIhSiIBIgCUG4/IiIAGorAwAiFaKgIBEgCUHA/IiIAGorAwAiFqKgIARjDQAgC0EDdEGw/OiHAGorAwAiGkQAAAAAAAAwQKIgEGMNACAXIBYgGkQAAAAAAADwPyAGGyAKKwMQoiIaoqAhFyAYIBUgGqKgIRggGSAUIBqioCEZCyAIQX9qIQggCigCCCIKQX9HDQALC0EAIAg2AqT82IYADAILQQBBfzYCpPzYhgAMAwtEAAAAAAAAAAAhF0QAAAAAAAAAACEYRAAAAAAAAAAAIRkLIBkgGCAXEICAgIAAIhC9IhtC////////////AIMiHFAgHEJ/fEL/////////B1QgG0IAUyIIcXIgHEKAgICAgICA+P8AUXIgHEKAgICAgICA+P8AVXIgHEKAgICAgICAeHxCgICAgICAgPD/AFQgCHFyDQEgFyAQoyERIBggEKMhEiAZIBCjIRMLAkAgAUECdEGw/NiGAGoiICgCACIMQX9GDQAgEUQAAAAAAIjDQKJEAAAAAAAA4D+gnCEVIBJEAAAAAACIw0CiRAAAAAAAAOA/oJwhFCATRAAAAAAAiMNAokQAAAAAAADgP6CcIRBBACgCpPzYhgAhCSAMIQgDQAJAIAkNAEF/IQgMBAsCQCAIQRhsIgtBoL6GhABqIgorAwBEAAAAAACIw0CiRAAAAAAAAOA/oJwgEGINACAKKwMIRAAAAAAAiMNAokQAAAAAAADgP6CcIBRiDQAgC0GwvoaEAGorAwBEAAAAAACIw0CiRAAAAAAAAOA/oJwgFWENBAsgCUF/aiEJIAhBAnRBsPzojABqKAIAIghBf0cNAAtBACAJNgKk/NiGAAsgIEEAKAKo/NiGACIINgIAQQAgCEEBajYCqPzYhgAgCEEYbCIJQaC+xoIAaiABQRhsIgpBoICEgABqKQMANwMAIAlBqL7GggBqIApBqICEgABqKQMANwMAIAlBsL7GggBqIApBsICEgABqKQMANwMAIAlBsL6GhABqIBE5AwAgCUGovoaEAGogEjkDACAJQaC+hoQAaiATOQMAIAhBAnRBsPzojABqIAw2AgAMAgsgDUF/NgIAQX4PC0EAIAlBf2o2AqT82IYACyANIAg2AgAgCEF/Rw0AQX4PCyAPQaC+xoUAaiAINgIAIABBAWoiACAORw0ACwtBACgCqPzYhgAhBwsgBwv7BgIIfwd8QQAhAgJAIABB3/J5akHg8nlJDQAgAUGg/gpLDQAgAEEDbCIDQQdxIQRBACEFAkAgA0F/akEHSQ0AIANBAnRB4P//AHEhBkEAIQdBACEFA0AgB0G4voaEAGpCADcDACAHQbC+hoQAakIANwMAIAdBqL6GhABqQgA3AwAgB0GgvoaEAGpCADcDACAFQQhqIQUgBiAHQSBqIgdHDQALCwJAIARFDQAgBUECdEGgvoaEAGohBwNAIAdBADYCACAHQQRqIQcgBEF/aiIEDQALCwJAIAFFDQAgAUEDbCEIQQAhAkGggLSBACEGQQAhAQNAIAYoAgAiByAATw0CIAZBBGooAgAiBCAATw0CIAZBCGooAgAiBSAATw0CIAdBDGwiB0GgvoaEAGoiCSAEQQxsIgRBpL7GggBqKgIAuyAHQaS+xoIAaioCALsiCqEiCyAFQQxsIgVBqL7GggBqKgIAuyAHQai+xoIAaioCALsiDKEiDaIgBEGovsaCAGoqAgC7IAyhIgwgBUGkvsaCAGoqAgC7IAqhIg6ioSIKIAkqAgC7oLY4AgAgB0GkvoaEAGoiCSAMIAVBoL7GggBqKgIAuyAHQaC+xoIAaioCALsiD6EiEKIgBEGgvsaCAGoqAgC7IA+hIg8gDaKhIgwgCSoCALugtjgCACAHQai+hoQAaiIHIA8gDqIgCyAQoqEiCyAHKgIAu6C2OAIAIARBpL6GhABqIgcgDCAHKgIAu6C2OAIAIARBqL6GhABqIgcgCyAHKgIAu6C2OAIAIARBoL6GhABqIgcgCiAHKgIAu6C2OAIAIAVBpL6GhABqIgcgDCAHKgIAu6C2OAIAIAVBqL6GhABqIgcgCyAHKgIAu6C2OAIAIAVBoL6GhABqIgcgCiAHKgIAu6C2OAIAIAZBDGohBiABQQNqIgEgCEkNAAsLQQAhAkGgvoaEACEHQQAhBQNAIAcqAgC7IAdBBGoiBCoCALsgB0EIaiIGKgIAuxCAgICAACIKvUL///////////8Ag0L/////////9/8AVQ0BAkACQCAKRAAAAAAAAAAAYQ0AIAcgByoCALsgCqO2OAIAIAQgBCoCALsgCqO2OAIAIAYgBioCALsgCqO2OAIADAELIARBgICA/AM2AgALIAdBDGohByAFQQNqIgUgA0kNAAtBASECCyACCwskAQBBgIAECxwgAAEAIAAZACAAJQAgAC0AIJ9RACCfgQAgn7EA", Ar, Mf = class extends Error {
  constructor(e) {
    super("WebAssembly is unavailable. Allow WebAssembly in your browser or try another device.", { cause: e });
  }
};
function wr() {
  try {
    return If();
  } catch (e) {
    throw new Mf(e);
  }
}
function If() {
  const e = Uint8Array.from(atob(bf), (s) => s.charCodeAt(0)), t = new WebAssembly.Module(e), { memory: n, buffer: o, build: a, meshNormals: r } = new WebAssembly.Instance(t, { env: {
    length3: Math.hypot,
    angle2: Math.atan2
  } }).exports, i = (s, l, c) => new s(n.buffer, o(l), c);
  return {
    build: a,
    meshNormals: r,
    vertices: i(Float32Array, 4, 3e5),
    directions: i(Float32Array, 5, 3e5),
    points: i(Float64Array, 0, 196608),
    faces: i(Uint32Array, 1, 196608),
    ids: i(Uint32Array, 2, 131072),
    triangles: i(Uint32Array, 3, 6e5),
    position: i(Float64Array, 4, 393216),
    normal: i(Float64Array, 5, 393216),
    index: i(Uint32Array, 6, 6e5)
  };
}
function Re(e) {
  if (!e) throw new X("Invalid polygon or geometry budget exceeded");
}
function qt(e, t, n) {
  const o = Ar ??= wr();
  Re(e.length <= 65536 && t.length <= 65536);
  for (let l = 0; l < e.length; l++) {
    const c = e[l];
    Re(c.length === 3 && c.every(Number.isFinite)), o.points.set(c, 3 * l);
  }
  let a = 0, r = 0;
  for (let l = 0; l < t.length; l++) {
    const c = t[l];
    if (Re(c.length >= 3 && a + c.length <= o.ids.length), Re(c.every((f) => Number.isInteger(f) && f >= 0 && f < e.length)), o.faces[3 * l] = a, o.faces[3 * l + 1] = a + c.length, o.faces[3 * l + 2] = c.panel ? 1 : 0, o.ids.set(c, a), c.triangles) {
      Re(r + c.triangles.length * 3 <= o.triangles.length);
      for (const f of c.triangles) {
        Re(f.length === 3);
        for (const u of f)
          Re(Number.isInteger(u) && u >= 0 && u < c.length), o.triangles[r++] = a + u;
      }
    } else {
      Re(r + (c.length - 2) * 3 <= o.triangles.length);
      for (let f = 2; f < c.length; f++)
        o.triangles[r++] = a, o.triangles[r++] = a + f - 1, o.triangles[r++] = a + f;
    }
    a += c.length;
  }
  const i = n?.args?.[0] ?? 35, s = o.build(e.length, t.length, a, r / 3, Math.cos(i * Math.PI / 180) - 1e-6, n?.op === "flat", n?.options?.weighted ?? !0);
  if (s === -2) throw new X("Degenerate face");
  return Re(s > 0), {
    position: Array.from(o.position.subarray(0, 3 * s)),
    normal: Array.from(o.normal.subarray(0, 3 * s)),
    index: Array.from(o.index.subarray(0, r))
  };
}
function Cf(e, t) {
  const n = Ar ??= wr();
  return Re(e instanceof Float32Array && t instanceof Uint32Array), Re(e.length % 3 === 0 && e.length <= 3e5 && t.length % 3 === 0 && t.length <= 54e4), n.vertices.set(e), n.triangles.set(t), Re(n.meshNormals(e.length / 3, t.length / 3)), n.directions.slice(0, e.length);
}
function Gt(e, t, n, o) {
  const a = t[0] - e[0], r = t[1] - e[1], i = t[2] - e[2], s = n[0] - e[0], l = n[1] - e[1], c = n[2] - e[2], f = o[0] - e[0], u = o[1] - e[1], d = o[2] - e[2], h = a * l * d, p = a * c * u, m = r * c * f, g = r * s * d, v = i * s * u, w = i * l * f, C = h - p + (m - g) + (v - w), b = Math.abs(h) + Math.abs(p) + Math.abs(m) + Math.abs(g) + Math.abs(v) + Math.abs(w);
  return Math.abs(C) <= 16 * Number.EPSILON * b ? 0 : Math.sign(C);
}
function zf(e, t, { corners: n, axis: o }) {
  const a = (o + 1) % 3, r = (o + 2) % 3, i = (l, c, f) => {
    const u = (c[a] - l[a]) * (f[r] - l[r]), d = (c[r] - l[r]) * (f[a] - l[a]);
    return Math.abs(u - d) <= 8 * Number.EPSILON * (Math.abs(u) + Math.abs(d)) ? 0 : Math.sign(u - d);
  }, s = i(n[0], n[1], n[2]);
  for (let l = 0; l < 3; l++) {
    const c = n[l], f = n[(l + 1) % 3];
    if (i(c, f, e) === -s && i(c, f, t) === -s) return !1;
  }
  return Math.abs(i(e, t, n[0]) + i(e, t, n[1]) + i(e, t, n[2])) !== 3;
}
function za(e, t, n) {
  const [o, a, r] = n.corners, i = Gt(o, a, r, e), s = Gt(o, a, r, t);
  if (i * s > 0) return !1;
  if (!i && !s) return zf(e, t, n);
  const l = Gt(e, t, o, a), c = Gt(e, t, a, r), f = Gt(e, t, r, o);
  return Math.min(l, c, f) >= 0 || Math.max(l, c, f) <= 0;
}
function xr(e, t) {
  const n = e.corners, o = t.corners;
  let a = 0, r;
  for (const i of o) n.includes(i) ? a++ : r = i;
  if (a === 3) return !0;
  if (a === 2) return !Gt(n[0], n[1], n[2], r) && e.normal[e.axis] * t.normal[e.axis] < 0;
  for (let i = 0; i < 3; i++) {
    const s = (i + 1) % 3;
    if ((!a || !o.includes(n[i]) && !o.includes(n[s])) && za(n[i], n[s], t) || (!a || !n.includes(o[i]) && !n.includes(o[s])) && za(o[i], o[s], e)) return !0;
  }
  return !1;
}
function En({ position: e, index: t }, n, o = !1) {
  const a = /* @__PURE__ */ new Map(), r = [], i = [];
  function s(l, c) {
    if (!l) throw new X(c + " " + n + " at player precision");
  }
  o && s(t.length <= 15e4, "Topology budget exceeded for");
  for (let l = 0; l < e.length; l += 3) {
    const c = e.slice(l, l + 3).map((u) => Math.abs(u) < 1e-13 ? 0 : Math.fround(u)), f = c.join(",");
    a.has(f) || a.set(f, {
      p: c,
      links: /* @__PURE__ */ new Map()
    }), r.push(a.get(f));
  }
  for (let l = 0; l < t.length; l += 3) {
    const c = [
      r[t[l]],
      r[t[l + 1]],
      r[t[l + 2]]
    ], f = c.map((w) => w.p), [u, d, h] = f, p = [
      0,
      1,
      2
    ].map((w) => {
      const C = (w + 1) % 3, b = (w + 2) % 3;
      return (d[C] - u[C]) * (h[b] - u[b]) - (d[b] - u[b]) * (h[C] - u[C]);
    }), m = [
      0,
      1,
      2
    ].reduce((w, C) => Math.abs(p[w]) >= Math.abs(p[C]) ? w : C);
    s(p[m] !== 0, "Collapsed triangle in");
    const g = u.map((w, C) => Math.min(w, d[C], h[C])), v = u.map((w, C) => Math.max(w, d[C], h[C]));
    i.push({
      corners: f,
      normal: p,
      axis: m,
      lo: g,
      hi: v
    });
    for (let w = 0; w < 3; w++) {
      const C = c[w].links, b = c[(w + 1) % 3];
      s(!C.has(b), "Non-manifold edge in"), C.set(b, c[(w + 2) % 3]);
    }
  }
  for (const { links: l } of a.values()) {
    const c = l.keys().next().value;
    let f = c;
    do {
      const u = l.get(f);
      s(l.delete(f), "Open edge in"), f = u;
    } while (f !== c);
    s(!l.size, "Non-manifold vertex in");
  }
  if (o) return Sf(i, s);
  i.sort((l, c) => l.lo[1] - c.lo[1]);
  for (let l = 0; l < i.length; l++) {
    const c = i[l];
    for (let f = l + 1; f < i.length; f++) {
      const u = i[f];
      if (u.lo[1] > c.hi[1]) break;
      u.lo[0] > c.hi[0] || u.hi[0] < c.lo[0] || u.lo[2] > c.hi[2] || u.hi[2] < c.lo[2] || s(!xr(c, u), "Self-intersecting");
    }
  }
}
function Sf(e, t) {
  function n(s) {
    const l = [
      1 / 0,
      1 / 0,
      1 / 0
    ], c = [
      -1 / 0,
      -1 / 0,
      -1 / 0
    ];
    for (const d of s) for (let h = 0; h < 3; h++)
      l[h] = Math.min(l[h], d.lo[h]), c[h] = Math.max(c[h], d.hi[h]);
    if (s.length <= 8) return {
      lo: l,
      hi: c,
      items: s
    };
    const f = [
      0,
      1,
      2
    ].reduce((d, h) => c[d] - l[d] >= c[h] - l[h] ? d : h);
    s.sort((d, h) => d.lo[f] + d.hi[f] - (h.lo[f] + h.hi[f]));
    const u = s.length >> 1;
    return {
      lo: l,
      hi: c,
      left: n(s.slice(0, u)),
      right: n(s.slice(u))
    };
  }
  function o(s, l) {
    for (let c = 0; c < 3; c++) if (s.hi[c] < l.lo[c] || l.hi[c] < s.lo[c]) return !1;
    return !0;
  }
  let a = 4e6;
  function r(s, l) {
    if (o(s, l))
      if (s.left)
        s === l ? (r(s.left, s.left), r(s.left, s.right), r(s.right, s.right)) : (r(s.left, l), r(s.right, l));
      else if (l.left)
        r(s, l.left), r(s, l.right);
      else for (let c = 0; c < s.items.length; c++) for (let f = s === l ? c + 1 : 0; f < l.items.length; f++) {
        t(--a >= 0, "Intersection budget exceeded for");
        const u = s.items[c], d = l.items[f];
        o(u, d) && t(!xr(u, d), "Self-intersecting");
      }
  }
  const i = n(e);
  r(i, i);
}
var Le = 1e-11, fn = (e, t) => [
  e[0] - t[0],
  e[1] - t[1],
  e[2] - t[2]
], rn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], br = ([e, t, n], [o, a, r]) => [
  t * r - n * a,
  n * o - e * r,
  e * a - t * o
];
function dt(e, t = "Degenerate Boolean boundary") {
  if (!e) throw new X(t);
}
function Sa({ points: e, faces: t }) {
  return t.map((n) => {
    const o = n.map((c) => e[c]), [a, r, i] = o, s = br(fn(r, a), fn(i, a)), l = Math.hypot(...s);
    return dt(l > 0), {
      ring: o,
      axis: s.map((c) => c / l)
    };
  });
}
function kf({ ring: e, axis: t }, n) {
  let o = e, a = 0;
  for (const { ring: [r], axis: i } of n) {
    const s = (u) => rn(fn(u, r), i);
    if (e.every((u) => Math.abs(s(u)) <= Le)) {
      a = Math.sign(rn(t, i));
      continue;
    }
    const l = [];
    let c = o.at(-1), f = s(c);
    for (const u of o) {
      const d = s(u);
      if (f > Le && d < -1e-11 || d > Le && f < -1e-11) {
        const h = f / (f - d);
        l.push(c.map((p, m) => p + h * (u[m] - p)));
      }
      d <= Le && l.push(u), c = u, f = d;
    }
    if (l.length < 3) return {};
    o = l;
  }
  return {
    inside: o,
    coincident: a
  };
}
function Bf(e, t, n) {
  const o = (s) => Math.max(...n.map((l) => e[l][s])) - Math.min(...n.map((l) => e[l][s])), a = [
    0,
    1,
    2
  ].reduce((s, l) => o(s) + Le >= o(l) ? s : l);
  function r(s) {
    const l = (p) => e[p][a], c = s.reduce((p, m) => l(p) <= l(m) + Le ? p : m), f = s.reduce((p, m) => l(p) + Le >= l(m) ? p : m);
    dt(c !== f);
    const u = s.indexOf(c), d = s.slice(u).concat(s.slice(0, u), c), h = d.indexOf(f);
    return [d.slice(0, h + 1), d.slice(h)];
  }
  const i = r(n);
  return r(t).map((s, l) => s.concat(i[l].toReversed()));
}
function Df(e, t, n) {
  const o = new Map(t.map((i, s) => [i, t[(s + 1) % t.length]])), a = [];
  for (let i = 0; i < n.length; i++) {
    const s = n[i], l = n[(i + 1) % n.length];
    o.get(s) === l ? o.delete(s) : a.push([l, s]);
  }
  if (o.size === t.length)
    return dt(!n.some((i) => o.has(i)), "Tangent Boolean boundaries"), Bf(e, t, n);
  for (const [i, s] of a)
    dt(!o.has(i)), o.set(i, s);
  const r = [];
  for (; o.size; ) {
    const i = o.keys().next().value, s = [];
    let l = i;
    do {
      s.push(l);
      const c = o.get(l);
      dt(o.delete(l)), l = c;
    } while (l !== i);
    r.push(s);
  }
  return r;
}
function Ef(e, t, n, o, a, r) {
  const i = Sa(o), s = Sa(a), l = [];
  function c(d) {
    const h = e.findIndex((p) => Math.abs(d[0] - p[0]) <= Le && Math.abs(d[1] - p[1]) <= Le && Math.abs(d[2] - p[2]) <= Le);
    return h >= 0 ? h : (dt(e.length < 384, "Boolean vertex budget exceeded"), e.push(d) - 1);
  }
  function f(d, h, p) {
    const { inside: m, coincident: g } = kf(d, h);
    if (n === "intersect" || n === "cut" && p) {
      if (!m || g < 0 || p && g) return;
      l.push({
        ring: m.map(c),
        axis: d.axis,
        reverse: n === "cut"
      });
    } else {
      const v = n === "add" ? g > 0 && !p : g < 0;
      l.push({
        ring: d.ring.map(c),
        axis: d.axis,
        hole: v ? null : m?.map(c)
      });
    }
  }
  for (const d of i) f(d, s, !1);
  for (const d of s) f(d, i, !0);
  function u(d) {
    const h = [];
    for (let p = 0; p < d.length; p++) {
      const m = d[p], g = d[(p + 1) % d.length], v = e[m], w = fn(e[g], v), C = rn(w, w);
      dt(m !== g), h.push(m);
      const b = [];
      for (let A = 0; A < e.length; A++) {
        if (A === m || A === g) continue;
        const x = fn(e[A], v), I = rn(x, w);
        if (I <= 0 || I >= C) continue;
        const z = br(x, w);
        rn(z, z) <= Le * Le * C && b.push([I, A]);
      }
      for (const [, A] of b.sort(([x], [I]) => x - I)) h.push(A);
    }
    return h;
  }
  for (const { ring: d, axis: h, hole: p, reverse: m } of l) {
    const g = u(d), v = p ? Df(e, g, u(p)) : [g], w = [
      0,
      1,
      2
    ].reduce((x, I) => Math.abs(h[x]) >= Math.abs(h[I]) ? x : I), C = (w + 1) % 3, b = (w + 2) % 3, A = Math.sign(h[w]);
    for (const x of v) {
      const I = x.map((z) => [e[z][C], e[z][b] * A]);
      for (const [z, D, y] of r(I)) {
        const B = [
          x[z],
          x[D],
          x[y]
        ];
        t.push(m ? B.reverse() : B);
      }
    }
  }
  dt(t.length, "Empty Boolean result");
}
function Pf(e) {
  En(e, "Boolean boundary");
}
var { abs: so, cos: un, hypot: Ff, PI: at, sin: dn, sqrt: jf } = Math, go = 2 * at;
function de(e, t = "Invalid solid geometry") {
  if (!e) throw new X(t);
}
var ka = ([e, t, n], [o, a, r]) => [
  e - o,
  t - a,
  n - r
], _f = ([e, t, n], [o, a, r]) => e * o + t * a + n * r, Gf = ([e, t, n], [o, a, r]) => [
  t * r - n * a,
  n * o - e * r,
  e * a - t * o
];
function He([e, t], [n, o], [a, r]) {
  const i = (n - e) * (r - t), s = (o - t) * (a - e);
  return so(i - s) <= 8 * Number.EPSILON * (so(i) + so(s)) ? 0 : Math.sign(i - s);
}
function Qn(e) {
  const [t, n] = e[0];
  let o = 0;
  for (let a = 1; a + 1 < e.length; a++) {
    const [r, i] = e[a], [s, l] = e[a + 1];
    o += (r - t) * (l - n) - (i - n) * (s - t);
  }
  return o / 2;
}
function Rf(e, t, n, o) {
  for (let a = 0; a < 2; a++) if (Math.max(e[a], t[a]) < Math.min(n[a], o[a]) || Math.max(n[a], o[a]) < Math.min(e[a], t[a])) return !1;
  return He(e, t, n) * He(e, t, o) <= 0 && He(n, o, e) * He(n, o, t) <= 0;
}
function it(e) {
  const t = e.length, n = [], o = [];
  de(t >= 3 && t <= 128, "Invalid polygon length");
  for (let a = 0; a < t; a++) {
    const r = e[a], i = e[(a + 1) % t], s = e[(a + 2) % t];
    de(r.length === 2 && r.every(Number.isFinite)), He(r, i, s) || de((i[0] - r[0]) * (s[0] - i[0]) + (i[1] - r[1]) * (s[1] - i[1]) > 0, "Repeated or reversed edge");
    for (let l = a + 2; l < t; l++)
      a === 0 && l === t - 1 || de(!Rf(r, i, e[l], e[(l + 1) % t]), "Self-intersecting polygon");
    n.push(a);
  }
  for (; n.length > 3; ) {
    const a = n.length;
    for (let r = 0; r < a; r++) {
      const i = n[(r + a - 1) % a], s = n[r], l = n[(r + 1) % a];
      if (!(He(e[i], e[s], e[l]) <= 0) && !n.some((c) => c !== i && c !== s && c !== l && He(e[i], e[s], e[c]) >= 0 && He(e[s], e[l], e[c]) >= 0 && He(e[l], e[i], e[c]) >= 0)) {
        o.push([
          i,
          s,
          l
        ]), n.splice(r, 1);
        break;
      }
    }
    de(n.length < a, "Invalid polygon winding");
  }
  return de(He(...n.map((a) => e[a])) > 0, "Degenerate polygon"), o.push(n), o;
}
function rt(e, t) {
  return [
    [-e, -t],
    [e, -t],
    [e, t],
    [-e, t]
  ];
}
function Ge(e, t, n) {
  return t.map(([o, a]) => e.push([
    o,
    n,
    -a
  ]) - 1);
}
function Pn(e, t, n = [0, 0]) {
  return de(Number.isInteger(e) && e >= 3 && e <= 32, "Invalid segment count"), Array.from({ length: e }, (o, a) => [n[0] + t * un(go * a / e), n[1] + t * dn(go * a / e)]);
}
function Ct(e, t, n) {
  const o = Math.max(t.length, n.length);
  for (let a = 0; a < o; a++) {
    const r = (a + 1) % o;
    t.length === 1 ? e.push([
      t[0],
      n[r],
      n[a]
    ]) : n.length === 1 ? e.push([
      t[a],
      t[r],
      n[0]
    ]) : e.push([
      t[a],
      t[r],
      n[r],
      n[a]
    ]);
  }
}
function Te(e, t, n, o = !1) {
  const a = o ? t.toReversed() : t.slice();
  n && (a.triangles = o ? n.map(([r, i, s]) => [
    t.length - 1 - s,
    t.length - 1 - i,
    t.length - 1 - r
  ]) : n), e.push(a);
}
function To(e, t, n, o, a, r = !1, i = !1) {
  de(a > o, "Invalid extrusion height"), (i ? Qn(n) : n.reduce((u, [d, h], p) => {
    const [m, g] = n[(p + 1) % n.length];
    return u + d * g - h * m;
  }, 0)) < 0 && (n = n.toReversed());
  const s = it(n), l = (u) => r ? n.map(([d, h]) => e.push([
    d,
    h,
    u
  ]) - 1) : Ge(e, n, u), c = l(o), f = l(a);
  Te(t, c, s, !0), Te(t, f, s), Ct(t, c, f);
}
function Lf(e, t) {
  const a = 0.4 - 5e-3 * Math.tan(at / 32), r = Array.from({ length: 15 }, (i, s) => [-0.4 * un((s + 1) * at / 16), 0.4 * dn((s + 1) * at / 16)]);
  To(e, t, [
    [-0.5, -0.5],
    [-0.4, -0.5],
    [-0.4, 5e-3],
    [-a, 5e-3],
    ...r,
    [a, 5e-3],
    [0.4, 5e-3],
    [0.4, -0.5],
    [0.5, -0.5],
    [0.5, 0.5],
    [-0.5, 0.5]
  ], -0.5, 0.5, !0);
}
function sn(e, t, [n, o, a]) {
  const r = rt(n / 2, o / 2), i = Ge(e, r, -a / 2), s = Ge(e, r, a / 2);
  t.push(s, [
    i[0],
    i[3],
    i[2],
    i[1]
  ]);
  for (const l of [
    0,
    2,
    3,
    1
  ]) {
    const c = (l + 1) % 4;
    t.push([
      i[l],
      i[c],
      s[c],
      s[l]
    ]);
  }
}
function Tf(e, t, n) {
  const o = (1 + jf(5)) / 2, a = n / Ff(1, o), r = o * a;
  for (const i of [-1, 1]) {
    const s = i * a, l = i * r;
    e.push([
      s,
      0,
      l
    ], [
      l,
      a,
      0
    ], [
      0,
      r,
      s
    ], [
      -s,
      0,
      l
    ], [
      0,
      -r,
      s
    ], [
      l,
      -a,
      0
    ]);
  }
  for (const i of [0, 6]) {
    const s = (l) => i + 1 + l % 5;
    for (let l = 0; l < 5; l++) t.push([
      i,
      s(l),
      s(l + 1)
    ]);
    for (let l = 0; l < 5; l++) {
      const c = i === 0 ? 6 - l : l;
      t.push([
        s(c + 1),
        s(c),
        6 - i + 1 + (6 - c) % 5
      ]);
    }
  }
}
function Mr(e, t, n, o, a, r) {
  const i = Ge(e, Pn(n, o), -r / 2), s = a === 0 ? [e.push([
    0,
    r / 2,
    0
  ]) - 1] : Ge(e, Pn(n, a), r / 2);
  Ct(t, i, s), Te(t, i, null, !0), a > 0 && Te(t, s);
}
function Ba(e, t, n, o, a, r) {
  const i = a === 0, s = [];
  for (let l = 0; l < (i ? o + 1 : o); l++) {
    const c = i ? at * (l / o - 0.5) : go * l / o, f = r * dn(c);
    i && (l === 0 || l === o) ? s.push([e.push([
      0,
      f,
      0
    ]) - 1]) : s.push(Ge(e, Pn(n, a + r * un(c)), f));
  }
  for (let l = 0; l < o; l++) Ct(t, s[l], s[(l + 1) % s.length]);
}
function Qf({ op: e, args: t = [], options: n = {} }, o = [], a, r = [], i = !1) {
  const s = [], l = [], c = n.segs ?? 32, f = n.rings ?? 16;
  if (de(Number.isInteger(c) && c >= 3 && c <= 32 && Number.isInteger(f) && f >= 3 && f <= 32), de(o.length === 0 || e === "box" && o.length === 1, "Unsupported topology edit"), e === "arch") Lf(s, l);
  else if (e === "extrude2d") {
    const [d, h, p] = t;
    de(Array.isArray(d) && d.length >= 3 && d.length <= 64, "Invalid profile length"), To(s, l, d.map(([m, g]) => [m / 1e3, g / 1e3]), h / 1e3, p / 1e3, !1, i);
  } else {
    const d = t.map((g) => g / 1e3), [h, p, m] = d;
    if (de(h > 0), e === "icosphere")
      de(n.subdiv === 0, "Unsupported icosphere subdivision"), Tf(s, l, h);
    else if (e === "box")
      de(p > 0 && m > 0), o.length ? o[0].op === "bevel" ? Kf(s, l, d, o[0]) : Wf(s, l, d, o[0]) : sn(s, l, d);
    else if (e === "cyl" || e === "cone") {
      const g = e === "cyl" ? h : p, v = e === "cyl" ? p : m;
      de(g >= 0 && v > 0), Mr(s, l, c, h, g, v);
    } else if (e === "sphere") Ba(s, l, c, f, 0, h);
    else if (e === "torus")
      de(p > 0 && p < h, "Invalid torus radii"), Ba(s, l, c, f, h, p);
    else throw Error("Unsupported solid");
  }
  for (const { args: [d, h, p] } of r) for (const m of s)
    m[0] *= d, m[1] *= p, m[2] *= h;
  const u = qt(s, l, a);
  return o.length && o[0].op !== "bevel" && Pf(u), u;
}
function Uf(e, t, n, o, a, r) {
  const i = [
    n[0][0],
    o[0][0],
    o[1][0],
    n[1][0]
  ], s = [
    n[0][1],
    o[0][1],
    o[2][1],
    n[2][1]
  ].map((l) => Ge(e, i.map((c) => [c, l]), a));
  for (let l = 0; l < 3; l++) for (let c = 0; c < 3; c++) (l !== 1 || c !== 1) && Te(t, [
    s[l][c],
    s[l][c + 1],
    s[l + 1][c + 1],
    s[l + 1][c]
  ], null, r);
  return {
    frame: [
      ...s[0],
      s[1][3],
      s[2][3],
      ...s[3].toReversed(),
      s[2][0],
      s[1][0]
    ],
    hole: [
      s[1][1],
      s[1][2],
      s[2][2],
      s[2][1]
    ]
  };
}
function Nf(e, t, n, o, a, r) {
  const i = Ge(e, n, a), s = Ge(e, o, a), l = Math.floor(o.length / 2), c = [[[
    1,
    2,
    3
  ], Array.from({ length: l + 1 }, (f, u) => l - u)], [[
    3,
    0,
    1
  ], Array.from({ length: o.length - l + 1 }, (f, u) => (o.length - u) % o.length)]];
  for (const [f, u] of c) {
    const d = f.map((h) => n[h]).concat(u.map((h) => o[h]));
    Te(t, f.map((h) => i[h]).concat(u.map((h) => s[h])), it(d), r);
  }
  return {
    frame: i,
    hole: s
  };
}
function Of(e, t, n, o, a, r, i, s) {
  const l = a.map((u, d) => d === 0 ? r[0] <= u : r[1] >= u), c = [], f = a.map((u, d) => {
    const h = d === 0;
    if (l[d]) {
      const m = (s ? Nf : Uf)(e, t, n, o, u, h);
      return c.push(m.hole), m.frame;
    }
    const p = Ge(e, n, u);
    return Te(t, p, null, h), p;
  });
  if (f[0].length === f[1].length) Ct(t, ...f);
  else {
    const u = f[0].length > 4, [d, h] = u ? f.toReversed() : f;
    for (let p = 0; p < 4; p++) {
      const m = (p + 1) % 4;
      Te(t, [
        d[p],
        d[m],
        h[3 * m],
        h[3 * p + 2],
        h[3 * p + 1],
        h[3 * p]
      ], [
        [
          0,
          1,
          2
        ],
        [
          0,
          2,
          3
        ],
        [
          0,
          3,
          4
        ],
        [
          0,
          4,
          5
        ]
      ], u);
    }
  }
  if (c.length === 1) {
    const u = i ? l[0] : l[1], d = Ge(e, o, r[u ? 0 : 1]);
    Te(t, d, null, i === u), u ? c.unshift(d) : c.push(d);
  }
  i ? Ct(t, ...c) : Ct(t, ...c.toReversed());
}
function qf(e, t, n, o, a) {
  const r = n.map((f, u) => [.../* @__PURE__ */ new Set([...f, ...o[u]])].sort((d, h) => d - h)), i = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), l = ([f, u, d]) => f + 4 * u + 16 * d;
  for (let f = 0; f < r[0].length - 1; f++) for (let u = 0; u < r[1].length - 1; u++) for (let d = 0; d < r[2].length - 1; d++) {
    const h = [
      f,
      u,
      d
    ], p = (v) => h.every((w, C) => r[C][w] >= v[C][0] && r[C][w + 1] <= v[C][1]), m = p(n), g = p(o);
    (a === "cut" ? m && !g : a === "add" ? m || g : m && g) && i.set(l(h), h);
  }
  de(i.size, "Empty box result");
  function c(f) {
    const u = l(f);
    return s.has(u) || s.set(u, e.push([
      r[0][f[0]],
      r[2][f[2]],
      -r[1][f[1]]
    ]) - 1), s.get(u);
  }
  for (const f of i.values()) for (let u = 0; u < 3; u++) for (const d of [-1, 1]) {
    const h = f.slice();
    if (h[u] += d, h[u] >= 0 && h[u] < r[u].length - 1 && i.has(l(h))) continue;
    const p = f.slice(), m = (u + 1) % 3, g = (u + 2) % 3;
    d > 0 && p[u]++;
    const v = c(p);
    p[m]++;
    const w = c(p);
    p[g]++;
    const C = c(p);
    p[m]--, Te(t, [
      v,
      w,
      C,
      c(p)
    ], null, d < 0);
  }
}
function Wf(e, t, n, { op: o, args: [a], options: r = {} }) {
  const i = a.op !== "box";
  de([
    "cut",
    "add",
    "intersect"
  ].includes(o) && [
    "box",
    "cyl",
    "cone"
  ].includes(a.op), "Unsupported boolean");
  const s = (r.at ?? [
    0,
    0,
    0
  ]).map((A) => A / 1e3), [l, c, f] = a.args.map((A) => A / 1e3), u = a.op === "cone" ? c : l, d = a.op === "cyl" ? c : f, h = a.options?.segs ?? 32, p = 2 * Math.max(l, u), m = i ? [
    p,
    p,
    d
  ] : [
    l,
    c,
    f
  ];
  de(l > 0 && u >= 0 && m.every((A) => A > 0 && Number.isFinite(A))), de(!i || Number.isInteger(h) && h >= 3 && h <= 32, "Invalid Boolean segments");
  const g = n.map((A) => [-A / 2, A / 2]), v = m.map((A, x) => [s[x] - A / 2, s[x] + A / 2].map((I) => g[x].find((z) => Math.abs(z - I) < 1e-12) ?? I)), w = [
    0,
    1,
    2
  ].map((A) => v[A][0] <= g[A][0]), C = [
    0,
    1,
    2
  ].map((A) => v[A][1] >= g[A][1]), b = v.map(([A, x], I) => Math.min(x, g[I][1]) - Math.max(A, g[I][0]));
  if (b.some((A) => A <= 0)) {
    if (o === "cut") return sn(e, t, n);
    de(o === "add", "Non-overlapping Boolean tool");
  }
  if (o === "add" && v.every(([A, x], I) => A >= g[I][0] && x <= g[I][1])) return sn(e, t, n);
  if ((!i || a.op === "cyl" && o === "cut") && o !== "intersect" && !w[0] && !w[1] && !C[0] && !C[1] && (w[2] || C[2]) && b[2] > 0 && (o === "cut" || w[2] !== C[2])) Of(e, t, rt(n[0] / 2, n[1] / 2), i ? Pn(h, l, s) : rt(l / 2, c / 2).map(([A, x]) => [A + s[0], x + s[1]]), g[2], v[2], o === "add", i);
  else if (i) {
    const A = {
      points: [],
      faces: []
    }, x = {
      points: [],
      faces: []
    };
    sn(A.points, A.faces, n), Mr(x.points, x.faces, h, l, u, d);
    for (const I of x.points)
      I[0] += s[0], I[1] += s[2], I[2] -= s[1];
    Ef(e, t, o, A, x, it);
  } else qf(e, t, g, v, o);
}
function Vf(e, t, n) {
  const o = Math.SQRT2, a = e * e + t * t + n * n + o * (e * t + t * n + n * e);
  return [
    e * (e + o * (t + n)) / a,
    t * (t + o * (n + e)) / a,
    n * (n + o * (e + t)) / a
  ];
}
function Hf(e, t, n, o, a) {
  const r = /* @__PURE__ */ new Map();
  function i(l, c) {
    const f = l.concat(c).join(",");
    if (!r.has(f)) {
      const u = Vf(...c).map((d, h) => l[h] * (n[h] - o + o * d));
      r.set(f, e.push(u) - 1);
    }
    return r.get(f);
  }
  function s(l) {
    const [c, f, u] = l.map((d) => e[d]);
    _f(c, Gf(ka(f, c), ka(u, c))) < 0 && l.reverse(), t.push(l);
  }
  for (let l = 0; l < 3; l++) {
    const c = (l + 1) % 3, f = (l + 2) % 3;
    for (const u of [-1, 1]) {
      const d = [
        0,
        0,
        0
      ];
      d[l] = a, s(rt(1, 1).map(([h, p]) => {
        const m = [
          u,
          u,
          u
        ];
        return m[c] = h, m[f] = p, i(m, d);
      })), t.at(-1).panel = !0;
    }
    for (const [u, d] of rt(1, 1)) {
      const h = [
        1,
        1,
        1
      ];
      h[c] = u, h[f] = d;
      const p = (m, g) => {
        const v = [
          0,
          0,
          0
        ];
        return v[c] = a - g, v[f] = g, h[l] = m, i(h, v);
      };
      for (let m = 0; m < a; m++) s([
        p(-1, m),
        p(1, m),
        p(1, m + 1),
        p(-1, m + 1)
      ]);
    }
  }
  for (const [l, c] of rt(1, 1)) for (const f of [-1, 1]) {
    const u = (d, h) => i([
      l,
      c,
      f
    ], [
      a - d - h,
      d,
      h
    ]);
    for (let d = 0; d < a; d++) for (let h = 0; h < a - d; h++)
      s([
        u(d, h),
        u(d + 1, h),
        u(d, h + 1)
      ]), d + h + 1 < a && s([
        u(d + 1, h),
        u(d + 1, h + 1),
        u(d, h + 1)
      ]);
  }
}
function Kf(e, t, [n, o, a], { args: [r, i], options: s = {} }) {
  const l = i / 1e3, c = s.segs ?? 1, f = n / 2, u = a / 2, d = o / 2;
  if (de(Number.isInteger(c) && c >= 1 && c <= 4 && l > 0 && l < Math.min(f, d), "Invalid bevel dimensions"), r === "all")
    de(l < u, "Bevel exceeds half the height"), Hf(e, t, [
      f,
      u,
      d
    ], l, c);
  else if (r === "vertical") {
    const h = rt(f - l, d - l), p = [
      [-1, 0],
      [0, -1],
      [1, 0],
      [0, 1]
    ], m = [];
    for (let g = 0; g < 4; g++) {
      const [v, w] = h[g], C = p[g], b = p[(g + 1) % 4];
      for (let A = 0; A <= c; A++) {
        const x = un(at * A / (2 * c)), I = dn(at * A / (2 * c));
        m.push([v + l * (C[0] * x + b[0] * I), w + l * (C[1] * x + b[1] * I)]);
      }
    }
    To(e, t, m, -u, u);
  } else {
    de((r === "top_rim" || r === "bottom_rim") && l < a, "Invalid bevel rim");
    const h = r === "top_rim" ? 1 : -1, p = [Ge(e, rt(f, d), -h * u)];
    for (let m = 0; m <= c; m++) {
      const g = un(at * m / (2 * c)), v = dn(at * m / (2 * c));
      p.push(Ge(e, rt(f - l + l * g, d - l + l * g), h * (u - l + l * v)));
    }
    h < 0 && p.reverse(), Te(t, p[0], null, !0), Te(t, p.at(-1));
    for (let m = 1; m < p.length; m++) Ct(t, p[m - 1], p[m]);
    for (const m of t)
      m.length < 3 || (m.panel = [
        0,
        1,
        2
      ].some((g) => m.every((v) => e[v][g] === e[m[0]][g])));
  }
}
function Oe(e, t) {
  if (!e) throw new X(t);
}
function Ir(e) {
  let t = 0, n = e.at(-1);
  for (const o of e)
    t += n[0] * o[1] - n[1] * o[0], n = o;
  return t / 2;
}
var ft = (e, t) => [
  e[0] - t[0],
  e[1] - t[1],
  e[2] - t[2]
], Rt = ([e, t, n], [o, a, r]) => [
  t * r - n * a,
  n * o - e * r,
  e * a - t * o
], Ve = ([e, t, n], [o, a, r]) => e * o + t * a + n * r;
function Fn(e, t) {
  if (t.length !== 4) return t;
  const [n, o, a, r] = t.map((v) => e[v]), i = ft(a, n), s = ft(r, o), l = Rt(i, s), c = ft(o, n), f = ft(a, o), u = ft(r, a), d = ft(n, r), h = Ve(l, Rt(c, f)) > 0 && Ve(l, Rt(u, d)) > 0, p = Ve(l, Rt(f, u)) > 0 && Ve(l, Rt(d, c)) > 0;
  !h && !p && Oe(Math.abs(Ve(l, c)) > 1e-12 * Math.sqrt(Ve(l, l) * Ve(c, c)), "Crossed or collapsed quad");
  const m = Ve(i, i), g = Ve(s, s);
  return (h !== p ? p : g < m * (1 - 1e-12)) ? [
    t[1],
    t[2],
    t[3],
    t[0]
  ] : t;
}
function Yf(e, t, n) {
  Oe(e.length <= 32 && Number.isInteger(t) && t >= 3 && t <= 32, "Invalid revolution segments");
  const o = e.filter(([d, h], p) => (Oe(d >= 0, "Negative radius"), !p || d !== e[p - 1][0] || h !== e[p - 1][1])), [a, r] = o[0], [i, s] = o.at(-1);
  a === i && r === s ? o.pop() : (a && o.unshift([0, r]), i && o.push([0, s]));
  const l = n && o.length ? Qn(o) : Ir(o);
  Oe(l !== 0, "Degenerate revolution profile"), it(l > 0 ? o : o.toReversed());
  const c = [], f = [], u = o.map(([d, h], p) => d === 0 ? (Oe(o[(p + 1) % o.length][0] === 0 || o[(p + o.length - 1) % o.length][0] === 0, "Revolution pinches at axis"), [c.push([
    0,
    0,
    h
  ]) - 1]) : Array.from({ length: t }, (m, g) => {
    const v = 2 * Math.PI * g / t;
    return c.push([
      d * Math.cos(v),
      d * Math.sin(v),
      h
    ]) - 1;
  }));
  for (let d = 0; d < u.length; d++) {
    const h = u[d], p = u[(d + 1) % u.length];
    if (!(h.length === 1 && p.length === 1))
      for (let m = 0; m < t; m++) {
        const g = (m + 1) % t, v = h.length === 1 ? [
          h[0],
          p[g],
          p[m]
        ] : p.length === 1 ? [
          h[m],
          h[g],
          p[0]
        ] : [
          h[m],
          h[g],
          p[g],
          p[m]
        ];
        f.push(l > 0 ? v : v.reverse());
      }
  }
  return {
    points: c,
    faces: f
  };
}
function $f(e, t) {
  let n = 1 / 0, o = 0;
  for (let a = 0; a < t.length; a++) {
    let r = 0;
    for (let i = 0; i < t.length; i++) {
      const [s, l] = e[i], [c, f] = t[(a + i) % t.length];
      r += (s - c) ** 2 + (l - f) ** 2;
    }
    r < n && (n = r, o = a);
  }
  return t.slice(o).concat(t.slice(0, o));
}
function Jf(e) {
  it(e);
  const t = e.map(([r, i], s) => {
    const [l, c] = e[(s + 1) % e.length];
    return Math.hypot(l - r, c - i);
  }), n = t.reduce((r, i) => r + i, 0);
  let o = 0, a = 0;
  return e.map((r, i) => {
    const s = n * i / e.length;
    for (; o + 1 < e.length && a + t[o] < s; ) a += t[o++];
    const l = e[o], c = e[(o + 1) % e.length], f = (s - a) / t[o];
    return f < 1e-12 ? l : f > 1 - 1e-12 ? c : [l[0] + f * (c[0] - l[0]), l[1] + f * (c[1] - l[1])];
  });
}
function Xf(e, t = !0, n) {
  const o = [], a = [], r = [], i = e[0][1].length;
  Oe(i >= 3 && i <= 48 && e.length <= 16, "Invalid loft dimensions");
  let s, l;
  for (const [c, f] of e.toSorted(([u], [d]) => u - d)) {
    Oe(c !== l && f.length === i, "Invalid loft section");
    const u = (n ? Qn(f) : Ir(f)) > 0 ? f : [f[0], ...f.slice(1).reverse()], d = t ? u : Jf(u), h = s ? $f(s, d) : d, p = it(h), m = h.map(([g, v]) => o.push([
      g,
      v,
      c
    ]) - 1);
    if (s) for (let g = 0; g < i; g++) {
      const v = m[g], w = m[(g + 1) % i];
      a.push([
        v - i,
        w - i,
        w,
        v
      ]);
    }
    if (!s || o.length === e.length * i) {
      const g = s ? m : m.toReversed();
      i > 4 && (g.triangles = s ? p : it(h.toReversed().map(([v, w]) => [v, -w]))), r.push(g);
    }
    s = h, l = c;
  }
  return {
    points: o,
    faces: a.concat(r)
  };
}
function Zf(e, { t, thickness: n = t, wrap_u: o = !1 }) {
  const a = e[0].length, r = e.length;
  Oe(a >= (o ? 3 : 2) && a <= 24 && r <= 24 && n > 0 && e.every((p) => p.length === a), "Invalid sheet grid or thickness");
  const i = e.flat(), s = i.length, l = [], c = i.map(() => [
    0,
    0,
    0
  ]);
  for (let p = 0; p < r - 1; p++) for (let m = 0; m < (o ? a : a - 1); m++) {
    const g = p * a + m, v = p * a + (m + 1) % a, w = v + a, C = g + a, b = [
      g,
      v,
      w,
      C
    ], A = Rt(ft(i[w], i[g]), ft(i[C], i[v]));
    Oe(Ve(A, A) > 0, "Degenerate sheet cell");
    for (const x of b) for (let I = 0; I < 3; I++) c[x][I] += A[I];
    l.push(b);
  }
  const f = c.map((p) => {
    const m = Math.hypot(...p);
    return Oe(m > 0, "Undefined sheet normal"), p.map((g) => g * n / (2 * m));
  }), u = (p) => i.map((m, g) => m.map((v, w) => v + p * f[g][w])), d = u(1).concat(u(-1)), h = [];
  for (const [p, m, g, v] of l) h.push([
    p,
    m,
    g,
    v
  ], [
    p + s,
    v + s,
    g + s,
    m + s
  ]);
  for (let p = 0; p < (o ? a : a - 1); p++) {
    const m = (p + 1) % a, g = s - a + p, v = s - a + m;
    h.push([
      p,
      p + s,
      m + s,
      m
    ], [
      g,
      v,
      v + s,
      g + s
    ]);
  }
  if (!o) for (let p = 0; p < r - 1; p++) {
    const m = p * a, g = m + a - 1;
    h.push([
      m,
      m + a,
      m + a + s,
      m + s
    ], [
      g,
      g + s,
      g + a + s,
      g + a
    ]);
  }
  return {
    points: d,
    faces: h
  };
}
function eu({ op: e, args: t, options: n = {} }, o, a = [], r = !1) {
  const i = t[0];
  Oe(Array.isArray(i) && i.length >= 2, "Incomplete surface");
  let s;
  if (e === "revolve") s = Yf(i, n.segs ?? 32, r);
  else if (e === "loft") s = Xf(i, n.exact, r);
  else if (e === "sheet") s = Zf(i, n);
  else throw Error("Unsupported surface");
  for (const { args: u } of a) for (const d of s.points) for (let h = 0; h < 3; h++) d[h] *= u[h];
  const l = s.faces.map((u) => Fn(s.points, u)), c = s.points.map(([u, d, h]) => [
    u / 1e3,
    h / 1e3,
    -d / 1e3
  ]), f = qt(c, l, o);
  return e === "loft" && !r && En(f, "loft"), f;
}
var _e = ([e, t, n], [o, a, r]) => [
  e + o,
  t + a,
  n + r
], Ie = ([e, t, n], [o, a, r]) => [
  e - o,
  t - a,
  n - r
], Fe = ([e, t, n], o) => [
  e * o,
  t * o,
  n * o
], De = ([e, t, n], [o, a, r]) => e * o + t * a + n * r, hn = ([e, t, n], [o, a, r]) => [
  t * r - n * a,
  n * o - e * r,
  e * a - t * o
], jn = (e) => De(e, e), Cr = (e, t, n) => _e(Fe(e, 1 - n), Fe(t, n));
function xt(e) {
  const t = Math.sqrt(jn(e));
  if (!(t > 1e-12)) throw new X("Degenerate path or section");
  return Fe(e, 1 / t);
}
function tu(e, t) {
  const n = e.slice();
  for (let o = n.length - 1; o > 0; o--) for (let a = 0; a < o; a++) n[a] = Cr(n[a], n[a + 1], t);
  return n[0];
}
function nu(e, t, n) {
  const o = e.length - n, a = t * o, r = Math.min(Math.floor(a), o - 1), i = e.slice(r, r + n + 1);
  for (let s = 1; s <= n; s++) for (let l = n; l >= s; l--) {
    const c = Math.max(0, r + l - n), f = Math.min(o, r + l + 1 - s);
    i[l] = Cr(i[l - 1], i[l], (a - c) / (f - c));
  }
  return i[n];
}
function ou(e, { twist: t = 0, scale_end: n = 1 }) {
  if (!Number.isFinite(t) || Math.abs(t) > 360) throw new X("Invalid sweep twist");
  if (!t) return 1;
  let o = 0, a = 0, r = 1 / 0;
  for (let u = 0; u < e.length; u++) {
    const [d, h] = e[u], p = (u + 1) % e.length, m = e[p][0] - d, g = e[p][1] - h, v = m * m + g * g;
    if (!v) throw new X("Repeated section vertex");
    a = Math.max(a, Math.hypot(d, h)), o = Math.max(o, Math.sqrt(v));
    for (let w = 0; w < e.length; w++) if (w !== u && w !== p) {
      const C = e[w][0] - d, b = e[w][1] - h, A = Math.max(0, Math.min(1, (C * m + b * g) / v));
      r = Math.min(r, Math.hypot(C - A * m, b - A * g));
    }
  }
  const i = Math.abs(t) * Math.PI / 180, s = Math.abs(n - 1) / Math.min(n, 1), l = o * i / 16, c = a * (i * i / 8 + i * s / 4) + l * s, f = r / 100;
  return Math.ceil(Math.max(Math.abs(t) / 8, (l + Math.sqrt(l * l + 4 * c * f)) / (2 * f)));
}
function au(e, t, n) {
  const o = (f) => {
    const u = Math.ceil(t / f);
    if (!(n * (12 * u * f + 2) <= 131072)) throw new X("Sweep accuracy exceeds geometry budget");
    return u;
  };
  if (Array.isArray(e)) {
    if (e.length < 2 || e.length > 48) throw new X("Invalid path length");
    return {
      samples: e,
      steps: o(e.length - 1)
    };
  }
  const { op: a, args: [r], options: i = {} } = e, s = i.segs ?? (a === "bezier" ? 24 : 32);
  if (!["bezier", "nurbs"].includes(a) || !Number.isInteger(s) || s < 3 || s > 48) throw new X("Invalid curve");
  const l = i.degree ?? 3;
  if (r.length < (a === "bezier" ? 2 : 4) || r.length > 12 || ![2, 3].includes(l)) throw new X("Invalid curve controls");
  const c = s * o(s);
  return {
    samples: Array.from({ length: c + 1 }, (f, u) => a === "bezier" ? tu(r, u / c) : nu(r, u / c, l)),
    steps: 1
  };
}
function ru(e, t, n, o) {
  const a = [0];
  let r = n;
  for (let f = 0; f < t.length; f++) {
    const u = (f + 1) % t.length, d = t[f], h = t[u], p = _e(d, h), m = De(d, p);
    if (!(m > 1e-12)) throw new X("Path turns back on itself");
    r = xt(Ie(r, Fe(p, De(r, h) / m))), a.push(a[f] + Math.sqrt(jn(Ie(e[u], e[f]))));
  }
  const i = Math.atan2(De(t[0], hn(n, r)), De(n, r)), s = 2 * Math.PI / o, l = Math.round(i / s), c = l * s - i;
  return {
    shift: (l + o) % o,
    angles: a.map((f) => c * f / a.at(-1))
  };
}
function su(e, t, n, o, a, r) {
  const i = e.length, s = o ? i : i - 1, l = Array.from({ length: s }, (g, v) => xt(Ie(e[(v + 1) % i], e[v]))), c = l[0], f = n ? [
    0,
    1,
    0
  ] : [
    0,
    0,
    1
  ], u = o ? xt(Ie(e[1], e.at(-1))) : c;
  let d = xt(hn(u, Math.abs(De(u, f)) < 0.9 ? f : [
    1,
    0,
    0
  ]));
  o && (d = xt(Ie(d, Fe(_e(u, c), De(d, c) / (1 + De(u, c))))));
  const h = r && o ? ru(e, l, d, t.length) : null, p = [];
  for (let g = 0; g < i; g++) {
    const v = l[g - 1] ?? (o ? l.at(-1) : c), w = l[g] ?? v, C = _e(v, w), b = g === 0 ? w : v, A = De(b, C);
    if (!(A > 1e-12)) throw new X("Path turns back on itself");
    const x = hn(b, d), I = g / s, z = h ? h.angles[g] : (a.twist ?? 0) * Math.PI / 180 * I, D = 1 + ((a.scale_end ?? 1) - 1) * I, y = Math.cos(z) * D, B = Math.sin(z) * D;
    for (const [M, S] of t) {
      const P = _e(Fe(d, M * y - S * B), Fe(x, M * B + S * y));
      p.push(_e(e[g], Ie(P, Fe(b, De(P, C) / A))));
    }
    g > 0 && (d = xt(Ie(d, Fe(C, De(d, w) / A))));
  }
  const m = t.length;
  for (let g = 0; g < s; g++) {
    const v = (g + 1) % i, w = v === 0 ? h?.shift ?? 0 : 0;
    for (let C = 0; C < m; C++) {
      const b = p[g * m + C], A = p[v * m + (C + w) % m];
      if (De(Ie(A, b), l[g]) <= 0) throw new X("Path too short for miter");
    }
  }
  return {
    vertices: p,
    shift: h?.shift ?? 0
  };
}
function iu(e, t, n, o, { twist: a, scale_end: r = 1 }) {
  const i = e.length - 1, s = [];
  for (let l = 0; l < i; l++) {
    const c = xt(Ie(e[l + 1], e[l])), f = 1 + (r - 1) * l / i;
    for (let u = 0; u < o; u++) {
      const d = u / o, h = a * Math.PI / 180 * d / i, p = 1 + (r - 1) * d / (f * i), m = Math.cos(h) * p - 1, g = Math.sin(h) * p;
      for (let v = 0; v < n; v++) {
        const w = t[l * n + v], C = t[(l + 1) * n + v];
        if (!u) {
          s.push(w);
          continue;
        }
        const b = Ie(w, e[l]), A = Ie(b, Fe(c, De(b, c))), x = _e(Fe(A, m), Fe(hn(c, A), g));
        s.push(_e(w, _e(x, Fe(c, d * De(Ie(C, w), c)))));
      }
    }
  }
  s.push(...t.slice(-n));
  for (let l = 0; l < s.length; l += n) {
    const c = s[l];
    let f = [
      0,
      0,
      0
    ];
    for (let u = 2; u < n; u++) f = _e(f, hn(Ie(s[l + u - 1], c), Ie(s[l + u], c)));
    for (let u = 0; u < n; u++) if (l && De(f, Ie(s[l - n + u], c)) >= 0 || l + n < s.length && De(f, Ie(s[l + n + u], c)) <= 0) throw new X("Overlapping sweep sections");
  }
  return s;
}
function cu(e, t, n, o, a) {
  const r = t.length, i = e.length / r, s = [];
  for (let l = 0; l < (n ? i : i - 1); l++) {
    const c = l * r, f = (l + 1) % i * r, u = f === 0 ? a : 0;
    for (let d = 0; d < r; d++) {
      const h = (d + 1) % r, p = [
        c + h,
        f + (h + u) % r,
        f + (d + u) % r,
        c + d
      ];
      if (!o) {
        s.push(Fn(e, p));
        continue;
      }
      const [m, g, v, w] = p.map((b) => e[b]), C = e.push(Fe(_e(_e(m, v), _e(g, w)), 0.25)) - 1;
      for (let b = 0; b < 4; b++) s.push([
        p[b],
        p[(b + 1) % 4],
        C
      ]);
    }
  }
  if (!n) for (const l of [!1, !0]) {
    const c = t.map((d, h) => l ? (i - 1) * r + h : r - 1 - h), f = l ? t : t.toReversed().map(([d, h]) => [d, -h]), u = it(f);
    r !== 4 && (c.triangles = u), s.push(r === 4 ? Fn(e, c) : c);
  }
  return s;
}
function lu({ op: e, args: t, options: n = {} }, o, a = [], r = !1) {
  const i = e === "tube";
  if (!i && e !== "sweep") throw new X("Unsupported path operation");
  if (!i && (t[0].length < 3 || t[0].length > 16)) throw new X("Invalid sweep profile");
  const s = i ? 1 : ou(t[0], n), { samples: l, steps: c } = au(t[i ? 0 : 1], s, i ? 0 : t[0].length), f = i ? l.filter((C, b) => !b || jn(Ie(C, l[b - 1])) > 1e-20) : l, u = jn(Ie(f[0], f.at(-1))) < 1e-20;
  if (u && !i) throw new X("Overlapping sweep caps");
  if (u && f.pop(), f.length < (u ? 3 : 2)) throw new X("Path needs distinct points");
  const d = n.segs ?? 12;
  if (i && (!Number.isInteger(d) || d < 6 || d > 16 || !(n.r > 0))) throw new X("Invalid tube");
  const h = i ? Array.from({ length: d }, (C, b) => {
    const A = 2 * Math.PI * b / d;
    return [n.r * Math.cos(A), n.r * Math.sin(A)];
  }) : t[0].slice(), p = r ? Qn(h) : h.reduce((C, [b, A], x) => {
    const [I, z] = h[(x + 1) % h.length];
    return C + b * z - A * I;
  }, 0);
  if (!p) throw new X("Degenerate section");
  p < 0 && h.reverse();
  const { vertices: m, shift: g } = su(f, h, i, u, n, r), v = c > 1 ? iu(f, m, h.length, c, n) : m;
  for (const { args: C } of a) for (const b of v) for (let A = 0; A < 3; A++) b[A] *= C[A];
  const w = cu(v, h, u, !i && n.twist, g);
  return qt(v.map(([C, b, A]) => [
    C / 1e3,
    A / 1e3,
    -b / 1e3
  ]), w, o);
}
function $t(e) {
  return [
    0,
    1,
    2
  ].map((t) => e.reduce((n, o) => n + o[t], 0) / e.length);
}
function fu(e, t, n) {
  const o = t.map((c) => $t(c.map((f) => e[f]))), a = e.map(() => ({
    centers: [],
    midpoints: []
  })), r = /* @__PURE__ */ new Map(), i = t.map((c, f) => c.map((u, d) => {
    const h = c[(d + 1) % 4], p = Math.min(u, h) * e.length + Math.max(u, h);
    if (!r.has(p)) {
      const g = $t([e[u], e[h]]);
      a[u].midpoints.push(g), a[h].midpoints.push(g), r.set(p, {
        a: u,
        b: h,
        midpoint: g,
        centers: []
      });
    }
    const m = r.get(p);
    return m.centers.push(o[f]), a[u].centers.push(o[f]), m;
  })), s = n ? e.slice() : e.map((c, f) => {
    const u = a[f], d = u.midpoints.length, h = $t(u.centers), p = $t(u.midpoints);
    return c.map((m, g) => (h[g] + 2 * p[g] + (d - 3) * m) / d);
  });
  for (const c of r.values()) {
    const { a: f, b: u, midpoint: d, centers: h } = c, p = n ? d : $t([
      e[f],
      e[u],
      ...h
    ]);
    c.id = s.push(p) - 1;
  }
  const l = [];
  return t.forEach((c, f) => {
    const u = s.push(o[f]) - 1, d = i[f];
    c.forEach((h, p) => l.push([
      h,
      d[p].id,
      u,
      d[(p + 3) % 4].id
    ]));
  }), {
    points: s,
    faces: l
  };
}
function uu(e, t, n, o = []) {
  const a = t.args[0], r = t.options?.crease ?? !1;
  if (e.op !== "box" || t.op !== "subsurf" || ![1, 2].includes(a) || typeof r != "boolean" || e.args.length !== 3 || !e.args.every((f) => Number.isFinite(f) && f > 0)) throw new X("Invalid box subdivision");
  const i = e.args.slice();
  for (const { args: f } of o) for (let u = 0; u < 3; u++) i[u] *= f[u];
  let s = {
    points: [],
    faces: []
  };
  sn(s.points, s.faces, i);
  for (let f = 0; f < a; f++) s = fu(s.points, s.faces, r);
  const l = s.faces.map((f) => Fn(s.points, f)), c = s.points.map((f) => f.map((u) => u / 1e3));
  return qt(c, l, n);
}
function du(e, t, n, o = []) {
  if (![
    "box",
    "cyl",
    "cone"
  ].includes(e.op)) throw new X("Unsupported deformation base");
  const [a] = t.args, { axis: r = "z", angle: i = 45, factor: s = 0.5, subdivs: l = 8 } = t.options ?? {};
  if (![
    "twist",
    "bend",
    "taper"
  ].includes(a) || ![
    "x",
    "y",
    "z"
  ].includes(r) || !Number.isInteger(l) || l < 1 || l > 8 || Math.abs(i) > 180 || !(s >= -0.85 && s <= 2)) throw new X("Invalid deformation");
  const c = Math.max(l, 2), f = "xyz".indexOf(r), u = (f + 1) % 3, d = (f + 2) % 3, h = e.op !== "box" ? hu(e, f, c) : null, p = h?.size ?? e.args, m = p[f], g = f === 2 ? 0 : 2, v = i * Math.PI / 180;
  if (a === "bend" && p[g] * Math.abs(v) >= 2 * m) throw new X("Bend folds across its axis");
  if (a === "twist" && Math.abs(v) / c >= Math.PI / 2) throw new X("Twist needs more subdivisions");
  function w(z, D) {
    const y = (D - 0.5) * v, B = Math.cos(y), M = Math.sin(y);
    if (a === "twist") {
      const S = z[u], P = z[d];
      z[u] = S * B - P * M, z[d] = S * M + P * B;
    } else if (a === "bend" && v) {
      const S = m / v, P = z[g];
      z[g] = P * B + 2 * S * Math.sin(y / 2) ** 2, z[f] = (S - P) * M;
    } else if (a === "taper") {
      const S = 1 + D * s;
      z[u] *= S, z[d] *= S;
    }
    if (h) for (let S = 0; S < 3; S++) z[S] += h.center[S];
    for (const { args: S } of o) for (let P = 0; P < 3; P++) z[P] *= S[P];
    return [
      z[0] / 1e3,
      z[2] / 1e3,
      -z[1] / 1e3
    ];
  }
  if (h) {
    const z = h.points.map((D) => w(D, D[f] / m + 0.5));
    return qt(z, h.faces, n);
  }
  function C(z, D, y) {
    const B = [
      0,
      0,
      0
    ];
    return B[u] = p[u] * z / 2, B[d] = p[d] * D / 2, B[f] = m * (y - 0.5), w(B, y);
  }
  const b = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1]
  ], A = [], x = [];
  let I;
  for (let z = 0; z <= c; z++) {
    const D = z / c, y = b.map(([M, S]) => A.push(C(M, S, D)) - 1), B = b.map(([M, S], P) => {
      const k = (P + 1) % 4;
      if (!z) return y[k];
      if (z === c) return y[P];
      const [E, G] = b[k];
      return A.push(C(D * M + (1 - D) * E, D * S + (1 - D) * G, D)) - 1;
    });
    if (z || x.push(y.toReversed()), I) for (let M = 0; M < 4; M++) {
      const S = (M + 1) % 4, P = I.row[M], k = I.middle[M], E = I.row[S], G = y[M], R = B[M], _ = y[S];
      x.push([
        P,
        k,
        G
      ], [
        k,
        _,
        R
      ]), R !== G && x.push([
        k,
        R,
        G
      ]), k !== E && x.push([
        k,
        E,
        _
      ]);
    }
    I = {
      row: y,
      middle: B
    };
  }
  return x.push(I.row), qt(A, x, n);
}
function hu(e, t, n) {
  const o = e.options?.segs ?? 32, [a, r, i] = e.args, s = e.op === "cone" ? r : a, l = e.op === "cone" ? i : r;
  if (!Number.isInteger(o) || o < 3 || o > 32 || !(a > 0 && s >= 0 && l > 0)) throw new X("Invalid column dimensions");
  const c = [], f = [], u = [];
  function d(I, z) {
    return I ? Array.from({ length: o }, (D, y) => {
      const B = y * 2 * Math.PI / o;
      return c.push([
        I * Math.cos(B),
        I * Math.sin(B),
        z
      ]) - 1;
    }) : [c.push([
      0,
      0,
      z
    ]) - 1];
  }
  const h = d(a, -l / 2), p = d(s, l / 2);
  for (let I = 0; I < o; I++) {
    const z = (I + 1) % o;
    f.push([
      h[I],
      h[z],
      p[z] ?? p[0]
    ]), s && f.push([
      h[I],
      p[z],
      p[I]
    ]);
  }
  function m(I, z) {
    if (I.length === 4) {
      f.push([
        I[0],
        I[1],
        I[2]
      ], [
        I[0],
        I[2],
        I[3]
      ]);
      return;
    }
    const D = I.map((y) => [c[y][0], c[y][1] * z]);
    for (const y of it(D)) f.push(y.map((B) => I[B]));
  }
  m(h.toReversed(), -1), s && m(p, 1);
  const g = [
    0,
    1,
    2
  ], v = g.map((I) => Math.min(...c.map((z) => z[I]))), w = g.map((I) => Math.max(...c.map((z) => z[I])) - v[I]), C = g.map((I) => v[I] + w[I] / 2);
  for (const I of c) for (const z of g) I[z] -= C[z];
  const b = c.map((I) => {
    const z = (I[t] / w[t] + 0.5) * n;
    return Math.abs(z - Math.round(z)) < 1e-10 ? Math.round(z) : z;
  }), A = /* @__PURE__ */ new Map();
  function x(I, z, D) {
    I > z && ([I, z] = [z, I]);
    const y = (I * 64 + z) * n + D;
    if (!A.has(y)) {
      const B = (D - b[I]) / (b[z] - b[I]), M = c[I].map((S, P) => S + B * (c[z][P] - S));
      M[t] = w[t] * (D / n - 0.5), A.set(y, c.push(M) - 1);
    }
    return A.get(y);
  }
  for (const I of f) {
    const z = Math.min(...I.map((y) => b[y])), D = Math.max(...I.map((y) => b[y]));
    if (z === D) {
      u.push(I);
      continue;
    }
    for (let y = Math.floor(z); y < D; y++) {
      const B = [];
      for (let M = 0; M < 3; M++) {
        const S = I[M], P = I[(M + 1) % 3], k = b[S], E = b[P];
        k >= y && k <= y + 1 && B.push(S);
        for (const G of k < E ? [y, y + 1] : [y + 1, y]) Math.min(k, E) < G && G < Math.max(k, E) && B.push(x(S, P, G));
      }
      for (let M = 2; M < B.length; M++) u.push([
        B[0],
        B[M - 1],
        B[M]
      ]);
    }
  }
  return {
    points: c,
    faces: u,
    size: w,
    center: C
  };
}
function pu(e, t) {
  const { position: n, normal: o, index: a, color: r } = e, i = Math.ceil(Math.sqrt(a.length / 3)), s = [], l = [], c = [], f = [], u = [];
  for (let d = 0; d < a.length; d += 3) {
    const h = a[d] * 3, p = a[d + 1] * 3, m = a[d + 2] * 3, g = n[p] - n[h], v = n[p + 1] - n[h + 1], w = n[p + 2] - n[h + 2], C = n[m] - n[h], b = n[m + 1] - n[h + 1], A = n[m + 2] - n[h + 2], x = Math.hypot(g, v, w), I = (g * C + v * b + w * A) / x, z = Math.hypot(v * A - w * b, w * C - g * A, g * b - v * C) / x;
    if (!(x > 0 && z > 0)) throw new X("Cannot unwrap collapsed triangle");
    const D = 0.96 / Math.max(z, Math.max(x, I) - Math.min(0, I)), y = d / 3 % i + 0.02 - Math.min(0, I) * D, B = Math.floor(d / 3 / i) + 0.02;
    for (let M = 0; M < 3; M++) {
      const S = a[d + M], P = o[3 * S], k = o[3 * S + 1], E = o[3 * S + 2];
      if (s.push(n[3 * S], n[3 * S + 1], n[3 * S + 2]), l.push(P, k, E), r && u.push(r[4 * S], r[4 * S + 1], r[4 * S + 2], r[4 * S + 3]), f.push((y + D * (M === 0 ? 0 : M === 1 ? x : I)) / i, (B + (M === 2 ? D * z : 0)) / i), t) {
        const G = P * g + k * v + E * w, R = g - P * G, _ = v - k * G, T = w - E * G, j = Math.hypot(R, _, T);
        if (!(j > 1e-12 * x)) throw new X("Cannot orient tangent");
        c.push(R / j, _ / j, T / j, 1);
      }
    }
  }
  return {
    position: s,
    normal: l,
    index: Array.from({ length: s.length / 3 }, (d, h) => h),
    uv: Float32Array.from(f),
    ...t ? { tangent: Float32Array.from(c) } : {},
    ...r ? { color: Float32Array.from(u) } : {}
  };
}
function mu(e, t, { angle: n, margin: o = 0.02 }) {
  const { position: a, index: r, normal: i } = e, s = [], l = [], c = /* @__PURE__ */ new Map(), f = (A, x) => [
    0,
    1,
    2
  ].map((I) => a[3 * A + I] - a[3 * x + I]), u = (A, x) => A[0] * x[0] + A[1] * x[1] + A[2] * x[2], d = (A) => {
    const x = Math.hypot(...A);
    if (!(x > 0)) throw new X("Cannot unwrap collapsed triangle");
    return A.map((I) => I / x);
  }, h = (A) => a.slice(3 * A, 3 * A + 3).join(",");
  for (let A = 0; A < r.length; A += 3) {
    const x = r.slice(A, A + 3), [I, z, D] = x, [y, B, M] = f(z, I), [S, P, k] = f(D, I), E = {
      tri: x,
      axis: d([
        B * k - M * P,
        M * S - y * k,
        y * P - B * S
      ])
    };
    l.push(E);
    for (let G = 0; G < 3; G++) {
      const R = h(x[G]), _ = h(x[(G + 1) % 3]);
      c.set(R + "/" + _, {
        face: E,
        j: G
      });
    }
  }
  const p = Math.cos(n * Math.PI / 180);
  for (const A of l) {
    let S = function({ tri: P }, k, E) {
      const G = P[(k + 2) % 3], R = f(G, z), _ = u(R, B), T = Math.hypot(...R.map((j, L) => j - B[L] * _));
      M.push([
        P[k],
        E === 1 ? 0 : y,
        0
      ], [
        P[(k + 1) % 3],
        E === 1 ? y : 0,
        0
      ], [
        G,
        _,
        E * T
      ]);
    };
    if (A.used) continue;
    A.used = !0;
    let x = 0, I;
    for (let P = 0; P < 3; P++) {
      const k = c.get(h(A.tri[(P + 1) % 3]) + "/" + h(A.tri[P]));
      if (!(!k || k.face.used || u(A.axis, k.face.axis) < p)) {
        x = P, I = k, k.face.used = !0;
        break;
      }
    }
    const z = A.tri[x], D = f(A.tri[(x + 1) % 3], z), y = Math.hypot(...D), B = d(D), M = [];
    S(A, x, 1), I && S(I.face, I.j, -1), s.push({
      points: M,
      dir: B
    });
  }
  const m = Math.ceil(Math.sqrt(s.length)), g = [], v = [], w = [], C = [], b = [];
  for (const [A, { points: x, dir: I }] of s.entries()) {
    const z = x.map((S) => S[1]), D = x.map((S) => S[2]), y = Math.min(...z), B = Math.min(...D), M = (1 - 2 * o) / Math.max(Math.max(...z) - y, Math.max(...D) - B);
    for (const [S, P, k] of x) {
      v.push(...a.slice(S * 3, S * 3 + 3));
      const E = i.slice(S * 3, S * 3 + 3);
      if (w.push(...E), e.color && b.push(...e.color.subarray(S * 4, S * 4 + 4)), g.push((A % m + o + (P - y) * M) / m, (Math.floor(A / m) + o + (k - B) * M) / m), t) {
        const G = u(E, I);
        C.push(...d(I.map((R, _) => R - E[_] * G)), 1);
      }
    }
  }
  return {
    position: v,
    normal: w,
    index: Array.from({ length: r.length }, (A, x) => x),
    uv: Float32Array.from(g),
    ...e.color ? { color: Float32Array.from(b) } : {},
    ...t ? { tangent: Float32Array.from(C) } : {}
  };
}
var Da = (e) => e * Math.PI / 180;
function gu({ position: e, normal: t }, { op: n, args: [o, a, r] }) {
  if (n === "move") for (let i = 0; i < e.length; i += 3)
    e[i] += o / 1e3, e[i + 1] += r / 1e3, e[i + 2] -= a / 1e3;
  else if (n === "scale") for (let i = 0; i < e.length; i += 3) {
    e[i] *= o, e[i + 1] *= r, e[i + 2] *= a;
    const s = t[i] / o, l = t[i + 1] / r, c = t[i + 2] / a, f = Math.hypot(s, l, c);
    t[i] = s / f, t[i + 1] = l / f, t[i + 2] = c / f;
  }
  else if (n === "rot") for (const [i, s, l] of [
    [
      o,
      1,
      2
    ],
    [
      -a,
      0,
      1
    ],
    [
      r,
      2,
      0
    ]
  ]) {
    if (!i) continue;
    const c = Math.cos(Da(i)), f = Math.sin(Da(i));
    for (const u of [e, t]) for (let d = 0; d < u.length; d += 3) {
      const h = u[d + s], p = u[d + l];
      u[d + s] = h * c - p * f, u[d + l] = h * f + p * c;
    }
  }
  else throw Error("Unsupported transform " + n);
}
function vu(e) {
  const t = e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
  return Math.round(t * 65535) / 65535;
}
function yu({ position: e }, { color: t, low: n = t, high: o = t, axis: a = "z" }) {
  const r = {
    x: 0,
    y: 2,
    z: 1
  }[a], i = a === "y" ? -1 : 1;
  let s = 1 / 0, l = -1 / 0;
  for (let f = r; f < e.length; f += 3) {
    const u = i * e[f];
    s = Math.min(u, s), l = Math.max(u, l);
  }
  const c = new Float32Array(4 * e.length / 3);
  for (let f = 0, u = 0; f < e.length; f += 3, u += 4) {
    const d = l === s ? 0 : (i * e[f + r] - s) / (l - s);
    for (let h = 0; h < 3; h++) c[u + h] = vu(n[h] + d * (o[h] - n[h]));
    c[u + 3] = 1;
  }
  return c;
}
var Au = /* @__PURE__ */ new Set([
  "bevel",
  "subsurf",
  "deform",
  "cut",
  "add",
  "intersect"
]), Ea = /* @__PURE__ */ new Set([
  "scale",
  "move",
  "rot"
]);
function wu({ op: e, args: t }) {
  return e === "move" ? t.every((n) => n === 0) : e === "scale" ? t.every((n) => n === 1) : e === "rot" ? t.every((n) => n % 360 === 0) || t.every((n) => Math.abs(n % 360) === 180) : !1;
}
function xu(e, t) {
  if (e?.op !== t.op) return !1;
  if (e.op === "move") return e.args.every((o, a) => o === -t.args[a]);
  if (e.op !== "rot") return !1;
  let n = 0;
  for (let o = 0; o < 3; o++) {
    const a = e.args[o] % 360, r = t.args[o] % 360;
    if (!(a === 0 && r === 0) && (++n > 1 || a !== -r && Math.abs(a + r) !== 360))
      return !1;
  }
  return !0;
}
function bu({ base: e, edits: t }, n) {
  const o = t.find((f) => f.op === "smooth" || f.op === "flat"), a = [];
  for (const f of t)
    f === o || wu(f) || (xu(a.at(-1), f) ? a.pop() : a.push(f));
  const r = Au.has(a[0]?.op) ? [a.shift()] : [], i = [];
  for (; a[0]?.op === "scale"; ) i.push(a.shift());
  let s;
  [
    "loft",
    "sheet",
    "revolve"
  ].includes(e.op) ? s = eu(e, o, i, n) : ["tube", "sweep"].includes(e.op) ? s = lu(e, o, i, n) : r[0]?.op === "subsurf" ? s = uu(e, r[0], o, i) : r[0]?.op === "deform" ? s = du(e, r[0], o, i) : s = Qf(e, r, o, i, n);
  let l = !1, c = !1;
  for (const f of a) if (Ea.has(f.op)) gu(s, f);
  else if (f.op === "vcolor") s.color = yu(s, f.options);
  else if (f.op === "unwrap") l = f.options;
  else if (f.op === "tangents") c = !0;
  else throw new X("Unsupported operation or edit order: " + f.op);
  return a.some((f) => Ea.has(f.op)) && (e.op === "loft" && !n ? En(s, "loft") : [
    "cut",
    "add",
    "intersect"
  ].includes(r[0]?.op) && En(s, "Boolean boundary")), l.angle !== void 0 ? mu(s, c, l) : l || c ? pu(s, c) : s;
}
function Mu({ position: e, normal: t, index: n, color: o, uv: a, tangent: r }, i) {
  if (i.triangles += n.length / 3, i.bytes += 4 * (e.length + t.length + n.length + (o?.length ?? 0) + (a?.length ?? 0) + (r?.length ?? 0)), i.triangles > 2e5 || i.bytes > 16777216) throw new X("Form geometry budget exceeded");
}
function Iu(e, t, n) {
  const { position: o, normal: a, index: r, color: i, uv: s, tangent: l } = t, c = o.length / 3;
  if (Mu(t, n), !c || o.length % 3 || a.length !== o.length || !r.length || r.length % 3 || !r.every((p) => Number.isInteger(p) && p >= 0 && p < c)) throw Error("Invalid indexed geometry");
  const f = (p) => Math.abs(p) < 1e-13 ? 0 : p, u = Float32Array.from(o, f), d = Float32Array.from(a, f);
  if (!u.every((p) => Math.abs(p) < 1e4)) throw new X("Outside position limits");
  for (let p = 0; p < r.length; p += 3) {
    const m = r[p] * 3, g = r[p + 1] * 3, v = r[p + 2] * 3, w = u[g] - u[m], C = u[g + 1] - u[m + 1], b = u[g + 2] - u[m + 2], A = u[v] - u[m], x = u[v + 1] - u[m + 1], I = u[v + 2] - u[m + 2];
    if (C * I === b * x && b * A === w * I && w * x === C * A) throw new X("Collapsed triangle at player precision");
  }
  for (let p = 0; p < a.length; p += 3) {
    const m = Math.hypot(d[p], d[p + 1], d[p + 2]);
    if (!(Math.abs(m - 1) < 1e-4)) throw Error("Invalid form normal");
  }
  const h = {
    name: e,
    position: u,
    normal: d,
    index: Uint32Array.from(r)
  };
  if (i) {
    if (i.length !== c * 4 || !i.every((p) => p >= 0 && p <= 1)) throw Error("Invalid vertex color");
    h.color = i;
  }
  if (s) {
    if (s.length !== c * 2 || !s.every((p) => p >= 0 && p <= 1)) throw Error("Invalid UV");
    h.uv = s;
  }
  if (l) {
    if (l.length !== c * 4 || !l.every(Number.isFinite)) throw Error("Invalid tangent");
    h.tangent = l;
  }
  return h;
}
function Cu(e) {
  const { forms: t } = xf(e), n = {
    triangles: 0,
    bytes: 0
  };
  return t.map((o) => zu(o, n));
}
function zu(e, t, n = Lo, o = !1) {
  try {
    return Iu(e.name, bu(e, o), t);
  } catch (a) {
    throw Error(n + " / " + e.name + ": " + a.message, { cause: a });
  }
}
var Su = Object.freeze({
  source: 131072,
  tokens: 32768,
  depth: 32,
  fuel: 5e6,
  scratch: 65536,
  vertices: 1e5,
  triangles: 18e4,
  edges: 1e5,
  channels: 8
}), Me = Su;
function ve(e, t) {
  if (!e) throw new X("Mesh: " + t);
}
function Ue(e) {
  return ve(Number.isFinite(e) && Math.abs(e) <= 1e12, "non-finite or oversized value"), e;
}
function We(e, t, n) {
  return ve(Number.isInteger(e) && t <= e && e <= n, "integer out of range"), e;
}
function zr(e) {
  return e = Math.imul(e ^ e >>> 16, 2146121005), e = Math.imul(e ^ e >>> 15, 2221713035), (e ^ e >>> 16) >>> 0;
}
var Mn = (e, t, n) => e + (t - e) * n;
function ku(e, t, n, o) {
  const a = Math.floor(t), r = Math.floor(n), i = Math.floor(o), s = (p) => p * p * (3 - 2 * p), l = s(t - a), c = s(n - r), f = s(o - i), u = (p, m, g) => zr(e ^ Math.imul(p, 73856093) ^ Math.imul(m, 19349663) ^ Math.imul(g, 83492791)) / 4294967296, d = (p, m) => Mn(u(a, p, m), u(a + 1, p, m), l), h = (p) => Mn(d(r, p), d(r + 1, p), c);
  return Mn(h(i), h(i + 1), f);
}
var Sr = new Map([
  ..."sin cos tan asin acos atan sqrt cbrt abs floor ceil round sign exp log".split(" ").map((e) => [e, Math[e]]),
  ["atan2", Math.atan2],
  ["pow", Math.pow],
  ["min", Math.min],
  ["max", Math.max],
  ["lerp", Mn],
  ["clamp", (e, t, n) => Math.max(t, Math.min(e, n))],
  ["fract", (e) => e - Math.floor(e)],
  ["hypot", (e, t, n) => Math.hypot(e, t, n)]
]), kr = new Map(Object.entries({
  material: 1,
  vertex: 3,
  count: 0,
  vx: 1,
  vy: 1,
  vz: 1,
  setpos: 4,
  edge: 2,
  tri: 3,
  quad: 4,
  normal: 3,
  uv: 2,
  color: 3,
  rand: 0,
  noise: 3,
  px: 1,
  py: 1,
  pz: 1,
  nx: 1,
  ny: 1,
  nz: 1,
  idx: 1,
  nv: 0,
  ni: 0
})), Br = new Set("px py pz nx ny nz idx nv ni".split(" ")), Pa = /* @__PURE__ */ new Set([
  "let",
  "array",
  "for",
  "in",
  "if",
  "else",
  "fn",
  "return",
  "pi",
  "seed",
  "attr",
  ...Sr.keys(),
  ...kr.keys()
]), Fa = /* @__PURE__ */ new Map([
  ["||", 1],
  ["&&", 2],
  ["==", 3],
  ["!=", 3],
  ["<", 4],
  ["<=", 4],
  [">", 4],
  [">=", 4],
  ["+", 5],
  ["-", 5],
  ["*", 6],
  ["/", 6],
  ["%", 6]
]), [vo, Dr, Er, Pr, Fr, jr, _r, Gr, Rr, Lr, Tr, Qr, Ur, Nr, Or, qr, Wr, Vr, Hr, Kr] = Array.from({ length: 20 }, (e, t) => t), Bu = /* @__PURE__ */ new Map([
  ["||", Gr],
  ["&&", Rr],
  ["==", Lr],
  ["!=", Tr],
  ["<", Qr],
  ["<=", Ur],
  [">", Nr],
  [">=", Or],
  ["+", qr],
  ["-", Wr],
  ["*", Vr],
  ["/", Hr],
  ["%", Kr]
]);
function tt(e, t = 0, n = null, o = null) {
  return {
    op: e,
    x: t,
    a: n,
    b: o
  };
}
var Du = /^[a-zA-Z_][a-zA-Z0-9_]{0,63}$/;
function Eu(e) {
  ve(typeof e == "string" && e.length <= Me.source && !/[^\t\r\n -~]/.test(e), "source format or size");
  const t = /\s+|\/\/[^\r\n]*|#[^\r\n]*|[a-zA-Z_]\w*|(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?|\.\.|==|!=|<=|>=|&&|\|\||./g, n = [];
  for (const [y] of e.matchAll(t))
    /^\s|^\/\/|^#/.test(y) || n.push(y), ve(n.length <= Me.tokens, "token limit");
  let o = 0, a = 0, r = 0, i = 0;
  const s = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Set(), f = [/* @__PURE__ */ new Map()], u = () => n[o];
  function d(y, B) {
    if (!y) throw new X("Mesh token " + (o + 1) + ": " + B);
  }
  function h(y) {
    return u() === y ? (o++, !0) : !1;
  }
  function p(y) {
    d(h(y), "expected " + y);
  }
  function m() {
    return d(o < n.length && Du.test(u()), "expected identifier"), n[o++];
  }
  function g(y, B = "value") {
    const M = f.at(-1);
    d(!Pa.has(y) && !s.has(y) && !M.has(y), "reserved or duplicate name " + y);
    const S = {
      id: a++,
      type: B
    };
    return M.set(y, S), S.id;
  }
  function v(y) {
    for (let B = f.length - 1; B >= 0; B--) if (f[B].has(y)) return f[B].get(y);
    d(!1, "unknown variable " + y);
  }
  function w() {
    d(++r <= Me.depth, "nesting limit");
  }
  function C(y) {
    const B = [];
    if (!h(")")) {
      do
        d(B.length < 16, "argument limit"), B.push(y());
      while (h(","));
      p(")");
    }
    return B;
  }
  function b(y) {
    const B = s.get(y), M = Sr.get(y);
    let S;
    (Br.has(y) || y === "attr") && (S = m(), y === "attr" ? d(!Object.hasOwn(Object.prototype, S) && ![
      "prototype",
      "position",
      "normal",
      "uv",
      "color",
      "index",
      "instanceMatrix",
      "instanceColor"
    ].includes(S), "reserved attribute") : c.add(S), u() !== ")" && (p(","), d(u() !== ")", "empty argument")));
    const P = C(() => x());
    return y === "attr" ? (d(P.length >= 1 && P.length <= 4, "attribute width"), l.has(S) || (i += P.length, d(i <= Me.channels, "attribute budget"), l.set(S, P.length)), d(l.get(S) === P.length, "inconsistent attribute")) : d(P.length === (B?.params.length ?? M?.length ?? kr.get(y)), "unknown function or wrong argument count: " + y), {
      op: "call",
      k: y,
      key: S,
      f: B,
      mathFn: M,
      a: P,
      values: new Float64Array(P.length)
    };
  }
  function A() {
    if (h("(")) {
      const S = x();
      return p(")"), S;
    }
    if (h("-")) return tt(Fr, 0, x(7));
    if (h("!")) return tt(jr, 0, x(7));
    if (h("+")) return x(7);
    if (o < n.length && /^[\d.]/.test(u())) return tt(vo, Ue(Number(n[o++])));
    const y = m();
    if (y === "pi") return tt(vo, Math.PI);
    if (y === "seed") return tt(Er);
    if (h("(")) return tt(_r, 0, b(y));
    const { id: B, type: M } = v(y);
    if (M === "array") {
      p("[");
      const S = x();
      return p("]"), tt(Pr, B, S);
    }
    return tt(Dr, B);
  }
  function x(y = 1) {
    w();
    let B = A(), M = 0;
    for (; Fa.get(u()) >= y; ) {
      d(++M <= Me.depth, "expression too long");
      const S = n[o++];
      B = tt(Bu.get(S), 0, B, x(Fa.get(S) + 1));
    }
    return r--, B;
  }
  function I(y) {
    w(), p("{"), f.push(/* @__PURE__ */ new Map());
    const B = [];
    for (; !h("}"); ) B.push(z(y));
    return f.pop(), r--, B;
  }
  function z(y) {
    if (h("let")) {
      const E = m();
      p("=");
      const G = x();
      return p(";"), {
        op: "set",
        id: g(E),
        a: G
      };
    }
    if (h("array")) {
      const E = m();
      p("[");
      const G = x();
      return p("]"), p(";"), {
        op: "array",
        id: g(E, "array"),
        a: G
      };
    }
    if (h("if")) {
      p("(");
      const E = x();
      return p(")"), {
        op: "if",
        a: E,
        yes: I(y),
        no: h("else") ? I(y) : []
      };
    }
    if (h("for")) {
      const E = m();
      p("in");
      const G = x();
      p("..");
      const R = x();
      f.push(/* @__PURE__ */ new Map());
      const _ = g(E, "counter"), T = I(y);
      return f.pop(), {
        op: "for",
        id: _,
        a: G,
        b: R,
        body: T
      };
    }
    if (h("return")) {
      d(y, "return outside function");
      const E = x();
      return p(";"), {
        op: "return",
        a: E
      };
    }
    const B = m();
    if (h("(")) {
      const E = b(B);
      return p(";"), E;
    }
    const { id: M, type: S } = v(B);
    d(S !== "counter", "immutable loop counter");
    let P;
    S === "array" && (p("["), P = x(), p("]")), p("=");
    const k = x();
    return p(";"), {
      op: P ? "write" : "set",
      id: M,
      at: P,
      a: k
    };
  }
  const D = [];
  for (; o < n.length; ) {
    if (!h("fn")) {
      D.push(z(!1));
      continue;
    }
    const y = m();
    d(!Pa.has(y) && !s.has(y) && !f[0].has(y), "reserved function name"), p("("), f.push(/* @__PURE__ */ new Map());
    const B = C(() => g(m())), M = I(!0);
    f.pop(), s.set(y, {
      params: B,
      body: M
    });
  }
  return d(D.length, "empty program"), {
    body: D,
    slots: a,
    attrs: l,
    inputs: c
  };
}
function Pu(e, { seed: t = 0, inputs: n = [] } = {}, o = Fu) {
  const a = Eu(e), r = new Map(n.map((E) => [E.name, E]));
  for (const E of a.inputs) ve(r.has(E), "unknown input " + E);
  let i = Me.fuel, s = 0, l = 0;
  const c = new Float64Array(a.slots), f = [];
  let u = 0, d;
  const h = [], p = [], m = [], g = [], v = [], w = [], C = new Map(Array.from(a.attrs.keys(), (E) => [E, []]));
  let b = t >>> 0;
  const A = (E = 1) => {
    i -= E, ve(i >= 0, "fuel exhausted");
  };
  function x(E, G) {
    const R = f[E];
    return ve(R, "array unavailable"), We(G, 0, R.length - 1);
  }
  function I(E, G) {
    ve(E.length === G.length * (h.length / 3 - 1), "provide attributes once per vertex in order");
    for (let R = 0; R < G.length; R++) E.push(G[R]);
    return 0;
  }
  function z(E) {
    const { k: G, key: R, f: _, mathFn: T, values: j } = E;
    for (let L = 0; L < j.length; L++) j[L] = y(E.a[L]);
    if (_) {
      ve(++l <= Me.depth, "call depth");
      for (let Q = 0; Q < j.length; Q++) c[_.params[Q]] = j[Q];
      const L = M(_.body);
      return l--, L ?? 0;
    }
    if (T)
      return j.length === 1 ? Ue(T(j[0])) : j.length === 2 ? Ue(T(j[0], j[1])) : Ue(T(j[0], j[1], j[2]));
    if (Br.has(G)) {
      const L = r.get(R);
      if (G === "nv") return L.position.length / 3;
      if (G === "ni") return L.index.length;
      if (G === "idx") return Ue(L.index[We(j[0], 0, L.index.length - 1)]);
      const Q = G[0] === "p" ? L.position : L.normal;
      return ve(Q, "input has no normals"), Ue(Q[We(j[0], 0, Q.length / 3 - 1) * 3 + "xyz".indexOf(G[1])]);
    }
    switch (G) {
      case "rand":
        return zr(b = b + 1 >>> 0) / 4294967296;
      case "noise":
        return A(15), ku(t, j[0], j[1], j[2]);
      case "count":
        return h.length / 3;
      case "vx":
      case "vy":
      case "vz":
        return h[3 * We(j[0], 0, h.length / 3 - 1) + "xyz".indexOf(G[1])];
      case "setpos": {
        const L = 3 * We(j[0], 0, h.length / 3 - 1);
        for (let Q = 0; Q < 3; Q++)
          ve(Math.abs(j[Q + 1]) <= 1e4, "vertex bounds"), h[L + Q] = j[Q + 1];
        return j[0];
      }
      case "vertex": {
        const L = h.length / 3;
        return ve(L < Me.vertices && Math.abs(j[0]) <= 1e4 && Math.abs(j[1]) <= 1e4 && Math.abs(j[2]) <= 1e4, "vertex budget or bounds"), h.push(j[0], j[1], j[2]), L;
      }
      case "normal": {
        const L = Math.hypot(j[0], j[1], j[2]);
        ve(L > 1e-12, "zero normal");
        for (let Q = 0; Q < 3; Q++) j[Q] /= L;
        return I(g, j);
      }
      case "uv":
        return I(v, j);
      case "color":
        return ve(j[0] >= 0 && j[0] <= 1 && j[1] >= 0 && j[1] <= 1 && j[2] >= 0 && j[2] <= 1, "color outside 0..1"), I(w, j);
      case "attr":
        return I(C.get(R), j);
      case "material":
        return u = We(j[0], 0, 15), d ??= new Uint8Array(Me.triangles), u;
      case "edge":
      case "tri":
      case "quad":
        for (let L = 0; L < j.length; L++) We(j[L], 0, Me.vertices - 1);
        return G === "edge" ? (ve(m.length < 2 * Me.edges, "edge budget"), m.push(j[0], j[1])) : (ve(p.length + (G === "tri" ? 3 : 6) <= 3 * Me.triangles, "triangle budget"), d && (d[p.length / 3] = u, G === "quad" && (d[p.length / 3 + 1] = u)), p.push(j[0], j[1], j[2]), G === "quad" && p.push(j[0], j[2], j[3])), 0;
      default:
        throw Error("Invalid mesh instruction");
    }
  }
  let D = 0;
  function y(E) {
    ve(++D <= 128, "expression depth");
    const G = B(E);
    return D--, G;
  }
  function B(E) {
    switch (A(), E.op) {
      case vo:
        return E.x;
      case Dr:
        return c[E.x];
      case Er:
        return t >>> 0;
      case Pr:
        return f[E.x][x(E.x, y(E.a))];
      case Fr:
        return -y(E.a);
      case jr:
        return +!y(E.a);
      case _r:
        return z(E.a);
      case Rr:
        return +(!!y(E.a) && !!y(E.b));
      case Gr:
        return +(!!y(E.a) || !!y(E.b));
      case qr:
        return Ue(y(E.a) + y(E.b));
      case Wr:
        return Ue(y(E.a) - y(E.b));
      case Vr:
        return Ue(y(E.a) * y(E.b));
      case Hr:
        return Ue(y(E.a) / y(E.b));
      case Kr:
        return Ue(y(E.a) % y(E.b));
      case Nr:
        return +(y(E.a) > y(E.b));
      case Qr:
        return +(y(E.a) < y(E.b));
      case Or:
        return +(y(E.a) >= y(E.b));
      case Ur:
        return +(y(E.a) <= y(E.b));
      case Lr:
        return +(y(E.a) === y(E.b));
      case Tr:
        return +(y(E.a) !== y(E.b));
      default:
        throw Error("Invalid mesh expression");
    }
  }
  function M(E) {
    for (const G of E)
      switch (A(), G.op) {
        case "array": {
          const R = We(y(G.a), 1, Me.scratch);
          s += R, ve(s <= Me.scratch, "scratch budget"), A(R), f[G.id] = new Float64Array(R);
          break;
        }
        case "set":
          c[G.id] = y(G.a);
          break;
        case "write":
          f[G.id][x(G.id, y(G.at))] = y(G.a);
          break;
        case "call":
          z(G);
          break;
        case "return":
          return y(G.a);
        case "if": {
          const R = M(y(G.a) ? G.yes : G.no);
          if (R !== void 0) return R;
          break;
        }
        case "for": {
          const R = We(y(G.a), -Me.fuel, Me.fuel), _ = We(y(G.b), -Me.fuel, Me.fuel);
          ve(_ - R <= i, "loop exceeds fuel");
          for (let T = R; T < _; T++) {
            A(), c[G.id] = T;
            const j = M(G.body);
            if (j !== void 0) return j;
          }
        }
      }
  }
  ve(Number.isSafeInteger(t), "invalid seed"), M(a.body);
  const S = h.length / 3;
  ve(S && p.every((E) => E < S) && m.every((E) => E < S), "empty geometry or invalid index");
  const P = {
    position: new Float32Array(h),
    index: new Uint32Array(p),
    fuel: Me.fuel - i
  };
  d && (P.faceMaterials = d.slice(0, p.length / 3)), m.length && (P.edges = new Uint32Array(m));
  function k(E, G) {
    return ve(E.length === S * G, "incomplete vertex attributes"), new Float32Array(E);
  }
  return v.length && (P.uv = k(v, 2)), w.length && (P.color = k(w, 3)), P.normal = g.length ? k(g, 3) : o(P.position, P.index), C.size && (P.attributes = Object.fromEntries([...C].filter(([, E]) => E.length).map(([E, G]) => {
    const R = a.attrs.get(E);
    return [E, {
      size: R,
      array: k(G, R)
    }];
  }))), P;
}
function Fu(e, t) {
  const n = new Float32Array(e.length);
  for (let o = 0; o < t.length; o += 3) {
    const a = 3 * t[o], r = 3 * t[o + 1], i = 3 * t[o + 2], s = e[r] - e[a], l = e[r + 1] - e[a + 1], c = e[r + 2] - e[a + 2], f = e[i] - e[a], u = e[i + 1] - e[a + 1], d = e[i + 2] - e[a + 2], h = l * d - c * u, p = c * f - s * d, m = s * u - l * f;
    for (const g of [
      a,
      r,
      i
    ])
      n[g] += h, n[g + 1] += p, n[g + 2] += m;
  }
  for (let o = 0; o < e.length; o += 3) {
    const a = Math.hypot(n[o], n[o + 1], n[o + 2]);
    if (!a) n[o + 1] = 1;
    else for (let r = o; r < o + 3; r++) n[r] /= a;
  }
  return n;
}
function yo(e) {
  if (!e) throw new X("Composition integrity or computation budget exceeded");
}
function ju() {
  let e = 0, t = 0, n = 0, o = 0, a = 0;
  return (r) => {
    n += r.fuel, e += r.position.length / 3, t += r.index.length / 3, a += (r.edges?.length ?? 0) / 2;
    for (const i of Object.values(r)) ArrayBuffer.isView(i) && (o += i.byteLength);
    for (const i of Object.values(r.attributes ?? {})) o += i.array.byteLength;
    return yo(n <= 12e6 && e <= 25e4 && t <= 32e4 && a <= 12e4 && o <= 25165824), {
      triangles: t,
      fuel: n,
      bytes: o
    };
  };
}
function _u(e, t, n, o) {
  return {
    ...Pu(t, {
      inputs: n,
      seed: o
    }, Cf),
    name: e,
    custom: !0
  };
}
function Gu(e, t = {}, n = 0) {
  const o = e.slice(), a = ju(), r = Object.entries(t);
  yo(r.length <= 16);
  const i = new Set(e.map((s) => s.name));
  for (const [s, l] of r) {
    yo(!i.has(s));
    const c = _u(s, l, o, n);
    a(c), e.push(c), i.add(s);
  }
  return e;
}
function Ru({ source: e, programs: t, seed: n, scene: o, sceneHash: a }) {
  if (o != null || a != null) throw new X(Lo + " does not evaluate scene.pipe");
  return {
    parts: Gu(Cu(e), t, n),
    graph: null
  };
}
function Yr(e, { programs: t, seed: n }) {
  return Ru({
    source: e,
    programs: t,
    seed: n
  });
}
function ja(e, t, n, o, a = 0) {
  t.boundingSphere || t.computeBoundingSphere();
  const { x: r, y: i, z: s, w: l, h: c, d: f } = n, u = (t.boundingSphere.center.length() + t.boundingSphere.radius) * Math.max(Math.abs(l), Math.abs(c), Math.abs(f)) + (o?.[0] === "bob" ? Math.abs(o[2]) : 0) + a;
  e.expandByPoint(new O(r - u, i - u, s - u)), e.expandByPoint(new O(r + u, i + u, s + u));
}
function Lu(e, t, n = new Ce(), o = [], a) {
  const r = new Ce(), i = new Nt(), s = new Nt(), l = new O();
  let c = !1, f;
  return () => {
    if (!c) {
      let d = function(h) {
        if (!h.userData.sky) {
          if (h.isMesh || h.isLine || h.isPoints) {
            const p = h.geometry;
            h.isInstancedMesh ? (h.boundingSphere || h.computeBoundingSphere(), s.copy(h.boundingSphere).applyMatrix4(h.matrixWorld)) : p && (p.boundingSphere || p.computeBoundingSphere(), s.copy(p.boundingSphere).applyMatrix4(h.matrixWorld)), p && !s.isEmpty() && r.union(s.getBoundingBox(new Ce()));
          }
          for (const p of h.children) d(p);
        }
      };
      e.updateMatrixWorld(!0), d(e), r.union(n), r.isEmpty() ? i.set(new O(), 0) : r.getBoundingSphere(i), f = o.map((h) => (h.rig.root.getWorldPosition(l), {
        actor: h,
        radius: 2 * (i.radius + l.distanceTo(i.center))
      })), c = !0;
    }
    let u = Math.max(500, t.position.distanceTo(i.center) + i.radius + 1);
    a && !a.isEmpty() && (u = Math.max(u, t.position.distanceTo(a.center) + a.radius + 1));
    for (const { actor: d, radius: h } of f)
      d.rig.root.getWorldPosition(l), u = Math.max(u, t.position.distanceTo(l) + h + 1);
    u > 500 && (u = Math.ceil(u / 64) * 64), t.far !== u && (t.far = u, t.updateProjectionMatrix());
  };
}
function Tu(e) {
  if (!e || e.userData.custom || e.userData.edges || e.index?.count !== 36 || Object.keys(e.attributes).length !== 2) return !1;
  const { position: t, normal: n } = e.attributes;
  if (t?.count !== 24 || n?.count !== 24) return !1;
  const o = /* @__PURE__ */ new Set();
  for (let a = 0; a < 24; a += 4) {
    const r = [
      0,
      1,
      2
    ].find((c) => Math.abs(n.getComponent(a, c)) === 1);
    if (r === void 0) return !1;
    const i = n.getComponent(a, r), s = /* @__PURE__ */ new Set();
    o.add(r * 2 + (i > 0 ? 1 : 0));
    for (let c = a; c < a + 4; c++) {
      for (let f = 0; f < 3; f++) if (Math.abs(t.getComponent(c, f)) !== 0.5 || n.getComponent(c, f) !== (r === f ? i : 0)) return !1;
      if (t.getComponent(c, r) !== 0.5 * i) return !1;
      s.add(2 * t.getComponent(c, (r + 1) % 3) + t.getComponent(c, (r + 2) % 3));
    }
    if (s.size !== 4) return !1;
    const l = [
      0,
      1,
      2,
      0,
      2,
      3
    ];
    for (let c = 0; c < 6; c++) if (e.index.getX(a * 1.5 + c) !== a + l[c]) return !1;
  }
  return o.size === 6;
}
function Qu(e, t, n = !1) {
  const o = n ? [
    -1,
    1 - Math.SQRT2,
    0,
    0,
    Math.SQRT2 - 1,
    1
  ] : [
    -1,
    0,
    0,
    1
  ], a = o.length, r = [], i = [], s = [], l = [];
  for (let f = 0; f < 3; f++) for (const u of [-1, 1]) {
    const d = (f + 1) % 3, h = (f + 2) % 3, p = r.length / 3, m = [
      0,
      0,
      0
    ];
    m[f] = u;
    for (let g = 0; g < a; g++) for (let v = 0; v < a; v++) {
      const w = m.slice(), C = m.slice();
      w[d] = v < a / 2 ? -1 : 1, w[h] = g < a / 2 ? -1 : 1, C[d] = o[v], C[h] = o[g];
      const b = Math.sqrt(1 + o[v] ** 2 + o[g] ** 2), A = C.map((M, S) => M * e[S]), x = Math.hypot(...A);
      for (let M = 0; M < 3; M++)
        r.push(w[M] * 0.5 + (C[M] / b - w[M]) * t / e[M]), i.push(A[M] / x), s.push(m[M]);
      if (!v || !g) continue;
      const I = p + g * a + v, z = I - a - 1, D = z + 1, y = I - 1, B = v < a / 2 != g < a / 2 ? [
        z,
        D,
        y,
        D,
        I,
        y
      ] : [
        z,
        D,
        I,
        z,
        I,
        y
      ];
      l.push(...u > 0 ? B : B.reverse());
    }
  }
  const c = new zo();
  return c.setAttribute("position", new fo(r, 3)), c.setAttribute("normal", new fo(i, 3)), c.setAttribute("finishAxis", new gs(s, 3)), c.setIndex(l), c.userData = {
    name: "box",
    edgeRadius: t
  }, c;
}
function Uu(e, t, n, o, a) {
  if (!Tu(n.box) || t.slots?.box) return;
  let r = Math.min(24, 320 - e.size - (o?.groups ?? 0)), i = Math.min(57600, Ka - a);
  if (r <= 0 || i < 96) return;
  const s = new Set(t.animation?.map(([p]) => p));
  for (const p of t.characters ?? []) for (const [m] of p.attachments ?? []) s.add(m);
  const l = [t.spawn, ...Object.values(t.views ?? {}).slice(0, 16)].filter(Boolean), c = [], f = new le(), u = new Ua();
  for (const p of e.values()) {
    const { shape: m, surf: g, skin: v, e: w, o: C, items: b } = p, A = pr[g?.kind];
    if (m !== "box" || v || w || C !== 1 || !A || g.physical || g.layer?.coverage === 1 || g.layer && g.roughness < 0.45) continue;
    const x = /* @__PURE__ */ new Map();
    for (const I of b) {
      if (s.has(I.i)) continue;
      const { w: z, h: D, d: y } = I, B = Math.min(A.edge, 0.1 * Math.min(z, D, y));
      if (B < 25e-4) continue;
      const M = z + "/" + D + "/" + y;
      x.has(M) || x.set(M, {
        batch: p,
        span: [
          z,
          D,
          y
        ],
        radius: B,
        items: [],
        score: 0
      });
      const S = x.get(M);
      S.items.push(I);
      const P = f.makeRotationFromEuler(u.set(I.a, I.b, I.f)).elements;
      let k = 1 / 0;
      for (const E of l) {
        const G = E[0] - I.x, R = E[1] - I.y, _ = E[2] - I.z, T = Math.abs(G * P[0] + R * P[1] + _ * P[2]) - z * 0.5, j = Math.abs(G * P[4] + R * P[5] + _ * P[6]) - D * 0.5, L = Math.abs(G * P[8] + R * P[9] + _ * P[10]) - y * 0.5, Q = Math.min(0, T, j, L);
        k = Math.min(k, T * T + j * j + L * L - Q * Q);
      }
      S.score = Math.max(S.score, B / Math.sqrt(Math.max(0.25, k)));
    }
    c.push(...x.values());
  }
  c.sort((p, m) => m.score - p.score);
  const d = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set();
  for (const { batch: p, items: m, span: g, radius: v, score: w } of c) {
    if (!r || i < 96 || w < 65e-5) break;
    if (m.length * 96 > i) continue;
    const C = Qu(g, v, w > 6e-3 && m.length <= 12 && i >= m.length * 288);
    i -= m.length * (C.index.count / 3 - 12), e.set(/* @__PURE__ */ Symbol(), {
      ...p,
      items: m,
      geometry: C
    }), r--, h.add(p);
    for (const b of m) d.add(b);
  }
  for (const [p, m] of e) h.has(m) && (m.items = m.items.filter((g) => !d.has(g)), m.items.length || e.delete(p));
}
function Nu(e) {
  return e.software || globalThis.matchMedia?.("(pointer:coarse)").matches || globalThis.navigator?.deviceMemory <= 4 ? Ao / 2 : Ao;
}
var Ao, Un = Ke((() => {
  Ao = 262144;
}));
function Qo(e, t) {
  const n = { count: t };
  for (const o of Wt(e)) n[o] = new e[o].constructor(t * Nn(o));
  return n;
}
function In(e, t, n, o, a) {
  if (a)
    for (const r of Wt(e)) {
      const i = Nn(r);
      e[r].set(n[r].subarray(o * i, (o + a) * i), t * i);
    }
}
function $r(e, t, n, o) {
  const a = Math.sqrt(o / n);
  for (let r = t * 3, i = (t + n) * 3; r < i; r += 3) {
    const s = Math.min(a, 1e3 / Math.max(e[r], e[r + 1], e[r + 2]));
    e[r] *= s, e[r + 1] *= s, e[r + 2] *= s;
  }
}
function Ou(e, t) {
  const n = Qo(t, t.count);
  In(n, 0, t, 0, t.count);
  let o = 0;
  for (const { samples: a, count: r } of e.pages)
    $r(n.scales, o, a, r), o += a;
  if (o !== t.count) throw Error("Gaussian overview count does not match the page table.");
  return n;
}
function qu(e, t) {
  if (t === e.count) return e;
  const n = Qo(e, t);
  for (let o = 0; o < t; o++) {
    const a = Math.floor((o + 0.5) * e.count / t);
    for (const r of Wt(n)) {
      const i = Nn(r);
      for (let s = 0; s < i; s++) n[r][i * o + s] = e[r][i * a + s];
    }
  }
  return $r(n.scales, 0, t, e.count), n;
}
function Wu(e, t) {
  let n = 0;
  return e.pages.map((o) => {
    const { samples: a, bounds: r } = o, i = n;
    n += a;
    const s = new O((r[0] + r[3]) / 2, (r[1] + r[4]) / 2, (r[2] + r[5]) / 2), l = 0.5 * Math.hypot(r[3] - r[0], r[4] - r[1], r[5] - r[2]), c = /* @__PURE__ */ new Map();
    if (t.jointIndices) for (let d = i * 4; d < n * 4; d++) {
      const h = t.jointWeights[d], p = t.jointIndices[d];
      h && c.set(p, (c.get(p) ?? 0) + h);
    }
    const f = Array.from(c, ([d, h]) => ({
      id: d,
      weight: h / (a * 255),
      point: new O()
    }));
    let u = 0;
    for (let d = i * 3; d < n * 3; d++) u = Math.max(u, t.scales[d]);
    return {
      page: o,
      start: i,
      center: s,
      radius: l + 3 * u,
      bones: f,
      score: 0,
      desired: 0,
      retry: 0
    };
  });
}
function Vu(e, t) {
  const n = new Ce().setFromArray(t), o = n.getSize(new O()), a = 32 / Math.max(o.x, o.y, o.z, 1e-6), r = (c, f) => Math.min(31, Math.max(0, Math.floor((c - f) * a))) + 1, i = (c) => r(c.x, n.min.x) + 34 * (r(c.y, n.min.y) + 34 * r(c.z, n.min.z)), s = new Int32Array(34 ** 3).fill(-1), l = new O();
  for (let c = 0; c < t.length; c += 3) s[i(l.fromArray(t, c))] = c;
  for (const c of e) {
    const f = i(c.center);
    let u = 1 / 0;
    for (let d = -1; d <= 1; d++) for (let h = -1; h <= 1; h++) for (let p = -1; p <= 1; p++) {
      const m = s[f + p + 34 * (h + 34 * d)];
      if (m < 0) continue;
      const g = l.fromArray(t, m).distanceToSquared(c.center);
      g < u && (u = g, c.anchor = m);
    }
  }
}
function Hu(e) {
  const t = new le(), n = new le(), o = new hs(), a = new Nt(), r = new O();
  return (i, s) => {
    s.updateWorldMatrix(!0, !1), t.copy(s.matrixWorldInverse), e.mesh?.isInstancedMesh ? (e.mesh.updateWorldMatrix(!0, !1), e.mesh.getMatrixAt(e.n, n), t.multiply(e.mesh.matrixWorld).multiply(n)) : e.root && t.multiply(e.root.matrixWorld);
    const l = t.getMaxScaleOnAxis(), c = s.projectionMatrix;
    o.setFromProjectionMatrix(c);
    const f = [];
    for (const u of i) {
      if (u.page.count === u.page.samples) continue;
      const d = a.center;
      let h = 0;
      if (u.bones.length && e.jointDeltas) {
        d.set(0, 0, 0);
        for (const w of u.bones)
          w.point.copy(u.center).applyMatrix4(e.jointDeltas[w.id]), d.addScaledVector(w.point, w.weight);
        for (const w of u.bones) h = Math.max(h, d.distanceTo(w.point));
      } else if (d.copy(u.center), u.anchor !== void 0) {
        const w = u.anchor, C = e.rest, b = e.geometry.attributes.position.array;
        d.x += b[w] - C[w], d.y += b[w + 1] - C[w + 1], d.z += b[w + 2] - C[w + 2];
      }
      if (d.applyMatrix4(t), a.radius = l * (u.radius + h), !o.intersectsSphere(a)) continue;
      const p = Math.max(s.near, -d.z);
      r.copy(d), r.z = -p, r.applyMatrix4(c);
      const m = l * u.radius * Math.abs(c.elements[5]) / (s.isOrthographicCamera ? 1 : p), g = Math.min(4, m * m) / u.page.samples;
      if (g < 1e-7) continue;
      const v = r.x * r.x + r.y * r.y;
      u.score = g * (u.desired ? 1.18 : 1) / (1 + 4 * v), f.push(u);
    }
    return f.sort((u, d) => d.score - u.score);
  };
}
function _a(e, t) {
  let n = e.count;
  for (const i of t) i.detail && (n += i.detail.count - i.page.samples);
  const o = Qo(e, n);
  let a = 0, r = 0;
  for (const i of t) i.detail && (In(o, r, e, a, i.start - a), r += i.start - a, In(o, r, i.detail, 0, i.detail.count), r += i.detail.count, a = i.start + i.page.samples);
  return In(o, r, e, a, e.count - a), o;
}
function Ku({ set: e, skin: t, overview: n, budget: o, signal: a, load: r, replace: i }) {
  a?.throwIfAborted();
  const s = new AbortController(), l = /* @__PURE__ */ new Map(), c = Wu(e, n), f = Hu(t), u = Math.max(0, Math.floor(o) - n.count);
  u && !n.jointIndices && t.rest && t.geometry?.attributes.position && Vu(c, t.rest);
  let d = Ou(e, n), h = d.count, p = _a(d, []), m, g, v = 0, w, C = !1, b = !1, A = [], x = 0, I = 0, z = 0, D = !1;
  function y() {
    C = !0, !b && !w && (w = setTimeout(B, 90));
  }
  async function B() {
    if (w = void 0, !D) {
      C = !1, b = !0;
      try {
        const G = _a(d, c);
        await i(G, s.signal), D || (h = G.count);
      } catch {
        D || I++;
      } finally {
        b = !1, !D && C && y();
      }
    }
  }
  async function M(G) {
    const R = new AbortController();
    l.set(G, R);
    try {
      const _ = await r(G.page, R.signal);
      if (R.signal.aborted) return;
      if (_.count !== G.page.count || Wt(_) !== Wt(d)) throw Error("Gaussian detail does not match its page.");
      G.detail = qu(_, G.desired), x++, z++, y();
    } catch {
      R.signal.aborted || (I++, G.retry = Date.now() + 5e3);
    } finally {
      l.get(G) === R && l.delete(G), S();
    }
  }
  function S() {
    for (; !D && l.size < 3 && A.length; ) M(A.pop());
  }
  function P() {
    if (g = void 0, D) return;
    const G = Date.now();
    v = G + 150;
    const R = f(c, m);
    for (const j of c) j.desired = 0;
    let _ = u, T = 0;
    A = [];
    for (const j of R) {
      const L = j.page.count - j.page.samples;
      if (!(L > _ && _ < u) && (j.desired = j.page.samples + Math.min(L, _), _ -= j.desired - j.page.samples, T++, !_ || T === 256))
        break;
    }
    for (const j of c)
      j.detail && j.detail.count !== j.desired && (j.detail = null, x--, y()), !j.desired && l.has(j) && (l.get(j).abort(), l.delete(j));
    for (const j of R) j.desired && !j.detail && !l.has(j) && j.retry <= G && A.push(j);
    A.reverse(), S();
  }
  function k(G) {
    D || !u || (m = G, g || (g = setTimeout(P, Math.max(0, v - Date.now()))));
  }
  function E() {
    if (!D) {
      D = !0, a?.removeEventListener("abort", E), clearTimeout(g), clearTimeout(w), s.abort();
      for (const G of l.values()) G.abort();
      l.clear(), A.length = c.length = x = 0, m = d = p = null, h = 0;
    }
  }
  return a?.addEventListener("abort", E, { once: !0 }), {
    get initial() {
      return p;
    },
    update: k,
    dispose: E,
    get status() {
      return {
        pages: c.length,
        count: h,
        resident: x,
        pending: l.size + A.length,
        loaded: z,
        failed: I
      };
    }
  };
}
var io, Ga, Nn, Wt, Jr = Ke((() => {
  io = [
    "positions",
    "rotations",
    "scales",
    "colors"
  ], Ga = [
    ...io,
    "jointIndices",
    "jointWeights"
  ], Nn = (e) => e === "positions" || e === "scales" ? 3 : 4, Wt = (e) => e.jointIndices ? Ga : io;
}));
function Uo(e) {
  if (!bo(e, ns) || !pn(e) || !Mt(e.count, Pe.pagedCount) || !nn(Zr, e.repository) || !nn(es, e.revision) || !nn(xo, e.overview) || !Array.isArray(e.pages) || !Mt(e.pages.length, Pe.pages)) throw Error("Invalid paged Gaussian manifest");
  let t = 0, n = 0;
  for (const o of e.pages) {
    if (!bo(o, ts) || !Mt(o.count, Pe.pageSize) || !Mt(o.samples, o.count) || !nn(xo, o.sha256) || !Array.isArray(o.bounds) || o.bounds.length !== 6) throw Error("Invalid Gaussian page descriptor");
    for (let a = 0; a < 6; a++) {
      const r = o.bounds[a];
      if (!Number.isFinite(r) || Math.abs(r) >= Pe.position || a < 3 && r > o.bounds[a + 3]) throw Error("Invalid Gaussian page bounds");
    }
    t += o.count, n += o.samples;
  }
  if (t !== e.count || n > Pe.overview) throw Error("Invalid Gaussian page totals");
  return n;
}
function Yu(e) {
  return e.length < 4 || e.length % 4 || !/^[A-Za-z0-9+/]+={0,2}(?![\s\S])/.test(e) ? !1 : e.endsWith("==") ? "AQgw".includes(e.at(-3)) : e.endsWith("=") ? "AEIMQUYcgkosw048".includes(e.at(-2)) : !0;
}
function $u(e) {
  if (e === void 0) return [];
  if (!Gn(e)) throw Error("Expected a Gaussian set map");
  const t = Object.entries(e);
  if (t.length > Pe.sets) throw Error("Too many Gaussian sets");
  let n = 0, o = 0;
  for (const [a, r] of t) {
    if (!os.test(a) || a === "prototype" || Object.hasOwn(Object.prototype, a)) throw Error("Invalid Gaussian set name");
    if (pn(r)) {
      Uo(r);
      continue;
    }
    if (!Gn(r) || Object.keys(r).length !== Mo.length || !Mo.every((i) => Object.hasOwn(r, i)) || !No.includes(r.encoding) || !Number.isSafeInteger(r.count) || r.count < 1 || typeof r.data != "string") throw Error("Invalid Gaussian set descriptor for " + a);
    if (n += r.count, o += r.data.length, n > Pe.count || o > Pe.encodedBytes) throw Error("Gaussian set budget exceeded");
    if (!Yu(r.data)) throw Error("Invalid Gaussian set base64 for " + a);
  }
  return t;
}
async function Ju({ encoding: e, count: t, data: n }) {
  const o = atob(n), a = t * On(e);
  if (o.length < 18 || !o.startsWith("\b")) throw Error("Invalid Gaussian set gzip");
  const r = o.length;
  if ((o.charCodeAt(r - 4) | o.charCodeAt(r - 3) << 8 | o.charCodeAt(r - 2) << 16 | o.charCodeAt(r - 1) << 24) !== a) throw Error("Gaussian set size does not match its descriptor");
  const i = o.indexOf("\0".repeat(8) + "\b", 10);
  if (i >= 0 && await Ra(o.slice(0, i + 8), 0).catch(() => null)) throw Error("Gaussian set must contain one gzip member");
  return Ra(o, a);
}
async function Ra(e, t) {
  let n = 0;
  const o = new ReadableStream({ pull(s) {
    const l = new Uint8Array(Math.min(4096, e.length - n));
    for (let c = 0; c < l.length; c++) l[c] = e.charCodeAt(n++);
    s.enqueue(l), n === e.length && s.close();
  } }).pipeThrough(new DecompressionStream("gzip")).getReader(), a = new Uint8Array(t);
  let r = 0;
  const i = Error("Gaussian set expands beyond its declared size");
  try {
    for (; ; ) {
      const { done: s, value: l } = await o.read();
      if (s) break;
      if (r + l.length > a.length)
        throw await o.cancel(), i;
      a.set(l, r), r += l.length;
    }
  } catch (s) {
    throw s === i ? s : Error("Invalid Gaussian set gzip");
  } finally {
    o.releaseLock();
  }
  if (r !== a.length) throw Error("Gaussian set size does not match its descriptor");
  return a;
}
function Xr(e, t, n, o) {
  const a = On(t), r = e.length / a, i = new DataView(e.buffer, e.byteOffset, e.byteLength), s = o && {
    count: r,
    positions: new Float32Array(3 * r),
    scales: new Float32Array(3 * r),
    rotations: new Float32Array(4 * r),
    colors: new Uint8Array(4 * r)
  };
  o && a === 40 && (s.jointIndices = new Uint8Array(4 * r), s.jointWeights = new Uint8Array(4 * r));
  let l = !1;
  for (let c = 0, f = 0; c < r; c++, f += a) {
    for (let v = 0; v < 3; v++) {
      const w = i.getFloat32(f + 4 * v, !0), C = i.getFloat32(f + 12 + 4 * v, !0);
      if (!(Math.abs(w) < Pe.position)) throw Error("Invalid Gaussian position at record " + c);
      if (!(C > 0 && C <= Pe.scale)) throw Error("Invalid Gaussian scale at record " + c);
      o && (s.positions[3 * c + v] = w, s.scales[3 * c + v] = C);
    }
    e[f + 27] && (l = !0);
    const u = e[f + 28] - 128, d = e[f + 29] - 128, h = e[f + 30] - 128, p = e[f + 31] - 128, m = Math.hypot(u, d, h, p);
    if (!m) throw Error("Invalid Gaussian rotation at record " + c);
    let g = 0;
    for (let v = 0; v < 4; v++) {
      const w = 4 * c + v;
      if (o && (s.colors[w] = e[f + 24 + v], s.rotations[w] = (e[f + 28 + (v + 1) % 4] - 128) / m), a === 40) {
        const C = e[f + 32 + v], b = e[f + 36 + v];
        if (b && C >= n) throw Error("Gaussian joint index out of range at record " + c);
        g += b, o && (s.jointIndices[w] = C, s.jointWeights[w] = b);
      }
    }
    if (a === 40 && g !== 255) throw Error("Gaussian weights must sum to 255 at record " + c);
  }
  if (!l && !cn.includes(t)) throw Error("Gaussian set contains no visible splats");
  return s;
}
function Xu(e, t, n, o) {
  const a = On(t);
  if (!cn.includes(t) || !Mt(n, Pe.joints) || !(e instanceof Uint8Array) || !Mt(e.length / a, Pe.overview)) throw Error("Invalid Gaussian page records");
  return Xr(e, t, n, o);
}
function Zu(e, t, n = Pe.joints) {
  return Xu(e, t, n, !0);
}
async function ed(e) {
  if ($u({ cloud: e }), pn(e)) throw Error("Use the Gaussian page loader for paged assets");
  return Xr(await Ju(e), e.encoding, Pe.joints, !0);
}
var wo, La, cn, No, Ta, Zr, xo, es, ts, ns, bo, Mt, nn, pn, _n, Pe, os, Mo, Gn, On, as = Ke((() => {
  wo = Object.freeze({
    sets: 8,
    bindings: 8,
    count: 1e5,
    pageSize: 32768,
    pages: 8192,
    overview: 65536,
    pagedCount: 268435456,
    joints: 22,
    position: 1e5,
    scale: 1e3,
    encodedBytes: 5242880
  }), La = Object.freeze(["gzip-splat-v1", "gzip-splat-lbs-v1"]), cn = Object.freeze(["paged-splat-v1", "paged-splat-lbs-v1"]), No = Object.freeze([...La, ...cn]), Ta = "^[a-zA-Z0-9][a-zA-Z0-9-]{0,38}/(?!\\.{1,2}$)[a-zA-Z0-9_.-]{1,100}(?![\\s\\S])", Zr = new RegExp(Ta), xo = /^[0-9a-f]{64}(?![\s\S])/, es = /^[0-9a-f]{40}(?![\s\S])/, ts = [
    "count",
    "samples",
    "sha256",
    "bounds"
  ], ns = [
    "encoding",
    "count",
    "repository",
    "revision",
    "overview",
    "pages"
  ], bo = (e, t) => Gn(e) && Object.keys(e).length === t.length && t.every((n) => Object.hasOwn(e, n)), Mt = (e, t) => Number.isSafeInteger(e) && e > 0 && e <= t, nn = (e, t) => typeof t == "string" && e.test(t), pn = (e) => cn.includes(e?.encoding), _n = (e) => e?.encoding === "gzip-splat-lbs-v1" || e?.encoding === "paged-splat-lbs-v1", Pe = wo, os = /^[a-zA-Z][a-zA-Z0-9_-]{0,63}(?![\s\S])/, Mo = [
    "encoding",
    "count",
    "data"
  ], Gn = (e) => e !== null && typeof e == "object" && !Array.isArray(e), On = (e) => _n({ encoding: e }) ? 40 : 32;
}));
async function rs(e, t, n, o, a) {
  const r = "https://raw.githubusercontent.com/" + e.repository + "/" + e.revision + "/gaussians/" + t + ".bin", i = new AbortController(), s = () => i.abort();
  o?.throwIfAborted(), o?.addEventListener("abort", s, { once: !0 });
  const l = setTimeout(s, 15e3);
  try {
    const c = await fetch(r, {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      redirect: "error",
      signal: i.signal
    });
    if (c.status !== 200 || !c.body) throw Error("Gaussian page unavailable. Check its public repository and revision.");
    const f = n * (_n(e) ? 40 : 32), u = new Uint8Array(f);
    let d = 0;
    const h = c.body.getReader();
    try {
      for (; ; ) {
        const { done: m, value: g } = await h.read();
        if (m) break;
        if (d + g.length > f)
          throw await h.cancel(), Error("Oversized Gaussian page.");
        u.set(g, d), d += g.length;
      }
    } finally {
      h.releaseLock();
    }
    if (d !== f) throw Error("Incomplete Gaussian page.");
    const p = await crypto.subtle.digest("SHA-256", u);
    if (Array.from(new Uint8Array(p), (m) => m.toString(16).padStart(2, "0")).join("") !== t) throw Error("Gaussian page digest mismatch.");
    return i.signal.throwIfAborted(), Zu(u, e.encoding, a);
  } finally {
    i.abort(), clearTimeout(l), o?.removeEventListener("abort", s);
  }
}
function ss(e, t, n, { bounds: o }) {
  for (let a = t * 3; a < n * 3; a++) {
    const r = e.positions[a], i = a % 3;
    if (r < o[i] || r > o[i + 3]) throw Error("Gaussian page falls outside its declared bounds.");
  }
}
async function td(e, t, n = 22) {
  const o = Uo(e), a = await rs(e, e.overview, o, t, n);
  let r = 0;
  for (const i of e.pages)
    ss(a, r, r + i.samples, i), r += i.samples;
  if (!a.colors.some((i, s) => s % 4 === 3 && i)) throw Error("No visible splats in the overview.");
  return a;
}
function nd(e, t) {
  Uo(e);
  const n = new Set(e.pages);
  return async (o, a) => {
    if (!n.has(o)) throw Error("Unknown Gaussian page.");
    const r = await rs(e, o.sha256, o.count, a, t);
    return ss(r, 0, o.count, o), r;
  };
}
function od(e, t, n) {
  if (t.count <= n) return {
    set: e,
    overview: t
  };
  const o = (n - e.pages.length) / (t.count - e.pages.length), a = e.pages.map((s) => ({
    ...s,
    samples: 1 + Math.floor((s.samples - 1) * o)
  })), r = a.reduce((s, l) => s + l.samples, 0), i = { count: r };
  for (const s of [
    "positions",
    "scales",
    "rotations",
    "colors",
    "jointIndices",
    "jointWeights"
  ]) {
    const l = t[s];
    if (!l) continue;
    const c = l.length / t.count, f = i[s] = new l.constructor(r * c);
    let u = 0, d = 0;
    for (let h = 0; h < a.length; h++) {
      const p = a[h].samples, m = e.pages[h].samples;
      for (let g = 0; g < p; g++) {
        const v = u + Math.floor((g + 0.5) * m / p) * c;
        for (let w = 0; w < c; w++) f[d++] = l[v + w];
      }
      u += m * c;
    }
  }
  return {
    set: {
      ...e,
      pages: a
    },
    overview: i
  };
}
var ad = Ke((() => {
  as(), Jr();
}));
function Oo(e, t) {
  const n = e.attributes.position, o = e.index?.array;
  if (!o?.length || o.length % 3 || n?.itemSize !== 3) throw Error("A Gaussian skin needs an indexed triangle mesh.");
  const a = [], r = t ?? n.array, i = new Rn();
  for (let s = 0; s < o.length / 3; s++) st(i, r, o, s).getArea() > 1e-12 && a.push(s);
  if (!a.length) throw Error("The Gaussian proxy has no usable triangles.");
  return {
    faces: a,
    pos: r,
    indices: o
  };
}
function is({ faces: e, pos: t, indices: n }) {
  const o = new Rn(), a = new Float64Array(n.length), r = new O();
  for (const h of e) st(o, t, n, h).getMidpoint(r).toArray(a, h * 3);
  function i(h) {
    const p = new Ce();
    for (const v of h)
      st(o, t, n, v), p.expandByPoint(o.a).expandByPoint(o.b).expandByPoint(o.c);
    if (h.length <= 8) return {
      box: p,
      list: h
    };
    p.getSize(r);
    const m = r.x >= r.y && r.x >= r.z ? 0 : r.y >= r.z ? 1 : 2;
    h.sort((v, w) => a[v * 3 + m] - a[w * 3 + m]);
    const g = h.length >> 1;
    return {
      box: p,
      left: i(h.slice(0, g)),
      right: i(h.slice(g))
    };
  }
  const s = i(e), l = new O();
  let c, f, u = 0;
  function d(h, p) {
    if (h.list) {
      if (u += h.list.length, u > 16e6) throw Error("The Gaussian binding is too complex. Use a simpler proxy or fewer splats.");
      for (const C of h.list) {
        st(o, t, n, C).closestPointToPoint(p, l);
        const b = l.distanceToSquared(p);
        b < c && (c = b, f = C);
      }
      return;
    }
    const { left: m, right: g } = h, v = m.box.clampPoint(p, l).distanceToSquared(p), w = g.box.clampPoint(p, l).distanceToSquared(p);
    Math.min(v, w) < c && d(v <= w ? m : g, p), Math.max(v, w) < c && d(v <= w ? g : m, p);
  }
  return (h) => {
    if (c = 1 / 0, f = -1, d(s, h), f < 0) throw Error("Invalid Gaussian center.");
    return f;
  };
}
function rd() {
  const e = new O(), t = new O(), n = new O(), o = new le();
  return ({ a, b: r, c: i }, s) => (e.subVectors(r, a), n.crossVectors(e, t.subVectors(i, a)), n.lengthSq() < 4e-24 ? !1 : (e.normalize(), n.normalize(), t.crossVectors(n, e), s.setFromRotationMatrix(o.makeBasis(e, t, n)), !0));
}
async function sd(e, t, n) {
  n.throwIfAborted();
  const o = is(Oo(t.geometry, t.rest)), a = new O(), r = new Uint32Array(e.count);
  let i = performance.now();
  for (let s = 0; s < e.count; s++)
    r[s] = o(a.fromArray(e.positions, s * 3)), s % 256 === 255 && performance.now() - i >= 10 && (await new Promise((l) => setTimeout(l, 0)), n.throwIfAborted(), i = performance.now());
  return r;
}
function id(e, t, n, o) {
  const { count: a, positions: r, rotations: i, colors: s } = e;
  if (!Number.isInteger(a) || a < 1 || a > 262144) throw Error("Gaussian skin exceeds the resident budget.");
  const l = Oo(t, n), { pos: c, indices: f } = l, u = qo.get(e), d = u?.indices === f ? u.owners : null, h = d || o ? null : is(l), p = new Int32Array(f.length / 3).fill(-1), m = new Int32Array(a), g = [], v = new Float32Array(p.length * 4), w = i.slice(), C = new Float32Array(a * 2), b = d ? null : new Float32Array(a * 3), A = rd(), x = new Rn(), I = new O(), z = new O(), D = new O(), y = new ze(), B = new ze();
  for (let T = a - 1; T >= 0; T--) {
    I.fromArray(r, T * 3);
    const j = d?.[T] ?? o?.[T] ?? h(I);
    if (st(x, c, f, j), p[j] === -1 && (g.push(j), A(x, y), y.invert().toArray(v, j * 4)), m[T] = p[j], p[j] = T, x.closestPointToPoint(I, z), !x.getBarycoord(z, D)) throw Error("The Gaussian proxy contains a singular triangle.");
    C[2 * T] = D.y, C[2 * T + 1] = D.z, b && I.sub(z).toArray(b, 3 * T);
  }
  const M = d ? s.slice() : null, S = new O(), P = new O(), k = new O(), E = new O(), G = new O(), R = new O();
  function _() {
    const T = t.attributes.position.array, j = t.attributes.normal?.array;
    for (let L = 0; L < g.length; L++) {
      const Q = g[L];
      st(x, T, f, Q), A(x, B) ? B.multiply(y.fromArray(v, 4 * Q)).normalize() : B.identity(), P.subVectors(x.b, x.a), k.subVectors(x.c, x.a), M && (j ? (E.fromArray(j, 3 * f[3 * Q]), G.fromArray(j, 3 * f[3 * Q + 1]).sub(E), R.fromArray(j, 3 * f[3 * Q + 2]).sub(E)) : S.crossVectors(P, k).normalize());
      for (let U = p[Q]; U !== -1; U = m[U]) {
        const N = U * 3, q = U * 4, V = C[2 * U], K = C[2 * U + 1];
        if (I.copy(x.a).addScaledVector(P, V).addScaledVector(k, K), b && I.add(z.fromArray(b, N).applyQuaternion(B)), I.toArray(r, N), y.fromArray(w, q).premultiply(B).toArray(i, q), M) {
          j && S.copy(E).addScaledVector(G, V).addScaledVector(R, K).normalize();
          const { x: Z, y: J, z: $ } = S, te = Math.max(0, -0.43 * Z + 0.62 * J + 0.65 * $), fe = Math.max(0, 0.81 * Z + 0.33 * J - 0.48 * $), re = 0.72 + 0.095 * J + 0.42 * te + 0.34 * fe * fe;
          s[q] = Math.min(255, M[q] * re), s[q + 1] = Math.min(255, M[q + 1] * re), s[q + 2] = Math.min(255, M[q + 2] * re);
        }
      }
    }
  }
  return { update: _ };
}
function cd(e, t, n = 4e4, o) {
  if (!Number.isInteger(n) || n < 1 || n > 6e4) throw Error("Use 1 to 60,000 generated splats.");
  const { faces: a, pos: r, indices: i } = Oo(e, o), s = new Float32Array(n * 3), l = new Float32Array(n * 4), c = new Float32Array(n * 3), f = new Uint8Array(n * 4), u = new Uint32Array(n), d = n >= a.length ? new Uint8Array(n) : null, h = 0.39, p = 0.58, m = new Rn(), g = new Float64Array(i.length / 3), v = new Uint32Array(g.length);
  for (const k of e.groups) v.fill(k.materialIndex, k.start / 3, (k.start + k.count) / 3);
  let w = 0;
  for (const k of a)
    g[k] = st(m, r, i, k).getArea(), w += g[k];
  const C = t.map((k) => parseInt(k.slice(1), 16)), b = new O(), A = new O(), x = new O(), I = new le(), z = new ze(), D = n >= a.length ? 1 : 0.6 * n / a.length, y = n - D * a.length;
  let B = 0, M = 0;
  function S(k, E, G, R, _) {
    const T = k.distanceToSquared(E), j = E.distanceToSquared(G), L = G.distanceToSquared(k);
    if (j > T && j >= L ? [k, E, G] = [
      E,
      G,
      k
    ] : L > T && L > j && ([k, E, G] = [
      G,
      k,
      E
    ]), R > 1) {
      const Z = R >> 1, J = k.clone().lerp(E, Z / R);
      S(k, J, G, Z, _), S(J, E, G, R - Z, _);
      return;
    }
    const Q = B * 3, U = B * 4, N = C[v[_]] ?? C[0] ?? 16777215;
    u[B++] = _, b.copy(k).add(E).add(G).multiplyScalar(1 / 3).toArray(s, Q);
    const q = b.subVectors(E, k).length();
    b.normalize();
    const V = A.crossVectors(b, x.subVectors(G, k)).length();
    d && (d[B - 1] = Math.round(255 * Math.max(0, Math.min(1, x.dot(b) / q)))), A.normalize(), x.crossVectors(A, b), z.setFromRotationMatrix(I.makeBasis(b, x, A)).toArray(l, U);
    const K = 1 / Math.sqrt(Math.min(1, D + y * g[_] / w));
    c[Q] = h * q * K, c[Q + 1] = p * V * K, c[Q + 2] = Math.min(c[Q], c[Q + 1]) * 0.115, f[U] = N >> 16, f[U + 1] = N >> 8, f[U + 2] = N, f[U + 3] = 248;
  }
  for (let k = 0; k < a.length; k++) {
    const E = a[k];
    M += g[E];
    const G = Math.round(D * (k + 1) + y * M / w) - B;
    G && (st(m, r, i, E), S(m.a, m.b, m.c, G, E));
  }
  const P = {
    count: n,
    positions: s,
    rotations: l,
    scales: c,
    colors: f
  };
  return d && (P.patch = {
    apex: d,
    along: h,
    across: p
  }), qo.set(P, {
    indices: i,
    owners: u
  }), P;
}
var qo, st, ld = Ke((() => {
  Un(), qo = /* @__PURE__ */ new WeakMap(), st = (e, t, n, o) => {
    const a = o * 3;
    return e.a.fromArray(t, 3 * n[a]), e.b.fromArray(t, 3 * n[a + 1]), e.c.fromArray(t, 3 * n[a + 2]), e;
  };
}));
function fd(e, t) {
  const { count: n, positions: o, rotations: a, jointIndices: r, jointWeights: i } = e, s = t.jointDeltas;
  if (!s?.length) throw Error("Weighted Gaussians need an explicit skin joint palette.");
  const l = new Uint8Array(n);
  for (let w = 0; w < n; w++) {
    const C = 4 * w;
    let b = 0, A = C;
    for (let x = C; x < C + 4; x++)
      if (i[x]) {
        if (r[x] >= s.length) throw Error("Gaussian joint index outside the skin palette.");
        i[x] > i[A] && (A = x), b += i[x];
      }
    if (b !== 255) throw Error("Gaussian joint weights must sum to 255.");
    l[w] = A - C;
  }
  const c = o.slice(), f = a.slice(), u = s.map(() => new ze()), d = new O(), h = new O(), p = new O(), m = new ze(), g = new ze();
  function v() {
    for (let w = 0; w < s.length; w++) u[w].setFromRotationMatrix(s[w]).normalize();
    for (let w = 0; w < n; w++) {
      const C = 3 * w, b = 4 * w, A = b + l[w], x = r[A];
      d.fromArray(c, C);
      const I = u[x];
      if (g.fromArray(f, b), i[A] === 255) {
        d.applyMatrix4(s[x]).toArray(o, C), g.premultiply(I).toArray(a, b);
        continue;
      }
      h.set(0, 0, 0);
      let z = 0, D = 0, y = 0, B = 0;
      for (let M = b; M < b + 4; M++) {
        const S = i[M];
        if (!S) continue;
        const P = r[M], k = u[P];
        h.addScaledVector(p.copy(d).applyMatrix4(s[P]), S);
        const E = k.dot(I) < 0 ? -S : S;
        z += k.x * E, D += k.y * E, y += k.z * E, B += k.w * E;
      }
      h.multiplyScalar(1 / 255).toArray(o, C), g.premultiply(m.set(z, D, y, B).normalize()).toArray(a, b);
    }
  }
  return { update: v };
}
var ud = Ke((() => {
}));
function dd(e, t, n) {
  const o = new Float32Array(e), a = new Uint32Array(o.buffer), r = new Uint32Array(e), i = /* @__PURE__ */ new Uint32Array(256);
  return (s, l, c) => {
    for (let d = 0; d < e; d++) {
      const h = 3 * d;
      o[d] = s * t[h] + l * t[h + 1] + c * t[h + 2], a[d] ^= a[d] >> 31 | 2147483648, n[d] = d;
    }
    let f = n, u = r;
    for (let d = 0; d < 32; d += 8) {
      i.fill(0);
      for (let p = 0; p < e; p++) i[a[p] >>> d & 255]++;
      for (let p = 0, m = 0; p < 256; p++) {
        const g = i[p];
        i[p] = m, m += g;
      }
      for (let p = 0; p < e; p++) {
        const m = f[p];
        u[i[a[m] >>> d & 255]++] = m;
      }
      const h = u;
      u = f, f = h;
    }
  };
}
function hd({ count: e, positions: t, rotations: n, scales: o, colors: a, patch: r }) {
  const i = r?.apex;
  if (!Number.isInteger(e) || e < 1 || e > 262144 || t?.length !== 3 * e || n?.length !== 4 * e || o?.length !== 3 * e || a?.length !== 4 * e || r && (!(i instanceof Uint8Array) || i.length !== e || !(r.along > 0 && r.across > 0))) throw Error("Invalid Gaussian buffers.");
  const s = Math.min(e, 512), l = Math.ceil(e / s), c = new Float32Array(s * l * 12), f = new Uint32Array(s * l), u = new F.DataTexture(c, s * 3, l, F.RGBAFormat, F.FloatType), d = new F.DataTexture(f, s, l, F.RedIntegerFormat, F.UnsignedIntType), h = dd(e, t, f), p = new F.Vector4(), m = new F.Matrix4(), g = new F.ShaderMaterial({
    defines: i ? { SURFACE_SPLATS: 1 } : {},
    uniforms: {
      ...F.UniformsUtils.clone(F.UniformsLib.fog),
      viewport: { value: p },
      patchSize: { value: r ? new F.Vector2(1 / r.along, 1 / r.across) : null },
      maxArea: { value: 128e6 / (36 * e) },
      splats: { value: u },
      ordering: { value: d }
    },
    vertexShader: cs,
    fragmentShader: ls,
    transparent: !0,
    premultipliedAlpha: !0,
    depthWrite: !1,
    fog: !0,
    clipping: !0,
    side: F.DoubleSide,
    forceSinglePass: !0
  }), v = new F.InstancedBufferGeometry();
  v.setAttribute("position", new F.Float32BufferAttribute([
    -1,
    -1,
    0,
    1,
    -1,
    0,
    1,
    1,
    0,
    -1,
    1,
    0
  ], 3)), v.setIndex([
    0,
    1,
    2,
    0,
    2,
    3
  ]), v.instanceCount = e;
  const w = new F.Mesh(v, g);
  w.name = "Gaussian splats", w.userData.visitOnly = !0, w.raycast = () => {
  }, w.frustumCulled = !1, w.renderOrder = -20;
  let C = !0, b = !1, A, x, I;
  w.onBeforeRender = (y, B, M, S, P) => {
    if (S.instanceCount = P === g && !b ? e : 0, !S.instanceCount) return;
    y.getCurrentViewport(p);
    const k = m.multiplyMatrices(M.matrixWorldInverse, w.matrixWorld).elements;
    !C && A === k[2] && x === k[6] && I === k[10] || (A = k[2], x = k[6], I = k[10], h(A, x, I), d.needsUpdate = !0, C = !1);
  };
  function z() {
    if (!b) {
      for (let y = 0; y < e; y++) {
        const B = 3 * y, M = 4 * y, S = 12 * y;
        c[S] = t[B], c[S + 1] = t[B + 1], c[S + 2] = t[B + 2], c[S + 3] = a[M] + 256 * a[M + 1] + (i ? 65536 * i[y] : 0), c[S + 4] = n[M], c[S + 5] = n[M + 1], c[S + 6] = n[M + 2], c[S + 7] = n[M + 3], c[S + 8] = o[B], c[S + 9] = o[B + 1], c[S + 10] = o[B + 2], c[S + 11] = a[M + 2] + 256 * a[M + 3];
      }
      u.needsUpdate = !0, C = !0;
    }
  }
  function D() {
    b || (b = !0, w.removeFromParent(), g.dispose(), v.dispose(), d.dispose(), u.dispose());
  }
  return z(), {
    mesh: w,
    update: z,
    dispose: D
  };
}
var cs, ls, pd = Ke((() => {
  Un(), cs = `
 #ifdef SURFACE_SPLATS
 varying vec3 edgeDist;
 uniform vec2 patchSize;
 float edge(vec2 a,vec2 b,vec2 p){
   vec2 d=b-a;
   return dot(p-a,vec2(-d.y,d.x))*inversesqrt(max(1e-8,dot(d,d)));
 }
 #endif
 #include <colorspace_pars_fragment>
 #include <clipping_planes_pars_vertex>
 #include <fog_pars_vertex>
 uniform highp usampler2D ordering;
 uniform sampler2D splats;
 uniform vec4 viewport;
 uniform float maxArea;
 varying vec2 offset;
 varying vec4 pigment;

 vec3 rotateAxis(vec4 q,vec3 v){
   return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);
 }
 void main(){
   int width=textureSize(ordering,0).x;
   int i=int(texelFetch(ordering,ivec2(gl_InstanceID%width,gl_InstanceID/width),0).r);
   ivec2 start=ivec2(3*(i%width),i/width);
   vec4 center=texelFetch(splats,start,0);
   vec4 mvPosition=modelViewMatrix*vec4(center.xyz,1.);
   vec4 clip=projectionMatrix*mvPosition;
   gl_Position=vec4(2.,2.,2.,1.);
   if(clip.w<=0.||abs(clip.z)>clip.w)return;
   vec4 q=normalize(texelFetch(splats,start+ivec2(1,0),0));
   vec4 sigma=texelFetch(splats,start+ivec2(2,0),0);
   int rg=int(center.w),ba=int(sigma.w);
   pigment=sRGBTransferEOTF(vec4(rg&255,(rg>>8)&255,ba&255,ba>>8)/255.);

   // Transform the three principal axes into camera space, including any
   // nonuniform model scale. Differentiate the perspective divide at the
   // center. This also covers orthographic and off-axis projections.
   mat3 axes=mat3(modelViewMatrix)*mat3(
     rotateAxis(q,vec3(sigma.x,0.,0.)),
     rotateAxis(q,vec3(0.,sigma.y,0.)),
     rotateAxis(q,vec3(0.,0.,sigma.z)));
   mat4 rows=transpose(projectionMatrix);
   vec2 focal=.5*viewport.zw/clip.w;
   vec3 dx=((rows[0].xyz-rows[3].xyz*(clip.x/clip.w))*focal.x)*axes;
   vec3 dy=((rows[1].xyz-rows[3].xyz*(clip.y/clip.w))*focal.y)*axes;
   // Bound each radius before squaring the area, even if the camera
   // passes through a large splat or an imported radius is extreme.
   float radius2=max(dot(dx,dx),dot(dy,dy));
   if(isinf(radius2)||isnan(radius2))return;
   float limit=192.*inversesqrt(max(192.*192.,radius2));
   dx*=limit;
   dy*=limit;

   // The projected covariance is the Gram matrix of dx and dy. Widen
   // subpixel splats with a pixel filter and conserve their integrated alpha.
   // A cross product avoids cancellation at very thin, rotated ellipses.
   float a=dot(dx,dx),b=dot(dx,dy),c=dot(dy,dy);
   vec3 area=cross(dx,dy);
   float det=dot(area,area);
   const float filterVariance=.18;
   float filtered=det+filterVariance*(a+c+filterVariance);
   pigment.a*=sqrt(det/filtered);
   if(pigment.a<1./255.)return;

   // Cholesky factor maps a unit Gaussian onto the ellipse. The area
   // of this three-sigma quad in pixels is 36 times its determinant.
   float xx=sqrt(a+filterVariance);
   float determinant2D=sqrt(filtered);
   offset=3.*position.xy;
   vec2 pixel=mat2(xx,b/xx,0.,determinant2D/xx)*offset;
   pixel*=sqrt(min(1.,maxArea/determinant2D));
   #ifdef SURFACE_SPLATS
   // Reconstruct the source patch in the same tangent plane as the
   // projected Gaussian. Interpolate signed distances in physical pixels.
   float apex=float(rg>>16)/255.;
   vec2 base=vec2(dx.x,dy.x)*patchSize.x;
   vec2 top=vec2(dx.y,dy.y)*patchSize.y+base*apex;
   vec2 p=pixel+(base+top)/3.;
   float side=sign(base.x*top.y-base.y*top.x);
   edgeDist=side*vec3(edge(vec2(0.),base,p),edge(base,top,p),edge(top,vec2(0.),p));
   #endif
   gl_Position=clip;
   gl_Position.xy+=pixel/focal;
   #include <clipping_planes_vertex>
   #include <fog_vertex>
 }
`, ls = `
 #ifdef SURFACE_SPLATS
 varying vec3 edgeDist;
 #endif
 #include <clipping_planes_pars_fragment>
 #include <fog_pars_fragment>
 varying vec2 offset;
 varying vec4 pigment;
 void main(){
   #include <clipping_planes_fragment>
   float r2=dot(offset,offset);
   float alpha=pigment.a*exp(-.5*r2);
   #ifdef SURFACE_SPLATS
   // Concentrate opacity inside the patch and attenuate lobes that
   // would otherwise bleed across a cuff, an eyelid or a silhouette.
   float border=min(edgeDist.x,min(edgeDist.y,edgeDist.z));
   alpha=(1.-exp(-2.65*alpha))*smoothstep(-3.1,.35,border);
   #endif
   if(r2>9.||alpha<1./255.)discard;
   gl_FragColor=vec4(pigment.rgb,alpha);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   #include <fog_fragment>
   #include <premultiplied_alpha_fragment>
 }
`;
}));
function Io(e, { up: t = "y", turn: n = 0, fit: o = !0 } = {}, a) {
  const { count: r, jointIndices: i, jointWeights: s } = e;
  if (!Number.isInteger(r) || r < 1 || r > 262144 || e.positions?.length !== 3 * r || e.scales?.length !== 3 * r || e.rotations?.length !== 4 * r || e.colors?.length !== 4 * r) throw Error("Invalid Gaussian data.");
  const l = new Float32Array(r * 3), c = new Float32Array(r * 4), f = new Float32Array(r * 3), u = e.colors.slice(), d = new O(0, 1, 0), h = {
    y: d,
    down: new O(0, -1, 0),
    z: new O(0, 0, 1),
    nz: new O(0, 0, -1)
  }[t], p = t === "down" ? new ze(1, 0, 0, 0) : new ze().setFromUnitVectors(h, d);
  p.premultiply(new ze().setFromAxisAngle(d, n * Math.PI / 180));
  const m = new O(), g = new ze(), v = new Ce();
  for (let A = 0; A < r; A++)
    m.fromArray(e.positions, A * 3).applyQuaternion(p).toArray(l, A * 3), g.fromArray(e.rotations, A * 4).premultiply(p).normalize().toArray(c, A * 4), u[A * 4 + 3] && v.expandByPoint(m);
  if (v.isEmpty()) throw Error("No visible splats in this file.");
  const w = new O();
  let C = 1;
  if (o) {
    const A = v.getSize(new O()), x = a ? new Ce().setFromArray(a) : null, I = x ? A.y : Math.max(A.x, A.y, A.z);
    if (x && I < 1e-8) throw Error("Choose the vertical axis of a standing figure.");
    C = I > 1e-8 ? (x ? x.max.y - x.min.y : 1.8) / I : 1;
    const z = v.getCenter(new O());
    z.y = v.min.y, x && (x.getCenter(w), w.y = x.min.y), w.addScaledVector(z, -C);
  }
  for (let A = 0; A < l.length; A += 3) {
    m.fromArray(l, A).multiplyScalar(C).add(w).toArray(l, A);
    for (let x = A; x < A + 3; x++) {
      const I = f[x] = e.scales[x] * C;
      if (!Number.isFinite(I) || !(I > 0) || I > 1e3 || !(Math.abs(l[x]) < 1e5)) throw Error("The fitted cloud is outside the supported range. Check scale and orientation.");
    }
  }
  const b = {
    count: r,
    positions: l,
    rotations: c,
    scales: f,
    colors: u
  };
  if (i !== void 0 || s !== void 0) {
    if (!(i instanceof Uint8Array) || !(s instanceof Uint8Array) || i.length !== 4 * r || s.length !== 4 * r) throw Error("Each Gaussian needs four joint indices and four weights.");
    b.jointIndices = i.slice(), b.jointWeights = s.slice();
  }
  return b;
}
async function Qa(e, t) {
  const { source: n, options: o, skin: a } = e, r = Io(n, o, a?.rest), i = a && !r.jointIndices ? await sd(r, a, t) : null;
  return t.throwIfAborted(), {
    fitted: r,
    matches: i
  };
}
function co({ scene: e, skin: t, palette: n, source: o, options: a = {}, count: r = 4e4 }, i) {
  let s, l;
  if (t) {
    if (t.mesh.count !== 1) throw Error("Choose a single character mesh.");
    const { geometry: v, rest: w } = t;
    s = o ? i?.fitted ?? Io(o, a, w) : cd(v, n, r, w), l = s.jointIndices ? fd(s, t) : id(s, v, w, i?.matches);
  } else s = i?.fitted ?? Io(o, a);
  const c = hd(s), { mesh: f } = c, u = t?.mesh, d = u && !a.overlay ? new ys({
    colorWrite: !1,
    depthWrite: !0,
    transparent: !0,
    side: us,
    forceSinglePass: !0
  }) : null, h = new le();
  let p = !1;
  f.matrixAutoUpdate = !u, e.add(f);
  function m() {
    !u || p || (f.visible = u.visible && !u.userData.hiddenInstances?.has(t.n), f.visible && (u.matrixAutoUpdate && u.updateMatrix(), u.getMatrixAt(t.n, h), f.matrix.multiplyMatrices(u.matrix, h), f.matrixWorldNeedsUpdate = !0, l.update(), c.update()));
  }
  function g(v) {
    if (!d || p || !f.visible) return v();
    const { material: w, renderOrder: C } = u;
    try {
      return u.material = d, u.renderOrder = f.renderOrder + 1, v();
    } finally {
      u.material = w, u.renderOrder = C;
    }
  }
  return {
    mesh: f,
    data: s,
    update: m,
    draw: g,
    dispose() {
      p || (p = !0, c.dispose(), d?.dispose());
    }
  };
}
var md = Ke((() => {
  Un(), ld(), ud(), pd();
}));
function gd({ geometry: e, rest: t, jointDeltas: n }, o) {
  const { author_joints: a, author_weights: r } = e.attributes;
  if (!a || !r || !n) return;
  const i = new Float32Array(3 * nt), s = new Float32Array(4 * nt), l = new Float32Array(3 * nt), c = new Uint8Array(4 * nt), f = new Uint8Array(4 * nt), u = new Uint8Array(4 * nt), d = new O(), h = new O(), p = new O(), m = new O(), g = new O(), v = new O(), w = new O(), C = new O(), b = new ze(), A = new le(), x = e.index.array;
  let I = 0, z = o ? 1123 : 2933;
  const D = () => (z = Math.imul(z, 1664525) + 1013904223 >>> 0) / 4294967296;
  function y(B, M, S, P, k, E, G, R, _, T) {
    if (I >= nt) return;
    const j = I * 3, L = I * 4;
    i.set([
      B,
      M,
      S
    ], j), l.set([
      P,
      k,
      Math.min(P, k) * 0.25
    ], j), b.toArray(s, L), c.set([
      Lt(E),
      Lt(G),
      Lt(R),
      Lt(_)
    ], L);
    const Q = T === void 0 ? 0 : Lt(r.getY(T) * 255);
    f[L] = T === void 0 ? 5 : a.getX(T), f[L + 1] = T === void 0 ? 0 : a.getY(T), u[L] = 255 - Q, u[L + 1] = Q, I++;
  }
  for (const { start: B, count: M, materialIndex: S } of e.groups)
    if ([
      0,
      1,
      4,
      5,
      6,
      7,
      11
    ].includes(S))
      for (let P = B; P + 5 < B + M && I < nt; P += 6) {
        const k = x[P], E = a.getX(k) === 5;
        if (!E && S !== 0) continue;
        d.fromArray(t, 3 * k), h.fromArray(t, 3 * x[P + 1]), p.fromArray(t, 3 * x[P + 2]), m.fromArray(t, 3 * x[P + 5]), g.subVectors(h, d).add(C.subVectors(p, m)).multiplyScalar(0.5), v.subVectors(m, d).add(C.subVectors(p, h)).multiplyScalar(0.5);
        const G = g.length(), R = v.length();
        if (G < 1e-6 || R < 1e-6 || G > 0.088 || R > 0.13 || (w.crossVectors(g, v), w.lengthSq() < 1e-20)) continue;
        w.normalize(), v.normalize(), g.crossVectors(v, w), b.setFromRotationMatrix(A.makeBasis(g, v, w));
        const _ = 0.79 + 0.2 * w.y + 0.14 * w.z + 0.08 * Math.abs(w.x), T = S === 4 || S === 5, j = T ? 3 : S === 0 && E ? 4 : 1;
        for (let L = 0; L < j; L++) {
          const Q = T ? (L + 0.25 + D() * 0.5) / j : j === 4 ? (L % 2 + 0.2 + D() * 0.6) * 0.5 : 0.5, U = T ? 0.35 + D() * 0.3 : j === 4 ? (Math.floor(L / 2) + 0.2 + D() * 0.6) * 0.5 : 0.5, N = T ? 6e-4 + D() ** 3 * 3e-3 : 75e-5;
          C.copy(d).multiplyScalar((1 - Q) * (1 - U)).addScaledVector(h, Q * (1 - U)).addScaledVector(p, Q * U).addScaledVector(m, (1 - Q) * U).addScaledVector(w, N);
          const { x: q, y: V, z: K } = C, Z = Math.abs(q), J = _ * (0.94 + 0.12 * D());
          if (T) {
            const $ = J * (0.7 + D() * 0.64) * (S === 4 ? 0.81 : 1.1);
            y(q, V, K, Math.min(12e-4, G * 0.1), R * 0.46, (o ? 126 : 90) * $, (o ? 61 : 53) * $, 35 * $, 115, k);
          } else if (S === 0) {
            const $ = K > 0.052 ? Co((Z - 0.059) / 0.031, (V - 1.563) / 0.019) : 0, te = K > 0.052 ? Co((Z - 0.041) / 0.036, (V - 1.605) / 0.022) : 0, fe = (0.6 * _ + 0.4 * J) * (1 - 0.43 * te), re = j === 4 ? 0.41 : 0.6, ye = (o ? 214 : 180) * fe + 12 * $, ue = ((o ? 143 : 113) - 20 * $) * fe, he = ((o ? 118 : 92) - 10 * $) * fe, ht = E ? V < 1.55 ? 50 : 71 : 22;
            y(q, V, K, Math.min(0.013, G * re), Math.min(0.015, R * re), ye, ue, he, ht, k), $ > 0.23 && D() < 0.52 && y(q, V, K, 68e-5, 55e-5, 108, 51, 27, 79, k);
          } else S === 1 ? y(q, V, K, G * 0.35, R * 0.41, (o ? 198 : 157) * J, 74 * J, 67 * J, 110, k) : S === 11 && w.y > 0.33 ? y(q, V, K, G * 0.24, R * 0.38, 255, 206, 141, 127, k) : (S === 6 || S === 7) && w.y > 0.15 && y(q, V, K, G * 0.16, R * 0.35, 255, 100, 73, 96, k);
        }
      }
  if (I) {
    for (const B of [-1, 1]) {
      const M = B * 0.037 * 0.884, S = 1.597;
      for (let P = 0; P < 30; P++) {
        const k = P * 2 * Math.PI / 30, E = Math.cos(k), G = Math.sin(k);
        b.setFromAxisAngle(w.set(0, 0, 1), k);
        const R = (0.68 + 0.23 * D()) * (1 - 0.26 * G);
        y(M + 6e-3 * E, S + 6e-3 * G, 0.112, 17e-4, 68e-5, 53 * R, 95 * R, 89 * R, 188), y(M + 77e-4 * E, S + 77e-4 * G, 0.11, 64e-5, 98e-5, 36, 32, 25, 196);
      }
      b.identity(), y(M - 27e-4, 1.5998999999999999, 0.117, 136e-5, 136e-5, 255, 241, 209, 248), y(M + 2e-3, 1.594, 0.116, 78e-5, 63e-5, 244, 202, 152, 173);
    }
    return {
      count: I,
      positions: i.subarray(0, 3 * I),
      scales: l.subarray(0, 3 * I),
      rotations: s.subarray(0, 4 * I),
      colors: c.subarray(0, 4 * I),
      jointIndices: f.subarray(0, 4 * I),
      jointWeights: u.subarray(0, 4 * I)
    };
  }
}
var nt, Lt, Co, vd = Ke((() => {
  nt = 16e3, Lt = (e) => Math.round(Math.min(255, Math.max(0, e))), Co = (e, t) => Math.exp(-e * e - t * t);
})), yd = /* @__PURE__ */ ks({ mountGaussianActors: () => Ad });
async function Ad(e, t, n, o = new AbortController().signal) {
  const a = [], r = /* @__PURE__ */ new Map(), i = wo, s = [], l = [], c = new AbortController();
  let f = 0, u = !1, d = "asset", h = 0, p = 0;
  function m() {
    c.abort();
    for (const x of l) x.dispose();
    l.length = 0;
    for (const x of a) x.dispose();
    a.length = 0;
  }
  try {
    for (const { gaussian: x, object: I, joints: z, portrait: D } of n.slice(0, i.bindings)) {
      o.throwIfAborted();
      const y = e.cast?.skins.get(I);
      if (D && y) {
        const S = gd(y, D === "VeronaGown");
        if (!S || f + S.count > i.count) continue;
        f += S.count;
        const P = co({
          scene: e.s,
          skin: y,
          source: S,
          options: {
            fit: !1,
            overlay: !0
          }
        });
        a.push(P), P.update();
        continue;
      }
      const B = Object.hasOwn(t ?? {}, x) && t[x];
      if (y && pn(B)) {
        (!_n(B) || z?.length) && s.push({
          set: B,
          skin: y,
          joints: z
        });
        continue;
      }
      if (!y || !No.includes(B?.encoding) || !Number.isSafeInteger(B.count) || B.count < 1 || f + B.count > i.count || B.encoding === "gzip-splat-lbs-v1" && !z?.length) continue;
      f += B.count;
      let M;
      try {
        r.has(x) || r.set(x, ed(B));
        const S = await r.get(x);
        o.throwIfAborted();
        const P = {
          scene: e.s,
          skin: y,
          source: S,
          options: { fit: !1 }
        }, k = await Qa(P, o);
        o.throwIfAborted(), M = co(P, k), M.update(), a.push(M);
      } catch {
        M?.dispose(), o.throwIfAborted(), console.warn("A Gaussian skin could not be loaded. Using its animated mesh.");
      }
    }
  } catch (x) {
    throw m(), x;
  } finally {
    r.clear();
  }
  function g() {
    h = a.reduce((x, I) => x + I.data.count, 0);
    for (const x of a) x.mesh.material.uniforms.maxArea.value = 128e6 / (36 * h);
  }
  g();
  const v = e.draw, w = e.dispose, C = e.gaussianActors = {
    enabled: !0,
    get active() {
      return this.enabled && a.length > 0 && !e.gaussians?.active;
    },
    get status() {
      return {
        active: this.active,
        skins: a.length,
        requested: n.length,
        count: a.length ? h : 0,
        fallback: a.length === n.length ? null : p ? "loading" : d,
        ...s.length ? {
          sourceCount: f + s.reduce((x, I) => x + I.set.count, 0),
          loading: p,
          streams: l.map((x) => x.status)
        } : {}
      };
    },
    update() {
      if (u) {
        for (const x of a) x.update();
        for (const x of l) x.update(e.c);
      }
    }
  }, b = Math.floor((Nu(e) - f) / Math.max(1, s.length));
  async function A({ set: x, skin: I, joints: z }) {
    const D = z?.length ?? i.joints, y = c.signal;
    let B, M;
    async function S(P, k) {
      const E = {
        scene: e.s,
        skin: I,
        source: P,
        options: { fit: !1 }
      }, G = await Qa(E, k);
      k.throwIfAborted(), y.throwIfAborted();
      const R = co(E, G);
      try {
        R.update();
      } catch (_) {
        throw R.dispose(), _;
      }
      M ? (a[a.indexOf(M)] = R, M.dispose()) : a.push(R), M = R, g(), C.onChange?.();
    }
    try {
      if (b < x.pages.length) throw Error("Insufficient space for a page overview.");
      const P = await td(x, y, D);
      y.throwIfAborted();
      const k = od(x, P, Math.max(x.pages.length, Math.floor(b / 2)));
      B = Ku({
        ...k,
        skin: I,
        budget: b,
        signal: y,
        load: nd(k.set, D),
        replace: S
      }), await S(B.initial, y), y.throwIfAborted(), l.push(B);
    } catch {
      B?.dispose(), y.aborted || console.warn("Gaussian overview unavailable. Using the animated mesh.");
    } finally {
      p--;
    }
  }
  if (s.length) {
    o.addEventListener("abort", m, {
      once: !0,
      signal: c.signal
    }), p = s.length;
    let x = 0;
    async function I() {
      for (; x < s.length && !c.signal.aborted; ) await A(s[x++]);
    }
    I(), I();
  }
  e.dispose = () => {
    m(), w();
  }, e.draw = (x, I, z, D) => {
    const y = () => v(x, I, z, D);
    if (!C.active || I || z) {
      for (const P of a) P.mesh.visible = !1;
      return y();
    }
    const B = e.r.debug, M = B.onShaderError;
    let S = !1;
    B.onShaderError = (P, k, E, G) => {
      P.getShaderSource(E)?.includes("uniform highp usampler2D ordering") ? S = !0 : M ? M(P, k, E, G) : console.error(P.getProgramInfoLog(k));
    }, u = !0;
    try {
      for (const P of a) P.mesh.visible = !0;
      a.reduceRight((P, k) => () => k.draw(P), y)();
    } catch (P) {
      console.warn("Gaussian render failed. Retrying the mesh pass.", P), S = !0;
    } finally {
      u = !1, B.onShaderError = M;
    }
    if (S)
      return m(), d = "shader", console.warn("Gaussian shaders unavailable. Using animated meshes."), y();
  };
}
var wd = Ke((() => {
  Un(), Jr(), ad(), as(), md(), vd();
})), xd = (...e) => new F.Vector3(...e), bd = Math.PI * 2;
function Md() {
  const e = document.createElement("canvas");
  e.width = e.height = 128;
  const t = e.getContext("2d"), n = t.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [o, a] of [
    [0, 1],
    [0.09, 0.63],
    [0.3, 0.25],
    [0.58, 0.08],
    [1, 0]
  ]) n.addColorStop(o, "rgba(255,255,255," + a + ")");
  return t.fillStyle = n, t.fillRect(0, 0, 128, 128), new F.CanvasTexture(e);
}
function Id(e, t) {
  const n = new F.Mesh(new F.SphereGeometry(330, 44, 32), new F.ShaderMaterial({
    side: F.BackSide,
    depthWrite: !1,
    vertexShader: "varying vec3 ray;void main(){ray=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
    uniforms: { skyExposure: { value: 1 } },
    fragmentShader: `varying vec3 ray;
 uniform float skyExposure;
 void main(){
 vec3 n=normalize(ray);
 float h=smoothstep(-0.24,0.32,n.y);
 vec3 col=mix(vec3(.010,.036,.083),vec3(.025,.09,.21),h);
 col=mix(col,vec3(.002,.006,.036),smoothstep(.08,.78,n.y));
 col+=vec3(.34,.101,.07)*exp(-14.*abs(n.y-.01))*(.7-.5*n.z);
 float d=distance(n,normalize(vec3(-.51,.52,-1.)));
 col+=vec3(.56,.58,.71)*(.026/(.029+d))*exp(-1.5*d);
 col+=vec3(1.,.89,.67)*(1.-smoothstep(.057,.059,d));
 gl_FragColor=vec4(col*skyExposure,1.);
 #include <colorspace_fragment>
 }`
  }));
  n.userData.sky = !0, e.add(n);
  const o = () => (t = Math.imul(1664525, t) + 1013904223 >>> 0) / 4294967296;
  let a = [];
  for (let i = 0; i < 1800; ++i) {
    let s = o() * bd, l = o() * 0.94 + 0.06, c = Math.sqrt(1 - l * l);
    a.push(Math.sin(s) * c * 230, l * 230, Math.cos(s) * c * 230);
  }
  const r = new F.Points(new F.BufferGeometry().setAttribute("position", new F.Float32BufferAttribute(a, 3)), new F.PointsMaterial({
    size: 1.35,
    sizeAttenuation: !1,
    fog: !1,
    color: 12379903,
    transparent: !0,
    opacity: 0.72
  }));
  return r.userData.sky = !0, e.add(r), (i) => {
    n.position.copy(i), r.position.copy(i);
  };
}
function Pd(e, { signal: t, canvas: n, buildGeometry: o, buildSurfaces: a, experience: r, variant: i, surf: s, gaussians: l } = {}) {
  return Cd(e, {
    signal: t,
    canvas: n,
    buildGeometry: o,
    buildSurfaces: a,
    experience: r,
    variant: i,
    surf: s,
    gaussians: l
  });
}
async function Cd(e, t, n) {
  const o = {};
  try {
    return await zd(o, e, t, n);
  } catch (a) {
    throw o.dispose?.(), a;
  }
}
async function zd(e, t, { signal: n, mini: o = !1, size: a = Zt.size, miniTime: r = Zt.time, canvas: i, buildGeometry: s = Yr, buildSurfaces: l, experience: c, variant: f, surf: u, gaussians: d }, h) {
  const p = await Sd(t, {
    signal: n,
    buildGeometry: s,
    buildSurfaces: l,
    mini: o,
    experience: c
  }), { authoredSurfaces: m, preset: g, shapes: v, graph: w, pixels: C, authored: b, fixturesInScene: A, geo: x, cast: I, generalCinematic: z, classicWater: D, batches: y } = p;
  t = p.recipe;
  const B = t.environment ?? {}, M = g === "retro-90s", S = g === "storybook", P = g === "minimal", k = new F.Scene();
  let E, G, R, _, T, j;
  try {
    E = new F.WebGLRenderer({
      antialias: o || !M && navigator.hardwareConcurrency > 4,
      alpha: !0,
      canvas: i,
      preserveDrawingBuffer: o,
      powerPreference: "high-performance"
    });
  } catch {
    throw Error("WebGL 2 is unavailable. Enable hardware acceleration or try another device.");
  }
  e.dispose = () => {
    try {
      e.candles?.lighting.texture.dispose(), e.foam?.foamPaint.value.dispose(), T?.dispose(), j?.dispose(), kd(k, x), G?.dispose(), _?.dispose(), R?.shadow.dispose();
    } finally {
      try {
        E.dispose();
      } finally {
        E.forceContextLoss();
      }
    }
  };
  const L = E.getContext(), Q = !o && /swiftshader|llvmpipe/i.test(L.getParameter(L.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL ?? 7937));
  G = await Fl(t, o, Q, z, C), n?.throwIfAborted(), b && (cf(w, b), b.traverse((W) => {
    W.isMesh && (W.receiveShadow = W.castShadow = !0);
  }), k.add(b)), t.environment && (E.toneMapping = F.NeutralToneMapping, E.toneMappingExposure = B.exposure);
  const U = o || P || S || z ? null : Id(k, t.seed);
  M && !o && (E.domElement.style.imageRendering = "pixelated");
  const [N, q, V, K, Z, J] = t.mini, $ = xd(N, q, V), te = o ? new F.OrthographicCamera(-K / 2, K / 2, K / 2, -K / 2, 0.01, 5 * K) : new F.PerspectiveCamera(72, 1, 0.045, 500);
  o || (k.fog = new F.FogExp2(4477820, B.haze ?? 0.28 / K)), E.shadowMap.enabled = !0, E.shadowMap.type = Q ? F.BasicShadowMap : F.PCFShadowMap, E.shadowMap.autoUpdate = !1, E.shadowMap.needsUpdate = !0;
  const fe = Object.values(t.surfaces ?? {}).some((W) => W.physical || W.layer || W.textureSet), re = o && !t.lighting && !fe && !A.length, ye = Yc(k, B, $, K, {
    atlasRig: re,
    mini: o,
    software: Q
  });
  R = ye.sun;
  const { rim: ue } = ye;
  if (M || S || P) {
    const W = k.children.find((ee) => ee.isHemisphereLight);
    if (P || S) {
      const ee = P ? 15790320 : 16772562;
      o || (k.background = new F.Color(ee)), o || (k.fog = new F.FogExp2(ee, (P ? 0.52 : 0.67) / K)), R.color.set(P ? 16777215 : 16769976), W.color.set(P ? 16777215 : 14085375), W.groundColor.set(P ? 11184810 : 15052204), W.intensity = 2.1, ue.color.set(P ? 16777215 : 16768696), ue.intensity = 0.74;
    } else
      R.color.set(16766411), ue.color.set(7453439), W.color.set(12963583), W.groundColor.set(15696883), W.intensity = 1.62, o || (k.fog = new F.FogExp2(6570149, 0.59 / K)), E.shadowMap.type = F.BasicShadowMap;
  }
  _ = Md();
  const he = o ? void 0 : ii(e, t, { visitors: !0 });
  he?.authored && (e.interactionObjects = he), he && (e.visitorObjects = he.visitor, e.objectPoses = {
    snapshot: he.snapshotPoses,
    restore: he.restorePoses
  }), !Q && (D || z) && (e.foam = Mc(t, y, e.interactionObjects)), z && !Q && Uu(y, t, x, I, p.placed);
  const { animations: ht, animatedBounds: Ye, animatedMeshes: pt, place: oe } = Bd(k, p, G, _, Q, o, he);
  for (const W of A) k.add(W);
  for (const W of wc(t.lights, o ? Zt.reflections.maxLights : void 0)) k.add(W);
  !o && (!g || g === "classic" || g === "cinematic") && (e.candles = $s(k, t)), z && (e.lampGrid = yc(gc(t, y, x))), !o && !Q && t.programs?.BayWater && await Cc(k, t), T = o ? null : Gc(k, te, t, G, m);
  const ce = o ? null : Lu(k, te, Ye, I?.actors, he?.range);
  let pe, Se = 0;
  const Y = (W = 0, ee) => {
    if (pe !== W) {
      const { camera: ie, mapSize: me } = R.shadow, ge = Math.min(e.lighting?.localShadow?.texel ?? 1 / 0, (ie.right - ie.left) / me.x, (ie.top - ie.bottom) / me.y) * 0.5;
      for (const [Ae, xe, Be, St, ct, Vt] of ht) {
        const ne = St === "bob" ? Math.sin(W * ct) * Vt : 0;
        oe(Ae, xe, Be, St === "spin" ? W * ct : 0, ne), Ae.instanceMatrix.needsUpdate = !0, !o && Be.halo && (Be.halo.position.y = Be.y + ne), Be.line && (Ae.getMatrixAt(xe, Be.line.matrix), Be.line.matrixWorldNeedsUpdate = !0), Be.reapplyInteraction?.(), !o && Ae.castShadow && !E.shadowMap.needsUpdate && ct && (St === "spin" || Math.abs(ne - Math.sin(Se * ct) * Vt) >= ge) && (E.shadowMap.needsUpdate = !0);
      }
      pe = W;
    }
    I && (I.update(W, ee), E.shadowMap.needsUpdate = !0), e.gaussianActors?.update?.(), e.gaussians?.update(W, ee), e.candles?.update(e.reducedMotion ? 0 : W), E.shadowMap.needsUpdate && (Se = W), e.lighting?.localShadow?.update();
    for (const [ie, me] of pt) ie.boundingSphere || (ie.computeBoundingSphere(), ie.boundingSphere.union(me));
    G.time.value = W, U?.(te.position), ce?.();
  };
  j = o && g === Zt.reflections.preset ? h(k, E, t) : null;
  const qe = (W = 0, ee, ie) => {
    if (Y(W, ie), !o && t.style?.framing && _o(te, t.spawn, t.style.framing[1]), !j || ee) return E.render(k, te);
    j.update(E, te, k, W), j.begin?.();
    try {
      E.render(k, te);
    } finally {
      j.end?.();
    }
  };
  o && (E.setSize(a, a), te.position.set(Math.sin(Z) * Math.cos(J), Math.sin(J), Math.cos(Z) * Math.cos(J)).multiplyScalar(2 * K).add($), te.lookAt($));
  const $e = {
    shapes: v.map((W) => ({
      name: W.name,
      vertices: W.position.length / 3,
      triangles: W.index.length / 3,
      materials: x[W.name].userData.groups,
      channels: Object.keys(x[W.name].attributes),
      edges: (W.edges?.length ?? 0) / 2,
      fuel: W.fuel
    })),
    nodes: []
  };
  b?.traverse((W) => $e.nodes.push({
    name: W.name,
    parent: W.parent?.name,
    material: W.material?.name,
    attributes: W.geometry && Object.keys(W.geometry.attributes)
  }));
  const Qe = (W, ee) => vr(e, W, ee);
  if (Object.assign(e, {
    s: k,
    r: E,
    c: te,
    generalCinematic: z,
    software: Q,
    draw: qe,
    update: Y,
    swimmer: T?.swimmer,
    details: $e,
    cast: I,
    hitAt: Qe,
    walkPoint: af,
    pick: (W, ee) => sf(e, t, W, ee),
    reactAt(W, ee, ie, me) {
      if (!I?.interactive) return !1;
      const ge = Qe(W, ee);
      return ge ? I.react(ge, ie, me) : !1;
    }
  }), D && !Q) {
    const W = E.extensions.has("EXT_color_buffer_float") ? F.HalfFloatType : F.UnsignedByteType;
    e.classicWater = !0, j = rr(k, t, "", W, !1, null, !1, null, e), j ? (e.disturb = j.disturb, e.invalidateReflection = j.invalidate, e.invalidateWaterBed = j.invalidateBed, e.prepareReflection = j.prepare) : e.classicWater = !1;
  }
  if (Tn(g) && gi(e, t), g === "cinematic" && (o ? re || (cr(k, E, B, t.style.treatment === "playhouse"), k.fog = null) : dc(e, t, c, u?.lagoon, he)), T && e.film?.poolDepth?.(T.immersion), !re) {
    const W = e.dispose, ee = Kc(e, t, fe);
    e.lighting = ee;
    const ie = o ? null : bc(k, t.lights.length, e.lampGrid, e.candles?.lighting);
    let me;
    e.draw = (ge, Ae, xe = !1, Be) => {
      if (e.candles && (e.candles.plumes.visible = !xe && !Ae), xe && !o)
        return me ??= $c(e, t), me.draw(ge, Be);
      if (me && e.pickOverride && (e.pickOverride = null, delete e.primary), !T || Ae) return ee.render(ge, Ae, Be);
      T.begin();
      try {
        return ee.render(ge, Ae, Be);
      } finally {
        T.end();
      }
    }, e.dispose = () => {
      me?.dispose(), ie?.(), e.lampGrid?.texture.dispose(), ee.dispose(), o && k.environment?.dispose(), W();
    };
  }
  if (c || u) {
    const W = await (u ?? c).prepare(e, t, n);
    n?.throwIfAborted();
    const ee = e.draw;
    e.draw = (ie, ...me) => (W(ie, ...me), ee(ie, ...me));
  }
  const ke = !o && Js(t, f);
  if (ke) try {
    const W = fi(k, ke, { low: Q });
    e.fireworks = W;
    const ee = e.dispose;
    e.dispose = () => {
      W.dispose(), ee();
    };
  } catch {
    console.warn("Fireworks unavailable on this device.");
  }
  if (!o && I) {
    const W = t.characters.flatMap((ee) => ee.skins?.filter((ie) => ie.gaussian) ?? []);
    if (!W.length && t.views?.Together && t.characters.length === 2) {
      const ee = t.characters.map(({ id: ie, skins: me }, ge) => {
        const Ae = ge ? "VeronaGown" : "VeronaDoublet", xe = me?.[0];
        if (!(ie !== (ge ? "Juliet" : "Romeo") || me?.length !== 1 || xe.joints?.[5] !== "Head" || t.objects[xe.object]?.[0] !== Ae || t.slots?.[Ae]?.[0] !== Ae + "0"))
          return {
            ...xe,
            portrait: Ae
          };
      });
      ee.every(Boolean) && W.push(...ee);
    }
    if (W.length) {
      const { maxTextureSize: ee, maxVertexTextures: ie, precision: me } = E.capabilities, ge = (!Q || d === !0) && typeof DecompressionStream == "function" && ee >= 1536 && ie >= 2 && me === "highp", Ae = d === !1 ? "disabled" : ge ? "module" : "unsupported";
      if (e.gaussianActors = {
        active: !1,
        status: {
          active: !1,
          skins: 0,
          requested: W.length,
          count: 0,
          fallback: Ae
        }
      }, ge && d !== !1) try {
        const { mountGaussianActors: xe } = await Promise.resolve().then(() => (wd(), yd));
        await xe(e, t.gaussianSets, W, n);
      } catch {
        n?.throwIfAborted(), console.warn("Gaussian rendering unavailable. Using animated meshes.");
      }
    }
  }
  return o && e.draw(r), e;
}
async function Sd(e, { signal: t, buildGeometry: n = Yr, buildSurfaces: o, mini: a = !1, experience: r } = {}) {
  const i = e.surfaces;
  e = Xc(e);
  const s = e.style?.preset, l = new AbortController(), c = t ? AbortSignal.any([t, l.signal]) : l.signal, [{ parts: f, graph: u }, d] = await Promise.all([n(e.sources[e.entry], {
    signal: c,
    programs: e.programs,
    packedMeshes: e.packedMeshes,
    seed: e.seed,
    scene: e.sources["scene.pipe"],
    sceneHash: e.hashes["scene.pipe"],
    all: !0
  }), o?.(e, c)]).finally(() => l.abort());
  t?.throwIfAborted();
  const h = u ? await mf(u) : null, p = e.fixtures?.length ? await hc(e) : [];
  t?.throwIfAborted();
  const m = /* @__PURE__ */ Object.create(null);
  for (const x of f) {
    const { name: I, position: z, normal: D, uv: y, color: B, tangent: M, edges: S, custom: P, attributes: k } = x, { index: E, groups: G } = vi(x, e.slots?.[I]), R = new F.BufferGeometry();
    R.setAttribute("position", new F.BufferAttribute(z, 3)), R.setAttribute("normal", new F.BufferAttribute(D, 3)), R.setIndex(new F.BufferAttribute(E, 1)), y && R.setAttribute("uv", new F.BufferAttribute(y, 2)), M && R.setAttribute("tangent", new F.BufferAttribute(M, 4)), B && R.setAttribute("color", new F.BufferAttribute(B, B.length / (z.length / 3)));
    for (const [_, T] of Object.entries(k ?? {})) R.setAttribute("author_" + _, new F.BufferAttribute(T.array, T.size));
    for (const _ of G) R.addGroup(_.start, _.count, _.slot);
    R.userData = {
      name: I,
      custom: P,
      edges: S,
      groups: G
    }, m[I] = R;
  }
  const g = e.characters?.length ? pf(e, m) : null, v = !a && s === "cinematic" && !r && e.style.treatment !== "playhouse", w = !a && !r && (s ?? "classic") === "classic" && (!!e.physics?.pools?.length || Object.values(e.surfaces ?? {}).some((x) => x.kind === "water")), { batches: C, glows: b, placed: A } = Ns(e, i, m, g, v || w);
  return {
    recipe: e,
    authoredSurfaces: i,
    preset: s,
    shapes: f,
    graph: u,
    pixels: d,
    authored: h,
    fixturesInScene: p,
    geo: m,
    cast: g,
    generalCinematic: v,
    classicWater: w,
    batches: C,
    glows: b,
    placed: A
  };
}
function kd(e, t) {
  const n = new Set(Object.values(t));
  e.traverse((o) => {
    if (o.geometry && n.add(o.geometry), Array.isArray(o.material)) for (const a of o.material) n.add(a);
    else o.material && n.add(o.material);
    o.isInstancedMesh && n.add(o);
  });
  for (const o of n) o.dispose();
}
function Bd(e, { recipe: t, preset: n, batches: o, glows: a, geo: r, cast: i }, s, l, c, f = !1, u) {
  const d = new Map((t.animation ?? []).map(([b, ...A]) => [b, A])), h = /* @__PURE__ */ new Map(), p = (b, A, x, I, z, D) => {
    let y = I + ":" + D;
    h.has(y) || h.set(y, new F.SpriteMaterial({
      map: l,
      color: I,
      blending: F.AdditiveBlending,
      opacity: D,
      depthWrite: !1,
      fog: !1
    }));
    const B = new F.Sprite(h.get(y));
    return B.position.set(b, A, x), B.scale.setScalar(z), e.add(B), B;
  };
  if (l && !(f && Tn(n))) for (const { item: b, hex: A } of a.slice(0, c ? 55 : 160)) {
    const { x, y: I, z, w: D, h: y, d: B, i: M } = b;
    b.halo = p(x, I, z, A, Math.max(0.65, Math.min(4, Math.max(D, y, B) * 3.7)), 0.29), b.halo.userData.glowIndex = M;
  }
  const m = [], g = new F.Box3(), v = /* @__PURE__ */ new Map(), w = new F.Object3D(), C = (b, A, { x, y: I, z, w: D, h: y, d: B, a: M, b: S, f: P }, k = 0, E = 0) => {
    w.position.set(x, I + E, z), w.rotation.set(M, S + k, P), w.scale.set(D, y, B), w.updateMatrix(), b.setMatrixAt(A, w.matrix);
  };
  for (const { shape: b, e: A, o: x, surf: I, skin: z, items: D, waterMarks: y, geometry: B } of o.values()) {
    const M = B ?? z?.geometry ?? r[b], S = t.slots?.[b], P = S ? S.map((R) => {
      const _ = t.materials[R], [T, j = 0, L = 1] = typeof _ == "string" ? [_] : _, Q = t.surfaces?.[R];
      return s.material(Q, !!M.attributes.color, j, L, !0, !!M.attributes.uv && Q?.uv !== !1, T, yl(t.style, b, R), z ? null : b);
    }) : s.material(I, !!M.attributes.color, A, x, !!M.userData.custom, !!M.attributes.uv && (!I || I.uv !== !1), 16777215, null, z ? null : b, !!B), k = Hs(M, y ? P.clone() : P, D);
    B && (k.originalBox = r.box), y && (k.material.colorWrite = k.material.depthWrite = !1, k.material.userData.water = !0, k.userData.waterMarks = !0);
    const E = new F.Box3();
    k.userData.objectIndices = D.map((R) => R.i), S || (k.userData.surfaceKind = I?.kind);
    const G = S ? P.every((R) => R.transmission > 0.5) : P.transmission > 0.5;
    k.castShadow = !y && x >= 1 && A < 0.5 && !G, k.receiveShadow = !0, S && !y && !f && (!n || n === "classic" || n === "cinematic") && Ws(k);
    for (const [R, _] of D.entries()) {
      C(k, R, _), S || k.setColorAt(R, _.col), i?.bind(k, R, _);
      const T = d.get(_.i), j = u?.bind(k, R, _, z, T || i?.actorAt({
        object: k,
        instanceId: R
      }));
      (T || j !== void 0) && ((k.userData.movingInstances ??= /* @__PURE__ */ new Set()).add(R), T && m.push([
        k,
        R,
        _,
        ...T
      ]), f || (ja(g, M, _, T, j), ja(E, M, _, T, j)));
    }
    if (!E.isEmpty()) {
      const R = E.getBoundingSphere(new F.Sphere());
      k.computeBoundingSphere(), k.boundingSphere.union(R), k.userData.motionBounds = R, v.set(k, R);
    }
    if (M.index.count && e.add(k), M.userData.edges || !M.index.count) {
      const R = new F.BufferGeometry();
      R.setAttribute("position", M.attributes.position), M.userData.edges && R.setIndex(new F.BufferAttribute(M.userData.edges, 1));
      for (const [_, T] of D.entries()) {
        const j = M.userData.edges ? new F.LineSegments(R, new F.LineBasicMaterial({ color: T.col })) : new F.Points(R, new F.PointsMaterial({
          color: T.col,
          size: 0.025
        }));
        j.userData.objectIndex = T.i, k.getMatrixAt(_, j.matrix), j.matrixAutoUpdate = !1, T.line = j, u?.bindLine(j), e.add(j);
      }
    }
  }
  return i?.addTo(e, s), {
    animations: m,
    animatedBounds: g,
    animatedMeshes: v,
    place: C
  };
}
export {
  Pd as composeVisit,
  Ru as materializeForms
};
