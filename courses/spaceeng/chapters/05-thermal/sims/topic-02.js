/* Space engineering, chapter 5, topic 2: where the heat comes from. The Sun on every side along the orbit, the heat and the light of the
   real Earth, the Sun through the year, and what becomes of every watt inside.
   Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab), sims/01-heat.js (Heat) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, H = window.Heat, D = L.D;

  /* =====================================================================================
     1. The Sun on the six sides, along one orbit.
     ===================================================================================== */
  Campus.sim('t2-sun', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), run = false, b = 22.5, w = 40, left = 0;
    var p = api.slider({ label: 'מקום במסלול', min: 0, max: 360, step: 2, value: 40, digits: 0, unit: '°', onInput: function (v) { w = v; run = false; } });
    var m = api.choice({ label: 'שעת המעבר', options: [{ value: '10', label: '10:30' }, { value: '6', label: '6:00 בבוקר' }], value: '10', onChange: function (v) { b = v === '6' ? 90 : 22.5; } });
    api.button('הקפה שלמה', function () { if (L.STILL) { w = (w + 90) % 360; p.set(w); return; } run = true; left = 360; });      /* less motion: a quarter of the orbit for each press */
    var say = L.say(api), view = L.view(api, cv, { yaw: 38, pitch: 26, dist: 5.6, fov: 34, at: [0, 0, 0.05], min: -60, max: 80 });
    api.note('0 מעלות הוא המקום הקרוב לשמש. במסלול של 6:00 בבוקר השמש עומדת בצד, ובמשך רוב השנה אין צל כלל. הפאות בציור צבועות לפי אור השמש שפוגע בהן.');
    api.onState(function (s) { run = false; if (s.p != null) { w = s.p; p.set(w); } if (s.at) { m.set(s.at); b = s.at === '6' ? 90 : 22.5; } });
    L.alive(api, function (dt) { if (!run) return false; var d = Math.min(left, dt * 60); left -= d; w = (w + d) % 360; p.roll(w); if (left <= 0) run = false; });
    api.onDraw(function () {
      var ctx = cv.ctx, low = cv.low, G = L.split(cv, low ? 0.5 : 0.56, 0.56), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), q = H.sunAt(w, b), k, mx = 0;
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.6 });
      var W6 = H.FACES.map(function (f) { return H.onFace(f[1], w, b); }), id = {}; H.FACES.forEach(function (f, i) { id[f[0]] = W6[i]; if (W6[i] > W6[mx]) mx = i; });
      var wing = q.lit ? Math.atan2(-q.s[0], -q.s[2]) / D : 0;
      S.draw(ctx, { cam: cam, items: S.sat({ wing: wing, heat: function (i) { if (i === 'rad') return hue(id['fy-']); if (id[i] == null) return null; return hue(id[i]); } }), sun: q.lit ? q.s : [0.2, -0.4, -0.7], shine: 0.1, amb: q.lit ? 0.4 : 0.22, shadow: 0 });
      function hue(v) { return '#' + [0, 1, 2].map(function (j) { var a = [30, 38, 54][j], c = [255, 214, 104][j], u = Math.pow(v / 1361, 0.7), x = Math.round(a + (c - a) * u); return (x < 16 ? '0' : '') + x.toString(16); }).join(''); }
      var nums = H.FACES.map(function (f, i) { var n = f[1], c = S.scale(n, n[2] ? 0.62 : 0.52); return S.dot(n, S.add(cam.eye, c, -1)) < 0.5 || W6[i] < 1 ? null : [cam.at(c), K.fmt(W6[i], 0)]; }).filter(Boolean);
      if (q.lit) { S.arrow(ctx, cam, S.scale(q.s, 2.5), S.scale(q.s, 1.25), C.you, 4); var z = cam.at(S.scale(q.s, 2.5)), z0 = cam.at(S.scale(q.s, 1.25)); if (z && Math.hypot(z[0] - z0[0], z[1] - z0[1]) > 34) sunName(z[0], z[1] - 14); } else L.pill(ctx, 'בצל כדור הארץ', A.x + A.w / 2, A.y + 20, '#9db8e8', { 'in': A });
      S.arrow(ctx, cam, [0.7, 0, 0], [1.35, 0, 0], 'rgba(255,255,255,0.75)', 2.5); z = cam.at([1.45, 0, 0]); if (z) L.pill(ctx, 'הטיסה', z[0], z[1], C.text, { 'in': A, h: 19 });
      nums.forEach(function (e) { L.pill(ctx, e[1], e[0][0], e[0][1], '#fff', { font: K.LABEL, bg: 'rgba(6,11,20,0.66)' }); });
      /* the name of the Sun stands at the far end of its arrow. When the Sun is almost behind us that end is close to the satellite, and there the name goes aside, off the numbers */
      function sunName(x, y) {
        var way = x < cam.at([0, 0, 0])[0] ? -1 : 1, half = L.wide(ctx, 'השמש', K.SMALL) / 2 + 8;
        nums.slice().sort(function (a, b) { return way * (a[0][0] - b[0][0]); }).forEach(function (e) { var d = half + L.wide(ctx, e[1], K.LABEL) / 2 + 8; if (Math.abs(e[0][1] - y) < 22 && Math.abs(e[0][0] - x) < d) x = e[0][0] + way * d; });
        L.pill(ctx, 'השמש', x, y, C.you, { 'in': A });
      }
      /* where we are */
      var os = low ? 100 : sm ? Math.min(R.h, 150) : R.h * 0.42, ox = sm ? R.x + 4 : R.x + R.w / 2 - os / 2; H.orbit(ctx, { x: ox, y: low ? R.y + (R.h - os) / 2 : R.y + 4, w: os, h: os }, w, { b: b, k: low ? 0.1 : 0.14, wing: wing }, C);
      var x = sm ? R.x + os + 14 : R.x + 16, W = R.x + R.w - x - 14, y = low ? R.y + 40 : sm ? R.y + 12 : R.y + os + 26, st = low ? (R.h - 48) / 6 : sm ? (R.h - 18) / 6 : (R.h - os - 34) / 6;
      if (low) K.text(ctx, 'ממוצע', x - 4, y - 24, C.muted, K.SMALL, 'left', true);
      if (!sm) { K.text(ctx, 'עכשיו', x + W * 0.34, y - 6, C.muted, K.SMALL, 'center', true); K.text(ctx, 'ממוצע', x + W * 0.12, y - 6, C.muted, K.SMALL, 'center', true); }
      H.FACES.forEach(function (f, i) { var Y = y + (i + (sm ? 0 : 0.55)) * st, a = H.mean(f[1], b); L.round(ctx, x + W + 2, Y - 6, 8, 12, 3, hue(W6[i])); K.text(ctx, f[2], x + W - 4, Y, i === 5 ? C.c : C.text, K.SMALL, 'right', true); if (!sm) K.text(ctx, K.fmt(W6[i], 0), x + W * 0.34, Y, C.you, K.LABEL, 'center'); K.text(ctx, K.fmt(a, 0), x + (sm ? 0 : W * 0.12), Y, i === 5 ? C.c : C.muted, K.LABEL, sm ? 'left' : 'center'); });
      say(!q.lit ? 'הלוויין בצל, ושום צד לא מקבל אור שמש.' : 'הכי הרבה אור מקבל הצד ש<b>פונה ' + ['למעלה', 'למטה', 'קדימה', 'אחורה', 'אל השמש', 'אל הצל'][mx] + '</b>: ' + K.fmt(W6[mx], 0) + ' ואט לכל מטר רבוע. הצד שבצל מקבל <b>' + K.fmt(W6[5], 0) + '</b>.');
    });
  });

  /* =====================================================================================
     2. The heat and the light that come up from the real Earth.
     ===================================================================================== */
  var OL = [[110, 238, 244, 255], [170, 150, 176, 232], [215, 104, 84, 176], [250, 190, 70, 120], [280, 240, 120, 66], [305, 255, 178, 76], [330, 255, 236, 150]];
  function pal(v) { var i = 1; if (v <= OL[0][0]) return OL[0].slice(1); while (i < OL.length - 1 && v > OL[i][0]) i++; var a = OL[i - 1], b = OL[i], u = K.clamp((v - a[0]) / (b[0] - a[0]), 0, 1); return [1, 2, 3].map(function (k) { return a[k] + (b[k] - a[k]) * u; }); }
  Campus.sim('t2-earth', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), what = 'heat', node = 170, u = 230, run = false, ball = H.ball(), F = Math.pow(H.RE / (H.RE + 700), 2);
    var s = api.slider({ label: 'מקום במסלול', min: 0, max: 360, step: 2, value: 230, digits: 0, unit: '°', onInput: function (v) { u = v; run = false; } });
    var m = api.choice({ label: 'מה מציגים', options: [{ value: 'heat', label: 'החום שכדור הארץ פולט' }, { value: 'light', label: 'אור השמש שהוא מחזיר' }], value: 'heat', onChange: function (v) { what = v; } });
    api.button('ההקפה הבאה', function () { node -= 24.7; if (!L.STILL) { u = 0; run = true; } });
    var say = L.say(api); H.onMap(function () { cache = {}; api.redraw(); });
    api.note('מדידות אמיתיות מהחלל, ממוצע של מרץ 2018 (נאס"א, CERES). הגרף מראה מה מגיע אל הצד של הלוויין שפונה למטה, בגובה 700 קילומטר.');
    api.onState(function (q) { run = false; if (q.u != null) { u = q.u; s.set(u); } if (q.what) { what = q.what; m.set(q.what); } if (q.node != null) node = q.node; });
    L.alive(api, function (dt) { if (!run) return false; u += dt * 45; if (u >= 360) { u = 360; run = false; } s.roll(u); });
    var cache = {};
    function sunLon() { var d = H.track(180, node)[0]; return d + 22.5; }      /* the southbound pass crosses the equator at 10:30 */
    /* watts for each square meter of the side that looks down: heat, and sunlight sent back */
    function at(v) {
      var key = Math.round(node * 10) + '/' + v; if (cache[key]) return cache[key]; var p = H.track(v, node), sl = sunLon(), a = 0, b = 0, w = 0, i, j;
      for (i = -2; i <= 2; i++) for (j = -2; j <= 2; j++) { var la = K.clamp(p[1] + i * 7, -89, 89), lo = p[0] + j * 7 / Math.max(0.2, Math.cos(la * D)), g = Math.exp(-(i * i + j * j) / 3), z = Math.cos(la * D) * Math.cos((lo - sl) * D); a += g * H.olr(lo, la); b += g * H.alb(lo, la) * Math.max(0, z) * H.SUN; w += g; }
      return (cache[key] = [a / w * F, b / w * F]);
    }
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.52, 0.6), A = G[0], R = G[1], sm = L.small(cv), p = H.track(u, node), sl = sunLon(), k, v = at(Math.round(u / 2) * 2), Rr = Math.min(A.w, A.h - (sm ? 26 : 34)) * 0.45, cx = A.x + A.w / 2, cy = A.y + (A.h - (sm ? 22 : 30)) / 2 + 4;
      ctx.clearRect(0, 0, cv.w, cv.h);
      var proj = ball(ctx, cx, cy, Rr, p[0] + 12, p[1] * 0.45, function (lon, lat) {
        if (what === 'heat') return pal(H.olr(lon, lat)); var z = Math.max(0, Math.cos(lat * D) * Math.cos((lon - sl) * D)), a = Math.min(1, H.alb(lon, lat) * z * 1.75); return [18 + 237 * a, 26 + 226 * a, 44 + 200 * a];
      });
      H.coast(ctx, proj, what === 'heat' ? 'rgba(20,10,30,0.55)' : 'rgba(150,200,255,0.4)', 1);
      var seg = null; for (k = 0; k <= 360; k += 4) { var q = H.track(k, node), P = proj(q[0], q[1], 1.05); if (P[2]) { if (!seg) seg = []; seg.push(P); } if (!P[2] || k === 360) { if (seg) L.curve(ctx, seg, 'rgba(255,255,255,0.75)', 1.6, [5, 5]); seg = null; } }
      P = proj(p[0], p[1], 1.05); K.ring(ctx, P[0], P[1], 11, '#ffffff', 2); K.dot(ctx, P[0], P[1], 5, C.you);
      [[14, 23, 'הסהרה'], [21, 5, 'יערות הגשם'], [118, -3, 'עננים גבוהים'], [100, -80, 'אנטארקטיקה'], [-85, 38, 'ארצות הברית'], [-140, 5, 'האוקיינוס השקט'], [135, -25, 'אוסטרליה']].forEach(function (a) { var q = proj(a[0], a[1]); if (q[2] && Math.hypot(q[0] - cx, q[1] - cy) < Rr * 0.86 && Math.hypot(q[0] - P[0], q[1] - P[1]) > 26) L.pill(ctx, a[2], q[0], q[1], '#fff', { h: 18, bg: 'rgba(6,11,20,0.5)' }); });
      /* the ruler of the map */
      var lw = Math.min(170, A.w * 0.5), lx = A.x + (A.w - lw) / 2, ly = A.y + A.h - (sm ? 14 : 18); for (k = 0; k < lw; k++) { var c = what === 'heat' ? pal(110 + 220 * k / lw) : [18 + 237 * k / lw, 26 + 226 * k / lw, 44 + 200 * k / lw]; L.rect(ctx, lx + k, ly, 1.5, 7, 'rgb(' + c.map(Math.round).join(',') + ')'); }
      K.text(ctx, what === 'heat' ? 'מעט' : 'חשוך', lx - 8, ly + 4, C.muted, K.SMALL, 'right', true); K.text(ctx, what === 'heat' ? 'הרבה' : 'בהיר', lx + lw + 8, ly + 4, C.muted, K.SMALL, 'left', true);
      var P2 = L.graph(ctx, { x: R.x + 4, y: R.y + (sm ? 2 : 26), w: R.w - 10, h: sm ? R.h - 4 : R.h * 0.62 }, { x: [0, 360], y: [0, 400], xt: [0, 90, 180, 270, 360], yt: [0, 100, 200, 300, 400], fx: function (v) { return v + '°'; }, xn: sm ? null : 'מקום במסלול', yn: sm ? null : 'ואט לכל מטר רבוע', pad: [38, sm ? 6 : 26, 10, sm ? 20 : 36] }, C), a1 = [], b1 = [];
      for (k = 0; k <= 360; k += 4) { var w = at(k); a1.push([P2.X(k), P2.Y(w[0])]); b1.push([P2.X(k), P2.Y(w[1])]); }
      L.area(ctx, b1, P2.y1, 'rgba(207,227,255,0.12)'); L.curve(ctx, b1, '#cfe3ff', 2.5); L.curve(ctx, a1, '#f0784a', 2.5); K.line(ctx, P2.X(u), P2.y0, P2.X(u), P2.y1, 'rgba(255,255,255,0.35)', 1); K.dot(ctx, P2.X(u), P2.Y(v[0]), 5, '#f0784a'); K.dot(ctx, P2.X(u), P2.Y(v[1]), 5, '#cfe3ff');
      if (sm) { K.text(ctx, 'אור שחוזר', P2.x1 - 4, P2.y0 + 10, '#cfe3ff', K.SMALL, 'right', true); for (w = 0, k = 0; k <= 40; k += 8) w = Math.max(w, at(k)[0]); K.text(ctx, 'חום', P2.x0 + 6, P2.Y(w) - 11, '#f0784a', K.SMALL, 'left', true); }
      else { var y = R.y + R.h * 0.8, W = R.w - 40; L.meter(ctx, R.x + 20, y, W, 'החום של כדור הארץ', K.fmt(v[0], 0) + ' ואט', v[0] / 400, '#f0784a', C); L.meter(ctx, R.x + 20, y + R.h * 0.1, W, 'אור שמש שחוזר ממנו', K.fmt(v[1], 0) + ' ואט', v[1] / 400, '#cfe3ff', C); }
      say('אל הצד שפונה למטה מגיעים כאן <b>' + K.fmt(v[0], 0) + '</b> ואט לכל מטר רבוע של חום, ועוד <b>' + K.fmt(v[1], 0) + '</b> של אור שמש שחוזר.');
    });
  });

  /* =====================================================================================
     3. The Sun through the year.
     ===================================================================================== */
  Campus.sim('t2-year', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.56), MO = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'], ML = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    function date(d) { var m = 0; d = Math.round(d); while (m < 11 && d > ML[m]) { d -= ML[m]; m++; } return d + ' ב' + MO[m]; }
    var s = api.slider({ label: 'היום בשנה', min: 1, max: 365, step: 1, value: 3, format: function (v) { return date(v); } });
    var say = L.say(api);
    api.note('הסטייה של המסלול ממעגל מוגדלת פי 10, והגדלים של השמש ושל כדור הארץ אינם לפי המידה. המספרים מחושבים מהמרחק האמיתי.');
    api.onState(function (q) { if (q.d) s.set(q.d); });
    function dist(d) { return 1 - 0.0167 * Math.cos(2 * Math.PI * (d - 3) / 365.25); } function flux(d) { return H.SUN / Math.pow(dist(d), 2); }
    S.onPhotos(function () { api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.56, 0.58), A = G[0], R = G[1], sm = L.small(cv), d = s.value, k, cam = S.orbitCam({ x: A.x, y: A.y, w: A.w, h: A.h, yaw: 90, pitch: 34, dist: 5.4, fov: 32, at: [0.2, 0, 0], upz: 1 });      /* the middle of the orbit, not the Sun, stands in the middle */
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.6 });
      function pos(v) { var a = 2 * Math.PI * (v - 3) / 365.25, r = 1.22 * (1 - 0.167 * Math.cos(a)); return [-r * Math.cos(a), -r * Math.sin(a), 0]; }
      var pts = []; for (k = 0; k <= 365; k += 5) pts.push(pos(k)); pts.push(pos(365.25)); S.path(ctx, cam, pts, 'rgba(255,255,255,0.35)', 1.6);
      var o = cam.at([0, 0, 0]), sr = sm ? 20 : 30, g = ctx.createRadialGradient(o[0], o[1], 2, o[0], o[1], sr * 3); g.addColorStop(0, '#fffbe8'); g.addColorStop(0.3, '#ffe08a'); g.addColorStop(0.36, 'rgba(255,190,70,0.5)'); g.addColorStop(1, 'rgba(255,160,40,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(o[0], o[1], sr * 3, 0, 7); ctx.fill();
      var e = pos(d), tilt = S.turn([0, 1, 0], -23.4), to = S.scale(e, -1);
      S.path(ctx, cam, [S.scale(e, 0.2), S.scale(e, 0.8)], 'rgba(255,211,107,0.7)', 2);
      S.draw(ctx, { cam: cam, items: [S.earthBall(e, 0.25, S.mul(tilt, S.turn([0, 0, 1], d * 40)))], sun: to, shadow: 0, amb: 0.05 });
      var ax = S.apply(tilt, [0, 0, 1]); S.path(ctx, cam, [S.add(e, ax, 0.28), S.add(e, ax, 0.42)], '#fff', 2); S.path(ctx, cam, [S.add(e, ax, -0.28), S.add(e, ax, -0.42)], '#fff', 2);
      var pe = cam.at(e); L.pill(ctx, K.fmt(dist(d) * 149.6, 1) + ' מיליון ק"מ', pe[0], pe[1] + (sm ? 34 : 52), C.text, { 'in': A });
      var north = S.dot(ax, S.unit(to)); L.pill(ctx, north > 0.2 ? 'קיץ בצפון' : north < -0.2 ? 'חורף בצפון' : 'אביב או סתיו', pe[0], pe[1] - (sm ? 36 : 56), north > 0.2 ? '#ffb35c' : north < -0.2 ? C.a : C.muted, { 'in': A });
      var P = L.graph(ctx, { x: R.x + 6, y: R.y + (sm ? 4 : 30), w: R.w - 14, h: sm ? R.h - 10 : R.h * 0.62 }, { x: [1, 365], y: [1300, 1420], xt: [15, 105, 196, 288], yt: [1320, 1361, 1400], fx: function (v) { return MO[Math.floor(v / 30.5)]; }, yn: sm ? null : 'אור השמש, ואט לכל מטר רבוע', pad: [46, sm ? 8 : 28, 10, 24] }, C);
      L.curve(ctx, L.trace(P, flux, 1, 365, 90), C.you, 3); K.line(ctx, P.X(d), P.y0, P.X(d), P.y1, 'rgba(255,255,255,0.3)', 1); K.dot(ctx, P.X(d), P.Y(flux(d)), 6, '#fff');
      if (!sm) { var x = R.x + 20, W = R.w - 40, y = R.y + R.h * 0.82; K.text(ctx, 'הכנפיים של הלוויין שלנו', x + W, y, C.muted, K.SMALL, 'right', true); K.text(ctx, K.fmt(487 * flux(d) / H.SUN, 0) + ' ואט חשמל', x + W, y + 26, C.you, '800 20px "Noto Sans Hebrew", sans-serif', 'right', true); }
      say('ב-' + date(d) + ' מגיעים מהשמש <b>' + K.fmt(flux(d), 0) + '</b> ואט לכל מטר רבוע, ' + (Math.abs(flux(d) / H.SUN - 1) < 0.003 ? 'כמו בממוצע השנתי.' : '<b>' + K.fmt(Math.abs(flux(d) / H.SUN - 1) * 100, 1) + '%</b> ' + (flux(d) > H.SUN ? 'יותר' : 'פחות') + ' מהממוצע.'));
    });
  });

  /* =====================================================================================
     4. What becomes of every watt of the satellite.
     ===================================================================================== */
  Campus.sim('t2-watts', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), t = 0, mode = 'cam';
    var DEV = { computer: ['המחשב', 40], att: ['בקרת מצב', 60], rx: ['המקלט', 10], pow: ['מערכת החשמל', 15], camera: ['המצלמה', 200], tx: ['המשדר', 150], heat: ['המחממים', 50] }, BASE = ['computer', 'att', 'rx', 'pow'], MODE = { idle: ['רק מקיף', []], cam: ['מצלם', ['camera']], tx: ['משדר תמונות', ['tx']], heat: ['מחמם את עצמו', ['heat']], avg: ['בממוצע', ['camera', 'tx', 'heat']] }, MEAN = { camera: 30, tx: 15, heat: 30 };      // on average: the camera works 15% of the time, the transmitter 10%, the heaters 60%
    var PART = { computer: ['computer'], att: ['w1', 'w2', 'w3', 'w4'], rx: ['gyro'], pow: ['battery'], camera: ['tube', 'camera'], tx: ['tx', 'dish'], heat: ['tank'] };
    var m = api.choice({ label: 'מה הלוויין עושה', options: Object.keys(MODE).map(function (k) { return { value: k, label: MODE[k][0] }; }), value: 'cam', onChange: function (v) { mode = v; } });
    var ef = api.slider({ label: 'נצילות המשדר', min: 5, max: 60, step: 5, value: 20, digits: 0, unit: '%' });
    var say = L.say(api), view = L.view(api, cv, { yaw: 52, pitch: 20, dist: 5.4, fov: 34, at: [0, 0, 0.05] });
    api.note('ההספקים הם אלה מהפרק על מקורות אנרגיה. הנצילות היא חלק החשמל שהופך לגלי רדיו. גם גלי הרדיו של המשדר הם אנרגיה שעוזבת, ורק היא לא נשארת כחום.');
    api.onState(function (s) { if (s.at) { mode = s.at; m.set(s.at); } if (s.ef) ef.set(s.ef); });
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.54, 0.54), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), on = BASE.concat(MODE[mode][1]), avg = mode === 'avg', glow = {}, tot = 0, radio = on.indexOf('tx') < 0 ? 0 : watts('tx') * ef.value / 100, k;
      function watts(d) { return avg && MEAN[d] || DEV[d][1]; }
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.5 }); on.forEach(function (d) { tot += watts(d); });
      var cols = { computer: H.col(45), att: H.col(38), rx: H.col(28), pow: H.col(32), camera: H.col(avg ? 35 : 90), tx: H.col(avg ? 30 : 85), heat: H.col(avg ? 35 : 60) }; on.forEach(function (d) { PART[d].forEach(function (p) { glow[p] = cols[d]; }); });
      S.draw(ctx, { cam: cam, items: S.sat({ open: 1, wing: 20, glow: glow, dish: [40, 20], spin: [t * 90, t * 80, -t * 85, -t * 95] }), sun: [0.4, 0.5, -0.7], shine: 0.4, amb: 0.3 });
      on.forEach(function (d) { var pl = { computer: [0.3, -0.3, 0.12], att: [0, 0, -0.36], rx: [-0.3, 0.3, 0], pow: [0.3, 0.3, 0.12], camera: [0, 0, 0.8], tx: [0.3, -0.3, 0.38], heat: [-0.22, 0, 0.22] }[d], n = Math.max(1, Math.round(watts(d) / 30)), P = cam.at(pl); for (k = 0; k < n; k++) { var a = k * 2 * Math.PI / n + pl[0] * 5, u = (t * 0.6 + k / n) % 1, r0 = 10 + u * (sm ? 24 : 44); ctx.save(); ctx.globalAlpha = 1 - u; K.dot(ctx, P[0] + r0 * Math.cos(a), P[1] + r0 * Math.sin(a), 3, cols[d]); ctx.restore(); } });
      if (radio) { var o = cam.at([0.33, -0.3, 0.86]), dir = cam.at([1.3, -0.9, 1.9]); for (k = -1; k <= 1; k++) H.ray(ctx, o[0] + k * 8, o[1] + 6, o[0] + (dir[0] - o[0]) * 0.75 + k * 22, o[1] + (dir[1] - o[1]) * 0.75, C.a, 2.4, t * 2, { len: 12 }); }
      var x = R.x + 16, W = R.w - 32, y = R.y + (sm ? 10 : 24), st = cv.low ? Math.min(32, (R.h - 64) / on.length) : sm ? Math.min(19, (R.h - 40) / (on.length + 1)) : Math.min(34, (R.h * 0.62) / on.length);
      if (!sm) K.text(ctx, avg ? 'חשמל שנצרך בממוצע' : 'חשמל שנצרך עכשיו', x + W, y - 4, C.muted, K.SMALL, 'right', true); y += sm ? 0 : 22;
      on.forEach(function (d, i) { var Y = y + i * st, w = watts(d), bw = W * (sm ? 0.3 : 0.4) * w / 200; K.text(ctx, DEV[d][0], x + W, Y, C.text, K.SMALL, 'right', true); L.round(ctx, x + W * 0.52 - bw, Y - 5, bw, 10, 4, cols[d]); K.text(ctx, w + ' ואט', x + W * 0.52 - bw - 6, Y, C.muted, K.NUMS, 'right', true); });
      var yb = R.y + R.h - (sm ? 24 : R.h * 0.2), wh = W * (tot - radio) / tot; L.inside(ctx, { x: x, y: yb, w: W, h: sm ? 16 : 22 }, function () { L.rect(ctx, x, yb, W, 22, '#ff8a4a'); if (radio) L.rect(ctx, x, yb, W - wh, 22, C.a); }, 6); var hot = ': ' + K.fmt(tot - radio, 0) + ' ואט', out = !radio ? '' : sm ? 'רדיו: ' + K.fmt(radio, 0) : 'יוצא כרדיו: ' + K.fmt(radio, 0) + ' ואט', name = sm && out && L.wide(ctx, 'חום בתוך הלוויין' + hot + out, K.LABEL) > W - 20 ? 'חום' : 'חום בתוך הלוויין';      /* the two stand in one line there: a short name where it has no room */
      K.text(ctx, name + hot, x + W - 8, yb - 12, '#ff9c66', K.LABEL, 'right', true); if (out) K.text(ctx, out, x, sm ? yb - 12 : yb + 40, C.a, K.LABEL, 'left', true);
      if (!sm) K.text(ctx, 'סך הכול: ' + K.fmt(tot, 0) + ' ואט', x + W, yb + 40, C.muted, K.SMALL, 'right', true);
      say((avg ? 'בממוצע נכנסים ' : 'נכנסים ') + K.fmt(tot, 0) + ' ואט של חשמל, ומתוכם <b>' + K.fmt(tot - radio, 0) + ' ואט</b> נשארים כחום' + (radio ? ' ו-<b>' + K.fmt(radio, 0) + '</b> יוצאים כגלי רדיו.' : '. שום דבר אחר לא יוצא.'));
    });
  });
})();
