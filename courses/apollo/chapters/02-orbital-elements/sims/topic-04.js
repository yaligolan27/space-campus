/* Chapter 2, topic 4: the six orbital elements (argument of perigee, anomaly, all six together, and the state vector).
   Axes of every 3D scene here: the equator is the xy-plane, north is +z, and +x is the fixed direction in the sky (the vernal equinox).
   Lengths in the 3D scenes are in Earth radii. */
(function () {
  'use strict';
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var MU = 398600.4418;          // km^3/s^2, Earth's gravitational parameter GM
  var R_EARTH = 6371;            // km, mean radius
  var T_SID = 86164.0905;        // s, sidereal day
  var H_ATM = 120;               // km, below this a satellite is treated here as re-entering (rough convention)
  var TWO_PI = 2 * Math.PI, DEG = Math.PI / 180;
  var A_MOL = Math.pow(MU * Math.pow(T_SID / 2 / TWO_PI, 2), 1 / 3);   // km, a of an orbit that takes half a sidereal day: 26,562
  var H_GEO = 35786, R_GEO = 42164;   // km: standard geostationary altitude (above the equatorial radius) and orbit radius (course rule)
  function altOf(r) { return Math.abs(r - R_GEO) < 15 ? H_GEO : r - R_EARTH; }   // altitude from distance; GEO is quoted by the standard figure
  var E_MOL = 0.74, I_MOL = 63.4;                                      // typical Molniya eccentricity and inclination (degrees)
  var R0_STATE = 8000;           // km, distance of the satellite in the state-vector simulation
  var LABEL = '600 14px "Noto Sans Hebrew", sans-serif', SMALL = '500 13px "Noto Sans Hebrew", sans-serif';
  var NUM = '500 17px "Handjet", monospace', SYM = 'italic 600 19px "STIX Two Text", "STIX Two Math", serif';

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
  function fmt(n, d) { return Campus.number(n, d); }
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
      low: true,                                                   // handles on the picture (api.grab) win
      start: function (x) { x0 = x; y0 = yawS.value; return true; },
      move: function (x) { var v = y0 + (x - x0) * 0.5; v = ((v + 180) % 360 + 360) % 360 - 180; yawS.set(Math.round(v)); }
    });
  }
  function seg(ctx, x1, y1, x2, y2, color, w, dash) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }
  function earth(ctx, cx, cy, R, C) {
    if (window.Campus && Campus.earth && Campus.earth(ctx, cx, cy, R)) return;      /* the photograph, in a lesson */
    var g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
    g.addColorStop(0, C.a + 'cc'); g.addColorStop(1, C.a + '33');
    ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.strokeStyle = C.a + '88'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  }
  function fmtT(sec) { return sec < 7200 ? fmt(sec / 60, 1) + ' דקות' : fmt(sec / 3600, 1) + ' שעות'; }
  function norm360(d) { return ((d % 360) + 360) % 360; }

  /* ---- orbit helpers ---- */
  function kepE(M, e) {                          // Kepler's equation M = E - e sin E, solved by Newton's method
    M = M % TWO_PI; if (M < 0) M += TWO_PI;
    var E = e < 0.8 ? M : Math.PI, i, d;
    for (i = 0; i < 40; i++) { d = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); E -= d; if (Math.abs(d) < 1e-10) break; }
    return E;
  }
  function nuOfE(E, e) { var nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2)); return nu < 0 ? nu + TWO_PI : nu; }
  function mOfNu(nu, e) { var E = 2 * Math.atan2(Math.sqrt(1 - e) * Math.sin(nu / 2), Math.sqrt(1 + e) * Math.cos(nu / 2)), M = E - e * Math.sin(E); return M < 0 ? M + TWO_PI : M; }
  function rOf(a, e, nu) { return a * (1 - e * e) / (1 + e * Math.cos(nu)); }
  /* Points of an elliptical orbit in space: w = argument of perigee, so the angle from the ascending node is w + nu. */
  function orbPts(a, e, i, Om, w, n) { var p = [], k, nu; for (k = 0; k <= n; k++) { nu = TWO_PI * k / n; p.push(pos(rOf(a, e, nu), i, Om, w + nu)); } return p; }
  function planeArc(r, i, Om, u0, u1, n) { var p = [], k; for (k = 0; k <= n; k++) p.push(pos(r, i, Om, u0 + (u1 - u0) * k / n)); return p; }
  /* Label pushed away from the Earth's centre on the screen. */
  function tag(ctx, api, view, p, s, color, font, push, rtl, shift, seen) {
    var q = api.project(p, view), c = api.project([0, 0, 0], view), dx = q.x - c.x, dy = q.y - c.y, len = Math.sqrt(dx * dx + dy * dy) || 1;
    /* a name never leaves the picture, also in the low frame of a phone */
    ctx.save(); ctx.font = font || SMALL; var W = ctx.canvas.sheet || 1e4, hw = ctx.measureText(s).width / 2 + 4; ctx.restore();
    var x = q.x + dx / len * (push || 0) * 1.6, y = q.y + dy / len * (push || 0) + (shift || 0);
    if (y < 9 || y > 2 * view.cy - 9) { x = q.x + (dx < 0 ? -1 : 1) * (hw + 9); y = Math.max(9, Math.min(2 * view.cy - 9, q.y)); }      /* no room over it: beside it */
    var in0 = Math.max(hw, Math.min(W - hw, x)); if (Math.abs(in0 - x) > 3 && Math.abs(y - q.y) < 14) y = q.y + (dy < 0 ? -21 : 21); x = in0;      /* pushed back from the edge it would stand on its own point: over it or under it */
    if (seen) {                                                      // names of points that are near one another: the later one steps aside
      for (var k = 0; k < 2 * seen.length; k++) { var b = seen[k % seen.length]; if (Math.abs(x - b[0]) < hw + b[2] + 3 && Math.abs(y - b[1]) < 14) y = b[1] + (y < b[1] ? -15 : 15); }
      seen.push([x, y, hw]);
    }
    /* a line of the drawing that passes behind the name stops around its letters */
    ctx.save(); ctx.font = font || LABEL; ctx.direction = rtl ? 'rtl' : 'ltr'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 5; ctx.strokeStyle = api.colors.bg; ctx.strokeText(s, x, y); ctx.restore();
    text(ctx, s, x, y, color, font, 'center', rtl);
  }
  function close2(api, view, p1, p2) { var q1 = api.project(p1, view), q2 = api.project(p2, view); return Math.abs(q1.x - q2.x) < 80 && Math.abs(q1.y - q2.y) < 22; }

  /* =====================================================================================
     1. Argument of perigee: turning the ellipse inside its plane. A Molniya-type orbit, to scale.
     ===================================================================================== */
  Campus.sim('t4-argp', function (host, api) {
    var C = api.colors, cv = api.canvas(0.84), tAnim = 0, a = A_MOL / R_EARTH, e = E_MOL, inc = I_MOL * DEG, Om = 0;
    var wS = api.slider({ label: 'ארגומנט הפריגיאה', min: 0, max: 360, step: 1, value: 270, unit: '°', digits: 0 });
    var yaw = api.slider({ label: 'סיבוב המבט', min: -180, max: 180, step: 1, value: 35, unit: '°', digits: 0 });
    var out = api.readout(), say = quiet(out);
    api.note('כדור הארץ והמסלול בקנה מידה: מסלול מסוג מולניה, עם אינקלינציה של 63.4° ואקסצנטריות 0.74. הזמן מואץ. אפשר לגרור את התמונה כדי לסובב את המבט.');
    api.onState(function (s) { if (s.w != null) wS.set(s.w); if (s.yaw != null) yaw.set(s.yaw); });
    spin(api, cv, yaw);
    function vw() { return mkView(cv, yaw.value, 0.38, 16.6, 16, 0); }
    function peri(d) { return api.project(pos(a * (1 - e), inc, Om, d * DEG), vw()); }
    function apo(d) { return api.project(pos(a * (1 + e), inc, Om, d * DEG + Math.PI), vw()); }
    var hand = api.grab(cv, [
      { color: C.d, at: function () { var q = peri(wS.value); return [q.x, q.y]; }, set: function (x, y) { wS.set(Math.round(api.nearest(peri, 0, 360, 180, x, y)) % 360); } },
      { color: C.e, at: function () { var q = apo(wS.value); return [q.x, q.y]; }, set: function (x, y) { wS.set(Math.round(api.nearest(apo, 0, 360, 180, x, y)) % 360); } }
    ], { hint: 'גררו את הפריגיאה או את האפוגיאה לאורך המסלול' });
    function draw() {
      var ctx = cv.ctx, view = mkView(cv, yaw.value, 0.38, 16.6, 16, 0), w = wS.value * DEG;
      var nu = nuOfE(kepE(TWO_PI * tAnim / 12, e), e), rp = a * (1 - e), ra = a * (1 + e);
      var P = pos(rp, inc, Om, w), A = pos(ra, inc, Om, w + Math.PI), rAsc = rOf(a, e, -w), rDesc = rOf(a, e, Math.PI - w), N = pos(rAsc, inc, Om, 0);
      function layer(back) {
        disc3(ctx, api, view, 0, 0, 1, 4.6, back, C.a + '1c'); line3(ctx, api, view, ringPts(4.6, 0, 0, 90), back, C.a + '77', 1.2);
        line3(ctx, api, view, linePts(pos(rDesc, inc, Om, Math.PI), pos(rAsc, inc, Om, 0), 50), back, C.b, 1.8, [6, 5]);          // line of nodes
        line3(ctx, api, view, linePts([0, 0, 0], A, 40), back, C.e + 'aa', 1.6);                                                  // towards the apogee
        line3(ctx, api, view, linePts([0, 0, 0], P, 20), back, C.d, 2.4);                                                         // towards the perigee
        if (wS.value > 1) line3(ctx, api, view, planeArc(1.75, inc, Om, 0, w, 80), back, C.d, 3);                                 // the angle w, in the orbital plane
        line3(ctx, api, view, orbPts(a, e, inc, Om, w, 240), back, back ? C.text + '88' : C.text, back ? 1.8 : 2.6);
        dot3(ctx, api, view, N, back, together ? 9 : 6, C.b); dot3(ctx, api, view, P, back, 6, C.d); dot3(ctx, api, view, A, back, 6, C.e);
        dot3(ctx, api, view, pos(rOf(a, e, nu), inc, Om, w + nu), back, 6, C.you);
      }
      var together = close2(api, view, N, P) || close2(api, view, N, A);     // the node sits on the perigee or on the apogee: stack the two labels
      ctx.clearRect(0, 0, cv.w, cv.h);
      layer(true); earth3(ctx, api, view, C, 1, null); layer(false);
      var seen = [];
      tag(ctx, api, view, P, 'פריגיאה', C.d, SMALL, 18, true, 0, seen); tag(ctx, api, view, A, 'אפוגיאה', C.e, SMALL, 18, true, 0, seen);
      tag(ctx, api, view, N, 'צומת עולה', C.b, SMALL, 18, true, together ? 17 : 0, seen);
      if (wS.value > 25) tag(ctx, api, view, pos(2.1, inc, Om, w / 2), 'ω', C.d, SYM, 12, false, 0, seen);
      hand.paint(ctx);
      var lat = Math.asin(Math.sin(inc) * Math.sin(w)) / DEG, al = Math.abs(lat);
      var where = al < 0.5 ? 'הפריגיאה והאפוגיאה נמצאות שתיהן מעל קו המשווה.' :
        'ה<span class="c-d">פריגיאה</span> נמצאת מעל קו רוחב <b>' + al.toFixed(1) + '°</b> ' + (lat > 0 ? 'צפון' : 'דרום') + ', וה<span class="c-e">אפוגיאה</span> מעל קו רוחב <b>' + al.toFixed(1) + '°</b> ' + (lat > 0 ? 'דרום' : 'צפון') + '.';
      say('ארגומנט הפריגיאה <span class="c-d">ω</span> הוא <b>' + wS.value.toFixed(0) + '°</b>: הזווית מה<span class="c-b">צומת העולה</span>, לאורך המסלול ובכיוון התנועה, עד הפריגיאה. ' + where +
        (Math.abs(wS.value - 270) < 1.5 ? ' כך בנוי מסלול מולניה: הלוויין משתהה שעות ארוכות גבוה מעל חצי הכדור הצפוני.' : ''));
    }
    api.onDraw(draw);
    api.loop(function (dt) { tAnim += dt; draw(); });
  });

  /* =====================================================================================
     2. Anomaly: where the satellite is. True anomaly (the real angle) against mean anomaly (the clock).
     ===================================================================================== */
  Campus.sim('t4-anomaly', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6), f = 25, run = false, syncing = false;
    var fs = api.slider({ label: 'זמן מהפריגיאה', min: 0, max: 100, step: 0.5, value: 25, unit: '%', digits: 1, onInput: function (v) { if (!syncing) f = v; } });
    var ecc = api.slider({ label: 'אקסצנטריות', min: 0, max: 0.8, step: 0.01, value: 0.74, digits: 2 });
    var tg = api.toggle({ label: 'הפעילו', value: false, onChange: function (on) { run = on; } });
    var out = api.readout();
    api.note('לא בקנה מידה: כדור הארץ מוקטן. הזמן נמדד באחוזים מזמן המחזור. הנקודות האפורות מסמנות את מקום הלוויין ב-12 רגעים במרווחי זמן שווים.');
    api.onState(function (s) { if (s.e != null) ecc.set(s.e); if (s.f != null) { tg.set(false); fs.set(s.f); } });
    function geo() { var e = ecc.value, A = Math.min((cv.w - 200) / 2, (cv.h - 60) / 2); return { e: e, A: A, B: A * Math.sqrt(1 - e * e), cx: cv.w / 2, cy: cv.h / 2 }; }
    var hand = api.grab(cv, [{ at: function () { var g = geo(), E = kepE(TWO_PI * f / 100, g.e); return [g.cx + g.A * Math.cos(E), g.cy - g.B * Math.sin(E)]; },
      start: function () { if (run) tg.set(false); },
      set: function (x, y) {
        var g = geo(), E = Math.atan2((g.cy - y) / Math.max(g.B, 1), (x - g.cx) / g.A), M = E - g.e * Math.sin(E), nf = ((M / TWO_PI) % 1 + 1) % 1 * 100;
        if (f > 90 && nf < 10) nf = 100; else if (f < 10 && nf > 90) nf = 0;               // stop at the perigee instead of jumping round
        f = Math.round(nf * 2) / 2; syncing = true; fs.set(f); syncing = false;
      } }], { hint: 'גררו את הלוויין לאורך המסלול' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, e = ecc.value, A = Math.min((w - 200) / 2, (h - 60) / 2), B = A * Math.sqrt(1 - e * e), cx = w / 2, cy = h / 2, fx = cx + A * e;
      var M = TWO_PI * f / 100, E = kepE(M, e), nu = nuOfE(E, e), k, Ek, p = [cx + A * Math.cos(E), cy - B * Math.sin(E)];
      if (f >= 100) nu = TWO_PI;
      ctx.clearRect(0, 0, w, h);
      seg(ctx, cx - A, cy, cx + A, cy, C.line, 1);
      ctx.save(); ctx.strokeStyle = C.text; ctx.globalAlpha = 0.85; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(cx, cy, A, B, 0, 0, TWO_PI); ctx.stroke(); ctx.restore();
      for (k = 0; k < 12; k++) { Ek = kepE(TWO_PI * k / 12, e); dot(ctx, cx + A * Math.cos(Ek), cy - B * Math.sin(Ek), 3.2, C.muted); }
      seg(ctx, fx, cy, cx + A, cy, C.d, 2.4); dot(ctx, cx + A, cy, 5, C.d);
      var past = Math.max(0, fx + 58 - (cx + A + 12)); text(ctx, e >= 0.005 ? 'פריגיאה' : w < 430 ? 'ההתחלה' : 'נקודת ההתחלה', cx + A + 12 + past, cy + Math.min(9, past / 2), C.d, LABEL, 'left', true);      /* past: outside the arc of the angle ν */
      /* mean anomaly: a hand that turns at a constant rate */
      var LM = Math.min(A * 0.5, 120);
      seg(ctx, fx, cy, fx + LM * Math.cos(M), cy - LM * Math.sin(M), C.e, 2.2, [6, 5]);
      if (M > 0.02) { ctx.save(); ctx.strokeStyle = C.e; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(fx, cy, 30, 0, -M, true); ctx.stroke(); ctx.restore(); }
      /* true anomaly: the real direction of the satellite */
      seg(ctx, fx, cy, p[0], p[1], C.you, 2.2);
      if (nu > 0.02) { ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(fx, cy, 48, 0, -nu, true); ctx.stroke(); ctx.restore(); }
      earth(ctx, fx, cy, 9, C);
      dot(ctx, p[0], p[1], 6.5, C.you); hand.paint(ctx);
      if (M > 0.3) text(ctx, 'M', fx + 17 * Math.cos(M / 2), cy - 17 * Math.sin(M / 2), C.e, SYM);
      if (nu > 0.3) text(ctx, 'ν', fx + 64 * Math.cos(nu / 2), cy - 64 * Math.sin(nu / 2), C.you, SYM);
      var Md = 360 * f / 100, nd = f >= 100 ? 360 : nu / DEG;
      out.set('עבר <b>' + f.toFixed(1) + '%</b> מזמן המחזור. האנומליה הממוצעת <span class="c-e">M</span> היא <b>' + Md.toFixed(0) + '°</b>: היא גדלה בקצב קבוע, כמו מחוג של שעון. האנומליה האמיתית <span class="c-you">ν</span> היא <b>' + nd.toFixed(0) + '°</b>: זה הכיוון שבו הלוויין נמצא באמת.' +
        (e < 0.005 ? ' במסלול מעגלי שתי הזוויות זהות.' : Math.abs(nd - Md) < 0.6 ? ' ברגע הזה שתיהן שוות.' : nd > Md ? ' הלוויין מקדים את השעון ב-<b>' + (nd - Md).toFixed(0) + '°</b>.' : ' הלוויין מפגר אחרי השעון ב-<b>' + (Md - nd).toFixed(0) + '°</b>.'));
    }
    api.onDraw(draw);
    api.loop(function (dt) { if (run) { f = (f + dt * 10) % 100; syncing = true; fs.set(f); syncing = false; } });
  });

  /* =====================================================================================
     3. All six together: a sandbox. Earth and orbit to scale; the view zooms out for large orbits.
     ===================================================================================== */
  Campus.sim('t4-six', function (host, api) {
    var C = api.colors, cv = api.canvas(0.74), yawDeg = 30, run = false, syncing = false, Mrun = 0;
    var aS = api.slider({ label: 'חצי הציר a', min: 6600, max: 45000, step: 1, value: A_MOL, unit: 'ק"מ', format: function (v) { return fmt(v); } });
    var eS = api.slider({ label: 'אקסצנטריות e', min: 0, max: 0.75, step: 0.01, value: 0.74, digits: 2 });
    var iS = api.slider({ label: 'אינקלינציה i', min: 0, max: 180, step: 0.1, value: I_MOL, unit: '°', digits: 1 });
    var OS = api.slider({ label: 'זווית Ω', min: 0, max: 360, step: 1, value: 30, unit: '°', digits: 0 });
    var wS = api.slider({ label: 'ארגומנט הפריגיאה ω', min: 0, max: 360, step: 1, value: 270, unit: '°', digits: 0 });
    var nS = api.slider({ label: 'אנומליה אמיתית ν', min: 0, max: 360, step: 1, value: 120, unit: '°', digits: 0, onInput: function (v) { if (!syncing) Mrun = mOfNu(v * DEG, eff().e); } });
    var tg = api.toggle({ label: 'הפעילו', value: false, onChange: function (on) { run = on; if (on) Mrun = mOfNu(nS.value * DEG, eff().e); } });
    var out = api.readout();
    api.note('כדור הארץ והמסלול בקנה מידה, והתמונה מתרחקת כשהמסלול גדל. אם הפריגיאה יורדת מתחת ל-200 ק"מ, האקסצנטריות מוגבלת. גררו את התמונה כדי לסובב את המבט.');
    api.onState(function (s) {
      tg.set(false);
      if (s.a != null) aS.set(s.a); if (s.e != null) eS.set(s.e); if (s.i != null) iS.set(s.i);
      if (s.Om != null) OS.set(s.Om); if (s.w != null) wS.set(s.w); if (s.nu != null) nS.set(s.nu);
    });
    (function () {                                        // drag to turn the view
      var x0 = 0, y0 = 0;
      api.drag(cv, { low: true, start: function (x) { x0 = x; y0 = yawDeg; return true; }, move: function (x) { yawDeg = y0 + (x - x0) * 0.5; } });
    })();
    function eff() {                                      // the elements actually drawn: e is capped so that the perigee stays above 200 km
      var a = aS.value, eMax = Math.max(0, 1 - (R_EARTH + 200) / a), e = Math.min(eS.value, eMax);
      return { a: a, e: e, capped: eS.value > eMax + 1e-9 };
    }
    /* Handles: the ascending node (sets Ω), the perigee (sets ω) and the satellite (sets ν), each moved along its own circle. */
    function V6() { var el = eff(), a = el.a / R_EARTH, e = el.e, S = Math.max(a * (1 + e) * 1.12, 2.3); return { a: a, e: e, i: iS.value * DEG, Om: OS.value * DEG, w: wS.value * DEG, nu: nS.value * DEG, view: mkView(cv, yawDeg, 0.42, 2 * S, 2 * S * 0.86, 0) }; }
    function xy(p, v) { var q = api.project(p, v.view); return [q.x, q.y]; }
    var hand = api.grab(cv, [
      { color: C.b, off: function () { return iS.value < 0.5 || iS.value > 179.5; },
        at: function () { var v = V6(); return xy(pos(rOf(v.a, v.e, -v.w), v.i, v.Om, 0), v); },
        set: function (x, y) { var v = V6(); OS.set(Math.round(api.nearest(function (d) { return api.project(pos(rOf(v.a, v.e, -v.w), v.i, d * DEG, 0), v.view); }, 0, 360, 180, x, y)) % 360); } },
      { color: C.d, off: function () { return eff().e < 0.005; },
        at: function () { var v = V6(); return xy(pos(v.a * (1 - v.e), v.i, v.Om, v.w), v); },
        set: function (x, y) { var v = V6(); wS.set(Math.round(api.nearest(function (d) { return api.project(pos(v.a * (1 - v.e), v.i, v.Om, d * DEG), v.view); }, 0, 360, 180, x, y)) % 360); } },
      { color: C.you, start: function () { if (run) tg.set(false); },
        at: function () { var v = V6(); return xy(pos(rOf(v.a, v.e, v.nu), v.i, v.Om, v.w + v.nu), v); },
        set: function (x, y) { var v = V6(); nS.set(Math.round(api.nearest(function (d) { return api.project(pos(rOf(v.a, v.e, d * DEG), v.i, v.Om, v.w + d * DEG), v.view); }, 0, 360, 180, x, y)) % 360); } }
    ], { hint: 'גררו את הצומת, את הפריגיאה או את הלוויין' });
    function draw() {
      var ctx = cv.ctx, el = eff(), a = el.a / R_EARTH, e = el.e, inc = iS.value * DEG, Om = OS.value * DEG, w = wS.value * DEG, nu = nS.value * DEG;
      var ra = a * (1 + e), rp = a * (1 - e), S = Math.max(ra * 1.12, 2.3), view = mkView(cv, yawDeg, 0.42, 2 * S, 2 * S * 0.86, 0);
      var circ = e < 0.005, eq = iS.value < 0.5 || iS.value > 179.5;
      var r1 = Math.max(0.17 * S, 1.22), gap = Math.max(0.045 * S, 0.2), r2 = r1 + gap, r3 = r2 + gap, RD = Math.max(0.8 * S, 1.9);
      var P = pos(rp, inc, Om, w), sat = pos(rOf(a, e, nu), inc, Om, w + nu), rAsc = rOf(a, e, -w), rDesc = rOf(a, e, Math.PI - w);
      var uDeg = norm360(wS.value + nS.value);                               // angle from the ascending node to the satellite
      var lDeg = norm360(Math.atan2(sat[1], sat[0]) / DEG);                  // direction of the satellite from the fixed direction, in the equatorial plane
      var pDeg = norm360(Math.atan2(P[1], P[0]) / DEG);                      // the same for the perigee
      function layer(back) {
        disc3(ctx, api, view, 0, 0, 1, RD, back, C.a + '1c'); line3(ctx, api, view, ringPts(RD, 0, 0, 90), back, C.a + '77', 1.2);
        arrow3(ctx, api, view, [1, 0, 0], [RD * 0.97, 0, 0], back, C.text, 2);
        if (!eq) {
          line3(ctx, api, view, linePts(pos(rDesc, inc, Om, Math.PI), pos(rAsc, inc, Om, 0), 50), back, C.b, 1.8, [6, 5]);
          if (OS.value > 1) line3(ctx, api, view, arcPts(r1, 0, Om, 70), back, C.b, 3);
        }
        if (!circ) {
          line3(ctx, api, view, linePts([0, 0, 0], P, 24), back, C.d, 2.2);
          if (wS.value > 1 && !eq) line3(ctx, api, view, planeArc(r2, inc, Om, 0, w, 80), back, C.d, 3);
        }
        line3(ctx, api, view, linePts([0, 0, 0], sat, 24), back, C.you + 'aa', 1.6);
        if (!circ) { if (nS.value > 1) line3(ctx, api, view, planeArc(r3, inc, Om, w, w + nu, 80), back, C.you, 3); }
        else if (!eq) { if (uDeg > 1) line3(ctx, api, view, planeArc(r3, inc, Om, 0, uDeg * DEG, 80), back, C.you, 3); }
        else if (lDeg > 1) line3(ctx, api, view, arcPts(r3, 0, lDeg * DEG, 80), back, C.you, 3);
        line3(ctx, api, view, orbPts(a, e, inc, Om, w, 240), back, back ? C.text + '88' : C.text, back ? 1.8 : 2.6);
        if (!eq) dot3(ctx, api, view, pos(rAsc, inc, Om, 0), back, 5.5, C.b);
        if (!circ) { dot3(ctx, api, view, P, back, 5.5, C.d); dot3(ctx, api, view, pos(ra, inc, Om, w + Math.PI), back, 5, C.e); }
        dot3(ctx, api, view, sat, back, 6.5, C.you);
      }
      ctx.clearRect(0, 0, cv.w, cv.h);
      layer(true); earth3(ctx, api, view, C, 1, null); layer(false);
      var st = api.project([RD * 0.97, 0, 0], view); star(ctx, st.x, st.y, 9, C.text);
      hand.paint(ctx);
      var seen = [];      /* the letters of the three angles, where two of the arcs meet: the later one steps aside */
      if (!eq && OS.value > 25) tag(ctx, api, view, [r1 * Math.cos(Om / 2), r1 * Math.sin(Om / 2), 0], 'Ω', C.b, SYM, 11, false, 0, seen);
      if (!circ && !eq && wS.value > 25) tag(ctx, api, view, pos(r2, inc, Om, w / 2), 'ω', C.d, SYM, 11, false, 0, seen);
      if (!circ && nS.value > 25) tag(ctx, api, view, pos(r3, inc, Om, w + nu / 2), 'ν', C.you, SYM, 11, false, 0, seen);
      var T = TWO_PI * Math.sqrt(Math.pow(el.a, 3) / MU);
      out.set('<b>צורה:</b> <span class="c-a">a</span> של <b>' + fmt(el.a) + ' ק"מ</b> ואקסצנטריות <b>' + e.toFixed(2) + '</b>' + (el.capped ? ' (הוגבלה)' : '') + ', כלומר גובה בין <b>' + fmt(altOf(el.a * (1 - e))) + '</b> ל-<b>' + fmt(altOf(el.a * (1 + e))) + ' ק"מ</b> והקפה של <b>' + fmtT(T) + '</b>. ' +
        '<b>מישור:</b> <span class="c-c">i</span> של <b>' + iS.value.toFixed(1) + '°</b>' + (eq ? ', מסלול משווני: אין צומת עולה, ו-<span class="c-b">Ω</span> לא מוגדרת. ' : ' ו-<span class="c-b">Ω</span> של <b>' + OS.value.toFixed(0) + '°</b>. ') +
        '<b>כיוון האליפסה:</b> ' + (circ ? 'המסלול מעגלי ואין לו פריגיאה, ולכן <span class="c-d">ω</span> לא מוגדר. ' :
          eq ? 'אין צומת עולה למדוד ממנו, והפריגיאה פונה <b>' + pDeg.toFixed(0) + '°</b> מהכיוון הקבוע. ' : '<span class="c-d">ω</span> של <b>' + wS.value.toFixed(0) + '°</b>. ') +
        '<b>מקום הלוויין:</b> ' + (!circ ? '<span class="c-you">ν</span> של <b>' + nS.value.toFixed(0) + '°</b>.' :
          eq ? '<b>' + lDeg.toFixed(0) + '°</b> מהכיוון הקבוע בשמיים.' : '<b>' + uDeg.toFixed(0) + '°</b> אחרי ה<span class="c-b">צומת העולה</span>: במעגל קובע רק הסכום של ω ו-ν.'));
    }
    api.onDraw(draw);
    api.loop(function (dt) {
      if (!run) return;
      var e = eff().e; Mrun = (Mrun + dt * TWO_PI / 10) % TWO_PI;
      syncing = true; nS.set(Math.round(nuOfE(kepE(Mrun, e), e) / DEG) % 360); syncing = false;
    });
  });

  /* =====================================================================================
     4. State vector: the same information as position and velocity. One point, many orbits.
     ===================================================================================== */
  Campus.sim('t4-state', function (host, api) {
    var C = api.colors, cv = api.canvas(0.66), R0 = R0_STATE, VC = Math.sqrt(MU / R0), KM = 26000;     // KM: half the picture's width in km
    var sS = api.slider({ label: 'גודל המהירות', min: 2, max: 11, step: 0.01, value: Math.round(VC * 100) / 100, unit: 'ק"מ/ש', digits: 2 });
    var gS = api.slider({ label: 'כיוון המהירות', min: -75, max: 75, step: 1, value: 0, unit: '°', digits: 0 });
    api.button('מהירות מעגלית', function () { sS.set(Math.round(VC * 100) / 100); gS.set(0); });
    var out = api.readout();
    api.note('כדור הארץ והמסלול בקנה מידה. הלוויין נמצא 8,000 ק"מ ממרכז כדור הארץ. כיוון 0° הוא אופקי, כלומר מאונך לקו אל כדור הארץ. אפשר לגרור את ראש החץ.');
    api.onState(function (s) { if (s.v != null) sS.set(s.v); if (s.g != null) gS.set(s.g); });
    /* Pixels for each km/s: the arrow grows with the orbit, and the longest one stays in the picture with the ring round its head, straight up and leaning far to the right. */
    function pxv() { return Math.min(Math.max(14, cv.w / 30), (cv.h / 2 - 26) / 11, (cv.w / 2 * (1 - R0 / KM) - 26) / 10.6); }
    var kHold = null;                                     // while the arrow is dragged the scale is frozen, so the arrow does not slip away from the finger
    /* The orbit that follows from the position (R0, 0) and the velocity: eccentricity vector, perigee direction wp, semi-latus rectum p. */
    function orbit() {
      var s = sS.value, ang = gS.value * DEG, vx = s * Math.sin(ang), vy = s * Math.cos(ang);
      var ex = R0 * vy * vy / MU - 1, ey = -R0 * vx * vy / MU, e = Math.sqrt(ex * ex + ey * ey), p = R0 * R0 * vy * vy / MU, open = e >= 0.999;
      return { vx: vx, vy: vy, e: e, wp: Math.atan2(ey, ex), p: p, open: open, a: open ? Infinity : p / (1 - e * e), rp: p / (1 + e), ra: open ? Infinity : p / (1 - e) };
    }
    /* Pixels per km: as large as the default, smaller when a closed orbit would leave the picture, never smaller than a third of the default. */
    function fit(o) {
      var k0 = (cv.w / 2) / KM, mx = R0, my = R_EARTH, i, nu, rr;
      if (o.open) return k0;
      for (i = 0; i < 72; i++) { nu = TWO_PI * i / 72; rr = o.p / (1 + o.e * Math.cos(nu)); mx = Math.max(mx, Math.abs(rr * Math.cos(nu + o.wp))); my = Math.max(my, Math.abs(rr * Math.sin(nu + o.wp))); }
      return Math.max(k0 / 3, Math.min(k0, (cv.w / 2 - 16) / mx, (cv.h / 2 - 12) / my));
    }
    function geo() { var k = kHold || fit(orbit()); return { k: k, ox: cv.w / 2, oy: cv.h / 2, sx: cv.w / 2 + R0 * k, sy: cv.h / 2 }; }
    var hand = api.grab(cv, [{ r: 26, color: C.b,
      at: function () { var g = geo(), s = sS.value * pxv(), a = gS.value * DEG; return [g.sx + s * Math.sin(a), g.sy - s * Math.cos(a)]; },
      start: function () { kHold = geo().k; },
      set: function (x, y) {
        var g = geo(), vx = (x - g.sx) / pxv(), vy = (g.sy - y) / pxv(), s = Math.sqrt(vx * vx + vy * vy), a = Math.atan2(vx, Math.max(vy, 0.01)) / DEG;
        sS.set(Math.max(2, Math.min(11, Math.round(s * 100) / 100))); gS.set(Math.max(-75, Math.min(75, Math.round(a))));
      },
      end: function () { kHold = null; draw(); } }], { hint: 'גררו את ראש החץ' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = orbit(), g = geo(), k = g.k, s = sS.value, PXV = pxv(), vx = o.vx, vy = o.vy;
      var e = o.e, wp = o.wp, p = o.p, open = o.open, a = o.a, rp = o.rp, ra = o.ra, hit = rp < R_EARTH + H_ATM;
      var nuNow = norm360(-wp / DEG), i, n0, n1, q, far = !open && !kHold && k <= (w / 2) / KM / 3 * 1.0001;     // far: the picture cannot zoom out any further, so the apogee is outside it
      function Pt(nuu) { var rr = p / (1 + e * Math.cos(nuu)); return [g.ox + rr * Math.cos(nuu + wp) * k, g.oy - rr * Math.sin(nuu + wp) * k]; }
      ctx.clearRect(0, 0, w, h);
      /* the orbit */
      if (open) { n1 = Math.acos(Math.max(-1, -1 / e)) - 0.04; n0 = -n1; } else { n0 = 0; n1 = TWO_PI; }
      ctx.save(); ctx.strokeStyle = hit ? C.d : C.text; ctx.lineWidth = 2.5; ctx.beginPath();
      for (i = 0; i <= 300; i++) { q = Pt(n0 + (n1 - n0) * i / 300); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }
      ctx.stroke(); ctx.restore();
      earth(ctx, g.ox, g.oy, R_EARTH * k, C);
      /* perigee, and the true anomaly of the satellite right now */
      if (e > 0.004) {
        q = Pt(0); seg(ctx, g.ox, g.oy, q[0], q[1], C.d, 2); dot(ctx, q[0], q[1], 5, C.d);
        if (rp > R_EARTH) text(ctx, 'פריגיאה', q[0] + 16 * Math.cos(wp) + (Math.cos(wp) >= 0 ? 6 : -6), q[1] - 18 * Math.sin(wp), C.d, SMALL, Math.cos(wp) >= 0 ? 'left' : 'right', true);
        /* the angle from the perigee to the satellite, the way the satellite goes round (counter-clockwise here) */
        if (nuNow > 2 && nuNow < 358) { ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(g.ox, g.oy, R_EARTH * k + 12, -wp, 0, true); ctx.stroke(); ctx.restore(); }
      }
      /* position and velocity: the state vector */
      arrow(ctx, g.ox, g.oy, g.sx - 7, g.sy, C.a, 3); text(ctx, 'r', (g.ox + g.sx) / 2, g.sy + 16, C.a, SYM);
      arrow(ctx, g.sx, g.sy, g.sx + vx * PXV, g.sy - vy * PXV, C.b, 3.5); text(ctx, 'v', g.sx + vx * PXV + 33 * vy / s, g.sy - vy * PXV + 33 * vx / s, C.b, SYM);      // beside the head, outside its ring
      ring(ctx, g.sx + vx * PXV, g.sy - vy * PXV, 10, C.b + '88', 1.2);
      dot(ctx, g.sx, g.sy, 6.5, C.you); hand.paint(ctx);
      /* readout */
      var head = 'מיקום <span class="c-a">r</span>: <b>8,000 ק"מ</b> ממרכז כדור הארץ. מהירות <span class="c-b">v</span>: <b>' + s.toFixed(2) + ' ק"מ/ש</b>, בכיוון <b>' + gS.value.toFixed(0) + '°</b> מהאופקי. ';
      if (open) out.set(head + 'במהירות הזאת המסלול פתוח: הלוויין עוזב את כדור הארץ ולא חוזר. מהירות המילוט במרחק הזה היא <b>' + (VC * Math.SQRT2).toFixed(2) + ' ק"מ/ש</b>.');
      else out.set(head + 'מהשניים נקבע המסלול: <span class="c-a">a</span> של <b>' + fmt(a) + ' ק"מ</b>, אקסצנטריות <b>' + e.toFixed(3) + '</b>' +
        (e > 0.004 ? ', והלוויין נמצא <b>' + nuNow.toFixed(0) + '°</b> אחרי ה<span class="c-d">פריגיאה</span>.' : ': מסלול מעגלי.') +
        (hit ? ' הפריגיאה ' + (rp < R_EARTH ? 'מתחת לפני הקרקע' : 'בגובה <b>' + fmt(rp - R_EARTH) + ' ק"מ</b> בלבד') + ': המסלול הזה מסתיים באטמוספרה.' : '') +
        (far ? ' האפוגיאה מחוץ לתמונה, <b>' + fmt(ra) + ' ק"מ</b> ממרכז כדור הארץ.' : ''));
    }
    api.onDraw(draw);
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-argp', function (host, api) {
    var C = api.colors, cv = api.canvas(0.74), t = 0, vt = 0, rot = api.orbit(cv, { min: -109, max: 61 });
    function draw() {
      var ctx = cv.ctx, view = mkView(cv, 35 + 25 * Math.sin(vt * 0.5) + rot.yaw, 0.42 + rot.pitch * DEG, 8.6, 7.2, 0.2), a = 2.3, e = 0.55, inc = 55 * DEG, Om = 20 * DEG, w = 70 * DEG;
      var P = pos(a * (1 - e), inc, Om, w), rAsc = rOf(a, e, -w), rDesc = rOf(a, e, Math.PI - w), nu = nuOfE(kepE(TWO_PI * t / 9, e), e);
      function layer(back) {
        disc3(ctx, api, view, 0, 0, 1, 3, back, C.a + '1c'); line3(ctx, api, view, ringPts(3, 0, 0, 90), back, C.a + '77', 1.2);
        line3(ctx, api, view, linePts(pos(rDesc, inc, Om, Math.PI), pos(rAsc, inc, Om, 0), 40), back, C.b, 1.6, [6, 5]);
        line3(ctx, api, view, linePts([0, 0, 0], P, 20), back, C.d, 2.2);
        line3(ctx, api, view, planeArc(1.45, inc, Om, 0, w, 50), back, C.d, 3);
        line3(ctx, api, view, orbPts(a, e, inc, Om, w, 160), back, back ? C.text + '88' : C.text, back ? 1.6 : 2.3);
        dot3(ctx, api, view, pos(rAsc, inc, Om, 0), back, 5, C.b); dot3(ctx, api, view, P, back, 5, C.d);
        dot3(ctx, api, view, pos(rOf(a, e, nu), inc, Om, w + nu), back, 5, C.you);
      }
      ctx.clearRect(0, 0, cv.w, cv.h);
      layer(true); earth3(ctx, api, view, C, 1, null); layer(false);
      tag(ctx, api, view, pos(1.45, inc, Om, w / 2), 'ω', C.d, SYM, 11);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; if (!rot.touched) vt += dt; draw(); });
  });

  Campus.gloss('g-anomaly', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), t = 0, e = 0.6;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, A = Math.min(w * 0.4, h * 0.44), B = A * Math.sqrt(1 - e * e), cx = w / 2, cy = h / 2, fx = cx + A * e;
      var M = TWO_PI * ((t / 9) % 1), E = kepE(M, e), nu = nuOfE(E, e), p = [cx + A * Math.cos(E), cy - B * Math.sin(E)];
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.strokeStyle = C.muted; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(cx, cy, A, B, 0, 0, TWO_PI); ctx.stroke(); ctx.restore();
      seg(ctx, fx, cy, cx + A, cy, C.d, 2);
      seg(ctx, fx, cy, fx + A * 0.42 * Math.cos(M), cy - A * 0.42 * Math.sin(M), C.e, 2, [5, 4]);
      seg(ctx, fx, cy, p[0], p[1], C.you, 2);
      ctx.save(); ctx.lineWidth = 2.5; ctx.strokeStyle = C.e; ctx.beginPath(); ctx.arc(fx, cy, 16, 0, -M, true); ctx.stroke();
      ctx.strokeStyle = C.you; ctx.beginPath(); ctx.arc(fx, cy, 26, 0, -nu, true); ctx.stroke(); ctx.restore();
      earth(ctx, fx, cy, 6, C); dot(ctx, p[0], p[1], 5, C.you);
      text(ctx, 'ν', 22, 20, C.you, SYM); text(ctx, 'M', 22, 44, C.e, SYM);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
})();
