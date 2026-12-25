/* Chapter 2, topic 5: element sets, the TLE format, mean motion and propagators.
   The TLE shown throughout is a real, public one (NOAA 14, epoch 16 November 1997), the example of the CelesTrak format documentation.
   Axes of the 3D scene: the equator is the xy-plane, north is +z, and +x is the fixed direction in the sky (the vernal equinox). */
(function () {
  'use strict';
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var MU = 398600.4418;          // km^3/s^2, Earth's gravitational parameter GM
  var R_EARTH = 6371;            // km, mean radius
  var DAY_MIN = 1440;            // minutes in a (solar) day: the day that TLE mean motion counts revolutions in
  var TWO_PI = 2 * Math.PI, DEG = Math.PI / 180;
  var TLE_NAME = 'NOAA 14';
  var TLE = ['1 23455U 94089A   97320.90946019  .00000140  00000-0  10191-3 0  2621',
             '2 23455  99.0090 272.6745 0008546 223.1686 136.8816 14.11711747148495'];
  var SPLIT = 33;                // on a narrow screen each TLE line is drawn as two rows, cut before this character (no field straddles the cut)
  /* The elements, read from the TLE itself (0-based character positions; the format's columns are these plus one). */
  var EL = {
    i: parseFloat(TLE[1].substring(8, 16)), Om: parseFloat(TLE[1].substring(17, 25)), e: parseFloat('0.' + TLE[1].substring(26, 33)),
    w: parseFloat(TLE[1].substring(34, 42)), M: parseFloat(TLE[1].substring(43, 51)), n: parseFloat(TLE[1].substring(52, 63)),
    rev: parseInt(TLE[1].substring(63, 68), 10)
  };
  var H_GEO = 35786, R_GEO = 42164;   // km: standard geostationary altitude (above the equatorial radius) and orbit radius (course rule)
  function altOf(r) { return Math.abs(r - R_GEO) < 15 ? H_GEO : r - R_EARTH; }   // mean altitude; GEO is quoted by the standard figure
  var A_ISS = R_EARTH + 420;                                       // km, the space station's orbit
  var N_ISS = 86400 / (TWO_PI * Math.sqrt(Math.pow(A_ISS, 3) / MU)); // revolutions per day: 15.5
  var V_ISS = Math.sqrt(MU / A_ISS);                               // km/s: 7.66
  var DECAY_ISS = 0.07;          // km per day: the station's average decay (about 2 km a month); a toy constant rate
  var DRAG_MISS = 0.1;           // toy model: a propagator that models drag misjudges it by 10 percent
  var BASE_ERR = 1;              // km: typical accuracy of a TLE at its epoch
  var LABEL = '600 14px "Noto Sans Hebrew", sans-serif', SMALL = '500 13px "Noto Sans Hebrew", sans-serif';
  var NUM = '500 17px "Handjet", monospace', TICK = '500 16px "Handjet", monospace', SYM = 'italic 600 19px "STIX Two Text", "STIX Two Math", serif';
  /* Handjet in a lighter weight: in the bold weight a zero and an eight are hard to tell apart at small sizes, and a TLE is full of both. */
  function numFont(px, weight) { return (weight || 500) + ' ' + px + 'px "Handjet", monospace'; }

  /* ---- 2D drawing helpers ---- */
  function arrow(ctx, x1, y1, x2, y2, color, w, dash) {
    var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy);
    ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = w || 3; ctx.lineCap = 'round';
    if (dash) ctx.setLineDash(dash);
    if (len < 1) { ctx.beginPath(); ctx.arc(x1, y1, 2, 0, 7); ctx.fill(); ctx.restore(); return; }
    var ux = dx / len, uy = dy / len, head = Math.min(12, len * 0.45);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * head * 0.7, y2 - uy * head * 0.7); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * head - uy * head * 0.5, y2 - uy * head + ux * head * 0.5);
    ctx.lineTo(x2 - ux * head + uy * head * 0.5, y2 - uy * head - ux * head * 0.5); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function text(ctx, s, x, y, color, font, align, rtl) {
    ctx.save(); ctx.font = font || LABEL; ctx.fillStyle = color; ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore();
  }
  function dot(ctx, x, y, r, color) { ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); }
  function ring(ctx, x, y, r, color, w) { ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 1.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.restore(); }
  function star(ctx, x, y, r, color) {
    var k, a, rr; ctx.save(); ctx.fillStyle = color; ctx.beginPath();
    for (k = 0; k < 8; k++) { a = k * Math.PI / 4; rr = k % 2 ? r * 0.38 : r; if (k) ctx.lineTo(x + rr * Math.sin(a), y - rr * Math.cos(a)); else ctx.moveTo(x, y - rr); }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }
  function fmt(n, d) { return n.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function quiet(out) { var last = null; return function (html) { if (html !== last) { last = html; out.set(html); } }; }

  /* ---- 3D helpers ---- */
  /* Position on a circular orbit of radius r: inclination i, node angle Om, and u = angle along the orbit from the ascending node (radians). */
  function pos(r, i, Om, u) {
    var cu = Math.cos(u), su = Math.sin(u), ci = Math.cos(i), si = Math.sin(i), cO = Math.cos(Om), sO = Math.sin(Om);
    return [r * (cO * cu - sO * su * ci), r * (sO * cu + cO * su * ci), r * su * si];
  }
  function ringPts(r, i, Om, n) { var p = [], k; for (k = 0; k <= n; k++) p.push(pos(r, i, Om, TWO_PI * k / n)); return p; }
  function linePts(a, b, n) { var p = [], k, t; for (k = 0; k <= n; k++) { t = k / n; p.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]); } return p; }
  function arcPts(r, a0, a1, n) { var p = [], k, a; for (k = 0; k <= n; k++) { a = a0 + (a1 - a0) * k / n; p.push([r * Math.cos(a), r * Math.sin(a), 0]); } return p; }
  /* A polyline in space. Only the pieces on the requested side are drawn: back = farther from the viewer than the Earth's centre. */
  function line3(ctx, api, view, pts, back, color, w, dash) {
    var k, q, on = false;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    for (k = 0; k < pts.length; k++) {
      q = api.project(pts[k], view);
      if ((q.d > 0) === back) { if (on) ctx.lineTo(q.x, q.y); else { ctx.moveTo(q.x, q.y); on = true; } } else on = false;
    }
    ctx.stroke(); ctx.restore();
  }
  /* Half of a flat ring (between radii rIn and rOut) in the plane with inclination i and node angle Om: the far half or the near half. */
  function disc3(ctx, api, view, i, Om, rIn, rOut, back, fill) {
    var A = api.project(pos(1, i, Om, 0), view).d, B = api.project(pos(1, i, Om, Math.PI / 2), view).d, phi = Math.atan2(B, A);
    var u0 = back ? phi - Math.PI / 2 : phi + Math.PI / 2, n = 40, k, q;
    ctx.save(); ctx.fillStyle = fill; ctx.beginPath();
    for (k = 0; k <= n; k++) { q = api.project(pos(rOut, i, Om, u0 + Math.PI * k / n), view); if (k) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }
    for (k = n; k >= 0; k--) { q = api.project(pos(rIn, i, Om, u0 + Math.PI * k / n), view); ctx.lineTo(q.x, q.y); }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }
  function arrow3(ctx, api, view, p0, p1, back, color, w, dash) {
    var a = api.project(p0, view), b = api.project(p1, view);
    if ((b.d > 0) === back) arrow(ctx, a.x, a.y, b.x, b.y, color, w, dash);
  }
  function dot3(ctx, api, view, p, back, r, color, hollow) {
    var q = api.project(p, view);
    if ((q.d > 0) === back) { if (hollow) { dot(ctx, q.x, q.y, r, 'rgba(0,0,0,0.85)'); ring(ctx, q.x, q.y, r, color, 2); } else dot(ctx, q.x, q.y, r, color); }
  }
  /* The Earth: an opaque ball, the near half of the equator, and (when rot is given, in radians) meridians every 30 degrees that turn with it. */
  function earth3(ctx, api, view, C, R, rot, mark) {
    var c = api.project([0, 0, 0], view), rad = view.scale * R, g, m, lat, lon, pts;
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,1)'; ctx.beginPath(); ctx.arc(c.x, c.y, rad, 0, 7); ctx.fill();
    var ph = window.Campus && Campus.earth && Campus.earth(ctx, c.x, c.y, rad, { lat0: view.pitch / DEG, lon0: (rot == null ? 30 : -90 - rot / DEG) - view.yaw / DEG });      /* the photograph, in a lesson */
    if (!ph) {
    g = ctx.createRadialGradient(c.x - rad * 0.3, c.y - rad * 0.3, rad * 0.1, c.x, c.y, rad);
    g.addColorStop(0, C.a + 'cc'); g.addColorStop(1, C.a + '33'); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = C.a + '88'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    }
    if (rot != null) for (m = 0; m < 12; m++) {
      lon = rot + m * 30 * DEG; pts = [];
      for (lat = -90; lat <= 90; lat += 6) pts.push([R * Math.cos(lat * DEG) * Math.cos(lon), R * Math.cos(lat * DEG) * Math.sin(lon), R * Math.sin(lat * DEG)]);
      if (m || !mark) line3(ctx, api, view, pts, false, C.a + '55', 1); else line3(ctx, api, view, pts, false, C.d, 2.6);
    }
    line3(ctx, api, view, ringPts(R, 0, 0, 72), false, C.a + 'dd', 1.5);
  }
  function mkView(cv, yawDeg, pitch, spanX, spanY, down) {
    var s = Math.min(cv.w / spanX, cv.h / spanY);
    return { yaw: yawDeg * DEG, pitch: pitch, scale: s, cx: cv.w / 2, cy: cv.h / 2 + (down || 0) * s };
  }
  /* Dragging the picture sideways turns the view; the slider stays in step, so the keyboard can do the same. */
  function spin(api, cv, yawS) {
    var x0 = 0, y0 = 0;
    api.drag(cv, {
      start: function (x) { x0 = x; y0 = yawS.value; return true; },
      move: function (x) { var v = y0 + (x - x0) * 0.5; v = ((v + 180) % 360 + 360) % 360 - 180; yawS.set(Math.round(v)); }
    });
  }
  function seg(ctx, x1, y1, x2, y2, color, w, dash) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }
  function box(ctx, x, y, w, h, r, fill, stroke, lw) {
    ctx.save(); ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); }
    ctx.restore();
  }
  function earth(ctx, cx, cy, R, C) {
    if (window.Campus && Campus.earth && Campus.earth(ctx, cx, cy, R)) return;      /* the photograph, in a lesson */
    var g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
    g.addColorStop(0, C.a + 'cc'); g.addColorStop(1, C.a + '33');
    ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.strokeStyle = C.a + '88'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  }
  function axes(ctx, C, bx, xr, yr, xt, yt, xTitle, yTitle) {
    function X(v) { return bx.x + (v - xr[0]) / (xr[1] - xr[0]) * bx.w; }
    function Y(v) { return bx.y + bx.h - (v - yr[0]) / (yr[1] - yr[0]) * bx.h; }
    yt.forEach(function (v) { seg(ctx, bx.x, Y(v), bx.x + bx.w, Y(v), C.line, 1); text(ctx, fmt(v), bx.x - 8, Y(v), C.muted, TICK, 'right'); });
    xt.forEach(function (v) { seg(ctx, X(v), bx.y + bx.h, X(v), bx.y + bx.h + 4, C.muted, 1.2); text(ctx, String(v), X(v), bx.y + bx.h + 14, C.muted, TICK); });
    seg(ctx, bx.x, bx.y, bx.x, bx.y + bx.h, C.muted, 1.2); seg(ctx, bx.x, bx.y + bx.h, bx.x + bx.w, bx.y + bx.h, C.muted, 1.2);
    if (xTitle) text(ctx, xTitle, bx.x + bx.w / 2, bx.y + bx.h + 34, C.muted, SMALL, 'center', true);
    if (yTitle) text(ctx, yTitle, bx.x - 30, bx.y - 16, C.muted, SMALL, 'left', true);
    return { X: X, Y: Y };
  }
  function norm360(d) { return ((d % 360) + 360) % 360; }
  function kepE(M, e) {                          // Kepler's equation M = E - e sin E, solved by Newton's method
    M = M % TWO_PI; if (M < 0) M += TWO_PI;
    var E = e < 0.8 ? M : Math.PI, i, d;
    for (i = 0; i < 40; i++) { d = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); E -= d; if (Math.abs(d) < 1e-10) break; }
    return E;
  }
  function nuOfE(E, e) { var nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2)); return nu < 0 ? nu + TWO_PI : nu; }
  /* From revolutions per day to period (minutes) and semi-major axis (km): Kepler's third law. */
  function periodMin(n) { return DAY_MIN / n; }
  function aOfN(n) { return Math.pow(MU * Math.pow(periodMin(n) * 60 / TWO_PI, 2), 1 / 3); }
  function fmtMin(m) {
    if (m < 180) return fmt(m, 1) + ' דקות';
    var hh = Math.floor(m / 60), mm = Math.round(m - hh * 60); if (mm === 60) { hh += 1; mm = 0; }
    return hh + ' שעות ו-' + mm + ' דקות';
  }

  /* The fields of the TLE, in reading order. spans: line (0 or 1), first and last character (0-based). col: a key of api.colors. mark: an orbital element (underlined always). */
  var FIELDS = [
    { he: 'מספר קטלוגי', col: 'text', spans: [{ line: 0, a: 2, b: 6 }, { line: 1, a: 2, b: 6 }],
      say: 'מספר קטלוגי: <b>23455</b>. המספר הסידורי של העצם בקטלוג העצמים שבמעקב. הוא חוזר בשתי השורות. הספרה הראשונה בכל שורה היא מספר השורה.' },
    { he: 'סיווג', col: 'text', spans: [{ line: 0, a: 7, b: 7 }],
      say: 'סיווג: <b>U</b>, כלומר מידע לא מסווג שמותר לפרסם. כל TLE שמתפרסם לציבור מסומן כך.' },
    { he: 'מזהה בין-לאומי', col: 'text', spans: [{ line: 0, a: 9, b: 14 }],
      say: 'מזהה בין-לאומי: <b>94089A</b>. השיגור ה-<b>89</b> של שנת <b>1994</b>, והאות <b>A</b> מציינת את העצם הראשון מאותו שיגור.' },
    { he: 'epoch', col: 'you', mark: true, spans: [{ line: 0, a: 18, b: 31 }],
      say: 'ה-epoch: <b>97320.90946019</b>. שתי ספרות של שנה, <b>97</b>, ואחריהן מספר היום בשנה עם שבר: היום ה-<b>320</b> ועוד 0.909 יממה. כלומר 16 בנובמבר 1997, בשעה <b>21:49:37 UTC</b>.' },
    { he: 'קצב השינוי של n', col: 'text', spans: [{ line: 0, a: 33, b: 42 }, { line: 0, a: 44, b: 51 }],
      say: 'חצי מקצב השינוי של התנועה הממוצעת: <b>0.00000140</b> הקפות ביממה, בכל יממה. מספר חיובי: הלוויין מקיף קצת יותר מהר מיום ליום, כי הגרר מנמיך אותו. השדה שאחריו, שכולו אפסים, הוא קצב השינוי של הקצב הזה.' },
    { he: 'מקדם הגרר B*', col: 'text', spans: [{ line: 0, a: 53, b: 60 }],
      say: 'מקדם הגרר <b>B*</b>: כתוב <b>10191-3</b>, וקוראים <b>0.10191 × 10⁻³</b>. שתי הספרות האחרונות הן החזקה של 10. המקדם אומר לפרופגטור כמה הגרר האטמוספרי משפיע על הלוויין הזה.' },
    { he: 'מספר הסט', col: 'text', spans: [{ line: 0, a: 62, b: 67 }],
      say: 'מספר הסט: <b>262</b>. זה ה-TLE ה-262 שהופק לעצם הזה. הספרה <b>0</b> שלפניו מציינת את סוג המודל, והיא 0 בכל TLE שמתפרסם.' },
    { he: 'אינקלינציה', col: 'c', mark: true, spans: [{ line: 1, a: 8, b: 15 }],
      say: 'אינקלינציה <span class="c-c">i</span>: <b>99.0090°</b>. מעל 90°, ולכן המסלול רטרוגרדי, וכמעט קוטבי.' },
    { he: 'RAAN', col: 'b', mark: true, spans: [{ line: 1, a: 17, b: 24 }],
      say: '<span class="c-b">Ω</span>: <b>272.6745°</b>. הזווית במישור המשווה מנקודת האביב אל הצומת העולה.' },
    { he: 'אקסצנטריות', col: 'text', mark: true, spans: [{ line: 1, a: 26, b: 32 }],
      say: 'אקסצנטריות: כתוב <b>0008546</b>, וקוראים <b>0.0008546</b>. הנקודה העשרונית שבראש המספר לא נכתבת, כדי לחסוך מקום. זה מסלול כמעט מעגלי.' },
    { he: 'ארגומנט הפריגיאה', col: 'd', mark: true, spans: [{ line: 1, a: 34, b: 41 }],
      say: 'ארגומנט הפריגיאה <span class="c-d">ω</span>: <b>223.1686°</b>. הזווית במישור המסלול מהצומת העולה אל הפריגיאה.' },
    { he: 'אנומליה ממוצעת', col: 'e', mark: true, spans: [{ line: 1, a: 43, b: 50 }],
      say: 'אנומליה ממוצעת <span class="c-e">M</span>: <b>136.8816°</b>. מקום הלוויין ב-epoch, לפי השעון. האנומליה האמיתית לא כתובה ב-TLE: מחשבים אותה.' },
    { he: 'תנועה ממוצעת', col: 'a', mark: true, spans: [{ line: 1, a: 52, b: 62 }],
      say: 'תנועה ממוצעת <span class="c-a">n</span>: <b>14.11711747</b> הקפות ביממה. היא באה במקום <span class="c-a">a</span>: ממנה מחשבים את זמן המחזור, וממנו את גודל המסלול.' },
    { he: 'מספר ההקפה', col: 'text', spans: [{ line: 1, a: 63, b: 67 }],
      say: 'מספר ההקפה ב-epoch: <b>14,849</b>. כל כך הרבה הקפות השלים הלוויין מאז שיגורו, כמעט שלוש שנים קודם לכן.' },
    { he: 'ספרת ביקורת', col: 'text', show: '1   5', spans: [{ line: 0, a: 68, b: 68 }, { line: 1, a: 68, b: 68 }],
      say: 'ספרת ביקורת: <b>1</b> בשורה הראשונה ו-<b>5</b> בשנייה. מחברים את כל הספרות בשורה, סופרים כל סימן מינוס כ-1, ולוקחים את ספרת האחדות של הסכום. כך מתגלה שגיאת העתקה.' }
  ];

  /* =====================================================================================
     1. A real TLE, field by field.
     ===================================================================================== */
  Campus.sim('t5-tle', function (host, api) {
    var C = api.colors, narrow = !Campus.flat() && (host.clientWidth || 700) < 520, cv = api.canvas(narrow ? 0.86 : 0.37);
    var fS = api.slider({ label: 'השדה המסומן', min: 1, max: FIELDS.length, step: 1, value: 1, digits: 0 });
    var out = api.readout();
    api.note('TLE אמיתי של לוויין מזג האוויר NOAA 14, מנובמבר 1997. אפשר גם ללחוץ על שדה בתמונה. הקווים הצבעוניים מסמנים את האלמנטים המסלוליים ואת ה-epoch.');
    api.onState(function (s) { if (s.f != null) fS.set(s.f); });
    function lay() {
      var w = cv.w, stack = w < 520, pad = stack ? 8 : 14, per = stack ? 69 - SPLIT : 69, cw = (w - 2 * pad) / per;
      return { stack: stack, pad: pad, cw: cw, rowH: stack ? 27 : 36, y0: 62 };
    }
    function cell(L, line, idx) {                           // centre of one character cell
      var part = L.stack && idx >= SPLIT ? 1 : 0;
      return { x: L.pad + (idx - part * SPLIT + 0.5) * L.cw, y: L.y0 + (L.stack ? line * (2 * L.rowH + 12) + part * L.rowH : line * L.rowH) };
    }
    function rectOf(L, sp) { var p = cell(L, sp.line, sp.a), q = cell(L, sp.line, sp.b); return { x: p.x - L.cw / 2 - 2, y: p.y - L.rowH / 2 + 3, w: q.x - p.x + L.cw + 4, h: L.rowH - 6 }; }
    function fieldAt(x, y) {
      var L = lay(), k, j, r;
      for (k = 0; k < FIELDS.length; k++) for (j = 0; j < FIELDS[k].spans.length; j++) {
        r = rectOf(L, FIELDS[k].spans[j]);
        if (x >= r.x - 3 && x <= r.x + r.w + 3 && y >= r.y - 4 && y <= r.y + r.h + 4) return k;
      }
      return -1;
    }
    cv.el.addEventListener('pointermove', function (e) { var b = cv.el.getBoundingClientRect(); cv.el.style.cursor = fieldAt(e.clientX - b.left, e.clientY - b.top) >= 0 ? 'pointer' : ''; });
    api.drag(cv, {
      start: function (x, y) {
        var L = lay(), k, j, r;
        for (k = 0; k < FIELDS.length; k++) for (j = 0; j < FIELDS[k].spans.length; j++) {
          r = rectOf(L, FIELDS[k].spans[j]);
          if (x >= r.x - 3 && x <= r.x + r.w + 3 && y >= r.y - 4 && y <= r.y + r.h + 4) { fS.set(k + 1); return false; }
        }
        return false;
      }
    });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), sel = FIELDS[Math.round(fS.value) - 1], col = C[sel.col], fs = Math.max(12, Math.min(22, L.cw * 2));
      var line, idx, ch, c, r, inSel;
      ctx.clearRect(0, 0, w, h);
      text(ctx, TLE_NAME, L.pad + 2, 24, C.muted, NUM, 'left');
      /* the orbital elements and the epoch are always underlined in their colours */
      FIELDS.forEach(function (f) {
        if (!f.mark) return;
        f.spans.forEach(function (sp) { var q = rectOf(L, sp); seg(ctx, q.x + 3, q.y + q.h + 2, q.x + q.w - 3, q.y + q.h + 2, C[f.col] + 'bb', 2); });
      });
      sel.spans.forEach(function (sp) { r = rectOf(L, sp); box(ctx, r.x, r.y, r.w, r.h, 5, col + '33', col, 1.6); });
      for (line = 0; line < 2; line++) for (idx = 0; idx < 69; idx++) {
        ch = TLE[line].charAt(idx); if (ch === ' ') continue;
        c = cell(L, line, idx);
        inSel = sel.spans.some(function (sp) { return sp.line === line && idx >= sp.a && idx <= sp.b; });
        text(ctx, ch, c.x, c.y + 1, inSel ? C.text : C.text + 'b0', numFont(fs));
      }
      /* the magnifier: the chosen field, large */
      var sp0 = sel.spans[0], str = sel.show || TLE[sp0.line].substring(sp0.a, sp0.b + 1).trim(), bs = L.stack ? 28 : 36, step = bs * 0.6;
      var mw = Math.max(str.length * step + 40, 130), mh = bs + 26, mx = w / 2 - mw / 2, my = h - mh - 14, j;
      r = rectOf(L, sp0);
      seg(ctx, r.x, r.y + r.h, mx, my, col + '66', 1.2); seg(ctx, r.x + r.w, r.y + r.h, mx + mw, my, col + '66', 1.2);
      box(ctx, mx, my, mw, mh, 10, 'rgba(0,0,0,0.6)', col, 1.8);
      for (j = 0; j < str.length; j++) if (str.charAt(j) !== ' ') text(ctx, str.charAt(j), w / 2 + (j - (str.length - 1) / 2) * step, my + mh / 2 + 1, C.text, numFont(bs));
      text(ctx, sel.he, w / 2, my - 15, col, LABEL, 'center', true);
      out.set(sel.say);
    }
    api.onDraw(draw);
  });

  /* =====================================================================================
     2. Mean motion: revolutions per day, and what follows from it (period, a, altitude).
     ===================================================================================== */
  var KNOWN = [
    { n: 1.0027, he: 'כך נע לוויין גאוסטציונרי: הקפה אחת ביממה כוכבית, שקצרה ב-4 דקות מ-1,440. רדיוס המסלול 42,164 ק"מ, והגובה הגאוסטציונרי המקובל, 35,786 ק"מ, נמדד מעל קו המשווה.' },
    { n: 2.0056, he: 'כך נעים לווייני ה-GPS, וגם לוויינים במסלול מולניה.' },
    { n: EL.n, he: 'זה הערך שכתוב ב-TLE של NOAA 14.' },
    { n: 14.31, he: 'כך נע Sentinel-2.' },
    { n: 15.5, he: 'כך נעה תחנת החלל.' }
  ];
  Campus.sim('t5-mean-motion', function (host, api) {
    var C = api.colors, narrow = !Campus.flat() && (host.clientWidth || 700) < 520, cv = api.canvas(narrow ? 1.0 : 0.56), day = 0;
    var nS = api.slider({ label: 'תנועה ממוצעת n', min: 1, max: 16.4, step: 0.0001, value: EL.n, unit: 'ביממה', digits: 3 });
    var out = api.readout(), say = quiet(out);
    api.note('כדור הארץ והמסלול בקנה מידה, והתמונה מתרחקת כשהמסלול גדל. המסלול מעגלי. הפס שלמטה הוא יממה אחת, ובכל הקפה נצבע בו קטע אחד. הזמן מואץ.');
    api.onState(function (s) { if (s.n != null) { day = 0; nS.set(s.n); } });
    var kHold = null;                                       // the zoom is frozen while the orbit is dragged
    function sc() { var sh = cv.h - 64 - 38, a = aOfN(nS.value); return { k: kHold || (Math.min(cv.w, sh) / 2 - 8) / Math.max(a * 1.14, 11500), cx: cv.w / 2, cy: sh / 2 + 6, a: a }; }
    var hand = api.grab(cv, [{ at: function () { var g = sc(), th = TWO_PI * nS.value * day; return [g.cx + g.a * g.k * Math.cos(th), g.cy - g.a * g.k * Math.sin(th)]; },
      hit: function (x, y) { var g = sc(); return Math.abs(Math.hypot(x - g.cx, y - g.cy) - g.a * g.k); },
      start: function () { kHold = sc().k; }, end: function () { kHold = null; },
      set: function (x, y) { var g = sc(), a = Math.max(R_EARTH + 150, Math.hypot(x - g.cx, y - g.cy) / g.k), T = TWO_PI * Math.sqrt(a * a * a / MU) / 60; nS.set(Math.max(1, Math.min(16.4, Math.round(DAY_MIN / T * 1000) / 1000))); } }],
      { hint: 'גררו את המסלול פנימה או החוצה' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, n = nS.value, T = periodMin(n), a = aOfN(n), j, x0, x1;
      var bx = 30, bw = w - 60, bh = 30, by = h - 64, sh = by - 38;
      var half = Math.max(a * 1.14, 11500), k = kHold || (Math.min(w, sh) / 2 - 8) / half, cx = w / 2, cy = sh / 2 + 6, th = TWO_PI * n * day;
      ctx.clearRect(0, 0, w, h);
      /* --- the orbit, to scale --- */
      ring(ctx, cx, cy, a * k, C.a, 2.5);
      earth(ctx, cx, cy, R_EARTH * k, C);
      dot(ctx, cx + a * k * Math.cos(th), cy - a * k * Math.sin(th), 6, C.you); hand.paint(ctx);
      /* --- one day, cut into revolutions --- */
      text(ctx, 'יממה אחת, בשעות', bx + bw, by - 14, C.muted, SMALL, 'right', true);
      for (j = 0; j * T < DAY_MIN; j++) {
        x0 = bx + bw * (j * T / DAY_MIN); x1 = bx + bw * Math.min(1, (j + 1) * T / DAY_MIN);
        ctx.fillStyle = C.a + (j % 2 ? '26' : '4d'); ctx.fillRect(x0, by, x1 - x0, bh);
        if (j) seg(ctx, x0, by, x0, by + bh, C.a, 1.4);
      }
      ctx.fillStyle = C.you + '55'; ctx.fillRect(bx, by, bw * day, bh);
      box(ctx, bx, by, bw, bh, 2, null, C.muted, 1.2);
      [0, 6, 12, 18, 24].forEach(function (hr) { var x = bx + bw * hr / 24; seg(ctx, x, by + bh, x, by + bh + 4, C.muted, 1.2); text(ctx, String(hr), x, by + bh + 15, C.muted, TICK); });
      seg(ctx, bx + bw * day, by - 5, bx + bw * day, by + bh + 5, C.you, 2.5);
      /* --- readout --- */
      var near = null; KNOWN.forEach(function (s) { if (Math.abs(n - s.n) < 0.0021 * s.n) near = s; });
      say('<span class="c-a">n</span> של <b>' + n.toFixed(3) + ' הקפות ביממה</b>. הקפה אחת נמשכת 1,440 דקות חלקי n, כלומר <b>' + fmtMin(T) + '</b>. מהחוק השלישי של קפלר מתקבל <span class="c-a">a</span> של <b>' + fmt(a) + ' ק"מ</b>: גובה ממוצע של <b>' + fmt(altOf(a)) + ' ק"מ</b>.' + (near ? ' ' + near.he : ''));
    }
    api.onDraw(draw);
    api.loop(function (dt) { day = ((day + dt / 28) % 1 + 1) % 1; draw(); });
  });

  /* =====================================================================================
     3. The simplest propagator: a spherical Earth with no air. Only the mean anomaly moves.
     ===================================================================================== */
  Campus.sim('t5-advance', function (host, api) {
    var C = api.colors, narrow = !Campus.flat() && (host.clientWidth || 700) < 520, cv = api.canvas(narrow ? 1.08 : 0.6), t = 0, run = false, syncing = false, yawDeg = 30;
    var tS = api.slider({ label: 'שעות מאז ה-epoch', min: 0, max: 24, step: 0.01, value: 0, digits: 2, onInput: function (v) { if (!syncing) t = v; } });
    var tg = api.toggle({ label: 'הפעילו', value: false, onChange: function (on) { run = on; } });
    var out = api.readout(), say = quiet(out);
    api.note('המסלול של NOAA 14 לפי ה-TLE, בקנה מידה. מודל של כדור ארץ כדורי בלי אטמוספרה: רק M משתנה. פרופגטור אמיתי מזיז לאט גם את שאר האלמנטים. הזמן מואץ. גררו את התמונה כדי לסובב את המבט.');
    api.onState(function (s) { if (s.t != null) { tg.set(false); tS.set(s.t); } });
    api.keeps(function () { return yawDeg; }, function (v) { yawDeg = v; });
    (function () { var x0 = 0, y0 = 0; api.drag(cv, { low: true, start: function (x) { x0 = x; y0 = yawDeg; return true; }, move: function (x) { yawDeg = y0 + (x - x0) * 0.5; } }); })();
    var aR = aOfN(EL.n) / R_EARTH, inc = EL.i * DEG, Om = EL.Om * DEG;
    function uAt(hours) {                                   // angle from the ascending node to the satellite, radians
      var M = (EL.M + 360 * EL.n * hours / 24) * DEG, E = kepE(M, EL.e);
      return EL.w * DEG + nuOfE(E, EL.e);
    }
    /* the globe, and the six numbers under it. In a low place, or where six in a row are too narrow for their numbers, they stand beside it, two in a row */
    function lay() {
      var w = cv.w, h = cv.h, side = cv.low || w >= 520 && w < 680, cols = side ? 2 : w < 520 ? 3 : 6, rows = 6 / cols, cellH = 40, gap = 6, gw = side ? w - 250 : w, sh = side ? h : h - rows * (cellH + gap) - 8;
      return { cols: cols, cellH: cellH, gap: gap, x: side ? gw : 10, y: side ? (h - rows * (cellH + gap) + gap) / 2 : sh + 4, cw: ((side ? 240 : w - 20) - gap * (cols - 1)) / cols,
        view: { yaw: yawDeg * DEG, pitch: 0.36, scale: Math.min(gw / 3.9, sh / 2.75), cx: gw / 2, cy: sh / 2 } };
    }
    function satXY(hours) { return api.project(pos(aR, inc, Om, uAt(hours)), lay().view); }
    var TREV = 24 / EL.n;                                   // hours in one revolution
    var hand = api.grab(cv, [{ at: function () { var q = satXY(t); return [q.x, q.y]; }, start: function () { if (run) tg.set(false); },
      set: function (x, y) { var nt = api.nearest(satXY, Math.max(0, t - TREV / 2), Math.min(24, t + TREV / 2), 90, x, y); t = Math.round(nt * 100) / 100; syncing = true; tS.set(t); syncing = false; } }],
      { hint: 'גררו את הלוויין קדימה או אחורה' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, G = lay(), view = G.view, u = uAt(t), u0 = uAt(0);
      var sat = pos(aR, inc, Om, u), was = pos(aR, inc, Om, u0), node = pos(aR, inc, Om, 0);
      function layer(back) {
        disc3(ctx, api, view, 0, 0, 1, 1.62, back, C.a + '1c'); line3(ctx, api, view, ringPts(1.62, 0, 0, 90), back, C.a + '77', 1.2);
        arrow3(ctx, api, view, [1, 0, 0], [1.58, 0, 0], back, C.text, 2);
        line3(ctx, api, view, linePts(pos(aR, inc, Om, Math.PI), node, 30), back, C.b, 1.6, [6, 5]);
        line3(ctx, api, view, ringPts(aR, inc, Om, 180), back, back ? C.text + '88' : C.text, back ? 1.8 : 2.6);
        dot3(ctx, api, view, node, back, 5, C.b);
        dot3(ctx, api, view, was, back, 7, C.e, true);
        dot3(ctx, api, view, sat, back, 6.5, C.you);
      }
      ctx.clearRect(0, 0, w, h);
      layer(true); earth3(ctx, api, view, C, 1, null); layer(false);
      var st = api.project([1.58, 0, 0], view); star(ctx, st.x, st.y, 8, C.text);
      hand.paint(ctx);
      /* --- the six numbers: five stay, one moves --- */
      var Mnow = norm360(EL.M + 360 * EL.n * t / 24), revs = EL.n * t / 24;
      var cells = [
        { s: 'i', v: EL.i.toFixed(4) + '°', c: C.c }, { s: 'Ω', v: EL.Om.toFixed(4) + '°', c: C.b }, { s: 'e', v: EL.e.toFixed(7), c: C.text },
        { s: 'ω', v: EL.w.toFixed(4) + '°', c: C.d }, { s: 'M', v: Mnow.toFixed(1) + '°', c: C.e, live: true }, { s: 'n', v: EL.n.toFixed(4), c: C.a }
      ];
      var cw = G.cw, cellH = G.cellH;
      cells.forEach(function (q, j) {
        var x = G.x + (j % G.cols) * (cw + G.gap), y = G.y + Math.floor(j / G.cols) * (cellH + G.gap);
        box(ctx, x, y, cw, cellH, 8, q.live ? C.e + '2e' : null, q.live ? C.e : C.line, q.live ? 2 : 1.2);
        text(ctx, q.s, x + 18, y + cellH / 2, q.c, SYM);
        text(ctx, q.v, x + cw - 10, y + cellH / 2 + 1, q.live ? C.text : C.muted, NUM, 'right');
      });
      /* --- readout --- */
      var rev = EL.rev + Math.floor(norm360(EL.w + EL.M) / 360 + revs + 1e-9);
      say(t < 0.005 ? 'זה רגע ה-epoch. הלוויין נמצא במקום שה-TLE מתאר: <span class="c-e">M</span> היא <b>' + EL.M.toFixed(1) + '°</b>, והוא בהקפה מספר <b>' + fmt(EL.rev) + '</b>. הזיזו את הזמן קדימה.' :
        'עברו <b>' + t.toFixed(2) + ' שעות</b> מאז ה-epoch. הלוויין השלים בזמן הזה <b>' + revs.toFixed(2) + ' הקפות</b>: n כפול הזמן שעבר. האנומליה הממוצעת <span class="c-e">M</span> היא עכשיו <b>' + Mnow.toFixed(1) + '°</b>, והלוויין בהקפה מספר <b>' + fmt(rev) + '</b>. חמשת המספרים האחרים לא השתנו.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { if (run) { t = (t + dt * 0.2) % 24; syncing = true; tS.set(Math.round(t * 100) / 100); syncing = false; } });
  });

  /* =====================================================================================
     4. Prediction error grows with time. A toy model: steady decay that the propagator does not know about (or misjudges).
     Lower orbit, shorter period: the satellite runs ahead of the prediction, and the lead adds up revolution after revolution.
     Along-track error = (3/4) * n * decay * t^2, with n in radians per day.
     ===================================================================================== */
  var K_ERR = 0.75 * N_ISS * TWO_PI * DECAY_ISS;            // km per day squared: 5.1
  function errKm(days, withDrag) { return BASE_ERR + K_ERR * days * days * (withDrag ? DRAG_MISS : 1); }
  Campus.sim('t5-error', function (host, api) {
    var C = api.colors, narrow = !Campus.flat() && (host.clientWidth || 700) < 520, cv = api.canvas(narrow ? 1.3 : 0.54), drag = false;
    var dS = api.slider({ label: 'ימים מאז ה-epoch', min: 0, max: 14, step: 0.1, value: 7, digits: 1 });
    var tg = api.toggle({ label: 'המודל כולל גרר', value: false, onChange: function (on) { drag = on; } });
    var out = api.readout();
    api.note('מודל צעצוע: מסלול כמו של תחנת החלל, שיורד בקצב קבוע של 70 מטר ביום. מודל שכולל גרר טועה כאן בהערכת הגרר ב-10%. הקשת, הגובה והמרחק בין שתי הנקודות בקנה מידה.');
    api.onState(function (s) { if (s.drag != null) tg.set(!!s.drag); if (s.d != null) dS.set(s.d); });
    var L = null;
    var hand = api.grab(cv, [{ at: function () { return L ? [L.g.X(dS.value), L.g.Y(errKm(dS.value, drag))] : null; },
      set: function (x) { dS.set(Math.max(0, Math.min(14, Math.round((x - L.bx.x) / L.bx.w * 140) / 10))); } }], { hint: 'גררו את הנקודה לאורך העקומה' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, d = dS.value, stack = w < 520, err = errKm(d, drag), i, x;
      var sw = stack ? w : w * 0.44, sh = stack ? h * 0.4 : h;
      var bx = stack ? { x: 56, y: sh + 34, w: w - 78, h: h - sh - 86 } : { x: sw + 62, y: 42, w: w - sw - 84, h: h - 98 };
      ctx.clearRect(0, 0, w, h);
      /* --- scene: a stretch of the orbit above the Earth's limb --- */
      var Rpx = sw * 2.3, ex = sw / 2, limb = sh * (stack ? 0.78 : 0.6), ey = limb + Rpx, Ro = Rpx * A_ISS / R_EARTH;
      var dth = err / A_ISS, p0 = Math.PI / 2 - 4.3 * DEG, p1 = p0 + dth;
      function P(phi, rr) { return [ex + rr * Math.cos(phi), ey - rr * Math.sin(phi)]; }
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, sw, sh); ctx.clip();
      ctx.fillStyle = C.a + '30'; ctx.beginPath(); ctx.arc(ex, ey, Rpx, 0, 7); ctx.fill();
      ctx.strokeStyle = C.a + 'aa'; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = C.text + '99'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(ex, ey, Ro, 0, 7); ctx.stroke();
      if (dth > 0.004) { ctx.strokeStyle = C.you; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ex, ey, Ro + 11, -p1, -p0, false); ctx.stroke(); }
      var a0 = P(p0, Ro), a1 = P(p1, Ro), m0 = P(Math.PI / 2 + 6.8 * DEG, Ro + 24), m1 = P(Math.PI / 2 + 10 * DEG, Ro + 24);
      arrow(ctx, m0[0], m0[1], m1[0], m1[1], C.muted, 2);
      dot(ctx, a0[0], a0[1], 8, 'rgba(0,0,0,0.85)'); ring(ctx, a0[0], a0[1], 8, C.d, 2.2);
      dot(ctx, a1[0], a1[1], 6.5, C.you);
      ctx.restore();
      if (Math.abs(a1[0] - a0[0]) > 62) { text(ctx, 'התחזית', a0[0], a0[1] + 24, C.d, SMALL, 'center', true); text(ctx, 'הלוויין', a1[0], a1[1] + 24, C.you, SMALL, 'center', true); }
      else text(ctx, 'התחזית והלוויין', (a0[0] + a1[0]) / 2, a0[1] + 24, C.text, SMALL, 'center', true);
      text(ctx, 'כדור הארץ', ex, Math.min(sh - 14, limb + 30), C.a, SMALL, 'center', true);
      /* --- graph: error against the age of the TLE --- */
      var g = axes(ctx, C, bx, [0, 14], [0, 1000], [0, 2, 4, 6, 8, 10, 12, 14], [0, 250, 500, 750, 1000], 'ימים מאז ה-epoch', 'שגיאה לאורך המסלול, ק"מ');
      [false, true].forEach(function (wd) {
        var on = wd === drag, colr = wd ? C.c : C.d;
        ctx.save(); ctx.strokeStyle = on ? colr : colr + '66'; ctx.lineWidth = on ? 3 : 1.6; ctx.beginPath();
        for (i = 0; i <= 70; i++) { x = 14 * i / 70; if (i) ctx.lineTo(g.X(x), g.Y(errKm(x, wd))); else ctx.moveTo(g.X(x), g.Y(errKm(x, wd))); }
        ctx.stroke(); ctx.restore();
        text(ctx, wd ? 'מודל שכולל גרר' : 'מודל בלי גרר', g.X(wd ? 13.6 : 11.3) - (wd ? 0 : 14), g.Y(errKm(wd ? 13.6 : 11.3, wd)) - (wd ? 14 : 4), on ? colr : colr + 'aa', SMALL, 'right', true);
      });
      seg(ctx, g.X(d), g.Y(err), g.X(d), bx.y + bx.h, C.you + '88', 1.2, [3, 4]); seg(ctx, g.X(d), g.Y(err), bx.x, g.Y(err), C.you + '88', 1.2, [3, 4]);
      dot(ctx, g.X(d), g.Y(err), 6, C.you);
      L = { g: g, bx: bx }; hand.paint(ctx);
      /* --- readout --- */
      var secs = err / V_ISS, drop = DECAY_ISS * d * 1000;
      out.set(d < 0.05 ? 'ה-TLE טרי. השגיאה היא כ-<b>1 ק"מ</b>: הדיוק של ה-TLE עצמו.' :
        'ה-TLE בן <b>' + d.toFixed(1) + ' ימים</b>. בזמן הזה המסלול ירד ב-<b>' + fmt(drop) + ' מטר</b>. פרופגטור ש' + (drag ? 'מעריך את הגרר בטעות של 10%' : 'לא יודע על הירידה') +
        ' טועה ב-<b>' + fmt(err, err < 20 ? 1 : 0) + '\u00a0ק"מ</b> לאורך המסלול: הלוויין מקדים את התחזית ב-<b>' + (secs < 10 ? secs.toFixed(1) : secs.toFixed(0)) + ' שניות</b>.');
    }
    api.onDraw(draw);
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* A map of the TLE: one block per field, the orbital elements in their colours. */
  Campus.gloss('g-tle', function (host, api) {
    var C = api.colors, cv = api.canvas(0.56), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, pad = 8, cw = (w - 2 * pad) / 69, rowH = 22, gapY = 16, y0 = Math.max(24, h / 2 - 44), hot = Math.floor(t / 1.2) % 7;
      var marked = FIELDS.filter(function (f) { return f.mark; });
      ctx.clearRect(0, 0, w, h);
      FIELDS.forEach(function (f) {
        var mi = marked.indexOf(f);
        f.spans.forEach(function (sp) {
          var x = pad + sp.a * cw, y = y0 + sp.line * (rowH + gapY), ww = (sp.b - sp.a + 1) * cw, on = mi === hot;
          box(ctx, x + 0.5, y, Math.max(ww - 1, 2), rowH, 3, f.mark ? C[f.col] + (on ? 'cc' : '55') : C.muted + '33', f.mark ? C[f.col] : null, 1);
        });
      });
      [['i', 12, C.c], ['Ω', 21, C.b], ['e', 29.5, C.text], ['ω', 38, C.d], ['M', 47, C.e], ['n', 57.5, C.a]].forEach(function (q) { text(ctx, q[0], pad + q[1] * cw, y0 + 2 * rowH + gapY + 15, q[2], SYM); });
      text(ctx, 'epoch', pad + 25 * cw, y0 - 13, C.you, SMALL);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });

  /* Mean motion: the satellite goes round while a day goes by. */
  Campus.gloss('g-mean-motion', function (host, api) {
    var C = api.colors, cv = api.canvas(0.7), day = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, n = EL.n, T = periodMin(n), bx = 14, bw = w - 28, by = h - 34, bh = 16, cx = w / 2, cy = (by - 10) / 2, R = Math.min(w, by - 10) * 0.3, j, x0, x1;
      ctx.clearRect(0, 0, w, h);
      ring(ctx, cx, cy, R * aOfN(n) / R_EARTH, C.a, 2); earth(ctx, cx, cy, R, C);
      dot(ctx, cx + R * aOfN(n) / R_EARTH * Math.cos(TWO_PI * n * day), cy - R * aOfN(n) / R_EARTH * Math.sin(TWO_PI * n * day), 4.5, C.you);
      for (j = 0; j * T < DAY_MIN; j++) {
        x0 = bx + bw * (j * T / DAY_MIN); x1 = bx + bw * Math.min(1, (j + 1) * T / DAY_MIN);
        ctx.fillStyle = C.a + (j % 2 ? '26' : '4d'); ctx.fillRect(x0, by, x1 - x0, bh);
      }
      ctx.fillStyle = C.you + '55'; ctx.fillRect(bx, by, bw * day, bh);
      box(ctx, bx, by, bw, bh, 2, null, C.muted, 1);
      seg(ctx, bx + bw * day, by - 4, bx + bw * day, by + bh + 4, C.you, 2);
    }
    api.onDraw(draw);
    api.loop(function (dt) { day = ((day + dt / 24) % 1 + 1) % 1; draw(); });
  });

  /* A propagator: from where the satellite was at the epoch to where it is now. */
  Campus.gloss('g-prop', function (host, api) {
    var C = api.colors, cv = api.canvas(0.72), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.24, Ro = R * 1.55, a0 = 0.5, a1 = a0 + ((t / 6) % 1) * TWO_PI;
      ctx.clearRect(0, 0, w, h);
      ring(ctx, cx, cy, Ro, C.text + '99', 1.6); earth(ctx, cx, cy, R, C);
      ctx.save(); ctx.strokeStyle = C.e; ctx.lineWidth = 3; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.arc(cx, cy, Ro + 9, -a0, -a1, true); ctx.stroke(); ctx.restore();
      dot(ctx, cx + Ro * Math.cos(a0), cy - Ro * Math.sin(a0), 6, 'rgba(0,0,0,0.85)'); ring(ctx, cx + Ro * Math.cos(a0), cy - Ro * Math.sin(a0), 6, C.e, 2);
      dot(ctx, cx + Ro * Math.cos(a1), cy - Ro * Math.sin(a1), 5.5, C.you);
      text(ctx, 'epoch', cx + (Ro + 30) * Math.cos(a0), cy - (Ro + 22) * Math.sin(a0), C.e, SMALL);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
})();
