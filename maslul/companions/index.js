// Riki and Gabai in the campus: the one door between the screens (maslul/app.js) and the characters.
//
//   start({ kind, sound, key, talk, voice }) -> { moment(k), sound(on), refresh() }
//   kind()    where the learner is, asked twice a second:
//             'rest'    a screen with the menu: they walk about, play and talk, with long silences
//             'lesson'  a focused screen (a topic, the practice): they come only when the learner calls them, or for a few
//                       seconds after an answer when a corner is free of words and of the simulation; small and quiet
//             'away'    an exam, the staff's screens, the first visit, the switch in the settings is off: nobody is there
//   key()     asks our server for the key of Gabai's figure: his file is locked (gabai.bin, server/companion-key.mjs),
//             and only people with an account can open it
//   talk      the service behind a talk with them (talk.js); without it there is no button for it
//   voice(who, text)  asks our server to say a new sentence: an mp3, or null when it has no voice to give
//   moment(k) something happened: 'right' | 'wrong' | 'again' | 'done' | 'big' | 'streak'
//
// They stand on the edges of what is on the page (a round window, the Moon) and never catch a press meant for it. Nothing here changes a screen or keeps progress.
import { Stage } from './stage.js';
import { Director } from './mind.js';
import { Talk } from './talk.js';

const PAGE = {
  ledge: '.crss .pw, .chs .on .pw, .moon, #main .set-sw, #main .fold, .lv-talk',
  words: '#main',
  keep: '#main figure, #main canvas:not(.moon), .rim .pw, .rim .t, .les-stage, .les-top, .les-down, .tabbar, .cbar, .ptop, .pfoot, #bar .brand, .lv-talk, .lv-open',
  read: '#main p',
  press: '.btn, .tab, .nav-i',
};
const VISIT = 7; // seconds they stay in a topic after an answer

async function unlock(bytes, key) {
  const raw = Uint8Array.from(atob(key.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const k = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
  return crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(0, 12) }, k, bytes.slice(12));
}

export async function start({ kind, sound, key, talk, voice }) {
  const secret = await key();      // first, so that nothing is loaded for who may not see them
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('living.css', import.meta.url).href;
  const styled = new Promise(ok => { css.onload = css.onerror = ok; });
  document.head.append(css);

  const base = new URL('./', import.meta.url).href;
  const st = new Stage(base, PAGE);
  st.voice.ahead = 1;
  st.voice.on = !!sound;
  st.voice.server = voice || null;
  try {
    await Promise.all([styled, st.add('riki'), st.add('gabai', 'gabai.bin', b => unlock(b, secret))]);
  } catch (e) {
    st.off = true; st.canvas.remove(); st.layer.remove(); css.remove();
    throw e;
  }
  st.actors.sort((a, b) => (a.name < b.name ? 1 : -1));
  const D = new Director(st, 2.6);
  let shown = null, until = 0, mode = null, fade = 0, chat = null, at = location.hash;

  /* a bar fixed to the bottom of the screen lifts the floor */
  function floor() {
    let top = innerHeight;
    for (const e of document.querySelectorAll('.tabbar, .pfoot')) {
      const r = e.getBoundingClientRect(), p = getComputedStyle(e).position;
      if (r.height && (p === 'fixed' || p === 'sticky') && r.bottom > innerHeight - 40 && r.top > innerHeight * .7) top = Math.min(top, r.top);
    }
    const bar = Math.max(0, innerHeight - top);
    chat?.place(kind() !== 'away', bar);
    st.inset = Math.max(bar, chat?.wide || 0);
  }
  /* is there a free corner for the two of them, beside the words and the simulation? */
  function room() {
    st.kt = -9;
    const S = st.full * .62, y = st.floor(), old = st.size;
    st.size = S;
    const side = d => Math.max(st.cost(d > 0 ? S * .42 : st.w - S * .42, y), st.cost(d > 0 ? S * 1.16 : st.w - S * 1.16, y));
    const c = Math.min(side(1), side(-1));
    st.size = old;
    return c < .12;
  }
  function show(on) {
    if (on === shown) return;
    shown = on;
    clearTimeout(fade);
    for (const e of [st.canvas, st.layer]) { e.style.transition = 'opacity .35s'; e.style.opacity = on ? '1' : '0'; }
    st.layer.style.visibility = on ? '' : 'hidden';
    if (on) { st.off = false; st.canvas.style.visibility = ''; D.user(); } else {
      st.actors.forEach(a => a.hush());
      D.endScene();
      fade = setTimeout(() => { st.off = true; st.canvas.style.visibility = 'hidden'; }, 400);
    }
  }
  function look() {
    const k = kind();
    floor();
    if (k === 'lesson' !== D.quiet && k !== 'away') {
      D.setQuiet(k === 'lesson', true);
      if (D.quiet) st.actors.forEach(a => a.hush()); // a sentence that began outside does not go on inside a lesson
    }
    if (k !== mode) { mode = k; until = 0; }
    if (chat?.open) D.desk = chat.p;
    show(k === 'rest' || (k === 'lesson' && (chat?.open || Date.now() < until)));
  }

  D.quiet = false;
  if (talk) chat = new Talk({ D, base, api: talk, onChange: () => look() });
  floor();
  if (kind() === 'lesson') D.setQuiet(true, true); else if (kind() === 'rest') D.hello();
  st.start();
  look();
  setInterval(look, 500);

  return {
    director: D,
    refresh() {
      look();
      if (at !== (at = location.hash)) D.screen();
    },
    sound(on) { st.voice.set(!!on); if (!on) st.actors.forEach(a => a.hush()); },
    moment(k) {
      if (kind() === 'away') return;
      if (kind() === 'lesson' && !chat?.open) {
        if (!room()) return;
        until = Date.now() + VISIT * 1000;
        look();
      }
      if (k === 'done' || k === 'big' || k === 'streak') D.topic(); else D.react(k === 'right' ? 'correct' : 'wrong');
      if (k === 'big') D.react('exciting');
    },
  };
}
