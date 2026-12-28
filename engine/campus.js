/* Campus chapter engine — map, glossary, tooltips, simulations, questions, quizzes, exam, spaced review.
   No external dependencies and no network requests, so the page also runs on closed networks.
   Forked from the space-campus-chapter-builder skill template (assets/template/campus.js). The simulation API is unchanged.
   Added here: campus theme hooks, course-level state (day counter, activity log for the streak, XP), last-position memory,
   chapter navigation, video posters/captions, and a small public API so the course page can reuse the question renderer. */
window.Campus = (function () {
  'use strict';
  var DATA = {}, simDefs = {}, glossDefs = {}, simApis = {}, live = [], colors = {}, uid = 0;
  var paused = false, clock = 0, lastTs = 0;
  /* Where the device asks for less motion nothing moves by itself (paused), and a drawing shows at once what its motion leads to. A reader who does want to see it move starts that
     one drawing (rec.play: the button beside its controls, plays() in Campus.stage, or the one under a drawing of the glossary, timeHold). still(): does the drawing whose code
     runs now (whose) stand still? */
  var whose = null;      /* the rec of a drawing (makeApi) */
  function still() { return paused && !(whose ? whose.play : live.some(function (r) { return r.play; })); }
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function el(tag, attrs, kids) {
    var n = document.createElement(tag), k;
    for (k in (attrs || {})) {
      if (k === 'html') n.innerHTML = attrs[k];
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    }
    [].concat(kids == null ? [] : kids).forEach(function (c) { n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- storage: browser storage can be missing or throw, so everything falls back to memory ---------- */
  /* `mem` stands in for storage only for a key this browser could not save (private mode, a full disk). A key that is
     simply missing from storage was removed on purpose, for example when another account signed in on this browser
     (campus/sync.js clears the previous person's progress, also under a page open in another tab): reading it back
     from memory would write the previous person's values into the new account. */
  var mem = {}, memOnly = {};
  function skey(k) { return 'campus:' + ((DATA.meta && DATA.meta.id) || 'chapter') + ':' + k; }
  /* A commander looking at a trainee's progress (?view=1): the state comes from the commanders' system through sessionStorage,
     and nothing is read from or written to this browser's own progress. */
  var VIEW = null;
  try { if (/[?&]view=1(&|$)/.test(location.search)) VIEW = JSON.parse(sessionStorage.getItem('campus-view') || 'null'); } catch (e) { VIEW = null; }
  if (VIEW && (!VIEW.state || typeof VIEW.state !== 'object')) VIEW = null;
  function rawGet(key, d) {
    if (VIEW) return key in mem ? mem[key] : (key in VIEW.state ? VIEW.state[key] : d);
    try { var v = localStorage.getItem(key); if (v != null) return JSON.parse(v); if (!memOnly[key]) return d; } catch (e) {} return key in mem ? mem[key] : d;
  }
  function rawSet(key, v) { mem[key] = v; if (VIEW) return; try { localStorage.setItem(key, JSON.stringify(v)); delete memOnly[key]; } catch (e) { memOnly[key] = 1; } }
  var store = { get: function (k, d) { return rawGet(skey(k), d); }, set: function (k, v) { rawSet(skey(k), v); } };
  /* Course-level state is shared by every chapter of the course and by the course page. */
  function ckey(k) { return 'campus:course:' + ((DATA.meta && DATA.meta.course_id) || 'course') + ':' + k; }
  var cstore = { get: function (k, d) { return rawGet(ckey(k), d); }, set: function (k, v) { rawSet(ckey(k), v); } };
  /* the day shift is a testing tool (?demo); outside testing the course runs on the real date */
  if (!/[?&]demo\b/.test(location.search) && cstore.get('dayOffset', 0)) cstore.set('dayOffset', 0);
  /* pts feed the daily streak (a day counts from 3 points: one finished session, or three answered checks). Only retrieval earns points. */
  function bump(pts, xp) { var a = cstore.get('act', { days: {}, xp: 0 }), d = today(); a.days[d] = (a.days[d] || 0) + pts; a.xp = (a.xp || 0) + (xp || 0); cstore.set('act', a); }

  /* One of a thing. A drawing writes a number and then its unit, and at one the unit is still that of many: "אחרי 1 שנים", "ב-1 דקות". Here it is said the way people say it: "אחרי שנה אחת",
     "בדקה אחת", "עברה דקה אחת", "כל יום". It changes what is shown and nothing else: a challenge reads the sentence as the drawing wrote it (raw, in speak()).
     A new unit is added here. Where a word that has to change too comes after it (an adjective, a second noun), the two stand here together, or the sentence is left as it is and
     tools/e2e_sims.mjs asks for it. For words on a canvas: Campus.one(s). */
  var ONE = { 'שנים': 'שנה אחת', 'חודשים': 'חודש אחד', 'שבועות': 'שבוע אחד', 'ימים': 'יום אחד', 'שעות': 'שעה אחת', 'דקות': 'דקה אחת', 'שניות': 'שנייה אחת', 'הקפות': 'הקפה אחת', 'סיבובים': 'סיבוב אחד', 'פעמים': 'פעם אחת',
    'מעלות': 'מעלה אחת', 'דציבלים': 'דציבל אחד', 'ביטים': 'ביט אחד', 'ביט': 'ביט אחד', 'דגימות': 'דגימה אחת', 'פיקסלים': 'פיקסל אחד', 'תמונות': 'תמונה אחת', 'לוויינים': 'לוויין אחד', 'שכבות': 'שכבה אחת', 'חלקיקים': 'חלקיק אחד', 'מנות': 'מנה אחת',
    'מטרים': 'מטר אחד', 'צללים': 'צל אחד', 'הדלקות': 'הדלקה אחת', 'מעברים': 'מעבר אחד', 'חליפות': 'חליפה אחת', 'סדרות': 'סדרה אחת', 'פגיעות': 'פגיעה אחת', 'מילים': 'מילה אחת', 'שגיאות': 'שגיאה אחת', 'מקדמים': 'מקדם אחד', 'שליליות': 'שלילית אחת',
    'סיבוב': 'סיבוב אחד', 'צעד': 'צעד אחד', 'נקודה': 'נקודה אחת', 'ממסר': 'ממסר אחד', 'סינוס': 'סינוס אחד', 'יריעה': 'יריעה אחת', 'שורה': 'שורה אחת',
    'אורכי גל': 'אורך גל אחד', 'תמונות נקיות': 'תמונה נקייה אחת', 'ביטים שגויים': 'ביט שגוי אחד', 'דקות צילום': 'דקת צילום אחת', 'דקות קשר': 'דקת קשר אחת', 'מכפלות חיוביות': 'מכפלה חיובית אחת', 'שניות מעוברות': 'שנייה מעוברת אחת', 'שניות מעוברות שליליות': 'שנייה מעוברת שלילית אחת' };
  var LED = { 'עברו': ['עבר ', 'עברה '], 'עוברים': ['עובר ', 'עוברת '], 'עוברות': ['עובר ', 'עוברת '], 'כל': 0, 'בכל': 0 };      /* the word before it: a verb of time goes with its unit, and after "כל" it stands alone */
  var ONES = new RegExp('(^|[\\s>(])(?:(' + Object.keys(LED).join('|') + ') )?([בהוכלמש]-)?((?:<\\w+[^<>]*>)*)1((?:</\\w+>)*)[ \u00a0]((?:<\\w+[^<>]*>)*)(' + Object.keys(ONE).sort(function (a, b) { return b.length - a.length; }).map(function (u) {
    return !/^[^ ]+(ים|ות)$/.test(u) ? u : u + '(?![ \u00a0](?:צילום|קשר|(?!ה)[א-ת]+(?:ות|ים)(?![א-ת])))';      /* after it stands an adjective of many, and that has to change too. With "ה" ("הסיבובים") it is the next thing that is spoken of */
  }).join('|') + ')(?![א-ת-])', 'g');
  function one(s) {
    s = String(s); if (s.indexOf('1') < 0) return s;
    return s.replace(ONES, function (_, at, led, pre, open, shut, tint, u) {
      var v = led && LED[led], w = ONE[u];
      return at + (v ? v[/אחת$/.test(w) ? 1 : 0] : led ? led + ' ' : '') + (pre ? pre.charAt(0) : '') + tint + open + (led && !v ? w.replace(/ אח[דת]$/, '') : w) + shut;
    });
  }

  /* ---------- simulation API ---------- */
  var ROOM = 390, ZOOM = 1.5;  /* the height the words of a tall one need, and how much smaller than their own size they may get for it */
  var FILL = [0.86, 1.4];      /* a figure that fills a box: how much flatter and how much taller than its own shape it may be drawn */
  var LOW = 210, MOST = 1.7;   /* and no drawing is laid out on a sheet lower than this: under it there is no room for what it holds. MOST: how much smaller it may get so that its last line is seen */
  var LEAST = 330;             /* the narrowest sheet: on a small phone on its side a figure has less than that, and is shown up to a fifth smaller */
  var CLOSE = 14;              /* on a phone, a sheet that would leave less than this beside it takes the whole width: a strip of the page as thin as a line looks like a fault next to a photograph */
  var TINY = 120;              /* a place as low as this is one that is not laid out yet: a drawing in a few rows of pixels has negative sizes, and stops */
  var NEAR = 8;                /* beside a text that is read: from the last row of a drawing to its controls */
  var SMALL = [480, 560], FOOT = 16;  /* the widths under which the drawings of the courses stand one thing under the other, and the most that a line at the foot of a drawing may need */
  /* Above the text of a lesson a phone has a low and wide place for a figure (390 by 224 with its controls, in Safari), and on the whole screen
     of the same phone the place is tall. A drawing that has a wide form, as on a computer, and a tall one chooses as it is built, and asks
     flat(): K.narrow() of the courses does. One that asked gets there a sheet of WIDE pixels, which is what a wide form needs, shown smaller.
     When the place turns from low to tall it is built again (Campus.stage). lies(): the place is so low for its width that the words of the
     wide form come out larger there than those of the tall one. A place of WIDE pixels has the wide form in its own size, and the tall one would stand
     there as a narrow column with nothing beside it, so there it lies nearly up to a square. bar: what the controls take of the height. */
  var WIDE = 522, building = null;
  /* a tablet that stands and the article have such places too, only larger: there the same sheet of WIDE pixels, or a little more, is shown larger than it is.
     STRIP: how high the sheet is there at least, as above the text of a phone. Up to 380px of the place the controls are one line (EMBED_CSS) */
  var STRIP = 240;
  /* opened on the whole screen of a computer a picture is so large that its words would look small in it: there it is a sheet of BIG
     pixels that is shown larger, but by no more than POSTER, and then the words in it are as large as those of the lesson */
  var BIG = 800, POSTER = 1.3;
  function lies() {
    var w = window.innerWidth || 1000, h = window.innerHeight, bar = h >= 400 ? 140 : w < 375 && h >= 260 ? 72 : 50, on = document.documentElement.classList;
    return on.contains('stage') && (w < SMALL[1] ? w >= 300 && h - bar < (w < WIDE ? 0.68 : 0.9) * w : h <= 450 && h - (h > 380 ? 140 : 50) < 0.5 * w && !on.contains('full'));
  }
  function isTall() { return (window.innerWidth || 1000) < 560 && !lies(); }
  function flat() { if (building) { building.asks = building.wide = true; building.tall = isTall(); } return lies(); }
  /* it is not measured now: another drawing is seen (Campus.stage, wake), or the place has just turned and this is the form of the place that was. The page is told of it a moment after the drawing feels it */
  function aside(rec) { return !!rec.off || !!rec.asks && rec.tall !== isTall() && document.documentElement.classList.contains('stage'); }
  /* how low the words and the small shapes of a drawing reach while it is drawn, on its sheet of this height. What is far under it is meant to be out of sight */
  function lowest(ctx, tall, draw) {
    var P = CanvasRenderingContext2D.prototype, low = 0;
    function at(y) { var T = ctx.getTransform(); if (T.b || T.c || ctx.globalAlpha < 0.05) return; y = (T.f + y * T.d) * tall / ctx.canvas.height; if (y < tall + 60) low = Math.max(low, y); }
    ctx.fillText = function (s, x, y) { at(y + ctx.measureText(s).actualBoundingBoxDescent); return P.fillText.apply(ctx, arguments); };
    ctx.arcTo = function (a, b, c, e) { at(Math.max(b, e)); return P.arcTo.apply(ctx, arguments); };
    ctx.fillRect = function (x, y, w, h) { if (h < 40 && ctx.globalCompositeOperation === 'source-over') at(y + h); return P.fillRect.apply(ctx, arguments); };      /* what rubs out (melt) is not a mark */
    try { draw(); } finally { delete ctx.fillText; delete ctx.arcTo; delete ctx.fillRect; }
    return low;
  }
  function makeApi(host) {
    var stage = el('div', { class: 'sim-stage' }), controls = el('div', { class: 'sim-controls' });
    host.insertBefore(controls, host.firstChild); host.insertBefore(stage, host.firstChild);
    var rec = { visible: true, loops: [], sliders: [], ctls: [], turns: [], home: [], kept: [], rooms: [], fits: [] }, drawing = null, stateFns = [];
    /* A picture takes time, on a weak phone up to some frames, and what a text sets or a hand does often moves several controls. So whoever changes
       something only asks for a picture (redraw), and once(fn) draws one for all that was asked for while fn ran. A figure that is not seen (rec.off)
       is drawn when its turn comes. ver grows with whatever may change the picture, also when a drawing calls its own function and not this one
       (clearRect, in canvas below): while it stands, what was measured on the picture still holds (reach). */
    var ver = 0, busy = 0, owed = false, due = false, asked = false;
    function mine(fn) { var w = whose; whose = rec; try { fn(); } finally { whose = w; } }
    function draw() { owed = false; ver++; if (!drawing) return; var p = rec.pic; rec.pic = ++pics; try { mine(drawing); } finally { rec.pic = p; } }
    function pay() {
      if (busy || rec.off || !owed) return; if (!due && !rec.empty) return draw();
      var e = rec.empty, w = rec.waits; owed = due = false; rec.rooms.forEach(function (r) { r(); });
      if (rec.came && (e && !rec.empty || w && !rec.waits)) rec.came();      /* the photograph that it waited for is here */
    }
    function redraw() { ver++; owed = true; pay(); }
    function soon() { ver++; owed = true; requestAnimationFrame(pay); }      /* with the next frame, if nothing draws it before */
    function measure() { due = true; redraw(); }      /* a picture, with room for its words */
    function once(fn) { busy++; try { mine(fn); } finally { busy--; } pay(); }
    rec.once = once; rec.measure = measure; rec.soon = soon; rec.ver = function () { return ver; };
    /* would its time change the picture now? Its loops are asked with no time at all: what stands still asks for no picture then. One that would paint by itself is
       stopped before it does (clearRect, in canvas below), so nothing of the picture is touched. What still waits for its photograph does not move */
    rec.moves = function () {
      if (rec.waits) return false; var v = ver, o = owed, p = rec.play, yes; busy++; rec.play = asked = true;
      try { mine(function () { rec.loops.forEach(function (fn) { try { fn(0, rec.T || 0); } catch (e) { if (e !== rec) throw e; } }); }); } finally { yes = ver !== v; asked = false; busy--; rec.play = p; ver = v; owed = o; }
      return yes;
    };
    live.push(rec);
    var api = {
      host: host, colors: colors, fonts: FONTS, rec: rec,
      /* aspect = height / width. Returns {el, ctx, w, h, low}; w and h are CSS pixels and stay current after resize. low: it stands in the low
         and wide place above the text of a phone, on a sheet that is wider than its place (sheet() below): what is drawn side by side fits there. */
      canvas: function (aspect) {
        var c = el('canvas'), ctx = c.getContext('2d'), info = { el: c, ctx: ctx, w: 0, h: 0, z: 1 };
        /* a screen reader gets the figure's own caption as the name of the picture (the sliders next to it are real controls) */
        var cap = host.querySelector && host.querySelector('figcaption'), capText = cap ? cap.textContent.replace(/\s+/g, ' ').trim() : '';
        c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'המחשה' + (capText ? ': ' + capText.slice(0, 240) : ''));
        stage.appendChild(c);
        /* Phones. A wide picture on a narrow screen is very short, while its labels stay the same size, so it gets more height
           (figures that already ask for a tall canvas, 0.8 and up, are left alone). On a short screen (a phone on its side) the
           picture is never taller than the screen. Three device pixels per CSS pixel cost memory and add nothing here, so two at most.
           A resize that changes nothing (the browser bar sliding away while scrolling) does not clear and redraw the canvas. */
        /* The first thing that every drawing does, also one that calls itself from its loop. It clears the height that it was told, and with it goes what it wrote in its foot (room, below) */
        ctx.clearRect = function (x, y, w, h) { ver++; if (asked) throw rec; CanvasRenderingContext2D.prototype.clearRect.call(ctx, x, y, w, foot && y <= 0 && y + h > info.h - 1 ? h + foot + 1 : h); };
        var lastKey = '', box = [0, 0, 1], foot = 0, mark = -1, deep = 0, fills = host.classList.contains('fill'), full = 0;      /* full: the picture takes the whole width of a low place, on a sheet that may get this wide */
        function size(w, h, d) { c.width = w * d; c.height = h * d; c.style.width = w + 'px'; c.style.height = h + 'px'; box = [w, h, d]; }
        function sheet(z, f) { ver++; foot = f || 0; ctx.setTransform(box[2] / z, 0, 0, box[2] / z, 0, 0); info.w = box[0] * z; info.h = box[1] * z - foot; info.z = z; c.sheet = info.w; }      /* c.sheet: the width a drawing sees, for the code that is given only its ctx */
        /* The words of a drawing keep their size, so in a low box its last line may fall under the edge. Looked at when the box
           changes and when the text sets the figure, never under the hand that moves it. Two cures:
           - a line that is written at the very foot of the drawing, wherever that is, gets a few pixels there (foot), which the
             drawing is not told of. A taller sheet would not help it: the line goes down with it, and the drawing would only get
             smaller each time it is looked at;
           - for any other line the sheet is as tall as it needs, and is shown that much smaller. A small drawing stays small
             (SMALL): past that width a drawing lays itself out anew, as on a wide screen, and would jump in front of the reader.
             A picture that takes the whole width of a low place is already that wide: it gets narrower instead.
           A drawing that still waits for its photograph has nothing on it, or a word that says so (waits): it is empty, and is
           looked at again as soon as it draws. */
        function reach() { if (mark !== ver) { c.waits = false; deep = lowest(ctx, box[1] * info.z, draw); rec.waits = !!c.waits; rec.empty = !deep || rec.waits; mark = ver; } return deep; }
        function room() {
          function low() { return reach() + 3 - box[1] * info.z; }
          var most = full ? full / box[0] : SMALL.reduce(function (m, w) { return box[0] < w ? Math.min(m, (w - 1) / box[0]) : m; }, MOST);
          for (var i = 0, l, z; drawing && i < 6; i++) {
            l = low(); if (l < 1) return;
            z = info.z;
            if (l < FOOT) { sheet(z, foot + Math.ceil(l)); if (low() < 1) return; sheet(z); }
            if (z >= most && (!full || z >= ZOOM)) break;
            if (z >= most) { z = Math.min(ZOOM, z * (1 + (l + 2) / (box[1] * z))); size(Math.floor(full / z), box[1], box[2]); most = z; sheet(z); }
            else sheet(Math.min(most, z * (1 + 1.5 * (l + 2) / (box[1] * z))));
          }
          if (drawing) reach();
        }
        function fit() {
          if (aside(rec)) return;
          var sw = stage.clientWidth || 600, w = sw, z = 1, a = aspect || 0.56, big = false, narrow = sw <= 480 && (window.innerWidth || 1000) <= 760;   // a phone, not a narrow side panel on a computer
          if (narrow && a < 0.8) a = Math.min(0.8, a * 1.25);
          var h = Math.round(w * a), vh = viewH();
          rec.shape = a;
          if (fills) {      /* the picture takes the box the page gives it, inside the shapes its drawing was made for */
            var bh = Math.max(TINY, stage.clientHeight || h), lo = Math.min(a, aspect || 0.56) * FILL[0], hi = Math.max(a, Math.min(a * FILL[1], 1));
            h = Math.round(Math.min(bh, sw * hi)); w = Math.min(sw, Math.round(h / lo)); if (narrow && !free() && sw - w < CLOSE) w = sw;
            /* a drawing made tall for a phone, in a window that is not: it is laid out on a larger sheet and shown a little smaller,
               because its words keep their size and would otherwise stand on one another */
            if (narrow) z = Math.max(1, Math.min(ZOOM, ROOM / h, 0.9 * sw / w));
            z = Math.max(z, LOW / Math.max(1, h), narrow && sw < LEAST ? Math.min(1.25, LEAST / w) : 1);
            /* above the text of a phone the picture takes the whole width of its place, and not a narrow part in the middle of it */
            full = (narrow || rec.wide) && lies() ? SMALL[rec.wide ? 1 : 0] - 1 : 0; info.low = !!full;
            if (full) { z = sw > WIDE && !narrow ? Math.max(0.8, STRIP / h, WIDE / sw) : rec.wide ? WIDE / sw : Math.min(z, full / sw); w = Math.min(sw, Math.floor(full / z)); }
            /* on the whole screen of a phone that lies on its side the controls stand beside the drawing, and leave it less width than its wide form is made for:
               it sees that width, and is shown that much smaller. In a tall place, which is as narrow, it has its own form and its own size */
            else if (rec.wide && !isTall() && w < WIDE) { z = Math.min(ZOOM, WIDE / w); full = SMALL[1] - 1; }
            big = w > BIG && document.documentElement.classList.contains('full'); if (big) z = Math.max(1 / POSTER, BIG / w);
          }
          else if (vh < 560 && h > vh - 110) { h = Math.max(200, vh - 110); w = Math.min(sw, Math.round(h / a)); }
          var d = window.devicePixelRatio || 1; if (COARSE && d > 2) d = 2;
          var key = w + 'x' + h + '@' + d + (big ? '+' : ''); if (key === lastKey) return; lastKey = key;
          size(w, h, d); sheet(z); if (fills) measure(); else redraw();
        }
        rec.low = function () { return drawing ? reach() / info.z : 0; };      /* where its lowest words end, in the pixels of the screen */
        fit(); window.addEventListener('resize', fit); info.fit = fit; rec.fits.push(fit); if (fills) rec.rooms.push(room);
        if (fills && window.ResizeObserver) new ResizeObserver(fit).observe(stage);      /* the controls came under the picture, and it has less room */
        return info;
      },
      onDraw: function (fn) { drawing = fn; redraw(); },
      redraw: redraw,
      slider: function (o) {
        var id = 'ctl' + (++uid);
        /* log: true spreads a wide range (say 200 to 400,000 km) evenly over the track. value, set() and onInput still speak real units. */
        var LOG = !!o.log && o.min > 0, K = LOG ? Math.log(o.max / o.min) : 0;
        function toV(x) { return LOG ? o.min * Math.exp(K * x / 1000) : x; }
        function fromV(v) { return LOG ? 1000 * Math.log(Math.max(o.min, Math.min(o.max, v)) / o.min) / K : v; }
        var input = el('input', { type: 'range', id: id, min: LOG ? 0 : o.min, max: LOG ? 1000 : o.max, step: LOG ? 1 : (o.step || 'any'), value: fromV(o.value), dir: 'ltr' });
        var out = el('output', { class: 'ctl-val', for: id });
        function show(v) {
          var s = String(o.format ? o.format(v) : (+v).toFixed(o.digits == null ? 1 : o.digits)), u = o.unit || '';
          if (u && !o.format) s = s.replace(/^-?\d{4,}/, function (n) { return n.replace(/\B(?=(\d{3})+$)/g, ','); });      /* 36,000 km. A year has no unit, and no comma */
          var all = s + ' ' + u, single = one(all); if (single !== all) { s = single.trim(); u = ''; }
          out.textContent = '';
          if (u && HEB.test(u) && !HEB.test(s)) { var g = /^[°%]/.test(u) ? 1 : 0; out.setAttribute('dir', 'rtl'); out.appendChild(el('bdi', { dir: 'ltr' }, s + u.slice(0, g))); out.appendChild(document.createTextNode((g ? '' : ' ') + u.slice(g))); }      /* a sign goes with its number: 15%, not %15 */
          else { out.setAttribute('dir', HEB.test(s) ? 'rtl' : 'ltr'); out.textContent = s + (u ? (/^[°%]/.test(u) ? '' : ' ') + u : ''); }
        }
        function cur() { var v = toV(+input.value); if (LOG && o.step) v = Math.round(v / o.step) * o.step; return v; }
        var exact = null;      /* what roll() has set */
        /* how full the track is, for the finger-sized slider on touch screens (engine/mobile.css draws the track itself) */
        function fillTrack() { var lo = +input.min, hi = +input.max; input.style.setProperty('--fill', (hi > lo ? (+input.value - lo) / (hi - lo) * 100 : 0).toFixed(1) + '%'); }
        function fire() { exact = null; fillTrack(); show(cur()); once(function () { if (o.onInput) o.onInput(cur()); redraw(); }); }
        input.addEventListener('input', fire);
        controls.appendChild(el('label', { class: 'ctl', for: id }, [el('span', { class: 'ctl-name' }, o.label || ''), input, out]));
        /* the widest of its numbers keeps its room (.ctl-val::after), so while a hand moves the slider the track stays as long as it is, and a long name does not break into one line more */
        var lo = +input.min, hi = +input.max, at = input.value, said = {}; for (var k = 0; k <= 13; k++) { input.value = k < 13 ? lo + (hi - lo) * k / 12 : fromV(1); show(cur()); said[out.textContent] = 1; }      /* and of one, in words */
        input.value = at; out.setAttribute('data-w', Object.keys(said).join('\n'));
        show(cur()); fillTrack();
        var me = { get value() { return exact == null ? cur() : exact; }, set: function (v) { input.value = fromV(v); fire(); }, el: input,
          /* Time that runs by itself moves the slider with roll(), not with set(): the exact value is kept, because the step would round each small move away, and onInput, which says that a hand has moved it, is not called.
             Never past the end of the slider: another control may be about to make it longer, and then put() has to see that the value is not there yet. */
          roll: function (v) { input.value = fromV(v); exact = Math.max(toV(+input.min), Math.min(toV(+input.max), v)); fillTrack(); show(exact); },
          /* The value of the other form of the drawing (put(), in the stage), to the last digit: time may have stopped between two steps. */
          take: function (v) { me.roll(v); once(function () { if (o.onInput) o.onInput(v); redraw(); }); } };
        rec.sliders.push(me); rec.ctls.push(me); rec.home.push(function () { if (Math.abs(me.value - o.value) > 1e-9) me.set(o.value); });
        return me;
      },
      /* One of several: o = { label, options: [{ value, label }], value, onChange }. */
      choice: function (o) {
        var wrap = el('div', { class: 'ctl-choice', role: 'group', 'aria-label': o.label || '' }), now = o.value, btns = [];
        if (o.label) wrap.appendChild(el('span', { class: 'ctl-name' }, o.label));
        function paint() { btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b._v === now)); }); }
        function set(v) { now = v; paint(); once(function () { if (o.onChange) o.onChange(now); redraw(); }); }
        (o.options || []).forEach(function (op) {
          var b = el('button', { class: 'sim-btn', type: 'button' }, op.label); b._v = op.value;
          b.addEventListener('click', function () { set(op.value); });
          btns.push(b); wrap.appendChild(b);
        });
        paint(); controls.appendChild(wrap);
        var me = { get value() { return now; }, set: set };
        rec.ctls.push(me); rec.home.push(function () { if (now !== o.value) me.set(o.value); });
        return me;
      },
      toggle: function (o) {
        var on = !!o.value, b = el('button', { class: 'sim-btn', type: 'button', 'aria-pressed': String(on) }, o.label);
        function set(v) { on = !!v; b.setAttribute('aria-pressed', String(on)); once(function () { if (o.onChange) o.onChange(on); redraw(); }); }
        b.addEventListener('click', function () { set(!on); });
        controls.appendChild(b);
        var me = { get value() { return on; }, set: set };
        rec.ctls.push(me); rec.home.push(function () { if (on !== !!o.value) me.set(!!o.value); });
        return me;
      },
      button: function (label, fn) { var b = el('button', { class: 'sim-btn', type: 'button' }, label); b.addEventListener('click', function () { once(function () { fn(); redraw(); }); }); controls.appendChild(b); return b; },
      readout: function () { var r = el('div', { class: 'sim-readout', 'aria-live': 'polite' }); controls.appendChild(r); return { set: function (html) { var s = one(html); r._raw = s === html ? '' : html; r.innerHTML = s; } }; },
      note: function (text) { controls.appendChild(el('div', { class: 'sim-note' }, text)); },
      /* fn(dt, t) runs every frame while the simulation is on screen and animations are not paused. */
      loop: function (fn) { rec.loops.push(fn); },
      /* handlers: start(x,y) -> truthy to begin a drag, move(x,y), end(). Coordinates are CSS pixels inside the canvas.
         h.low = true: the drag only gets presses that nothing else on this canvas took (rotate or scrub the whole picture,
         while api.grab handles on the same canvas still win, whichever was set up first). */
      /* Touch screens. A finger that passes over a figure must still scroll the page, so the canvas lets the browser pan up and
         down (touch-action: pan-y in campus.css) and a drag takes the finger only when it is clearly meant for the figure:
         - a handle (api.grab) takes it at once, in any direction: the press is claimed on touchstart, before the browser pans;
         - every other drag (rotate, scrub, a point on a map) starts only once the finger has moved sideways, and is then free
           in both directions. A finger that moves up or down first scrolls the page and the figure does not change at all;
         - a tap (down and up in place) is one press at that point: start, move, end. h.tap = false turns that off. */
      drag: function (cv, h) {
        var active = false, wait = null;
        function pos(e) { var r = cv.el.getBoundingClientRect(), z = cv.z || 1; return [(e.clientX - r.left) * z, (e.clientY - r.top) * z]; }
        function takes(x, y) { if (!h.start || h.start(x, y)) return true; soon(); return false; }      /* a press that drags nothing may have chosen a part of the drawing */
        function begin(e, p) {
          e._simTaken = true; active = true;
          try { cv.el.setPointerCapture(e.pointerId); } catch (err) {}
          if (h.move) h.move(p[0], p[1]); redraw();
        }
        function down(e) {
          if (e.target !== cv.el || e._simTaken || (e.button && e.button !== 0)) return;
          var p = pos(e); cv._touch = e.pointerType === 'touch';
          if (cv._touch && !h.handle) { wait = { id: e.pointerId, x: p[0], y: p[1] }; return; }
          once(function () { if (takes(p[0], p[1])) begin(e, p); });
        }
        (h.low ? stage : cv.el).addEventListener('pointerdown', down);
        cv.el.addEventListener('pointermove', function (e) {
          if (wait && wait.id === e.pointerId && !active) {
            var q = pos(e), dx = Math.abs(q[0] - wait.x), dy = Math.abs(q[1] - wait.y);
            if (dx < 7 && dy < 7) return;
            var w0 = wait; wait = null;
            if (dy > dx) return;                                    // up or down: the page scrolls
            once(function () { if (takes(w0.x, w0.y)) begin(e, [w0.x, w0.y]); });
          }
          if (!active) return; var p = pos(e); once(function () { if (h.move) h.move(p[0], p[1]); redraw(); });
        });
        ['pointerup', 'pointercancel'].forEach(function (t) {
          cv.el.addEventListener(t, function (e) {
            var w0 = wait; wait = null;
            once(function () {
              if (w0 && t === 'pointerup' && w0.id === e.pointerId && !active && h.tap !== false && takes(w0.x, w0.y)) {
                active = true; if (h.move) h.move(w0.x, w0.y);
              }
              if (active) { active = false; if (h.end) h.end(); redraw(); }
            });
          });
        });
        if (h.handle) cv.el.addEventListener('touchstart', function (e) { if (active && e.cancelable) e.preventDefault(); }, { passive: false });
      },
      /* Things the learner can pick up and move on the canvas. list = [{ at() -> [x, y] or null (where it is now, CSS px),
         set(x, y) (move it: usually calls slider.set so the slider and the readout follow), r (grab radius, default 18),
         optional hit(x, y) -> distance (for a handle that is a line or a ring rather than a point), off() -> true to hide it }].
         o = { hint: 'גררו את הלוויין' } shows a small pill until the first drag. The canvas shows a hand over a handle.
         Returns { paint(ctx, color) } that draws a soft ring around each handle (call it at the end of the draw),
         and { held } = the handle being dragged, or null. */
      grab: function (cv, list, o) {
        o = o || {};
        var ctl = { held: null, used: false, hover: null };
        stage.classList.add('grab-stage');
        var hint = o.hint ? el('div', { class: 'grab-hint', 'aria-hidden': 'true' }, '✋ ' + o.hint) : null;
        if (hint) stage.appendChild(hint);
        function pick(x, y, extra) {
          var best = null, bd = 1e9;
          list.forEach(function (hd) {
            if (hd.off && hd.off()) return;
            var p = hd.at(); if (!p) return;
            var d = hd.hit ? hd.hit(x, y) : Math.hypot(x - p[0], y - p[1]), lim = (hd.r || 18) + (extra || 0);
            if (d < lim && d < bd) { bd = d; best = hd; }
          });
          return best;
        }
        api.drag(cv, {
          handle: true,
          start: function (x, y) {
            var hd = pick(x, y, cv._touch ? 14 : 0); if (!hd) return false;
            ctl.held = hd; ctl.used = true; stage.classList.add('grab-held', 'grab-used');
            var p = hd.at(); hd._dx = hd.hit ? 0 : p[0] - x; hd._dy = hd.hit ? 0 : p[1] - y; if (hd.start) hd.start();
            return true;
          },
          move: function (x, y) { if (ctl.held) ctl.held.set(x + ctl.held._dx, y + ctl.held._dy); },
          end: function () { if (ctl.held && ctl.held.end) ctl.held.end(); ctl.held = null; stage.classList.remove('grab-held'); }
        });
        cv.el.addEventListener('pointermove', function (e) {
          if (ctl.held || e.pointerType === 'touch') return;
          var r = cv.el.getBoundingClientRect(), z = cv.z || 1, hd = pick((e.clientX - r.left) * z, (e.clientY - r.top) * z);
          if (hd !== ctl.hover) { ctl.hover = hd; cv.el.classList.toggle('grab-over', !!hd); redraw(); }
        });
        cv.el.addEventListener('pointerleave', function () { if (ctl.hover) { ctl.hover = null; cv.el.classList.remove('grab-over'); redraw(); } });
        ctl.paint = function (ctx, color) {
          list.forEach(function (hd) {
            if (hd.off && hd.off()) return;
            var p = hd.at(); if (!p) return;
            var on = hd === ctl.held || hd === ctl.hover, r = (hd.r || 18) * (on ? 0.95 : 0.8);
            ctx.save(); ctx.strokeStyle = hd.color || color || colors.star || '#f4c767'; ctx.lineWidth = on ? 2 : 1.4;
            ctx.globalAlpha = on ? 0.95 : (ctl.used ? 0.35 : 0.7); ctx.setLineDash(on ? [] : [3, 4]);
            ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.stroke(); ctx.restore();
          });
        };
        return ctl;
      },
      /* For handles on a 3D picture: the value p in [lo, hi] (n steps, then refined) whose screen point fn(p) -> [x, y] or
         {x, y} lands nearest to (x, y). Lets a handle follow the pointer without inverting the projection by hand. */
      nearest: function (fn, lo, hi, n, x, y) {
        function d(p) { var q = fn(p), qx = q.x != null ? q.x : q[0], qy = q.y != null ? q.y : q[1]; return (qx - x) * (qx - x) + (qy - y) * (qy - y); }
        var best = lo, bd = Infinity, i, p, step = (hi - lo) / (n || 120);
        for (i = 0; i <= (n || 120); i++) { p = lo + i * step; var v = d(p); if (v < bd) { bd = v; best = p; } }
        for (i = 0; i < 20; i++) { step /= 2; [best - step, best + step].forEach(function (q) { if (q >= lo && q <= hi) { var v = d(q); if (v < bd) { bd = v; best = q; } } }); }
        return best;
      },
      /* Drag anywhere on the empty part of the canvas to move a slider: sideways (axis 'x', default) or up and down ('y').
         per = slider units per pixel (negative flips the direction). wrap: [min, max] makes the value go round (angles).
         The slider is still there and stays in step. */
      scrub: function (cv, sl, o) {
        o = o || {};
        var x0 = 0, y0 = 0, v0 = 0, per = o.per || 1, ax = o.axis || 'x';
        stage.classList.add('scrub-stage', ax === 'y' ? 'scrub-y' : 'scrub-x');
        if (o.hint) stage.appendChild(el('div', { class: 'grab-hint scrub-hint', 'aria-hidden': 'true' }, (ax === 'y' ? '↕ ' : '↔ ') + o.hint));
        api.drag(cv, {
          low: true, tap: false,
          start: function (x, y) { x0 = x; y0 = y; v0 = sl.value; stage.classList.add('grab-held', 'scrub-used'); return true; },
          move: function (x, y) {
            var v = v0 + ((ax === 'y' ? y - y0 : x - x0) * per);
            if (o.wrap) { var a = o.wrap[0], b = o.wrap[1]; v = ((v - a) % (b - a) + (b - a)) % (b - a) + a; }
            else if (o.min != null || o.max != null) v = Math.max(o.min == null ? -Infinity : o.min, Math.min(o.max == null ? Infinity : o.max, v));
            sl.set(v);
          },
          end: function () { stage.classList.remove('grab-held'); }
        });
      },
      /* Drag-to-rotate for a 3D picture: horizontal drag turns it, vertical drag tilts it. Returns a live state
         { yaw, pitch } in degrees (offsets the picture adds to its own view), touched (true once the learner has turned it:
         the picture then stops turning by itself). o = { min, max }: bounds of the pitch offset, in degrees.
         Arrow keys do the same on the focused canvas; a double click puts the view back. */
      orbit: function (cv, o) {
        o = o || {};
        var s = { yaw: 0, pitch: 0, touched: false }, x0 = 0, y0 = 0, a0 = 0, b0 = 0;
        var lo = o.min == null ? -80 : o.min, hi = o.max == null ? 80 : o.max;
        var hint = el('div', { class: 'orbit-hint', 'aria-hidden': 'true' }, '↻ גררו לסיבוב');
        stage.classList.add('orbit-stage'); stage.appendChild(hint);
        cv.el.setAttribute('tabindex', '0'); cv.el.setAttribute('role', 'img');
        cv.el.setAttribute('aria-label', 'המחשה תלת־ממדית. גררו או השתמשו בחיצים כדי לסובב, לחיצה כפולה מחזירה לתצוגה הרגילה');
        function set(a, b) { s.yaw = ((a + 180) % 360 + 360) % 360 - 180; s.pitch = Math.max(lo, Math.min(hi, b)); s.touched = true; stage.classList.add('orbit-used'); }
        api.drag(cv, {
          low: true, tap: false,
          start: function (x, y) { x0 = x; y0 = y; a0 = s.yaw; b0 = s.pitch; stage.classList.add('orbit-held'); return true; },
          move: function (x, y) { if (Math.abs(x - x0) + Math.abs(y - y0) > 2 || s.touched) set(a0 + (x - x0) * 0.6, b0 + (y - y0) * 0.6); },
          end: function () { stage.classList.remove('orbit-held'); }
        });
        rec.turns.push({ s: s, paint: function () { stage.classList.toggle('orbit-used', s.touched); } });
        cv.el.addEventListener('dblclick', function () { s.yaw = 0; s.pitch = 0; s.touched = false; stage.classList.remove('orbit-used'); redraw(); });
        cv.el.addEventListener('keydown', function (e) {
          var d = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key];
          if (!d) return; e.preventDefault(); set(s.yaw + d[0], s.pitch + d[1]); redraw();
        });
        return s;
      },
      /* Inline links in the text (<a class="sim-set" data-sim="id" data-state='{"v":7.8}'>) call these handlers. */
      onState: function (fn) { stateFns.push(fn); },
      /* What a hand sets in the drawing itself and no control holds: a point that was dragged, a row that was pressed, the random numbers of
         this moment. When the drawing is built again in its other form (Campus.stage) it goes over like the sliders do, and home() puts back what
         it was at first. runs: time that runs by itself. It goes over too, but home() lets it run on, and nothing jumps back in the middle of its
         way; only where it stands still does it go back to its first moment. Written after the controls */
      keeps: function (get, set, runs) {
        var me = { get value() { return JSON.stringify(get()); }, set: function (v) { set(JSON.parse(v)); } };
        rec.ctls.push(me); rec.kept.push(me); rec.home.push(function () { if (me.value !== me.first && (still() || !runs)) me.set(me.first); });
      },
      setState: function (s) { once(function () { stateFns.forEach(function (f) { f(s); }); redraw(); }); },
      home: function () { once(function () { rec.home.forEach(function (f) { f(); }); redraw(); }); },      /* every slider and button, and what the drawing keeps, as the figure was first shown */
      /* The same state, reached the way a hand would reach it: every slider that the state moves travels to its new place, so
         the eye sees what changed. A hand on the figure stops it. ms: how long (0: at once). fresh: the state begins from the figure
         as it was first shown, and without a state it only goes back there. then: what comes when it is there, unless a hand stopped it. */
      glide: function (s, ms, fresh, then) { once(function () {
        var sl = rec.sliders, a = sl.map(function (x) { return x.value; }), t0 = 0;
        if (rec.gl) cancelAnimationFrame(rec.gl);
        rec.gl = 0;
        function put() { if (fresh) api.home(); if (s) api.setState(s); }
        var L = rec.led && rec.led(); put();
        var b = sl.map(function (x) { return x.value; }), go = [];
        a.forEach(function (v, i) { if (isFinite(v) && isFinite(b[i]) && Math.abs(v - b[i]) > 1e-9) go.push(i); });
        if (!s) { if (rec.pick) rec.pick(null); } else if (rec.led && (!go.length || rec.led() !== L)) rec.pick(null); else if (go.length && rec.pick) rec.pick(go[0]);      /* what the text moved stands in the line beside it (deck) */
        if (!go.length || !ms || paused) { if (then) then(); return; }
        function stop() { if (rec.gl) cancelAnimationFrame(rec.gl); rec.gl = 0; host.removeEventListener('pointerdown', stop, true); }
        function step(t) {
          if (!t0) t0 = t;
          var k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
          if (k >= 1) { rec.there(); return; }
          once(function () { go.forEach(function (i) { sl[i].set(a[i] + (b[i] - a[i]) * e); }); });
          rec.gl = requestAnimationFrame(step);
        }
        rec.there = function () { if (rec.gl) { stop(); put(); if (then) then(); } };      /* at once at the end of the way */
        go.forEach(function (i) { sl[i].set(a[i]); });
        host.addEventListener('pointerdown', stop, true);
        rec.gl = requestAnimationFrame(step);
      }); },
      /* Orthographic 3D helper. p=[x,y,z] with z up; view={yaw,pitch,scale,cx,cy}. Returns screen x,y and depth d (larger = farther). */
      project: function (p, v) {
        var cy = Math.cos(v.yaw), sy = Math.sin(v.yaw), cp = Math.cos(v.pitch), sp = Math.sin(v.pitch);
        var x = p[0] * cy - p[1] * sy, y = p[0] * sy + p[1] * cy, z = p[2];
        return { x: v.cx + v.scale * x, y: v.cy - v.scale * (y * sp + z * cp), d: y * cp - z * sp };
      }
    };
    return api;
  }
  var HEB = /[\u0590-\u05FF]/;
  /* The kind of screen: a finger (coarse pointer) or a mouse that can hover. Phones and tablets: COARSE and no HOVER. */
  var MQ = function (q) { try { return !!(window.matchMedia && window.matchMedia(q).matches); } catch (e) { return false; } };
  var COARSE = MQ('(pointer: coarse)'), HOVER = !MQ('(hover: none)');
  function isPhone() { return window.innerWidth <= 760; }
  /* The height of the screen. A single simulation shown in a frame (Campus.embed) asks the page around it: the frame is as tall
     as the simulation itself, so its own height says nothing about the screen. */
  function viewH() { try { if (window.parent !== window && window.parent.innerHeight) return window.parent.innerHeight; } catch (e) {} return window.innerHeight || 800; }
  /* Canvas text: label = Hebrew words, num = digits, sym = math symbols (r, v, Δv). */
  var FONTS = { label: '600 14px "Noto Sans Hebrew", sans-serif', num: '500 18px "Handjet", monospace', sym: 'italic 600 19px "STIX Two Text", "STIX Two Math", serif' };
  var allApis = [];
  /* Canvas text drawn before a web font arrives stays in the fallback font, so redraw everything once the fonts are in. */
  function fontsThenRedraw() {
    if (!document.fonts || !document.fonts.load) return;
    var jobs = [FONTS.label, FONTS.num, FONTS.sym].map(function (f) { return document.fonts.load(f, 'aא1Δ').catch(function () {}); });
    Promise.all(jobs).then(function () { allApis.forEach(function (a) { try { a.redraw(); } catch (e) {} }); });
  }
  var NOT_HERE = 'ההדגמה לא נפתחה. אפשר להמשיך לקרוא בלעדיה.';
  function fault(e, id) { console.error('simulation "' + id + '"', e); if (window.campusFault) window.campusFault(e, id); }      /* in a frame: to the site's log of faults (FAULT_JS in tools/build_hub_apollo.py) */
  /* a drawing that cannot be shown: its place says so, and nothing else stays there, not half a picture and not the words about it */
  function lost(host, e, id) { fault(e, id); host.textContent = ''; host.appendChild(el('div', { class: 'sim-missing' }, NOT_HERE)); return null; }
  function leave(api) { live = live.filter(function (r) { return r !== api.rec; }); allApis = allApis.filter(function (x) { return x !== api; }); api.rec.off = true; }      /* not needed any more: it draws nothing */
  function mountInto(host, def, id, then) {      /* then: what is done with its controls before its first picture. Returns null for a drawing that failed */
    var api = makeApi(host), bad = null;
    allApis.push(api); building = api.rec;
    try { api.rec.once(function () { def(host, api); api.rec.kept.forEach(function (k) { k.first = k.value; }); if (then) then(api); }); } catch (e) { bad = e || 'failed'; }
    building = null; if (!bad) return api;
    leave(api); return lost(host, bad, id);
  }
  /* The controls of a figure that fills the box its screen gives it (Campus.stage, or a frame with ?fill). The picture comes
     first. On a wide box: the sliders in a row, the buttons under them, and one last line for the sentence with the numbers of
     this moment, which speaks once a hand has touched the figure. On a narrow box beside the reading: one line, the control that
     the text asks for (data-ctl on the figure, the name on it: a slider, or a choice or a button, and then the buttons stand in
     the line), else the first slider, or the buttons when there is no slider; a slider that the text moves takes its place. Beside
     a text, in a box of any size, a button opens the figure on the whole screen with everything it has. A drawing that is an
     exercise of its own, the sandbox of a mission, needs all of them at once (data-ctl="*"): there the line is that button alone,
     with its words on it. What the drawing simplifies waits behind a small button at the end of the last line. Where that sentence
     stands there is also the caption of the figure (dk-cap): which of the two is seen, and when, is in EMBED_CSS. On the whole
     screen of a computer all of it stands in a column beside the drawing (EMBED_CSS). */
  function deck(fig, api) {
    var c = fig.querySelector('.sim-controls'), stage = fig.querySelector('.sim-stage'); if (!c || !stage) return;
    var ctls = $$('.ctl', c), note = $$('.sim-note', c), say = $$('.sim-readout', c), row = el('div', { class: 'dk-row' }), slide = el('div', { class: 'dk-slide' }), cap = fig.querySelector('figcaption'), ask = fig.dataset.ctl, all = ask === '*', first = 0, line = null;
    function words() { return el('div', { class: 'dk-cap', html: cap.innerHTML }); }
    var rest = [].slice.call(c.children).filter(function (n) { return ctls.indexOf(n) < 0 && note.indexOf(n) < 0 && say.indexOf(n) < 0; });
    ctls.forEach(function (x) { slide.appendChild(x); });
    var names = ctls.length > 1 ? el('div', { class: 'dk-names', role: 'group', 'aria-label': 'מה משנים' }) : null;
    function named(x) { return (x.matches('.sim-btn') ? x : x.querySelector('.ctl-name') || x).textContent === ask; }
    /* which slider stands in the line beside the reading; -1: the buttons; null: what it began with */
    function pick(i) {
      if (i == null) i = first;
      var x = i < 0 ? row : slide, y = i < 0 ? slide : row; if (api) api.rec.at = i;
      if (line && !all && x.parentNode !== line) { c.insertBefore(y, i < 0 ? line : line.nextSibling); line.insertBefore(x, line.firstChild); x._back = true; }
      if (i < 0) return;
      ctls.forEach(function (x, k) { x.classList.toggle('on', k === i); }); if (names) [].forEach.call(names.children, function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
    }
    if (names) ctls.forEach(function (x, i) { var b = el('button', { type: 'button', class: 'dk-name' }, (x.querySelector('.ctl-name') || {}).textContent || ''); b.addEventListener('click', function () { pick(i); }); names.appendChild(b); });
    if (ctls.length === 3 || ctls.length > 4) slide.classList.add('three');      /* how many stand in a line where there is room for that (name_over in tools/build_hub_apollo.py) */
    if (ctls.length) { c.appendChild(slide); if (names) c.insertBefore(names, slide); pick(0); if (api) api.rec.pick = pick; }
    rest.forEach(function (n) { row.appendChild(n); });
    if (ask) { ctls.forEach(function (x, i) { if (named(x)) first = i; }); rest.forEach(function (n) { var h = named(n) ? n : $$('.sim-btn', n).filter(named)[0]; if (h) { first = -1; row.insertBefore(n, row.firstChild); row._want = h; if (h.matches('.sim-btn')) row._at = row._ask = h; } }); }      /* a button, a choice, or one button of a choice */
    var bar = el('div', { class: 'dk-bar' }), told = el('div', { class: 'dk-words' });
    if (rest.length) c.appendChild(row);
    if (cap) told.appendChild(words());
    say.forEach(function (n) { told.appendChild(n); });
    if (told.firstChild) bar.appendChild(told);
    if (note.length) {
      var box = el('div', { class: 'dk-note', hidden: '' }), i = el('button', { type: 'button', class: 'dk-i', 'aria-expanded': 'false', 'aria-label': 'על ההדגמה הזאת' }, 'i');
      if (cap) box.appendChild(words());
      note.forEach(function (n) { box.appendChild(n); });
      i.addEventListener('click', function () { box.hidden = !box.hidden; i.setAttribute('aria-expanded', String(!box.hidden)); });
      stage.appendChild(box); bar.appendChild(i);
    }
    if (bar.firstChild) c.appendChild(bar);
    fig.classList.add(ctls.length > 1 ? 'dk-many' : ctls.length ? 'dk-one' : rest.length ? 'dk-btns' : 'dk-none');
    if (all && ctls.length > 6) fig.classList.add('dk-wait');      /* a sandbox with so many sliders that under a small drawing they would leave nothing of it: they wait for the whole screen */
    if (ctls.length || rest.length) {
      var open = el('button', { type: 'button', class: all ? 'dk-open dk-all' : 'dk-open', 'aria-label': all ? null : 'לפתוח את ההדגמה על כל המסך' });
      open.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6"/></svg>' + (all ? '<span>לפתוח את ארגז החול</span>' : '');
      open.addEventListener('click', function (e) { if (fig._open) fig._open(!e.detail); });
      line = el('div', { class: all ? 'dk-line all' : 'dk-line' }); c.insertBefore(line, ctls.length ? slide : row); if (!all) line.appendChild(ctls.length ? slide : row); line.appendChild(open);
      if (ctls.length) pick(null);
      if (first < 0 && api && ctls.length) api.rec.led = function () { return $$('[aria-pressed=true]', row).map(function (b) { return b.textContent; }).join(); };      /* its buttons are what the text asks for: which of them are pressed */
    }
    if (say.length) fig._say = say[0];
  }
  function mountSim(fig) {
    if (fig._api || fig._tried) return fig._api;
    fig._tried = true;
    var id = fig.dataset.sim, def = simDefs[id] || glossDefs[id];       /* a glossary drawing can stand alone too (the glossary of the new screens) */
    if (!def) return lost(fig, 'it is not in its file', id);
    /* a figure that fills its box: when its controls stand in their places the picture knows its size */
    fig._api = simApis[id] = mountInto(fig, def, id, fig.classList.contains('fill') && function (api) { deck(fig, api); api.rec.fits.forEach(function (f) { f(); }); });
    return fig._api;
  }
  function watch(node, onShow) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) onShow(e.target); if (e.target._api) e.target._api.rec.visible = e.isIntersecting; }); }, { rootMargin: '250px' });
    io.observe(node);
  }
  /* A computer without a graphics card paints one picture of a three-dimensional scene for a tenth of a second, and meanwhile the page answers nobody. So after a
     picture that took long the page has as much time to itself: the scene moves in fewer pictures, and a finger, the wheel and a button go on working. */
  var rest = 0;
  function frame(ts) {
    requestAnimationFrame(frame);      /* first, so a drawing that fails does not stop the others */
    var t0 = performance.now(), took; if (t0 < rest) return;
    var dt = Math.min(0.05, (ts - lastTs) / 1000 || 0); lastTs = ts;
    if (!paused) clock += dt;
    live.forEach(function (r) {
      if (!r.visible) return;
      if (r.own) { if (!r.hold && (!paused || r.play)) { step(r, dt); if (r.ran) r.ran(dt); } }   /* a drawing whose time the learner holds (timeHold), or starts (plays) */
      else if (!paused) r.once(function () { r.loops.forEach(function (fn) { fn(dt, clock); }); });
    });
    took = performance.now() - t0; rest = took > 32 ? t0 + 2 * took : 0;
  }
  /* Runs the loops of one drawing d seconds on (or back, d < 0), in steps of at most 0.05 s as the frames do, and never back
     before its start, so its own time stays at 0 or more. */
  function step(r, d) {
    if (d < 0) d = Math.max(d, -r.T);
    var n = Math.ceil(Math.abs(d) / 0.05), s = n ? d / n : 0;
    r.once(function () { for (var i = 0; i < n; i++) { r.T += s; r.loops.forEach(function (fn) { fn(s, r.T); }); } });
  }
  /* A drawing of the glossary in a frame of the new screens (?gl=): its time is in the learner's hands (the user, 2026-12-21:
     "smaller, and interactive like the old version"). A drawing that moves gets a small pause button in a row under it
     (never on the picture: a label or the 2D/3D switch may stand in its corners), and a sideways drag on it runs its time
     on or back (to the right: on); once dragged it stays at that moment until play is pressed. A drawing that already turns
     or scrubs by dragging keeps its own drag and gets the button only, beside its own hint. When the screen asks for less
     motion the drawing starts still, and play starts it. */
  function timeHold(fig, api) {
    var r = api.rec, stage = fig.querySelector('.sim-stage'), c = stage && stage.querySelector('canvas');
    if (!c || !r.loops.length || r.own) return;
    r.own = true; r.T = 0; r.hold = paused; r.play = false;
    var b = el('button', { type: 'button', class: 'tm-pp' });
    function show() { var on = !r.hold && (!paused || r.play); b.textContent = on ? '❚❚' : '▶'; b.setAttribute('aria-label', on ? 'עצירת ההמחשה' : 'הפעלת ההמחשה'); b.setAttribute('aria-pressed', String(!on)); }
    b.addEventListener('click', function () { var on = !r.hold && (!paused || r.play); r.hold = on; r.play = !on; show(); });
    var bar = el('div', { class: 'tm-bar' }, [b]);
    [].forEach.call(stage.querySelectorAll('.orbit-hint, .scrub-hint'), function (h) { bar.appendChild(h); });
    stage.classList.add('tm-stage'); stage.appendChild(bar); show();
    if (/\b(orbit|scrub)-stage\b/.test(stage.className)) return;
    var x0 = 0;
    stage.classList.add('scrub-stage', 'scrub-x');
    bar.appendChild(el('div', { class: 'grab-hint scrub-hint', 'aria-hidden': 'true' }, '↔ גררו להרצת הזמן'));
    api.drag({ el: c }, {
      low: true, tap: false,
      start: function (x) { x0 = x; r.hold = true; show(); stage.classList.add('grab-held', 'scrub-used'); return true; },
      move: function (x) { step(r, (x - x0) * 0.04); x0 = x; },
      end: function () { stage.classList.remove('grab-held'); }
    });
  }

  /* ---------- navigation ---------- */
  function goTo(anchor) {
    var t = document.getElementById(anchor); if (!t) return;
    if (window.innerWidth <= 1180) { document.body.classList.remove('toc-open', 'gloss-open'); syncButtons(); }
    t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    t.classList.remove('flash'); void t.offsetWidth; t.classList.add('flash');
  }
  var tip;
  function showTip(target, html) {
    tip.innerHTML = html; tip.style.display = 'block';
    var r = target.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
    var x = Math.max(8, Math.min(window.innerWidth - tw - 8, r.left + r.width / 2 - tw / 2));
    var y = r.top - th - 10; if (y < 60) y = r.bottom + 10;
    tip.style.left = (x + window.scrollX) + 'px'; tip.style.top = (y + window.scrollY) + 'px';
  }
  function hideTip() { tip.style.display = 'none'; }
  function hover(node, html) {
    if (!HOVER) return;                                             // touch screens: a tap goes straight to the target, a tip would only cover it
    node.addEventListener('mouseenter', function () { showTip(node, typeof html === 'function' ? html() : html); });
    node.addEventListener('focus', function () { showTip(node, typeof html === 'function' ? html() : html); });
    node.addEventListener('mouseleave', hideTip); node.addEventListener('blur', hideTip);
  }

  /* ---------- chapter map ---------- */
  var mapNodes = [], lastAnchor = null;
  function buildMap() {
    var box = $('#map-tree'); if (!box || !DATA.map) return;
    function branch(items, lvl) {
      var ul = el('ul');
      (items || []).forEach(function (n) {
        var li = el('li', { class: 'lvl-' + lvl + (lvl > 1 ? ' closed' : '') }), kids = n.children && n.children.length;
        var tw = el('button', { class: 'tw', type: 'button', 'aria-label': 'פתח או סגור' }, kids ? (lvl > 1 ? '◂' : '▾') : '·');
        var a = el('a', { href: '#' + n.anchor }, n.title);
        a.addEventListener('click', function (e) { e.preventDefault(); goTo(n.anchor); });
        if (n.summary) hover(a, '<b>' + n.title + '</b><br>' + n.summary + '<span class="hint">לחיצה מקפיצה להסבר</span>');
        var row = el('div', { class: 'node' }, [tw, a]);
        li.appendChild(row);
        if (kids) { li.appendChild(branch(n.children, lvl + 1)); tw.addEventListener('click', function () { li.classList.toggle('closed'); tw.textContent = li.classList.contains('closed') ? '◂' : '▾'; }); }
        mapNodes.push({ anchor: n.anchor, row: row, li: li, id: n.id, title: n.title, leaf: !kids });
        ul.appendChild(li);
      });
      return ul;
    }
    box.appendChild(branch(DATA.map.children, 1));
    markDone();
    var ticking = false;
    window.addEventListener('scroll', function () { if (ticking) return; ticking = true; requestAnimationFrame(function () { ticking = false; spy(); }); }, { passive: true });
    spy();
  }
  function spy() {
    var best = null;
    mapNodes.forEach(function (n) { var t = document.getElementById(n.anchor); if (t && t.getBoundingClientRect().top < 140) best = n; n.row.classList.remove('current'); });
    if (best) best.row.classList.add('current');
    if (best && best.anchor !== lastAnchor) { lastAnchor = best.anchor; store.set('pos', { anchor: best.anchor, title: best.title, t: Date.now() }); cstore.set('last', { chapter: DATA.meta && DATA.meta.id, t: Date.now() }); }
    var h = document.documentElement, p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
    var bar = $('#progress'); if (bar) bar.style.width = (p * 100).toFixed(1) + '%';
  }
  function markDone() { var done = store.get('done', {}); mapNodes.forEach(function (n) { n.row.classList.toggle('done', !!done[n.id]); }); }

  /* ---------- glossary ---------- */
  var glFilter = 'all';
  function buildGlossary() {
    var list = $('#gl-list'); if (!list) return;
    (DATA.glossary || []).forEach(function (g) {
      var card = el('div', { class: 'gl-entry', id: 'gl-' + g.id, 'data-type': g.type || 'term' });
      card.appendChild(el('div', {}, [el('span', { class: 'gl-he' }, g.he), document.createTextNode(' '), el('span', { class: 'gl-en' }, g.en || '')]));
      card.appendChild(el('p', { html: g.long || g.short || '' }));
      if (g.formula) card.appendChild(el('div', { class: 'formula', html: g.formula }));
      if (g.symbols) card.appendChild(el('ul', { class: 'gl-syms' }, g.symbols.map(function (s) { return el('li', { html: s }); })));
      if (g.viz && glossDefs[g.viz]) {
        var v = el('div', { class: 'gl-viz' }); card.appendChild(v);
        watch(v, function (node) { if (node._tried) return; node._tried = true; node._api = mountInto(node, glossDefs[g.viz], g.viz); });
      }
      var links = el('div', { class: 'gl-links' });
      if (g.anchor) links.appendChild(el('a', { onclick: function () { goTo(g.anchor); } }, 'איפה זה מוסבר ←'));
      (g.related || []).forEach(function (r) { var o = glossById(r); if (o) links.appendChild(el('a', { onclick: function () { openGloss(r); } }, o.he)); });
      card.appendChild(links); list.appendChild(card);
    });
    $('#gl-search').addEventListener('input', filterGloss);
    $$('.gl-tools .chip').forEach(function (c) { c.addEventListener('click', function () { glFilter = c.dataset.f; $$('.gl-tools .chip').forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); }); filterGloss(); }); });
  }
  function glossById(id) { return (DATA.glossary || []).filter(function (g) { return g.id === id; })[0]; }
  function filterGloss() {
    var q = $('#gl-search').value.trim().toLowerCase();
    (DATA.glossary || []).forEach(function (g) {
      var card = document.getElementById('gl-' + g.id), text = (g.he + ' ' + (g.en || '') + ' ' + (g.short || '')).toLowerCase();
      var typeOk = glFilter === 'all' || (g.type || 'term') === glFilter;
      card.style.display = typeOk && (!q || text.indexOf(q) >= 0) ? '' : 'none';
    });
  }
  function openGloss(id) {
    var was = document.body.classList.contains('gloss-open'), F = window.Feel, sheet = isPhone() && F;
    /* a phone: a term tapped in the text brings the glossary up half-way, with that term on top, so the text stays in view;
       pull it up for the whole glossary, flick it down to put it away */
    if (sheet && !was) F.detent('medium');
    document.body.classList.add('gloss-open'); syncButtons();
    $('#gl-search').value = ''; glFilter = 'all'; $$('.gl-tools .chip').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.f === 'all')); }); filterGloss();
    var card = document.getElementById('gl-' + id); if (!card) return;
    $$('.gl-entry.hit').forEach(function (c) { c.classList.remove('hit'); });
    card.classList.add('hit');
    if (sheet) {
      var pn = $('#gloss'), top = card.offsetTop - (($('.panel-head', pn) || {}).offsetHeight || 0) - (($('.gl-tools', pn) || {}).offsetHeight || 0) - 10;
      if (was && pn.scrollTo) pn.scrollTo({ top: top, behavior: 'smooth' }); else pn.scrollTop = top;
    } else card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function wireTerms() {
    $$('.term[data-term]').forEach(function (t) {
      var g = glossById(t.dataset.term); if (!g) return;
      t.setAttribute('tabindex', '0'); t.setAttribute('role', 'button');
      hover(t, '<b>' + g.he + '</b>' + (g.en ? ' · <span dir="ltr">' + g.en + '</span>' : '') + '<br>' + (g.short || '') + '<span class="hint">לחיצה פותחת את המונח במילון, עם המחשה</span>');
      t.addEventListener('click', function () { hideTip(); openGloss(g.id); });
      t.addEventListener('keydown', function (e) { if (e.key === 'Enter') openGloss(g.id); });
    });
  }

  /* ---------- questions ---------- */
  function pickVariant(q) { if (q.variants && q.variants.length) { var all = [q].concat(q.variants), v = all[Math.floor(Math.random() * all.length)]; var o = {}; for (var k in q) o[k] = q[k]; for (k in v) o[k] = v[k]; return o; } return q; }
  /* the version the server chose for this attempt: 0 = the question itself, 1.. = its variants in file order */
  function formOf(q, v) { if (!v || !q.variants || !q.variants[v - 1]) return q; var o = {}, k, x = q.variants[v - 1]; for (k in q) o[k] = q[k]; for (k in x) o[k] = x[k]; return o; }
  /* mode 'instant': feedback right away (inline checks, topic quizzes, reviews). mode 'exam': only records the choice.
     done(correct, detail) fires once the learner has committed an answer.
     srv (server grading, docs/practice-exams.md): {v: the version served, check: answer -> Promise of the server's verdict}.
     The page then holds no answer keys: an answer is {choice: option index in file order} or {value: number}; in 'exam'
     mode it is kept on box._answer for the page to send, and box._restore(answer) puts a saved answer back. */
  function renderQuestion(id, mode, done, kicker, srv) {
    var base = typeof id === 'string' ? (DATA.questions || {})[id] : id;
    if (!base) return el('div', { class: 'q' }, 'שאלה חסרה: ' + id);
    var q = srv ? formOf(base, srv.v) : pickVariant(base), box = el('div', { class: 'q' + (q.type === 'predict' ? ' predict' : '') });
    box.appendChild(el('div', { class: 'q-kicker' }, kicker || (q.type === 'predict' ? 'נחש לפני שמנסים' : 'בדיקת הבנה')));
    box.appendChild(el('div', { class: 'q-prompt', html: q.prompt }));
    var fb = el('div', { class: 'q-fb', 'aria-live': 'polite' }), answered = false;
    function finish(correct, why) {
      answered = true;
      if (mode !== 'exam') {
        var back = (!correct && q.anchor && q.type !== 'predict') ? (q._href ? ' <a href="' + q._href + '#' + q.anchor + '">להסבר בפרק ←</a>' : ' <a href="#' + q.anchor + '" data-go="' + q.anchor + '">חזרה להסבר ←</a>') : '';
        var head = q.type === 'predict' ? '<span class="ok">עכשיו נסה בסימולציה.</span> ' : (correct ? '<span class="ok">נכון.</span> ' : '<span class="no">לא מדויק.</span> ');
        fb.innerHTML = head + (why || '') + (q.explanation ? ' ' + q.explanation : '') + back;
        var go = $('[data-go]', fb); if (go) go.addEventListener('click', function (e) { e.preventDefault(); goTo(go.dataset.go); });
        if (window.Feel && q.type !== 'predict' && q.type !== 'open') window.Feel.answer(box, correct);   // the moment of the answer: a tick, and the styles react
      }
      if (done) done(correct, q);
    }
    /* server grading: ask, then show the verdict exactly as a local check would. A failed request gives the answer back. */
    function ask(ans, undo, show) {
      fb.innerHTML = '<span class="q-wait">בודק…</span>';
      srv.check(ans).then(function (r) {
        if (r && r.exp != null) q.explanation = r.exp;
        show(r || {});
      }, function () {
        fb.innerHTML = '<span class="no">לא הצלחנו לבדוק את התשובה.</span> כדאי לבדוק את החיבור ולנסות שוב.';
        undo();
      });
    }
    if (q.type === 'numeric') {
      var inp = el('input', { type: 'number', step: 'any', dir: 'ltr', 'aria-label': 'תשובה מספרית' }), go = el('button', { class: 'btn', type: 'button' }, 'בדוק');
      box.appendChild(el('div', { class: 'q-row' }, [inp, document.createTextNode(q.unit || ''), go]));
      var check = function () {
        if (inp.value === '') { if (mode === 'exam' && srv) box._answer = box._value = undefined; return; }
        var x = +inp.value;
        if (srv && mode === 'exam') { box._answer = { value: x }; box._value = null; return; }
        if (srv) {
          inp.disabled = go.disabled = true;
          ask({ value: x }, function () { inp.disabled = go.disabled = false; }, function (r) {
            var k = r.key || {}; finish(!!r.correct, 'התשובה: ' + k.answer + ' ' + (k.unit || q.unit || '') + '.');
          });
          return;
        }
        var tol = q.tolerance != null ? q.tolerance : Math.abs(q.answer) * 0.05, ok = Math.abs(x - q.answer) <= tol;
        if (mode === 'exam') { box._value = ok; return; }
        inp.disabled = go.disabled = true; finish(ok, 'התשובה: ' + q.answer + ' ' + (q.unit || '') + '.');
      };
      go.addEventListener('click', check);
      if (mode === 'exam') { go.remove(); inp.addEventListener('input', check); }
      box._restore = function (a) { if (a && a.value != null) { inp.value = a.value; check(); } };
    } else if (q.type === 'open') {
      var ta = el('textarea', { rows: 3, placeholder: 'כתוב במילים שלך, ואז השווה לתשובה לדוגמה' }), show = el('button', { class: 'btn ghost', type: 'button' }, 'הצג תשובה לדוגמה');
      box.appendChild(ta); box.appendChild(el('div', { class: 'q-row', style: 'margin-top:8px' }, [show]));
      show.addEventListener('click', function () {
        show.disabled = true; fb.innerHTML = '<b>תשובה לדוגמה:</b> ' + q.model + (q.selfCheck && q.selfCheck.length ? '<ul class="self-check">' + q.selfCheck.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') + '<div class="q-row" style="margin-top:8px"><span>איך יצא לך?</span></div>';
        [['ידעתי', true, 'knew'], ['חלקית', false, 'partial'], ['לא ידעתי', false, 'no']].forEach(function (r) { fb.lastChild.appendChild(el('button', { class: 'sim-btn', type: 'button', onclick: function () { if (!answered) { answered = true; if (done) done(r[1], q, r[2]); fb.lastChild.innerHTML = 'נרשם: ' + r[0]; } } }, r[0])); });
      });
    } else {
      var opts = el('div', { class: 'q-opts' }), items = q.keepOrder ? q.options : shuffle(q.options);
      items.forEach(function (o) {
        var b = el('button', { class: 'q-opt', type: 'button', html: o.text });
        b._i = q.options.indexOf(o);                                /* the option's place in the file: what the server knows it by */
        b.addEventListener('click', function () {
          if (mode === 'exam') { $$('.q-opt', opts).forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); if (srv) { box._answer = { choice: b._i }; box._value = null; } else box._value = !!o.correct; return; }
          if (answered || box._busy) return;
          if (srv) {
            box._busy = true; $$('.q-opt', opts).forEach(function (x) { x.disabled = true; }); b.classList.add('sel');
            ask({ choice: b._i }, function () { box._busy = false; b.classList.remove('sel'); $$('.q-opt', opts).forEach(function (x) { x.disabled = false; }); }, function (r) {
              var right = r.key ? r.key.choice : -1;
              $$('.q-opt', opts).forEach(function (x) { if (x._i === right) x.classList.add('right'); });
              b.classList.remove('sel'); if (!r.correct) b.classList.add('wrong');
              finish(!!r.correct, r.why || '');
            });
            return;
          }
          $$('.q-opt', opts).forEach(function (x, i) { x.disabled = true; if (q.type !== 'predict' && items[i].correct) x.classList.add('right'); });
          if (q.type === 'predict') b.classList.add('sel'); else if (!o.correct) b.classList.add('wrong');
          finish(!!o.correct, o.why || '');
        });
        opts.appendChild(b);
      });
      box.appendChild(opts);
      box._restore = function (a) { $$('.q-opt', opts).forEach(function (x) { if (a && x._i === a.choice) x.click(); }); };
    }
    box.appendChild(fb); box._q = q;
    return box;
  }
  /* the text of the right answer, from what the server returned after an attempt (the page has no keys of its own) */
  function keyText(q, k) {
    if (!k) return '';
    if (q.type === 'numeric') return 'התשובה: ' + k.answer + ' ' + (k.unit || q.unit || '') + '. ';
    var o = (q.options || [])[k.choice]; return o ? 'התשובה: ' + o.text + '. ' : '';
  }
  /* server grading of this page (docs/practice-exams.md): the build writes it into the page data, per kind of test */
  function graded(kind, G) { G = G || (DATA.meta && DATA.meta.grading) || {}; return G[kind] === 'server' && !!window.CampusAuth; }
  function serverCall(fn, args) { return window.CampusAuth.rpc(fn, args); }
  /* a request that failed: one line in the box, and a button that tries again */
  function serverTrouble(box, e, again, label) {
    var m = String((e && e.message) || e || ''), signed = /not_signed_in|JWT|401|not_active/.test(m);
    box.appendChild(el('p', { class: 'q-fb' }, [el('span', { class: 'no' }, signed ? 'צריך להיכנס לחשבון כדי לענות.' : 'לא הצלחנו להגיע לשרת.'),
      document.createTextNode(signed ? ' המבחן נבדק בשרת, ולכן הוא פתוח רק למי שנכנס.' : ' כדאי לבדוק את החיבור ולנסות שוב.')]));
    if (again) box.appendChild(el('button', { class: 'btn', type: 'button', onclick: again }, label || 'לנסות שוב'));
  }
  function wireChecks() {
    var answered = store.get('checks', {});
    $$('.check[data-q]').forEach(function (slot) {
      var id = slot.dataset.q;
      slot.appendChild(renderQuestion(id, 'instant', function (ok, q, grade) { if (!answered[id] && q.type !== 'predict') bump(1, ok ? 10 : 5); answered[id] = 1; store.set('checks', answered); firstTry(id, q, ok, grade); unlock(id); }));
    });
    $$('figure.sim[data-locked-by]').forEach(function (f) { if (!answered[f.dataset.lockedBy]) f.classList.add('locked'); });
    function unlock(id) { $$('figure.sim[data-locked-by="' + id + '"]').forEach(function (f) { f.classList.remove('locked'); }); }
  }

  /* ---------- topic quiz ----------
     Quizzes and exams on the site are PRACTICE (decision of 2026-12-14): the result is worked out in the learner's own browser,
     so every screen calls it "מבחן תרגול" and "תוצאה", never "ציון", and says once that it is not an official course grade. */
  var PRACTICE_NOTE = 'לתרגול בלבד. התוצאה אינה ציון רשמי בקורס.';
  function practiceNote() { return el('p', { class: 'practice-note' }, PRACTICE_NOTE); }
  function wireQuizzes() {
    $$('.quiz[data-quiz]').forEach(function (box) {
      var id = box.dataset.quiz, z = (DATA.quizzes || {})[id]; if (!z) { box.textContent = 'מבחן תרגול חסר: ' + id; return; }
      var pass = z.pass || 0.8;
      function home() {
        var best = store.get('quiz:' + id, null); box.innerHTML = '';
        box.appendChild(el('h4', {}, z.title || 'מבחן תרגול'));
        box.appendChild(el('p', {}, z.questions.length + ' שאלות · עוברים מ-' + Math.round(pass * 100) + '% · אפשר לחזור כמה פעמים, השאלות מתחלפות' + (best != null ? ' · התוצאה הטובה שלך: ' + Math.round(best * 100) + '%' : '')));
        box.appendChild(el('button', { class: 'btn', type: 'button', onclick: run }, best != null ? 'נסה שוב' : 'התחל'));
        box.appendChild(practiceNote());
      }
      function run() {
        if (graded('topic_quiz')) return runServer();
        var order = shuffle(z.questions), i = 0, right = 0, wrong = [];
        function step() {
          box.innerHTML = ''; box.appendChild(el('h4', {}, (z.title || 'מבחן תרגול') + ' · שאלה ' + (i + 1) + ' מתוך ' + order.length));
          var next = el('button', { class: 'btn', type: 'button', disabled: '' }, i + 1 < order.length ? 'הבא' : 'סיום');
          box.appendChild(renderQuestion(order[i], 'instant', function (ok, q) { if (ok) right++; else wrong.push(q); next.disabled = false; }, 'שאלה ' + (i + 1)));
          next.addEventListener('click', function () { i++; if (i < order.length) step(); else end(); });
          box.appendChild(next);
        }
        function end() {
          var s = right / order.length, ok = s >= pass, best = store.get('quiz:' + id, 0);
          store.set('quiz:' + id, Math.max(best || 0, s)); bump(3, right * 10 + (ok ? 20 : 0)); history('quiz:' + id, { d: today(), s: s });
          if (ok && z.topic) { var d = store.get('done', {}); d[z.topic] = 1; store.set('done', d); markDone(); }
          box.innerHTML = ''; box.appendChild(el('h4', {}, z.title || 'מבחן תרגול'));
          box.appendChild(el('div', { class: 'score' }, Math.round(s * 100) + '% '));
          box.lastChild.appendChild(el('span', { class: 'badge ' + (ok ? 'pass' : 'fail') }, ok ? 'עברת' : 'עוד לא'));
          if (wrong.length) { box.appendChild(el('p', {}, 'כדאי לחזור אל:')); var ul = el('ul'); wrong.forEach(function (q) { var a = el('a', { href: '#' + q.anchor, html: q.prompt }); a.addEventListener('click', function (e) { e.preventDefault(); goTo(q.anchor); }); ul.appendChild(el('li', {}, a)); }); box.appendChild(ul); }
          box.appendChild(el('button', { class: 'btn ghost', type: 'button', onclick: run }, 'נסה שוב'));
          box.appendChild(practiceNote());
        }
        step();
      }
      /* the same quiz, checked by the server: it picks the questions and their versions, says right or wrong after each
         answer (the first answer counts), and computes the result. The browser keys are written as before, from the
         server's numbers, so the course page, the personal area and the commanders' system keep reading them. */
      function runServer() {
        box.innerHTML = ''; box.appendChild(el('h4', {}, z.title || 'מבחן תרגול')); box.appendChild(el('p', { class: 'q-wait' }, 'מכין את השאלות…'));
        serverCall('attempt_start', { p_assessment: DATA.meta.id + '/' + z.topic, p_restart: true }).then(function (A) {
          var order = A.items || [], i = 0, wrong = [];
          function step() {
            var it = order[i];
            box.innerHTML = ''; box.appendChild(el('h4', {}, (z.title || 'מבחן תרגול') + ' · שאלה ' + (i + 1) + ' מתוך ' + order.length));
            var next = el('button', { class: 'btn', type: 'button', disabled: '' }, i + 1 < order.length ? 'הבא' : 'סיום');
            box.appendChild(renderQuestion(it.q, 'instant', function (ok, q) { if (!ok) wrong.push(q); next.disabled = false; }, 'שאלה ' + (i + 1),
              { v: it.v, check: function (ans) { return serverCall('attempt_answer', { p_attempt: A.attempt, p_item: it.id, p_answer: ans }); } }));
            next.addEventListener('click', function () { i++; if (i < order.length) step(); else end(); });
            box.appendChild(next);
          }
          function end() {
            box.innerHTML = ''; box.appendChild(el('h4', {}, z.title || 'מבחן תרגול')); box.appendChild(el('p', { class: 'q-wait' }, 'מחשב את התוצאה…'));
            serverCall('attempt_submit', { p_attempt: A.attempt }).then(function (R) {
              var s = +R.score || 0, ok = !!R.passed, best = store.get('quiz:' + id, 0);
              store.set('quiz:' + id, Math.max(best || 0, s)); bump(3, (R.right || 0) * 10 + (ok ? 20 : 0)); history('quiz:' + id, { d: today(), s: s });
              if (ok && z.topic) { var d = store.get('done', {}); d[z.topic] = 1; store.set('done', d); markDone(); }
              box.innerHTML = ''; box.appendChild(el('h4', {}, z.title || 'מבחן תרגול'));
              box.appendChild(el('div', { class: 'score' }, Math.round(s * 100) + '% '));
              box.lastChild.appendChild(el('span', { class: 'badge ' + (ok ? 'pass' : 'fail') }, ok ? 'עברת' : 'עוד לא'));
              box.appendChild(el('p', { class: 'srv-note' }, 'התשובות נבדקו בשרת.'));
              if (wrong.length) { box.appendChild(el('p', {}, 'כדאי לחזור אל:')); var ul = el('ul'); wrong.forEach(function (q) { var a = el('a', { href: '#' + q.anchor, html: q.prompt }); a.addEventListener('click', function (e) { e.preventDefault(); goTo(q.anchor); }); ul.appendChild(el('li', {}, a)); }); box.appendChild(ul); }
              box.appendChild(el('button', { class: 'btn ghost', type: 'button', onclick: run }, 'נסה שוב'));
              box.appendChild(practiceNote());
            }, function (e) { box.innerHTML = ''; box.appendChild(el('h4', {}, z.title || 'מבחן תרגול')); serverTrouble(box, e, end, 'לחשב שוב את התוצאה'); });
          }
          if (!order.length) { box.innerHTML = ''; serverTrouble(box, 'no_items', home, 'חזרה'); return; }
          step();
        }, function (e) { box.innerHTML = ''; box.appendChild(el('h4', {}, z.title || 'מבחן תרגול')); serverTrouble(box, e, run); });
      }
      home();
    });
  }

  /* ---------- chapter practice exam: timed, sampled from a pool, feedback only at the end ---------- */
  function sample(pool, n) {
    var by = {}, out = [];
    shuffle(pool).forEach(function (id) { var t = ((DATA.questions[id] || {}).topic) || '_'; (by[t] = by[t] || []).push(id); });
    var keys = Object.keys(by);
    while (out.length < n && keys.some(function (k) { return by[k].length; })) keys.forEach(function (k) { if (out.length < n && by[k].length) out.push(by[k].pop()); });
    return shuffle(out);
  }
  function wireExam() {
    var box = $('.exam'); var X = DATA.exam; if (!box || !X) return;
    var pass = X.pass || 0.7;
    function home() {
      var last = store.get('exam', null); box.innerHTML = '';
      box.appendChild(el('h4', {}, X.title || 'מבחן תרגול מסכם'));
      box.appendChild(el('p', {}, Math.min(X.count, X.pool.length) + ' שאלות · ' + X.minutes + ' דקות · עוברים מ-' + Math.round(pass * 100) + '% · המשוב מוצג רק בסוף' + (last ? ' · התוצאה האחרונה שלך: ' + Math.round(last.score * 100) : '')));
      box.appendChild(el('button', { class: 'btn', type: 'button', onclick: run }, last ? 'מבחן תרגול נוסף (שאלות אחרות)' : 'התחל מבחן תרגול'));
      box.appendChild(practiceNote());
    }
    function run() {
      if (graded('unit_exam')) return runServer();
      var ids = sample(X.pool, X.count), left = X.minutes * 60, cards = [], over = false;
      box.innerHTML = ''; box.appendChild(el('h4', {}, X.title || 'מבחן תרגול מסכם'));
      var timer = el('div', { class: 'timer', 'aria-live': 'off' }); box.appendChild(timer);
      ids.forEach(function (id, i) { var c = renderQuestion(id, 'exam', null, 'שאלה ' + (i + 1)); cards.push(c); box.appendChild(c); });
      var send = el('button', { class: 'btn', type: 'button', onclick: finish }, 'הגש'); box.appendChild(send);
      function tick() { if (over) return; timer.textContent = 'זמן שנותר: ' + Math.floor(left / 60) + ':' + ('0' + (left % 60)).slice(-2); if (left-- <= 0) finish(); else setTimeout(tick, 1000); }
      tick();
      function finish() {
        if (over) return; over = true;
        var right = 0, topics = {}, wrong = [];
        cards.forEach(function (c) { var q = c._q, t = q.topic || '_'; topics[t] = topics[t] || [0, 0]; topics[t][1]++; if (c._value) { right++; topics[t][0]++; } else wrong.push(q); });
        var s = right / cards.length, ok = s >= pass;
        var prev = store.get('exam', null);
        store.set('exam', { score: s, day: today(), best: Math.max(s, (prev && prev.best) || 0), passed: ok || !!(prev && prev.passed) });
        bump(3, right * 10 + (ok ? 100 : 0)); history('exam', { d: today(), s: s, t: topics });
        if (ok && !store.get('rv', null)) store.set('rv', { start: today(), done: {}, first: {}, streak: 0, last: null });
        box.innerHTML = ''; box.appendChild(el('h4', {}, X.title || 'מבחן תרגול מסכם'));
        box.appendChild(el('div', { class: 'score' }, 'תוצאה: ' + Math.round(s * 100) + ' '));
        box.lastChild.appendChild(el('span', { class: 'badge ' + (ok ? 'pass' : 'fail') }, ok ? 'עברת' : 'עוד לא'));
        box.appendChild(practiceNote());
        var tb = el('table', { class: 'breakdown' }); tb.appendChild(el('tr', {}, [el('th', {}, 'נושא'), el('th', {}, 'נכון')]));
        Object.keys(topics).forEach(function (t) { tb.appendChild(el('tr', {}, [el('td', {}, topicTitle(t)), el('td', {}, topics[t][0] + ' מתוך ' + topics[t][1])])); });
        box.appendChild(tb);
        if (wrong.length) { box.appendChild(el('p', {}, 'שאלות לחזרה:')); wrong.forEach(function (q) { var d = el('div', { class: 'q' }); d.appendChild(el('div', { class: 'q-prompt', html: q.prompt })); d.appendChild(el('div', { class: 'q-fb', html: (q.explanation || '') + (q.anchor ? ' <a href="#' + q.anchor + '">חזרה להסבר ←</a>' : '') })); box.appendChild(d); }); }
        if (ok) box.appendChild(el('p', {}, 'הרעיונות של הפרק נכנסו לחזרות היומיות. הראשונה שלהם בעוד ' + ((DATA.review && DATA.review.schedule[0]) || 3) + ' ימים, במפגש היומי בדף התרגול.'));
        box.appendChild(el('button', { class: 'btn ghost', type: 'button', onclick: home }, 'סגור'));
      }
    }
    /* the same exam, checked by the server: it picks the questions, keeps the clock (a reload continues the same
       attempt), saves the answers as they are given, and computes the result. Feedback comes back only at the end. */
    function runServer() {
      box.innerHTML = ''; box.appendChild(el('h4', {}, X.title || 'מבחן תרגול מסכם')); box.appendChild(el('p', { class: 'q-wait' }, 'מכין את המבחן…'));
      serverCall('attempt_start', { p_assessment: DATA.meta.id }).then(function (A) {
        var cards = [], over = false, left = A.seconds_left != null ? A.seconds_left : X.minutes * 60, dirty = false, saving = null;
        box.innerHTML = ''; box.appendChild(el('h4', {}, X.title || 'מבחן תרגול מסכם'));
        if (A.resumed) box.appendChild(el('p', { class: 'srv-note' }, 'ממשיכים את המבחן שהתחלת: אותן שאלות, והתשובות שכבר נשמרו.'));
        var timer = el('div', { class: 'timer', 'aria-live': 'off' }); box.appendChild(timer);
        (A.items || []).forEach(function (it, i) {
          var c = renderQuestion(it.q, 'exam', null, 'שאלה ' + (i + 1), { v: it.v }); c._it = it; cards.push(c); box.appendChild(c);
          if (A.answers && A.answers[it.id] && c._restore) c._restore(A.answers[it.id]);
        });
        dirty = false;
        box.addEventListener('click', function () { dirty = true; }); box.addEventListener('input', function () { dirty = true; });
        var warn = el('p', { class: 'exam-warn', 'aria-live': 'polite' }), send = el('button', { class: 'btn', type: 'button', onclick: finish }, 'הגש');
        box.appendChild(warn); box.appendChild(send);
        function answers() { var o = {}; cards.forEach(function (c) { if (c._answer) o[c._it.id] = c._answer; }); return o; }
        function save() { if (over || !dirty || saving) return; dirty = false; saving = serverCall('attempt_save', { p_attempt: A.attempt, p_answers: answers() }).then(function () { saving = null; }, function () { saving = null; dirty = true; }); }
        var saver = setInterval(save, 15000);
        var sending = false;
        function tick() { if (over) return; timer.textContent = 'זמן שנותר: ' + Math.floor(Math.max(left, 0) / 60) + ':' + ('0' + (Math.max(left, 0) % 60)).slice(-2); if (left-- <= 0) finish(); else setTimeout(tick, 1000); }
        tick();
        function finish() {
          if (over || sending) return; sending = true;
          send.disabled = true; warn.textContent = 'מגיש ובודק…';
          serverCall('attempt_submit', { p_attempt: A.attempt, p_answers: answers() }).then(function (R) { over = true; clearInterval(saver); show(R); }, function () {
            sending = false; send.disabled = false;
            warn.textContent = 'לא הצלחנו להגיש. התשובות שנשמרו לא אבדו: כדאי לבדוק את החיבור וללחוץ שוב על "הגש".';
          });
        }
        function show(R) {
          var s = +R.score || 0, ok = !!R.passed, topics = {}, prev = store.get('exam', null);
          Object.keys(R.breakdown || {}).forEach(function (k) { topics[k.split('/').pop()] = R.breakdown[k]; });
          store.set('exam', { score: s, day: today(), best: Math.max(s, (prev && prev.best) || 0), passed: ok || !!(prev && prev.passed) });
          bump(3, (R.right || 0) * 10 + (ok ? 100 : 0)); history('exam', { d: today(), s: s, t: topics });
          if (ok && !store.get('rv', null)) store.set('rv', { start: today(), done: {}, first: {}, streak: 0, last: null });
          box.innerHTML = ''; box.appendChild(el('h4', {}, X.title || 'מבחן תרגול מסכם'));
          box.appendChild(el('div', { class: 'score' }, 'תוצאה: ' + Math.round(s * 100) + ' '));
          box.lastChild.appendChild(el('span', { class: 'badge ' + (ok ? 'pass' : 'fail') }, ok ? 'עברת' : 'עוד לא'));
          box.appendChild(el('p', { class: 'srv-note' }, (R.right || 0) + ' תשובות נכונות מתוך ' + (R.total || 0) + '. התשובות נבדקו בשרת' + (R.late ? ', ונספרו רק אלה שנשמרו עד סוף הזמן.' : '.')));
          box.appendChild(practiceNote());
          var tb = el('table', { class: 'breakdown' }); tb.appendChild(el('tr', {}, [el('th', {}, 'נושא'), el('th', {}, 'נכון')]));
          Object.keys(topics).forEach(function (t) { tb.appendChild(el('tr', {}, [el('td', {}, topicTitle(t)), el('td', {}, topics[t][0] + ' מתוך ' + topics[t][1])])); });
          box.appendChild(tb);
          var wrong = (R.items || []).filter(function (x) { return !x.correct; });
          if (wrong.length) {
            box.appendChild(el('p', {}, 'שאלות לחזרה:'));
            wrong.forEach(function (x) {
              var q = formOf(DATA.questions[x.q] || {}, x.v), d = el('div', { class: 'q' });
              if (!x.answered) d.appendChild(el('div', { class: 'q-kicker' }, 'לא נענתה'));
              d.appendChild(el('div', { class: 'q-prompt', html: q.prompt || '' }));
              d.appendChild(el('div', { class: 'q-fb', html: keyText(q, x.key) + (x.exp || '') + (q.anchor ? ' <a href="#' + q.anchor + '">חזרה להסבר ←</a>' : '') }));
              box.appendChild(d);
            });
          }
          if (ok) box.appendChild(el('p', {}, 'הרעיונות של הפרק נכנסו לחזרות היומיות. הראשונה שלהם בעוד ' + ((DATA.review && DATA.review.schedule[0]) || 3) + ' ימים, במפגש היומי בדף התרגול.'));
          box.appendChild(el('button', { class: 'btn ghost', type: 'button', onclick: home }, 'סגור'));
        }
      }, function (e) { box.innerHTML = ''; box.appendChild(el('h4', {}, X.title || 'מבחן תרגול מסכם')); serverTrouble(box, e, run); });
    }
    home();
  }
  function topicTitle(id) { var n = ((DATA.map && DATA.map.children) || []).filter(function (c) { return c.id === id; })[0]; return n ? n.title : id; }

  /* ---------- spaced review (demo of the retention design; the platform owns the real scheduler) ---------- */
  function today() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000) + cstore.get('dayOffset', 0); }
  function openReview() { location.href = '../practice/index.html'; }   /* the daily review lives on the course's practice page (campus/practice.js) */

  /* ---------- videos ---------- */
  /* A video has one source (src) or several language versions (versions: [{lang, label, note, src, poster, captions}]).
     The learner's language is remembered for the whole course (same key as the course page) and applies to every player. */
  function wireVideos() {
    var VKEY = 'campus:course:' + ((DATA.meta && DATA.meta.course_id) || 'course') + ':videoLang', players = [];
    $$('.video[data-video]').forEach(function (box) {
      var v = (DATA.videos || {})[box.dataset.video] || {};
      var vs = v.versions || (v.src ? [{ src: v.src, poster: v.poster, captions: v.captions }] : []);
      box.appendChild(el('h4', {}, (v.title || 'סרטון') + (v.minutes ? ' · ' + v.minutes + ' דק׳' : '')));
      if (!vs.length) { box.appendChild(el('div', { class: 'ph', html: '<b>כאן יופיע הסרטון</b>' + (v.outline ? v.outline + ' ' : '') + 'ההפקה ממתינה לאישור.' })); return; }
      var want = rawGet(VKEY, null), cur = vs[0];
      vs.forEach(function (x) { if (x.lang && x.lang === want) cur = x; });
      /* A chapter has up to eight videos. With a poster on screen there is nothing to fetch until the learner presses play:
         preload="metadata" made the browser open every file as the page loaded. */
      var vid = el('video', { controls: '', preload: cur.poster ? 'none' : 'metadata', poster: cur.poster || null, playsinline: '', 'webkit-playsinline': '' });
      var src = el('source', { src: cur.src, type: 'video/mp4' }); vid.appendChild(src);
      function track(x) {
        $$('track', vid).forEach(function (t) { vid.removeChild(t); });
        if (x.captions) vid.appendChild(el('track', { kind: 'captions', srclang: 'he', label: 'עברית', src: x.captions, default: '' }));
      }
      track(cur);
      if (vs.length > 1) {
        var seg = el('div', { class: 'vlang', role: 'group', 'aria-label': 'שפת הסרטון' }), note = el('small', { class: 'vnote' }, cur.note || '');
        var show = function (lang) {
          var x = vs.filter(function (y) { return y.lang === lang; })[0];
          if (!x || x === cur) return;
          cur = x;
          Array.prototype.forEach.call(seg.children, function (b, i) { b.setAttribute('aria-pressed', vs[i] === cur ? 'true' : 'false'); });
          vid.pause(); if (x.poster) vid.setAttribute('poster', x.poster); else vid.removeAttribute('poster');
          src.setAttribute('src', x.src); track(x); vid.load(); note.textContent = x.note || '';
        };
        players.push(show);
        vs.forEach(function (x) {
          seg.appendChild(el('button', { type: 'button', lang: x.lang || null, 'aria-pressed': x === cur ? 'true' : 'false', onclick: function () {
            if (x === cur) return;
            rawSet(VKEY, x.lang); players.forEach(function (f) { f(x.lang); });
          } }, x.label || x.lang));
        });
        box.appendChild(el('div', { class: 'vbar' }, [seg, note]));
      }
      box.appendChild(vid);
      watchVideo(vid, box.dataset.video);
    });
  }

  /* ---------- learner tracking (read by the progress page, campus/me.js) ----------
     All of it stays in this browser, under keys the backend sync will mirror as they are:
       campus:course:<course>:time  {days: {day: seconds}, by: {chapter id | 'review' | exam id: seconds}}
                                    active time only: the tab is visible and the learner did something in the last 2 minutes, or a video plays
       campus:<chapter>:read        {sub-topic anchor: 0..1}  share of the reading time the sub-topic needs
                                    (half of its words at 200 words a minute, between 20 seconds and 4 minutes) spent with it in the middle of the screen
       campus:<chapter>:vid         {video id: 0..1}          furthest point watched
       campus:<chapter>:first       {question id: 1 | 0.5 | 0} the first answer ever given to an inline check (0.5 = "partly" on an open item)
       campus:<chapter>:hist        {'quiz:<id>' | 'exam': [{d: day, s: 0..1, t?: {topic: [right, of]}}]}  last 12 attempts, newest last */
  var study = { bucket: null, last: Date.now(), timer: null, read: null };
  function poke() { study.last = Date.now(); }
  function playing() { return $$('video').some(function (v) { return !v.paused && !v.ended && v.readyState > 2; }); }
  function studying() { return document.visibilityState !== 'hidden' && (Date.now() - study.last < 120000 || playing()); }
  function setStudy(bucket) {                                       /* pages call this: chapter id while reading, 'review' in a session, null to stop */
    study.bucket = bucket || null;
    if (study.timer) return;
    ['pointerdown', 'pointermove', 'keydown', 'scroll', 'wheel', 'touchstart', 'input'].forEach(function (e) { window.addEventListener(e, poke, { passive: true }); });
    study.timer = setInterval(studyTick, 5000);
  }
  function studyTick() {
    if (!study.bucket || !studying()) return;
    var t = rawGet(ckey('time'), null) || { days: {}, by: {} }, d = today();
    t.days = t.days || {}; t.by = t.by || {};
    t.days[d] = (t.days[d] || 0) + 5; t.by[study.bucket] = (t.by[study.bucket] || 0) + 5;
    rawSet(ckey('time'), t);
    if (study.read) readTick();
  }
  function readSetup() {                                            /* chapter pages: the leaves of the chapter map are the units of reading */
    var leaves = mapNodes.filter(function (n) { return n.leaf && document.getElementById(n.anchor); });
    if (!leaves.length) return;
    var saved = store.get('read', {}) || {};
    leaves.forEach(function (n) {
      var head = document.getElementById(n.anchor), words = 0, x = head.nextElementSibling;
      while (x && !(x.id && mapNodes.some(function (m) { return m.anchor === x.id; }))) { words += (x.textContent.match(/\S+/g) || []).length; x = x.nextElementSibling; }
      n.need = Math.max(20, Math.min(240, words / 200 * 60 * 0.5));
      n.secs = (saved[n.anchor] || 0) * n.need;
    });
    study.read = leaves;
  }
  function readTick() {
    var vh = window.innerHeight || 800, changed = false, saved = null;
    study.read.forEach(function (n, i) {
      if (n.secs >= n.need) return;
      var head = document.getElementById(n.anchor), top = head.getBoundingClientRect().top, sec = head.closest('section');
      var nx = mapNodes[mapNodes.indexOf(n) + 1], nxEl = nx && document.getElementById(nx.anchor);
      var bottom = sec ? sec.getBoundingClientRect().bottom : top + vh;
      if (nxEl && (!sec || sec.contains(nxEl))) bottom = Math.min(bottom, nxEl.getBoundingClientRect().top);
      if (top > vh * 0.75 || bottom < vh * 0.25) return;            /* not in the middle band of the screen */
      n.secs += 5; changed = true;
      saved = saved || store.get('read', {}) || {};
      saved[n.anchor] = Math.min(1, Math.round(n.secs / n.need * 100) / 100);
    });
    if (changed) store.set('read', saved);
  }
  function watchVideo(vid, id) {
    if (!id) return;
    var best = (store.get('vid', {}) || {})[id] || 0;
    function note(force) {
      if (!vid.duration || !isFinite(vid.duration)) return;
      var f = Math.min(1, vid.currentTime / vid.duration); if (vid.ended || f > 0.97) f = 1;
      if (f < best + 0.05 && !(force && f > best)) return;
      best = f; var all = store.get('vid', {}) || {}; all[id] = Math.round(f * 100) / 100; store.set('vid', all);
    }
    vid.addEventListener('timeupdate', function () { note(false); });
    vid.addEventListener('pause', function () { note(true); });
    vid.addEventListener('ended', function () { note(true); });
  }
  function firstTry(id, q, ok, grade) {
    if (q.type === 'predict') return;
    var f = store.get('first', {}) || {}; if (id in f) return;
    f[id] = grade === 'partial' ? 0.5 : ok ? 1 : 0; store.set('first', f);
  }
  function history(key, entry) {
    var h = store.get('hist', {}) || {}, list = h[key] || [];
    list.push(entry); if (list.length > 12) list = list.slice(-12);
    h[key] = list; store.set('hist', h);
  }

  /* ---------- top bar ---------- */
  function syncButtons() {
    var b = document.body.classList, t = $('#btn-toc'), tm = $('#btn-toc-m'), g = $('#btn-gloss');
    if (t) t.setAttribute('aria-expanded', String(b.contains('toc-open')));
    if (tm) { tm.setAttribute('aria-expanded', String(b.contains('toc-open'))); tm.setAttribute('aria-pressed', String(b.contains('toc-open'))); }
    if (g) g.setAttribute('aria-pressed', String(b.contains('gloss-open')));
  }
  /* The table of contents belongs to the chapter, so it has no top-bar button: it opens from its own tab (beside the text on
     wide screens, bottom corner on phones) and closes from its own x. On wide screens it starts open unless the learner closed it. */
  var TOCKEY = 'campus:toc';
  function setPanel(cls, on) {
    var b = document.body.classList;
    if (on && window.innerWidth <= 1180) b.remove(cls === 'toc-open' ? 'gloss-open' : 'toc-open'); // narrow screens: the two drawers overlap
    b.toggle(cls, on);
    if (cls === 'toc-open' && window.innerWidth > 1180) rawSet(TOCKEY, on ? 1 : 0);
    syncButtons();
  }
  /* Phones: the table of contents and the glossary are sheets that come up from the bottom of the screen (engine/mobile.css,
     engine/feel.js). They open from the tab bar, and close from their x, from a tap on the dimmed page behind them, from Esc,
     or by dragging or flicking the sheet down. The row of the place being read is brought into view when the contents open. */
  function showCurrent() {
    var cur = $('#map-tree .node.current'); if (!cur || !isPhone()) return;
    for (var li = cur.parentNode; li && li.id !== 'map-tree'; li = li.parentNode) {
      if (li.classList && li.classList.contains('closed')) { li.classList.toggle('closed', false); var tw = $('.tw', li); if (tw) tw.textContent = '▾'; }
    }
    cur.scrollIntoView({ block: 'center' });
  }
  function wireBar() {
    if (window.innerWidth > 1180) { document.body.classList.add('gloss-open'); if (rawGet(TOCKEY, 1)) document.body.classList.add('toc-open'); }
    $('#btn-toc').addEventListener('click', function () { setPanel('toc-open', true); var f = $('#map-tree .node.current a') || $('#map-tree a'); if (f && window.innerWidth <= 1180) f.focus({ preventScroll: true }); });
    $('#toc-close').addEventListener('click', function () { setPanel('toc-open', false); var b = isPhone() ? $('#btn-toc-m') : $('#btn-toc'); if (b) b.focus({ preventScroll: true }); });
    $('#btn-gloss').addEventListener('click', function () { setPanel('gloss-open', !document.body.classList.contains('gloss-open')); });
    var tm = $('#btn-toc-m'), gx = $('#gloss-close'), scrim = $('#sheet-scrim');
    if (tm) tm.addEventListener('click', function () { var open = !document.body.classList.contains('toc-open'); setPanel('toc-open', open); if (open) showCurrent(); });
    if (gx) gx.addEventListener('click', function () { setPanel('gloss-open', false); $('#btn-gloss').focus({ preventScroll: true }); });
    if (scrim) scrim.addEventListener('click', function () { setPanel('toc-open', false); setPanel('gloss-open', false); });
    /* phones: both panels are sheets the finger can drag, throw and catch (engine/feel.js); the glossary also rests half-way */
    if (window.Feel) $$('.panel').forEach(function (pn) {
      var toc = pn.classList.contains('panel-toc'), cls = toc ? 'toc-open' : 'gloss-open';
      window.Feel.sheet(pn, { cls: cls, scrim: scrim, medium: !toc, set: function (on) { setPanel(cls, on); } });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || window.innerWidth > 1180 || $('#modal').classList.contains('open')) return;
      if (document.body.classList.contains('toc-open')) setPanel('toc-open', false);
      else if (isPhone() && document.body.classList.contains('gloss-open')) setPanel('gloss-open', false);
    });
    $('#btn-review').addEventListener('click', openReview);
    var pb = $('#btn-pause');
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) paused = true;
    function label() { pb.textContent = paused ? 'הפעל אנימציות' : 'השהה אנימציות'; pb.setAttribute('aria-pressed', String(paused)); }
    pb.addEventListener('click', function () { paused = !paused; label(); }); label();
    $('#modal').addEventListener('click', function (e) { if (e.target.id === 'modal') e.target.classList.remove('open'); });
    syncButtons();
  }

  // simulations always draw on the night sky (they keep the dark tokens in light mode too), so read the colours from a dark-scoped probe
  function readColors() {
    var probe = el('div', { class: 'theme-dark', hidden: '' }); document.body.appendChild(probe);
    var pcs = getComputedStyle(probe);
    ['bg', 'bg2', 'panel', 'line', 'text', 'muted', 'a', 'b', 'c', 'd', 'e', 'you', 'ok', 'bad', 'accent'].forEach(function (n) { colors[n] = pcs.getPropertyValue('--' + n).trim(); });
    probe.remove();
  }
  /* One simulation on a page of its own: the Space Campus shows each simulation of the course in a frame inside its own reading
     (tools/build_hub_apollo.py). fig = <figure class="sim" data-sim="id">. Returns { set(state) }, the same thing a sim-set link does. */
  function embed(fig) {
    readColors(); tip = $('#tip');
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) paused = true;
    var gl = document.documentElement.classList.contains('gl');
    watch(fig, function (f) { var a = mountSim(f); if (a && gl && glossDefs[f.dataset.sim]) timeHold(f, a); });
    requestAnimationFrame(frame);
    fontsThenRedraw();
    return { set: function (s, ms) { var api = mountSim(fig); if (api) { try { if (ms) api.glide(s, ms); else api.setState(s); } catch (e) { console.error('bad state for simulation', e); } } } };
  }
  /* The Earth of the figures as a photograph: NASA's Blue Marble with its clouds. The stage of a lesson turns it on (photos);
     everywhere else, the videos too, a figure keeps the disc that it draws by itself. Every figure asks first, in its own
     earth function: Campus.earth(ctx, cx, cy, R, view) draws the ball and answers true, or answers false. view: { lat0, lon0 } in
     degrees, the point of the Earth that faces the viewer; without it, the side with Israel. Campus.earthMap does the same for
     the whole world as a flat map. The light is even, with no day and night: a figure about the Sun draws its own shadow. */
  var GLOBE = null, from = '', sent = false;
  function sheet(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  /* The place of a figure has a margin on both its sides, so nothing in it ends at a side of the screen. The page around it says so (place() of the stage), and
     on a card of the glossary it is always so */
  function free() { var c = document.documentElement.classList; return c.contains('free') || c.contains('gl'); }
  /* What goes from x0 to x1 on the sheet cv of a figure, in CSS pixels: does it end at the left, at the right side of the screen? A picture has round corners, and
     only there they are square (EMBED_JS in tools/build_hub_apollo.py) */
  function atSides(cv, x0, x1) {
    if (free()) return [false, false]; var x = 0, e = cv; for (; e; e = e.offsetParent) x += e.offsetLeft;
    return [x + x0 < 1, x + x1 > window.innerWidth - 1];
  }
  /* a drawing says that what stands in this box is one view, though it is drawn piece by piece: the ground under a clear sky, a field of pixels. EMBED_JS puts
     its own in the place of this one, which cuts the corners of the view, and answers whether it does */
  function scene(ctx, x, y, w, h) { return false; }
  /* a number as the drawings write it, with d digits after the point: 35,786.5. One writer for every number of digits is kept: a drawing that moves writes many
     numbers in every frame, and to make a writer costs far more than to use it */
  var WRITERS = {};
  function number(n, d) { d = d || 0; return (WRITERS[d] || (WRITERS[d] = new Intl.NumberFormat('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }))).format(n); }
  /* ask(no): asks for a file once, and calls no() when it did not come: the line fell, or the sign-in had just run out. Then it is asked for again after
     2, 6 and 20 seconds, and always when the line is back */
  var LATE = [];
  function insist(ask) {
    var n = 0, t;
    function go() {
      var i = LATE.indexOf(go); if (i >= 0) LATE.splice(i, 1); clearTimeout(t);
      ask(function () { if (LATE.indexOf(go) < 0) LATE.push(go); clearTimeout(t); if (n < 3) t = setTimeout(go, [2, 6, 20][n++] * 1000); });
    }
    go();
  }
  window.addEventListener('online', function () { LATE.slice().forEach(function (go) { go(); }); });
  /* The drawings that wait for a file. list is kept by whoever fetches it (such as S.shot in 00-scene.js), and wait is called whenever a drawing would show it and it is not here yet. When it is here (here),
     each of them is painted once more, also when nothing in it moves, and without having asked for that; fn is what it asks to do besides. A drawing that moves asks again with every picture:
     only what the last one asked for counts, and all of it is done before one new picture, not before a picture for every ask */
  var pics = 0;
  function wait(list, fn) {
    var r = whose, w = list.filter(function (o) { return o.r === r; })[0], f; if (!w) list.push(w = { r: r, f: [], last: [], no: 0 });
    if (r && r.pic && w.no !== r.pic) { w.no = r.pic; w.last = []; } f = r && r.pic ? w.last : w.f; if (fn && f.indexOf(fn) < 0) f.push(fn);
  }
  function here(list) {
    list.splice(0).forEach(function (w) {
      function all() { w.f.concat(w.last).forEach(function (f) { f(); }); if (w.r) w.r.soon(); }
      if (w.r) w.r.once(all); else all();
    });
  }
  /* A large picture is opened away from the work of the page, where the browser can do that: on a weak phone it would hold the screen */
  function picture(src, fn) {
    insist(function (no) {
      function plain() { var im = new Image(); im.onload = function () { fn(im); }; im.onerror = no; im.src = src; }
      if (!window.fetch || !window.createImageBitmap) { plain(); return; }
      fetch(src).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { return createImageBitmap(b); }).then(fn, plain);
    });
  }
  /* A file of numbers, such as the points of a body in three dimensions (S.model in 00-scene.js): fn gets its bytes */
  function bytes(src, fn) {
    insist(function (no) {
      var q = new XMLHttpRequest();
      q.open('GET', src); q.responseType = 'arraybuffer'; q.onload = function () { if (q.status === 200 && q.response) fn(q.response); else no(); }; q.onerror = no; q.send();
    });
  }
  /* dir: the folder of the two photographs. They are sent for when a figure first draws the Earth: most chapters have few of those, or none */
  function photos(dir) { from = dir; }
  function send() {
    var G = { levels: [], discs: [], tables: [], balls: [] };
    function got(name) {
      return function (im) { G[name] = im; if (!G.day || !G.cloud) return; GLOBE = G; allApis.forEach(function (q) { try { q.redraw(); } catch (e) {} }); };
    }
    if (sent || !from) return; sent = true;
    picture(from + 'day-m.webp', got('day')); picture(from + 'cloud.webp', got('cloud'));
  }
  /* The photograph for a ball of D pixels: smaller copies, so that a small ball stays quiet, each made when it is first needed */
  function level(D) {
    var w = 256, L = GLOBE.levels, i, c, x; while (w < 2048 && w < D * 2.4) w *= 2;
    for (i = 0; i < L.length; i++) if (L[i].w === w) return L[i];
    c = sheet(w, w / 2); x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high';
    x.drawImage(GLOBE.day, 0, 0, w, w / 2); x.globalCompositeOperation = 'screen'; x.globalAlpha = 0.82; x.drawImage(GLOBE.cloud, 0, 0, w, w / 2);
    L.push({ w: w, d: new Uint32Array(x.getImageData(0, 0, w, w / 2).data.buffer) }); return L[L.length - 1];
  }
  function flatMap() {
    var W = 2048, H = 1024, m = GLOBE.map, y, ice; if (m) return m;
    m = GLOBE.map = sheet(W, H); y = m.getContext('2d');
    y.drawImage(GLOBE.day, 0, 0, W, H); y.fillStyle = 'rgba(4,8,20,.46)'; y.fillRect(0, 0, W, H);
    ice = y.createLinearGradient(0, H * 0.8, 0, H * 0.88); ice.addColorStop(0, 'rgba(6,14,36,0)'); ice.addColorStop(1, 'rgba(6,14,36,.62)');      /* the white of Antarctica would hide the lines and the words on the map */
    y.fillStyle = ice; y.fillRect(0, H * 0.8, W, H * 0.2);
    m.ground = 'map'; return m;
  }
  /* A ball of D pixels as the eye sees it, however it is turned. The left half is the mirror of the right one, so only the right is worked out:
     half, how many pixels there are in each row, and for each of them li, its light, and air, what the edge of the ball adds to it (one number for the
     four bytes of a pixel) */
  function disc(D) {
    var T = GLOBE.discs, i; for (i = 0; i < T.length; i++) if (T[i].D === D) return T[i];
    var r = D / 2 - 1, half = new Int32Array(D), li = new Uint16Array(D * D / 2), air = new Int32Array(D * D / 2), n = 0, py, k, x, y, d, Z, far, hz;
    for (py = 0; py < D; py++) {
      for (y = D / 2 - py - 0.5, k = 0; k < D / 2; k++, n++) {
        x = k + 0.5; d = Math.sqrt(x * x + y * y) / r; if (d > 1 + 0.5 / r) break;
        Z = Math.sqrt(1 - Math.min(0.999, d * d)); far = (1 - Z) * (1 - Z) * (1 - Z); hz = Math.round(256 * 0.42 * far);
        li[n] = Math.round(256 * (0.5 + 0.42 * Math.sqrt(Z)) * (1 - 0.5 * far));
        air[n] = Math.round(255 * Math.max(0, Math.min(1, (1 - d) * r + 0.5))) << 24 | (238 * hz >> 8) << 16 | (172 * hz >> 8) << 8 | 120 * hz >> 8;
      }
      half[py] = k;
    }
    T.push({ D: D, r: r, n: n, half: half, li: li, air: air }); if (T.length > 4) T.shift();
    return T[T.length - 1];
  }
  /* The same ball tilted to lat0: for every pixel of the right half its row in the picture, and how far it is from the middle, in 256ths of a pixel.
     The two angles come from polynomials (Abramowitz and Stegun, 4.4.46 and 4.4.49), right to a ten-millionth: with Math.asin and Math.atan2 a globe
     that is tilted by hand waits three times longer for every picture, and a weak phone shows it */
  function ballTable(D, lat0) {
    var T = GLOBE.tables, i; for (i = 0; i < T.length; i++) if (T[i].D === D && T[i].lat0 === lat0) return T[i];
    var B = disc(D), L = level(D), W = L.w, H = W / 2, row = new Int32Array(B.n), lon = new Int32Array(B.n), n = 0, py, k, e, x, y, X, Y, Z, q, a, v, z, t, u;
    var one = 1 / B.r, s0 = Math.sin(lat0 * Math.PI / 180), c0 = Math.cos(lat0 * Math.PI / 180), rows = H / Math.PI, cols = W * 128 / Math.PI;
    for (py = 0; py < D; py++) for (y = (D / 2 - py - 0.5) * one, e = B.half[py], k = 0; k < e; k++, n++) {
      x = (k + 0.5) * one; q = x * x + y * y; v = q > 0.999 ? 0.9995 / Math.sqrt(q) : 1; X = x * v; Y = y * v; Z = Math.sqrt(1 - Math.min(0.999, q));
      v = Y * c0 + Z * s0; a = Math.min(1, Math.abs(v));      /* how far from the pole */
      a = Math.sqrt(1 - a) * (1.5707963050 + a * (-0.2145988016 + a * (0.0889789874 + a * (-0.0501743046 + a * (0.0308918810 + a * (-0.0170881256 + a * (0.0066700901 - a * 0.0012624911)))))));
      row[n] = Math.min(H - 1, (v < 0 ? Math.PI - a : a) * rows | 0) * W;
      z = Z * c0 - Y * s0; a = Math.abs(z); t = X > a ? a / X : X / a; u = t * t;      /* how far to the side */
      t *= 1 + u * (-0.3333314528 + u * (0.1999355085 + u * (-0.1420889944 + u * (0.1065626393 + u * (-0.0752896400 + u * (0.0429096138 + u * (-0.0161657367 + u * 0.0028662257)))))));
      if (X > a) t = Math.PI / 2 - t; lon[n] = (z < 0 ? Math.PI - t : t) * cols + 0.5 | 0;
    }
    T.push({ D: D, lat0: lat0, L: L, B: B, row: row, lon: lon }); if (T.length > 6) T.shift();
    return T[T.length - 1];
  }
  /* The picture of the ball. A turning one is drawn anew for every frame, so it is written into the oldest of its last ten pictures */
  function ball(D, lat0, lon0) {
    var P = GLOBE.balls, i, b;
    for (i = 0; i < P.length; i++) if (P[i].D === D && P[i].lat0 === lat0 && P[i].lon0 === lon0) { b = P.splice(i, 1)[0]; P.push(b); return b.c; }
    var t = ballTable(D, lat0), B = t.B, li = B.li, air = B.air, row = t.row, lon = t.lon, src = t.L.d, W = t.L.w, mask = W - 1;
    var mid = Math.round(((lon0 / 360) % 1 + 1) * W * 256) + W * 128, n = 0, py, a, z, e, l, r, w, k;
    b = P.length > 9 ? P.shift() : null; if (!b || b.D !== D) { b = { D: D, c: sheet(D, D) }; b.c.ground = 'ball'; }      /* ground: what the page of a simulation asks a picture: what stands on it (EMBED_JS) */
    if (!B.im) { B.im = b.c.getContext('2d').createImageData(D, D); B.px = new Uint32Array(B.im.data.buffer); }
    var out = B.px;
    function dot(u) {      /* the two pixels of the photograph on both sides of the place, mixed, lit, and under the air */
      var f = u & 255, g = 256 - f, p = src[r + (u >> 8 & mask)], q = src[r + ((u >> 8) + 1 & mask)];
      return (((p >> 16 & 255) * g + (q >> 16 & 255) * f) * l >> 16 << 16 | ((p >> 8 & 255) * g + (q >> 8 & 255) * f) * l >> 16 << 8 | ((p & 255) * g + (q & 255) * f) * l >> 16) + w;
    }
    for (py = 0; py < D; py++) for (a = py * D + D / 2, z = a - 1, e = a + B.half[py]; a < e; a++, z--, n++) { l = li[n]; r = row[n]; w = air[n]; k = lon[n]; out[a] = dot(mid + k); out[z] = dot(mid - k); }
    b.c.getContext('2d').putImageData(B.im, 0, 0); b.lat0 = lat0; b.lon0 = lon0;
    P.push(b); return b.c;
  }
  function earth(ctx, cx, cy, R, view) {
    if (!(R >= 13)) return false;      /* smaller than that a photograph is a grey dot */
    if (!GLOBE) { send(); return false; }
    var dpr = Math.min(window.devicePixelRatio || 1, 2), D = 2 * R * dpr, st = D < 80 ? 4 : 16;
    D = Math.max(24, Math.min(608, Math.ceil(D / st) * st));
    var v = view || { lat0: 24, lon0: 30 }, c, half = R * D / (D - 2);
    try { c = ball(D, Math.round((v.lat0 || 0) * 10) / 10, Math.round((v.lon0 || 0) * 20) / 20); } catch (e) { GLOBE = null; return false; }      /* no room for it on this device: the figure keeps its own disc */
    ctx.save();
    if (R > 14) {
      var g = ctx.createRadialGradient(cx, cy, R * 0.985, cx, cy, R * 1.07);
      g.addColorStop(0, 'rgba(120,178,255,.5)'); g.addColorStop(0.35, 'rgba(96,156,250,.16)'); g.addColorStop(1, 'rgba(96,156,250,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.07, 0, 7); ctx.fill();
    }
    ctx.imageSmoothingQuality = 'high'; ctx.drawImage(c, cx - half, cy - half, half * 2, half * 2);
    melt(ctx, cx, cy, R * 1.07);
    ctx.restore();
    return true;
  }
  /* A ball that is larger than its picture (the horizon seen from an orbit) does not end in a cut: it melts into the dark along
     the edges that it crosses. Where only its glow crosses an edge (r: the ball with its glow), only the glow melts, and the
     ball stays whole. What the figure draws after it, the orbit and the words, stays whole too. On a page that
     is read (html.cap) a piece of the ground that fills its place from corner to corner (ctx.frame, EMBED_JS) is a picture, and ends like one. */
  function melt(ctx, cx, cy, r) {
    if (!ctx.getTransform) return;
    /* in the pixels of the picture itself: the globe may be drawn on its side */
    var m = ctx.getTransform(), p = m.transformPoint({ x: cx, y: cy }), s = Math.sqrt(m.a * m.a + m.b * m.b), W = ctx.canvas.width, H = ctx.canvas.height, w = Math.max(20 * s, Math.min(72 * s, Math.min(W, H) * 0.14));
    var f = ctx.frame || { x0: 0, y0: 0, x1: W, y1: H }, far = Math.hypot(Math.max(p.x - Math.max(0, f.x0), Math.min(W, f.x1) - p.x), Math.max(p.y - Math.max(0, f.y0), Math.min(H, f.y1) - p.y));
    r *= s; if (far < 0.9 * r && document.documentElement.classList.contains('cap')) return;
    function deep(gap) { gap += 0.07 / 1.07 * r; return Math.min(w, Math.max(gap, 4 * s - 3 * gap)); }      /* gap: from the edge to the glow, and so to the ball */
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    function edge(fx, fy, tx, ty, x, y, ww, hh) {
      var g = ctx.createLinearGradient(fx, fy, tx, ty);
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.25, 'rgba(0,0,0,.8)'); g.addColorStop(0.6, 'rgba(0,0,0,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(x, y, ww, hh);
    }
    ctx.globalCompositeOperation = 'destination-out';
    var x0 = p.x - r, x1 = W - p.x - r, y0 = p.y - r, y1 = H - p.y - r, n;
    if (x0 < 0) { n = deep(x0); edge(0, 0, n, 0, 0, 0, n, H); }
    if (x1 < 0) { n = deep(x1); edge(W, 0, W - n, 0, W - n, 0, n, H); }
    if (y0 < 0) { n = deep(y0); edge(0, 0, 0, n, 0, 0, W, n); }
    if (y1 < 0) { n = deep(y1); edge(0, H, 0, H - n, 0, H - n, W, n); }
  }
  function earthMap(ctx, x, y, w, h) {
    if (!GLOBE) { send(); return false; }
    try { var m = flatMap(); } catch (e) { GLOBE = null; return false; }
    ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(m, x, y, w, h); ctx.restore();
    return true;
  }
  /* The stage of a lesson: one page holds every simulation of the chapter and shows one of them at a time, in the box that the
     screen of the lesson gives it (maslul/lesson.js, in a frame made by tools/build_hub_apollo.py). A simulation is built when it
     is first asked for and then stays as it was left, resting while another one is shown.
       show(id, state, ms, fresh, ask, led, from)  id: '' = none. state: null leaves the figure as it is; fresh first takes it back to how it
                                   began; ask: once it stands so, it says what it says, as if a hand had brought it there; from: the
                                   state that it goes to first, so that the change to state is seen from there
       rest(on)                    it is out of sight for now: it stays as it is, and is not drawn
       take(back)                  the focus comes from the text to its first control, or back from the whole screen to the button that led there
       day(on)                     it stands on light paper: the colours of the page are read again (html.day)
       place(name, on)             how it stands: 'cap' = on a page that is read, 'free' = with a margin on both its sides, so that no picture
                                   in it ends at a side of the screen (atSides), 'full' = on the whole screen
       tell(m)                     what the screen should know: {sim, want: the height the picture would like with its controls}
                                   once it is built and when it comes, {sim, touch, say, set} when a hand moves it: what it says then and
                                   what its controls are set to (a challenge is checked by them), and {sim, open} when it is asked for on
                                   the whole screen
       caps                        simulation -> its caption, from the text of the chapter
       rooms                       how many rows of its sheet every simulation leaves empty, beside a text that is read (stand)
       asks                        simulation -> the name on the control that the text beside it asks for (deck) */
  function stage(host, tell, caps, rooms, asks) {
    readColors(); tip = $('#tip');
    if (MQ('(prefers-reduced-motion: reduce)')) paused = true;
    var bare = /[?&]bare(&|$)/.test(location.search);      /* a page of the tests: still, and without the button of plays(), which most readers never see */
    var figs = {}, other = {}, high = isTall(), now = '', said = '', W = 0, held = false, shown = 0, FIRST = 320;      /* FIRST: ms on the way to the state that a change sets out from (show, from) */
    requestAnimationFrame(frame); fontsThenRedraw();
    function want(id) {
      var f = figs[id]; if (!f || !f._api) return;
      var c = f.querySelector('.sim-controls');
      tell({ sim: id, want: Math.round(f.clientWidth * (f._api.rec.shape || 0.6)) + (c ? c.offsetHeight : 0) });
    }
    /* what its controls are set to, by the names on them: a number, the words of the button that is pressed, or on and off */
    function sets(f) {
      var o = {};
      f._api.rec.sliders.forEach(function (x) { var c = x.el.closest('.ctl'), n = c && c.querySelector('.ctl-name'); if (n) o[n.textContent] = x.value; });
      $$('.sim-btn[aria-pressed]', f).forEach(function (b) {
        var g = b.closest('.ctl-choice'), on = b.getAttribute('aria-pressed') === 'true';
        if (!g) o[b.textContent] = on; else if (on) o[g.getAttribute('aria-label')] = b.textContent;
      });
      return o;
    }
    function speak(id, quiet) {
      var f = figs[id], t = f._say ? f._say.innerHTML : '', v = f._api ? sets(f) : {}, now = t + JSON.stringify(v);
      if (!quiet) f.classList.add('said');
      if (now !== said) { said = now; tell({ sim: id, touch: true, say: t, raw: f._say && f._say._raw || '', set: v }); }
    }
    function soon(id) { requestAnimationFrame(function () { if (id === now) speak(id); }); }
    /* Beside a text that is read a figure takes the room it needs and no more: the drawing goes down to its controls, and the two
       stand as one in the middle of the place (EMBED_CSS reads --down, --up and --switch). Most drawings leave rows of their sheet
       empty, above or below. How many, in all that a drawing can show, was measured (node tools/e2e_sims.mjs --rooms writes
       sims/rooms.json), so nothing moves when it shows something else. For every width of the place there are six numbers: a low
       sheet and a high one, and on each the empty rows above and under. What lies between is taken by the way from one to the
       other. A drawing that is not in the file, and a sheet lower than those, are shown whole */
    function empty(id, deep, w, h) {
      var W = rooms && rooms.widths, m = rooms && (deep && rooms[id + ' 3d'] || rooms[id]), i = 1, k, n;
      if (!m || w < W[0] || w > W[W.length - 1]) return [0, 0];
      while (W[i] < w) i++;
      if (w >= SMALL[0] && w < W[i]) return [0, 0];      /* from 480 to 520 px the drawings lay themselves out anew, twice, and a page that is read has no place of such a width (--fg in maslul/reading.css) */
      k = (w - W[i - 1]) / (W[i] - W[i - 1]); n = m[i - 1].map(function (x, j) { return x + (m[i][j] - x) * k; });
      if (h < n[0] - 4) return [0, 0];
      k = Math.max(0, Math.min(1, (h - n[0]) / Math.max(1, n[3] - n[0])));
      return [1, 2].map(function (j) { return Math.max(0, Math.floor(n[j] + (n[j + 3] - n[j]) * k) - 1); });
    }
    function stand(f, glides) {
      var s = f.querySelector('.sim-stage'), c = s && s.querySelector('canvas'); if (!c || !s.clientHeight) return;
      var h = c.offsetHeight, at = Math.round((s.clientHeight - h) / 2), b = s.querySelector('.view-toggle'), hint = s.querySelector('.grab-hint, .orbit-hint'), low = f._api.rec.low(), v;
      /* the map or the globe: its last row, how far it goes down, where its 2D/3D switch stands (above it, where there is room), and the empty rows over them all */
      function see(deep) {
        var e = empty(f.dataset.sim, deep, f.offsetWidth, h), foot = Math.max(h - e[1], deep === f._deep && low > h - e[1] + NEAR - 2 ? Math.min(h, Math.ceil(low)) : 0);
        var down = Math.max(0, s.clientHeight - at - foot - NEAR - (hint ? hint.offsetHeight : 0)), top = b ? Math.max(b.offsetTop - c.offsetTop, e[0] - b.offsetHeight - NEAR, -at - down) : e[0];
        return { foot: foot, down: down, top: top, over: at + down + Math.min(top, e[0]), rise: Math.max(0, top - e[0]) };
      }
      f._deep = s.classList.contains('view-3d');
      if (b && b._over) { v = getComputedStyle(c).translate; b._over(v && v !== 'none' ? at + see(false).down : 0); }      /* only where the sheet does go down (EMBED_CSS): the room over a map is its switch's */
      v = see(f._deep); f._foot = v.foot; var u = b ? see(!f._deep) : v;
      f.classList.toggle('glides', !!glides); f.style.setProperty('--down', v.down + 'px'); if (b) f.style.setProperty('--switch', at + v.down + v.top - b.offsetTop + 'px');
      f.style.setProperty('--up', Math.round(Math.min(v.over, u.over) / 2 - v.over) + Math.max(v.rise, u.rise) - v.rise + 'px');      /* the higher of the two is in the middle, and the switch stays under the hand that pressed it, also where one of them begins higher than the switch (rise) */
    }
    /* A line of buttons with no room for all of them rolls. What is pressed comes into sight when it is changed, and also when the
       figure comes back or its room changes (again), or the buttons come back into the line (_back, from deck): all that is pressed if there is room for it, else the group that was changed
       last. A button that the text asks for (_ask, from deck) comes first, until something is changed; and what it asks for (_want) comes again whenever the words ask for it (_led, from show). It does not roll at any
       other time: a hand that looks for another button would lose its place. A side where more of
       them are hidden fades (EMBED_CSS reads --cl and --cr). So does the head of the controls on the whole screen, once they are rolled (--cu) */
    function lines(f, how, again) {
      var k = f.querySelector('.sim-controls'); if (k) k.style.setProperty('--cu', Math.min(1, k.scrollTop / 16));
      function span(L) { L = L.map(function (x) { return x.getBoundingClientRect(); }); return { left: Math.min.apply(0, L.map(function (q) { return q.left; })), right: Math.max.apply(0, L.map(function (q) { return q.right; })) }; }
      $$('.dk-line>.dk-row,.dk-names', f).forEach(function (r) {
        var more = r.scrollWidth - r.clientWidth, on = how ? $$('.ctl-choice>[aria-pressed="true"],.dk-name[aria-pressed="true"]', r) : [], b = null, y = Math.abs(r.scrollLeft), z, cr = Math.min(1, y / 24), cl = Math.max(0, Math.min(1, (more - y) / 24));
        r.classList.toggle('long', more > 1); r.style.setProperty('--cr', cr); r.style.setProperty('--cl', cl);
        on.forEach(function (x) { var g = x.parentNode; if (x !== g._was && (g._was || !b && !r._ask)) r._at = b = x; g._was = x; });
        if (how && (again || r._back) && (on.length || r._ask)) b = r._at;
        if (how && r._led) { b = r._at = r._want.matches('.sim-btn') ? r._want : r._want.querySelector('[aria-pressed="true"]') || r._want.querySelector('.sim-btn'); r._led = false; }
        if (how) r._back = false;
        if (b && r._want && r._want.contains(b)) on = r._want.matches('.sim-btn') ? [b] : $$('.sim-btn', r._want);
        if (!b || more < 2) return;
        z = r.getBoundingClientRect(); y = span(on); if (y.right - y.left > z.width - 48) y = span([b]);
        if (y.left < z.left + 24 * cl || y.right > z.right - 24 * cr) r.scrollBy({ left: (y.left + y.right - z.left - z.right) / 2, behavior: how });
      });
    }
    /* words that end lower than was measured (a width between two that were measured, or a hand that found something new): it goes up as much as they need */
    function spill(f) { if (f && f._api && f._api.rec.low() > f._foot + NEAR - 2) stand(f, true); }
    /* A drawing with two forms (flat(), at the top) is built in the one of its place, and a place can change its kind: a figure above the text of
       a phone is opened on the whole screen, a phone is turned. Then it is built in the other form too (other holds the ones that wait), and what
       the text and the hand had set goes over with it. A drawing of one form stays the same one. */
    /* a place that changes is measured for the drawing that is seen. The others (rec.off) are measured when their turn comes */
    function wake(f) { var r = f._api && f._api.rec; if (r && r.off) { r.off = false; r.once(function () { r.fits.forEach(function (x) { x(); }); }); } return f; }
    function each(fn) { Object.keys(figs).forEach(function (k) { fn(figs[k], k); }); Object.keys(other).forEach(function (k) { if (other[k] !== figs[k]) fn(other[k], k); }); }
    function over(f, g) {
      var a = f._api, b = g._api, n = 0, more = true; if (!a || !b) return;
      while (a.rec.gl) a.rec.there();
      function put(x, i) { var y = b.rec.ctls[i], v = x.value; if (y && (typeof v === 'number' ? Math.abs(y.value - v) > 1e-9 : y.value !== v)) { if (y.take) y.take(v); else y.set(v); more = true; } }
      g._did = f._did; if (g._did) b.setState(g._did);
      while (more && n++ < 3) { more = false; a.rec.ctls.forEach(put); }      /* one control may move another: until nothing differs */
      a.rec.turns.forEach(function (t, i) { var u = b.rec.turns[i]; if (u) { Object.assign(u.s, t.s); u.paint(); } });
      if (b.rec.pick) b.rec.pick(a.rec.at);
      b.redraw(); g.classList.toggle('said', f.classList.contains('said')); n = !!a.rec.play; a.rec.play = false; plays(g, n);
    }
    function turn(leaves) {      /* leaves: the drawing that is seen is about to go, and nothing is built for it */
      if (isTall() === high) return;
      var was = figs, f = was[now], g; high = !high; figs = other; other = was;
      Object.keys(was).forEach(function (k) { var r = was[k]._api && was[k]._api.rec; if (!r || !r.asks) figs[k] = was[k]; });
      if (!f || leaves || figs[now] === f) return;
      f._api.rec.off = true; g = make(now); if (g._api) g._api.rec.once(function () { wake(g); over(f, g); }); seen(f, g);
    }
    function seen(f, g) {      /* g comes in the place of f, at once */
      if (g._api) g._api.rec.visible = f._api.rec.visible; f._api.rec.visible = false;
      [f, g].forEach(function (x) { x.classList.add('swap'); x.classList.toggle('on', x === g); requestAnimationFrame(function () { requestAnimationFrame(function () { x.classList.remove('swap'); }); }); });
      stand(g); lines(g, 'auto', true);
    }
    /* Where the device asks for less motion a drawing that can move gets a button of its own, beside the one that opens it: it gives the drawing its time, and takes it back. A drawing
       always opens still. Whether it can move is asked of the drawing itself (rec.moves), after whatever was set or pressed. Once the button was there it keeps its place, and is not seen while
       there is nothing to start. A motion that came to its end gives the time back by itself: when nothing was drawn for REST seconds, longer than any drawing waits between two parts of its way */
    var ICON = ['M8 5.5v13l11-6.5z', 'M9 6v12M15 6v12'], SAYS = ['להפעיל', 'לעצור'], REST = 1.4;
    function plays(f, on) {
      var r = f && f._api && f._api.rec, b = f && f._play, can, c, line; if (!paused || bare || !r || !r.loops.length) return;
      if (on != null && !!r.play !== on) { r.play = on; r.idle = 0; f._api.redraw(); }
      can = r.play || r.moves(); if (!b && !can) return;
      if (!b) {
        b = f._play = el('button', { type: 'button', class: 'dk-play', html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path/></svg><span></span>' }); c = f.querySelector('.sim-controls'); line = f.querySelector('.dk-line'); if (!line) { line = el('div', { class: 'dk-line' }); c.insertBefore(line, c.firstChild); }
        line.insertBefore(b, line.querySelector('.dk-open')); f.classList.add('plays'); lines(f, 'auto', true);
        b.addEventListener('click', function () { if (r.play || r.moves()) plays(f, !r.play); });
        r.ran = function (dt) { var v = r.ver(); r.idle = v === r.last ? r.idle + dt : 0; r.last = v; if (r.idle > REST) plays(f, false); };
      }
      b.classList.toggle('off', !can); b.setAttribute('aria-disabled', String(!can)); can = r.play ? 1 : 0; if (b._is === can) return; b._is = can; b.setAttribute('aria-label', SAYS[can] + ' את ההדגמה');
      b.querySelector('path').setAttribute('d', ICON[can]); b.lastChild.textContent = SAYS[can];      /* the sign itself stays: a press on it is still known, on its way up, as a press on this button (mine) */
    }
    /* A press on a button of the drawing that starts something ("הריצו"), or turns it on, starts its time too, so the drawing hears of it as one that moves (before). Then it is seen what the press
       did (after): a button that only set its sliders and its choices leaves a drawing that could move before as still as it was. A choice and a slider start nothing */
    function before(f, e) {
      var r = f._api && f._api.rec, b = e.isTrusted && e.target.closest('.sim-btn'); f._press = null; if (!paused || bare || !r || !r.loops.length || !b || b.closest('.ctl-choice')) return;
      f._press = { was: !!r.play, could: !!r.play || r.moves(), sets: b.hasAttribute('aria-pressed') ? '' : JSON.stringify(sets(f)) }; r.play = true;
    }
    function after(f) {
      var p = f._press, r = f._api && f._api.rec; f._press = null;
      plays(f, p ? p.was || r.moves() && (!p.could || p.sets === JSON.stringify(sets(f))) : null);
    }
    /* A drawing keeps what it made of the colours when it was built. So when the light of the page turns (day, below) it is built anew, the one that is seen at once and the others
       when their turn comes, and what the text and the hand had set goes over with it */
    function make(id) {
      var f = figs[id], a = f && f._api, g; if (f && !f._dim) return f;
      g = build(id); if (f) f.remove(); if (!a) return g;
      a.rec.off = true; if (g._api) g._api.rec.once(function () { over(f, g); });
      leave(a); return g;
    }
    function build(id) {
      var f = figs[id] = el('figure', { class: 'sim fill', 'data-sim': id }); if (asks && asks[id]) f.dataset.ctl = asks[id]; if (caps && caps[id]) f.appendChild(el('figcaption', { html: caps[id] })); host.appendChild(f);
      var api = mountSim(f); if (api) { api.rec.visible = false; if (paused) { api.rec.own = true; api.rec.T = 0; api.rec.play = false; api.rec.came = function () { plays(f); }; } }
      f._open = function (typed) { tell({ sim: id, open: true, typed: typed }); };      /* typed: with a key, and then nothing glides */
      function mine(e) { return !e.target.closest('.dk-i, .dk-name, .dk-open, .dk-play'); }
      f.addEventListener('pointerdown', function (e) { if (mine(e)) { held = true; soon(id); } }, true);
      f.addEventListener('pointermove', function () { if (held) soon(id); }, true);
      ['input', 'click'].forEach(function (ev) { f.addEventListener(ev, function (e) { if (e.isTrusted && mine(e)) soon(id); }); });
      f.addEventListener('change', function () { spill(f); plays(f); });
      f.addEventListener('click', function (e) { before(f, e); }, true);
      f.addEventListener('click', function () { after(f); lines(f, paused ? 'auto' : 'smooth'); });
      f.addEventListener('scroll', function () { lines(f); }, true);
      var s = f.querySelector('.sim-stage'); if (!s || !window.ResizeObserver) return f;
      new ResizeObserver(function () { if (aside(f._api.rec)) return; stand(f); lines(f, 'auto', true); }).observe(s);
      new MutationObserver(function () { if (s.classList.contains('view-3d') !== f._deep) stand(f, true); }).observe(s, { attributes: true, attributeFilter: ['class'] });
      return f;
    }
    window.addEventListener('pointerup', function () { if (held) { spill(figs[now]); plays(figs[now]); } held = false; });
    window.addEventListener('pointercancel', function () { held = false; });
    window.addEventListener('resize', function () {
      turn(); var f = now && figs[now], r = f && f._api && f._api.rec; if (!r) return;
      r.once(function () { r.fits.forEach(function (x) { x(); }); }); stand(f);      /* now, and not with the next frame: the page around it asks at once where the drawing stands (grow() in maslul/lesson.js) */
      if (host.clientWidth !== W) { W = host.clientWidth; want(now); }
    });
    return {
      get now() { return now; },
      ready: function (ids) { turn(); [].concat(ids).forEach(function (id) { if (simDefs[id]) { make(id); want(id); } }); },      /* built ahead of their turn, so they come at once */
      rest: function (on) { var f = now && figs[now]; if (f && f._api) f._api.rec.visible = !on; },
      take: function (back) {      /* the keys come from the text: to the control it asks for, the one in the line beside it, else to the first there is. back: from the whole screen, to the button that led there */
        turn(); var f = figs[now], r = f && f.querySelector('.dk-line>.dk-row'), q = back ? f && f.querySelector('.dk-open') : r && r._ask && r._ask.offsetParent ? r._ask : f && ['.dk-line button:not(.off),.dk-line input', 'button:not(.off),input,[tabindex="0"]'].reduce(function (x, s) { return x || $$(s, f).filter(function (e) { return e.offsetParent && !e.disabled; })[0]; }, null);
        if (q) q.focus({ preventScroll: !!back });
      },
      place: function (name, on) {
        var r = document.documentElement; if (r.classList.contains(name) === on) return;
        r.classList.toggle(name, on); each(function (x) { if (x._api) x._api.rec.soon(); });
      },
      day: function (on) {
        var r = document.documentElement; if (r.classList.contains('day') === !!on) return;
        r.classList.toggle('day', !!on); readColors(); each(function (x) { x._dim = true; });
        var f = figs[now]; if (f && f._api) seen(f, make(now));
      },
      show: function (id, s, ms, fresh, ask, led, from) {      /* led: the words beside it ask for a control (data-ctl, else the first one): it stands in the line, also when the state moved another one */
        turn(id !== now);      /* the place may have turned, and the page was not told of it yet */
        var f = id && simDefs[id] ? make(id) : null, api = f && f._api, same = id === now, none = host.querySelector(':scope>.sim-missing');
        said = ''; if (none) none.remove(); if (id && !f) { fault('it is not in its file', id); host.appendChild(el('div', { class: 'sim-missing' }, NOT_HERE)); }
        each(function (x) { var r = x._api && x._api.rec; x.classList.toggle('on', x === f); x.classList.remove('said'); if (r) { r.visible = x === f; if (x !== f) { r.off = true; r.play = false; } } });
        now = f ? id : '';
        if (!api) return;
        if (fresh) f._did = null; if (s) f._did = Object.assign({}, f._did, s);
        try {
          api.rec.once(function () {      /* its place, its state and its controls, and then one picture */
            wake(f); if (!same) api.rec.measure();
            if (from) api.glide(from, same ? FIRST : 0, fresh, function () { api.glide(s, ms); }); else if (s || fresh) api.glide(s, same ? ms : 0, fresh);
            if (led && api.rec.pick) api.rec.pick(null);
          });
        } catch (e) { fault(e, id); }
        plays(f); if (!same) { W = host.clientWidth; want(id); stand(f); $$('.dk-line>.dk-row', f).forEach(function (r) { r._at = r._ask || r._at; }); }
        if (led) $$('.dk-line>.dk-row', f).forEach(function (r) { r._led = !!r._want; });
        lines(f, same && !paused ? 'smooth' : 'auto', !same);
        /* room for its last line, as it stands now; and again a little later, for one that waited for its photograph */
        var n = ++shown;
        [0, 900, 3000].forEach(function (t) { setTimeout(function () { if (n !== shown) return; f = figs[id]; plays(f); lines(f, 'auto', !same && !t); if (held || f.classList.contains('said')) return; f._api.rec.rooms.forEach(function (r) { r(); }); spill(f); }, (paused ? 0 : from ? FIRST + ms + 60 : same ? (ms || 0) + 60 : 0) + t); });
        if (ask) setTimeout(function () { if (id === now) speak(id, true); }, (same && !paused ? ms || 0 : 0) + 200);
      }
    };
  }
  function start() {
    try { DATA = JSON.parse($('#chapter-data').textContent); } catch (e) { console.error('chapter data is not valid JSON', e); DATA = {}; }
    readColors();
    tip = $('#tip');
    $$('#article table.data, #article math[display="block"]').forEach(function (n) {
      if (n.parentNode.classList && n.parentNode.classList.contains('x-scroll')) return;
      var w = el('div', { class: 'x-scroll' + (n.tagName.toLowerCase() === 'math' ? ' x-math' : '') }); n.parentNode.insertBefore(w, n); w.appendChild(n);
    });
    wireBar(); buildMap(); buildGlossary(); wireTerms(); wireChecks(); wireQuizzes(); wireExam(); wireVideos(); wireNav();
    readSetup(); setStudy((DATA.meta && DATA.meta.id) || 'chapter');
    wireRiki();
    $$('figure.sim[data-sim]').forEach(function (f) { watch(f, mountSim); });
    $$('a.sim-set[data-sim]').forEach(function (a) {
      a.setAttribute('tabindex', '0'); a.setAttribute('role', 'button');
      function fire() { var fig = $('figure.sim[data-sim="' + a.dataset.sim + '"]'); if (!fig) return; var api = mountSim(fig); if (api) { try { api.setState(JSON.parse(a.dataset.state)); } catch (e) { console.error('bad data-state on sim-set link', e); } } var r = fig.getBoundingClientRect(); if (r.top < 60 || r.bottom > window.innerHeight) fig.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      a.addEventListener('click', fire); a.addEventListener('keydown', function (e) { if (e.key === 'Enter') fire(); });
    });
    requestAnimationFrame(frame);
    fontsThenRedraw();
    if (location.hash.length > 1) setTimeout(function () { goTo(decodeURIComponent(location.hash.slice(1))); }, 300);
  }
  /* Links to the course map (open on this chapter) and to the neighbouring chapters; the site build fills meta.nav. */
  function wireNav() {
    var nav = (DATA.meta && DATA.meta.nav) || {}, art = $('#article'); if (!art || !(nav.prev || nav.next || nav.course)) return;
    var box = el('nav', { class: 'chapter-nav', 'aria-label': 'ניווט בין פרקים' });
    if (nav.prev) box.appendChild(el('a', { href: nav.prev.href, class: 'prev' }, [el('small', {}, 'הפרק הקודם'), nav.prev.title]));
    if (nav.course) box.appendChild(el('a', { href: nav.course.href }, [el('small', {}, 'מפת הקורס'), nav.course.title]));
    if (nav.next) box.appendChild(el('a', { href: nav.next.href, class: 'next' }, [el('small', {}, 'הפרק הבא'), nav.next.title]));
    art.appendChild(box);
  }
  /* "Teach Riki": after each topic quiz, a card that opens the Riki page on this topic (learning by teaching, campus/riki.js). */
  var RIKI_FACE = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#0b1226" stroke="rgba(244,199,103,.55)"/><path d="M14 41Q12 14 32 13Q52 14 50 41L51 53H13Z" fill="#1d2a52"/><ellipse cx="32" cy="35" rx="14" ry="16" fill="#f3d2b5"/><path d="M17 31Q18 15 32 15Q46 16 47 31Q42 22 33 21Q24 21 17 31Z" fill="#1d2a52"/><circle cx="26.5" cy="35" r="2.4" fill="#3a2a1a"/><circle cx="37.5" cy="35" r="2.4" fill="#3a2a1a"/><path d="M27 43Q32 46 37 43" stroke="#b5654d" stroke-width="1.7" fill="none" stroke-linecap="round"/></svg>';
  function wireRiki() {
    var nav = (DATA.meta && DATA.meta.nav) || {}, page = nav.riki && nav.riki.href; if (!page || !DATA.meta.id) return;
    var mine = (cstore.get('riki', null) || {}).topics || {};
    $$('.quiz[data-quiz]').forEach(function (box) {
      var sec = box.closest('section.topic'), z = (DATA.quizzes || {})[box.dataset.quiz] || {}, topic = z.topic || (sec && sec.id);
      if (!topic || (box.nextElementSibling && box.nextElementSibling.classList.contains('riki-cta'))) return;
      var r = mine[DATA.meta.id + '/' + topic] || {}, best = r.best != null ? r.best : r.self;
      var a = el('a', { class: 'riki-cta', href: page + '#' + DATA.meta.id + '/' + topic }, [
        el('span', { class: 'riki-face', html: RIKI_FACE }),
        el('span', { class: 'riki-txt' }, [el('b', {}, r.proven ? 'לימדתם את ריקי את הנושא ✓' : 'ללמד את ריקי את הנושא'), el('small', {}, 'מסבירים לה במילים שלכם: היא שואלת, טועה ורושמת. בסוף רואים מה עוד לא סגור.')])
      ]);
      if (best != null) a.appendChild(el('span', { class: 'riki-pct', title: 'רמת ההבנה האחרונה מול ריקי' }, Math.round(best * 100) + '%'));
      box.parentNode.insertBefore(a, box.nextSibling);
    });
  }
  /* For pages that are not a chapter (the course page): load data without wiring chapter markup. */
  function boot(data) { DATA = data || {}; tip = $('#tip'); }

  return {
    sim: function (id, fn) { simDefs[id] = fn; },
    gloss: function (id, fn) { glossDefs[id] = fn; },
    any: function () { return Object.keys(simDefs).length + Object.keys(glossDefs).length > 0; },      /* did the file of the drawings come? */
    start: start, embed: embed, stage: stage, flat: flat, photos: photos, picture: picture, bytes: bytes, insist: insist, wait: wait, here: here, number: number, one: one, scene: scene, free: free, atSides: atSides, earth: earth, earthMap: earthMap, still: still, goTo: goTo, openGloss: openGloss, data: function () { return DATA; },
    boot: boot, renderQuestion: renderQuestion, formOf: formOf, keyText: keyText, graded: graded, serverCall: serverCall, serverTrouble: serverTrouble, el: el, shuffle: shuffle, today: today, bump: bump, cstore: cstore, raw: { get: rawGet, set: rawSet }, view: VIEW ? { name: String(VIEW.name || ''), back: String(VIEW.back || ''), at: VIEW.at || '' } : null,
    study: setStudy
  };
})();
