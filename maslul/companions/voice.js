// Sound: the recorded voice of each character, and small effects made on the spot.
// A voice set is voice/<set>.json (which line is where, how long, how the mouth moves) and a few packs of short mp3 files glued together.
// ONE VOICE FOR EACH CHARACTER, ALWAYS: the same speaker, speed, pitch and loudness in every sentence (the user, 12-23: a voice
// that keeps changing is very bad). A mood shows on the face, never in the settings of the voice. So a new sentence is said only
// by our server, which uses the very same voice, and when it has none to give, a short recorded reaction is heard (REACT in
// lines.js) while the words stand in the bubble. No other voice, of the browser or of a platform, ever speaks here.
// an mp3 starts with a short silence that the encoder adds; without skipping it the mouth runs ahead of the sound
import { REACT, REACT_BY_FACE } from './lines.js';
const LEAD = 0.046;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// storage may put a label (an ID3 tag with the origin of the file) before the sound; the places of the lines are counted from after it
const tag = (b) => {
  const d = new Uint8Array(b, 0, 10);
  return d[0] === 73 && d[1] === 68 && d[2] === 51 ? 10 + ((d[6] << 21) | (d[7] << 14) | (d[8] << 7) | d[9]) : 0;
};
const LOUD = 0.125; // the loudness of the recordings, measured the way `level` measures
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
  // a recorded reaction that fits a new sentence, the one that was heard longest ago
  react(who, kind, face) {
    const k = REACT[who][kind] ? kind : REACT_BY_FACE[face] || 'idea',
      used = (this.used ||= []),
      all = Array.from({ length: REACT[who][k] }, (_, i) => `~${k}${i + 1}`).sort(() => Math.random() - 0.5),
      id = all.sort((a, b) => used.lastIndexOf(who + a) - used.lastIndexOf(who + b))[0];
    used.push(who + id);
    if (used.length > 60) used.splice(0, 20);
    return this.find(who, id);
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
  canLive() {
    return this.on && !!this.server;
  }
  // our server says it in the very voice of the recordings (POST /api/riki-voice). server(who, text) gives an mp3;
  // null means that it has no voice to give today
  live(who, text) {
    const h = this.handle();
    this.server(who, text)
      .then((b) => {
        if (!b) this.server = null;
        return b && !h.dead ? new Promise((ok) => this.ac.decodeAudioData(b, ok, () => ok(null))) : null;
      })
      .then(
        (b) => this.play(h, b, 0, b ? this.level(b) : 1),
        () => {
          h.state = 'fail';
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
  // a sentence from the server comes as loud as the service made it: this brings it to the loudness of the recordings
  level(b) {
    const x = b.getChannelData(0),
      n = Math.round(b.sampleRate / 50),
      e = [];
    for (let i = 0; i + n < x.length; i += n) {
      let q = 0;
      for (let k = i; k < i + n; k += 2) q += x[k] * x[k];
      e.push((q * 2) / n);
    }
    const top = Math.max(1e-9, ...e),
      on = e.filter((v) => v > top * 0.02);
    return Math.max(0.35, Math.min(2.5, LOUD / Math.sqrt(on.reduce((a, v) => a + v, 0) / Math.max(1, on.length) || 1)));
  }
  // starts a line at `at` seconds. The caller waits for h.state to become 'on', so the mouth and the bubble start with the sound
  say(c, at = 0) {
    const h = this.handle();
    this.clip(c).then(
      (b) => this.play(h, b, at),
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
  play(h, b, at, loud = 1) {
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
    g.connect(this.say_);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(loud, t + (at ? 0.05 : 0.008));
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
