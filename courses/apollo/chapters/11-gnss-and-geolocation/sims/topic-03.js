/* Chapter 11, topic 3: error sources and geometry. The error budget, multipath in a street, crossing bands, dilution of precision. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH11, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;

  /* ---- a representative error budget (1 sigma, metres) for one satellite; fact log f19-f23 ---- */
  var SHELL = 350;                                                   // km, height of the thin-shell ionosphere
  function ionoMap(el) { var s = K.RE / (K.RE + SHELL) * Math.cos(el * D2R); return 1 / Math.sqrt(1 - s * s); }   // slant factor, 1 overhead
  function tropoMap(el) { var s = Math.sin(el * D2R); return 1.001 / Math.sqrt(0.002001 + s * s); }              // about 1/sin(el)
  function mpMap(el) { var c = Math.cos(el * D2R); return 1 + 1.5 * c * c; }                                     // low satellites reflect more
  var NOISE_DUAL = 2.6;          // the ionosphere-free combination of L1 and L5 amplifies receiver noise about 2.6 times
  function budget(el, dual, city) {
    return [
      { key: 'orbit', he: 'מסלול ושעון הלוויין', v: 1.0 },
      { key: 'iono', he: 'יונוספרה', v: dual ? 0.05 * ionoMap(el) : 2.5 * ionoMap(el) },
      { key: 'tropo', he: 'טרופוספרה', v: 0.3 * tropoMap(el) },
      { key: 'mp', he: 'ריבוי נתיבים', v: (city ? 5 : 0.5) * mpMap(el) },
      { key: 'noise', he: 'רעש המקלט', v: 0.3 * (dual ? NOISE_DUAL : 1) }
    ];
  }
  function rss(b) { return Math.sqrt(b.reduce(function (s, x) { return s + x.v * x.v; }, 0)); }

  /* =====================================================================================
     1. Error budget: what happens to the signal on its way, satellite by satellite, in metres of range.
     ===================================================================================== */
  Campus.sim('t3-budget', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.5);
    var fr = api.choice({ label: 'מקלט', value: 1, options: [{ value: 1, label: 'תדר אחד' }, { value: 2, label: 'שתי תדירויות' }] });
    var env = api.choice({ label: 'סביבה', value: 'open', options: [{ value: 'open', label: 'שמיים פתוחים' }, { value: 'city', label: 'רחוב בעיר' }] });
    var el = api.slider({ label: 'זווית הגבהה של הלוויין', min: 5, max: 90, step: 1, value: 45, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('תקציב מייצג, בסטיית תקן אחת, בתוך הטווחים שהמקורות נותנים: מקלט חד-תדר משתמש במודל היונוספרה שבהודעת הניווט, שמוריד כמחצית מהשגיאה. בשתי תדירויות היונוספרה כמעט נעלמת, אבל החישוב מגדיל פי 2.6 את רעש המקלט. ריבוי הנתיבים ברחוב משתנה מאוד ממקום למקום.');
    api.onState(function (s) { if (s.f) fr.set(s.f); if (s.env) env.set(s.env); if (s.el != null) el.set(s.el); });
    var L = null;
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480;
      if (nar) L = { nar: nar, sx: w * 0.7, sy: h * 0.36, sr: Math.min(w * 0.6, h * 0.3), bx0: 112, bx1: w - 16, by0: h * 0.43, by1: h - 16 };
      else L = { nar: nar, sx: w * 0.38, sy: h - 26, sr: Math.min(w * 0.33, h - 52), bx0: w * 0.42 + 112, bx1: w - 20, by0: 34, by1: h - 12 };
      return L;
    }
    function satXY(e) { return [L.sx - L.sr * Math.cos(e * D2R), L.sy - L.sr * Math.sin(e * D2R)]; }
    var hand = api.grab(cv, [{ color: C.you, r: 20, at: function () { if (!L) lay(); return satXY(el.value); },
      set: function (x, y) { if (!L) lay(); el.set(H.step(Math.atan2(L.sy - y, L.sx - x) * R2D, 1, 5, 90)); } }],
      { hint: 'גררו את הלוויין בשמיים' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h; lay();
      var e = el.value, dual = fr.value === 2, city = env.value === 'city', B = budget(e, dual, city), tot = rss(B), k, nar = L.nar;
      ctx.clearRect(0, 0, w, h);
      /* the sky: the ground, the layers, and the satellite on a quarter arc */
      var gx0 = L.sx - L.sr - 10, gx1 = L.sx + 34, a155 = 155 * D2R;
      ctx.save(); ctx.fillStyle = C.d + '18'; ctx.beginPath(); ctx.arc(L.sx, L.sy, L.sr * 0.62, Math.PI, Math.PI * 1.5); ctx.arc(L.sx, L.sy, L.sr * 0.45, Math.PI * 1.5, Math.PI, true); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.save(); ctx.fillStyle = C.a + '18'; ctx.beginPath(); ctx.moveTo(L.sx, L.sy); ctx.arc(L.sx, L.sy, L.sr * 0.18, Math.PI, Math.PI * 1.5); ctx.closePath(); ctx.fill(); ctx.restore();
      K.text(ctx, 'יונוספרה', L.sx + L.sr * 0.535 * Math.cos(a155), L.sy - L.sr * 0.535 * Math.sin(a155) + 2, C.d, K.SMALL, 'center', true);
      K.text(ctx, 'טרופוספרה', L.sx - L.sr * 0.18 - 4, L.sy - 9, C.a, K.SMALL, 'right', true);
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.arc(L.sx, L.sy, L.sr, Math.PI, Math.PI * 1.5); ctx.stroke(); ctx.restore();
      K.line(ctx, gx0, L.sy, gx1, L.sy, C.muted, 1.5);
      if (city) { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(L.sx + 12, L.sy - L.sr * 0.4, 16, L.sr * 0.4); ctx.restore(); }
      var S = satXY(e);
      K.line(ctx, S[0], S[1], L.sx, L.sy - 6, C.you + '77', 1.3, [4, 4]);
      H.gsat(ctx, S[0], S[1], C.you, nar ? 0.8 : 0.9);
      H.phone(ctx, L.sx, L.sy - 9, C, nar ? 0.8 : 0.9);
      K.text(ctx, e + '°', L.sx - 16, L.sy + 12, C.muted, K.NUMS);
      /* the bars */
      var max = 12, n = B.length + 1, gap = (L.by1 - L.by0) / n, bh = Math.min(22, gap * 0.56);
      function bx(v) { return L.bx0 + (L.bx1 - L.bx0) * Math.min(v, max) / max; }
      for (k = 0; k <= max; k += 2) { K.line(ctx, bx(k), L.by0, bx(k), L.by1 - 6, 'rgba(255,255,255,0.06)', 1); if (k % 4 === 0) K.text(ctx, String(k), bx(k), L.nar ? L.by1 + 2 : L.by0 - 12, C.muted, K.NUMS); }
      var cols = { orbit: C.e, iono: C.d, tropo: C.a, mp: C.b, noise: C.c };
      B.concat([{ key: 'tot', he: 'סך הכול (UERE)', v: tot }]).forEach(function (b, j) {
        var y = L.by0 + gap * (j + 0.5), c = b.key === 'tot' ? C.you : cols[b.key];
        ctx.save(); ctx.fillStyle = c + (b.key === 'tot' ? 'dd' : 'aa'); ctx.fillRect(L.bx0, y - bh / 2, Math.max(1.5, bx(b.v) - L.bx0), bh); ctx.restore();
        K.text(ctx, b.he, L.bx0 - 8, y, b.key === 'tot' ? C.text : C.muted, K.SMALL, 'right', true);
        var lab = fmt(b.v, b.v < 1 ? 2 : 1), lx = bx(b.v) + 6;
        if (lx > L.bx1 - 30) K.text(ctx, lab, bx(b.v) - 6, y, '#000', K.NUMS, 'right');
        else K.text(ctx, lab, lx, y, C.text, K.NUMS, 'left');
      });
      K.text(ctx, 'מטרים', L.bx0 - 8, L.nar ? L.by1 + 2 : L.by0 - 12, C.muted, K.SMALL, 'right', true);
      hand.paint(ctx);
      var big = B.slice().sort(function (a, b) { return b.v - a.v; })[0];
      out.set('לוויין בהגבהה <b>' + e + '°</b>, ' + (dual ? 'מקלט <b>דו-תדרי</b>' : 'מקלט <b>חד-תדר</b>') + ', ' + (city ? '<b>ברחוב בעיר</b>' : '<b>בשמיים פתוחים</b>') + '. ' +
        'השגיאה הגדולה ביותר: <b>' + big.he + '</b>, <b>' + fmt(big.v, 1) + ' מ\'</b>. השגיאות לא מצטרפות בחיבור פשוט, כי הן בלתי תלויות: שורש סכום הריבועים נותן שגיאת טווח כוללת (UERE) של <b>' + fmt(tot, 1) + ' מ\'</b> ללוויין הזה.');
    });
  });

  /* =====================================================================================
     2. Multipath: a reflection off a wall arrives by a longer path. When the direct path is blocked, the error is the whole extra path.
     ===================================================================================== */
  var BLD = { x: -24, w: 30, h: 18 };          // m: the building behind the receiver (face at x = -24 m, 18 m tall)
  var WALL_H = 40;                             // m, the tall wall in front of the receiver
  Campus.sim('t3-multipath', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.76 : 0.46);
    var el = api.slider({ label: 'זווית הגבהה של הלוויין', min: 5, max: 85, step: 1, value: 50, unit: '°', digits: 0 });
    var dw = api.slider({ label: 'מרחק הקיר', min: 4, max: 40, step: 1, value: 15, unit: 'מ\'', digits: 0 });
    var out = api.readout();
    api.note('חתך של רחוב: הלוויין מאחורי הבניין הנמוך, והקיר הגבוה ממול. הקיר אנכי ומחזיר כמו מראה. בפועל ההחזר חלש מהאות הישיר, ויש החזרים מכמה משטחים בבת אחת.');
    api.onState(function (s) { if (s.el != null) el.set(s.el); if (s.d != null) dw.set(s.d); });
    var L = null;
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480, s = Math.min((w - 16) / 104, (h - 30) / 52);
      L = { s: s, nar: nar, ox: (w - 104 * s) / 2 + 56 * s, gy: h - 20 }; return L;
    }
    function X(x) { return L.ox + x * L.s; } function Y(y) { return L.gy - y * L.s; }
    function satP(e) { var R = 46; return [-R * Math.cos(e * D2R), R * Math.sin(e * D2R)]; }
    var hand = api.grab(cv, [
      { color: C.you, r: 20, at: function () { if (!L) lay(); var p = satP(el.value); return [X(p[0]), Y(p[1])]; },
        set: function (x, y) { if (!L) lay(); el.set(H.step(Math.atan2((L.gy - y), (L.ox - x)) * R2D, 1, 5, 85)); } },
      { color: C.b, r: 18, at: function () { if (!L) lay(); return [X(dw.value), Y(WALL_H * 0.5)]; },
        set: function (x) { if (!L) lay(); dw.set(H.step((x - L.ox) / L.s, 1, 4, 40)); } }
    ], { hint: 'גררו את הלוויין או את הקיר' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h; lay();
      var e = el.value, d = dw.value, t = Math.tan(e * D2R), extra = 2 * d * Math.cos(e * D2R), nar = L.nar;
      var blocked = -BLD.x * t < BLD.h;                                   // the direct ray passes below the building's top corner
      var ry = d * t, refl = ry < WALL_H && (2 * d - BLD.x) * t > BLD.h;   // reflection point on the wall, and the incoming ray clears the building
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, 0, L.gy, w, L.gy, C.muted, 1.5);
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fillRect(X(BLD.x - BLD.w), Y(BLD.h), BLD.w * L.s, BLD.h * L.s);
      ctx.fillStyle = C.b + '33'; ctx.fillRect(X(d), Y(WALL_H), 7 * L.s, WALL_H * L.s); ctx.restore();
      K.line(ctx, X(d), Y(0), X(d), Y(WALL_H), C.b, 2);
      /* the rays come in parallel from the satellite's direction */
      var far = 70, ux = -Math.cos(e * D2R), uy = Math.sin(e * D2R);
      if (blocked) {
        var hitx = BLD.x, hity = -BLD.x * t;                                 // where the direct ray meets the building face
        K.line(ctx, X(hitx + ux * far), Y(hity + uy * far), X(hitx), Y(hity), C.a, 2);
        K.line(ctx, X(hitx), Y(hity), X(0), Y(0), C.bad + 'aa', 1.6, [3, 4]);
        K.text(ctx, '✕', X(hitx), Y(hity), C.bad, K.LABEL);
      } else K.line(ctx, X(ux * far), Y(uy * far), X(0), Y(0), C.a, 2.2);
      if (refl) {
        K.line(ctx, X(d + ux * far), Y(ry + uy * far), X(d), Y(ry), C.b, 2);
        K.arrow(ctx, X(d), Y(ry), X(0), Y(0), C.b, 2);
      }
      var S = satP(e);
      H.gsat(ctx, X(S[0]), Y(S[1]), C.you, nar ? 0.8 : 0.95);
      H.phone(ctx, X(0), Y(0) - 9, C, nar ? 0.8 : 0.95);
      K.text(ctx, d + ' מ\'', X(d / 2), Y(0) + 12, C.muted, K.NUMS);
      K.line(ctx, X(0), Y(0) + 4, X(d), Y(0) + 4, C.muted + '88', 1);
      hand.paint(ctx);
      var msg;
      if (!refl && !blocked) msg = 'האות הישיר מגיע, והקיר לא מחזיר אליכם: ההחזר פוגע ' + (ry >= WALL_H ? 'מעל הקיר' : 'בבניין') + '. אין כאן ריבוי נתיבים.';
      else if (!refl && blocked) msg = 'הקו הישיר חסום, וגם ההחזר לא מגיע: המקלט <b>לא רואה</b> את הלוויין הזה.';
      else if (blocked) msg = '<span class=\'c-bad\'>הקו הישיר חסום</span>. מגיע רק <span class=\'c-b\'>ההחזר מהקיר</span>, והמקלט מודד את הדרך הארוכה שלו: השגיאה היא כל הדרך העודפת, <b>' + fmt(extra, 1) + ' מ\'</b>. אין לו שום דרך לדעת זאת מהאות עצמו.';
      else msg = '<span class=\'c-a\'>האות הישיר</span> מגיע, ו<span class=\'c-b\'>ההחזר מהקיר</span> מגיע אחריו, בדרך ארוכה יותר ב-<b>' + fmt(extra, 1) + ' מ\'</b>. המקלט קולט את שניהם יחד, ושגיאת הטווח היא חלק מהדרך העודפת, לפי עוצמת ההחזר.';
      out.set('הגבהה <b>' + e + '°</b>, קיר במרחק <b>' + d + ' מ\'</b>. ' + msg);
    });
  });

  /* =====================================================================================
     3. Crossing bands: two ranges with the same error, from directions at an angle. Near the receiver each ring is a straight band.
     ===================================================================================== */
  Campus.sim('t3-bands', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.5);
    var ang = api.slider({ label: 'הזווית בין שני הכיוונים', min: 5, max: 175, step: 1, value: 30, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('הגדלה גדולה של האזור שסביב המקלט. כל מרחק נמדד בשגיאה של עד 5 מטרים לכל צד, ולכן כל טבעת היא פס ברוחב 10 מטרים. המשדרים רחוקים מאוד, ולכן הפסים כמעט ישרים.');
    api.onState(function (s) { if (s.a != null) ang.set(s.a); });
    var SIG = 5, L = null;
    function lay() { var w = cv.w, h = cv.h; L = { cx: w / 2, cy: h / 2 + 6, R: Math.min(w, h) / 2 - 26, s: Math.min(w, h) / 2 / 34 }; return L; }
    function dir2() { return Math.PI + ang.value * D2R; }                       // station 1 is to the left (angle pi), station 2 turns from it
    var hand = api.grab(cv, [{ color: C.b, r: 22, at: function () { if (!L) lay(); var a = dir2(); return [L.cx + L.R * Math.cos(a), L.cy - L.R * Math.sin(a)]; },
      set: function (x, y) { if (!L) lay(); var a = Math.atan2(L.cy - y, x - L.cx); var d = ((Math.PI - a) * R2D % 360 + 360) % 360; if (d > 180) d = 360 - d; ang.set(H.step(d, 1, 5, 175)); } }],
      { hint: 'גררו את המשדר השני סביב המקלט' });
    function strip(ctx, a, color) {                                             // band of half-width SIG perpendicular to direction a
      var ux = Math.cos(a), uy = -Math.sin(a), px = -uy, py = ux, E = 60, hw = SIG * L.s;
      ctx.save(); ctx.fillStyle = color; ctx.beginPath();
      ctx.moveTo(L.cx + ux * hw + px * E * L.s, L.cy + uy * hw + py * E * L.s); ctx.lineTo(L.cx + ux * hw - px * E * L.s, L.cy + uy * hw - py * E * L.s);
      ctx.lineTo(L.cx - ux * hw - px * E * L.s, L.cy - uy * hw - py * E * L.s); ctx.lineTo(L.cx - ux * hw + px * E * L.s, L.cy - uy * hw + py * E * L.s); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h; lay();
      var a1 = Math.PI, a2 = dir2(), th = ang.value * D2R, k;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.beginPath(); ctx.arc(L.cx, L.cy, L.R - 16, 0, TAU); ctx.clip();
      strip(ctx, a1, C.a + '40'); strip(ctx, a2, C.b + '40');
      /* the overlap: a parallelogram with sides 2 SIG / sin(theta) */
      var u1 = [Math.cos(a1), -Math.sin(a1)], u2 = [Math.cos(a2), -Math.sin(a2)], det = u1[0] * u2[1] - u1[1] * u2[0], P = [];
      [[1, 1], [1, -1], [-1, -1], [-1, 1]].forEach(function (sg) {
        var b1 = sg[0] * SIG, b2 = sg[1] * SIG, x = (b1 * u2[1] - b2 * u1[1]) / det, y = (u1[0] * b2 - u2[0] * b1) / det;
        P.push([L.cx + x * L.s, L.cy + y * L.s]);
      });
      H.fill(ctx, P, C.you + '88');
      ctx.restore();
      K.ring(ctx, L.cx, L.cy, L.R - 16, C.line, 1);
      for (k = 0; k < 2; k++) {
        var a = k ? a2 : a1, c = k ? C.b : C.a, ex = L.cx + L.R * Math.cos(a), ey = L.cy - L.R * Math.sin(a);
        K.arrow(ctx, ex - 8 * Math.cos(a), ey + 8 * Math.sin(a), L.cx + (L.R - 40) * Math.cos(a), L.cy - (L.R - 40) * Math.sin(a), c + 'aa', 1.4);
        H.mast(ctx, ex, ey, c, 1);
      }
      H.phone(ctx, L.cx, L.cy, C, 0.8);
      var bar = 10 * L.s; K.line(ctx, 14, h - 12, 14 + bar, h - 12, C.muted, 2); K.text(ctx, '10 מ\'', 14 + bar / 2, h - 24, C.muted, K.SMALL, 'center', true);
      hand.paint(ctx);
      var dl = 2 * SIG / Math.sin(th / 2), ds = 2 * SIG / Math.cos(th / 2), long = Math.max(dl, ds);
      out.set('הכיוונים לשני המשדרים נפרדים ב-<b>' + ang.value + '°</b>. כל מרחק טועה בעד <b>5 מ\'</b>, אבל <span class=\'c-you\'>אזור החיתוך</span> נמתח לאורך <b>' + fmt(long, 1) + ' מ\'</b>, ' + (long < 15 ? '<b>קטן ככל האפשר</b>: הפסים חוצים זה את זה בניצב.' : 'פי <b>' + fmt(long / (2 * SIG * Math.SQRT2), 1) + '</b> מבחיתוך ניצב. ' + (ang.value < 90 ? 'המשדרים כמעט באותו כיוון, והפסים כמעט מקבילים.' : 'המשדרים כמעט משני צדדים מנוגדים, ושוב הפסים כמעט מקבילים.')));
    });
  });

  /* =====================================================================================
     4. Dilution of precision: satellites on a sky plot. Spread out, the error is small; bunched up, it grows.
     ===================================================================================== */
  var UERE = 4;                  // m, a representative single-frequency range error (from t3-budget)
  var PRESET = {
    spread: [[0, 75], [60, 30], [130, 20], [200, 35], [270, 15], [320, 45]],
    bunch: [[20, 70], [45, 55], [70, 62], [35, 40], [60, 45], [10, 50]],
    city: [[5, 60], [185, 55], [175, 75], [355, 48], [10, 82], [190, 40]]
  };
  Campus.sim('t3-dop', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.12 : 0.5);
    var S = PRESET.spread.map(function (p) { return { az: p[0], el: p[1] }; });
    var n = api.slider({ label: 'מספר הלוויינים', min: 4, max: 6, step: 1, value: 6, unit: '', digits: 0 });
    var pre = api.choice({ label: 'סידור', value: 'spread', options: [{ value: 'spread', label: 'פזורים' }, { value: 'bunch', label: 'מקובצים' }, { value: 'city', label: 'רחוב צר' }],
      onChange: function (v) { S = PRESET[v].map(function (p) { return { az: p[0], el: p[1] }; }); } });
    var out = api.readout();
    api.note('מפת שמיים: המרכז הוא מעל הראש, השפה היא האופק, הצפון למעלה. שגיאת הטווח של כל לוויין, ' + UERE + ' מ\', היא תקציב מייצג למקלט חד-תדר. האליפסה מראה את השגיאה האופקית בסטיית תקן אחת, והפס את השגיאה האנכית.');
    api.onState(function (s) { if (s.p) pre.set(s.p); if (s.n) n.set(s.n); });
    api.keeps(function () { return S; }, function (v) { S = v; });
    var L = null, SK = null;
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480;
      if (nar) L = { nar: nar, cx: w / 2, cy: h * 0.27, R: Math.min(w * 0.38, h * 0.22), ex: w * 0.4, ey: h * 0.73, eR: Math.min(w * 0.3, h * 0.19), vx: w * 0.84, vy0: h * 0.55, vy1: h * 0.93 };
      else L = { nar: nar, cx: w * 0.27, cy: h / 2 + 4, R: Math.min(w * 0.2, h / 2 - 26), ex: w * 0.66, ey: h / 2 + 8, eR: Math.min(w * 0.17, h / 2 - 34), vx: w * 0.92, vy0: 30, vy1: h - 20 };
      return L;
    }
    function P(s) { var r = L.R * (90 - s.el) / 90; return [L.cx + r * Math.sin(s.az * D2R), L.cy - r * Math.cos(s.az * D2R)]; }
    var items = [0, 1, 2, 3, 4, 5].map(function (k) {
      return { color: [C.a, C.b, C.c, C.d, C.e, C.a][k], r: 16, off: function () { return k >= n.value; },
        at: function () { if (!L) lay(); return P(S[k]); },
        set: function (x, y) { if (!L) lay(); var dx = x - L.cx, dy = L.cy - y, r = Math.min(Math.sqrt(dx * dx + dy * dy), L.R); S[k] = { az: (Math.atan2(dx, dy) * R2D + 360) % 360, el: Math.max(5, 90 - r / L.R * 90) }; } };
    });
    var hand = api.grab(cv, items, { hint: 'גררו לוויינים בשמיים' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h; lay();
      var nar = L.nar, use = S.slice(0, n.value), D = H.dop(use), k;
      ctx.clearRect(0, 0, w, h);
      H.sky(ctx, L.cx, L.cy, L.R, C);
      [30, 60].forEach(function (e) { K.text(ctx, e + '°', L.cx + 3, L.cy - L.R * (90 - e) / 90 + 8, C.muted, '600 10px "Noto Sans Hebrew", sans-serif', 'left'); });
      if (pre.value === 'city') { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.beginPath(); ctx.arc(L.cx, L.cy, L.R, 0, TAU); ctx.rect(L.cx - L.R * 0.42, L.cy - L.R, L.R * 0.84, 2 * L.R); ctx.fill('evenodd'); ctx.restore(); K.text(ctx, 'בניינים', L.cx - L.R * 0.72, L.cy, C.muted, K.SMALL, 'center', true); K.text(ctx, 'בניינים', L.cx + L.R * 0.72, L.cy, C.muted, K.SMALL, 'center', true); }
      for (k = 0; k < use.length; k++) { var p = P(use[k]); K.line(ctx, L.cx, L.cy, p[0], p[1], 'rgba(255,255,255,0.10)', 1); H.gsat(ctx, p[0], p[1], items[k].color, nar ? 0.65 : 0.75); }
      H.phone(ctx, L.cx, L.cy, C, 0.6);
      /* the horizontal error ellipse (1 sigma) and the vertical error bar, on the same scale */
      var M = 25, sc = L.eR / M;                                                      // px per metre: the ellipse box spans +-25 m
      K.ring(ctx, L.ex, L.ey, L.eR, C.line, 1);
      K.line(ctx, L.ex - L.eR, L.ey, L.ex + L.eR, L.ey, 'rgba(255,255,255,0.08)', 1); K.line(ctx, L.ex, L.ey - L.eR, L.ex, L.ey + L.eR, 'rgba(255,255,255,0.08)', 1);
      K.text(ctx, 'אופקי', L.ex, L.ey - L.eR - 12, C.muted, K.SMALL, 'center', true);
      K.text(ctx, '±' + M + ' מ\'', L.ex + L.eR * 0.72, L.ey + L.eR * 0.9, C.muted, K.NUMS);
      K.text(ctx, 'אנכי', L.vx, L.vy0 - 12, C.muted, K.SMALL, 'center', true);
      K.line(ctx, L.vx, L.vy0, L.vx, L.vy1, C.line, 1); K.line(ctx, L.vx - 10, (L.vy0 + L.vy1) / 2, L.vx + 10, (L.vy0 + L.vy1) / 2, C.muted, 1);
      if (D) {
        var a = D.Q[0][0], b = D.Q[0][1], c = D.Q[1][1], tr = (a + c) / 2, df = Math.sqrt(Math.max(0, (a - c) * (a - c) / 4 + b * b)), l1 = tr + df, l2 = Math.max(0, tr - df), th = 0.5 * Math.atan2(2 * b, a - c);
        var r1 = Math.min(Math.sqrt(l1) * UERE * sc, L.eR * 1.6), r2 = Math.min(Math.sqrt(l2) * UERE * sc, L.eR * 1.6);
        ctx.save(); ctx.beginPath(); ctx.arc(L.ex, L.ey, L.eR, 0, TAU); ctx.clip();
        ctx.translate(L.ex, L.ey); ctx.rotate(-th); ctx.fillStyle = C.you + '55'; ctx.strokeStyle = C.you; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(0, 0, Math.max(1, r1), Math.max(1, r2), 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
        var vh = Math.min(D.v * UERE * sc, (L.vy1 - L.vy0) / 2), vm = (L.vy0 + L.vy1) / 2;
        ctx.save(); ctx.fillStyle = C.you + '88'; ctx.fillRect(L.vx - 6, vm - vh, 12, 2 * vh); ctx.restore();
      } else K.text(ctx, 'אין פתרון', L.ex, L.ey, C.bad, K.LABEL, 'center', true);
      hand.paint(ctx);
      if (!D) { out.set('עם הסידור הזה אי אפשר לפתור: הלוויינים כמעט על קו אחד בשמיים, או שיש פחות מארבעה. הזיזו לוויין הצידה.'); return; }
      var rate = D.p < 2 ? 'מצוין' : D.p < 5 ? 'טוב' : D.p < 10 ? 'בינוני' : D.p < 20 ? 'חלש' : 'גרוע';
      out.set('<span class=\'ltr\'>HDOP</span> <b>' + fmt(D.h, 1) + '</b>, <span class=\'ltr\'>VDOP</span> <b>' + fmt(D.v, 1) + '</b>, <span class=\'ltr\'>PDOP</span> <b>' + fmt(D.p, 1) + '</b> (' + rate + '). ' +
        'עם שגיאת טווח של ' + UERE + ' מ\' לכל לוויין, השגיאה האופקית כ-<b>' + fmt(D.h * UERE, 1) + ' מ\'</b> והאנכית כ-<b>' + fmt(D.v * UERE, 1) + ' מ\'</b>. ' +
        (D.v > D.h * 1.2 ? 'האנכית גדולה מהאופקית: כל הלוויינים מעל הראש, ואף אחד מתחת לרגליים.' : ''));
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Ionospheric delay: two signals cross the ionosphere; the lower frequency comes out later. */
  Campus.gloss('g-iono', function (host, api) {
    var C = api.colors, cv = api.canvas(0.45), t = 2.4;
    function xAt(tt, r, w) {                                     // position of a pulse that slows inside the layer, more for the lower frequency
      var V = (w - 50) / 2, a = w * 0.35, b = w * 0.65, t1 = (a - 10) / V, vin = V / (1 + 0.6 * r), t2 = t1 + (b - a) / vin;
      if (tt <= t1) return 10 + V * tt;
      if (tt <= t2) return a + vin * (tt - t1);
      return Math.min(w - 34, b + V * (tt - t2));
    }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, tt = t % 3.6;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = C.d + '22'; ctx.fillRect(w * 0.35, 8, w * 0.3, h - 30); ctx.restore();
      K.text(ctx, 'יונוספרה', w / 2, 18, C.d, K.SMALL, 'center', true);
      [[h * 0.38, C.a, 1, 'L1'], [h * 0.62, C.b, 1.79, 'L5']].forEach(function (r) {
        var x = xAt(tt, r[2], w);
        H.packet(ctx, Math.max(10, x - 40), r[0], x, r[0], 3, 6, r[1], 2);
        K.text(ctx, r[3], w - 14, r[0], r[1], K.SMALL);
      });
      K.text(ctx, 'השהיה ∝ \u20661/f²\u2069', w / 2, h - 11, C.text, K.SMALL, 'center', true);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
  /* Multipath: a direct ray and a reflection off a wall. */
  Campus.gloss('g-multipath', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, gy = h - 14, rx = w * 0.45, wx = w * 0.75, e = 40 * D2R, ry = gy - (wx - rx) * Math.tan(e);
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, 8, gy, w - 8, gy, C.muted, 1.5);
      ctx.save(); ctx.fillStyle = C.b + '33'; ctx.fillRect(wx, 10, 14, gy - 10); ctx.restore();
      K.line(ctx, rx - 200 * Math.cos(e), gy - 200 * Math.sin(e), rx, gy, C.a, 2);
      K.line(ctx, wx - 220 * Math.cos(e), ry - 220 * Math.sin(e), wx, ry, C.b, 2); K.arrow(ctx, wx, ry, rx, gy, C.b, 2);
      H.phone(ctx, rx, gy - 9, C, 0.8);
      K.text(ctx, 'ישיר', rx - 62, gy - 24, C.a, K.SMALL, 'center', true);      /* between the lines, so that no word lies on one */
      K.text(ctx, 'מוחזר:', rx - 5, ry - 14, C.b, K.SMALL, 'center', true); K.text(ctx, 'דרך ארוכה יותר', rx - 2, ry + 2, C.b, K.SMALL, 'center', true);
    });
  });
  /* DOP: the same range error, two skies. Spread satellites give a small ellipse, bunched ones a long one. */
  Campus.gloss('g-dop', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, R = Math.min(w / 4 - 14, h / 2 - 22);
      ctx.clearRect(0, 0, w, h);
      [['spread', w * 0.27, 'פזורים: DOP קטן'], ['bunch', w * 0.73, 'מקובצים: DOP גדול']].forEach(function (c) {
        var sk = H.sky(ctx, c[1], h / 2 - 6, R, C, false), sats = PRESET[c[0]].map(function (p) { return { az: p[0], el: p[1] }; }), D = H.dop(sats);
        sats.forEach(function (s) { var p = sk.P(s.az, s.el); K.dot(ctx, p[0], p[1], 4, C.a); });
        var a = D.Q[0][0], b = D.Q[0][1], cc = D.Q[1][1], tr = (a + cc) / 2, df = Math.sqrt((a - cc) * (a - cc) / 4 + b * b), th = 0.5 * Math.atan2(2 * b, a - cc);
        ctx.save(); ctx.translate(c[1], h / 2 - 6); ctx.rotate(-th); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 0, Math.min(R, 7 * Math.sqrt(tr + df)), Math.min(R, 7 * Math.sqrt(Math.max(0, tr - df))), 0, 0, TAU); ctx.stroke(); ctx.restore();
        K.text(ctx, c[2], c[1], h - 10, C.text, K.SMALL, 'center', true);
      });
    });
  });
})();
