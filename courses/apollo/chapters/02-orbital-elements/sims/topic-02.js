/* Chapter 2, topic 2: Kepler's laws (how the satellite moves along the ellipse). */
(function () {
  'use strict';
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var MU = 398600.4418;          // km^3/s^2, Earth's gravitational parameter GM
  var R_EARTH = 6371;            // km, mean radius
  var T_SID = 86164.0905;        // s, sidereal day
  var TWO_PI = 2 * Math.PI;
  var A_MOL = Math.pow(MU * Math.pow(T_SID / 2 / TWO_PI, 2), 1 / 3);   // km, a of an orbit that takes half a sidereal day: 26,562
  var E_MOL = 1 - (R_EARTH + 500) / A_MOL;                             // Molniya-type orbit with a 500 km perigee: e = 0.741
  var A_ISS = R_EARTH + 420;     // km
  var H_GEO = 35786, R_GEO = 42164;   // km: standard geostationary altitude (above the equatorial radius) and orbit radius (course rule)
  function altOf(r) { return Math.abs(r - R_GEO) < 15 ? H_GEO : r - R_EARTH; }   // altitude of a circular orbit; GEO is quoted by the standard figure
  var SATS = [                   // real orbits used as landmarks: a in km
    { he: 'תחנת החלל', a: A_ISS },
    { he: 'Sentinel-2', a: 7164 },
    { he: 'GPS', a: 26560 },
    { he: 'גאוסטציונרי', a: 42164 }
  ];
  var LABEL = '600 14px "Noto Sans Hebrew", sans-serif', SMALL = '500 13px "Noto Sans Hebrew", sans-serif';
  var NUM = '500 17px "Handjet", monospace', TICK = '500 16px "Handjet", monospace', SYM = 'italic 600 19px "STIX Two Text", "STIX Two Math", serif';

  /* ---- drawing helpers ---- */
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
  function seg(ctx, x1, y1, x2, y2, color, w, dash) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }
  function text(ctx, s, x, y, color, font, align, rtl) {
    ctx.save(); ctx.font = font || LABEL; ctx.fillStyle = color; ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore();
  }
  function earth(ctx, cx, cy, R, C) {
    if (window.Campus && Campus.earth && Campus.earth(ctx, cx, cy, R)) return;      /* the photograph, in a lesson */
    var g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
    g.addColorStop(0, C.a + 'cc'); g.addColorStop(1, C.a + '33');
    ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.strokeStyle = C.a + '88'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  }
  function dot(ctx, x, y, r, color) { ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); }
  function ring(ctx, x, y, r, color, w) { ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 1.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.restore(); }
  function fmt(n, d) { return n.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function fmtT(sec) { return sec < 7200 ? fmt(sec / 60, 1) + ' דקות' : fmt(sec / 3600, 1) + ' שעות'; }
  /* Readout that touches the page only when its text really changed (the animation redraws every frame). */
  function quiet(out) { var last = null; return function (html) { if (html !== last) { last = html; out.set(html); } }; }
  /* Axes of a small graph. box = {x, y, w, h} in pixels; xr, yr = [min, max] in data units. Returns the two mapping functions. */
  function axes(ctx, C, box, xr, yr, xt, yt, xTitle, yTitle) {
    function X(v) { return box.x + (v - xr[0]) / (xr[1] - xr[0]) * box.w; }
    function Y(v) { return box.y + box.h - (v - yr[0]) / (yr[1] - yr[0]) * box.h; }
    yt.forEach(function (v) { seg(ctx, box.x, Y(v), box.x + box.w, Y(v), C.line, 1); text(ctx, String(v), box.x - 8, Y(v), C.muted, TICK, 'right'); });
    xt.forEach(function (v) { seg(ctx, X(v), box.y + box.h, X(v), box.y + box.h + 4, C.muted, 1.2); text(ctx, String(v), X(v), box.y + box.h + 14, C.muted, TICK); });
    seg(ctx, box.x, box.y, box.x, box.y + box.h, C.muted, 1.2); seg(ctx, box.x, box.y + box.h, box.x + box.w, box.y + box.h, C.muted, 1.2);
    if (xTitle) text(ctx, xTitle, box.x + box.w / 2, box.y + box.h + 34, C.muted, SMALL, 'center', true);
    if (yTitle) text(ctx, yTitle, box.x - 26, box.y - 16, C.muted, SMALL, 'left', true);
    return { X: X, Y: Y };
  }

  /* ---- orbit helpers ---- */
  function kepE(M, e) {                          // Kepler's equation M = E - e sin E, solved by Newton's method
    M = M % TWO_PI; if (M < 0) M += TWO_PI;
    var E = e < 0.8 ? M : Math.PI, i, d;
    for (i = 0; i < 40; i++) { d = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); E -= d; if (Math.abs(d) < 1e-10) break; }
    return E;
  }
  function period(a) { return TWO_PI * Math.sqrt(a * a * a / MU); }           // s
  function speed(r, a) { return Math.sqrt(MU * (2 / r - 1 / a)); }            // km/s, vis-viva
  /* One sector of the ellipse as seen from the focus, between mean anomalies M0 and M1 (equal steps of M are equal times). */
  function sector(ctx, P, fx, fy, e, M0, M1, fill, stroke) {
    var E0 = kepE(M0, e), E1 = kepE(M1, e), j, p;
    if (E1 < E0) E1 += TWO_PI;
    ctx.save(); ctx.beginPath(); ctx.moveTo(fx, fy);
    for (j = 0; j <= 28; j++) { p = P(E0 + (E1 - E0) * j / 28); ctx.lineTo(p[0], p[1]); }
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
    ctx.restore();
  }

  /* =====================================================================================
     1. Kepler's second law: twelve sectors swept in equal times have equal areas.
     ===================================================================================== */
  Campus.sim('t2-areas', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), a = A_MOL, T = period(a), N = 12, LAP = 12, tAnim = 0, run = true;
    var ecc = api.slider({ label: 'אקסצנטריות', min: 0, max: 0.75, step: 0.01, value: 0.5, digits: 2 });
    var tg = api.toggle({ label: 'תנועה', value: true, onChange: function (on) { run = on; } });
    var out = api.readout(), say = quiet(out);
    api.note('כדור הארץ והמסלול בקנה מידה. חצי הציר הראשי קבוע, 26,562 ק"מ, ולכן הקפה נמשכת כ-12 שעות בכל אקסצנטריות. הזמן מואץ: כשעה בכל שנייה.');
    api.onState(function (s) { if (s.e != null) ecc.set(s.e); if (s.run != null) tg.set(s.run); if (s.M != null) tAnim = s.M / 360 * LAP; });
    function geo() { var e = ecc.value, A = Math.min((cv.w - 190) / 2, (cv.h - 50) / 2); return { e: e, A: A, B: A * Math.sqrt(1 - e * e), cx: cv.w / 2, cy: cv.h / 2 }; }
    var hand = api.grab(cv, [{ at: function () { var g = geo(), E = kepE(TWO_PI * ((tAnim / LAP) % 1), g.e); return [g.cx + g.A * Math.cos(E), g.cy - g.B * Math.sin(E)]; },
      start: function () { if (run) tg.set(false); },
      set: function (x, y) { var g = geo(), E = Math.atan2((g.cy - y) / g.B, (x - g.cx) / g.A), M = E - g.e * Math.sin(E); tAnim = ((M / TWO_PI) % 1 + 1) % 1 * LAP; } }], { hint: 'גררו את הלוויין לאורך המסלול' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, e = ecc.value, i, p;
      var A = Math.min((w - 190) / 2, (h - 50) / 2), k = A / a, B = A * Math.sqrt(1 - e * e), cx = w / 2, cy = h / 2, fx = cx + A * e;   // fx: Earth's centre (the focus)
      function P(E) { return [cx + A * Math.cos(E), cy - B * Math.sin(E)]; }
      var dM = TWO_PI / N, M = TWO_PI * ((tAnim / LAP) % 1), kNow = Math.floor((M + dM / 2) / dM) % N;
      ctx.clearRect(0, 0, w, h);
      for (i = 0; i < N; i++) {
        sector(ctx, P, fx, cy, e, (i - 0.5) * dM, (i + 0.5) * dM, i === 0 ? C.d + '55' : i === N / 2 ? C.e + '55' : C.muted + (i % 2 ? '26' : '12'), C.line);
      }
      sector(ctx, P, fx, cy, e, (kNow - 0.5) * dM, M, C.you + '66');                      // the part of the current sector already swept
      ctx.save(); ctx.strokeStyle = C.text; ctx.globalAlpha = 0.85; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(cx, cy, A, B, 0, 0, TWO_PI); ctx.stroke(); ctx.restore();
      earth(ctx, fx, cy, R_EARTH * k, C);
      if (e >= 0.03) {
        dot(ctx, cx + A, cy, 5, C.d); dot(ctx, cx - A, cy, 5, C.e);
        text(ctx, 'פריגיאה', cx + A + 12, cy, C.d, LABEL, 'left', true); text(ctx, 'אפוגיאה', cx - A - 12, cy, C.e, LABEL, 'right', true);
      }
      /* the satellite, its radius line and its velocity */
      var E = kepE(M, e), r = a * (1 - e * Math.cos(E)), v = speed(r, a);
      p = P(E);
      var tx = -A * Math.sin(E), ty = -B * Math.cos(E), tl = Math.sqrt(tx * tx + ty * ty) || 1;
      seg(ctx, fx, cy, p[0], p[1], C.you, 1.5);
      arrow(ctx, p[0], p[1], p[0] + tx / tl * v * 9, p[1] + ty / tl * v * 9, C.b, 3.5);
      dot(ctx, p[0], p[1], 6, C.you); hand.paint(ctx);
      text(ctx, 'מהירות עכשיו', 14, 20, C.muted, SMALL, 'left', true);
      text(ctx, v.toFixed(2), 14, 42, C.b, NUM, 'left'); text(ctx, 'ק"מ/ש', 58, 42, C.muted, SMALL, 'left', true);
      /* readout: depends on the slider only, not on the moving satellite */
      var vp = speed(a * (1 - e), a), va = speed(a * (1 + e), a), minutes = T / N / 60;
      if (e < 0.005) say('אקסצנטריות <b>0</b>: מעגל. כל 12 הפרוסות זהות, והמהירות קבועה: <b>' + vp.toFixed(2) + ' ק"מ/ש</b>. כל פרוסה נסרקת ב-<b>' + fmt(minutes) + ' דקות</b>.');
      else say('כל אחת מ-12 הפרוסות נסרקת ב-<b>' + fmt(minutes) + ' דקות</b>, ולכולן אותו שטח. ליד ה<span class="c-d">פריגיאה</span> הפרוסה קצרה ורחבה, והלוויין עובר קשת ארוכה במהירות <b>' + vp.toFixed(2) + ' ק"מ/ש</b>. ליד ה<span class="c-e">אפוגיאה</span> הפרוסה ארוכה וצרה, והמהירות רק <b>' + va.toFixed(2) + ' ק"מ/ש</b>. היחס: <b>פי ' + fmt(vp / va, 1) + '</b>.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { if (run) { tAnim += dt; draw(); } });
  });

  /* =====================================================================================
     2. Speed along a Molniya-type orbit (500 x 39,880 km), against the local circular speed.
     ===================================================================================== */
  Campus.sim('t2-speed', function (host, api) {
    var C = api.colors, narrow = !Campus.flat() && (host.clientWidth || 700) < 520, cv = api.canvas(narrow ? 1.3 : 0.54);
    var a = A_MOL, e = E_MOL, T = period(a), TH = T / 3600, tNow = 2, run = false, syncing = false, i;
    var ts = api.slider({ label: 'זמן מהפריגיאה', min: 0, max: 11.96, step: 0.02, value: 2, unit: 'שעות', digits: 2, onInput: function (v) { if (!syncing) tNow = v; } });
    var tg = api.toggle({ label: 'הפעילו', value: false, onChange: function (on) { run = on; } });
    var out = api.readout();
    api.note('המסלול וכדור הארץ בקנה מידה: פריגיאה בגובה 500 ק"מ, אפוגיאה בגובה 39,880 ק"מ, כמו לווייני מולניה. החצים מראים מהירות, ואורכם באותו קנה מידה זה לזה.');
    api.onState(function (s) { if (s.t != null) { tg.set(false); ts.set(s.t); } });
    function at(th) {                                      // state of the satellite th hours after perigee
      var M = TWO_PI * th / TH, E = kepE(M, e), r = a * (1 - e * Math.cos(E));
      return { E: E, r: r, v: speed(r, a), vc: Math.sqrt(MU / r) };
    }
    var curve = []; for (i = 0; i <= 240; i++) curve.push(at(TH * i / 240));
    /* the stretch of time spent above 20,000 km */
    var Ehi = Math.acos((1 - (R_EARTH + 20000) / a) / e), tHi = (Ehi - e * Math.sin(Ehi)) / TWO_PI * TH;
    var L = null;                                          // last drawn geometry: scene and graph
    function setT(th) { if (run) tg.set(false); tNow = Math.max(0, Math.min(11.96, Math.round(th * 50) / 50)); ts.set(tNow); }
    var hand = api.grab(cv, [
      { at: function () { if (!L) return null; var E = at(tNow).E; return [L.cx + L.A * Math.cos(E), L.cy - L.B * Math.sin(E)]; },
        set: function (x, y) { var E = Math.atan2((L.cy - y) / L.B, (x - L.cx) / L.A), M = E - e * Math.sin(E); setT(((M / TWO_PI) % 1 + 1) % 1 * TH); } },
      { color: C.b, at: function () { if (!L) return null; return [L.g.X(tNow), L.g.Y(at(tNow).v)]; },
        set: function (x) { setT((x - L.box.x) / L.box.w * 12); } }
    ], { hint: 'גררו את הלוויין, או את הנקודה בגרף' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, s = at(tNow), stack = w < 520, p;
      var sw = stack ? w : w * 0.42, sh = stack ? h * 0.44 : h;                                   // the scene's share of the canvas
      var box = stack ? { x: 44, y: sh + 34, w: w - 64, h: h - sh - 84 } : { x: sw + 52, y: 40, w: w - sw - 72, h: h - 96 };
      ctx.clearRect(0, 0, w, h);
      /* --- scene --- */
      var B0 = Math.sqrt(1 - e * e), k = Math.min((sw - 36) / (2 * a), (sh - 60) / (2 * a * B0)), A = a * k, B = A * B0, cx = sw / 2, cy = sh / 2, fx = cx + A * e;
      ctx.save(); ctx.strokeStyle = C.text; ctx.globalAlpha = 0.8; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, cy, A, B, 0, 0, TWO_PI); ctx.stroke(); ctx.restore();
      earth(ctx, fx, cy, R_EARTH * k, C);
      p = [cx + A * Math.cos(s.E), cy - B * Math.sin(s.E)];
      seg(ctx, fx, cy, p[0], p[1], C.you + '88', 1.2);
      var tx = -A * Math.sin(s.E), ty = -B * Math.cos(s.E), tl = Math.sqrt(tx * tx + ty * ty) || 1;       // along the motion
      var rx = p[0] - fx, ry = p[1] - cy, rl = Math.sqrt(rx * rx + ry * ry) || 1, PX = 7;                 // PX: pixels per km/s
      arrow(ctx, p[0], p[1], p[0] + ry / rl * s.vc * PX, p[1] - rx / rl * s.vc * PX, C.a, 2.5, [5, 4]);   // circular speed at this distance: at a right angle to the radius
      arrow(ctx, p[0], p[1], p[0] + tx / tl * s.v * PX, p[1] + ty / tl * s.v * PX, C.b, 3.5);
      dot(ctx, p[0], p[1], 6, C.you);
      /* --- graph: speed against time --- */
      var g = axes(ctx, C, box, [0, 12], [0, 11], [0, 2, 4, 6, 8, 10, 12], [0, 2, 4, 6, 8, 10], 'שעות מאז הפריגיאה', 'מהירות, ק"מ/ש');
      ctx.save(); ctx.fillStyle = C.e + '22'; ctx.fillRect(g.X(tHi), box.y, g.X(TH - tHi) - g.X(tHi), box.h); ctx.restore();
      text(ctx, 'מעל 20,000 ק"מ', g.X(TH / 2), box.y + box.h - 13, C.e, SMALL, 'center', true);
      ctx.save(); ctx.lineWidth = 2; ctx.strokeStyle = C.a; ctx.setLineDash([5, 4]); ctx.beginPath();
      curve.forEach(function (q, j) { var x = g.X(TH * j / 240), y = g.Y(q.vc); if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke();
      ctx.setLineDash([]); ctx.lineWidth = 2.8; ctx.strokeStyle = C.b; ctx.beginPath();
      curve.forEach(function (q, j) { var x = g.X(TH * j / 240), y = g.Y(q.v); if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke(); ctx.restore();
      var lx = g.X(6), ly = box.y + 16;                                                              // legend, in the empty top of the graph
      seg(ctx, lx + 96, ly, lx + 120, ly, C.b, 2.8); text(ctx, 'מהירות הלוויין', lx + 90, ly, C.b, SMALL, 'right', true);
      seg(ctx, lx + 96, ly + 20, lx + 120, ly + 20, C.a, 2, [5, 4]); text(ctx, 'מהירות מעגלית במרחק הזה', lx + 90, ly + 20, C.a, SMALL, 'right', true);
      seg(ctx, g.X(tNow), box.y, g.X(tNow), box.y + box.h, C.you + '99', 1.2);
      dot(ctx, g.X(tNow), g.Y(s.vc), 4.5, C.a); dot(ctx, g.X(tNow), g.Y(s.v), 5.5, C.b);
      L = { cx: cx, cy: cy, A: A, B: B, g: g, box: box }; hand.paint(ctx);
      /* --- readout --- */
      var where = tNow < 0.03 ? 'הוא בפריגיאה, במהירות הגבוהה ביותר שלו.' : Math.abs(tNow - TH / 2) < 0.03 ? 'הוא באפוגיאה, במהירות הנמוכה ביותר שלו.' : tNow < TH / 2 ? 'הוא מתרחק ומאט.' : 'הוא מתקרב ומאיץ.';
      out.set('<b>' + tNow.toFixed(2) + ' שעות</b> אחרי הפריגיאה: גובה <b>' + fmt(s.r - R_EARTH) + ' ק"מ</b>, מהירות <span class="c-b">v</span> של <b>' + s.v.toFixed(2) + ' ק"מ/ש</b>. <span class="c-a">המהירות המעגלית</span> במרחק הזה: <b>' + s.vc.toFixed(2) + ' ק"מ/ש</b>. הלוויין ' + (Math.abs(s.v - s.vc) < 0.012 ? 'נע במהירות שווה לה, אבל בכיוון אחר' : s.v > s.vc ? 'מהיר ממנה' : 'איטי ממנה') + ', ו' + where);
    }
    api.onDraw(draw);
    api.loop(function (dt) { if (run) { tNow = (tNow + dt) % 11.96; syncing = true; ts.set(tNow); syncing = false; } });
  });

  /* =====================================================================================
     3. Kepler's third law: period against semi-major axis, with real satellites as landmarks.
     ===================================================================================== */
  Campus.sim('t2-third', function (host, api) {
    var C = api.colors, narrow = !Campus.flat() && (host.clientWidth || 700) < 520, cv = api.canvas(narrow ? 1.3 : 0.54), ang = 0, showLine = true;
    var sa = api.slider({ label: 'חצי ציר ראשי', min: 6600, max: 45000, step: 1, value: A_ISS, unit: 'ק"מ', format: function (v) { return fmt(v); } });
    api.toggle({ label: 'קו יחס ישר', value: true, onChange: function (on) { showLine = on; } });
    var out = api.readout();
    api.note('המסלולים מעגליים, וכדור הארץ והמסלול בקנה מידה. הזמן מואץ: שעה נמשכת על המסך 0.6 שנייה.');
    api.onState(function (s) { if (s.a != null) sa.set(s.a); });
    var T_ISS = period(A_ISS), L = null;
    function setA(v) { sa.set(Math.max(6600, Math.min(45000, Math.round(v / 10) * 10))); }
    var hand = api.grab(cv, [
      { at: function () { return L ? [L.cx + sa.value * L.k * Math.cos(ang), L.cy - sa.value * L.k * Math.sin(ang)] : null; },
        hit: function (x, y) { return L ? Math.abs(Math.hypot(x - L.cx, y - L.cy) - sa.value * L.k) : 1e9; },
        set: function (x, y) { setA(Math.hypot(x - L.cx, y - L.cy) / L.k); } },
      { color: C.you, at: function () { return L ? [L.g.X(sa.value / 1000), L.g.Y(period(sa.value) / 3600)] : null; },
        set: function (x) { setA((x - L.box.x) / L.box.w * 45000); } }
    ], { hint: 'גררו את המסלול, או את הנקודה על העקומה' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, a = sa.value, T = period(a), stack = w < 520;
      var sw = stack ? w : w * 0.42, sh = stack ? h * 0.44 : h;
      var box = stack ? { x: 44, y: sh + 34, w: w - 64, h: h - sh - 84 } : { x: sw + 52, y: 40, w: w - sw - 72, h: h - 96 };
      ctx.clearRect(0, 0, w, h);
      /* --- scene --- */
      var k = (Math.min(sw, sh) / 2 - 16) / 45000, cx = sw / 2, cy = sh / 2;
      ring(ctx, cx, cy, 42164 * k, C.muted + '55', 1); text(ctx, 'גאוסטציונרי', cx, cy - 42164 * k + 13, C.muted, SMALL, 'center', true);
      ring(ctx, cx, cy, a * k, C.a, 2.5);
      earth(ctx, cx, cy, R_EARTH * k, C);
      dot(ctx, cx + a * k * Math.cos(ang), cy - a * k * Math.sin(ang), 5.5, C.you);
      /* --- graph: period against a --- */
      var g = axes(ctx, C, box, [0, 45], [0, 28], [0, 10, 20, 30, 40], [0, 6, 12, 18, 24], 'חצי הציר הראשי, אלפי ק"מ', 'זמן מחזור, שעות'), i, x;
      if (showLine) {
        var slope = T_ISS / 3600 / (A_ISS / 1000);
        seg(ctx, g.X(0), g.Y(0), g.X(45), g.Y(45 * slope), C.muted, 1.5, [4, 5]);
        text(ctx, 'אילו היחס היה ישר', g.X(44), g.Y(4.2), C.muted, SMALL, 'right', true);     // under the line: above it the grid runs through the words
      }
      ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 2.5; ctx.beginPath();
      for (i = 0; i <= 120; i++) { x = 6.4 + (45 - 6.4) * i / 120; if (i) ctx.lineTo(g.X(x), g.Y(period(x * 1000) / 3600)); else ctx.moveTo(g.X(x), g.Y(period(x * 1000) / 3600)); }
      ctx.stroke(); ctx.restore();
      SATS.forEach(function (s, j) {
        var sx = g.X(s.a / 1000), sy = g.Y(period(s.a) / 3600);
        ring(ctx, sx, sy, 5, C.c, 2);
        if (j === 0 && box.w < 320) text(ctx, 'תחנת החלל, Sentinel-2', sx + 26, g.Y(1.25), C.c, SMALL, 'left', true);     // a narrow graph: above it the curve would cross the name
        else if (j === 0) { seg(ctx, sx + 2, sy - 8, g.X(4.2), g.Y(7.6), C.c + '99', 1); text(ctx, 'תחנת החלל, Sentinel-2', g.X(1), g.Y(8.6), C.c, SMALL, 'left', true); }
        else if (j > 1) text(ctx, s.he, sx - 10, sy - 10, C.c, SMALL, 'right', true);
      });
      var mx = g.X(a / 1000), my = g.Y(T / 3600);
      seg(ctx, mx, my, mx, box.y + box.h, C.you + '88', 1.2, [3, 4]); seg(ctx, mx, my, box.x, my, C.you + '88', 1.2, [3, 4]);
      dot(ctx, mx, my, 6, C.you);
      /* --- readout --- */
      L = { cx: cx, cy: cy, k: k, g: g, box: box }; hand.paint(ctx);
      var p = a / A_ISS, q = T / T_ISS;
      out.set('חצי ציר ראשי <span class="c-a">a</span> של <b>' + fmt(a) + ' ק"מ</b>, כלומר מסלול מעגלי בגובה <b>' + fmt(altOf(a)) + ' ק"מ</b>. זמן מחזור: <b>' + fmtT(T) + '</b>, במהירות <b>' + Math.sqrt(MU / a).toFixed(2) + ' ק"מ/ש</b>. ' +
        (Math.abs(p - 1) < 0.004 ? 'זה המסלול של תחנת החלל.' : 'לעומת תחנת החלל המסלול ' + (p > 1 ? 'גדול' : 'קטן') + ' <b>פי ' + fmt(p > 1 ? p : 1 / p, 2) + '</b>, וההקפה ' + (p > 1 ? 'ארוכה' : 'קצרה') + ' <b>פי ' + fmt(q > 1 ? q : 1 / q, 2) + '</b>: היחס הראשון בחזקת 1.5.'));
    }
    api.onDraw(draw);
    api.loop(function (dt) { ang = ((ang + dt * TWO_PI / (period(sa.value) / 3600 * 0.6)) % TWO_PI + TWO_PI) % TWO_PI; draw(); });
  });

  /* =====================================================================================
     4. Same a, same period: a circle and an ellipse that come back together.
     ===================================================================================== */
  Campus.sim('t2-same-a', function (host, api) {
    var C = api.colors, cv = api.canvas(0.66), a = A_MOL, T = period(a), EMAX = 0.74, LAP = 8, tAnim = 0, run = true;
    var ecc = api.slider({ label: 'אקסצנטריות האליפסה', min: 0, max: EMAX, step: 0.01, value: 0.6, digits: 2 });
    var tg = api.toggle({ label: 'תנועה', value: true, onChange: function (on) { run = on; } });
    var out = api.readout(), say = quiet(out);
    api.note('כדור הארץ ושני המסלולים בקנה מידה. הזמן מואץ: הקפה של כ-12 שעות נמשכת על המסך 8 שניות.');
    api.onState(function (s) { if (s.e != null) ecc.set(s.e); if (s.run != null) tg.set(s.run); });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, e = ecc.value;
      var k = Math.min((w - 110) / (a * (2 + EMAX)), (h - 36) / (2 * a)), A = a * k, B = A * Math.sqrt(1 - e * e);
      var ox = (w - A * (2 + EMAX)) / 2 + A * (1 + EMAX), oy = h / 2;                 // Earth's centre: the focus of both orbits
      var frac = (tAnim / LAP) % 1, laps = Math.floor(tAnim / LAP), th = TWO_PI * frac, E = kepE(th, e);
      ctx.clearRect(0, 0, w, h);
      seg(ctx, ox, oy, ox + A + 26, oy, C.muted + '88', 1.2, [4, 5]);
      ring(ctx, ox, oy, A, C.a, 2.5);
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(ox - A * e, oy, A, B, 0, 0, TWO_PI); ctx.stroke(); ctx.restore();
      earth(ctx, ox, oy, R_EARTH * k, C);
      var p1 = [ox + A * Math.cos(th), oy - A * Math.sin(th)], p2 = [ox - A * e + A * Math.cos(E), oy - B * Math.sin(E)];
      if (frac < 0.04 || frac > 0.975) { ring(ctx, p1[0], p1[1], 13, C.ok, 2); ring(ctx, p2[0], p2[1], 13, C.ok, 2); }      // both cross the start line together
      dot(ctx, p1[0], p1[1], 6.5, C.a); ring(ctx, p1[0], p1[1], 6.5, C.text, 1.2);
      dot(ctx, p2[0], p2[1], 6.5, C.you);
      text(ctx, 'הקפות שהושלמו', 14, 20, C.muted, SMALL, 'left', true); text(ctx, String(laps), 14, 42, C.text, NUM, 'left');
      text(ctx, 'זמן מתחילת ההקפה', 14, h - 42, C.muted, SMALL, 'left', true);      /* in the other corner: the ellipse reaches to the left between them */
      text(ctx, (frac * T / 3600).toFixed(1), 14, h - 20, C.text, NUM, 'left'); text(ctx, 'שעות', 52, h - 20, C.muted, SMALL, 'left', true);
      var vc = Math.sqrt(MU / a), vp = speed(a * (1 - e), a), va = speed(a * (1 + e), a);
      say('לשני המסלולים אותו <span class="c-a">a</span>, <b>' + fmt(a) + ' ק"מ</b>, ולכן אותו זמן מחזור: <b>' + (T / 3600).toFixed(2) + ' שעות</b>. <span class="c-a">המעגל</span>: גובה קבוע של <b>' + fmt(a - R_EARTH) + ' ק"מ</b> ומהירות קבועה של <b>' + vc.toFixed(2) + ' ק"מ/ש</b>. ' +
        (e < 0.005 ? '<span class="c-you">האליפסה</span> באקסצנטריות 0 היא אותו מעגל בדיוק.' : '<span class="c-you">האליפסה</span>: גובה בין <b>' + fmt(a * (1 - e) - R_EARTH) + '</b> ל-<b>' + fmt(a * (1 + e) - R_EARTH) + ' ק"מ</b>, ומהירות בין <b>' + va.toFixed(2) + '</b> ל-<b>' + vp.toFixed(2) + ' ק"מ/ש</b>. שני הלוויינים חוצים את הקו המקווקו יחד, בכל הקפה.'));
    }
    api.onDraw(draw);
    api.loop(function (dt) { if (run) { tAnim += dt; draw(); } });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-areas', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), t = 0, e = 0.6, N = 8;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, A = Math.min(w * 0.4, h * 0.44), B = A * Math.sqrt(1 - e * e), cx = w / 2, cy = h / 2, fx = cx + A * e;
      function P(E) { return [cx + A * Math.cos(E), cy - B * Math.sin(E)]; }
      var dM = TWO_PI / N, M = TWO_PI * ((t / 8) % 1), E = kepE(M, e), p = P(E);
      ctx.clearRect(0, 0, w, h);
      sector(ctx, P, fx, cy, e, -dM / 2, dM / 2, C.d + '66'); sector(ctx, P, fx, cy, e, Math.PI - dM / 2, Math.PI + dM / 2, C.e + '66');
      ctx.save(); ctx.strokeStyle = C.muted; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(cx, cy, A, B, 0, 0, TWO_PI); ctx.stroke(); ctx.restore();
      earth(ctx, fx, cy, 7, C);
      seg(ctx, fx, cy, p[0], p[1], C.you, 1.2); dot(ctx, p[0], p[1], 5, C.you);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });

  Campus.gloss('g-third', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, R2 = Math.min(w * 0.42, h * 0.44), R1 = R2 / 4, cx = w / 2, cy = h / 2;
      var a1 = TWO_PI * t / 2, a2 = TWO_PI * t / 16;                                 // a four times larger: the period is eight times longer
      ctx.clearRect(0, 0, w, h);
      ring(ctx, cx, cy, R2, C.a, 2); ring(ctx, cx, cy, R1, C.a, 2);
      earth(ctx, cx, cy, 7, C);
      dot(ctx, cx + R1 * Math.cos(a1), cy - R1 * Math.sin(a1), 4.5, C.you); dot(ctx, cx + R2 * Math.cos(a2), cy - R2 * Math.sin(a2), 4.5, C.you);
      text(ctx, 'a, T', cx, cy - R1 - 11, C.text, SMALL); text(ctx, '4a, 8T', cx, cy - R2 + 13, C.text, SMALL);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
})();
