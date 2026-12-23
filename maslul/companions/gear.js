// What the characters wear on the head: a real helmet (white shell, a glass that slides, ear pieces) and round glasses.
import * as T from './vendor/three.module.min.js';

const V = (x, y, z) => new T.Vector3(x, y, z),
  clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// a part of a ball around the axis z, from the angle a to the angle b; nothing goes below the height floor
function cap(R, a, b, floor, tilt, nu = 72, nv = 40) {
  const g = new T.SphereGeometry(1, nu, nv, 0, Math.PI * 2, a, b - a);
  g.rotateX(Math.PI / 2 - tilt);
  const p = g.attributes.position,
    n = g.attributes.normal,
    v = V(0, 0, 0);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    n.setXYZ(i, v.x, v.y, v.z);
    v.multiplyScalar(R);
    if (v.y < floor) {
      const h = Math.hypot(v.x, v.z) || 1e-6,
        k = Math.sqrt(R * R - floor * floor) / h;
      v.set(v.x * k, floor, v.z * k);
      n.setXYZ(i, v.x / R, floor / R, v.z / R);
    }
    p.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}
const lathe = (pts, seg = 48) =>
  new T.LatheGeometry(
    pts.map((p) => new T.Vector2(p[0], p[1])),
    seg,
  );

export class Helmet {
  constructor(H, group) {
    this.H = H;
    const g = (this.g = new T.Group()),
      R = H.r,
      floor = H.ring - H.y,
      open = H.open ?? 1.16,
      tilt = H.tilt ?? 0.1;
    g.position.set(0, H.y, H.z);
    const white = new T.MeshPhysicalMaterial({ color: '#f1f1ef', roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.22, envMapIntensity: 0.95 }),
      grey = new T.MeshStandardMaterial({ color: '#b9bdc4', roughness: 0.42, metalness: 0.25 }),
      black = new T.MeshPhysicalMaterial({ color: '#15171c', roughness: 0.3, clearcoat: 0.7, envMapIntensity: 1.1 }),
      lining = new T.MeshStandardMaterial({ color: '#343944', roughness: 0.9, side: T.BackSide, envMapIntensity: 0.5 }),
      accent = new T.MeshPhysicalMaterial({ color: H.accent, roughness: 0.45, clearcoat: 0.3 });
    const add = (geo, m, f) => {
      const o = new T.Mesh(geo, m);
      f?.(o);
      g.add(o);
      return o;
    };
    add(cap(R, open, Math.PI, floor, tilt), white);
    add(cap(R - 0.012, open, Math.PI, floor, tilt), lining);
    // the frame of the opening
    const rr = R * Math.sin(open),
      rz = R * Math.cos(open),
      ringPts = (r, z) => {
        const o = [];
        for (let i = 0; i < 96; i++) {
          const a = (i / 96) * Math.PI * 2,
            p = V(r * Math.cos(a), r * Math.sin(a), z).applyAxisAngle(V(1, 0, 0), -tilt);
          if (p.y < floor + 0.012) {
            const h = Math.hypot(p.x, p.z),
              k = Math.sqrt(R * R - floor * floor) / h;
            p.set(p.x * k, floor + 0.012, p.z * k);
          }
          o.push(p);
        }
        return new T.CatmullRomCurve3(o, true);
      };
    add(new T.TubeGeometry(ringPts(rr + 0.004, rz), 140, 0.021, 14, true), white);
    add(new T.TubeGeometry(ringPts(rr - 0.012, rz + 0.012), 140, 0.0085, 8, true), black);
    // the ring that locks on the suit
    const br = Math.sqrt(R * R - floor * floor);
    add(
      lathe([
        [br - 0.03, -0.03],
        [br + 0.012, -0.034],
        [br + 0.022, -0.024],
        [br + 0.022, 0.004],
        [br + 0.012, 0.014],
        [br - 0.02, 0.016],
      ]),
      black,
      (o) => (o.position.y = floor),
    );
    add(
      lathe([
        [br - 0.05, -0.052],
        [br + 0.004, -0.056],
        [br + 0.016, -0.046],
        [br + 0.016, -0.036],
        [br - 0.03, -0.03],
      ]),
      white,
      (o) => (o.position.y = floor),
    );
    add(new T.BoxGeometry(0.07, 0.03, 0.02), grey, (o) => o.position.set(0, floor - 0.01, br + 0.018));
    // ear pieces
    const ear = lathe(
      [
        [0.078, -0.01],
        [0.078, 0.02],
        [0.074, 0.036],
        [0.066, 0.046],
        [0.05, 0.05],
        [0.044, 0.046],
        [0.036, 0.046],
        [0.03, 0.05],
        [0, 0.05],
      ],
      40,
    );
    for (const s of [1, -1]) {
      add(ear, white, (o) => {
        o.rotation.z = (-s * Math.PI) / 2;
        o.position.set(s * (R - 0.004), -0.035, -0.05);
      });
      add(new T.TorusGeometry(0.056, 0.0045, 8, 40), accent, (o) => {
        o.rotation.y = Math.PI / 2;
        o.position.set(s * (R + 0.0445), -0.035, -0.05);
      });
      for (let i = 0; i < 7; i++)
        add(new T.CylinderGeometry(0.0032, 0.0032, 0.004, 8), black, (o) => {
          const a = (i / 6) * Math.PI * 2,
            q = i === 6 ? 0 : 0.015;
          o.rotation.z = Math.PI / 2;
          o.position.set(s * (R + 0.0465), -0.035 + q * Math.cos(a), -0.05 + q * Math.sin(a));
        });
    }
    // the glass
    const glass = new T.MeshPhysicalMaterial({
      color: '#eaf4ff',
      transparent: true,
      opacity: 0.1,
      roughness: 0.02,
      envMapIntensity: 1.25,
      depthWrite: false,
      side: T.FrontSide,
    });
    glass.onBeforeCompile = (q) => {
      q.fragmentShader = q.fragmentShader.replace(
        '#include <opaque_fragment>',
        `#include <opaque_fragment>
 vec3 nn=normalize(normal); float fz=1.-abs(dot(normalize(vViewPosition),nn)); float fr=pow(fz,3.4);
 float ra=length(nn.xy), an=atan(nn.y,nn.x); vec2 w=vec2((an-.88)*.62,ra-.66); vec2 bx=abs(w)-vec2(.10,.052); float win=smoothstep(.03,.0,length(max(bx,0.))-.016)*(.34+.5*smoothstep(-.07,.07,w.y))*(1.-.75*smoothstep(.012,.0,abs(w.x-.02)));
 float arc=smoothstep(.035,.0,abs(length(nn.xy-vec2(.02,.0))-.80))*smoothstep(-.25,-.7,nn.x)*smoothstep(-.35,.2,nn.y)*.55;
 gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.95,.98,1.),clamp(win+arc,0.,1.)); gl_FragColor.a=clamp(.035+fr*.55+win*.8+arc*.6+min(dot(gl_FragColor.rgb,vec3(.33))*.05,.1),0.,.93);`,
      );
    };
    this.visor = new T.Group();
    const dome = new T.Mesh(cap(R - 0.006, 0, open, floor + 0.01, tilt, 64, 30), glass);
    dome.renderOrder = 4;
    this.visor.add(dome);
    g.add(this.visor);
    g.visible = false;
    group.add(g);
  }
  // h: 0 off .. 1 on
  paint(h) {
    const g = this.g;
    g.visible = h > 0.02;
    if (!g.visible) return;
    const k = clamp(h, 0, 1);
    g.position.y = this.H.y + Math.max(-0.015, (1 - Math.min(h, 1.2)) * 0.6);
    g.scale.setScalar(0.72 + 0.28 * k);
    const v = clamp((k - 0.72) / 0.28, 0, 1);
    this.visor.rotation.x = -(1 - v * v * (3 - 2 * v)) * 1.9;
    this.visor.children[0].visible = v > 0.01;
  }
}

function tortoise() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = '#2a120a';
  x.fillRect(0, 0, 256, 64);
  for (let i = 0; i < 46; i++) {
    const a = (i * 97) % 256,
      b = (i * 41) % 64,
      r = 5 + ((i * 13) % 13),
      g = x.createRadialGradient(a, b, 0, a, b, r);
    g.addColorStop(0, i % 3 ? 'rgba(150,66,20,.7)' : 'rgba(12,5,3,.9)');
    g.addColorStop(1, 'rgba(42,18,10,0)');
    x.fillStyle = g;
    x.fillRect(a - r, b - r, 2 * r, 2 * r);
  }
  const t = new T.CanvasTexture(c);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.colorSpace = T.SRGBColorSpace;
  return t;
}

export class Glasses {
  constructor(G, group) {
    const g = (this.g = new T.Group()),
      M = new T.MeshPhysicalMaterial({ map: tortoise(), roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.1 }),
      matt = new T.MeshStandardMaterial({ map: M.map, color: '#8d8683', roughness: 0.75, envMapIntensity: 0.35 }), // the arms: seen edge on, a gloss turns them white
      metal = new T.MeshStandardMaterial({ color: '#d8c39a', roughness: 0.25, metalness: 0.9 });
    this.G = G;
    this.glint = [];
    const ring = (s) => {
      const c = [];
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * 2 * Math.PI,
          n = 2.18,
          x = Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** (2 / n),
          y = Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** (2 / n);
        c.push(V(x * G.r * 1.05 * (1 + 0.045 * y), y * G.r * 0.98, 0));
      }
      return new T.CatmullRomCurve3(c, true);
    };
    for (const s of [1, -1]) {
      const o = new T.Group(),
        E = G.lens[s > 0 ? 0 : 1];
      o.position.set(E[0], E[1], E[2]);
      o.rotation.y = s * (G.wrap ?? 0.16);
      const t = new T.Mesh(new T.TubeGeometry(ring(s), 96, G.tube, 12, true), M);
      t.scale.z = 1.25;
      o.add(t);
      const u = { value: -9 },
        lens = new T.Mesh(
          new T.ShapeGeometry(
            new T.Shape(
              ring(s)
                .getPoints(48)
                .map((p) => new T.Vector2(p.x, p.y)),
            ),
          ),
          new T.MeshPhysicalMaterial({ color: '#eaf4ff', transparent: true, opacity: 0.06, roughness: 0.02, envMapIntensity: 1.2, depthWrite: false }),
        );
      lens.material.onBeforeCompile = (q) => {
        q.uniforms.uG = u;
        q.vertexShader = q.vertexShader
          .replace('#include <common>', '#include <common>\nvarying vec2 vL;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvL=position.xy;');
        q.fragmentShader = q.fragmentShader
          .replace('#include <common>', '#include <common>\nvarying vec2 vL; uniform float uG;')
          .replace(
            '#include <opaque_fragment>',
            `#include <opaque_fragment>\n vec2 l=vL/${G.r.toFixed(4)}; float gl=l.x+l.y*.7; float bb=smoothstep(.34,.26,abs(gl-uG))+.7*smoothstep(.12,.07,abs(gl-uG-.62)); float st=smoothstep(.10,.0,abs(gl-.86))*.16+smoothstep(.05,.0,abs(gl-1.12))*.12; bb=min(1.,bb*.85+st*smoothstep(-.1,.5,l.y)); gl_FragColor.rgb+=vec3(bb); gl_FragColor.a=max(gl_FragColor.a*.6,bb*.8);`,
          );
      };
      lens.renderOrder = 3;
      o.add(lens);
      this.glint.push(u);
      g.add(o);
      const a = V(E[0] + s * G.r * 1.04, E[1] + G.r * 0.28, E[2] - s * E[0] * 0 - 0.012 - G.r * Math.sin(G.wrap ?? 0.16)),
        e = V(s * G.ear[0], G.ear[1], G.ear[2]),
        arm = new T.Mesh(new T.BoxGeometry(G.tube * 1.1, G.tube * 2.1, a.distanceTo(e)), matt);
      arm.position.copy(a).add(e).multiplyScalar(0.5);
      arm.quaternion.setFromUnitVectors(V(0, 0, 1), a.clone().sub(e).normalize());
      g.add(arm);
      const pin = new T.Mesh(new T.SphereGeometry(G.tube * 0.42, 10, 8), metal);
      pin.position.set(E[0] + s * G.r * 1.0, E[1] + G.r * 0.3, E[2] + G.tube * 1.05 - G.r * Math.sin(G.wrap ?? 0.16));
      g.add(pin);
    }
    const [L, R] = G.lens,
      x0 = R[0] + G.r * 0.98,
      x1 = L[0] - G.r * 0.98,
      y = (L[1] + R[1]) / 2 + G.r * 0.22,
      z = (L[2] + R[2]) / 2 + 0.004,
      bridge = new T.CatmullRomCurve3([
        V(x0, y, z),
        V(x0 * 0.45 + x1 * 0.05, y + G.r * 0.2, z + 0.008),
        V(x1 * 0.45 + x0 * 0.05, y + G.r * 0.2, z + 0.008),
        V(x1, y, z),
      ]);
    g.add(new T.Mesh(new T.TubeGeometry(bridge, 24, G.tube * 0.86, 10), M));
    group.add(g);
    this.t = 9;
  }
  flash() {
    this.t = 0;
  }
  paint(dt, slip) {
    this.t += dt;
    const g = this.t < 0.75 ? -2.4 + 5 * (this.t / 0.75) : -9;
    for (const u of this.glint) u.value = g;
    this.g.position.set(0, -0.035 * slip, 0.018 * slip);
    this.g.rotation.x = 0.05 * slip;
  }
}
