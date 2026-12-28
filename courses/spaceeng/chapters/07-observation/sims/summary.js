/* Space engineering, chapter 7, the summary: the camera of "our satellite" on one card, and the task that closes the course (a customer who
   wants to see twice as sharp). The harbour picture goes through the telescope, the turning of the satellite, the pixels and the noise.
   Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab), sims/01-eye.js (Eye) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, L = window.Lab, E = window.Eye, M0 = 330 / 720 * 2, W = 360, H = 240;      /* metres to a pixel, after joining squares of 2 by 2 */
  Campus.sim('sum-card', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), p = 5, o = 0.2, n = 32, z = 3, src = null, sheet = null, was = '', big = 1;
    var sp = L.log(api, { label: 'פיקסל', min: 1, max: 10, value: 5, unit: 'מטר', format: function (v) { return K.fmt(v, 1); }, onInput: function (v) { p = v; } }), so = L.log(api, { label: 'פתח הטלסקופ', min: 0.1, max: 0.6, value: 0.2, unit: 'ס"מ', format: function (v) { return E.n(v * 100, 0); }, onInput: function (v) { o = v; } });
    var sn = L.log(api, { label: 'שורות שמחברים', min: 1, max: 128, value: 32, format: function (v) { return String(Math.round(v)); }, onInput: function (v) { n = Math.round(v); } }), sz = api.choice({ label: 'דחיסה', options: [{ value: '3', label: 'פי 3' }, { value: '6', label: 'פי 6' }], value: '3', onChange: function (v) { z = +v; } });
    var say = L.say(api); api.note('הנמל הוא צילום אוויר אמיתי (USDA NAIP). הוא עובר כאן את הטלסקופ, את הסיבוב של הלוויין (0.01 מעלות בשנייה), את הפיקסלים ואת הרעש. מסת הטלסקופ לפי כלל אצבע: 30 ק"ג ב-20 ס"מ, ופי 6 על כל הכפלה של הקוטר. השטח: מה שהקשר של פרק 6 מספיק להוריד.');
    api.onState(function (q) { if (q.p) { p = q.p; sp.set(p); } if (q.o) { o = q.o; so.set(o); } if (q.n) { n = q.n; sn.set(n); } if (q.z) { z = q.z; sz.set(String(z)); } });
    function calc() { var lines = n * 28600 * Math.pow(o / 0.2, 2) * Math.pow(p / 5, 3), smear = n * p / 6760 * 0.01 * Math.PI / 180 * 700000; return { spread: E.spread(o, 842), gain: lines, clean: E.clean(lines * 0.01), smear: smear, px: smear / p, mass: 30 * Math.pow(o / 0.2, 2.6), area: 4130 / 3360 * Math.pow(p / 5, 2) * z / 3 }; }
    function make(q) {
      if (!src) { var r = E.read('see-harbor', function () { api.redraw(); }); if (!r) return false; src = [0, 1, 2].map(function (k) { var a = new Float32Array(r.w * r.h), i, v; for (i = 0; i < a.length; i++) { v = r.d[4 * i + k] / 255; a[i] = v * v * 0.6; } return E.bin(a, r.w, r.h, 2).a; }); }
      var key = p + '/' + o + '/' + n; if (was === key) return true; was = key; var bell = E.bell(), k = Math.max(1, p / M0), out = src.map(function (a) { var b = E.soft(a, W, H, 0.36 * q.spread / M0); b = E.smear(b, W, H, q.smear / M0); return k <= 1.05 ? { a: b, w: W, h: H } : E.coarse(b, W, H, k); }), i, j, N = out[0].w * out[0].h;
      sheet = E.sheet(out[0].w, out[0].h); for (i = 0; i < N; i++) for (j = 0; j < 3; j++) { var v = out[j].a[i], e = v * q.gain; v += bell[(i * 3 + j * 17 + 5) % 65536] * Math.sqrt(e + 2500) / q.gain; sheet.d[4 * i + j] = 255 * Math.sqrt(K.clamp(v / 0.6, 0, 1)); } sheet.done(); big = k <= 1.05 ? 1 : k; return true;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.5, cv.h < 270 ? 0.28 : 0.42), sm = G[2], A = G[0], R = G[1], q = calc(); ctx.clearRect(0, 0, cv.w, cv.h); var Z = [165, 78, 175, 125], P = E.place(sm ? A : { x: 0, y: 0, w: A.w - 6, h: cv.h }, Z[2], Z[3], 'fill'); P.x -= Z[0] * P.k; P.y -= Z[1] * P.k; if (!make(q)) { E.wait(ctx, A, C); return; }
      E.show(ctx, sheet.c, { x: P.x, y: P.y, w: sheet.w * big * P.k, h: sheet.h * big * P.k, box: P.box }, p < 1.2); L.pill(ctx, 'רכב: ' + Campus.one(E.n(4.6 / p, 1) + ' פיקסלים'), P.box.x + P.box.w - 8, 18, C.you, { align: 'right', h: 22 }); L.bar(ctx, P.box.x + 14, P.box.y + P.box.h - 14, M0 / P.k, 70, '#FFFFFF');
      function col(ok, near) { return ok ? C.c : near ? C.b : C.d; } var x = R.x + 14, w = R.w - 28, rows = [
        ['מריחת האור', K.fmt(q.spread, 1) + ' מטר, מותר ' + K.fmt(p, 1), q.spread / 8, col(q.spread <= p, q.spread <= p * 1.3), p / 8], ['אור מול רעש, שדה כהה', 'פי ' + K.fmt(q.clean, 0) + ', צריך 40', q.clean / 120, col(q.clean >= 40, q.clean >= 25), 40 / 120], ['מריחה מהסיבוב', K.fmt(q.px, 1) + ' פיקסל, מותר 1', q.px / 2.4, col(q.px <= 1, q.px <= 1.4), 1 / 2.4],
        ['מסת הטלסקופ', K.fmt(q.mass, 0) + ' ק"ג, מותר 110', q.mass / 260, col(q.mass <= 110, q.mass <= 140), 110 / 260], ['שטח ליום, מול היום', E.n(100 * q.area, 0) + '%', q.area / 1.6, C.a, 1 / 1.6]], step = (R.h - (sm ? 8 : 60)) / rows.length, y = R.y + (sm ? 14 : 62);
      if (!sm) K.text(ctx, 'כרטיס המצלמה', x + w, R.y + 26, C.you, K.LABEL, 'right', true); rows.forEach(function (r, i) { L.meter(ctx, x, y + i * step, w, r[0], r[1], K.clamp(r[2], 0, 1), r[3], C, r[4]); });
      say('פיקסל של ' + K.fmt(p, 1) + ' מטר, ופתח של ' + E.n(o * 100, 0) + ' ס"מ: האור נמרח על <b>' + K.fmt(q.spread, 1) + '</b> מטר, השדה הכהה בהיר פי <b>' + K.fmt(q.clean, 0) + '</b> מהרעש, הסיבוב מורח <b>' + K.fmt(q.px, 1) + '</b> פיקסל, והטלסקופ שוקל <b>' + K.fmt(q.mass, 0) + '</b> ק"ג. הקשר מספיק ל-<b>' + E.n(100 * q.area, 0) + '%</b> מהשטח של היום.');
    });
  });
})();
