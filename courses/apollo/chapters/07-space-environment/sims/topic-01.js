/* Chapter 7, topic 1: the edge of space and the residual atmosphere. Density by altitude, the Karman line, the Sun's grip on the thermosphere, atomic oxygen. */
(function () {
  'use strict';
  var K = window.ApolloKit, X = window.CH07, fmt = K.fmt;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var RHO0 = 1.225;                    // kg/m^3, sea-level density (US Standard Atmosphere 1976)
  var FAI_LINE = 100, US_LINE = 80;    // km: the FAI convention, and the 50-mile line used in the United States (80.5 km)
  var CL = 1;                          // lift coefficient assumed for the wing (a simplification, shown to the learner)
  var KAPTON_YIELD = 3.0e-24;          // cm^3 of Kapton removed per oxygen atom (NASA measurements in orbit)
  var BLANKET_UM = 25;                 // micrometres, a typical outer Kapton sheet
  /* share of atomic oxygen in the gas, by mass, from the composition of the US Standard Atmosphere 1976: [altitude km, share] */
  var AO_SHARE = [[200, 0.42], [300, 0.75], [400, 0.91], [500, 0.94], [600, 0.86], [700, 0.68]];
  var O_MASS = 16 * X.AMU;             // kg, one oxygen atom
  var ACT = ['שקטה', 'ממוצעת', 'סוערת מאוד'];
  var PLACES_LOW = [['אוורסט', 8.8, 10], ['מטוס נוסעים', 11], ['כדור פורח מחקרי', 35], ['מטאורים נשרפים', 85], ['קו קרמן', 100]];   // third value: the label sits below its line
  var PLACES_HIGH = [['קו קרמן', 100], ['תחנת החלל', 420], ['Starlink', 550], ['Sentinel-2', 786]];

  function aoShare(h) { var i = 1; while (i < AO_SHARE.length - 1 && AO_SHARE[i][0] < h) i++; var a = AO_SHARE[i - 1], b = AO_SHARE[i]; return a[1] + (b[1] - a[1]) * K.clamp((h - a[0]) / (b[0] - a[0]), 0, 1); }
  function times(r) { return r >= 9950 ? X.big(r) : fmt(X.sig(r, 2), r < 9.95 ? 1 : 0); }
  function actWord(a) { return a < 0.25 ? 'שקטה' : a < 0.75 ? 'שקטה למדי' : a < 1.25 ? 'ממוצעת' : a < 1.75 ? 'פעילה' : 'סוערת מאוד'; }
  function wingSpeed(h, w) { return Math.sqrt(2 * w * X.G0 / (X.rho(h, 1) * CL)) / 1000; }   // km/s that a wing with loading w (kg/m^2) needs at altitude h
  function crossing(w) { var lo = 0, hi = 200, k, m; for (k = 0; k < 40; k++) { m = (lo + hi) / 2; if (wingSpeed(m, w) < K.vcirc(K.RE + m)) lo = m; else hi = m; } return lo; }

  /* =====================================================================================
     1. The air column: density from the ground to 900 km. There is no edge.
     ===================================================================================== */
  Campus.sim('t1-air', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.52), h = 0, zoom = true;
    var sl = api.slider({ label: 'גובה', min: 0, max: 120, step: 1, value: 0, unit: 'ק"מ', digits: 0, onInput: function (v) { h = v; } });
    /* the toggle changes both the picture and the slider: 0-120 km in steps of 1, or 0-900 km in steps of 5 */
    var tg = api.toggle({ label: 'הגדילו: עד 120 ק"מ', value: true, onChange: function (v) {
      zoom = v; sl.el.max = v ? 120 : 900; sl.el.step = v ? 1 : 5; if (v && h > 120) sl.set(120);
    } });
    var out = api.readout();
    api.note('הציר האופקי לוגריתמי: כל שנתה היא פי אלף פחות אוויר. עד 80 ק"מ לפי האטמוספרה התקנית, ומעל 100 ק"מ לפי מודל MSISE-90 בפעילות שמש ממוצעת.');
    api.onState(function (s) { if (s.zoom != null) tg.set(s.zoom); if (s.h != null) sl.set(s.h); });
    /* the satellite on the curve can be dragged up and down: its height is the slider's altitude */
    var G = null;
    var hand = api.grab(cv, [{ at: function () { var top = zoom ? 120 : 900; return G && h <= top ? [G.X(X.rho(h, 1) / RHO0), G.Y(h)] : null; },
      set: function (x, y) { var top = zoom ? 120 : 900, st = zoom ? 1 : 5, v = (G.o.y + G.o.h - y) / G.o.h * top; sl.set(K.clamp(Math.round(v / st) * st, 0, top)); } }],
      { hint: 'גררו את הלוויין' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, top = zoom ? 120 : 900, xlo = zoom ? 1e-9 : 1e-15, dec = zoom ? 9 : 15;
      ctx.clearRect(0, 0, w, hh);
      G = X.graph(ctx, C, { x: 46, y: 26, w: w - 60, h: hh - 70, x0: xlo, x1: 3, lx: true, y0: 0, y1: top,
        xt: zoom ? [1e-9, 1e-6, 1e-3, 1] : [1e-15, 1e-12, 1e-9, 1e-6, 1e-3, 1], xf: function (v) { var e = Math.round(Math.log10(v)); return e ? X.pow10(e) : '1'; },
        yt: zoom ? [0, 20, 40, 60, 80, 100, 120] : [0, 200, 400, 600, 800], xl: 'צפיפות האוויר, ביחס לגובה פני הים', yl: 'גובה (ק"מ)' });
      /* the air itself: a strip whose opacity follows the logarithm of the density */
      var k, y0, y1, a;
      for (k = 0; k < 60; k++) {
        y0 = top * k / 60; y1 = top * (k + 1) / 60; a = K.clamp(1 + Math.log10(X.rho((y0 + y1) / 2, 1) / RHO0) / dec, 0.02, 1);
        ctx.fillStyle = C.a; ctx.globalAlpha = a * 0.85; ctx.fillRect(G.X(xlo) + 1, G.Y(y1), 12, G.Y(y0) - G.Y(y1) + 0.6);
      }
      ctx.globalAlpha = 1;
      (zoom ? PLACES_LOW : PLACES_HIGH).forEach(function (p) {
        var py = G.Y(p[1]);
        K.line(ctx, G.X(xlo) + 14, py, G.X(3), py, p[0] === 'קו קרמן' ? C.b + 'aa' : C.line, 1, [3, 4]);
        var left = Math.log(X.rho(p[1], 1) / RHO0 / xlo) / Math.log(3 / xlo) > 0.5;   // the label goes on the side away from the curve
        /* a name that stands below its line needs room above the axis; without it, it stands beside the name above (Everest beside the airliner) */
        var beside = p[2] && G.Y(0) - py < p[2] + 9;
        K.text(ctx, p[0] + ' ' + fmt(p[1], p[1] % 1 ? 1 : 0), left ? G.X(xlo) + (beside ? 134 : 20) : G.X(3) - 4, py + (beside ? -12 : p[2] || -9), p[0] === 'קו קרמן' ? C.b : C.muted, K.SMALL, left ? 'left' : 'right', true);
      });
      var pts = []; for (k = 0; k <= 180; k++) { a = top * k / 180; pts.push([X.rho(a, 1) / RHO0, a]); }
      G.pts(pts, C.a, 2.5);
      if (h <= top) {
        var r = X.rho(h, 1) / RHO0, px = G.X(r), py = G.Y(h);
        K.line(ctx, G.X(xlo), py, px, py, C.you + '88', 1.5);
        K.sat(ctx, px, py, C);
      } else K.text(ctx, 'הגובה שבחרתם מעל התמונה', w / 2, 14, C.you, K.SMALL, 'center', true);
      hand.paint(ctx);
      var ratio = RHO0 / X.rho(h, 1), n = X.ncm3(h, 1), ab = X.above(h), below;
      if (ab < 1e-8) below = 'יותר מ-<b>99.999999%</b>';
      else { var d = K.clamp(Math.ceil(-Math.log10(ab)) - 2, 0, 7); below = '<b>' + ((1 - ab) * 100).toFixed(d) + '%</b>'; }
      out.set(h === 0 ? 'בגובה פני הים יש בכל סמ"ק של אוויר כ-<b>' + X.big(n) + '</b> מולקולות. כל האטמוספרה נמצאת מעליכם.' :
        'בגובה <b>' + fmt(h) + ' ק"מ</b> האוויר דליל <b>פי ' + times(ratio) + '</b> מאשר בגובה פני הים, ובכל סמ"ק נשארו כ-<b>' + X.big(n) + '</b> חלקיקים. ' + below + ' מכל האוויר נמצאים מתחתיכם.');
    });
  });

  /* =====================================================================================
     2. Karman's argument: the speed a wing needs against the orbital speed.
     ===================================================================================== */
  Campus.sim('t1-karman', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.52), h = 11, wl = 600;
    var sh = api.slider({ label: 'גובה', min: 0, max: 150, step: 1, value: 11, unit: 'ק"מ', digits: 0, onInput: function (v) { h = v; } });
    var sw = api.slider({ label: 'עומס כנף', min: 20, max: 1000, step: 10, value: 600, unit: 'ק"ג למ"ר', digits: 0, log: true, onInput: function (v) { wl = v; } });
    var out = api.readout();
    api.note('פישוט: כנף שמקדם העילוי שלה 1 בכל מהירות, ובלי התחממות. עומס כנף הוא משקל המטוס חלקי שטח הכנף: כ-30 לדאון, כ-600 למטוס נוסעים.');
    api.onState(function (s) { if (s.w != null) sw.set(s.w); if (s.h != null) sh.set(s.h); });
    /* two handles: the point on the wing curve (its altitude), and the green crossing point, which moves with the wing loading */
    var G = null;
    function crossAt(load) { var c = crossing(load); return [G.X(c), G.Y(K.vcirc(K.RE + c))]; }
    var hand = api.grab(cv, [
      { at: function () { return G ? [G.X(h), G.Y(K.clamp(wingSpeed(h, wl), 0.01, 1000))] : null; },
        set: function (x) { sh.set(K.clamp(Math.round((x - G.o.x) / G.o.w * 150), 0, 150)); } },
      { color: C.c, at: function () { return G ? crossAt(wl) : null; },
        set: function (x, y) { var u = api.nearest(function (q) { return crossAt(20 * Math.pow(50, q)); }, 0, 1, 60, x, y); sw.set(K.clamp(Math.round(20 * Math.pow(50, u) / 10) * 10, 20, 1000)); } }
    ], { hint: 'גררו את הנקודות' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, hx = crossing(wl), vw = wingSpeed(h, wl), vo = K.vcirc(K.RE + h);
      ctx.clearRect(0, 0, w, hh);
      G = X.graph(ctx, C, { x: 44, y: 26, w: w - 58, h: hh - 70, x0: 0, x1: 150, y0: 0.01, y1: 1000, ly: true,
        xt: [0, 25, 50, 75, 100, 125, 150], yt: [0.01, 0.1, 1, 10, 100, 1000], yf: function (v) { return v < 1 ? String(v) : fmt(v); },
        xl: 'גובה (ק"מ)', yl: 'מהירות (ק"מ בשנייה)' });
      [[US_LINE, '80'], [FAI_LINE, '100']].forEach(function (p) { K.line(ctx, G.X(p[0]), G.Y(0.01), G.X(p[0]), G.Y(1000), C.muted, 1, [3, 4]); });
      K.text(ctx, 'ארה"ב', G.X(US_LINE) - 4, G.Y(1000) + 10, C.muted, K.SMALL, 'right', true);
      K.text(ctx, 'FAI', G.X(FAI_LINE) + 4, G.Y(1000) + 10, C.muted, K.SMALL, 'left');
      G.curve(function (a) { return K.vcirc(K.RE + a); }, C.b, 2.5);
      G.curve(function (a) { return wingSpeed(a, wl); }, C.a, 2.5, null, 150);
      K.text(ctx, 'מהירות מסלולית', G.X(4), G.Y(7.9) - 11, C.b, K.SMALL, 'left', true);
      if (w < 480) K.text(ctx, 'המהירות שהכנף צריכה', G.X(146), G.Y(0.2), C.a, K.SMALL, 'right', true);
      else K.text(ctx, 'המהירות שהכנף צריכה', G.X(40), G.Y(wingSpeed(40, wl)) + 16, C.a, K.SMALL, 'left', true);
      K.line(ctx, G.X(hx), G.Y(0.01), G.X(hx), G.Y(K.vcirc(K.RE + hx)), C.c, 1.5, [5, 4]);
      K.dot(ctx, G.X(hx), G.Y(K.vcirc(K.RE + hx)), 5, C.c);
      K.tag(ctx, fmt(hx) + ' ק"מ', G.X(hx), G.Y(0.01) - 12, C.c, K.SMALL, 'center', true);
      K.sat(ctx, G.X(h), G.Y(K.clamp(vw, 0.01, 1000)), C);
      hand.paint(ctx);
      var kmh = vw * 3600, sp = '<b>' + (vw < 1 ? fmt(Math.round(kmh / 10) * 10) + ' קמ"ש' : X.num(vw) + ' ק"מ בשנייה') + '</b>';
      out.set('בגובה <b>' + fmt(h) + ' ק"מ</b> הכנף צריכה לטוס ב-' + sp + ' כדי לשאת את המטוס. המהירות המסלולית שם היא <b>' + fmt(vo, 1) + ' ק"מ בשנייה</b>. ' +
        (vw < vo ? 'הכנף עדיין מספיקה: זו תעופה.' : 'הכנף צריכה יותר ממהירות מסלולית. גוף שנע כל כך מהר כבר מקיף את כדור הארץ, והכנף מיותרת.') +
        ' עם העומס הזה שתי המהירויות משתוות בגובה <b>' + fmt(hx) + ' ק"מ</b>.');
    });
  });

  /* =====================================================================================
     3. The residual atmosphere breathes with the Sun.
     ===================================================================================== */
  Campus.sim('t1-thermo', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.52), h = 400, act = 1;
    var sa = api.slider({ label: 'פעילות השמש', min: 0, max: 2, step: 0.25, value: 1, format: actWord, onInput: function (v) { act = v; } });
    var sh = api.slider({ label: 'גובה', min: 200, max: 900, step: 10, value: 400, unit: 'ק"מ', digits: 0, onInput: function (v) { h = v; } });
    var out = api.readout();
    api.note('מודל MSISE-90 לשלוש רמות של פעילות שמש: שקטה, ממוצעת וסוערת מאוד. בין הרמות ההדגמה משלימה בעצמה, וזה קירוב. ביום נתון הצפיפות האמיתית יכולה לסטות מהמודל בעשרות אחוזים.');
    api.onState(function (s) { if (s.act != null) sa.set(s.act); if (s.h != null) sh.set(s.h); });
    /* two handles: the satellite slides along the curve (altitude), and the right end of the orange curve moves up and down (the Sun's activity) */
    var G = null, H_END = 870;
    function endAt(a) { return [G.X(H_END), G.Y(X.rho(H_END, a))]; }
    var hand = api.grab(cv, [
      { at: function () { return G ? [G.X(h), G.Y(X.rho(h, act))] : null; },
        set: function (x) { sh.set(K.clamp(Math.round((150 + (x - G.o.x) / G.o.w * 750) / 10) * 10, 200, 900)); } },
      { color: C.b, at: function () { return G ? endAt(act) : null; },
        set: function (x, y) { sa.set(Math.round(api.nearest(endAt, 0, 2, 40, x, y) * 4) / 4); } }
    ], { hint: 'גררו את הלוויין או את קצה העקומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, k;
      ctx.clearRect(0, 0, w, hh);
      G = X.graph(ctx, C, { x: 46, y: 26, w: w - 60, h: hh - 70, x0: 150, x1: 900, y0: 1e-16, y1: 1e-8, ly: true,
        xt: [200, 300, 400, 500, 600, 700, 800, 900], yt: [1e-16, 1e-14, 1e-12, 1e-10, 1e-8], yf: function (v) { return X.pow10(Math.round(Math.log10(v))); },
        xl: 'גובה (ק"מ)', yl: 'צפיפות (ק"ג למ"ק)' });
      for (k = 0; k < 3; k++) (function (lev) {
        G.curve(function (a) { return X.rho(a, lev); }, C.muted, 1, [4, 4]);
      })(k);
      K.text(ctx, 'הקווים המקווקווים, מלמעלה למטה:', G.X(895), G.Y(1e-8) + 12, C.muted, K.SMALL, 'right', true);
      K.text(ctx, 'שמש סוערת מאוד, ממוצעת, שקטה', G.X(895), G.Y(1e-8) + 29, C.muted, K.SMALL, 'right', true);
      /* the swollen region between the quiet-Sun curve and the current one */
      ctx.save(); ctx.beginPath(); ctx.rect(G.X(150), G.Y(1e-8), G.X(900) - G.X(150), G.Y(1e-16) - G.Y(1e-8)); ctx.clip();
      ctx.beginPath();
      for (k = 0; k <= 75; k++) { var a = 150 + 10 * k; if (k) ctx.lineTo(G.X(a), G.Y(X.rho(a, act))); else ctx.moveTo(G.X(a), G.Y(X.rho(a, act))); }
      for (k = 75; k >= 0; k--) ctx.lineTo(G.X(150 + 10 * k), G.Y(X.rho(150 + 10 * k, 0)));
      ctx.closePath(); ctx.fillStyle = C.b + '26'; ctx.fill(); ctx.restore();
      G.curve(function (a) { return X.rho(a, act); }, C.b, 2.5);
      var r = X.rho(h, act), px = G.X(h), py = G.Y(r);
      K.line(ctx, px, G.Y(1e-16), px, py, C.you + '88', 1.5);
      K.sat(ctx, px, py, C);
      hand.paint(ctx);
      var ratio = r / X.rho(h, 0), v = K.vcirc(K.RE + h), met = r * v * 1000 * X.YEAR_S;   // kg of gas swept by one square metre of the front face in a year
      out.set('בגובה <b>' + fmt(h) + ' ק"מ</b>, כשהשמש ' + actWord(act) + ': ' +
        (act === 0 ? 'זו הצפיפות הנמוכה ביותר שהמודל נותן.' : 'הצפיפות גדולה <b>פי ' + times(ratio) + '</b> מאשר בשמש שקטה.') +
        ' טמפרטורת הגז כ-' + X.cel(Math.round((X.gasT(h, act) - 273.15) / 10) * 10) + '. לוויין חוצה את הגז הזה ב-<b>' + fmt(v, 1) + ' ק"מ בשנייה</b>, וכל מטר רבוע בחזית שלו פוגע בשנה ב-<b>' +
        (met >= 1 ? X.num(met) + ' ק"ג' : met >= 0.001 ? X.num(met * 1000) + ' גרם' : 'פחות מגרם') + '</b> של גז.');
    });
  });

  /* =====================================================================================
     4. Atomic oxygen: how fast bare Kapton is eaten on the front face.
     ===================================================================================== */
  Campus.sim('t1-ao', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.86 : 0.46), h = 400, act = 1, coat = false, t = 0, atoms = [];
    var sh = api.slider({ label: 'גובה', min: 200, max: 700, step: 10, value: 400, unit: 'ק"מ', digits: 0, onInput: function (v) { h = v; } });
    var ca = api.choice({ label: 'פעילות השמש', options: [{ value: 0, label: 'שקטה' }, { value: 1, label: 'ממוצעת' }, { value: 2, label: 'סוערת מאוד' }], value: 1, onChange: function (v) { act = v; } });
    var tg = api.toggle({ label: 'ציפוי מגן', value: false, onChange: function (v) { coat = v; } });
    var out = api.readout();
    api.note('פישוטים: חלקו של החמצן האטומרי בגז לפי האטמוספרה התקנית, בכל רמת פעילות. השחיקה מחושבת למשטח שפונה בדיוק לכיוון התנועה. בציור האטומים מוגדלים מאוד.');
    api.onState(function (s) { if (s.coat != null) tg.set(s.coat); if (s.act != null) ca.set(s.act); if (s.h != null) sh.set(s.h); });
    function calc() {
      var n = X.rho(h, act) * aoShare(h) / O_MASS / 1e6, v = K.vcirc(K.RE + h), flux = n * v * 1e5;   // atoms per cm^3; km/s; atoms per cm^2 per second
      return { n: n, v: v, flux: flux, um: flux * X.YEAR_S * KAPTON_YIELD * 1e4 };                     // micrometres of Kapton per year
    }
    function draw() {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, q = calc(), nar = w < 480, k;
      ctx.clearRect(0, 0, w, hh);
      /* upper part: the satellite flies to the right; in its own frame the gas streams in from the right */
      var low = cv.low, sy = low ? 56 : nar ? hh * 0.3 : hh * 0.36, bw = nar ? 64 : 96, bh = low ? 46 : nar ? 56 : 76, bx = w * 0.3 - bw / 2, by = sy - bh / 2, fx = bx + bw, ar = by + bh + (low ? 36 : nar ? 44 : 58);
      ctx.save(); ctx.fillStyle = C.a + '30'; ctx.strokeStyle = C.a; ctx.lineWidth = 1.5; ctx.fillRect(bx, by, bw, bh); ctx.strokeRect(bx, by, bw, bh);
      ctx.fillStyle = C.a + '55'; ctx.fillRect(bx + bw * 0.3, by - bh * 0.55, bw * 0.4, bh * 0.5); ctx.fillRect(bx + bw * 0.3, by + bh * 1.05, bw * 0.4, bh * 0.5);
      /* the Kapton sheet on the front face: thinner where it has been eaten */
      var eaten = coat ? 0.06 : K.clamp(Math.log10(Math.max(q.um, 0.1)) / 4, 0.05, 1);
      for (k = 0; k < 14; k++) {
        var seg = bh / 14, dep = 9 * (1 - eaten * (0.55 + 0.45 * Math.abs(Math.sin(k * 2.3 + 1))));
        ctx.fillStyle = C.b; ctx.fillRect(fx, by + k * seg, Math.max(1, dep), seg + 0.5);
      }
      if (coat) { ctx.fillStyle = C.c; ctx.fillRect(fx + 9, by, 2.5, bh); }
      ctx.restore();
      K.arrow(ctx, bx + bw * 0.2, ar, bx + bw * 0.95, ar, C.you, 2.5);
      K.text(ctx, 'כיוון התנועה', bx + bw * 0.55, ar + 15, C.you, K.SMALL, 'center', true);
      K.text(ctx, 'החזית', fx + 4, by + bh + 12, C.b, K.SMALL, 'left', true);
      var want = Math.round(K.clamp(4 + 9 * (Math.log10(q.flux) - 11), 3, 70));
      while (atoms.length < want) atoms.push([fx + 12 + Math.random() * (w - fx - 12), by - 14 + Math.random() * (bh + 28)]);
      atoms.length = want;
      atoms.forEach(function (p) { K.dot(ctx, p[0], p[1], 2.2, C.d); K.line(ctx, p[0] + 3, p[1], p[0] + 12, p[1], C.d + '66', 1.5); });
      K.text(ctx, 'אטומי חמצן', w - 10, Math.max(9, by - 24), C.d, K.SMALL, 'right', true);
      /* lower part: thickness lost in a year, on a logarithmic bar */
      var gx = 16, gw = w - 52, gy = hh - (nar ? 62 : 54), lo = -2, hi = 4, Xb = function (um) { return gx + (K.clamp(Math.log10(um), lo, hi) - lo) / (hi - lo) * gw; };
      ctx.save(); ctx.fillStyle = C.line; ctx.fillRect(gx, gy, gw, 14);
      ctx.fillStyle = coat ? C.c : C.b; ctx.fillRect(gx, gy, (coat ? 3 : Xb(q.um) - gx), 14); ctx.restore();
      [0.01, 0.1, 1, 10, 100, 1000, 10000].forEach(function (v) { K.line(ctx, Xb(v), gy + 14, Xb(v), gy + 19, C.muted, 1); K.text(ctx, v < 1 ? String(v) : fmt(v), Xb(v), gy + 29, C.muted, '600 11px "Noto Sans Hebrew", sans-serif'); });
      K.line(ctx, Xb(BLANKET_UM), gy - 8, Xb(BLANKET_UM), gy + 14, C.text, 2);
      K.text(ctx, 'עובי יריעה: 25', Xb(BLANKET_UM) + (nar ? 0 : 6), gy - 16, C.text, K.SMALL, nar ? 'center' : 'left', true);
      K.text(ctx, 'מיקרון שנשחקים בשנה', gx + gw, gy + 46, C.muted, K.SMALL, 'right', true);
      var life = BLANKET_UM / q.um, lifeTxt = life >= 2 ? X.num(life) + ' שנים' : life * 12 >= 2 ? fmt(life * 12) + ' חודשים' : life * 365 >= 2 ? fmt(life * 365) + ' ימים' : 'פחות מיומיים';
      out.set('בגובה <b>' + fmt(h) + ' ק"מ</b>, כשהשמש ' + ACT[act] + ': בכל שנייה פוגעים בכל סמ"ר של החזית כ-<b>' + X.big(q.flux) + '</b> אטומי חמצן, ב-<b>' + fmt(q.v, 1) + ' ק"מ בשנייה</b>. ' +
        (coat ? 'הציפוי הדק עוצר אותם. השחיקה נמשכת רק במקומות שבהם הציפוי נסדק או נשרט.' :
          'קפטון חשוף נשחק שם בכ-<b>' + X.num(X.sig(q.um, 2)) + ' מיקרון בשנה</b>, ויריעה של ' + BLANKET_UM + ' מיקרון נעלמת בתוך <b>' + lifeTxt + '</b>.'));
    }
    api.onDraw(draw);
    api.loop(function (dt) {
      var w = cv.w, fx = w * 0.3 + (w < 480 ? 32 : 48);
      atoms.forEach(function (p) { p[0] -= dt * 150; if (p[0] < fx + 11) { p[0] = w + Math.random() * 30; } });
      t += dt; draw();
    });
  });

  /* ---- glossary visuals ---- */
  Campus.gloss('g-air-halving', function (host, api) {
    var C = api.colors, cv = api.canvas(0.7);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, k, n, j, bh = (h - 16) / 6;
      ctx.clearRect(0, 0, w, h);
      for (k = 0; k < 6; k++) {
        var y = h - 8 - (k + 1) * bh; n = 64 >> k;
        ctx.fillStyle = C.a + '14'; ctx.fillRect(44, y + 1, w - 54, bh - 2);
        for (j = 0; j < n; j++) K.dot(ctx, 50 + ((j * 97 + k * 31) % 89) / 89 * (w - 66), y + 4 + ((j * 53 + k * 17) % 41) / 41 * (bh - 8), 2, C.a);
        K.text(ctx, String(k * 5), 38, y + bh, C.muted, K.NUMS, 'right');
      }
      K.text(ctx, '30', 38, 10, C.muted, K.NUMS, 'right');
      K.text(ctx, 'ק"מ', 22, h / 2, C.muted, K.SMALL, 'center', true);
    });
  });
  Campus.gloss('g-karman', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, hx = crossing(600), pulse = 5 + 2 * Math.sin(t * 3);
      ctx.clearRect(0, 0, w, h);
      var G = X.graph(ctx, C, { x: 14, y: 10, w: w - 28, h: h - 34, x0: 0, x1: 150, y0: 0.03, y1: 300, ly: true, xt: [80, 100] });
      G.curve(function (a) { return K.vcirc(K.RE + a); }, C.b, 2);
      G.curve(function (a) { return wingSpeed(a, 600); }, C.a, 2, null, 100);
      K.dot(ctx, G.X(hx), G.Y(K.vcirc(K.RE + hx)), pulse, C.c);
      K.text(ctx, 'מהירות מסלולית', G.X(4), G.Y(7.9) - 10, C.b, K.SMALL, 'left', true);
      K.text(ctx, 'כנף', G.X(30), G.Y(wingSpeed(30, 600)) + 14, C.a, K.SMALL, 'left', true);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-ram', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, bx = w * 0.28, by = h * 0.3, bw = w * 0.2, bh = h * 0.4, k;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = C.a + '30'; ctx.strokeStyle = C.a; ctx.lineWidth = 1.5; ctx.fillRect(bx, by, bw, bh); ctx.strokeRect(bx, by, bw, bh);
      ctx.fillStyle = C.b; ctx.fillRect(bx + bw, by, 5, bh);
      for (k = 0; k < 14; k++) {
        var px = bx + bw + 8 + (((k * 61) % 100) / 100 * (w - bx - bw) - t * 90 % (w - bx - bw) + 2 * (w - bx - bw)) % (w - bx - bw - 8), py = by - 6 + ((k * 37) % 100) / 100 * (bh + 12);
        K.dot(ctx, px, py, 2, C.d); K.line(ctx, px + 3, py, px + 10, py, C.d + '66', 1.5);
      }
      K.arrow(ctx, bx, by + bh + 16, bx + bw, by + bh + 16, C.you, 2.5);
      K.text(ctx, 'החזית', bx + bw + 8, by - 12, C.b, K.SMALL, 'left', true);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
