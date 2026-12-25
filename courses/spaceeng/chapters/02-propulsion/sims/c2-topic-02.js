/* Topic 2 of this chapter, with real bodies: two satellite engines that empty the same tank, and one engine that climbs from the ground to space with a short nozzle or a huge one.
   The engines are rendered pictures (tools/figures3d/engine.py, tank.py), the gas is painted by c0-nozzle.js, the numbers come from 00-kit.js. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02, R = window.Real, N = window.Nozzle, sheet = N.sheet, beat = N.beat;

  /* ---- two engines with the same thrust, each with a tank of 100 kg: who empties it first, and what did the spacecraft get from each? ---- */
  var TANK = { left: 0.3271, w: 0.6541, h: 1.4757, mid: 0.4141, r: 0.29, tilt: 0.1219, exit: 1.4513, re: 0.15 };       // metres in the picture tank-engine: its axis from the left edge, its size, the middle of the ball, its radius, the sine of the look from above, the exit
  /* the height of the liquid in a ball (0 to 1 of its diameter) when the share f of its volume is full */
  function level(f) { var a = 0, b = 1, i, m; for (i = 0; i < 24; i++) { m = (a + b) / 2; if (m * m * (3 - 2 * m) < f) a = m; else b = m; } return (a + b) / 2; }
  Campus.sim('t2-twins', function (host, api) {
    var C = api.colors, cv = sheet(api, 1.15, 0.78, 0.52), t = 0, run = false, MP = 100, clock = 0, sh = N.bell(60), fl = N.flow(sh);
    var F = api.slider({ label: 'דחף (לשניהם)', min: 1, max: 1000, step: 1, value: 400, unit: 'ניוטון', digits: 0, onInput: reset });
    var ia = api.slider({ label: 'דחף סגולי, מנוע כתום', min: 60, max: 3000, step: 10, value: 220, unit: 'שניות', digits: 0, onInput: reset });
    var ib = api.slider({ label: 'דחף סגולי, מנוע ירוק', min: 60, max: 3000, step: 10, value: 320, unit: 'שניות', digits: 0, onInput: reset });
    api.button('הדלקה', function () { reset(); light(); });
    var out = api.readout();
    api.note('לכל מנוע מכל של 100 ק"ג. שני המנועים דוחפים באותו כוח, ולכן החללית מקבלת מכל אחד מהם אותו מתקף בכל שנייה. ההבדל הוא כמה מהר המכל מתרוקן. הזמן כאן רץ מהר מהמציאות, ובריק הלהבה כמעט לא נראית.');
    api.onState(function (s) { if (s.f) F.set(s.f); if (s.a) ia.set(s.a); if (s.b) ib.set(s.b); reset(); if (s.at) t = s.at * most(); if (s.run) light(); });   // at: a moment, as a part of the longer burn
    function most() { return Math.max(burn(ia.value), burn(ib.value)); }
    function light() { if (H.STILL) { t = most(); api.redraw(); } else run = true; }
    function reset() { t = 0; run = false; api.redraw(); }
    function burn(isp) { return MP / (F.value / (isp * H.G0)); }       // seconds until the tank is empty
    beat(api, function (dt) { if (!run) return; clock += dt; t += dt * most() / 7; if (t >= most()) { t = most(); run = false; } });      // the longer burn plays in seven seconds
    function liquid(ctx, cx, cy, r, f, col) {
      if (f <= 0) return;
      var u = level(f) * 2 - 1, y = cy - u * r, q = r * Math.sqrt(Math.max(0, 1 - u * u)), g = ctx.createLinearGradient(cx - r, 0, cx + r, 0);
      g.addColorStop(0, col + 'aa'); g.addColorStop(0.3, col + 'e6'); g.addColorStop(0.62, col + 'c4'); g.addColorStop(1, col + '80');
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.clip(); ctx.beginPath(); ctx.moveTo(cx - q, y); ctx.ellipse(cx, y, q, q * TANK.tilt, 0, Math.PI, 0, true); ctx.lineTo(cx + r, y + 2); ctx.lineTo(cx + r, cy + r); ctx.lineTo(cx - r, cy + r); ctx.lineTo(cx - r, y + 2); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx, y, q, q * TANK.tilt, 0, 0, 2 * Math.PI); ctx.fillStyle = col; ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fill(); ctx.restore();
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, two = R.split(cv, 0.62, 0.60), tall = two[2], p = { x: 0, y: 0, w: two[0].w - (tall ? 0 : 8), h: two[0].h - (tall ? 8 : 0) }, b = two[1], both = [[ia.value, C.b, 0.75, 'כתום'], [ib.value, C.c, 0.25, 'ירוק']];
      ctx.clearRect(0, 0, w, h);
      var s = Math.min((p.h - 30) / (TANK.h + 0.52), p.w / 2 / 0.80), top = 26 + (p.h - 30 - (TANK.h + 0.52) * s) / 2;
      R.inside(ctx, p, function () {
        N.sky(ctx, p, 300, api);
        both.forEach(function (e) {
          var T = burn(e[0]), left = Math.max(0, 1 - t / T), cx = p.x + p.w * e[2], cy = top + TANK.mid * s, on = run && left > 0, k = TANK.re * s / sh.re;
          if (on) { ctx.save(); ctx.translate(cx, top + TANK.exit * s - sh.L * k); ctx.rotate(Math.PI / 2); N.gas(ctx, { k: k, sh: sh, fl: fl, pc: 60000 / fl.pe, pa: 12000, t: clock, from: sh.L * k, end: p.y + p.h - (top + TANK.exit * s - sh.L * k), half: p.w * 0.25, tail: p.h - (top + TANK.exit * s) }); ctx.restore(); }
          ctx.fillStyle = 'rgba(8,12,22,0.55)'; ctx.beginPath(); ctx.arc(cx, cy, TANK.r * s, 0, 2 * Math.PI); ctx.fill();
          liquid(ctx, cx, cy, TANK.r * s, left, e[1]);
          R.pic(ctx, 'tank-engine', { x: cx - TANK.left * s, y: top, w: TANK.w * s, h: TANK.h * s }, api);
          R.word(ctx, K.fmt(e[0]) + ' שניות', cx, 13, e[1], K.LABEL, true);
          R.word(ctx, K.fmt(MP * left, 0) + ' ק"ג', cx, cy - TANK.r * s * 0.45, '#FFFFFF', K.LABEL, true);
        });
      });
      /* what the spacecraft got from each engine */
      var end = Math.max(ia.value, ib.value) * H.G0 * MP / 1000, y1 = b.y + b.h - 40, y0 = b.y + 58, bw = Math.min(56, b.w * 0.24), mid = b.x + b.w / 2;
      K.text(ctx, 'המתקף שהצטבר', mid, b.y + 12, C.text, K.SMALL, 'center', true); K.text(ctx, 'אלף ניוטון-שנייה', mid, b.y + 28, C.muted, K.NUMS, 'center', true);
      K.line(ctx, b.x + 8, y1 + 0.5, b.x + b.w - 8, y1 + 0.5, C.line, 1.5);
      both.forEach(function (e) {
        var T = burn(e[0]), got = F.value * Math.min(t, T) / 1000, hh = (y1 - y0) * got / end, x = mid + (e[2] > 0.5 ? 1 : -1) * Math.min(b.w * 0.25, 70);
        if (hh > 0.5) H.round(ctx, x - bw / 2, y1 - hh, bw, hh, Math.min(5, hh / 2), e[1]);
        K.text(ctx, K.fmt(got, 0), x, y1 - hh - 11, e[1], K.LABEL, 'center');
        var said = t <= 0 ? [e[3], ''] : t >= T ? ['נגמר אחרי', H.span(T)] : ['עוד דוחף', '']; K.text(ctx, said[0], x, y1 + 14, t >= T ? e[1] : C.muted, K.SMALL, 'center', true); if (said[1]) K.text(ctx, said[1], x, y1 + 30, e[1], K.SMALL, 'center', true);
      });
      var ra = burn(ia.value), rb = burn(ib.value), better = rb > ra ? 'הירוק' : 'הכתום', k = Math.max(ra, rb) / Math.min(ra, rb);
      out.set(Math.abs(ra - rb) < 1e-6 ? 'שני המנועים זהים.' : 'המנוע ' + better + ' פולט מהר יותר, ולכן שורף פחות דלק בכל שנייה. מאותו מכל הוא נותן מתקף גדול פי <b>' + K.fmt(k, 2) + '</b>, בדיוק היחס בין הדחפים הסגוליים.');
    });
  });

  /* ---- the whole thrust: the same engine from the ground to space, and what the air takes from it ---- */
  var ENG = {   // flow kg/s, speed at the exit m/s, area of the exit m², pressure at the exit Pa, name for the reader; metres in the picture: its axis from the left edge, width, height (the exit is its lower edge), radius of the exit
    sl: [280, 2980, 0.95, 60000, 'מנוע של שלב ראשון', { pic: 'engine-sl', left: 0.7485, w: 1.3636, h: 2.3818, re: 0.55, part: 0.50 }],
    vac: [280, 3250, 9.0, 6000, 'מנוע ואקום של שלב עליון', { pic: 'engine-vac', left: 1.7263, w: 3.4526, h: 5.8, re: 1.695, part: 0.60 }]
  };
  Campus.sim('t2-altitude', function (host, api) {
    var C = api.colors, cv = sheet(api, 1.15, 0.78, 0.56), eng = 'sl', t = 1.7, sh = null, fl = null, was = '';
    var pick = api.choice({ label: 'המנוע', options: [{ value: 'sl', label: 'נחיר קצר, לשלב ראשון' }, { value: 'vac', label: 'נחיר ענק, לשלב עליון' }], value: 'sl', onChange: function (v) { eng = v; } });
    var hs = api.slider({ label: 'גובה', min: 0, max: 80, step: 1, value: 0, unit: 'ק"מ', digits: 0 });
    var out = api.readout();
    api.note('אותה זרימת מסה בשני המנועים. הלחץ באוויר לפי מודל פשוט, שקטן פי 2.7 בכל 7.2 ק"מ. המנוע הגדול הוא דוגמה: מנוע ואקום אמיתי לא מדליקים ליד הקרקע. צבע הגז ואורך הפלומה הם המחשה.');
    api.onState(function (s) { if (s.eng) pick.set(s.eng); if (s.h != null) hs.set(s.h); });
    function thrust(e, hk) { return e[0] * e[1] + (e[3] - H.pAir(hk)) * e[2]; }
    function parts() { return R.split(cv, 0.42, 0.56); }
    function axes() { var p = parts()[1]; return { x0: p.x + 44, x1: p.x + p.w - 12, y0: p.y + 24, y1: p.y + p.h - 34, xmin: -3, xmax: 80, ymin: 0, ymax: 1150 }; }
    function go(x) { hs.set(Math.max(0, Math.round(H.plot(axes()).XI(x)))); }
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(axes()); return [P.X(hs.value), P.Y(thrust(ENG[eng], hs.value) / 1000)]; }, set: go }], { hint: 'גררו את הנקודה' });
    api.drag(cv, { start: function (x, y) { var o = axes(); return x > o.x0 - 12 && y > o.y0 - 12; }, move: go });
    beat(api, function (dt) { t += dt; });
    function kpa(q) { return q < 20 ? 'כמעט 0' : K.fmt(q / 1000, q < 950 ? 2 : q < 9950 ? 1 : 0) + ' kPa'; }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, e = ENG[eng], B = e[5], hk = hs.value, pa = H.pAir(hk), two = parts(), tall = two[2], r = two[0];
      if (was !== eng) { was = eng; sh = N.bell(e[2] / (Math.PI * 0.127 * 0.127)); fl = N.flow(sh); }
      ctx.clearRect(0, 0, w, h);
      r = { x: r.x, y: r.y, w: r.w - (tall ? 0 : 8), h: r.h - (tall ? 6 : 0) };
      var s = Math.min(r.h * B.part / B.h, (r.w / 2 - 4) / Math.max(B.left, B.re)), cx = r.x + r.w / 2, ye = r.y + B.h * s - 2, k = B.re * s / sh.re, re = B.re * s;
      R.inside(ctx, r, function () {
        N.sky(ctx, r, hk, api); N.shade(ctx, r, r.y + r.h - ye, true);
        ctx.save(); ctx.translate(cx, ye - sh.L * k); ctx.rotate(Math.PI / 2); N.gas(ctx, { k: k, sh: sh, fl: fl, pc: e[3] / fl.pe, pa: pa, t: t, from: sh.L * k - 2, end: r.y + r.h - (ye - sh.L * k), half: r.w / 2 }); ctx.restore();
        R.pic(ctx, B.pic, { x: cx - B.left * s, y: ye - B.h * s, w: B.w * s, h: B.h * s }, api);
        /* at the exit: the gas presses on what is outside, and the air presses back */
        var len = Math.min(46, (r.y + r.h - ye) - 46), xl = Math.max(r.x + 20, cx - re - 16), xr = Math.min(r.x + r.w - 20, cx + re + 16), a = Math.max(6, len * e[3] / H.P0), b = pa < 300 ? 0 : Math.max(6, len * pa / H.P0), y = ye + 5;
        ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(r.x + 6, ye + 1); ctx.lineTo(cx - re - 3, ye + 1); ctx.moveTo(cx + re + 3, ye + 1); ctx.lineTo(r.x + r.w - 6, ye + 1); ctx.stroke(); ctx.restore();
        R.arrow(ctx, xl, y, xl, y + a, C.b, 4); if (b) R.arrow(ctx, xr, y + b, xr, y, C.a, 4);
        var ty = r.y + r.h - 28; R.word(ctx, 'הגז', r.x + 8, ty, C.b, K.SMALL, true, 'left'); R.word(ctx, R.lr(kpa(e[3])), r.x + 8, ty + 16, C.b, K.SMALL, false, 'left');
        R.word(ctx, 'האוויר', r.x + r.w - 8, ty, C.a, K.SMALL, true, 'right'); R.word(ctx, pa < 20 ? kpa(pa) : R.lr(kpa(pa)), r.x + r.w - 8, ty + 16, C.a, K.SMALL, pa < 20, 'right');
        /* a ruler of one metre on the line of the exit */
        var x = r.x + r.w - 12; ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.6; ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 3; ctx.beginPath(); ctx.moveTo(x - 4, ye - s); ctx.lineTo(x + 4, ye - s); ctx.moveTo(x, ye - s); ctx.lineTo(x, ye); ctx.moveTo(x - 4, ye); ctx.lineTo(x + 4, ye); ctx.stroke(); ctx.restore();
        R.word(ctx, r.w > 150 ? 'מטר אחד' : 'מטר', x + 5, ye - s - 11, '#FFFFFF', K.NUMS, true, 'right');
      });
      /* the thrust at every height, and between the two lines what the pressures take or add */
      var o = axes(), P = H.plot(o), mom = e[0] * e[1] / 1000, tot = [], v, ym = P.Y(mom), i;
      for (i = 0; i <= 160; i++) { v = i / 2; tot.push([P.X(v), P.Y(thrust(e, v) / 1000)]); }
      [[1, C.a], [-1, C.b]].forEach(function (z) { ctx.save(); ctx.beginPath(); ctx.moveTo(tot[0][0], ym); tot.forEach(function (q) { ctx.lineTo(q[0], z[0] > 0 ? Math.max(ym, q[1]) : Math.min(ym, q[1])); }); ctx.lineTo(tot[160][0], ym); ctx.closePath(); ctx.fillStyle = z[1] + '55'; ctx.fill(); ctx.restore(); });
      H.frame(ctx, o, C);
      [0, 200, 400, 600, 800, 1000].forEach(function (q) { K.text(ctx, K.fmt(q), o.x0 - 6, P.Y(q), C.muted, K.NUMS, 'right'); });
      [0, 20, 40, 60, 80].forEach(function (q) { K.text(ctx, String(q), P.X(q), o.y1 + 12, C.muted, K.NUMS); });
      K.text(ctx, 'גובה (ק"מ)', (o.x0 + o.x1) / 2, o.y1 + 26, C.muted, K.SMALL, 'center', true); K.text(ctx, 'דחף, אלף ניוטון', o.x0 - 34, o.y0 - 12, C.muted, K.SMALL, 'left', true);
      H.curve(ctx, [[o.x0, ym], [o.x1, ym]], C.text, 1.6, [5, 4]); H.curve(ctx, tot, C.c, 3);
      K.text(ctx, o.x1 - o.x0 < 138 ? 'זרימה × מהירות' : 'זרימה כפול מהירות', o.x1 - 6, ym + 15, C.text, K.SMALL, 'right', true); var far = hk > 48; K.text(ctx, 'הדחף כולו', far ? P.X(24) : o.x1 - 6, tot[160][1] - 12, C.c, K.SMALL, far ? 'left' : 'right', true);
      if (tot[0][1] - ym > 90) K.text(ctx, 'מה שהאוויר לוקח', P.X(4.6) + 14, (ym + tot[0][1]) / 2, C.a, K.SMALL, 'left', true);
      var even = -H.HS * Math.log(e[3] / H.P0); K.ring(ctx, P.X(even), ym, 6, C.text, 1.6);       // where the gas and the air press alike
      K.dot(ctx, P.X(hk), P.Y(thrust(e, hk) / 1000), 7, C.you); hand.paint(ctx);
      var Fk = thrust(e, hk), isp = Fk / (e[0] * H.G0), warn = e[3] < 0.35 * pa;
      out.set(e[4] + ', בגובה ' + hk + ' ק"מ: דחף <b>' + K.fmt(Fk / 1000, 0) + ' אלף ניוטון</b>, דחף סגולי <b>' + K.fmt(isp, 0) + ' שניות</b>. ' +
        (warn ? 'לחץ היציאה נמוך בהרבה מלחץ האוויר: בפועל הזרם היה מתנתק מדפנות הנחיר, והמנוע עלול להיפגע.' : Fk > e[0] * e[1] ? 'הגז יוצא בלחץ גבוה מהאוויר, והעודף מוסיף דחף.' : 'לחץ האוויר גבוה מהלחץ ביציאה, וההפרש מוריד מהדחף.'));
    });
  });
})();
