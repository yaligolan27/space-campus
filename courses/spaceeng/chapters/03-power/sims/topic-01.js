/* Space engineering, chapter 3, topic 1: how strong sunlight is, near the Sun and far from it.
   Needs sims/00-kit.js (window.HN03) and the course kit (window.ApolloKit). Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = H.SAT;

  /* =====================================================================================
     2. Sunlight on one square metre, at every distance from the Sun. It is always the same bundle of light: near the Earth it falls on one square metre,
        and the farther it goes, the more of them share it. The distances are to scale, and the picture zooms out as we go away.
     ===================================================================================== */
  Campus.sim('t1-sunlight', function (host, api) {
    var L = window.Lab, R = window.Real, S = window.Sat3, C = api.colors, cv = L.canvas(api, 0.7), t = 0, now = null, PSI = 47 * L.D, PIT = 10 * L.D, FAR = Math.log(35);
    /* the planets in the order of their picture (campus/assets/ground/planets.webp): name, distance, size of the picture (not to scale) */
    var PL = [['כוכב חמה', 0.387, 0.78], ['נוגה', 0.723, 0.94], ['כדור הארץ', 1, 0.98], ['מאדים', 1.524, 0.82], ['צדק', 5.203, 1.4], ['שבתאי', 9.58, 2], ['אורנוס', 19.2, 1.12], ['נפטון', 30.07, 1.12]];
    /* where the rays of the bundle land, in shares of its side */
    var RAYS = []; for (var i0 = 0; i0 < 36; i0++) RAYS.push([(i0 % 6 + 0.5 + 0.6 * (L.rnd(i0, 1) - 0.5)) / 6 - 0.5, (Math.floor(i0 / 6) + 0.5 + 0.6 * (L.rnd(i0, 2) - 0.5)) / 6 - 0.5, L.rnd(i0, 5)]);
    var d = H.logSlider(api, { label: 'מרחק מהשמש', min: 0.3, max: 35, value: 1, unit: '', format: function (v) { return Math.abs(v - 1) < 0.005 ? 'כמו שלנו' : v < 1 ? K.fmt(v * 100, 0) + '% משלנו' : 'פי ' + K.fmt(v, v < 9.95 ? 1 : 0) + ' משלנו'; }, onInput: function () { api.redraw(); } });
    var out = { set: H.say(api.readout()) };
    api.note('המרחקים בין השמש לכוכבי הלכת הם בקנה מידה, והתמונה מתרחקת יחד איתנו. השמש, כוכבי הלכת והלוח גדולים בה הרבה יותר מגודלם האמיתי. גם הבהירות של הלוח מוגזמת: ליד נפטון הוא היה נראה חשוך עוד יותר. הצילומים: NASA (SDO, MESSENGER, Mariner 10, DSCOVR, Hubble, Cassini, Voyager 2).');
    api.onState(function (s) { if (s.d) d.set(s.d); });
    S.onPhotos(function () { api.redraw(); });

    /* where everything stands at the distance a: the Sun (xs, ys), the middle of the wall (X, Y), its side in points, the line of the planets */
    function plan(a) {
      var w = cv.w, h = cv.h, wide = w / h > 1.5, X = w * (wide ? 0.56 : 0.6), xs = K.clamp(w * 0.085, 26, 64), z = K.clamp(Math.min(h * 0.095, w * 0.07), 15, 42), row = h - 23 - z * 0.72, top = 32, M = Math.min((row - z * 0.75 - top) / 1.13, w * 0.5), g = Math.log(a), one = M / 1.6, Y = top + Math.max(M * 0.565, (row - z * 0.75 - top) * 0.47);
      return { X: X, xs: xs, z: z, row: row, M: M, Y: Y, ys: Y + (X - xs) * Math.cos(PSI) / Math.sin(PSI) * Math.sin(PIT), side: one * (a < 1 ? a : 1 + 0.6 * g / FAR), k: (X - xs) / a };
    }
    /* a point of the wall: u to the right and v up, in points, from its middle */
    function at(p, u, v) { return [p.X + u * Math.cos(PSI), p.Y + u * Math.sin(PSI) * Math.sin(PIT) - v * Math.cos(PIT)]; }
    function square(p, s) { return [at(p, -s, s), at(p, s, s), at(p, s, -s), at(p, -s, -s)]; }
    function toSun(p, q, f) { return [p.xs + (q[0] - p.xs) * f, p.ys + (q[1] - p.ys) * f]; }      /* the same point of the bundle nearer to the Sun: f = the share of the way */
    function shape(ctx, q) { ctx.beginPath(); q.forEach(function (a, i) { if (i) ctx.lineTo(a[0], a[1]); else ctx.moveTo(a[0], a[1]); }); ctx.closePath(); }

    /* pulling space sideways: the place under the finger stays under it, and so the planets go by. A press on a planet goes to it */
    var pull = null;
    function hold(x) { var p = plan(Math.exp(now == null ? Math.log(d.value) : now)); if (!pull) { pull = { a: Math.max(0.02, (x - p.xs) / p.k), x: x, far: false }; return; } if (Math.abs(x - pull.x) > 3) pull.far = true; if (pull.far) { d.set(K.clamp(pull.a * (p.X - p.xs) / Math.max(6, x - p.xs), 0.3, 35)); now = Math.log(d.value); } }
    function drop() { if (pull && !pull.far) { var hit = PL.filter(function (q) { return Math.abs(Math.log(q[1] / pull.a)) < 0.16 || Math.abs(q[1] - pull.a) * plan(d.value).k < 13; })[0]; if (hit) d.set(hit[1]); } pull = null; }
    api.grab(cv, [{ at: function () { var p = plan(d.value); return [p.X, p.row]; }, start: function () { pull = null; }, set: hold, end: drop, r: 24 }], { hint: 'גררו את כוכבי הלכת' });
    api.drag(cv, { low: true, start: function (x, y) { pull = null; return x > plan(d.value).xs + 14 && y > cv.h * 0.2; }, move: hold, end: drop });
    H.alive(api, function (dt) { t += dt; if (now != null) { var to = Math.log(d.value); now = Math.abs(to - now) < 0.002 ? to : to + (now - to) * Math.exp(-dt / 0.3); } });

    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, sm = L.small(cv); if (now == null || L.STILL) now = Math.log(d.value);
      var a = Math.exp(now), p = plan(a), s = p.side / 2, one = p.side / a, f = H.flux(a), bright = K.clamp(Math.pow(f / H.S0, 0.27), 0.12, 1.7), face = square(p, s), gold = C.you.slice(0, 7), i, x, y;
      var row = S.shot('planets', api.redraw); if (!row) ctx.canvas.waits = true; ctx.clearRect(0, 0, w, h);
      L.keep(ctx, 'still', { x: 0, y: 0, w: w, h: h }, [!!S.shot('sun-disk', api.redraw)], function (x2) {
        S.stars(x2, S.camera({ x: 0, y: 0, w: w, h: h, eye: [0, 0, 0], at: [0, 1, 0], up: [0, 0, 1], fov: 50 }), { a: 0.5 }); x2.clearRect(w - 170, 0, 170, 76);      /* no star stands between the digits */
        R.sun(x2, p.xs, p.ys, p.z * 0.8, api, 4.4); if (Campus.free() || cv.el.parentNode.clientWidth - cv.el.clientWidth > 8) L.fade(x2, { x: 0, y: 0, w: w, h: h }, p.xs * 0.6, 0, true);      /* on a page, and in a low and wide place that the drawing does not fill, its light is not cut */
      }); if (!S.shot('sun-disk', api.redraw)) ctx.canvas.waits = true;

      /* the line of the planets, to scale: where each one stands on the way from the Sun */
      K.line(ctx, p.xs, p.row, w, p.row, 'rgba(255,255,255,0.18)', 1);
      var here = PL.reduce(function (b, q, i) { return Math.abs(now - Math.log(q[1])) < 0.05 ? i : b; }, -1), put = [], seen = [];
      PL.forEach(function (q, i) {
        x = p.xs + q[1] * p.k; var gap = Math.min(i ? (q[1] - PL[i - 1][1]) * p.k : 99, i < 7 ? (PL[i + 1][1] - q[1]) * p.k : 99), full = p.z * q[2], z = Math.min(full, Math.max(2.4, gap * 0.95 * (i === 5 ? 1.6 : 1))), al = K.clamp((w - x - full * 0.2) / 16, 0, 1);
        if (al <= 0 || !row) return; ctx.save(); ctx.globalAlpha *= al; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(row, i * row.height, 0, row.height, row.height, x - z / 2, p.row - z / 2, z, z); ctx.restore(); seen.push([i, x, z / full, al]);
      });
      /* their names, as many as have room: first the one that we have reached, then from the farthest one inward */
      seen.sort(function (q, r) { return (r[0] === here) - (q[0] === here) || (q[0] === 2 ? -1 : r[0] === 2 ? 1 : r[0] - q[0]); }).forEach(function (q) {
        var name = PL[q[0]][0], n = L.wide(ctx, name, K.SMALL) / 2 + 4, c = K.clamp(q[1], n, w - n); if (q[2] < 0.45 || q[3] < 0.6 || Math.abs(c - q[1]) > n - 6 || put.some(function (b) { return c - n < b[1] && c + n > b[0]; })) return;
        put.push([c - n, c + n]); K.text(ctx, name, c, h - 11, q[0] === here ? C.text : C.muted, K.SMALL, 'center', true);
      });

      /* the wall that the bundle reaches: as many square metres as share its light. Each one gets less, so it is darker */
      var base = at(p, 0, -s), z = p.M * 0.62, E = z / Math.tan(2 * L.D), dash = 'rgba(255,255,255,0.3)', cam = S.camera({ x: p.X - z, y: p.Y - z, w: 2 * z, h: 2 * z, eye: [0, -E * Math.cos(PIT), E * Math.sin(PIT)], at: [0, 0, 0], up: [0, 0, 1], fov: 4, near: E - 2 * z, far: E + 2 * z });
      K.line(ctx, base[0], base[1] + 3, base[0], p.row - p.z * 0.62, dash, 1, [3, 4]);
      if (a < 0.93) { shape(ctx, square(p, one / 2)); ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); }
      var th = Math.max(3, one * 0.035), blue = [0.075, 0.2, 0.5].map(function (v) { return Math.min(1, v * (0.16 + 0.84 * bright)); });
      S.draw(ctx, { cam: cam, items: [{ m: 'box', M: S.mat([Math.sin(PSI) * th / 2, Math.cos(PSI) * th / 2, 0], S.turn([0, 0, 1], 90 - PSI / L.D), [th, 2 * s, 2 * s]), c: blue, metal: 0.35, r: 0.4 }], sun: [-Math.sin(PSI), -Math.cos(PSI), 0], shine: 0, amb: 0.3, shadow: 2 * z });
      ctx.save(); S.onBox(ctx, face[0][0] - 2, face[0][1] - 2, face[2][0] - face[0][0] + 4, face[2][1] - face[0][1] + 4);
      shape(ctx, face); ctx.clip(); var sheen = ctx.createLinearGradient(face[0][0], face[0][1], face[2][0], face[2][1]); sheen.addColorStop(0, 'rgba(190,215,255,' + 0.3 * Math.min(1, bright) + ')'); sheen.addColorStop(0.45, 'rgba(190,215,255,0.04)'); sheen.addColorStop(1, 'rgba(190,215,255,0)'); ctx.fillStyle = sheen; ctx.fillRect(face[0][0], face[0][1] - 2, face[2][0] - face[0][0], face[2][1] - face[0][1] + 4);
      [[one / 6, K.clamp((one / 6 - 3) / 8, 0, 1) * 0.3, 1], [one, K.clamp((one - 2) / 14, 0.16, 1) * 0.8, K.clamp(one * 0.03, 0.8, 3)]].forEach(function (q) {
        if (q[1] < 0.02) return; var n = Math.floor(s / q[0]), col = 'rgba(214,226,246,' + (q[1] * (0.45 + 0.55 * Math.min(1, bright))).toFixed(3) + ')', big = q[0] === one, j, e, A, B;
        for (j = big ? 0 : -n; j <= n; j++) (big ? [-j - 0.5, j + 0.5] : [j]).forEach(function (m) { e = m * q[0]; if (Math.abs(e) > s) return; A = at(p, e, s); B = at(p, e, -s); K.line(ctx, A[0], A[1], B[0], B[1], col, q[2]); A = at(p, -s, e); B = at(p, s, e); K.line(ctx, A[0], A[1], B[0], B[1], col, q[2]); });
      });
      ctx.restore();

      /* the bundle itself, and the square metre that it fills near the Earth */
      var o = [p.xs, p.ys], glow = ctx.createLinearGradient(o[0], o[1], p.X, p.Y); glow.addColorStop(0, gold + '66'); glow.addColorStop(0.35, gold + '30'); glow.addColorStop(1, gold + ('0' + Math.round(34 * Math.min(1.1, bright)).toString(16)).slice(-2));
      shape(ctx, [o].concat(face)); ctx.fillStyle = glow; ctx.fill(); face.forEach(function (q) { var b = toSun(p, q, 0.06); K.line(ctx, b[0], b[1], q[0], q[1], gold + '90', 1.1); });
      shape(ctx, face); ctx.strokeStyle = gold; ctx.lineWidth = 1.6; ctx.stroke();
      RAYS.forEach(function (q, i) {
        var e = at(p, q[0] * p.side, q[1] * p.side), u = (t * 0.32 + q[2]) % 1, b = toSun(p, e, 0.05 + 0.95 * u); K.line(ctx, o[0], o[1], e[0], e[1], gold + '20', 0.8); K.dot(ctx, b[0], b[1], sm ? 1.3 : 1.8, C.you); K.dot(ctx, e[0], e[1], sm ? 1.6 : 2.2, gold + (bright > 0.5 ? 'd0' : '90'));
      });
      var half = at(p, 0, s), room = 0, label = area(a * a); if (a > 1.12) {
        var fr = face.map(function (q) { return toSun(p, q, 1 / a); }), fx = p.xs + p.k, al = K.clamp((a - 1.12) / 0.25, 0, 1) * K.clamp((fx - p.xs - p.z * 0.9) / 10, 0, 1);
        ctx.save(); ctx.globalAlpha *= al; shape(ctx, fr); ctx.fillStyle = gold + '2a'; ctx.fill(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.stroke(); y = Math.max(fr[2][1], fr[3][1]); K.line(ctx, fx, y + 3, fx, p.row - p.z * 0.62, dash, 1, [3, 4]);
        room = L.wide(ctx, 'מ"ר אחד', K.SMALL) / 2; if (half[0] - L.wide(ctx, label, K.LABEL) / 2 - fx - room > 8) K.text(ctx, 'מ"ר אחד', Math.max(fx, room + 4), Math.min(fr[0][1], fr[1][1]) - 10, C.you, K.SMALL, 'center', true); ctx.restore();
      }
      K.text(ctx, label, half[0], face[0][1] - 11, C.text, K.LABEL, 'center', true);
      /* what one of these square metres gets */
      var mine = square(p, Math.min(one, 9e9) / 2), big = '800 ' + (sm ? 21 : 28) + 'px "Noto Sans Hebrew", sans-serif', num = K.fmt(f, f < 10 ? 1 : 0) + ' ואט', nw = L.wide(ctx, num, big), nx = w - 10, ny = sm ? 40 : 52;
      if (a >= 0.93) { shape(ctx, mine); ctx.strokeStyle = C.text; ctx.lineWidth = K.clamp(one * 0.03, 1.2, 2.6); ctx.stroke(); }
      K.line(ctx, mine[1][0], mine[1][1], Math.max(mine[1][0], nx - nw), ny + 15, 'rgba(255,255,255,0.5)', 1); K.line(ctx, nx - nw, ny + 15, nx, ny + 15, 'rgba(255,255,255,0.5)', 1);
      K.text(ctx, 'על מ"ר אחד', nx, ny - (sm ? 21 : 27), C.muted, K.SMALL, 'right', true); K.text(ctx, num, nx, ny, C.you, big, 'right');
      f = H.flux(d.value); out.set('על כל מטר רבוע שפונה לשמש נופלים <b>' + (f < 10 ? K.fmt(f, 1) : K.fmt(f)) + ' ואט</b> של אור' + (Math.abs(d.value - 1) < 0.02 ? '.' : ', ' + (f < H.S0 ? 'פי ' + K.fmt(H.S0 / f, H.S0 / f < 10 ? 1 : 0) + ' פחות' : 'פי ' + K.fmt(f / H.S0, 1) + ' יותר') + ' מאשר ליד כדור הארץ.'));
    });
    function area(m) { return Math.abs(m - 1) < 0.04 ? 'מ"ר אחד' : K.fmt(m, m < 1 ? 2 : m < 10 && Math.abs(m - Math.round(m)) > 0.05 ? 1 : 0) + ' מ"ר'; }
  });
})();
