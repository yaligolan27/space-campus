/* Every drawing of every course, as a lesson shows it: first as it stands by itself, and then in every state that the text sets,
   and a map also as a globe.
     node tools/e2e_sims.mjs                          every chapter      after: bash tools/build_web.sh
     node tools/e2e_sims.mjs spaceeng/04 apollo/02    only these chapters
     … --size 400x300                                 another size of the picture, instead of the eleven below. After a change in a drawing also
                                                      390x346 (behind the words of a common phone) and 538x552 (behind them in a small window of a computer)
     … --size 750x319+                                with a plus: opened there, on a phone that lies on its side
     … --shots <dir>                                  a picture of every drawing that fails (with --all, of every drawing)
     … --part 1/2                                     half of the work, and 2/2 the other half: two machines at the same time (site-check.sh: four)
     … --only t1-find,t2-map                          only these drawings of the chapters: a few seconds, after a change in one of them
     … --cards                                        only the small drawings of the glossary (25)
     … --rooms                                        no check: measures how many rows of its sheet every drawing of these chapters
                                                      leaves empty and writes it to sims/rooms.json (after it: build again). A few
                                                      minutes for a chapter, and with --only seconds
   What is checked, in the low place above the words of a phone (390×224: the phone lay on its side when the drawings were built, and was
   turned) and beside them on a phone that lies on its side (359×298), on the whole screen of a small phone behind them (360×262), above
   the words of a tablet that stands (738×330), behind them on one that lies on its side (573×670), in an article (680×392; in a low window it is
   lower, and there the place is as above the words of the tablet), and beside the text of a study page, on paper and with its caption under it, in an
   ordinary window (400×544) and in a low one (400×411); and opened on the whole screen of a phone (390×598: it was built in the low place above
   the words), of one that lies on its side (750×319+: it was built beside them) and of a computer (1342×714):
     1. the drawing comes, and nothing fails in it
     2. no word of it is cut at the edge of its picture. engine/campus.js gives a low picture the height its last line needs (room()),
        and the page of the stage moves in what stands at the very edge (tools/build_hub_apollo.py), so a drawing that fails here
        writes outside its own picture: its layout is wrong at that width
     3. a drawing that is shown again stays as it is, also after its globe was open. It may be drawn smaller for the sake of its last line, but
        once, and never past the width under which it stands one thing under the other: there it would lay itself out anew, in front of the reader
     4. the sign of a number (15%, 30°, +7) is on its own side of the number, and its unit in Hebrew comes after it; what is asked for as a colour
        is one; and a formula or a name among Hebrew words is read from left to right, also under a hand (tools/order.mjs) and also in Safari, which on a canvas
        does not know every mark of direction (safari, in follow). Nor does it have a filter there, and no drawing asks for one
     5. beside the text its caption is seen, whole. A hand that moves the drawing gets its numbers instead, and with the next
        thing that the text shows the caption is back
     6. beside the text a drawing stands on its controls (stand() in engine/campus.js), and the rows of its sheet that were measured
        as empty are empty. A drawing that was changed since then is measured again, with --rooms
     7. a line of buttons with no room for all of them rolls by itself to the one that the text has just pressed (lines() there)
     8. no two words of a drawing stand on each other
     9. from a low place a drawing that is opened on the whole screen takes the form of that place, higher than it was (turn() in engine/campus.js),
        and what a hand has set stays as it was set: there, and when it is closed again. What no control holds, a point that is dragged or
        a step that was reached with a button, the drawing keeps by itself (api.keeps)
    10. on a small canvas of its own, on paper and at night: a line stops around the letters of a word, whichever of them is drawn first, and what is
        laid on a word stays on it (EMBED_JS in tools/build_hub_apollo.py)
    11. the control that the text beside a drawing asks for (data-ctl on its figure) is there, and it is the one that is seen (deck() in engine/campus.js),
        also in the state in which the drawing stands when the text asks for it, whatever that state moved;
        and the sandbox of a mission (data-ctl="*") shows the button that opens it, or all its controls
    12. the line of a slider, which the engine draws by itself (engine/campus.css), is full up to its knob
    13. opened on the whole screen of a computer a drawing fills the height or the width of its place, and all its controls and its words
        stand in the column beside it, whole, and under the way back to the reading (.les-shut in maslul/lesson.css). On a phone that lies on its side
        too, but there the column is longer than the screen and rolls: what has rolled up is neither seen nor pressed under the way back
    14. the photographs, maps and views in a drawing, and a dark field, have the round corners of the photographs of the page, wherever it stands: beside a
        text, on the whole screen, on a phone. Only at a side of the screen a corner is square. A frame around them goes round the corners with them, and on a
        page that is read none of them melts into the page. And on a phone a sheet goes to the sides of the screen or ends well before them (CLOSE in
        engine/campus.js). On the light page a photograph needs no quiet frame, a word has the colour that is read best on what it stands on, the lines of a graph stay quiet, and a
        line has the colour of the night where it lies on a globe or a photograph, also when it comes there from the paper, and a frame that marks one
        has the colour of what lies around it: on a canvas of its own (corners(), framed(), stands(), quiet(), rolls(), halves() and over() in EMBED_JS, atSides() in
        engine/campus.js, L.fade in the 00-tools.js of the space engineering course).
        And an Earth that has room in its picture is whole up to its poles, only a larger one melts into the page (melt() in engine/campus.js)
    15. a browser that refuses WebGL shows the same picture: of every kind of body that the three-dimensional drawings of a chapter are made of,
        one drawing is laid beside what it is with WebGL (soft in courses/spaceeng/chapters/04-attitude-control/sims/00-scene.js)
    16. a passage that asks for no state finds the drawing as it was first shown, whatever the one before it had set: what no control holds goes back
        too (api.keeps in engine/campus.js); and in every state the button that stands pressed is the one of what is drawn
    17. a scene that takes long to paint, on a computer without a graphics card, leaves the page half of the time (frame() in engine/campus.js)
    18. 2, 6 and 8 hold under a hand, too: where a drawing opens, and wherever the text asks the reader to move something, the control that stands
        beside the text goes its whole way (opened: every control), and time passes. A word that moves with the drawing finds a free place by
        itself (K.spot in shared/10-kit.js). And half a minute of its time by itself: a body on its way round does not go under the controls
    19. a photograph that comes late, on a weak line, is seen in every drawing that was painted without it, also in one that stands still; and it brings
        one new picture and not hundreds, however often the drawing asked meanwhile (wait and here in engine/campus.js)
    20. a device that asks for less motion: every drawing opens still, and one that can move has a button of its own that starts it and stops it (plays() in
        engine/campus.js). It is there only while something would move, also after a press on any of the drawing's own buttons, to ask that changes nothing
        in the drawing, it starts what it promises, and the line beside the text still has room for everything, also on a phone. A drawing that waits for its
        photograph has no button until it is here (starts). And every drawing clears its whole canvas before it paints. All the other checks look at a page without that button (bare), as most readers see it
    21. a point that moves by itself and can be taken by hand waits in the hand that holds it: it neither goes on along its way, nor does its drawing start anew
        because a slider follows the hand (held, in api.grab of engine/campus.js)
    22. when the graphics card lets go of the painter of the three-dimensional drawings, what stands there stays, and the next picture is painted by a new
        one and is the same; after one that fell at once the code paints by itself (fell in 00-scene.js). When every canvas is blank, as on a computer that
        slept, the page of the drawings comes anew: section 12 of tools/e2e_maslul.mjs
    23. the controls stand clear of one another: no name, no number (also the widest of its slider) and no button stands on another control or leaves the
        place (name_over in tools/build_hub_apollo.py)
    24. what a drawing says is said the way people say it, wherever a hand has brought its controls: never "1 שנים", and no number that is none (NaN). Of the
        units that it knows the engine makes "שנה אחת" by itself (one() in engine/campus.js); the rest is written in the drawing
    25. the small drawings of the glossary (Campus.gloss), each on a card of its own, by day in an ordinary window and at night in one so low that the card
        gets smaller: every one of them comes, and no word is cut, stands on another or is read backwards, at any moment of its movement and wherever a hand
        has brought its controls
    26. the 2D/3D switch of a map stands wholly on the map or wholly beside it, never half on it, inside the place; it covers no word, and it stays under the
        hand that has pressed it (stands() in courses/apollo/shared/20-view3d.js)
    27. when the light of the page turns, a drawing has the colours of the new light, whatever it kept of the old one when it was built, and what a hand has set
        stays: the one that is seen, and one that was built ahead and comes later (make() and day() in engine/campus.js) */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { cpus } from 'node:os';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ear, reader } from './order.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)), 'dist');
const args = process.argv.slice(2), take = (name, n) => { const i = args.indexOf(name); return i < 0 ? '' : args.splice(i, n)[n - 1]; };
const SHOTS = take('--shots', 2), SIZE = take('--size', 2), ALL = !!take('--all', 1), ROOMS = !!take('--rooms', 1), CARDS = !!take('--cards', 1), ONLY = take('--only', 2);
const [PART, PARTS] = (take('--part', 2) || '1/1').split('/').map(Number);
const SIZES = (SIZE ? [SIZE] : ['390x224', '359x298', '360x262', '738x330', '680x392', '573x670', '400x544', '400x411', '390x598', '750x319+', '1342x714']).map((s) => [...s.split('x').map((n) => parseInt(n, 10)), s.endsWith('+')]);
if (SHOTS) await mkdir(SHOTS, { recursive: true });

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  try {
    const f = join(ROOT, normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if (!f.startsWith(ROOT) || (await stat(f)).isDirectory()) throw 0;
    res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream', 'cache-control': 'max-age=600' }).end(await readFile(f));
  } catch (e) { res.writeHead(404, { 'content-type': 'text/html' }).end('<!doctype html>'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + server.address().port;

let pass = 0, fail = 0;
function check(name, ok, detail) { if (ok) pass++; else { fail++; console.log('  FAIL  ' + name + (detail ? '   ' + detail : '')); } }

/* the drawings of a chapter, and the states its lesson asks of them (what a passage shows, and the start and the end of a challenge) */
async function chapter(course, slug) {
  const code = await readFile(join(ROOT, 'hub', course + '-sims', slug + '.js'), 'utf8'), ids = [...code.matchAll(/(?:Campus|C)\.sim\(\s*['"]([\w-]+)['"]/g)].map((m) => m[1]);
  const shows = new Map(ids.map((id) => [id + ' null', { id, state: null }])), dir = join(ROOT, 'maslul/lessons', course);
  const add = (id, state, led) => { const k = id + ' ' + JSON.stringify(state); if (id && state) shows.set(k, { id, state, led: led || !!(shows.get(k) || {}).led }); };
  /* led: the state in which a drawing stands when the text asks the reader to move something in it (try) */
  const leads = (L) => { const left = {}; for (const m of L) { if (m.v && m.s) left[m.v] = m.s; if (m.k === 'try') add(m.v, left[m.v], true); } };
  const walk = (o) => { if (!o || typeof o !== 'object') return; if (Array.isArray(o.m)) leads(o.m); add(o.v, o.s); if (o.sim) { add(o.sim, o.state); add(o.sim, o.show); } Object.values(o).forEach(walk); };
  for (const f of await readdir(dir)) if (f.replace(/\D/g, '') === slug.slice(0, 2)) walk(JSON.parse(await readFile(join(dir, f), 'utf8')));
  const of = (L) => ONLY && !ROOMS ? L.filter((id) => ONLY.split(',').includes(id)) : L, some = CARDS ? [] : of(ids);      /* --rooms writes the whole file of a chapter anew: measure() */
  const small = of([...code.matchAll(/Campus\.gloss\(\s*['"]([\w-]+)['"]/g)].map((m) => m[1])), at = `/hub/${course}-sims/${slug}.html?`;
  return { name: course + '/' + slug.slice(0, 2), sims: resolve(ROOT, '../courses', course, 'chapters', slug, 'sims'), page: at + 'stage&bare', card: at + 'gl=', small, filter: /(?<!style)\.filter\s*=[^=]/.test(code), ids: some, shows: [...shows.values()].filter((x) => some.includes(x.id)) };
}
const chapters = [];
for (const dir of (await readdir(join(ROOT, 'hub'))).filter((d) => d.endsWith('-sims')).sort())
  for (const f of (await readdir(join(ROOT, 'hub', dir))).filter((x) => /^\d\d-.*\.js$/.test(x)).sort()) {
    const course = dir.replace(/-sims$/, ''), name = course + '/' + f.slice(0, 2);
    if (args.length && !args.some((a) => name.startsWith(a))) continue; const ch = await chapter(course, f.replace(/\.js$/, '')); if (ch.ids.length || ch.small.length) chapters.push(ch);
  }
check('there are drawings to look at', chapters.length > 0, args.join(' '));
/* what is painted with a filter comes without it in every Safari. A soft shadow that all of them know: R.shade() in courses/spaceeng/chapters/01-orbits/sims/00-z-real.js */
check('no drawing paints with a filter, which Safari does not have on a canvas', !chapters.some((ch) => ch.filter), chapters.filter((ch) => ch.filter).map((ch) => ch.name).join(', '));

/* every word that is written on a canvas is followed, and what sticks out of it is kept until the drawing is cleared */
const follow = () => {
  const P = CanvasRenderingContext2D.prototype, write = P.fillText, rim = P.strokeText, clear = P.clearRect;
  /* a number and its unit in Hebrew that are written from left to right, or a sign on the wrong side of its number */
  const turned = (s, way) => way === 'rtl' ? /(^|[\s(])[+\u2212-]\d/.test(s) : /[\d'"()±%.,:]/.test(s) && /^[^A-Za-z\u0370-\u03ff]*[\u05d0-\u05ea]/.test(s);
  /* what only Safari turns: on a canvas it does not know the marks U+2066 to U+2069 (kept() in tools/build_hub_apollo.py writes older ones in their place), and the last bracket of a formula that nobody marked goes to its other end */
  const safari = (s, way) => /[\u2066-\u2069]/.test(s) || way === 'rtl' && /[A-Za-z\u0370-\u03ff][^\u05d0-\u05ea()]*\([^\u05d0-\u05ea()]*\)(?![^\u05d0-\u05ea]*[A-Za-z\u0370-\u03ff])/.test(s.replace(/[\u202a\u202b][^\u202c]*\u202c/g, ''));
  const order = (x, s) => {
    const c = x.canvas; if (!c.isConnected || !/[\u05d0-\u05ea(\u2066-\u2069]/.test(s)) return;
    const way = x.direction === 'inherit' ? getComputedStyle(c).direction : x.direction; if (/[\u05d0-\u05ea]/.test(s) && turned(s, way) || safari(s, way)) (c.turned = c.turned || {})[s.slice(0, 30)] = 1;
  };
  P.strokeText = function (s) { order(this, String(s)); return rim.apply(this, arguments); };
  P.fillText = function (s, x, y, most) {
    const T = this.getTransform(), c = this.canvas; s = String(s); order(this, s);
    if (c.isConnected && !T.b && !T.c && T.a > 0 && this.globalAlpha > 0.05) {
      const m = this.measureText(s), out = Math.max(T.f / T.d + y + m.actualBoundingBoxDescent - c.height / T.d, m.actualBoundingBoxAscent - y - T.f / T.d,
        T.e / T.a + x + m.actualBoundingBoxRight - c.width / T.a, m.actualBoundingBoxLeft - x - T.e / T.a);
      if (out > 1.5) (c.cutWords = c.cutWords || {})[s.slice(0, 30)] = Math.round(out);
      if (this.globalAlpha > 0.35 && s.trim()) (c.words = c.words || []).push([s, T.e / T.a + x - m.actualBoundingBoxLeft, T.f / T.d + y - m.actualBoundingBoxAscent, T.e / T.a + x + m.actualBoundingBoxRight, T.f / T.d + y + m.actualBoundingBoxDescent]);
    }
    return most === undefined ? write.call(this, s, x, y) : write.call(this, s, x, y, most);
  };
  P.clearRect = function (x, y, w, h) { if (w * h > 20000) { this.canvas.cutWords = {}; this.canvas.turned = {}; this.canvas.odd = {}; this.canvas.words = []; } return clear.call(this, x, y, w, h); };
  /* what is not a colour ("#2580C48830") is passed over by the browser, and the thing comes in the colour before it */
  const known = new Map(), colour = (v) => { if (typeof v !== 'string') return !!v; if (!known.has(v)) known.set(v, CSS.supports('color', v)); return known.get(v); };
  for (const k of ['fillStyle', 'strokeStyle']) {
    const own = Object.getOwnPropertyDescriptor(P, k);
    Object.defineProperty(P, k, { get: own.get, set(v) { if (!colour(v)) (this.canvas.odd = this.canvas.odd || {})[v] = 1; own.set.call(this, v); } });
  }
};
/* in the page of a chapter: the shown drawing still waits for its photograph. It says so, or there is nothing on it yet */
const waits = () => {
  window.late = () => {
    const f = document.querySelector('figure.sim.on'), c = f && f.querySelector('.sim-stage canvas'); if (!c || !f._api || !f._api.rec.empty) return false;
    return c.waits || !new Uint32Array(c.getContext('2d').getImageData(0, 0, c.width, c.height).data.buffer).some((v) => v >>> 24 > 10);
  };
};

/* in the page of a chapter: the words of a drawing that stand on each other. The same word twice in one place is its shade */
const crowd = () => {
  window.crowded = (c) => {
    const L = c && c.words || [], out = {};
    L.forEach((a, i) => L.slice(i + 1).forEach((b) => {
      const w = Math.min(a[3], b[3]) - Math.max(a[1], b[1]), h = Math.min(a[4], b[4]) - Math.max(a[2], b[2]); if (w < 3 || h < 2) return;
      if (a[0] === b[0] && Math.abs(a[1] - b[1]) < 3 && Math.abs(a[2] - b[2]) < 3) return;
      const part = h / Math.min(a[4] - a[2], b[4] - b[2]), area = w * h / Math.min((a[3] - a[1]) * (a[4] - a[2]), (b[3] - b[1]) * (b[4] - b[2]));
      if (part > 0.25 && area > 0.06) out[`"${a[0].slice(0, 24)}" and "${b[0].slice(0, 24)}" ${Math.round(w)}×${Math.round(h)}`] = 1;
    }));
    return Object.keys(out).slice(0, 4).join(', ');
  };
};

/* in the page of a chapter: a map that has a 2D/3D switch is turned into a globe (1), or back (0) */
const turned = (k) => { const b = document.querySelectorAll('figure.sim.on .view-btn')[k]; if (b) b.click(); return !!b; };

/* in the page of a chapter: the rows that the shown drawing has used until now, in all the states it was seen in: {'': [first, last], ' 3d': …}. A row is
   empty when nothing but the colour of the page is on it. each: every slider first goes its whole way by itself, from the state in which
   the drawing stands, as under the hand of a reader who has the one control beside the text, and then half a minute of its time passes. turns: how many
   times it is then taken by a hand that tries everything it has: every slider, every button, a drag over the picture, and time that passes */
const uses = ([turns, seed, each]) => {
  const f = document.querySelector('figure.sim.on'), s = f.querySelector('.sim-stage'), c = s.querySelector('canvas'), g = c.getContext('2d'), rec = f._api.rec, all = window._used = window._used || {}, of = all[f.dataset.sim] = all[f.dataset.sim] || {};      /* kept by its name: when the light turns the drawing is built anew, in a figure of its own */
  const p = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); p.fillStyle = f._api.colors.bg; p.fillRect(0, 0, 1, 1); const paper = new Uint32Array(p.getImageData(0, 0, 1, 1).data.buffer)[0];
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, any = (a) => a[Math.floor(rnd() * a.length)];
  const see = (low) => {
    const w = c.width, h = c.height, k = h / c.offsetHeight, D = new Uint32Array(g.getImageData(0, 0, w, h).data.buffer), key = s.classList.contains('view-3d') ? ' 3d' : '';
    const empty = (y) => { for (let i = y * w; i < y * w + w; i++) if (D[i] >>> 24 > 10 && D[i] !== paper) return false; return true; };
    let a = 0, z = h - 1; while (a < h && empty(a)) a++; while (z > a && empty(z)) z--; if (a === h || late()) return;
    const o = of[key] = of[key] || [1e4, 0, c.offsetHeight]; o[0] = Math.min(o[0], Math.floor(a / k)); o[1] = Math.min(o[2], Math.max(o[1], Math.ceil((z + 1) / k), low ? Math.ceil(rec.low()) : 0));
  };
  const at = () => { const r = c.getBoundingClientRect(); return { clientX: r.left + rnd() * r.width, clientY: r.top + rnd() * r.height }; };
  const touch = (t, p) => c.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', button: 0, buttons: 1, ...p }));
  see(true);
  if (each) for (const { el: e } of rec.sliders) { const was = e.value, to = (v) => { e.value = v; e.dispatchEvent(new Event('input')); }; for (let i = 0; i <= 12; i++) { to(+e.min + (e.max - e.min) * i / 12); see(true); } to(was); }
  const pass = (n, step, every) => { for (let t = 1; t <= n && rec.loops.length; t++) { f._time = (f._time || 0) + step; rec.loops.forEach((q) => q(step, f._time)); if (t % every === 0) see(); } };
  if (each) { rec.play = true; pass(300, 0.1, 6); rec.play = false; }      /* as for whoever sees it move (still in engine/campus.js) */
  for (let i = 0; i < turns; i++) {
    for (const { el: e } of rec.sliders) { const r = rnd(), lo = +e.min, hi = +e.max; e.value = r < 0.3 ? lo : r < 0.6 ? hi : lo + rnd() * (hi - lo); e.dispatchEvent(new Event('input')); }
    for (const q of f.querySelectorAll('.ctl-choice')) any(q.querySelectorAll('.sim-btn')).click();
    for (const b of f.querySelectorAll('.sim-controls .sim-btn')) if (!b.closest('.ctl-choice') && rnd() < 0.4) b.click();
    if (s.querySelector('.view-btn')) s.querySelectorAll('.view-btn')[i % 2].click();      /* the map and the globe in turn */
    see(true);
    if (rnd() < 0.5) { touch('pointerdown', at()); touch('pointermove', at()); see(); touch('pointermove', at()); touch('pointerup', at()); see(); }
    pass(24, 0.05, 6);
  }
  return of;
};
/* --rooms. The places of a drawing beside the text, from a narrow window to a wide one (--fg and --fh in maslul/reading.css): for each width a low window and a high one. The page has no
   place between 479 and 520 px. The first place says which drawings are written down: those that leave more than a few rows */
const PLACES = [[400, 544], [400, 435], [343, 467], [343, 400], [479, 651], [479, 521], [520, 707], [520, 566]], FEW = 20;
async function measure(ch) {
  const used = {}, ids = ONLY ? ch.ids.filter((id) => ONLY.split(',').includes(id)) : ch.ids; if (!ids.length) return;
  for (const of of PLACES) {
    const [W, H] = of;
    const ctx = await browsers[0].newContext({ viewport: { width: W, height: H }, reducedMotion: 'reduce', locale: 'he-IL' }); await ctx.addInitScript(waits); const page = await ctx.newPage();
    const say = (m) => page.evaluate((m) => document.querySelector('iframe').contentWindow.postMessage(m, '*'), { campusStage: 1, ms: 0, cap: true, ...m });
    await page.goto(BASE + '/none'); await page.setContent(`<body style="margin:0"><iframe style="display:block;border:0;width:${W}px;height:${H}px;color-scheme:dark" src="${BASE + ch.page}"></iframe>`);
    const stage = await (await page.waitForSelector('iframe')).contentFrame(); await stage.waitForSelector('html.stage'); await page.waitForTimeout(250);
    for (const id of ids) {
      if (of !== PLACES[0] && !used[id]) continue;
      let r = null, n = 0;
      for (const day of [true, false]) {
        for (const q of ch.shows.filter((q) => q.id === id)) {
          await say({ show: id, state: q.state, fresh: true, day });
          await stage.waitForFunction((id) => { const f = document.querySelector('figure.sim.on'); return f && f.dataset.sim === id && f._api && !late(); }, id, { timeout: 5000 }).catch(() => {});
          await page.waitForTimeout(n++ ? 20 : 200); r = await stage.evaluate(uses, [0, 1, day]);
          if (await stage.evaluate(turned, 1)) { r = await stage.evaluate(uses, [0, 1]); await stage.evaluate(turned, 0); }
        }
        if (day) r = await stage.evaluate(uses, [12, 11]);      /* at night the same shapes come in other colours: the states alone are enough */
      }
      if (of === PLACES[0] && !Object.values(r).some(([a, z, h]) => a + h - z > FEW)) continue;
      used[id] = used[id] || {}; used[id][of] = r;
    }
    await ctx.close();
  }
  const widths = [...new Set(PLACES.map((p) => p[0]))].sort((a, b) => a - b), now = { widths };
  for (const id of Object.keys(used)) {
    /* six numbers for each width: the height of the low sheet, its empty rows above and under; and the same for the high one */
    const [flat, globe] = ['', ' 3d'].map((key) => widths.map((w) => PLACES.filter((p) => p[0] === w).reverse().flatMap((p) => { const o = used[id][p][key]; return o ? [o[2], o[0], o[2] - o[1]] : [NaN]; })));
    const whole = (all) => !all.flat().some(isNaN), put = (name, all) => { if (whole(all)) now[name] = all; };
    /* a globe that takes about the place of the map: one place for the two, and nothing moves with the switch */
    const one = whole(globe) && whole(flat) && flat.every((o, i) => o.every((x, j) => Math.abs(x - globe[i][j]) < 24));
    put(id, one ? flat.map((o, i) => o.map((x, j) => Math.min(x, globe[i][j]))) : flat); if (!one) put(id + ' 3d', globe);
  }
  /* the drawings that were not measured now keep what is written */
  const file = join(ch.sims, 'rooms.json'), was = ONLY ? JSON.parse(await readFile(file, 'utf8').catch(() => '{}')) : {}, name = (id) => id.replace(/ 3d$/, '');
  const all = { ...Object.fromEntries(Object.entries(was).filter(([id]) => !ids.includes(name(id)))), ...now }, order = (id) => ch.ids.indexOf(name(id)) + (id !== name(id) ? 0.5 : 0);
  const list = Object.keys(all).filter((id) => id !== 'widths' && ch.ids.includes(name(id))).sort((a, b) => order(a) - order(b));
  await writeFile(file, '{\n' + ['widths', ...list].map((id) => JSON.stringify(id) + ': ' + JSON.stringify(all[id])).join(',\n') + '\n}\n'); console.log(`${ch.name}: ${list.length} of ${ch.ids.length} drawings leave rows empty`);
}

/* in the page of a chapter: which kinds of bodies (k in 00-scene.js) were drawn in three dimensions since the last call */
const bodies = () => {
  const K = new Set(); let S; window.kinds = () => { const r = [...K]; K.clear(); return r; };
  Object.defineProperty(window, 'Sat3', { configurable: true, get: () => S, set(v) {
    let draw; S = v; Object.defineProperty(v, 'draw', { get: () => draw, set(fn) { draw = function (ctx, s) { s.items.forEach((i) => i && K.add(i.k || 0)); return fn.apply(this, arguments); }; } });
  } });
};
/* in the page of a chapter: where a drawing laid its flat map, in the units of its sheet (c.flat). As a globe it has none */
const maps = () => {
  let A; Object.defineProperty(window, 'ApolloView', { configurable: true, get: () => A, set(v) {
    const add = v.add; A = v;
    v.add = (api, cv, base) => { const V = add(api, cv, base); for (const k of ['map', 'region']) { const own = V[k]; V[k] = (K, ctx, x, y, w, h, ...a) => { cv.el.flat = V.is3d ? null : [x, y, x + w, y + h]; return own(K, ctx, x, y, w, h, ...a); }; } return V; };
  } });
};
/* in the page of a chapter: while window.blind is set, nothing is painted in three dimensions. A hand that goes the whole way of every slider (18) asks for thousands of pictures, of most of them only
   the words are looked at, and a computer without a graphics card would take many minutes for the rest */
const blinds = () => { for (const X of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) for (const k of X ? ['drawArrays', 'drawElements', 'clear'] : []) { const own = X.prototype[k]; X.prototype[k] = function (...a) { if (!window.blind) own.apply(this, a); }; } };
const refuse = () => { const P = HTMLCanvasElement.prototype, was = P.getContext; P.getContext = function (kind) { return /webgl/.test(kind) ? null : was.apply(this, arguments); }; };
/* two pictures: how many percents of their dots differ */
const other = (a, b, by = 30) => { if (a.length !== b.length) return 100; let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2])) > by) n++; return n / a.length * 400; };
/* the shown drawing, a hundred dots wide, on white */
const small = () => {
  const c = document.querySelector('figure.sim.on .sim-stage canvas'), p = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); p.canvas.width = 100; p.canvas.height = Math.round(100 * c.height / c.width);
  p.fillStyle = '#FFFFFF'; p.fillRect(0, 0, 100, p.canvas.height); p.imageSmoothingQuality = 'high'; p.drawImage(c, 0, 0, 100, p.canvas.height); return [...p.getImageData(0, 0, 100, p.canvas.height).data];
};

/* in the page of a chapter: the picture of the shown drawing is kept (atFirst), and later: how many percents of it are something else (since), and which of the
   pressed buttons, pressed once more, make another picture (lies). A button that also moves a slider or a time begins something anew, and that is another matter */
const memory = () => {
  /* way: what is still on its way: a photograph, or the next step of a drawing that works its chart out in steps */
  let way = 0, C; const on = (p) => { const off = () => { way--; }; way++; p.then(off, off); return p; }, later = window.setTimeout.bind(window);
  window.setTimeout = (fn, ms = 0, ...a) => { if (ms <= 50) on(new Promise((r) => later(r, ms + 1))); return later(fn, ms, ...a); };
  for (const k of ['fetch', 'createImageBitmap']) { const own = window[k]; window[k] = (...a) => on(own.apply(window, a)); }
  for (const k of ['blob', 'arrayBuffer']) { const own = Response.prototype[k]; Response.prototype[k] = function () { return on(own.call(this)); }; }      /* fetch answers when the head of a file is here, and on a busy machine its body comes some frames later */
  const send = XMLHttpRequest.prototype.send; XMLHttpRequest.prototype.send = function (...a) { on(new Promise((r) => this.addEventListener('loadend', r, { once: true }))); return send.apply(this, a); };
  const src = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
  /* A photograph of a drawing comes after all the rest. The two of the whole Earth that the engine loads for itself paint every drawing once more when they are here, and a drawing that stays without its own was saved by them, but only when they came last */
  const LAST = 250, last = (fn) => on(nap(LAST).then(fn));
  Object.defineProperty(HTMLImageElement.prototype, 'src', { ...src, set(v) { on(new Promise((r) => { for (const e of ['load', 'error']) this.addEventListener(e, r, { once: true }); })); last(() => src.set.call(this, v)); } });
  Object.defineProperty(window, 'Campus', { configurable: true, get: () => C, set(v) {
    const sim = v.sim; C = v; for (const k of ['picture', 'bytes']) { const own = v[k]; v[k] = (file, fn) => own(file, (x) => last(() => fn(x))); }
    v.sim = (id, fn) => sim(id, function (host, api) { const canvas = api.canvas; host._sheets = []; api.canvas = (...a) => { const c = canvas.apply(api, a); host._sheets.push(c); return c; }; return fn(host, api); });
  } });
  const nap = (ms) => new Promise((r) => later(r, ms)), quiet = async () => { for (let n = 0; n < 3; n = way ? 0 : n + 1) await new Promise((r) => requestAnimationFrame(r)); return document.querySelector('figure.sim.on'); };
  /* the sheet that a drawing is told of: when its last line needs more room than before, the drawing gets a little less, and is another picture by right */
  const form = (f) => f._sheets.map((c) => [c.w, c.h, c.z]).join(), held = (f) => f._api.rec.ctls.map((c) => String(c.value)).join('|') + form(f);
  const off = async (a) => { let v = 0; for (const ms of [0, 250, 900, 2500]) { await nap(ms); v = other(a, small()); if (v < 0.5) return 0; } return v; };
  window.atFirst = async () => { const f = await quiet(); f._was = [form(f), small()]; };
  window.since = async () => { const f = await quiet(); return f._was[0] === form(f) ? off(f._was[1]) : 0; };
  window.lies = async () => {
    const f = await quiet(), out = [];
    for (const b of f.querySelectorAll('.ctl-choice>[aria-pressed="true"]')) { const was = held(f), a = small(); b.click(); await quiet(); if (held(f) !== was) continue; const v = await off(a); if (v) out.push(`${b.textContent} (${v.toFixed(1)}%)`); }
    return out.join(', ');
  };
};
const shown = (id) => document.querySelector('figure.sim.on')?.dataset.sim === id;
/* a wait for a drawing. Eighteen pages draw at once on four cores without a graphics card, and there one frame of a heavy drawing may take seconds: it is asked for by the clock and not with every frame, and it is given time */
const SLOW = { timeout: 120000, polling: 100 };
/* a few browsers side by side: one browser puts the frames of all its pages on the screen one after the other, and most of the machine would stand idle */
const browsers = await Promise.all(Array.from({ length: ROOMS ? 1 : Math.max(1, Math.min(4, cpus().length - 1)) }, () => chromium.launch()));
const started = Date.now(), TURN = [480, 560];      /* TURN: SMALL in engine/campus.js */
let count = 0; const said = new Map();      /* said: every line of words that the drawings wrote */
if (ROOMS) {
  const q = chapters.slice(); await Promise.all([0, 1, 2].map(async () => { while (q.length) await measure(q.shift()); }));
  await browsers[0].close(); server.close(); console.log(Math.round((Date.now() - started) / 1000) + ' seconds. Now: bash tools/build_web.sh'); process.exit(0);
}
async function look(browser, ch, [W, H, side]) {
  const open = W >= 900, up = W < 520 && H > 1.45 * W, study = !up && H > W && H >= 400 && W <= 520, phone = W < 600 && !study || side, low = W >= 300 && W < 560 && H - (H >= 400 ? 140 : W < 375 && H >= 260 ? 72 : 50) < 0.68 * W;      /* low: the places of lies() in engine/campus.js that are narrower than a drawing's sheet: opened, it has another form there. up: opened on a phone, higher than any place beside a text. side: opened on one that lies on its side */
  const from = up ? [W, 224] : side ? [330, 300] : W === 390 ? [844, 390] : [W, H];      /* a phone that is turned: its drawings were built for a wide place, and the low one came later */
  const errors = [], ctx = await browser.newContext({ viewport: { width: from[0], height: from[1] }, isMobile: phone, hasTouch: phone, reducedMotion: 'reduce', locale: 'he-IL' }), page = await ctx.newPage(), name = ch.name + ch.piece + ', ' + W + '×' + H;
  const say = (m) => page.evaluate((m) => document.querySelector('iframe').contentWindow.postMessage(m, '*'), { campusStage: 1, ms: 0, ...(study ? { day: true, cap: true, free: true } : open || up || side ? { full: true, cap: true } : {}), ...m });
  try {
    await ctx.addInitScript(waits); await ctx.addInitScript(ear); await ctx.addInitScript(follow); await ctx.addInitScript(crowd); await ctx.addInitScript(blinds); await ctx.addInitScript(bodies); await ctx.addInitScript(maps); if (low) await ctx.addInitScript(holds); page.on('pageerror', (e) => errors.push(String(e).slice(0, 160))); page.on('console', (m) => { if (m.type() === 'error' && /simulation/.test(m.text())) errors.push(m.text().slice(0, 160)); });
    await page.goto(BASE + '/none'); await page.setContent(`<meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;background:#02040B"><iframe style="display:block;border:0;width:${from[0]}px;height:${from[1]}px;color-scheme:dark" src="${BASE + ch.page}"></iframe>`);
    const stage = await (await page.waitForSelector('iframe')).contentFrame(); await stage.waitForSelector('html.stage'); await page.waitForTimeout(250);
    if (from[0] !== W || up) { await say({ ready: ch.ids, full: open }); await page.waitForTimeout(250); await page.setViewportSize({ width: W, height: H }); await page.evaluate(([w, h]) => { const f = document.querySelector('iframe'); f.style.width = w + 'px'; f.style.height = h + 'px'; }, [W, H]); await page.waitForTimeout(250); }
    let led = false; const solid = [], met = new Set();      /* led: the words ask now for a control. solid: the drawings of check 15 */
    const now = (hand) => stage.evaluate(async ([study, led, open, hand, TURN, up, side]) => {
      /* the controls take their room and the drawing takes what is left of it with the next frame, and a slow machine is late with its frames */
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r))));
      const f = document.querySelector('figure.sim.on') || document.body, c = f.querySelector('.sim-stage canvas'), g = c && c.getContext('2d'), k = f.querySelector('.dk-words>.dk-cap'), n = f.querySelector('.dk-words>.sim-readout');
      const seen = (e) => !!e && getComputedStyle(e).visibility === 'visible' && e.offsetHeight > 0; hearAll(f);
      return { id: f.dataset.sim, drawn: !!f.querySelector('.sim-stage canvas, .sim-stage svg'), late: late(), cut: Object.entries(c && c.cutWords || {}).map(([s, n]) => `"${s}" ${n}`).join(', '), over: crowded(c),
        w: c ? c.clientWidth : 0, z: g ? c.width / c.clientWidth / g.getTransform().a : 1,      /* z: how much smaller than its own size it is drawn */
        strip: (side || Campus.flat()) && !!f._api && (!!f._api.rec.wide || innerWidth <= TURN[0]),      /* it has the form of a low place, or of a place beside its controls, from the start, on a sheet of that width (full in fit() of engine/campus.js) */
        sign: [...f.querySelectorAll('.ctl-val bdi')].filter((b) => b.nextSibling && /^[°%]/.test(b.nextSibling.data)).map((b) => b.textContent).concat(Object.keys(c && c.turned || {})).join(', '), odd: Object.keys(c && c.odd || {}).join(', '),
        cap: !k ? 'it has none' : !seen(k) ? 'it is not seen' : k.getBoundingClientRect().bottom > innerHeight + 1 ? 'it is cut' : '', told: seen(n) && !!n.textContent.trim(), stands: stands(f, c, g), away: away(f), ask: asked(f), line: line(f), tight: tight(f), beside: beside(f, c), bar: bar(f, c, g), sits: sits(f), way: hand && c && f._api ? walk() : [] };
      /* a hand on what stands beside the text: a slider goes its way in steps, of a line of buttons one is pressed after the other, and time passes. Opened, every control is there. What is wrong on the way, and where */
      function walk() {
        const out = {}, rec = f._api.rec, at = () => [...f.querySelectorAll('.ctl')].map((x) => [x.querySelector('.ctl-name'), x.querySelector('input[type=range]')]).filter(([n, x]) => n && x).map(([n, x]) => n.textContent + ' ' + x.value).concat([...f.querySelectorAll('.sim-controls [aria-pressed="true"]:not(.dk-name)')].map((b) => b.textContent)).join(', ');
        /* whole: also what is painted is looked at, in a place where the drawing stands on its controls. c.kept: the parts of a drawing that are painted once (L.keep) */
        const see = (whole, fn) => { window.blind = !(study && whole); if (!window.blind) c.kept = null; fn(); for (const w of [crowded(c), ...Object.keys(c.cutWords || {}).map((s) => `"${s}" is cut`), window.blind ? '' : stands(f, c, g), strange()]) if (w) { const k = w.replace(/\d+/g, ''); out[k] = out[k] || w + ' [' + at() + ']'; } };
        const strange = () => {
          for (const s of [...f.querySelectorAll('.sim-readout, .ctl-val')].map((e) => e.textContent).concat((c.words || []).map((w) => w[0]))) {
            const t = s.replace(/[\u200e\u200f\u2060\u202a-\u202e\u2066-\u2069]/g, ''), m = /NaN|undefined|Infinity|(^|[\s(])([בהוכלמש]-)?1[ \u00a0](?!ל?פחות)[א-ת]+(ים|ות)(?![א-ת])/.exec(t); if (m) return `it says «${t.slice(Math.max(0, m.index - 24), m.index + m[0].length + 12).trim()}»`;
          }
          return '';
        };
        const time = (n) => { for (let t = 3; t <= n && rec.loops.length; t += 3) see(t === n, () => { for (let k = 0; k < 3; k++) { f._time = (f._time || 0) + 0.1; rec.loops.forEach((q) => q(0.1, f._time)); } }); };
        const all = [...(open || up || side ? f.querySelector('.sim-controls') : f.querySelector('.dk-line') || f).querySelectorAll('input[type=range], .sim-btn')].filter((x) => x.offsetWidth), to = (e, v) => { e.value = v; e.dispatchEvent(new Event('input')); };
        for (const e of all) { if (e.type !== 'range') { see(true, () => { e.click(); news(f, f.querySelector('.dk-line>.dk-row')); }); time(6); continue; } const was = e.value; for (let i = 0; i <= 12; i++) { see(i % 4 === 0, () => to(e, +e.min + (e.max - e.min) * i / 12)); if (i === 6) time(12); } see(true, () => to(e, was)); }
        window.blind = false; c.kept = null;
        return Object.values(out);
      }
      /* opened on a computer, and on a phone that lies on its side: the drawing at the left, and at the right the column with everything else. On the phone what is under the first controls rolls, and once a hand has moved something (said) the numbers stand in the place of the caption */
      function beside(f, c) {
        if (!open && !side || !c) return '';
        const k = f.querySelector('.sim-controls'), q = k.getBoundingClientRect(), p = c.getBoundingClientRect(), top = Math.min(...[...k.querySelectorAll('.ctl, .sim-btn, .dk-cap')].filter((x) => x.offsetWidth).map((x) => x.getBoundingClientRect().top));
        const cap = side && k.querySelector('.dk-words>.dk-cap'), says = cap && cap.parentNode.querySelector('.sim-readout'), was = f.classList.contains('said'); f.classList.add('said'); const both = !!says && !!says.textContent.trim() && cap.offsetHeight > 0; f.classList.toggle('said', was);
        return p.right > q.left ? 'its controls do not stand beside it' : p.width < 0.9 * q.left && p.height < 0.9 * innerHeight ? `it is only ${Math.round(p.width)}×${Math.round(p.height)}`
          : open && k.scrollHeight > k.clientHeight + 1 ? `its column is ${k.scrollHeight - k.clientHeight} px too long` : top < 50 ? 'a control stands under the way back' : both ? 'after a hand its caption still stands before the numbers' : '';
      }
      /* the controls: what stands on another one or leaves the place. A name counts where its letters are, and a round button, which is larger for a finger, where it is seen; of a line that rolls (away) only the part in sight */
      function tight(f) {
        const all = [], out = [];
        for (const [some, x, y] of [['.ctl-name, .ctl-val', 0, 3], ['.ctl input', 2, 8], ['.sim-btn, .dk-name', 0, 0], ['.dk-open, .dk-i, .dk-play', 9, 9]]) for (const e of f.querySelectorAll(some)) {
          if (!seen(e)) continue;
          const roll = e.closest('.dk-row, .dk-names'), z = roll && roll.scrollWidth > roll.clientWidth + 1 ? roll.getBoundingClientRect() : { left: -1e4, right: 1e4 }, letters = document.createRange(); letters.selectNodeContents(e);
          const what = e.matches('input') ? 'the slider of ' + e.closest('.ctl').querySelector('.ctl-name').textContent : e.textContent.trim() || e.className;
          for (const q of e.matches('.ctl-name') ? letters.getClientRects() : [e.getBoundingClientRect()]) { const b = [e, what, Math.max(q.left + x, z.left), q.top + y, Math.min(q.right - x, z.right), q.bottom - y]; if (b[4] - b[2] > 1) all.push(b); }
        }
        all.forEach((a, i) => {
          const off = Math.max(-a[2], a[4] - innerWidth); if (off > 1) out.push(`«${a[1]}» leaves the place by ${Math.round(off)} px`);
          all.slice(i + 1).forEach((b) => { const w = Math.min(a[4], b[4]) - Math.max(a[2], b[2]), h = Math.min(a[5], b[5]) - Math.max(a[3], b[3]); if (a[0] !== b[0] && w > 1 && h > 1) out.push(`«${a[1]}» and «${b[1]}» stand on each other, ${Math.round(w)}×${Math.round(h)}`); });
        });
        return out.join(', ');
      }
      /* the switch of a map, on the sheet as it is seen: the map and the words are written down in the units of the sheet */
      function sits(f) { const b = f.querySelector('.view-toggle'), q = b && b.getBoundingClientRect(); return q && q.width ? [q.left, q.top, q.right, q.bottom] : null; }
      function bar(f, c, g) {
        const q = sits(f); if (!q || !g) return '';
        const p = c.getBoundingClientRect(), k = p.width * g.getTransform().a / c.width, on = (x, y, X, Y) => [Math.min(q[2], p.left + X * k) - Math.max(q[0], p.left + x * k), Math.min(q[3], p.top + Y * k) - Math.max(q[1], p.top + y * k)], out = [];
        if (q[0] < 0 || q[1] < 0) out.push('it is cut at the edge of the place');
        if (c.flat) { const [w, h] = on(...c.flat); if (w > 1 && h > 1 && (w < q[2] - q[0] - 1 || h < q[3] - q[1] - 1)) out.push(`only ${Math.round(w)}×${Math.round(h)} of its ${Math.round(q[2] - q[0])}×${Math.round(q[3] - q[1])} stand on the map`); }
        for (const [s, ...r] of c.words || []) { const [w, h] = on(...r); if (w > 2 && h > 2) out.push(`it covers "${s.slice(0, 24)}"`); }
        return [...new Set(out)].join(', ');
      }
      /* the line of a slider is drawn by the engine: full up to the knob, wherever the knob was brought from */
      function line(f) { return [...f.querySelectorAll('input[type=range]')].filter((x) => !(Math.abs(parseFloat(x.style.getPropertyValue('--fill')) - (x.value - x.min) / (x.max - x.min) * 100) <= 1)).map((x) => x.closest('.ctl').querySelector('.ctl-name').textContent).join(', '); }
      /* of a choice longer than the line, which rolls, one button is in sight: the one that is pressed (away) */
      function asked(f) {
        const name = f.dataset.ctl; if (!name) return '';
        if (name === '*') {      /* a sandbox: one button that opens it with all its controls, or, where there is room, all of them; opened on a phone, one slider at a time and the names of all of them above it; and on one that lies on its side a column that rolls and begins with the first of them */
          const all = f.querySelector('.dk-all'), L = all && all.offsetWidth ? [all] : [...f.querySelectorAll('.ctl, .dk-row .sim-btn')], seen = (x) => { const q = x.getBoundingClientRect(); return q.width && q.bottom < innerHeight + 1; };
          const names = [...f.querySelectorAll('.dk-name')].filter(seen).map((x) => x.textContent);
          return L.length && (side ? L.slice(0, 1) : L).every((x) => seen(x) || names.includes((x.querySelector('.ctl-name') || x).textContent)) ? '' : 'neither its controls nor the button that opens them';
        }
        const b = [...f.querySelectorAll('.ctl, .ctl-choice, .sim-btn')].find((x) => (x.matches('.sim-btn') ? x : x.querySelector('.ctl-name') || x).textContent === name); if (!b) return 'no control is called ' + name;
        const z = (b.closest('.dk-row') || b).getBoundingClientRect();
        return (b.matches('.ctl-choice') ? [...b.querySelectorAll('.sim-btn')] : [b]).some((x) => { const q = x.getBoundingClientRect(); return q.width && q.bottom < innerHeight + 1 && q.left > z.left - 2 && q.right < z.right + 2; }) ? '' : name;
      }
      /* its last row (f._foot: as it was measured, or where its words end now) is just above the controls, and nothing is drawn on them */
      function stands(f, c, g) {
        if (!study || !g) return '';
        const y = c.getBoundingClientRect(), k = c.height / c.offsetHeight, foot = f._foot || 0, near = f.querySelector('.sim-controls').getBoundingClientRect().top - y.top - foot, h = Math.floor(c.height - (foot + 6) * k);
        if (near < -1 || near > 10 + (f.querySelector('.sim-stage :is(.grab-hint, .orbit-hint)')?.offsetHeight || 0)) return Math.round(near) + ' px from its controls';
        const D = h > 0 ? new Uint32Array(g.getImageData(0, c.height - h, c.width, h).data.buffer) : [];
        for (let i = D.length - 1; i >= 0; i--) if (D[i] >>> 24 > 10 && D[i] !== paper(f)) return `it ends in row ${Math.ceil((c.height - h + Math.floor(i / c.width) + 1) / k)}, and in rooms.json in row ${foot}`;
        return '';
      }
      /* a line of buttons with no room for all of them: of those that are pressed, one of the group that was changed last is in sight; before any was changed, the button that the text asks for. When the words ask for a control (led), the line rolls to that one: asked() */
      function away(f) {
        const r = f.querySelector('.dk-line>.dk-row'); if (!r || !r.offsetWidth) return '';      /* a slider stands in the line: when the buttons come back, only what was changed meanwhile is new */
        const on = news(f, r); if (led) { f._last = null; return ''; }
        if (!on.length || r.scrollWidth < r.clientWidth + 2) return '';
        const z = r.getBoundingClientRect(), of = f._last || (r._ask ? [r._ask] : on); return of.some((b) => { const q = b.getBoundingClientRect(); return q.left > z.left - 2 && q.right < z.right + 2; }) ? '' : of.map((b) => b.textContent.trim()).join(', ');
      }
      function news(f, r) { const on = r ? [...r.querySelectorAll('.ctl-choice>[aria-pressed="true"]')] : [], fresh = on.filter((b) => f._on && !f._on.includes(b)); f._on = on; if (fresh.length) f._last = fresh; return on; }
      function paper(f) { if (!f._paper) { const p = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); p.fillStyle = f._api.colors.bg; p.fillRect(0, 0, 1, 1); f._paper = new Uint32Array(p.getImageData(0, 0, 1, 1).data.buffer)[0]; } return f._paper; }
    }, [study, led, open, hand, TURN, up, side]);
    const ways = [], missing = [], cut = [], over = [], moves = [], signs = [], odd = [], caps = [], feet = [], gone = [], asks = [], lines = [], sides = [], tights = [], bars = [];
    const note = (at, what) => {
      if (at.cut) cut.push(what + ': ' + at.cut); if (at.over) over.push(what + ': ' + at.over); if (at.sign) signs.push(what + ': ' + at.sign); if (at.odd) odd.push(what + ': ' + at.odd);
      if (study && at.cap) caps.push(what + ': ' + at.cap); if (at.stands) feet.push(what + ': ' + at.stands); if (at.away) gone.push(what + ': ' + at.away); if (at.line) lines.push(what + ': ' + at.line); if (at.beside) sides.push(what + ': ' + at.beside); if (at.tight) tights.push(what + ': ' + at.tight); if (at.bar) bars.push(what + ': ' + at.bar);
    };
    for (const { id, state, led: lead } of ch.shows) {
      led = lead; if (H === 544 && !state) await stage.evaluate(() => window.kinds());
      await say({ show: id, state, fresh: true, led });
      /* a photograph, a font and the height of the last line may still be on their way */
      let at; for (const wait of [70, 300, 900]) { await page.waitForTimeout(wait); at = await now(); if (at.id === id && at.drawn && !at.late && !at.cut) break; }
      if (at.late || at.id !== id) {      /* a slow machine */
        await stage.waitForFunction((id) => document.querySelector('figure.sim.on')?.dataset.sim === id && !late(), id, SLOW).catch(() => {});
        await page.waitForTimeout(110); at = await now();
      }
      const what = id + (state ? ' ' + JSON.stringify(state) : ''); count++; if ((!state || led) && at.ask) asks.push(what + ': ' + at.ask);
      if (at.id !== id || !at.drawn || at.late) missing.push(what); else note(at, what);
      if (H === 544 && !state) { const kinds = (await stage.evaluate(() => window.kinds())).filter((k) => !met.has(k)); if (kinds.length) solid.push(id); kinds.forEach((k) => met.add(k)); }
      if (SHOTS && (ALL || at.cut || at.over || !at.drawn)) await page.screenshot({ path: join(SHOTS, `${ch.name.replace('/', '-')}-${W}-${what.replace(/[^\w.-]+/g, '_').slice(0, 70)}.jpg`), type: 'jpeg', quality: 80 });
      if (at.id === id && await stage.evaluate(turned, 1)) {      /* a map that has a 2D/3D switch. The globe is looked at too (room()), and if its last line needs a taller sheet, the map comes back smaller than it was */
        await page.waitForTimeout(30); const ball = await now(); note(ball, what + ' as a globe'); if (at.sits && (!ball.sits || Math.hypot(ball.sits[0] - at.sits[0], ball.sits[1] - at.sits[1]) > 1)) bars.push(what + ': pressed, it goes away from ' + at.sits.slice(0, 2).map(Math.round) + ' to ' + (ball.sits || []).slice(0, 2).map(Math.round)); if (!state) await stage.evaluate(() => document.querySelector('figure.sim.on')._api.rec.rooms.forEach((r) => r())); await stage.evaluate(turned, 0);
      }
      if (!state && at.drawn) {
        await say({ show: id }); await say({ show: id }); await page.waitForTimeout(40);
        const z = (await now()).z; if (Math.abs(z - at.z) > 0.01 || !at.strip && TURN.some((w) => at.w < w && at.w * z >= w)) moves.push(`${id}: ${at.w} px wide, drawn ${at.z.toFixed(2)} times smaller, and then ${z.toFixed(2)}`);
      }
      if (at.id === id && at.drawn && (!state || led)) ways.push(...(await now(true)).way.map((w) => what + ': ' + w));      /* last: what it moves, the next thing that is shown brings back */
    }
    check(name + ': every drawing comes', !missing.length, missing.join(' | '));
    check(name + ': no word is cut at the edge', !cut.length, '\n        ' + cut.join('\n        '));
    check(name + ': no word stands on another', !over.length, '\n        ' + over.join('\n        '));
    check(name + ': under a hand no word comes to stand on another or is cut, and all it says is what people say' + (study ? ', and nothing of a drawing goes under its controls' : ''), !ways.length, '\n        ' + ways.join('\n        '));
    check(name + ': what is shown again stays as it is', !moves.length, moves.join(' | '));
    check(name + ': a number, its sign and its unit are in order', !signs.length, signs.join(' | '));
    check(name + ': every colour is a colour', !odd.length, odd.join(' | '));
    check(name + ': the button that is pressed is in sight', !gone.length, gone.join(' | '));
    check(name + ': the line of a slider is full up to its knob', !lines.length, lines.join(' | '));
    check(name + ': the control that the text asks for is in sight', !asks.length, asks.join(' | '));
    check(name + ': the controls stand clear of one another', !tights.length, '\n        ' + tights.join('\n        '));
    check(name + ': the 2D/3D switch of a map stands wholly on it or wholly beside it, covers no word and stays under the hand', !bars.length, '\n        ' + bars.join('\n        '));
    if (open || side) check(name + ': on the whole screen it is large, and all the rest stands beside it', !sides.length, '\n        ' + sides.join('\n        '));
    if (side) for (const id of ch.ids) {
      await say({ show: id, state: null, fresh: true }); await page.waitForTimeout(60);
      const left = await stage.evaluate(async () => {
        const k = document.querySelector('figure.sim.on .sim-controls'), hit = new Set(); if (k.scrollHeight - k.clientHeight < 40) return null;
        k.scrollTop = 40; await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r))));
        const q = k.getBoundingClientRect(), css = getComputedStyle(k); for (let x = q.left + 4; x < q.right; x += 12) { const e = document.elementFromPoint(x, 30); if (k.contains(e)) hit.add(e.className || e.tagName); }
        return (/\(rgba\(0, 0, 0, 0\) 42px/.test(css.maskImage || css.webkitMaskImage) ? '' : 'they are seen there ') + [...hit].join(' ');
      });
      if (left === null) continue;
      check(name + ': controls that have rolled up are neither seen nor pressed under the way back', !left, id + ': ' + left); break;
    }
    if (study) {
      check(name + ': the caption is under the drawing', !caps.length, caps.join(' | '));
      check(name + ': a drawing stands on its controls, whole', !feet.length, feet.join(' | ') + (feet.length ? `\n        a drawing was changed? node tools/e2e_sims.mjs --rooms ${ch.name}, and build again` : ''));
      for (const id of ch.ids) {                /* one drawing of the chapter, under a hand */
        await say({ show: id, state: null, fresh: true }); await page.waitForTimeout(110);
        const s = stage.locator('figure.sim.on input[type=range]:visible').first(), b = await s.count() && await s.boundingBox(); if (!b) continue;
        await page.mouse.click(b.x + b.width * 0.3, b.y + b.height / 2); await page.waitForTimeout(80);
        const a = await now(); if (!a.told && !a.cap) continue;      /* it has no numbers to say */
        await say({ show: id }); await page.waitForTimeout(40);
        const z = await now(); check(name + ': a touch brings its numbers, and the next thing shown brings the caption back', a.told && !!a.cap && !z.told && !z.cap, id + ' ' + JSON.stringify([a.told, a.cap, z.told, z.cap])); break;
      }
    }
    if (H === 544) check(name + ': a text without a state finds the drawing as it was first shown, and a pressed button tells the truth', ...await home(browser, ch));
    if (H === 544) check(name + ': who asked for less motion can start every drawing that moves, and stop it', ...await less(browser, ch));
    if (H === 544) check(name + ': while its time passes nothing of a drawing goes under its controls', ...await passes(browser, ch));
    if (H === 544) { const [presses, grips] = await pressed(browser, ch); check(name + ': after a press on any of its buttons a drawing knows whether it moves', ...presses); check(name + ': what moves by itself waits in the hand that holds it', ...grips); }
    for (const [k, v] of await stage.evaluate(() => [...window.said])) said.set(ch.name + ' ' + k, [ch.name + ' ' + v[0], v[1], v[2]]);
    if (solid.length) check(name + ': without WebGL a drawing looks the same', ...await plain(browser, ch, solid));
    if (low) check(name + ': opened on the whole screen a drawing is higher, and what a hand has set stays', ...await opened(ch, page, stage, say));
  } catch (e) { check(name, false, String(e).slice(0, 200)); }
  check(name + ': nothing fails', !errors.length, [...new Set(errors)].join(' | '));
  await ctx.close();
}
/* in the page of a chapter: what a hand can take hold of in a drawing is kept beside it, for opened() */
const holds = () => {
  let C; Object.defineProperty(window, 'Campus', { configurable: true, get: () => C, set(v) {
    const sim = v.sim; C = v;
    v.sim = (id, fn) => sim(id, function (host, api) {
      const grab = api.grab, drag = api.drag; host._grabs = []; host._drags = [];
      api.grab = (cv, list, o) => { list.forEach((h) => { h._cv = cv; host._grabs.push(h); }); return grab(cv, list, o); }; api.drag = (cv, h) => { if (!h.handle) host._drags.push([cv, h]); return drag(cv, h); };
      return fn(host, api);
    });
  } });
};
/* a hand: every slider to seven tenths of its way, every switch turned, every button pressed, every point moved a little and the drawing itself dragged */
const hand = () => {
  const f = document.querySelector('figure.sim.on'), press = (b) => b && b.click();
  f.querySelectorAll('input[type=range]').forEach((x) => { x.value = +x.min + (x.max - x.min) * 0.7; x.dispatchEvent(new Event('input', { bubbles: true })); });
  f.querySelectorAll('.sim-btn[aria-pressed]').forEach((b) => { if (!b.closest('.ctl-choice')) press(b); }); press(f.querySelector('.ctl-choice [aria-pressed="false"]')); f.querySelectorAll('.sim-controls .sim-btn:not([aria-pressed])').forEach(press);
  (f._grabs || []).forEach((h) => { const p = !(h.off && h.off()) && h.at(); if (!p) return; if (h.start) h.start(); h.set(p[0] + 21, p[1] - 14); if (h.end) h.end(); });
  (f._drags || []).forEach(([cv, h]) => { for (const [u, v] of [[0.5, 0.5], [0.3, 0.35], [0.72, 0.62]]) { const x = cv.w * u, y = cv.h * v; if (h.start && h.start(x, y) === false) continue; if (h.move) h.move(x + 34, y - 9); if (h.end) h.end(); } });
  f._api.redraw();
};
/* the same chapter once more beside the first page, in the place of a study page, and changed by a script before it loads. The photographs of both may still be on their way, so two pictures are laid beside each other again after a while */
async function twin(browser, ch, change, at = ch.page) {
  const ctx = await browser.newContext({ viewport: { width: 400, height: 544 }, reducedMotion: 'reduce', locale: 'he-IL' }), page = await ctx.newPage();
  for (const c of [].concat(change || [])) await ctx.addInitScript(c); await page.goto(BASE + '/none'); await page.setContent(`<body style="margin:0"><iframe style="display:block;border:0;width:400px;height:544px;color-scheme:dark" src="${BASE + at}"></iframe>`);
  const stage = await (await page.waitForSelector('iframe')).contentFrame(); await stage.waitForSelector('html.stage'); await page.waitForTimeout(250);
  return { ctx, page, stage, say: (m) => page.evaluate((m) => document.querySelector('iframe').contentWindow.postMessage(m, '*'), { campusStage: 1, ms: 0, day: true, cap: true, free: true, ...m }) };
}
/* every state that the text sets, and after each a passage that asks for none */
async function home(browser, ch) {
  const wrong = [], T = await twin(browser, ch, memory), of = {}; await T.stage.evaluate(`window.small = ${small}; window.other = ${other}`);
  for (const { id, state } of ch.shows) if (state) (of[id] = of[id] || []).push(state);
  for (const id in of) {
    await T.say({ show: id }); await T.stage.waitForFunction(shown, id, SLOW); await T.stage.evaluate(() => atFirst());
    for (const state of of[id]) {
      const what = id + ' ' + JSON.stringify(state); await T.say({ show: id, state, fresh: true });
      const lie = await T.stage.evaluate(() => lies()); if (lie) wrong.push(`${what}: pressed again, a button changes the picture: ${lie}. Either the state sets what the button holds and not the button (api.onState should .set() it), or the button begins a run, and its time is not told by api.keeps`);
      await T.say({ show: id, state: null, fresh: true }); const off = await T.stage.evaluate(() => since()); if (off) wrong.push(`${what}: afterwards ${off.toFixed(1)}% of the picture is not what it was at first. What no control holds needs api.keeps`);
    }
  }
  await T.ctx.close(); return [!wrong.length, wrong.join('\n        ')];
}
/* the same drawings in a browser that refuses WebGL. Both are looked at on new pages: where the walk has been, the time of a drawing has gone on */
async function plain(browser, ch, ids) {
  const wrong = [], [G, T] = await Promise.all([twin(browser, ch), twin(browser, ch, refuse)]);
  for (const id of ids) {
    let off = 100; await G.say({ show: id }); await T.say({ show: id });
    for (const wait of [150, 400, 1000, 2500, 6000]) {
      await T.page.waitForTimeout(wait); if (!await T.stage.evaluate(shown, id) || !await G.stage.evaluate(shown, id)) continue;
      off = other(...await Promise.all([G.stage.evaluate(small), T.stage.evaluate(small)]), 40); if (process.env.SAY) console.log('   ', ch.name, id, wait, off.toFixed(2)); if (off < 2) break;
    }
    if (off < 2) continue; wrong.push(`${id}: ${off.toFixed(1)}% of it is something else`);
    if (SHOTS) for (const [p, what] of [[G.page, 'with'], [T.page, 'without']]) await p.screenshot({ path: join(SHOTS, `${ch.name.replace('/', '-')}-${id}-${what}-webgl.png`) });
  }
  await Promise.all([G.ctx.close(), T.ctx.close()]); return [!wrong.length, wrong.join(' | ')];
}
/* in the page of a chapter, for a reader who asked for less motion: is the button of the shown drawing right (asks), and does it move once it is started (goes)? */
const least = () => {
  const on = () => { const f = document.querySelector('figure.sim.on'), c = f.querySelector('.sim-stage canvas'); return { f, c, r: f._api.rec, dots: () => new Uint32Array(c.getContext('2d').getImageData(0, 0, c.width, c.height).data.buffer) }; };
  const differ = (a, b) => a.length !== b.length || a.some((x, i) => x !== b[i]), held = (f) => f._api.rec.ctls.map((c) => String(c.value)).join('|') + f.querySelector('.sim-readout')?.textContent;
  /* the message was read, and the drawing is here with its photograph */
  window.came = async (id) => { await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); return document.querySelector('figure.sim.on')?.dataset.sim === id && !late(); };
  window.asks = () => {
    const { f, c, r, dots } = on(); if (!c) return { can: false, wrong: '' }; f._api.redraw();
    const wrong = [], b = f.querySelector('.dk-play'), there = !!b && getComputedStyle(b).visibility === 'visible' && b.offsetWidth > 0, was = held(f), one = dots(), same = () => held(f) === was && !differ(one, dots());
    const can = [0, 1, 2].map(() => r.moves()).pop(), left = same(); f._api.redraw();
    if (can !== there) wrong.push(can ? 'it can move, and there is no button that starts it' : 'there is a button that starts it, and nothing moves');
    if (!left) wrong.push('it was only asked whether it moves, and something was painted or written. A loop that paints by itself is stopped at the ctx.clearRect of its drawing (engine/campus.js), so nothing comes before that line');
    else if (!same()) wrong.push('it was only asked whether it moves, and the next picture is not what it was. A loop that begins something anew, or counts, starts with if (!dt) return');
    const g = c.getContext('2d'), wipe = g.clearRect; let all; g.clearRect = (...a) => { all = a; return wipe.apply(g, a); }; f._api.redraw(); g.clearRect = wipe; if (all) wipe.apply(g, all);
    if (!all || dots().some((x) => x >>> 24)) wrong.push('it does not clear its whole canvas before it paints, and what stays there gets bolder with every picture'); f._api.redraw();
    const L = f.querySelector('.dk-line'), z = L && L.getBoundingClientRect(), Q = z ? [...L.children].filter((x) => x.offsetWidth).map((x) => x.getBoundingClientRect()) : [], cap = f.querySelector('.dk-words>.dk-cap');
    if (Q.some((q) => q.left < z.left - 1 || q.right > z.right + 1 || q.bottom > innerHeight + 1)) wrong.push('its controls have no room beside the text');
    if (Q.some((a, i) => Q.some((q, j) => i < j && a.left < q.right - 1 && q.left < a.right - 1 && a.top < q.bottom - 1 && q.top < a.bottom - 1))) wrong.push('two of its controls stand on each other');
    if (cap && cap.offsetHeight && cap.getBoundingClientRect().bottom > innerHeight + 1) wrong.push('its caption is cut');
    return { can, wrong: wrong.join(', and ') };
  };
  /* three seconds of its time, without waiting for them */
  window.goes = () => {
    const { f, r, dots } = on(), was = held(f), one = dots(); let yes = false; r.play = true;
    for (let k = 1; k <= 60 && !yes; k++) { r.once(() => r.loops.forEach((q) => q(0.05, r.T = (r.T || 0) + 0.05))); yes = !(k % 5) && (held(f) !== was || differ(one, dots())); }
    /* stopped a hair of a second after the last picture: what waits in the loops for the next one (they draw 30 times a second) waits there. A drawing that hands it on when it is only asked whether it moves goes on after it was stopped */
    r.once(() => r.loops.forEach((q) => q(0.017, r.T += 0.017))); f._api.redraw(); const two = dots(), then = held(f); r.moves(); f._api.redraw();
    const still = held(f) === then && !differ(two, dots()); r.play = false; f._api.redraw(); return [yes, still];
  };
};
async function less(browser, ch) {
  const wrong = [], can = [], T = await twin(browser, ch, least, ch.page.replace('&bare', '')), at = async ({ id, state }) => { await T.say({ show: id, state, fresh: true }); if (!await T.stage.evaluate((id) => came(id), id)) await T.stage.waitForFunction((id) => came(id), id, SLOW); };
  await T.stage.evaluate(`(${waits})()`);
  for (const x of ch.shows) { await at(x); const a = await T.stage.evaluate(() => asks()), what = x.id + (x.state ? ' ' + JSON.stringify(x.state) : ''); if (a.wrong) wrong.push(what + ': ' + a.wrong); if (a.can) can.push([x, what]); }
  for (const [x, what] of can) { await at(x); const [yes, still] = await T.stage.evaluate(() => goes()); if (!yes) wrong.push(what + ': it was started, and in three seconds nothing moved'); if (!still) wrong.push(what + ': it was stopped, and went on when it was only asked whether it moves. In its loop, with dt = 0 the time that waits for the next picture stays where it is'); }
  /* and by hand: a press, and one more */
  const b = T.stage.locator('figure.sim.on .dk-play'), see = () => T.stage.evaluate(() => { const c = document.querySelector('figure.sim.on .sim-stage canvas'); return c.toDataURL('image/webp', 0.5) + document.querySelector('figure.sim.on .dk-play').getAttribute('aria-label'); });
  if (can.length) {
    await at(can[0][0]); const pics = [await see()]; for (const ms of [500, 0, 200]) { if (ms !== 200) { const q = await b.boundingBox(); await T.page.mouse.click(q.x + q.width / 2, q.y + q.height / 2); } await T.page.waitForTimeout(ms); await T.stage.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r))))); pics.push(await see()); }
    if (pics[1] === pics[0] || !pics[1].endsWith('לעצור את ההדגמה')) wrong.push(can[0][1] + ': a press on its button did not start it'); if (await T.stage.evaluate(() => !!document.querySelector('figure.sim.on.said'))) wrong.push(can[0][1] + ': a press on its button opened its sentence over the text'); if (pics[2] !== pics[3] || !pics[3].endsWith('להפעיל את ההדגמה')) wrong.push(can[0][1] + ': one more press did not stop it');
  }
  /* on a phone the button stands in the one line of controls: the number of the slider (as wide as the widest that it has) does not run under its sign */
  await T.page.evaluate(() => { document.querySelector('iframe').style.cssText += 'width:390px;height:224px'; }); await T.page.waitForTimeout(120);
  for (const [x, what] of can) {
    await at(x); const runs = await T.stage.evaluate(() => { const f = document.querySelector('figure.sim.on'), c = [...f.querySelectorAll('.ctl')].find((q) => q.offsetWidth), v = c && c.querySelector('.ctl-val'), b = f.querySelector('.dk-play svg'); return v && b && b.getBoundingClientRect().width && v.getBoundingClientRect().left < b.getBoundingClientRect().right + 2 ? v.textContent : ''; });
    if (runs) wrong.push(`${what}: on a phone the number of its slider ("${runs}") runs under the button that starts it. Say it in fewer letters`);
  }
  await T.ctx.close(); return [!wrong.length, '\n        ' + wrong.join('\n        ')];
}
/* the same button beside a drawing that still waits for its photograph: there is none, and it comes with the photograph, if there is something to start then */
async function starts() {
  const ctx = await browsers[0].newContext({ viewport: { width: 400, height: 544 }, reducedMotion: 'reduce', locale: 'he-IL' }), page = await ctx.newPage(), name = 'less motion: a drawing that waits for its photograph';
  try {
    await page.goto(BASE + chapters[0].page.replace('&bare', '')); await page.waitForSelector('html.stage');
    for (const goes of [false, true]) {
      const got = await page.evaluate(async (goes) => {
        const id = 'waits-' + goes, frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))), button = () => { const b = document.querySelector('figure.sim.on .dk-play'); return !!b && getComputedStyle(b).visibility === 'visible'; }; let here = false, t = 0, redraw;
        Campus.sim(id, (host, api) => {
          const cv = api.canvas(0.6), g = cv.ctx, draw = () => { g.clearRect(0, 0, cv.w, cv.h); if (!here) { cv.el.waits = true; return; } if (!goes) t = 1; g.fillStyle = '#fff'; g.fillRect(20, 20, 90 + 90 * t, 60); };
          api.slider({ label: 'זמן', min: 0, max: 1, step: 0.1, value: 0 }); api.onDraw(draw); redraw = api.redraw; api.loop((dt) => { if (t < 1) { t += dt; draw(); } });
        });
        window.postMessage({ campusStage: 1, show: id, state: null, fresh: true }, '*'); await frame(); if (document.querySelector('figure.sim.on')?.dataset.sim !== id) return 'it is not shown';
        const before = button(); here = true; redraw(); return [before, button()].join();
      }, goes);
      check(name + (goes ? ' gets its button with it' : ' and stands still then has no button, not even for a moment'), got === 'false,' + goes, 'a button before it came, and after: ' + got);
    }
  } catch (e) { check(name, false, String(e).slice(0, 200)); }
  await ctx.close();
}
/* half a minute of the time of every drawing: nothing of it comes under its controls, which stand under the last row that it was seen to use (rooms.json). Without WebGL: the same bodies, painted many times faster */
async function passes(browser, ch) {
  const wrong = [], T = await twin(browser, ch, refuse); await T.stage.evaluate(`(${waits})()`);
  for (const id of ch.ids) {
    await T.say({ show: id }); await T.stage.waitForFunction((id) => document.querySelector('figure.sim.on')?.dataset.sim === id && !late(), id, SLOW);
    const w = await T.stage.evaluate(() => {
      const f = document.querySelector('figure.sim.on'), c = f.querySelector('.sim-stage canvas'), r = f._api.rec; if (!c || !r.loops.length || f._foot >= c.offsetHeight) return '';
      const g = c.getContext('2d'), k = c.height / c.offsetHeight, y = Math.ceil((f._foot + 6) * k), p = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); p.fillStyle = f._api.colors.bg; p.fillRect(0, 0, 1, 1); const paper = new Uint32Array(p.getImageData(0, 0, 1, 1).data.buffer)[0];
      let low = 0, at = 0; r.play = true;
      for (let n = 1; n <= 300; n++) {
        r.once(() => r.loops.forEach((q) => q(0.1, r.T = (r.T || 0) + 0.1))); if (n % 6 || y >= c.height) continue;
        const D = new Uint32Array(g.getImageData(0, y, c.width, c.height - y).data.buffer); let i = D.length - 1; while (i >= 0 && (D[i] >>> 24 < 11 || D[i] === paper)) i--; if (i < 0) continue;
        const row = Math.ceil((y + Math.floor(i / c.width) + 1) / k); if (row > low) { low = row; at = n / 10; }
      }
      r.play = false; return low ? `after ${at} s of its time it comes down to row ${low}, and in rooms.json it ends in row ${f._foot}` : '';
    });
    if (w) wrong.push(id + ': ' + w);
  }
  await T.ctx.close(); return [!wrong.length, '\n        ' + wrong.join('\n        ') + (wrong.length ? '\n        node tools/e2e_sims.mjs --rooms --only <ids> ' + ch.name : '')];
}
/* The button that starts a drawing for whoever asked for less motion is shown by what its loops say when they are asked with no time at all (rec.moves). Here every button of every drawing is
   pressed, and one of its loops that says "it stands", and then asks for a picture as soon as time passes, is found: there "הריצו" would do nothing */
async function pressed(browser, ch) {
  const wrong = [], lost = [], T = await twin(browser, ch, [refuse, holds]); await T.stage.evaluate(`(${waits})()`);
  for (const id of ch.ids) {
    await T.say({ show: id }); await T.stage.waitForFunction((id) => document.querySelector('figure.sim.on')?.dataset.sim === id && !late(), id, SLOW);
    const [a, b] = await T.stage.evaluate((id) => {
      const f = document.querySelector('figure.sim.on'), r = f._api.rec, found = [], gone = []; if (!r.loops.length) return [found, gone];
      const give = (s) => { for (let k = 0; k < s * 20; k++) r.once(() => r.loops.forEach((q) => q(0.05, r.T = (r.T || 0) + 0.05))); }, far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
      for (const h of f._grabs) {
        r.play = true; give(1); const p = h.at(); give(0.4); const q = h.at(); if (h.hit || h.off && h.off() || !p || !q || far(p, q) < 2) continue;      /* an orbit is taken anywhere on its way, and the satellite goes on along it */
        const box = h._cv.el.getBoundingClientRect(), z = h._cv.z || 1, to = [q[0] + (q[0] < h._cv.w / 2 ? 14 : -14), q[1] + (q[1] < h._cv.h / 2 ? 14 : -14)];
        const hand = (type, at) => h._cv.el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', clientX: box.left + at[0] / z, clientY: box.top + at[1] / z }));
        /* a point of a curve follows the hand in one direction only, so what counts is not how far it is from the hand: while the hand rests the point rests, and with the hand back where it took it the point is there again */
        hand('pointerdown', q); hand('pointermove', to); const a = h.at(); give(0.4); const b = h.at(); hand('pointermove', q); const c = h.at(); hand('pointerup', q); give(1.5);
        const goes = !a || !b ? 99 : far(a, b), off = c ? far(c, q) : 99;
        if (goes > 3 || off > 12) gone.push(`${id}: ${goes > 3 ? 'it goes on by ' + goes.toFixed(0) + ' px while the hand that took it rests' : 'the hand came back to where it took it, and it is ' + off.toFixed(0) + ' px away'}. In its loop: if (!hand.held) …, and a change of a slider does not start it anew while hand.held`);
      }
      for (const b of f.querySelectorAll('.sim-btn')) for (let n = b.hasAttribute('aria-pressed') && !b.closest('.ctl-choice') ? 2 : 1; n; n--) {
        r.play = true; b.click(); if (r.moves()) continue; const v = r.ver(); let t = 0;
        while (t < 40 && r.ver() === v) { t++; give(0.05); }
        if (r.ver() !== v) found.push(`${id}: after a press on «${b.textContent.trim()}» it says that it stands, and ${(t / 20).toFixed(2)} s later it asks for a picture`);
      }
      r.play = false; return [found, gone];
    }, id);
    wrong.push(...a); lost.push(...b);
  }
  await T.ctx.close(); return [wrong, lost].map((w) => [!w.length, '\n        ' + w.join('\n        ')]);
}
/* what the two forms of these say is not the same by design: one names what is outside of its picture, and one has room for fewer bits */
const OTHER = ['t4-state', 't3-ber'];
/* a hand sets it; then the place grows to the whole screen, as it does in a lesson, and is low again. A drawing that works out its graph
   point after point (t3-filters of Apollo) says its last sentence only at the end, on a busy machine after it was opened: one that fails is
   given a moment, and is looked at once more from the start. What a hand has set and is lost, is lost the second time too */
async function opened(ch, page, stage, say) {
  const wrong = [], frame = () => stage.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  const read = () => stage.evaluate(() => { const f = document.querySelector('figure.sim.on'), c = f.querySelector('.sim-stage canvas'); return { h: c ? c.clientHeight : 0, says: (f.querySelector('.sim-readout') || {}).textContent || '', on: document.querySelectorAll('figure.sim.on').length,
    set: [...f.querySelectorAll('input[type=range]')].map((x) => (x.value - x.min) / (x.max - x.min)).concat([...f.querySelectorAll('.sim-btn[aria-pressed]')].map((b) => +(b.getAttribute('aria-pressed') === 'true'))) }; });
  const size = async (full) => {
    await say({ full }); await page.evaluate((h) => new Promise((r) => requestAnimationFrame(() => { document.querySelector('iframe').style.height = h; r(); })), full ? '600px' : '');      /* within a frame: the drawing meets its new place before the page is told of it */
    await stage.waitForFunction((full) => innerHeight === 600 === full, full, SLOW); await frame(); return read();
  };
  await page.addStyleTag({ content: 'iframe{height:224px}' }); await page.evaluate(() => { document.querySelector('iframe').style.height = ''; });
  const look = async (id) => {
    await say({ show: id, state: null, fresh: true }); await stage.waitForFunction((id) => document.querySelector('figure.sim.on')?.dataset.sim === id, id, SLOW);
    await stage.evaluate(hand);
    await frame(); const was = await read(), big = await size(true), back = await size(false), same = (a) => a.set.length === was.set.length && a.set.every((v, i) => Math.abs(v - was.set[i]) < 0.01);
    /* a drawing that works out its numbers one after the other (apollo/12 t3-filters) says the end of its sentence when it is done, and on a busy computer that is after it was read */
    if (big.says !== was.says) await stage.waitForFunction((t) => document.querySelector('figure.sim.on .sim-readout')?.textContent === t, big.says, { timeout: 4000, polling: 100 }).then(() => { was.says = big.says; }, () => {});
    if (big.on !== 1 || back.on !== 1) wrong.push(id + ': ' + big.on + ' drawings are shown, and then ' + back.on);
    else if (was.h && big.h < was.h + 20) wrong.push(id + ': ' + was.h + ' px high, and on the whole screen ' + big.h);
    else if (!same(big) || !same(back)) wrong.push(id + ': ' + [was, big, back].map((x) => x.set.map((v) => +v.toFixed(3)).join(' ')).join(' | '));
    else if (big.says !== was.says && !OTHER.includes(id)) wrong.push(id + ': it said «' + was.says.slice(0, 90) + '», and on the whole screen «' + big.says.slice(0, 90) + '». Something that a hand moved has no api.keeps');
  }
  return [!wrong.length, wrong.join('\n        ')];
}
/* no line runs through a word */
async function crossing(day) {
  const ctx = await browsers[0].newContext({ viewport: { width: 400, height: 544 }, locale: 'he-IL' }), page = await ctx.newPage(), name = 'a line and a word, ' + (day ? 'on paper' : 'at night');
  try {
    await page.goto(BASE + chapters[0].page); await page.waitForSelector('html.stage'); await page.evaluate((day) => window.postMessage({ campusStage: 1, day }, '*'), day); await page.waitForFunction((day) => document.documentElement.classList.contains('day') === day, day);
    const r = await page.evaluate(async () => {
      const c = document.createElement('canvas'); c.width = 400; c.height = 120; c.style.cssText = 'position:fixed;left:0;top:0;width:200px;height:60px'; document.body.append(c);
      const g = c.getContext('2d', { willReadFrequently: true }); g.scale(2, 2); g.font = '700 16px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      const word = () => { g.fillStyle = '#808080'; g.fillText('קו ומילה', 100, 30); }, line = () => { g.strokeStyle = '#FF0000'; g.lineWidth = 2; g.beginPath(); g.moveTo(10, 30); g.lineTo(190, 30); g.stroke(); }, plate = () => { g.fillStyle = '#00FF00'; g.fillRect(40, 10, 120, 40); };
      /* of the row in the middle, between two places: how much of it is still the line, in percents; of the plate: how many pixels are something else */
      const red = (x, X) => { const D = g.getImageData(x * 2, 60, (X - x) * 2, 1).data; let n = 0; for (let i = 0; i < D.length; i += 4) if (D[i] > 200 && D[i + 1] < 60 && D[i + 2] < 60) n++; return Math.round(n / D.length * 400); };
      const other = () => { const D = g.getImageData(82, 22, 236, 76).data; let n = 0; for (let i = 0; i < D.length; i += 4) if (D[i] > 9 || D[i + 1] < 246 || D[i + 2] > 9) n++; return n; };
      const w = g.measureText('קו ומילה').width / 2 - 2, out = {}, scene = async (...parts) => { g.clearRect(0, 0, 200, 60); parts.forEach((f) => f()); await new Promise((r) => setTimeout(r)); };
      await scene(word, line); out.under = red(100 - w, 100 + w); out.beside = Math.min(red(12, 92 - w), red(108 + w, 188)); await scene(line, word); out.over = red(100 - w, 100 + w);
      await scene(word, line, plate); out.plate = other(); c.remove(); return out;
    });
    check(name + ': the line stops around the letters, and what is laid on them stays', r.under < 35 && r.over < 35 && r.beside > 95 && !r.plate, JSON.stringify(r));
  } catch (e) { check(name, false, String(e).slice(0, 200)); }
  await ctx.close();
}
await crossing(true); await crossing(false);
/* a picture ends in round corners, at each corner that is its own and does not lie at a side of the screen */
async function rounded() {
  const ctx = await browsers[0].newContext({ viewport: { width: 400, height: 544 }, locale: 'he-IL' }), page = await ctx.newPage(), name = 'the corners of a picture';
  try {
    await page.goto(BASE + chapters[0].page); await page.waitForSelector('html.stage');
    const r = await page.evaluate(async () => {
      const c = document.createElement('canvas'), im = document.createElement('canvas'), glass = document.createElement('canvas'), out = {}; c.width = 800; c.height = 400; c.style.cssText = 'position:fixed;left:0;top:0;width:400px;height:200px'; document.body.append(c);
      for (const x of [im, glass]) { x.width = x.height = 40; x.getContext('2d').fillStyle = '#2F5F3A'; x.getContext('2d').fillRect(0, 0, 40, 40); } glass.getContext('2d').clearRect(15, 15, 10, 10);      /* glass: a thing with holes in it, no ground */
      const g = c.getContext('2d', { willReadFrequently: true }), photo = (x, y, w, h) => g.drawImage(im, x, y, w, h), flat = (color, ...box) => { g.fillStyle = color; g.fillRect(...box); }; g.scale(2, 2);
      /* the corners of a box that are there: right after left, the upper ones first */
      const seen = (x, y, w, h) => [[x + 1, y + 1], [x + w - 2, y + 1], [x + 1, y + h - 2], [x + w - 2, y + h - 2]].map(([a, b]) => +(g.getImageData(a * 2, b * 2, 1, 1).data[3] > 128)).join('');
      const stand = async (free, full) => { postMessage({ campusStage: 1, cap: true, free, full }, '*'); await new Promise((r) => { const i = setInterval(() => { const l = document.documentElement.classList; if (l.contains('free') === free && l.contains('full') === full) { clearInterval(i); r(); } }, 5); }); };
      const draw = async (what, wanted, fn, ...boxes) => { g.clearRect(0, 0, 400, 200); const said = fn(); await new Promise((r) => setTimeout(r)); const has = boxes.map((b) => seen(...b)).join(' ') + (said === undefined ? '' : ' ' + said); if (has !== wanted) out[what] = has + ', not ' + wanted; };
      const A = [20, 20, 160, 100], view = () => { flat('#BFD9EE', 20, 20, 160, 60); flat('#2F5F3A', 20, 80, 160, 40); return Campus.scene(g, ...A); };
      await stand(true, false);
      await draw('a photograph', '0000', () => photo(...A), A);
      await draw('two that go on into each other', '0101 1010', () => { photo(20, 20, 100, 100); photo(120, 20, 100, 100); }, [20, 20, 100, 100], [120, 20, 100, 100]);
      await draw('a small one on a large one', '0000 1111', () => { photo(20, 20, 300, 160); photo(60, 60, 80, 60); }, [20, 20, 300, 160], [60, 60, 80, 60]);
      await draw('a view that is drawn piece by piece', '0000 true', view, A);
      await draw('the ground of a chart', '1111', () => flat('#BFD9EE', 20, 20, 300, 100), [20, 20, 300, 100]);
      await draw('a dark band of a chart, on a strip that is seen through', '1111', () => { flat('rgba(217, 68, 109, 0.4)', 20, 20, 360, 120); flat('#1F5A48', 100, 20, 110, 120); }, [100, 20, 110, 120]);
      await draw('a photograph in a round window, behind it a thing', '1111', () => { g.drawImage(glass, ...A); g.save(); g.beginPath(); g.ellipse(100, 70, 80, 50, 0, Math.PI, 0); g.lineTo(180, 100); g.closePath(); g.clip(); photo(...A); g.restore(); }, A);
      const all = [0, 20, 400, 100], left = [0, 20, 160, 100];      /* here the canvas is as wide as the screen */
      await draw('a page with a margin, a photograph as wide as its sheet', '0000', () => photo(...all), all);
      for (const full of [false, true]) {
        const where = full ? ', opened' : ' on a phone'; await stand(false, full);
        await draw('a photograph' + where, '0000', () => photo(...A), A); await draw('a view' + where, '0000 true', view, A);
        await draw('a photograph from side to side' + where, '1111', () => photo(...all), all); await draw('a photograph at one side' + where, '1010', () => photo(...left), left);
      }
      c.style.left = '20px'; await draw('opened on a computer, where the sheet stands off the side', '0101', () => photo(...all), all); c.remove(); return out;
    });
    check(name + ' are round where they are its own, and square at a side of the screen', !Object.keys(r).length, JSON.stringify(r));
  } catch (e) { check(name, false, String(e).slice(0, 200)); }
  await ctx.close();
}
await rounded();
/* a view that melts into the night in the whole-screen view (L.fade) ends as a photograph does on a page that is read, and it never melts at a side of the screen */
async function melts() {
  const ch = chapters.find((c) => /^spaceeng/.test(c.name)), name = 'a view that melts'; if (!ch) return;
  const ctx = await browsers[0].newContext({ viewport: { width: 400, height: 544 }, locale: 'he-IL' }), page = await ctx.newPage();
  try {
    await page.goto(BASE + ch.page); await page.waitForSelector('html.stage');
    const r = await page.evaluate(async () => {
      const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), out = {}; c.width = 800; c.height = 400; c.style.cssText = 'position:fixed;left:0;top:0;width:400px;height:200px'; document.body.append(c); g.scale(2, 2);
      /* the points of it that are there: at its left side, at its right side, at its foot, in a corner */
      const draw = async (what, cap, x, w, wanted) => {
        postMessage({ campusStage: 1, cap, free: false, full: false }, '*'); await new Promise((r) => { const i = setInterval(() => { if (document.documentElement.classList.contains('cap') === cap) { clearInterval(i); r(); } }, 5); });
        g.clearRect(0, 0, 400, 200); g.fillStyle = '#2F5F3A'; g.fillRect(x, 20, w, 100); Lab.fade(g, { x, y: 20, w, h: 100 }, 24, 20); await new Promise((r) => setTimeout(r));
        const has = [[x + 1, 60], [x + w - 2, 60], [x + w / 2, 118], [x + 1, 21]].map(([a, b]) => +(g.getImageData(a * 2, b * 2, 1, 1).data[3] > 128)).join(''); if (has !== wanted) out[what] = has + ', not ' + wanted;
      };
      await draw('in the whole-screen view', false, 20, 160, '0000'); await draw('there, from side to side', false, 0, 400, '1101'); await draw('on a page', true, 20, 160, '1110'); await draw('on a page, from side to side', true, 0, 400, '1111');
      c.remove(); return out;
    });
    check(name + ' does so in the whole-screen view alone, and not at a side of the screen', !Object.keys(r).length, JSON.stringify(r));
  } catch (e) { check(name, false, String(e).slice(0, 200)); }
  await ctx.close();
}
await melts();
/* on a phone a sheet goes to the sides of the screen, or ends well before them (CLOSE in engine/campus.js): in a high place, where its shape decides how wide it is */
async function sides() {
  const ch = chapters.find((c) => c.ids.length), name = 'the sheets of a phone'; if (!ch) return;
  const ctx = await browsers[0].newContext({ viewport: { width: 390, height: 598 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce', locale: 'he-IL' }), page = await ctx.newPage();
  try {
    await page.goto(BASE + ch.page); await page.waitForSelector('html.stage');
    const r = await page.evaluate(async (ids) => {
      const out = [], frames = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r)))); postMessage({ campusStage: 1, cap: true, free: false, full: true }, '*');
      for (const id of ids) {
        postMessage({ campusStage: 1, ms: 0, show: id, state: null, fresh: true }, '*'); await frames(); const f = document.querySelector('figure.sim.on'), c = f && f.dataset.sim === id && f.querySelector('.sim-stage canvas'); if (!c) continue;
        const q = c.getBoundingClientRect(), off = Math.max(q.left, innerWidth - q.right); if (off > 0.5 && off < 6.5) out.push(id + ' ' + off.toFixed(1) + ' px');
      }
      return out;
    }, ch.ids);
    check(name + ' go to the sides of the screen, or end well before them', !r.length, r.join(', '));
  } catch (e) { check(name, false, String(e).slice(0, 200)); }
  await ctx.close();
}
await sides();
/* what stands on the light page: a frame, a dark field, a word on a colour, the quiet lines of a graph; and at night, what is the same there */
async function paper() {
  const ctx = await browsers[0].newContext({ viewport: { width: 400, height: 544 }, locale: 'he-IL' }), page = await ctx.newPage(), name = 'what a drawing lays on the light page';
  try {
    await page.goto(BASE + chapters[0].page); await page.waitForSelector('html.stage');
    const r = await page.evaluate(async () => {
      const c = document.createElement('canvas'), im = document.createElement('canvas'), root = document.documentElement, out = {}; c.width = 800; c.height = 400; c.style.cssText = 'position:fixed;left:0;top:0;width:400px;height:200px'; document.body.append(c);
      im.width = im.height = 40; im.getContext('2d').fillStyle = '#2F5F3A'; im.getContext('2d').fillRect(0, 0, 40, 40);
      const g = c.getContext('2d', { willReadFrequently: true }), A = [20, 20, 160, 100], at = (x, y) => [...g.getImageData(x * 2, y * 2, 1, 1).data]; g.scale(2, 2); g.lineWidth = 2;
      const near = (p, hex, a = 255) => [1, 3, 5].every((i, n) => Math.abs(p[n] - parseInt(hex.slice(i, i + 2), 16)) < 14) && Math.abs(p[3] - a) < 30, flat = (color, ...box) => { g.fillStyle = color; g.fillRect(...box); };
      const lum = (p) => [0.2126, 0.7152, 0.0722].reduce((sum, k, i) => { const v = p[i] / 255; return sum + k * (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); }, 0.05), engine = (name) => getComputedStyle(root).getPropertyValue(name).trim();
      const draw = async (what, fn, ok) => { g.clearRect(0, 0, 400, 200); fn(); await new Promise((r) => setTimeout(r)); const said = ok(); if (said !== true) out[what] = said; };
      const say = (p, yes) => yes || p.join(','), bow = 34 - 15 * Math.SQRT1_2;
      let glow;
      for (const day of [true, false]) {
        postMessage({ campusStage: 1, cap: true, free: true, full: false, day }, '*'); await new Promise((r) => { const i = setInterval(() => { if (root.classList.contains('day') === day && root.classList.contains('free')) { clearInterval(i); r(); } }, 5); });
        const when = day ? ' by day' : ' at night', line = engine('--line'); if (!day) glow = engine('--b');
        await draw('a frame around a photograph' + when, () => { g.drawImage(im, ...A); g.strokeStyle = '#C03030'; g.strokeRect(19, 19, 162, 102); }, () => { const p = at(bow, bow), q = at(20, 20); return say([...p, ...q], near(p, '#C03030') && q[3] < 40); });
        await draw('a quiet frame around it' + when, () => { g.drawImage(im, ...A); g.strokeStyle = line; g.strokeRect(19, 19, 162, 102); }, () => { const p = at(100, 19); return say(p, day ? p[3] < 40 : near(p, line)); });
        await draw('a dark field' + when, () => { const d = g.createLinearGradient(0, 20, 0, 120); d.addColorStop(0, '#0B1018'); d.addColorStop(1, '#060A10'); flat(d, 20, 20, 120, 100); }, () => { const p = at(21, 21), q = at(80, 70); return say([...p, ...q], near(q, '#080D14') && p[3] < 40); });
        await draw('a frame around a dark field that has round corners of its own' + when, () => {
          flat('#05080C', ...A); g.strokeStyle = '#C03030'; g.beginPath(); g.moveTo(23, 19); [[181, 19], [181, 121], [19, 121], [19, 19]].forEach((p, i, all) => g.arcTo(...p, ...all[(i + 1) % 4], 4)); g.closePath(); g.stroke();
        }, () => { const p = at(bow, bow), q = at(20, 20); return say([...p, ...q], near(p, '#C03030') && q[3] < 40); });
        await draw('a plate under a graph' + when, () => flat(engine('--panel'), 20, 20, 120, 100), () => { const p = at(21, 21); return say(p, p[3] > 200); });
        await draw('a line of a graph' + when, () => { g.strokeStyle = line + '99'; g.beginPath(); g.moveTo(10, 150); g.lineTo(390, 150); g.stroke(); }, () => { const p = at(200, 150); return say(p, near(p, line, 153)); });
      }
      postMessage({ campusStage: 1, day: true }, '*'); await new Promise((r) => { const i = setInterval(() => { if (root.classList.contains('day')) { clearInterval(i); r(); } }, 5); });
      for (const [what, color, ground] of [['a blue word on amber', engine('--a'), engine('--you')], ['a white word on violet', '#FFFFFF', engine('--e')]]) {
        await draw(what, () => { flat(ground, 20, 20, 200, 60); g.font = '700 24px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = color; g.fillText('מילה', 120, 50); }, () => {
          const on = lum(at(30, 25)), D = g.getImageData(160, 60, 160, 80).data; let best = 1; for (let i = 0; i < D.length; i += 4) { const l = lum(D.subarray(i, i + 4)); best = Math.max(best, l / on, on / l); }
          return best > 4.3 || best.toFixed(2);
        });
      }
      /* a globe, as the drawings make one: a photograph in a circle. ink: the colour of a line on paper, glow: the same one at night */
      const ink = engine('--b'), globe = () => { g.save(); g.beginPath(); g.arc(100, 100, 60, 0, 2 * Math.PI); g.clip(); g.drawImage(im, 40, 40, 120, 120); g.restore(); };
      const way = (color, ...L) => { g.strokeStyle = color; g.beginPath(); L.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.stroke(); }, two = (x, y, X, Y) => { const p = at(x, y), q = at(X, Y); return say([...p, ...q], near(p, glow) && near(q, ink)); };
      const marks = () => { g.drawImage(im, ...A); g.strokeStyle = ink; g.strokeRect(19, 19, 162, 102); };
      await draw('a frame that marks a photograph', marks, () => { const p = at(100, 19); return say(p, near(p, ink)); });
      await draw('a frame that marks a part of a photograph', () => { g.drawImage(im, 0, 0, 400, 200); marks(); }, () => { const p = at(100, 19); return say(p, near(p, glow)); });
      await draw('a track that goes round a globe, nearly up to its rim', () => { globe(); way(ink, ...Array.from({ length: 45 }, (_, i) => [45 + i * 2.5, 100 + 48 * Math.sin(i / 22 * Math.PI)])); }, () => { const p = at(100, 100); return say(p, near(p, glow)); });
      await draw('a ring around a globe', () => { globe(); g.strokeStyle = ink; g.beginPath(); g.arc(100, 100, 64, 0, 2 * Math.PI); g.stroke(); }, () => { const p = at(100, 36); return say(p, near(p, ink)); });
      await draw('a line that comes from the paper and goes on over a globe', () => { globe(); way(ink, [80, 100], [300, 100]); }, () => two(110, 100, 250, 100));
      await draw('the same over a photograph', () => { g.drawImage(im, ...A); way(ink, [100, 70], [300, 70]); }, () => two(150, 70, 250, 70));
      await draw('the same, half transparent', () => { globe(); way(ink + '80', [80, 100], [300, 100]); }, () => {
        const p = at(110, 100), q = at(250, 100), mix = '#' + [1, 3, 5].map((i) => Math.round((parseInt(glow.slice(i, i + 2), 16) + parseInt('#2F5F3A'.slice(i, i + 2), 16)) / 2).toString(16).padStart(2, '0')).join('');
        return say([...p, ...q], near(p, mix) && near(q, ink, 128));
      });
      /* the Earth of the engine, first as large as its picture, but for its glow, and then larger than it */
      await new Promise((r) => { const i = setInterval(() => { if (Campus.earth(g, 100, 100, 96)) { clearInterval(i); r(); } }, 20); });
      await draw('an Earth whose glow alone is cut', () => Campus.earth(g, 100, 100, 96), () => { const p = at(100, 8), q = at(100, 193); return say([...p, ...q], p[3] > 250 && q[3] > 250); });
      await draw('an Earth that is larger than its picture', () => Campus.earth(g, 100, 260, 200), () => { const p = at(100, 160), q = at(100, 199); return say([...p, ...q], p[3] > 250 && q[3] < 40); });
      c.remove(); return out;
    });
    check(name + ': whole frames, round fields, words that can be read, quiet lines, lines and marks that are seen on a globe and on paper, and an Earth that is whole', !Object.keys(r).length, JSON.stringify(r));
  } catch (e) { check(name, false, String(e).slice(0, 200)); }
  await ctx.close();
}
await paper();
/* a drawing that moves by itself and takes 60 thousandths of a second for a picture: 20 pictures in 1.2 seconds without a rest between them, 10 with it */
async function rests() {
  const ch = chapters.find((c) => c.ids.length); if (!ch) return;
  const ctx = await browsers[0].newContext({ viewport: { width: 400, height: 544 }, reducedMotion: 'no-preference', locale: 'he-IL' }), page = await ctx.newPage(), name = 'a drawing that takes long';
  try {
    await page.goto(BASE + ch.page); await page.waitForSelector('html.stage'); await page.evaluate((show) => window.postMessage({ campusStage: 1, show, state: null, fresh: true }, '*'), ch.ids[0]); await page.waitForSelector('figure.sim.on canvas');
    const n = await page.evaluate(() => new Promise((done) => { let n = 0; document.querySelector('figure.sim.on')._api.rec.loops.push(() => { const t = performance.now(); while (performance.now() - t < 60); n++; }); setTimeout(() => done(n), 1200); }));
    check(name + ' leaves the page as much time as it takes', n > 1 && n < 14, n + ' pictures in 1.2 seconds');
  } catch (e) { check(name, false, String(e).slice(0, 200)); }
  await ctx.close();
}
await rests();
/* a drawing that was painted thirty times while a file of it was on its way, asking each time, and one that never asks */
async function comes() {
  const ctx = await browsers[0].newContext({ viewport: { width: 400, height: 544 }, reducedMotion: 'reduce', locale: 'he-IL' }), page = await ctx.newPage(), name = 'a file that comes late brings one new picture';
  try {
    await page.goto(BASE + chapters[0].page); await page.waitForSelector('html.stage');
    for (const asks of [true, false]) {
      await page.evaluate((asks) => {
        const q = window.late = { list: [], n: 0, told: 0 };
        Campus.sim('late-' + asks, (host, api) => { const cv = api.canvas(0.6); q.api = api; api.onDraw(() => { q.n++; cv.ctx.clearRect(0, 0, cv.w, cv.h); Campus.wait(q.list, asks ? () => { q.told++; api.redraw(); } : null); }); });
        window.postMessage({ campusStage: 1, show: 'late-' + asks, state: null, fresh: true }, '*');
      }, asks);
      await page.waitForSelector(`figure.sim.on[data-sim="late-${asks}"] canvas`);
      const got = await page.evaluate(async () => { const q = window.late; for (let i = 0; i < 30; i++) q.api.redraw(); q.n = 0; Campus.here(q.list); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); return [q.n, q.told].join(); });
      check(name + (asks ? ', also to a drawing that asked thirty times' : ', also to a drawing that did not ask'), got === (asks ? '1,1' : '1,0'), 'pictures, answers: ' + got);
    }
  } catch (e) { check(name, false, String(e).slice(0, 200)); }
  await ctx.close();
}
await comes();
/* two drawings that keep a colour from the moment they are built, as many do. One is seen while the light of the page turns, the other one was built ahead */
async function dawn() {
  const ctx = await browsers[0].newContext({ viewport: { width: 400, height: 544 }, reducedMotion: 'reduce', locale: 'he-IL' }), page = await ctx.newPage(), name = 'the light of the page turns';
  const say = (m) => page.evaluate((m) => window.postMessage({ campusStage: 1, ...m }, '*'), m), show = async (id) => { await say({ show: id, state: null, ms: 0 }); await page.waitForFunction(shown, id, SLOW); };
  /* what is seen: its colour and the engine's, where its slider and its point stand, and how many of it there are */
  const see = (id) => page.evaluate(async (id) => {
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r))));
    const f = document.querySelector('figure.sim.on'), c = f.querySelector('.sim-stage canvas'), hex = (a) => '#' + [...a].slice(0, 3).map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
    return { is: hex(c.getContext('2d').getImageData(c.width >> 1, c.height >> 1, 1, 1).data), engine: getComputedStyle(document.documentElement).getPropertyValue('--a').trim().toUpperCase(), set: +f.querySelector('input').value + ' ' + window.point[id], of: document.querySelectorAll(`figure[data-sim="${id}"]`).length };
  }, id);
  try {
    await page.goto(BASE + chapters[0].page); await page.waitForSelector('html.stage');
    await page.evaluate(() => { window.point = {}; for (const id of ['dawn', 'ahead']) Campus.sim(id, (host, api) => {
      const cv = api.canvas(0.6), kept = api.colors.a; let at = window.point[id] = 1; api.slider({ label: 'x', min: 0, max: 10, step: 1, value: 2 }); api.keeps(() => at, (v) => { window.point[id] = at = v; });
      api.onDraw(() => { cv.ctx.clearRect(0, 0, cv.w, cv.h); cv.ctx.fillStyle = kept; cv.ctx.fillRect(0, 0, cv.w, cv.h); }); host.closest('figure')._to = (v) => { window.point[id] = at = v; };
    }); });
    const wrong = [], look = async (id, what) => { const r = await see(id); if (r.is !== r.engine || r.set !== '7 5' || r.of !== 1) wrong.push(what + ': ' + JSON.stringify(r)); return r.is; };
    await say({ ready: ['ahead'] }); await show('dawn');
    await page.evaluate(() => { for (const f of document.querySelectorAll('figure[data-sim="dawn"],figure[data-sim="ahead"]')) { const x = f.querySelector('input'); x.value = 7; x.dispatchEvent(new Event('input', { bubbles: true })); f._to(5); } });
    const night = await look('dawn', 'at night'); await say({ day: true }); const day = await look('dawn', 'by day'); await show('ahead'); await look('ahead', 'one that was built ahead');
    await say({ day: false }); await look('ahead', 'at night again'); await show('dawn'); await look('dawn', 'and the first one');
    check(name + ': a drawing has the colours of the new light, and what a hand has set stays', !wrong.length && night !== day, wrong.join('; ') || night + ' in both');
  } catch (e) { check(name, false, String(e).slice(0, 200)); }
  await ctx.close();
}
await dawn();
if (SIZES.some(([, h]) => h === 544)) await starts();
/* the clock is moved: the painter that falls first is twenty seconds old, and the one after it five */
async function falls() {
  const ch = chapters.find((c) => c.name === 'spaceeng/04'), id = 't1-orbit'; if (!ch || !ch.ids.includes(id)) return;
  const ctx = await browsers[0].newContext({ viewport: { width: 400, height: 544 }, reducedMotion: 'reduce', locale: 'he-IL' }), page = await ctx.newPage(), name = 'the graphics card lets go of the painter';
  await ctx.addInitScript(waits);
  /* three seconds after a drawing was shown the stage looks once more whether its last line has room (show() in engine/campus.js), and it paints for that:
     on a busy computer this came between the second fall and the look, and what stood there was already the picture of the code */
  await ctx.addInitScript(() => { const later = window.setTimeout; window.setTimeout = (fn, ms, ...more) => later(ms === 3000 ? () => { fn(); window.looked = true; } : fn, ms, ...more); });
  await ctx.addInitScript(() => { const get = HTMLCanvasElement.prototype.getContext, all = window.painters = []; HTMLCanvasElement.prototype.getContext = function (kind, o) { const g = get.call(this, kind, o); if (kind === 'webgl' && g && !all.includes(g)) all.push(g); return g; }; });
  try {
    await page.goto(BASE + ch.page); await page.waitForSelector('html.stage'); await page.evaluate((show) => window.postMessage({ campusStage: 1, show, state: null, fresh: true }, '*'), id);
    await page.waitForSelector('figure.sim.on canvas'); await page.waitForFunction(() => !window.late()); await page.waitForLoadState('networkidle');
    /* the photographs of the Earth, the painter's and the engine's: on a busy computer they are opened after the network is quiet, and then every drawing is painted once more, also between the fall and the look */
    await page.waitForFunction(() => window.Sat3.ready && Campus.earth(document.createElement('canvas').getContext('2d'), 100, 100, 96)); await page.waitForFunction(() => window.looked); await page.waitForTimeout(200);
    const got = await page.evaluate(async () => {
      const f = document.querySelector('figure.sim.on'), c = f.querySelector('.sim-stage canvas'), now = Date.now, x = document.createElement('canvas'), p = x.getContext('2d', { willReadFrequently: true }); x.width = x.height = 100;
      const rest = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r)))), see = () => { p.clearRect(0, 0, 100, 100); p.drawImage(c, 0, 0, 100, 100); return p.getImageData(0, 0, 100, 100).data; };
      const was = see(), far = () => { const a = see(); return +(a.reduce((s, v, i) => s + Math.abs(v - was[i]), 0) / a.length).toFixed(2); };
      const fall = async (later) => { Date.now = () => now() + later; window.painters[window.painters.length - 1].getExtension('WEBGL_lose_context').loseContext(); await rest(); const stays = far(); f._api.redraw(); await rest(); return [stays, far(), window.painters.length]; };
      return was.some((v) => v) && window.painters.length ? [await fall(20000), await fall(25000)] : [];
    });
    check(name + ': what stands there stays, and a new one paints the same', got.length === 2 && got[0].join() === '0,0,2', JSON.stringify(got));
    check(name + ' twice in ten seconds: the code paints by itself', got.length === 2 && got[1][0] === 0 && got[1][1] > 0 && got[1][1] < 3 && got[1][2] === 2, JSON.stringify(got));
  } catch (e) { check(name, false, String(e).slice(0, 200)); }
  await ctx.close();
}
await falls();
/* the glossary of a chapter, in a frame like the one that glViz() in maslul/app.js gives a drawing. How high the window around it is, fit() in engine/campus.js
   asks. The page of a card brings every drawing of its chapter with it, so it is opened once, and the drawings stand in it one after the other: opened anew
   for each of them, the pages were most of the work, and on a busy machine some did not come in half a minute */
async function cards(browser, ch) {
  const wrong = [], errors = [];
  for (const [H, look, where] of [[900, 'light&day', ''], [300, 'dark', ' in a low window']]) {
    const ctx = await browser.newContext({ viewport: { width: 300, height: H }, reducedMotion: 'reduce', locale: 'he-IL' }), page = await ctx.newPage();
    for (const s of [follow, crowd, blinds]) await ctx.addInitScript(s); page.on('pageerror', (e) => errors.push(String(e).slice(0, 160)));
    try {
      await page.goto(BASE + '/none', SLOW);
      await page.setContent(`<body style="margin:0"><iframe style="border:0;width:244px;height:300px" src="${BASE + ch.card + look}#${ch.small[0]}"></iframe>`, SLOW);
      const card = await (await page.$('iframe')).contentFrame();
      for (const id of ch.small) {
        count++;
        await card.evaluate(anew, id);
        /* a drawing says when it still waits for its photograph, and on a card nobody takes that back: so it is asked anew */
        await card.waitForFunction(() => { const f = document.getElementById('fig'), c = f && f._api && f.querySelector('.sim-stage canvas'); if (!c || !c.width) return false; c.waits = false; f._api.redraw(); return !c.waits && new Uint32Array(c.getContext('2d').getImageData(0, 0, c.width, c.height).data.buffer).some((v) => v >>> 24 > 10); }, null, { timeout: SLOW.timeout, polling: 'raf' })
          .then(() => card.evaluate(through), () => ['it does not come']).catch((e) => [String(e).slice(0, 160)]).then((L) => L.forEach((w) => wrong.push(id + where + ': ' + w)));
      }
    } catch (e) { wrong.push(String(e).slice(0, 200)); }
    await ctx.close();
  }
  check(ch.name + ': on a card of the glossary every drawing comes, and no word of it is cut, stands on another or is read backwards', !wrong.length, '\n        ' + wrong.join('\n        '));
  check(ch.name + ': on a card of the glossary nothing fails', !errors.length, [...new Set(errors)].join(' | '));
}
/* the next drawing stands where the last one stood. The first one is there: the page was opened with its name */
const anew = (id) => {
  const was = document.getElementById('fig'), f = document.createElement('figure'); if (was.dataset.sim === id) return;
  f.className = 'sim'; f.id = 'fig'; f.dataset.sim = id; was.replaceWith(f); window.blind = false; window.Campus.embed(f);
};
/* in the page of a card: half a minute of its time, and every control from end to end. What was wrong on the way, each thing once, and where */
const through = () => {
  const f = document.getElementById('fig'), c = f.querySelector('.sim-stage canvas'), rec = f._api.rec, out = {}; let T = 0;
  const at = () => [...f.querySelectorAll('.ctl')].map((x) => [x.querySelector('.ctl-name'), x.querySelector('input[type=range]')]).filter(([n, x]) => n && x).map(([n, x]) => n.textContent + ' ' + x.value)
    .concat([...f.querySelectorAll('.sim-controls [aria-pressed="true"]')].map((b) => b.textContent), T ? T.toFixed(1) + ' s' : []).join(', ');
  const see = (fn) => { fn(); for (const w of [crowded(c), ...Object.entries(c.cutWords || {}).map(([s, n]) => `"${s}" is cut by ${n} px`), ...Object.keys(c.turned || {}).map((s) => `"${s}" is read backwards`)]) if (w) { const k = w.replace(/\d+/g, ''); out[k] = out[k] || w + ' [' + at() + ']'; } };
  const time = (looks) => { for (let i = 0; i < looks && rec.loops.length; i++) see(() => { for (let k = 0; k < 3; k++) { T += 0.1; rec.loops.forEach((q) => q(0.1, T)); } }); }, to = (e, v) => { e.value = v; e.dispatchEvent(new Event('input')); };
  window.blind = true; see(() => f._api.redraw()); time(100);
  for (const e of f.querySelectorAll('.sim-controls input[type=range], .sim-controls .sim-btn')) {
    if (e.type !== 'range') { see(() => e.click()); time(10); continue; }
    const was = e.value; for (let i = 0; i <= 12; i++) see(() => to(e, +e.min + (e.max - e.min) * i / 12)); see(() => to(e, was));
  }
  return Object.values(out);
};
/* a long chapter is looked at in pieces of about 50 pictures, side by side (spaceeng/01.2 is its second piece): else its page is still at work long after all the others */
function pieces(ch) {
  const all = Array.from({ length: Math.ceil(ch.shows.length / 60) }, () => ({ ...ch, ids: [], shows: [] }));
  for (const id of new Set(ch.shows.map((x) => x.id))) { const p = all.reduce((a, b) => b.shows.length < a.shows.length ? b : a); p.ids.push(...ch.ids.filter((x) => x === id)); p.shows.push(...ch.shows.filter((x) => x.id === id)); }
  return all.map((p, i) => ({ ...p, piece: all.length > 1 ? '.' + (i + 1) : '' }));
}
/* the longest first, six at a time in a browser: a page waits more than it works. Each goes to the part that has the least so far, so that all parts are about as long:
   how long all the drawings take at a size was measured, in seconds. At 400×544, the ordinary window, most of the other checks are made.
   CARD: the same for a card of the glossary, and there are fewer of them (74 seconds × 1634 pictures / 465 cards) */
const LONG = { '390x224': 86, '359x298': 71, '360x262': 75, '738x330': 62, '680x392': 95, '573x670': 95, '400x544': 481, '400x411': 120, '390x598': 100, '1342x714': 134 }, CARD = 260, parts = Array(PARTS).fill(0);
const jobs = chapters.flatMap(pieces).flatMap((c) => SIZES.map((s) => [c, s, c.shows.length * (LONG[s.join('x')] || 100)])).concat(SIZE ? [] : chapters.filter((c) => c.small.length).map((c) => [c, null, c.small.length * CARD])).sort((a, b) => b[2] - a[2])
  .filter((j) => { const p = parts.indexOf(Math.min(...parts)); parts[p] += j[2]; return p === PART - 1; }), all = jobs.length;
const seconds = () => Math.round((Date.now() - started) / 1000); let done = 0;
const tell = setInterval(() => console.log(`  ${seconds()} seconds: ${done} of ${all}`), 60000);      /* a run that is stopped in its middle has said how far it came */
await Promise.all(Array.from({ length: +process.env.HANDS || 6 * browsers.length }, async (_, i) => { while (jobs.length) { const [c, size] = jobs.shift(), b = browsers[i % browsers.length]; await (size ? look(b, c, size) : cards(b, c)); done++; } }));
clearInterval(tell);
const back = await (await reader(browsers[0])).evaluate((L) => L.flatMap(([id, way, html]) => backwards(html, way, true).map((x) => id + ': ' + x)), [...said.values()]);
if (chapters.some((c) => c.ids.length)) check(`in ${said.size} lines that the drawings write a formula and a name are read from left to right`, said.size && !back.length, '\n        ' + back.join('\n        '));
await Promise.all(browsers.map((b) => b.close()));
server.close();
console.log(`drawings: ${chapters.reduce((n, c) => n + c.ids.length, 0)} of ${chapters.length} chapters, ${chapters.reduce((n, c) => n + c.small.length, 0)} of their glossaries${PARTS > 1 ? `, part ${PART} of ${PARTS}` : ''}, ${count} pictures, ${seconds()} seconds on ${cpus().length} × ${cpus()[0].model}. ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
