/* Chapter 1, topic 6: the orbit that keeps pace with the ground, and why the apogee of an elliptical orbit stays in the north only at 63.4 degrees. With the real Earth. Uses Sat3, Lab and Real. */
(function () {
  'use strict';
  var K = window.ApolloKit, K4 = window.ApolloCh4, S = window.Sat3, L = window.Lab, R = window.Real, D = Math.PI / 180, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var A_MOL = Math.pow(K4.MU * Math.pow(K4.T_SID / 2 / TAU, 2), 1 / 3), E_MOL = 0.737;      /* km, half a sidereal day (26,562); the eccentricity of a Molniya orbit */
  var DISH = 754 / 760, FOOT = [0.512, 0.838];      /* sky-dish.webp: its width over its height, and where its foot stands in it (tools/figures3d/dish.py) */

  /* =====================================================================================
     Matching the Earth's rotation: the same moment from space and from the ground, where a dish is bolted to a wall and looks at one point in the sky.
     World: 1 = the radius of the Earth at the equator, z = north, x = a direction fixed among the stars.
     ===================================================================================== */
  Campus.sim('t6-sync', function (host, api) {
    var C = api.colors, tall = K.narrow(), cv = L.canvas(api, tall ? 1.14 : 0.5), RQ = K4.RE_EQ, GEO = K4.H_GEO, OUT = 50000, LAT = 31.5, LON = 35, W = TAU / K4.T_SID, th = 0, sat = 0.75, slide = 0, was = 20200, SKY = null;
    var alt = api.slider({ label: 'גובה הלוויין', min: 20000, max: OUT, step: 2, value: 20200, unit: 'ק"מ', format: function (v) { return K.fmt(v); }, onInput: function (v) {
      var near = Math.abs(v - GEO) < 170, far = Math.abs(was - GEO) >= 170; was = v; if (near && far) { was = GEO; if (v !== GEO) alt.set(GEO); meet(); } } });      /* a hand cannot stop on 35,786 by itself: the slider catches it there */
    api.button('קפצו ל-35,786', function () { alt.set(GEO); meet(); });
    var say = L.say(api);
    api.note('כדור הארץ והמסלול בקנה מידה, והלוויין מוגדל. התחנה נמצאת בקו רוחב 31.5° צפון, והצלחת שלה מוברגת לקיר ופונה דרומה. מהקרקע רואים את חצי השמיים הדרומי, ממזרח למערב. שנייה אחת בסימולציה היא שעתיים. הכוכבים קבועים במרחב, ומיקומם אקראי. בשמיים אמיתיים כמעט אי אפשר לראות את הלוויין בעין.');
    api.onState(function (s) { if (s.h != null) { alt.set(s.h); if (s.h === GEO) meet(); } });
    api.keeps(function () { return [th, sat]; }, function (v) { th = v[0]; sat = v[1]; }, true);
    /* the satellite glides to the place above the station */
    function meet() { slide = Math.atan2(Math.sin(turn() - sat), Math.cos(turn() - sat)); if (L.STILL) { sat += slide; slide = 0; api.redraw(); } }      /* with less motion it is there at once */
    function turn() { return W * th * 3600; }
    var cam = null, A = null;
    function r0() { return (RQ + alt.value) / RQ; }
    function spot() { return [r0() * Math.cos(sat), r0() * Math.sin(sat), 0]; }
    var hand = api.grab(cv, [{ color: C.b, at: function () { var p = cam && cam.at(spot()); return p ? [p[0], p[1]] : [-99, -99]; },
      hit: function (x, y) { if (!cam || x > A.x + A.w || y > A.y + A.h) return 1e4; var best = 1e4; for (var j = 0; j < 90; j++) { var p = cam.at([r0() * Math.cos(j / 90 * TAU), r0() * Math.sin(j / 90 * TAU), 0]); best = Math.min(best, Math.hypot(p[0] - x, p[1] - y)); } return best; },
      set: function (x, y) { if (!cam) return; var d = cam.ray(x, y); if (d[2] > -0.05) return; var q = S.add(cam.eye, d, -cam.eye[2] / d[2]), v = Math.hypot(q[0], q[1]) * RQ - RQ; alt.set(K.clamp(Math.round(v / 10) * 10, 20000, OUT)); } }],
      { hint: 'גררו את המסלול פנימה או החוצה' });
    /* where a thing stands in the sky of the station: azimuth from the north through the east, and height above the horizon, in degrees; v = in the axes of the station's meridian */
    function look(v) { var c = Math.cos(LAT * D), s = Math.sin(LAT * D), u = S.unit(v), up = u[0] * c + u[2] * s, n = -u[0] * s + u[2] * c; return [(Math.atan2(u[1], n) / D + 360) % 360, Math.asin(K.clamp(up, -1, 1)) / D]; }
    function seenAt(d, r) { return look([r * Math.cos(d) - Math.cos(LAT * D), r * Math.sin(d), -Math.sin(LAT * D)]); }
    var AIM = seenAt(0, (RQ + GEO) / RQ);

    function fromSpace(ctx, a) {
      var r = r0(), R0 = (RQ + OUT) / RQ, up = 47 * D, p = Math.min((a.w / 2 - 16) / R0, (a.h / 2 - 12) / (R0 * Math.sin(up) * 1.1)), dist = a.h / 2 / Math.tan(10 * D) / p, th0 = turn(), j;
      cam = S.camera({ x: a.x, y: a.y, w: a.w, h: a.h, eye: [0, -dist * Math.cos(up), dist * Math.sin(up)], at: [0, -0.35, 0], up: [0, 0, 1], fov: 20 }); A = a;
      function ring(q, color, wd, dash) { var pts = []; for (j = 0; j <= 120; j++) pts.push([q * Math.cos(j / 120 * TAU), q * Math.sin(j / 120 * TAU), 0]); S.path(ctx, cam, pts, color, wd, dash); }
      var rg = (RQ + GEO) / RQ, st = [Math.cos(LAT * D) * Math.cos(th0), Math.cos(LAT * D) * Math.sin(th0), Math.sin(LAT * D)], goal = [rg * Math.cos(th0), rg * Math.sin(th0), 0], front = S.dot(st, S.unit(cam.eye)) > 0.02;
      ring(rg, C.muted, 1.2, [3, 5]); ring(r, C.b.slice(0, 7) + '88', 1.6);
      var f0 = cam.at([0, -rg, 0]); K.text(ctx, K.fmt(GEO) + ' ק"מ', f0[0], f0[1] + 11, C.muted, K.SMALL, 'center', true);
      function beam() { S.path(ctx, cam, [st, goal], C.you, 2, [6, 5]); }
      if (!front) beam();
      S.draw(ctx, { cam: cam, items: [S.earthBall([0, 0, 0], 1, S.turn([0, 0, 1], th0 / D - LON))], sun: S.unit(S.add(S.unit(cam.eye), [-0.5, 0, 0.1])), shadow: 0, amb: 0.2, shine: 0.2 });
      if (front) beam();
      var g = cam.at(st), n = 24; if (front) { K.dot(ctx, g[0], g[1], 4.5, C.you); }
      /* where it was in the last three hours */
      var w = TAU / K.period(RQ + alt.value), back = w * 3 * 3600; ctx.save(); ctx.lineWidth = 3.2; ctx.lineCap = 'round'; ctx.strokeStyle = C.b;
      for (j = 0; j < n; j++) { var p1 = cam.at([r * Math.cos(sat - back * j / n), r * Math.sin(sat - back * j / n), 0]), p2 = cam.at([r * Math.cos(sat - back * (j + 1) / n), r * Math.sin(sat - back * (j + 1) / n), 0]); ctx.globalAlpha = 0.85 * (1 - j / n); ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); }
      ctx.restore();
      var at = spot(); S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 20 }), at, S.toZ(S.scale(S.unit(at), -1)), 6.4 / p), sun: S.unit(S.add(S.unit(cam.eye), [-0.4, 0, 0.3])), shadow: 0, amb: 0.35, shine: 0.4 }); hand.paint(ctx, C.b);
      var m = cam.at([2.1 * Math.cos(th0), 2.1 * Math.sin(th0), 0]), o = cam.at([0, 0, 0]), dx = m[0] - o[0], dy = m[1] - o[1], dl = Math.hypot(dx, dy) || 1, side = dx >= 0 ? 1 : -1, off = 11 + 18 * Math.abs(dy) / dl;
      K.text(ctx, 'התחנה', m[0] - dy / dl * off * side, m[1] + dx / dl * off * side + 2, C.you, K.SMALL, 'center', true);
      K.text(ctx, 'מהחלל', a.x + 12, a.y + 14, C.muted, K.SMALL, 'left', true);
    }

    function fromGround(ctx, b) {
      var X = function (az) { return b.x + b.w * (az - 90) / 180; }, Y = function (el) { return b.y + b.h * (80 - el) / 100; }, d = sat - turn(), s = seenAt(d, r0()), up = s[1] > 1.5, off = Math.hypot((s[0] - AIM[0]) * Math.cos(AIM[1] * D), s[1] - AIM[1]), get = up && off < 1.4, j;
      if (!SKY) { SKY = []; for (j = 0; j < 260; j++) { var z = L.rnd(j * 3 + 1) * 2 - 1, q = L.rnd(j * 3 + 2) * TAU, c = Math.sqrt(1 - z * z); SKY.push([Math.asin(z), q, Math.pow(L.rnd(j * 3 + 3), 4) * 1.2 + 0.35]); } }
      R.inside(ctx, b, function () {
        if (!R.pic(ctx, 'sky-south', b, api)) { ctx.fillStyle = '#0a1030'; ctx.fillRect(b.x, b.y, b.w, b.h); }
        SKY.forEach(function (t) { var hr = t[1] - turn(), e = look([Math.cos(t[0]) * Math.cos(hr), Math.cos(t[0]) * Math.sin(hr), Math.sin(t[0])]); if (e[1] < 6 || e[0] < 88 || e[0] > 272) return; ctx.globalAlpha = Math.min(1, (e[1] - 6) / 22) * Math.min(1, 0.35 + t[2] * 0.6); K.dot(ctx, X(e[0]), Y(e[1]), t[2], '#ffffff'); }); ctx.globalAlpha = 1;
        /* the dish and what it looks at */
        var H = b.h * 0.56, Wd = H * DISH, ft = [b.x + b.w * 0.80, Y(-15.6)], q0 = { x: ft[0] - Wd * FOOT[0], y: ft[1] - H * FOOT[1], w: Wd, h: H }, g = [X(AIM[0]), Y(AIM[1])], e1 = [q0.x + Wd * 0.26, q0.y + H * 0.66], e2 = [q0.x + Wd * 0.575, q0.y + H * 0.02], col = get ? C.c : C.you;
        var gr = ctx.createLinearGradient((e1[0] + e2[0]) / 2, (e1[1] + e2[1]) / 2, g[0], g[1]); gr.addColorStop(0, col.slice(0, 7) + '66'); gr.addColorStop(1, col.slice(0, 7) + '18'); ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(e1[0], e1[1]); ctx.lineTo(e2[0], e2[1]); ctx.lineTo(g[0] + 5, g[1] - 3); ctx.lineTo(g[0] - 5, g[1] + 3); ctx.closePath(); ctx.fill();
        K.ring(ctx, g[0], g[1], 9, col, 1.6, get ? null : [3, 3]);
        R.pic(ctx, 'sky-dish', q0, api);
        if (up) { K.dot(ctx, X(s[0]), Y(s[1]), 8, C.b.slice(0, 7) + '44'); K.dot(ctx, X(s[0]), Y(s[1]), 3.6, C.b); if (s[0] > 97 && s[0] < 263) R.word(ctx, 'הלוויין', K.clamp(X(s[0]), b.x + 26, b.x + b.w - 26), Y(s[1]) - 19, C.b, K.SMALL, true); }
        K.text(ctx, 'מזרח', b.x + 10, Y(-9), C.text, K.SMALL, 'left', true); K.text(ctx, 'דרום', b.x + b.w / 2, Y(-9), C.text, K.SMALL, 'center', true); K.text(ctx, 'מערב', b.x + b.w - 8, Y(-9), C.text, K.SMALL, 'right', true);
        K.text(ctx, 'מהקרקע', b.x + 12, b.y + 15, C.muted, K.SMALL, 'left', true);
        K.text(ctx, get ? 'יש קליטה' : up ? 'אין קליטה' : 'הלוויין מתחת לאופק', b.x + b.w - 12, b.y + 16, get ? C.c : C.d, K.LABEL, 'right', true);
      });
    }

    function draw() {
      var ctx = cv.ctx, P = L.split(cv, 0.5, 0.52), a = P[0], b = P[1]; ctx.clearRect(0, 0, cv.w, cv.h);
      fromSpace(ctx, a); fromGround(ctx, P[2] ? { x: 6, y: b.y + 4, w: cv.w - 12, h: b.h - 8 } : { x: b.x + 4, y: b.y + 2, w: b.w - 8, h: b.h - 6 });
      var hs = alt.value, r = RQ + hs, T = K.period(r), f = K.fmt, d = 360 * (86400 / T - 86400 / K4.T_SID);      /* degrees a day over the ground, positive = eastward */
      var head = 'בגובה <b>' + f(hs) + ' ק"מ</b> הלוויין נע ב-<b>' + f(K4.vcirc(r), 2) + ' ק"מ בשנייה</b> ומשלים הקפה ב-<b>' + K4.dur(T) + '</b>';
      if (Math.abs(d) < 0.05) say(head + ', בדיוק יממה כוכבית. הוא מקיף בקצב שבו כדור הארץ מסתובב, ולכן נשאר מעל התחנה.');
      else if (d > 0) say(head + ', פחות מיממה כוכבית. הוא מקדים את כדור הארץ ונודד <b>' + f(d, d < 10 ? 1 : 0) + '°</b> מזרחה בכל יממה.');
      else say(head + ', יותר מיממה כוכבית. הוא מפגר אחרי כדור הארץ ונודד <b>' + f(-d, -d < 10 ? 1 : 0) + '°</b> מערבה בכל יממה.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { var k = slide * Math.min(1, dt * 5); slide -= k; th += dt * 2; sat += TAU / K.period(RQ + alt.value) * dt * 7200 + k; draw(); });
  });

  /* =====================================================================================
     Why 63.4 degrees: at any other inclination the apogee wanders away from the north. The orbit in true scale round the Earth, with the ellipses of the
     years that passed, and beside it the Earth as the satellite sees it from the apogee.
     World: 1 = the radius of the Earth, z = north, x = where the orbit crosses the equator on its way north.
     ===================================================================================== */
  Campus.sim('t6-critical', function (host, api) {
    var C = api.colors, tall = K.narrow(), cv = L.canvas(api, tall ? 1.08 : 0.5), yr = L.STILL ? 1 : 0, hold = 0, SPAN = 6, RE = 6371, A = A_MOL / RE, FAR = A * (1 + E_MOL), SITE = [95, 62];      /* Siberia, for the eye */
    var inc = api.slider({ label: 'נטייה', min: 40, max: 90, step: 0.1, value: 50, unit: '°', digits: 1, onInput: again });
    function again() { yr = L.STILL ? 1 : 0; hold = 0; }      /* with less motion: after one year */
    var say = L.say(api), view = L.view(api, cv, { yaw: -62, pitch: 17, min: -10, max: 80, fov: 20, upz: 1, at: [0, 0, 0], dist: 44 });
    api.note('כדור הארץ והמסלול באותו קנה מידה, מסלול מולניה. רק הנטייה משתנה. שנייה בסימולציה היא חצי שנה. הלוויין מוגדל מאוד, והוא מצויר בנקודה הרחוקה, שבה הוא נמצא רוב הזמן. האליפסות החיוורות מראות איפה המסלול עמד בכל שנה שעברה. מוצגת רק ההשפעה של הפחיסות של כדור הארץ.');
    api.onState(function (s) { if (s.inc != null) { inc.set(s.inc); again(); } });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, i = inc.value * D, rate = K4.apsRate(A_MOL, E_MOL, inc.value), P = L.split(cv, 0.52, 0.6), a = P[0], b = P[1];
      /* a point of the orbit: E = eccentric anomaly, turned by `day` degrees inside the plane */
      function at(E, turned) { var x = A * (Math.cos(E) - E_MOL), y = A * Math.sqrt(1 - E_MOL * E_MOL) * Math.sin(E), t = (270 + turned) * D, X = x * Math.cos(t) - y * Math.sin(t), Y = x * Math.sin(t) + y * Math.cos(t); return [X, Y * Math.cos(i), Y * Math.sin(i)]; }
      var half = (Math.min(a.w, a.h) / 2 - 14), dist = FAR / Math.sin(Math.atan(Math.tan(10 * D) * half / (Math.min(a.w, a.h) / 2))), cam = view(a, { dist: dist }), e = S.unit(cam.eye), k;
      ctx.clearRect(0, 0, w, h);
      /* the plane of the equator, a sheet of glass */
      function sheetOf(front) { ctx.beginPath(); var f0 = Math.atan2(e[1], e[0]) - Math.PI / 2 + (front ? 0 : Math.PI); for (var j = 0; j <= 48; j++) { var q = cam.at([FAR * Math.cos(f0 + j / 48 * Math.PI), FAR * Math.sin(f0 + j / 48 * Math.PI), 0]); if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); } ctx.closePath(); ctx.fillStyle = C.a.slice(0, 7) + '1c'; ctx.fill(); }
      function orbit(turned, front, color, wd, dash) { var pts = [], n = 120; for (var j = 0; j <= n; j++) { var p = at(j / n * TAU, turned), was = at((j - 1) / n * TAU, turned); pts.push(S.dot(p, e) > 0 === front || S.dot(was, e) > 0 === front ? p : null); } S.path(ctx, cam, pts, color, wd, dash); }
      function all(front) { sheetOf(front); for (k = 1; k <= Math.floor(yr + 1e-6); k++) if (Math.abs(rate) > 0.002 && yr - k > 0.02) orbit(rate * 365.25 * k, front, C.b.slice(0, 7) + '55', 1.4); orbit(0, front, C.muted, 1.4, [3, 5]); orbit(rate * 365.25 * yr, front, C.b, 3); }
      var turned = rate * 365.25 * yr, top = at(Math.PI, turned), u = S.unit(top), lat = Math.asin(u[2]) / D, lon = SITE[0];
      all(false);
      S.draw(ctx, { cam: cam, items: [S.earthBall([0, 0, 0], 1, S.turn([0, 0, 1], -lon - 60))], sun: S.unit(S.add(e, [0.5, 0.2, 0.5])), shadow: 0, amb: 0.16, shine: 0.25 });
      all(true);
      var s = cam.at(top), body = S.move(S.sat({ wing: 20 }), top, S.toZ(S.scale(u, -1)), 0.42);
      S.draw(ctx, { cam: cam, items: body, sun: S.unit(S.add(e, [-0.4, 0.2, 0.6])), shadow: 0, amb: 0.35, shine: 0.4 });
      var o = cam.at([0, 0, 0]), dx = s[0] - o[0], dy = s[1] - o[1], dl = Math.hypot(dx, dy) || 1, back = 20 + 24 * Math.abs(dx) / dl;      /* the name stands inside the loop, beside the satellite */
      K.text(ctx, 'אפוגיאה', s[0] - dx / dl * back, s[1] - dy / dl * back, C.b, K.SMALL, 'center', true);
      K.text(ctx, 'מישור קו המשווה', a.x + 10, a.y + a.h - 9, C.a, K.SMALL, 'left', true);      /* in the corner: the orbit sweeps over every other place */
      K.text(ctx, yr === 1 ? 'אחרי שנה' : 'אחרי ' + K.fmt(yr, 1) + ' שנים', a.x + 12, a.y + 16, C.text, K.LABEL, 'left', true);

      /* the Earth from the apogee */
      var rb = Math.min(b.w - 20, b.h - 46) / 2, bx = b.x + b.w / 2, by = b.y + 24 + rb, eye = S.ll(lon, lat, FAR), up = Math.abs(lat) > 88 ? S.ll(lon, 0) : [0, 0, 1], fov = 2 * Math.asin(1 / FAR) / D * 1.0;
      var see = S.camera({ x: Math.round(bx - rb), y: Math.round(by - rb), w: Math.round(2 * rb), h: Math.round(2 * rb), eye: eye, at: [0, 0, 0], up: up, fov: fov });
      S.draw(ctx, { cam: see, items: [S.earthBall([0, 0, 0], 1)], sun: S.unit(S.add(S.unit(eye), S.scale(see.r, -0.5))), shadow: 0, amb: 0.22, shine: 0.25 });
      var st = S.ll(SITE[0], SITE[1]), seen = S.dot(st, S.unit(eye)) > 1 / FAR, m = see.at(st);
      if (seen) { K.ring(ctx, m[0], m[1], 7, C.you, 2); K.dot(ctx, m[0], m[1], 3, C.you); R.word(ctx, 'סיביר', m[0], m[1] + (lat > 62 || m[1] < by - 0.7 * rb ? 18 : -17), C.you, K.LABEL, true); }
      K.text(ctx, 'מה רואים מהאפוגיאה', bx, b.y + 11, C.muted, K.SMALL, 'center', true);
      K.text(ctx, seen ? 'מעל קו רוחב ' + K.fmt(Math.abs(lat)) + '° ' + (lat >= 0 ? 'צפון' : 'דרום') : 'סיביר לא נראית מכאן', bx, by + rb + 13, seen ? C.text : C.d, K.LABEL, 'center', true);

      var perYear = rate * 365.25, lat1 = Math.asin(Math.sin(i) * Math.cos(perYear * D)) / D, f = K.fmt;
      if (Math.abs(rate) < 0.002) say('בנטייה של <b>' + f(inc.value, 1) + '°</b> האליפסה לא מסתובבת בתוך המישור: האפוגיאה נשארת מעל קו רוחב <b>' + f(inc.value, 1) + '° צפון</b>, שנה אחרי שנה. זו הנטייה הקריטית.');
      else say('בנטייה של <b>' + f(inc.value, 1) + '°</b> האליפסה מסתובבת בתוך המישור <b>' + f(Math.abs(rate), 3) + '°</b> ביום, ' + (rate > 0 ? 'בכיוון התנועה של הלוויין' : 'נגד כיוון התנועה של הלוויין') + ': <b>' + f(Math.abs(perYear)) + '°</b> בשנה. אחרי שנה אחת האפוגיאה כבר מעל קו רוחב <b>' + f(Math.abs(lat1)) + '° ' + (lat1 >= 0 ? 'צפון' : 'דרום') + '</b>.');
    }
    api.onDraw(draw);
    api.loop(function (dt) {
      if (yr >= SPAN) { hold += dt; if (hold > 1.8) { yr = 0; hold = 0; } } else yr = Math.min(SPAN, yr + dt * 0.5);
      draw();
    });
  });
})();
