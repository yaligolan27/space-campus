/* Chapter 7, topic 2: vacuum and temperatures. Cooling with and without air, radiative balance, the thermal cycle of an orbit, thermal blankets. */
(function () {
  'use strict';
  var K = window.ApolloKit, X = window.CH07, fmt = K.fmt, SIG = X.SIGMA, S0 = X.S0;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var T_ROOM = 293.15;                 // K, the laboratory around the cooling block (20 C)
  var H_CONV = 8;                      // W/(m^2 K), natural convection in still air (typical textbook value, held constant)
  var BLOCK = { area: 0.06, heat: 2.7 * 900 };   // a 10 cm aluminium cube: surface in m^2, heat capacity in J/K (2.7 kg at 900 J/kg/K)
  var AL_CA = 2700 * 900 / 1000;       // J/(m^2 K) per millimetre of aluminium plate
  /* coatings: share of sunlight absorbed (alpha) and infrared emissivity (epsilon), typical handbook values */
  var COAT = {
    black: { he: 'צבע שחור', a: 0.95, e: 0.87, col: '#30343c' },
    white: { he: 'צבע לבן', a: 0.20, e: 0.90, col: '#e8ecf2' },
    alu: { he: 'אלומיניום מבריק', a: 0.12, e: 0.04, col: '#aab4c4' },
    osr: { he: 'מראת רדיאטור', a: 0.08, e: 0.80, col: '#cfe0ee' }
  };
  var Q_EARTH = 237, F_EARTH = 0.15;   // W/m^2 of Earth's own heat radiation, and the share of it that reaches the plate (a simplification)
  var T_ORB = K.period(K.RE + X.ISS_H), ECL = K.eclipse(X.ISS_H, 0) * T_ORB;   // s: the station's period and its longest eclipse
  var EPS_FOIL = 0.05;                 // emissivity of one aluminised layer of a thermal blanket
  var EPS_LEAK = 0.003;                // extra effective emissivity of a real blanket: seams, edges and points of contact
  var EPS_WALL = 0.85;                 // painted wall without a blanket
  var T_WALL = 293.15;                 // K, the wall the blanket protects (20 C)
  var T_HOT = 393.15, T_COLD = 173.15; // K, the outside of the blanket in sunlight (+120 C) and in shadow (-100 C)
  var KZ = 273.15;

  /* ---- models (also used to recompute the numbers quoted in the text) ---- */
  var M = X.t2 = {};
  /* Cooling block: temperature history in kelvin, one sample per minute. air = true adds convection. */
  M.cool = function (t0C, eps, air, minutes) {
    var T = t0C + KZ, out = [T], k, j, dt = 6;
    for (k = 0; k < minutes; k++) {
      for (j = 0; j < 10; j++) T -= (eps * SIG * BLOCK.area * (Math.pow(T, 4) - Math.pow(T_ROOM, 4)) + (air ? H_CONV * BLOCK.area * (T - T_ROOM) : 0)) * dt / BLOCK.heat;
      out.push(T);
    }
    return out;
  };
  M.halfTime = function (hist) { var mid = (hist[0] + T_ROOM) / 2, k; for (k = 0; k < hist.length; k++) if (hist[k] <= mid) return k; return null; };   // minutes
  /* Plate facing the Sun at angle ang (deg from the normal), back insulated: absorbed W/m^2 and equilibrium temperature in K. */
  M.balance = function (c, ang) { var q = c.a * S0 * Math.cos(ang * K.D2R); return { q: q, T: Math.pow(q / (c.e * SIG), 0.25) }; };
  /* One orbit of a sun-facing plate, repeated until the cycle settles. Returns samples [t (s), T (K)] over n orbits and the extremes. */
  M.cycle = function (c, mm, n) {
    var ca = AL_CA * mm, dt = 8, T = 330, t, k, steps = Math.round(T_ORB / dt), settle = Math.max(8, Math.ceil(mm * 1.2)), p = [], lo = 1e9, hi = 0, lit;
    for (k = 0; k < settle + n; k++) for (t = 0; t < steps; t++) {
      lit = t * dt < T_ORB - ECL;
      T += (c.a * S0 * (lit ? 1 : 0) + c.e * Q_EARTH * F_EARTH - c.e * SIG * Math.pow(T, 4)) * dt / ca;
      if (k >= settle) { if (t % 4 === 0) p.push([((k - settle) * steps + t) * dt, T]); if (T < lo) lo = T; if (T > hi) hi = T; }
    }
    return { p: p, lo: lo, hi: hi };
  };
  /* Heat through a blanket of n layers, W/m^2, positive into the wall. n = 0 is the bare painted wall. */
  M.blanket = function (n, tOut) {
    var d = SIG * (Math.pow(tOut, 4) - Math.pow(T_WALL, 4));
    return n ? d * (1 / ((n + 1) * (2 / EPS_FOIL - 1)) + EPS_LEAK) : d * EPS_WALL;
  };

  /* =====================================================================================
     1. The same hot block cools in air and in vacuum.
     ===================================================================================== */
  Campus.sim('t2-cool', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.86 : 0.5), t0 = 100, eps = 0.9;
    var st = api.slider({ label: 'טמפרטורה התחלתית', min: 40, max: 200, step: 10, value: 100, unit: '°C', digits: 0, onInput: function (v) { t0 = v; } });
    var ch = api.choice({ label: 'פני הגוף', options: [{ value: 0.9, label: 'צבע שחור' }, { value: 0.05, label: 'מתכת מבריקה' }], value: 0.9, onChange: function (v) { eps = v; } });
    var out = api.readout();
    api.note('קוביית אלומיניום של 10 ס"מ בחדר של 20°C. פישוטים: כל הקובייה באותה טמפרטורה, והאוויר לוקח חום בקצב קבוע של 8 ואט למ"ר לכל מעלה של הפרש.');
    api.onState(function (s) { if (s.eps != null) ch.set(s.eps); if (s.t0 != null) st.set(s.t0); });
    /* the common start of the two curves can be dragged up and down. The temperature axis is held while dragging,
       so the point stays under the finger; it fits itself to the new value when the finger lets go. */
    var G = null, hold = null;
    var hand = api.grab(cv, [{ at: function () { return G ? [G.X(0), G.Y(t0)] : null; },
      start: function () { hold = G.o.y1; }, end: function () { hold = null; },
      set: function (x, y) { var v = (G.o.y + G.o.h - y) / G.o.h * G.o.y1; st.set(K.clamp(Math.round(v / 10) * 10, 40, Math.min(200, G.o.y1))); } }],
      { hint: 'גררו את תחילת העקומות' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, MIN = 480, a = M.cool(t0, eps, true, MIN), v = M.cool(t0, eps, false, MIN), top = hold || Math.ceil((t0 + 10) / 50) * 50, yt = [], k;
      ctx.clearRect(0, 0, w, hh);
      for (k = 0; k <= top; k += 50) yt.push(k);
      G = X.graph(ctx, C, { x: 40, y: 26, w: w - 54, h: hh - 70, x0: 0, x1: MIN / 60, y0: 0, y1: top, xt: [0, 1, 2, 3, 4, 5, 6, 7, 8], yt: yt, xl: 'שעות', yl: 'טמפרטורה (מעלות צלזיוס)' });
      K.line(ctx, G.X(0), G.Y(20), G.X(MIN / 60), G.Y(20), C.muted, 1, [4, 4]);
      K.text(ctx, 'החדר: 20°C', G.X(MIN / 60) - 4, G.Y(20) + 11, C.muted, K.SMALL, 'right', true);
      G.pts(a.map(function (T, i) { return [i / 60, T - KZ]; }), C.a, 2.5);
      G.pts(v.map(function (T, i) { return [i / 60, T - KZ]; }), C.b, 2.5);
      var ha = M.halfTime(a), hv = M.halfTime(v), mid = (t0 + 20) / 2;
      if (ha != null) K.dot(ctx, G.X(ha / 60), G.Y(mid), 4.5, C.a);
      if (hv != null) K.dot(ctx, G.X(hv / 60), G.Y(mid), 4.5, C.b);
      K.legend(ctx, [[C.a, 'באוויר'], [C.b, 'בריק']], G.X(MIN / 60) - 4, G.Y(top) + 12, C);
      hand.paint(ctx);
      function dur(m) { return m == null ? 'יותר מ-8 שעות' : m < 90 ? fmt(m) + ' דקות' : X.num(m / 60) + ' שעות'; }
      out.set('גוף ב-' + X.cel(t0) + ', ' + (eps > 0.5 ? 'צבוע שחור' : 'מתכת מבריקה') + '. חצי מהדרך אל טמפרטורת החדר (עד ' + X.cel(mid) + '): באוויר בתוך <b>' + dur(ha) + '</b>, בריק בתוך <b>' + dur(hv) + '</b>.' +
        (ha != null && hv != null ? ' בריק זה לוקח <b>פי ' + X.num(hv / ha) + '</b> יותר זמן.' : ' בריק הגוף כמעט אינו מתקרר.'));
    });
  });

  /* =====================================================================================
     2. Radiative balance of one plate that faces the Sun.
     ===================================================================================== */
  Campus.sim('t2-balance', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.5), coat = 'black', ang = 0, ph = 0;
    var ch = api.choice({ label: 'ציפוי', options: ['black', 'white', 'alu', 'osr'].map(function (k) { return { value: k, label: COAT[k].he }; }), value: 'black', onChange: function (v) { coat = v; } });
    var sa = api.slider({ label: 'זווית לשמש', min: 0, max: 85, step: 5, value: 0, unit: '°', digits: 0, onInput: function (v) { ang = v; } });
    var out = api.readout();
    api.note('לוח אחד שהגב שלו מבודד, רחוק מכדור הארץ. חום נכנס רק מהשמש ויוצא רק בקרינה מהפנים. ערכי הבליעה והפליטה של הציפויים הם ערכים טיפוסיים.');
    api.onState(function (s) { if (s.coat != null) ch.set(s.coat); if (s.ang != null) sa.set(s.ang); });
    /* the plate turns about its middle: grab it anywhere along its length and tilt it */
    function plate() { var w = cv.w, hh = cv.h, pw = w - (w < 480 ? 58 : 92); return { px: pw * 0.66, cy: hh * 0.5, L: Math.min(hh * 0.3, 96), th: ang * K.D2R }; }
    var hand = api.grab(cv, [{ at: function () { var g = plate(); return [g.px - g.L * Math.sin(g.th), g.cy - g.L * Math.cos(g.th)]; },
      hit: function (x, y) {
        var g = plate(), ux = -Math.sin(g.th), uy = -Math.cos(g.th), s = K.clamp((x - g.px) * ux + (y - g.cy) * uy, -g.L, g.L);
        return Math.hypot(x - g.px - s * ux, y - g.cy - s * uy);
      },
      set: function (x, y) {
        var g = plate(), dx = x - g.px, dy = y - g.cy; if (dx * dx + dy * dy < 100) return;
        var th = dy < 0 ? Math.atan2(-dx, -dy) : Math.atan2(dx, dy);
        sa.set(K.clamp(Math.round(th / K.D2R / 5) * 5, 0, 85));
      } }], { hint: 'גררו את הלוח כדי להטות אותו' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, c = COAT[coat], b = M.balance(c, ang), nar = w < 480, k;
      ctx.clearRect(0, 0, w, hh);
      var thW = nar ? 58 : 92, pw = w - thW, cy = hh * 0.5, px = pw * 0.66, L = Math.min(hh * 0.3, 96), th = ang * K.D2R;
      X.sun(ctx, 6, cy, nar ? 26 : 36, C);
      /* the plate: its normal points at the Sun when the angle is zero */
      var tx = Math.sin(th), ty = Math.cos(th), nx = -Math.cos(th), ny = Math.sin(th);
      /* sunlight: parallel rays; the plate catches a beam whose width is L * 2 * cos(angle) */
      var nr = 7, span = L * Math.cos(th);
      for (k = 0; k < nr; k++) {
        var yy = cy + span * (2 * (k + 0.5) / nr - 1), hitx = px + (yy - cy) / (ty || 1e-6) * tx, off = (ph * 40 + k * 13) % 40;
        K.line(ctx, 30, yy, hitx - 3, yy, C.you + '55', 1.5);
        K.arrow(ctx, 40 + off + (hitx - 90) * 0.4, yy, 52 + off + (hitx - 90) * 0.4, yy, C.you, 2);
        /* the reflected part: mirror direction (1 - 2cos^2, 2 cos sin), drawn longer when more light is reflected */
        if (c.a < 0.9) K.line(ctx, hitx, yy, hitx + (1 - 2 * Math.cos(th) * Math.cos(th)) * 44 * (1 - c.a), yy + 2 * Math.cos(th) * Math.sin(th) * 44 * (1 - c.a), C.you + '99', 1.5, [3, 3]);
      }
      ctx.save(); ctx.translate(px, cy); ctx.rotate(-th);
      ctx.fillStyle = C.muted; ctx.fillRect(3, -L, 7, 2 * L);
      for (k = -L; k < L; k += 9) K.line(ctx, 10, k, 16, k + 7, C.muted, 1);
      ctx.fillStyle = c.col; ctx.fillRect(-4, -L, 7, 2 * L); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(-4, -L, 7, 2 * L);
      /* emitted heat radiation: wavy arrows leaving the front, more of them and longer when more is emitted */
      var ne = Math.max(1, Math.round(b.q / 180));
      for (k = 0; k < ne; k++) {
        var ey = K.clamp(L * (2 * (k + 0.5) / ne - 1) + span / nr, -L + 4, L - 4), len = 26 + 22 * ((ph + k * 0.37) % 1), q;
        ctx.strokeStyle = C.d; ctx.lineWidth = 2; ctx.beginPath();
        for (q = 0; q <= len; q += 2) { var wx = -8 - q, wy = ey + 3 * Math.sin(q * 0.55); if (q) ctx.lineTo(wx, wy); else ctx.moveTo(wx, wy); }
        ctx.stroke();
      }
      ctx.restore();
      K.text(ctx, 'אור שמש', nar ? 62 : 84, cy - span - 14 < 12 ? 12 : cy - span - 14, C.you, K.SMALL, 'center', true);
      K.text(ctx, 'קרינת חום', px + nx * 54 - 10, Math.min(hh - 12, cy + L + 18), C.d, K.SMALL, 'center', true);
      K.text(ctx, 'גב מבודד', Math.min(pw - 4, px + 46), cy - L - 14, C.muted, K.SMALL, 'right', true);
      /* thermometer */
      var x0 = w - thW / 2 - 6, y0 = 24, y1 = hh - 30, lo = -150, hi = 300, Y = function (v) { return y1 - (K.clamp(v, lo, hi) - lo) / (hi - lo) * (y1 - y0); }, tc = b.T - KZ;
      ctx.fillStyle = C.line; ctx.fillRect(x0 - 5, y0, 10, y1 - y0);
      ctx.fillStyle = X.mix(C.a, C.d, (tc + 100) / 300); ctx.fillRect(x0 - 5, Y(tc), 10, y1 - Y(tc));
      [-100, 0, 100, 200, 300].forEach(function (v) { K.line(ctx, x0 + 5, Y(v), x0 + 10, Y(v), C.muted, 1); K.text(ctx, (v < 0 ? '−' : '') + Math.abs(v), x0 + 13, Y(v), C.muted, '600 11px "Noto Sans Hebrew", sans-serif', 'left'); });
      K.text(ctx, '°C', x0, y0 - 11, C.muted, K.SMALL);
      K.text(ctx, (tc < 0 ? '−' : '') + fmt(Math.abs(Math.round(tc))) + '°', x0 - 10, Y(tc), C.text, K.NUM, 'right');
      hand.paint(ctx);
      out.set(c.he + ': בולע <b>' + fmt(c.a * 100) + '%</b> מאור השמש, ופולט <b>' + fmt(c.e * 100) + '%</b> ממה שגוף שחור מושלם פולט. בזווית <b>' + ang + '°</b> נבלעים <b>' + fmt(b.q) + ' ואט</b> בכל מטר רבוע. הלוח מתייצב ב-' + X.cel(tc) +
        ': בטמפרטורה הזאת הוא פולט בדיוק <b>' + fmt(b.q) + ' ואט</b>.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { ph = ((ph + dt * 0.8) % 1 + 1) % 1; draw(); });
  });

  /* =====================================================================================
     3. Sunlight and eclipse, orbit after orbit.
     ===================================================================================== */
  Campus.sim('t2-cycle', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.86 : 0.5), mm = 1, coat = 'black';
    var sm = api.slider({ label: 'עובי הלוח', min: 0.5, max: 50, step: 0.5, value: 1, unit: 'מ"מ', log: true, format: function (v) { return fmt(v, v < 10 && v % 1 ? 1 : 0); }, onInput: function (v) { mm = v; } });
    var ch = api.choice({ label: 'ציפוי', options: [{ value: 'black', label: 'צבע שחור' }, { value: 'white', label: 'צבע לבן' }], value: 'black', onChange: function (v) { coat = v; } });
    var out = api.readout();
    api.note('לוח אלומיניום שפונה אל השמש, והגב שלו מבודד. מסלול בגובה 420 ק"מ עם הליקוי הארוך ביותר שלו, 36 דקות. פישוט: בצל הלוח מקבל מעט חום מכדור הארץ, בקצב קבוע.');
    api.onState(function (s) { if (s.coat != null) ch.set(s.coat); if (s.mm != null) sm.set(s.mm); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, N = 3, r = M.cycle(COAT[coat], mm, N), k;
      ctx.clearRect(0, 0, w, hh);
      var G = X.graph(ctx, C, { x: 44, y: 26, w: w - 58, h: hh - 70, x0: 0, x1: N * T_ORB / 60, y0: -150, y1: 150, xt: [0, 60, 120, 180, 240], yt: [-150, -100, -50, 0, 50, 100, 150],
        yf: function (v) { return (v < 0 ? '−' : '') + Math.abs(v); }, xl: 'דקות', yl: 'טמפרטורה (מעלות צלזיוס)' });
      for (k = 0; k < N; k++) {
        var xa = G.X((k * T_ORB + T_ORB - ECL) / 60), xb = G.X((k + 1) * T_ORB / 60);
        ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(xa, G.Y(150), xb - xa, G.Y(-150) - G.Y(150));
        ctx.fillStyle = C.you + '12'; ctx.fillRect(G.X(k * T_ORB / 60), G.Y(150), xa - G.X(k * T_ORB / 60), G.Y(-150) - G.Y(150));
        if (k === 0) { K.text(ctx, 'שמש', (G.X(0) + xa) / 2, G.Y(-150) - 10, C.you, K.SMALL, 'center', true); K.text(ctx, 'צל', (xa + xb) / 2, G.Y(-150) - 10, C.muted, K.SMALL, 'center', true); }
      }
      K.line(ctx, G.X(0), G.Y(0), G.X(N * T_ORB / 60), G.Y(0), C.muted, 1);
      G.pts(r.p.map(function (q) { return [q[0] / 60, q[1] - KZ]; }), C.b, 2.5);
      K.line(ctx, G.X(0), G.Y(r.hi - KZ), G.X(N * T_ORB / 60), G.Y(r.hi - KZ), C.d + '99', 1, [4, 4]);
      K.line(ctx, G.X(0), G.Y(r.lo - KZ), G.X(N * T_ORB / 60), G.Y(r.lo - KZ), C.a + '99', 1, [4, 4]);
      out.set('לוח אלומיניום בעובי <b>' + fmt(mm, mm < 10 && mm % 1 ? 1 : 0) + ' מ"מ</b>, ' + COAT[coat].he + ': מגיע ל-' + X.cel(r.hi - KZ) + ' בסוף השמש, ויורד ל-' + X.cel(r.lo - KZ) + ' בסוף הצל. הפרש של <b>' + fmt(r.hi - r.lo) + ' מעלות</b>, <b>' +
        fmt(86400 / T_ORB, 1) + ' פעמים</b> ביממה.');
    });
  });

  /* =====================================================================================
     4. A thermal blanket: reflecting layers with vacuum between them.
     ===================================================================================== */
  Campus.sim('t2-mli', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.8 : 0.44), n = 0, hot = false;
    var sn = api.slider({ label: 'מספר שכבות', min: 0, max: 25, step: 1, value: 0, digits: 0, onInput: function (v) { n = v; } });
    var ch = api.choice({ label: 'בחוץ', options: [{ value: false, label: 'צל' }, { value: true, label: 'שמש' }], value: false, onChange: function (v) { hot = v; } });
    var out = api.readout();
    api.note('דופן שנשמרת ב-20°C. בחוץ: 120°C בשמש או 100°C מתחת לאפס בצל. המודל: כל שכבה מחזירה 95% מקרינת החום, ועוד דליפה קטנה וקבועה דרך תפרים ונקודות מגע, כמו בשמיכה אמיתית.');
    api.onState(function (s) { if (s.hot != null) ch.set(s.hot); if (s.n != null) sn.set(s.n); });
    /* the layers are lines, not one thing to pick up: a sideways drag on the picture adds or removes them (right = more) */
    api.scrub(cv, sn, { per: 25 / Math.max(220, cv.w * 0.6), min: 0, max: 25, hint: 'גררו הצידה כדי להוסיף או להוריד שכבות' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, tOut = hot ? T_HOT : T_COLD, q = M.blanket(n, tOut), q0 = M.blanket(0, tOut), nar = w < 480, k;
      ctx.clearRect(0, 0, w, hh);
      var top = 30, bot = hh - (nar ? 74 : 62), xw = w * 0.72, xo = w * 0.2, col = function (T) { return X.mix(C.a, C.d, (T - T_COLD) / (T_HOT - T_COLD)); };
      /* outside */
      ctx.fillStyle = hot ? C.you + '26' : 'rgba(0,0,0,0.45)'; ctx.fillRect(0, top, xo, bot - top);
      K.text(ctx, hot ? 'שמש' : 'צל', xo / 2, top + 16, hot ? C.you : C.muted, K.LABEL, 'center', true);
      K.text(ctx, hot ? '120°C' : '−100°C', xo / 2, top + 36, col(tOut), K.NUM);
      /* the wall and the box behind it */
      ctx.fillStyle = C.a + '22'; ctx.fillRect(xw, top, w - xw, bot - top);
      ctx.fillStyle = col(T_WALL); ctx.fillRect(xw, top, 6, bot - top);
      K.text(ctx, 'הלוויין', (xw + w) / 2 + 3, top + 16, C.text, K.LABEL, 'center', true);
      K.text(ctx, '20°C', (xw + w) / 2 + 3, top + 36, col(T_WALL), K.NUM);
      /* layers: each one sits at the temperature that balances what it receives and what it passes on (T^4 is linear across the stack) */
      for (k = 1; k <= n; k++) {
        var f = k / (n + 1), T4 = Math.pow(tOut, 4) + (Math.pow(T_WALL, 4) - Math.pow(tOut, 4)) * f, lx = xo + (xw - xo) * f;
        ctx.fillStyle = col(Math.pow(T4, 0.25)); ctx.fillRect(lx - 1.5, top, 3, bot - top);
      }
      if (!n) K.text(ctx, 'בלי שמיכה', (xo + xw) / 2, top + 16, C.muted, K.SMALL, 'center', true);
      /* the heat that gets through: arrow width on a logarithmic scale */
      var dir = q > 0 ? 1 : -1, aw = K.clamp(1.5 + 3.2 * Math.log10(Math.abs(q) + 1), 1.5, 12), ay = (top + bot) / 2 + 14;
      K.arrow(ctx, dir > 0 ? xo + 6 : xw - 6, ay, dir > 0 ? xw - 8 : xo + 8, ay, C.b, aw);
      K.tag(ctx, X.num(Math.abs(q)) + ' ואט למ"ר', (xo + xw) / 2, ay - 22, C.b, K.SMALL, 'center', true);
      /* bar: this blanket against the bare wall */
      var gx = 14, gw = w - 28, gy = bot + 22, lw = function (v) { return gw * K.clamp(Math.log10(Math.abs(v) / 0.3) / Math.log10(1000 / 0.3), 0.01, 1); };
      ctx.fillStyle = C.line; ctx.fillRect(gx, gy, gw, 12); ctx.fillStyle = C.muted; ctx.fillRect(gx, gy, lw(q0), 12); ctx.fillStyle = C.b; ctx.fillRect(gx, gy, lw(q), 12);
      K.text(ctx, 'החום שעובר, לעומת דופן חשופה (סולם לוגריתמי)', w - 14, gy + 26, C.muted, K.SMALL, 'right', true);
      out.set((n ? 'שמיכה של <b>' + n + ' שכבות</b>' : 'דופן צבועה בלי שמיכה') + ', כשבחוץ ' + (hot ? 'שמש' : 'צל') + ': דרך כל מטר רבוע ' + (q > 0 ? 'נכנסים' : 'יוצאים') + ' <b>' + X.num(Math.abs(q)) + ' ואט</b>.' +
        (n ? ' זה <b>פי ' + fmt(X.sig(q0 / q, 2)) + '</b> פחות מאשר בלי שמיכה.' : ' כדי להישאר ב-20°C הלוויין צריך ' + (hot ? 'לסלק' : 'לייצר') + ' את החום הזה בעצמו.'));
    });
  });

  /* ---- glossary visuals ---- */
  Campus.gloss('g-balance', function (host, api) {
    var C = api.colors, cv = api.canvas(0.55), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w * 0.55, cy = h / 2, k, q;
      ctx.clearRect(0, 0, w, h);
      X.sun(ctx, 4, cy, 22, C);
      for (k = -1; k <= 1; k++) K.arrow(ctx, 30 + (t * 30 + k * 9 + 60) % 30, cy + k * 22, cx - 12, cy + k * 22, C.you, 2);
      ctx.fillStyle = C.muted; ctx.fillRect(cx - 4, cy - 40, 8, 80);
      for (k = -1; k <= 1; k++) {
        ctx.strokeStyle = C.d; ctx.lineWidth = 2; ctx.beginPath();
        for (q = 0; q <= 44; q += 2) { var x = cx + 8 + q + (t * 20 % 10), y = cy + k * 24 + 3 * Math.sin(q * 0.55); if (q) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
        ctx.stroke();
      }
      K.text(ctx, 'נבלע', cx - 44, cy - 52, C.you, K.SMALL, 'center', true);
      K.text(ctx, 'נפלט', cx + 40, cy - 52, C.d, K.SMALL, 'center', true);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-mli', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, k, n = 6, x0 = w * 0.3, x1 = w * 0.75;
      ctx.clearRect(0, 0, w, h);
      for (k = 0; k < n; k++) { var x = x0 + (x1 - x0) * k / (n - 1); ctx.fillStyle = X.mix(C.d, C.a, k / (n - 1)); ctx.fillRect(x - 1.5, 10, 3, h - 20); }
      /* a ray of heat that is turned back a little deeper each time */
      var depth = Math.floor(t * 0.8) % n, f = (t * 0.8) % 1, xa = 10, xb = x0 + (x1 - x0) * depth / (n - 1) - 3, xx = f < 0.5 ? xa + (xb - xa) * f * 2 : xb - (xb - xa) * (f - 0.5) * 2;
      K.line(ctx, xa, h / 2, xx, h / 2 + (f < 0.5 ? 0 : 10), C.you, 2); K.dot(ctx, xx, h / 2 + (f < 0.5 ? 0 : 10), 3, C.you);
      K.text(ctx, 'חם', x0 - 16, 18, C.d, K.SMALL, 'center', true); K.text(ctx, 'קר', x1 + 16, 18, C.a, K.SMALL, 'center', true);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-eclipse-cycle', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w * 0.56, cy = h / 2, R = h * 0.2, r = R * (K.RE + 1500) / K.RE, a = t * 0.9, sx = cx + r * Math.cos(a), sy = cy - r * Math.sin(a);
      ctx.clearRect(0, 0, w, h);
      X.sun(ctx, 0, cy, 20, C);
      ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(cx, cy - R, w - cx, 2 * R);
      K.ring(ctx, cx, cy, r, C.line, 1);
      K.earthDisc(ctx, cx, cy, R, C);
      var dark = Math.cos(a) > 0 && Math.abs(r * Math.sin(a)) < R;
      K.sat(ctx, sx, sy, C, dark ? C.a : C.d, 4);
      K.text(ctx, dark ? 'מתקרר' : 'מתחמם', cx, h - 10, dark ? C.a : C.d, K.SMALL, 'center', true);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
