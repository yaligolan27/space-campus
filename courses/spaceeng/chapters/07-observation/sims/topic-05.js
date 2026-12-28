/* Topic 5: to cover a world. A picture that is built line by line, strips that close around the globe, looking sideways, and one month of
   pictures by our satellites and by those that work today. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, E = window.Eye, D = L.D;

  /* =====================================================================================
     1. How a picture is built while the satellite flies: a line of detectors, or one detector and a mirror that swings.
     ===================================================================================== */
  Campus.sim('t5-broom', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), m = 'line', u = 0.55, run = false, W = 300, Q = 200, noisy = null, spot = 0.3, ALL = 40 / 6.76;      /* the picture is 60 km wide and 40 km long */
    var ch = api.choice({ label: 'גלאים במצלמה', options: [{ value: 'line', label: 'שורה של 12,000' }, { value: 'mirror', label: 'גלאי אחד ומראה' }], value: m, onChange: function (v) { m = v; } }); api.button('לצלם', function () { if (L.STILL) { u = 1; api.redraw(); return; } u = 0; run = true; });
    var say = L.say(api), view = L.view(api, cv, { yaw: 128, pitch: 24, dist: 9.4, fov: 34, at: [0, 0, 1.75], min: 4, max: 70 }); api.note('השדות הם צילום אמיתי של 60 על 40 ק"מ בקנזס (Sentinel-2). המרחקים והלוויין לא בקנה מידה. התמונה נבנית כאן בזמן אמת: 40 ק"מ ב-5.9 שניות. הנקודה של המראה מצוירת בהילוך איטי מאוד.');
    api.onState(function (q) { if (q.m) { m = q.m; ch.set(q.m); } if (q.u != null) u = q.u; });
    api.keeps(function () { return [u, run]; }, function (v) { u = v[0]; run = v[1]; });
    L.alive(api, function (dt) { spot += dt * 0.55; if (run) { u += dt / ALL; if (u >= 1) { u = 1; run = false; } return true; } return m === 'mirror'; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.54, 0.52), sm = G[2], low = cv.low, A = G[0], R = G[1], H = 3.5, k = 3.6 / 60, cam = view(A), im = S.shot('fields-60km', function () { api.redraw(); }), x = (u - 0.5) * 40 * k, hw = 30 * k; ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.5 });
      S.draw(ctx, { cam: cam, items: [{ id: 'ground', m: 'plate', k: 8, pic: 'fields-60km', M: S.mat([0, 0, H], null, [40 * k, 60 * k, 1]), pu: [0, -1, 1], pv: [1, 0, 0], c: '#ffffff', r: 1, noShadow: true }].concat(S.move(S.sat({ wing: 20 }), [x, 0, 0], [1, 0, 0, 0], 0.62)), sun: [0.1, -0.6, -0.75], shine: 0.7, amb: 0.25, shadow: 1.6 });
      var top = cam.at([x, 0, 0.55]), a = cam.at([x, -hw, H]), b = cam.at([x, hw, H]), z = [[-20 * k, -hw], [-20 * k, hw], [x, hw], [x, -hw]].map(function (p) { return cam.at([p[0], p[1], H]); });
      ctx.save(); ctx.fillStyle = 'rgba(255,207,107,0.16)'; ctx.beginPath(); z.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,214,110,' + (m === 'line' ? 0.2 : 0.06) + ')'; ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.closePath(); ctx.fill(); ctx.restore(); K.line(ctx, a[0], a[1], b[0], b[1], m === 'line' ? C.you : 'rgba(255,207,107,0.35)', m === 'line' ? 3 : 1.5);
      if (m === 'mirror') { var f = Math.abs(((L.STILL ? 0.3 : spot) % 1) * 2 - 1), p = cam.at([x, (2 * f - 1) * hw, H]); K.line(ctx, top[0], top[1], p[0], p[1], C.you, 2); K.dot(ctx, p[0], p[1], 5, C.you); }
      if (!sm) L.pill(ctx, m === 'line' ? 'כל השורה נמדדת בבת אחת' : 'נקודה אחרי נקודה, 12,000 פעם בכל שורה', A.x + A.w / 2, cv.h - 18, C.you, { h: 22 });
      /* the picture that is being built */
      var w = sm ? Math.min(R.w * 0.52, (R.h - 18) * 1.5) : Math.min(R.w - 24, low ? (cv.h - 116) * 1.5 : 1e4), h = w / 1.5, X = sm ? R.x + R.w - w - 4 : R.x + R.w - 12 - w, Y = sm ? R.y + 14 : low ? 26 : 40; if (!sm) K.text(ctx, 'התמונה שנבנית', X + w, low ? 13 : 20, C.text, K.LABEL, 'right', true); L.rect(ctx, X, Y, w, h, 'rgba(255,255,255,0.05)');
      if (!im) E.wait(ctx, { x: X, y: Y, w: w, h: h }, C); else {
        if (m === 'mirror' && !noisy) { var c = document.createElement('canvas'), g, d, i, r = E.bell(), s = E.sheet(W, Q); c.width = W; c.height = Q; g = c.getContext('2d'); g.drawImage(im, 0, 0, W, Q); d = g.getImageData(0, 0, W, Q).data; for (i = 0; i < W * Q; i++) for (var j = 0; j < 3; j++) s.d[4 * i + j] = K.clamp(96 + d[4 * i + j] * 0.05 + 58 * r[(i * 3 + j) % 65536], 0, 255); s.done(); noisy = s.c; }
        var src = m === 'line' ? im : noisy; ctx.save(); ctx.beginPath(); ctx.rect(X, Y, w, h * u); ctx.clip(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(src, X, Y, w, h); ctx.restore(); if (u < 1) K.line(ctx, X, Y + h * u, X + w, Y + h * u, C.you, 2.5); L.rect(ctx, X, Y, w, h, null, 'rgba(255,255,255,0.3)');
      }
      var t = m === 'line' ? '0.74 אלפיות שנייה' : '62 מיליארדיות שנייה', e = m === 'line' ? '2,860' : 'פחות מאחד', col = m === 'line' ? C.c : C.b;
      if (sm) { var tx = X - 10; [['זמן מעל פיקסל', C.muted], [t, col], ['אלקטרונים משדה', C.muted], [e, col]].forEach(function (q, i) { K.text(ctx, q[0], tx, R.y + 22 + i * 21 + (i > 1 ? 8 : 0), q[1], K.SMALL, 'right', true); }); }
      else L.rows(ctx, R.x + 12, Y + h + (low ? 17 : 34), R.w - 24, [['זמן מעל כל פיקסל', t, col], ['אלקטרונים משדה בהיר', e, col], ['רעש בכל קריאה', '50'], ['עבר מתחילת הצילום', K.fmt(u * ALL, 1) + ' שניות', C.you]], C, low ? 20 : 25);
      say(m === 'line' ? 'כל גלאי מסתכל על הפיקסל שלו <b>0.74</b> אלפיות שנייה, ואוסף 2,860 אלקטרונים.' : 'גלאי אחד מספיק להסתכל על כל פיקסל רק <b>62</b> מיליארדיות שנייה. האור הולך לאיבוד ברעש.');
    });
  });

  /* =====================================================================================
     2. Strips around the globe, day after day.
     ===================================================================================== */
  Campus.sim('t5-swath', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), p = '5', d = 3, N = 300, sheet = null, near = null, was = '', run = false, acc = 0, told = false, INC = 98.2 * D, WID = { '1': 1, '5': 5, '10': 10, '30': 30, '250': 250 };
    var cp = api.choice({ label: 'פיקסל, במטרים', options: Object.keys(WID).map(function (k) { return { value: k, label: k }; }), value: p, onChange: function (v) { p = v; if (!told) go(); } }), sd = api.slider({ label: 'ימים', min: 1, max: 46, step: 1, value: d, digits: 0, onInput: function (v) { d = Math.round(v); run = false; } });
    api.button('להריץ', go);
    /* the days run from the first one: by the button, and by a new pixel, because beside the text the button is out of sight */
    function go() { var n = Math.min(46, E.cycle(12 * +p).days); if (L.STILL) { d = n; sd.set(d); api.redraw(); return; } d = 1; sd.set(1); acc = 0; run = true; }
    var say = L.say(api), view = L.view(api, cv, { yaw: 20, pitch: 18, dist: 5.2, fov: 25, at: [0, 0, 0], upz: 1, min: -88, max: 88 }); api.note('12,000 פיקסלים בשורה, צילום ישר למטה, 14.6 הקפות ביום. נספרים רק המעברים שבצד המואר. אפשר לסובב את הכדור.');
    api.onState(function (q) { told = true; if (q.p) { p = String(q.p); cp.set(p); } if (q.d) { d = q.d; sd.set(q.d); } told = false; });
    L.alive(api, function (dt) { if (!run) return false; acc += dt; var n = Math.min(46, E.cycle(12 * +p).days); if (acc > Math.max(0.09, 0.4 / n)) { acc = 0; d = Math.min(n, d + 1); sd.roll(d); if (d >= n) run = false; } return true; });
    /* for every longitude at the equator: how far, in degrees, is the nearest crossing on the days before the last one, and on the last one */
    function table() {
      var key = p + '/' + d; if (was === key) return near; was = key; var c = E.cycle(12 * +p), n = 3600, o = [new Float32Array(n).fill(999), new Float32Array(n).fill(999)], all = Math.floor(d * c.per + 1e-6), old = Math.floor((d - 1) * c.per + 1e-6), k, j, i, a, s;
      for (k = 0; k < all; k++) { a = ((40 - k * 360 / c.per) % 360 + 360) % 360; j = k < old ? 0 : 1; s = Math.floor(a * 10); for (i = 0; i <= 180; i++) { o[j][(s + i) % n] = Math.min(o[j][(s + i) % n], Math.abs((s + i + 0.5) / 10 - a)); o[j][(s - i + n) % n] = Math.min(o[j][(s - i + n) % n], Math.abs(a - (s - i + 0.5) / 10)); } } return (near = { t: o, per: c.per, days: c.days });
    }
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.58, 0.64), sm = G[2], low = cv.low, A = G[0], R = G[1], cam = view(A), T = table(), wide = 12 * +p, i, j; ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.5 }); E.globe(ctx, cam, [cam.o ? 0 : 0, 0], 1);
      if (!sheet) { sheet = document.createElement('canvas'); sheet.width = sheet.height = N; } var g = sheet.getContext('2d'), im = g.createImageData(N, N), e = cam.eye, mid = cam.at([0, 0, 0]), rad = cam.px([0, 0, 0], 1) * 1.03, ee = S.dot(e, e), eq = 0;
      var half = wide / 2 / 6371; for (i = 0; i < 3600; i++) if (Math.min(T.t[0][i], T.t[1][i]) * D * Math.sin(INC) < half) eq++;
      for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
        var sx = mid[0] + (2 * (i + 0.5) / N - 1) * rad, sy = mid[1] + (2 * (j + 0.5) / N - 1) * rad, r = cam.ray(sx, sy), b = S.dot(e, r), q = b * b - ee + 1; if (q < 0) continue; var t = -b - Math.sqrt(q), X = e[0] + r[0] * t, Y = e[1] + r[1] * t, Z = e[2] + r[2] * t, la = Math.asin(K.clamp(Z, -1, 1)), si = Math.sin(la) / Math.sin(INC); if (Math.abs(si) > 1) continue;
        /* the pass that goes south through this latitude: how far its longitude is from the longitude where it crossed the equator going north */
        var u = Math.PI - Math.asin(si), off = Math.atan2(Math.cos(INC) * Math.sin(u), Math.cos(u)) / D - 360 / T.per * u / 2 / Math.PI, node = ((Math.atan2(Y, X) / D - off) % 360 + 360) % 360, v = Math.floor(node * 10) % 3600, f = Math.sqrt(Math.max(1e-4, Math.cos(la) * Math.cos(la) - Math.cos(INC) * Math.cos(INC))) * D, thin = Math.max(half, 0.0042), on = T.t[1][v] * f < thin ? 2 : T.t[0][v] * f < thin ? 1 : 0, z = 4 * (j * N + i); if (!on) continue;
        im.data[z] = 255; im.data[z + 1] = on === 2 ? 224 : 190; im.data[z + 2] = on === 2 ? 130 : 80; im.data[z + 3] = (on === 2 ? 215 : 135) * (half < thin ? 0.75 : 1);
      }
      g.putImageData(im, 0, 0); ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip(); ctx.imageSmoothingEnabled = true; ctx.drawImage(sheet, mid[0] - rad, mid[1] - rad, 2 * rad, 2 * rad); ctx.restore();
      var share = eq / 3600, done = d >= T.days, need = T.days === 1 ? 'יום אחד' : E.n(T.days, 0) + ' ימים'; if (share > 0.995 || done) share = 1; L.pill(ctx, 'יום ' + d, A.x + (sm ? 40 : 46), A.y + 18, C.you, { h: 22 });
      if (sm) { L.meter(ctx, R.x + 12, R.y + 14, R.w - 24, 'צולם מקו המשווה', E.pct(share), share, done ? C.c : C.you, C); L.rows(ctx, R.x + 12, R.y + 48, R.w - 24, [['רוחב הפס', L.num(wide) + ' ק"מ'], ['כל קו המשווה', need, C.a]], C, 21); }
      else {
        var x = R.x + 12, w = R.w - 28; K.text(ctx, 'כמה ימים לכל העולם', x + w, low ? 14 : 26, C.text, K.LABEL, 'right', true); L.meter(ctx, x, low ? 40 : 66, w, 'צולם מקו המשווה', E.pct(share), share, done ? C.c : C.you, C);
        L.rows(ctx, x, low ? 80 : 116, w, [['פיקסל', E.n(+p) + ' מטר'], ['רוחב הפס, 12,000 פיקסלים', L.num(wide) + ' ק"מ'], ['הקפות עד עכשיו', L.num(d * T.per, 0)], ['כל קו המשווה', need, C.a]], C, low ? 21 : 27);
        L.legend(ctx, [['#ffe082', 'היום האחרון'], ['rgba(255,190,80,0.6)', 'הימים שלפניו']], x + w, low ? 163 : 244, x, C); K.text(ctx, 'פיקסל קטן פי 5, פס צר פי 5,', x + w, cv.h - (low ? 46 : 52), C.muted, K.SMALL, 'right', true); K.text(ctx, 'ופי 5 יותר ימים.', x + w, cv.h - (low ? 27 : 32), C.muted, K.SMALL, 'right', true);
      }
      say('פיקסל של ' + E.n(+p) + ' מטר נותן פס של ' + L.num(wide) + ' ק"מ. ' + (share === 1 ? 'כל קו המשווה מצולם אחרי <b>' + need + '</b>.' : 'אחרי ' + (d === 1 ? 'יום אחד' : d + ' ימים') + ' צולמו <b>' + E.pct(share) + '</b> מקו המשווה, וכולו מצולם אחרי ' + need + '.'));
    });
  });

  /* =====================================================================================
     3. Looking sideways: how far, how often, and what happens to the pixel and to the houses.
     ===================================================================================== */
  var LATS = { 0: 'קו המשווה', 32: 'קו רוחב 32', 55: 'קו רוחב 55' }, LON = { 0: 24, 32: 20, 55: 30 };      /* the field stands on land at every latitude */
  Campus.sim('t5-tilt', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), t = 20, la = '0';
    var st = api.slider({ label: 'הטיה', min: 0, max: 45, step: 1, value: t, digits: 0, unit: '°', onInput: function (v) { t = v; } }), cl = api.choice({ label: 'מקום השדה', options: Object.keys(LATS).map(function (k) { return { value: LATS[k], label: LATS[k] }; }), value: LATS[0], onChange: function (v) { Object.keys(LATS).forEach(function (k) { if (LATS[k] === v) la = k; }); } });
    var say = L.say(api); api.note('הגובה, המרחקים והעקמומיות של הארץ בקנה מידה. הכפר מצויר חד יותר ממה שמצלמה עם פיקסל של 5 מטר רואה, כדי שייראו הקירות. הזמן הוא ממוצע, בלי עננים.');
    api.onState(function (q) { if (q.t != null) { t = q.t; st.set(q.t); } if (q.la != null) { la = String(q.la); cl.set(LATS[la]); } });
    var geo = null; api.grab(cv, [{ at: function () { return geo ? geo.hit : null; }, set: function (x, y) { if (!geo) return; var a = Math.atan2(Math.abs(x - geo.sat[0]), Math.max(4, y - geo.sat[1])) / D; st.set(K.clamp(Math.round(a), 0, 45)); }, r: 28 }], { hint: 'גררו את המבט' });
    S.shot('village-ground', api.redraw); S.shot('village-skins', api.redraw); S.onPhotos(api.redraw);
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.56, 0.56), sm = G[2], A = G[0], R = G[1], q = E.side(t), f = Math.sqrt(Math.pow(Math.cos(+la * D), 2) - Math.pow(Math.cos(98.2 * D), 2)) / Math.sin(98.2 * D), per = 14.6, wide = 2 * (q.reach + 30), days = 40075 / per * f / wide, big = 2 * (E.side(45).reach + 160), low = cv.low, gh = sm ? A.h : cv.h * (low ? 0.5 : 0.55); ctx.clearRect(0, 0, cv.w, cv.h);
      /* the side view, to scale */
      var z = K.clamp(Math.min(gh * 0.42, A.w * 0.32), 54, 108), top = 0.35 * z + 7, k = Math.min((A.w - 20) / big, (gh - top - 28) / 712), cx = A.x + A.w / 2, gy = top + 700 * k, Rk = E.RE * k; function at(s) { var a = s / E.RE; return [cx + Rk * Math.sin(a), gy + Rk * (1 - Math.cos(a))]; }
      if (S.hasGL() && (!S.ready || !S.shot('village-ground') || !S.shot('village-skins'))) ctx.canvas.waits = true; S.limb(ctx, { x: A.x, y: 0, w: A.w, h: gh }, { cx: cx, gy: gy, r: Rk, km: k, lon: LON[la], lat: +la });
      var ends = [at(-q.reach - 30), at(q.reach + 30)], sat = [cx, top]; ctx.save(); ctx.fillStyle = 'rgba(255,207,107,0.09)'; ctx.beginPath(); ctx.moveTo(cx, top); ctx.lineTo(ends[0][0], ends[0][1]); ctx.lineTo(ends[1][0], ends[1][1]); ctx.closePath(); ctx.fill(); ctx.restore(); var s, pts = []; for (s = -q.reach - 30; s <= q.reach + 31; s += (q.reach + 30) / 20) pts.push(at(s)); L.curve(ctx, pts, 'rgba(255,207,107,0.55)', 4);
      var h0 = at(q.reach - 30 * q.slant / 700), h1 = at(q.reach + 30 * q.slant / 700), hit = at(q.reach); K.line(ctx, cx, top, cx, gy, 'rgba(255,255,255,0.35)', 1.5, [5, 5]); ctx.save(); ctx.fillStyle = 'rgba(255,207,107,0.35)'; ctx.beginPath(); ctx.moveTo(cx, top); ctx.lineTo(h0[0], h0[1]); ctx.lineTo(h1[0], h1[1]); ctx.closePath(); ctx.fill(); ctx.restore(); K.line(ctx, cx, top, hit[0], hit[1], C.you, 2.5); K.dot(ctx, hit[0], hit[1], 6, C.you); geo = { hit: hit, sat: sat };
      if (t > 0) { ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, top, z * 0.43, Math.PI / 2 - t * D, Math.PI / 2); ctx.stroke(); ctx.restore(); }
      S.draw(ctx, { cam: S.camera({ x: cx - z / 2, y: top - z / 2, w: z, h: z, eye: [-24, 0, 0], at: [0, 0, 0], fov: 12.4, shift: [0, 0] }), items: S.move(S.sat({ wing: 58 }), null, S.turn([1, 0, 0], -t)), sun: S.unit([-0.75, 0.35, -0.75]), amb: 0.3, shine: 0.5 });
      L.pill(ctx, '700 ק"מ', cx - 34, top + 350 * k, C.muted, { h: 18 }); if (t > 3) { L.pill(ctx, L.num(q.slant) + ' ק"מ', (cx + hit[0]) / 2 + 40, top + 350 * k, C.you, { h: 18 }); L.pill(ctx, L.num(q.reach) + ' ק"מ הצידה', K.clamp(hit[0], A.x + 60, A.x + A.w - 62), Math.min(hit[1] + 18, gh - 11), C.you, { h: 19 }); }
      /* the village through the camera */
      var B = sm ? { x: R.x + R.w * 0.56, y: R.y + 4, w: R.w * 0.44 - 2, h: R.h - 6 } : { x: R.x + 4, y: low ? 24 : 34, w: R.w - 12, h: gh - (low ? 24 : 34) }, el = q.near * D, cam = S.camera({ x: B.x, y: B.y, w: B.w, h: B.h, eye: [120 * Math.cos(el) + 1e-3, 0, 120 * Math.sin(el)], at: [0, 0, 0.2], up: el > 1.5 ? [-1, 0, 0] : [0, 0, 1], fov: B.w / B.h > 1.7 ? 4.6 : B.w / B.h > 1.2 ? 6 : 7, far: 400 });
      ctx.save(); ctx.beginPath(); ctx.rect(B.x, B.y, B.w, B.h); ctx.clip(); S.draw(ctx, { cam: cam, items: E.town(true), sun: S.unit([0.62, -0.6, 0.95]), shine: 0.15, amb: 0.34, shadow: 12, around: [0, 0, 0] }); ctx.restore(); Campus.scene(ctx, B.x, B.y, B.w, B.h); if (!sm) K.text(ctx, t < 5 ? 'מלמעלה רואים רק גגות' : t < 24 ? 'הקירות מתחילים להופיע' : 'רואים קירות, והבתים מסתירים', B.x + B.w - 4, low ? 12 : 18, C.text, K.SMALL, 'right', true);
      /* a pixel, straight down and now */
      var dw = days < 1.05 ? 'כל יום' : 'כל ' + K.fmt(days, 1) + ' ימים', okD = days <= 3, okP = q.side <= 8;
      if (sm) L.rows(ctx, R.x + 12, R.y + 22, R.w * 0.56 - 24, [['הזדמנות', dw, okD ? C.c : C.b], ['לאורך הטיסה', K.fmt(q.down, 1) + ' מ\''], ['לרוחב', K.fmt(q.side, 1) + ' מ\'', okP ? C.c : C.b]], C, 27);
      else {
        var y = gh + (low ? 12 : 20), u = low ? 5.6 : 8.5, X = A.x + A.w - 30; K.text(ctx, 'פיקסל על הקרקע', X, y + 4, C.muted, K.SMALL, 'right', true); L.rect(ctx, X - 5 * u, y + (low ? 16 : 22), 5 * u, 5 * u, 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.5)'); K.text(ctx, 'ישר למטה: 5 על 5 מטר', X - 5 * u - 12, y + (low ? 30 : 44), C.text, K.SMALL, 'right', true); L.rect(ctx, X - q.side * u, y + (low ? 54 : 78), q.side * u, q.down * u, 'rgba(255,207,107,0.3)', C.you); K.text(ctx, 'עכשיו: ' + K.fmt(q.down, 1) + ' על ' + K.fmt(q.side, 1) + ' מטר', X - q.side * u - 12, y + (low ? 70 : 100), C.you, K.SMALL, 'right', true);
        L.rows(ctx, R.x + 8, gh + (low ? 20 : 28), R.w - 24, [['אפשר להגיע לצדדים עד', L.num(q.reach) + ' ק"מ'], ['מקום השדה', LATS[la]], ['הזדמנות לצלם אותו', dw, okD ? C.c : C.b], ['הפיקסל לרוחב', K.fmt(q.side, 1) + ' מטר', okP ? C.c : C.b]], C, low ? 24 : 27);
      }
      say((t ? 'בהטיה של עד ' + (t === 1 ? 'מעלה אחת' : t + ' מעלות') + ' מגיעים ' + E.n(q.reach, 0) + ' ק"מ לכל צד.' : 'ישר למטה מצלמים רק פס של 60 ק"מ.') + ' הזדמנות לצלם את השדה מגיעה בממוצע ' + (days < 1.05 ? '<b>בכל יום</b>' : 'כל <b>' + K.fmt(days, 1) + '</b> ימים') + ', ורוחב הפיקסל הוא <b>' + K.fmt(q.side, 1) + '</b> מטר.');
    });
  });

  /* =====================================================================================
     4. A fleet of satellites: the boats of one harbour as each satellite sees them, and one month of its pictures. A day with a picture is a round window with the boats in it,
        and a day without one is an empty ring. The real satellites stand in a row, from the smallest pixel to the largest.
     ===================================================================================== */
  /* p: metres to a pixel. d: days between two pictures. c: what it takes; `some` = only what was ordered. The first one is ours */
  var FLEET = [{ s: 'שלנו' },
    { n: 'WorldView-3', p: 0.31, d: 4.5, k: 'לוויין אחד', c: 'רק מה שהזמינו', some: true }, { n: 'Planet', p: 3.7, d: 1, k: 'יותר מ-100 לוויינים', c: 'כמעט כל היבשה' }, { n: 'Sentinel-2', p: 10, d: 5, k: 'שני לוויינים', c: 'כל היבשה' },
    { n: 'Landsat 8 ו-9', s: 'Landsat', p: 30, d: 8, k: 'שני לוויינים', c: 'כל היבשה' }, { n: 'MODIS', p: 250, d: 1.2, k: 'לוויין אחד', c: 'כל העולם' }, { n: 'לוויין מזג אוויר', s: 'מזג אוויר', p: 500, d: 10 / 1440, k: 'לוויין אחד', c: 'כל הצד שמולו' }];
  Campus.sim('t5-fleet', function (host, api) {
    var C = api.colors, cv = L.canvas(api, K.narrow() ? 0.86 : 0.66), p = 5, n = 1, side = false, who = 0, W = 720, H = 480, M = 330 / W, src = null, made = {}, last = '', panes = {}, day = [], i;
    var sn = L.log(api, { label: 'כמה לוויינים', min: 1, max: 200, value: 1, format: function (v) { return String(Math.round(v)); }, onInput: function (v) { n = Math.max(1, Math.round(v)); ours(); } });
    var sp = L.log(api, { label: 'הפיקסל שלנו', min: 0.5, max: 100, value: 5, unit: 'מטר', format: function (v) { return E.n(v, v < 9.95 ? 1 : 0); }, onInput: function (v) { p = v; ours(); } });
    var sw = api.slider({ label: 'מי מצלם', min: 0, max: FLEET.length - 1, step: 1, value: 0, format: function (v) { var q = FLEET[Math.round(v)]; return q.s || q.n; }, onInput: function (v) { who = Math.round(v); } });
    var tg = api.toggle({ label: 'להסתכל גם הצידה, עד 30°', value: false, onChange: function (v) { side = v; ours(); } });
    var say = L.say(api);
    api.note('אותו צילום אוויר של נמל בקליפורניה (USDA NAIP, 2022) עומד כאן בכל הימים, והפיקסלים של כל לוויין מחושבים ממנו. הזמנים הם ממוצע לנקודה על קו המשווה, בלי עננים. הנתונים של הלוויינים האמיתיים פורסמו בידי מי שמפעיל אותם. שלנו: 12,000 פיקסלים בשורה, 700 ק"מ.');
    api.onState(function (q) { if (q.p) sp.set(q.p); if (q.n) sn.set(q.n); if (q.side != null) tg.set(q.side); sw.set(q.who || 0); });
    function ours() { if (who) sw.set(0); }
    function days() { return 40075 / 14.6 / (side ? 2 * (412 + 6 * p) : 12 * p) / n; }
    function now(k) { return k ? FLEET[k] : { n: n === 1 ? 'הלוויין שלנו' : n + ' לוויינים כמו שלנו', p: p, d: days(), c: side ? 'רק מה שבחרנו' : 'כל העולם', some: side }; }
    function metres(p) { return p < 0.45 ? E.n(p * 100, 0) + ' ס"מ' : E.n(p, p < 9.95 ? 1 : 0) + ' מטר'; }
    function often(d) { return d > 1.05 ? 'כל ' + E.n(d, d < 9.95 ? 1 : 0) + ' ימים' : d > 0.95 ? 'בכל יום' : E.n(1 / d, d > 0.1005 ? 1 : 0) + ' ביום'; }
    function gap(d) { return d > 1.05 ? E.n(d, d < 9.95 ? 1 : 0) + ' ימים' : d > 0.95 ? 'יום' : d > 0.0625 ? E.n(d * 24, d < 0.4 ? 1 : 0) + ' שעות' : E.n(d * 1440, 0) + ' דקות'; }

    /* the harbour in pixels of p metres. A pixel that is wider than the photograph is one colour */
    function view(p) {
      var key = p.toFixed(3), k = p / M, r, c, s, j, b; if (made[key]) return made[key];
      if (!src) { r = E.read('see-harbor', function () { api.redraw(); }); if (!r) return null; src = [0, 1, 2].map(function (b) { var a = new Float32Array(W * H), j, v; for (j = 0; j < W * H; j++) { v = r.d[4 * j + b] / 255; a[j] = v * v; } return a; }); src.im = r.im; }
      if (k <= 1.05) return (made[key] = { c: src.im, w: W, h: H });
      if (p > 200) k = W; c = src.map(function (a) { return E.coarse(a, W, H, k); }); s = E.sheet(c[0].w, c[0].h); for (j = 0; j < c[0].a.length; j++) for (b = 0; b < 3; b++) s.d[4 * j + b] = 255 * Math.sqrt(c[b].a[j]); s.done();
      if (!FLEET.some(function (q) { return q.p === p; })) { delete made[last]; last = key; } return (made[key] = { c: s.c, w: s.w * k, h: s.h * k, sharp: true });
    }
    /* the photograph with its pixel (x, y) at (X, Y), z points to a pixel of it */
    function lay(ctx, v, X, Y, x, y, z) { ctx.save(); ctx.imageSmoothingEnabled = !v.sharp; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(v.c, X - x * z, Y - y * z, v.w * z, v.h * z); ctx.restore(); }
    /* a round window of d points with `wide` metres of boats, painted once for each size */
    function pane(ctx, p, d, wide) {
      var q = Math.min(2.5, Math.max(1, ctx.getTransform().a)), key = [p.toFixed(3), d.toFixed(1), q].join(), c = panes[key], x, v = view(p); if (c || !v) return c; if (Object.keys(panes).length > 60) panes = {};
      c = panes[key] = document.createElement('canvas'); c.width = c.height = Math.ceil(d * q); x = c.getContext('2d'); x.setTransform(q, 0, 0, q, 0, 0); x.beginPath(); x.arc(d / 2, d / 2, d / 2, 0, 7); x.clip(); lay(x, v, d / 2, d / 2, 545, 156, d * M / wide); return c;
    }
    /* the harbour fills the drawing. The month stands beside the boats, and all the satellites under them: where the drawing is low, at its side, and above the text of a phone they are left out, so that the words stay large */
    function geo() {
      var w = cv.w, h = cv.h, row = w / h < 2, list = !row && !(cv.z > 1.15), big = !row && !list, G = { row: row, list: list, big: big, d: Math.min(w / 7 - 12, h * 0.17) }, foot = row ? G.d + 46 : 0, head = big ? 50 : 42, lw = list ? K.clamp(w * 0.34, 186, 270) : 0;
      var s = Math.min((h - foot - head - 4) / 5, (w - lw) * (list ? 0.53 : 0.5) / 6); G.lw = lw; G.h = h - foot; G.s = s; G.r = s * 0.43; G.mx = lw + 6 * s + 6; G.my = head + Math.max(0, (G.h - head - 4 - 5 * s) / 2); G.sy = G.h + 10 + G.d / 2; G.x = G.mx + 8; return G;
    }
    function pick(x, y) { var G = geo(); return G.row ? (y > G.h ? K.clamp(6 - Math.floor(x / cv.w * 7), 0, 6) : -1) : x < G.lw ? K.clamp(Math.floor(y / cv.h * 7), 0, 6) : -1; }
    var LARGE = K.LABEL.replace('14px', '18px'), MIDDLE = K.LABEL.replace('14px', '15px'), LITTLE = K.SMALL.replace('12px', '11px');
    api.drag(cv, { tap: true, start: function (x, y) { var k = pick(x, y); if (k >= 0) { sw.set(k); api.redraw(); } return false; } });
    for (i = 0; i < 30; i++) day.push(0);
    function count(i, d) { return Math.ceil((i + 1) / d - 1e-9) - Math.ceil(i / d - 1e-9); }
    L.alive(api, function (dt) { var d = now(who).d, go = false, k, t; for (k = 0; k < 30; k++) { t = count(k, d) ? 1 : 0; if (day[k] !== t) { go = true; day[k] = Math.abs(t - day[k]) < 0.02 || L.STILL ? t : day[k] + (t - day[k]) * (1 - Math.exp(-dt / 0.12)); } } return go; });

    api.onDraw(function () {
      var ctx = cv.ctx, A = L.all(cv), G = geo(), q = now(who), d = q.d, v = view(q.p), w = cv.w - G.x, mid = G.x + w / 2, k, x, y, c; ctx.clearRect(0, 0, cv.w, cv.h); if (!v) { E.wait(ctx, A, C); return; } if (L.STILL) for (k = 0; k < 30; k++) day[k] = count(k, d) ? 1 : 0;
      /* what this satellite sees */
      L.keep(ctx, 'seen', A, [q.p.toFixed(3)], function (o) {
        var z = Math.max(cv.w / W, cv.h / H, Math.min(w, G.h) * M / 115), X = K.clamp(mid, cv.w - (W - 560) * z, 560 * z), Y = K.clamp(G.h / 2, cv.h - (H - 200) * z, 200 * z), g; lay(o, v, X, Y, 560, 200, z);
        g = o.createLinearGradient(G.mx - 6, 0, G.mx + 46, 0); g.addColorStop(0, 'rgba(4,8,16,0.86)'); g.addColorStop(1, 'rgba(4,8,16,0)'); o.fillStyle = g; o.fillRect(0, 0, cv.w + 2, cv.h + 2);      /* past the edge: on a screen of 125% the last line of the picture stayed light */
        if (G.row) { g = o.createLinearGradient(0, G.h - 34, 0, G.h + 6); g.addColorStop(0, 'rgba(4,8,16,0)'); g.addColorStop(1, 'rgba(4,8,16,0.86)'); o.fillStyle = g; o.fillRect(0, 0, cv.w + 2, cv.h + 2); } L.fade(o, A, 0, 0);
      }, 'map');
      var tag = { align: 'right', h: G.big ? 27 : 21, 'in': A, font: G.big ? MIDDLE : K.SMALL }; L.pill(ctx, q.n, cv.w - 9, G.big ? 23 : 19, who ? C.text : C.you, tag); L.pill(ctx, 'פיקסל של ' + metres(q.p), cv.w - 9, G.row ? G.h - 14 : cv.h - (G.big ? 23 : 19), C.text, tag);
      if (q.p > 200) K.text(ctx, 'כל הנמל בתוך פיקסל אחד', mid, G.h / 2, '#FFFFFF', G.big ? MIDDLE : K.SMALL, 'center', true);
      /* a month: day 1 stands at the right */
      x = G.lw + 3 * G.s + 4; K.text(ctx, (q.some ? 'הזדמנות ' : 'תמונה ') + (d < 0.95 ? 'כל ' + gap(d) : often(d)), x, G.my - (G.big ? 32 : 27), C.you, G.big ? LARGE : K.LABEL, 'center', true); K.text(ctx, 'כיסוי: ' + q.c, x, G.my - 9, C.text, G.big ? MIDDLE : K.SMALL, 'center', true);
      c = pane(ctx, q.p, 2 * G.r, 46);
      for (k = 0; k < 30; k++) {
        x = G.mx - (k % 6 + 0.5) * G.s; y = G.my + (Math.floor(k / 6) + 0.5) * G.s; K.ring(ctx, x, y, G.r - 0.5, 'rgba(255,255,255,0.26)', 1); if (day[k] < 0.9) K.text(ctx, String(k + 1), x, y, C.muted, G.big ? K.NUMS.replace('12px', '14px') : K.NUMS);
        if (day[k] > 0.01) { ctx.save(); ctx.globalAlpha = day[k]; ctx.drawImage(c, x - G.r, y - G.r, 2 * G.r, 2 * G.r); ctx.restore(); }
      }
      /* all of them, one beside the other */
      if (G.row || G.list) FLEET.forEach(function (f, k) {
        var z = now(k), on = k === who, s = f.s || f.n, u = cv.h / 7, r = G.row ? G.d / 2 : u * 0.4, X = G.row ? cv.w - (k + 0.5) * cv.w / 7 : G.lw - r - 12, Y = G.row ? G.sy : (k + 0.5) * u, a = on ? C.you : C.text, b = on ? C.you : C.muted;
        ctx.drawImage(pane(ctx, z.p, 2 * r, G.row ? 60 : 40), X - r, Y - r, 2 * r, 2 * r); K.ring(ctx, X, Y, r + (on ? 1.5 : 0), on ? C.you : 'rgba(255,255,255,0.4)', on ? 2.5 : 1);
        if (G.row) { var font = cv.w < 480 ? LITTLE : K.SMALL, h = L.wide(ctx, s, font) / 2 + 3; K.text(ctx, s, K.clamp(X + (k === 1 ? 3 : k === 3 ? 2 : 0), h, cv.w - h), Y + r + 13, a, font, 'center', true); K.text(ctx, gap(z.d), X, Y + r + 28, b, font, 'center', true); }
        else { K.text(ctx, s, X - r - 9, Y, a, K.SMALL, 'right', true); K.text(ctx, gap(z.d), 8, Y, b, K.SMALL, 'left', true); }
      });
      if (who) say('<b>' + q.n + '</b>, ' + q.k + '. פיקסל: ' + metres(q.p) + '. ' + (q.some ? 'הזדמנות לצלם את הנמל: <b>' : 'תמונה של הנמל: <b>') + often(d).replace(/ ביום$/, ' פעמים ביום') + '</b>.');
      else say((n === 1 ? 'לוויין אחד' : n + ' לוויינים') + ' עם פיקסל של ' + E.n(p, p < 9.95 ? 1 : 0) + ' מטר: הזדמנות לצלם אותו מקום כל <b>' + (d < 9.95 ? E.n(d, d < 0.095 ? 2 : 1) : L.num(d)) + '</b> ימים' + (d < 0.95 ? ', כלומר ' + E.n(1 / d, d > 0.1005 ? 1 : 0) + ' פעמים ביום' : '') + '.');
    });
  });
})();
