// Sound: the recorded voice of each character, and small effects made on the spot.
// A voice set is voice/<set>.json (which line is where, how long, how the mouth moves) and a few packs of short mp3 files glued together.
// A line that has no recording is never faked: it is shown in the bubble only.
// an mp3 starts with a short silence that the encoder adds; without skipping it the mouth runs ahead of the sound
const LEAD = 0.046;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// storage may put a label (an ID3 tag with the origin of the file) before the sound; the places of the lines are counted from after it
const tag = (b) => {
  const d = new Uint8Array(b, 0, 10);
  return d[0] === 73 && d[1] === 68 && d[2] === 51 ? 10 + ((d[6] << 21) | (d[7] << 14) | (d[8] << 7) | d[9]) : 0;
};
// a new sentence has no recording, so a reading voice says it. A browser that has the very same voice uses that one
const LIVE = { riki: { voice: 'airy', rate: 1.12, like: /\bAna\b/i, pitch: 1 }, gabai: { voice: 'rounded', rate: 1.04, like: /\bGuy\b/i, pitch: 1.1 } };
export class Voice {
  constructor(base, set = 'b') {
    this.base = base;
    this.on = true;
    this.sets = {};
    this.bin = {};
    this.buf = new Map();
    this.talking = 0;
    this.use(set);
  }
  use(set) {
    this.set0 = set;
    return (this.sets[set] ||= fetch(`${this.base}${set}.json`)
      .then((r) => {
        if (!r.ok) throw 0;
        return r.json();
      })
      .then((j) => ((this.sets[set] = j), this.warm(), j))
      .catch(() => {
        delete this.sets[set];
      }));
  }
  get info() {
    const s = this.sets[this.set0];
    return s && s.lines ? s : null;
  }
  find(who, text) {
    return this.info?.lines[who + '|' + text] || null;
  }
  unlock() {
    if (!this.on) return;
    if (!this.ac) {
      const A = window.AudioContext || window.webkitAudioContext;
      if (!A) return;
      const ac = (this.ac = new A());
      // effects step back while somebody speaks; the limiter only catches rare peaks
      this.out = ac.createGain();
      this.fx = ac.createGain();
      this.say_ = ac.createGain();
      const l = ac.createDynamicsCompressor();
      l.threshold.value = -5;
      l.knee.value = 4;
      l.ratio.value = 12;
      l.attack.value = 0.003;
      l.release.value = 0.14;
      this.fx.connect(this.out);
      this.say_.connect(this.out);
      this.out.connect(l).connect(ac.destination);
      this.warm();
    }
    if (this.ac.state === 'suspended' || this.ac.state === 'interrupted') this.ac.resume().catch(() => {});
  }
  // the reading voice of the platform (null: there is none here)
  reader(t) {
    this.tts = t;
    if (!t) return;
    t.onPosition(({ ms, id }) => {
      const h = this.now;
      if (!h || h.dead || h.id !== id) return;
      if (h.state === 'load') this.begin(h);
      h.ms = ms;
      h.at = performance.now();
    });
  }
  same(who) {
    try {
      return speechSynthesis.getVoices().find((v) => /^en/i.test(v.lang) && LIVE[who].like.test(v.name)) || null;
    } catch {
      return null;
    }
  }
  canLive(who) {
    return this.on && !!(this.tts || this.server || this.same(who));
  }
  begin(h) {
    h.state = 'on';
    h.at = performance.now();
    this.talking++;
    h.up = true;
    if (this.ac) this.duck();
  }
  finish(h, state) {
    if (h.up) {
      h.up = false;
      this.talking--;
      if (this.ac) this.duck();
    }
    if (!h.dead) h.state = state;
  }
  // our server says it in the very voice of the recordings (POST /api/riki-voice). server(who, text, face) gives an mp3;
  // null means that it has no voice to give today, and then the words are only shown
  spoken(who, text, face, x) {
    const h = this.handle();
    this.server(who, text, face)
      .then((b) => {
        if (!b) this.server = null;
        return b && !h.dead ? new Promise((ok) => this.ac.decodeAudioData(b, ok, () => ok(null))) : null;
      })
      .then(
        (b) => this.play(h, b, 0, x),
        () => {
          h.state = 'fail';
        },
      );
    return h;
  }
  live(who, text, face, x) {
    if (this.server && !this.same(who)) return this.spoken(who, text, face, x);
    const L = LIVE[who],
      v = this.same(who),
      h = (this.now = {
        id: 'l' + (this.ln = (this.ln || 0) + 1),
        state: 'load',
        ms: 0,
        at: 0,
        pos: () => (h.ms + Math.min(400, performance.now() - h.at)) / 1000,
        stop: () => {
          if (h.dead || h.state === 'end' || h.state === 'fail') return;
          h.dead = true;
          this.finish(h, 'end');
          if (v) speechSynthesis.cancel();
          else this.tts?.stop().catch(() => {});
        },
      });
    if (v) {
      const u = (h.u = new SpeechSynthesisUtterance(text));
      u.voice = v;
      u.lang = v.lang;
      u.rate = who === 'riki' ? 1 : 1.04;
      u.pitch = L.pitch;
      u.onstart = () => {
        if (!h.dead) {
          this.begin(h);
          h.pos = () => (performance.now() - h.at) / 1000;
        }
      };
      u.onend = () => this.finish(h, 'end');
      u.onerror = () => this.finish(h, 'fail');
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } else
      this.tts.speak([{ text, voice: L.voice, rate: L.rate, language: 'en', id: h.id }]).then(
        () => this.finish(h, 'end'),
        (e) => {
          if (/not_granted|unavailable/.test(e?.code)) this.tts = null;
          if (e?.code !== 'stopped') console.warn('reading voice', e?.code);
          this.finish(h, h.up ? 'end' : 'fail');
        },
      );
    return h;
  }
  get ready() {
    return this.on && !!this.ac && this.ac.state === 'running';
  }
  set(on) {
    this.on = on;
    if (on) this.unlock();
    else this.quiet?.();
  }
  // the packs come one after the other after the first click, the most needed first
  async warm() {
    const s = this.info;
    if (!s || !this.ac || s.warm) return;
    s.warm = true;
    for (const p of s.packs.slice(0, this.ahead ?? s.packs.length)) {
      await this.pack(p);
      await wait(60);
      if (this.info !== s) {
        s.warm = false;
        return;
      }
    }
  }
  pack(p) {
    return (this.bin[p] ||= fetch(`${this.base}${p}`)
      .then((r) => {
        if (!r.ok) throw 0;
        return r.arrayBuffer();
      })
      .then((b) => b.slice(tag(b)))
      .catch(() => {
        delete this.bin[p];
        return null;
      }));
  }
  async clip(c) {
    const k = c.p + ':' + c.a;
    let b = this.buf.get(k);
    if (!b) {
      const raw = await this.pack(this.info.packs[c.p]);
      if (!raw) return null;
      b = await new Promise((ok) => this.ac.decodeAudioData(raw.slice(c.a, c.b), ok, () => ok(null)));
      if (b) {
        this.buf.set(k, b);
        if (this.buf.size > 40) this.buf.delete(this.buf.keys().next().value);
      }
    }
    return b;
  }
  // starts a line at `at` seconds. The caller waits for h.state to become 'on', so the mouth and the bubble start with the sound
  say(c, at = 0, x = 0.5) {
    const h = this.handle();
    this.clip(c).then(
      (b) => this.play(h, b, at, x),
      () => {
        h.state = 'fail';
      },
    );
    return h;
  }
  handle() {
    const h = {
      state: 'load',
      pos: () => this.ac.currentTime - h.t0,
      stop: () => {
        h.dead = true;
        if (h.src) {
          const t = this.ac.currentTime;
          h.g.gain.cancelScheduledValues(t);
          h.g.gain.setValueAtTime(h.g.gain.value, t);
          h.g.gain.linearRampToValueAtTime(0, t + 0.07);
          try {
            h.src.stop(t + 0.08);
          } catch {}
        }
      },
    };
    return h;
  }
  play(h, b, at, x = 0.5) {
    if (h.dead) return;
    if (!b || !this.ready) {
      h.state = 'fail';
      return;
    }
    const ac = this.ac,
      s = (h.src = ac.createBufferSource()),
      g = (h.g = ac.createGain()),
      t = ac.currentTime + 0.01;
    s.buffer = b;
    let n = g;
    if (ac.createStereoPanner) {
      n = ac.createStereoPanner();
      n.pan.value = Math.max(-0.35, Math.min(0.35, x * 0.8 - 0.4));
      g.connect(n);
    }
    n.connect(this.say_);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(1, t + (at ? 0.05 : 0.008));
    s.connect(g);
    s.start(t, at + LEAD);
    h.t0 = t - at;
    h.state = 'on';
    this.talking++;
    this.duck();
    s.onended = () => {
      h.state = 'end';
      this.talking--;
      this.duck();
    };
  }
  duck() {
    const t = this.ac.currentTime;
    this.fx.gain.cancelScheduledValues(t);
    this.fx.gain.setTargetAtTime(this.talking > 0 ? 0.4 : 1, t, 0.08);
  }
  tone(f0, f1, d, v = 0.08, type = 'sine') {
    if (!this.ready) return;
    const t = this.ac.currentTime,
      o = this.ac.createOscillator(),
      g = this.ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d);
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.0008, t + d);
    o.connect(g).connect(this.fx);
    o.start(t);
    o.stop(t + d + 0.02);
  }
  noise(d, v, f0, f1) {
    if (!this.ready) return;
    const t = this.ac.currentTime,
      n = (this.ac.sampleRate * d) | 0,
      b = this.ac.createBuffer(1, n, this.ac.sampleRate),
      a = b.getChannelData(0);
    for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1;
    const s = this.ac.createBufferSource(),
      f = this.ac.createBiquadFilter(),
      g = this.ac.createGain();
    s.buffer = b;
    f.type = 'lowpass';
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(f1, t + d);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + d * 0.15);
    g.gain.exponentialRampToValueAtTime(0.0008, t + d);
    s.connect(f).connect(g).connect(this.fx);
    s.start(t);
  }
  step(g) {
    this.noise(0.06, g === 'tiptoe' ? 0.02 : 0.05, 500, 120);
  }
  thud(v) {
    this.tone(170, 48, 0.22, Math.min(0.3, v / 3600 + 0.05));
    this.noise(0.12, 0.07, 900, 120);
  }
  pop() {
    this.tone(420, 880, 0.09, 0.06);
  }
  boing() {
    this.tone(190, 520, 0.22, 0.07, 'triangle');
  }
  tap() {
    this.tone(900, 500, 0.05, 0.12, 'triangle');
  }
  whoosh() {
    this.noise(2.6, 0.3, 300, 2400);
  }
  puff() {
    this.noise(0.22, 0.09, 1800, 300);
  }
  page() {
    this.noise(0.16, 0.05, 5200, 1400);
  }
}
