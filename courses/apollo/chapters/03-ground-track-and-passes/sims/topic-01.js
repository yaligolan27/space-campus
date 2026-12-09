/* Chapter 3, topic 1: nadir, zenith and the ground track. Uses the shared helpers in 00-shared.js (window.ApolloCh3). */
(function () {
  'use strict';
  var K = window.ApolloCh3, D2R = K.D2R, R2D = K.R2D, F = K.F;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var H_S2 = 786;                               // km, altitude of Sentinel-2, the worked example of the nadir figure
  var INC_ISS = 51.6;                           // deg, inclination of the ISS orbit
  var KM_PER_DEG = 2 * Math.PI * K.RE / 360;    // km of ground per degree along a great circle (about 111.2)
  var RING = 1.13;                              // orbit radius in the globe figures, in Earth radii (exaggerated; stated in the notes)
  var VIEW = { lat0: 20, lon0: 10 };            // globe viewpoint of the orbit figures
  var WHITE = 'rgba(255,255,255,0.6)', WHITE_DIM = 'rgba(255,255,255,0.2)';

  function ns(v) { return v === 0 ? '0°' : K.fmt(Math.abs(v), v % 1 ? 1 : 0) + '° ' + (v > 0 ? 'צפון' : 'דרום'); }
  function ew(v) { return v === 0 || Math.abs(v) === 180 ? K.fmt(Math.abs(v), 0) + '°' : K.fmt(Math.abs(v), v % 1 ? 1 : 0) + '° ' + (v > 0 ? 'מזרח' : 'מערב'); }
  /* One revolution of ground track on an Earth that does not turn: "time" is the angle along the orbit, in degrees. */
  function stillTrack(inc) {
    var o = { T: 360, inc: inc, lon0: -30, rot: 0 }, pts = [], u;
    for (u = 0; u <= 360; u += 2) pts.push(K.sub(o, u));
    return { o: o, pts: pts };
  }
  /* Titles above the two halves of a "globe beside map" figure. */
  function duoTitles(ctx, d, C) {
    if (d.stack) {                                       // a phone: the globe above the map; each title in its own right corner
      K.text(ctx, 'במרחב', d.mx + d.mw - 4, 13, C.muted, F.sm, 'right', true);
      K.text(ctx, 'על מפה שטוחה', d.mx + d.mw - 4, d.my - 11, C.muted, F.sm, 'right', true);
      return;
    }
    if (d.my < 20) return;
    K.text(ctx, 'במרחב', d.gx, d.my / 2 + 1, C.muted, F.sm, 'center', true);
    K.text(ctx, 'על מפה שטוחה', d.mx + d.mw / 2, d.my / 2 + 1, C.muted, F.sm, 'center', true);
  }

  /* =====================================================================================
     1. Nadir, zenith and the sub-satellite point: a to-scale cut through the Earth
     ===================================================================================== */
  Campus.sim('t1-nadir', function (host, api) {
    var C = api.colors, cv = api.canvas(0.58);
    var RHO = Math.asin(K.RE / (K.RE + H_S2));          // rad, angle between the nadir and the horizon as seen from the satellite (62.9 deg)
    var eta = api.slider({ label: 'זווית מהנדיר', min: -55, max: 55, step: 1, value: 25, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('החתך בקנה מידה: גובה 786 ק"מ, כמו לוויין הצילום Sentinel-2. כדור הארץ מצויר ככדור מושלם.');
    api.onState(function (s) { if (s.eta != null) eta.set(s.eta); });
    function target(d) {                                                       // screen point of the observer for an angle from the nadir of d degrees
      var k = Math.min(cv.w / 3300, (cv.h - 120) / (H_S2 + 160)), cx = cv.w / 2, Rk = K.RE * k, ey = 46 + H_S2 * k + Rk, ae = Math.abs(d) * D2R;
      var L = (Math.PI / 2 - ae - Math.acos(K.clamp(Math.sin(ae) / Math.sin(RHO), -1, 1))) * (d < 0 ? -1 : 1);
      return [cx + Rk * Math.sin(L), ey - Rk * Math.cos(L)];
    }
    var hand = api.grab(cv, [{ color: C.c, at: function () { return target(eta.value); }, set: function (x, y) { eta.set(Math.round(api.nearest(target, -55, 55, 110, x, y))); } }],
      { hint: 'גררו את הצופה על פני כדור הארץ' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var k = Math.min(w / 3300, (h - 120) / (H_S2 + 160));                   // px per km
      var cx = w / 2, sy = 46, gy = sy + H_S2 * k, Rk = K.RE * k, ey = gy + Rk;
      var e = eta.value * D2R, ae = Math.abs(e), sgn = e < 0 ? -1 : 1;
      var el = Math.acos(K.clamp(Math.sin(ae) / Math.sin(RHO), -1, 1));       // elevation of the satellite as seen from the target
      var lam = Math.PI / 2 - ae - el, L = lam * sgn;                          // Earth central angle from the sub-satellite point to the target
      var tx = cx + Rk * Math.sin(L), ty = ey - Rk * Math.cos(L), near = ae < 2 * D2R;
      /* Earth */
      ctx.save(); ctx.beginPath(); ctx.arc(cx, ey, Rk, 0, 7); ctx.fillStyle = C.a + '2e'; ctx.fill(); ctx.strokeStyle = C.a; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      /* ground distance from the sub-satellite point to the target */
      if (!near) {
        ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath();
        ctx.arc(cx, ey, Rk, -Math.PI / 2 + Math.min(0, L), -Math.PI / 2 + Math.max(0, L)); ctx.stroke(); ctx.restore();
      }
      /* nadir: from the satellite straight down, and on towards Earth's centre */
      K.line(ctx, cx, gy, cx, h - 6, C.a + '99', 1.5, [4, 5]);
      K.arrow(ctx, cx, sy + 9, cx, gy - 3, C.a, 3);
      /* line of sight and the angle from the nadir */
      if (!near) {
        K.line(ctx, cx, sy, tx, ty, C.b, 2.5);
        ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2; ctx.beginPath();
        ctx.arc(cx, sy, 50, Math.PI / 2 - Math.max(0, e), Math.PI / 2 - Math.min(0, e)); ctx.stroke(); ctx.restore();
        K.text(ctx, Math.abs(eta.value) + '°', cx + 70 * Math.sin(e / 2), sy + 70 * Math.cos(e / 2), C.b, F.num);
      }
      /* the observer at the target and their zenith */
      var ox = near ? tx + 8 : tx, zx = ox + 84 * Math.sin(L), zy = ty - 84 * Math.cos(L);
      K.arrow(ctx, ox, ty - 4, zx, zy, C.c, 3);
      K.dot(ctx, tx, ty, 5, C.c); hand.paint(ctx);
      K.tag(ctx, 'הזניט של הצופה', zx + sgn * 10, zy + 8, C.c, sgn > 0 ? 'left' : 'right', w);
      K.tag(ctx, 'צופה', tx + sgn * 2, ty + 17, C.c, sgn > 0 ? 'left' : 'right', w);
      /* the sub-satellite point and the satellite */
      K.dot(ctx, cx, gy, 5, C.you);
      K.tag(ctx, 'נקודת תת-הלוויין', cx - sgn * 12, gy + 17, C.you, sgn > 0 ? 'right' : 'left', w);
      K.tag(ctx, 'נדיר', cx - sgn * 10, sy + (gy - sy) * 0.62, C.a, sgn > 0 ? 'right' : 'left', w);
      K.tag(ctx, 'אל מרכז כדור הארץ', cx - sgn * 10, h - 18, C.muted, sgn > 0 ? 'right' : 'left', w);
      K.sat(ctx, cx, sy, C);
      K.tag(ctx, 'הלוויין', cx, sy - 24, C.you, 'center', w);
      var dist = lam * K.RE;
      out.set('זווית מהנדיר <b>' + Math.abs(eta.value) + '°</b> · מרחק על הקרקע מנקודת תת-הלוויין <b>' + K.fmt(dist) + ' ק"מ</b> · הצופה רואה את הלוויין <b>' +
        K.fmt((ae + lam) * R2D, 1) + '°</b> הצידה מ<span class="c-c">הזניט</span> שלו');
    });
  });

  /* =====================================================================================
     2. Latitude and longitude: one point, on the globe and on the flat map
     ===================================================================================== */
  Campus.sim('t1-latlon', function (host, api) {
    var C = api.colors, cv = api.canvas(K.duoAspect());
    var lat = api.slider({ label: 'קו רוחב', min: -85, max: 85, step: 1, value: 32, format: ns });
    var lon = api.slider({ label: 'קו אורך', min: -180, max: 180, step: 1, value: 35, format: ew });
    var out = api.readout();
    api.note('קווי החוף סכמטיים. אפשר גם לגרור את הנקודה על המפה, או לעבור ל-3D ולסובב את הכדור.');
    var V = window.ApolloView.add(api, cv, VIEW);
    api.onState(function (s) { if (s.lat != null) lat.set(s.lat); if (s.lon != null) lon.set(s.lon); });
    function toMap(x, y) {
      var d = K.duo(cv);
      lon.set(K.clamp(Math.round((x - d.mx) / d.mw * 360 - 180), -180, 180));
      lat.set(K.clamp(Math.round(90 - (y - d.my) / d.mh * 180), -85, 85));
    }
    /* The point itself is a handle: a finger can take it in any direction (the page does not scroll under it).
       A press anywhere else on the map still jumps the point there (on a phone: a tap, or a drag that starts sideways). */
    var hand = api.grab(cv, [{ r: 20, color: C.you, off: function () { return V.is3d; },
      at: function () { var d = K.duo(cv); return [d.mx + (lon.value + 180) / 360 * d.mw, d.my + (90 - lat.value) / 180 * d.mh]; },
      set: toMap }]);
    api.drag(cv, {
      start: function (x, y) { var d = K.duo(cv); return x >= d.mx && x <= d.mx + d.mw && y >= d.my && y <= d.my + d.mh; },
      move: toMap
    });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, la = lat.value, lo = lon.value, d = K.duoV(cv, V), p, q;
      ctx.clearRect(0, 0, w, h);
      duoTitles(ctx, d, C);
      if (!d.full) {
      var M = K.map(ctx, d.mx, d.my, d.mw, d.mh, C);
      K.line(ctx, M.X(0), d.my, M.X(0), d.my + d.mh, WHITE, 1, [3, 4]);
      K.line(ctx, d.mx, M.Y(0), d.mx + d.mw, M.Y(0), WHITE, 1, [3, 4]);
      K.line(ctx, d.mx, M.Y(la), d.mx + d.mw, M.Y(la), C.b, 2.5);
      K.line(ctx, M.X(lo), d.my, M.X(lo), d.my + d.mh, C.c, 2.5);
      if (d.mw > 380) {
        K.tag(ctx, 'קו המשווה', d.mx + d.mw - 8, M.Y(0) + 13, C.muted, 'right');
        K.tag(ctx, "גריניץ'", M.X(0) + 6, d.my + 13, C.muted, 'left');
      }
      M.dot(la, lo, 9, C.you + '44'); M.dot(la, lo, 5, C.you);
      hand.paint(ctx);
      }
      var G = K.globe(ctx, d.gx, d.gy, d.gr, C, V.view({ lat0: 12 + la * 0.55, lon0: lo - 25 }));
      p = []; for (q = -180; q <= 180; q += 4) p.push([0, q]);
      G.path(p, WHITE, 1.2);
      p = []; for (q = -90; q <= 90; q += 4) p.push([q, 0]);
      G.path(p, WHITE, 1.2);
      p = []; for (q = -180; q <= 180; q += 4) p.push([la, q]);
      G.path(p, C.b, 2.5);
      p = []; for (q = -90; q <= 90; q += 4) p.push([q, lo]);
      G.path(p, C.c, 2.5);
      q = G.P(la, lo);
      if (q.z >= 0) { K.dot(ctx, q.x, q.y, 9, C.you + '44'); K.dot(ctx, q.x, q.y, 5, C.you); }
      out.set('<span class="c-b">קו רוחב</span> <b>' + ns(la) + '</b> · <span class="c-c">קו אורך</span> <b>' + ew(lo) + '</b> · מעלה אחת של קו אורך שווה כאן <b>' +
        K.fmt(KM_PER_DEG * Math.cos(la * D2R)) + ' ק"מ</b> על הקרקע');
    });
  });

  /* =====================================================================================
     3. A circle in space, a wave on the map (Earth held still)
     ===================================================================================== */
  Campus.sim('t1-circle-wave', function (host, api) {
    var C = api.colors, cv = api.canvas(K.duoAspect()), run = false, T = stillTrack(INC_ISS);
    var pos = api.slider({ label: 'מיקום במסלול', min: 0, max: 360, step: 1, value: 60, unit: '°', digits: 0 });
    var step = K.stepper(pos, 45, 360);
    var tg = api.toggle({ label: 'הלוויין נע', value: false, onChange: function (v) { run = v; } });
    var out = api.readout();
    api.note('כדור הארץ כאן עומד במקום; את הסיבוב שלו נוסיף בנושא 2. גובה המסלול מוגזם כדי שייראה.');
    var V = window.ApolloView.add(api, cv, VIEW);
    api.onState(function (s) { if (s.run != null) tg.set(s.run); if (s.u != null) pos.set(s.u); });
    api.loop(function (dt) { if (run) step(dt); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, d = K.duoV(cv, V), u = pos.value, s = K.sub(T.o, u), done = [], q;
      ctx.clearRect(0, 0, w, h);
      duoTitles(ctx, d, C);
      for (q = 0; q <= u; q += 2) done.push(T.pts[q / 2]);
      done.push(s);
      if (!d.full) {
      var M = K.map(ctx, d.mx, d.my, d.mw, d.mh, C);
      M.track(T.pts, C.b + '66', 2);
      M.track(done, C.b, 3.5);
      if (d.mw > 380) {
        K.tag(ctx, ns(INC_ISS), M.X(60), M.Y(INC_ISS) - 13, C.b, 'center');
        K.tag(ctx, ns(-INC_ISS), M.X(-120), M.Y(-INC_ISS) + 13, C.b, 'center');
      }
      M.dot(s[0], s[1], 10, C.you + '40'); M.dot(s[0], s[1], 5, C.you);
      }
      var G = K.globe(ctx, d.gx, d.gy, d.gr * 0.86, C, V.view(VIEW));
      G.path(T.pts, C.b + '77', 2);
      G.path(done, C.b, 3);
      G.path(T.pts, WHITE, 1.5, { rho: RING, back: WHITE_DIM });
      var P = G.P(s[0], s[1], RING), Q = G.P(s[0], s[1], 1);
      if (!P.hid) {
        if (Q.z >= 0) { K.line(ctx, P.x, P.y, Q.x, Q.y, C.a, 2); K.dot(ctx, Q.x, Q.y, 4, C.you); }
        K.sat(ctx, P.x, P.y, C, P.z < 0);
      }
      out.set('הלוויין עבר <b>' + u + '°</b> מאז שחצה את קו המשווה צפונה · נקודת תת-הלוויין: קו רוחב <b>' + ns(Math.round(s[0] * 10) / 10) +
        '</b>, קו אורך <b>' + ew(Math.round(s[1] * 10) / 10) + '</b>');
    });
  });

  /* =====================================================================================
     4. The inclination sets how far north and south the track reaches, and which way it runs
     ===================================================================================== */
  Campus.sim('t1-inclination', function (host, api) {
    var C = api.colors, cv = api.canvas(K.duoAspect());
    var inc = api.slider({ label: 'נטיית המסלול', min: 0, max: 180, step: 0.2, value: INC_ISS, unit: '°', digits: 1 });
    var out = api.readout();
    api.note('העקבה מצוירת כאילו כדור הארץ עומד במקום; את השפעת הסיבוב נוסיף בנושא 2. גובה המסלול מוגזם.');
    var V = window.ApolloView.add(api, cv, VIEW);
    api.onState(function (s) { if (s.i != null) inc.set(s.i); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, d = K.duoV(cv, V), i = Math.round(inc.value * 10) / 10, T = stillTrack(i);
      var top = i <= 90 ? i : 180 - i, u, a, b;
      ctx.clearRect(0, 0, w, h);
      duoTitles(ctx, d, C);
      if (!d.full) {
      var M = K.map(ctx, d.mx, d.my, d.mw, d.mh, C);
      ctx.fillStyle = C.b + '1e'; ctx.fillRect(d.mx, M.Y(top), d.mw, M.Y(-top) - M.Y(top));
      K.line(ctx, d.mx, M.Y(top), d.mx + d.mw, M.Y(top), C.b + 'bb', 1.2, [5, 4]);
      K.line(ctx, d.mx, M.Y(-top), d.mx + d.mw, M.Y(-top), C.b + 'bb', 1.2, [5, 4]);
      M.track(T.pts, C.b, 2.5);
      for (u = 45; u < 360; u += 90) {
        a = K.sub(T.o, u - 2); b = K.sub(T.o, u + 2);
        if (Math.abs(b[1] - a[1]) < 90 && Math.abs(b[1]) < 172) K.head(ctx, M.X(b[1]), M.Y(b[0]), Math.atan2(M.Y(b[0]) - M.Y(a[0]), M.X(b[1]) - M.X(a[1])), C.b, 8);
      }
      if (d.mw > 380 && top > 0) {
        K.tag(ctx, ns(top), d.mx + d.mw - 8, top > 78 ? M.Y(top) + 13 : M.Y(top) - 13, C.b, 'right');
        K.tag(ctx, ns(-top), d.mx + d.mw - 8, top > 78 ? M.Y(-top) - 13 : M.Y(-top) + 13, C.b, 'right');
      }
      }
      var R = d.gr * 0.86, G = K.globe(ctx, d.gx, d.gy - 6, R, C, V.view(VIEW));
      G.path(T.pts, C.b, 2.5);
      G.path(T.pts, WHITE, 1.5, { rho: RING, back: WHITE_DIM });
      a = G.P.apply(null, K.sub(T.o, 22).concat(RING)); b = G.P.apply(null, K.sub(T.o, 30).concat(RING));
      K.head(ctx, b.x, b.y, Math.atan2(b.y - a.y, b.x - a.x), C.text, 8);
      /* Earth's own spin, for comparison: eastwards, which is to the right on the near side of the globe */
      var ay = d.gy - 6 + R * RING + 12;
      if (ay < (d.stack ? d.my - 8 : h - 6)) {
        K.arrow(ctx, d.gx - R * 0.5, ay, d.gx + R * 0.5, ay, C.a, 2.5);
        if (d.gr > 70) K.text(ctx, 'כדור הארץ מסתובב מזרחה', d.gx, ay + 14, C.a, F.sm, 'center', true);
      }
      var kind = i === 0 ? 'מסלול משווני: העקבה נשארת על קו המשווה'
        : i === 180 ? 'מסלול משווני נסוג: העקבה על קו המשווה, והלוויין נע מערבה'
        : i === 90 ? 'מסלול קוטבי: הלוויין עובר מעל שני הקטבים'
        : i < 90 ? 'הלוויין נע מזרחה, עם כיוון הסיבוב של כדור הארץ' : 'מסלול נסוג: הלוויין נע מערבה, נגד כיוון הסיבוב של כדור הארץ';
      out.set('נטייה <b>' + K.fmt(i, 1) + '°</b> · <span class="c-b">העקבה</span> מגיעה עד קו רוחב <b>' + K.fmt(top, 1) + '°</b> צפון ודרום · ' + kind);
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-nadir', function (host, api) {
    var C = api.colors, cv = api.canvas(0.72), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h * 0.56, R = Math.min(w, h) * 0.27, ro = R * 1.55;
      var a = -Math.PI / 2 + 0.6 + 0.6 * Math.sin(t * 0.5), sx = cx + ro * Math.cos(a), sy = cy + ro * Math.sin(a);
      var gx = cx + R * Math.cos(a), gy = cy + R * Math.sin(a), oa = -Math.PI / 2 - 0.75, ox = cx + R * Math.cos(oa), oy = cy + R * Math.sin(oa);
      ctx.clearRect(0, 0, w, h);
      K.ring(ctx, cx, cy, ro, WHITE_DIM, 1);
      K.earthDisc(ctx, cx, cy, R, C);
      K.line(ctx, gx, gy, cx, cy, C.a + '88', 1.5, [3, 4]);
      K.arrow(ctx, sx, sy, gx, gy, C.a, 3);
      K.arrow(ctx, ox, oy, ox + R * 0.62 * Math.cos(oa), oy + R * 0.62 * Math.sin(oa), C.c, 3);
      K.dot(ctx, ox, oy, 4, C.c); K.dot(ctx, gx, gy, 4, C.you); K.dot(ctx, cx, cy, 3, C.a);
      K.sat(ctx, sx, sy, C);
      K.text(ctx, 'זניט', ox + R * 0.86 * Math.cos(oa) - 6, oy + R * 0.86 * Math.sin(oa), C.c, F.sm, 'center', true);
      K.text(ctx, 'נדיר', (sx + gx) / 2 + 22, (sy + gy) / 2, C.a, F.sm, 'center', true);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-latlon', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8), t = 0, rot = api.orbit(cv, { min: -112, max: 68 });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, p, q;
      ctx.clearRect(0, 0, w, h);
      var G = K.globe(ctx, w / 2, h / 2, Math.min(w, h) * 0.42, C, { lat0: 22 + rot.pitch, lon0: 35 + 55 * Math.sin(t * 0.35) - rot.yaw });
      p = []; for (q = -180; q <= 180; q += 5) p.push([32, q]);
      G.path(p, C.b, 2.5);
      p = []; for (q = -90; q <= 90; q += 5) p.push([q, 35]);
      G.path(p, C.c, 2.5);
      q = G.P(32, 35); if (q.z >= 0) K.dot(ctx, q.x, q.y, 5, C.you);
    }
    api.onDraw(draw); api.loop(function (dt) { if (!rot.touched) t += dt; draw(); });
  });
  Campus.gloss('g-track', function (host, api) {
    var C = api.colors, cv = api.canvas(0.52), t = 0, T = K.period(420), o = { T: T, inc: INC_ISS, lon0: -150 }, V = window.ApolloView.add(api, cv, { lat0: 25, lon0: 20 });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, mw = Math.min(w - 8, (h - 8) * 2), now = (t * 260) % (3 * T), pts = [], q;
      ctx.clearRect(0, 0, w, h);
      var M = V.map(K, ctx, (w - mw) / 2, (h - mw / 2) / 2, mw, mw / 2, C, { plain: true });
      for (q = 0; q <= now; q += 60) pts.push(K.sub(o, q));
      pts.push(K.sub(o, now));
      M.track(pts, C.b, 2);
      q = K.sub(o, now); M.dot(q[0], q[1], 5, C.you);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-inc-band', function (host, api) {
    var C = api.colors, cv = api.canvas(0.52), t = 0, V = window.ApolloView.add(api, cv, { lat0: 25, lon0: 20 });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, mw = Math.min(w - 8, (h - 8) * 2), mx = (w - mw) / 2, my = (h - mw / 2) / 2;
      var i = 60 + 38 * Math.sin(t * 0.4), top = i <= 90 ? i : 180 - i, T = stillTrack(i);
      ctx.clearRect(0, 0, w, h);
      var M = V.map(K, ctx, mx, my, mw, mw / 2, C, { plain: true });
      M.band(-top, top, C.b + '22');
      M.parallel(top, C.b + 'bb', 1, [4, 4]);
      M.parallel(-top, C.b + 'bb', 1, [4, 4]);
      M.track(T.pts, C.b, 2);
      K.tag(ctx, 'נטייה ' + Math.round(i) + '°', mx + mw - 6, my + 13, C.b, 'right');
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
