/* Space engineering, chapter 2, topic 6: sources of energy for propulsion, and choosing an engine for a mission.
   Needs sims/00-kit.js (window.HN02) and the course kit (window.ApolloKit). Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02;

  /* =====================================================================================
     1. The map of engines: thrust against specific impulse, with the power lines of electric engines.
     ===================================================================================== */
  var FAMS = [   // [name, thrust low, thrust high (N), Isp low, Isp high (s), colour key, what it is for]
    ['גז קר', 0.001, 10, 50, 75, 'muted', 'גז דחוס שיוצא דרך נחיר. פשוט ובטוח מאוד, ומתאים לדחיפות זעירות ומדויקות.'],
    ['חד-רכיבי, הידרזין', 0.5, 500, 200, 235, 'b', 'נוזל אחד שמתפרק על זרז. המנוע הנפוץ ביותר בלוויינים, לשמירה על המסלול ולכיוון.'],
    ['דו-רכיבי אגיר', 10, 1000, 290, 325, 'b', 'דלק ומחמצן שנדלקים במגע ונשמרים שנים. מנועי האפוגיאה של לווייני התקשורת.'],
    ['מוצק', 1e3, 1.5e7, 250, 300, 'd', 'דלק ומחמצן מעורבבים בגוש אחד. מאיצי צד של משגרים ומנועי בעיטה. נדלק פעם אחת.'],
    ['נוזלי למשגרים: נפט, מתאן', 5e4, 1e7, 280, 380, 'a', 'המנועים של רוב השלבים הראשונים. דחף עצום, ואפשר לווסת אותו.'],
    ['מימן וחמצן נוזלי', 6e4, 2.3e6, 420, 465, 'c', 'הכימי החסכוני ביותר. שלבים עליונים ושלבי ליבה גדולים.'],
    ['גרעיני-תרמי', 2.5e5, 1.1e6, 850, 1000, 'e', 'כור שמחמם מימן. נוסה על הקרקע בשנות ה-60 וה-70, ועדיין לא טס.'],
    ['חימום חשמלי', 0.05, 0.5, 250, 350, 'you', 'גוף חימום חשמלי מחמם גז או הידרזין. מעט יותר חסכוני מכימי.'],
    ['קשת חשמלית', 0.1, 1, 450, 650, 'you', 'קשת חשמלית מחממת את הגז לטמפרטורה שאף שריפה לא מגיעה אליה.'],
    ['הול', 0.01, 1, 1200, 2500, 'you', 'שדות חשמלי ומגנטי מאיצים יונים של קסנון או קריפטון. לוויינים מודרניים.'],
    ['יוני (רשתות)', 0.001, 0.3, 2500, 4500, 'you', 'רשתות טעונות מאיצות יונים. הכי חסכוני, ולכן לגשושיות לחלל העמוק.']
  ];
  Campus.sim('t6-map', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.2 : 0.56), sel = 9;
    var out = api.readout();
    api.note('הדחף בציר האופקי והדחף הסגולי בציר האנכי, שניהם בסולם לוגריתמי: כל קו ברשת הוא פי 10. הקווים המקווקווים: הדחף הגדול ביותר שמנוע חשמלי יכול לתת בהספק חשמלי נתון, ביעילות של 60%. לחצו על משפחה, או עברו ביניהן בכפתורים.');
    api.onState(function (s) { if (s.sel != null) sel = s.sel; });
    api.keeps(function () { return sel; }, function (v) { sel = v; });
    api.button('המשפחה הקודמת', function () { sel = (sel + FAMS.length - 1) % FAMS.length; api.redraw(); });
    api.button('המשפחה הבאה', function () { sel = (sel + 1) % FAMS.length; api.redraw(); });
    function box() { var nar = cv.w < 520; return { x0: nar ? 44 : 60, x1: cv.w - 20, y0: 30, y1: cv.h - 40, xmin: 1e-4, xmax: 1e8, ymin: 40, ymax: 6000, xlog: true, ylog: true }; }
    api.drag(cv, { tap: true, start: function (x, y) {
      var o = box(), P = H.plot(o), k, best = -1;
      for (k = FAMS.length - 1; k >= 0; k--) { var f = FAMS[k]; if (x >= P.X(f[1]) - 4 && x <= P.X(f[2]) + 4 && y <= P.Y(f[3]) + 4 && y >= P.Y(f[4]) - 4) { best = k; break; } }
      if (best >= 0) { sel = best; api.redraw(); }
      return false;
    } });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, o = box(), P = H.plot(o);
      ctx.clearRect(0, 0, w, h);
      o.xt = [1e-4, 1e-2, 1, 1e2, 1e4, 1e6, 1e8]; o.yt = [100, 1000];
      H.grid(ctx, o, C); H.frame(ctx, o, C);
      H.ticks(ctx, o, C, function (v) { return v >= 1e6 ? K.fmt(v / 1e6) + 'M' : v >= 1e3 ? K.fmt(v / 1e3) + 'k' : v >= 1 ? K.fmt(v) : v === 0.01 ? '0.01' : '0.0001'; }, function (v) { return K.fmt(v); });
      [50, 200, 500, 2000, 5000].forEach(function (v) { K.text(ctx, K.fmt(v), o.x0 - 7, P.Y(v), C.muted, K.NUMS, 'right'); });
      K.text(ctx, 'דחף (ניוטון)', (o.x0 + o.x1) / 2, o.y1 + 30, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'דחף סגולי (שניות)', cv.low ? o.x1 : o.x0 + 6, cv.low ? o.y0 - 14 : o.y0 + 10, C.muted, K.SMALL, cv.low ? 'right' : 'left', true);
      /* power lines: F = 2 eta P / (g0 Isp) */
      /* each line ends at its own height, so that the four names stand one above the other and never meet */
      [[100, '100 ואט', 170], [1e3, '1 קילוואט', 115], [1e4, '10 קילוואט', 78], [1e5, '100 קילוואט', 54]].forEach(function (pw) {
        var a = [P.X(2 * 0.6 * pw[0] / (H.G0 * 6000)), P.Y(6000)], b = [P.X(2 * 0.6 * pw[0] / (H.G0 * pw[2])), P.Y(pw[2])];
        H.curve(ctx, [a, b], C.you + '66', 1.2, [5, 5]);
        K.text(ctx, pw[1], b[0] + 4, b[1] + 6, C.you + 'bb', K.NUMS, 'left', true);
      });
      FAMS.forEach(function (f, k) {
        var x = P.X(f[1]), x2 = P.X(f[2]), y = P.Y(f[4]), y2 = P.Y(f[3]), col = C[f[5]], on = k === sel;
        H.round(ctx, x, y, Math.max(8, x2 - x), Math.max(8, y2 - y), 5, col + (on ? 'aa' : '44'), on ? C.text : col, on ? 2.5 : 1.2);
      });
      var s = FAMS[sel], lx = Math.min(P.X(s[2]) + 8, o.x1 - 4), ly = (P.Y(s[3]) + P.Y(s[4])) / 2;
      K.tag(ctx, s[0], P.X(s[2]) > o.x1 - 140 ? P.X(s[1]) - 8 : lx, ly, C.text, K.SMALL, P.X(s[2]) > o.x1 - 140 ? 'right' : 'left', true);
      K.text(ctx, 'מפרש שמש: בלי דלק בכלל, מעל המפה ↑', o.x0 + 4, o.y0 - 14, C.e, K.SMALL, 'left', true);
      function num(v) { return v >= 1e6 ? K.fmt(v / 1e6, 1) + ' מיליון' : v >= 1e3 ? K.fmt(v / 1e3, 0) + ' אלף' : H.sig(v); }
      out.set('<b>' + s[0] + ':</b> דחף של ' + num(s[1]) + ' עד ' + num(s[2]) + ' ניוטון, דחף סגולי של ' + K.fmt(s[3]) + ' עד ' + K.fmt(s[4]) + ' שניות. ' + s[6]);
    });
  });

  /* =====================================================================================
     2. The shape of a solid grain decides the thrust over time.
     ===================================================================================== */
  function starPoly(n, ro, ri) { var p = [], k; for (k = 0; k < 2 * n; k++) { var r = k % 2 ? ri : ro, a = Math.PI / 2 + Math.PI * k / n; p.push([r * Math.cos(a), r * Math.sin(a)]); } return p; }
  function inPoly(P, x, y) { var c = false, i, j; for (i = 0, j = P.length - 1; i < P.length; j = i++) { if (((P[i][1] > y) !== (P[j][1] > y)) && (x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0])) c = !c; } return c; }
  function segD(px, py, a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], t = K.clamp(((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy), 0, 1), x = a[0] + t * dx - px, y = a[1] + t * dy - py; return Math.sqrt(x * x + y * y); }
  var GRAINS = { tube: { n: 'חור עגול', port: null, r: 0.3 }, star: { n: 'כוכב', port: starPoly(5, 0.6, 0.3) }, spokes: { n: 'כוכב עמוק', port: starPoly(8, 0.8, 0.2) } };
  var GN = 120, GB = 48;
  /* Distance of every cell of the cross-section from the port: the surface burns back at the same speed everywhere,
     so the cells at distance w are the burning surface after a web of w has burnt. -1 = port, -2 = outside the case. */
  function grain(key) {
    var G = GRAINS[key]; if (G.d) return G;
    var d = new Float32Array(GN * GN), i, j, k, mx = 0;
    for (j = 0; j < GN; j++) for (i = 0; i < GN; i++) {
      var x = (i + 0.5) / GN * 2 - 1, y = (j + 0.5) / GN * 2 - 1, r = Math.sqrt(x * x + y * y), v;
      if (r > 1) v = -2;
      else if (!G.port) v = r < G.r ? -1 : r - G.r;
      else if (inPoly(G.port, x, y)) v = -1;
      else { v = 9; for (k = 0; k < G.port.length; k++) v = Math.min(v, segD(x, y, G.port[k], G.port[(k + 1) % G.port.length])); }
      d[j * GN + i] = v; if (v > mx) mx = v;
    }
    var hist = new Float64Array(GB), cell = 4 / (GN * GN);
    for (k = 0; k < d.length; k++) if (d[k] >= 0) hist[Math.min(GB - 1, Math.floor(d[k] / mx * GB))] += cell / (mx / GB);
    G.d = d; G.web = mx; G.P = Array.prototype.slice.call(hist);
    return G;
  }
  function rgb(hex) { var s = hex.replace('#', ''); if (s.length === 3) s = s.replace(/(.)/g, '$1$1'); return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)]; }
  Campus.sim('t6-grain', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.15 : 0.46), key = 'tube', p = 0, run = false, off = document.createElement('canvas');
    off.width = GN; off.height = GN;
    var ch = api.choice({ label: 'צורת החור בדלק', options: [{ value: 'tube', label: 'חור עגול' }, { value: 'star', label: 'כוכב' }, { value: 'spokes', label: 'כוכב עמוק' }], value: 'tube', onChange: function (v) { key = v; burn(); } });
    function burn() { p = H.STILL ? 1 : 0; run = !H.STILL; api.redraw(); }
    api.button('הדלקה', burn);
    var out = api.readout();
    api.note('חתך של מנוע מוצק. הדלק (בכחול) בוער מהחור שבמרכזו החוצה, באותה מהירות בכל נקודה של פני השריפה (בצהוב). הדחף גדל ככל שפני השריפה גדולים יותר. פישוט: הלחץ בתא קבוע, והמנוע ארוך כך שהקצוות לא משנים.');
    api.onState(function (s) { if (s.g) { key = s.g; ch.set(s.g); } p = s.p != null ? s.p : 0; run = s.p == null; api.redraw(); });
    api.loop(function (dt) { if (!run) return; p += dt / 4; if (p >= 1) { p = 1; run = false; } api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, G = grain(key), wb = G.web * p, k;
      ctx.clearRect(0, 0, w, h);
      /* the cross-section */
      var img = off.getContext('2d').createImageData(GN, GN), cb = rgb(C.b), cy = rgb(C.you), ca = rgb(C.a), band = G.web / 40;
      for (k = 0; k < G.d.length; k++) {
        var v = G.d[k], q = k * 4, c = null;
        if (v === -2) continue;
        if (v < 0 || v < wb - band) c = [20, 24, 34];
        else if (v <= wb + band * 0.2 && p > 0) c = cy;
        else c = cb;
        img.data[q] = c[0]; img.data[q + 1] = c[1]; img.data[q + 2] = c[2]; img.data[q + 3] = 255;
      }
      off.getContext('2d').putImageData(img, 0, 0);
      var S = nar ? Math.min(w * 0.62, h * 0.42) : Math.min(h - 30, w * 0.36), sx = nar ? (w - S) / 2 : 16, sy = nar ? 10 : (h - S) / 2;
      ctx.save(); ctx.imageSmoothingEnabled = true; ctx.drawImage(off, sx, sy, S, S); ctx.restore();
      K.ring(ctx, sx + S / 2, sy + S / 2, S / 2, 'rgb(' + ca.join(',') + ')', 4);
      /* thrust (burning area) against time */
      var o = { x0: nar ? 40 : sx + S + 60, x1: w - 14, y0: nar ? sy + S + 26 : 24, y1: h - 36, xmin: 0, xmax: 1, ymin: 0, ymax: 11 }, P = H.plot(o), pts = [], all = [];
      H.frame(ctx, o, C);
      for (k = 0; k < GB; k++) { var X = P.X((k + 0.5) / GB), Y = P.Y(G.P[k]); all.push([X, Y]); if ((k + 0.5) / GB <= p) pts.push([X, Y]); }
      H.curve(ctx, all, C.muted + '55', 1.5, [4, 4]);
      H.curve(ctx, pts, C.you, 3);
      if (pts.length) K.dot(ctx, pts[pts.length - 1][0], pts[pts.length - 1][1], 5, C.you);
      K.text(ctx, 'זמן', (o.x0 + o.x1) / 2, o.y1 + 16, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'דחף', o.x0 - 8, (o.y0 + o.y1) / 2, C.muted, K.SMALL, 'right', true);
      var a0 = G.P[1], aMid = G.P[Math.floor(GB * 0.45)], kind = aMid > a0 * 1.3 ? 'progressive' : aMid < a0 * 0.85 ? 'regressive' : 'neutral';
      out.set({
        progressive: '<b>דחף עולה:</b> החור העגול גדל, ופני השריפה גדלים איתו. המנוע נותן את הדחף הגדול ביותר בסוף, כשהמשגר כבר קל.',
        neutral: '<b>דחף כמעט קבוע:</b> הצלעות של הכוכב מתקצרות בזמן שהחור מתרחב, והשטח הבוער נשאר דומה. בסוף נשארות פינות דלק בין הקודקודים לדופן, והדחף דועך.',
        regressive: '<b>דחף יורד:</b> הקודקודים הארוכים נותנים שטח בוער גדול בהתחלה, ואז מגיעים לדופן ונעלמים. דחף גדול בהמראה, ופחות אחר כך.'
      }[kind]);
    });
  });

  /* =====================================================================================
     3. Electric against chemical: from a low orbit to the geostationary orbit.
     ===================================================================================== */
  var R1 = K.RE + 500, R2 = K.R_GEO, V1 = K.vcirc(R1) * 1000, V2 = K.vcirc(R2) * 1000;
  var AT = (R1 + R2) / 2, DV_HOH = (K.vis(R1, AT) - K.vcirc(R1) + K.vcirc(R2) - K.vis(R2, AT)) * 1000, DV_LOW = V1 - V2;
  var T_HOH = Math.PI * Math.sqrt(AT * AT * AT / K.MU);
  Campus.sim('t6-electric', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.15 : 0.5), p = 1, run = false;
    var sp = H.logSlider(api, { label: 'הספק חשמלי להנעה', min: 1, max: 30, value: 10, unit: 'קילוואט', format: function (v) { return K.fmt(v, v < 10 ? 1 : 0); }, onInput: function () { api.redraw(); } });
    var sm = api.slider({ label: 'מסת הלוויין בהתחלה', min: 500, max: 5000, step: 100, value: 2000, unit: 'ק"ג', digits: 0 });
    var si = api.slider({ label: 'דחף סגולי של המנוע החשמלי', min: 1200, max: 3500, step: 50, value: 1800, unit: 'שניות', digits: 0 });
    function go() { p = H.STILL ? 1 : 0; run = !H.STILL; api.redraw(); }
    api.button('יוצאים לדרך', go);
    var out = api.readout();
    api.note('ממסלול נמוך של 500 ק"מ למסלול הגאוסטציונרי. בכחול: מנוע כימי דו-רכיבי (320 שניות), בשתי פעימות במעבר הוהמן. בזהב: מנוע חשמלי שדוחף כל הזמן, ביעילות של 55%. הספירלה מצוירת בסכמה: במציאות היא מקיפה את כדור הארץ מאות פעמים.');
    api.onState(function (s) { if (s.p) sp.set(s.p); if (s.m) sm.set(s.m); if (s.isp) si.set(s.isp); go(); });
    api.loop(function (dt) { if (!run) return; p += dt / 4; if (p >= 1) { p = 1; run = false; } api.redraw(); });
    function calc() {
      var m0 = sm.value, cc = H.cOf(320), ce = H.cOf(si.value), F = 2 * 0.55 * sp.value * 1000 / ce;
      var mpc = m0 * H.propFrac(DV_HOH, cc), mpe = m0 * H.propFrac(DV_LOW, ce);
      return { m0: m0, mpc: mpc, mpe: mpe, F: F, te: mpe * ce / F };
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, r = calc(), k;
      ctx.clearRect(0, 0, w, h);
      var by = nar ? Math.min(h * 0.56, h - 132) : h * 0.12, step = nar ? 21 : 26, cx = nar ? w / 2 : w * 0.27, cy = nar ? by * 0.48 : h / 2, Rg = nar ? Math.min(w * 0.44, by * 0.44) : Math.min(h * 0.46, w * 0.25), sc = Rg / R2;
      K.ring(ctx, cx, cy, Rg, C.line, 1, [3, 5]); K.ring(ctx, cx, cy, R1 * sc, C.line, 1, [3, 5]);
      K.earthDisc(ctx, cx, cy, K.RE * sc, C);
      /* Hohmann half-ellipse */
      var e = (R2 - R1) / (R2 + R1), hp = [], th;
      for (k = 0; k <= 90; k++) { th = Math.PI * Math.min(p, 1) * k / 90; var rr = AT * (1 - e * e) / (1 + e * Math.cos(th)); hp.push([cx + rr * sc * Math.cos(th), cy - rr * sc * Math.sin(th)]); }
      H.curve(ctx, hp, C.b, 2.5);
      /* the electric spiral: v drops linearly with the velocity change; revolutions are denser near Earth */
      var sp2 = [], n = 600, tot = 0, cum = [0], s;
      for (k = 1; k <= n; k++) { s = (k - 0.5) / n; var v = V1 - s * DV_LOW; tot += v * v * v; cum.push(tot); }
      for (k = 0; k <= Math.round(n * p); k++) {
        s = k / n; var vv = V1 - s * DV_LOW, rs = K.MU / (vv * vv / 1e6), ang = -2 * Math.PI * 16 * cum[k] / tot;
        sp2.push([cx + rs * sc * Math.cos(ang), cy - rs * sc * Math.sin(ang)]);
      }
      H.curve(ctx, sp2, C.you, 1.6);
      /* bars: propellant and time */
      var bx = nar ? 18 : w * 0.56, bw = nar ? w - 36 : w * 0.41, row = nar ? 36 : 54;
      /* the words stand left of the bar, or on it when it is long */
      function word(str, ww, y, color) { var on = ww > bw * 0.55; K.text(ctx, str, on ? bx + bw - 8 : bx + bw - ww - 6, y, on ? '#0b1020' : color, K.SMALL, 'right', true); }
      K.text(ctx, 'דלק, מתוך ' + K.fmt(r.m0) + ' ק"ג', bx + bw, by, C.muted, K.SMALL, 'right', true);
      [[r.mpc, C.b, 'כימי'], [r.mpe, C.you, 'חשמלי']].forEach(function (q, i) {
        var y = by + 12 + i * step, ww = bw * q[0] / r.m0;
        H.rect(ctx, bx, y, bw, 14, C.line + '44'); H.rect(ctx, bx + bw - ww, y, ww, 14, q[1]);
        word(q[2] + ': ' + K.fmt(q[0], 0) + ' ק"ג (' + K.fmt(q[0] / r.m0 * 100, 0) + '%)', ww, y + 7, q[1]);
      });
      var ty = by + 12 + 2 * step + row - 20;
      K.text(ctx, 'זמן הדרך', bx + bw, ty, C.muted, K.SMALL, 'right', true);
      var lmin = Math.log(3600), lmax = Math.log(3e8), L = function (t) { return bw * K.clamp((Math.log(t) - lmin) / (lmax - lmin), 0.02, 1); };
      [[T_HOH, C.b, 'כימי'], [r.te, C.you, 'חשמלי']].forEach(function (q, i) {
        var y = ty + 12 + i * step, ww = L(q[0]);
        H.rect(ctx, bx, y, bw, 14, C.line + '44'); H.rect(ctx, bx + bw - ww, y, ww, 14, q[1]);
        word(q[2] + ': ' + H.span(q[0]), ww, y + 7, q[1]);
      });
      out.set('המנוע החשמלי דוחף ב-<b>' + K.fmt(r.F, 2) + ' ניוטון</b>, בערך המשקל של ' + K.fmt(r.F / 9.81 * 1000, 0) + ' גרם. הוא צריך יותר שינוי מהירות (' + K.fmt(DV_LOW / 1000, 1) + ' ק"מ בשנייה מול ' + K.fmt(DV_HOH / 1000, 1) + '), אבל חוסך ' + K.fmt(r.mpc - r.mpe, 0) + ' ק"ג של דלק, ומשלם בזמן: ' + H.span(r.te) + ' במקום ' + H.span(T_HOH) + '.');
    });
  });

  /* =====================================================================================
     4. Choosing propulsion for a mission.
     ===================================================================================== */
  var ENG = [   // [name, Isp, kind: c = chemical (restarts), s = solid (one burn), e = electric, efficiency]
    ['גז קר', 70, 'c'], ['חד-רכיבי (הידרזין)', 225, 'c'], ['דו-רכיבי אגיר', 320, 'c'], ['מוצק', 290, 's'], ['חשמלי, הול', 1800, 'e', 0.55], ['חשמלי, יוני', 3000, 'e', 0.65]
  ];
  var MIS = [   // name, velocity change, dry mass, power for propulsion (W), needs thrust above the Moon's weight, most days of thrusting
    { n: 'לוויין תצפית נמוך, 7 שנים', dv: 150, dry: 400, pw: 400, lift: 0, days: 7 * 365, solid: 'נדלק פעם אחת ולא נכבה, והמשימה צריכה הרבה פעימות קטנות לאורך שנים', short: 'נדלק פעם אחת, וצריך הרבה פעימות קטנות',
      real: 'לווייני תצפית רבים נושאים הידרזין. אבל לפי מספר הלוויינים, ההנעה החשמלית כבר מובילה: אלפי לווייני תקשורת נמוכים טסים היום עם מנועי הול.' },
    { n: 'לוויין תקשורת: אל המסלול הגאוסטציונרי ו-15 שנים בו', dv: 2250, dry: 2000, pw: 10000, lift: 0, days: 365, solid: 'יכול לתת את הדחיפה הגדולה אל המסלול, אבל לא לתחזק אותו 15 שנים', short: 'נדלק פעם אחת, ולא יתחזק את המסלול 15 שנים',
      real: 'רוב לווייני התקשורת נושאים מנוע דו-רכיבי אגיר. מאז 2015 יש גם לוויינים חשמליים לגמרי: הם מגיעים למסלול הגאוסטציונרי אחרי כחצי שנה במקום כמה שבועות, ובזכות זה שוקלים הרבה פחות בשיגור.' },
    { n: 'נחתת על הירח: מהמסלול סביב הירח אל הקרקע', dv: 1900, dry: 1000, pw: 1000, lift: 1.62 * 1.5, days: 1, solid: 'אי אפשר לווסת אותו, ואי אפשר לכבות אותו בדיוק מעל הקרקע', short: 'אי אפשר לווסת אותו או לכבות אותו בזמן',
      real: 'נחתות משתמשות במנוע כימי שאפשר לווסת, בדרך כלל דו-רכיבי. רק מנוע כזה נותן דחף גדול מספיק כדי להחזיק את הנחתת מול הכבידה של הירח עד הקרקע.' },
    { n: 'גשושית לחגורת האסטרואידים', dv: 11000, dry: 750, pw: 10000, lift: 0, days: 10 * 365, solid: 'נדלק פעם אחת, והדלק כבד פי עשרות מהגשושית', short: 'נדלק פעם אחת, והדלק כבד פי עשרות מהגשושית',
      real: 'הגשושית Dawn של נאס"א קיבלה ממנועי יונים יותר מ-11 ק"מ בשנייה, והקיפה בזה אחר זה את וסטה ואת קרס. בהנעה כימית משימה כזאת לא הייתה אפשרית.' }
  ];
  Campus.sim('t6-choose', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.25 : 0.56), mi = 0;
    var mc = api.choice({ label: 'המשימה', options: MIS.map(function (m, k) { return { value: k, label: m.n.split(':')[0].split(',')[0] }; }), value: 0, onChange: function (v) { mi = +v; } });
    var out = api.readout();
    api.note('לכל מנוע: כמה דלק המשימה דורשת, כאחוז מהמסה היבשה של החללית, והאם הוא יכול לבצע אותה. המנועים החשמליים מקבלים את ההספק שיש לחללית להנעה.');
    api.onState(function (s) { if (s.m != null) { mi = s.m; mc.set(s.m); } });
    function judge(e, m) {
      var c = H.cOf(e[1]), prop = m.dry * (Math.exp(m.dv / c) - 1), r = { prop: prop, ok: 2, why: '' };
      if (e[2] === 's') { r.ok = 0; r.why = m.solid; r.short = m.short; return r; }
      if (m.lift && (e[2] === 'e' || e[0] === 'גז קר')) {
        var F = e[2] === 'e' ? 2 * e[3] * m.pw / c : 10;
        r.ok = 0; r.why = 'דחף של ' + H.sig(F) + ' ניוטון, וצריך יותר מ-' + K.fmt((m.dry + prop) * m.lift / 1000, 1) + ' אלף ניוטון רק כדי לא ליפול'; r.short = 'חלש מדי: ' + H.sig(F) + ' ניוטון, וצריך ' + K.fmt((m.dry + prop) * m.lift / 1000, 1) + ' אלף'; return r;
      }
      if (prop > 3 * m.dry) { r.ok = 0; r.why = prop > 1000 * m.dry ? 'הדלק כבד יותר מפי אלף מהחללית' : 'הדלק כבד פי ' + K.fmt(prop / m.dry, prop > 30 * m.dry ? 0 : 1) + ' מהחללית'; return r; }
      if (e[2] === 'e') {
        var Fe = 2 * e[3] * m.pw / c, days = prop * c / Fe / 86400;
        if (days > m.days) { r.ok = 0; r.why = 'בדחף של ' + H.sig(Fe) + ' ניוטון זה ייקח ' + H.span(days * 86400); return r; }
        r.why = 'דחף של ' + H.sig(Fe) + ' ניוטון: ' + H.span(days * 86400) + ' של דחיפה בסך הכול';
      }
      if (prop > 1.5 * m.dry) { r.ok = 1; r.why = 'אפשרי, אבל הדלק כבד מהחללית עצמה'; }
      if (!r.why) r.why = e[2] === 'c' && e[1] < 100 ? 'פשוט ובטוח, אבל כבד' : 'מתאים';
      return r;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, m = MIS[mi];
      ctx.clearRect(0, 0, w, h);
      if (nar) K.text(ctx, 'שינוי מהירות: ' + K.fmt(m.dv) + ' מ/ש, מסה יבשה: ' + K.fmt(m.dry) + ' ק"ג', w - 12, 14, C.text, K.SMALL, 'right', true);
      else K.text(ctx, m.n + ': שינוי מהירות של ' + K.fmt(m.dv) + ' מטר בשנייה, ' + K.fmt(m.dry) + ' ק"ג יבש', w - 10, 14, C.text, K.SMALL, 'right', true);
      var top = nar ? 30 : 34, flat = cv.low, rh = (h - top - (nar ? 2 : 8)) / ENG.length, nameW = nar ? 0 : flat ? 122 : 150, bx0 = 12, bx1 = w - 12 - nameW;
      ENG.forEach(function (e, k) {
        var r = judge(e, m), y = top + k * rh, col = r.ok === 2 ? C.ok || C.c : r.ok === 1 ? C.b : (C.bad || C.d);
        if (!nar) K.text(ctx, e[0], w - 12, y + rh * 0.35, C.text, K.LABEL, 'right', true);
        var pct = r.prop / m.dry * 100, fuel = (r.ok === 2 ? '✓ ' : r.ok === 1 ? '~ ' : '✗ ') + (pct > 300 ? 'דלק: יותר מפי 3 מהמסה היבשה' : 'דלק: ' + H.mass(r.prop) + ' (' + K.fmt(pct, pct < 10 ? 1 : 0) + '%)');
        /* phone: the name and the fuel on one line, a thin bar, and the reason under it */
        var low = rh < 50, by = nar ? y + 17 : y + rh * (low ? 0.1 : 0.18), bh = nar ? 4 : low ? 8 : 12, frac = K.clamp(r.prop / (3 * m.dry), 0, 1), bw = (bx1 - bx0) * frac;
        if (flat) {
          var fx = bx1 - 138; bw = (fx - bx0) * frac;
          H.rect(ctx, bx0, y + 4, fx - bx0, 8, C.line + '33'); H.rect(ctx, fx - bw, y + 4, Math.max(2, bw), 8, col + 'cc');
          K.text(ctx, fuel, bx1, y + 8, col, K.SMALL, 'right', true); K.text(ctx, r.short || r.why, bx1, y + 22, C.muted, K.NUMS, 'right', true);
          return;
        }
        H.rect(ctx, bx0, by, bx1 - bx0, bh, C.line + '33');
        H.rect(ctx, bx1 - bw, by, Math.max(2, bw), bh, col + 'cc');
        if (nar) { K.text(ctx, e[0], bx1, y + 8, C.text, K.SMALL, 'right', true); K.text(ctx, fuel, bx0, y + 8, col, K.SMALL, 'left', true); }
        else K.text(ctx, fuel, bx1, by + bh + (low ? 9 : 12), col, K.SMALL, 'right', true);
        K.text(ctx, nar && r.short || r.why, bx1, nar ? y + 31 : by + bh + (low ? 23 : 28), C.muted, K.NUMS, 'right', true);
      });
      out.set('<b>בפועל:</b> ' + m.real);
    });
  });
})();
