// Who they are and what they do. Every activity is a small script (a generator): it yields seconds to wait, or a function to wait for.
// Nothing is a loop: an activity is drawn by personality, mood and novelty, its details are random, and what was used lately is remembered between visits.
import { rnd, chance, clamp, any } from './stage.js';
import { LINES, TALKS, REPLIES, CHAT_ANY } from './lines.js';
import { Prop } from './props.js';

const store = {
  get(k, d) {
    try {
      return JSON.parse(localStorage.getItem('lv:' + k)) ?? d;
    } catch {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem('lv:' + k, JSON.stringify(v));
    } catch {}
  },
};
const TAU = Math.PI * 2,
  side = () => (chance(0.5) ? 1 : -1),
  int = (a, b) => Math.floor(rnd(a, b + 1));

export class Run {
  constructor(g) {
    this.g = g;
    this.w = 0;
    this.f = null;
    this.done = false;
  }
  step(dt) {
    for (let n = 0; n < 40 && !this.done; n++) {
      if (this.f) {
        if (!this.f(dt)) return false;
        this.f = null;
      } else if (this.w > 0) {
        this.w -= dt;
        if (this.w > 0) return false;
      }
      const r = this.g.next();
      if (r.done) this.done = true;
      else if (typeof r.value === 'function') this.f = r.value;
      else this.w = r.value || 0.001;
      dt = 0;
    }
    return this.done;
  }
  stop() {
    if (!this.done) {
      this.done = true;
      this.g.return();
    }
  }
}
function* par(...gs) {
  const r = gs.map((g) => new Run(g));
  try {
    yield (dt) => r.map((x) => x.step(dt)).every(Boolean);
  } finally {
    r.forEach((x) => x.stop());
  }
}

// a shuffled deck that never deals the same card until all the others were dealt
class Decks {
  constructor() {
    this.used = store.get('decks', {});
  }
  draw(key, list) {
    let u = (this.used[key] || []).filter((i) => i < list.length);
    if (u.length >= list.length) u = list.length > 2 ? u.slice(-Math.ceil(list.length / 3)) : u.slice(-1);
    let free = list.map((_, i) => i).filter((i) => !u.includes(i));
    if (!free.length) free = list.map((_, i) => i);
    const i = any(free);
    u.push(i);
    this.used[key] = u;
    store.set('decks', this.used);
    return list[i];
  }
}

// ---------- small gestures, mixed in everywhere
const beat = {
  *wave(a) {
    const n = int(2, 4);
    for (let i = 0; i < n * 2; i++) {
      a.hands(null, [i % 2 ? 0.56 : 0.34, 1.42, 0.22]);
      yield 0.15;
    }
    a.hands(null, null);
  },
  *nod(a) {
    for (let i = 0; i < int(2, 3); i++) {
      a.body.head.x.t = 0.28;
      yield 0.16;
      a.body.head.x.t = -0.05;
      yield 0.16;
    }
    a.body.head.x.t = 0;
  },
  *shake(a) {
    for (let i = 0; i < int(2, 3); i++) {
      a.body.head.y.t = 0.4;
      yield 0.17;
      a.body.head.y.t = -0.4;
      yield 0.17;
    }
    a.body.head.y.t = 0;
  },
  *scratch(a) {
    a.body.head.z.t = -0.2;
    for (let i = 0; i < int(3, 6); i++) {
      a.hands(null, [0.2, 1.5 + (i % 2) * 0.06, 0.18, 'h']);
      yield 0.13;
    }
    a.hands(null, null);
    a.body.head.z.t = 0;
  },
  *tilt(a) {
    a.body.head.z.t = 0.3 * side();
    yield rnd(0.7, 1.5);
    a.body.head.z.t = 0;
  },
  *hips(a) {
    a.hands([0.26, 0.72, 0.1], [0.26, 0.72, 0.1]);
    yield rnd(1, 2);
    a.hands(null, null);
  },
  *shrug(a) {
    a.hands([0.48, 0.98, 0.24], [0.48, 0.98, 0.24]);
    a.body.head.z.t = 0.16 * side();
    yield 0.9;
    a.hands(null, null);
    a.body.head.z.t = 0;
  },
  *glasses(a) {
    if (a.name !== 'gabai') return yield* beat.tilt(a);
    a.body.glassSlip.t = 0.5;
    a.hands(null, [0.17, 1.28, 0.42, 'h']);
    yield 0.45;
    a.body.glassSlip.t = 0;
    a.body.glintT = 0;
    yield 0.5;
    a.hands(null, null);
  },
  *giggle(a) {
    a.face('laugh');
    a.hands([0.02, 1.0, 0.4], [0.04, 0.94, 0.4]);
    for (let i = 0; i < int(4, 7); i++) {
      a.body.squash.v += i % 2 ? 1.4 : -1.4;
      yield 0.11;
    }
    a.hands(null, null);
    a.face('happy');
  },
  *lookAround(a) {
    for (let i = 0; i < int(2, 3); i++) {
      const h = a.head2;
      a.look = { x: h.x + rnd(-500, 500), y: h.y + rnd(-160, 200) };
      yield rnd(0.5, 1.1);
    }
    a.look = null;
  },
  *wiggle(a) {
    for (let i = 0; i < 6; i++) {
      a.body.sp.z.t = i % 2 ? 0.16 : -0.16;
      yield 0.11;
    }
    a.body.sp.z.t = 0;
  },
  *hop(a) {
    a.hop(rnd(1.3, 1.9));
    yield () => a.air <= 0;
    yield 0.1;
  },
  *chest(a) {
    a.hands(null, [0.0, 0.98, 0.4]);
    yield 0.7;
    a.hands(null, null);
  },
  *facepalm(a) {
    a.hands(null, [0.02, 1.36, 0.46, 'h']);
    a.body.head.x.t = 0.25;
    yield rnd(0.9, 1.5);
    a.hands(null, null);
    a.body.head.x.t = 0;
  },
};
const TICS = {
  riki: ['tilt', 'hop', 'wiggle', 'lookAround', 'wave', 'scratch', 'chest', 'nod'],
  gabai: ['glasses', 'glasses', 'hips', 'scratch', 'lookAround', 'shrug', 'nod', 'facepalm'],
};

const MOVES = {
  *bop(a, t) {
    for (let i = 0; i < 4; i++) {
      a.body.sp.hip.t = i % 2 ? 0 : -0.1;
      a.hands(i % 2 ? [0.4, 1.3, 0.2] : [0.36, 0.9, 0.3], i % 2 ? [0.36, 0.9, 0.3] : [0.4, 1.3, 0.2]);
      yield t / 2;
    }
  },
  *spin(a, t) {
    a.hands([0.5, 1.1, 0.1], [0.5, 1.1, 0.1]);
    a.turn('y', TAU * side(), t * 1.8);
    yield t * 2;
  },
  *disco(a, t) {
    for (let i = 0; i < 4; i++) {
      a.hands(null, i % 2 ? [0.0, 0.78, 0.4] : [0.52, 1.48, 0.16]);
      a.body.sp.z.t = i % 2 ? -0.14 : 0.14;
      yield t / 2;
    }
  },
  *sway(a, t) {
    for (let i = 0; i < 4; i++) {
      const k = i % 2;
      a.hands(k ? [0.5, 1.46, 0.1] : [0.1, 1.5, 0.1], k ? [0.1, 1.5, 0.1] : [0.5, 1.46, 0.1]);
      a.body.sp.z.t = k ? 0.2 : -0.2;
      yield t / 2;
    }
  },
  *robot(a, t) {
    for (let i = 0; i < 4; i++) {
      a.turned = [0.6, -0.6, 0.3, 0][i];
      a.hands(i % 2 ? [0.34, 1.3, 0.3] : [0.34, 0.8, 0.4], i % 2 ? [0.34, 0.8, 0.4] : [0.34, 1.3, 0.3], 400);
      a.body.head.y.t = i % 2 ? 0.4 : -0.4;
      yield t / 2;
    }
    a.turned = 0;
  },
  *squat(a, t) {
    for (let i = 0; i < 4; i++) {
      a.body.sp.hip.t = i % 2 ? 0 : -0.26;
      a.hands([0.3, 1.0, 0.4], [0.3, 1.0, 0.4]);
      yield t / 2;
    }
  },
  *jump(a, t) {
    a.hands([0.36, 1.44, 0.12], [0.36, 1.44, 0.12]);
    a.hop(1.5);
    yield t * 1.4;
  },
  *twist(a, t) {
    for (let i = 0; i < 4; i++) {
      a.body.sp.y.t = i % 2 ? 0.5 : -0.5;
      a.body.sp.hip.t = -0.08;
      a.hands([0.34, 0.96, 0.3], [0.34, 0.96, 0.3]);
      yield t / 2;
    }
  },
  *floss(a, t) {
    for (let i = 0; i < 6; i++) {
      const k = i % 2;
      a.hands(k ? [0.5, 0.7, 0.16] : [-0.22, 0.7, 0.32], k ? [-0.22, 0.7, 0.32] : [0.5, 0.7, 0.16], 260);
      a.body.sp.z.t = k ? 0.1 : -0.1;
      yield t / 3;
    }
  },
  *clap(a, t) {
    for (let i = 0; i < 4; i++) {
      const k = i % 2 ? 0.22 : 0.02;
      a.hands([k, 1.16, 0.42], [k, 1.16, 0.42], 300);
      if (!(i % 2)) a.st.voice.noise(0.05, 0.08, 2400, 900);
      yield t / 2;
    }
  },
  *kick(a, t) {
    for (const s of [1, -1]) {
      a.body.feet(s > 0 ? [0.34, 0.36, 0.2, 0] : null, s < 0 ? [0.34, 0.36, 0.2, 0] : null);
      a.hands(s > 0 ? [0.3, 0.9, 0.3] : [0.5, 1.2, 0.1], s > 0 ? [0.5, 1.2, 0.1] : [0.3, 0.9, 0.3]);
      yield t;
    }
    a.body.feet(null, null);
  },
};
function* dance(a, n = int(5, 9), t = rnd(0.36, 0.54), tune = null) {
  // a new choreography every time
  const keys = Object.keys(MOVES),
    scale = tune || Array.from({ length: 6 }, () => any([262, 294, 330, 392, 440, 523, 587]));
  let last,
    T0 = a.st.time,
    k = 0;
  const m = new Run(
    (function* () {
      for (let i = 0; i < n; i++) {
        let x;
        do x = any(keys);
        while (x === last);
        last = x;
        yield* MOVES[x](a, t);
        a.body.sp.z.t = a.body.sp.y.t = a.body.sp.hip.t = 0;
        a.body.head.y.t = 0;
      }
    })(),
  );
  try {
    yield (dt) => {
      if (a.st.time - T0 > (k * t) / 2) {
        if (tune !== 0) {
          a.st.voice.tone(scale[(k * 5 + (k >> 2)) % 6] / (k % 4 ? 1 : 2), scale[(k * 5 + (k >> 2)) % 6] / (k % 4 ? 1 : 2), 0.14, 0.045, 'triangle');
          if (k % 3 === 0) a.st.emote(a.x + rnd(-40, 40), a.head2.y - 10, any(['♪', '♫', '♬']), 'note');
        }
        k++;
      }
      return m.step(dt);
    };
  } finally {
    m.stop();
    a.turned = 0;
  }
}

// what is done standing or sitting on something
const STANDS = /^(stroll|sit|trip|dance|acrobat|nothing|lie|read|sip|scope|plane|juggle|moonhops|statue|lecture|airguitar|launch|roll|surf|moonwalk)$/;
// ---------- what each of them likes to do alone: [weight riki, weight gabai, wildness, what it is called, script]
const SOLO = {
  stroll: [
    8,
    9,
    0,
    'מטייל/ת',
    function* (a, m) {
      const g = m.gait();
      yield* a.goTo(a.st.site(a, chance(0.6) ? ['floor'] : ['floor', 'ledge'], a.st.size), { gait: g });
      for (let i = 0; i < int(0, 2); i++) {
        yield* m.tic();
        yield* a.goTo(a.st.site(a, ['floor', 'ledge'], a.st.size), { gait: chance(0.6) ? g : m.gait() });
      }
      if (chance(0.3)) yield* m.chatter('idle');
    },
  ],
  roam: [
    8,
    6,
    1,
    'מרחף/ת בנחת',
    function* (a, m) {
      for (let i = 0; i < int(2, 4); i++) {
        const s = a.st.site(a, ['air'], a.st.size * 1.5);
        yield* a.flyTo(s.x, s.y, { style: any(['plain', 'plain', 'wave', 'spiral', 'zig']), speed: rnd(220, 520) });
        if (chance(0.55)) yield* m.tic();
      }
    },
  ],
  hero: [
    5,
    4,
    2,
    'טס/ה כמו גיבור/ת על',
    function* (a, m) {
      const st = a.st,
        S = st.size;
      a.lift();
      a.face(m.is('gabai') ? 'proud' : 'star');
      a.hands([0.12, 1.62, 0.3], [0.42, 0.7, 0.0]);
      a.body.feet([0.12, 0.2, -0.12, 0.8], [0.12, 0.2, -0.2, 0.9]);
      const d = side(),
        P = [
          [0.92, 0.35],
          [0.75, 0.16],
          [0.25, 0.2],
          [0.08, 0.5],
          [0.3, 0.72],
        ]
          .map((p) => [d > 0 ? p[0] : 1 - p[0], p[1] + rnd(-0.08, 0.08)])
          .slice(0, int(3, 5));
      for (const p of P) yield* a.flyTo(p[0] * st.w, Math.max(S * 1.2, p[1] * st.h), { speed: rnd(620, 900), near: S * 0.4 });
      a.hands([0.26, 0.72, 0.1], [0.26, 0.72, 0.1]);
      yield 0.8;
    },
  ],
  loops: [
    5,
    3,
    2,
    'עושה לופים',
    function* (a, m) {
      const n = int(1, 3),
        d = side();
      a.lift();
      a.face(chance(0.5) ? 'joy' : 'proud');
      for (let i = 0; i < n; i++) {
        a.turn('z', -TAU * d, 0.85);
        const cx = a.x + d * a.st.size * 0.5;
        yield* a.flyTo(cx, a.y - rnd(20, 70), { speed: 480, max: 0.9 });
        yield 0.12;
      }
      if (chance(0.4)) {
        a.face('dizzy');
        yield 1.1;
      }
    },
  ],
  upside: [
    3,
    5,
    1,
    'תלוי/ה במהופך',
    function* (a, m) {
      const s = a.st.site(a, ['air']);
      yield* a.flyTo(s.x, s.y);
      a.keepRoll = true;
      a.body.roll.t = Math.PI * side();
      a.look = 'user';
      a.face(m.is('gabai') ? 'smug' : 'curious');
      yield 1;
      if (chance(0.6)) a.hands([-0.02, 0.9, 0.36], [-0.04, 0.84, 0.38]);
      if (chance(0.5)) yield* m.chatter('idle');
      yield rnd(1.4, 3.2);
      a.keepRoll = false;
    },
  ],
  sit: [
    6,
    6,
    0,
    'יושב/ת ונח/ה',
    function* (a, m) {
      yield* a.goTo(a.st.seat(a, ['ledge', 'ledge', 'floor']));
      a.sitDown();
      a.face('calm');
      const T = a.st.time + rnd(5, 11);
      while (a.st.time < T) {
        yield rnd(0.9, 2.4);
        if (chance(0.35)) {
          a.body.head.z.t = rnd(-0.25, 0.25);
          a.face(any(['calm', 'happy', 'think', m.is('gabai') ? 'smug' : 'curious']));
        }
        if (chance(0.1)) yield* m.chatter('idle');
      }
    },
  ],
  peek: [
    6,
    4,
    1,
    'מציץ/ה מהקצה',
    function* (a, m) {
      const st = a.st,
        S = st.size,
        d = side();
      yield* a.flyTo(d > 0 ? st.w + S * 0.7 : -S * 0.7, rnd(S * 1.4, st.h - S * 0.2), { edge: true, speed: 560 });
      yield rnd(0.5, 1.6);
      const e = side(),
        y = rnd(S * 1.4, st.h - S * 0.1);
      a.x = e > 0 ? st.w + S * 0.7 : -S * 0.7;
      a.y = y;
      a.tx = a.x;
      a.ty = y;
      a.keepRoll = true;
      a.body.roll.t = e * 0.55;
      a.faceDir = -e * 0.3;
      a.look = 'user';
      a.face('curious');
      yield* a.flyTo(e > 0 ? st.w - S * 0.06 : S * 0.06, y, { edge: true, speed: 260, max: 2 });
      yield rnd(0.7, 1.6);
      if (chance(0.5)) {
        yield* a.flyTo(e > 0 ? st.w + S * 0.5 : -S * 0.5, y, { edge: true, speed: 700, max: 1 });
        yield rnd(0.3, 0.9);
        yield* a.flyTo(e > 0 ? st.w - S * 0.1 : S * 0.1, y + rnd(-50, 50), { edge: true, speed: 380, max: 1.4 });
        yield 0.5;
      }
      a.face('happy');
      yield* beat.wave(a);
      a.keepRoll = false;
      a.faceDir = null;
      yield* a.flyTo(st.w / 2 + e * st.w * 0.3, y, { edge: true });
    },
  ],
  trip: [
    4,
    4,
    1,
    'מועד/ת',
    function* (a, m) {
      yield* a.goTo(a.st.site(a, ['floor'], a.st.size));
      const d = side();
      a.face(m.is('gabai') ? 'proud' : 'happy');
      yield* a.walkTo(a.x + d * a.st.size * rnd(0.8, 1.5), { gait: 'strut', max: 2.2 });
      a.face('scared');
      a.hands([0.4, 1.2, 0.4], [0.4, 1.2, 0.4], 260);
      a.keepRoll = true;
      a.body.roll.t = -d * 1.45;
      a.low = 0.5;
      a.vx = 0;
      a.st.voice.boing();
      yield 0.42;
      a.body.squash.v -= 5;
      a.st.voice.thud(700);
      a.st.sparks.burst(a.x + d * 50, a.y - 6, 9, 'star', ['#ffd166', '#fff'], 150, 13);
      a.face('dizzy');
      yield rnd(0.9, 1.6);
      a.keepRoll = false;
      a.body.roll.t = 0;
      a.low = 0;
      a.hands(null, null);
      yield 0.5;
      a.look = 'user';
      yield* m.chatter('trip', 1);
      if (chance(0.5)) yield* a.walkTo(a.x - d * a.st.size * 0.6, { gait: 'tiptoe' });
    },
  ],
  jetfail: [
    3,
    4,
    3,
    'נלחם/ת בסילון תקול',
    function* (a, m) {
      a.lift();
      yield* a.flyTo(a.x, a.y - a.st.size * 0.5, { max: 1.2 });
      a.face('confused');
      for (let i = 0; i < 3; i++) {
        a.st.voice.puff();
        a.st.sparks.burst(a.x, a.y - a.st.size * 0.4, 9, 'smoke', ['#8f96a8', '#5f6678', '#c4c9d6'], 90, 26);
        a.body.squash.v += 3;
        yield rnd(0.2, 0.5);
      }
      a.face('scared');
      m.quick('jet');
      for (let i = 0; i < int(2, 4); i++) {
        a.turn('z', TAU * side(), 0.6);
        const s = a.st.site(a, ['air'], a.st.size);
        yield* a.flyTo(s.x, s.y, { style: 'crazy', speed: 900, max: 1 });
        a.st.sparks.burst(a.x, a.y - a.st.size * 0.4, 5, 'smoke', ['#8f96a8', '#5f6678'], 80, 24);
      }
      yield* a.drop();
      a.face('dizzy');
      yield 1.4;
      yield* chance(0.5) ? beat.shake(a) : beat.shrug(a);
    },
  ],
  dance: [
    6,
    3,
    2,
    'רוקד/ת',
    function* (a, m) {
      if (chance(0.7)) yield* a.goTo(a.st.site(a, ['floor', 'ledge']));
      a.face(m.is('gabai') ? 'smug' : 'joy');
      if (chance(0.35)) m.quick('dance');
      yield* dance(a);
      a.hands([0.36, 1.44, 0.12], [0.36, 1.44, 0.12]);
      yield 0.6;
    },
  ],
  chase: [
    8,
    5,
    2,
    'רודף/ת אחרי העכבר',
    function* (a, m) {
      const st = a.st,
        p = st.pointer;
      if (p.touch || st.time - p.t > 8) return;
      a.face('curious');
      a.look = p;
      yield rnd(0.4, 0.9);
      a.lift();
      a.look = p;
      let got = 0;
      for (let i = 0; i < int(3, 6) && !got; i++) {
        const T = st.time;
        a.style = 'plain';
        a.speed = rnd(520, 820);
        yield () => {
          a.tx = p.x + (a.x > p.x ? 1 : -1) * st.size * 0.3;
          a.ty = p.y + st.size * 0.62;
          const d = Math.hypot(p.x - a.x, p.y - a.y + st.size * 0.6);
          if (d < st.size * 0.45 && p.v < 14 && st.time - T > 0.5) got = 1;
          return got || st.time - T > 1.3;
        };
        if (got) break;
        a.face(any(['joy', 'curious', 'wow']));
        a.hands([0.3, 1.3, 0.4], [0.3, 1.3, 0.4]);
        a.body.squash.v += 3;
        yield 0.18;
        a.hands(null, null);
      }
      if (got) {
        const h = p.x > a.x;
        a.hands(h ? [0.34, 1.1, 0.36] : null, h ? null : [0.34, 1.1, 0.36]);
        a.face('joy');
        st.sparks.burst(p.x, p.y, 14, 'star', ['#ffd166', '#ff8fa3', '#8fd3e8'], 190, 15);
        st.voice.pop();
        yield* m.chatter('cursor', 0.7);
      } else {
        a.face('sad');
        yield* m.chatter('miss', 0.7);
        yield 0.6;
      }
    },
  ],
  acrobat: [
    4,
    3,
    2,
    'עושה אקרובטיקה',
    function* (a, m) {
      yield* a.goTo(a.st.site(a, ['floor']));
      for (let i = 0; i < int(1, 3); i++) {
        const d = side(),
          k = int(0, 3);
        a.face('proud');
        if (k === 0) {
          a.hands([0.3, 1.5, 0.2], [0.3, 1.5, 0.2]);
          a.hop(2.5);
          a.turn('x', -TAU, 0.72);
          yield () => a.air <= 0;
        } else if (k === 1) {
          a.hands([0.55, 1.35, 0.05], [0.55, 1.35, 0.05]);
          a.body.feet([0.4, 0.2, 0, 0], [0.4, 0.2, 0, 0]);
          a.hop(1.2);
          a.turn('z', -TAU * d, 0.85);
          const x0 = a.x,
            T = a.st.time;
          yield () => {
            const t = clamp((a.st.time - T) / 0.85, 0, 1);
            a.x = clamp(x0 + d * a.st.size * 1.3 * t, 30, a.st.w - 30);
            return t >= 1;
          };
          a.body.feet(null, null);
        } else if (k === 2) {
          a.hop(1.6);
          a.turn('y', TAU * 2 * d, 0.95);
          a.hands([0.06, 1.55, 0.1], [0.06, 1.55, 0.1]);
          yield 1;
        } else {
          a.keepRoll = true;
          a.hands([0.2, 1.66, 0.16], [0.2, 1.66, 0.16]);
          a.body.roll.t = Math.PI * d;
          yield 0.7;
          for (let q = 0; q < int(4, 9); q++) {
            a.body.feet([0.12, 0.16 + 0.1 * (q % 2), 0.1, 0.3], [0.12, 0.16 + 0.1 * ((q + 1) % 2), 0.1, 0.3]);
            yield 0.22;
          }
          a.body.roll.t = 0;
          a.keepRoll = false;
          a.body.feet(null, null);
          yield 0.5;
        }
        a.hands(null, null);
        yield rnd(0.2, 0.6);
      }
      a.look = 'user';
      a.hands([0.5, 1.2, 0.1], [0.5, 1.2, 0.1]);
      a.face(m.is('gabai') ? 'smug' : 'joy');
      yield 1;
    },
  ],
  glass: [
    4,
    5,
    1,
    'דופק/ת על המסך',
    function* (a, m) {
      const st = a.st,
        s = [0.22, 0.36, 0.5, 0.64, 0.78].map((k) => ({ x: st.w * k, c: st.cost(st.w * k, st.h * 0.62) + rnd(0.2) })).sort((p, q) => p.c - q.c)[0];
      if (s.c > 0.6) return;
      yield* a.flyTo(s.x, st.h * 0.62, { max: 3 });
      a.nearT = rnd(1.55, 1.95);
      a.ty = Math.min(st.h * 0.9, a.y + st.size * 0.55);
      a.look = 'user';
      a.face('curious');
      yield 1.1;
      for (let i = 0; i < int(2, 4); i++) {
        a.hands(null, [0.16, 1.22, 0.62], 340);
        yield 0.1;
        st.voice.tap();
        a.hands(null, [0.18, 1.18, 0.4], 260);
        yield 0.16;
      }
      yield* m.chatter('glass', 0.8);
      a.hands([0.2, 1.2, 0.5], [0.2, 1.2, 0.5]);
      a.body.head.z.t = rnd(-0.3, 0.3);
      yield rnd(0.8, 1.8);
      a.nearT = 1;
      a.hands(null, null);
    },
  ],
  nothing: [
    9,
    10,
    0,
    'יושב/ת ולא עושה כלום',
    function* (a, m) {
      yield* a.goTo(a.st.seat(a, ['ledge', 'ledge', 'floor']));
      a.sitDown();
      a.face('calm');
      const T = a.st.time + rnd(12, 28);
      let said = !chance(0.3);
      while (a.st.time < T) {
        yield rnd(2.5, 6);
        a.body.head.z.t = rnd(-0.14, 0.14);
        a.face(any(['calm', 'calm', 'happy', 'think']));
        if (!said && a.st.time > T - 14) {
          said = true;
          yield* m.chatter('nothing');
        }
      }
    },
  ],
  lie: [
    4,
    6,
    0,
    'שוכב/ת ובוהה',
    function* (a, m) {
      yield* a.goTo(a.st.site(a, ['floor', 'ledge', 'ledge']));
      const d = side();
      a.face('calm');
      a.low = 0.5;
      a.keepRoll = true;
      a.body.roll.t = 1.4 * d;
      a.hands([0.1, 1.42, -0.1, 'h'], [0.1, 1.42, -0.1, 'h']);
      a.body.feet([0.12, 0.2, 0.06, 0.1], [0.12, 0.3, 0.22, 0.4]);
      try {
        a.look = { x: a.x + rnd(-200, 200), y: 0 };
        const T = a.st.time + rnd(9, 18);
        while (a.st.time < T) {
          yield rnd(2, 5);
          a.look = { x: rnd(a.st.w), y: rnd(a.st.h * 0.3) };
          a.face(any(['calm', 'think', 'happy']));
          if (chance(0.12)) yield* m.chatter('idle');
        }
      } finally {
        a.keepRoll = false;
        a.low = 0;
        a.body.roll.t = 0;
      }
      yield 0.4;
    },
  ],
  read: [
    8,
    7,
    0,
    'קורא/ת ספר',
    function* (a, m) {
      yield* a.goTo(a.st.seat(a, ['ledge', 'floor']));
      a.sitDown();
      const p = new Prop(a, 'book');
      try {
        a.hands([0.12, 0.4, 0.36], [0.12, 0.4, 0.36]);
        a.look = () => ({ x: a.x, y: a.head2.y + a.st.size * 0.5 });
        const T = a.st.time + rnd(12, 24);
        let n = 0;
        while (a.st.time < T) {
          a.face(any(m.is('gabai') ? ['flat', 'think', 'smug', 'calm'] : ['curious', 'happy', 'star', 'calm']));
          yield rnd(2.4, 5);
          a.hands([0.12, 0.4, 0.36], [0.0, 0.5, 0.44]);
          yield 0.22;
          a.st.voice.page();
          a.hands([0.12, 0.4, 0.36], [0.12, 0.4, 0.36]);
          if (++n === 2 && chance(0.6)) {
            a.look = 'user';
            yield* m.chatter('book');
            a.look = () => ({ x: a.x, y: a.head2.y + a.st.size * 0.5 });
          }
        }
      } finally {
        p.drop();
      }
    },
  ],
  sip: [
    6,
    8,
    0,
    'שותה משהו חם',
    function* (a, m) {
      yield* a.goTo(a.st.seat(a, ['ledge', 'floor']));
      if (chance(0.7)) a.sitDown();
      const p = new Prop(a, 'mug'),
        low = a.sit ? 0.4 : 0.92,
        L = a.sit ? [0.3, 0.22, 0.1] : null;
      try {
        a.hands(L, [0.14, low, 0.42]);
        a.face('calm');
        for (let i = 0; i < int(3, 5); i++) {
          yield rnd(1.6, 4);
          a.hands(L, [0.03, 1.18, 0.5, 'h']);
          p.tip = -0.5;
          a.body.head.x.t = -0.1;
          a.body.over = { shut: 0.7 };
          yield rnd(0.7, 1.1);
          p.tip = 0;
          a.body.head.x.t = 0;
          a.body.over = null;
          a.hands(L, [0.14, low, 0.42]);
          a.face(any(['happy', 'calm', m.is('gabai') ? 'smug' : 'shy']));
          if (i === 1) yield* m.chatter('mug');
        }
      } finally {
        p.drop();
        a.body.over = null;
      }
    },
  ],
  scope: [
    5,
    5,
    0,
    'מסתכל/ת בטלסקופ',
    function* (a, m) {
      yield* a.goTo(a.st.site(a, ['floor', 'ledge']));
      const d = a.x < a.st.w / 2 ? 1 : -1,
        p = new Prop(a, 'scope');
      p.dir = d;
      try {
        a.faceDir = d * 0.5;
        a.look = { x: a.x + d * 400, y: a.y - 700 };
        a.hands([0.16, 1.34, 0.42, 'h'], [0.12, 1.3, 0.44, 'h']);
        a.face('curious');
        yield rnd(2.5, 5);
        a.face(any(['star', 'wow']));
        yield* m.chatter('scope');
        yield rnd(1.5, 4);
        if (chance(0.4)) {
          p.dir = -d;
          a.faceDir = -d * 0.5;
          a.look = { x: a.x - d * 400, y: a.y - 600 };
          yield rnd(2, 4);
        }
      } finally {
        p.drop();
        a.faceDir = null;
      }
    },
  ],
  plane: [
    5,
    5,
    1,
    'מעיף/ה מטוס נייר',
    function* (a, m) {
      yield* a.goTo(a.st.site(a, ['floor', 'ledge']));
      const d = a.x < a.st.w / 2 ? 1 : -1,
        p = new Prop(a, 'plane');
      p.dir = d;
      try {
        a.hands([0.1, 0.9, 0.4], [0.1, 0.92, 0.42]);
        a.face('think');
        yield rnd(0.9, 1.6);
        a.faceDir = d * 0.8;
        a.hands(null, [0.4, 1.42, -0.05]);
        yield 0.4;
        a.hands(null, [0.34, 1.36, 0.5], 380);
        yield 0.1;
        let end = false;
        p.fly(d, () => {
          end = true;
        });
        a.look = p.at;
        a.face('joy');
        a.hands(null, null);
        a.st.voice.noise(0.3, 0.05, 1800, 500);
        yield* m.chatter('plane', 0.6);
        yield () => end;
        a.face('happy');
        yield 0.6;
        if (chance(0.5)) {
          yield* a.goTo({ k: 'floor', x: clamp(p.at.x, 60, a.st.w - 60), y: a.st.floor() });
          a.body.sp.hip.t = -0.2;
          yield 0.4;
          a.body.sp.hip.t = 0;
        }
      } finally {
        p.drop();
        a.faceDir = null;
      }
    },
  ],
  press: [
    6,
    7,
    1,
    'בודק/ת כפתור',
    function* (a, m) {
      const st = a.st,
        S = st.size;
      let best,
        bc = 0.3,
        dir;
      for (const e of document.querySelectorAll('button:not(.lv-hit),' + st.page.press)) {
        const r = e.getBoundingClientRect();
        if (r.width < 40 || r.top < S * 0.8 || r.bottom > st.h - 8) continue;
        for (const d of [1, -1]) {
          const x = d > 0 ? r.left - S * 0.32 : r.right + S * 0.32;
          if (x < S * 0.3 || x > st.w - S * 0.3) continue;
          const c = st.cost(x, r.top + r.height / 2 + S * 0.5) + rnd(0.25);
          if (c < bc) {
            bc = c;
            best = e;
            dir = d;
          }
        }
      }
      if (!best) return;
      const R = () => best.getBoundingClientRect(),
        r = R();
      yield* a.flyTo(dir > 0 ? r.left - S * 0.32 : r.right + S * 0.32, r.top + r.height / 2 + S * 0.5, { speed: 420 });
      a.faceDir = dir * 0.9;
      a.look = () => {
        const q = R();
        return { x: q.left + q.width / 2, y: q.top + q.height / 2 };
      };
      a.face('curious');
      yield rnd(0.6, 1.2);
      const n = int(1, 3);
      for (let i = 0; i < n; i++) {
        const h = dir > 0 ? 'L' : 'R',
          put = (z) => a.hands(h === 'L' ? z : null, h === 'R' ? z : null, 320);
        put([0.5, 0.92, 0.3]);
        yield 0.16;
        if (!st.soft)
          best.animate?.([{ scale: 1 }, { scale: 0.95, offset: 0.35 }, { scale: 1.02, offset: 0.7 }, { scale: 1 }], { duration: 360, easing: 'ease-out' });
        st.voice.tap();
        put([0.36, 0.92, 0.3]);
        yield rnd(0.22, 0.5);
      }
      a.hands(null, null);
      a.look = 'user';
      a.face(any(['smug', 'happy', 'shy']));
      a.faceDir = null;
      yield* m.chatter('press', 0.7);
    },
  ],
  swing: [
    5,
    3,
    1,
    'מתנדנד/ת על כרטיס',
    function* (a, m) {
      const st = a.st,
        S = st.size;
      let q,
        bc = 0.25;
      for (const e of document.querySelectorAll(st.page.ledge)) {
        const r = st.edge(e),
          in_ = r.round ? 0 : S * 0.4;
        if (r.bottom < 60 || r.bottom > st.h - S * 1.05) continue;
        for (let i = 0; i < 6; i++) {
          const x = rnd(Math.max(S * 0.5, r.left + in_), Math.min(st.w - S * 0.5, r.right - in_)),
            c = st.cost(x, r.bottom + S * 1.12) + rnd(0.1);
          if (c < bc) {
            bc = c;
            q = { e, dx: x - e.getBoundingClientRect().left };
          }
        }
      }
      if (!q) return;
      const P = () => {
        const r = q.e.getBoundingClientRect();
        return { x: r.left + q.dx, y: r.bottom };
      };
      let p = P();
      a.keepRoll = true;
      yield* a.flyTo(p.x, p.y + S * 1.1, { speed: 460 });
      if (Math.hypot(a.x - p.x, a.y - p.y - S * 1.1) > S * 0.3) {
        a.keepRoll = false;
        return;
      }
      a.mode = 'pin';
      a.hands([0.1, 1.72, 0.1], [0.1, 1.72, 0.1]);
      a.face('joy');
      a.look = 'user';
      let T = 0;
      const D = rnd(4, 8),
        L = S * 1.06;
      yield (dt) => {
        T += dt;
        p = P();
        const k = Math.min(1, T / 1.2) * Math.min(1, (D - T + 0.8) / 0.8),
          w = Math.sin(T * 3.1) * 0.42 * k,
          mid = a.body.mid * a.s;
        a.x = p.x + Math.sin(w) * (L - mid);
        a.y = p.y + 4 + Math.cos(w) * (L - mid) + mid;
        a.body.roll.t = a.body.roll.x = -w;
        a.body.feet([0.12, 0.2, -w * 0.5, 0.3], [0.12, 0.24, -w * 0.5, 0.3]);
        return T > D || p.y < 40 || p.y > st.h - S * 0.8;
      };
      a.keepRoll = false;
      a.body.feet(null, null);
      a.mode = 'fall';
      a.vx = rnd(-160, 160);
      a.vy = 0;
      yield () => a.mode === 'ground' || a.mode === 'held';
    },
  ],
  stretch: [
    3,
    4,
    0,
    'מתמתח/ת',
    function* (a) {
      a.face('yawn');
      a.hands([0.2, 1.62, 0.06], [0.2, 1.62, 0.06]);
      a.body.sp.x.t = -0.14;
      a.body.squash.v += 2;
      yield 1.3;
      a.body.sp.z.t = 0.2;
      yield 0.5;
      a.body.sp.z.t = -0.2;
      yield 0.5;
      a.body.sp.z.t = a.body.sp.x.t = 0;
      a.hands(null, null);
      a.face('happy');
      yield 0.4;
    },
  ],
  juggle: [
    5,
    4,
    1,
    'משחק/ת עם כוכב לכת',
    function* (a, m) {
      const B = a.st.ball;
      if (B.on) return;
      yield* a.goTo(a.st.site(a, ['floor', 'ledge']));
      a.look = B;
      B.show(a.x, a.y - a.st.size * 1.3, 0, 0);
      B.held = a;
      B.hand = 'R';
      a.hands(null, [0.3, 1.0, 0.36]);
      a.face('joy');
      yield 0.5;
      for (let i = 0; i < int(3, 7); i++) {
        if (B.held === 'user') return;
        const to = B.hand === 'R' ? 'L' : 'R',
          up = rnd(330, 520),
          T = (2 * up) / 900,
          p = a.handAt(to);
        B.held = null;
        B.vy = -up;
        B.vx = (p.x - B.x) / T;
        a.hands(to === 'L' ? [0.3, 1.0, 0.36] : [0.3, 0.86, 0.36], to === 'R' ? [0.3, 1.0, 0.36] : [0.3, 0.86, 0.36]);
        const t0 = a.st.time;
        yield () => a.st.time - t0 > T || B.held;
        if (B.held === 'user') return;
        if (chance(0.14)) {
          a.face('wow');
          yield 0.8;
          a.face('shy');
          yield* m.chatter('miss', 0.4);
          return;
        }
        B.held = a;
        B.hand = to;
        yield rnd(0.04, 0.16);
      }
      a.face('proud');
      yield 0.5;
      if (chance(0.5)) {
        B.held = null;
        B.vx = rnd(-420, 420);
        B.vy = -560;
        yield 0.7;
      } else B.hide();
    },
  ],
  hugplanet: [
    4,
    0,
    0,
    'מחבקת כוכב לכת',
    function* (a, m) {
      const B = a.st.ball;
      if (B.on) return;
      B.show(a.x, a.y - a.st.size * 0.6);
      B.held = a;
      B.hand = 'L';
      a.hands([0.06, 0.92, 0.44], [0.08, 0.84, 0.42]);
      a.face('shy');
      a.body.head.x.t = 0.22;
      a.body.head.z.t = -0.16;
      for (let i = 0; i < int(3, 5); i++) {
        a.st.emote(a.x + rnd(-30, 30), a.head2.y - 20, '♥', 'heart');
        yield rnd(0.5, 0.9);
      }
      B.hide();
    },
  ],
  moonhops: [
    4,
    4,
    1,
    'קופץ/ת כמו על הירח',
    function* (a, m) {
      yield* a.goTo(a.st.site(a, ['floor']));
      const d = a.x < a.st.w / 2 ? 1 : -1;
      a.slowFall = true;
      try {
        a.face('joy');
        for (let i = 0; i < int(3, 6); i++) {
          a.hands([0.5, 1.2, 0.1], [0.5, 1.2, 0.1]);
          a.body.squash.v -= 4;
          yield 0.16;
          a.mode = 'fall';
          a.ledge = null;
          a.vy = -rnd(280, 400);
          a.vx = d * rnd(90, 190);
          yield () => a.mode !== 'fall';
          if (a.mode !== 'ground') return;
          yield 0.08;
        }
      } finally {
        a.slowFall = false;
      }
    },
  ],
  inspect: [
    6,
    7,
    0,
    'קורא/ת את העמוד',
    function* (a, m) {
      const st = a.st,
        L = [...document.querySelectorAll(st.page.read)].map((e) => e.getBoundingClientRect()).filter((r) => r.top > 60 && r.bottom < st.h - 10);
      if (!L.length) return;
      // beside the words, on a side where nothing else is hidden
      const r = any(L),
        y = clamp(r.top + r.height * 0.5 + st.size * 0.55, st.size * 1.1, st.h),
        d = [-1, 1].filter((k) => {
          const u = (k < 0 ? r.left : r.right) + k * st.size * 0.34;
          return u > st.size * 0.26 && u < st.w - st.size * 0.26 && st.cost(u, y) < 0.15;
        });
      if (!d.length) return;
      const k = any(d);
      yield* a.flyTo((k < 0 ? r.left : r.right) + k * st.size * 0.34, y);
      a.faceDir = -k * 0.75;
      a.face(m.is('gabai') ? 'think' : 'curious');
      const T = st.time,
        D = rnd(2.2, 4);
      a.look = () => {
        const t = ((st.time - T) * 0.8) % 1;
        return { x: r.right - (r.right - r.left) * t, y: r.top + r.height * clamp((st.time - T) / D, 0, 1) };
      };
      if (chance(0.5)) a.hands([0.12, 0.9, 0.36], [0.1, 1.1, 0.4, 'h']);
      yield D;
      a.look = 'user';
      a.faceDir = null;
      a.face(any(['happy', 'proud', 'confused', 'wow']));
      yield* m.chatter('page', 0.75);
      yield 0.5;
    },
  ],
  sneeze: [
    3,
    3,
    1,
    'מתעטש/ת',
    function* (a, m) {
      a.face('confused');
      a.body.head.x.t = -0.25;
      yield 0.5;
      a.body.head.x.t = -0.4;
      a.hands([0.1, 1.1, 0.4], [0.1, 1.1, 0.4]);
      yield 0.6;
      a.face('scared');
      a.body.head.x.t = 0.5;
      a.lift();
      const d = side();
      a.turn('z', TAU * d * int(1, 2), 0.9);
      a.vx = d * 900;
      a.vy = -260;
      a.st.voice.noise(0.25, 0.16, 3000, 500);
      a.st.sparks.burst(a.x, a.head2.y, 16, 'smoke', ['#ffffff', '#dfe8f5'], 200, 12);
      m.quick('sneeze');
      a.tx = clamp(a.x + d * a.st.size * 1.5, 60, a.st.w - 60);
      a.ty = a.y - 40;
      yield 1.2;
      a.face('shy');
      yield* beat.shake(a);
    },
  ],
  ceiling: [
    4,
    5,
    1,
    'מטייל/ת על התקרה',
    function* (a, m) {
      const st = a.st,
        S = st.size;
      yield* a.flyTo(rnd(S, st.w - S), S * 1.15);
      a.keepRoll = true;
      a.mode = 'pin';
      const y0 = a.y,
        d = a.x < st.w / 2 ? 1 : -1;
      a.body.roll.t = Math.PI * d;
      let T = st.time;
      yield () => {
        const t = clamp((st.time - T) / 0.8, 0, 1);
        a.y = y0 + (S * 0.985 - y0) * t;
        return t >= 1;
      };
      a.face(m.is('gabai') ? 'proud' : 'wow');
      T = st.time;
      const D = rnd(2.5, 4.5);
      yield (dt) => {
        a.x = clamp(a.x + d * S * 0.42 * dt, S * 0.3, st.w - S * 0.3);
        a.ph += dt * 6.5;
        const p = a.ph,
          F = (k) => [0.105, 0.142 + 0.1 * Math.max(0, Math.sin(p + k)), 0.16 * Math.cos(p + k), 0.3 * Math.max(0, Math.sin(p + k))];
        a.body.feet(F(0), F(Math.PI));
        a.faceDir = -d * 1.0;
        return st.time - T > D;
      };
      a.faceDir = null;
      a.look = 'user';
      if (chance(0.6)) yield* m.chatter('idle');
      a.keepRoll = false;
      a.body.feet(null, null);
      yield* a.drop();
    },
  ],
  swim: [
    5,
    3,
    1,
    'שוחה בחלל',
    function* (a, m) {
      const st = a.st,
        S = st.size,
        d = a.x < st.w / 2 ? 1 : -1;
      a.lift();
      a.noJet = true;
      try {
        a.keepRoll = true;
        a.body.roll.t = -d * 1.25;
        a.face('happy');
        a.hands([0.1, 1.6, 0.2], [0.1, 1.6, 0.2]);
        for (let i = 0; i < int(4, 7); i++) {
          a.hands([0.12, 1.62, 0.2], [0.12, 1.62, 0.2]);
          a.body.feet([0.1, 0.18, 0.0, 0.5], [0.1, 0.18, 0.0, 0.5]);
          a.tx = a.x + d * 10;
          yield 0.38;
          a.hands([0.56, 1.0, 0.1], [0.56, 1.0, 0.1]);
          a.body.feet([0.26, 0.36, 0.1, 0.3], [0.26, 0.36, 0.1, 0.3]);
          a.speed = 520;
          a.tx = clamp(a.x + d * S * 0.8, S * 0.4, st.w - S * 0.4);
          a.ty = clamp(a.y + rnd(-40, 40), S * 1.2, st.h - S * 0.3);
          if (chance(0.6)) st.emote(a.x + d * 20, a.y - S * 0.8, 'o', 'bubble');
          yield 0.5;
        }
      } finally {
        a.noJet = false;
        a.keepRoll = false;
      }
    },
  ],
  statue: [
    1,
    4,
    0,
    'משחק/ת פסל',
    function* (a, m) {
      a.lift && a.mode === 'fly' && (yield* a.goTo(a.st.site(a, ['floor', 'ledge'])));
      const P = [
        [
          [0.58, 1.06, 0.3],
          [0.26, 0.72, 0.1],
        ],
        [
          [0.1, 1.1, 0.4, 'h'],
          [0.12, 0.9, 0.36],
        ],
        [
          [0.52, 1.48, 0.1],
          [0.26, 0.72, 0.1],
        ],
        [
          [0.36, 1.44, 0.12],
          [0.0, 0.98, 0.4],
        ],
      ];
      a.hands(...any(P));
      a.body.calmBody = true;
      a.face('flat');
      a.look = { x: a.head2.x, y: a.head2.y };
      yield rnd(2.5, 4.5);
      a.look = 'user';
      yield 0.5;
      a.look = { x: a.head2.x, y: a.head2.y };
      yield rnd(1, 2);
      a.body.calmBody = false;
      a.face('laugh');
      a.look = 'user';
      yield* beat.giggle(a);
    },
  ],
  lecture: [
    0,
    7,
    0,
    'מרצה לעצמו',
    function* (a, m) {
      yield* a.goTo(a.st.site(a, ['floor', 'ledge']));
      let d = side();
      a.face('smug');
      for (let i = 0; i < int(2, 4); i++) {
        yield* a.walkTo(a.x + d * a.st.size * rnd(0.4, 0.8), { max: 2.4 });
        d = -d;
        a.look = 'user';
        a.hands(null, [0.34, 1.42, 0.28]);
        if (i === 0) yield* m.chatter('idle');
        else yield* beat.glasses(a);
        yield 0.3;
        a.hands(null, null);
      }
    },
  ],
  specs: [
    0,
    5,
    0,
    'מיישר משקפיים',
    function* (a, m) {
      a.look = 'user';
      a.body.glassSlip.t = 1;
      a.face('flat');
      yield 1;
      yield* beat.glasses(a);
      a.face('smug');
      yield 0.7;
    },
  ],
  airguitar: [
    2,
    4,
    1,
    'מנגן/ת בגיטרת אוויר',
    function* (a, m) {
      yield* a.goTo(a.st.site(a, ['floor', 'ledge']));
      a.face('joy');
      a.body.sp.z.t = 0.12;
      const N = int(12, 26);
      let f = any([196, 220, 247, 262]);
      for (let i = 0; i < N; i++) {
        a.hands([0.5, 1.1 + rnd(-0.04, 0.04), 0.24], [0.02, i % 2 ? 0.72 : 0.86, 0.42], 320);
        a.body.head.x.t = i % 2 ? 0.3 : -0.1;
        if (i % 2 === 0) {
          f = clamp(f * any([0.84, 0.89, 1.12, 1.19, 1.33, 0.75]), 140, 660);
          a.st.voice.tone(f, f * 0.99, 0.22, 0.035, 'sawtooth');
        }
        if (i % 5 === 0) a.st.emote(a.x + rnd(-50, 50), a.head2.y, any(['♪', '♫', '★']), 'note');
        yield rnd(0.13, 0.22);
      }
      a.hands(null, [0.5, 1.5, 0.1]);
      a.body.head.x.t = 0;
      a.hop(1.5);
      yield 0.9;
    },
  ],
  twirl: [
    5,
    1,
    1,
    'מסתובבת לה',
    function* (a) {
      a.face('joy');
      a.hands([0.54, 1.12, 0.06], [0.54, 1.12, 0.06]);
      for (let i = 0; i < int(1, 3); i++) {
        a.turn('y', TAU * side(), rnd(0.7, 1.2));
        yield 1.15;
      }
      if (chance(0.5)) {
        a.face('dizzy');
        a.body.sp.z.t = 0.15;
        yield 0.9;
      }
    },
  ],
  launch: [
    5,
    3,
    3,
    'ממריא/ה לחלל',
    function* (a, m) {
      const st = a.st,
        S = st.size;
      yield* a.goTo(st.site(a, ['floor']));
      a.look = 'user';
      a.hands([0.14, 0.5, 0.1], [0.14, 0.5, 0.1]);
      yield* m.chatter('countdown', 1);
      a.body.sp.hip.t = -0.22;
      for (let i = 0; i < 12; i++) {
        a.jetOn = 0.4 + i * 0.07;
        a.x += i % 2 ? 2 : -2;
        st.sparks.add(a.x + rnd(-40, 40), a.y - 6, rnd(-160, 160), rnd(-20, 10), rnd(0.5, 1), rnd(18, 34), any(['#e8ebf2', '#cfd4e0', '#ffd9a0']), 'smoke');
        yield 0.07;
      }
      a.jetOn = 0;
      a.body.sp.hip.t = 0;
      a.hands([0.06, 1.68, 0.1], [0.06, 1.68, 0.1]);
      a.face('star');
      st.voice.noise(0.9, 0.2, 400, 2600);
      yield* a.flyTo(a.x, -S * 0.5, { edge: true, speed: 1300, max: 2 });
      yield rnd(0.8, 1.8);
      const w = int(0, 2);
      a.hands(null, null);
      if (w === 0) {
        a.x = rnd(S, st.w - S);
        a.y = -S * 0.2;
        a.mode = 'fall';
        a.vx = a.vy = 0;
        a.face('wow');
        a.slowFall = true;
        yield () => a.mode !== 'fall';
        a.slowFall = false;
      } else {
        a.x = w === 1 ? -S * 0.5 : st.w + S * 0.5;
        a.y = rnd(S * 1.4, st.h * 0.8);
        a.vx = a.vy = 0;
        a.face('proud');
        yield* a.flyTo(st.w * rnd(0.3, 0.7), a.y, { edge: true, speed: 700 });
      }
      a.look = 'user';
      yield 0.5;
    },
  ],
  roll: [
    4,
    2,
    2,
    'מתגלגל/ת כמו כדור',
    function* (a, m) {
      yield* a.goTo(a.st.site(a, ['floor']));
      const st = a.st,
        d = a.x < st.w / 2 ? 1 : -1,
        n = int(2, 3),
        D = n * 0.62,
        x0 = a.x,
        x1 = clamp(a.x + d * n * st.size * 1.05, 40, st.w - 40),
        T = st.time;
      a.face('joy');
      a.low = 0.26;
      a.hands([0.1, 0.7, 0.42], [0.1, 0.7, 0.42]);
      a.body.sp.x.t = 0.5;
      a.body.sp.hip.t = -0.12;
      a.body.feet([0.1, 0.42, 0.26, 0.2], [0.1, 0.42, 0.26, 0.2]);
      yield 0.3;
      a.turn('z', -TAU * d * n, D, (t) => t);
      const t0 = st.time;
      yield () => {
        const t = clamp((st.time - t0) / D, 0, 1);
        a.x = x0 + (x1 - x0) * t;
        return t >= 1;
      };
      a.low = 0;
      a.body.sp.x.t = 0;
      a.body.sp.hip.t = 0;
      a.body.feet(null, null);
      a.hands(null, null);
      a.face('dizzy');
      a.body.sp.z.t = 0.2 * d;
      yield 0.5;
      a.body.sp.z.t = -0.14 * d;
      yield 0.4;
      a.body.sp.z.t = 0;
    },
  ],
  surf: [
    4,
    4,
    2,
    'גולש/ת',
    function* (a, m) {
      yield* a.goTo(a.st.site(a, ['floor']));
      const st = a.st,
        d = a.x < st.w / 2 ? 1 : -1;
      a.faceDir = d * 0.5;
      a.hands([0.56, 1.05, 0.1], [0.56, 1.05, 0.1]);
      a.body.feet([0.24, 0.142, 0.06, 0], [0.24, 0.142, -0.06, 0]);
      a.body.sp.hip.t = -0.12;
      a.face('joy');
      a.jetOn = 0.7;
      const T = st.time;
      try {
        yield (dt) => {
          a.x = clamp(a.x + d * st.size * 2.3 * dt, 40, st.w - 40);
          a.body.sp.z.t = Math.sin(st.time * 6) * 0.16;
          if (chance(dt * 26))
            st.sparks.add(a.x - d * 30, a.y - 4, -d * rnd(40, 160), rnd(-60, -10), rnd(0.3, 0.7), rnd(9, 20), any(['#e8ebf2', '#cfe9f5']), 'smoke');
          return (a.x < 60 && d < 0) || (a.x > st.w - 60 && d > 0) || st.time - T > 3.4;
        };
      } finally {
        a.jetOn = 0;
      }
      a.faceDir = null;
      a.body.feet(null, null);
      a.hop(1.3);
      yield 0.7;
    },
  ],
  star: [
    6,
    2,
    2,
    'רודף/ת אחרי כוכב נופל',
    function* (a, m) {
      const st = a.st,
        S = st.size,
        d = side(),
        p = { x: d > 0 ? st.w * 0.05 : st.w * 0.95, y: rnd(0.1, 0.3) * st.h, vx: d * rnd(260, 380), vy: rnd(40, 90) };
      a.look = p;
      a.face('star');
      a.lift();
      a.speed = 760;
      const T = st.time,
        D = rnd(2, 3),
        hit = chance(0.6);
      yield (dt) => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (chance(dt * 45)) st.sparks.add(p.x, p.y, rnd(-20, 20), rnd(-20, 20), 0.6, rnd(12, 22), any(['#ffd166', '#fff3c4', '#ffb3c1']), 'star');
        a.tx = p.x;
        a.ty = p.y + S * 0.8;
        return st.time - T > D || p.x < 0 || p.x > st.w;
      };
      if (hit) {
        a.hands([0.08, 1.5, 0.3], [0.08, 1.5, 0.3]);
        st.sparks.burst(p.x, p.y, 20, 'star', ['#ffd166', '#fff3c4', '#ffb3c1'], 220, 16);
        st.voice.pop();
        a.face('joy');
        a.turn('y', TAU, 0.9);
        yield 1.2;
      } else {
        a.face('sad');
        yield 0.9;
      }
    },
  ],
  ponder: [
    5,
    6,
    0,
    'חושב/ת',
    function* (a, m) {
      if (chance(0.5)) yield* a.goTo(a.st.site(a, ['floor', 'ledge', 'air']));
      a.hands([0.12, 0.9, 0.36], [0.1, 1.1, 0.4, 'h']);
      a.face('think');
      a.look = { x: a.head2.x + rnd(-300, 300), y: a.head2.y - 260 };
      yield rnd(1.2, 2.6);
      if (chance(0.5)) {
        a.face(m.is('gabai') ? 'proud' : 'star');
        a.hands(null, [0.36, 1.46, 0.24]);
        a.body.squash.v += 3;
        yield 0.5;
      }
      a.look = 'user';
      yield* m.chatter('idle');
    },
  ],
  yoga: [
    3,
    2,
    0,
    'עושה יוגה',
    function* (a, m) {
      const s = a.st.site(a, ['air']);
      yield* a.flyTo(s.x, s.y);
      a.noJet = true;
      try {
        a.sit = true;
        a.body.sp.hip.t = -0.2;
        a.hands([0.36, 0.62, 0.3], [0.36, 0.62, 0.3]);
        a.body.feet([-0.06, 0.3, 0.42, 0.2], [-0.02, 0.3, 0.46, 0.2]);
        a.face('sleepy');
        a.body.over = { shut: 1 };
        a.body.breathRate = 1;
        yield rnd(2.5, 4.5);
        a.body.over = null;
        a.look = 'user';
        a.face('smug');
        yield 0.7;
        a.turn('y', TAU, 1.6);
        yield 1.7;
      } finally {
        a.noJet = false;
        a.sit = false;
      }
    },
  ],
  moonwalk: [
    3,
    4,
    1,
    'עושה מונווק',
    function* (a, m) {
      yield* a.goTo(a.st.site(a, ['floor']));
      const d = a.x < a.st.w / 2 ? 1 : -1;
      a.face('smug');
      a.hands([0.26, 0.72, 0.1], [0.1, 1.5, 0.25, 'h']);
      yield* a.walkTo(a.x + d * a.st.size * rnd(1, 2), { gait: 'moonwalk', max: 5 });
      a.turn('y', TAU, 0.7);
      yield 0.8;
      a.hands([0.56, 1.4, 0.1], [0.26, 0.72, 0.1]);
      yield 0.8;
    },
  ],
};

// ---------- together
function pairSpot(D, p, q, gap, kinds) {
  // a place with room for two, off the text
  const st = D.st,
    S = st.size,
    g = S * gap,
    m = S * 0.36;
  let best,
    bc = 1e9;
  for (let i = 0; i < 9; i++) {
    const s = st.site(p, kinds);
    for (const d of [1, -1]) {
      const x = clamp(s.x, m, st.w - m),
        x2 = x + d * g;
      if (x2 < m || x2 > st.w - m) continue;
      const c = st.cost(x, s.y) + st.cost(x2, s.y) + (d === (Math.sign(q.x - p.x) || 1) ? 0 : 0.12) + rnd(0.25);
      if (c < bc) {
        bc = c;
        best = { k: s.k === 'ledge' ? 'floor' : s.k, y: s.y, x, x2 };
      }
    }
  }
  return best || { k: 'floor', y: st.floor(), x: st.w / 2 - g / 2, x2: st.w / 2 + g / 2 };
}
function* meet(D, gap = 0.74, kinds = ['floor', 'floor', 'air']) {
  const [p, q] = chance(0.5) ? D.st.actors : [...D.st.actors].reverse(),
    s = pairSpot(D, p, q, gap, kinds);
  yield* par(p.goTo({ k: s.k, y: s.y, x: s.x }), q.goTo({ k: s.k, y: s.y, x: s.x2 }));
  D.faceEach();
  yield 0.3;
}
const DUO = {
  talk: [
    9,
    function* (D) {
      yield* meet(D);
      yield* D.dialogue();
    },
  ],
  bench: [
    9,
    function* (D) {
      const st = D.st,
        S = st.size,
        L = st.ledges().filter((l) => l.r - l.l > S * 1.7),
        [p, q] = chance(0.5) ? st.actors : [...st.actors].reverse();
      let s,
        bc = 1e9;
      for (let i = 0; i < 10; i++) {
        const l = L.length && chance(0.75) ? any(L) : null,
          x = l ? rnd(l.l + S * 0.4, l.r - S * 1.1) : rnd(S * 0.4, st.w - S * 1.1),
          y = l ? l.top : st.floor(),
          c = st.cost(x, y + (l ? S * 0.3 : 0)) + st.cost(x + S * 0.7, y + (l ? S * 0.3 : 0)) + rnd(0.3);
        if (c < bc) {
          bc = c;
          s = { k: l ? 'ledge' : 'floor', el: l?.el, x, y };
        }
      }
      const l = p.x < q.x ? p : q,
        r = st.other(l);
      yield* par(l.goTo({ ...s }), r.goTo({ ...s, x: s.x + S * 0.68 }));
      D.both((a) => {
        a.sitDown();
        a.face('calm');
        a.look = null;
      });
      if (chance(0.45)) {
        yield rnd(2, 5);
        yield* D.dialogue(true);
      }
      const T = st.time + rnd(7, 18);
      while (st.time < T) {
        yield rnd(1.8, 4.5);
        const a = any(st.actors),
          o = st.other(a),
          k = rnd();
        if (k < 0.3) {
          a.look = o.head2;
          yield rnd(0.6, 1.3);
          a.look = null;
        } else if (k < 0.5) {
          a.body.sp.z.t = (o.x > a.x ? -1 : 1) * 0.12;
          a.face('happy');
          yield rnd(1.5, 3);
          a.body.sp.z.t = 0;
        } else a.face(any(['calm', 'happy', 'think']));
      }
    },
  ],
  ball: [
    6,
    function* (D) {
      const st = D.st,
        B = st.ball,
        S = st.size;
      if (B.on) return;
      const l = chance(0.5) ? D.riki : D.gabai,
        r = st.other(l),
        c = rnd(0.35, 0.65) * st.w,
        g = Math.min(S * 1.5, st.w * 0.3);
      yield* par(
        l.goTo({ k: 'floor', x: clamp(c - g, S * 0.3, st.w), y: st.floor() }),
        r.goTo({ k: 'floor', x: clamp(c + g, 0, st.w - S * 0.3), y: st.floor() }),
      );
      l.turned = 0.5;
      r.turned = -0.5;
      B.show(l.x + S * 0.3, l.y - S * 0.5);
      let me = l,
        n = int(4, 8);
      l.look = r.look = B;
      for (let i = 0; i < n; i++) {
        const o = st.other(me),
          T = rnd(0.75, 1.05),
          head = chance(0.35),
          ty = o.y - (head ? S * 1.05 : S * 0.14);
        if (B.held === 'user') return;
        B.held = null;
        const d = me === l ? 1 : -1;
        if (B.y < me.y - S * 0.7) {
          me.hop(1.3);
          me.body.head.x.t = 0.35;
        } else me.body.feet(d > 0 ? [0.2, 0.3, 0.5, -0.2] : null, d < 0 ? [0.2, 0.3, 0.5, -0.2] : null);
        st.voice.boing();
        B.vx = (o.x - d * S * 0.26 - B.x) / T;
        B.vy = (ty - B.y) / T - (900 * T) / 2;
        me.face(any(['joy', 'happy', 'smug']));
        yield 0.22;
        me.body.feet(null, null);
        me.body.head.x.t = 0;
        const t0 = st.time;
        yield () => st.time - t0 > T - 0.22 || B.held;
        if (B.held) return;
        me = o;
        if (i > 1 && chance(0.22)) break;
      }
      me.face('scared');
      me.hands([0.4, 1.4, 0.2], [0.4, 1.4, 0.2]);
      if (chance(0.4)) {
        me.body.squash.v -= 7;
        me.face('dizzy');
        B.vx *= -0.6;
        B.vy = -300;
      }
      yield 0.9;
      const w = st.other(me);
      w.face('joy');
      me.hands(null, null);
      w.hands([0.36, 1.44, 0.12], [0.36, 1.44, 0.12]);
      w.hop(1.7);
      D.say(w, 'win');
      yield 1.4;
      D.say(me, 'lose');
      yield 2;
      B.hide();
    },
  ],
  five: [
    5,
    function* (D) {
      yield* meet(D, 0.66);
      const [l, r] = D.st.actors[0].x < D.st.actors[1].x ? D.st.actors : [...D.st.actors].reverse();
      const f = chance(0.25);
      l.hands([0.4, 1.34, 0.24], null);
      r.hands(null, f ? null : [0.4, 1.34, 0.24]);
      yield 0.4;
      if (f) {
        l.face('confused');
        r.face('smug');
        yield 0.9;
        r.face('laugh');
        r.hands(null, [0.4, 1.34, 0.24]);
        yield 0.3;
      }
      l.hands([0.5, 1.3, 0.24], null, 380);
      r.hands(null, [0.5, 1.3, 0.24], 380);
      yield 0.1;
      D.st.voice.noise(0.07, 0.2, 3000, 800);
      D.st.sparks.burst((l.x + r.x) / 2, l.y - D.st.size * 0.78, 16, 'star', ['#ffd166', '#8fd3e8', '#ff8fa3'], 200, 14);
      l.face('joy');
      r.face('joy');
      l.hop(1.4);
      r.hop(1.4);
      yield 1.1;
    },
  ],
  race: [
    5,
    function* (D) {
      const st = D.st,
        S = st.size,
        d = side(),
        x0 = d > 0 ? S * 0.4 : st.w - S * 0.4,
        x1 = d > 0 ? st.w - S * 0.4 : S * 0.4,
        A = [D.riki, D.gabai];
      yield* par(...A.map((a, i) => a.goTo({ k: 'floor', x: x0 + d * i * S * 0.5, y: st.floor() })));
      A.forEach((a, i) => {
        a.faceDir = d * 1;
        a.body.sp.x.t = 0.2;
        a.face('proud');
        a.zT = i ? -S * 0.62 : 0;
      });
      D.say(D.riki, 'countdown');
      yield 1.6;
      A.forEach((a) => {
        a.faceDir = null;
        a.face('joy');
      });
      let win;
      const slip = chance(0.3) ? any(A) : null;
      yield* par(
        ...A.map(function* (a) {
          if (a === slip) {
            yield* a.walkTo(st.w / 2, { gait: 'run' });
            a.face('dizzy');
            a.body.squash.v -= 6;
            yield 1;
          }
          yield* a.walkTo(x1 - d * (a === D.riki ? 0 : S * 0.55), { gait: 'run', speed: rnd(1.4, 2) });
          win ||= a;
        }),
      );
      A.forEach((a) => (a.zT = 0));
      win.face('joy');
      win.look = 'user';
      win.hands([0.36, 1.44, 0.12], [0.36, 1.44, 0.12]);
      win.hop(1.8);
      st.sparks.burst(win.x, win.y - S, 22, 'star', ['#ffd166', '#ff8fa3', '#8fd3e8', '#b8f2c9'], 230, 14);
      D.say(win, 'win');
      yield 1.8;
      const l = st.other(win);
      l.face(l === D.gabai ? 'annoyed' : 'happy');
      D.say(l, 'lose');
      yield 1.6;
    },
  ],
  danceoff: [
    4,
    function* (D) {
      yield* meet(D, 0.9, ['floor']);
      const A = chance(0.5) ? [D.riki, D.gabai] : [D.gabai, D.riki];
      for (const a of A) {
        const o = D.st.other(a);
        a.look = 'user';
        a.face('joy');
        o.look = a.head2;
        o.face(o === D.gabai ? 'smug' : 'wow');
        o.hands([-0.02, 0.9, 0.36], [-0.04, 0.84, 0.38]);
        yield* dance(a, int(2, 4));
        a.hands(null, null);
        o.hands(null, null);
      }
      const t = rnd(0.38, 0.5),
        keys = Object.keys(MOVES),
        seq = Array.from({ length: int(3, 5) }, () => any(keys));
      for (const k of seq) yield* par(MOVES[k](D.riki, t), MOVES[k](D.gabai, t));
      D.both((a) => {
        a.hands([0.36, 1.44, 0.12], [0.36, 1.44, 0.12]);
        a.face('joy');
      });
      yield 0.9;
    },
  ],
  seek: [
    4,
    function* (D) {
      const st = D.st,
        S = st.size,
        [a, h] = chance(0.5) ? [D.riki, D.gabai] : [D.gabai, D.riki];
      a.hands([0.08, 1.3, 0.44, 'h'], [0.08, 1.3, 0.44, 'h']);
      a.body.over = { shut: 1 };
      a.look = { x: a.x, y: a.y };
      const d = side(),
        y = rnd(S * 1.5, st.h - S * 0.2);
      yield* D.speak(a, any(['אחת... שתיים... שלוש...', 'סופרים עד שלוש! אחת, שתיים...', 'שלוש, שתיים, אחת, באים לחפש!']));
      yield* h.flyTo(d > 0 ? st.w + S * 0.7 : -S * 0.7, y, { edge: true, speed: 640, max: 3 });
      a.body.over = null;
      a.hands(null, null);
      a.look = null;
      for (let i = 0; i < int(1, 3); i++) {
        const s = st.site(a, ['floor', 'ledge', 'air'], S);
        yield* a.goTo(s, { speed: 520 });
        a.face('confused');
        yield* beat.lookAround(a);
      }
      h.look = 'user';
      h.face('laugh');
      h.keepRoll = true;
      h.body.roll.t = d * 0.5;
      yield* h.flyTo(d > 0 ? st.w - S * 0.08 : S * 0.08, y, { edge: true, speed: 200, max: 1.6 });
      a.look = h.head2;
      a.face('wow');
      yield 0.5;
      yield* a.flyTo(d > 0 ? st.w - S * 0.8 : S * 0.8, y, { speed: 800, max: 2 });
      h.keepRoll = false;
      a.face('joy');
      st.sparks.burst(h.x, h.y - S * 0.6, 12, 'star', ['#ffd166', '#8fd3e8'], 180, 13);
      yield* D.speak(a, any(['מצאתי!', 'תפסתי אותך!', 'ראיתי אותך!']));
      yield* par(beat.giggle(a), h.flyTo(d > 0 ? st.w - S * 1.7 : S * 1.7, y - 30, { edge: true }));
    },
  ],
  copy: [
    4,
    function* (D) {
      yield* meet(D);
      const P = [
        [
          [0.26, 0.72, 0.1],
          [0.26, 0.72, 0.1],
        ],
        [null, [0.52, 1.48, 0.16]],
        [
          [0.48, 0.98, 0.24],
          [0.48, 0.98, 0.24],
        ],
        [
          [0.12, 0.9, 0.36],
          [0.1, 1.1, 0.4, 'h'],
        ],
        [
          [0.36, 1.44, 0.12],
          [0.36, 1.44, 0.12],
        ],
        [[0.58, 1.06, 0.3], null],
      ]
        .sort(() => rnd() - 0.5)
        .slice(0, int(3, 5));
      D.gabai.look = 'user';
      D.gabai.face('smug');
      D.riki.face('curious');
      D.riki.look = D.gabai.head2;
      for (const p of P) {
        D.gabai.hands(...p);
        yield 0.4;
        D.riki.hands(...p);
        yield rnd(0.4, 0.9);
      }
      D.gabai.look = D.riki.head2;
      D.gabai.face('annoyed');
      yield 0.8;
      const t = any(['את מחקה אותי?', 'זה מוגן בזכויות יוצרים.', 'גם אני הייתי מחקה אותי.']);
      yield* D.speak(D.gabai, t);
      D.riki.face('laugh');
      yield* D.speak(D.riki, any([t, 'לא! אולי. כן.', 'אני לומדת מהכי טוב!']));
      yield* beat.giggle(D.riki);
    },
  ],
  tag: [
    5,
    function* (D) {
      const st = D.st,
        [a, h] = chance(0.5) ? [D.riki, D.gabai] : [D.gabai, D.riki];
      D.both((x) => {
        x.lift();
        x.face('joy');
      });
      a.look = h.head2;
      yield 0.4;
      const T = st.time,
        L = rnd(4, 7);
      let c = 0;
      yield* par(
        (function* () {
          for (; st.time - T < L && !c; ) {
            const s = st.site(h, ['air'], st.size * 2);
            yield* h.flyTo(s.x, s.y, { style: any(['plain', 'wave', 'zig']), speed: 620, max: 1.6, near: 60 });
          }
        })(),
        (function* () {
          a.speed = 660;
          yield () => {
            a.tx = h.x;
            a.ty = h.y;
            c = Math.hypot(a.x - h.x, a.y - h.y) < st.size * 0.62 && st.time - T > 1.5;
            return c || st.time - T > L;
          };
        })(),
      );
      st.sparks.burst((a.x + h.x) / 2, (a.y + h.y) / 2 - st.size * 0.5, 14, 'star', ['#ffd166', '#ff8fa3'], 190, 14);
      a.vx *= -0.3;
      a.face('laugh');
      h.face(c ? 'wow' : 'smug');
      if (c) D.say(a, 'win');
      else D.say(h, 'win');
      yield 1.8;
    },
  ],
  tower: [
    3,
    function* (D) {
      const st = D.st,
        S = st.size,
        a = D.gabai,
        h = D.riki;
      yield* a.goTo(st.site(a, ['floor']));
      a.face('flat');
      st.stack = true;
      try {
        yield* h.flyTo(a.x, a.y - S * 0.97, { speed: 420, max: 4 });
        h.mode = 'pin';
        h.face('joy');
        h.hands([0.56, 1.1, 0.1], [0.56, 1.1, 0.1]);
        a.look = h.head2;
        const T = st.time,
          L = rnd(3, 5);
        a.hands([0.5, 1.0, 0.1], [0.5, 1.0, 0.1]);
        yield (dt) => {
          const w = Math.sin(st.time * 3.4) * (4 + (st.time - T) * 5);
          a.vx = Math.cos(st.time * 2.1) * 26;
          h.x = a.x + w * 0.5;
          h.y = a.y - S * 0.97;
          h.rollAdd = w * 0.008;
          a.rollAdd = -w * 0.004;
          a.body.roll.t = a.rollAdd;
          h.body.roll.t = h.rollAdd;
          return st.time - T > L;
        };
        a.vx = 0;
        h.rollAdd = a.rollAdd = 0;
        h.mode = 'fall';
        h.vx = side() * 260;
        h.vy = -240;
        h.face('scared');
        a.face('scared');
        yield 0.3;
      } finally {
        st.stack = false;
      }
      yield () => h.mode !== 'fall';
      h.face('laugh');
      a.face('annoyed');
      yield* beat.facepalm(a);
    },
  ],
};

// ---------- one character's mind
// what cannot be stopped in the middle: a click on them then gets only a look
const WILD = new Set([
  'roll',
  'acrobat',
  'launch',
  'jetfail',
  'sneeze',
  'loops',
  'trip',
  'surf',
  'star',
  'moonhops',
  'swing',
  'plane',
  'chase',
  'duo:race',
  'duo:tag',
  'duo:seek',
  'duo:tower',
  'duo:ball',
  'duo:five',
  'exciting',
  'fast',
  'thrown',
  'dropped',
  'held',
  'hello',
  'come',
]);
// sentences worth finishing after something came in between
const KEEP = new Set(['idle', 'think', 'explain', 'page', 'book', 'mug', 'scope', 'nothing', 'press', 'plane', 'answer', 'glass']);
const TEMPER = { riki: { bore: 62, wild: 1, talk: 0.55, hurt: 0.34, calm: 0.035 }, gabai: { bore: 74, wild: 0.75, talk: 0.75, hurt: 0.26, calm: 0.028 } };
class Mind {
  constructor(D, a) {
    Object.assign(this, {
      D,
      a,
      name: a.name,
      t: TEMPER[a.name],
      joy: 0.5,
      annoy: 0,
      fond: store.get('fond:' + a.name, 0.3),
      bored: 0,
      energy: 1,
      pokes: 0,
      pri: 0,
      run: null,
      label: '',
      asleep: false,
      sulking: false,
      hold: null,
      left: null,
      cuts: 0,
      deaf: -9,
      calmFor: 0,
      said: [],
      hist: store.get('hist:' + a.name, []),
    });
    a.mind = this;
  }
  is(n) {
    return this.name === n;
  }
  get st() {
    return this.D.st;
  }
  gait() {
    const s = this.sulking ? 'sad' : this.annoy > 0.6 ? 'march' : null;
    return s || any(this.is('gabai') ? ['walk', 'strut', 'strut', 'march', 'tiptoe', 'zombie'] : ['walk', 'walk', 'tiptoe', 'run', 'march']);
  }
  // something new: the sentence is not lost, it waits until this is over
  park(pri) {
    const a = this.a,
      s = a.say;
    if (this.hold) {
      this.hold.dead = true;
      this.hold.stop();
      this.hold = null;
    }
    a.frozen = false;
    const w = pri > 1 && this.D.waits.find((w) => w.a === a);
    if (w) {
      // what waited for the other one to finish is given up, like a sentence that is cut
      w.p.over = true;
      if (w.p.keep && w.p.t > 0.5) this.left = { s: w.p, t: this.st.time };
    }
    if (!s || pri < 1) return;
    if (s.keep && s.t > 0.5 && a.speaking) {
      a.pause();
      s.over = true;
      this.left = { s, t: this.st.time };
    } else if (pri > 1 && a.speaking && !s.quip) {
      a.pause();
      s.over = true;
    }
  }
  do(g, pri = 1, label = '', key = '') {
    this.park(pri);
    if (this.D.scene && this.inScene && pri > 0) this.D.endScene();
    if (this.run) this.run.stop();
    this.sat = this.a.sit;
    this.a.relax();
    this.a.keepRoll = false;
    this.a.zT = 0;
    this.a.turned = 0;
    this.a.jetOn = 0;
    this.a.noJet = false;
    this.a.slowFall = false;
    this.a.rollAdd = 0;
    this.a.edge = false;
    if (this.a.mode === 'pin') {
      this.a.mode = 'fly';
      this.a.tx = this.a.x;
      this.a.ty = this.a.y;
    }
    this.asleep = false;
    this.run = new Run(g);
    this.pri = pri;
    this.label = label;
    this.key = key;
    this.D.log?.(this.name, key || label);
  }
  free() {
    return !this.inScene && this.pri <= 1 && !this.asleep && !this.hold && !this.a.speaking && !this.left && !this.D.waits.some((w) => w.a === this.a);
  }
  *tic() {
    const k = any(TICS[this.name].filter((x) => x !== this.lastTic));
    this.lastTic = k;
    yield* beat[k](this.a);
  }
  // speech that fits the moment; idle chatter keeps its distance so it never becomes noise
  *chatter(ctx, p) {
    const D = this.D;
    if (p === undefined ? D.quiet || D.busy() || this.st.time - D.lastTalk < D.gap : D.quiet || !chance(p)) return;
    yield* this.sayIn(ctx);
  }
  line(ctx) {
    let e;
    for (let i = 0; i < 4; i++) {
      e = this.D.deck.draw(this.name + '.' + ctx, LINES[this.name][ctx]);
      if (!this.said.includes(e[0])) break;
    }
    this.said.push(e[0]);
    if (this.said.length > 14) this.said.shift();
    return e;
  }
  *sayIn(ctx) {
    const x = ctx === 'idle' && this.D.fresh[this.name].length && chance(0.6) ? this.D.fresh[this.name].shift() : null,
      e = x || this.line(ctx);
    if (e[1]) this.a.face(e[1]);
    yield* this.D.speak(this.a, e[0], KEEP.has(ctx), false, x && { re: 'face' });
  }
  // finish a sentence that something interrupted a moment ago
  *goOn() {
    const a = this.a,
      s = this.left.s;
    this.left = null;
    yield rnd(0.2, 0.6);
    a.look = 'user';
    if (chance(0.6)) yield* this.sayIn('resume');
    yield () => !this.st.other(a)?.speaking;
    a.resume(s);
    this.D.lastTalk = this.st.time + s.d - s.t;
    yield () => s.over;
    yield rnd(0.3, 0.9);
  }
  // clicked in the middle of something: stop, ask to be left alone, and go on from the same point
  cutIn(ctx) {
    const a = this.a,
      D = this.D,
      st = this.st,
      o = st.other(a),
      G = this.is('gabai'),
      self = this,
      both = this.inScene,
      h = (this.hold = new Run(
        (function* () {
          const w = a.speaking ? a : both && o.speaking ? o : null;
          if (w) yield rnd(0.1, 0.24);
          const s = w ? w.pause() : null,
            back = [a.freeze()];
          if (both) {
            back.push(o.freeze());
            o.look = a.head2;
          }
          a.look = 'user';
          const e = self.line(ctx);
          a.face(e[1] || 'annoyed');
          if (a.mode !== 'held') a.hands(null, G ? [0.3, 1.22, 0.5] : [0.22, 1.16, 0.46], 260);
          yield 0.14;
          const q = a.talk(e[0], { quip: true });
          D.lastTalk = st.time + q.d;
          yield () => q.over;
          yield rnd(0.08, 0.3);
          if (s && s.t > 0.7 && chance(0.6)) {
            const m = w.mind,
              r = m.line('resume');
            a.hands(null, null);
            w.face(r[1]);
            const z = w.talk(r[0], { quip: true });
            yield () => z.over;
          }
          if (h.dead) return;
          for (const f of back) f();
          if (s) {
            w.resume(s);
            D.lastTalk = st.time + s.d;
          }
          self.deaf = st.time + rnd(2.6, 4.2);
        })(),
      ));
    this.cuts += 1;
  }
  flinch() {
    const a = this.a,
      G = this.is('gabai');
    a.flash(
      this.pokes > 2 ? (G ? any(['annoyed', 'flat', 'angry']) : any(['sad', 'scared', 'annoyed'])) : any(['wow', 'confused', G ? 'smug' : 'shy']),
      rnd(0.6, 1.1),
    );
    if (a.mode === 'fly') a.vx += (a.x > this.st.pointer.x ? 1 : -1) * 60;
  }
  quick(ctx) {
    const s = this.a.talk(this.line(ctx)[0], { quip: true });
    this.D.lastTalk = this.st.time + s.d;
    return s;
  }
  tick(dt) {
    const D = this.D;
    this.joy += (0.5 - this.joy) * dt * 0.02;
    this.annoy = Math.max(0, this.annoy - this.t.calm * dt);
    this.pokes = Math.max(0, this.pokes - dt / 8);
    this.cuts = Math.max(0, this.cuts - dt / 14);
    this.energy = clamp(this.energy + (this.asleep ? 0.05 : -0.0025) * dt, 0.1, 1);
    this.bored = clamp((this.st.time - D.lastUser) / this.t.bore, 0, 1.3);
    const hot = this.annoy > 0.66;
    if (hot !== this.hot) {
      this.hot = hot;
      this.a.body.chestTint.set(hot ? '#ff5a4a' : this.a.body.look.chest.color);
    }
    if (this.hold) {
      const h = this.hold;
      if (h.step(dt) && this.hold === h) this.hold = null;
      return;
    }
    if (this.inScene) return;
    if (this.run && !this.run.step(dt)) return;
    this.run = null;
    this.pri = 0;
    if (this.then) {
      const f = this.then;
      this.then = null;
      return f();
    }
    this.next();
  }
  next() {
    const D = this.D;
    if (this.sulking) return this.do(this.sulk(), 4, 'נעלב/ת', 'sulk');
    if (D.toWrite.length && this.is('riki')) return this.do(this.write(), 3, 'רושם/ת במחברת', 'write');
    if (D.quiet && this.is(D.host) && D.front()) return this.do(this.attend(), 1, 'מקשיב/ה לכם', 'attend');
    if (D.quiet || D.calm) return this.do(this.rest(), 1, D.quiet ? 'יושב/ת בצד' : 'רגוע/ה', 'rest');
    if (this.left && this.st.time - this.left.t < 30) return this.do(this.goOn(), 1, 'ממשיך/ה מאיפה שעצר/ה', 'goon');
    this.left = null;
    if (this.bored >= 1) return this.do(this.sleep(), 2, 'ישן/ה', 'sleep');
    if (this.st.tilted && !this.st.tilted.by) return this.do(this.fix(), 1, 'מיישר/ת כרטיס', 'fix');
    const o = this.st.other(this.a),
      H = this.hist,
      packed = this.st.packed(); // no place to stand without words behind it: more of what is done in the air
    let best,
      bw = -1;
    for (const k in SOLO) {
      const [r, g, wild] = SOLO[k];
      let w = this.is('riki') ? r : g;
      const ago = H.length - 1 - H.lastIndexOf(k);
      if (!w || (H.includes(k) && ago < 7)) continue;
      if (k === 'chase' && (this.st.pointer.touch || this.st.time - this.st.pointer.t > 8)) continue;
      if ((k === 'juggle' || k === 'hugplanet') && this.st.ball.on) continue;
      if (o?.mind?.key === k) w *= 0.2;
      w *= clamp(ago / 16, 0.2, 1.4);
      w *= wild > 1 ? 0.3 + this.energy * 0.4 + this.joy * 0.6 : 1.1 - this.joy * 0.3;
      if (this.calmFor > 0) w *= wild ? 0.25 : 1.6;
      if (this.bored > 0.45) w *= wild ? 1.3 : k === 'stretch' ? 3 : 0.8;
      if (D.typing()) w *= wild > 1 ? 0.15 : 1;
      if (packed && STANDS.test(k)) w *= 0.06;
      w *= rnd(0.05, 1);
      if (w > bw) {
        bw = w;
        best = k;
      }
    }
    this.calmFor = SOLO[best][2] > 1 ? int(1, 3) : this.calmFor - 1;
    H.push(best);
    if (H.length > 24) H.shift();
    store.set('hist:' + this.name, H);
    const self = this;
    this.do(
      (function* () {
        if (chance(0.3)) yield* self.tic();
        yield* SOLO[best][4](self.a, self);
        self.a.relax();
        yield rnd(0.3, 1.6);
      })(),
      1,
      SOLO[best][3],
      best,
    );
  }
  // in the front row: eyes on whoever explains, a nod now and then
  *attend() {
    const a = this.a,
      st = this.st,
      D = this.D,
      s = D.front();
    yield* D.place(a);
    if (!s || a.ledge?.el !== s.el) {
      yield 0.5;
      return;
    }
    let T = 0;
    try {
      a.anchor = true;
      for (;;) {
        const f = D.front();
        if (!f || Math.abs(f.x - a.x) > 40) return;
        a.sitDown();
        a.nearT = D.close(a);
        a.look = D.typing()
          ? 'user'
          : () => {
              const p = st.pointer;
              return st.time - p.t < 5 && !p.touch ? p : { x: st.w / 2, y: st.h * 0.6 };
            };
        a.body.sp.x.t = D.typing() ? 0.16 : 0.06;
        if (this.nod) {
          this.nod = false;
          a.face('happy');
          yield* beat.nod(a);
        }
        if (st.time > T) {
          T = st.time + rnd(4, 9);
          a.face(any(D.typing() ? ['curious', 'curious', 'star'] : ['calm', 'happy', 'curious']));
          a.body.head.z.t = rnd(-0.14, 0.14);
        }
        yield 0.4;
      }
    } finally {
      a.anchor = false;
    }
  }
  *write() {
    const a = this.a,
      D = this.D,
      st = this.st,
      S = st.size,
      sat = D.quiet || this.sat;
    if (D.quiet) yield* D.place(a);
    else if (sat) a.sitDown();
    const p = new Prop(a, 'pad'),
      q = new Prop(a, 'pencil'),
      y = sat ? 0.46 : 0.98,
      L = [0.1, y, 0.42];
    let star = false;
    try {
      a.look = () => ({ x: a.x, y: a.head2.y + S * 0.5 });
      a.face('curious');
      a.hands(L, [0.05, y + 0.12, 0.47]);
      yield 0.45;
      while (D.toWrite.length) {
        const n = D.toWrite.shift(),
          T = n.solve ? 0.7 : clamp(n.text.length * 0.05, 1, 2.6),
          t0 = st.time;
        D.onWrite?.(n, T);
        let k = 0;
        yield () => {
          const t = st.time - t0;
          a.hands(L, [0.075 - (t / T) * 0.06, y + 0.12 + Math.sin(t * 19) * 0.016, 0.47]);
          if (t > k * 0.34) {
            k++;
            st.voice.noise(0.06, 0.014, 3400, 1900);
          }
          return t > T;
        };
        if (n.solve) {
          star = true;
          st.sparks.burst(a.head2.x, a.head2.y - S * 0.12, 9, 'star', ['#ffd166', '#fff3d0'], 110, 11);
          a.face('star');
        }
        yield 0.3;
      }
      a.look = 'user';
      a.face(star ? 'star' : 'proud');
      yield 0.25;
      yield* this.chatter(star ? 'solved' : 'note', star ? 0.8 : 0.4);
    } finally {
      p.drop();
      q.drop();
      a.hands(null, null);
    }
    const g = D.gabai.mind;
    if (!star && !D.quiet && !a.speaking && g.free() && chance(0.25)) g.do(g.sayIn('note'), 1, 'מציץ במחברת', 'note');
    yield 0.3;
  }
  *rest() {
    // sits in the corner with the least text, small; over text (or on a phone) only the head looks out from the edge
    const a = this.a,
      st = this.st,
      D = this.D,
      o = st.other(a),
      spot = () => D.spot(a);
    const x = spot();
    if (a.mode !== 'ground' || a.ledge || Math.abs(x - a.x) > 12) yield* a.goTo({ k: 'floor', x, y: st.floor() }, { speed: 460 });
    if (D.quiet && D.minds.every((m) => m.key === 'rest')) o.look = null;
    a.sitDown();
    a.face('calm');
    let n = 0,
      T = 0;
    try {
      a.anchor = true;
      a.look = () => {
        const p = st.pointer;
        return st.time - p.t < 6 && !p.touch ? p : { x: st.w / 2, y: st.h * 0.45 };
      };
      for (;;) {
        if (this.is(D.host) && D.front()) return;
        a.nearT = D.close(a);
        const c = st.cost(a.x, st.floor());
        // a talk beside the words of a topic is with one of them: the other goes down below the edge, and comes up when called
        a.sink = D.quiet && D.desk && !this.is(D.host) && c > 0.2 && st.floor() > st.h - 40 ? 1.15 : D.covers(a) ? 0.8 : c > 0.06 || st.w < 640 ? 0.14 : 0;
        if (Math.abs(spot() - a.x) > 40) return;
        yield 0.5;
        if (st.time > T) {
          T = st.time + rnd(5, 13);
          if (n++) {
            a.face(any(['calm', 'calm', 'happy', 'think']));
            a.body.head.z.t = rnd(-0.1, 0.1);
          }
        }
      }
    } finally {
      a.anchor = false;
      a.sink = 0;
    }
  }
  // one short reaction in the seat, without getting up
  *nudge(ctx, talk) {
    const a = this.a,
      st = this.st,
      G = this.is('gabai');
    a.look = 'user';
    a.sitDown();
    a.sink = st.w < 640 || st.cost(a.x, st.floor()) > 0.06 ? 0.12 : 0;
    if (ctx === 'correct') {
      a.face('joy');
      a.hands([0.36, 0.9, 0.2], [0.36, 0.9, 0.2]);
      a.body.squash.v += 3;
      st.sparks.burst(a.x, a.head2.y - 6, 7, 'star', ['#ffd166', '#8fd3e8'], 90, 9);
    } else if (ctx === 'wrong') {
      a.face('think');
      a.body.head.z.t = 0.22;
    } else {
      a.face(G ? 'smug' : 'happy');
      a.hands(null, [0.44, 0.86, 0.22]);
    }
    if (talk) yield* this.sayIn(ctx);
    else yield rnd(1, 1.6);
    a.sitDown();
    a.body.head.z.t = 0;
    yield 0.3;
  }
  *fix() {
    const a = this.a,
      st = this.st,
      q = st.tilted;
    q.by = this;
    const S = st.size,
      r = q.el.getBoundingClientRect(),
      d = q.deg > 0 ? 1 : -1,
      x = clamp(d > 0 ? r.right : r.left, S * 0.4, st.w - S * 0.4);
    try {
      a.look = { x, y: r.top };
      a.face('confused');
      yield rnd(0.4, 0.9);
      yield* a.flyTo(x, clamp(r.top + S * 0.5, S * 1.1, st.h), { speed: 420, max: 3 });
      a.hands([0.2, 1.4, 0.4], [0.2, 1.4, 0.4]);
      a.face('think');
      yield 0.4;
    } finally {
      st.untilt();
    }
    st.voice.tap();
    a.hands(null, null);
    a.look = 'user';
    a.face('proud');
    yield* this.chatter('tilt', 0.7);
    yield 0.4;
  }
  *sulk() {
    const a = this.a,
      st = this.st,
      S = st.size,
      t0 = st.time,
      far = st.pointer.x > st.w / 2 ? S * 0.46 : st.w - S * 0.46,
      G = this.is('gabai');
    yield* a.goTo({ k: 'floor', x: far, y: st.floor() }, { fly: chance(0.4), gait: G ? 'march' : 'sad' });
    const back = (far < st.w / 2 ? -1 : 1) * 2.3;
    a.faceDir = back;
    if (G) a.hands([-0.02, 0.9, 0.36], [-0.04, 0.84, 0.38]);
    else {
      a.sitDown();
      a.hands([0.1, 0.8, 0.4], [0.1, 0.8, 0.4]);
      a.body.head.x.t = 0.35;
    }
    const L = rnd(14, 24);
    while (st.time - t0 < L) {
      a.face(G ? 'annoyed' : 'sad');
      yield rnd(1.6, 3.4);
      const k = rnd();
      if (k < 0.35) {
        a.faceDir = back * 0.35;
        a.look = 'user';
        yield rnd(0.6, 1.3);
        a.look = null;
        a.faceDir = back;
      } else if (k < 0.5) yield* this.chatter('sulk', 0.8);
      else if (k < 0.7) {
        if (G) {
          a.body.squash.v += 3;
        } else {
          const h = a.head2;
          st.sparks.add(h.x + rnd(-12, 12), h.y, 0, 40, 0.9, 11, '#7cc7ee', 'tear');
        }
      }
    }
    this.sulking = false;
    a.faceDir = null;
    this.annoy = 0.2;
    this.pokes = 0;
    yield* this.sayIn('forgive');
  }
  *sleep() {
    const a = this.a,
      st = this.st,
      S = st.size,
      b = a.body;
    if (!this.D.quiet) {
      a.face('sleepy');
      if (chance(0.75)) yield* this.sayIn(chance(0.5) ? 'bored' : 'sleep');
    }
    a.face('yawn');
    a.hands([0.2, 1.6, 0.06], [0.02, 1.2, 0.44, 'h']);
    yield 1.4;
    a.hands(null, null);
    a.face('sleepy');
    let way = any(['sit', 'float', 'lie', 'stand']);
    const bed = way === 'sit' ? st.seat(a, ['ledge', 'floor']) : st.site(a, ['floor', 'ledge']),
      drift = function* () {
        const s = st.site(a, ['air']);
        yield* a.flyTo(s.x, s.y, { speed: 130 });
        a.noJet = true;
        a.keepRoll = true;
        b.roll.t = 0.5 * side();
        a.hands([0.42, 0.92, 0.36], [0.42, 0.92, 0.36]);
        b.feet([0.16, 0.34, 0.3, 0.4], [0.16, 0.3, 0.26, 0.4]);
      };
    // a sleeper stays for minutes: with words on every floor and shelf, the bed is in the air
    if (st.cost(bed.x, bed.y) > 0.15) way = 'float';
    if (way === 'float') yield* drift();
    else {
      yield* a.goTo(bed, { gait: 'sad' });
      if (way === 'sit') {
        a.sitDown();
        b.head.x.t = 0.4;
        b.head.z.t = 0.2 * side();
      } else if (way === 'lie') {
        a.low = 0.5;
        a.keepRoll = true;
        b.roll.t = 1.45 * side();
        a.hands([0.1, 1.2, 0.3], [0.16, 1.24, 0.3]);
        b.feet([0.12, 0.24, 0.2, 0.2], [0.12, 0.2, 0.26, 0.2]);
      } else {
        b.head.x.t = 0.45;
        b.sp.x.t = 0.12;
      }
    }
    this.asleep = true;
    this.label = 'ישן/ה';
    a.face('sleep');
    b.breathRate = 0.85;
    b.calmBody = true;
    a.look = { x: a.head2.x, y: a.head2.y + 200 };
    let t = 0;
    while (this.bored >= 1 || t < 4) {
      const d = rnd(1.1, 2.3);
      t += d;
      yield d;
      const h = a.head2;
      st.emote(h.x + S * 0.16, h.y - S * 0.2, any(['z', 'Z', 'z']), 'zzz', rnd(10, 44));
      if (chance(0.06) && !st.other(a)?.speaking) {
        a.talk(this.D.deck.draw(this.name + '.dream', LINES[this.name].dream));
      }
      if (way === 'stand' && chance(0.12)) {
        b.sp.z.t = rnd(-0.25, 0.25);
      }
      if (st.cost(a.x, a.y) > 0.2) {
        // the page moved under the sleeper: off the words, without waking up
        a.relax();
        way = 'float';
        yield* drift();
        a.face('sleep');
        a.look = { x: a.head2.x, y: a.head2.y + 200 };
      } else if (way === 'float') {
        const x = clamp(a.tx + rnd(-40, 40), S * 0.5, st.w - S * 0.5);
        if (st.cost(x, a.y) < 0.15) a.tx = x;
      }
    }
    yield* this.wakeUp(false);
  }
  *wakeUp(rude) {
    const a = this.a;
    this.asleep = false;
    this.label = 'מתעורר/ת';
    a.relax();
    a.keepRoll = false;
    a.noJet = false;
    if (rude) {
      a.face('scared');
      a.hop(1.9);
      a.hands([0.45, 1.3, 0.1], [0.45, 1.3, 0.1]);
      yield 0.6;
      a.hands(null, null);
    } else {
      a.face('sleepy');
      yield rnd(0.4, 1.2);
    }
    if (this.D.canWake) {
      this.D.canWake = false;
      yield* this.sayIn('wake');
    } else yield* beat.scratch(a);
    if (chance(0.6)) yield* SOLO.stretch[4](a, this);
  }

  // ---------- what the visitor does to them
  event(type, d) {
    const a = this.a,
      D = this.D,
      G = this.is('gabai');
    if (type === 'wait') {
      D.waits.push({ a, ...d, t: this.st.time });
      return;
    }
    if (type === 'cut') {
      d.over = true;
      if (d.keep && d.t > 0.5) this.left = { s: d, t: this.st.time };
      return;
    }
    if (type !== 'landed' && type !== 'ledgeGone') D.user();
    if (type === 'poke') return this.poke(d);
    if (type === 'pet') return this.pet();
    if (type === 'grab') {
      this.annoy += 0.06;
      this.do(this.held(), 9, 'באוויר, ביד שלכם', 'held');
      return;
    }
    if (type === 'thrown') {
      this.annoy = Math.min(1, this.annoy + (G ? 0.16 : 0.1));
      this.do(this.flung(true), 9, 'עף/ה', 'thrown');
      return;
    }
    if (type === 'dropped') {
      this.do(this.flung(false), 9, 'נופל/ת', 'dropped');
      return;
    }
    if (type === 'ledgeGone' && this.pri < 5 && !this.inScene) {
      if (this.asleep) return;
      this.do(
        (function* () {
          a.face('scared');
          yield* a.goTo(a.st.site(a, ['floor', 'ledge']));
        })(),
        2,
        'מחפש/ת מקום',
        'move',
      );
    }
  }
  *held() {
    const a = this.a,
      G = this.is('gabai');
    a.look = 'user';
    a.face(G ? 'scared' : any(['wow', 'star', 'scared']));
    yield 0.35;
    if (chance(0.8)) {
      const e = this.line('grab');
      a.face(e[1]);
      a.talk(e[0], { quip: true });
      this.D.lastTalk = this.st.time;
    }
    yield () => a.mode !== 'held';
  }
  *flung(hard) {
    const a = this.a;
    a.face(hard ? 'scared' : 'wow');
    if (hard) this.quick('thrown');
    yield () => a.mode === 'ground' || a.mode === 'held';
    if (a.mode === 'held') return;
    if (hard) {
      a.face('dizzy');
      a.body.sp.hip.t = -0.4;
      yield 1.1;
      a.body.sp.hip.t = 0;
      a.look = 'user';
      if (this.annoy > 0.7) {
        this.sulking = true;
        yield* this.sayIn('poke3');
        return;
      }
      yield* this.sayIn('land');
      yield* this.is('gabai') ? beat.glasses(a) : beat.shake(a);
    } else {
      a.face('happy');
      yield 0.3;
      if (chance(0.4)) yield* this.tic();
    }
  }
  poke(e) {
    const a = this.a,
      D = this.D,
      st = this.st,
      G = this.is('gabai');
    st.voice.pop();
    st.sparks.burst(e?.clientX || a.x, e?.clientY || a.y - st.size * 0.5, 6, 'star', ['#fff', '#ffd166'], 120, 11);
    a.body.squash.v -= 4;
    this.pokes += 1;
    this.annoy = clamp(this.annoy + (this.pokes > 2 ? this.t.hurt * (this.hold || st.time < this.deaf ? 0.3 : 0.5) : 0.05) * (1.2 - this.fond * 0.5), 0, 1);
    const self = this;
    if (D.quiet) {
      this.annoy = Math.min(this.annoy, 0.3);
      this.pokes = Math.min(this.pokes, 2);
      if (this.pri > 1 || this.hold || st.time - (this.nudged || -9) < 6) return this.flinch();
      this.nudged = st.time;
      return this.do(this.nudge('studypoke', true), 5, 'לומד/ת איתכם', 'nudge');
    }
    if (this.asleep) {
      D.canWake = true;
      this.annoy += 0.1;
      return this.do(this.wakeUp(true), 7, 'התעורר/ה בבהלה', 'wake');
    }
    if (
      this.hold ||
      this.key === 'wake' ||
      this.key === 'sulk+' ||
      this.key === 'angry' ||
      this.key === 'comfort' ||
      (this.inScene && D.minds.some((m) => m.hold))
    )
      return this.flinch();
    if (this.sulking)
      return st.time < this.deaf
        ? this.flinch()
        : ((this.deaf = st.time + 6),
          this.do(
            (function* () {
              a.face(G ? 'angry' : 'cry');
              yield* self.sayIn('sulk');
              yield* a.flyTo(a.x < st.w / 2 ? st.w - st.size * 0.5 : st.size * 0.5, st.h * 0.5, { speed: 700, max: 2 });
            })(),
            7,
            'רוצה לבד',
            'sulk+',
          ));
    // first they ask nicely, then less nicely; only after that they really leave
    if (this.cuts > 1.4 && (this.pokes > 7 || this.annoy > 0.92)) {
      this.sulking = true;
      this.joy = 0.2;
      if (!G) return D.play(D.comfort(), 'כואב לה', 'comfort');
      return this.do(
        (function* () {
          a.face('angry');
          for (let i = 0; i < 3; i++) {
            st.sparks.burst(a.head2.x, a.head2.y - st.size * 0.3, 5, 'smoke', ['#e2e5ee', '#c9cedb'], 90, 16);
          }
          a.hands([0.26, 0.72, 0.1], [0.26, 0.72, 0.1]);
          yield* self.sayIn('poke3');
          a.hands(null, null);
        })(),
        7,
        'כועס',
        'angry',
      );
    }
    if (st.time < this.deaf || WILD.has(this.key)) return this.flinch();
    if (this.key?.startsWith('poke:') && this.pokes < 2.6) return this.flinch();
    if (a.speaking || this.inScene || this.pri > 2)
      return this.cutIn(a.speaking || (this.inScene && st.other(a).speaking) ? (this.cuts < 1 ? 'stop1' : 'stop2') : this.cuts < 1 ? 'busy' : 'stop2');
    if (this.cuts > 0.5 || this.pokes > 2.6) return this.cutIn('poke2');
    this.deaf = st.time + 1.2;
    this.joy = clamp(this.joy + 0.1, 0, 1);
    const R = {
      giggle: function* () {
        yield* par(beat.giggle(a), self.sayIn('poke1'));
      },
      jump: function* () {
        a.face('wow');
        a.hop(2.2);
        yield 0.5;
        yield* self.sayIn('poke1');
      },
      spin: function* () {
        a.turn('y', TAU * side(), 0.7);
        a.face('laugh');
        yield 0.5;
        yield* self.sayIn('poke1');
      },
      back: function* () {
        a.nearT = 1.5;
        a.look = 'user';
        a.face('smug');
        yield 0.5;
        a.hands(null, [0.16, 1.2, 0.62], 340);
        yield 0.16;
        st.voice.tap();
        yield 0.3;
        a.nearT = 1;
        yield* self.sayIn('poke1');
      },
      fall: function* () {
        a.face('scared');
        if (a.mode === 'fly') {
          a.mode = 'fall';
          a.vy = -120;
          yield () => a.mode !== 'fall';
        } else {
          a.body.squash.v -= 8;
          yield 0.3;
        }
        a.face('laugh');
        yield* self.sayIn('poke1');
      },
      bow: function* () {
        a.body.sp.x.t = 0.6;
        a.hands(null, [0.0, 0.98, 0.4]);
        yield 0.6;
        a.body.sp.x.t = 0;
        yield* self.sayIn('poke1');
      },
    };
    const k = D.deck.draw(this.name + '.r1', Object.keys(R));
    this.do(R[k](), 6, 'מדגדג לו/ה', 'poke:' + k);
  }
  pet() {
    const a = this.a,
      D = this.D,
      self = this,
      was = this.sulking;
    if (this.asleep) {
      a.face('happy');
      this.st.emote(a.head2.x, a.head2.y - 30, '♥', 'heart');
      a.face('sleep');
      return;
    }
    this.sulking = false;
    this.annoy = Math.max(0, this.annoy - 0.4);
    this.pokes = 0;
    this.fond = clamp(this.fond + 0.06, 0, 1);
    store.set('fond:' + this.name, this.fond);
    this.joy = clamp(this.joy + 0.2, 0, 1);
    if (this.key === 'pet' && this.pri > 5) return;
    if (D.quiet || a.speaking || this.inScene || this.hold) {
      a.flash('shy', 1.6);
      for (let i = 0; i < 3; i++) this.st.emote(a.head2.x + rnd(-30, 30), a.head2.y - rnd(20, 40), '♥', 'heart');
      return;
    }
    this.do(
      (function* () {
        a.look = 'user';
        a.face('shy');
        a.body.head.z.t = 0.22 * side();
        a.body.sp.z.t = 0.06;
        for (let i = 0; i < int(2, 5); i++) self.st.emote(a.head2.x + rnd(-40, 40), a.head2.y - rnd(20, 50), '♥', 'heart');
        yield* self.sayIn(was ? 'forgive' : 'pet');
        yield rnd(0.4, 1.2);
        if (chance(0.4)) yield* SOLO.twirl[4](a);
      })(),
      6,
      'נהנה/ית מליטוף',
      'pet',
    );
  }
}

// ---------- the two of them, the page and the visitor
export class Director {
  constructor(st, pace = 1) {
    this.pace = pace; // above 1: longer silences between sentences and between games
    this.st = st;
    this.deck = new Decks();
    this.host = 'riki'; // who stands at the desk: the panel where somebody talks with one of them
    this.lastUser = 0;
    this.lastTalk = -99;
    this.gap = 9;
    this.quiet = false;
    this.calm = st.soft;
    this.scene = null;
    this.nextDuo = rnd(14, 24);
    this.duoHist = store.get('duo', []);
    this.typed = -99;
    this.canWake = true;
    this.sv = 0;
    this.lastFast = -99;
    this.waits = [];
    this.fresh = { riki: [], gabai: [] };
    this.shut = 0;
    this.toWrite = [];
    if (this.calm) {
      st.kT = 0.62;
      st.scale(0.62);
    }
    for (const a of st.actors) this[a.name] = a;
    this.minds = st.actors.map((a) => new Mind(this, a));
    st.onTick = (dt) => this.tick(dt);
    st.onEvent = (t) => {
      if (t === 'ball') this.user();
    };
    st.onBump = (v) => {
      if (v > 420 && !this.quiet && !this.busy() && st.time - this.lastTalk > 5 && chance(0.6)) any(this.minds).quick('bump');
    };
    const u = () => this.user();
    for (const e of ['pointermove', 'pointerdown', 'wheel', 'touchmove']) addEventListener(e, u, { passive: true });
    addEventListener('keydown', (e) => {
      u();
      if (e.target.matches?.('input,textarea')) this.type(e.target);
    });
    let ly = scrollY;
    addEventListener(
      'scroll',
      () => {
        const d = Math.abs(scrollY - ly);
        ly = scrollY;
        this.sv += d;
        u();
      },
      { passive: true },
    );
    document.addEventListener('dblclick', (e) => {
      if (!e.target.closest('button,input,textarea,a')) this.call(e.clientX, e.clientY);
    });
  }
  both(f) {
    this.st.actors.forEach(f);
  }
  user() {
    const t = this.st.time,
      away = t - this.lastUser;
    this.lastUser = t;
    if (away > 40) this.canWake = true;
  }
  typing() {
    return this.st.time - this.typed < 3;
  }
  mid() {
    return this.st.time - this.typed < 1.3;
  }
  // nobody talks over a person who is writing: a hand goes up and the line waits for a pause. No pause, and the line is given up. An answer (must) waits only for a breath
  *turn(a, must) {
    if (!this.mid()) return true;
    const st = this.st,
      m = a.mind,
      t0 = st.time,
      f = a.body.want;
    let up = false;
    yield () => {
      const w = st.time - t0;
      if (!must && !up && w > 0.8 && a.mode !== 'held') {
        up = true;
        a.look = 'user';
        a.face(m.is('gabai') ? 'flat' : 'shy');
        a.hands(null, [0.12, a.sit ? 1.14 : 1.62, 0.2]);
        a.body.squash.v += 2;
      }
      return !this.mid() || w > (must === 'talk' ? 14 : must ? 2.5 : 9);
    };
    if (up) a.hands(null, null);
    if (!must && this.mid()) {
      a.face('calm');
      this.log?.(a.name, 'gave up');
      return false;
    }
    if (up && !st.other(a)?.speaking && chance(0.55)) {
      const e = m.line('hand');
      a.face(e[1]);
      const s = a.talk(e[0], { quip: true });
      this.lastTalk = st.time + s.d;
      yield () => s.over;
      yield 0.15;
    }
    if (up) a.face(f);
    return true;
  }
  type(el) {
    const first = this.st.time - this.typed > 14;
    this.typed = this.st.time;
    if (first && !this.quiet) {
      const m = any(this.minds.filter((m) => m.free() && !m.sulking));
      if (m) {
        const a = m.a,
          r = el.getBoundingClientRect(),
          st = this.st;
        m.do(
          (function* () {
            a.face('curious');
            yield* a.flyTo(clamp(r.left + r.width * rnd(0.1, 0.9), st.size * 0.4, st.w - st.size * 0.4), clamp(r.top - 14, st.size * 1.1, st.h), {
              speed: 600,
              max: 3,
            });
            a.look = { x: r.left + r.width / 2, y: r.top + 20 };
            a.body.head.x.t = 0.2;
            yield* m.chatter('typing', 0.6);
            yield () => !m.D.typing();
          })(),
          2,
          'מציץ/ה במה שכותבים',
          'typing',
        );
      }
    }
  }
  busy() {
    return this.typing() || this.st.actors.some((a) => a.speaking);
  }
  faceEach() {
    const [p, q] = this.st.actors,
      d = Math.sign(q.x - p.x) || 1;
    p.turned = d * 0.6;
    q.turned = -d * 0.6;
    p.look = q.head2;
    q.look = p.head2;
  }
  // live: { en, re }, a sentence that was made up now: what to say aloud, and which kind of reaction fits it (REACT in lines.js)
  *speak(a, text, keep, must, live) {
    if (!(yield* this.turn(a, must))) return;
    const o = this.st.other(a),
      t0 = this.st.time;
    // nobody starts over a sentence, also not over one that was stopped and still has to be finished.
    // An answer to the learner does not wait: the other one stops in the middle and goes on later
    yield () => (!o?.speaking && !a.speaking && !this.waits.length) || must === true || this.st.time - t0 > 12;
    if (o?.speaking) {
      o.mind.park(2);
      if (o.speaking) o.hush();
    }
    const s = a.talk(text, { keep, en: live?.en, re: live?.re, log: must === true && !!this.desk && a.name === this.host });
    this.lastTalk = this.st.time + s.d;
    this.gap = rnd(9, 20) * this.pace;
    let w = 0;
    yield (dt) => {
      w += dt;
      return s.over || w > s.d + 25;
    };
  }
  // a conversation from the notebook. When something breaks it off they come back to it, from the same line
  *dialogue(seated) {
    const L = this.talkLeft && this.st.time - this.talkLeft.t < 60 ? this.talkLeft : null,
      T = L ? L.T : this.deck.draw('talks', TALKS);
    let i = L ? L.i : 0,
      done = false,
      cur = null;
    this.talkLeft = null;
    try {
      if (L && chance(0.7)) yield* this[T[i][0]].mind.sayIn('resume');
      for (let c = L?.s; i < T.length; i++, c = null) {
        if (this.typing()) {
          const t = this.st.time;
          this.both((a) => {
            a.look = 'user';
            a.face('calm');
          });
          yield () => !this.typing() || this.st.time - t > 14;
          if (this.typing()) return;
        }
        const [w, text, face] = T[i],
          a = this[w],
          o = this.st.other(a);
        a.look = o.head2;
        o.look = a.head2;
        a.face(face);
        if (!seated && chance(0.5) && text.length > 6) {
          const h = [
            [0.42, 1.0, 0.34],
            [0.5, 1.1, 0.2],
            [0.34, 1.36, 0.28],
            [0.2, 1.0, 0.4],
          ];
          a.hands(chance(0.5) ? any(h) : null, any(h));
        }
        o.face(o.name === 'riki' ? 'curious' : any(['flat', 'smug', 'calm']));
        if (c && c.t > 0.7) {
          a.resume((cur = c));
          yield () => c.over;
        } else {
          const g = this.speak(a, text, false, 'talk');
          for (const v of g) {
            if (a.say?.text === text) cur = a.say;
            yield v;
          }
        }
        if (!seated) a.hands(null, null);
        yield rnd(0.15, 0.5);
      }
      done = true;
    } finally {
      if (!done && i < T.length)
        ((this.nextDuo = rnd(1.5, 4)), (this.talkLeft = { T, i, t: this.st.time, s: cur && cur.text === T[i][1] && !cur.over ? cur : null }));
    }
    if (seated) return;
    const end = any(['laugh', 'nod', 'none']);
    if (end === 'laugh') yield* par(beat.giggle(this.riki), beat.glasses(this.gabai));
    else if (end === 'nod') yield* par(beat.nod(this.riki), beat.nod(this.gabai));
  }
  say(a, ctx) {
    a.mind.quick(ctx);
  }
  play(g, label = '', key = '') {
    this.endScene();
    for (const m of this.minds) {
      m.park(2);
      m.do((function* () {})(), 0, label, key);
      m.inScene = true;
      m.label = label;
    }
    this.scene = new Run(g);
  }
  endScene() {
    if (!this.scene) return;
    const s = this.scene;
    this.scene = null;
    s.stop();
    this.minds.forEach((m) => {
      m.inScene = false;
      m.run = null;
      m.pri = 0;
      m.a.relax();
      m.a.turned = 0;
      m.a.rollAdd = 0;
      m.a.keepRoll = false;
      m.a.edge = false;
      m.a.zT = 0;
      if (m.a.mode === 'pin') {
        m.a.mode = 'fly';
        m.a.tx = m.a.x;
        m.a.ty = m.a.y;
      }
    });
  }
  tick(dt) {
    const st = this.st;
    this.sv *= Math.exp(-dt * 4);
    if (this.sv > st.h * 1.1 && st.time - this.lastFast > 22) {
      this.lastFast = st.time;
      this.sv = 0;
      this.fast();
    }
    this.waits = this.waits.filter(({ a, p, s, t }) => {
      if (a.say) {
        p.over = true;
        return false;
      }
      if (p.over) return false;
      if ((!s.over && st.time - t < 20) || a.mind.hold || st.other(a)?.speaking) return true;
      a.resume(p);
      return false;
    });
    if (this.scene && !this.minds.some((m) => m.inScene && m.hold) && this.scene.step(dt)) this.endScene();
    for (const m of this.minds) m.tick(dt);
    if (this.toWrite.length && st.time - this.toWrite[0].t > 15) this.onWrite?.(this.toWrite.shift(), 0);
    if (!this.scene && !this.quiet && !this.calm) {
      this.nextDuo -= dt;
      if (this.nextDuo < 0 && !this.typing() && this.minds.every((m) => m.free() && !m.sulking && m.bored < 0.9)) {
        this.nextDuo = rnd(18, 38) * this.pace;
        this.duo(this.talkLeft && st.time - this.talkLeft.t < 50 ? 'talk' : undefined);
      }
    }
    st.drowsy = this.minds.every((m) => m.asleep);
    this.polite(dt);
  }
  // nobody stays on top of text or a button for long
  polite(dt) {
    if (this.quiet || this.calm) return;
    this.pt = (this.pt || 0) + dt;
    if (this.pt < 0.6) return;
    const d = this.pt;
    this.pt = 0;
    for (const m of this.minds) {
      const a = m.a;
      if (Math.hypot(a.vx, a.vy) > 60 || a.near > 1.15 || a.mode === 'held') {
        a.over = 0;
        continue;
      }
      a.over = this.st.cost(a.x, a.y) > 0.2 ? (a.over || 0) + d : 0;
      if (a.over > 3.2 && !m.hold && m.pri < 6 && !m.asleep && (m.inScene || a.speaking)) {
        // in the middle of a sentence they go on talking from a free place; a game with nobody talking just ends
        a.over = 0;
        if (this.st.actors.some((b) => b.speaking)) a.aside();
        else this.endScene();
        continue;
      }
      if (a.over > (this.typing() ? 1 : 3.2) && !m.inScene && m.pri < 6 && !a.speaking && !m.hold) {
        a.over = 0;
        const st = this.st;
        const wasAsleep = m.asleep;
        if (wasAsleep) continue;
        m.do(
          (function* () {
            yield* a.goTo(st.site(a, ['floor', 'ledge', 'air', 'air']), { speed: 380 });
          })(),
          1,
          'מפנה/ה מקום',
          'polite',
        );
      }
    }
  }
  duo(force) {
    const st = this.st,
      crowd = [0.1, 0.3, 0.5, 0.7, 0.9].reduce((c, x) => c + st.cost(st.w * x, st.floor()), 0) > 1;
    let best = force,
      bw = -1; // games that need the whole floor wait until there is no text on it
    if (!best)
      for (const k in DUO) {
        const ago = this.duoHist.length - 1 - this.duoHist.lastIndexOf(k);
        if (this.duoHist.includes(k) && ago < 4) continue;
        const w = DUO[k][0] * rnd(0.1, 1) * (crowd && /ball|race|danceoff|bench/.test(k) ? 0.02 : 1);
        if (w > bw) {
          bw = w;
          best = k;
        }
      }
    this.duoHist.push(best);
    if (this.duoHist.length > 12) this.duoHist.shift();
    store.set('duo', this.duoHist);
    this.log?.('duo', best);
    this.play(
      DUO[best][1](this),
      {
        talk: 'מדברים ביניהם',
        bench: 'יושבים יחד',
        ball: 'משחקים כדורגל',
        five: 'נותנים כיף',
        race: 'עושים תחרות ריצה',
        danceoff: 'קרב ריקודים',
        seek: 'משחקים מחבואים',
        copy: 'משחק חיקויים',
        tag: 'משחקים תופסת',
        tower: 'בונים מגדל',
      }[best],
      'duo:' + best,
    );
  }
  *comfort() {
    const r = this.riki,
      g = this.gabai,
      st = this.st,
      S = st.size,
      m = r.mind;
    r.face('cry');
    r.look = 'user';
    const T = st.time;
    yield* m.sayIn('poke3');
    const free = !g.mind.sulking;
    if (free) {
      g.face('annoyed');
      const d = r.x > st.w / 2 ? -1 : 1;
      r.zT = -S * 0.95;
      yield* par(
        r.flyTo(g.x + d * S * 0.3, g.y, { speed: 560, max: 2.6 }),
        (function* () {
          yield 0.5;
          g.look = 'user';
          g.hands([0.26, 0.72, 0.1], [0.26, 0.72, 0.1]);
        })(),
      );
      for (let i = 0; i < 4; i++) st.sparks.add(r.head2.x + rnd(-14, 14), r.head2.y, rnd(-30, 30), 30, 0.9, 11, '#7cc7ee', 'tear');
      if (chance(0.4)) yield* m.sayIn('hide');
      g.face('angry');
      yield* g.mind.sayIn('defend');
      yield 0.5;
      g.look = r.head2;
      g.face('happy');
      g.hands(null, null);
      yield* par(r.flyTo(g.x + d * S * 0.62, g.y, { speed: 160, max: 2 }));
      r.zT = 0;
      const h = d > 0 ? 'L' : 'R';
      for (let i = 0; i < 4; i++) {
        const p = [0.52, 1.4 + (i % 2) * 0.08, 0.2];
        g.hands(h === 'L' ? p : null, h === 'R' ? p : null);
        r.face('sad');
        yield 0.25;
      }
      r.face('shy');
      st.emote(r.head2.x, r.head2.y - S * 0.24, '♥', 'heart');
      g.hands(null, null);
      yield* this.speak(g, any(['הכול טוב. גם על ניוטון נפל תפוח.', 'נשימה. אצלי עוד לא חזרו מזה.', 'הם לא התכוונו. כנראה.']));
      m.annoy = 0.3;
      m.pokes = 0;
      m.sulking = st.time - T < 6;
    }
  }
  // ---------- what happens on the page
  // is there a button or a field under the place where the head looks out? then they duck
  covers(a) {
    const st = this.st,
      S = st.size,
      y = st.h;
    for (const dx of [-0.24, 0, 0.24])
      for (const dy of [0.08, 0.24, 0.4])
        for (const e of document.elementsFromPoint(clamp(a.x + dx * S, 1, st.w - 1), y - dy * S))
          if (!st.layer.contains(e) && e.closest('a,button,input,textarea,select,summary,[role=button]')) return true;
    return false;
  }
  // the side of the screen with less text in its bottom corner; it changes only when the other side is clearly better
  corner() {
    const st = this.st,
      S = st.size,
      c = (d) => {
        let v = 0;
        for (const k of [0.42, 1.16]) v += st.cost(d > 0 ? S * k : st.w - S * k, st.floor());
        return v;
      };
    if (this.desk) {
      const r = this.desk.getBoundingClientRect();
      return (this.side = r.width > st.w * 0.8 ? -1 : r.left + r.width / 2 > st.w / 2 ? 1 : -1);
    }
    const v = c(this.side || 1),
      u = c(-(this.side || 1));
    if (!this.side) this.side = v <= u ? 1 : -1;
    else if (v - u > 0.7 && st.time - (this.sideT || -99) > 20) {
      this.side = -this.side;
      this.sideT = st.time;
    }
    return this.side;
  }
  // the end of a topic: the one moment in a lesson when they get up
  topic(ctx = 'topic') {
    this.user();
    const D = this,
      st = this.st;
    if (this.scene && this.minds[0].key === 'topic') return;
    const [p, q] = ctx === 'full' || chance(0.5) ? [this.riki, this.gabai] : [this.gabai, this.riki];
    this.minds.forEach((m) => {
      m.sulking = false;
      m.joy = 1;
    });
    this.play(
      (function* () {
        D.both((a) => {
          a.sink = 0;
          a.look = 'user';
          a.face('joy');
          a.hands([0.36, 1.44, 0.12], [0.36, 1.44, 0.12]);
          a.hop(1.8);
        });
        D.confetti((p.x + q.x) / 2, p.y - st.size);
        yield 0.5;
        yield* p.mind.sayIn(ctx);
        if (!D.quiet) yield* DUO.five[1](D);
        else {
          D.both((a) => {
            a.hop(1.5);
            a.hands(null, null);
          });
          yield 0.9;
        }
      })(),
      'חוגגים סוף נושא',
      'topic',
    );
  }
  react(kind) {
    this.user();
    if (this.quiet) {
      if (kind === 'exciting') return this.st.rocket();
      const t = this.st.time,
        talk = t - Math.max(this.shut, this.lastTalk) > 12 || this.shut === 0;
      if (talk) this.shut = t;
      const m = kind === 'wrong' ? this.riki.mind : any(this.minds),
        o = this.st.other(m.a).mind;
      m.do(m.nudge(kind, talk), 5, 'לומד/ת איתכם', 'nudge');
      if (kind === 'correct') o.do(o.nudge(kind, false), 5, 'לומד/ת איתכם', 'nudge');
      return;
    }
    if (this.scene && this.minds[0].key === kind) {
      this.minds.forEach((m) => {
        m.a.body.squash.v += 3;
        m.a.flash(kind === 'wrong' ? 'think' : 'joy', 0.8);
      });
      if (kind === 'exciting') this.st.rocket();
      return;
    }
    const R = this.riki,
      G = this.gabai,
      st = this.st,
      S = st.size,
      D = this;
    this.minds.forEach((m) => {
      m.sulking = false;
    });
    this.nextDuo = this.talkLeft ? 3 : Math.max(this.nextDuo, 9);
    if (kind === 'correct') {
      this.minds.forEach((m) => (m.joy = clamp(m.joy + 0.3, 0, 1)));
      const V = {
        party: function* () {
          D.both((a) => {
            a.look = 'user';
            a.face('joy');
            a.hands([0.36, 1.44, 0.12], [0.36, 1.44, 0.12]);
            a.mode === 'ground' ? a.hop(2) : (a.vy -= 260);
          });
          D.confetti(R.x, R.y - S);
          D.confetti(G.x, G.y - S);
          yield 0.4;
          yield* any([R, G]).mind.sayIn('correct');
          yield* dance(any([R, G]), 2);
        },
        five: function* () {
          R.face('star');
          yield* par(R.mind.sayIn('correct'), beat.nod(G));
          yield* DUO.five[1](D);
        },
        gabai: function* () {
          G.look = 'user';
          G.nearT = 1.35;
          yield* par(
            beat.glasses(G),
            (function* () {
              R.face('star');
              R.hop(2);
              yield 1;
              R.hop(1.6);
            })(),
          );
          D.confetti(G.x, G.y - S * 1.2);
          yield* G.mind.sayIn('correct');
          G.nearT = 1;
        },
        flip: function* () {
          D.both((a) => a.face('joy'));
          R.lift();
          G.lift();
          R.turn('z', TAU, 0.8);
          yield 0.25;
          G.turn('z', -TAU, 0.8);
          yield 0.8;
          D.confetti((R.x + G.x) / 2, Math.min(R.y, G.y) - S);
          yield* R.mind.sayIn('correct');
          if (chance(0.5)) yield* G.mind.sayIn('correct');
        },
        fly: function* () {
          yield* par(
            ...st.actors.map((a, i) =>
              (function* () {
                a.face('star');
                a.hands([0.12, 1.62, 0.3], [0.42, 0.7, 0]);
                for (let k = 0; k < 3; k++) {
                  const t = i * Math.PI + k * 2.2;
                  yield* a.flyTo(st.w / 2 + Math.cos(t) * st.w * 0.32, st.h * 0.55 + Math.sin(t) * st.h * 0.22, { speed: 900, near: 90, max: 1.3 });
                }
              })(),
            ),
          );
          D.confetti(st.w / 2, st.h * 0.3);
          yield* G.mind.sayIn('correct');
        },
      };
      return this.play(V[this.deck.draw('v.correct', Object.keys(V))](), 'מתלהבים מהתשובה', 'correct');
    }
    if (kind === 'wrong') {
      const V = {
        riki: function* () {
          R.face('sad');
          G.face('think');
          R.nearT = 1.25;
          R.look = 'user';
          R.hands([0.08, 0.86, 0.42], [0.08, 0.86, 0.42]);
          yield* R.mind.sayIn('wrong');
          R.nearT = 1;
          R.face('happy');
          yield* G.mind.sayIn('explain');
        },
        gabai: function* () {
          G.look = 'user';
          G.hands([0.12, 0.9, 0.36], [0.1, 1.1, 0.4, 'h']);
          yield* G.mind.sayIn('wrong');
          G.hands([0.58, 1.06, 0.3], null);
          yield* G.mind.sayIn('explain');
          R.face('star');
          yield* R.mind.sayIn('explain');
        },
        both: function* () {
          yield* meet(D, 0.74, ['floor', 'air']);
          D.both((a) => (a.look = 'user'));
          yield* R.mind.sayIn('wrong');
          yield* beat.shrug(G);
          yield* G.mind.sayIn('explain');
        },
      };
      return this.play(V[this.deck.draw('v.wrong', Object.keys(V))](), 'עוזרים אחרי טעות', 'wrong');
    }
    if (kind === 'exciting') {
      this.minds.forEach((m) => (m.joy = 1));
      st.rocket();
      const first = any([R, G]),
        second = st.other(first);
      this.play(
        (function* () {
          D.both((a) => {
            a.face('wow');
            a.body.squash.v += 4;
          });
          yield 0.5;
          first.face('star');
          yield* par(
            first.mind.sayIn('exciting'),
            (function* () {
              second.face('star');
              second.hop(2.1);
              yield 0.7;
              second.hop(1.8);
            })(),
          );
          const T = st.time;
          if (st.rocketAt || chance(0.7)) {
            yield* par(
              ...st.actors.map((a, i) =>
                (function* () {
                  yield i * 0.2;
                  a.lift();
                  a.hands([0.1, 1.64, 0.2], [0.1, 1.64, 0.2]);
                  a.speed = 820;
                  yield () => {
                    const r = st.rocketAt || { x: st.w / 2, y: 0 };
                    a.tx = r.x + (i ? 1 : -1) * S * 0.8;
                    a.ty = Math.max(S * 1.15, r.y + S * 1.7);
                    return !st.rocketAt || st.time - T > 3;
                  };
                })(),
              ),
            );
          }
          D.both((a) => {
            a.hands(null, null);
            a.look = 'user';
            a.face('joy');
          });
          yield* second.mind.sayIn('exciting');
          yield* chance(0.5) ? dance(R, 2) : beat.giggle(R);
        })(),
        'מתלהבים מהשיגור',
        'exciting',
      );
    }
  }
  confetti(x, y) {
    const c = ['#ffd166', '#ef6f6c', '#4db6ac', '#7aa7ff', '#ff9ecd', '#b8f2c9'];
    for (let i = 0; i < 34; i++) this.st.sparks.add(x, y, rnd(-260, 260), rnd(-420, -80), rnd(0.8, 1.6), rnd(8, 15), any(c), chance(0.5) ? 'star' : 'tear');
    this.st.voice.tone(523, 523, 0.12, 0.05, 'triangle');
    setTimeout(() => this.st.voice.tone(784, 784, 0.2, 0.05, 'triangle'), 110);
  }
  fast() {
    if (this.quiet) return;
    const m = any(this.minds.filter((m) => m.free() && !m.sulking));
    if (!m) return;
    const a = m.a;
    m.do(
      (function* () {
        a.face('scared');
        a.hands([0.45, 1.35, 0.1], [0.45, 1.35, 0.1]);
        a.lift();
        a.turn('z', TAU * side(), 0.8);
        yield* m.sayIn('fast');
        yield* a.goTo(a.st.site(a));
      })(),
      3,
      'נבהל/ה מהגלילה',
      'fast',
    );
  }
  call(x = this.st.w / 2, y = this.st.h * 0.6) {
    this.user();
    if (this.quiet) this.setQuiet(false);
    const st = this.st,
      S = st.size,
      D = this;
    this.play(
      (function* () {
        yield* par(
          ...st.actors.map((a, i) =>
            (function* () {
              yield i * rnd(0.1, 0.5);
              a.face('happy');
              yield* a.flyTo(clamp(x + (i ? 1 : -1) * S * 0.42, S * 0.4, st.w - S * 0.4), clamp(y + S * 0.5, S * 1.2, st.h - 6), {
                speed: rnd(620, 900),
                style: any(['plain', 'wave', 'spiral']),
              });
            })(),
          ),
        );
        D.both((a) => {
          a.look = 'user';
        });
        const f = any(st.actors);
        yield* par(f.mind.sayIn('come'), beat.wave(st.other(f)));
        yield 1;
      })(),
      'באים אליכם',
      'come',
    );
  }
  bore() {
    this.lastUser = this.st.time - 200;
    this.canWake = true;
    this.endScene();
    this.minds.forEach((m, i) => {
      m.sulking = false;
      m.do(
        (function* () {
          yield i * rnd(1, 3);
          yield* m.sleep();
        })(),
        2,
        'משתעמם/ת',
        'sleep',
      );
    });
  }
  setQuiet(q, hush) {
    if (!q) this.desk = null;
    if (q === this.quiet) return;
    this.onMode?.(q);
    this.st.kT = q || this.calm ? 0.62 : 1;
    this.st.still = q;
    this.st.untilt();
    this.shut = 0;
    this.talkLeft = null;
    this.waits = [];
    this.minds.forEach((m) => {
      m.left = null;
      m.a.sink = 0;
    });
    this.quiet = q;
    this.endScene();
    this.user();
    const st = this.st,
      f = hush ? null : any(this.minds);
    this.minds.forEach((m) => {
      m.sulking = false;
      if (m !== f || !q) m.do(m.rest(), 1, 'יושב/ת בצד', 'rest');
    });
    if (q)
      f?.do(
        (function* () {
          yield* f.a.goTo({ k: 'floor', x: st.w / 2 > f.a.x ? st.size * 0.5 : st.w - st.size * 0.5, y: st.floor() });
          f.a.sitDown();
          f.a.look = 'user';
          yield* f.sayIn('study');
        })(),
        5,
        'מתיישב/ת בצד',
        'quiet',
      );
    else this.minds.forEach((m) => m.do(beat.wave(m.a), 1, 'חזרו', 'back'));
  }
  helmet(on) {
    this.user();
    const D = this;
    this.both((a) => (a.body.helmetOn = on));
    this.st.voice.tone(on ? 300 : 600, on ? 700 : 280, 0.18, 0.07);
    if (this.scene && this.minds[0].key === 'helmet') return;
    if (!this.quiet) {
      const m = any(this.minds);
      this.play(
        (function* () {
          D.both((a) => {
            a.look = 'user';
            a.face('wow');
            a.body.squash.v += 3;
          });
          yield 0.6;
          yield* m.sayIn(on ? 'helmetOn' : 'helmetOff');
          yield* D.st.other(m.a).mind.tic();
        })(),
        on ? 'חבשו קסדות' : 'הורידו קסדות',
        'helmet',
      );
    }
  }
  // a short line from each, when the visitor changes the voices
  greet() {
    const [p, q] = chance(0.5) ? this.st.actors : [...this.st.actors].reverse(),
      D = this;
    this.play(
      (function* () {
        D.both((a) => {
          a.look = 'user';
        });
        yield* par(p.mind.sayIn('hello'), beat.wave(p));
        yield* q.mind.sayIn('hello');
      })(),
      'אומרים שלום',
      'greet',
    );
  }
  // another screen opened under them: whoever stands on its words or buttons moves aside soon, also from the middle of a game
  screen() {
    const st = this.st;
    st.kt = st.rt = -9;
    const on = this.minds.filter(({ a }) => a.mode !== 'held' && st.cost(a.x, a.y) > 0.2);
    if (on.length && !on.some(({ a }) => a.speaking)) this.endScene();
    for (const { a } of on) a.over = Math.max(a.over || 0, 2.4);
  }
  hello() {
    const D = this,
      st = this.st,
      S = st.size,
      [l, r] = chance(0.5) ? st.actors : [...st.actors].reverse(),
      s = pairSpot(this, l, r, Math.min(1.5, (st.w / S) * 0.5), ['air']),
      [x, x2] = [s.x, s.x2].sort((a, b) => a - b),
      [p, q] = [l, r];
    st.actors.forEach((a) => {
      a.x = a === p ? -S : st.w + S;
      a.y = s.y - rnd(0, 160);
      a.vx = a.vy = 0;
      a.mode = 'fly';
    });
    this.play(
      (function* () {
        yield* par(
          p.flyTo(x, s.y, { edge: true, style: any(['wave', 'spiral', 'plain']) }),
          (function* () {
            yield rnd(0.3, 1);
            yield* q.flyTo(x2, s.y - rnd(0, 30), { edge: true, style: any(['wave', 'zig', 'plain']) });
          })(),
        );
        D.both((a) => (a.look = 'user'));
        yield* par(p.mind.sayIn('hello'), beat.wave(p));
        yield 0.2;
        yield* par(q.mind.sayIn('hello'), beat.wave(q));
      })(),
      'אומרים שלום',
      'hello',
    );
  }

  // ---------- conversation. `reply` is { text, face, act }, from the live assistant or from the built-in answers
  // "wait a second" from the learner: nod, and wait with them
  patient(name, hush) {
    const a = this[name],
      D = this;
    this.user();
    a.mind.do(
      (function* () {
        if (D.quiet) yield* D.place(a);
        a.look = 'user';
        a.face('happy');
        yield* beat.nod(a);
        if (hush) return;
        if (chance(0.7)) yield* a.mind.sayIn('patient');
        a.face('calm');
        yield rnd(3, 6);
      })(),
      5,
      'מחכה לכם',
      'patient',
    );
  }
  // what Riki puts in her notebook: { text, open } or { solve }. She writes it herself; when she is busy for long it simply appears
  jot(list) {
    const m = this.riki.mind;
    if (!list.length) return;
    for (const n of list) this.toWrite.push({ ...n, t: this.st.time });
    if (m.key === 'write' || m.sulking || m.asleep) return;
    if (m.free()) m.do(m.write(), 3, 'רושם/ת במחברת', 'write');
  }
  // the learner teaches: Gabai sits aside, and Riki comes to the front row, on the edge of the card, with her notebook
  school(el, ctx) {
    const D = this;
    this.user();
    this.setQuiet(true, true);
    this.host = 'riki';
    this.desk = el;
    this.gabai.hush();
    this.gabai.mind.do(this.gabai.mind.rest(), 1, 'יושב בצד', 'rest');
    this.tell('riki', ctx, true);
  }
  // take the seat in the front row, once the page has stopped scrolling
  *place(a) {
    if (this.desk && a.name === this.host) {
      let y = NaN;
      const T = this.st.time;
      yield () => {
        const n = this.desk?.getBoundingClientRect().top,
          ok = Math.abs(n - y) < 1 || this.st.time - T > 1.5;
        y = n;
        return ok;
      };
      const s = this.front();
      if (s && (a.ledge?.el !== s.el || Math.abs(a.x - s.x) > 14)) yield* a.goTo(s, { speed: 640, max: 3 });
    }
    if (this.quiet && !this.front() && (a.mode !== 'ground' || a.ledge))
      yield* a.goTo({ k: 'floor', x: this.spot(a), y: this.st.floor() }, { speed: 640, max: 3 });
    if (this.quiet && a.mode === 'ground') a.sitDown();
    a.nearT = this.close(a);
  }
  spot(a) {
    const S = this.st.size,
      i = a.name === 'gabai' ? 1 : 0;
    return this.corner() > 0 ? S * (0.42 + i * 0.74) : this.st.w - S * (0.42 + (1 - i) * 0.74);
  }
  close(a) {
    return this.desk && a.name === this.host ? 1.4 : 1;
  }
  tell(name, ctx, move) {
    const m = this[name].mind,
      a = m.a,
      D = this;
    m.sulking = false;
    m.do(
      (function* () {
        if (move || D.quiet) yield* D.place(a);
        a.look = 'user';
        yield* m.sayIn(ctx);
        yield 0.4;
      })(),
      5,
      'מקשיב/ה לכם',
      'tell',
    );
  }
  front() {
    const l = this.desk && this.st.ledges().find((l) => l.el === this.desk);
    return l ? { k: 'ledge', el: l.el, x: l.l + this.st.size * 0.62, y: l.top } : null;
  }
  listen(name) {
    const a = this[name],
      st = this.st,
      Q = this.quiet,
      D = this;
    this.user();
    a.mind.do(
      (function* () {
        if (Q) yield* D.place(a);
        a.look = 'user';
        a.nearT = Q ? D.close(a) : 1.2;
        a.hands(Q ? null : [0.12, 0.9, 0.36], [0.1, 1.1, 0.4, 'h']);
        a.face('think');
        const t0 = st.time,
          say = D.filled ? chance(0.5) : chance(0.9);
        D.filled = say;
        let t = 0,
          said = -99,
          n = 0;
        while (t++ < 26) {
          yield rnd(0.7, 1.3);
          const w = st.time - t0;
          // a short remark when the answer takes a while: not at once, not every time
          if (!a.speaking && !st.other(a)?.speaking && n < 2 && (w > 9 ? st.time - said > 6 : say && !n && w > 2.4)) {
            const e = a.mind.line('wait');
            a.face(e[1]);
            a.talk(e[0], { quip: true });
            said = st.time;
            n++;
            D.lastTalk = said;
            yield 1;
            continue;
          }
          a.face(any(['think', 'curious', 'think']));
          a.body.head.z.t = rnd(-0.2, 0.2);
        }
      })(),
      6,
      'חושב/ת על התשובה',
      'listen',
    );
  }
  builtin(name, text) {
    for (const [re, ans, act] of REPLIES) if (re.test(text)) return { text: ans?.[name], act };
    return { text: this.deck.draw(name + '.any', CHAT_ANY[name]), act: 'talk' };
  }
  answer(name, { text, en, re, face, act }) {
    const a = this[name],
      m = a.mind,
      D = this,
      st = this.st;
    this.user();
    const L = (c) => m.line(c);
    const E = {
      sorry: 'forgive',
      dance: 'dance',
      sleep: 'sleep',
      come: 'come',
      quiet: 'quiet',
      helmet: a.body.helmetOn ? 'helmetOff' : 'helmetOn',
      rocket: 'exciting',
      joke: 'idle',
      love: 'pet',
      insult: 'poke2',
      flip: 'page',
      hello: 'hello',
    };
    if (!text) {
      const e = L(act === 'flip' ? 'countdown' : E[act] || 'idle');
      text = e[0];
      face ||= e[1];
    }
    const live = { en, re };
    if (act === 'sorry' || act === 'love') {
      m.sulking = false;
      m.annoy = Math.max(0, m.annoy - 0.5);
      m.pokes = 0;
      m.fond = clamp(m.fond + 0.05, 0, 1);
      m.joy = clamp(m.joy + 0.2, 0, 1);
    }
    if (act === 'insult') {
      m.annoy = clamp(m.annoy + 0.3, 0, 1);
      m.joy -= 0.2;
    }
    if (act === 'rocket') setTimeout(() => D.react('exciting'), 1800);
    const calm = function* () {
      const t = st.time;
      yield () => !a.speaking || st.time - t > 5;
      yield 0.1;
    };
    if (this.quiet) {
      m.do(
        (function* () {
          yield* calm();
          yield* D.place(a);
          a.sink = st.w < 640 && !a.ledge ? 0.12 : 0;
          a.look = 'user';
          a.face(face || 'happy');
          yield* D.speak(a, text, true, true, live);
          yield 0.6;
        })(),
        6,
        'עונה לכם',
        'answer',
      );
      return;
    }
    m.do(
      (function* () {
        yield* calm();
        a.look = 'user';
        a.nearT = act === 'come' ? 1.5 : 1.2;
        a.face(face || 'happy');
        const h = [
          [0.42, 1.0, 0.34],
          [0.5, 1.1, 0.2],
          [0.34, 1.36, 0.28],
          [0.2, 1.0, 0.4],
        ];
        const g = new Run(
          (function* () {
            for (;;) {
              a.hands(chance(0.4) ? any(h) : null, any(h));
              yield rnd(0.6, 1.3);
              a.hands(null, null);
              yield rnd(0.3, 0.9);
              if (chance(0.3)) yield* beat[any(['nod', 'tilt'])](a);
            }
          })(),
        );
        if (act === 'helmet') D.both((x) => (x.body.helmetOn = !a.body.helmetOn));
        const s = new Run(D.speak(a, text, true, true, live));
        yield (dt) => {
          g.step(dt);
          return s.step(dt);
        };
        g.stop();
        a.hands(null, null);
        a.nearT = 1;
        if (act === 'dance') {
          a.face('joy');
          yield* dance(a);
        } else if (act === 'flip') {
          a.lift();
          a.turn('x', -TAU, 0.8);
          yield 0.9;
          a.turn('z', TAU, 0.8);
          yield 1;
        } else if (act === 'love') {
          for (let i = 0; i < 3; i++) st.emote(a.head2.x + rnd(-30, 30), a.head2.y - 30, '♥', 'heart');
          yield* SOLO.twirl[4](a);
        } else if (act === 'sleep') {
          yield* m.sleep();
        } else if (act === 'laugh' || act === 'joke') yield* beat.giggle(a);
        else if (act === 'wave' || act === 'hello') yield* beat.wave(a);
        else if (act === 'insult') {
          a.faceDir = 2.4;
          yield 1.4;
          a.faceDir = null;
        } else if (act === 'fly') yield* SOLO.hero[4](a, m);
      })(),
      6,
      'מדבר/ת איתכם',
      'answer',
    );
    if (act === 'quiet') m.then = () => D.setQuiet(true);
  }
  // for the mood panel
  mood(name) {
    const m = this[name].mind,
      a = this[name];
    const w = m.asleep
      ? 'ישן/ה'
      : m.sulking
        ? 'נעלב/ת'
        : m.annoy > 0.6
          ? 'עצבני/ת'
          : m.bored > 0.6
            ? 'משועמם/ת'
            : m.joy > 0.75
              ? 'מתלהב/ת'
              : m.joy < 0.35
                ? 'עצוב/ה'
                : 'במצב טוב';
    const g = (s) =>
      s.replace(/([א-ת]+)\/([א-ת]+)/g, (x, b, s) => {
        if (name === 'gabai') return b;
        return (
          { לו: 'לה', נהנה: 'נהנית', מפנה: 'מפנה' }[b] || b.replace(/ם$/, 'מ').replace(/ן$/, 'נ').replace(/ך$/, 'כ').replace(/ף$/, 'פ').replace(/ץ$/, 'צ') + s
        );
      });
    return { word: g(w), doing: g(m.label || ''), joy: clamp(m.joy, 0, 1), annoy: clamp(m.annoy, 0, 1), bored: clamp(m.bored, 0, 1), energy: m.energy };
  }
}
export { SOLO, DUO };
