// The body of a character: the 3D model, the living face (face.js), helmet and glasses (gear.js), jetpack and a skeleton moved by springs.
// Nothing here decides what to do. mind.js sets targets (this.want, this.hand, this.foot ...) and update() moves toward them.
import * as T from './vendor/three.module.min.js';
import { GLTFLoader } from './vendor/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from './vendor/addons/libs/meshopt_decoder_reference.js'; // plain JavaScript: no WebAssembly, so no page policy blocks it
import { Face } from './face.js';
import { Helmet, Glasses } from './gear.js';
import { skin } from './light.js';

const V = (x, y, z) => new T.Vector3(x, y, z),
  Q = () => new T.Quaternion();
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)),
  mix = (a, b, t) => a + (b - a) * t;

// what is not in the model file: colours, and how far things reach
export const LOOKS = {
  riki: { iris: '#6b3410', accent: '#e4604f', lamp: '#ffd59a' },
  gabai: {
    iris: '#5a2c12',
    accent: '#7f8c4c',
    lamp: '#ffe3a0',
    // his file has its own measures; these hold for a figure that has none (the test puts Riki's figure in his place)
    glasses: {
      r: 0.06,
      tube: 0.0085,
      lens: [
        [0.07, 1.41, 0.3],
        [-0.07, 1.41, 0.3],
      ],
      ear: [0.177, 1.4, 0.09],
    },
  },
};

// ---------- expressions: every number is a target for a spring ----------
// top/bot: lid heights (0.74 = at rest, 1.4 = wide open), tilt: + angry - sad, shut: 0..1, arc: shape of the closed lid (+ happy, - asleep)
// by: brows up, br: brow turn (+ angry), bd: one brow higher than the other; mouth: mw width, mo open, ms smile, mk skew, mr round
const N = {
  top: 0.74,
  bot: -0.98,
  tilt: 0,
  shut: 0,
  arc: -0.5,
  pupil: 0.5,
  by: 0,
  br: 0,
  bd: 0,
  mw: 0.42,
  mo: 0,
  ms: 0.3,
  mk: 0,
  mr: 0,
  mz: 0,
  teeth: 0.4,
  blush: 0.35,
  tear: 0,
  dizzy: 0,
  star: 0,
};
export const FACES = {
  calm: {},
  happy: { bot: -0.72, ms: 0.8, mw: 0.5, by: 0.25, blush: 0.6 },
  joy: { shut: 1, arc: 1, ms: 1, mw: 0.55, mo: 0.62, by: 0.6, blush: 0.9 },
  wow: { top: 1.4, bot: -1.3, pupil: 0.4, by: 1, mw: 0.3, mo: 0.62, mr: 1, ms: 0 },
  star: { top: 1.2, bot: -0.9, pupil: 0.66, star: 1, by: 0.9, mw: 0.52, mo: 0.55, ms: 1, blush: 0.9 },
  curious: { top: 1.12, bot: -1.2, pupil: 0.6, by: 0.6, bd: 0.5, br: -0.15, mw: 0.24, mo: 0.1, mr: 0.5, ms: 0.4 },
  think: { top: 0.66, bot: -0.9, by: 0.25, bd: 0.8, mk: 0.6, mw: 0.26, ms: -0.1 },
  confused: { top: 0.8, by: 0.2, bd: 1, br: -0.2, mw: 0.34, ms: -0.35, mk: 0.35, mz: 1 },
  proud: { shut: 1, arc: 0.9, ms: 0.9, mw: 0.44, by: 0.5, blush: 0.6 },
  smug: { top: 0.42, bot: -0.72, by: 0.1, bd: 0.9, br: 0.1, ms: 0.75, mk: 0.75, mw: 0.42 },
  flat: { top: 0.28, bot: -1.1, by: -0.35, ms: -0.08, mw: 0.36, blush: 0.15 },
  sad: { top: 0.62, tilt: -0.42, by: 0.25, br: -0.9, ms: -0.75, mw: 0.3, tear: 0.5, pupil: 0.6, blush: 0.3 },
  cry: { top: 0.55, bot: -0.7, tilt: -0.5, by: 0.3, br: -1, ms: -0.9, mw: 0.38, mo: 0.3, mz: 0.6, tear: 1, pupil: 0.66, blush: 0.8 },
  annoyed: { top: 0.45, tilt: 0.22, by: -0.55, br: 0.7, ms: -0.45, mk: 0.3, mw: 0.34, blush: 0.1 },
  angry: { top: 0.62, bot: -0.85, tilt: 0.55, by: -0.7, br: 1.15, ms: -0.8, mw: 0.44, mo: 0.28, teeth: 1, pupil: 0.34, blush: 0.9 },
  shy: { top: 0.62, by: 0.3, br: -0.5, ms: 0.45, mw: 0.24, blush: 1.25, pupil: 0.6 },
  sleepy: { top: 0.16, bot: -1, by: 0.1, br: -0.15, ms: 0, mw: 0.26 },
  sleep: { shut: 1, arc: -0.7, by: -0.05, ms: 0.1, mw: 0.16, mo: 0.14, mr: 0.8 },
  yawn: { shut: 0.96, arc: -0.2, by: 0.8, br: -0.3, mw: 0.34, mo: 1, mr: 0.85, ms: 0, tear: 0.5 },
  scared: { top: 1.4, bot: -1.3, pupil: 0.26, by: 0.9, br: -0.8, mw: 0.46, mo: 0.24, ms: -0.6, mz: 0.8, teeth: 1 },
  dizzy: { top: 1.3, bot: -1.3, dizzy: 1, by: 0.3, br: -0.4, mw: 0.34, mo: 0.16, ms: -0.3, mz: 1 },
  laugh: { shut: 1, arc: 1, ms: 1, mw: 0.6, mo: 0.85, by: 0.7, blush: 1, teeth: 0.8 },
  wink: { ms: 0.8, mk: 0.35, mw: 0.46, by: 0.3, wink: 1 },
};

let glowTex;
function glow() {
  if (glowTex) return glowTex;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d'),
    g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,.45)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  return (glowTex = new T.CanvasTexture(c));
}
// ---------- springs ----------
class Spring {
  constructor(v = 0, k = 90, d = 0.9) {
    this.x = v;
    this.t = v;
    this.v = 0;
    this.k = k;
    this.z = d;
  }
  step(dt) {
    const w = Math.sqrt(this.k);
    this.v += (this.k * (this.t - this.x) - 2 * this.z * w * this.v) * dt;
    this.x += this.v * dt;
    return this.x;
  }
}
class Spring3 {
  constructor(p, k = 70, d = 0.72) {
    this.x = p.clone();
    this.t = p.clone();
    this.v = V(0, 0, 0);
    this.k = k;
    this.z = d;
  }
  step(dt) {
    const w = 2 * this.z * Math.sqrt(this.k);
    for (const a of 'xyz') {
      this.v[a] += (this.k * (this.t[a] - this.x[a]) - w * this.v[a]) * dt;
      this.x[a] += this.v[a] * dt;
    }
    return this.x;
  }
}

export function loadModel(url, open) {
  // textures through <img>: some page policies block fetch() of the blob addresses that createImageBitmap needs
  const keep = self.createImageBitmap;
  try {
    self.createImageBitmap = undefined;
  } catch {}
  return fetch(url)
    .then((r) => {
      if (!r.ok) throw new Error('model ' + r.status);
      return r.arrayBuffer();
    })
    .then((b) => (open ? open(b) : b))
    .then((b) => new Promise((ok, no) => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(b, '', ok, no)))
    .finally(() => {
      try {
        self.createImageBitmap = keep;
      } catch {}
    });
}

// the materials of the model file, with what a file cannot hold: cloth with a soft edge, skin with depth
function dress(name, m) {
  const o = {
    map: m.map,
    normalMap: m.normalMap,
    normalScale: m.normalScale,
    roughnessMap: m.roughnessMap,
    metalnessMap: m.metalnessMap,
    aoMap: m.aoMap,
    vertexColors: m.vertexColors,
    side: m.side,
  };
  for (const k in o) if (o[k] == null) delete o[k];
  // the living face lies a hair above the head and fades out toward its rim, so no edge shows
  const tone = new T.Color(1.5, 1.42, 1.38);
  if (name === 'face')
    return skin(
      new T.MeshPhysicalMaterial({ ...o, color: tone, roughness: m.roughness, metalness: 0, envMapIntensity: 1.05, transparent: true, depthWrite: true }),
    );
  if (name === 'head') return skin(new T.MeshPhysicalMaterial({ ...o, color: tone, roughness: m.roughness, metalness: 0, envMapIntensity: 1.05 }), 0.38, false);
  if (name === 'mouth') return new T.MeshStandardMaterial({ ...o, roughness: 0.55, metalness: 0, envMapIntensity: 0.25 });
  return new T.MeshPhysicalMaterial({
    ...o,
    color: new T.Color(0.9, 0.9, 0.91),
    roughness: m.roughness,
    metalness: m.metalness,
    envMapIntensity: 0.95,
    sheen: 0.35,
    sheenRoughness: 0.6,
    sheenColor: new T.Color('#dfe6f5'),
  });
}

// The scripts in mind.js speak of one standard body: hips at 0.7, shoulders at 1.04, chin 1.1, eyes 1.35, top of the head 1.7,
// shoulders 0.25 to the side. A model whose proportions differ says where these are (look.marks), and every reach is moved there.
const MARKS = [0, 0.7, 1.04, 1.1, 1.35, 1.7],
  WIDE = [1, 1, 1, 1, 1, 1];
function reach(p, L, out) {
  const M = L.marks;
  if (!M) return out.set(...p);
  const y = p[1],
    W = L.wide || WIDE;
  let i = 0;
  while (i < MARKS.length - 2 && y > MARKS[i + 1]) i++;
  const k = (y - MARKS[i]) / (MARKS[i + 1] - MARKS[i]),
    w = mix(W[i], W[i + 1], clamp(k, 0, 1));
  return out.set(p[0] * w, mix(M[i], M[i + 1], k), p[2] * w + (L.deep || 0));
}

const BONES = [
  'Hips',
  'Spine02',
  'Spine01',
  'Spine',
  'neck',
  'Head',
  'LeftShoulder',
  'LeftArm',
  'LeftForeArm',
  'LeftHand',
  'RightShoulder',
  'RightArm',
  'RightForeArm',
  'RightHand',
  'LeftUpLeg',
  'LeftLeg',
  'LeftFoot',
  'RightUpLeg',
  'RightLeg',
  'RightFoot',
];

export class Body {
  constructor(name, gltf) {
    this.name = name;
    const L = (this.look = { ...LOOKS[name], ...gltf.scene.userData.look });
    this.root = new T.Group();
    this.pivot = new T.Group();
    this.root.add(this.pivot);
    this.mid = 0.85; // turns happen around the middle of the body
    this.model = gltf.scene;
    this.model.position.y = -this.mid;
    this.pivot.add(this.model);
    gltf.scene.position.set(0, 0, 0);
    gltf.scene.updateMatrixWorld(true);
    this.b = {};
    const par = {};
    for (const n of BONES) {
      const o = gltf.scene.getObjectByName(n),
        p = o.parent;
      this.b[n] = {
        o,
        rq: o.getWorldQuaternion(Q()),
        rp: o.getWorldPosition(V()),
        lp: o.position.clone(),
        D: Q(),
        P: V(),
        pq: p.getWorldQuaternion(Q()),
        up: null,
        d: new T.Euler(),
      };
      par[n] = p.name;
    }
    for (const n of BONES) this.b[n].up = this.b[par[n]] || null;
    this.hipInv = this.b.Hips.o.parent.matrixWorld.clone().invert();
    const parts = [];
    gltf.scene.traverse((o) => {
      if (!o.isMesh) return;
      parts.push(o);
      o.frustumCulled = false;
      o.material = dress(o.name.replace(/_\d+$/, ''), o.material);
      if (o.isSkinnedMesh) this.skin = o;
    });
    this.headG = this.attach('Head');
    this.neckG = this.attach('Spine');
    this.model.position.y = -this.mid;
    this.time = Math.random() * 100;
    this.live = new Face(parts, L, this.headG, L.iris);
    if (L.glasses) {
      this.glasses = new Glasses(L.glasses, this.headG);
      this.glassSlip = new Spring(0, 60, 0.7);
    }
    this.helm = new Helmet({ ...L.helmet, accent: L.accent }, this.neckG);
    this.makeJets(L);
    // everything that can be asked for
    this.face = {};
    for (const k in N) this.face[k] = new Spring(N[k], k === 'shut' ? 420 : k.startsWith('m') ? 190 : 120, k.startsWith('b') ? 0.62 : 0.9);
    this.want = 'calm';
    this.base = {};
    this.over = null;
    this.gaze = { x: new Spring(0, 520, 0.95), y: new Spring(0, 520, 0.95) };
    this.lookX = 0;
    this.lookY = 0;
    this.head = { x: new Spring(0, 60, 0.8), y: new Spring(0, 60, 0.8), z: new Spring(0, 60, 0.7) };
    this.headAdd = { x: 0, y: 0, z: 0 };
    this.sp = { x: new Spring(0, 60, 0.7), y: new Spring(0, 60, 0.8), z: new Spring(0, 60, 0.7), hip: new Spring(0, 90, 0.75) };
    this.yaw = new Spring(0, 42, 0.85);
    this.pitch = new Spring(0, 40, 0.8);
    this.roll = new Spring(0, 40, 0.75);
    this.squash = new Spring(1, 260, 0.35);
    this.spin = { x: 0, y: 0, z: 0 };
    const h = (this.rest = V(...L.rest));
    this.hand = { L: { t: h.clone(), at: 'b', roll: 0 }, R: { t: V(-h.x, h.y, h.z), at: 'b', roll: 0 } };
    this.hs = { L: new Spring3(h), R: new Spring3(V(-h.x, h.y, h.z)) };
    this.lag = V(0, 0, 0);
    const f = (this.footRest = this.b.LeftFoot.rp.clone());
    this.foot = { L: { t: f.clone(), p: 0 }, R: { t: this.b.RightFoot.rp.clone(), p: 0 } };
    this.fs = { L: new Spring3(f, 130, 0.8), R: new Spring3(this.b.RightFoot.rp, 130, 0.8) };
    this.fp = { L: new Spring(0, 90), R: new Spring(0, 90) };
    this.blinkT = 1 + Math.random() * 3;
    this.blink = 0;
    this.talk = { o: 0, w: 0.5 };
    this.jet = 0;
    this.jetS = new Spring(0, 60, 1);
    this.helmS = new Spring(0, 120, 0.55);
    this.helmetOn = false;
    this.breath = Math.random() * 6;
    this.calmBody = false;
    this.alive = 1;
    this.chestTint = new T.Color(L.lamp);
    this.chestNow = this.chestTint.clone();
  }
  // a group that sits on a bone and speaks model units (feet at 0, head top at 1.7)
  attach(n) {
    const g = new T.Group(),
      o = this.b[n].o;
    g.matrixAutoUpdate = false;
    g.matrix.copy(o.matrixWorld).invert();
    o.add(g);
    return g;
  }

  makeJets(L) {
    this.flames = L.jets.map((j) => {
      const g = new T.Group();
      g.position.set(...j);
      const mk = (r, l, c, o) => {
        const q = new T.ConeGeometry(r, l, 14, 1, true);
        q.translate(0, -l / 2, 0);
        q.rotateX(0);
        const p = q.attributes.position;
        for (let i = 0; i < p.count; i++) p.setY(i, -l - p.getY(i));
        return new T.Mesh(q, new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, side: T.DoubleSide, toneMapped: false }));
      };
      const a = mk(0.05, 0.3, '#ff9a3d', 0.75),
        b = mk(0.03, 0.2, '#fff0b8', 0.95);
      for (const m of [a, b]) {
        m.rotation.x = Math.PI;
        m.position.y = 0;
        m.scale.y = -1;
      }
      g.add(a, b);
      g.visible = false;
      this.neckG.add(g);
      return g;
    });
    const c = L.chest,
      s = (this.chest = new T.Mesh(
        new T.CircleGeometry(c.r * 2.5, 28),
        new T.MeshBasicMaterial({ map: glow(), color: L.lamp, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false }),
      ));
    s.position.set(c.x, c.y, c.z + 0.014);
    s.renderOrder = 1;
    this.neckG.add(s);
    const d = (this.chestCore = new T.Mesh(
      new T.CircleGeometry(c.r * 1.05, 28),
      new T.MeshBasicMaterial({ map: glow(), color: L.lamp, transparent: true, depthWrite: false, toneMapped: false }),
    ));
    d.position.set(c.x, c.y, c.z + 0.006);
    this.neckG.add(d);
  }
  poke() {
    this.squash.v -= 5;
  }
  hands(L, R, k) {
    for (const [s, h] of [
      ['L', L],
      ['R', R],
    ])
      if (h !== undefined) {
        const m = s === 'L' ? 1 : -1,
          o = this.hand[s];
        if (h === null) {
          o.t.set(m * this.rest.x, this.rest.y, this.rest.z);
          o.at = 'b';
          o.roll = 0;
        } else {
          reach(h, this.look, o.t).x *= m;
          o.at = h[3] || 'b';
          o.roll = h[4] || 0;
        }
        if (k) this.hs[s].k = k;
        else this.hs[s].k = 70;
      }
  }
  feet(L, R) {
    for (const [s, f] of [
      ['L', L],
      ['R', R],
    ])
      if (f !== undefined) {
        const m = s === 'L' ? 1 : -1,
          o = this.foot[s];
        if (f === null) {
          o.t.copy(this.footRest);
          o.t.x = m * Math.abs(this.footRest.x);
          o.p = 0;
        } else {
          o.t.set(m * f[0] * (this.look.step || 1), f[1], f[2] + (this.look.deep || 0));
          o.p = f[3] || 0;
        }
      }
  }

  update(dt) {
    dt = Math.min(dt, 0.05);
    const n = Math.ceil(dt / 0.017);
    for (let i = 0; i < n; i++) this.step(dt / n);
    this.pose();
    this.paint(dt);
  }
  step(dt) {
    const L = this.look;
    this.time += dt;
    const t = this.time;
    // face: the base mood, then the expression on top of it, then speech and blinking
    const F = FACES[this.want] || {};
    for (const k in N) {
      let v = F[k] ?? this.base[k] ?? N[k];
      if (this.over && this.over[k] != null) v = this.over[k];
      this.face[k].t = v;
    }
    if (this.talk.o > 0.02) {
      const o = this.talk.o;
      this.face.mo.t = Math.max(0.12, o * 0.95);
      this.face.mr.t = clamp(1.05 - this.talk.w * 1.6, 0, 1);
      this.face.mw.t = mix(0.3, 0.52, this.talk.w);
      this.face.mz.t = 0;
      this.face.mo.k = this.face.mw.k = this.face.mr.k = 900;
    } else {
      this.face.mo.k = this.face.mw.k = this.face.mr.k = 190;
    }
    this.blinkT -= dt;
    if (this.blinkT < 0) {
      this.blink = 0.16;
      this.blinkT = Math.random() < 0.18 ? 0.24 : 1.4 + Math.random() * 4.4;
    }
    this.blink = Math.max(0, this.blink - dt);
    for (const k in this.face) this.face[k].step(dt);
    this.gaze.x.t = clamp(this.lookX, -1, 1);
    this.gaze.y.t = clamp(this.lookY, -1, 1);
    this.gaze.x.step(dt);
    this.gaze.y.step(dt);
    for (const a of 'xyz') {
      this.head[a].step(dt);
      this.sp[a].step(dt);
    }
    this.sp.hip.step(dt);
    this.yaw.step(dt);
    this.pitch.step(dt);
    this.roll.step(dt);
    this.squash.step(dt);
    this.jetS.t = this.jet;
    this.jetS.step(dt);
    this.helmS.t = this.helmetOn ? 1 : 0;
    this.helmS.step(dt);
    if (this.glassSlip) this.glassSlip.step(dt);
    this.breath += dt * (this.breathRate || 1.7);
    for (const s of ['L', 'R']) {
      const h = this.hand[s],
        q = this.hs[s];
      if (h.at === 'h') this.fromHead(h.t, q.t);
      else q.t.copy(h.t);
      q.t.addScaledVector(this.lag, 1);
      if (!this.calmBody) {
        const o = s === 'L' ? 0 : 2.3;
        q.t.x += 0.006 * Math.sin(t * 1.13 + o);
        q.t.y += 0.007 * Math.sin(t * 1.61 + o * 2) + 0.005 * Math.sin(this.breath);
        q.t.z += 0.006 * Math.sin(t * 0.93 + o);
      }
      q.step(dt);
      const f = this.foot[s];
      this.fs[s].t.copy(f.t);
      this.fs[s].step(dt);
      this.fp[s].t = f.p;
      this.fp[s].step(dt);
    }
  }
  fromHead(p, out) {
    const H = this.b.Head;
    return out.copy(p).sub(H.rp).applyQuaternion(H.D).add(H.P);
  }
  fk(n, x = 0, y = 0, z = 0) {
    const b = this.b[n],
      e = new T.Euler(x, y, z, 'YXZ'),
      q = Q().setFromEuler(e);
    if (b.up) {
      b.D.copy(b.up.D).multiply(q);
      b.P.copy(b.rp).sub(b.up.rp).applyQuaternion(b.up.D).add(b.up.P);
    } else {
      b.D.copy(q);
      b.P.copy(b.rp);
    }
  }
  put(n) {
    const b = this.b[n],
      pD = b.up ? b.up.D : Q();
    b.o.quaternion.copy(b.pq).invert().multiply(Q().copy(pD).invert()).multiply(b.D).multiply(b.rq);
  }
  limb(a, b, c, target, pole, roll) {
    const A = this.b[a],
      B = this.b[b],
      C = this.b[c];
    const l1 = A.rp.distanceTo(B.rp),
      l2 = B.rp.distanceTo(C.rp);
    A.P.copy(A.rp).sub(A.up.rp).applyQuaternion(A.up.D).add(A.up.P);
    const to = target.clone().sub(A.P);
    let d = clamp(to.length(), Math.abs(l1 - l2) + 0.06, (l1 + l2) * 0.998);
    to.normalize();
    const ca = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1),
      sa = Math.sqrt(1 - ca * ca);
    const pd = pole.clone().addScaledVector(to, -pole.dot(to)).normalize();
    const E = A.P.clone()
        .addScaledVector(to, ca * l1)
        .addScaledVector(pd, sa * l1),
      H = A.P.clone().addScaledVector(to, d);
    const u = B.rp.clone().sub(A.rp).normalize().applyQuaternion(A.up.D);
    A.D.setFromUnitVectors(u, E.clone().sub(A.P).normalize()).multiply(A.up.D);
    B.P.copy(E);
    C.P.copy(H);
    const f = C.rp.clone().sub(B.rp).normalize().applyQuaternion(A.D),
      g = H.clone().sub(E).normalize();
    B.D.setFromUnitVectors(f, g).multiply(A.D);
    C.D.copy(B.D);
    if (roll) C.D.premultiply(Q().setFromAxisAngle(g, roll));
  }
  pose() {
    const t = this.time,
      br = Math.sin(this.breath),
      H = this.head,
      S = this.sp,
      b = this.b,
      m = this.alive;
    const nx = m * (0.02 * Math.sin(t * 0.71) + 0.012 * Math.sin(t * 1.37 + 1)),
      ny = m * (0.03 * Math.sin(t * 0.47 + 2) + 0.015 * Math.sin(t * 1.09)),
      nz = m * (0.02 * Math.sin(t * 0.59 + 4));
    const hipY = S.hip.x + br * 0.003;
    this.fk('Hips', 0, 0, S.z.x * 0.25);
    b.Hips.P.y += hipY;
    b.Hips.P.x += 0.012 * m * Math.sin(t * 0.53);
    const sx = S.x.x / 3 + br * 0.008,
      sy = S.y.x / 3,
      sz = S.z.x / 3;
    this.fk('Spine02', sx, sy, sz);
    this.fk('Spine01', sx, sy, sz);
    this.fk('Spine', sx - br * 0.01, sy, sz);
    const hx = H.x.x + this.headAdd.x + nx,
      hy = H.y.x + this.headAdd.y + ny,
      hz = H.z.x + this.headAdd.z + nz;
    this.fk('neck', hx * 0.35, hy * 0.35, hz * 0.35);
    this.fk('Head', hx * 0.65, hy * 0.65, hz * 0.65);
    for (const [s, q] of [
      ['Left', 'L'],
      ['Right', 'R'],
    ]) {
      const k = q === 'L' ? 1 : -1;
      const up = clamp((this.hs[q].x.y - 1.05) * 0.7, 0, 0.45);
      this.fk(s + 'Shoulder', 0, 0, k * (up + br * 0.02));
      const h = this.hs[q].x,
        pole = V(k * (0.75 - 0.3 * up), -0.75 + 0.4 * up, -0.55);
      this.limb(s + 'Arm', s + 'ForeArm', s + 'Hand', h, pole, k * this.hand[q].roll);
      this.limb(s + 'UpLeg', s + 'Leg', s + 'Foot', this.fs[q].x, V(k * 0.22, 0.08, 1), 0);
      b[s + 'Foot'].D.setFromEuler(new T.Euler(this.fp[q].x, k * 0.06, 0));
    }
    const p = b.Hips.P.clone().applyMatrix4(this.hipInv);
    b.Hips.o.position.copy(p);
    for (const n of BONES) this.put(n);
    const q = this.squash.x,
      w = 1 / Math.sqrt(Math.max(0.2, q));
    this.pivot.scale.set(w, q, w);
    this.pivot.rotation.set(this.pitch.x + this.spin.x, this.yaw.x + this.spin.y, this.roll.x + this.spin.z, 'ZXY');
  }
  // the glint on the glasses starts again when mind.js sets this to 0
  set glintT(t) {
    if (this.glasses) this.glasses.t = t;
  }
  paint(dt) {
    const f = this.face,
      v = this.now || (this.now = {});
    for (const k in f) v[k] = f[k].x;
    const bl = this.blink > 0 ? Math.sin(Math.PI * clamp(1 - this.blink / 0.16, 0, 1)) : 0;
    this.live.paint(v, bl, this.want === 'wink', this.gaze.x.x, this.gaze.y.x, this.time);
    this.glasses?.paint(dt, this.glassSlip.x);
    this.helm.paint(this.helmS.x);
    const j = clamp(this.jetS.x, 0, 1.4);
    for (const g of this.flames) {
      g.visible = j > 0.04;
      const r = 0.82 + 0.3 * Math.random();
      g.scale.set(0.75 + 0.25 * j, j * r * 1.05, 0.75 + 0.25 * j);
    }
    this.chestNow.lerp(this.chestTint, 1 - Math.exp(-dt * 4));
    const pu = 0.3 + 0.1 * Math.sin(this.breath) + this.talk.o * 0.35;
    this.chest.material.color.copy(this.chestNow).multiplyScalar(pu);
    this.chestCore.material.color.copy(this.chestNow);
  }
}
