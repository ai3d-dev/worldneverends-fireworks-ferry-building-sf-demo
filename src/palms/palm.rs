// Phoenix canariensis, Y up. Geometry, colors and the bend field are generated together.
// Leaflets have one folded surface. Render both sides, flipping the normal on backs.
// generate(seed) replaces both buffers. Copy them before calling it again.
// Vertex stride 40 bytes, XYZ, normal, linear RGB, wind weight. Indices are u32.
use std::cell::RefCell;
use std::f32::consts::{PI, TAU};
use std::ops::{Add, Mul, Sub};

#[derive(Copy, Clone, Default)]
struct V(f32, f32, f32);
const Y: V = V(0., 1., 0.);
const GOLDEN: f32 = 2.3999631;
impl Add for V {
    type Output = V;
    fn add(self, b: V) -> V {
        V(self.0 + b.0, self.1 + b.1, self.2 + b.2)
    }
}
impl Sub for V {
    type Output = V;
    fn sub(self, b: V) -> V {
        V(self.0 - b.0, self.1 - b.1, self.2 - b.2)
    }
}
impl Mul<f32> for V {
    type Output = V;
    fn mul(self, t: f32) -> V {
        V(self.0 * t, self.1 * t, self.2 * t)
    }
}
impl V {
    fn radial(a: f32) -> V {
        let (s, c) = a.sin_cos();
        V(c, 0., s)
    }
    fn cross(self, b: V) -> V {
        V(
            self.1 * b.2 - self.2 * b.1,
            self.2 * b.0 - self.0 * b.2,
            self.0 * b.1 - self.1 * b.0,
        )
    }
    fn unit(self) -> V {
        self * (1.
            / (self.0 * self.0 + self.1 * self.1 + self.2 * self.2)
                .max(1e-14)
                .sqrt())
    }
    fn mix(self, other: V, t: f32) -> V {
        self + (other - self) * t
    }
}

struct Seeds(u32);
impl Seeds {
    fn new(seed: u32) -> Self {
        Self(seed.wrapping_add(0x9271bf0b))
    }
    fn f(&mut self) -> f32 {
        self.0 = self.0.wrapping_add(0x9e3779b9);
        let mut x = self.0;
        x = (x ^ (x >> 16)).wrapping_mul(0x21f0aaad);
        x = (x ^ (x >> 15)).wrapping_mul(0x735a2d97);
        ((x ^ (x >> 15)) >> 8) as f32 * (1. / 16777216.)
    }
    fn range(&mut self, a: f32, b: f32) -> f32 {
        a + (b - a) * self.f()
    }
}
#[derive(Default)]
struct Mesh {
    verts: Vec<[f32; 10]>,
    indices: Vec<u32>,
}
impl Mesh {
    fn count(&self) -> u32 {
        self.verts.len() as u32
    }
    fn add(&mut self, p: V, normal: V, tint: V, wind: f32) -> u32 {
        let id = self.count();
        let n = normal.unit();
        self.verts
            .push([p.0, p.1, p.2, n.0, n.1, n.2, tint.0, tint.1, tint.2, wind]);
        id
    }
    fn tri(&mut self, a: u32, b: u32, c: u32) {
        self.indices.extend_from_slice(&[a, b, c]);
    }
    fn quad(&mut self, a: u32, b: u32, c: u32, d: u32) {
        self.indices.extend_from_slice(&[a, b, c, a, c, d]);
    }
    fn face(&mut self, a: V, b: V, c: V, tint: V) {
        let n = (b - a).cross(c - a);
        let id = self.add(a, n, tint, 0.);
        self.add(b, n, tint, 0.);
        self.add(c, n, tint, 0.);
        self.tri(id, id + 1, id + 2);
    }
}

struct Bole {
    bend: V,
    phase: f32,
    size: f32,
}
impl Bole {
    fn axis(&self, y: f32) -> V {
        let t = (y + 11.) / 11.;
        Y * y + self.bend * (PI * t).sin() + V::radial(self.phase) * (0.027 * (TAU * t).sin())
    }
    fn radius(&self, y: f32) -> f32 {
        let t = (y + 11.) / 11.;
        self.size
            * (0.332
                + 0.083 * (1. - t).powi(24)
                + 0.079 * t.powi(6)
                + 0.009 * (19. * t + self.phase).sin()
                + 0.015 * (8. * t).sin())
    }
    fn skin(&self, y: f32, a: f32, relief: f32) -> V {
        self.axis(y) + V::radial(a) * (self.radius(y) + relief)
    }
    fn build(&self, m: &mut Mesh, g: &mut Seeds) {
        let dark = V(0.064, 0.041, 0.027);
        const N: u32 = 19;
        let start = m.count();
        for j in 0..=34 {
            let y = -11. + j as f32 * (11. / 34.);
            let r = self.radius(y);
            for k in 0..N {
                let a = k as f32 * TAU / N as f32;
                let normal = V::radial(a);
                let base = m.add(
                    self.axis(y) + normal * (r + g.range(-0.003, 0.003)),
                    normal,
                    dark * g.range(0.77, 1.24),
                    0.,
                );
                if j > 0 {
                    let other = if k == N - 1 { base + 1 - N } else { base + 1 };
                    m.quad(base - N, base, other, other - N);
                }
            }
        }
        let foot = m.add(self.axis(-11.), Y * (-1.), dark, 0.);
        let neck = m.add(self.axis(0.), Y, dark, 0.);
        for k in 0..N {
            let a = start + k;
            let b = start + (k + 1) % N;
            m.tri(foot, a, b);
            m.tri(neck, b + 34 * N, a + 34 * N);
        }
        // Leaves removed at different times leave staggered scars. Below the
        // crown the cut wedges still jut out, with pale sawn ends and dark
        // compressed fibres beneath. Older scars are shallow, silvered scales.
        let step = 11. / 76.;
        let da = TAU / 8.;
        for j in 0..76 {
            let y = -11. + (j as f32 + 0.5) * step;
            let top = ((y + 2.08) / 1.95).clamp(0., 1.);
            let phase = self.phase + 0.5 * j as f32 * da + 0.23 * (j as f32 * 0.097).sin();
            for k in 0..8 {
                let a = phase + da * k as f32 + g.range(-0.034, 0.034);
                let radial = V::radial(a);
                let tangent = radial.cross(Y);
                let h = y + g.range(-0.019, 0.019);
                let b = self.skin((h - 1.18 * step).max(-11.), a, 0.001);
                let l = self.skin(h, a - da * 0.515, 0.009);
                let r = self.skin(h, a + da * 0.515, 0.009);
                let t = self.skin((h + step * 1.06).min(0.), a, 0.008);
                let shade = g.range(0.73, 1.16) * (0.8 + 0.2 * ((y + 11.) * 2.6).min(1.));
                let c = V(0.146, 0.104, 0.073).mix(V(0.203, 0.129, 0.069), g.f()) * shade;
                if top < 0.09 {
                    let tip = self.skin(
                        h + g.range(-0.023, 0.056),
                        a + g.range(-0.054, 0.054),
                        g.range(0.024, 0.055),
                    );
                    let id = m.add(tip, radial + Y * 0.033, c, 0.);
                    for (p, n, col) in [
                        (l, radial - tangent * 0.38, c * 0.71),
                        (t, radial + Y * 0.52, c * 1.14),
                        (r, radial + tangent * 0.38, c * 0.81),
                        (b, radial - Y * 0.45, c * 0.48),
                    ] {
                        m.add(p, n, col, 0.);
                    }
                    for z in 0..4 {
                        m.tri(id, id + 1 + z, id + 1 + (z + 1) % 4);
                    }
                } else {
                    let tip = self.skin(
                        h + 0.14 * top,
                        a,
                        g.range(0.032, 0.081) + top.powf(0.82) * 0.313,
                    );
                    let e = tip - tangent * (0.055 + 0.092 * top);
                    let f = tip + tangent * (0.055 + 0.092 * top);
                    let u = tip + Y * (0.063 + top * 0.054) - radial * 0.033;
                    let v = tip - Y * 0.082 + radial * 0.012;
                    m.face(e, u, f, c * 1.4);
                    m.face(e, f, v, c * 1.12);
                    for (i, (p, q, x, z)) in
                        [(l, t, e, u), (t, r, u, f), (r, b, f, v), (b, l, v, e)]
                            .iter()
                            .copied()
                            .enumerate()
                    {
                        let color = c * if i < 2 { 0.72 } else { 0.41 };
                        m.face(p, q, x, color);
                        m.face(q, z, x, color * 1.15);
                    }
                }
            }
        }
    }
}

// The local frame follows the bend and twist of the stalk. Both the mesh and
// the leaflet insertions use these samples so moving pinnae keep their roots.
#[derive(Copy, Clone, Default)]
struct Frame {
    p: V,
    t: V,
    n: V,
    s: V,
    r: f32,
    wind: f32,
}
const STEPS: usize = 16;
struct Frond {
    nodes: [Frame; STEPS + 1],
    age: f32,
    leaf: V,
    phase: f32,
    dry: f32,
}
impl Frond {
    fn grow(index: usize, total: usize, spin: f32, g: &mut Seeds) -> Self {
        let age = (index as f32 + 0.4) / total as f32;
        let a = spin + index as f32 * GOLDEN + g.range(-0.098, 0.098);
        let phase = g.f() * TAU;
        let dry = ((age - 0.87) * 7.9).clamp(0., 1.) * g.range(0.16, 1.);
        let leaf = V(0.188, 0.289, 0.038)
            .mix(V(0.063, 0.151, 0.032), (age * 2.58).min(1.))
            .mix(V(0.197, 0.195, 0.044), (age * age) * 0.54)
            .mix(V(0.32, 0.146, 0.035), dry)
            .mix(V(0.199, 0.286, 0.089), g.range(0., 0.17))
            * g.range(0.76, 1.22);
        let mut nodes = [Frame::default(); STEPS + 1];
        let rise = 0.03 + age * 1.42 + g.range(-0.108, 0.097);
        let sweep = 0.233 + 1.87 * (1. - (1. - age).powf(2.56)) + g.range(-0.181, 0.153);
        let turn = g.range(-0.26, 0.26);
        let roll = g.range(-0.523, 0.574);
        let length = (4.16 + 0.864 * (age * PI).sin() - 0.065 * age) * g.range(0.864, 1.105);
        let mut p = V::radial(a) * (0.075 + 0.251 * age) + Y * (0.07 - 0.359 * age);
        let mut last = Y;
        for (j, node) in nodes.iter_mut().enumerate() {
            let u = j as f32 / STEPS as f32;
            let az = a + turn * u * u + 0.024 * (phase + 6. * u).sin();
            let radial = V::radial(az);
            let angle = rise + sweep * u.powf(1.43) + 0.033 * (phase + 8. * u).sin();
            let (si, co) = angle.sin_cos();
            let t = radial * si + Y * co;
            if j > 0 {
                p = p + (last + t) * (0.5 * length / STEPS as f32);
            }
            let side = radial.cross(Y);
            let (sn, cs) = (roll * u + 0.123 * (4. * u + phase).sin()).sin_cos();
            let s = side * cs + side.cross(t) * sn;
            *node = Frame {
                p,
                t,
                n: s.cross(t),
                s,
                r: 0.008 + 0.047 * (1. - u) + 0.063 * (1. - u).powi(8),
                wind: 0.817 * u * u,
            };
            last = t;
        }
        Self {
            nodes,
            age,
            leaf,
            phase,
            dry,
        }
    }
    fn frame(&self, u: f32) -> Frame {
        let v = u * STEPS as f32;
        let j = (v as usize).min(STEPS - 1);
        let f = v - j as f32;
        let a = self.nodes[j];
        let b = self.nodes[j + 1];
        let t = a.t.mix(b.t, f).unit();
        let s = a.s.mix(b.s, f).unit();
        Frame {
            p: a.p.mix(b.p, f),
            n: s.cross(t).unit(),
            t,
            s,
            r: a.r + f * (b.r - a.r),
            wind: a.wind + f * (b.wind - a.wind),
        }
    }
    fn spine(&self, m: &mut Mesh) {
        let basal = V(0.182, 0.111, 0.031);
        let fresh = V(0.267, 0.326, 0.062).mix(V(0.35, 0.197, 0.058), self.dry);
        for (j, f) in self.nodes.iter().enumerate() {
            let u = j as f32 / STEPS as f32;
            let c = basal.mix(fresh, (u * 4.).min(1.)) * (0.375 + 0.52 * u);
            let d = f.s * f.r;
            let ridge = f.p + f.n * (0.45 * f.r);
            let id = m.add(ridge - d, f.n * 0.72 - f.s * 0.69, c, f.wind);
            m.add(ridge + d, f.n * 0.72 + f.s * 0.69, c * 1.12, f.wind);
            m.add(f.p - f.n * f.r, f.n * (-1.), c * 0.68, f.wind);
            if j > 0 {
                for z in 0..3 {
                    let a = id + z;
                    let b = id + (z + 1) % 3;
                    m.quad(a - 3, b - 3, b, a);
                }
            }
        }
    }
    // Each pinna tapers from a creased basal strip to a single, deflected tip.
    // The edge points are raised above the centre vein, making a shallow V.
    // Group neighboring fine pinnae into slightly broader blades at street scale.
    fn pinna(&self, m: &mut Mesh, g: &mut Seeds, u: f32, side: f32, j: usize) {
        let f = self.frame(u);
        let v = ((u - 0.135) / 0.865).clamp(0., 1.);
        let size = (PI * v).sin().max(0.).powf(0.56);
        let vitality = 0.71 + 0.29 * (self.age * 3.6).min(1.);
        let base_len = (0.218 + 0.565 * size) * (1. - 0.26 * v * v);
        let length = base_len * g.range(0.805, 1.094) * vitality;
        let half_width = (0.011 + size * 0.018) * g.range(0.891, 1.116);
        let swing = self.phase + v * 6.94 + side * 0.438;
        let opening = 0.133
            + 0.416 * (1. - self.age)
            + 0.091 * swing.sin()
            + if j % 2 == 0 { 0.199 } else { -0.128 }
            + g.range(-0.179, 0.157);
        let advance = 0.48
            + 0.23 * (2. * v - 1.).abs()
            + 0.66 * v.powi(4)
            + 0.53 * (1. - v).powi(3)
            + g.range(-0.114, 0.127);
        let root = f.p + f.s * (f.r * 0.53 * side) + f.n * (f.r * 0.173);
        let d = (f.s * side + f.t * advance + f.n * opening).unit();
        let bend = (0.137 + 0.25 * self.age + 0.143 * v + 0.121 * self.dry) * g.range(0.81, 1.187);
        let raise = f.n * (0.042 + g.f() * 0.034);
        let mid = root + (d * 0.531 + raise - Y * (bend * 0.191)) * length;
        let tip = root
            + (d + f.t * g.range(-0.117, 0.084) - Y * bend + f.n * g.range(-0.047, 0.024)) * length;
        let young = g.range(0., 0.115);
        let c = (self.leaf + V(0.053, 0.094, 0.007) * young)
            * g.range(0.711, 1.223)
            * (0.38 + 0.65 * v.sqrt())
            * (1. + swing.sin() * 0.077);
        let light = c.mix(V(0.28, 0.344, 0.058), g.range(0.031, 0.137));
        let toasted = g.f() < 0.021 + self.dry * 0.746 + self.age * self.age * 0.082;
        let tip_color = if toasted {
            light.mix(V(0.354, 0.192, 0.069), 0.661)
        } else {
            light * 1.113
        };
        let root_wind = f.wind;
        let tip_wind = root_wind + (1. - root_wind) * (0.281 + 0.719 * u * u);
        let twist = 0.163 * swing.cos() + g.range(-0.213, 0.204);
        let fold = g.range(0.173, 0.37) + 0.192 * (1. - self.age);
        let b = m.count();
        for stage in 0..2 {
            let (p, axis, roll, width, shade, wind) = if stage == 0 {
                (
                    root,
                    (mid - root).unit(),
                    twist * 0.33,
                    0.636,
                    0.635,
                    root_wind,
                )
            } else {
                (
                    mid,
                    (tip - root).unit(),
                    twist,
                    1.,
                    1.,
                    root_wind + 0.334 * (tip_wind - root_wind),
                )
            };
            let w = (axis.cross(f.n) + f.n * roll).unit();
            let normal = w.cross(axis).unit();
            let h = (normal * fold) * (width * half_width);
            let bias = (normal + Y * 0.136).unit();
            m.add(
                p - w * (width * half_width) + h,
                bias + w * fold,
                c * shade,
                wind,
            );
            m.add(p, bias, light * (1.118 * shade), wind);
            m.add(
                p + w * (width * half_width) + h,
                bias - w * fold,
                c * (0.951 * shade),
                wind,
            );
        }
        let end = (tip - mid).unit();
        let w = (end.cross(f.n) + f.n * (twist * 1.53)).unit();
        m.add(tip, w.cross(end) + Y * 0.08, tip_color, tip_wind);
        m.quad(b, b + 1, b + 4, b + 3);
        m.quad(b + 1, b + 2, b + 5, b + 4);
        m.tri(b + 3, b + 4, b + 6);
        m.tri(b + 4, b + 5, b + 6);
    }
    fn build(&self, m: &mut Mesh, g: &mut Seeds) {
        self.spine(m);
        let total = g.range(57.2, 71.4) as usize;
        for sign in [-1., 1.] {
            let k = if sign < 0. { 0.17 } else { 0.62 };
            for j in 0..total {
                let u = 0.125 + 0.873 * (j as f32 + k + g.range(-0.156, 0.134)) / total as f32;
                if g.f() > 0.009 + 0.063 * self.dry {
                    self.pinna(m, g, u, sign, j);
                }
            }
            // Lower petioles bear narrow spine-like first leaflets.
            for j in 0..5 {
                let u = 0.046 + 0.018 * j as f32;
                let f = self.frame(u);
                let root = f.p + f.s * (sign * f.r * 0.46);
                let tip = root
                    + (f.s * sign + f.t * 0.543 + f.n * g.range(-0.146, 0.284))
                        * g.range(0.111, 0.245);
                let n = f.n;
                let id = m.add(
                    root - f.t * (0.024 * sign),
                    n,
                    V(0.128, 0.087, 0.018),
                    f.wind,
                );
                m.add(
                    root + f.t * (0.024 * sign),
                    n,
                    V(0.153, 0.109, 0.038),
                    f.wind,
                );
                m.add(tip, n, V(0.238, 0.191, 0.061), f.wind + 0.025);
                m.tri(id, id + 2, id + 1);
            }
        }
        // Lanceolate terminus over the narrowing end of the rachis.
        let end = self.nodes[STEPS];
        let h = end.p + end.t * 0.214 - Y * 0.043;
        let base = m.add(end.p - end.s * 0.022, end.n, self.leaf, end.wind);
        m.add(end.p + end.s * 0.022, end.n, self.leaf, end.wind);
        m.add(h, end.n, self.leaf * 1.165, 1.);
        m.tri(base, base + 1, base + 2);
    }
}

// Sparse sprays of orange fruit below the crown, on some individuals only.
fn dates(m: &mut Mesh, g: &mut Seeds, az: f32) {
    let out = V::radial(az);
    let side = out.cross(Y);
    let hue = V(0.331, 0.123, 0.021);
    let stalk = V(0.208, 0.143, 0.033);
    let root = out * 0.344 - Y * 0.28;
    let bend = out * 1.112 - Y * 0.06;
    let end = out * 1.372 - Y * 0.458;
    let b = m.count();
    for (p, n, r) in [(root, Y, 0.061), (bend, Y, 0.054), (end, out, 0.036)] {
        m.add(p - side * r, n, stalk, 0.);
        m.add(p + side * r, n, stalk, 0.);
    }
    m.quad(b, b + 1, b + 3, b + 2);
    m.quad(b + 2, b + 3, b + 5, b + 4);
    for j in 0..9 {
        let d = V::radial(az + j as f32 * GOLDEN);
        let hang = g.range(0.384, 0.762);
        let spread = g.range(0.059, 0.269);
        let twig = |u: f32| end - Y * (hang * u) + d * (spread * u * (1.83 - 0.83 * u));
        let id = m.count();
        for u in [0., 0.48, 1.] {
            let p = twig(u);
            m.add(p - side * 0.009, out, stalk, 0.);
            m.add(p + side * 0.009, out, stalk, 0.);
        }
        m.quad(id, id + 1, id + 3, id + 2);
        m.quad(id + 2, id + 3, id + 5, id + 4);
        for i in 0..7 {
            let p = twig((i as f32 + 1.) / 7.);
            let r = g.range(0.028, 0.047);
            let c = hue * g.range(0.517, 1.264);
            let a = m.add(p + Y * (1.42 * r), Y, c, 0.);
            m.add(p - Y * (1.42 * r), Y * (-1.), c * 0.651, 0.);
            for k in 0..3 {
                let n = V::radial(k as f32 * TAU / 3. + j as f32);
                m.add(p + n * r, n, c, 0.);
                let x = a + 2 + k;
                let z = a + 2 + (k + 1) % 3;
                m.tri(a, z, x);
                m.tri(a + 1, x, z);
            }
        }
    }
}

thread_local! {
    static TREE: RefCell<Mesh> = RefCell::new(Mesh::default());
}
#[no_mangle]
pub extern "C" fn generate(seed: u32) -> u32 {
    TREE.with(|tree| {
        let mut m = tree.borrow_mut();
        m.verts.clear();
        m.indices.clear();
        m.verts.reserve(125000);
        m.indices.reserve(335000);
        let mut g = Seeds::new(seed);
        let bole = Bole {
            bend: V::radial(g.f() * TAU) * g.range(0.062, 0.342),
            phase: g.f() * TAU,
            size: g.range(0.956, 1.039),
        };
        bole.build(&mut m, &mut g);
        let count = g.range(90.2, 106.94) as usize;
        let spin = g.f() * TAU;
        for i in 0..count {
            let f = Frond::grow(i, count, spin, &mut g);
            f.build(&mut m, &mut g);
        }
        if g.f() < 0.51 {
            for j in 0..3 {
                dates(&mut m, &mut g, spin + j as f32 * GOLDEN);
            }
        }
        m.count()
    })
}
#[no_mangle]
pub extern "C" fn vertices() -> u32 {
    TREE.with(|m| m.borrow().verts.as_ptr() as u32)
}
#[no_mangle]
pub extern "C" fn triangles() -> u32 {
    TREE.with(|m| m.borrow().indices.as_ptr() as u32)
}
#[no_mangle]
pub extern "C" fn index_count() -> u32 {
    TREE.with(|m| m.borrow().indices.len() as u32)
}
