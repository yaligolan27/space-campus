/* Topic 6: to see without the Sun. A real fire through its smoke, how a radar sees, a real flood under the clouds, and an antenna that is
   built by flying. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, E = window.Eye, D = L.D;

  /* =====================================================================================
     1. A real fire: natural colours against short-wave infrared, and where a hot body shines.
     ===================================================================================== */
  /* light of a black body: W for a square metre, a unit of solid angle and a micrometre. um: wavelength, T: kelvin */
  function body(um, T) { return 1.191e8 / Math.pow(um, 5) / (Math.exp(Math.min(700, 14388 / um / T)) - 1); }
  function sunlit(um) { return body(um, 5772) * 6.8e-5 / Math.PI * 0.15 * 0.7; }      /* sunlight that a dark ground sends back */
  Campus.sim('t6-fire', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), x = 0.5, T = 700, box = null;
    var st = api.slider({ label: 'חום של הלהבה', min: 20, max: 1100, step: 10, value: T, digits: 0, unit: '°', onInput: function (v) { T = v; } });
    var say = L.say(api); api.note('שריפת דיקסי בקליפורניה, 23 ביולי 2021 (Sentinel-2). מימין לקו: פסים בתת-אדום הקצר, 2.2 ו-0.86 מיקרון, ואור אדום. החישוב מניח גוף שחור, שמש בגובה 45 מעלות וקרקע שמחזירה 15%.');
    api.onState(function (q) { if (q.x != null) x = q.x; if (q.t != null) { T = q.t; st.set(q.t); } });
    api.grab(cv, [{ at: function () { return box ? [box.x + box.w * x, box.y + box.h / 2] : null; }, set: function (X) { if (box) x = K.clamp((X - box.x) / box.w, 0.02, 0.98); api.redraw(); }, r: 34 }], { hint: 'גררו את הקו' });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.56, 0.55), sm = G[2], low = cv.low, gb = cv.h * (low ? 0.54 : 0.6), A = G[0], R = G[1], im = S.shot('see-fire', function () { api.redraw(); }); ctx.clearRect(0, 0, cv.w, cv.h); var P = E.place(sm ? A : { x: 0, y: 0, w: A.w - 6, h: cv.h }, 640, 400, 'fill', 0.62, 0.5); box = P.box; if (!im) { E.wait(ctx, A, C); return; }
      var X = box.x + box.w * x; E.show(ctx, im, P, true, [0, 0, 640, 400]); ctx.save(); ctx.beginPath(); ctx.rect(X, box.y, box.x + box.w - X, box.h); ctx.clip(); E.show(ctx, im, P, true, [0, 400, 640, 400]); ctx.restore(); E.curtain(ctx, P, X);
      if (x > 0.2) L.pill(ctx, 'מה שהעין רואה', X - 12, box.y + 18, C.text, { align: 'right', h: 21, 'in': box }); if (x < 0.8) L.pill(ctx, 'תת-אדום קצר', X + 12, box.y + 18, C.b, { align: 'left', h: 21, 'in': box }); L.bar(ctx, box.x + 14, box.y + box.h - 14, 75 / P.k, 70, '#FFFFFF');
      var kel = T + 273, pk = 2898 / kel, sh = sunlit(2.2) / body(2.2, kel), part = sh * 400, Q = L.graph(ctx, sm ? { x: R.x, y: R.y, w: R.w, h: R.h } : { x: R.x, y: 0, w: R.w, h: gb }, { x: [0.4, 20], y: [0.01, 1e5], xlog: true, ylog: true, xt: [0.5, 1, 2, 5, 10, 20], yt: [], fx: function (v) { return String(v); }, xn: sm ? '' : 'אורך הגל, מיקרון', xu: 'מיקרון', yn: sm ? '' : 'עוצמת האור', pad: sm ? [10, 20, 10, 20] : [14, low ? 22 : 30, 12, 40] }, C);
      ctx.save(); ctx.beginPath(); ctx.rect(Q.x0, Q.y0, Q.x1 - Q.x0, Q.y1 - Q.y0); ctx.clip(); [[0.4, 0.7, 'rgba(120,190,255,0.22)'], [2.1, 2.3, 'rgba(255,150,90,0.35)']].forEach(function (b) { ctx.fillStyle = b[2]; ctx.fillRect(Q.X(b[0]), Q.y0, Q.X(b[1]) - Q.X(b[0]), Q.y1 - Q.y0); });
      function path(f) { var o = [], u, y; for (u = 0.4; u <= 20; u *= 1.05) { y = f(u); if (y > 0.011 && y < 9e4) o.push([Q.X(u), Q.Y(y)]); } return o; } L.curve(ctx, path(sunlit), C.you, 2, [5, 4]); L.curve(ctx, path(function (u) { return body(u, 293); }), C.a, 2, [5, 4]); L.curve(ctx, path(function (u) { return body(u, kel); }), C.b, 3); ctx.restore();
      if (pk < 19) { var ym = body(pk, kel); K.dot(ctx, Q.X(pk), Q.Y(K.clamp(ym, 0.011, 9e4)), 5, C.b); if (!low) L.pill(ctx, 'השיא: ' + K.fmt(pk, 1) + ' מיקרון', Q.X(pk), Q.Y(K.clamp(ym, 0.011, 9e4)) - 15, C.b, { h: 19, 'in': { x: Q.x0, y: Q.y0, w: Q.x1 - Q.x0, h: Q.y1 - Q.y0 } }); }
      K.text(ctx, 'אור העין', Math.max(Q.X(0.53), Q.x0 + 3 + L.wide(ctx, 'אור העין', K.SMALL) / 2), low ? Q.y0 - 10 : Q.y1 - 10, '#9fd0ff', K.SMALL, 'center', true); K.text(ctx, '2.2', Q.X(2.2), Q.y1 - 10, '#ffb68a', K.SMALL, 'center', true);
      var how = part > 400 ? 'לא מורגש' : part >= 10 ? K.fmt(part, 0) + ' מ"ר' : part >= 0.95 ? K.fmt(part, 1) + ' מ"ר' : K.fmt(part, 2) + ' מ"ר';
      if (!sm) { L.legend(ctx, [[C.b, 'הלהבה'], [C.you, 'אור שמש שחוזר'], [C.a, 'קרקע ב-20°']], R.x + R.w - 12, gb + (low ? 10 : 16), R.x, C); L.rows(ctx, R.x + 14, gb + (low ? 50 : 66), R.w - 26, [['השיא של הלהבה', K.fmt(pk, 1) + ' מיקרון', C.b], ['אש שמכפילה את האור בפיקסל', how, part <= 400 ? C.c : C.muted]], C, low ? 21 : 27); K.text(ctx, low ? 'פיקסל של 20 מטר, בפס של 2.2 מיקרון' : 'פיקסל של 20 על 20 מטר, בפס של 2.2 מיקרון', R.x + R.w - 12, gb + (low ? 94 : 122), C.muted, K.SMALL, 'right', true); }
      say('גוף בחום של ' + T + ' מעלות זורח הכי חזק ב-<b>' + K.fmt(pk, 1) + '</b> מיקרון. ' + (part > 400 ? 'בפס של 2.2 מיקרון הוא לא מורגש ליד אור השמש.' : 'מספיקים <b>' + how.replace(' מ"ר', '</b> מ"ר') + ' בוערים כדי להכפיל את האור של פיקסל של 20 מטר.'));
    });
  });

  /* =====================================================================================
     2. The echo: what a surface does with a pulse that comes from the side.
     ===================================================================================== */
  var WAVES = { '3.1': 3.1, '5.5': 5.5, '24': 24 };
  /* Real surfaces, cut open along the plane of the beam (tools/figures3d/echo.py): the height of their bumps in millimetres, from which to which. A picture is
     1.96 metres wide; its beam lands 42% from its left side, and the surface there is 56.5% below its top. The yard with its house is ten times larger. */
  var LAND = [['echo-lake', 1, 2.3, 'מים שקטים'], ['echo-sand', 3.2, 6, 'חול לח'], ['echo-stones', 8, 17, 'חלוקי נחל'], ['echo-soil', 22, 60, 'אדמה חרושה']], RADAR = null;
  Campus.sim('t6-echo', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), g = 2, w = '5.5', house = false, night = false, flood = false, time = 0.5, GOLD = '#ffcf6b', TEAL = '#7df0d0', back = null, sky = document.createElement('canvas'), air = sky.getContext('2d'); sky.width = 2; sky.height = 256; sky.ground = 'map';
    var sg = L.log(api, { label: 'גובה הבליטות', min: 1, max: 60, value: 2, unit: 'מ"מ', format: function (v) { return E.n(v, v < 9.95 ? 1 : 0); }, onInput: function (v) { g = v; } }), cw = api.choice({ label: 'אורך הגל', options: ['3.1', '5.5', '24'].map(function (k) { return { value: k, label: k + ' ס"מ' }; }), value: w, onChange: function (v) { w = v; } }), th = api.toggle({ label: 'קיר של בית', value: false, onChange: function (v) { house = v; } }), tn = api.toggle({ label: 'לילה ועננים', value: false, onChange: function (v) { night = v; } });
    var say = L.say(api); api.note('הגלים והקרקע באותו קנה מידה. ליד הבית הכול קטן פי עשרה, ושם המרחק בין הגלים אינו בקנה מידה. הלוויין רחוק 700 ק"מ. משטח נחשב חלק כשהבליטות שלו קטנות משמינית אורך הגל, חלקי קוסינוס הזווית (35 מעלות). עוצמת ההד בדציבלים, כמו בתמונות של Sentinel-1.');
    api.onState(function (q) { if (q.g) { g = q.g; sg.set(q.g); } if (q.w) { w = String(q.w); cw.set(w); } if (q.house != null) { house = q.house; th.set(q.house); } if (q.night != null) { night = q.night; tn.set(q.night); } if (q.flood != null) flood = q.flood; });      /* flood: water stands in the street before the house. The film of the topic shows it, no control does */
    L.alive(api, function (dt) { time = (time + dt * 0.2) % 1; });
    S.onPhotos(function () { api.redraw(); }); function shot(n) { return S.shot(n, function () { api.redraw(); }); }
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), W = cv.w, H = cv.h, lam = WAVES[w], lim = lam * 10 / 8 / Math.cos(35 * D), r = g / lim, rough = house ? 0 : 1 / (1 + Math.pow(1 / r, 2.2)), db = house ? 2 : -24 + 17.5 * rough, ux = Math.sin(35 * D), uy = Math.cos(35 * D);
      var s = Math.max(W / 1.95, 330), f = s * 1.96 / 1500, foot = K.clamp(H * 0.31, sm ? 92 : 104, Math.min(300 * f, 158)), gy = Math.round(H - foot), x0 = W * (sm ? 0.47 : 0.42), i, k; ctx.clearRect(0, 0, W, H);
      /* the sky, the far hills and the ground. The sky is a picture of its own, so that what stands on the scene keeps the colours of the night in the light mode too */
      var hor = gy - 167 * f, hills = shot('echo-hills'), clouds = shot('echo-clouds'), any = false, tone = air.createLinearGradient(0, 0, 0, 256); (night ? ['#02050d', '#0a1424', '#1a2a40'] : ['#2f6cb0', '#6fa4d6', '#c9dff0']).forEach(function (c, k) { tone.addColorStop([0, 0.55 * gy / H, gy / H][k], c); }); air.fillStyle = tone; air.fillRect(0, 0, 2, 256); ctx.drawImage(sky, 0, 0, W, H);
      if (night) for (i = 0; i < 70; i++) K.dot(ctx, L.rnd(i, 1) * W, L.rnd(i, 2) * gy * 0.7, 0.5 + 0.7 * Math.pow(L.rnd(i, 3), 3), 'rgba(255,255,255,' + (0.35 + 0.5 * L.rnd(i, 4)).toFixed(2) + ')');
      else { var sx = W * (sm ? 0.8 : 0.7), sy = Math.max(20, H * 0.1), gl = ctx.createRadialGradient(sx, sy, 2, sx, sy, 74); gl.addColorStop(0, 'rgba(255,250,228,1)'); gl.addColorStop(0.12, 'rgba(255,248,220,0.95)'); gl.addColorStop(0.2, 'rgba(255,244,205,0.35)'); gl.addColorStop(1, 'rgba(255,244,205,0)'); ctx.fillStyle = gl; ctx.fillRect(sx - 74, sy - 74, 148, 148); }
      ctx.imageSmoothingQuality = 'high'; if (hills) ctx.drawImage(hills, x0 - 630 * f, hor - 230 * f, 1500 * f, 310 * f);
      if (night && clouds) { var cw_ = Math.max(W * 0.98, 460), ch = cw_ * clouds.height / clouds.width, cy = Math.max(sm ? 40 : 60, (hor - 60 * f) * 0.5 - ch * 0.25); if (!back || back.src !== clouds) { back = document.createElement('canvas'); back.src = clouds; back.width = clouds.width; back.height = clouds.height; var b = back.getContext('2d'); b.drawImage(clouds, 0, 0); b.globalCompositeOperation = 'source-atop'; b.fillStyle = 'rgba(14,24,46,0.58)'; b.fillRect(0, 0, back.width, back.height); } ctx.globalAlpha = 0.94; ctx.drawImage(back, (W - cw_) / 2, cy, cw_, ch); ctx.globalAlpha = 1; }
      function land(n, a, top, rows) { var im = shot(n); if (!im || a <= 0) return; any = true; ctx.globalAlpha = a; ctx.drawImage(im, x0 - 0.42 * 1500 * f, gy - top * f, 1500 * f, rows * f); ctx.globalAlpha = 1; }
      var name = LAND[LAND.length - 1][3]; if (house) { land('echo-house', 1, 695.5, 1000); if (flood) { ctx.save(); ctx.beginPath(); ctx.rect(0, hor, x0, H - hor); ctx.clip(); land('echo-lake', 1, 395.5, 700); ctx.restore(); } } else for (i = 0; i < LAND.length; i++) { var q = LAND[i], n = LAND[i + 1]; if (g <= q[2] || !n) { land(q[0], 1, 395.5, 700); name = q[3]; break; } if (g < n[1]) { k = Math.log(g / q[2]) / Math.log(n[1] / q[2]); land(q[0], 1, 395.5, 700); land(n[0], k, 395.5, 700); name = k < 0.5 ? q[3] : n[3]; break; } }
      if (!any || !hills) ctx.canvas.waits = true;
      if (night) { var dk = ctx.createLinearGradient(0, hor - 270 * f, 0, hor - 170 * f); dk.addColorStop(0, 'rgba(2,6,16,0)'); dk.addColorStop(1, 'rgba(2,6,16,0.62)'); ctx.fillStyle = dk; ctx.fillRect(0, hor - 270 * f, W, H); if (house) { ctx.fillStyle = '#ffd98a'; [[1.6, 0.95, 1.3], [5.4, 3, 1.35]].forEach(function (p) { [-0.225, 0.225].forEach(function (d) { ctx.fillRect(x0 + (p[0] + d - 0.2) * s / 10, gy - (p[1] + p[2] - 0.06) * s / 10, 0.4 * s / 10, (p[2] - 0.12) * s / 10); }); }); } }
      /* the beam: from the satellite, far away on the left, to the ground */
      var L1 = Math.min((x0 - (sm ? 46 : 66)) / ux, (gy - (sm ? 40 : 58)) / uy), ax = x0 - ux * L1, ay = gy - uy * L1, wd = Math.min(sm ? 30 : 44, 0.105 * s), gap = house ? (sm ? 13 : 16) : lam / 100 * s, N = Math.max(4, Math.min(8, Math.ceil(130 / gap))), slip = 0.75 * wd, wide = house ? 1.8 * wd : wd;
      function half(q) { return wd + (wide - wd) * K.clamp(q / L1, 0, 1.4); }      /* half the width of the beam, at a way q from the satellite */
      function strip(px, py, vx, vy, mx, my, from, to, c0, c1, way, a, col) { ctx.save(); ctx.fillStyle = col; ctx.globalAlpha = a; ctx.beginPath(); [[from, c0], [to, c0], [to, c1], [from, c1]].forEach(function (q, i) { var h = half(way(q[0])) * q[1]; ctx[i ? 'lineTo' : 'moveTo'](px + vx * q[0] + mx * h, py + vy * q[0] + my * h); }); ctx.closePath(); ctx.fill(); ctx.restore(); }
      function front(px, py, vx, vy, mx, my, q, c0, c1, way, a, col) { if (a <= 0.02) return; var cx = px + vx * q, cy = py + vy * q, h = half(way(q)); ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(cx + mx * h * c0, cy + my * h * c0); ctx.lineTo(cx + mx * h * c1, cy + my * h * c1); ctx.strokeStyle = 'rgba(3,8,18,0.5)'; ctx.lineWidth = sm ? 4 : 5; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = sm ? 2 : 2.6; ctx.stroke(); ctx.globalAlpha = 1; }
      function down(q) { return q; } function back_(q) { return L1 - q; } function there() { return L1; }
      var out = L1 * 1.02, all = L1 + out + (N - 1) * gap, head = time * all, fold = wide * uy / ux; ctx.lineCap = 'round';
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, house ? x0 : W, gy + 1); ctx.clip();
      if (house) { strip(ax, ay, ux, uy, uy, -ux, 0, L1 + wide, -1, 0, down, 0.16, GOLD); strip(x0, gy, ux, -uy, -uy, -ux, -wide, fold, 0, 1, there, 0.16, GOLD); strip(x0, gy, -ux, -uy, uy, -ux, -wide, L1, 0, 1, back_, 0.24, TEAL); }
      else { strip(ax, ay, ux, uy, uy, -ux, 0, L1 + slip, -1, 1, down, 0.13, GOLD); strip(x0, gy, ux, -uy, uy, ux, -slip, L1 * 1.1, -1, 1, there, 0.13 * (1 - rough), GOLD); strip(x0, gy, -ux, -uy, uy, -ux, 0, L1, -1, 1, there, 0.17 * rough, TEAL); }
      for (k = 0; k < N; k++) {
        var p = head - k * gap, dim = 1 - 0.07 * k; if (p < 0) continue;
        if (p < L1 + (house ? wide : slip)) front(ax, ay, ux, uy, uy, -ux, p, -1, house ? 0 : 1, down, 0.95 * dim * Math.min(1, p / 24 + 0.25), GOLD);
        var o = p - L1; if (o < -wide) continue; var far = Math.max(0, 1 - Math.max(0, o - out * 0.72) / (out * 0.3));
        if (house) { if (o < fold) front(x0, gy, ux, -uy, -uy, -ux, o, 0, 1, there, 0.95 * dim, GOLD); front(x0, gy, -ux, -uy, uy, -ux, o, 0, 1, back_, dim * far, TEAL); continue; }
        if (o < -slip) continue; front(x0, gy, ux, -uy, uy, ux, o, -1, 1, there, (1 - rough) * dim * far, GOLD);
        if (rough > 0.04 && o > 4) for (i = -170; i < -8; i += 6) { var way = Math.abs(i + 125) < 13, e = way ? 1 : 0.5; ctx.globalAlpha = rough * dim * far * e; ctx.beginPath(); ctx.arc(x0, gy, o, i * D, (i + 6.4) * D); ctx.strokeStyle = way ? TEAL : GOLD; ctx.lineWidth = way ? (sm ? 2.6 : 3.4) : 1.6; ctx.stroke(); ctx.globalAlpha = 1; }
      }
      ctx.restore();
      /* where the pulse goes: one arrow on, one back. In the corner of a wall and the ground it turns twice, and goes back the way it came */
      var al = sm ? 74 : 118; if (house) { var h5 = wide * 0.55, xg = x0 - h5 / uy, yw = gy - h5 / ux, a2 = Math.min(L1 * 0.74, sm ? 120 : 190); ctx.setLineDash([5, 5]); K.line(ctx, xg - ux * a2 * 0.8, gy - uy * a2 * 0.8, xg, gy, GOLD, 2.4); K.line(ctx, xg, gy, x0, yw, GOLD, 2.4); ctx.setLineDash([]); K.arrow(ctx, x0, yw, x0 - ux * a2, yw - uy * a2, TEAL, 3.4); K.dot(ctx, xg, gy, 4, GOLD); K.dot(ctx, x0, yw, 4, TEAL); }
      else { if (rough < 0.9) K.arrow(ctx, x0, gy, x0 + ux * al * (1.1 - rough * 0.8), gy - uy * al * (1.1 - rough * 0.8), GOLD, 3); if (rough > 0.1) K.arrow(ctx, x0, gy, x0 - ux * al * (0.25 + 0.75 * rough), gy - uy * al * (0.25 + 0.75 * rough), TEAL, 1.5 + 2 * rough); }
      /* the satellite, and how long the wave is beside the ground that it meets */
      var bw = sm ? 92 : 132, bh = sm ? 74 : 104; RADAR = RADAR || E.radar(12.3, 35, 40); S.draw(ctx, { cam: S.orbitCam({ x: ax - bw / 2, y: ay - bh / 2, w: bw, h: bh, yaw: 62, pitch: 16, dist: 34, at: [0, 0.2, 0.1], fov: 24 }), items: RADAR, sun: S.unit([0.5, 0.35, -0.9]), amb: night ? 0.3 : 0.42, shine: 0.5, shadow: 0 });
      if (!house) { var m = L1 * (sm ? 0.42 : 0.5), nx = -uy * (wd + 11), ny = ux * (wd + 11), qx = ax + ux * m + nx, qy = ay + uy * m + ny, g2 = gap / 2; K.line(ctx, qx - ux * g2, qy - uy * g2, qx + ux * g2, qy + uy * g2, '#FFFFFF', 2); [-g2, g2].forEach(function (v) { K.line(ctx, qx + ux * v - uy * 5, qy + uy * v + ux * 5, qx + ux * v + uy * 5, qy + uy * v - ux * 5, '#FFFFFF', 2); }); L.pill(ctx, w + ' ס"מ', qx - 8, qy + 4, '#FFFFFF', { align: 'right', h: 20, 'in': { x: 0, y: 0, w: W, h: gy } }); }
      /* on the face of the cut: what happened, and the pixel */
      var sq = Math.min(foot - (sm ? 40 : 46), sm ? 60 : 84), px = W - sq - (sm ? 14 : 24), py = gy + (foot - sq) / 2 + 2, v = Math.round(255 * Math.pow(K.clamp((db + 26) / 30, 0.02, 1), 0.8)), x1 = px - (sm ? 14 : 26); ctx.fillStyle = 'rgba(5,9,17,0.58)'; ctx.fillRect(0, gy + (sm ? 9 : 12), W, foot - (sm ? 9 : 12));
      L.rect(ctx, px, py, sq, sq, 'rgb(' + v + ',' + v + ',' + v + ')', 'rgba(255,255,255,0.75)'); K.text(ctx, 'הפיקסל', px + sq / 2, py - 10, C.muted, K.SMALL, 'center', true); K.text(ctx, db < -19 ? 'שחור' : db < -13 ? 'כהה' : db < -4 ? 'אפור' : 'לבן בוהק', px + sq / 2, py + sq + 12, C.you, K.SMALL, 'center', true);
      var ln = house ? [(flood ? 'קיר ומים' : 'קיר וקרקע') + ' יחד הם פינה', 'שתי קפיצות, והפולס חוזר ללוויין'] : r < 0.7 ? [name + ': חלק בעיני המכ"ם', 'הפולס קופץ הלאה, רחוק מהלוויין'] : r < 1.6 ? [name + ': בין חלק למחוספס', 'רוב הפולס הולך הלאה, ומעט חוזר'] : [name + ': מחוספס בעיני המכ"ם', 'הפולס מתפזר, וחלק ממנו חוזר']; if (!house) ln.push('חלק: בליטות עד ' + E.n(lim, lim < 9.95 ? 1 : 0) + ' מ"מ'); var st = Math.min(26, (foot - 22) / ln.length), y1 = gy + 12 + (foot - 12) / 2 - st * (ln.length - 1) / 2; ln.forEach(function (q, i) { K.text(ctx, q, x1, y1 + i * st, i ? C.muted : C.text, i ? K.SMALL : K.LABEL, 'right', true); });
      if (night) L.pill(ctx, 'לילה, עננים, ושום דבר לא השתנה', W / 2 + (sm ? 30 : 0), sm ? 16 : 22, TEAL, { h: 21, 'in': { x: 0, y: 0, w: W, h: gy } });
      say((house ? 'הפולס קופץ פעמיים וחוזר ישר אל הלוויין. ' : r < 0.7 ? 'המשטח חלק בשביל גל של ' + w + ' ס"מ, וכמעט כל הפולס קופץ הלאה. ' : 'המשטח מחוספס, והפולס מתפזר לכל הכיוונים. ') + 'עוצמת ההד: ' + (db < 0 ? 'מינוס ' : '') + '<b>' + K.fmt(Math.abs(db), 0) + '</b> דציבל.');
    });
  });

  /* =====================================================================================
     3. A real flood under the clouds: Porto Alegre, 11 May 2024, against an ordinary day.
     ===================================================================================== */
  Campus.sim('t6-flood', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), t = -15, show = 'new', W = 480, H = 346, sheet = E.sheet(W, H), was = '', km = 0.0642 * 0.0642, hist = null, N = W * H, res = [0, 0, 0], im8 = null;
    var st = api.slider({ label: 'כהה מזה נחשב מים', min: -24, max: -6, step: 0.5, value: t, format: function (v) { return 'מינוס ' + E.n(-v, 1); }, onInput: function (v) { t = v; } }), cs = api.choice({ label: 'מה רואים', options: [{ value: 'eye', label: 'מצלמה' }, { value: 'radar', label: 'מכ"ם' }, { value: 'new', label: 'מים חדשים' }], value: show, onChange: function (v) { show = v; } });
    var say = L.say(api); api.note('פורטו אלגרה, ברזיל. המצלמה: Sentinel-2, 11 במאי 2024. המכ"ם: Sentinel-1 באותו יום, ושנה אחריו באותו מסלול, 12 במאי 2025, כיום רגיל. השטח: 31 על 22 ק"מ. המספרים בדציבל.');
    api.onState(function (q) { if (q.t != null) { t = q.t; st.set(q.t); } if (q.show) { show = q.show; cs.set(q.show); } });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.6, 0.6), sm = G[2], low = cv.low, A = G[0], R = G[1], r = E.read('see-radar', function () { api.redraw(); }), eye = S.shot('see-flood', function () { api.redraw(); }); ctx.clearRect(0, 0, cv.w, cv.h); var P = E.place(sm ? A : { x: 0, y: 0, w: A.w - 6, h: cv.h }, W, H, 'fill', 0.45, 0.5); if (!r || !eye) { E.wait(ctx, A, C); return; }
      var i, a, b; if (!hist) { hist = [new Float32Array(52), new Float32Array(52)]; im8 = [new Uint8Array(N), new Uint8Array(N)]; for (i = 0; i < N; i++) { im8[0][i] = r.d[4 * i]; im8[1][i] = r.d[4 * (N + i)]; hist[0][Math.floor(im8[0][i] / 5)]++; hist[1][Math.floor(im8[1][i] / 5)]++; } }
      var key = t + show; if (was !== key) { was = key; var lim = (t + 30) / 35 * 255; res = [0, 0, 0]; for (i = 0; i < N; i++) { a = im8[0][i] < lim; b = im8[1][i] < lim; if (a) res[0]++; if (b) res[1]++; if (b && !a) res[2]++; var g = Math.min(255, im8[1][i] * 1.25), z = 4 * i; if (show === 'new' && b && !a) { sheet.d[z] = 60; sheet.d[z + 1] = 190; sheet.d[z + 2] = 255; } else if (show === 'new' && b) { sheet.d[z] = 24; sheet.d[z + 1] = 62; sheet.d[z + 2] = 120; } else { sheet.d[z] = sheet.d[z + 1] = sheet.d[z + 2] = g; } } sheet.done(); }
      if (show === 'eye') E.show(ctx, eye, P, true, [0, 346, 480, 346]); else E.show(ctx, sheet.c, P, true); L.pill(ctx, show === 'eye' ? 'מצלמה, 11 במאי 2024: רק עננים' : show === 'radar' ? 'מכ"ם, אותו היום' : 'כחול בהיר: מים שלא היו שם', P.box.x + P.box.w - 8, 18, show === 'eye' ? C.b : C.you, { align: 'right', h: 22 }); L.bar(ctx, P.box.x + 14, P.box.y + P.box.h - 14, 64.2 / P.k, 70, '#FFFFFF');
      var Q = L.graph(ctx, sm ? { x: R.x, y: R.y, w: R.w * 0.62, h: R.h } : { x: R.x, y: low ? 0 : 14, w: R.w, h: cv.h * 0.54 }, { x: [-26, 2], y: [0, 14], xt: sm ? [-20, -10, 0] : [-25, -20, -15, -10, -5, 0], fx: function (v) { return v ? '\u2212' + String(-v) : '0'; }, xn: sm ? '' : 'עוצמת ההד, דציבל', xu: 'דציבל', yn: sm ? '' : 'כמה פיקסלים', pad: sm ? [8, 6, 8, 20] : [14, 28, 12, 40] }, C), old = [], now = []; for (i = 5; i < 46; i++) { var d = -30 + (5 * i + 2) / 255 * 35; old.push([Q.X(d), Q.Y(Math.min(14, 100 * hist[0][i] / N))]); now.push([Q.X(d), Q.Y(Math.min(14, 100 * hist[1][i] / N))]); }
      ctx.fillStyle = 'rgba(60,190,255,0.12)'; ctx.fillRect(Q.x0, Q.y0, Q.X(t) - Q.x0, Q.y1 - Q.y0); L.curve(ctx, old, 'rgba(255,255,255,0.5)', 1.5, [4, 4]); L.curve(ctx, now, C.a, 2.5); K.line(ctx, Q.X(t), Q.y0, Q.X(t), Q.y1, C.you, 2.5);
      var A3 = res.map(function (v) { return v * km; });
      if (sm) { var X = R.x + R.w * 0.64, w = R.w * 0.36 - 8; K.text(ctx, 'מים חדשים', X + w, R.y + 22, C.muted, K.SMALL, 'right', true); K.text(ctx, L.num(A3[2]) + ' קמ"ר', X + w, R.y + 44, C.a, K.LABEL, 'right', true); K.text(ctx, 'ביום רגיל: ' + L.num(A3[0]), X + w, R.y + 70, C.muted, K.SMALL, 'right', true); }
      else { L.legend(ctx, [[C.a, 'בהצפה'], ['rgba(255,255,255,0.6)', 'ביום רגיל']], R.x + R.w - 12, cv.h * 0.54 + (low ? 14 : 32), R.x, C); L.rows(ctx, R.x + 14, cv.h * 0.54 + (low ? 42 : 68), R.w - 26, [['מים ביום רגיל', L.num(A3[0]) + ' קמ"ר'], ['מים בהצפה', L.num(A3[1]) + ' קמ"ר'], ['מים חדשים', L.num(A3[2]) + ' קמ"ר', C.a]], C, low ? 22 : 27); }
      say('כל מה שכהה ממינוס ' + E.n(-t, 1) + ' דציבל נחשב מים. ביום רגיל ' + L.num(A3[0]) + ' קמ"ר, ובהצפה ' + L.num(A3[1]) + '. מים חדשים: <b>' + L.num(A3[2]) + '</b> קמ"ר.');
    });
  });

  /* =====================================================================================
     4. An antenna that is built by flying.
     ===================================================================================== */
  Campus.sim('t6-aperture', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), LAM = 0.0555, a = 12.3, n = 12, h = 700, SEP = 24, geo = null, pic = document.createElement('canvas');
    var sn = L.log(api, { label: 'קטע שמחברים', min: 12, max: 12000, value: 12, format: function (v) { return v < 995 ? E.n(v, 0) + ' מטר' : K.fmt(v / 1000, 1) + ' ק"מ'; }, onInput: function (v) { n = v; } }), sa = api.slider({ label: 'אורך האנטנה', min: 3, max: 15, step: 0.1, value: a, digits: 1, unit: 'מטר', onInput: function (v) { a = v; } }), ch = api.choice({ label: 'גובה', options: [{ value: '500', label: '500 ק"מ' }, { value: '700', label: '700 ק"מ' }, { value: '1000', label: '1,000 ק"מ' }], value: '700', onChange: function (v) { h = +v; } });
    var say = L.say(api); S.shot('sar-boats', api.redraw); S.shot('sar-sea', api.redraw); api.note('גל של 5.55 ס"מ ואנטנה של 12.3 מטר, כמו ב-Sentinel-1. שתי ספינות קטנות במרחק 24 מטר זו מזו. עיבוד מלא של כל ההדים, בלי תנועה של הספינות. הלוויין והעיגול עם הספינות מוגדלים, ותמונת המכ"ם מחושבת מההדים שמחברים.');
    api.onState(function (q) { if (q.n) { n = q.n; sn.set(q.n); } if (q.a) { a = q.a; sa.set(q.a); } if (q.h) { h = q.h; ch.set(String(q.h)); } });
    api.grab(cv, [{ at: function () { return geo && geo.end; }, set: function (x) { if (geo) sn.set(K.clamp(2 * Math.abs(x - geo.x0) / geo.scale, 12, 12000)); }, r: 28 }], { hint: 'גררו את קצה הקטע' });
    /* what the radar sees: along the flight two ships that are as wide as the finest detail, across it always 5 metres, on a sea whose grain has the same size */
    function radar(w, high, wide, res, line) {
      var nx = 220, ny = Math.max(8, Math.round(nx * high / w)), x = pic.getContext('2d'), im, i, j, k = 0, m = wide / nx, u, v, f, g, q, sx, sy; pic.width = nx; pic.height = ny; im = x.createImageData(nx, ny);
      function rnd(p, r) { return -Math.log(1 - 0.995 * L.rnd(p + 400, r * 7 + 3)); }
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
        u = (i - nx / 2) * m / Math.min(res, 900) + 0.31; v = (j - ny / 2) * m / 5 + 0.5; f = Math.floor(u); g = Math.floor(v); sx = u - f; sy = v - g; sx = sx * sx * (3 - 2 * sx); sy = sy * sy * (3 - 2 * sy);
        q = (rnd(f, g) * (1 - sx) + rnd(f + 1, g) * sx) * (1 - sy) + (rnd(f, g + 1) * (1 - sx) + rnd(f + 1, g + 1) * sx) * sy; v = (j - ny / 2) * m / 5; v = Math.abs(v) < 1e-3 ? 1 : Math.sin(Math.PI * v) / Math.PI / v;
        q = Math.round(255 * Math.pow(Math.min(1, 0.05 * q + line((i - nx / 2) * m) * v * v), 0.6)); im.data[k++] = q * 0.97; im.data[k++] = q; im.data[k++] = q; im.data[k++] = 255;
      }
      x.putImageData(im, 0, 0); return pic;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), W = cv.w, H = cv.h, far = h * 1000 / Math.cos(33 * D), foot = LAM * far / a, use = Math.min(n, foot), res = use <= a ? foot : Math.max(a / 2, LAM * far / 2 / use), full = n >= foot * 0.999, top = H * (sm ? 0.5 : 0.52), x0 = W / 2, boats = S.shot('sar-boats'), sea = S.shot('sar-sea'); ctx.clearRect(0, 0, W, H); if (!boats || !sea) ctx.canvas.waits = true;
      function long(v) { return v < 995 ? E.n(v, 0) + ' מטר' : K.fmt(v / 1000, 1) + ' ק"מ'; }
      /* the flight: the ships stay inside the beam along the whole pale line, and the gold part of it is joined */
      var z = K.clamp(top * 0.42, 54, 122), pm = z / 13, rl = K.clamp(top * 0.21, 25, 54), y1 = 25 + z * 0.3, yl = top - rl - 3, scale = Math.min(W * 0.8 / 8000, W * 0.8 / (foot * 1.05)), half = foot / 2 * scale, hu = Math.max(use / 2 * scale, 1.5), k, sh = rl * 0.95; geo = { x0: x0, scale: scale, end: [x0 + hu, y1] };
      if (sea) { ctx.save(); ctx.beginPath(); ctx.rect(0, top - sh, W, sh); ctx.clip(); var sw = Math.max(W, sh * sea.width / sea.height); ctx.drawImage(sea, x0 - sw / 2, top - sh, sw, Math.max(sh, sw * sea.height / sea.width)); ctx.restore(); }
      K.line(ctx, W * 0.03, y1, W * 0.97, y1, 'rgba(255,255,255,0.22)', 1.5); K.line(ctx, x0 - half, y1, x0 + half, y1, 'rgba(255,207,107,0.35)', 6);
      ctx.save(); var g = ctx.createLinearGradient(0, y1, 0, yl); g.addColorStop(0, 'rgba(255,207,107,0.26)'); g.addColorStop(1, 'rgba(255,207,107,0.10)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0 - hu, y1); ctx.lineTo(x0 + hu, y1); ctx.lineTo(x0 + 2, yl); ctx.lineTo(x0 - 2, yl); ctx.closePath(); ctx.fill(); ctx.restore();
      var m = Math.min(9, Math.floor(2 * hu / (z * 0.8))), xs = []; for (k = 0; k < m; k++) xs.push(x0 - hu + 2 * hu * k / m); xs.concat([x0 + hu]).forEach(function (x) { K.line(ctx, x, y1, x0, yl, 'rgba(255,207,107,0.4)', 1); }); K.line(ctx, x0 - hu, y1, x0 + hu, y1, C.you, 6);
      function fleet(list, alpha) {
        if (!list.length) return; var items = [], d = 700, pit = 14, turn = S.turn([0, 0, 1], -14); list.forEach(function (x) { items = items.concat(S.move(E.radar(a, 33, 25), [(x - W / 2) / pm, 0, 0], turn)); });      /* turned a little, so that its wings are seen */
        ctx.save(); ctx.globalAlpha = alpha; S.draw(ctx, { cam: S.camera({ x: 0, y: y1 - z * 0.45, w: W, h: z * 0.9, eye: [0, d * Math.cos(pit * D), d * Math.sin(pit * D) + 0.5], at: [0, 0, 0.5], fov: 2 * Math.atan(z * 0.45 / pm / d) / D, near: d - 120, far: d + 120, fit: W / (z * 0.9) }), items: items, sun: S.unit([0.45, 0.75, -0.6]), amb: 0.3, shine: 0.5, shadow: 0 }); ctx.restore();
      }
      fleet(xs, 0.34); fleet([x0 + hu], 1);
      /* the two ships through a round window */
      ctx.save(); ctx.beginPath(); ctx.arc(x0, yl, rl, 0, 7); ctx.clip(); if (boats) ctx.drawImage(boats, x0 - rl * 1.04, yl - rl * 1.02, rl * 2.08, rl * 2.08); else { ctx.fillStyle = '#0d4456'; ctx.fillRect(x0 - rl, yl - rl, 2 * rl, 2 * rl); } ctx.restore(); ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x0, yl, rl, 0, 7); ctx.stroke(); ctx.restore();
      L.pill(ctx, SEP + ' מטר ביניהן', x0 + rl + 8, top - 14, '#ffffff', { h: 19, align: 'left', bg: 'rgba(4,14,26,0.72)' });
      L.pill(ctx, 'הספינות בתוך האלומה לאורך ' + long(foot) + ' של טיסה', x0, 12, C.text, { h: 19 }); if (!sm) L.pill(ctx, 'מחברים ' + long(use), Math.min(W - 70, x0 + hu * 0.5 + 84), y1 + z * 0.42 + 8, C.you, { h: 19 });
      /* what comes out: the radar picture, and under it the line through the two ships */
      var sinc = function (v) { v = v / res; if (Math.abs(v) < 1e-4) return 1; v = Math.sin(Math.PI * v) / Math.PI / v; return v; }, val = function (s) { var p = sinc(s - SEP / 2), q = sinc(s + SEP / 2); return p * p + q * q; }, max = 0, v; for (v = -60; v <= 60; v += 0.5) max = Math.max(max, val(v)); var line = function (s) { return val(s) / max; };
      var pad = sm ? [8, 4, 8, 20] : [16, 6, 14, 38], gw = W * (sm ? 0.62 : 0.58), ih = sm ? (H - top) * 0.36 : K.clamp((H - top) * 0.36, 40, 120), P = L.graph(ctx, { x: 0, y: top + 8 + ih, w: gw, h: H - top - 8 - ih }, { x: [-60, 60], y: [0, 1.12], xt: [-40, -20, 0, 20, 40], fx: function (v) { return E.n(Math.abs(v)); }, xn: sm ? '' : 'מטרים לאורך הטיסה', xu: 'מטר', yn: '', pad: pad }, C), iw = P.x1 - P.x0;
      ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(radar(iw, ih, 120, res, line), P.x0, top + 8, iw, ih); ctx.restore();
      var pts = L.trace(P, line, -60, 60, 240); L.area(ctx, pts, P.y1, 'rgba(110,170,255,0.10)'); L.curve(ctx, pts, C.a, 3); [-SEP / 2, SEP / 2].forEach(function (s) { K.line(ctx, P.X(s), P.y1, P.X(s), P.y1 - 9, C.text, 3); });
      var two = val(0) / max < 0.8, R = sm ? { x: W * 0.64, w: W * 0.36 - 8, y: top + 16 } : { x: W * 0.6, w: W * 0.4 - 16, y: top + 22 }, rs = res < 995 ? E.n(res, res < 99.5 ? 1 : 0) + ' מטר' : K.fmt(res / 1000, 1) + ' ק"מ'; L.pill(ctx, two ? 'שתי ספינות' : 'כתם אחד', P.x1 - 6, top + 8 + 14, two ? C.c : C.b, { h: 20, align: 'right', bg: 'rgba(4,10,20,0.78)' });
      if (sm) { K.text(ctx, 'הפרט הקטן ביותר', R.x + R.w, R.y + 8, C.muted, K.SMALL, 'right', true); K.text(ctx, rs, R.x + R.w, R.y + 31, two ? C.c : C.b, K.LABEL, 'right', true); K.text(ctx, 'חצי אנטנה: ' + K.fmt(a / 2, 1), R.x + R.w, R.y + 62, C.muted, K.SMALL, 'right', true); }
      else { L.rows(ctx, R.x, R.y, R.w, [['כתם האלומה על הקרקע', K.fmt(foot / 1000, 1) + ' ק"מ'], ['הפרט הקטן ביותר', rs, two ? C.c : C.b], ['חצי מאורך האנטנה', K.fmt(a / 2, 1) + ' מטר']], C, 28); K.text(ctx, full ? 'זה המקסימום: חצי מהאנטנה האמיתית,' : 'ככל שמחברים יותר הדים,', R.x + R.w, R.y + 100, C.muted, K.SMALL, 'right', true); K.text(ctx, full ? 'מכל גובה.' : 'רואים פרטים קטנים יותר.', R.x + R.w, R.y + 120, C.muted, K.SMALL, 'right', true); }
      say('האלומה מכסה <b>' + K.fmt(foot / 1000, 1) + '</b> ק"מ על הקרקע. אחרי חיבור ההדים, הפרט הקטן ביותר הוא <b>' + rs.replace(' ', '</b> ') + ', ורואים ' + (two ? 'שתי ספינות.' : 'כתם אחד.'));
    });
  });
})();
