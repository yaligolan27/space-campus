// The stage: a see-through layer over the whole page. It draws the characters, moves them (walk, fly, fall, be carried),
// and knows where they may stand: the bottom of the screen and the top edge of the cards (page.ledge, from index.js).
// Nobody rests on top of words and controls (page.keep). All positions are in screen pixels; (x, y) is where the feet are.
import * as T from './vendor/three.module.min.js';
import { Body, loadModel } from './body.js';
import { studio } from './light.js';
import { Voice } from './voice.js';

export const rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a)),
  chance = (p) => Math.random() < p;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v)),
  any = (l) => l[Math.floor(Math.random() * l.length)];
const D = 2600,
  G = 1500,
  UNIT = 1.7;
const CONTROL = 'a[href],button:not(.lv-hit),input,textarea,select,summary,label,[role=button],[role=slider],[tabindex="0"]',
  small = (w, h) => h < 90 || w * h < 26000; // a button, a row, a field; a whole card is larger
const COARSE = matchMedia('(pointer: coarse)');
// how near to the edge of the window a body may stand, in body heights: all of it stays inside, with its arms
const WALL = 0.27;

export class Stage {
  constructor(base = './', page = {}) {
    // what the page is made of: edges to stand on, words nobody may cover, texts to read, buttons to look at
    this.page = { ledge: '[data-ledge]', keep: '[data-keep]', read: '[data-read]', press: '[data-press]', ...page };
    this.base = base;
    this.actors = [];
    this.time = 0;
    this.pointer = { x: -999, y: -999, t: -99, v: 0 };
    this.calm = false;
    this.soft = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const c = (this.canvas = document.createElement('canvas'));
    c.className = 'lv-canvas';
    c.setAttribute('aria-hidden', 'true');
    this.layer = document.createElement('div');
    this.layer.className = 'lv-layer';
    document.body.append(c, this.layer);
    const r = (this.r = new T.WebGLRenderer({ canvas: c, alpha: true, antialias: true, powerPreference: 'low-power' }));
    r.toneMapping = T.NeutralToneMapping;
    r.setClearColor(0, 0);
    const s = (this.scene = new T.Scene()),
      pm = new T.PMREMGenerator(r);
    s.environment = pm.fromScene(studio(), 0.02).texture;
    s.environmentIntensity = 0.62;
    pm.dispose();
    const L = (h, i, x, y, z) => {
      const l = new T.DirectionalLight(h, i);
      l.position.set(x, y, z);
      s.add(l);
      return l;
    };
    L('#fff1e2', 1.75, -1.6, 2.2, 5); // the window
    L('#bcd4ff', 0.9, 3, 1.4, -3); // two edges of light from behind
    L('#ffffff', 0.7, -3, 2, -3);
    s.add(new T.HemisphereLight('#ffffff', '#d8c4bc', 0.9));
    this.cam = new T.PerspectiveCamera(20, 1, 200, 6000);
    this.cam.position.z = D;
    this.voice = new Voice(base + 'voice/');
    this.sparks = new Sparks(s);
    this.ball = new Ball(this);
    this.q = COARSE.matches ? 3 : 2; // small characters need every pixel of a phone
    this.slow = 0;
    this.k = this.kT = 1;
    this.props = new Set();
    this.resize();
    addEventListener('resize', () => this.resize());
    addEventListener('pointermove', (e) => this.move(e), { passive: true });
    addEventListener(
      'pointerdown',
      (e) => {
        this.move(e);
        this.voice.unlock();
      },
      { passive: true, capture: true },
    );
    addEventListener('keydown', () => this.voice.unlock(), { capture: true });
    this.last = 0;
    this.frame = (t) => {
      requestAnimationFrame(this.frame);
      if (document.hidden || this.off) {
        this.last = 0;
        return;
      }
      const dt = this.last ? (t - this.last) / 1000 : 0.016;
      if (this.drowsy && dt < 0.03) return;
      this.last = t;
      this.tick(Math.min(dt, 0.1), dt);
    };
  }
  start() {
    requestAnimationFrame(this.frame);
  }
  move(e) {
    const p = this.pointer,
      d = Math.hypot(e.clientX - p.x, e.clientY - p.y);
    p.v = p.v * 0.7 + d * 0.3;
    p.x = e.clientX;
    p.y = e.clientY;
    p.t = this.time;
    p.touch = e.pointerType === 'touch';
    if (!p.touch && !this.off) this.yields(e);
  }
  resize() {
    const w = (this.w = document.documentElement.clientWidth),
      h = (this.h = innerHeight);
    let q = Math.min(devicePixelRatio || 1, this.q);
    while (w * h * q * q > 5.2e6) q *= 0.9;
    this.r.setPixelRatio(q);
    this.r.setSize(w, h, false);
    this.canvas.style.width = w + 'px';
    this.canvas.style.height = h + 'px';
    this.cam.aspect = w / h;
    this.cam.fov = (2 * Math.atan(h / 2 / D) * 180) / Math.PI;
    this.cam.updateProjectionMatrix();
    this.cam.updateMatrixWorld();
    this.full = clamp(Math.min(w * 0.32, h * (w < 640 ? 0.155 : 0.29)), 84, 232); // a phone's screen is full of words: small on a low one
    this.scale(this.k);
  }
  scale(k) {
    this.k = k;
    this.size = this.full * k;
    for (const a of this.actors) a.s = this.size / UNIT;
  }
  // file: another file than <name>.glb; open: turns what is in it into the model
  async add(name, file = name + '.glb', open) {
    const g = await loadModel(this.base + file, open),
      a = new Actor(this, name, new Body(name, g));
    a.s = this.size / UNIT;
    this.actors.push(a);
    return a;
  }
  other(a) {
    return this.actors.find((b) => b !== a);
  }
  world(x, y, near = 1, out = new T.Vector3()) {
    return out.set((x - this.w / 2) / near, (this.h / 2 - y) / near, D * (1 - 1 / near));
  }
  floor() {
    return this.h - 6 - (this.inset || 0);
  }
  // the edge of a thing on the page. Of a round one (a window with a photograph, the Moon) only the top of its arc and the foot of it
  edge(e) {
    const { left, right, top, bottom, width } = e.getBoundingClientRect(),
      round = width > 60 && getComputedStyle(e).borderTopLeftRadius === '50%',
      c = (left + right) / 2,
      w = round ? width * 0.1 : width / 2;
    return { el: e, round, left: c - w, right: c + w, top, bottom, width };
  }
  ledges() {
    const o = [];
    for (const e of document.querySelectorAll(this.page.ledge)) {
      const r = this.edge(e);
      if ((r.round || r.width > 90) && r.top > this.size * 0.95 && r.top < this.h - 30 && r.right > 40 && r.left < this.w - 40)
        o.push({ el: e, top: r.top, l: Math.max(8, r.left), r: Math.min(this.w - 8, r.right) });
    }
    return o;
  }
  keeps() {
    if (this.time - (this.kt || -9) > 0.5) {
      this.kt = this.time;
      const seen = (r) => r.bottom > 0 && r.top < this.h && r.width,
        shown = (e) => !e.checkVisibility || e.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true });
      this.ks = [...document.querySelectorAll(this.page.keep + ',input,textarea,select,button:not(.lv-hit),a[href]')]
        .map((e) => {
          const { left, right, top, bottom, width, height } = e.getBoundingClientRect(),
            press = small(width, height) && e.matches(CONTROL);
          return { e, left, right, top, bottom, width: press || !e.matches('a') ? width : 0, k: press ? 3 : 1 }; // a link as large as a photograph is not a button
        })
        .filter((r) => seen(r) && shown(r.e));
      // and the words: the lines themselves, not the boxes around them
      const words = document.createRange();
      for (const root of document.querySelectorAll(this.page.words)) {
        const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        for (let n; (n = w.nextNode()); ) {
          if (!n.data.trim()) continue;
          words.selectNodeContents(n);
          const at = words.getBoundingClientRect();
          if (!seen(at) || !shown(n.parentElement)) continue;
          for (const { left, right, top, bottom, width, height } of words.getClientRects()) this.ks.push({ left, right, top, bottom, width, k: height > 34 ? 2 : 1 });
        }
      }
    }
    return this.ks;
  }
  cost(x, y) {
    const w = this.size * 0.3,
      t = y - this.size;
    let c = 0;
    for (const r of this.keeps()) {
      const a = Math.max(0, Math.min(x + w, r.right) - Math.max(x - w, r.left)) * Math.max(0, Math.min(y, r.bottom) - Math.max(t, r.top));
      c += a * r.k;
    }
    return c / (2 * w * this.size);
  }
  // the button, link or field of the page at this point, under whoever stands there. A whole card is not one: there the press is theirs
  under(x, y) {
    for (const e of document.elementsFromPoint(x, y)) {
      if (this.layer.contains(e)) continue;
      const c = e.closest(CONTROL),
        r = c && c.getBoundingClientRect();
      return c && small(r.width, r.height) ? c : null;
    }
    return null;
  }
  // a press on a control always reaches the control: whoever stands in front of it lets it through, and moves aside
  yields(e) {
    const touch = !e;
    for (const a of this.actors) {
      const [l, t, r, b] = a.hitBox || [0, 0, 0, 0];
      if (a.mode === 'held') continue;
      let on = false;
      if (e) on = e.clientX > l && e.clientX < r && e.clientY > t && e.clientY < b && !!this.under(e.clientX, e.clientY);
      else for (const i of [0.15, 0.5, 0.85]) for (const j of [0.1, 0.3, 0.5, 0.7, 0.9]) on = on || !!this.under(l + (r - l) * i, t + (b - t) * j);
      a.el.style.pointerEvents = on ? 'none' : '';
      if (on && !touch) a.over = Math.max(a.over || 0, 2.6);
    }
  }
  // the places in the air with no words and no buttons behind them: a small phone has only a few, too few to find by chance
  room() {
    if (this.time - (this.rt || -9) > 1.5) {
      const S = this.size,
        m = S * 0.36,
        q = S * 0.16;
      this.rt = this.time;
      this.rs = [];
      for (let y = S * 1.04; y < this.h - S * 0.3; y += q) for (let x = m; x < this.w - m; x += q) if (this.cost(x, y) < 0.08) this.rs.push({ x, y });
    }
    return this.rs;
  }
  // is there anywhere to stand, on the floor or on an edge, without words behind them?
  packed() {
    const m = this.size * 0.36,
      free = (x, y) => this.cost(x, y) < 0.2;
    for (let i = 0; i < 9; i++) if (free(m + ((this.w - 2 * m) * i) / 8, this.floor())) return false;
    return !this.ledges().some((l) => [0.2, 0.5, 0.8].some((k) => free(l.l + (l.r - l.l) * k, l.top)));
  }
  // a place to rest: the best of a few random ones, so it is never the same twice and rarely on top of text
  site(a, kinds = ['floor', 'ledge', 'air'], far = 0) {
    const L = kinds.includes('ledge') ? this.ledges() : [],
      R = kinds.includes('air') ? this.room() : [],
      m = this.size * 0.36,
      o = this.other(a);
    let best,
      bc = 1e9;
    for (let i = 0; i < 30; i++) {
      let k = any(kinds),
        s;
      if (k === 'ledge' && !L.length) k = kinds.includes('floor') ? 'floor' : 'air';
      if (k === 'floor') s = { k, x: rnd(m, this.w - m), y: this.floor() };
      else if (k === 'ledge') {
        const l = any(L);
        s = { k, el: l.el, x: rnd(Math.min(l.l + m * 0.8, (l.l + l.r) / 2), Math.max(l.r - m * 0.8, (l.l + l.r) / 2)), y: l.top };
      } else if (R.length && i % 2) s = { k, ...any(R) };
      else s = { k, x: rnd(m, this.w - m), y: rnd(this.size * 1.25, this.h - this.size * 0.3) };
      const c =
        this.cost(s.x, s.y) * 6 +
        (o && Math.abs(o.x - s.x) < m * 1.9 && Math.abs(o.y - s.y) < this.size * 1.15 ? 4 : 0) +
        (o && o.mode === 'fly' && Math.abs(o.tx - s.x) < m * 1.9 && Math.abs(o.ty - s.y) < this.size * 1.15 ? 4 : 0) +
        (Math.hypot(this.pointer.x - s.x, this.pointer.y - s.y + this.size / 2) < this.size * 0.8 ? 1.2 : 0) +
        (far && Math.hypot(a.x - s.x, a.y - s.y) < far ? 1.5 : 0) +
        rnd(0.9);
      if (c < bc) {
        bc = c;
        best = s;
      }
    }
    return best;
  }
  // legs hang over the edge when sitting, so look for an edge with no text right under it
  seat(a, kinds) {
    let best,
      bc = 1e9;
    for (let i = 0; i < 7; i++) {
      const s = this.site(a, kinds),
        c = s.k === 'floor' ? 0.1 : this.cost(s.x, s.y + this.size * 0.3);
      if (c < bc) {
        bc = c;
        best = s;
      }
    }
    return best;
  }
  tick(dt, real) {
    this.time += dt;
    this.pointer.v *= Math.exp(-dt * 6);
    if (Math.abs(this.kT - this.k) > 0.002) this.scale(this.k + (this.kT - this.k) * (1 - Math.exp(-dt * 3)));
    if (this.tilted && this.time - this.tilted.t > 22) this.untilt();
    this.onTick?.(dt);
    if (COARSE.matches && this.time - (this.yt || 0) > 0.4) {
      this.yt = this.time;
      this.yields();
    }
    for (const a of this.actors) a.tick(dt);
    this.solid(dt);
    this.ball.tick(dt);
    this.rocketTick?.(dt);
    for (const p of this.props) p.tick(dt);
    this.sparks.tick(dt);
    this.r.render(this.scene, this.cam);
    for (const a of this.actors) a.after(dt);
    for (const a of this.actors) if (a.say) a.placeBubble(this.size); // once both heads are where this frame shows them
    if (real > 0.036) this.slow++;
    else this.slow = Math.max(0, this.slow - 0.5);
    if (this.slow > 50 && this.q > 1) {
      this.q = this.q > 2 ? 2 : this.q > 1.5 ? 1.5 : 1;
      this.slow = 0;
      this.resize();
    }
  }
  // two bodies never share a place: each is a capsule from the head to the feet (it turns with the body), and when the two touch they are pushed apart.
  // Someone far behind or in front (another depth) may pass.
  solid(dt) {
    const [a, b] = this.actors;
    if (!a || !b || this.stack || (a.mode === 'pin' && b.mode === 'pin') || a.hidden || b.hidden || !a.cap || !b.cap) return;
    const gap = Math.abs(a.depth() - b.depth()) > this.size * 0.5;
    if ((gap && (a.zT || 0) !== (b.zT || 0)) || Math.abs(a.near - b.near) > 0.3) return;
    const soft = gap ? Math.min(1, dt * 9) : 1;
    for (let i = 0; i < 4; i++) {
      const A = a.capsule(),
        B = b.capsule(),
        c = nearest(A, B),
        R = A.r + B.r;
      if (c.d >= R) return;
      let nx = c.x,
        ny = c.y;
      if (c.d < 0.5) {
        nx = a.x - b.x || (a.name < b.name ? -1 : 1);
        ny = 0;
      }
      const l = Math.hypot(nx, ny);
      nx /= l;
      ny /= l;
      const flat = a.mode === 'ground' && b.mode === 'ground';
      if (flat) {
        nx = Math.sign(a.x - b.x) || (a.name < b.name ? -1 : 1);
        ny = 0;
      }
      const v = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny,
        pen = (R - c.d) * soft;
      let wa = a.weight(),
        wb = b.weight();
      const T = wa + wb;
      wa /= T;
      wb /= T;
      if (!i && v < 0) {
        if (v < -260 && this.time - (this.bumped || -9) > 0.35) {
          this.bumped = this.time;
          const x = (A.x0 + A.x1 + B.x0 + B.x1) / 4,
            y = (A.y0 + A.y1 + B.y0 + B.y1) / 4;
          this.voice.thud(-v * 1.3);
          this.sparks.burst(x, y, 9, 'star', ['#ffd166', '#fff'], 170, 13);
          a.body.squash.v -= 4;
          b.body.squash.v -= 4;
          this.onBump?.(-v);
        }
        const k = -v * (v < -260 ? 1.45 : 1);
        a.kick(nx * k * wb, ny * k * wb);
        b.kick(-nx * k * wa, -ny * k * wa);
      }
      // one landed on the head of the other: slide off to a side
      if (!i && Math.abs(ny) > 0.8) {
        const u = ny < 0 ? a : b,
          o = u === a ? b : a;
        if (u.mode === 'fall')
          u.vx += (Math.sign(u.x - o.x) || (chance(0.5) ? 1 : -1)) * 900 * dt + (Math.abs(u.vx) < 60 ? (Math.sign(u.x - o.x) || 1) * 120 : 0);
      }
      const ra = a.push(nx * pen * wb, ny * pen * wb),
        rb = b.push(-nx * pen * wa, -ny * pen * wa);
      if (flat) {
        if (rb) a.push(-rb, 0);
        if (ra) b.push(-ra, 0);
      }
    }
  }
  dip(el, x, v) {
    if (this.soft || !el?.animate) return;
    const r = el.getBoundingClientRect(),
      k = clamp((x - r.left) / r.width, 0, 1) - 0.5,
      deg = clamp(k * 1.6, -0.7, 0.7),
      d = clamp(v / 110, 3, 9);
    el.animate(
      [
        { translate: '0 0', rotate: '0deg' },
        { translate: `0 ${d}px`, rotate: deg + 'deg', offset: 0.22 },
        { translate: `0 ${-d * 0.35}px`, rotate: -deg * 0.3 + 'deg', offset: 0.55 },
        { translate: '0 0', rotate: '0deg' },
      ],
      { duration: 620, easing: 'ease-out' },
    );
    if (!this.tilted && !this.still && Math.abs(deg) > 0.25 && r.height < this.h * 0.75 && chance(0.5)) this.tilt(el, deg > 0 ? 0.9 : -0.9);
  }
  tilt(el, deg) {
    const an = el.animate([{ rotate: '0deg' }, { rotate: deg * 1.5 + 'deg', offset: 0.7 }, { rotate: deg + 'deg' }], {
      duration: 480,
      easing: 'ease-out',
      fill: 'forwards',
    });
    this.tilted = { el, deg, an, t: this.time };
  }
  untilt() {
    const q = this.tilted;
    if (!q) return;
    this.tilted = null;
    q.an.cancel();
    q.el.animate([{ rotate: q.deg + 'deg' }, { rotate: -q.deg * 0.35 + 'deg', offset: 0.6 }, { rotate: '0deg' }], { duration: 420, easing: 'ease-out' });
  }
  emote(x, y, ch, cls = '', dx = 0) {
    const e = document.createElement('span');
    e.className = 'lv-emote ' + cls;
    e.textContent = ch;
    e.style.cssText = `left:${x}px;top:${y}px;--dx:${dx || rnd(-26, 26)}px;--r:${rnd(-24, 24)}deg`;
    this.layer.append(e);
    setTimeout(() => e.remove(), 1900);
  }
  rocket() {
    if (this.rocketTick) return;
    // a slender two-stage launcher: white body, dark joint between the stages, four fins and an engine bell
    const g = new T.Group(),
      M = (c, o) => new T.MeshPhysicalMaterial({ color: c, roughness: 0.42, clearcoat: 0.35, ...o }),
      white = M('#eef0f2'),
      dark = M('#1d2229', { roughness: 0.6 }),
      metal = M('#8d949d', { metalness: 0.8, roughness: 0.35 }),
      turn = (points, m) =>
        g.add(
          new T.Mesh(
            new T.LatheGeometry(
              points.map((a) => new T.Vector2(...a)),
              40,
            ),
            m,
          ),
        );
    turn(
      [
        [0.082, -0.36],
        [0.082, 0.3],
      ],
      white,
    );
    turn(
      [
        [0.0835, 0.3],
        [0.0835, 0.38],
      ],
      dark,
    );
    turn(
      [
        [0.082, 0.38],
        [0.082, 0.62],
        [0.1, 0.66],
        [0.1, 0.82],
        [0.088, 0.9],
        [0.06, 0.97],
        [0.025, 1.015],
        [0, 1.025],
      ],
      white,
    );
    turn(
      [
        [0.0835, -0.36],
        [0.0835, -0.31],
      ],
      dark,
    );
    turn(
      [
        [0.03, -0.35],
        [0.045, -0.4],
        [0.06, -0.46],
      ],
      metal,
    );
    metal.side = T.DoubleSide;
    for (let i = 0; i < 4; i++) {
      const s = new T.Shape();
      s.moveTo(0, 0);
      s.lineTo(0.085, -0.1);
      s.lineTo(0.085, -0.17);
      s.lineTo(0, -0.15);
      const f = new T.Mesh(new T.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: false }), dark);
      f.position.set(0.08, -0.2, -0.004);
      const h = new T.Group();
      h.add(f);
      h.rotation.y = (i * Math.PI) / 2 + 0.4;
      g.add(h);
    }
    const x0 = rnd(this.w * 0.2, this.w * 0.8),
      dir = x0 < this.w / 2 ? 1 : -1,
      S = this.size * 0.75;
    let t = 0,
      y = this.h + S,
      x = x0,
      v = 0;
    this.scene.add(g);
    this.rocketAt = { x, y };
    this.voice.whoosh();
    this.rocketTick = (dt) => {
      t += dt;
      v += dt * 420;
      y -= (90 + v) * dt;
      const lean = dir * Math.min(0.5, t * 0.12);
      x += dir * (30 + v * 0.35) * dt;
      g.position.copy(this.world(x, y));
      g.scale.setScalar(S);
      g.rotation.set(0.12, t * 1.4, -lean);
      this.rocketAt = { x, y };
      for (let i = 0; i < 4; i++)
        this.sparks.add(
          x + rnd(-5, 5) - Math.sin(lean) * S * 0.4,
          y + S * 0.48,
          rnd(-40, 40) - dir * 30,
          rnd(80, 260),
          rnd(0.5, 1.2),
          rnd(9, 24),
          any(['#ffd9a0', '#ffb56b', '#fff4dc', '#d9dde6', '#c4c9d6']),
          'smoke',
        );
      if (y < -S * 1.6) {
        this.scene.remove(g);
        this.rocketTick = null;
        this.rocketAt = null;
      }
    };
  }
}

// the closest points of two segments; (x, y) points from the second to the first
function nearest(A, B) {
  const ux = A.x1 - A.x0,
    uy = A.y1 - A.y0,
    vx = B.x1 - B.x0,
    vy = B.y1 - B.y0,
    P = (px, py, q, wx, wy) => {
      const L = wx * wx + wy * wy,
        t = L ? clamp(((px - q.x0) * wx + (py - q.y0) * wy) / L, 0, 1) : 0;
      return [q.x0 + wx * t, q.y0 + wy * t];
    };
  const den = ux * vy - uy * vx;
  if (Math.abs(den) > 1e-6) {
    const wx = B.x0 - A.x0,
      wy = B.y0 - A.y0,
      s = (wx * vy - wy * vx) / den,
      t = (wx * uy - wy * ux) / den;
    if (s >= 0 && s <= 1 && t >= 0 && t <= 1) return { d: 0, x: 0, y: 0 };
  }
  let best = { d: 1e9 };
  for (const [px, py, q, wx, wy, k] of [
    [A.x0, A.y0, B, vx, vy, 1],
    [A.x1, A.y1, B, vx, vy, 1],
    [B.x0, B.y0, A, ux, uy, -1],
    [B.x1, B.y1, A, ux, uy, -1],
  ]) {
    const [cx, cy] = P(px, py, q, wx, wy),
      x = (px - cx) * k,
      y = (py - cy) * k,
      d = Math.hypot(x, y);
    if (d < best.d) best = { d, x, y };
  }
  return best;
}

// smoke, stars, tears: one draw call for all
class Sparks {
  constructor(scene) {
    const n = (this.n = 420);
    this.p = [];
    this.i = 0;
    for (let i = 0; i < n; i++) this.p.push({ l: 0 });
    const g = (this.g = new T.BufferGeometry());
    this.pos = new Float32Array(n * 3);
    this.col = new Float32Array(n * 4);
    this.siz = new Float32Array(n);
    g.setAttribute('position', new T.BufferAttribute(this.pos, 3));
    g.setAttribute('c', new T.BufferAttribute(this.col, 4));
    g.setAttribute('z', new T.BufferAttribute(this.siz, 1));
    const m = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      uniforms: { q: { value: 1 } },
      vertexShader:
        'attribute vec4 c; attribute float z; varying vec4 v; varying float s; uniform float q; void main(){ v=c; s=z; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_PointSize=abs(z)*q; }',
      fragmentShader:
        'varying vec4 v; varying float s; void main(){ vec2 p=gl_PointCoord*2.-1.; float a; if(s<0.){ float t=atan(p.y,p.x), r=length(p), k=.45+.55*pow(abs(cos(t*2.5)),1.6); a=smoothstep(k,k-.14,r);} else a=smoothstep(1.,.35,length(p)); gl_FragColor=vec4(v.rgb,v.a*a); #include <colorspace_fragment>\n }'.replace(
          '; #include',
          ';\n#include',
        ),
    });
    this.m = m;
    const o = new T.Points(g, m);
    o.frustumCulled = false;
    o.renderOrder = 9;
    scene.add(o);
    this.tmp = new T.Vector3();
    this.c = new T.Color();
  }
  add(x, y, vx, vy, life, size, color, kind = 'smoke') {
    const p = this.p[this.i++ % this.n];
    this.c.set(color);
    Object.assign(p, { x, y, vx, vy, l: life, L: life, z: size, r: this.c.r, g: this.c.g, b: this.c.b, k: kind });
  }
  burst(x, y, n, kind, colors, v = 160, size = 14) {
    for (let i = 0; i < n; i++) {
      const a = rnd(6.28),
        q = rnd(0.3, 1) * v;
      this.add(x, y, Math.cos(a) * q, Math.sin(a) * q - v * 0.4, rnd(0.5, 1.1), rnd(0.6, 1.3) * size, any(colors), kind);
    }
  }
  tick(dt) {
    const S = this.stage;
    let live = 0;
    this.p.forEach((p, i) => {
      if (p.l > 0) {
        live++;
        p.l -= dt;
        const g = p.k === 'star' ? 240 : p.k === 'tear' ? 700 : -30,
          d = p.k === 'smoke' ? Math.exp(-dt * 2.2) : 1;
        p.vy = (p.vy + g * dt) * d;
        p.vx *= d;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const f = clamp(p.l / p.L, 0, 1);
        this.pos[i * 3] = p.x - innerW / 2;
        this.pos[i * 3 + 1] = innerH / 2 - p.y;
        this.pos[i * 3 + 2] = 90;
        this.col.set([p.r, p.g, p.b, p.k === 'smoke' ? f * 0.55 : Math.min(1, f * 2)], i * 4);
        this.siz[i] = (p.k === 'star' ? -1 : 1) * p.z * (p.k === 'smoke' ? 1.9 - f : 0.5 + 0.5 * f);
      } else if (this.siz[i]) this.siz[i] = 0;
    });
    if (live || this.was) {
      for (const k in this.g.attributes) this.g.attributes[k].needsUpdate = true;
    }
    this.was = live;
  }
}
let innerW = innerWidth,
  innerH = innerHeight;
const sync = () => {
  innerW = document.documentElement.clientWidth;
  innerH = innerHeight;
};
addEventListener('resize', sync);

// a small planet to play with; the visitor can throw it too
class Ball {
  constructor(st) {
    this.st = st;
    this.on = false;
    this.x = 0;
    this.y = 0;
    this.vx = 0;
    this.vy = 0;
    const g = (this.g = new T.Group()),
      t = new T.TextureLoader().load(st.base + 'globe.webp'); // a real photograph of the Earth, as a small globe
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    g.add(
      (this.m = new T.Mesh(
        new T.SphereGeometry(1, 40, 28),
        new T.MeshPhysicalMaterial({ map: t, color: '#ffffff', roughness: 0.45, clearcoat: 0.7, clearcoatRoughness: 0.12 }),
      )),
    );
    g.rotation.z = 0.3;
    g.visible = false;
    st.scene.add(g);
    const b = (this.el = document.createElement('button'));
    b.className = 'lv-hit';
    b.setAttribute('aria-label', 'כדור הארץ קטן. אפשר לזרוק');
    b.hidden = true;
    st.layer.append(b);
    drag(b, this, st, () => {
      this.vy = -520;
      this.vx = rnd(-300, 300);
      st.onEvent?.('ball');
    });
  }
  get r() {
    return this.st.size * 0.1;
  }
  show(x, y, vx = 0, vy = 0) {
    this.on = true;
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.held = null;
    this.idle = 0;
    this.g.visible = true;
    this.el.hidden = false;
    this.st.sparks.burst(x, y, 8, 'smoke', ['#e8eef6', '#bcd3ee'], 110, 9);
  }
  hide() {
    if (!this.on) return;
    this.on = false;
    this.g.visible = false;
    this.el.hidden = true;
    this.st.sparks.burst(this.x, this.y, 12, 'star', ['#ffd166', '#f4845f'], 130, 12);
  }
  grab(x, y) {
    this.held = 'user';
    this.x = x;
    this.y = y;
  }
  dragTo(x, y) {
    this.x = x;
    this.y = y;
  }
  release(vx, vy) {
    this.held = null;
    this.vx = vx;
    this.vy = vy;
    this.idle = 0;
    this.st.onEvent?.('ball');
  }
  tick(dt) {
    if (!this.on) return;
    const s = this.st,
      r = this.r;
    if (this.held && this.held !== 'user') {
      const h = this.held.handAt(this.hand || 'R');
      this.x = h.x;
      this.y = h.y - r * 0.6;
    } else if (!this.held) {
      this.vy += 900 * dt;
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      if (this.x < r) {
        this.x = r;
        this.vx = Math.abs(this.vx) * 0.8;
      }
      if (this.x > s.w - r) {
        this.x = s.w - r;
        this.vx = -Math.abs(this.vx) * 0.8;
      }
      if (this.y < r) {
        this.y = r;
        this.vy = Math.abs(this.vy) * 0.7;
      }
      const f = s.floor() - r;
      if (this.y > f) {
        this.y = f;
        if (this.vy > 60) this.vy *= -0.72;
        else this.vy = 0;
        this.vx *= Math.exp(-dt * 0.7);
      }
      this.idle += Math.abs(this.vx) + Math.abs(this.vy) < 40 ? dt : 0;
      if (this.idle > 14) this.hide();
    }
    this.g.position.copy(s.world(this.x, this.y));
    this.g.position.z = 60;
    this.g.scale.setScalar(r);
    this.m.rotation.y += dt * (1 + this.vx * 0.01);
    this.g.rotation.z = 0.3 + Math.sin(s.time * 1.3) * 0.2;
    const w = r * 4.2;
    this.el.style.cssText = `width:${w}px;height:${w}px;transform:translate(${this.x - w / 2}px,${this.y - w / 2}px)`;
  }
}

// press = tap; move = carry and throw
function drag(el, o, st, tap) {
  let id = null,
    sx,
    sy,
    on,
    px,
    py,
    vx,
    vy,
    lt;
  el.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    id = e.pointerId;
    try {
      el.setPointerCapture(id);
    } catch {}
    sx = px = e.clientX;
    sy = py = e.clientY;
    vx = vy = 0;
    on = false;
    lt = e.timeStamp;
    e.preventDefault();
  });
  el.addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) {
      o.hover?.(e);
      return;
    }
    const dt = Math.max(1, e.timeStamp - lt) / 1000;
    vx = vx * 0.6 + ((e.clientX - px) / dt) * 0.4;
    vy = vy * 0.6 + ((e.clientY - py) / dt) * 0.4;
    px = e.clientX;
    py = e.clientY;
    lt = e.timeStamp;
    if (!on && Math.hypot(px - sx, py - sy) > 9) {
      on = true;
      el.classList.add('is-held');
      o.grab(px, py);
    }
    if (on) o.dragTo(px, py);
  });
  const up = (e) => {
    if (e.pointerId !== id) return;
    id = null;
    el.classList.remove('is-held');
    if (on) {
      const k = e.timeStamp - lt > 90 ? 0 : 1,
        m = Math.hypot(vx, vy),
        c = m > 1900 ? 1900 / m : 1;
      o.release(vx * k * c, vy * k * c);
    } else if (e.type === 'pointerup') tap(e);
  };
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      tap(e);
    }
  });
}

const GAIT = {
  walk: { L: 0.2, h: 0.1, bob: 0.02, arm: 0.17 },
  strut: { L: 0.23, h: 0.1, bob: 0.03, arm: 0.2, sway: 0.12, lean: -0.08 },
  tiptoe: {
    L: 0.11,
    h: 0.13,
    bob: 0.015,
    arm: 0,
    toe: 0.7,
    lean: 0.12,
    up: 0.03,
    hands: [
      [0.18, 0.98, 0.34],
      [0.18, 0.98, 0.34],
    ],
  },
  march: { L: 0.15, h: 0.27, bob: 0.03, arm: 0.26 },
  run: { L: 0.32, h: 0.2, bob: 0.05, arm: 0.28, lean: 0.22 },
  moonwalk: { L: 0.2, h: 0.02, bob: 0.008, arm: 0.1, back: 1, toe: 0.4 },
  sad: { L: 0.11, h: 0.04, bob: 0.008, arm: 0.04, lean: 0.2, head: 0.4 },
  zombie: {
    L: 0.14,
    h: 0.06,
    bob: 0.02,
    arm: 0,
    sway: 0.14,
    hands: [
      [0.16, 1.06, 0.46],
      [0.16, 1.0, 0.46],
    ],
  },
};

export class Actor {
  constructor(st, name, body) {
    Object.assign(this, {
      st,
      name,
      body,
      x: 0,
      y: -300,
      vx: 0,
      vy: 0,
      mode: 'fly',
      ledge: null,
      tx: 0,
      ty: 0,
      near: 1,
      nearT: 1,
      dir: 1,
      ph: rnd(6),
      gait: 'walk',
      air: 0,
      airv: 0,
      tw: [],
      look: null,
      faceDir: null,
      say: null,
      hidden: false,
      speed: 420,
      low: 0,
      lowX: 0,
      sink: 0,
      sinkX: 0,
      z: 0,
      zT: 0,
      clk: 0,
      frozen: false,
    });
    st.scene.add(body.root);
    body.root.traverse((o) => {
      if (o.isMesh) o.renderOrder += 0;
    });
    const b = (this.el = document.createElement('button'));
    b.className = 'lv-hit';
    b.setAttribute('aria-label', name === 'riki' ? 'ריקי' : 'גבאי');
    st.layer.append(b);
    drag(b, this, st, (e) => this.on('poke', e));
    this.rub = 0;
    this.bub = document.createElement('div');
    this.bub.className = 'lv-bubble lv-' + name;
    this.bub.innerHTML = '<p></p>';
    this.bub.hidden = true;
    st.layer.append(this.bub);
    const sh = document.createElement('canvas');
    sh.width = sh.height = 128;
    const x = sh.getContext('2d'),
      spot = (r, a, m) => {
        const g = x.createRadialGradient(64, 64, r * m, 64, 64, r);
        g.addColorStop(0, `rgba(10,12,22,${a})`);
        g.addColorStop(0.5, `rgba(10,12,22,${a * 0.42})`);
        g.addColorStop(1, 'rgba(10,12,22,0)');
        x.fillStyle = g;
        x.fillRect(0, 0, 128, 128);
      };
    spot(63, 0.3, 0.05); // the wide soft one
    spot(38, 0.5, 0.2); // where the boots touch
    this.shadow = new T.Mesh(
      new T.PlaneGeometry(1, 1),
      new T.MeshBasicMaterial({ map: new T.CanvasTexture(sh), transparent: true, depthWrite: false, toneMapped: false }),
    );
    this.shadow.renderOrder = -1;
    st.scene.add(this.shadow);
    this.v3 = new T.Vector3();
    this.head2 = { x: 0, y: 0 };
  }
  on(t, d) {
    this.mind?.event(t, d);
  }
  // ---- carried by the visitor
  hover(e) {
    const n = e.timeStamp;
    if (this.hx !== undefined) {
      const d = e.clientX - this.hx;
      if (Math.sign(d) !== this.hs && Math.abs(d) > 1) {
        this.hs = Math.sign(d);
        this.rub += 0.34;
      }
      this.rub += Math.min(0.05, Math.abs(d) / 900);
      if (this.rub > 1.7) {
        this.rub = -0.6;
        this.on('pet');
      }
    }
    this.hx = e.clientX;
    this.ht = n;
  }
  grab(x, y) {
    this.on('grab');
    this.mode = 'held';
    this.hold = { x, y };
    this.near = Math.max(1, this.near);
  }
  dragTo(x, y) {
    this.hold = { x, y };
  }
  release(vx, vy) {
    this.vx = vx;
    this.vy = vy;
    const f = Math.hypot(vx, vy);
    this.mode = 'fall';
    this.ledge = null;
    this.whirl = f > 700 ? -Math.sign(vx || 1) * Math.min(9, f / 190) : 0;
    this.wasThrown = f > 700;
    this.on(f > 700 ? 'thrown' : 'dropped');
  }
  // ---- a solid body
  depth() {
    return D * (1 - 1 / this.near) + (this.z || 0);
  }
  capsule() {
    const c = this.cap;
    return { x0: this.x + c[0], y0: this.y + c[1], x1: this.x + c[2], y1: this.y + c[3], r: this.st.size * 0.205 * this.near };
  }
  weight() {
    return this.mode === 'pin' ? 60 : this.mode === 'held' ? 12 : this.anchor ? 6 : this.mode === 'ground' ? (this.low || this.sit ? 4 : 1.6) : 1;
  }
  kick(x, y) {
    if (this.mode === 'held' || this.mode === 'pin') return;
    this.vx += x;
    if (this.mode !== 'ground') this.vy += y;
  }
  push(dx, dy) {
    // moves the body now and returns what a wall did not let through (sideways)
    if (this.mode === 'pin') return 0;
    const S = this.st.size,
      x = this.x,
      y = this.y;
    let l = S * WALL,
      r = this.st.w - S * WALL;
    if (this.edge) {
      l = -S * 2;
      r = this.st.w + S * 2;
    }
    if (this.mode === 'ground' && this.ledge) {
      const q = this.ledge.el.getBoundingClientRect();
      l = Math.max(l, q.left + 6);
      r = Math.max(l, Math.min(r, q.right - 6));
    }
    this.x = clamp(x + dx, Math.min(l, x), Math.max(r, x));
    if (this.mode === 'fly' || this.mode === 'fall') {
      this.y = y + dy;
      if (this.mode === 'fly' && Math.hypot(this.tx - x, this.ty - y) < S * 0.3) {
        this.tx += this.x - x;
        this.ty += dy;
      }
    }
    const p = this.body.root.position;
    p.x += (this.x - x) / this.near;
    p.y -= (this.y - y) / this.near;
    this.shadow.position.x += this.x - x;
    return x + dx - this.x;
  }
  // flying past somebody: go round, not through
  around(gx, gy) {
    const o = this.st.other(this),
      S = this.st.size;
    if (!o || !this.cap || !o.cap || Math.abs(this.depth() - o.depth()) > S * 0.5) return [gx, gy];
    const dx = o.x + (o.cap[0] + o.cap[2]) / 2 - this.x - (this.cap[0] + this.cap[2]) / 2,
      dy = o.y + (o.cap[1] + o.cap[3]) / 2 - this.y - (this.cap[1] + this.cap[3]) / 2,
      d = Math.hypot(dx, dy) || 1,
      ex = gx - this.x,
      ey = gy - this.y,
      e = Math.hypot(ex, ey) || 1,
      R = S * 1.35;
    if (d > R || e < S * 0.3 || (ex * dx + ey * dy) / (e * d) < 0.1 || e < d * 0.8) {
      this.sideOf = 0;
      return [gx, gy];
    }
    if (!this.sideOf) this.sideOf = Math.sign(ex * dy - ey * dx) || 1;
    const up = this.sideOf,
      k = ((R - d) / R) * S * 2.6 + S * 0.5;
    let px = (ey / e) * up,
      py = (-ex / e) * up;
    if (this.y + py * S < S * 1.1 || this.y + py * S > this.st.h) {
      px = -px;
      py = -py;
      this.sideOf = -up;
    }
    return [gx + px * k, gy + py * k];
  }
  // someone stands in the way on the ground
  blocked(x) {
    const o = this.st.other(this),
      S = this.st.size;
    if (!o || o.mode === 'pin' || Math.abs(this.depth() - o.depth()) > S * 0.5 || Math.abs(o.y - this.y) > S * 0.8) return 0;
    const d = x - this.x,
      q = o.x - this.x;
    if (Math.sign(d) !== Math.sign(q) || Math.abs(q) > S * 0.54) return 0;
    return Math.abs(d) > Math.abs(q) + S * 0.3 ? 2 : Math.abs(d) > Math.abs(q) - S * 0.4 ? 1 : 0;
  }
  *vault(x) {
    // leapfrog
    const st = this.st,
      S = st.size,
      o = st.other(this),
      d = Math.sign(x - this.x),
      led = this.ledge,
      gy = this.y;
    if (gy < S * 2.5) {
      this.vx = 0;
      return false;
    }
    this.vaulting = true;
    try {
      this.gait = 'walk';
      this.lift();
      this.speed = 620;
      const T = st.time;
      yield () => {
        this.tx = o.x;
        this.ty = Math.min(gy, o.y) - S * 1.4;
        return ((this.x - o.x) * d > -S * 0.12 && this.y < o.y - S * 0.9) || st.time - T > 1.6;
      };
      const T2 = st.time;
      yield () => {
        this.tx = o.x + d * S * 0.72;
        this.ty = gy - S * 0.1;
        return Math.hypot(this.tx - this.x, this.ty - this.y) < 16 || st.time - T2 > 1.3;
      };
      if (led && led.el.isConnected) {
        const r = led.el.getBoundingClientRect();
        this.x = clamp(this.x, r.left + 14, r.right - 14);
      }
      yield* this.landOn(led ? { el: led.el } : {});
    } finally {
      this.vaulting = false;
    }
    return true;
  }
  // ---- posture
  relax() {
    const b = this.body;
    b.hands(null, null);
    b.feet(null, null);
    b.over = null;
    b.want = 'calm';
    b.sp.hip.t = 0;
    for (const a of 'xyz') {
      b.sp[a].t = 0;
      b.head[a].t = 0;
    }
    b.pitch.t = 0;
    b.roll.t = 0;
    b.calmBody = false;
    this.look = null;
    this.faceDir = null;
    this.posed = false;
    this.sit = false;
    this.low = 0;
    this.nearT = 1;
    this.gait = 'walk';
    this.edge = false;
    this.breath = 0;
    b.breathRate = 1.7;
  }
  face(n) {
    this.body.want = n;
    return this;
  }
  hands(L, R, k) {
    this.posed = true;
    this.body.hands(L, R, k);
    return this;
  }
  hop(v = 1.7) {
    if (this.air <= 0) {
      this.airv = v;
      this.air = 0.001;
      this.body.squash.v += 3;
    }
    return this;
  }
  turn(ax, total, dur, ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2)) {
    this.tw.push({ ax, total, dur, t: 0, ease });
    return dur;
  }
  sitDown() {
    this.sit = true;
    const b = this.body;
    b.sp.hip.t = this.name === 'riki' ? -0.605 : -0.54;
    b.sp.x.t = 0.06;
    b.hands([0.3, 0.22, 0.1], [0.3, 0.22, 0.1]);
    this.posed = true;
  }
  // ---- movement, as steps for the scripts in mind.js
  *flyTo(x, y, o = {}) {
    const st = this.st;
    this.lift();
    this.style = o.style || 'plain';
    this.speed = o.speed || rnd(320, 560);
    this.ft = 0;
    this.fseed = rnd(100);
    this.edge = !!o.edge;
    this.tx = x;
    this.ty = y;
    const T0 = this.clk,
      lim = o.max || 6;
    yield () => Math.hypot(this.tx - this.x, this.ty - this.y) < (o.near || 14) || this.clk - T0 > lim;
    this.style = 'plain';
  }
  // off the words of the page without stopping what is being said or done
  aside() {
    const s = this.st.site(this, ['air']);
    this.lift();
    this.style = 'plain';
    this.speed = 380;
    this.tx = s.x;
    this.ty = s.y;
  }
  lift() {
    if (this.mode !== 'fly') {
      if (this.mode === 'ground') {
        this.vy = -160;
        this.st.sparks.burst(this.x, this.y - 4, 8, 'smoke', ['#e8ebf2', '#cfd4e0'], 90, 20);
      }
      this.mode = 'fly';
      this.ledge = null;
      this.sit = false;
      this.body.sp.hip.t = 0;
      this.tx = this.x;
      this.ty = this.y - 30;
    }
  }
  *landOn(s) {
    if (s.el) this.ledge = { el: s.el, k: this.x - s.el.getBoundingClientRect().left };
    else this.ledge = null;
    const gy = this.ground();
    if (gy - this.y > this.st.size * 0.5) {
      this.vx = this.vy = 0;
      yield* this.drop();
      return;
    }
    this.mode = 'ground';
    this.y = gy;
    this.vx = this.vy = 0;
    this.body.squash.v -= 3;
    this.st.sparks.burst(this.x, this.y - 3, 6, 'smoke', ['#e8ebf2', '#cfd4e0'], 80, 16);
    yield 0.25;
  }
  *walkTo(x, o = {}) {
    this.gait = o.gait || 'walk';
    const v =
        (o.speed || { walk: 0.62, strut: 0.55, tiptoe: 0.3, march: 0.5, run: 1.7, moonwalk: 0.45, sad: 0.28, zombie: 0.3 }[this.gait]) *
        this.st.size *
        rnd(0.9, 1.12),
      T0 = this.clk;
    // whoever is called away in the middle of a walk stops walking
    try {
      for (let n = 0; n < 4; n++) {
        let hit = 0;
        yield () => {
          const d = x - this.x;
          if (this.mode !== 'ground' || Math.abs(d) < 5 || this.clk - T0 > (o.max || 12)) {
            this.vx = 0;
            return true;
          }
          const k = this.blocked(x);
          if (k === 1) {
            this.vx = 0;
            return true;
          }
          if (k === 2) {
            this.vx = 0;
            if (this.st.other(this).vaulting) return false;
            hit = 1;
            return true;
          }
          this.vx = Math.sign(d) * Math.min(v, Math.abs(d) * 4 + 14);
        };
        this.vx = 0;
        if (!hit || !(yield* this.vault(x))) break;
        this.gait = o.gait || 'walk';
      }
    } finally {
      if (this.mode === 'ground') this.vx = 0;
    }
    this.gait = 'walk';
  }
  *goTo(s, o = {}) {
    // walk when it is the same ground, otherwise fly there
    const same = this.mode === 'ground' && s.k !== 'air' && (s.el || null) === (this.ledge?.el || null);
    if (same && Math.abs(s.x - this.x) < this.st.w * 0.7 && !o.fly) {
      yield* this.walkTo(s.x, o);
      return;
    }
    yield* this.flyTo(s.x, s.k === 'air' ? s.y : s.y - this.st.size * 0.12, o);
    if (s.k !== 'air') {
      if (s.el) {
        const r = s.el.getBoundingClientRect();
        if (r.top < this.st.size * 0.9 || r.top > this.st.h - 10) {
          yield* this.goTo({ k: 'floor', x: this.x, y: this.st.floor() });
          return;
        }
        this.x = clamp(this.x, r.left + 14, r.right - 14);
      }
      yield* this.landOn(s);
    }
  }
  *drop() {
    this.mode = 'fall';
    this.ledge = null;
    this.vx = 0;
    yield () => this.mode === 'ground' || this.mode === 'held';
  }
  ground() {
    if (this.ledge) {
      const r = this.ledge.el.getBoundingClientRect();
      return r.top;
    }
    return this.st.floor() + this.sinkX * this.st.size;
  }
  px(dx, dy) {
    return { x: this.x + dx * this.s, y: this.y - dy * this.s };
  }
  handAt(s) {
    const v = this.body.b[s === 'L' ? 'LeftHand' : 'RightHand'].o.getWorldPosition(this.v3);
    return this.screen(v);
  }
  headTop() {
    return this.head2;
  }
  screen(v) {
    const p = v.clone().project(this.st.cam);
    return { x: ((p.x + 1) / 2) * this.st.w, y: ((1 - p.y) / 2) * this.st.h };
  }

  tick(dt) {
    if (!this.frozen) this.clk += dt;
    const st = this.st,
      b = this.body,
      S = st.size,
      t = st.time;
    if (this.rub > 0) this.rub = Math.max(0, this.rub - dt * 0.55);
    else if (this.rub < 0) this.rub = Math.min(0, this.rub + dt * 0.3);
    const ox = this.vx,
      oy = this.vy;
    let lean = 0,
      yaw = null,
      jet = 0;
    if (this.mode === 'fly') {
      this.ft = (this.ft || 0) + dt;
      let [gx, gy] = this.vaulting ? [this.tx, this.ty] : this.around(this.tx, this.ty);
      const d = Math.hypot(this.tx - this.x, this.ty - this.y),
        far = clamp(d / (S * 1.1), 0, 1),
        sd = this.fseed || 0;
      const w = S * 0.55 * far;
      if (this.style === 'wave') {
        gx += Math.sin(this.ft * 5 + sd) * w * 0.5;
        gy += Math.cos(this.ft * 4.2 + sd) * w * 1.6;
      } else if (this.style === 'spiral') {
        gx += Math.cos(this.ft * 7) * w * 2;
        gy += Math.sin(this.ft * 7) * w * 2;
      } else if (this.style === 'zig') {
        gy += Math.sign(Math.sin(this.ft * 6 + sd)) * w * 2;
      } else if (this.style === 'crazy') {
        gx += (Math.sin(this.ft * 9 + sd) + Math.sin(this.ft * 5.3)) * w * 2.6;
        gy += (Math.cos(this.ft * 7.7) + Math.sin(this.ft * 11 + sd)) * w * 2.2;
      }
      gy += Math.sin(t * 1.7 + (this.name === 'riki' ? 0 : 2)) * 7;
      gx += Math.sin(t * 0.9 + 1) * 5;
      const ex = gx - this.x,
        ey = gy - this.y,
        e = Math.hypot(ex, ey) || 1,
        want = Math.min(this.speed, e * 2.6),
        k = 1 - Math.exp(-dt * (this.style === 'plain' ? 3.4 : 6));
      this.vx += ((ex / e) * want - this.vx) * k;
      this.vy += ((ey / e) * want - this.vy) * k;
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      if (!this.edge) {
        this.x = clamp(this.x, S * WALL, st.w - S * WALL);
        this.y = clamp(this.y, S * 0.95, st.h + 4);
      }
      const sp = Math.hypot(this.vx, this.vy);
      jet = this.noJet ? 0 : clamp(0.35 + sp / 420 - this.vy / 700, 0.25, 1.35);
      lean = -clamp(this.vx / 620, -1, 1) * 0.85;
      if (sp > 60) yaw = clamp(this.vx / 200, -1, 1) * 1.05 * (this.back ? -1 : 1);
      if (!this.posed) {
        const f = clamp(sp / 420, 0, 1),
          q = Math.sin(t * 2.1) * 0.03;
        b.feet([0.12, 0.16 + 0.1 * f + q, -0.02 - 0.2 * f, 0.4 + 0.5 * f], [0.12, 0.2 + 0.1 * f - q, 0.02 - 0.22 * f, 0.5 + 0.5 * f]);
        if (f > 0.5) {
          const m = this.vx > 0;
          b.hands(m ? [0.3, 1.24, 0.4] : [0.36, 0.7, -0.05], m ? [0.36, 0.7, -0.05] : [0.3, 1.24, 0.4]);
        } else b.hands([0.42, 0.74 + q, 0.2], [0.42, 0.74 - q, 0.2]);
      }
      if (sp > 120 && chance(dt * 22)) {
        const p = this.px(-Math.sin(b.roll.x) * -0.0, 0.45);
        st.sparks.add(
          p.x - this.vx * 0.02 + rnd(-6, 6),
          p.y + 6,
          -this.vx * 0.2 + rnd(-20, 20),
          60 + rnd(60),
          rnd(0.3, 0.7),
          rnd(8, 18),
          any(['#ffd9a0', '#eceff6', '#d5dae6']),
          'smoke',
        );
      }
    } else if (this.mode === 'fall') {
      const py = this.y;
      this.vy += (this.slowFall ? 420 : G) * dt;
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      const m = S * 0.24;
      if (this.x < m) {
        this.x = m;
        this.vx = Math.abs(this.vx) * 0.6;
        this.bump();
      }
      if (this.x > st.w - m) {
        this.x = st.w - m;
        this.vx = -Math.abs(this.vx) * 0.6;
        this.bump();
      }
      if (this.y < S * 0.9 && this.vy < 0) {
        this.y = S * 0.9;
        this.vy *= -0.4;
        this.bump();
      }
      if (this.whirl) b.spin.z += this.whirl * dt;
      else lean = clamp(-this.vx / 900, -0.6, 0.6);
      if (!this.posed) {
        const f = Math.sin(t * 19) * 0.12;
        b.hands([0.42, 1.35 + f, 0.12], [0.42, 1.35 - f, 0.12], 160);
        b.feet([0.16, 0.22 + f, 0.12, 0.3], [0.16, 0.22 - f, -0.08, 0.3]);
      }
      let hit = null;
      if (this.vy > 0) {
        const f = st.floor();
        if (this.y >= f) hit = { y: f };
        else
          for (const l of st.ledges())
            if (py <= l.top + 3 && this.y >= l.top && this.x > l.l && this.x < l.r) {
              hit = { y: l.top, el: l.el };
              break;
            }
      }
      if (hit) {
        const v = this.vy;
        this.y = hit.y;
        this.ledge = hit.el ? { el: hit.el } : null;
        this.mode = 'ground';
        this.vx = this.vy = 0;
        b.squash.v -= clamp(v / 130, 2, 11);
        const n = Math.round(b.spin.z / 6.283) * 6.283;
        b.spin.z -= n;
        this.tw.push({ ax: 'z', total: -b.spin.z, dur: 0.25, t: 0, ease: (q) => q, abs: b.spin.z });
        this.whirl = 0;
        if (hit.el && v > 560) st.dip(hit.el, this.x, v);
        st.sparks.burst(this.x, this.y - 4, v > 700 ? 16 : 7, 'smoke', ['#e8ebf2', '#cfd4e0', '#dfe4ee'], v > 700 ? 170 : 90, 22);
        if (v > 520 || this.wasThrown) {
          st.voice.thud(v);
          this.on('landed', v);
        }
        this.wasThrown = false;
        if (!this.posed) {
          b.hands(null, null);
          b.feet(null, null);
        }
      }
    } else if (this.mode === 'held') {
      const h = this.hold,
        k = 1 - Math.exp(-dt * 16),
        nx = this.x + (h.x - this.x) * k,
        ny = this.y + (h.y + S * 0.78 - this.y) * k;
      this.vx = (nx - this.x) / dt;
      this.vy = (ny - this.y) / dt;
      this.x = nx;
      this.y = ny;
      lean = clamp(this.vx / 700, -1.1, 1.1);
      const f = Math.sin(t * 13) * 0.1;
      if (!this.posed) {
        b.hands([0.38, 1.2 + f, 0.16], [0.38, 1.2 - f, 0.16], 110);
        b.feet([0.12, 0.2 + f, 0.06 + f, 0.3], [0.12, 0.2 - f, 0.06 - f, 0.3]);
      }
    } else if (this.mode === 'ground') {
      if (this.ledge && !this.ledge.el.isConnected) {
        this.mode = 'fall';
        this.ledge = null;
      }
      const gy = this.ground();
      if (this.ledge && (gy < S * (this.low ? 0.4 : 0.93) || gy > st.h + 6)) {
        this.on('ledgeGone');
        if (this.ledge) {
          this.ledge = null;
          this.mode = 'fly';
          this.tx = this.x;
          this.ty = clamp(gy, S * 1.2, st.h - S * 0.3);
        }
      } else this.y = gy;
      this.x += this.vx * dt;
      let l = S * WALL,
        r = st.w - S * WALL;
      if (this.ledge) {
        const q = this.ledge.el.getBoundingClientRect();
        l = Math.max(l, q.left + 6);
        r = Math.min(r, q.right - 6);
      }
      if (r < l) r = l;
      this.x = clamp(this.x, l, r);
      const sp = Math.abs(this.vx);
      if (sp > 4) {
        const g = GAIT[this.gait],
          v = sp / this.s;
        this.ph += ((dt * Math.PI * 2 * v) / (2 * g.L)) * 1;
        const p = this.ph,
          F = (k) => {
            const c = Math.cos(p + k),
              s = Math.sin(p + k);
            return [0.105, 0.142 + g.h * Math.max(0, s) + (g.up || 0), g.L * c * -1 * (s > 0 ? 1 : 1), (g.toe || 0) + 0.5 * Math.max(0, s)];
          };
        b.feet(F(0), F(Math.PI));
        yaw = Math.sign(this.vx) * 1.12 * (g.back ? -1 : 1);
        if (g.back) this.ph -= (2 * dt * Math.PI * 2 * v) / (2 * g.L);
        b.sp.hip.t = -0.03 + g.bob * Math.cos(2 * p) + (g.up || 0);
        b.sp.x.t = g.lean || 0.05;
        b.sp.z.t = (g.sway || 0.03) * Math.sin(p);
        if (g.head) b.head.x.t = g.head;
        if (g.hands) b.hands(...g.hands);
        else if (!this.posed) {
          const a = g.arm * Math.cos(p);
          b.hands([0.31, 0.7 + Math.abs(a) * 0.25, 0.13 + a], [0.31, 0.7 + Math.abs(a) * 0.25, 0.13 - a], 130);
        }
        const st0 = Math.sin(p);
        if (Math.sign(st0) !== this.stp) {
          this.stp = Math.sign(st0);
          st.voice.step(this.gait);
        }
        this.walked = true;
      } else if (this.walked) {
        this.walked = false;
        b.feet(null, null);
        if (!this.posed) b.hands(null, null);
        if (!this.sit) b.sp.hip.t = 0;
        b.sp.x.t = b.sp.z.t = 0;
        b.head.x.t = 0;
      }
      if (this.sit) {
        const q = Math.sin(t * 2.3) * 0.09,
          w = Math.sin(t * 2.3 + 1.9) * 0.09,
          lg = this.ledge ? 0 : 0.3;
        b.feet([0.12, -0.16 + lg * 0.96, 0.4 + lg * 0.5 + q, 0.15 - lg * 3], [0.12, -0.16 + lg * 0.96, 0.4 + lg * 0.5 + w, 0.15 - lg * 3]);
      }
    } else if (this.mode === 'pin') {
      /* held in place by a script */
    }
    if (this.air > 0 || this.airv > 0) {
      this.airv -= 6.2 * dt;
      this.air += this.airv * dt;
      if (this.air <= 0) {
        this.air = 0;
        this.airv = 0;
        b.squash.v -= 3.4;
        st.voice.step('march');
      }
    }
    for (const w of this.tw) {
      const a = w.ease(Math.min(1, w.t / w.dur));
      w.t += dt;
      const c = w.ease(Math.min(1, w.t / w.dur));
      b.spin[w.ax] += w.total * (c - a);
    }
    if (this.tw.length) {
      this.tw = this.tw.filter((w) => w.t < w.dur);
      if (!this.tw.length && !this.whirl)
        for (const a of 'xyz') {
          b.spin[a] = Math.abs(((((b.spin[a] + 3.14159) % 6.28318) + 6.28318) % 6.28318) - 3.14159) < 0.02 ? 0 : b.spin[a];
        }
    }
    // arms trail behind when the body speeds up or stops
    const ax = (this.vx - ox) / Math.max(dt, 0.004) / this.s,
      ay = (this.vy - oy) / Math.max(dt, 0.004) / this.s,
      c = 1 - Math.exp(-dt * 9);
    b.lag.x += (clamp(-ax * 0.012, -0.16, 0.16) - b.lag.x) * c;
    b.lag.y += (clamp(ay * 0.01, -0.14, 0.14) - b.lag.y) * c;
    b.jet = this.mode === 'fly' ? jet : this.jetOn || 0;
    if (this.faceDir !== null) yaw = this.faceDir;
    b.yaw.t = yaw ?? (this.turned || 0);
    if (this.mode !== 'ground' && !this.keepRoll) b.roll.t = lean + (this.rollAdd || 0);
    else if (this.mode === 'ground' && !this.keepRoll) b.roll.t = this.rollAdd || 0;
    this.gazeStep(dt);
    this.near += (this.nearT - this.near) * (1 - Math.exp(-dt * 3.2));
    if (this.say) this.speak(dt);
    if (this.fl) {
      const w = b.want;
      b.want = this.fl.face;
      b.update(dt);
      b.want = w;
      if ((this.fl.d -= dt) < 0) this.fl = null;
    } else b.update(dt);
    this.sinkX += (this.sink - this.sinkX) * (1 - Math.exp(-dt * 5));
    this.z = (this.z || 0) + ((this.zT || 0) - (this.z || 0)) * (1 - Math.exp(-dt * 7));
    this.lowX += ((this.low || 0) - this.lowX) * (1 - Math.exp(-dt * 9));
    const my = this.y - (b.mid - this.lowX) * this.s * this.near - this.air * this.s;
    b.root.position.copy(st.world(this.x, my, this.near));
    b.root.scale.setScalar(this.s);
    b.root.position.z += this.z || 0;
    b.root.visible = !this.hidden;
    const on = this.mode === 'ground' && !this.hidden;
    this.shadow.visible = on && this.near < 1.1;
    if (on) {
      this.shadow.position.copy(st.world(this.x, this.y - 1));
      this.shadow.position.z = -120;
      const k = 1 / (1 + this.air * 2.4);
      this.shadow.scale.set(this.s * 0.78 * k, this.s * 0.13 * k, 1);
    }
  }
  bump() {
    this.body.squash.v -= 4;
    this.st.voice.thud(300);
    this.st.sparks.burst(this.x, this.y - this.st.size * 0.5, 6, 'star', ['#ffd166', '#fff'], 150, 13);
  }
  // where to look: a script's target, the pointer when it moves near, or something that catches the eye
  gazeStep(dt) {
    const st = this.st,
      b = this.body,
      p = st.pointer,
      h = this.head2;
    let g = this.look;
    if (typeof g === 'function') g = g();
    if (g === 'user') ((g = null), (this.gzU = true));
    else this.gzU = false;
    if (st.rocketAt) g = st.rocketAt;
    else if (st.ball.on && !g && st.ball.vx * st.ball.vx + st.ball.vy * st.ball.vy > 900) g = st.ball;
    if (!g && !this.gzU && !p.touch && st.time - p.t < 2.5 && (Math.hypot(p.x - h.x, p.y - h.y) < st.size * 2.6 || p.v > 24)) g = p;
    if (!g && !this.gzU) {
      this.gt = (this.gt || 0) - dt;
      if (this.gt < 0) {
        this.gt = rnd(0.7, 3.4);
        const o = st.other(this),
          r = rnd();
        this.gz = r < 0.36 ? null : r < 0.56 && o ? o.head2 : r < 0.7 && p.t > 0 ? { x: p.x, y: p.y } : { x: h.x + rnd(-420, 420), y: h.y + rnd(-200, 260) };
      }
      g = this.gz;
    }
    let ay = 0,
      ax = 0;
    if (g) {
      ay = Math.atan2(g.x - h.x, 330);
      ax = Math.atan2(g.y - h.y, 420);
    }
    const flip = Math.cos(b.roll.x + b.spin.z) < 0 ? -1 : 1;
    const y0 = clamp((ay - b.yaw.x * 0.92) * flip, -1.5, 1.5),
      hy = clamp(y0 * 0.62, -0.85, 0.85);
    b.headAdd.y += (hy - b.headAdd.y) * (1 - Math.exp(-dt * 7));
    b.headAdd.x += (clamp(ax * 0.55 * flip, -0.45, 0.5) - b.headAdd.x) * (1 - Math.exp(-dt * 7));
    b.headAdd.z += (hy * -0.12 - b.headAdd.z) * (1 - Math.exp(-dt * 5));
    b.lookX = clamp((y0 - b.headAdd.y) * 1.9, -1, 1) + rnd(-0.012, 0.012);
    b.lookY = clamp(-(ax * flip - b.headAdd.x) * 1.9, -1, 1);
  }
  // ---- speech: bubble, mouth, sound. A sentence can be stopped in the middle and picked up again from the same point
  talk(text, o = {}) {
    const old = this.speaking ? this.pause() : null;
    if (old) this.on('cut', old);
    this.hush();
    const V = this.st.voice,
      c = V.find(this.name, text),
      en = !c && o.en && V.canLive() ? o.en : null,
      s = (this.say = {
        text,
        c,
        en,
        re: c ? null : o.re || (o.en ? 'face' : null),
        face: this.body.want,
        t: 0,
        d: c ? c.d : en ? clamp(en.length / 16.5, 0.8, 24) : clamp(text.length * 0.066, 0.9, 9),
        hold: clamp(0.7 + text.length * 0.03, 1.2, 4),
        over: false,
        keep: !!o.keep,
        quip: !!o.quip,
        log: !!o.log,
        shown: false,
        from: 0,
      });
    if (!c && !en) this.react(s);
    this.alone(s);
    this.sound(s);
    return s;
  }
  // one voice at a time, wherever a sentence comes from: the other one stops, and goes on from the same point after `s`
  alone(s) {
    const o = this.st.other(this);
    if (!o?.speaking && o?.say?.h?.state !== 'on') return;
    const p = o.pause();
    if (p) o.on('wait', { p, s });
  }
  // a new sentence that nobody can say today: a short recorded reaction in the character's own voice, and the words in the bubble
  react(s) {
    const V = this.st.voice,
      c = s.re && V.info ? V.react(this.name, s.re, s.face) : null;
    s.en = s.re = null;
    if (!c) return false;
    s.c = c;
    s.short = true;
    s.d = Math.max(c.d + 0.2, clamp(s.text.length * 0.066, 0.9, 9));
    return true;
  }
  sound(s) {
    const V = this.st.voice;
    if (s.short && s.t > 0) s.c = null;
    s.from0 = s.t;
    s.h = !V.ready
      ? null
      : s.c
        ? V.say(s.c, s.t)
        : s.en && V.canLive()
          ? V.live(this.name, s.en.slice(s.t ? s.en.lastIndexOf(' ', Math.floor((s.t / s.d) * s.en.length)) + 1 : 0))
          : null;
    s.mute = !s.h && V.ready;
    s.wait = 0;
  }
  bubble(s) {
    s.shown = true;
    const p = this.bub.firstChild,
      k = s.from ? s.text.lastIndexOf(' ', Math.floor((s.from / s.d) * s.text.length)) : -1;
    if (k > 0) {
      const b = document.createElement('span');
      b.className = 'lv-said';
      b.textContent = s.text.slice(0, k);
      p.replaceChildren(b, s.text.slice(k));
    } else p.textContent = s.text;
    this.bub.classList.toggle('is-thought', s.mute);
    this.bub.hidden = s.log && this.st.w < 820;
    /* on a phone the same words are in the card right under her */ this.bub.classList.remove('is-on');
    void this.bub.offsetWidth;
    this.bub.classList.add('is-on');
  }
  speak(dt) {
    const s = this.say,
      b = this.body;
    if (s.h) {
      if (s.h.state === 'load') {
        s.wait += dt;
        if (s.en && s.wait > 0.35 && !s.shown) this.bubble(s);
        if (s.wait < (s.en ? 6 : 2.5)) return;
        s.h.stop();
        s.h = null;
        s.mute = true;
      } else if (s.h.state === 'fail') {
        s.h = null;
        s.mute = true;
        if (!s.t && s.en && this.react(s)) return this.sound(s);
      }
    }
    if (!s.shown) this.bubble(s);
    s.t += dt;
    if (s.h?.state === 'on') {
      const q = s.h.pos() + (s.en ? s.from0 : 0);
      if (Math.abs(q - s.t) > (s.en ? 0.25 : 0.07)) s.t = Math.max(0, q);
      if (s.en) {
        if (s.t > s.d - 0.1) s.d = s.t + 0.1;
      }
    } else if (s.en && s.h?.state === 'end' && s.t < s.d) s.d = s.t;
    if (s.t < s.d) {
      if (s.c) {
        const m = s.c.m,
          i = clamp(Math.floor(s.t * 30), 0, m.length / 2 - 1) * 2;
        b.talk.o = s.t > s.c.d ? 0 : parseInt(m[i], 16) / 15;
        b.talk.w = parseInt(m[i + 1], 16) / 15;
      } else {
        const X = s.en && s.h ? s.en.toLowerCase() : s.text,
          ch =
            X[Math.floor(s.en && s.h ? (s.t - s.from0) * 16.5 + (s.from0 / s.d) * X.length : (s.t / s.d) * X.length)] ||
            (s.en ? 'ae mo i'[Math.floor(s.t * 9) % 7] : ' ');
        const o =
          X !== s.text
            ? 'a'.includes(ch)
              ? 0.85
              : 'eo'.includes(ch)
                ? 0.6
                : 'iuy'.includes(ch)
                  ? 0.4
                  : 'mbp .,!?'.includes(ch)
                    ? 0.02
                    : 0.25
            : 'אהע'.includes(ch)
              ? 0.85
              : 'ולרח'.includes(ch)
                ? 0.5
                : 'יךכקגנת'.includes(ch)
                  ? 0.38
                  : 'במפ .,!?'.includes(ch)
                    ? 0.02
                    : 0.25;
        b.talk.o += ((s.mute ? 0 : o) - b.talk.o) * (1 - Math.exp(-dt * 24));
        b.talk.w = 'וouw'.includes(ch) ? 0.05 : 'יiey'.includes(ch) ? 0.95 : 0.55;
      }
      b.headAdd.x += Math.sin(s.t * 7.3) * 0.0016 * (1 + b.talk.o);
    } else {
      b.talk.o = 0;
      if (s.t > s.d + 0.2) s.over = true;
      if (s.t > s.d + s.hold) this.hush();
    }
  }
  get speaking() {
    return !!this.say && this.say.t < this.say.d;
  }
  off() {
    this.say = null;
    this.body.talk.o = 0;
    this.bub.classList.remove('is-on');
    this.bub.hidden = true;
  }
  hush() {
    const s = this.say;
    if (!s) return;
    s.h?.stop();
    s.h = null;
    s.over = true;
    this.off();
  }
  pause() {
    const s = this.say;
    if (!s) return null;
    if (s.t >= s.d - 0.15) {
      this.hush();
      return null;
    }
    s.h?.stop();
    s.h = null;
    this.off();
    return s;
  }
  // go on from the last breath before the point where it stopped (the mouth track shows where the breaths are)
  resume(s) {
    this.hush();
    let t = s.t;
    if (t < 0.7) t = 0;
    else if (s.c && !s.short) {
      const m = s.c.m,
        n = Math.floor(t * 30),
        lim = Math.max(0, n - 45);
      let k = n - 4,
        hit = -1;
      for (; k > lim; k--)
        if (parseInt(m[k * 2], 16) <= 1 && parseInt(m[k * 2 - 2], 16) <= 1) {
          hit = k;
          break;
        }
      t = hit > 0 ? hit / 30 : Math.max(0, t - 0.3);
    } else {
      const k = s.text.lastIndexOf(' ', Math.floor((t / s.d) * s.text.length));
      t = k > 0 ? (k / s.text.length) * s.d : 0;
    }
    s.t = s.from = t;
    s.shown = s.over = false;
    this.say = s;
    this.alone(s);
    this.sound(s);
    return s;
  }
  // ---- stand still for a moment and then go on: returns the function that puts everything back
  freeze() {
    const b = this.body,
      H = b.hand,
      F = b.foot,
      c = (o) => ({ t: o.t.clone(), at: o.at, roll: o.roll, p: o.p }),
      k = {
        mode: this.mode,
        tx: this.tx,
        ty: this.ty,
        look: this.look,
        face: b.want,
        dir: this.faceDir,
        style: this.style,
        speed: this.speed,
        near: this.nearT,
        h: [c(H.L), c(H.R)],
        hx: b.head.x.t,
        hy: b.head.y.t,
        hz: b.head.z.t,
        over: b.over,
        calm: b.calmBody,
        posed: this.posed,
        hip: b.sp.hip.t,
        sx: b.sp.x.t,
        sz: b.sp.z.t,
      };
    this.frozen = true;
    if (this.mode === 'fly') {
      this.tx = this.x + this.vx * 0.12;
      this.ty = this.y + this.vy * 0.12;
      this.style = 'plain';
    } else if (this.mode === 'ground') this.vx = 0;
    b.over = null;
    b.calmBody = false;
    return () => {
      this.look = k.look;
      b.want = k.face;
      this.faceDir = k.dir;
      this.nearT = k.near;
      [H.L, H.R].forEach((o, i) => {
        o.t.copy(k.h[i].t);
        o.at = k.h[i].at;
        o.roll = k.h[i].roll;
      });
      b.head.x.t = k.hx;
      b.head.y.t = k.hy;
      b.head.z.t = k.hz;
      b.over = k.over;
      b.calmBody = k.calm;
      this.posed = k.posed;
      this.frozen = false;
      b.sp.hip.t = k.hip;
      b.sp.x.t = k.sx;
      b.sp.z.t = k.sz;
      if (this.mode === k.mode && k.mode === 'fly') {
        this.tx = k.tx;
        this.ty = k.ty;
        this.style = k.style;
        this.speed = k.speed;
      }
    };
  }
  flash(face, d = 0.8) {
    this.fl = { face, d };
  }
  after() {
    const st = this.st,
      S = st.size,
      H = this.body.b.Head.o.getWorldPosition(this.v3);
    H.y += 0.27 * this.s;
    this.head2 = this.screen(H);
    this.shape(S);
    const w = S * 0.58 * this.near,
      my = this.sit ? this.head2.y - S * 0.24 * this.near : this.y - this.air * this.s - S * this.near,
      h = this.sit ? Math.max(20, this.y - my) : S * this.near;
    const q = this.el.style;
    q.width = w + 'px';
    q.height = h + 'px';
    q.transform = `translate(${this.x - w / 2}px,${my}px)`;
    this.hitBox = [this.x - w / 2, my, this.x + w / 2, my + h];
    this.el.hidden = this.hidden;
  }
  // the capsule of this pose, relative to (x, y): from the middle of the head along the body to the feet (or to the seat, when sitting)
  shape(S) {
    const h = this.head2,
      q = this.body.b.Hips.o.getWorldPosition(this.v3),
      p = this.screen(q),
      ex = p.x - h.x,
      ey = p.y - h.y,
      e = Math.hypot(ex, ey) || 1,
      L = this.sit ? e : Math.max(e, S * 0.56 * this.near);
    this.cap = [h.x - this.x, h.y - this.y, h.x + (ex / e) * L - this.x, h.y + (ey / e) * L - this.y];
  }
  // above the head when there is room; otherwise beside or below, wherever it hides no face and no other bubble
  placeBubble(S) {
    const st = this.st,
      B = this.bub,
      h = this.head2,
      n = this.near,
      o = st.other(this);
    if (this.bt !== this.say || !this.bw) {
      this.bt = this.say;
      this.bw = B.offsetWidth;
      this.bh = B.offsetHeight;
      this.spot = null;
    }
    const w = this.bw,
      t = this.bh,
      fx = (x) => clamp(x, 8, st.w - w - 8),
      fy = (y) => clamp(y, 8, st.h - t - 8),
      g = S * 0.36 * n,
      away = o && o.head2.x > h.x ? -1 : 1,
      sideX = (d) => (d > 0 ? h.x + g : h.x - g - w);
    const C = [
      [fx(h.x - w / 2), fy(h.y - g - t + 6), 1],
      [fx(sideX(away)), fy(h.y - t / 2)],
      [fx(sideX(-away)), fy(h.y - t / 2)],
      [fx(h.x - w / 2), fy(this.y + 10)],
      [fx(h.x - w / 2 + away * w * 0.5), fy(h.y - g - t - S * 0.3), 1],
      [fx(h.x - w / 2), fy(h.y + g)], // under the chin: over the suit, not over a face
      ...(o ? [[fx(h.x - w / 2), fy(Math.max(h.y, o.head2.y) + g)], [fx(h.x - w / 2), fy(Math.min(h.y, o.head2.y) - g - t), 1]] : []),
    ];
    const hit = (x, y, l, u, r, b) => Math.max(0, Math.min(x + w, r) - Math.max(x, l)) * Math.max(0, Math.min(y + t, b) - Math.max(y, u)),
      q = S * 0.25;
    let best = 0,
      bc = 1e9;
    C.forEach(([x, y], i) => {
      let c = [0, 900, 1300, 1800, 1500, 2200, 2400, 2000][i] + st.keeps().reduce((n, r) => n + hit(x, y, r.left, r.top, r.right, r.bottom) * r.k * 0.15, 0);
      for (const b of o ? [this, o] : [this]) {
        // a face is never covered; words only when there is no other place
        const f = b.head2,
          e = q * b.near;
        c += hit(x, y, f.x - e, f.y - e, f.x + e, f.y + e) * 8 + (f.x > x && f.x < x + w && f.y > y && f.y < y + t ? 30000 : 0);
      }
      if (o?.say && o.box) c += hit(x, y, ...o.box) * 4;
      if (this.spot === i) c -= 1200;
      if (c < bc) {
        bc = c;
        best = i;
      }
    });
    if (this.spot === null) this.spot = -1;
    const jump = this.spot !== best;
    this.spot = best;
    const [X, Y, up] = C[best],
      over = (x, y) => [this, o].some((b) => b && b.head2.x > x && b.head2.x < x + w && b.head2.y > y && b.head2.y < y + t);
    // it glides after them, but not across a face
    if (jump || !this.box || over(this.bx + (X - this.bx) * 0.35, this.by + (Y - this.by) * 0.35)) {
      this.bx = X;
      this.by = Y;
    }
    this.bx += (X - this.bx) * 0.35;
    this.by += (Y - this.by) * 0.35;
    this.box = [this.bx, this.by, this.bx + w, this.by + t];
    B.style.transform = `translate(${this.bx}px,${this.by}px)`;
    B.style.setProperty('--tail', clamp(h.x - this.bx, 18, w - 18) + 'px');
    B.classList.toggle('no-tail', !up || this.by + t > h.y - S * 0.2 * n);
  }
}
