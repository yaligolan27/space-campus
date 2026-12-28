/* Space engineering, chapter 7, the end of the course: the whole satellite. The customer does not ask for parts but for a sharper pixel, for more area or for more years, and each of
   the three makes other parts grow. The numbers are those of the seven chapters, and their sum is the mass at launch.
   Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, X = [1, 0, 0], Y = [0, 1, 0], STEEL = '#9aa3b0', MORE = '#f5a623', LESS = '#5aa9e6', LEAN = 40;
  var ROOM = 500, LINK = 4.9;      /* what the launcher takes, in kg; how many times today's bits the link of chapter 6 can bring down (16 states, twice the compression, all of its minutes) */

  /* the two wings for an area of cells in m2: how wide and how long each of them is (as in chapter 3) */
  function wing(area) { var one = area / 2, r = Math.min(5.5, 1.56 * Math.pow(Math.max(one, 0.05), 0.45)), w = Math.sqrt(one / r); if (one <= 1.6) w = Math.min(0.8, Math.sqrt(one)); return { w: w, l: one / w }; }
  function far(g) { return Math.pow(0.72 + g.l / 2, 2) + g.l * g.l / 12; }
  /* What the satellite has to be for a pixel of p metres, A times today's area in a day, and T years: the telescope as in the card of the camera (here, and chapter 7), the electricity
     and the wear of cells and battery as in chapter 3, the radiator as in 5, wheels as in 4, fuel as in 1 and 2. All masses in kg. A wing weighs 4 kg for a square metre, and the
     frame is a quarter of the dry mass, so that whatever is added makes it grow too. 233.8 kg are what no request changes. */
  function plan(p, A, T) {
    var o = Math.max(0.2, 1.04 * Math.max(0.72 / p, 0.2 * Math.sqrt(0.2312 * Math.pow(5 / p, 3)))), bits = A * Math.pow(5 / p, 2), avg = 155 + 30 * A * 5 / p + 6.1 * bits, P = (avg + 9) * 1.2;
    var area = 2 * P / 240.12 * Math.pow(0.985, 7 - T), n = T * 365.25 * 1440 / 98.6, deep = 0.8 * Math.pow(1500 / n, 1 / 2.313), bat = P * 35 / 60 / 0.9 / deep / 130, rad = 0.6 * (avg + 14) / 205.1, tel = 30 * Math.pow(o / 0.2, 2.6);
    var k = Math.exp((140 + 3 * T) * 1.2 / 2207) - 1, dry = 400, whl = 20, g = wing(area), g0 = wing(2), i;
    for (i = 0; i < 24; i++) { whl = 4 * (1.2 + 0.7 / 30 * (58 * dry / 400 + 62 * area * far(g) / 2 / far(g0))) + 4.05; dry = (233.8 + tel + 4 * area + bat + 3.6 * rad + whl) / 0.75; }
    return { tel: tel, bits: bits, wing: 4 * area, bat: bat, rad: 3.6 * rad, whl: whl, box: dry * 0.25, fuel: dry * k, all: dry * (1 + k) };
  }
  var NOW = plan(5, 1, 7);

  /* The parts that can grow, in the order in which one makes the other grow: name, place of the word that names it on a wide drawing [side, row] and on a small one [x, y, side], point on the satellite. */
  var PARTS = [
    ['tel', 'טלסקופ', [1, 3], [0.97, 0.93, 'right'], [0, 0, 0.92]], ['bits', 'קשר', [-1, 3], [0.03, 0.93, 'left'], [0.33, -0.3, 0.8]], ['wing', 'לוחות', [-1, 1], [0.03, 0.2, 'left'], [0, -1.3, 0]], ['bat', 'סוללה', [1, 1], [0.97, 0.2, 'right'], [0.3, 0.3, 0.1]],
    ['rad', 'מקרן', [-1, 2.5], [0.03, 0.82, 'left'], [-0.2, -0.52, 0.2]], ['whl', 'גלגלים', [-1, 0], [0.03, 0.06, 'left'], [-0.1, 0, -0.36]], ['box', 'שלד', [1, 0], [0.97, 0.06, 'right'], [-0.5, 0.5, -0.6]], ['fuel', 'דלק', [1, 2], [0.97, 0.82, 'right'], [-0.22, 0.1, 0.26]]];
  var OF = { camera: 'tel', tube: 'tel', dish: 'bits', w1: 'whl', w2: 'whl', w3: 'whl', w4: 'whl', tank: 'fuel', battery: 'bat' };

  Campus.sim('sum-whole', function (host, api) {
    var C = api.colors, cv = L.canvas(api, K.narrow() ? 0.79 : 0.56), p = 5, A = 1, T = 7, see = {}, past = [], clock = 0;
    var sp = L.log(api, { label: 'פיקסל', min: 2, max: 5, value: 5, unit: 'מטר', format: function (v) { return K.fmt(v, 1); }, onInput: function (v) { p = v; ask(); } });
    var sa = L.log(api, { label: 'שטח ביום', min: 0.5, max: 3, value: 1, unit: '%', format: function (v) { return K.fmt(v * 100, 0); }, onInput: function (v) { A = v; ask(); } });
    var st = api.slider({ label: 'שנים בחלל', min: 4, max: 15, step: 1, value: 7, digits: 0, unit: '', onInput: function (v) { T = v; ask(); } });
    var say = L.say(api), eye = L.view(api, cv, { yaw: -142, pitch: 16, dist: 5.6, at: [0, 0, 0.1], fov: 34, min: -50, max: 60 });
    api.note('המסות הן הערכה: לוחות 4 ק"ג למטר רבוע, סוללה 130 ואט-שעה לק"ג, ושלד של רבע מהמסה בלי הדלק. גיבוי לחלקים שמתקלקלים לא נספר, ולכן שנים נוספות עולות במציאות יותר. הקשר מגיע לפי 4.9 כשמנצלים בו הכול: 16 מצבים, דחיסה כפולה וכל 172 הדקות ביממה.');
    PARTS.forEach(function (k) { see[k[0]] = NOW[k[0]]; });
    /* A change goes through the satellite like a wave: each part answers a moment after the one that made it grow. */
    function ask() { past.push([clock, plan(p, A, T)]); if (L.STILL) settle(); }
    function settle() { var q = plan(p, A, T); past = []; PARTS.forEach(function (k) { see[k[0]] = q[k[0]]; }); }
    api.onState(function (q) { if (q.p) { p = q.p; sp.set(p); } if (q.a) { A = q.a; sa.set(A); } if (q.t) { T = q.t; st.set(T); } ask(); });
    api.loop(function (dt) {
      if (!dt || !past.length) return; clock += dt; var on = false;
      PARTS.forEach(function (k, i) { var q = null, j; for (j = past.length - 1; j >= 0 && !q; j--) if (past[j][0] <= clock - i * 0.16) q = past[j][1]; if (!q) { on = true; return; } var d = q[k[0]] - see[k[0]]; if (Math.abs(d) < 0.001 * NOW[k[0]]) see[k[0]] = q[k[0]]; else { see[k[0]] += d * Math.min(1, dt * 7); on = true; } });
      if (clock - past[past.length - 1][0] < PARTS.length * 0.16) on = true; if (!on) past = []; api.redraw();
    });
    function grown(k) { return see[k] / NOW[k] - 1; }
    function tint(k) { var g = grown(k), a = Math.abs(g); return a < 0.03 ? null : S.mixHex('#6b6f78', g > 0 ? MORE : LESS, K.clamp(0.4 + (a - 0.03) * 2.2, 0, 1)); }
    function lit(i, c) { if (c) { i.c = c; i.e = c; i.ek = 0.34; i.metal = Math.min(i.metal || 0, 0.25); i.r = 0.55; i.k = i.k === 4 ? 0 : i.k; } return i; }
    function about(i, at, k) { i.M = S.mm(S.mat(at, null, k), S.mm(S.mat(S.scale(at, -1), null, 1), i.M)); }
    function body() {
      var it = S.sat({ open: 1, dish: [20, 25], hide: { wingL: 1, wingR: 1, plume: 1, gyro: 1, tx: 1, rodx: 1, rody: 1, rodz: 1, suns: 1, mag: 1, gps: 1 } }), z = Math.pow(see.tel / 30, 1 / 2.6), g = wing(see.wing / 4), len = g.l / 2, turn = S.turn(Y, LEAN), h = see.rad / 3.6 / 0.8;
      function put(id, m, at, q, s, o) { it.push(Object.assign({ id: id, m: m, M: S.mat(at, q, s), sz: s }, o)); }
      it.forEach(function (i) {
        if (i.id === 'camera') about(i, [0, 0, 0.6], [z, z, 1 + (z - 1) * 0.35]); if (i.id === 'tube') about(i, [0.02, 0, 0.6], [z, z, 1]);
        if (i.id === 'tank') about(i, [-0.22, 0, 0.02], Math.pow(see.fuel / NOW.fuel, 1 / 3)); if (i.id === 'battery') about(i, [0.3, 0.3, 0.02], [1, 1, see.bat / NOW.bat]);
        if (OF[i.id] && i.k !== 6) lit(i, tint(OF[i.id]));
      });
      [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (a) { [[[a[0] * 0.5, a[1] * 0.5, 0], [0.026, 0.026, 1.22]], [[a[0] * 0.5, 0, a[1] * 0.6], [0.026, 1.02, 0.026]], [[0, a[0] * 0.5, a[1] * 0.6], [1.02, 0.026, 0.026]]].forEach(function (b) { put('frame', 'box', b[0], null, b[1], lit({ c: STEEL, metal: 0.7, r: 0.45 }, tint('box'))); }); });
      put('rad', 'box', [0, -0.512, 0], null, [0.8, 0.014, h], lit({ k: 4, c: '#e8ebf0', metal: 0.35, r: 0.16, rep: [Math.max(1, Math.round(h * 9)), 8] }, tint('rad')));
      [1, -1].forEach(function (s) {
        put('wing', 'rod', [0, s * 0.62, 0], S.turn(X, 90), [0.022, 0.022, 0.24], { c: STEEL, metal: 0.8, r: 0.35 });
        for (var k = 0; k < 2; k++) { var c = [0, s * (0.74 + (k + 0.5) * len), 0]; put('wing', 'box', S.add(c, S.apply(turn, [0, 0, 0.004])), turn, [g.w, len - 0.016, 0.018], lit({ c: '#c9ccd2', r: 0.6, metal: 0.05 }, tint('wing'))); put('wing', 'plate', S.add(c, S.apply(turn, [0, 0, -0.0066])), turn, [g.w * 0.95, len - 0.05, 1], { k: 2, c: '#16315f', metal: 0.55, r: 0.2, rep: [10, Math.max(3, Math.round(len / 0.09))] }); }
      });
      return it;
    }
    /* the size that a part has today, as a thin line on the part that grew */
    function was(ctx, cam) {
      var g = wing(2), turn = S.turn(Y, LEAN), x = g.w / 2;
      if (Math.abs(grown('wing')) > 0.03) [1, -1].forEach(function (s) { S.path(ctx, cam, [[-x, 0.74], [x, 0.74], [x, 0.74 + g.l], [-x, 0.74 + g.l], [-x, 0.74]].map(function (a) { return S.add([0, s * a[1], 0], S.apply(turn, [a[0], 0, -0.02])); }), '#dfe7f2', 1.3); });
    }
    /* how many bits come down, against today: three times as many, or a half of them */
    function bits(v, b) { return v < 0.98 ? b[0] + K.fmt(v * 100, 0) + '%' + b[1] + ' מהביטים' : 'פי ' + b[0] + K.fmt(v, 1) + b[1] + ' ביטים'; }
    function num(v) { v = Math.abs(v); return K.fmt(v, v < 9.95 ? 1 : 0); }
    api.onDraw(function () {
      var ctx = cv.ctx, W = cv.w, foot = 46, H = cv.h - foot, small = L.small(cv) && !cv.low, q = plan(p, A, T), cam, all = 0, f = small ? K.SMALL : K.LABEL; ctx.clearRect(0, 0, W, cv.h);
      /* as near as the words at its sides allow, and further away when the wings grow */
      var long = (0.74 + wing(see.wing / 4).l) / 1.99, near = small ? Math.max(5.6, 9.6 * H / W) : Math.max(4.3, 7.1 * H / Math.max(60, W - 300));
      cam = eye({ x: 0, y: 0, w: W, h: H }, { dist: near * (0.35 + 0.65 * long), shift: [small ? 0.035 : 0.01, 0] }); S.draw(ctx, { cam: cam, items: body(), sun: S.unit([-0.4, -0.6, -0.7]), shine: 0.35, amb: 0.34, shadow: 2.6 }); was(ctx, cam);
      PARTS.forEach(function (k) {
        var g = grown(k[0]), d = see[k[0]] - NOW[k[0]], u = K.clamp((Math.abs(g) - 0.03) / 0.012, 0, 1); if (k[0] !== 'bits') all += d; if (!u) return;
        var over = k[0] === 'bits' && see.bits > LINK, s = k[1] + ': ' + (k[0] === 'bits' ? bits(see.bits, ['', '']) + (over ? ', יותר מדי' : '') : (d > 0 ? 'עוד ' : 'פחות ') + num(d) + ' ק"ג'), c = over ? C.d : d > 0 ? C.you : C.a, at = cam.at(k[4]), w = L.wide(ctx, s, f), x, y, side;
        if (small) { x = k[3][0] * W; y = k[3][1] * H; side = k[3][2]; } else { side = k[2][0] < 0 ? 'left' : 'right'; x = side === 'left' ? 14 : W - 14; y = 18 + k[2][1] * (H - 34) / 3; }
        ctx.save(); ctx.globalAlpha = u; var in0 = side === 'left' ? x : x - w, in1 = in0 + w, x1 = side === 'left' ? in1 + 6 : in0 - 6, y1 = y; if (at[0] > in0 && at[0] < in1 && Math.abs(at[1] - y) > 24) { x1 = at[0]; y1 = y + (at[1] > y ? 11 : -11); } K.line(ctx, x1, y1, at[0], at[1], c.slice(0, 7) + '99', 1.2); K.dot(ctx, at[0], at[1], 2.6, c); K.text(ctx, s, x, y, c, f, side, true); ctx.restore();
      });
      /* the mass at launch, in the colours of the parts: what there is today (grey), what the request added or saved, and what the launcher takes */
      var x0 = 14, w0 = W - 28, y0 = H + 14, full = 780, m = NOW.all + all, by = y0 + 13, X1 = function (v) { return x0 + w0 * (1 - v / full); };
      K.text(ctx, 'מסה בשיגור', x0 + w0, y0, C.muted, K.SMALL, 'right', true); K.text(ctx, K.fmt(m, 0) + ' מתוך ' + ROOM + ' ק"ג', x0, y0, m > ROOM ? C.d : C.text, K.LABEL, 'left', true);
      L.round(ctx, x0, by, w0, 8, 4, C.line.slice(0, 7) + '33'); L.round(ctx, X1(Math.min(m, NOW.all)), by, w0 - (X1(Math.min(m, NOW.all)) - x0), 8, 4, C.muted);
      if (Math.abs(m - NOW.all) > 0.5) L.rect(ctx, X1(Math.max(m, NOW.all)), by, Math.abs(X1(NOW.all) - X1(m)), 8, m > ROOM ? C.d : m > NOW.all ? C.you : C.a);
      K.line(ctx, X1(ROOM), by - 4, X1(ROOM), by + 12, C.text, 2);
      var more = Math.round(q.all) - Math.round(NOW.all), tel = Math.round(q.tel - NOW.tel);
      say('הלוויין שוקל בשיגור <b>' + K.fmt(q.all, 0) + '</b> ק"ג' + (more ? ', ' + Math.abs(more) + (more > 0 ? ' יותר' : ' פחות') + ' מהיום' + (tel > 0 ? '. ' + tel + ' מהם בטלסקופ' : '') : ', כמו היום') + '. צריך להוריד ' + (Math.abs(q.bits - 1) < 0.02 ? 'אותו מספר ביטים' : bits(q.bits, ['<b>', '</b>']) + (q.bits < 1 ? ' של היום' : '')) + ', והקשר יכול עד פי ' + LINK + '.');
    });
  });
})();
