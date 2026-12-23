// The living face: the shapes that were built into the model (blink, brows, smile, speech), two eyes that turn, and the
// table that translates a mood (FACES in body.js) into them. Everything is in model units and sits on the head.
import * as T from './vendor/three.module.min.js';
import { eyeMaterial, skin } from './light.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)),
  mix = (a, b, t) => a + (b - a) * t,
  ease = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };

export class Face {
  constructor(parts, info, head, iris) {
    this.parts = parts.filter((m) => m.morphTargetDictionary);
    this.info = info;
    this.eyes = info.eyes.map((e) => {
      const m = eyeMaterial(iris, e.iris),
        o = new T.Mesh(new T.SphereGeometry(1, 48, 32), m);
      o.scale.setScalar(e.r);
      o.position.set(...e.at);
      o.rotation.order = 'YXZ';
      o.renderOrder = 0;
      head.add(o);
      const quad = (p) => new T.Vector3(p[2] + p[0] * 0.55, p[3] + p[1] * 0.55, p[4]);
      return { ...e, o, u: m.userData.u, up: quad(e.up), low: quad(e.lo) };
    });
    this.tint = { uBlush: { value: 0 } };
  }
  set(name, v) {
    for (const m of this.parts) {
      const i = m.morphTargetDictionary[name];
      if (i !== undefined) m.morphTargetInfluences[i] = v;
    }
  }
  // v: the values of the springs; blink 0..1; wink: only the eye on the right side of the character closes
  paint(v, blink, wink, gx, gy, time) {
    const top = v.top,
      lid = top < 0.78 ? (0.78 - top) * 0.85 : -(top - 0.78) * 0.2,
      low = clamp((v.bot + 0.98) / 0.5, -0.25, 1);
    for (const e of this.eyes) {
      const s = e.side > 0 ? 'L' : 'R',
        w = wink && e.side < 0,
        shut = clamp(w ? 1 : v.shut, 0, 1),
        happy = w ? 0.9 : ease(0, 0.6, v.arc) * (v.shut > 0.05 ? 1 : 0),
        joy = shut * happy,
        b0 = clamp(lid + Math.abs(v.tilt) * 0.12, -0.14, 1),
        bl = b0 + (1 - b0) * clamp(Math.max(shut * (1 - happy), blink * (1 - joy)), 0, 1) * (joy > 0.5 ? 0 : 1);
      this.set('blink' + s, bl * (1 - joy));
      this.set('blinkH' + s, bl > 0 && joy < 0.02 ? 4 * bl * (1 - bl) : 0);
      this.set('joy' + s, joy);
      this.set('joyH' + s, 4 * joy * (1 - joy));
      this.set('low' + s, low * (1 - Math.max(shut, bl * 0.6)));
      const lo = this.set.bind(this);
      lo('browUp' + s, clamp(v.by + (e.side > 0 ? 0.8 : -0.35) * v.bd - (v.shut > 0.5 && v.arc < 0 ? 0.1 : 0), -1, 1.4));
      lo('browTurn' + s, clamp(v.br, -1.2, 1.3));
      const u = e.u,
        c = clamp(Math.max(bl, joy * 0.8), 0, 1);
      e.o.visible = joy < 0.97 && bl < 0.99; // behind a closed lid there is nothing to see, and nothing that can show through
      u.uUpQ.value.copy(e.up).lerp(e.low, c);
      u.uLoQ.value.copy(e.low);
      u.uLoQ.value.z += 0.3 * Math.max(0, low);
      u.uPupil.value = clamp(mix(0.42, v.pupil, 0.75), 0.24, 0.72);
      u.uTear.value = v.tear;
      u.uDizzy.value = v.dizzy > 0.5 ? 1 : 0;
      u.uStar.value = v.star;
      u.uTime.value = time;
      const rx = Math.asin(clamp(e.rest[0], -0.6, 0.6)) * 0.72,
        ry = Math.asin(clamp(e.rest[1], -0.6, 0.6));
      e.o.rotation.set(-(ry + gy * 0.3), rx + gx * 0.42, 0);
      e.o.updateMatrix();
      u.uTurn.value.setFromMatrix4(this.m || (this.m = new T.Matrix4()).identity());
      u.uTurn.value.setFromMatrix4(new T.Matrix4().makeRotationFromEuler(e.o.rotation));
    }
    const sm = v.ms > 0.3 ? (v.ms - 0.3) * 1.2 : 0,
      fr = v.ms < 0.3 ? (0.3 - v.ms) * 0.95 : 0,
      mo = clamp(v.mo, 0, 1.1),
      wob = v.mz * 0.16 * Math.sin(time * 9);
    this.set('open', 0.72 * mo + 0.28 * mo * mo);
    this.set('round', clamp(v.mr, 0, 1) * mix(0.75, 1, mo));
    this.set('wide', clamp((v.mw - 0.42) / 0.16, -0.9, 1.3));
    for (const [s, k] of [
      ['L', 1],
      ['R', -1],
    ]) {
      const a = sm - fr + v.mk * 0.5 * k + wob * k;
      this.set('smile' + s, clamp(a, 0, 1.25));
      this.set('frown' + s, clamp(-a, 0, 1.3));
    }
  }
}
export { skin };
