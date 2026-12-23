/* Chapter 2, topic 1: the ellipse (shape of the orbit). */
(function () {
  'use strict';
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var MU = 398600.4418;          // km^3/s^2, Earth's gravitational parameter GM
  var R_EARTH = 6371;            // km, mean radius
  var H_ISS = 420;               // km, typical ISS altitude (same as chapter 1)
  var R0 = R_EARTH + H_ISS;      // km
  var V_CIRC = Math.sqrt(MU / R0);              // km/s, about 7.66
  var H_ATM = 120;               // km, below this the satellite is treated here as re-entering (rough convention)
  var H_GEO = 35786, R_GEO = 42164;   // km: the standard geostationary altitude (above the equatorial radius) and orbit radius (course rule)
  var TWO_PI = 2 * Math.PI;
  function radiusOf(hKm) { return hKm === H_GEO ? R_GEO : R_EARTH + hKm; }   // altitude to distance from Earth's centre; GEO is quoted by the standard figure
  var LABEL = '600 14px "Noto Sans Hebrew", sans-serif', NUM = '500 17px "Handjet", monospace', SYM = 'italic 600 19px "STIX Two Text", "STIX Two Math", serif';   // same strings as api.fonts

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

  /* ---- orbit helpers ---- */
  function kepE(M, e) {                          // Kepler's equation M = E - e sin E, solved by Newton's method
    M = M % TWO_PI; if (M < 0) M += TWO_PI;
    var E = e < 0.8 ? M : Math.PI, i, d;
    for (i = 0; i < 40; i++) { d = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); E -= d; if (Math.abs(d) < 1e-10) break; }
    return E;
  }
  function nuOfE(E, e) { return 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2)); }
  function eOfNu(nu, e) { return 2 * Math.atan2(Math.sqrt(1 - e) * Math.sin(nu / 2), Math.sqrt(1 + e) * Math.cos(nu / 2)); }

  /* =====================================================================================
     1. From circle to ellipse: change the speed at one point of a 420 km circular orbit.
     ===================================================================================== */
  Campus.sim('t3-launch', function (host, api) {
    var C = api.colors, cv = api.canvas(0.68), tAnim = 0, LAP = 7;
    var v = api.slider({ label: 'מהירות בנקודה', min: 7.3, max: 10.2, step: 0.01, value: 7.66, unit: 'ק"מ/ש', digits: 2 });
    var out = api.readout();
    api.note('כדור הארץ והמסלול בקנה מידה, והתמונה מתרחקת כשהמסלול גדל. הזמן מואץ: הקפה נמשכת על המסך כשבע שניות. לוויין שיורד מתחת ל-120 ק"מ נחשב כאן כמי שנכנס לאטמוספרה.');
    api.onState(function (s) { if (s.v != null) v.set(s.v); });
    var bx = 0;                                         // screen x of the burn point, kept by draw()
    var hand = api.grab(cv, [{ color: C.b, at: function () { return [bx, cv.h / 2 - v.value * 8]; }, set: function (x, y) { var vv = (cv.h / 2 - y) / 8; v.set(Math.abs(vv - V_CIRC) < 0.04 ? 7.66 : Math.max(7.3, Math.min(10.2, Math.round(vv * 100) / 100))); } }], { hint: 'גררו את חץ המהירות למעלה או למטה' });
    function orbit() {
      var vv = v.value, a = 1 / (2 / R0 - vv * vv / MU), other = 2 * a - R0, up = vv >= V_CIRC;
      var rp = Math.min(R0, other), ra = Math.max(R0, other), e = (ra - rp) / (ra + rp), o;
      o = { v: vv, a: a, other: other, up: up, rp: rp, ra: ra, e: e, b: Math.sqrt(Math.max(rp, 1) * ra), T: TWO_PI * Math.sqrt(a * a * a / MU),
            circ: Math.abs(vv - V_CIRC) < 0.006, decay: rp < R_EARTH + H_ATM };
      if (o.decay) {                                    // where the falling half of the orbit meets the 120 km level
        var nuIn = TWO_PI - Math.acos(Math.max(-1, Math.min(1, (a * (1 - e * e) / (R_EARTH + H_ATM) - 1) / e)));
        var Ein = eOfNu(nuIn, e); if (Ein < 0) Ein += TWO_PI;
        o.nuIn = nuIn; o.Min = Ein - e * Math.sin(Ein);
      }
      return o;
    }
    function posAt(o, nu) {                             // world km, Earth's centre at the origin, the burn point on the +x axis
      var r = o.a * (1 - o.e * o.e) / (1 + o.e * Math.cos(nu)), th = o.up ? nu : nu + Math.PI;
      return [r * Math.cos(th), r * Math.sin(th)];
    }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = orbit(), i, p, q;
      var left = Math.max(o.other, R0 * 1.06), ymax = Math.max(o.b, R0 * 1.06), mx = 56, my = 34;
      var k = Math.min((w - 2 * mx) / (left + R0), (h - 2 * my) / (2 * ymax));
      var ox = w / 2 + (left - R0) * k / 2, oy = h / 2;
      function P(x, y) { return [ox + x * k, oy - y * k]; }
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.setLineDash([5, 5]); ring(ctx, ox, oy, R0 * k, C.muted + 'aa', 1.2); ctx.restore();   // the original circular orbit
      earth(ctx, ox, oy, R_EARTH * k, C);
      /* the new orbit */
      var nuA = o.up ? 0 : Math.PI, nuB = o.decay ? o.nuIn : nuA + TWO_PI;
      ctx.save(); ctx.strokeStyle = o.decay ? C.d : C.you; ctx.lineWidth = 2.5; ctx.beginPath();
      for (i = 0; i <= 240; i++) { p = posAt(o, nuA + (nuB - nuA) * i / 240); q = P(p[0], p[1]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }
      ctx.stroke(); ctx.restore();
      /* burn point, velocity arrow, far point */
      var b0 = P(R0, 0), far = P(-o.other, 0);
      ring(ctx, b0[0], b0[1], 8, C.text, 1.5);
      arrow(ctx, b0[0], b0[1], b0[0], b0[1] - o.v * 8, C.b, 3.5); text(ctx, 'v', b0[0] + 12, b0[1] - o.v * 8 + 4, C.b, SYM);
      bx = b0[0]; hand.paint(ctx);
      if (!o.decay && !o.circ) {
        dot(ctx, far[0], far[1], 5, o.up ? C.e : C.d);
        var outside = far[0] > 110;                       // room for the label left of the orbit; otherwise write it inside
        text(ctx, fmt(o.other - R_EARTH) + ' ק"מ', far[0] + (outside ? -12 : 12), far[1] + 5, o.up ? C.e : C.d, LABEL, outside ? 'right' : 'left', true);
      }
      if (o.decay) { p = posAt(o, o.nuIn); q = P(p[0], p[1]); seg(ctx, q[0] - 6, q[1] - 6, q[0] + 6, q[1] + 6, C.d, 3); seg(ctx, q[0] - 6, q[1] + 6, q[0] + 6, q[1] - 6, C.d, 3); }
      /* the satellite */
      var M, nu;
      if (o.decay) { M = Math.PI + Math.min(1, (tAnim % (LAP * 0.8)) / (LAP * 0.5)) * (o.Min - Math.PI); }
      else M = (o.up ? 0 : Math.PI) + TWO_PI * tAnim / LAP;
      nu = nuOfE(kepE(M, o.e), o.e); p = posAt(o, nu); q = P(p[0], p[1]); dot(ctx, q[0], q[1], 6, C.you);
      /* readout */
      var pct = Math.abs(o.v / V_CIRC - 1) * 100, head = 'מהירות <b>' + o.v.toFixed(2) + ' ק"מ/ש</b>';
      if (o.circ) out.set(head + ': זו המהירות המעגלית בגובה 420 ק"מ. המסלול הוא מעגל, והגובה לא משתנה.');
      else if (o.up) out.set(head + ', <b>' + fmt(pct, 1) + '%</b> מעל המעגלית. המסלול נמתח: הלוויין חוזר בכל הקפה לגובה <b>420 ק"מ</b> בנקודת הדחיפה, והצד הנגדי מטפס לגובה <b>' + fmt(o.other - R_EARTH) + ' ק"מ</b>. הקפה נמשכת <b>' + fmtT(o.T) + '</b>.');
      else if (!o.decay) out.set(head + ', <b>' + fmt(pct, 1) + '%</b> מתחת למעגלית. נקודת הבלימה נשארת בגובה <b>420 ק"מ</b>, ועכשיו היא הגבוהה ביותר במסלול: הצד הנגדי יורד לגובה <b>' + fmt(o.other - R_EARTH) + ' ק"מ</b>. הקפה נמשכת <b>' + fmtT(o.T) + '</b>.');
      else out.set(head + ', <b>' + fmt(pct, 1) + '%</b> מתחת למעגלית. הצד הנגדי של המסלול יורד מתחת ל-<b>120 ק"מ</b>, אל תוך האטמוספרה. הלוויין לא ישלים את ההקפה.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { tAnim += dt; draw(); });
  });

  /* =====================================================================================
     2. The gardener's ellipse: two pins, a string of fixed length, and a pencil.
     ===================================================================================== */
  Campus.sim('t3-string', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6), ang = 0.9, auto = true, A = 10;      // cm: half the length of the string
    var dist = api.slider({ label: 'מרחק בין המוקדים', min: 0, max: 18, step: 0.5, value: 12, unit: 'ס"מ', digits: 1 });
    var tg = api.toggle({ label: 'העיפרון נע', value: true, onChange: function (v) { auto = v; } });
    var out = api.readout();
    api.note('אורך החוט קבוע: 20 ס"מ. אפשר לגרור את העיפרון הצהוב לכל מקום על העקומה.');
    api.onState(function (s) { if (s.d != null) dist.set(s.d); if (s.auto != null) tg.set(s.auto); });
    function geom() { var c = dist.value / 2; return { k: Math.min(cv.w * 0.42, cv.h * 0.44) / A, cx: cv.w / 2, cy: cv.h / 2, c: c, b: Math.sqrt(A * A - c * c) }; }
    function setFoc(x) { var g = geom(); dist.set(Math.max(0, Math.min(18, Math.round(Math.abs(x - g.cx) / g.k * 2 * 2) / 2))); }
    var hand = api.grab(cv, [
      { r: 16, color: C.b, at: function () { var g = geom(); return [g.cx - g.c * g.k, g.cy]; }, set: setFoc },
      { r: 16, color: C.b, at: function () { var g = geom(); return [g.cx + g.c * g.k, g.cy]; }, set: setFoc }
    ], { hint: 'גררו את הנעצים או את העיפרון' });
    api.drag(cv, {
      low: true,
      start: function () { if (auto) tg.set(false); return true; },
      move: function (x, y) { var g = geom(); ang = Math.atan2((g.cy - y) / Math.max(g.b, 0.01), (x - g.cx) / A); }
    });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = geom(), k = g.k;
      var f1 = [g.cx - g.c * k, g.cy], f2 = [g.cx + g.c * k, g.cy], p = [g.cx + A * Math.cos(ang) * k, g.cy - g.b * Math.sin(ang) * k];
      var d1 = A + g.c * Math.cos(ang), d2 = A - g.c * Math.cos(ang);
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.strokeStyle = C.muted + 'aa'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(g.cx, g.cy, A * k, g.b * k, 0, 0, TWO_PI); ctx.stroke(); ctx.restore();
      seg(ctx, f1[0], f1[1], p[0], p[1], C.a, 3.5); seg(ctx, f2[0], f2[1], p[0], p[1], C.c, 3.5);
      text(ctx, d1.toFixed(1), (f1[0] + p[0]) / 2 - 28, (f1[1] + p[1]) / 2 - 12, C.a, NUM);
      text(ctx, d2.toFixed(1), (f2[0] + p[0]) / 2 + 28, (f2[1] + p[1]) / 2 - 12, C.c, NUM);
      dot(ctx, f1[0], f1[1], 6, C.b); dot(ctx, f2[0], f2[1], 6, C.b); ring(ctx, f1[0], f1[1], 10, C.b + '77'); ring(ctx, f2[0], f2[1], 10, C.b + '77');
      dot(ctx, p[0], p[1], 7, C.you); hand.paint(ctx);
      out.set('החלק <span class="c-a">הכחול</span>: <b>' + d1.toFixed(1) + ' ס"מ</b> · החלק <span class="c-c">הירוק</span>: <b>' + d2.toFixed(1) + ' ס"מ</b> · יחד: <b>' + (d1 + d2).toFixed(1) + ' ס"מ</b>, בכל נקודה על העקומה.' +
        (g.c === 0 ? ' שני המוקדים באותה נקודה, והתקבל מעגל.' : ''));
    }
    api.onDraw(draw);
    api.loop(function (dt) { if (auto) { ang += dt * 0.6; draw(); } });
  });

  /* =====================================================================================
     3. Eccentricity: the focus leaves the centre long before the shape looks squashed.
     ===================================================================================== */
  function ellipseParts(ctx, C, cx, cy, A, e, labels) {
    var B = A * Math.sqrt(1 - e * e), c = A * e;
    ctx.save(); ctx.strokeStyle = C.muted + '66'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(cx, cy, A, 0, 7); ctx.stroke(); ctx.restore();
    seg(ctx, cx - A, cy, cx + A, cy, C.line, 1); seg(ctx, cx, cy - B, cx, cy + B, C.line, 1);
    ctx.save(); ctx.strokeStyle = C.text; ctx.globalAlpha = 0.85; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(cx, cy, A, Math.max(B, 0.5), 0, 0, TWO_PI); ctx.stroke(); ctx.restore();
    seg(ctx, cx, cy, cx - A, cy, C.a, 4); seg(ctx, cx, cy, cx, cy - B, C.c, 4); seg(ctx, cx, cy, cx + c, cy, C.b, 4);
    ring(ctx, cx - c, cy, 5, C.muted, 1.5);
    earth(ctx, cx + c, cy, Math.max(6, A * 0.045), C);
    dot(ctx, cx, cy, 3, C.text);
    if (labels) {
      text(ctx, 'a', cx - A / 2, cy - 14, C.a, SYM);
      if (B > 30) text(ctx, 'b', cx - 12, cy - B / 2, C.c, SYM);
      if (c > 26) text(ctx, 'c', cx + c / 2, cy + 16, C.b, SYM);
    }
  }
  Campus.sim('t3-ecc', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6);
    var ecc = api.slider({ label: 'אקסצנטריות', min: 0, max: 0.97, step: 0.001, value: 0.5, digits: 3 });
    var out = api.readout();
    api.note('הגודל a קבוע, ורק האקסצנטריות משתנה. המעגל המקווקו הוא אקסצנטריות אפס, להשוואה. כדור הארץ לא בקנה מידה.');
    api.onState(function (s) { if (s.e != null) ecc.set(s.e); });
    function AA() { return Math.min(cv.w * 0.4, cv.h * 0.44); }
    var hand = api.grab(cv, [{ r: 20, at: function () { return [cv.w / 2 + AA() * ecc.value, cv.h / 2]; }, set: function (x) { ecc.set(Math.max(0, Math.min(0.97, Math.round((x - cv.w / 2) / AA() * 1000) / 1000))); } }], { hint: 'גררו את כדור הארץ הצידה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, e = ecc.value, A = Math.min(w * 0.4, h * 0.44);
      ctx.clearRect(0, 0, w, h);
      ellipseParts(ctx, C, w / 2, h / 2, A, e, true); hand.paint(ctx);
      var tail = e === 0 ? ' מעגל מושלם: שני המוקדים במרכז.' : e < 0.06 ? ' לעין זה עדיין מעגל.' : e < 0.25 ? ' הצורה כמעט עגולה, אבל כדור הארץ כבר לא במרכז.' : e > 0.9 ? ' מסלול מוארך מאוד.' : '';
      out.set('אקסצנטריות <b>' + e.toFixed(3) + '</b>: המוקד מוזז מהמרכז ב-<b>' + fmt(e * 100, 1) + '%</b> מ-<span class="c-a">a</span>. הרוחב <span class="c-c">2b</span> הוא <b>' + fmt(Math.sqrt(1 - e * e) * 100, 1) + '%</b> מהאורך <span class="c-a">2a</span>.' + tail);
    });
  });

  /* =====================================================================================
     4. Perigee and apogee, to scale: two altitudes give a and e.
     ===================================================================================== */
  Campus.sim('t3-apsides', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62);
    var h1 = api.slider({ label: 'גובה פריגיאה', min: 200, max: 36000, step: 1, value: 500, unit: 'ק"מ', digits: 0 });
    var h2 = api.slider({ label: 'גובה אפוגיאה', min: 200, max: 40000, step: 1, value: 39880, unit: 'ק"מ', digits: 0 });
    var out = api.readout();
    api.note('כדור הארץ והמסלול בקנה מידה. גובה נמדד מעל רדיוס ממוצע של 6,371 ק"מ. חריג: הגובה הגאוסטציונרי, 35,786 ק"מ, הוא רדיוס של 42,164 ק"מ.');
    api.onState(function (s) { if (s.hp != null) h1.set(s.hp); if (s.ha != null) h2.set(s.ha); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, swapped = h1.value > h2.value;
      var rp = radiusOf(Math.min(h1.value, h2.value)), ra = radiusOf(Math.max(h1.value, h2.value));
      var a = (rp + ra) / 2, c = (ra - rp) / 2, e = c / a, b = Math.sqrt(rp * ra);
      var k = Math.min((w - 190) / (2 * a), (h - 84) / (2 * b)), cx = w / 2, cy = h / 2, ex = cx + c * k;      // ex: Earth's centre (the focus)
      ctx.clearRect(0, 0, w, h);
      seg(ctx, cx - a * k, cy, cx + a * k, cy, C.line, 1);
      ctx.save(); ctx.strokeStyle = C.text; ctx.globalAlpha = 0.85; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(cx, cy, a * k, b * k, 0, 0, TWO_PI); ctx.stroke(); ctx.restore();
      earth(ctx, ex, cy, Math.max(3, R_EARTH * k), C);
      seg(ctx, ex, cy, cx + a * k, cy, C.d, 3.5); seg(ctx, ex, cy, cx - a * k, cy, C.e, 3.5);
      seg(ctx, cx, cy - 14, cx - a * k, cy - 14, C.a, 3.5); text(ctx, 'a', cx - a * k / 2, cy - 28, C.a, SYM);
      if (c * k > 3) { seg(ctx, cx, cy + 14, ex, cy + 14, C.b, 3.5); if (c * k > 24) text(ctx, 'c', cx + c * k / 2, cy + 29, C.b, SYM); }
      seg(ctx, cx, cy - 18, cx, cy + 18, C.muted, 1.2);
      dot(ctx, cx + a * k, cy, 6, C.d); dot(ctx, cx - a * k, cy, 6, C.e);
      text(ctx, 'פריגיאה', cx + a * k + 12, cy, C.d, LABEL, 'left', true); text(ctx, 'אפוגיאה', cx - a * k - 12, cy, C.e, LABEL, 'right', true);
      out.set((swapped ? 'הנקודה הנמוכה היא תמיד הפריגיאה, ולכן שני המחוונים התחלפו בתפקידים. ' : '') +
        'מרחק ממרכז כדור הארץ: <span class="c-d">פריגיאה</span> <b>' + fmt(rp) + ' ק"מ</b>, <span class="c-e">אפוגיאה</span> <b>' + fmt(ra) + ' ק"מ</b>. הממוצע שלהם הוא <span class="c-a">a</span>: <b>' + fmt(a) + ' ק"מ</b>. חצי ההפרש הוא <span class="c-b">c</span>: <b>' + fmt(c) + ' ק"מ</b>. האקסצנטריות: <b>' + e.toFixed(e < 0.01 ? 4 : 3) + '</b>.');
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Dictionary pictures of the ellipse. The learner sets how far apart the two foci are (slider); a stays fixed.
     Lengths are drawn whole, end to end (2a, 2b, 2c), not from the centre, so nothing starts at a point the text never names.
     strings: a point runs round the ellipse with its two distances to the foci (their sum is always 2a). */
  function focusGloss(strings) {
    return function (host, api) {
      var C = api.colors, cv = api.canvas(0.7), t = 0;
      var sep = api.slider({ label: 'מרחק בין המוקדים', min: 0, max: 95, step: 1, value: 60, unit: '%', digits: 0 });
      var out = api.readout();
      function dimH(ctx, x1, x2, y, color, label) {
        seg(ctx, x1, y, x2, y, color, 1.6); seg(ctx, x1, y - 5, x1, y + 5, color, 1.6); seg(ctx, x2, y - 5, x2, y + 5, color, 1.6);
        if (label && x2 - x1 > 24) text(ctx, label, (x1 + x2) / 2, y + 12, color, SYM);
      }
      function draw() {
        var ctx = cv.ctx, w = cv.w, h = cv.h, e = sep.value / 100, A = Math.min(w * 0.4, h * 0.36), B = A * Math.sqrt(1 - e * e), c = A * e;
        var cx = w / 2, cy = h * 0.42, f1 = cx - c, f2 = cx + c, p = [cx + A * Math.cos(t), cy - B * Math.sin(t)];
        ctx.clearRect(0, 0, w, h);
        seg(ctx, cx - A, cy, cx + A, cy, C.line, 1, [3, 4]);
        ctx.save(); ctx.strokeStyle = C.text; ctx.globalAlpha = 0.85; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(cx, cy, A, Math.max(B, 0.5), 0, 0, TWO_PI); ctx.stroke(); ctx.restore();
        if (strings) { seg(ctx, f1, cy, p[0], p[1], C.a, 3); seg(ctx, f2, cy, p[0], p[1], C.c, 3); }
        else {
          seg(ctx, cx, cy - B, cx, cy + B, C.c, 1.6, [4, 4]);
          if (B > 18) text(ctx, '2b', cx + 16, cy - B * 0.6, C.c, SYM);
        }
        if (c > 1) { seg(ctx, f1, cy, f2, cy, C.b, 4); if (c > 14) text(ctx, '2c', cx + (strings ? 0 : c / 2), cy + 15, C.b, SYM); }
        dimH(ctx, cx - A, cx + A, Math.min(h - 26, cy + B + 18), C.a, '2a');
        dot(ctx, f1, cy, 5, C.b); dot(ctx, f2, cy, 5, C.b);
        if (strings) dot(ctx, p[0], p[1], 5, C.you);
        out.set(strings
          ? (e === 0 ? 'המוקדים מתלכדים: זה מעגל. ' : '') + 'שני הקווים יחד שווים תמיד ל-<span class="c-a">2a</span>, בכל נקודה על האליפסה. זו ההגדרה של אליפסה.'
          : 'אקסצנטריות: <bdi dir="ltr"><span class="c-b">e</span> = <span class="c-b">c</span> / <span class="c-a">a</span> = <b>' + e.toFixed(2) + '</b></bdi>' + (e === 0 ? ': מעגל.' : e > 0.85 ? ': אליפסה מוארכת מאוד.' : '.'));
      }
      api.onDraw(draw);
      if (strings) api.loop(function (dt) { t += dt * 0.7; draw(); });
    };
  }
  Campus.gloss('g-ellipse', focusGloss(true));
  Campus.gloss('g-ecc', focusGloss(false));
  Campus.gloss('g-apsides', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), M = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, e = 0.6, A = Math.min(w * 0.42, h * 0.46), B = A * Math.sqrt(1 - e * e), cx = w / 2, cy = h / 2, fx = cx + A * e;
      var nu = nuOfE(kepE(M, e), e), r = A * (1 - e * e) / (1 + e * Math.cos(nu));
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.strokeStyle = C.muted + 'aa'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, cy, A, B, 0, 0, TWO_PI); ctx.stroke(); ctx.restore();
      earth(ctx, fx, cy, Math.max(6, A * 0.09), C);
      dot(ctx, cx + A, cy, 5, C.d); dot(ctx, cx - A, cy, 5, C.e);
      dot(ctx, fx + r * Math.cos(nu), cy - r * Math.sin(nu), 5, C.you);
    }
    api.onDraw(draw); api.loop(function (dt) { M += dt * 1.1; draw(); });
  });
})();
