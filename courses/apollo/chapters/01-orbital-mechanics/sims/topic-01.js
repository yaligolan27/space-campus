/* Chapter 1, topic 1: physical quantities, vectors and kinematics. */
(function () {
  'use strict';
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var MU = 398600.4418;          // km^3/s^2, Earth's gravitational parameter GM
  var R_EARTH = 6371;            // km, mean radius
  var H_ISS = 420;               // km, typical ISS altitude
  var R_ISS = R_EARTH + H_ISS;   // km
  var V_ISS = Math.sqrt(MU / R_ISS);            // km/s, about 7.66
  var T_ISS = 2 * Math.PI * R_ISS / V_ISS;      // s, about 5,570 (92.8 min)
  var LABEL = '600 14px "Noto Sans Hebrew", sans-serif', NUM = '700 17px "Handjet", monospace', SYM = 'italic 600 19px "STIX Two Text", "STIX Two Math", serif';   // same strings as api.fonts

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
  function fmt(n, d) { return Campus.number(n, d); }

  /* =====================================================================================
     1. Scalar or vector: is a distance enough to find the station?
     ===================================================================================== */
  Campus.sim('t1-find', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), withDir = false;
    var dist = api.slider({ label: 'מרחק', min: 100, max: 800, step: 10, value: 400, unit: 'ק"מ', digits: 0 });
    var az = api.slider({ label: 'כיוון מהצפון', min: 0, max: 359, step: 1, value: 60, unit: '°', digits: 0 });
    var tg = api.toggle({ label: 'הוסיפו כיוון', value: false, onChange: function (v) { withDir = v; } });
    var out = api.readout();
    api.note('מבט מלמעלה על מפה שטוחה. טבעות הרקע במרווחים של 200 ק"מ.');
    api.onState(function (s) { if (s.d != null) dist.set(s.d); if (s.az != null) az.set(s.az); if (s.dir != null) tg.set(s.dir); });
    function geo() { var k = (Math.min(cv.w, cv.h) / 2 - 22) / 800, r = dist.value * k, a = az.value * Math.PI / 180; return { cx: cv.w / 2, cy: cv.h / 2, k: k, r: r, px: cv.w / 2 + r * Math.sin(a), py: cv.h / 2 - r * Math.cos(a) }; }
    function moveTo(x, y, withAz) {
      var g = geo(), dx = x - g.cx, dy = g.cy - y;
      dist.set(Math.max(100, Math.min(800, Math.round(Math.hypot(dx, dy) / g.k / 10) * 10)));
      if (withAz) az.set(Math.round((Math.atan2(dx, dy) * 180 / Math.PI + 360) % 360) % 360);
    }
    var hand = api.grab(cv, [
      { at: function () { var g = geo(); return withDir ? [g.px, g.py] : null; }, set: function (x, y) { moveTo(x, y, true); } },
      { at: function () { var g = geo(); return withDir ? null : [g.cx + g.r * 0.7071, g.cy - g.r * 0.7071]; }, hit: function (x, y) { var g = geo(); return Math.abs(Math.hypot(x - g.cx, y - g.cy) - g.r); }, set: function (x, y) { moveTo(x, y, false); } }
    ], { hint: 'גררו את הטבעת או את התחנה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, k = (Math.min(w, h) / 2 - 22) / 800, i;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = C.line; ctx.lineWidth = 1;
      for (i = 200; i <= 800; i += 200) { ctx.beginPath(); ctx.arc(cx, cy, i * k, 0, 7); ctx.stroke(); }
      text(ctx, 'צפון', cx, cy - 800 * k - 10, C.muted, LABEL, 'center', true);
      var r = dist.value * k, a = az.value * Math.PI / 180, px = cx + r * Math.sin(a), py = cy - r * Math.cos(a);
      if (withDir) {
        arrow(ctx, cx, cy, px, py, C.a, 3.5);
        dot(ctx, px, py, 6, C.b);
        ctx.strokeStyle = C.muted; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - Math.min(r, 70)); ctx.stroke(); ctx.setLineDash([]);
        ctx.beginPath(); ctx.strokeStyle = C.muted; ctx.arc(cx, cy, 26, -Math.PI / 2, -Math.PI / 2 + a); ctx.stroke();
        out.set('מרחק <b>' + fmt(dist.value) + ' ק"מ</b> בכיוון <b>' + fmt(az.value) + '°</b>: נשארה נקודה אחת ויחידה. גודל וכיוון יחד הם וקטור.');
      } else {
        ctx.strokeStyle = C.a; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
        for (i = 0; i < 12; i++) dot(ctx, cx + r * Math.sin(i * Math.PI / 6 + 0.26), cy - r * Math.cos(i * Math.PI / 6 + 0.26), 4, C.b + '99');
        out.set('ידוע רק המרחק: <b>' + fmt(dist.value) + ' ק"מ</b>. התחנה יכולה להיות בכל נקודה על הטבעת הכחולה. מספר אחד הוא סקלר, והוא לא מספיק.');
      }
      dot(ctx, cx, cy, 7, C.you); text(ctx, 'אתם', cx, cy + 18, C.you, LABEL, 'center', true);
      hand.paint(ctx);
    });
  });

  /* =====================================================================================
     2. Adding and subtracting vectors (plane and wind). Drag the arrow heads.
     ===================================================================================== */
  Campus.sim('t1-vec-add', function (host, api) {
    var C = api.colors, cv = api.canvas(0.72), a = [0, 800], b = [300, 0], sub = false;
    var tg = api.toggle({ label: 'חיסור: a − b', value: false, onChange: function (v) { sub = v; } });
    api.button('מטוס ורוח צד', function () { a = [0, 800]; b = [300, 0]; });
    var out = api.readout();
    api.note('כל משבצת היא 100 קמ"ש. אפשר לגרור את ראשי החצים הכחול והכתום.');
    api.onState(function (s) { if (s.a) a = s.a.slice(); if (s.b) b = s.b.slice(); if (s.sub != null) tg.set(s.sub); });
    api.keeps(function () { return [a, b]; }, function (v) { a = v[0]; b = v[1]; });
    function geom() { var k = cv.h / 1500; return { k: k, ox: cv.w / 2, oy: cv.h * 0.86 }; }
    function toPx(v, g) { return [g.ox + v[0] * g.k, g.oy - v[1] * g.k]; }
    function put(v, x, y) { var g = geom(); v[0] = Math.max(-900, Math.min(900, Math.round((x - g.ox) / g.k / 10) * 10)); v[1] = Math.max(-150, Math.min(1200, Math.round((g.oy - y) / g.k / 10) * 10)); }
    var hand = api.grab(cv, [
      { r: 22, at: function () { return toPx(a, geom()); }, set: function (x, y) { put(a, x, y); }, color: C.a },
      { r: 22, at: function () { return toPx(b, geom()); }, set: function (x, y) { put(b, x, y); }, color: C.b }
    ], { hint: 'גררו את ראשי החצים' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = geom(), i, x, y;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.globalAlpha = 0.55;
      for (i = -12; i <= 12; i++) { x = g.ox + i * 100 * g.k; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (i = -2; i <= 14; i++) { y = g.oy - i * 100 * g.k; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      ctx.globalAlpha = 1;
      var bb = sub ? [-b[0], -b[1]] : b, c = [a[0] + bb[0], a[1] + bb[1]];
      var o = [g.ox, g.oy], pa = toPx(a, g), pb = toPx(b, g), pc = toPx(c, g);
      arrow(ctx, pa[0], pa[1], pc[0], pc[1], C.b, 2.5, [6, 5]);                 // b (or -b) moved to the head of a
      arrow(ctx, o[0], o[1], pb[0], pb[1], C.b, 3.5);
      arrow(ctx, o[0], o[1], pa[0], pa[1], C.a, 3.5);
      arrow(ctx, o[0], o[1], pc[0], pc[1], C.c, 4.5);
      dot(ctx, pa[0], pa[1], 5, C.a); dot(ctx, pb[0], pb[1], 5, C.b);
      /* every arrow has its name beside its middle, on the side that the triangle does not take; when the three lie on one line the sum is named on one side of it and the two on the other */
      function name(s, p, q, third, turn, color) {
        var dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); if (l < 8) return;
        var nx = -dy / l, ny = dx / l, side = (third[0] - p[0]) * nx + (third[1] - p[1]) * ny; side = Math.abs(side) > 10 ? (side > 0 ? -1 : 1) : turn;
        text(ctx, s, (p[0] + q[0]) / 2 + nx * side * (14 + s.length * 3 * Math.abs(nx)), (p[1] + q[1]) / 2 + ny * side * 16, color, SYM);
      }
      var on = a[0] * b[0] + a[1] * b[1] < 0 ? -1 : 1;                           // b points back along a: its own side turns with it
      name('a', o, pa, pc, 1, C.a); name('b', o, pb, pa, on, C.b); name(sub ? '−b' : 'b', pa, pc, o, sub ? -on : on, C.b + 'cc');
      name(sub ? 'a − b' : 'a + b', o, pc, pa, a[0] * c[0] + a[1] * c[1] < 0 ? 1 : -1, C.c);
      hand.paint(ctx);
      var la = Math.hypot(a[0], a[1]), lb = Math.hypot(b[0], b[1]), lc = Math.hypot(c[0], c[1]);
      var ang = lc > 0 ? Math.atan2(c[0], c[1]) * 180 / Math.PI : 0;
      out.set('גודל <span class="c-a">a</span>: <b>' + fmt(la) + '</b> · גודל <span class="c-b">b</span>: <b>' + fmt(lb) + '</b> · גודל <span class="c-c">' + (sub ? 'a − b' : 'a + b') + '</span>: <b>' + fmt(lc) + ' קמ"ש</b>, בכיוון <b>' + fmt(Math.abs(ang)) + '°</b> ' + (Math.abs(ang) < 0.5 ? 'בדיוק צפונה' : ang > 0 ? 'מזרחה מהצפון' : 'מערבה מהצפון') +
        '. ' + (Math.abs(lc - (sub ? Math.abs(la - lb) : la + lb)) < 1 ? 'כאן הגדלים פשוט ' + (sub ? 'מתחסרים' : 'מתחברים') + ', כי החצים על אותו קו.' : 'שימו לב: זה לא ' + fmt(sub ? Math.abs(la - lb) : la + lb) + '.'));
    });
  });

  /* =====================================================================================
     3. One vector, many descriptions: rotate the axes and watch the components change.
     ===================================================================================== */
  Campus.sim('t1-components', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), V = [346.4, 200];                 // km/h, fixed vector of size 400
    var rot = api.slider({ label: 'סיבוב מערכת הצירים', min: 0, max: 90, step: 1, value: 0, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('החץ הכחול לא זז. משתנים רק שני המספרים שמתארים אותו.');
    api.onState(function (s) { if (s.rot != null) rot.set(s.rot); });
    function axisTip(f) { var t = rot.value * Math.PI / 180, L = Math.min(cv.w / 2 - 28, cv.h * 0.52) * f; return [cv.w / 2 + Math.cos(t) * L, cv.h * 0.6 - Math.sin(t) * L]; }
    var hand = api.grab(cv, [{ at: function () { return axisTip(0.85); }, set: function (x, y) { var d = Math.atan2(cv.h * 0.6 - y, x - cv.w / 2) * 180 / Math.PI; rot.set(Math.max(0, Math.min(90, Math.round(d)))); } }], { hint: 'גררו את ציר x כדי לסובב' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h * 0.6, k = Math.min(w, h) / 1000, t = rot.value * Math.PI / 180;
      ctx.clearRect(0, 0, w, h);
      var ex = [Math.cos(t), Math.sin(t)], ey = [-Math.sin(t), Math.cos(t)], L = Math.min(w / 2 - 28, h * 0.52);
      function P(v) { return [cx + v[0] * k, cy - v[1] * k]; }
      arrow(ctx, cx - ex[0] * L * 0.5, cy + ex[1] * L * 0.5, cx + ex[0] * L, cy - ex[1] * L, C.muted, 1.5);
      arrow(ctx, cx - ey[0] * L * 0.4, cy + ey[1] * L * 0.4, cx + ey[0] * L * 0.8, cy - ey[1] * L * 0.8, C.muted, 1.5);
      text(ctx, 'x', cx + ex[0] * (L + 14), cy - ex[1] * (L + 14), C.b, SYM); text(ctx, 'y', cx + ey[0] * (L * 0.8 + 14), cy - ey[1] * (L * 0.8 + 14), C.c, SYM);
      var vx = V[0] * ex[0] + V[1] * ex[1], vy = V[0] * ey[0] + V[1] * ey[1];
      var px = P([ex[0] * vx, ex[1] * vx]), pv = P(V);
      ctx.save(); ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.strokeStyle = C.b; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px[0], px[1]); ctx.stroke();
      ctx.strokeStyle = C.c; ctx.beginPath(); ctx.moveTo(px[0], px[1]); ctx.lineTo(pv[0], pv[1]); ctx.stroke(); ctx.restore();
      arrow(ctx, cx, cy, pv[0], pv[1], C.a, 4);
      hand.paint(ctx, C.b);
      out.set('הרכיבים: <span class="c-b">x = ' + fmt(vx) + '</span>, <span class="c-c">y = ' + fmt(vy) + '</span> · גודל הווקטור: <b>' + fmt(Math.hypot(vx, vy)) + '</b> (לא משתנה).');
    });
  });

  /* =====================================================================================
     4. The right-hand rule on an orbit: r, v and the direction the orbit plane "faces".
     ===================================================================================== */
  Campus.sim('t1-orbit-normal', function (host, api) {
    var C = api.colors, cv = api.canvas(0.66), dir = 1, ang = -1.25;
    var yaw = api.slider({ label: 'סיבוב המבט', min: -180, max: 180, step: 1, value: 35, unit: '°', digits: 0 });
    var tg = api.toggle({ label: 'הפכו את כיוון התנועה', value: false, onChange: function (v) { dir = v ? -1 : 1; } });
    var out = api.readout();
    api.note('לא בקנה מידה. המסלול מצויר רחוק מכדור הארץ כדי שיראו את החצים.');
    api.onState(function (s) { if (s.rev != null) tg.set(s.rev); if (s.yaw != null) yaw.set(s.yaw); });
    api.scrub(cv, yaw, { per: 0.6, wrap: [-180, 180], hint: 'גררו לסיבוב המבט' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, S = Math.min(w, h) * 0.33;
      var view = { yaw: yaw.value * Math.PI / 180, pitch: 0.5, scale: S, cx: w / 2, cy: h * 0.5 }, i, p, q;
      ctx.clearRect(0, 0, w, h);
      function ring(front) {
        ctx.beginPath(); var pen = false;
        for (i = 0; i <= 120; i++) { var a = i / 120 * 2 * Math.PI; p = api.project([1.25 * Math.cos(a), 1.25 * Math.sin(a), 0], view); if ((p.d < 0) === front) { if (pen) ctx.lineTo(p.x, p.y); else { ctx.moveTo(p.x, p.y); pen = true; } } else pen = false; }
        ctx.stroke();
      }
      ctx.lineWidth = 2; ctx.strokeStyle = C.muted + '66'; ring(false);
      var r3 = [1.25 * Math.cos(ang), 1.25 * Math.sin(ang), 0], v3 = [-Math.sin(ang) * dir * 0.6, Math.cos(ang) * dir * 0.6, 0];
      var sat = api.project(r3, view), o = api.project([0, 0, 0], view), n = api.project([0, 0, dir * 1.3], view);
      if (dir < 0) arrow(ctx, o.x, o.y, n.x, n.y, C.c, 4);                         // normal pointing down is drawn behind the planet
      earth(ctx, o.x, o.y, S * 0.5, C);
      ctx.strokeStyle = C.muted; ring(true);
      if (dir > 0) arrow(ctx, o.x, o.y, n.x, n.y, C.c, 4);
      arrow(ctx, o.x, o.y, sat.x, sat.y, C.a, 3);
      q = api.project([r3[0] + v3[0], r3[1] + v3[1], 0], view); arrow(ctx, sat.x, sat.y, q.x, q.y, C.b, 3.5);
      dot(ctx, sat.x, sat.y, 6, C.you);
      text(ctx, 'r', (o.x + sat.x) / 2, (o.y + sat.y) / 2 - 12, C.a, SYM); text(ctx, 'v', q.x + 10, q.y - 8, C.b, SYM); text(ctx, 'h', n.x + 12, n.y, C.c, SYM);
      out.set('סובבו את אצבעות יד ימין מ-<span class="c-a">r</span> אל <span class="c-b">v</span>. האגודל מצביע אל <span class="c-c">h</span>: <b>' + (dir > 0 ? 'מעל מישור המסלול' : 'מתחת למישור המסלול') + '</b>.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { ang += dir * dt * 0.5; draw(); });
  });

  /* =====================================================================================
     5. Velocity = displacement / time. Shrink the time window and the average becomes the instantaneous velocity.
     ===================================================================================== */
  function orbitScene(cv, C) {
    var w = cv.w, h = cv.h, cx = w / 2, cy = h * 0.5, Ro = Math.min(w, h) * 0.36, Re = Ro / 1.32;   // drawn orbit radius is exaggerated
    cv.ctx.clearRect(0, 0, w, h); earth(cv.ctx, cx, cy, Re, C);
    cv.ctx.save(); cv.ctx.strokeStyle = C.muted + '88'; cv.ctx.lineWidth = 1.5; cv.ctx.setLineDash([4, 5]); cv.ctx.beginPath(); cv.ctx.arc(cx, cy, Ro, 0, 7); cv.ctx.stroke(); cv.ctx.restore();
    return { cx: cx, cy: cy, Ro: Ro, at: function (th) { return [cx + Ro * Math.sin(th), cy - Ro * Math.cos(th)]; }, tan: function (th) { return [Math.cos(th), Math.sin(th)]; } };
  }
  /* The second point on the orbit is a handle: dragging it along the circle sets the time window (slider sl, in minutes). */
  function arcHandle(api, cv, sl, th0, lo, hi, hint) {
    function geo() { var w = cv.w, h = cv.h; return { cx: w / 2, cy: h * 0.5, Ro: Math.min(w, h) * 0.36 }; }
    return api.grab(cv, [{
      at: function () { var g = geo(), th = th0() + 2 * Math.PI * sl.value * 60 / T_ISS; return [g.cx + g.Ro * Math.sin(th), g.cy - g.Ro * Math.cos(th)]; },
      set: function (x, y) {
        var g = geo(), a = Math.atan2(x - g.cx, g.cy - y) - th0();
        a = ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        if (a > Math.PI * 1.6) a = 0;                     // dragged back past the first point: stop at the low end
        sl.set(Math.max(lo, Math.min(hi, a * T_ISS / 120 / Math.PI)));
      }
    }], { hint: hint });
  }
  Campus.sim('t1-velocity', function (host, api) {
    var C = api.colors, cv = api.canvas(0.66);
    var dt = api.slider({ label: 'חלון הזמן Δt', min: 0.5, max: 30, step: 0.5, value: 15, unit: 'דקות', digits: 1 });
    var out = api.readout();
    api.note('הגובה של המסלול מוגזם בציור (במציאות הוא רק 7% מרדיוס כדור הארץ). החישוב נעשה בגובה האמיתי, 420 ק"מ.');
    api.onState(function (s) { if (s.dt != null) dt.set(s.dt); });
    var hand = arcHandle(api, cv, dt, function () { return -0.5; }, 0.5, 30, 'גררו את הנקודה השנייה');
    api.onDraw(function () {
      var ctx = cv.ctx, g = orbitScene(cv, C), th0 = -0.5, th = 2 * Math.PI * dt.value * 60 / T_ISS;
      var p1 = g.at(th0), p2 = g.at(th0 + th), chord = 2 * R_ISS * Math.sin(th / 2), vavg = chord / (dt.value * 60);
      arrow(ctx, g.cx, g.cy, p1[0], p1[1], C.a + '99', 2); arrow(ctx, g.cx, g.cy, p2[0], p2[1], C.a + '99', 2);
      arrow(ctx, p1[0], p1[1], p2[0], p2[1], C.b, 3.5);
      var t1 = g.tan(th0), L = 62; arrow(ctx, p1[0], p1[1], p1[0] + t1[0] * L, p1[1] + t1[1] * L, C.muted, 2, [5, 4]);
      var ux = (p2[0] - p1[0]), uy = (p2[1] - p1[1]), ul = Math.hypot(ux, uy) || 1, La = L * vavg / V_ISS;
      arrow(ctx, p1[0], p1[1], p1[0] + ux / ul * La, p1[1] + uy / ul * La, C.c, 4);
      dot(ctx, p1[0], p1[1], 6, C.you); dot(ctx, p2[0], p2[1], 5, C.you + '88');
      text(ctx, 'Δr', (p1[0] + p2[0]) / 2 + 4, (p1[1] + p2[1]) / 2 + 16, C.b, SYM);
      text(ctx, 'r₁', (g.cx + p1[0]) / 2 - 12, (g.cy + p1[1]) / 2, C.a, SYM); text(ctx, 'r₂', (g.cx + p2[0]) / 2 + 14, (g.cy + p2[1]) / 2, C.a, SYM);
      hand.paint(ctx);
      out.set('ב-<b>' + dt.value.toFixed(1) + ' דקות</b> ההעתק <span class="c-b">Δr</span> הוא <b>' + fmt(chord) + ' ק"מ</b>. המהירות הממוצעת <span class="c-c">Δr/Δt</span>: <b>' + vavg.toFixed(2) + ' ק"מ/ש</b>. המהירות הרגעית (החץ המקווקו): ' + V_ISS.toFixed(2) + ' ק"מ/ש.');
    });
  });

  /* =====================================================================================
     6. Acceleration = change of velocity / time. On a circle at constant speed it points to the centre.
     ===================================================================================== */
  Campus.sim('t1-accel', function (host, api) {
    var C = api.colors, cv = api.canvas(0.7), th0 = -0.9, run = true;
    var dt = api.slider({ label: 'חלון הזמן Δt', min: 1, max: 20, step: 0.5, value: 10, unit: 'דקות', digits: 1 });
    api.toggle({ label: 'התחנה נעה', value: true, onChange: function (v) { run = v; } });
    var out = api.readout();
    api.note('גובה המסלול מוגזם בציור. החצים הכתומים באורך זהה: גודל המהירות קבוע, 7.66 ק"מ/ש.');
    api.onState(function (s) { if (s.dt != null) dt.set(s.dt); });
    var hand = arcHandle(api, cv, dt, function () { return th0; }, 1, 20, 'גררו את הנקודה השנייה');
    function draw() {
      var ctx = cv.ctx, g = orbitScene(cv, C), th = 2 * Math.PI * dt.value * 60 / T_ISS, L = Math.min(64, cv.h * 0.26, Math.sqrt(Math.pow(cv.h / 2 - 8, 2) - g.Ro * g.Ro) - 14);   // the name at the end of the arrow stays on the sheet all around
      var p1 = g.at(th0), p2 = g.at(th0 + th), t1 = g.tan(th0), t2 = g.tan(th0 + th), pm = g.at(th0 + th / 2);
      arrow(ctx, p1[0], p1[1], p1[0] + t1[0] * L, p1[1] + t1[1] * L, C.b, 3.5);
      arrow(ctx, p2[0], p2[1], p2[0] + t2[0] * L, p2[1] + t2[1] * L, C.b + 'aa', 3.5);
      dot(ctx, p1[0], p1[1], 6, C.you); dot(ctx, p2[0], p2[1], 5, C.you + '88');
      /* a short window: the two arrows almost meet, and the first one has its name beside it */
      var near = th < 0.3, n1 = [p1[0] + t1[0] * (near ? L * 0.5 : L + 14) + (near ? t1[1] * 16 : 0), p1[1] + t1[1] * (near ? L * 0.5 : L + 14) - (near ? t1[0] * 16 : 0)], n2 = [p2[0] + t2[0] * (L + 14), p2[1] + t2[1] * (L + 14)];
      text(ctx, 'v₁', n1[0], n1[1], C.b, SYM); text(ctx, 'v₂', n2[0], n2[1], C.b, SYM);
      /* inset: the two velocities tail to tail, and their difference */
      var ix = Math.min(cv.w - 96, g.cx + g.Ro + 96), iy = 74, ia = [ix + t1[0] * L, iy + t1[1] * L], ib = [ix + t2[0] * L, iy + t2[1] * L];
      if (cv.w < 520) { ix = cv.w - 84; }
      ia = [ix + t1[0] * L, iy + t1[1] * L]; ib = [ix + t2[0] * L, iy + t2[1] * L];
      ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(ix, iy, L + 8, 0, 7); ctx.stroke(); ctx.restore();
      arrow(ctx, ix, iy, ia[0], ia[1], C.b, 3); arrow(ctx, ix, iy, ib[0], ib[1], C.b + 'aa', 3); arrow(ctx, ia[0], ia[1], ib[0], ib[1], C.d, 3.5);
      /* its name goes to the other side while the name of one of the two flies past */
      var mx = (ia[0] + ib[0]) / 2, my = (ia[1] + ib[1]) / 2, free = function (s) { return Math.min.apply(null, [n1, n2].map(function (n) { return Math.max(Math.abs(mx + 16 * s - n[0]) - 24, Math.abs(my - 10 * s - n[1]) - 20); })); }, side = free(1) >= Math.min(0, free(-1)) ? 1 : -1;
      text(ctx, 'Δv', mx + 16 * side, my - 10 * side, C.d, SYM);
      /* average acceleration over the window, drawn at the middle of the arc */
      var dv = 2 * V_ISS * Math.sin(th / 2), a = dv / (dt.value * 60) * 1000;        // m/s^2
      var ux = g.cx - pm[0], uy = g.cy - pm[1], ul = Math.hypot(ux, uy), La = 56 * a / 8.64;
      arrow(ctx, pm[0], pm[1], pm[0] + ux / ul * La, pm[1] + uy / ul * La, C.d, 4);
      text(ctx, 'a', pm[0] + ux / ul * (La + 12), pm[1] + uy / ul * (La + 12), C.d, SYM);
      hand.paint(ctx);
      out.set('בתוך <b>' + dt.value.toFixed(1) + ' דקות</b> המהירות שינתה כיוון ב-<b>' + fmt(th * 180 / Math.PI) + '°</b>. גודל <span class="c-d">Δv</span>: <b>' + dv.toFixed(2) + ' ק"מ/ש</b>. התאוצה הממוצעת <span class="c-d">a = Δv/Δt</span>: <b>' + a.toFixed(2) + ' מ\'/ש²</b>, וכיוונה אל מרכז כדור הארץ.');
    }
    api.onDraw(draw);
    api.loop(function (d) { if (run && !hand.held) { th0 += d * 0.25; draw(); } });      // the point waits in the hand that holds it
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-vec-sum', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = [w * 0.2, h * 0.8], a = [w * 0.34, -h * 0.5], b = [w * 0.3, h * 0.14];
      var s = Math.min(1, (t % 4) / 2), bx = o[0] + a[0] * s, by = o[1] + a[1] * s;
      ctx.clearRect(0, 0, w, h);
      arrow(ctx, o[0], o[1], o[0] + a[0], o[1] + a[1], C.a, 3);
      arrow(ctx, bx, by, bx + b[0], by + b[1], C.b, 3, s < 1 ? [5, 4] : null);
      if (s >= 1) arrow(ctx, o[0], o[1], o[0] + a[0] + b[0], o[1] + a[1] + b[1], C.c, 4);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-triad', function (host, api) {
    var C = api.colors, cv = api.canvas(0.7), t = 1.2, rot = api.orbit(cv, { min: -148, max: 22 });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, view = { yaw: t * 0.5 + rot.yaw * Math.PI / 180, pitch: 1.1 + rot.pitch * Math.PI / 180, scale: Math.min(w, h) * 0.33, cx: w / 2, cy: h * 0.55 };
      var o = api.project([0, 0, 0], view), ax = [[[1, 0, 0], C.a, 'x'], [[0, 1, 0], C.b, 'y'], [[0, 0, 1], C.c, 'z']];
      ctx.clearRect(0, 0, w, h);
      ax.map(function (e) { return { p: api.project(e[0], view), c: e[1], n: e[2] }; }).sort(function (m, n) { return n.p.d - m.p.d; })
        .forEach(function (e) {        // the letter stands a fixed way past the head: a short arrow does not reach into it
          var dx = e.p.x - o.x, dy = e.p.y - o.y, l = Math.max(1, Math.sqrt(dx * dx + dy * dy));
          arrow(ctx, o.x, o.y, e.p.x, e.p.y, e.c, 3.5); text(ctx, e.n, e.p.x + dx / l * 12, e.p.y + dy / l * 12, e.c, SYM);
        });
    }
    api.onDraw(draw); api.loop(function (dt) { if (!rot.touched) t += dt; draw(); });
  });
  Campus.gloss('g-accel-in', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8), th = 0;
    function draw() {
      var ctx = cv.ctx, g = orbitScene(cv, C), p = g.at(th), tn = g.tan(th), ux = g.cx - p[0], uy = g.cy - p[1], ul = Math.hypot(ux, uy);
      arrow(ctx, p[0], p[1], p[0] + tn[0] * 44, p[1] + tn[1] * 44, C.b, 3);
      arrow(ctx, p[0], p[1], p[0] + ux / ul * 34, p[1] + uy / ul * 34, C.d, 3);
      dot(ctx, p[0], p[1], 5, C.you);
    }
    api.onDraw(draw); api.loop(function (dt) { th += dt * 0.6; draw(); });
  });
})();
