/* Chapter 11, topic 1: range from time of arrival. Circles of equal range, one-way time of flight, range rings on the Earth. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH11, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  var GPS = H.SYS.gps;
  var SLOW = 25;                 // t1-tof plays this many times slower than real life
  var AREA = { w: 100, h: 62 };  // km, the flat area of t1-circles

  /* Fits a model rectangle (km) into the canvas with margins; returns { s (px per km), X(x), Y(y), XI(px), YI(py) }. y grows downwards. */
  function fit(cv, W, Hh, m) {
    var s = Math.min((cv.w - 2 * m) / W, (cv.h - 2 * m) / Hh), ox = (cv.w - W * s) / 2, oy = (cv.h - Hh * s) / 2;
    return { s: s, ox: ox, oy: oy, X: function (x) { return ox + x * s; }, Y: function (y) { return oy + y * s; },
      XI: function (px) { return (px - ox) / s; }, YI: function (py) { return (py - oy) / s; } };
  }

  /* =====================================================================================
     1. Circles: a range to a known tower leaves a circle; two leave two points; three leave one.
     ===================================================================================== */
  Campus.sim('t1-circles', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.7 : 0.56);
    var T = [[18, 16], [84, 20], [52, 54]], P = [40, 30], cols = [C.a, C.b, C.c], names = ['A', 'B', 'C'];
    var n = api.choice({ label: 'כמה מרחקים ידועים', value: 1, options: [{ value: 1, label: 'אחד' }, { value: 2, label: 'שניים' }, { value: 3, label: 'שלושה' }] });
    var out = api.readout();
    api.note('המגדלים במקומות ידועים, והמרחק מכל אחד מהם מדויק. המקלט יודע רק את המרחקים, לא את המקום שלו. איך מודדים מרחק כזה, נראה בהדמיה הבאה.');
    api.onState(function (s) { if (s.n) n.set(s.n); if (s.P) P = s.P.slice(); if (s.T) T = s.T.map(function (t) { return t.slice(); }); });
    api.keeps(function () { return [P, T]; }, function (v) { P = v[0]; T = v[1]; });
    var F = null;
    function lay() { F = fit(cv, AREA.w, AREA.h, K.narrow() ? 14 : 22); return F; }
    function mover(k) {
      return { color: k < 0 ? C.you : cols[k], r: 20,
        at: function () { var f = F || lay(), q = k < 0 ? P : T[k]; return [f.X(q[0]), f.Y(q[1])]; },
        set: function (x, y) { var f = F || lay(), q = [K.clamp(f.XI(x), 2, AREA.w - 2), K.clamp(f.YI(y), 2, AREA.h - 2)]; if (k < 0) P = q; else T[k] = q; } };
    }
    var hand = api.grab(cv, [mover(-1), mover(0), mover(1), mover(2)], { hint: 'גררו את המקלט או את המגדלים' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, f = lay(), k, m = n.value, nar = w < 480, rr = [];
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = C.a + '0c'; ctx.fillRect(f.X(0), f.Y(0), AREA.w * f.s, AREA.h * f.s); ctx.restore();
      ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(f.X(0) + 0.5, f.Y(0) + 0.5, AREA.w * f.s, AREA.h * f.s); ctx.restore();
      /* scale bar: 20 km */
      var bx = f.X(AREA.w) - 12, by = f.Y(AREA.h) - 14;
      K.line(ctx, bx - 20 * f.s, by, bx, by, C.muted, 2); K.text(ctx, '20 ק"מ', bx - 10 * f.s, by - 11, C.muted, K.SMALL, 'center', true);
      for (k = 0; k < 3; k++) rr.push(H.dist(P, T[k]));
      ctx.save(); ctx.beginPath(); ctx.rect(f.X(0), f.Y(0), AREA.w * f.s, AREA.h * f.s); ctx.clip();
      for (k = 0; k < m; k++) {
        if (m === 1) { ctx.save(); ctx.fillStyle = cols[k] + '14'; ctx.beginPath(); ctx.arc(f.X(T[k][0]), f.Y(T[k][1]), rr[k] * f.s, 0, TAU); ctx.fill(); ctx.restore(); }
        K.ring(ctx, f.X(T[k][0]), f.Y(T[k][1]), rr[k] * f.s, cols[k], 2.2);
        K.line(ctx, f.X(T[k][0]), f.Y(T[k][1]), f.X(P[0]), f.Y(P[1]), cols[k] + '88', 1.2, [4, 4]);
      }
      ctx.restore();
      /* the second crossing of circles A and B, and whether circle C passes through it too */
      var X = m >= 2 ? H.cross(T[0], rr[0], T[1], rr[1]) : [], ghost = null, gap = 0, onC = false;
      if (X.length) { ghost = H.dist(X[0], P) > H.dist(X[1], P) ? X[0] : X[1]; gap = H.dist(ghost, P); onC = Math.abs(H.dist(ghost, T[2]) - rr[2]) < 0.6; }
      if (ghost && gap > 0.8 && (m === 2 || onC)) {
        var gx = f.X(ghost[0]), gy = f.Y(ghost[1]);
        if (gx > f.X(0) && gx < f.X(AREA.w) && gy > f.Y(0) && gy < f.Y(AREA.h)) {
          K.ring(ctx, gx, gy, 9, C.text, 2, [3, 3]); K.text(ctx, '?', gx, gy, C.text, K.LABEL);
        }
      }
      for (k = 0; k < 3; k++) { H.mast(ctx, f.X(T[k][0]), f.Y(T[k][1]), k < m ? cols[k] : C.muted, nar ? 0.9 : 1.1); K.text(ctx, names[k], f.X(T[k][0]) + 14, f.Y(T[k][1]) - 14, k < m ? cols[k] : C.muted, K.LABEL); }
      H.phone(ctx, f.X(P[0]), f.Y(P[1]), C, nar ? 0.9 : 1.1);
      hand.paint(ctx);
      var d = function (k) { return '<span class=\'c-' + 'abc'[k] + '\'>' + names[k] + '</span> <b>' + fmt(rr[k], 1) + ' ק"מ</b>'; };
      if (m === 1) out.set('המרחק ממגדל ' + d(0) + '. כל נקודה על המעגל נמצאת באותו מרחק מהמגדל, ולכן מרחק אחד משאיר <b>מעגל שלם</b> של מקומות אפשריים.');
      else if (m === 2) out.set('המרחקים: ' + d(0) + ', ' + d(1) + '. ' + (gap < 0.8 ? 'המעגלים כמעט <b>משיקים</b>, ונשארת נקודה אחת; אבל שגיאה קטנה במרחק תפצל אותה לשתיים או תעלים אותה.' :
        'שני המעגלים נחתכים ב<b>שתי נקודות</b>: המקלט, והנקודה המסומנת בסימן שאלה, במרחק <b>' + fmt(gap, 1) + ' ק"מ</b> ממנו. המרחקים לבדם לא אומרים איזו מהן נכונה.'));
      else out.set('המרחקים: ' + d(0) + ', ' + d(1) + ', ' + d(2) + '. ' + (onC && gap > 0.8 ? 'שלושת המגדלים כמעט על <b>קו ישר אחד</b>, ולכן גם הנקודה המשתקפת נמצאת על שלושת המעגלים. הזיזו מגדל אחד הצידה.' :
        'רק <b>נקודה אחת</b> נמצאת על שלושת המעגלים: המקלט. זו טרילטרציה.'));
    });
  });

  /* =====================================================================================
     2. Time of flight: the satellite sends its clock time and position; the receiver only listens. Range = c x time.
     ===================================================================================== */
  Campus.sim('t1-tof', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.6 : 0.46), side = 1, clock = 0, pause = 0;
    var el = api.slider({ label: 'זווית הגבהה של הלוויין', min: 0, max: 90, step: 1, value: 50, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('ההנפשה מואטה פי 25. כדור הארץ ומסלול הלוויין בקנה מידה נכון: לווייני GPS נמצאים בגובה 20,200 ק"מ, פי שלושה ויותר מרדיוס כדור הארץ. שעון המקלט מושלם כאן; מה קורה כשהוא לא, נראה בנושא 2.');
    api.onState(function (s) { if (s.el != null) { el.set(s.el); clock = 0; pause = 0; } });
    api.keeps(function () { return side; }, function (v) { side = v; });
    var rS = K.RE + GPS.h, L = null;
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480, s = Math.min((w - (nar ? 34 : 40)) / (2 * 25900), (h - (nar ? 70 : 64)) / (GPS.h + 2600));
      L = { s: s, cx: w / 2, cy: h - (nar ? 34 : 30) + K.RE * s, nar: nar };            // Earth's centre, below the canvas
      return L;
    }
    function satXY(e, sd) { var rho = H.slant(GPS.h, e); return [L.cx + sd * rho * Math.cos(e * D2R) * L.s, L.cy - (K.RE + rho * Math.sin(e * D2R)) * L.s]; }
    var hand = api.grab(cv, [{ color: C.you, r: 22, at: function () { if (!L) lay(); return satXY(el.value, side); },
      set: function (x, y) { if (!L) lay(); var dx = x - L.cx, dy = (L.cy - K.RE * L.s) - y; side = dx < 0 ? -1 : 1; el.set(H.step(Math.atan2(Math.max(0, dy), Math.abs(dx)) * R2D, 1, 0, 90)); clock = 0; pause = 0; } }],
      { hint: 'גררו את הלוויין לאורך המסלול' });
    api.loop(function (dt) {
      var trip = H.slant(GPS.h, el.value) / K.C_LIGHT;                                         // s, real travel time
      if (pause > 0) { pause -= dt; if (pause <= 0) clock = 0; }
      else { clock += dt / SLOW; if (clock >= trip) { clock = trip; pause = 0.9; } }
      api.redraw();
    });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h; lay();
      var e = el.value, rho = H.slant(GPS.h, e), trip = rho / K.C_LIGHT, rx = L.cx, ry = L.cy - K.RE * L.s, S = satXY(e, side), nar = L.nar, k;
      ctx.clearRect(0, 0, w, h);
      /* the Earth, the horizon and the orbit */
      K.earthDisc(ctx, L.cx, L.cy, K.RE * L.s, C);
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.13)'; ctx.lineWidth = 1.2; ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.arc(L.cx, L.cy, rS * L.s, Math.PI, TAU); ctx.stroke(); ctx.restore();
      var a0 = Math.asin(K.RE / rS);                                                            // orbit arc above the receiver's horizon
      ctx.save(); ctx.strokeStyle = C.a + '99'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(L.cx, L.cy, rS * L.s, Math.PI + a0, TAU - a0); ctx.stroke(); ctx.restore();
      K.line(ctx, 8, ry, w - 8, ry, C.muted + '88', 1, [6, 5]);
      K.text(ctx, 'אופק', rx - side * (Math.cos(a0) * rS * L.s - 10), ry - 10, C.muted, K.SMALL, side > 0 ? 'left' : 'right', true);      // within the orbit, away from the satellite
      var la = Math.PI + a0 + (nar ? 0.3 : 0.2), lx = side > 0 ? L.cx + Math.cos(la) * rS * L.s + 42 : L.cx - Math.cos(la) * rS * L.s - 42;   // on the side away from the satellite
      K.text(ctx, 'מסלול GPS', lx, L.cy + Math.sin(la) * rS * L.s - 6, C.a, K.SMALL, 'center', true);
      /* the line of sight and the signal on its way down */
      K.line(ctx, S[0], S[1], rx, ry, C.you + '55', 1.2, [4, 4]);
      if (pause <= 0) {
        var u = clock / trip, px = S[0] + (rx - S[0]) * u, py = S[1] + (ry - S[1]) * u, back = 0.07;
        var qx = S[0] + (rx - S[0]) * Math.max(0, u - back), qy = S[1] + (ry - S[1]) * Math.max(0, u - back);
        H.packet(ctx, qx, qy, px, py, 3, 6, C.a, 2.2);
      }
      H.gsat(ctx, S[0], S[1], C.you, nar ? 0.85 : 1);
      H.phone(ctx, rx, ry - 9, C, nar ? 0.85 : 1);
      /* clock stamps: what the satellite sends, and when the receiver hears it */
      var sent = '12:00:00.000000', got = '12:00:00.' + ('000000' + Math.round(trip * 1e6)).slice(-6), lx = K.clamp(S[0], 70, w - 70), ly = Math.max(16, S[1] - 34);
      if (S[1] - 34 < 16) ly = S[1] + 30;
      K.tag(ctx, 'שידור ' + sent, lx, ly, C.you, K.NUMS, 'center', true);
      /* beside the Earth, on the side away from the satellite: over it nothing of the Earth would be seen */
      ctx.save(); ctx.font = K.NUMS; var half = ctx.measureText('קליטה ' + got).width / 2 + 8, re = K.RE * L.s, foot = Math.sqrt(Math.max(0, re * re - Math.pow(re - (h - ry), 2))); ctx.restore();
      K.tag(ctx, 'קליטה ' + got, K.clamp(rx - side * (foot + half + 4), half, w - half), ry + 18, C.text, K.NUMS, 'center', true);
      var mx = (S[0] + rx) / 2, my = (S[1] + ry) / 2, up = Math.sin(e * D2R), on = Math.cos(e * D2R), gap = 36 * up + 10 * on + 8;      // beside the line of sight, and above it when the satellite is low
      K.tag(ctx, fmt(rho, 0) + ' ק"מ', mx - side * up * gap, my - on * gap, C.text, K.SMALL, 'center', true);
      hand.paint(ctx);
      out.set('הלוויין בהגבהה <b>' + e + '°</b>, במרחק <b>' + fmt(rho, 0) + ' ק"מ</b>. הוא משדר את השעה שבה האות יצא ואת המקום שלו; המקלט רק מקשיב, ומחסר: האות היה בדרך <b>' +
        fmt(trip * 1000, 2) + ' אלפיות שנייה</b>. מרחק = מהירות האור × זמן. כל מיקרו-שנייה היא <b>300 מטר</b>, וטעות של אלפית שנייה היא <b>300 ק"מ</b>.');
    });
  });

  /* =====================================================================================
     3. Range rings on the Earth: each range is a sphere round a GPS satellite; it meets the ground in a ring through the receiver.
     ===================================================================================== */
  /* The satellites the receiver uses: the highest one first, then each next one as far as possible (in the sky) from those already taken. */
  function pickSpread(vis, m) {
    var out = [], k, best, bd, j, s, d;
    vis = vis.filter(function (v) { return v.lk.el > 12; });
    if (!vis.length) return out;
    vis.sort(function (a, b) { return b.lk.el - a.lk.el; }); out.push(vis[0]);
    while (out.length < m && out.length < vis.length) {
      best = null; bd = -1;
      for (k = 0; k < vis.length; k++) {
        if (out.indexOf(vis[k]) >= 0) continue; s = 1e9;
        for (j = 0; j < out.length; j++) { d = K.central(vis[k].lk.el, vis[k].lk.az, out[j].lk.el, out[j].lk.az); s = Math.min(s, d); }
        if (s > bd) { bd = s; best = vis[k]; }
      }
      out.push(best);
    }
    return out;
  }
  function sub3(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot3(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function crs3(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function nrm3(a) { var l = Math.sqrt(dot3(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  Campus.sim('t1-earth', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.55 : 0.53), R = { lat: 32, lon: 35 }, cols = [C.a, C.b, C.c];
    var V = window.ApolloView.add(api, cv, { lat0: 30, lon0: 35 });
    var n = api.choice({ label: 'לוויינים', value: 1, options: [{ value: 1, label: 'אחד' }, { value: 2, label: 'שניים' }, { value: 3, label: 'שלושה' }] });
    var tm = api.slider({ label: 'זמן', min: 0, max: 12, step: 0.25, value: 2, unit: 'שעות', digits: 2 });
    var out = api.readout();
    api.note('לווייני GPS בקונסטלציה נומינלית אחידה (שישה מישורים, ארבעה לוויינים בכל אחד); המקומות האמיתיים שונים במקצת. נקודה כחולה: לוויין מעל האופק של המקלט. כדור הארץ כדור מושלם.');
    api.onState(function (s) { if (s.n) n.set(s.n); if (s.lat != null) { R.lat = s.lat; R.lon = s.lon; } if (s.t != null) tm.set(s.t); });
    api.keeps(function () { return R; }, function (v) { R = v; });
    var Mlast = null;
    var hand = api.grab(cv, [{ color: C.you, off: function () { return V.is3d; },
      at: function () { if (!Mlast || Mlast.is3d) return null; return [Mlast.X(R.lon), Mlast.Y(R.lat)]; },
      set: function (x, y) { var M = Mlast; if (!M || M.is3d) return; R.lon = H.step(K.clamp((x - M.x) / M.w * 360 - 180, -179.5, 179.5), 0.5, -180, 180); R.lat = H.step(K.clamp(90 - (y - M.y) / M.h * 180, -75, 75), 0.5, -75, 75); } }],
      { hint: 'גררו את המקלט על המפה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, m = n.value, k;
      ctx.clearRect(0, 0, w, h);
      var mw = Math.min(w - 8, (h - (nar ? 8 : 10)) * 2), mh = mw / 2, mx = (w - mw) / 2, my = 4;
      var M = V.map(K, ctx, mx, my, mw, mh, C, { dim: true }, { lat0: K.clamp(R.lat, -60, 60), lon0: R.lon });
      Mlast = M;
      var sats = H.constellation('gps', tm.value * 3600), P = H.ecef(R.lat, R.lon, K.RE);
      sats.forEach(function (s) { s.E = H.ecef(s.lat, s.lon, s.r); s.lk = H.look(R.lat, R.lon, s.E); });
      var vis = sats.filter(function (s) { return s.lk.el > 0; }), use = pickSpread(vis.slice(), m);
      /* the rings: all ground points at the measured range from each satellite */
      use.forEach(function (s, j) { M.cap(s.lat, s.lon, H.lamOf(s.r, s.lk.range), null, cols[j], 2.2); });
      /* the satellites (at their sub-satellite points on the flat map, lifted above the globe in 3D) */
      sats.forEach(function (s) {
        var j = use.indexOf(s), up = s.lk.el > 0;
        M.sat(s.lat, s.lon, GPS.h, function (x, y, behind) {
          if (behind) return;
          if (j >= 0) H.gsat(ctx, x, y, cols[j], nar ? 0.7 : 0.85);
          else K.dot(ctx, x, y, up ? 3.2 : 2.2, up ? C.a : 'rgba(255,255,255,0.28)');
        });
      });
      /* the second point where two rings cross, and the second point where three spheres meet */
      var ghost = null, far = null;
      if (use.length >= 2) {
        var c1 = nrm3(use[0].E), c2 = nrm3(use[1].E), l1 = Math.cos(H.lamOf(use[0].r, use[0].lk.range)), l2 = Math.cos(H.lamOf(use[1].r, use[1].lk.range));
        var g = dot3(c1, c2), det = 1 - g * g, a = (l1 - g * l2) / det, b = (l2 - g * l1) / det, nn = crs3(c1, c2), q = 1 - (a * a + b * b + 2 * a * b * g), t = Math.sqrt(Math.max(0, q / dot3(nn, nn)));
        var Pu = nrm3(P), cand = [1, -1].map(function (sg) { return [a * c1[0] + b * c2[0] + sg * t * nn[0], a * c1[1] + b * c2[1] + sg * t * nn[1], a * c1[2] + b * c2[2] + sg * t * nn[2]]; });
        var gv = dot3(sub3(cand[0], Pu), sub3(cand[0], Pu)) > dot3(sub3(cand[1], Pu), sub3(cand[1], Pu)) ? cand[0] : cand[1];
        ghost = { lat: Math.asin(K.clamp(gv[2], -1, 1)) * R2D, lon: Math.atan2(gv[1], gv[0]) * R2D, d: K.RE * Math.acos(K.clamp(dot3(gv, Pu), -1, 1)) };
      }
      if (use.length >= 3) {
        var nv = nrm3(crs3(sub3(use[1].E, use[0].E), sub3(use[2].E, use[0].E))), dd = dot3(sub3(P, use[0].E), nv);
        var Q2 = [P[0] - 2 * dd * nv[0], P[1] - 2 * dd * nv[1], P[2] - 2 * dd * nv[2]];
        far = Math.sqrt(dot3(Q2, Q2)) - K.RE;
      }
      if (m === 2 && ghost && ghost.d > 30) {
        var gp = M.xy(ghost.lat, ghost.lon);
        if (gp.vis) { K.ring(ctx, gp.x, gp.y, 8, C.text, 2, [3, 3]); K.text(ctx, '?', gp.x, gp.y, C.text, K.SMALL); }
      }
      var rp = M.xy(R.lat, R.lon);
      if (rp.vis) H.phone(ctx, rp.x, rp.y, C, nar ? 0.75 : 0.9);
      if (M.end) M.end();
      if (!V.is3d) hand.paint(ctx);
      var rng = use.map(function (s, j) { return '<span class=\'c-' + 'abc'[j] + '\'><b>' + fmt(s.lk.range, 0) + ' ק"מ</b></span>'; }).join(', ');
      var head = '<b>' + vis.length + '</b> לווייני GPS מעל האופק. ';
      if (!use.length) out.set(head + 'אין לוויין גבוה מספיק כרגע.');
      else if (m === 1) out.set(head + 'המרחק ללוויין: ' + rng + '. המקלט נמצא איפשהו על <b>כדור</b> ברדיוס הזה סביב הלוויין, והכדור חותך את פני כדור הארץ ב<b>טבעת</b>.');
      else if (m === 2) out.set(head + 'המרחקים: ' + rng + '. שתי הטבעות נחתכות ב<b>שתי נקודות</b>: המקלט, ונקודה שנייה במרחק <b>' + fmt(ghost ? ghost.d : 0, 0) + ' ק"מ</b> ממנו.');
      else out.set(head + 'המרחקים: ' + rng + '. שלוש הטבעות נפגשות ב<b>נקודה אחת</b>, המקלט. בחלל, שלושת הכדורים נחתכים גם בנקודה שנייה' +
        (far != null ? (far > 0 ? ', בגובה <b>' + fmt(far, 0) + ' ק"מ</b>: ברור שהמקלט לא שם.' : ', עמוק בתוך כדור הארץ: ברור שהמקלט לא שם.') : '.'));
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Trilateration: one, two, then three circles, in turn. */
  Campus.gloss('g-circles', function (host, api) {
    var C = api.colors, cv = api.canvas(0.86), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, s = Math.min(w / 127, (h - 26) / 96), ox = w / 2 - 55.5 * s, oy = 19 * s;        // the three circles whole, and a row of their own for the words
      var T = [[20, 18], [80, 20], [52, 52]], P = [44, 30], cols = [C.a, C.b, C.c], m = 1 + Math.floor(t / 1.6) % 3, k;
      ctx.clearRect(0, 0, w, h);
      for (k = 0; k < m; k++) K.ring(ctx, ox + T[k][0] * s, oy + T[k][1] * s, H.dist(P, T[k]) * s, cols[k], 2);
      for (k = 0; k < 3; k++) H.mast(ctx, ox + T[k][0] * s, oy + T[k][1] * s, k < m ? cols[k] : C.muted, 0.9);
      H.phone(ctx, ox + P[0] * s, oy + P[1] * s, C, 0.9);
      K.text(ctx, ['מרחק אחד: מעגל', 'שניים: שתי נקודות', 'שלושה: נקודה אחת'][m - 1], w / 2, h - 10, C.text, K.SMALL, 'center', true);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
  /* Time of arrival: a signal leaves the satellite with its clock time and reaches the receiver later. */
  Campus.gloss('g-tof', function (host, api) {
    var C = api.colors, cv = api.canvas(0.45), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, sx = w * 0.78, sy = h * 0.2, rx = w * 0.22, ry = h * 0.78, u = (t % 2.2) / 1.6;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, sx, sy, rx, ry, C.you + '55', 1.2, [4, 4]);
      if (u <= 1) { var px = sx + (rx - sx) * u, py = sy + (ry - sy) * u, qx = sx + (rx - sx) * Math.max(0, u - 0.12), qy = sy + (ry - sy) * Math.max(0, u - 0.12); H.packet(ctx, qx, qy, px, py, 3, 5, C.a, 2); }
      H.gsat(ctx, sx, sy, C.you, 0.9); H.phone(ctx, rx, ry, C, 0.9);
      K.text(ctx, 'ρ = c · Δt', w * 0.32, h * 0.25, C.text, K.SYM);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
})();
