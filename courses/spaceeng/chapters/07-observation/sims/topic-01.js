/* Topic 1: a colour that the eye does not see. Six bands that Sentinel-2 measured over one farm town in California (2023-07-28). */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, E = window.Eye, W = 560, H = 350;
  var SPOTS = { field: [345, 184, 'שדה'], pond: [440, 170, 'בריכה'], soil: [400, 225, 'שדה חרוש'], town: [282, 265, 'שכונה'], dry: [220, 30, 'שדה חצי יבש'], light: [490, 135, 'בריכה בהירה'] };
  function ground(cv, r) { return E.place(r, W, H, 'fill', 0.82, 0.3); }
  function name(x, y) { var b = null, k; for (k in SPOTS) if (Math.hypot(SPOTS[k][0] - x, SPOTS[k][1] - y) < 6) b = SPOTS[k][2]; return b; }

  /* =====================================================================================
     1. Two green places: touch them, and see what comes back in each colour.
     ===================================================================================== */
  Campus.sim('t1-point', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), a = SPOTS.field.slice(0, 2), b = SPOTS.pond.slice(0, 2), box = null, two = 'pond';
    var ch = api.choice({ label: 'הנקודה השנייה', options: [{ value: 'pond', label: 'בריכה ירוקה' }, { value: 'soil', label: 'שדה חרוש' }, { value: 'town', label: 'שכונה' }], value: 'pond', onChange: function (v) { two = v; b = SPOTS[v].slice(0, 2); } });
    var say = L.say(api); api.note('ערכים אמיתיים: שישה פסי צבע שמדד הלוויין Sentinel-2 מעל עיירה חקלאית בקליפורניה, ב-28 ביולי 2023. כל פיקסל הוא 10 מטר. הנקודות נמדדו, והקווים רק מחברים ביניהן.');
    api.onState(function (s) { if (s.b) ch.set(s.b); if (s.a) a = SPOTS[s.a].slice(0, 2); });
    function item(p, set) { return { at: function () { return box ? [box.X(p()[0]), box.Y(p()[1])] : null; }, set: function (x, y) { if (!box) return; x = K.clamp(x, box.box.x + 4, box.box.x + box.box.w - 4); y = K.clamp(y, box.box.y + 4, box.box.y + box.box.h - 4); set([box.PX(x), box.PY(y)]); }, r: 24 }; }
    var g = api.grab(cv, [item(function () { return a; }, function (p) { a = p; }), item(function () { return b; }, function (p) { b = p; two = null; })], { hint: 'גררו נקודה' });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.56, 0.52), sm = G[2], low = cv.low, A = G[0], R = G[1], few = low || !sm && R.w < 300, o = E.farm(function () { api.redraw(); }); ctx.clearRect(0, 0, cv.w, cv.h); box = ground(cv, sm ? A : { x: 0, y: 0, w: A.w - 6, h: cv.h });
      if (!o) { E.wait(ctx, A, C); return; } E.show(ctx, E.eye(o, 'farm').c, box);
      var P = L.graph(ctx, sm ? { x: R.x, y: R.y + 6, w: R.w, h: R.h - 6 } : low ? { x: R.x, y: 4, w: R.w - 4, h: cv.h - 10 } : { x: R.x + 2, y: 40, w: R.w - 6, h: cv.h - 74 }, { x: [440, 1800], xlog: true, y: [0, low ? 0.8 : 0.7], xt: [], yt: sm || low ? [0, 0.3, 0.6] : [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7], fy: function (v) { return K.fmt(v * 100) + '%'; }, yn: sm ? '' : 'כמה מאור השמש חוזר', pad: sm ? [38, 14, 8, 22] : [42, 26, 10, low ? 38 : 46] }, C);
      var x7 = P.X(700), gr = ctx.createLinearGradient(P.x0, 0, x7, 0); [['#7b5cff', 0], ['#3f7bff', 0.2], ['#2fd38a', 0.5], ['#f2dd4b', 0.68], ['#ff5247', 0.95]].forEach(function (q) { gr.addColorStop(q[1], q[0]); }); ctx.save(); ctx.globalAlpha = 0.13; ctx.fillStyle = gr; ctx.fillRect(P.x0, P.y0, x7 - P.x0, P.y1 - P.y0); ctx.globalAlpha = 0.9; ctx.fillRect(P.x0, P.y1, x7 - P.x0, 4); ctx.restore();
      K.text(ctx, sm ? 'נראה' : 'העין רואה', (P.x0 + x7) / 2, P.y0 + 11, C.muted, K.SMALL, 'center', true); K.text(ctx, 'העין לא רואה', (x7 + P.x1) / 2, P.y0 + 11, C.muted, K.SMALL, 'center', true);
      if (!sm && !few) E.BANDS.forEach(function (q, i) { var X = P.X(q[1]); if (i !== 3) K.text(ctx, q[2], X - (i === 5 ? 14 : 0), P.y1 + (i > 3 ? 33 : 17), q[3], K.SMALL, 'center', true); });
      else [['nir', 'קרוב'], ['swir', 'קצר']].forEach(function (q) { K.text(ctx, q[1], P.X(E.band(q[0])[1]) - (q[0] === 'swir' ? 6 : 0), P.y1 + 12, E.band(q[0])[3], K.SMALL, 'center', true); });
      if (few) K.text(ctx, 'תת-אדום', (P.X(E.band('nir')[1]) + P.X(E.band('swir')[1])) / 2, P.y1 + 28, C.muted, K.SMALL, 'center', true);
      var V = [a, b].map(function (p) { return E.BANDS.map(function (q) { return E.at(o, q[0], p[0], p[1], 1); }); }), col = [C.you, C.b];
      V.forEach(function (v, k) { L.curve(ctx, v.map(function (y, i) { return [P.X(E.BANDS[i][1]), P.Y(y)]; }), col[k], 2.5); v.forEach(function (y, i) { K.dot(ctx, P.X(E.BANDS[i][1]), P.Y(y), 4.5, col[k]); }); });
      [a, b].forEach(function (p, k) { E.mark(ctx, box.X(p[0]), box.Y(p[1]), col[k], name(p[0], p[1]) || (k ? 'נקודה שנייה' : 'נקודה ראשונה'), g.held, box.box); });
      say('באור ירוק חוזרים ' + E.pct(V[0][1]) + ' מול ' + E.pct(V[1][1]) + '. בתת-אדום הקרוב, שהעין לא רואה: <b>' + E.pct(V[0][4]) + '</b> מול <b>' + E.pct(V[1][4]) + '</b>.');
    });
  });

  /* =====================================================================================
     2. What happens to a photon that arrives: it comes back, stays, or goes through.
     ===================================================================================== */
  /* typical shares out of 100 photons: [come back, go through]; the rest is absorbed */
  var MAT = { leaf: ['עלה בריא', { blue: [5, 1], green: [11, 10], red: [5, 3], nir: [48, 45], swir: [30, 30] }], dry: ['עלה יבש', { blue: [10, 1], green: [19, 6], red: [30, 14], nir: [52, 40], swir: [50, 42] }], water: ['מים עמוקים', { blue: [3, 0], green: [3, 0], red: [2, 0], nir: [1, 0], swir: [0, 0] }], soil: ['אדמה', { blue: [8, 0], green: [12, 0], red: [17, 0], nir: [25, 0], swir: [33, 0] }] };
  var LONG = { blue: 26, green: 40, red: 7, nir: 3, swir: 1.5 };      /* how deep the light gets in the drawing of the water, share of 40 */
  Campus.sim('t1-leaf', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), m = 'leaf', c = 'nir', fly = [], old = [], sent = 0, left = 0, acc = 0, cnt = [0, 0, 0], order = [];
    var cm = api.choice({ label: 'על מה האור פוגע', options: Object.keys(MAT).map(function (k) { return { value: k, label: MAT[k][0] }; }), value: m, onChange: function (v) { m = v; go(); } });
    var cc = api.choice({ label: 'צבע האור', options: [['blue', 'כחול'], ['green', 'ירוק'], ['red', 'אדום'], ['nir', 'תת-אדום קרוב'], ['swir', 'תת-אדום קצר']].map(function (q) { return { value: q[0], label: q[1] }; }), value: c, onChange: function (v) { c = v; go(); } }); api.button('לשלוח שוב', go);
    var say = L.say(api); api.note('ערכים טיפוסיים, כל נקודה היא פוטון אחד מתוך 100. הציור לא בקנה מידה.');
    api.onState(function (s) { if (s.m) { m = s.m; cm.set(s.m); } if (s.c) { c = s.c; cc.set(s.c); } go(); });
    function go() {      /* 100 photons in a mixed order */
      var q = MAT[m][1][c], i, k, t; order = []; for (i = 0; i < 100; i++) order.push(i < q[0] ? 0 : i < q[0] + q[1] ? 1 : 2); for (i = 99; i > 0; i--) { k = Math.floor(L.rnd(i, 5) * (i + 1)); t = order[i]; order[i] = order[k]; order[k] = t; }
      fly = []; old = []; sent = 0; left = 100; acc = 0; cnt = [0, 0, 0]; if (L.STILL) { left = 0; sent = 100; cnt = [q[0], q[1], 100 - q[0] - q[1]]; for (i = 0; i < 100; i++) old.push(photon(i)); } api.redraw();
    }
    function photon(i) { return { k: order[i], u: 0, x: 0.12 + 0.76 * L.rnd(i, 1), s: L.rnd(i, 2) - 0.5, z: L.rnd(i, 3) }; }
    L.alive(api, function (dt) {
      if (!left && !fly.length) return false; acc += dt * 26; while (acc >= 1 && left) { acc--; left--; fly.push(photon(sent++)); }
      fly.forEach(function (p) { p.u += dt * (p.u < 1 ? 1.5 : 1.1); }); fly = fly.filter(function (p) { if (p.u < 2) return true; cnt[p.k]++; old.push(p); return false; });
    });
    go();
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.62, 0.62), sm = G[2], A = G[0], R = G[1], q = MAT[m][1][c], col = E.band(c)[3], top = A.y + A.h * 0.46, thick = m === 'leaf' || m === 'dry' ? A.h * 0.3 : A.h * 0.54, x0 = A.x + 8, x1 = A.x + A.w - 8, k, i;
      ctx.clearRect(0, 0, cv.w, cv.h); var sky = ctx.createLinearGradient(0, A.y, 0, top); sky.addColorStop(0, 'rgba(110,160,255,0.10)'); sky.addColorStop(1, 'rgba(110,160,255,0.02)'); ctx.fillStyle = sky; ctx.fillRect(x0, A.y, x1 - x0, A.h);
      ctx.save(); ctx.beginPath(); ctx.rect(x0, A.y, x1 - x0, A.h); ctx.clip();
      if (m === 'leaf' || m === 'dry') {
        var dry = m === 'dry', w = x1 - x0, n = Math.round(w / 24), cw = w / n, skin = dry ? '#a78c50' : '#5fae6a'; L.rect(ctx, x0, top, w, thick, dry ? '#5b4a28' : '#1e4a30'); L.rect(ctx, x0, top, w, 5, skin); L.rect(ctx, x0, top + thick - 5, w, 5, skin);
        for (i = 0; i < n; i++) { var X = x0 + i * cw; L.round(ctx, X + 2, top + 8, cw - 4, thick * 0.4, 6, dry ? '#7d693c' : '#2f7a48'); for (k = 0; k < 5; k++) { ctx.fillStyle = dry ? '#a99257' : '#7fe08c'; ctx.beginPath(); ctx.ellipse(X + 7 + (cw - 14) * L.rnd(i, k), top + 15 + (thick * 0.4 - 15) * L.rnd(i + 40, k), 3.4, 2.2, L.rnd(i, k + 9) * 3, 0, 7); ctx.fill(); } }
        for (i = 0; i < n * 2; i++) { ctx.fillStyle = dry ? '#6f5d36' : '#2b6b41'; ctx.beginPath(); ctx.ellipse(x0 + w * (i + 0.5) / (n * 2) + 5 * (L.rnd(i, 21) - 0.5), top + thick * (0.6 + 0.25 * L.rnd(i, 22)), cw * 0.36, thick * 0.09, L.rnd(i, 23) * 3, 0, 7); ctx.fill(); }
        if (!sm) { K.text(ctx, dry ? 'כמעט בלי חומר ירוק' : 'החומר הירוק בולע אדום וכחול', x1 - 10, top + thick + 17, dry ? '#c9b27a' : '#8fe39b', K.SMALL, 'right', true); K.text(ctx, 'דפנות התאים מפזרות', x0 + 10, top + thick + 17, C.muted, K.SMALL, 'left', true); }
      } else if (m === 'water') { var gw = ctx.createLinearGradient(0, top, 0, A.y + A.h); gw.addColorStop(0, '#1d5b86'); gw.addColorStop(1, '#061726'); ctx.fillStyle = gw; ctx.beginPath(); ctx.moveTo(x0, A.y + A.h); for (i = 0; i <= 60; i++) ctx.lineTo(x0 + (x1 - x0) * i / 60, top + 2.5 * Math.sin(i * 0.9)); ctx.lineTo(x1, A.y + A.h); ctx.fill(); }
      else { L.rect(ctx, x0, top, x1 - x0, A.y + A.h - top, '#5d4632'); for (i = 0; i < 150; i++) { ctx.fillStyle = ['#7a5d41', '#4a3726', '#8f7152'][i % 3]; ctx.beginPath(); ctx.ellipse(x0 + (x1 - x0) * L.rnd(i, 31), top + 4 + (A.y + A.h - top) * L.rnd(i, 32), 4 + 7 * L.rnd(i, 33), 3 + 4 * L.rnd(i, 34), 0, 0, 7); ctx.fill(); } }
      function way(p, U) {      /* where the photon is: down to the surface, and then its fate */
        var X = x0 + (x1 - x0) * p.x, u = Math.min(1, U), v = Math.max(0, U - 1), leaf = m === 'leaf' || m === 'dry', dep = m === 'water' ? (A.y + A.h - top) * LONG[c] / 44 * (0.5 + 0.5 * p.z) : m === 'soil' ? 12 : thick * (0.16 + 0.7 * p.z), dd = leaf ? dep * 0.6 : 3, s;
        if (!v) return [X - (1 - u) * 26, A.y + 14 + (top - A.y - 14) * u]; if (p.k === 1) return [X + p.s * 60 * v, top + (A.y + A.h - top) * v];
        if (p.k === 0) return v < 0.33 ? [X, top + dd * v * 3] : [X + p.s * 150 * (v - 0.33), top + dd - (top - A.y + dd) * (v - 0.33) / 0.67]; s = Math.min(1, v * 1.8); return [X + 5 * p.s * s, top + dep * s];
      }
      ctx.save(); ctx.globalAlpha = document.documentElement.classList.contains('day') ? 0.4 : 0.2;      /* on a light page a thin line needs more colour to be seen */
      ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.beginPath(); old.forEach(function (p) { var P = [way(p, 0), way(p, 1), way(p, p.k === 0 ? 1.33 : 2), way(p, 2)]; P.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); }); ctx.stroke(); ctx.globalAlpha = 0.75; old.forEach(function (p) { if (p.k === 2) { var q = way(p, 2); K.dot(ctx, q[0], q[1], 2.4, C.b); } }); ctx.restore();
      fly.forEach(function (p) { var q = way(p, p.u), v = p.u - 1, al = p.k === 2 && v > 0.55 ? Math.max(0, 1 - (v - 0.55) / 0.45) : 1; if (p.k === 2 && v > 0.55) K.ring(ctx, q[0], q[1], 4 + 14 * (v - 0.55), 'rgba(255,190,110,' + (0.7 * al).toFixed(2) + ')', 1.5); ctx.globalAlpha = al; K.dot(ctx, q[0], q[1], 3.6, col); ctx.globalAlpha = 1; });
      ctx.restore(); L.pill(ctx, E.band(c)[2] + ' על ' + MAT[m][0], x1 - 8, A.y + 18, col, { align: 'right', h: 22 });
      var Y = sm ? R.y + 14 : R.y + 92, w2 = R.w - (sm ? 24 : 34), xx = R.x + (sm ? 12 : 20), st = sm ? 32 : 66, all = [[ 'חוזרים למעלה', cnt[0], C.you], ['נבלעים', cnt[2], C.b], ['עוברים הלאה', cnt[1], C.a]];
      if (!sm) K.text(ctx, 'מתוך 100 פוטונים', R.x + R.w - 14, R.y + 44, C.text, K.LABEL, 'right', true); all.forEach(function (r, i) { L.meter(ctx, xx, Y + i * st, w2, r[0], String(r[1]), r[1] / 100, r[2], C); });
      var eaten = 100 - q[0] - q[1]; say('מתוך 100 פוטונים, ' + (q[0] > 1 ? '<b>' + q[0] + '</b> חוזרים ו-' + eaten + ' נבלעים.' : q[0] ? '<b>אחד</b> חוזר ו-' + eaten + ' נבלעים.' : '<b>אף אחד</b> לא חוזר' + (eaten === 100 ? ': כולם נבלעים.' : ', ו-' + eaten + ' נבלעים.')));
    });
  });

  /* =====================================================================================
     3. Which band goes to which colour of the screen.
     ===================================================================================== */
  var SETS = { eye: ['red', 'green', 'blue'], plants: ['nir', 'red', 'green'], damp: ['swir', 'nir', 'red'], one: ['nir', 'nir', 'nir'] }, TOP = { blue: 0.24, green: 0.26, red: 0.28, edge: 0.34, nir: 0.62, swir: 0.44 };
  Campus.sim('t1-mix', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), z = SETS.eye.slice(), sheet = null, was = '', grid = null;
    var ch = api.choice({ label: 'מתכון', options: [{ value: 'eye', label: 'כמו העין' }, { value: 'plants', label: 'צמחייה' }, { value: 'damp', label: 'לחות' }, { value: 'one', label: 'פס אחד' }], value: 'eye', onChange: function (v) { z = SETS[v].slice(); } });
    var say = L.say(api); api.note('לכל עמודה פס צבע אחד שהלוויין מדד, ולכל שורה צבע אחד של המסך. נגיעה בטבלה מחברת פס לצבע.');
    api.onState(function (s) { if (s.set) { z = SETS[s.set].slice(); ch.set(s.set); } });
    function cell(x, y) { if (!grid) return null; var i = Math.floor((x - grid.x) / grid.w), j = Math.floor((y - grid.y) / grid.h); return i >= 0 && i < 6 && j >= 0 && j < 3 ? [i, j] : null; }
    api.grab(cv, [{ at: function () { return grid ? [grid.x, grid.y] : null; }, hit: function (x, y) { return cell(x, y) ? 0 : 999; }, set: function (x, y) { var q = cell(x, y); if (q) { z[q[1]] = E.BANDS[5 - q[0]][0]; api.redraw(); } }, r: 10 }], { hint: 'געו בטבלה' });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), o = E.farm(function () { api.redraw(); }), th = sm ? 104 : 118, r = { x: 0, y: 0, w: cv.w, h: cv.h - th }; ctx.clearRect(0, 0, cv.w, cv.h); var P = ground(cv, r);
      if (!o) { E.wait(ctx, r, C); return; } if (was !== z.join()) { was = z.join(); sheet = sheet || E.sheet(W, H); var q = z.map(function (k) { return [o[k], TOP[k]]; }); E.fill(sheet, function (i, c) { for (var j = 0; j < 3; j++) c[j] = E.tone(q[j][0][i], q[j][1], 0.72); }); }
      E.show(ctx, sheet.c, P);
      var tw = sm ? 58 : 128, gx = 8, gw = (cv.w - tw - 20) / 6, gh = (th - 30) / 3, gy = cv.h - th + 26; grid = { x: gx, y: gy, w: gw, h: gh };
      E.BANDS.forEach(function (b, i) { var X = gx + (5 - i + 0.5) * gw; K.text(ctx, sm ? ['כחול', 'ירוק', 'אדום', 'סף', 'קרוב', 'קצר'][i] : b[2], X, gy - 12, b[3], K.SMALL, 'center', true); });
      [['אדום', '#ff6f66'], ['ירוק', '#5fd584'], ['כחול', '#6ea0ff']].forEach(function (s, j) { var Y = gy + (j + 0.5) * gh; K.text(ctx, sm ? s[0] : 'ה' + s[0] + ' של המסך', cv.w - 10, Y, s[1], K.SMALL, 'right', true); for (var i = 0; i < 6; i++) { var on = z[j] === E.BANDS[5 - i][0], X = gx + i * gw; L.round(ctx, X + 3, Y - gh / 2 + 2, gw - 6, gh - 4, 6, on ? s[1] : 'rgba(255,255,255,0.05)', on ? null : 'rgba(255,255,255,0.14)', 1); } });
      function look(p) { return z.map(function (k) { return E.tone(E.at(o, k, p[0], p[1], 3), TOP[k], 0.72); }); } function far(a, b) { return Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]), Math.abs(a[2] - b[2])); }
      var f = look(SPOTS.field), w = look(SPOTS.pond), d = far(f, w); [['שדה', SPOTS.field], ['בריכה', SPOTS.pond]].forEach(function (s) { E.mark(ctx, P.X(s[1][0]), P.Y(s[1][1]), '#FFFFFF', s[0]); });
      say('ההבדל הגדול ביותר בין השדה לבריכה: <b>' + K.fmt(d * 100) + '%</b> מהסולם. ' + (d < 0.12 ? 'קשה מאוד להבדיל ביניהם.' : d < 0.3 ? 'אפשר להבדיל, אם מסתכלים טוב.' : 'רואים את ההבדל מייד.'));
    });
  });

  /* =====================================================================================
     4. One number for every pixel: the plant index, a threshold, and an area.
     ===================================================================================== */
  Campus.sim('t1-ndvi', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), t = 0.5, nir = false, p = SPOTS.field.slice(0, 2), idx = null, wet = null, sheet = E.sheet(W, H), was = '', hist = null, box = null, area = 0, ponds = 0, gr = null;
    var s = api.slider({ label: 'סף המדד', min: 0, max: 0.95, step: 0.01, value: t, digits: 2, onInput: function (v) { t = v; } }), tg = api.toggle({ label: 'רק בהירים בתת-אדום (מעל 30%)', value: false, onChange: function (v) { nir = v; } });
    var say = L.say(api); api.note('המדד מחושב כאן לכל אחד מ-196,000 הפיקסלים. פיקסל של 10 על 10 מטר הוא עשירית דונם. בריכה מזוהה לפי התת-אדום הקצר, שמים בולעים כמעט כולו.');
    api.onState(function (q) { if (q.t != null) { t = q.t; s.set(q.t); } if (q.nir != null) { nir = q.nir; tg.set(q.nir); } if (q.p) p = (SPOTS[q.p] || q.p).slice(0, 2); });      /* a name, or a place in the picture: [x, y] */
    api.keeps(function () { return p; }, function (v) { p = v; });
    api.grab(cv, [{ at: function () { return box ? [box.X(p[0]), box.Y(p[1])] : null; }, set: function (x, y) { if (box) p = [box.PX(K.clamp(x, box.box.x + 4, box.box.x + box.box.w - 4)), box.PY(K.clamp(y, box.box.y + 4, box.box.y + box.box.h - 4))]; api.redraw(); }, r: 24 },
      { at: function () { return gr ? [gr.X(t), gr.y1] : null; }, hit: function (x, y) { return gr && y > gr.y0 - 10 && y < gr.y1 + 20 ? Math.abs(x - gr.X(t)) : 999; }, set: function (x) { if (gr) s.set(+K.clamp(gr.XI(x), 0, 0.95).toFixed(2)); }, r: 24 }], { hint: 'גררו את הנקודה' });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.62, 0.62), sm = G[2], low = cv.low, A = G[0], R = G[1], o = E.farm(function () { api.redraw(); }), i; ctx.clearRect(0, 0, cv.w, cv.h); box = ground(cv, sm ? A : { x: 0, y: 0, w: A.w - 6, h: cv.h }); if (!o) { E.wait(ctx, A, C); return; }
      if (!idx) { idx = new Float32Array(W * H); wet = new Uint8Array(W * H); hist = new Float32Array(48); for (i = 0; i < W * H; i++) { idx[i] = (o.nir[i] - o.red[i]) / (o.nir[i] + o.red[i] + 1e-6); wet[i] = o.swir[i] < 0.05 ? 1 : 0; hist[K.clamp(Math.floor(idx[i] * 48), 0, 47)]++; } }
      if (was !== t + '/' + nir) { was = t + '/' + nir; area = 0; ponds = 0; var e = E.eye(o, 'farm').d, d = sheet.d; for (i = 0; i < W * H; i++) { var on = idx[i] >= t && (!nir || o.nir[i] > 0.3), y = (e[4 * i] + e[4 * i + 1] + e[4 * i + 2]) / 3; if (on) { area++; if (wet[i]) { ponds++; d[4 * i] = 255; d[4 * i + 1] = 150; d[4 * i + 2] = 60; } else { var v = K.clamp((idx[i] - 0.1) / 0.8, 0, 1); d[4 * i] = 190 - 170 * v; d[4 * i + 1] = 225 - 40 * v; d[4 * i + 2] = 90 - 20 * v; } } else { d[4 * i] = d[4 * i + 1] = d[4 * i + 2] = y * 0.62; } } sheet.done(); }
      E.show(ctx, sheet.c, box); var r = E.at(o, 'red', p[0], p[1], 1), n = E.at(o, 'nir', p[0], p[1], 1), v1 = (n - r) / (n + r), dun = area * 0.1, wat = ponds * 0.1; E.mark(ctx, box.X(p[0]), box.Y(p[1]), '#FFFFFF', 'מדד ' + K.fmt(v1, 2), false, box.box);
      var x = R.x + (sm ? 8 : 14), w = R.w - (sm ? 16 : 26), y0 = R.y + (sm ? 4 : low ? -28 : 20);
      if (!sm) { if (!low) K.text(ctx, 'בנקודה שבחרתם', x + w, y0 + 6, C.text, K.LABEL, 'right', true); L.rows(ctx, x, y0 + 34, w, [['תת-אדום קרוב', E.pct(n), E.band('nir')[3]], ['אדום', E.pct(r), E.band('red')[3]]], C, low ? 20 : 24); K.text(ctx, '(' + E.pct(n).slice(0, -1) + ' \u2212 ' + E.pct(r).slice(0, -1) + ') / (' + E.pct(n).slice(0, -1) + ' + ' + E.pct(r).slice(0, -1) + ') = ' + K.fmt(v1, 2), x + w / 2, y0 + (low ? 79 : 94), C.you, K.LABEL, 'center'); }
      var hb = sm ? { x: x, y: y0, w: w * 0.5, h: R.h - 6 } : { x: x - 4, y: y0 + (low ? 90 : 112), w: w + 8, h: low ? cv.h - 118 : cv.h * 0.38 }, mx = 0; for (i = 0; i < 48; i++) mx = Math.max(mx, Math.sqrt(hist[i])); gr = L.graph(ctx, hb, { x: [0, 1], y: [0, 1], xt: sm ? [0, 0.5, 1] : [0, 0.25, 0.5, 0.75, 1], fx: function (q) { return String(q); }, pad: sm ? [6, 4, 6, 18] : [6, 22, 6, low ? 20 : 38], xn: sm || low ? '' : 'מדד הצמחייה', yn: sm ? '' : 'כמה פיקסלים בכל ערך' }, C);
      for (i = 0; i < 48; i++) { var X0 = gr.X(i / 48), X1 = gr.X((i + 1) / 48), h = (gr.y1 - gr.y0) * Math.sqrt(hist[i]) / mx; ctx.fillStyle = (i + 0.5) / 48 >= t ? '#5fd584' : 'rgba(255,255,255,0.22)'; ctx.fillRect(X0 + 0.5, gr.y1 - h, X1 - X0 - 1, h); } K.line(ctx, gr.X(t), gr.y0, gr.X(t), gr.y1, C.you, 2.5); K.dot(ctx, gr.X(t), gr.y1, 6, C.you);
      if (sm) { L.rows(ctx, x + w * 0.54, y0 + 12, w * 0.46, [['מסומן', K.fmt(dun, 0) + ' דונם', C.c], ['מתוכו מים', K.fmt(wat, 0) + ' דונם', wat > 60 ? C.b : C.text], ['תת-אדום בנקודה', E.pct(n), E.band('nir')[3]], ['אדום בנקודה', E.pct(r), E.band('red')[3]]], C, 22); }
      else { var Y = hb.y + hb.h + (low ? 15 : 24); L.rows(ctx, x, Y, w, [['שטח מסומן', K.fmt(dun, 0) + ' דונם', C.c], ['מתוכו בריכות', K.fmt(wat, 0) + ' דונם', wat > 60 ? C.b : C.text]], C, low ? 20 : 24); }
      say('מעל הסף: <b>' + K.fmt(dun - wat, 0) + '</b> דונם של צמחייה, ועוד <b>' + K.fmt(wat, 0) + '</b> דונם של בריכות שהמדד בלבל עם שדות.');
    });
  });
})();
