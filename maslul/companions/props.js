// Things they hold: a book, a mug, a telescope and a paper plane. Each is a small model that follows the hands.
import * as T from './vendor/three.module.min.js';
import { rnd, chance, clamp, any } from './stage.js';
const M = (color, o) => new T.MeshPhysicalMaterial({ color, roughness: 0.55, clearcoat: 0.3, ...o }),
  box = (w, h, d, m, x = 0, y = 0, z = 0) => {
    const q = new T.Mesh(new T.BoxGeometry(w, h, d), m);
    q.position.set(x, y, z);
    return q;
  };
const MAKE = {
  book(g, who) {
    const c = M(who === 'riki' ? '#24425c' : '#5b2a2d', { roughness: 0.85, clearcoat: 0.05 }),
      p = M('#fbf6e8', { clearcoat: 0, roughness: 0.9 });
    for (const s of [1, -1]) {
      const h = new T.Group();
      h.add(box(0.2, 0.27, 0.016, c, s * 0.1, 0, 0.012), box(0.186, 0.25, 0.022, p, s * 0.096, 0, -0.008));
      h.rotation.y = s * 0.32;
      g.add(h);
    }
    // a thin line stamped on the cover
    const k = new T.Group(),
      l = M('#c9a86a', { metalness: 0.7, roughness: 0.4 });
    k.add(
      box(0.15, 0.0025, 0.002, l, 0, 0.1),
      box(0.15, 0.0025, 0.002, l, 0, -0.1),
      box(0.0025, 0.2, 0.002, l, 0.075),
      box(0.0025, 0.2, 0.002, l, -0.075),
      box(0.07, 0.004, 0.002, l, 0, 0.04),
      box(0.045, 0.004, 0.002, l, 0, 0.022),
    );
    k.position.set(0.1, 0, 0.0535);
    k.rotation.y = 0.32;
    g.add(k);
  },
  mug(g, who) {
    const c = M(who === 'riki' ? '#d98b80' : '#eceae4'),
      b = new T.Mesh(new T.CylinderGeometry(0.062, 0.054, 0.12, 26), c),
      i = new T.Mesh(new T.CylinderGeometry(0.054, 0.054, 0.004, 24), M(who === 'riki' ? '#6b3f2a' : '#2c1a12')),
      h = new T.Mesh(new T.TorusGeometry(0.036, 0.011, 10, 24, Math.PI * 1.2), c);
    i.position.y = 0.0595;
    h.position.set(-0.066, 0, 0);
    h.rotation.z = Math.PI * 0.9;
    g.add(b, i, h);
  },
  scope(g, who) {
    const a = M('#a9afb7', { metalness: 0.85, roughness: 0.32 }),
      d = M('#20252c');
    for (const [r0, r1, l, y, m] of [
      [0.034, 0.03, 0.12, 0, a],
      [0.042, 0.036, 0.14, 0.125, d],
      [0.054, 0.046, 0.15, 0.265, a],
      [0.062, 0.058, 0.03, 0.35, d],
    ]) {
      const c = new T.Mesh(new T.CylinderGeometry(r0, r1, l, 22), m);
      c.position.y = y;
      g.add(c);
    }
  },
  // the cover of the notebook faces the visitor, the page faces her
  pad(g) {
    const c = M('#d98b80', { roughness: 0.8, clearcoat: 0.05 }),
      p = M('#fbf6e8', { clearcoat: 0, roughness: 0.9 }),
      y = M('#f0d9a6'),
      s = new T.Shape();
    g.add(box(0.2, 0.25, 0.012, c, 0, 0, 0.012), box(0.186, 0.236, 0.016, p, 0, 0, 0));
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 0.021 : 0.05,
        t = Math.PI / 2 + (i * Math.PI) / 5;
      s[i ? 'lineTo' : 'moveTo'](Math.cos(t) * r, Math.sin(t) * r);
    }
    const k = new T.Mesh(new T.ExtrudeGeometry(s, { depth: 0.006, bevelEnabled: false }), y);
    k.position.z = 0.018;
    g.add(k);
    for (let i = -2; i < 3; i++) {
      const r = new T.Mesh(new T.TorusGeometry(0.014, 0.0035, 6, 14), M('#dfe6ee', { metalness: 0.6 }));
      r.position.set(i * 0.036, 0.126, 0.004);
      r.rotation.y = Math.PI / 2;
      g.add(r);
    }
  },
  pencil(g) {
    const b = new T.Mesh(new T.CylinderGeometry(0.011, 0.011, 0.15, 6), M('#d9b26a')),
      t = new T.Mesh(new T.ConeGeometry(0.011, 0.03, 6), M('#4a3524')),
      e = new T.Mesh(new T.CylinderGeometry(0.0115, 0.0115, 0.022, 10), M('#ef6f6c'));
    t.rotation.x = Math.PI;
    t.position.y = -0.09;
    e.position.y = 0.085;
    g.add(b, t, e);
  },
  plane(g) {
    const q = new T.BufferGeometry(),
      v = [
        0, 0, 0.2, -0.13, 0.035, -0.15, -0.018, 0.03, -0.15, 0, 0, 0.2, 0.13, 0.035, -0.15, 0.018, 0.03, -0.15, 0, 0, 0.2, -0.018, 0.03, -0.15, 0, -0.06, -0.14,
        0, 0, 0.2, 0.018, 0.03, -0.15, 0, -0.06, -0.14,
      ];
    q.setAttribute('position', new T.Float32BufferAttribute(v, 3));
    q.computeVertexNormals();
    g.add(new T.Mesh(q, new T.MeshStandardMaterial({ color: '#ffffff', side: T.DoubleSide, roughness: 0.8, flatShading: true })));
  },
};
export class Prop {
  constructor(a, kind) {
    this.a = a;
    this.kind = kind;
    this.st = a.st;
    const g = (this.g = new T.Group());
    MAKE[kind](g, a.name);
    g.scale.setScalar(0.001);
    this.k = 0;
    this.kT = 1;
    this.v = new T.Vector3();
    this.w = new T.Vector3();
    this.st.scene.add(g);
    this.st.props.add(this);
    this.free = null;
    this.t = 0;
  }
  tick(dt) {
    const a = this.a,
      g = this.g,
      b = a.body.b;
    this.t += dt;
    this.k += (this.kT - this.k) * (1 - Math.exp(-dt * 11));
    g.scale.setScalar(Math.max(0.001, this.k * a.s));
    if (this.kT === 0 && this.k < 0.03) {
      this.st.scene.remove(g);
      g.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      this.st.props.delete(this);
      return;
    }
    if (this.free) {
      this.free(dt);
      return;
    }
    const R = b.RightHand.o.getWorldPosition(this.v),
      S = a.s;
    if (this.kind === 'book') {
      const L = b.LeftHand.o.getWorldPosition(this.w);
      g.position.copy(R).add(L).multiplyScalar(0.5);
      g.position.y += 0.07 * S;
      g.position.z += 0.175 * S;
      g.rotation.set(-0.55, a.body.yaw.x * 0.8, 0);
    } else if (this.kind === 'pad') {
      const L = b.LeftHand.o.getWorldPosition(this.w);
      g.position.copy(L);
      g.position.x -= 0.05 * S;
      g.position.y += 0.06 * S;
      g.position.z += 0.07 * S;
      g.rotation.set(-0.6, a.body.yaw.x * 0.8 + 0.12, 0.06);
    } else if (this.kind === 'pencil') {
      g.position.copy(R);
      g.position.y += 0.055 * S;
      g.position.z += 0.06 * S;
      g.rotation.set(0.35, 0, 0.5);
    } else if (this.kind === 'mug') {
      g.position.copy(R);
      g.position.y += 0.03 * S;
      g.position.z += 0.075 * S;
      g.rotation.set(this.tip || 0, 0.4, 0);
      if (chance(dt * 2.4)) {
        const p = a.screen(g.position);
        this.st.sparks.add(p.x + rnd(-4, 4), p.y - S * 0.08, rnd(-6, 6), rnd(-34, -18), rnd(0.7, 1.2), rnd(7, 13), '#dfe4ee', 'smoke');
      }
    } else if (this.kind === 'scope') {
      // the small end stands right in front of one eye and the tube passes through both hands, whatever the size of the head
      const d = this.dir || 1,
        e = a.body.live.eyes.find((q) => q.side === -d) || a.body.live.eyes[0];
      g.rotation.set(0.25, 0, -d * (0.95 + Math.sin(this.t * 0.7) * 0.12));
      e.o.parent.localToWorld(g.position.copy(e.o.position).add(this.w.set(0, 0, e.r + 0.06)));
      g.position.add(this.w.set(0, 0.07 * g.scale.x, 0).applyEuler(g.rotation));
    } else {
      g.position.copy(R);
      g.position.y += 0.05 * S;
      g.position.z += 0.09 * S;
      g.rotation.set(-0.15, (this.dir || 1) * 1.35, 0);
    }
  }
  // the plane glides across the screen; `to` may be somebody who tries to catch it
  fly(dir, done) {
    const st = this.st,
      S = st.size,
      p = this.a.screen(this.g.position);
    let x = p.x,
      y = p.y,
      v = rnd(330, 460),
      an = -0.32,
      t = 0,
      wob = rnd(6);
    this.at = { x, y };
    this.free = (dt) => {
      t += dt;
      wob += dt * 2.6;
      an += (Math.sin(wob) * 0.75 - 0.1 + (y < S * 0.5 ? 0.8 : 0)) * dt;
      an = clamp(an, -0.7, 0.5);
      v += (Math.sin(an) * 260 - (v - 250) * 0.5) * dt;
      x += Math.cos(an) * v * dir * dt;
      y += Math.sin(an) * v * dt + 14 * dt;
      if (x < 20 || x > st.w - 20) {
        dir *= -1;
        x = clamp(x, 20, st.w - 20);
      }
      this.at.x = x;
      this.at.y = y;
      this.g.position.copy(st.world(x, y));
      this.g.position.z = 70;
      this.g.rotation.set(an * 0.9, dir * 1.3, dir * Math.sin(wob * 1.3) * 0.35, 'YXZ');
      if (t > 5.5 || y > st.floor() - 6) {
        this.free = () => {};
        this.at.end = true;
        done?.();
      }
    };
  }
  drop() {
    this.kT = 0;
  }
}
