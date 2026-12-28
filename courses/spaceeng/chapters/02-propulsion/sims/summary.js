/* Space engineering, chapter 2, summary: the propulsion card of the imaging satellite from the end of chapter 1
   (sun-synchronous, 700 km, seven years): the satellite with the tank that its engine needs, and the tanks of the four engines beside one another, on one scale.
   Needs sims/00-kit.js (window.HN02), 00-scene.js, 00-tools.js and the course kit (window.ApolloKit). */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02, S = window.Sat3, L = window.Lab;
  var BUDGET = [   // [what, m/s]
    ['תיקון אחרי ההפרדה', 30], ['שמירה על הגובה והשעה, 7 שנים', 14], ['התחמקות מפסולת, 7 שנים', 7], ['הורדה בסוף החיים', 110]
  ];
  var POWER = 400;   // W the satellite can give its thruster
  var SAT = [   // [name, Isp, thrust (N, or null = from the power), density of the stored propellant (kg per litre, rough), what it asks of the satellite]
    ['גז קר (חנקן)', 70, 2, 0.3, 'מכל גדול בלחץ של מאות אטמוספרות. בלי רעלים ובלי חום: הכי פשוט והכי בטוח.'],
    ['חד-רכיבי (הידרזין)', 225, 4, 1.0, 'מכל אחד וגז שדוחף את הדלק, מחממים נגד קיפאון, ומילוי בקרקע בחליפות מגן.'],
    ['דו-רכיבי אגיר', 320, 22, 1.2, 'שני מכלים ויותר צנרת ושסתומים. מנוע חזק יותר ממה שהמשימה צריכה.'],
    ['חשמלי, הול', 1800, null, 1.5, POWER + ' ואט מלוחות השמש, יחידת חשמל, ומכל קסנון בלחץ גבוה. תמרונים לוקחים שעות וימים.']
  ];
  /* The tanks of engine k that hold vol litres, about the point at: round, with the weld around their middle. Two for the engine that carries fuel and oxidizer. */
  var LOOK = [['#b9c2ce'], ['#a9b2bf'], ['#c98b52', '#8ea9c9'], ['#4c5564']];
  function tanks(k, vol, at) {
    var L2 = LOOK[k], n = L2.length, r = Math.pow(vol / n / 1000 * 3 / 4 / Math.PI, 1 / 3), it = [];
    L2.forEach(function (c, i) { var p = S.add(at, [(i - (n - 1) / 2) * r * 2.14, 0, 0]); it.push({ id: 'tank', m: 'ball', M: S.mat(p, null, [r, r, r]), sz: [r, r, r], c: c, metal: 0.82, r: 0.3 }, { id: 'tank', m: 'rod', M: S.mat(p, null, [r * 1.025, r * 1.025, r * 0.07]), sz: [r, r, r * 0.07], c: '#6d7784', metal: 0.85, r: 0.35 }); });
    return it;
  }
  /* The satellite as a glass box with nothing inside but the tank, and its engine at work. */
  var IN = {}; 'w1 w2 w3 w4 rodx rody rodz tube battery computer gyro tx tank'.split(' ').forEach(function (n) { IN[n] = 1; });
  function sat(k, vol) {
    var hide = Object.assign({}, IN), x = vol > 120 ? 0 : -0.2; if (k === 3) hide.thr = hide.plume = 1;
    var it = S.sat({ wing: 28, open: 1, fire: { t1: 1, t2: 1, t3: 1, t4: 1 }, hide: hide }).concat(tanks(k, vol, [0, 0, 0]).map(function (i) { return Object.assign({}, i, { M: S.mm(S.mat([x, 0, 0], S.turn([0, 0, 1], 90), 1), i.M) }); }));
    it.forEach(function (i) { if (i.id === 'plume') { i.c = ['#dfe9f5', '#ffd9a8', '#8fb4ff'][k]; i.a *= [0.7, 0.9, 1.2][k]; } });
    if (k === 3) { var q = S.turn([0, 1, 0], -90); it.push({ m: 'rod', M: S.mat([-0.54, 0, 0], q, [0.11, 0.11, 0.08]), sz: [0.11, 0.11, 0.08], c: '#59616d', metal: 0.8, r: 0.4 }, { m: 'ring', M: S.mat([-0.59, 0, 0], q, [0.075, 0.075, 0.2]), sz: [0.075, 0.075, 0.2], c: '#9fb6ff', e: '#7f9dff', ek: 1 }, { m: 'cone', M: S.mat([-0.6, 0, 0], q, [0.3, 0.3, 1.15]), sz: [0.3, 0.3, 1.15], k: 7, c: '#8fa6ff', a: 0.62 }); }
    return it;
  }
  /* A picture that is painted again only when its key changes. */
  function memo() { var own = document.createElement('canvas'), last = null; return function (key, ctx, fn) { var c = ctx.canvas, x; key = [c.width, c.height, key].join('|'); if (key !== last) { last = key; own.width = c.width; own.height = c.height; x = own.getContext('2d'); x.setTransform(ctx.getTransform()); fn(x); } ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(own, 0, 0); ctx.restore(); }; }

  Campus.sim('sum-card', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), ei = 1;
    var ec = api.choice({ label: 'ההנעה', options: SAT.map(function (s, k) { return { value: k, label: s[0].split(' (')[0] }; }), value: 1, onChange: function (v) { ei = +v; } });
    var sm = api.slider({ label: 'מרווח ביטחון בתקציב', min: 0, max: 50, step: 5, value: 20, unit: '%', digits: 0 });
    var sd = api.slider({ label: 'מסה יבשה של הלוויין', min: 300, max: 600, step: 10, value: 400, unit: 'ק"ג', digits: 0 });
    var out = api.readout();
    api.note('המכלים מצוירים באותו קנה מידה. התקציב קבוע: ארבעת הסעיפים של לוויין הצילום מפרק 1. נפח המכל מחושב בצפיפות משוערת של הדלק כפי שהוא מאוחסן, בלי מקום ריק ובלי גז הדחיסה.');
    api.onState(function (s) { if (s.e != null) { ei = s.e; ec.set(s.e); } if (s.mg != null) sm.set(s.mg); if (s.dry) sd.set(s.dry); });
    function card(k) {
      var s = SAT[k], dv = BUDGET.reduce(function (a, b) { return a + b[1]; }, 0) * (1 + sm.value / 100), c = H.cOf(s[1]);
      var prop = sd.value * (Math.exp(dv / c) - 1), F = s[2] || 2 * 0.55 * POWER / c, m = sd.value + prop;
      return { s: s, dv: dv, prop: prop, F: F, vol: prop / s[3], avoid: m * 1 / F, dispose: m * 110 / F };
    }
    /* A press on a tank chooses its engine. */
    var row = null; api.drag(cv, { low: true, start: function (x, y) { if (!row || y < row.y - 6) return false; ec.set(K.clamp(3 - Math.floor((x - row.x) / row.w * 4), 0, 3)); return true; } });
    var still = memo();
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, sm = L.small(cv), all = SAT.map(function (s, k) { return card(k); }), r = all[ei], f = K.fmt, low = h < 210;
      /* the satellite and the numbers beside one another, and the four tanks under both, along the whole width */
      var T = K.clamp(h * 0.34, 62, 210), A = { x: sm ? w * 0.5 : 4, y: 0, w: w * 0.5 - 4, h: h - T - 6 }, R = sm ? { x: 4, y: 0, w: w * 0.5 - 8, h: h - T - 6 } : { x: w * 0.5 + 12, y: 0, w: w * 0.5 - 26, h: h - T - 6 }, B = { x: 0, y: h - T, w: w, h: T };
      row = B; ctx.clearRect(0, 0, w, h);
      var lab = 32, q = { x: B.x, y: B.y, w: B.w, h: B.h - lab }, p = Math.min(q.h / 2 / 0.62, B.w / 8 / 0.6);      /* pixels to a metre: one scale for the four, with room for the largest tank the sliders allow */
      still([w, h, ei, Math.round(r.vol * 10), Math.round(all[0].vol)].join(), ctx, function (g) {
        var cam = S.orbitCam({ x: A.x, y: A.y, w: A.w, h: A.h, yaw: 212, pitch: 18, dist: 11, fov: A.w > A.h * 1.6 ? 13.2 : 13.2 * A.h * 1.6 / A.w, at: [-0.28, -0.26, 0.02] });
        S.draw(g, { cam: cam, items: sat(ei, r.vol), sun: [-0.45, 0.5, -0.72], shine: 0.45, amb: 0.3, shadow: 0 });
        var c2 = S.camera({ x: q.x, y: q.y, w: q.w, h: q.h, eye: [0, -24, 5], at: [0, 0, 0], up: [0, 0, 1], fov: 2 * Math.atan(q.h / 2 / p / Math.hypot(24, 5)) * 180 / Math.PI, fit: q.w / q.h }), it = [];
        all.forEach(function (o, k) { it = it.concat(tanks(k, o.vol, [(1.5 - k) * B.w / 4 / p, 0, 0])); });
        S.draw(g, { cam: c2, items: it, sun: [-0.45, -0.6, 0.75], shine: 0.4, amb: 0.3, shadow: 0 });
      });
      all.forEach(function (o, k) {
        var x = B.x + B.w * (3.5 - k) / 4, on = k === ei, n = o.s[0].split(' (')[0].replace(' אגיר', ''); if (on) L.round(ctx, x - B.w / 8 + 3, B.y + 1, B.w / 4 - 6, B.h - 2, 12, C.you.slice(0, 7) + '1f');
        K.text(ctx, n, x, h - 24, on ? C.text : C.muted, K.SMALL, 'center', true); K.text(ctx, f(o.prop, o.prop < 10 ? 1 : 0) + ' ק"ג', x, h - 9, on ? C.you : C.muted, on ? K.LABEL : K.SMALL, 'center', true);
      });
      var rows = [['תקציב Δv עם מרווח', f(r.dv, 0) + ' מ\'/ש'], ['דחף סגולי', f(r.s[1]) + ' שניות'], ['דלק, מהמסה היבשה', f(r.prop / sd.value * 100, 1) + '%'], ['נפח המכל, בקירוב', f(r.vol, r.vol < 10 ? 1 : 0) + ' ליטר'], ['דחף', r.F < 1 ? f(r.F * 1000, 0) + ' מיליניוטון' : f(r.F, 0) + ' ניוטון'], ['התחמקות של 1 מ\'/ש', H.span(r.avoid)], ['ההורדה בסוף החיים', H.span(r.dispose)]];
      if (low) rows = [rows[0], rows[3], rows[5], rows[6]];
      if (!sm) K.text(ctx, 'כרטיס ההנעה: לוויין צילום, 700 ק"מ, 7 שנים', R.x + R.w, 20, C.you, K.LABEL, 'right', true);
      var top = sm ? 12 : 60, st = Math.min(sm ? 34 : 44, (R.h - top - (sm ? 4 : 20)) / (rows.length - (sm ? 0.5 : 1))); L.rows(ctx, R.x, top, R.w, rows, C, st);
      out.set('<b>מה זה דורש מהלוויין:</b> ' + r.s[4] + (ei === 0 && r.vol > 524 ? ' <b>המכל כבר רחב מגוף הלוויין.</b>' : ''));      // a ball of 524 litres is one metre wide, as the body
    });
  });
})();
