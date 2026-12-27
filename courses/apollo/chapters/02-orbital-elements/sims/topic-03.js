/* Chapter 2, topic 3: the orbital plane in space (inclination, nodes, RAAN).
   Axes of every 3D scene here: the equator is the xy-plane, north is +z, and +x is the fixed direction in the sky (the vernal equinox).
   Lengths are in Earth radii. */
(function () {
  'use strict';
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var R_EARTH = 6371;            // km, mean radius
  var A_GPS = 26560;             // km, semi-major axis of the GPS orbits
  var I_ISS = 51.6, I_GPS = 55;  // degrees
  var T_SID_H = 86164.0905 / 3600;      // hours, one turn of the Earth relative to the stars
  var T_ISS_H = 92.8 / 60;       // hours, period of a 420 km circular orbit
  var TWO_PI = 2 * Math.PI, DEG = Math.PI / 180;
  var LABEL = '600 14px "Noto Sans Hebrew", sans-serif', SMALL = '500 13px "Noto Sans Hebrew", sans-serif';
  var SYM = 'italic 600 19px "STIX Two Text", "STIX Two Math", serif';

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
  /* The shared parts of a scene, one side at a time. o: { R, RO (orbit radius), RD (radius of the equatorial disc), i, Om (radians), and flags }. */
  function plane3(ctx, api, C, view, o, back) {
    var n, m, nd;
    if (o.eq !== false) { disc3(ctx, api, view, 0, 0, o.R, o.RD, back, C.a + '1c'); line3(ctx, api, view, ringPts(o.RD, 0, 0, 90), back, C.a + '77', 1.2); }
    if (o.fixed) arrow3(ctx, api, view, [o.R, 0, 0], [o.RD * 0.97, 0, 0], back, C.text, 2);
    if (o.disc !== false) disc3(ctx, api, view, o.i, o.Om, o.R, o.RO, back, C.c + '22');
    if (o.nodes) {
      nd = [Math.cos(o.Om), Math.sin(o.Om), 0];
      line3(ctx, api, view, linePts([-o.RO * nd[0], -o.RO * nd[1], 0], [o.RO * nd[0], o.RO * nd[1], 0], 40), back, C.b, 1.8, [6, 5]);
    }
    if (o.omArc && o.Om > 0.01) line3(ctx, api, view, arcPts(o.ra, 0, o.Om, 60), back, C.b, 3);
    line3(ctx, api, view, ringPts(o.RO, o.i, o.Om, 120), back, back ? (o.ringBack || C.text + '88') : (o.ring || C.text), back ? 1.8 : 2.6);
    if (o.normal) {
      n = [Math.sin(o.i) * Math.sin(o.Om), -Math.sin(o.i) * Math.cos(o.Om), Math.cos(o.i)]; m = [Math.sin(o.Om), -Math.cos(o.Om), 0];
      arrow3(ctx, api, view, [0, 0, o.R], [0, 0, o.L], back, C.a, 2.5);
      arrow3(ctx, api, view, [n[0] * o.R, n[1] * o.R, n[2] * o.R], [n[0] * o.L, n[1] * o.L, n[2] * o.L], back, C.c, 3);
      if (o.i > 0.03) {
        var pts = [], k, t, ra = o.L * 0.62;
        for (k = 0; k <= 40; k++) { t = o.i * k / 40; pts.push([ra * Math.sin(t) * m[0], ra * Math.sin(t) * m[1], ra * Math.cos(t)]); }
        line3(ctx, api, view, pts, back, C.c, 2);
      }
    }
    if (o.nodes) { if (o.desc !== false) dot3(ctx, api, view, pos(o.RO, o.i, o.Om, Math.PI), back, 5, C.b, true); dot3(ctx, api, view, pos(o.RO, o.i, o.Om, 0), back, 6, C.b); }
    if (o.sat != null) dot3(ctx, api, view, pos(o.RO, o.i, o.Om, o.sat), back, 6, C.you);
  }
  /* Labels, always on top. */
  function labels3(ctx, api, C, view, o) {
    var q, n, m, t;
    if (o.normal) {
      n = [Math.sin(o.i) * Math.sin(o.Om), -Math.sin(o.i) * Math.cos(o.Om), Math.cos(o.i)]; m = [Math.sin(o.Om), -Math.cos(o.Om), 0];
      q = api.project([n[0] * o.L, n[1] * o.L, n[2] * o.L], view); q = [q.x + 14, q.y + (n[2] < 0 ? 12 : -2)]; text(ctx, 'h', q[0], q[1], C.c, SYM);
      t = [[q[0] - 7, q[1] - 10, q[0] + 7, q[1] + 10]]; q = api.project([0, 0, o.L], view);
      q = window.ApolloKit.spot(ctx, 'צפון', LABEL, t, [[q.x - 26, q.y + 4], [q.x + 26, q.y + 4]]); text(ctx, 'צפון', q[0], q[1], C.a, LABEL, 'center', true);      // on the other side of its axis when h stands there
      if (o.i > 0.2) { t = o.i / 2; q = api.project([o.L * 0.74 * Math.sin(t) * m[0], o.L * 0.74 * Math.sin(t) * m[1], o.L * 0.74 * Math.cos(t)], view); text(ctx, 'i', q.x, q.y, C.c, SYM); }
    }
    if (o.omArc && o.Om > 0.25) { m = api.project([(o.ra + 0.2) * Math.cos(o.Om / 2), (o.ra + 0.2) * Math.sin(o.Om / 2), 0], view); text(ctx, 'Ω', m.x, m.y, C.b, SYM); }
    if (o.fixed) {                                                                       // its name stands under the star, and where Ω is there, over it
      q = api.project([o.RD * 0.97, 0, 0], view); star(ctx, q.x, q.y, 9, C.text); t = Math.max(42, Math.min(2 * view.cx - 42, q.x));
      if (o.fixedLabel !== false) text(ctx, 'נקודת האביב', t, q.y + (o.omArc && o.Om > 0.25 && Math.abs(m.x - t) < 48 && Math.abs(m.y - q.y - 20) < 19 ? -20 : 20), C.text, SMALL, 'center', true);
    }
    if (o.nodes && o.nodeLabel !== false) {                                              // pushed outward from the Earth, and dropped when it would sit on the star
      q = api.project(pos(o.RO, o.i, o.Om, 0), view); var c = api.project([0, 0, 0], view), dx = q.x - c.x, dy = q.y - c.y, len = Math.sqrt(dx * dx + dy * dy) || 1;
      var lx = q.x + dx / len * 40, ly = q.y + dy / len * 20, st = api.project([o.RD * 0.97, 0, 0], view);
      if (!o.fixed || Math.abs(lx - st.x) > 70 || Math.abs(ly - st.y) > 34) { o.at = [lx, ly]; text(ctx, 'צומת עולה', lx, ly, C.b, SMALL, 'center', true); }
    }
  }

  /* =====================================================================================
     1. Inclination: the angle between the orbital plane and the equatorial plane.
     ===================================================================================== */
  Campus.sim('t3-incl', function (host, api) {
    var C = api.colors, cv = api.canvas(0.66), tAnim = 0;
    var inc = api.slider({ label: 'אינקלינציה', min: 0, max: 180, step: 0.1, value: I_ISS, unit: '°', digits: 1 });
    var yaw = api.slider({ label: 'סיבוב המבט', min: -180, max: 180, step: 1, value: 40, unit: '°', digits: 0 });
    var out = api.readout(), say = quiet(out);
    api.note('לא בקנה מידה: המסלול מצויר רחוק מכדור הארץ, כדי שיהיה קל לראות את המישור. גם קצב הסיבוב של כדור הארץ אינו בקנה מידה. אפשר לגרור את התמונה כדי לסובב את המבט.');
    api.onState(function (s) { if (s.i != null) inc.set(s.i); if (s.yaw != null) yaw.set(s.yaw); });
    spin(api, cv, yaw);
    function vw() { return mkView(cv, yaw.value, 0.42, 5.1, 4.75, 0); }
    var hand = api.grab(cv, [{ color: C.c, at: function () { var q = api.project(pos(1.9, inc.value * DEG, 0, Math.PI / 2), vw()); return [q.x, q.y]; },
      set: function (x, y) { var v = vw(); inc.set(Math.round(api.nearest(function (d) { return api.project(pos(1.9, d * DEG, 0, Math.PI / 2), v); }, 0, 180, 180, x, y) * 2) / 2); } }],
      { hint: 'גררו את הנקודה הצפונית של המסלול כדי להטות אותו' });
    function draw() {
      var ctx = cv.ctx, deg = inc.value, view = mkView(cv, yaw.value, 0.42, 5.1, 4.75, 0);
      var o = { R: 1, RO: 1.9, RD: 2.35, L: 2.2, i: deg * DEG, Om: 0, normal: true, sat: TWO_PI * tAnim / 8 };
      var latMax = deg <= 90 ? deg : 180 - deg, k, lam, pts, lf, q;
      ctx.clearRect(0, 0, cv.w, cv.h);
      plane3(ctx, api, C, view, o, true);
      earth3(ctx, api, view, C, 1, TWO_PI * tAnim / 48);
      if (latMax > 1 && latMax < 89.5) [1, -1].forEach(function (sg) {                  // the highest latitudes the plane reaches
        pts = []; for (k = 0; k <= 72; k++) { lam = TWO_PI * k / 72; pts.push([Math.cos(latMax * DEG) * Math.cos(lam), Math.cos(latMax * DEG) * Math.sin(lam), sg * Math.sin(latMax * DEG)]); }
        line3(ctx, api, view, pts, false, C.you + 'cc', 1.4, [3, 4]);
      });
      lf = Math.atan2(-Math.cos(view.yaw), -Math.sin(view.yaw));                        // the longitude that faces the viewer
      line3(ctx, api, view, arcPts(1.2, lf - 0.5, lf + 0.5, 20), false, C.a, 2.5);
      q = [api.project([1.2 * Math.cos(lf + 0.5), 1.2 * Math.sin(lf + 0.5), 0], view), api.project([1.2 * Math.cos(lf + 0.62), 1.2 * Math.sin(lf + 0.62), 0], view)];
      arrow(ctx, q[0].x, q[0].y, q[1].x, q[1].y, C.a, 2.5);                             // direction of the Earth's rotation: eastward
      plane3(ctx, api, C, view, o, false);
      labels3(ctx, api, C, view, o); hand.paint(ctx, C.c);
      var head = 'אינקלינציה <span class="c-c">i</span> של <b>' + deg.toFixed(1) + '°</b>: ';
      if (deg < 0.05) say(head + 'מסלול משווני. מישור המסלול מתלכד עם מישור המשווה, והלוויין נע עם כיוון הסיבוב של כדור הארץ.');
      else if (deg > 179.95) say(head + 'מסלול משווני רטרוגרדי. המישור הוא שוב מישור המשווה, אבל הלוויין נע נגד כיוון הסיבוב של כדור הארץ, והנורמל <span class="c-c">h</span> פונה דרומה.');
      else if (Math.abs(deg - 90) < 0.05) say(head + 'מסלול קוטבי. המישור מאונך למשווה, והלוויין עובר מעל שני הקטבים.');
      else if (deg < 90) say(head + 'מסלול פרוגרדי, עם כיוון הסיבוב של כדור הארץ. המישור מגיע עד קו רוחב <b>' + latMax.toFixed(1) + '°</b> צפון ודרום, ולא מעבר לו.');
      else say(head + 'מסלול רטרוגרדי, נגד כיוון הסיבוב של כדור הארץ. המישור מגיע עד קו רוחב <b>' + latMax.toFixed(1) + '°</b> צפון ודרום.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { tAnim += dt; draw(); });
  });

  /* =====================================================================================
     2. Same inclination, many planes: the ascending node and the angle Omega.
     ===================================================================================== */
  Campus.sim('t3-raan', function (host, api) {
    var C = api.colors, cv = api.canvas(0.66), tAnim = 0, ghosts = false;
    var om = api.slider({ label: 'זווית Ω', min: 0, max: 360, step: 1, value: 40, unit: '°', digits: 0 });
    var yaw = api.slider({ label: 'סיבוב המבט', min: -180, max: 180, step: 1, value: 20, unit: '°', digits: 0 });
    var tg = api.toggle({ label: 'מישורים נוספים', value: false, onChange: function (on) { ghosts = on; } });
    var out = api.readout(), say = quiet(out);
    api.note('לא בקנה מידה. האינקלינציה קבועה כאן, 51.6°, כמו של תחנת החלל. הקו המקווקו הוא קו הצמתים. אפשר לגרור את התמונה כדי לסובב את המבט.');
    api.onState(function (s) { if (s.Om != null) om.set(s.Om); if (s.yaw != null) yaw.set(s.yaw); if (s.ghosts != null) tg.set(s.ghosts); });
    spin(api, cv, yaw);
    function vw() { return mkView(cv, yaw.value, 0.5, 5.6, 4.5, 0.1); }
    var hand = api.grab(cv, [{ color: C.b, at: function () { var q = api.project(pos(1.9, I_ISS * DEG, om.value * DEG, 0), vw()); return [q.x, q.y]; },
      set: function (x, y) { var v = vw(); om.set(Math.round(api.nearest(function (d) { return api.project(pos(1.9, I_ISS * DEG, d * DEG, 0), v); }, 0, 360, 180, x, y)) % 360); } }],
      { hint: 'גררו את הצומת העולה סביב המשווה' });
    function draw() {
      var ctx = cv.ctx, view = mkView(cv, yaw.value, 0.5, 5.6, 4.5, 0.1), Om = om.value * DEG;
      var o = { R: 1, RO: 1.9, RD: 2.6, ra: 1.42, i: I_ISS * DEG, Om: Om, nodes: true, fixed: true, omArc: true, sat: TWO_PI * tAnim / 8 };
      function layer(back) {
        if (ghosts) [90, 180, 270].forEach(function (g) {
          line3(ctx, api, view, ringPts(o.RO, o.i, Om + g * DEG, 100), back, C.muted + (back ? '66' : 'cc'), 1.4);
          dot3(ctx, api, view, pos(o.RO, o.i, Om + g * DEG, 0), back, 4, C.b + 'aa');
        });
        plane3(ctx, api, C, view, o, back);
        arrow3(ctx, api, view, pos(o.RO, o.i, Om, 0.02), pos(o.RO, o.i, Om, 0.42), back, C.you, 2.5);     // at the ascending node the satellite heads north
      }
      ctx.clearRect(0, 0, cv.w, cv.h);
      layer(true); earth3(ctx, api, view, C, 1, null); layer(false);
      labels3(ctx, api, C, view, o); hand.paint(ctx, C.b);
      say('ה<span class="c-b">צומת העולה</span> נמצא <b>' + om.value.toFixed(0) + '°</b> מזרחה מנקודת האביב, הכיוון הקבוע בשמיים. זו הזווית <span class="c-b">Ω</span>. האינקלינציה נשארה <b>51.6°</b>. מה שמשתנה הוא הכיוון שאליו המישור פונה במרחב.' +
        (ghosts ? ' המסלולים האפורים: אותה אינקלינציה בדיוק, עם <span class="c-b">Ω</span> גדולה ב-<b>90°</b>, ב-<b>180°</b> וב-<b>270°</b>.' : ''));
    }
    api.onDraw(draw);
    api.loop(function (dt) { tAnim += dt; draw(); });
  });

  /* =====================================================================================
     3. The GPS constellation: six planes with the same inclination, 60 degrees apart in Omega. To scale.
     ===================================================================================== */
  Campus.sim('t3-planes', function (host, api) {
    var C = api.colors, cv = api.canvas(0.78), tAnim = 0, run = true, RO = A_GPS / R_EARTH;
    var np = api.slider({ label: 'מספר מישורים', min: 1, max: 6, step: 1, value: 1, digits: 0 });
    var yaw = api.slider({ label: 'סיבוב המבט', min: -180, max: 180, step: 1, value: 25, unit: '°', digits: 0 });
    api.toggle({ label: 'תנועה', value: true, onChange: function (on) { run = on; } });
    var out = api.readout(), say = quiet(out);
    api.note('כדור הארץ והמסלולים בקנה מידה: חצי ציר ראשי של 26,560 ק"מ. המרווחים בין הלוויינים בתוך כל מישור פושטו למרווחים שווים. אפשר לגרור את התמונה כדי לסובב את המבט.');
    api.onState(function (s) { if (s.n != null) np.set(s.n); if (s.yaw != null) yaw.set(s.yaw); });
    spin(api, cv, yaw);
    function draw() {
      var ctx = cv.ctx, view = mkView(cv, yaw.value, 0.5, 9.9, 8.8, 0), n = np.value, k, list = [];
      function layer(back) {
        var j, o;
        for (k = 0; k < n; k++) {
          o = { R: 1, RO: RO, RD: RO * 1.12, i: I_GPS * DEG, Om: k * 60 * DEG, eq: k === 0, fixed: k === 0, disc: false, nodes: true, nodeLabel: false, desc: false };
          plane3(ctx, api, C, view, o, back);
          for (j = 0; j < 4; j++) dot3(ctx, api, view, pos(RO, o.i, o.Om, TWO_PI * (tAnim / 24 + j / 4) + k * 0.35), back, 5, C.you);
        }
      }
      ctx.clearRect(0, 0, cv.w, cv.h);
      layer(true); earth3(ctx, api, view, C, 1, null); layer(false);
      labels3(ctx, api, C, view, { R: 1, RO: RO, RD: RO * 1.12, i: I_GPS * DEG, Om: 0, fixed: true });
      for (k = 0; k < n; k++) list.push('<b>' + (k * 60) + '°</b>');
      say((n === 1 ? 'מישור אחד' : '<b>' + n + '</b> מישורים') + ', באינקלינציה של <b>55°</b>.' + (n > 1 ? ' ההבדל היחיד ביניהם הוא <span class="c-b">Ω</span>: ' + list.join(', ') + '.' : '') +
        ' בכל מישור 4 לוויינים, ובסך הכול <b>' + (4 * n) + '</b>.' + (n === 6 ? ' זה המבנה הבסיסי של מערכת ה-GPS: 24 לוויינים בשישה מישורים.' : ''));
    }
    api.onDraw(draw);
    api.loop(function (dt) { if (run) { tAnim += dt; draw(); } });
  });

  /* =====================================================================================
     4. Why Omega is measured from a fixed direction: the Earth turns, the plane does not.
     ===================================================================================== */
  Campus.sim('t3-inertial', function (host, api) {
    var C = api.colors, cv = api.canvas(0.7), RATE = 360 / T_SID_H, OM = 40, tNow = 0, run = false, syncing = false;
    var ts = api.slider({ label: 'שעות שעברו', min: 0, max: 24, step: 0.1, value: 0, unit: 'שעות', digits: 1, onInput: function (v) { if (!syncing) tNow = v; } });
    var tg = api.toggle({ label: 'הפעילו', value: false, onChange: function (on) { run = on; } });
    var out = api.readout();
    api.note('לא בקנה מידה. ברגע ההתחלה קו גריניץ\' פונה אל נקודת האביב. מישור המסלול מוצג כאן כקבוע לגמרי; בפועל הוא נסחף לאט, כמה מעלות ביום, ועל כך בפרק 5.');
    api.onState(function (s) { if (s.t != null) { tg.set(false); ts.set(s.t); } });
    function gw(th) { return api.project([Math.cos(th * DEG) * 2.1, Math.sin(th * DEG) * 2.1, 0], mkView(cv, -12, 0.95, 5.5, 4.7, 0)); }
    var hand = api.grab(cv, [{ color: C.d, at: function () { var q = gw((RATE * tNow) % 360); return [q.x, q.y]; }, start: function () { if (run) tg.set(false); },
      set: function (x, y) {
        var th = api.nearest(gw, 0, 360, 180, x, y), base = Math.floor(RATE * tNow / 360) * 360, t = (base + th) / RATE;
        if (t - tNow > 12) t -= 360 / RATE; if (tNow - t > 12) t += 360 / RATE;          // keep turning the same way past midnight
        tNow = Math.max(0, Math.min(24, t)); syncing = true; ts.set(tNow); syncing = false;
      } }], { hint: 'גררו את קו גריניץ\' כדי לסובב את כדור הארץ' });
    function draw() {
      var ctx = cv.ctx, view = mkView(cv, -12, 0.95, 5.5, 4.7, 0), th = (RATE * tNow) % 360, gap = ((OM - th) % 360 + 360) % 360, q;
      var o = { R: 1, RO: 1.75, RD: 2.5, ra: 1.32, i: I_ISS * DEG, Om: OM * DEG, nodes: true, fixed: true, omArc: true, disc: false, sat: TWO_PI * tNow / T_ISS_H };
      var g0 = [Math.cos(th * DEG), Math.sin(th * DEG), 0];
      function layer(back) {
        plane3(ctx, api, C, view, o, back);
        line3(ctx, api, view, linePts([g0[0], g0[1], 0], [g0[0] * 2.3, g0[1] * 2.3, 0], 20), back, C.d, 2.4);          // the direction of the Greenwich meridian
        if (gap > 1) line3(ctx, api, view, arcPts(2.1, th * DEG, (th + gap) * DEG, 80), back, C.d, 2.5);              // from Greenwich eastward to the ascending node
      }
      ctx.clearRect(0, 0, cv.w, cv.h);
      layer(true); earth3(ctx, api, view, C, 1, th * DEG, true); layer(false);
      labels3(ctx, api, C, view, o);
      q = api.project([g0[0] * 2.45, g0[1] * 2.45, 0], view); text(ctx, 'גריניץ\'', q.x, q.y + (o.at && Math.abs(o.at[0] - q.x) < 56 && Math.abs(o.at[1] - q.y + 18) < 16 ? 18 : -18), C.d, SMALL, 'center', true);      /* above its line, or under it when the name of the node is there */
      hand.paint(ctx, C.d);
      out.set('עברו <b>' + tNow.toFixed(1) + ' שעות</b>, וכדור הארץ הסתובב <b>' + fmt(RATE * tNow, 0) + '°</b>. הזווית <span class="c-b">Ω</span>, מנקודת האביב אל הצומת העולה, נשארה <b>' + OM + '°</b>. הזווית מ<span class="c-d">קו גריניץ\'</span> אל הצומת העולה היא עכשיו <b>' + fmt(gap, 0) + '°</b>, והיא משתנה כל הזמן.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { if (run) { tNow = (tNow + dt * 1.5) % 24; syncing = true; ts.set(tNow); syncing = false; } });
  });

  /* =====================================================================================
     Glossary visuals: the same scene, slowly turning.
     ===================================================================================== */
  function gloss3(flags) {
    return function (host, api) {
      var C = api.colors, cv = api.canvas(0.74), t = 0, vt = 0, rot = api.orbit(cv, { min: -111, max: 59 });
      function draw() {
        var ctx = cv.ctx, view = mkView(cv, 30 + 25 * Math.sin(vt * 0.5) + rot.yaw, 0.45 + rot.pitch * DEG, 5.9, 4.9, 0.25), k;
        var o = { R: 1, RO: 1.9, RD: 2.5, L: 2.5, ra: 1.42, i: I_ISS * DEG, Om: 50 * DEG, sat: TWO_PI * t / 8, fixedLabel: false, nodeLabel: false };
        for (k in flags) o[k] = flags[k];
        ctx.clearRect(0, 0, cv.w, cv.h);
        plane3(ctx, api, C, view, o, true); earth3(ctx, api, view, C, 1, null); plane3(ctx, api, C, view, o, false);
        labels3(ctx, api, C, view, o);
      }
      api.onDraw(draw);
      api.loop(function (dt) { t += dt; if (!rot.touched) vt += dt; draw(); });
    };
  }
  Campus.gloss('g-incl', gloss3({ normal: true }));
  Campus.gloss('g-node', gloss3({ nodes: true }));
  Campus.gloss('g-raan', gloss3({ nodes: true, fixed: true, omArc: true, disc: false }));
})();
