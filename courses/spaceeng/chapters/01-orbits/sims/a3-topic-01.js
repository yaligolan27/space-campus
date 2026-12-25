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
  function duoTitles(ctx, d, C) { K.duoTitles(ctx, d, C, 'במרחב', 'על מפה שטוחה'); }

  /* =====================================================================================
     1. Nadir, zenith and the sub-satellite point: a to-scale cut through the Earth
     ===================================================================================== */
  Campus.sim('t5-nadir', function (host, api) {
    var S = window.Sat3, L = window.Lab, C = api.colors, cv = api.canvas(0.58);
    var RHO = Math.asin(K.RE / (K.RE + H_S2));          // rad, angle between the nadir and the horizon as seen from the satellite (62.9 deg)
    var eta = api.slider({ label: 'זווית מהנדיר', min: -55, max: 55, step: 1, value: 25, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('מבט מהצד, בקנה מידה: גובה 786 ק"מ, כמו לוויין הצילום Sentinel-2. רק הלוויין עצמו מוגדל. כדור הארץ מצויר ככדור מושלם.');
    api.onState(function (s) { if (s.eta != null) eta.set(s.eta); });
    S.onPhotos(api.redraw);
    function plan() {                                                          // z: the box of the satellite, k: px per km, (cx, gy): the sub-satellite point, (cx, ey): the centre of the Earth
      var w = cv.w, h = cv.h, z = K.clamp(Math.min(h * 0.32, w * 0.26), 64, 124), k = Math.min(w / 3300, (h - (cv.low ? 72 : 120)) / (H_S2 + 160)), sy = Math.max(0.36 * z + 8, h * 0.42 - H_S2 * k), gy = sy + H_S2 * k;
      return { z: z, k: k, cx: w / 2, sy: sy, gy: gy, R: K.RE * k, ey: gy + K.RE * k };
    }
    function target(d) {                                                       // the observer for an angle from the nadir of d degrees: its point on the screen, and its place on the Earth (rad from the sub-satellite point)
      var g = plan(), ae = Math.abs(d) * D2R, l = (Math.PI / 2 - ae - Math.acos(K.clamp(Math.sin(ae) / Math.sin(RHO), -1, 1))) * (d < 0 ? -1 : 1);
      return [g.cx + g.R * Math.sin(l), g.ey - g.R * Math.cos(l), l];
    }
    var hand = api.grab(cv, [{ color: C.c, at: function () { return target(eta.value); }, set: function (x, y) { eta.set(Math.round(api.nearest(target, -55, 55, 110, x, y))); } }],
      { hint: 'גררו את הצופה על פני כדור הארץ' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = plan(), cx = g.cx, sy = g.sy, gy = g.gy, box = { x: 0, y: 0, w: w, h: h }, low = cv.low;
      var e = eta.value * D2R, ae = Math.abs(e), sgn = e < 0 ? -1 : 1, t = target(eta.value), l = t[2], tx = t[0], ty = t[1], near = ae < 2 * D2R, arm = Math.min(K.clamp(gy * 0.62, 66, 130), gy - sy - g.z * 0.3 + Math.max(0, Math.abs(tx - cx) - g.z * 0.3) * 1.3);
      function word(s, x, y, col, side) { L.pill(ctx, s, x, y, col, { 'in': box, h: 20, align: side > 0 ? 'left' : side < 0 ? 'right' : 'center' }); }
      ctx.clearRect(0, 0, w, h); if (S.hasGL() && !S.ready) ctx.canvas.waits = true;
      /* the sky and the Earth, looking north above Cyprus */
      L.keep(ctx, 'earth', box, [S.ready, document.documentElement.className], function (p) {
        p.save(); p.beginPath(); p.rect(0, 0, w, gy); p.clip(); S.stars(p, S.camera({ x: 0, y: 0, w: w, h: h, eye: [0, 0, 0], at: [1, 0, 0.1], fov: 50 }), { a: 0.6 }); p.restore();
        S.limb(p, box, { cx: cx, gy: gy, r: g.R, km: g.k, lon: 33, lat: 35, cover: 0.3 }); L.fade(p, box, w < 480 ? 12 : 32, w < 480 ? 12 : 32);
      }); S.onBall(ctx, cx, g.ey, g.R);
      /* the way on the ground from the sub-satellite point to the observer */
      if (!near) { ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, g.ey, g.R, -Math.PI / 2 + Math.min(0, l), -Math.PI / 2 + Math.max(0, l)); ctx.stroke(); ctx.restore(); }
      /* nadir: from the satellite straight down, and on towards Earth's centre */
      K.line(ctx, cx, gy + 5, cx, h - 4, C.a, 1.5, [4, 5]); K.arrow(ctx, cx, sy + g.z * 0.16, cx, gy - 5, C.a, 3);
      /* line of sight and the angle from the nadir */
      if (!near) {
        var a0 = Math.min(g.z * 0.62, (gy - sy) * 0.6); K.line(ctx, cx, sy, tx, ty, C.b, 2.5);
        ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, sy, a0, Math.PI / 2 - Math.max(0, e), Math.PI / 2 - Math.min(0, e)); ctx.stroke(); ctx.restore();
        if ((a0 + 15) * Math.tan(ae / 2) > 14.5) K.text(ctx, Math.abs(eta.value) + '°', cx + (a0 + 15) * Math.sin(e * 0.56), sy + (a0 + 15) * Math.cos(e * 0.56), C.b, F.num);
      }
      /* the observer and their zenith */
      var ox = near ? tx + 9 : tx, zx = ox + arm * Math.sin(l), zy = ty - arm * Math.cos(l), s = 'הזניט של הצופה', wide = L.wide(ctx, s) + 16, fits = zx * sgn + 12 + wide < (sgn > 0 ? w - 4 : -4);
      K.arrow(ctx, ox, ty - 5, zx, zy, C.c, 3); K.dot(ctx, tx, ty, 6, C.c); hand.paint(ctx);
      word(s, fits ? zx + sgn * 12 : zx, fits ? zy + 8 : zy - 13, C.c, fits ? sgn : 0); word('צופה', tx + sgn * 9, ty + 20, C.c, sgn);
      /* the sub-satellite point and the satellite, which turns to look at the observer */
      if (!near) K.dot(ctx, cx, gy, 6, C.you); word('נקודת תת-הלוויין', cx - sgn * 10, gy + 20, C.you, -sgn); word('נדיר', cx - sgn * 10, sy + (gy - sy) * 0.68, C.a, -sgn); if (h - gy > 62) word('אל מרכז כדור הארץ', cx - sgn * 10, h - 16, C.muted, -sgn);
      L.keep(ctx, 'sat', { x: cx - g.z / 2, y: sy - g.z / 2, w: g.z, h: g.z }, [eta.value], function (p) {
        S.draw(p, { cam: S.camera({ x: cx - g.z / 2, y: sy - g.z / 2, w: g.z, h: g.z, eye: [-24, 0, 0], at: [0, 0, 0], fov: 12.4 }), items: S.move(S.sat({ wing: 58 }), null, S.turn([1, 0, 0], -eta.value)), sun: S.unit([-0.75, 0.35, -0.75]), amb: 0.3, shine: 0.5 });
      });
      word('הלוויין', cx - sgn * (g.z * 0.42 + 4), sy - g.z * 0.16, C.you, -sgn);
      out.set('זווית מהנדיר <b>' + Math.abs(eta.value) + '°</b> · מרחק על הקרקע מנקודת תת-הלוויין <b>' + K.fmt(Math.abs(l) * K.RE) + ' ק"מ</b> · הצופה רואה את הלוויין <b>' +
        K.fmt((ae + Math.abs(l)) * R2D, 1) + '°</b> הצידה מ<span class="c-c">הזניט</span> שלו');
    });
  });

  /* =====================================================================================
     2. Latitude and longitude: one point, on the globe and on the flat map
     ===================================================================================== */

  /* =====================================================================================
     3. A circle in space, a wave on the map (Earth held still)
     ===================================================================================== */
  Campus.sim('t5-circle-wave', function (host, api) {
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
  Campus.sim('t5-inclination', function (host, api) {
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
      var R = d.gr * 0.86, gy = d.gy - 6;
      if (d.full) { R = Math.min(R, (h - 38) / 2 / RING); gy = h / 2 - 15; }      /* the globe alone: its arrow and the words of the arrow stand under it, inside the picture */
      var G = K.globe(ctx, d.gx, gy, R, C, V.view(VIEW));
      G.path(T.pts, C.b, 2.5);
      G.path(T.pts, WHITE, 1.5, { rho: RING, back: WHITE_DIM });
      a = G.P.apply(null, K.sub(T.o, 22).concat(RING)); b = G.P.apply(null, K.sub(T.o, 30).concat(RING));
      K.head(ctx, b.x, b.y, Math.atan2(b.y - a.y, b.x - a.x), C.text, 8);
      /* Earth's own spin, for comparison: eastwards, which is to the right on the near side of the globe */
      var ay = gy + R * RING + 12;
      if (!d.low && ay < (d.stack ? d.my - 8 : h - 6)) {
        K.arrow(ctx, d.gx - R * 0.5, ay, d.gx + R * 0.5, ay, C.a, 2.5);
        if (d.gr > 70) K.text(ctx, 'כדור הארץ מסתובב מזרחה', d.gx, ay + 14, C.a, F.sm, 'center', true);
      }
      var kind = i === 0 ? 'מסלול משווני: העקבה נשארת על קו המשווה'
        : i === 180 ? 'מסלול משווני רטרוגרדי: העקבה על קו המשווה, והלוויין נע מערבה'
        : i === 90 ? 'מסלול קוטבי: הלוויין עובר מעל שני הקטבים'
        : i < 90 ? 'הלוויין נע מזרחה, עם כיוון הסיבוב של כדור הארץ' : 'מסלול רטרוגרדי: הלוויין נע מערבה, נגד כיוון הסיבוב של כדור הארץ';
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
})();
