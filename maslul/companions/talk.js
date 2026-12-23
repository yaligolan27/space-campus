// The talk with Riki and Gabai: a round button in the corner, and a small panel with a field and a microphone. A screen that
// has a place of its own for the button (data-friends-talk, the bar of a topic) keeps its corner free.
//
//   new Talk({ D, base, api, onChange })
//   api.ready()    -> Promise<boolean>: may this account talk with them today? Only then is there a button
//   api.ask(body)  -> Promise<{ say, en, re, face, act }>: the answer of the service (supabase/functions/riki, action "talk")
//   api.why(error) -> the reason in words
//
// The answer is said by the character itself, aloud and in its bubble. The panel keeps the last question and answer in
// writing. Nothing of the talk is saved: it lives until the page is closed.
const WHO = { riki: 'ריקי', gabai: 'גבאי' };
const HINT = { riki: 'לספר לריקי מה למדת עכשיו', gabai: 'לשאול את גבאי משהו' };
const PRIVACY = 'השיחה נשלחת לעיבוד בשירות בינה מלאכותית. לא כותבים כאן שום דבר אישי, מבצעי או מסווג.';
const KEEP = 12; // lines of the talk that go with the next question
const PAUSE = 2500; // so many quiet milliseconds after speaking, and what was said is sent
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};
const button = (cls, text, label) => {
  const b = el('button', cls, text);
  b.type = 'button';
  if (label) b.setAttribute('aria-label', label);
  return b;
};

export class Talk {
  constructor({ D, base, api, onChange }) {
    Object.assign(this, { D, api, onChange, who: 'riki', open: false, busy: false, can: false, history: [], heard: null });
    const b = (this.b = button('lv-open', '', 'לדבר עם ריקי וגבאי')),
      face = el('img');
    face.src = base + 'riki.webp';
    face.alt = '';
    b.append(face);
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-controls', 'lvTalk');
    b.hidden = true;

    const p = (this.p = el('section', 'lv-talk'));
    p.id = 'lvTalk';
    p.hidden = true;
    p.setAttribute('aria-label', 'שיחה עם ריקי וגבאי');
    const top = el('div', 'lv-top'),
      x = button('lv-x', '×', 'סגירת השיחה');
    this.tabs = Object.keys(WHO).map((k) => {
      const t = button('lv-tab lv-' + k, WHO[k]);
      t.addEventListener('click', () => this.pick(k));
      t.dataset.who = k;
      return t;
    });
    top.setAttribute('role', 'group');
    top.setAttribute('aria-label', 'עם מי מדברים');
    top.append(...this.tabs, x);
    this.log = el('div', 'lv-log');
    this.log.setAttribute('role', 'log');
    const form = el('form');
    this.f = el('textarea');
    this.f.rows = 1;
    this.f.maxLength = 500;
    this.f.enterKeyHint = 'send';
    this.mic = button('lv-mic', 'לדבר');
    this.mic.title = 'הדפדפן ממיר את הדיבור לטקסט';
    this.mic.setAttribute('aria-pressed', 'false');
    this.mic.hidden = !(this.SR = window.SpeechRecognition || window.webkitSpeechRecognition);
    this.go = el('button', 'lv-go', 'שליחה');
    form.append(this.f, this.mic, this.go);
    this.note = el('p', 'lv-note', PRIVACY);
    this.note.setAttribute('role', 'status');
    p.append(top, this.log, form, this.note);
    document.body.append(b, p);

    b.addEventListener('click', () => this.show(!this.open));
    document.addEventListener('click', (e) => e.target.closest?.('[data-friends-talk]') && this.show(!this.open, true));
    x.addEventListener('click', () => this.show(false, true));
    p.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      this.show(false, true);
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.send();
    });
    this.f.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        this.send();
      }
    });
    this.f.addEventListener('input', () => this.grow());
    this.mic.addEventListener('click', () => (this.heard ? this.stop(true) : this.listen()));
    window.visualViewport?.addEventListener('resize', () => this.onChange());
    this.pick('riki', true);
    this.check();
  }
  // asked when they arrive, and again when a screen opens after a while: the learner may have signed in, or a new day began
  check() {
    if (this.can || this.asking || Date.now() - (this.asked || 0) < 60000) return;
    this.asking = true;
    this.asked = Date.now();
    this.api
      .ready()
      .catch(() => false)
      .then((ok) => {
        this.asking = false;
        this.can = ok;
        this.onChange();
      });
  }
  // where: there is a screen where they may be; inset: what is fixed to the bottom of it
  place(where, inset) {
    if (!where && this.open) this.show(false);
    if (where) this.check();
    const may = !!(where && this.can);
    this.b.hidden = !may || !!this.own;
    document.documentElement.classList.toggle('friends-talk', may);
    const v = window.visualViewport,
      keys = v ? innerHeight - v.height - v.offsetTop : 0;
    if (!this.b.hidden) this.corner(Math.max(14, inset + 12));
    this.p.style.setProperty('--up', (keys > 80 ? keys + 6 : inset ? inset + 8 : 14) + 'px');
  }
  // the lowest place in its corner where it covers no button of the screen. Found as a screen opens, and then it stays there
  corner(low) {
    const key = [location.hash, innerWidth, innerHeight, low].join();
    if (key !== this.at) {
      this.at = key;
      this.since = Date.now();
    }
    if (Date.now() - this.since > 2000) return;
    this.b.style.setProperty('--up', low + 'px');
    const r = this.b.getBoundingClientRect(),
      near = [...document.querySelectorAll('#main button, #main a[href], #main summary')]
        .map((e) => e.getBoundingClientRect())
        .filter((o) => o.width && o.height < 160 && o.left < r.right + 6 && o.right > r.left - 6);
    let up = 0;
    while (up < innerHeight * 0.45 && near.some((o) => o.top < r.bottom - up + 6 && o.bottom > r.top - up - 6)) up += 4;
    if (up < innerHeight * 0.45) this.b.style.setProperty('--up', low + up + 'px');
  }
  get own() {
    return document.querySelector('[data-friends-talk]');
  }
  // the panel, when it is as wide as the screen: they stand on it
  get wide() {
    if (!this.open) return 0;
    const r = this.p.getBoundingClientRect();
    return r.width > innerWidth * 0.8 ? innerHeight - r.top : 0;
  }
  show(on, back) {
    if (on === this.open) return;
    this.open = on;
    this.p.hidden = !on;
    for (const b of [this.b, this.own]) b?.setAttribute('aria-expanded', String(on));
    this.D.desk = on ? this.p : null;
    if (on) {
      this.D.st.voice.unlock();
      this.onChange();
      this.D.patient(this.who, true);
      if (matchMedia('(hover: hover)').matches) this.f.focus({ preventScroll: true });
    } else {
      this.stop(false);
      if (this.spent) this.can = this.spent = false;
      if (back) (this.own || this.b).focus({ preventScroll: true });
      this.onChange();
    }
  }
  pick(who, first) {
    const other = who !== this.who;
    this.who = this.D.host = who;
    for (const t of this.tabs) t.setAttribute('aria-pressed', String(t.dataset.who === who));
    this.f.placeholder = HINT[who];
    this.f.setAttribute('aria-label', HINT[who]);
    if (!first && other && !this.busy) this.D.patient(who, true);
  }
  grow() {
    this.f.style.height = 'auto';
    this.f.style.height = Math.min(this.f.scrollHeight + 2, 110) + 'px';
  }
  lock(on) {
    this.busy = on;
    this.go.disabled = this.mic.disabled = on;
    for (const t of this.tabs) t.disabled = on;
    this.p.setAttribute('aria-busy', String(on));
  }
  line(who, text) {
    const p = el('p', 'lv-line lv-' + who);
    p.append(el('b', '', (who === 'me' ? 'ל' + WHO[this.who] : WHO[who]) + ': '), text);
    return p;
  }
  async send() {
    const text = this.f.value.trim(),
      who = this.who,
      D = this.D;
    if (!text || this.busy) return;
    if (this.heard) this.stop(false);
    D.st.voice.unlock();
    this.lock(true);
    this.note.textContent = WHO[who] + (who === 'riki' ? ' חושבת…' : ' חושב…');
    this.log.replaceChildren(this.line('me', text));
    this.f.value = '';
    this.grow();
    this.onChange();
    D.listen(who);
    try {
      const m = D[who].mind,
        r = await this.api.ask({
          agent: who,
          message: text,
          history: this.history.slice(-KEEP),
          mood: D.mood(who).word,
          said: m.said.slice(-5),
        });
      this.history.push({ who: 'me', text }, { who, text: r.say });
      this.history = this.history.slice(-KEEP);
      m.said.push(r.say);
      this.log.append(this.line(who, r.say));
      this.note.textContent = '';
      // the mouth follows the voice; without a voice the words stand in the bubble
      if (D.st.off) D.st.actors.forEach((a) => a.hush());
      else D.answer(who, { text: r.say, en: r.en, re: r.re, face: r.face, act: r.act });
    } catch (e) {
      this.log.replaceChildren();
      if (!this.f.value) this.f.value = text;
      this.grow();
      this.note.textContent = this.api.why(e);
      D.patient(who, true);
      if (/^quota|^not_|^blocked|^sign_in|^expired|^register/.test(e?.code || '')) this.spent = true; // no more for now: the button goes when the panel closes
    }
    this.lock(false);
    this.onChange();
  }
  // ---- speaking instead of writing: the browser turns it into text, a pause sends it, and nobody talks over the learner
  listen() {
    const D = this.D,
      r = new this.SR(),
      base = this.f.value.trim(),
      h = (this.heard = { r, at: Date.now(), got: false });
    D.st.actors.forEach((a) => a.hush());
    r.lang = 'he-IL';
    r.interimResults = r.continuous = true;
    r.onresult = (e) => {
      if (this.heard !== h) return;
      const t = [...e.results].map((x) => x[0].transcript).join(' ');
      this.f.value = [base, t.replace(/\s+/g, ' ').trim()].filter(Boolean).join(' ').slice(0, 500);
      this.grow();
      h.at = Date.now();
      h.got = true;
    };
    r.onerror = (e) => {
      if (this.heard !== h || e.error === 'no-speech' || e.error === 'aborted') return;
      this.stop(false);
      this.note.textContent = /not-allowed|service/.test(e.error) ? 'המיקרופון לא אושר בדפדפן. אפשר לכתוב.' : 'המיקרופון הפסיק. אפשר לנסות שוב, או לכתוב.';
    };
    r.onend = () => {
      if (this.heard === h) this.stop(h.got);
    };
    h.clock = setInterval(() => {
      D.typed = D.st.time;
      D.user();
      const quiet = Date.now() - h.at;
      if (h.got ? quiet > PAUSE : quiet > 20000) this.stop(h.got);
    }, 250);
    try {
      r.start();
    } catch {
      return this.stop(false);
    }
    this.mic.setAttribute('aria-pressed', 'true');
    this.mic.textContent = 'סיום';
    this.note.textContent = 'המיקרופון פתוח. הפסקה קצרה שולחת את מה שנאמר.';
  }
  stop(send) {
    const h = this.heard;
    if (!h) return;
    this.heard = null;
    clearInterval(h.clock);
    try {
      h.r.stop();
    } catch {
      /* it has stopped by itself */
    }
    this.D.typed = -99;
    this.mic.setAttribute('aria-pressed', 'false');
    this.mic.textContent = 'לדבר';
    this.note.textContent = '';
    if (send) this.send();
  }
}
