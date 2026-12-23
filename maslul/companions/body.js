// The body of a character: the 3D model, a face that is drawn live, glasses, helmet, jetpack and a skeleton moved by springs.
// Nothing here decides what to do. mind.js sets targets (this.want, this.hand, this.foot ...) and update() moves toward them.
import * as T from './vendor/three.module.min.js';
import { GLTFLoader } from './vendor/addons/loaders/GLTFLoader.js';
import { SURFACE } from './surface.js';

const V = (x, y, z) => new T.Vector3(x, y, z),
  Q = () => new T.Quaternion();
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)),
  mix = (a, b, t) => a + (b - a) * t;

export const LOOKS = {
  riki: {
    eye: { x: 0.108, y: 1.338, z: 0.2795, yaw: 0.36, hx: 0.057, hy: 0.066 },
    iris: '#6b3418',
    irisR: 0.74,
    lash: '#231a35',
    lashW: 0.11,
    brow: { x: 0.108, y: 1.407, z: 0.296, len: 0.036, r: 0.0072, yaw: 0.3, color: '#2a2342', arch: 0.008 },
    mouth: { y: 1.203, line: '#8c3b3a', inside: '#7a1f2c', tongue: '#f07f80', lip: 0 },
    skin: '#f2c0b1',
    cheeks: 1,
    chest: { y: 0.939, z: 0.292, r: 0.055, color: '#ffd89a' },
    jets: [
      [0.1, 0.5, -0.25],
      [-0.1, 0.5, -0.25],
    ],
    helmet: { y: 1.452, z: 0.06, r: 0.425, ringY: 1.128, ringZ: 0.07, ringR: 0.225, main: '#f0584c', dark: '#1d5560', style: 'band' },
    gloves: '#e8483f',
    suit: '#efe6d6',
  },
  gabai: {
    eye: { x: 0.097, y: 1.385, z: 0.3265, yaw: 0.3, hx: 0.044, hy: 0.048 },
    iris: '#3b2115',
    irisR: 0.72,
    lash: '#16110f',
    lashW: 0.1,
    brow: { x: 0.1, y: 1.476, z: 0.338, len: 0.046, r: 0.0128, yaw: 0.28, color: '#14110f', arch: 0.009 },
    mouth: { y: 1.158, line: '#4a201c', inside: '#5c1a20', tongue: '#d8706c', lip: 1 },
    skin: '#df9f82',
    cheeks: 0,
    glasses: { x: 0.1, y: 1.38, z: 0.392, r: 0.083, ear: [0.262, 1.39, 0.1] },
    chest: { y: 0.913, z: 0.396, r: 0.05, color: '#ffe7a6' },
    jets: [
      [0.12, 0.44, -0.27],
      [-0.12, 0.44, -0.27],
    ],
    helmet: { y: 1.43, z: 0.08, r: 0.42, ringY: 1.062, ringZ: 0.115, ringR: 0.27, main: '#eee9dd', dark: '#5f7a34', style: 'bubble' },
    gloves: '#e8e3d8',
    suit: '#ebe6da',
  },
};

// ---------- expressions: every number is a target for a spring ----------
// top/bot: lid heights (1.3 = out of sight), tilt: + angry - sad, shut: 0..1, arc: shape of the closed lid (+ happy, - asleep)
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

// ---------- shaders added to the standard material, so the face keeps the light of the scene ----------
const EYE_HEAD = `
uniform vec2 uGaze; uniform vec3 uIris,uSkin,uLash; uniform float uTop,uBot,uTilt,uShut,uArc,uPupil,uIR,uAsp,uSide,uLW,uTear,uDizzy,uStar,uTime; varying vec3 vP;
float star5(vec2 p,float r){ p.x=abs(p.x); float a=atan(p.x,p.y),s=6.2831853/5.; a=mod(a+s*.5,s)-s*.5; vec2 q=length(p)*vec2(cos(a),abs(sin(a))); vec2 a1=vec2(r,0.),b1=r*.48*vec2(cos(s*.5),sin(s*.5)); vec2 e=b1-a1,w=q-a1; vec2 d=w-e*clamp(dot(w,e)/dot(e,e),0.,1.); return length(d)*sign(e.x*w.y-e.y*w.x)*-1.; }
float eyeIn; vec3 eyeGlow;`;
const EYE_COLOR = `
 if(vP.z<0.) discard; vec2 p=vP.xy; float d=length(p); if(d>.985) discard; float x=p.x*uSide, w=max(fwidth(p.y),.004), k=1.-x*x;
 float shutY=-.16+uArc*(.62*k-.28), yU=mix(uTop+uTilt*x+.1*k,shutY,uShut), yL=mix(uBot-.12*x*uTilt+.1*(1.-k),shutY-.02,uShut);
 eyeIn=smoothstep(yU+w,yU-w,p.y)*smoothstep(yL-w,yL+w,p.y);
 vec3 c=mix(vec3(.8,.82,.88),vec3(.985,.985,.98),smoothstep(-.05,.75,yU-p.y)); vec2 q=vec2(p.x,p.y*uAsp)-uGaze; float r=length(q)/uIR;
 vec3 ir=mix(uIris*.42,uIris*1.75+vec3(.05,.03,.01),smoothstep(.45,-.75,q.y/uIR)); ir*=mix(1.,.45,smoothstep(.8,.98,r)); ir=mix(ir,vec3(.025,.018,.022),smoothstep(uPupil+.05,uPupil-.03,r));
 float ang=atan(q.y,q.x), sp=sin(ang+r*11.-uTime*7.); vec3 dz=mix(vec3(.97),uIris*.5,smoothstep(-.15,.15,sp)); float irisMask=smoothstep(1.02,.96,r); c=mix(c,mix(ir,dz,uDizzy),irisMask*(uDizzy>.5?smoothstep(1.25,1.2,r):1.));
 float wob=uTear*.05*sin(uTime*5.); vec2 h1=q-uIR*vec2(-.3,.36+wob), h2=q-uIR*vec2(.34,-.34-wob); float hl=smoothstep(uIR*(.27+.1*uTear)+w,uIR*(.27+.1*uTear)-w,length(h1))+.85*smoothstep(uIR*(.12+.12*uTear)+w,uIR*(.12+.12*uTear)-w,length(h2));
 hl*=1.-uDizzy; if(uStar>.02){ float s=star5(q,uIR*.78*uStar); c=mix(c,vec3(1.,.86,.36),smoothstep(w,-w,s)*uStar); hl*=1.-.55*uStar; }
 float water=uTear*smoothstep(yL+.5,yL+.1,p.y); c=mix(c,vec3(.72,.87,1.),water*.55); eyeGlow=vec3(min(hl,1.)*.75+water*.12)*eyeIn;
 vec3 lid=uSkin*mix(1.,.86,smoothstep(.16,0.,p.y-yU)*step(yU,p.y)); lid*=mix(1.,.93,smoothstep(.34,.3,abs(p.y-yU-.42))*step(p.y,.95));
 c=mix(lid,c,eyeIn); float th=uLW*(1.+.5*smoothstep(-.2,.9,x)); float ll=smoothstep(th+w,th-w,abs(p.y-yU-th*.4))*step(-1.05,yU); ll=max(ll,smoothstep(1.-uLW*1.15-w,1.-uLW*1.15+w,d)*smoothstep(-.1,.35,p.y)*step(p.y,yU+th)); c=mix(c,uLash,ll*(1.-smoothstep(1.02,1.12,abs(x))));
 c=mix(c,uLash,.32*(1.-uShut)*max(smoothstep(.05,.0,abs(p.y-yL))*step(-.98,yL),smoothstep(.9,.97,d)*smoothstep(0.,-.4,p.y))); eyeGlow*=1.-ll;
 diffuseColor=vec4(pow(c,vec3(2.2)),1.);`;
const MOUTH_HEAD = `
uniform float mw,mo,ms,mk,mr,mz,uTeeth,uBlush,uCheek,uLip,uTime; uniform vec3 uLine,uIn,uTongue; varying vec2 vF;
float cap(vec2 p,vec2 a,vec2 b,float r){vec2 q=p-a,e=b-a;return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.))-r;}`;
// vF is in tenths of a model unit, measured from the middle of the mouth
const MOUTH_COLOR = `
 vec2 p=vF; float w=mw*(1.-.45*mr*smoothstep(0.,.3,mo))*(1.+.12*ms), px=max(fwidth(p.x),.003); float t=clamp(p.x/w,-1.,1.);
 float yc=ms*(.26*t*t-.12)*(1.-.35*mo)+mk*.13*t+mz*.04*sin(t*6.+uTime*1.5)*(1.-.5*t*t); float e=sqrt(max(0.,1.-t*t)), H=mo*mix(.42,.62,mr); float prof=mix(e,mix(e*e,e,.35),clamp(ms,0.,1.)*(1.-mr));
 float up=yc+H*prof*mix(.18,.5,mr), lo=yc-H*prof*mix(.82,.5,mr); float ln=.028+.012*uLip; float dy=max(p.y-up,lo-p.y), dx=abs(p.x)-w; float slope=1.+abs(ms*.5*t+mk*.13)/w*.5; float dist=dx>0.?length(vec2(dx,max(dy,0.))):dy/slope;
 float ry=max(H*.5,.02); vec2 eq=vec2(p.x/w,(p.y-yc)/ry); float ek=max(length(eq),.001), dE=ek*(ek-1.)/length(eq/vec2(w,ry)); dist=mix(dist,dE,mr*smoothstep(.06,.18,H));
 float inside=smoothstep(px,-px,dist)*step(.012,H), line=smoothstep(ln+px,ln-px,dist); vec3 c=uIn; float yy=(p.y-lo)/max(.001,up-lo);
 c=mix(c,uTongue,smoothstep(.06,-.02,length(vec2(p.x*.75,p.y-lo+.02))-min(H*.42,w*.5))); float tb=mix(.16,.34,uTeeth); c=mix(c,vec3(.98,.97,.95),smoothstep(1.-tb-.03,1.-tb+.03,yy)*smoothstep(.1,.22,H)*(1.-.85*mr)*step(.12,uTeeth));
 vec3 lc=mix(uLine,uLine,0.); float a=max(inside,line); c=mix(lc,c,inside);
 float lw=ln+.05*smoothstep(.1,-.02,p.y-lo)*(1.-.75*t*t)+.012; float lip=uLip*smoothstep(lw+px,lw-px,dist); vec3 lipC=mix(vec3(.5,.27,.23),vec3(.7,.42,.36),smoothstep(ln*.6,lw,dist)); c=mix(lipC,c,a); a=max(a,lip);
 float ck=uCheek*uBlush*(exp(-dot((vec2(abs(p.x)-1.42,p.y-.52))*vec2(2.1,3.),(vec2(abs(p.x)-1.42,p.y-.52))*vec2(2.1,3.)))); vec2 fp=vec2(abs(p.x)-1.32,p.y-.66); float fr=uCheek*.5*(smoothstep(.034,.016,length(fp))+smoothstep(.034,.016,length(fp-vec2(.17,.07)))+smoothstep(.034,.016,length(fp-vec2(.09,-.11))));
 float a2=max(ck*.62,fr*.75); vec3 c2=mix(vec3(.96,.45,.42),vec3(.72,.38,.3),step(ck*.62,fr*.75)); c=mix(c2,c,a); a=a+(1.-a)*a2; if(a<.004) discard;
 diffuseColor=vec4(pow(c,vec3(2.2)),a);`;

function patch(mat, uniforms, head, color, extra) {
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\n' + extra.vh)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + extra.vb);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + head).replace('#include <map_fragment>', color);
    if (extra.f) s.fragmentShader = extra.f(s.fragmentShader);
  };
  return mat;
}
const U = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { value: v }]));
const raw = (h) => new T.Color().setStyle(h, T.LinearSRGBColorSpace); // the shaders mix in display colours and convert once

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
function tortoise() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = '#3a1a0d';
  x.fillRect(0, 0, 256, 64);
  for (let i = 0; i < 46; i++) {
    const a = (i * 97) % 256,
      b = (i * 41) % 64,
      r = 5 + ((i * 13) % 13);
    const g = x.createRadialGradient(a, b, 0, a, b, r);
    const k = i % 3;
    g.addColorStop(0, k ? 'rgba(190,92,30,.75)' : 'rgba(18,8,5,.9)');
    g.addColorStop(1, 'rgba(60,26,12,0)');
    x.fillStyle = g;
    x.fillRect(a - r, b - r, 2 * r, 2 * r);
  }
  const t = new T.CanvasTexture(c);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.colorSpace = T.SRGBColorSpace;
  return t;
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
    .then((b) => new Promise((ok, no) => new GLTFLoader().parse(b, '', ok, no)))
    .finally(() => {
      try {
        self.createImageBitmap = keep;
      } catch {}
    });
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
    const L = (this.look = LOOKS[name]);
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
    gltf.scene.traverse((o) => {
      if (o.isMesh) {
        o.frustumCulled = false;
        const m = o.material;
        m.metalness = 0;
        m.metalnessMap = null;
        m.roughness = Math.max(0.62, m.roughness * 0.9);
        m.envMapIntensity = 0.9;
        this.skin = o;
      }
    });
    this.headG = this.attach('Head');
    this.neckG = this.attach('Spine');
    this.model.position.y = -this.mid;
    this.time = Math.random() * 100;
    this.makeFace(L);
    if (L.glasses) this.makeGlasses(L.glasses);
    this.makeHelmet(L.helmet);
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
    const h = (this.rest = V(this.b.LeftArm.rp.x + 0.125, 0.665, 0.2));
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
    this.chestTint = new T.Color(L.chest.color);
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

  makeFace(L) {
    const E = L.eye,
      S = SURFACE[this.name];
    this.eyes = [];
    for (const s of [1, -1]) {
      const u = U({
        uGaze: new T.Vector2(),
        uIris: raw(L.iris),
        uSkin: raw(L.skin),
        uLash: raw(L.lash),
        uTop: 1,
        uBot: -1.25,
        uTilt: 0,
        uShut: 0,
        uArc: 0,
        uPupil: 0.5,
        uIR: L.eye.hx ? L.irisR : 0.6,
        uAsp: E.hy / E.hx,
        uSide: s,
        uLW: L.lashW,
        uTear: 0,
        uDizzy: 0,
        uStar: 0,
        uTime: 0,
      });
      const m = patch(new T.MeshPhysicalMaterial({ roughness: 0.5, envMapIntensity: 0.7 }), u, EYE_HEAD, EYE_COLOR, {
        vh: 'varying vec3 vP;',
        vb: 'vP=position;',
        f: (f) =>
          f
            .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.62,.14,eyeIn);')
            .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=eyeGlow;'),
      });
      const e = new T.Mesh(new T.SphereGeometry(1, 40, 28), m);
      e.scale.set(E.hx, E.hy, 0.021);
      e.position.set(s * E.x, E.y, E.z + 0.003);
      e.rotation.y = s * E.yaw;
      e.rotation.x = -0.04;
      this.headG.add(e);
      this.eyes.push({ s, u, e });
      if (L.cheeks) {
        const g = new T.Group();
        for (const [a, l] of [
          [-0.5, 0.02],
          [-0.95, 0.017],
        ]) {
          const c = new T.Mesh(new T.ConeGeometry(0.0042, l, 6), new T.MeshStandardMaterial({ color: L.lash, roughness: 0.6 }));
          c.position.set(s * 0.006, l * 0.35, 0);
          c.geometry.translate(0, l * 0.3, 0);
          c.rotation.z = s * a;
          g.add(c);
        }
        e.userData.lash = g;
        g.position.set(s * (E.x + E.hx * 0.8), E.y + E.hy * 0.5, E.z - 0.012);
        this.headG.add(g);
      }
    }
    const B = L.brow;
    this.brows = [];
    for (const s of [1, -1]) {
      const g = new T.CapsuleGeometry(B.r, B.len * 2 - B.r * 2, 6, 12, 14);
      g.rotateZ(Math.PI / 2);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i) / B.len;
        p.setY(i, p.getY(i) * (1.05 - (0.4 * (x * s + 1)) / 2) + B.arch * (1 - x * x));
        p.setZ(i, p.getZ(i) * 0.55 - 0.012 * x * x);
      }
      g.computeVertexNormals();
      const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: B.color, roughness: 0.7 }));
      m.rotation.order = 'YZX';
      m.rotation.y = s * B.yaw;
      m.position.set(s * B.x, B.y, B.z);
      this.headG.add(m);
      this.brows.push({ s, m });
    }
    // the mouth and the cheeks: a sheet laid on the measured surface of the face
    const w = S.nx + 1,
      z = S.z.slice(),
      g = new T.PlaneGeometry(S.hx * 2, S.hy * 2, S.nx, S.ny),
      p = g.attributes.position,
      f = new Float32Array(p.count * 2),
      mid = S.nx / 2;
    for (let j = 0; j <= S.ny; j++) {
      const row = z.slice(j * w, j * w + w);
      for (let o = 0; o <= mid; o++) {
        const a = row[mid - o],
          b = row[mid + o];
        let v = Math.min(a ?? -1, b ?? -1);
        if (o) {
          const q = z[j * w + mid - o + 1];
          if (v < q - 0.03) v = Math.max(a ?? -1, b ?? -1);
          if (Math.abs(v - q) > 0.03) v = q - 0.012;
        }
        z[j * w + mid - o] = z[j * w + mid + o] = v;
      }
    }
    for (let j = 1; j <= S.ny; j++) for (let i = 0; i < w; i++) if (z[j * w + i] < z[(j - 1) * w + i] - 0.03) z[j * w + i] = z[(j - 1) * w + i] - 0.006;
    for (let i = 0; i < p.count; i++) {
      p.setZ(i, z[i] + 0.0035);
      f[2 * i] = p.getX(i) * 10;
      f[2 * i + 1] = (p.getY(i) + S.cy - L.mouth.y) * 10;
    }
    g.setAttribute('face', new T.BufferAttribute(f, 2));
    g.computeVertexNormals();
    this.mouthU = U({
      mw: 0.4,
      mo: 0,
      ms: 0.3,
      mk: 0,
      mr: 0,
      mz: 0,
      uTeeth: 0.4,
      uBlush: 0.3,
      uCheek: L.cheeks,
      uLip: L.mouth.lip,
      uTime: 0,
      uLine: raw(L.mouth.line),
      uIn: raw(L.mouth.inside),
      uTongue: raw(L.mouth.tongue),
    });
    const m = new T.Mesh(
      g,
      patch(
        new T.MeshStandardMaterial({
          roughness: 0.6,
          transparent: true,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2,
        }),
        this.mouthU,
        MOUTH_HEAD,
        MOUTH_COLOR,
        { vh: 'attribute vec2 face; varying vec2 vF;', vb: 'vF=face;' },
      ),
    );
    m.position.y = S.cy;
    m.renderOrder = 1;
    this.headG.add(m);
  }
  makeGlasses(G) {
    const g = (this.glasses = new T.Group()),
      tex = tortoise(),
      M = new T.MeshPhysicalMaterial({ map: tex, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 1.1 });
    this.glint = [];
    const ring = (s) => {
      const c = [];
      for (let i = 0; i < 44; i++) {
        const a = (i / 44) * 2 * Math.PI,
          n = 2.25,
          x = Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** (2 / n),
          y = Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** (2 / n);
        c.push(V(x * G.r * 1.06 * (1 + 0.05 * y), y * G.r * 0.98, 0));
      }
      return new T.CatmullRomCurve3(c, true);
    };
    for (const s of [1, -1]) {
      const o = new T.Group();
      o.position.set(s * G.x, G.y, G.z - 0.006);
      o.rotation.y = s * 0.15;
      const t = new T.Mesh(new T.TubeGeometry(ring(s), 72, 0.0112, 10, true), M);
      t.scale.z = 1.15;
      o.add(t);
      const sh = new T.Shape(
        ring(s)
          .getPoints(40)
          .map((p) => new T.Vector2(p.x, p.y)),
      );
      const u = { uG: { value: -2 } };
      const lens = new T.Mesh(
        new T.ShapeGeometry(sh),
        new T.MeshPhysicalMaterial({ color: '#dff0ff', transparent: true, opacity: 0.1, roughness: 0.03, envMapIntensity: 1.6, depthWrite: false }),
      );
      lens.material.onBeforeCompile = (q) => {
        Object.assign(q.uniforms, u);
        q.vertexShader = q.vertexShader
          .replace('#include <common>', '#include <common>\nvarying vec2 vL;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvL=position.xy;');
        q.fragmentShader = q.fragmentShader
          .replace('#include <common>', '#include <common>\nvarying vec2 vL; uniform float uG;')
          .replace(
            '#include <opaque_fragment>',
            `#include <opaque_fragment>\n float gl=(vL.x+vL.y*.7)/${G.r.toFixed(3)}; float bb=smoothstep(.34,.26,abs(gl-uG))+.7*smoothstep(.12,.07,abs(gl-uG-.62)); gl_FragColor.rgb+=vec3(bb*.85); gl_FragColor.a=max(gl_FragColor.a,bb*.8);`,
          );
      };
      lens.renderOrder = 3;
      o.add(lens);
      this.glint.push(u.uG);
      g.add(o);
      const a = V(s * (G.x + G.r * 1.03), G.y + 0.022, G.z - 0.02),
        e = V(s * G.ear[0], G.ear[1] + 0.012, G.ear[2]);
      const len = a.distanceTo(e),
        arm = new T.Mesh(new T.BoxGeometry(0.012, 0.022, len), M);
      arm.position.copy(a).add(e).multiplyScalar(0.5);
      arm.lookAt(0, 0, 0);
      arm.quaternion.setFromUnitVectors(V(0, 0, 1), a.clone().sub(e).normalize());
      g.add(arm);
    }
    const br = new T.CatmullRomCurve3([
      V(-0.02, G.y + 0.018, G.z),
      V(-0.009, G.y + 0.032, G.z + 0.006),
      V(0.009, G.y + 0.032, G.z + 0.006),
      V(0.02, G.y + 0.018, G.z),
    ]);
    g.add(new T.Mesh(new T.TubeGeometry(br, 16, 0.0095, 8), M));
    this.headG.add(g);
    this.glassSlip = new Spring(0, 60, 0.7);
    this.glintT = 9;
  }
  makeHelmet(H) {
    const g = (this.helm = new T.Group()),
      main = new T.MeshPhysicalMaterial({ color: H.main, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.3 }),
      dark = new T.MeshStandardMaterial({ color: H.dark, roughness: 0.5 }),
      metal = new T.MeshStandardMaterial({ color: '#c9ccd2', roughness: 0.3, metalness: 0.4 });
    const cut = Math.acos(clamp((H.ringY + 0.035 - H.y) / H.r, -1, 1));
    const u = { uC: { value: new T.Color('#e9f6ff') } };
    const glass = new T.MeshPhysicalMaterial({
      color: '#cfe8ff',
      transparent: true,
      opacity: 0.08,
      roughness: 0.04,
      envMapIntensity: 1.5,
      depthWrite: false,
      side: T.FrontSide,
    });
    glass.onBeforeCompile = (q) => {
      q.fragmentShader = q.fragmentShader.replace(
        '#include <opaque_fragment>',
        `#include <opaque_fragment>\n float fz=1.-abs(dot(normalize(vViewPosition),normal)); float fr=pow(fz,3.2); vec3 nn=normal; float arcs=smoothstep(.05,.0,abs(length(nn.xy-vec2(-.38,.42))-.34))*smoothstep(.1,.5,nn.y)*smoothstep(.05,-.35,nn.x)*.6; float dot1=smoothstep(.1,.05,length((nn.xy-vec2(-.42,.6))*vec2(1.,1.5))); gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.93,.975,1.),clamp(fr*.8+arcs+dot1*.7,0.,1.)); gl_FragColor.a=clamp(.05+fr*.62+arcs*.75+dot1*.8,0.,.92);`,
      );
    };
    const dome = new T.Mesh(new T.SphereGeometry(H.r, 56, 40, 0, Math.PI * 2, 0, cut), glass);
    dome.position.set(0, H.y, H.z);
    dome.renderOrder = 4;
    g.add(dome);
    const br = H.r * Math.sin(cut),
      prof = [
        [H.ringR, -0.03],
        [H.ringR + 0.03, -0.036],
        [br + 0.012, 0.012],
        [br + 0.02, 0.034],
        [br + 0.008, 0.052],
        [br - 0.012, 0.05],
        [br - 0.014, 0.02],
        [H.ringR - 0.012, -0.024],
      ].map((a) => new T.Vector2(a[0], a[1]));
    const col = new T.Mesh(new T.LatheGeometry(prof, 56), H.style === 'band' ? main : dark);
    col.position.set(0, H.ringY, mix(H.ringZ, H.z, 0.7));
    g.add(col);
    const rim = new T.Mesh(new T.TorusGeometry(br + 0.014, 0.013, 10, 56), H.style === 'band' ? dark : main);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0, H.ringY + 0.036, H.z);
    g.add(rim);
    if (H.style === 'band') {
      const band = new T.Mesh(new T.TorusGeometry(H.r + 0.006, 0.026, 12, 60, Math.PI * 1.06), main);
      band.rotation.z = -Math.PI * 0.03;
      band.scale.z = 1.5;
      band.position.set(0, H.y, H.z - 0.035);
      g.add(band);
      for (const s of [1, -1]) {
        const c = new T.Mesh(new T.CylinderGeometry(0.082, 0.09, 0.055, 28), main),
          d = new T.Mesh(new T.CylinderGeometry(0.052, 0.056, 0.03, 28), dark);
        c.rotation.z = d.rotation.z = (-s * Math.PI) / 2;
        c.position.set(s * (H.r + 0.018), H.y - 0.03, H.z - 0.035);
        d.position.set(s * (H.r + 0.052), H.y - 0.03, H.z - 0.035);
        g.add(c, d);
      }
      const st = new T.Mesh(new T.CylinderGeometry(0.008, 0.011, 0.13, 10), metal);
      st.position.set(H.r + 0.045, H.y + 0.1, H.z - 0.035);
      st.rotation.z = -0.2;
      g.add(st);
      this.knob = new T.Mesh(
        new T.SphereGeometry(0.024, 18, 14),
        new T.MeshStandardMaterial({ color: '#ffd166', emissive: '#ffb020', emissiveIntensity: 0.7, roughness: 0.35 }),
      );
      this.knob.position.set(H.r + 0.058, H.y + 0.172, H.z - 0.035);
      g.add(this.knob);
    } else {
      for (const s of [1, -1]) {
        const c = new T.Mesh(new T.CylinderGeometry(0.05, 0.056, 0.035, 26), main),
          d = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 0.02, 20), dark);
        c.rotation.z = d.rotation.z = (-s * Math.PI) / 2;
        c.position.set(s * (H.r + 0.004), H.y - 0.05, H.z - 0.03);
        d.position.set(s * (H.r + 0.026), H.y - 0.05, H.z - 0.03);
        g.add(c, d);
      }
      const lamp = new T.Mesh(new T.BoxGeometry(0.075, 0.045, 0.05), main);
      lamp.position.set(0.2, H.y + H.r * 0.9, H.z + 0.06);
      lamp.rotation.z = -0.5;
      lamp.rotation.x = 0.2;
      const lens = new T.Mesh(
        new T.CylinderGeometry(0.016, 0.016, 0.01, 18),
        new T.MeshStandardMaterial({ color: '#fff3c4', emissive: '#ffe9a0', emissiveIntensity: 1 }),
      );
      lens.rotation.x = Math.PI / 2;
      lens.position.z = 0.027;
      lamp.add(lens);
      g.add(lamp);
    }
    g.visible = false;
    this.neckG.add(g);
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
        new T.CircleGeometry(c.r * 2.1, 28),
        new T.MeshBasicMaterial({ map: glow(), color: c.color, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false }),
      ));
    s.position.set(0, c.y, c.z + 0.012);
    s.renderOrder = 1;
    this.neckG.add(s);
    const d = (this.chestCore = new T.Mesh(
      new T.CircleGeometry(c.r * 0.62, 28),
      new T.MeshBasicMaterial({ color: c.color, transparent: true, opacity: 0.85, toneMapped: false }),
    ));
    d.position.set(0, c.y, c.z + 0.006);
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
          o.t.set(m * h[0], h[1], h[2]);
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
          o.t.set(m * f[0], f[1], f[2]);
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
      this.blink = 0.13;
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
  paint(dt) {
    const f = this.face,
      L = this.look,
      E = L.eye;
    const bl = this.blink > 0 ? Math.sin(Math.PI * clamp(1 - this.blink / 0.13, 0, 1)) : 0;
    const wink = this.want === 'wink';
    for (const e of this.eyes) {
      const u = e.u,
        v = (k) => f[k].x;
      u.uTop.value = v('top');
      u.uBot.value = v('bot');
      u.uTilt.value = v('tilt');
      u.uShut.value = clamp(Math.max(v('shut'), bl, wink && e.s < 0 ? 1 : 0), 0, 1);
      u.uArc.value = wink && e.s < 0 ? 0.9 : v('shut') > 0.3 ? v('arc') : mix(-0.4, v('arc'), v('shut'));
      u.uPupil.value = v('pupil');
      u.uTear.value = v('tear');
      u.uDizzy.value = v('dizzy') > 0.5 ? 1 : 0;
      u.uStar.value = v('star');
      u.uTime.value = this.time;
      u.uGaze.value.set(this.gaze.x.x * 0.36 - e.s * 0.03, this.gaze.y.x * 0.4);
      const g = e.e.userData.lash;
      if (g) {
        const y = clamp(mix(u.uTop.value + u.uTilt.value * 0.8, -0.16 - 0.1 * u.uArc.value, u.uShut.value), -0.5, 0.55);
        g.position.y = E.y + E.hy * y;
        g.position.x = e.s * (E.x + E.hx * Math.sqrt(1 - y * y) * 0.93);
        g.rotation.z = e.s * (y - 0.5) * 0.9;
      }
    }
    for (const b of this.brows) {
      const B = L.brow;
      b.m.position.y = B.y + 0.028 * f.by.x + 0.016 * f.bd.x * (b.s > 0 ? 1 : -0.55) - 0.012 * Math.abs(f.br.x);
      b.m.position.x = b.s * (B.x - 0.012 * Math.max(0, f.br.x));
      b.m.rotation.z = b.s * 0.36 * f.br.x + (b.s > 0 ? 0.12 : 0.04) * f.bd.x;
    }
    const M = this.mouthU;
    for (const k of ['mw', 'mo', 'ms', 'mk', 'mr', 'mz']) M[k].value = f[k].x;
    M.mo.value = Math.max(0, f.mo.x);
    M.mw.value = Math.max(0.06, f.mw.x);
    M.uTeeth.value = f.teeth.x;
    M.uBlush.value = Math.max(0, f.blush.x);
    M.uTime.value = this.time;
    if (this.glasses) {
      this.glintT += dt;
      const g = this.glintT < 0.75 ? mix(-2.4, 2.6, this.glintT / 0.75) : -9;
      for (const u of this.glint) u.value = g;
      const s = this.glassSlip.x;
      this.glasses.position.set(0, -0.035 * s, 0.018 * s);
      this.glasses.rotation.x = 0.05 * s;
    }
    const h = this.helmS.x;
    this.helm.visible = h > 0.02;
    if (this.helm.visible) {
      const y = (1 - clamp(h, 0, 1.2)) * 0.55;
      this.helm.position.y = Math.max(-0.02, y);
      const s = mix(0.7, 1, clamp(h, 0, 1));
      this.helm.scale.setScalar(s);
      this.helm.position.z = 0;
    }
    const j = clamp(this.jetS.x, 0, 1.4);
    for (const g of this.flames) {
      g.visible = j > 0.04;
      const r = 0.82 + 0.3 * Math.random();
      g.scale.set(0.75 + 0.25 * j, j * r * 1.05, 0.75 + 0.25 * j);
    }
    this.chestNow.lerp(this.chestTint, 1 - Math.exp(-dt * 4));
    const pu = 0.5 + 0.14 * Math.sin(this.breath) + this.talk.o * 0.35;
    this.chest.material.color.copy(this.chestNow).multiplyScalar(pu);
    this.chestCore.material.color.copy(this.chestNow);
  }
}
