/* Space engineering, chapter 3, topic 1: how much power a satellite needs, how strong sunlight is, and the shadow of the Earth.
   Needs sims/00-kit.js (window.HN03) and the course kit (window.ApolloKit). Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = H.SAT, D2R = Math.PI / 180, TAU = Math.PI * 2;

  /* =====================================================================================
     0. A tap and a bucket: power is how fast, energy is how much. The same two in the satellite: a panel and a battery.
     ===================================================================================== */
  Campus.sim('t1-tap', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.52), FULL = 400, view = 'tap', run = 1, rest = 0, t = 0;
    var vc = api.choice({ label: 'מה רואים', options: [{ value: 'tap', label: 'ברז ודלי' }, { value: 'sat', label: 'לוח וסוללה' }], value: 'tap', onChange: function (v) { view = v; } });
    var p = api.slider({ label: 'הקצב', min: 10, max: 200, step: 5, value: 60, digits: 0, unit: 'ואט', onInput: hold });
    var m = api.slider({ label: 'כמה זמן הוא זורם', min: 5, max: 120, step: 5, value: 60, digits: 0, unit: 'דקות', onInput: hold });
    var say = H.say(api.readout());
    api.note('הזרימה רצה מהר: שעתיים עוברות כאן בחמש שניות. בכל פעם היא מתחילה מדלי ריק.');
    function hold() { run = 1; rest = 0; }                 // a hand on the sliders sees the result at once; the flow starts again when it lets go
    api.onState(function (s) { if (s.v) { view = s.v; vc.set(s.v); } if (s.p) p.set(s.p); if (s.t) m.set(s.t); hold(); });
    H.alive(api, function (dt) { t += dt; if (run < 1) run = Math.min(1, run + dt / (0.5 + m.value / 120 * 5)); else { rest += dt; if (rest > 3.5) { run = 0; rest = 0; } } });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, E = p.value * m.value / 60, now = E * run, on = run < 1, sat = view === 'sat', k;
      ctx.clearRect(0, 0, w, h);
      var cx = w * 0.5, bh = h * 0.5, by = h * 0.43, bt = Math.min(w * 0.36, bh * 1.25), bb = sat ? bt : bt * 0.78, m0 = 5, lev = now / FULL, yl = by + bh - m0 - (bh - 2 * m0) * lev;
      function half(y) { return bb / 2 + (bt - bb) / 2 * (by + bh - y) / bh; }                       // half the width of the bucket at a height
      /* what falls: a stream of water, or charge on its way down a wire */
      var sw = 2 + p.value / 200 * 20, ys = h * 0.27;
      if (sat) {
        K.line(ctx, cx, h * 0.25, cx, by, C.line, 3);
        if (on) H.flow(ctx, [[cx, h * 0.25], [cx, by + 6]], t * 1.1, Math.round(1 + p.value / 32), C.you, 3.5);
      } else if (on) {
        var g = ctx.createLinearGradient(cx - sw / 2, 0, cx + sw / 2, 0); g.addColorStop(0, '#3f8fc4'); g.addColorStop(0.35, '#a8dcf7'); g.addColorStop(1, '#4b9dd0');
        ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - sw / 2, ys);
        for (k = 0; k <= 12; k++) { var yy = ys + (yl - ys) * k / 12; ctx.lineTo(cx - sw / 2 * (1 - 0.18 * k / 12) + Math.sin(t * 9 + k) * 0.7, yy); }
        for (k = 12; k >= 0; k--) { yy = ys + (yl - ys) * k / 12; ctx.lineTo(cx + sw / 2 * (1 - 0.18 * k / 12) + Math.sin(t * 9 + k + 2) * 0.7, yy); }
        ctx.closePath(); ctx.fill(); ctx.restore();
      } else { var dr = (t * 0.8) % 1; if (rest < 1.6) K.dot(ctx, cx, ys + (yl - ys) * dr * dr, 2.2, '#8fd0f2'); }
      /* the bucket (or the battery) and what gathered in it */
      function shape(y0, y1, inset) { ctx.beginPath(); ctx.moveTo(cx - half(y0) + inset, y0); ctx.lineTo(cx + half(y0) - inset, y0); ctx.lineTo(cx + half(y1) - inset, y1); ctx.lineTo(cx - half(y1) + inset, y1); ctx.closePath(); }
      ctx.save();
      var f = ctx.createLinearGradient(0, yl, 0, by + bh);
      if (sat) { f.addColorStop(0, C.c); f.addColorStop(1, '#2f9a76'); } else { f.addColorStop(0, '#6cbfe9'); f.addColorStop(1, '#2a6ea3'); }
      shape(yl, by + bh - m0, m0); ctx.fillStyle = f; ctx.fill();
      if (!sat && now > 2) { ctx.beginPath(); ctx.strokeStyle = '#d5f0ff'; ctx.lineWidth = 2; for (k = 0; k <= 24; k++) { var xx = cx - half(yl) + m0 + (2 * half(yl) - 2 * m0) * k / 24, am = on ? 1.6 : 0.7; ctx[k ? 'lineTo' : 'moveTo'](xx, yl + Math.sin(k * 0.9 + t * 5) * am); } ctx.stroke(); }
      if (!sat && on) { ctx.strokeStyle = 'rgba(213,240,255,0.7)'; ctx.lineWidth = 1.4; for (k = 0; k < 2; k++) { var rr = ((t * 1.3 + k / 2) % 1); ctx.globalAlpha = 1 - rr; ctx.beginPath(); ctx.ellipse(cx, yl, Math.min(half(yl) - m0, sw / 2 + 4 + rr * 26), 3 + rr * 2, 0, 0, 7); ctx.stroke(); } ctx.globalAlpha = 1; }
      ctx.restore();
      if (sat) { H.round(ctx, cx - bt / 2, by, bt, bh, 9, null, C.text, 2); H.rect(ctx, cx - bt * 0.13, by - 8, bt * 0.26, 8, C.text); }
      else { ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(cx - half(by), by); ctx.lineTo(cx - bb / 2, by + bh); ctx.lineTo(cx + bb / 2, by + bh); ctx.lineTo(cx + half(by), by); ctx.stroke(); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx - half(by) - 4, by); ctx.lineTo(cx - half(by) + 6, by); ctx.moveTo(cx + half(by) - 6, by); ctx.lineTo(cx + half(by) + 4, by); ctx.stroke(); ctx.restore(); }
      for (k = 1; k < 4; k++) { yy = by + bh - m0 - (bh - 2 * m0) * k / 4; K.line(ctx, cx + half(yy) - 14, yy, cx + half(yy) - 3, yy, C.text, 1.5); K.text(ctx, String(k * 100), cx + half(yy) + 8, yy, C.muted, K.NUMS, 'left'); }
      /* what gives: a tap whose handle turns with the rate, or a panel in the Sun */
      if (sat) {
        var pw = Math.min(w * 0.4, 190), ph = h * 0.15; H.panel(ctx, cx, h * 0.17, pw, ph, C, on ? 1 : 0, 6, 2);
        if (on) for (k = 0; k < 6; k++) { var u = (t * 0.8 + k * 0.37) % 1, X = cx - pw * 0.42 + pw * 0.84 * k / 5; ctx.save(); ctx.globalAlpha = Math.min(1, 5 * u); K.line(ctx, X - 5 + 5 * u, h * 0.095 * u - 7, X + 5 * u, h * 0.095 * u, C.you, 2); ctx.restore(); }
      } else {
        var pipe = ctx.createLinearGradient(0, h * 0.13, 0, h * 0.2); pipe.addColorStop(0, '#c9d2e0'); pipe.addColorStop(0.5, '#8b97ab'); pipe.addColorStop(1, '#5c677b');
        var ew = Math.max(26, h * 0.085), px = cx + w * 0.2;
        ctx.save(); ctx.fillStyle = pipe; ctx.beginPath(); ctx.moveTo(px, h * 0.12); ctx.lineTo(cx + ew * 0.2, h * 0.12); ctx.quadraticCurveTo(cx - ew / 2, h * 0.12, cx - ew / 2, h * 0.2); ctx.lineTo(cx - ew / 2, ys); ctx.lineTo(cx + ew / 2, ys); ctx.lineTo(cx + ew / 2, h * 0.215); ctx.quadraticCurveTo(cx + ew / 2, h * 0.2, cx + ew * 0.75, h * 0.2); ctx.lineTo(px, h * 0.2); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#aab4c5'; ctx.fillRect(cx - ew / 2 - 3, ys - 5, ew + 6, 5); ctx.fillRect(px - 4, h * 0.105, 7, h * 0.11);
        var hx = cx + ew * 0.95, hy = h * 0.12; ctx.fillRect(hx - 3, hy - h * 0.04, 6, h * 0.045); ctx.fillStyle = C.b; ctx.beginPath(); ctx.ellipse(hx, hy - h * 0.045, ew * (0.66 - (on ? 0.42 * p.value / 200 : 0)), 4.5, 0, 0, 7); ctx.fill(); ctx.restore();
      }
      /* the two numbers, each beside its own thing, and the time that passed */
      var xr = w - 10, nar = w < 460, two = w < 560;                          // two: beside the scale of the bucket there is no room for the number and its unit in one line
      K.text(ctx, 'הספק', xr, h * 0.09, C.muted, K.SMALL, 'right', true); K.text(ctx, K.fmt(p.value) + ' ואט', xr, h * 0.09 + 21, sat ? C.you : '#8fd0f2', '700 ' + (nar ? 16 : 20) + 'px "Noto Sans Hebrew", sans-serif', 'right', true);
      K.text(ctx, 'אנרגיה', xr, h * 0.76, C.muted, K.SMALL, 'right', true); K.text(ctx, K.fmt(now, now < 20 && now % 1 > 0.05 && !on ? 1 : 0) + (two ? '' : ' ואט-שעה'), xr, h * 0.76 + 21, sat ? C.c : '#8fd0f2', '700 ' + (nar ? 16 : 20) + 'px "Noto Sans Hebrew", sans-serif', 'right', true); if (two) K.text(ctx, 'ואט-שעה', xr, h * 0.76 + 40, sat ? C.c : '#8fd0f2', K.SMALL, 'right', true);
      var rx = nar ? w * 0.14 : w * 0.15, ry = h * 0.56, R = Math.min(w * 0.1, h * 0.14), a0 = -Math.PI / 2, a1 = m.value / 120 * TAU;
      K.ring(ctx, rx, ry, R, C.line, 6); ctx.save(); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.strokeStyle = C.you + '44'; ctx.beginPath(); ctx.arc(rx, ry, R, a0, a0 + a1); ctx.stroke(); if (run > 0.005) { ctx.strokeStyle = C.you; ctx.beginPath(); ctx.arc(rx, ry, R, a0, a0 + a1 * run); ctx.stroke(); } ctx.restore();
      K.text(ctx, K.fmt(m.value * run), rx, ry - 6, C.text, '700 17px "Noto Sans Hebrew", sans-serif'); K.text(ctx, 'דקות', rx, ry + 11, C.muted, K.SMALL, 'center', true);
      say('<b>' + K.fmt(p.value) + ' ואט</b> במשך ' + (m.value === 60 ? 'שעה' : m.value === 120 ? 'שעתיים' : K.fmt(m.value) + ' דקות') + ': ' + (sat ? 'בסוללה' : 'בדלי') + ' הצטברו <b>' + K.fmt(E, E < 20 && E % 1 > 0.05 ? 1 : 0) + ' ואט-שעה</b>.');
    });
  });

  /* =====================================================================================
     1. The power budget of our satellite along one orbit.
     ===================================================================================== */
  var LOADS = [   // name, watts when on, share of the orbit it is on, colour key
    ['מחשב', 40, 1, 'a'], ['בקרת מצב', 60, 1, 'd'], ['מקלט', 10, 1, 'e'], ['מערכת החשמל', 15, 1, 'muted'], ['חימום', 50, 0.6, 'b'], ['מצלמה', 200, 0.15, 'you'], ['משדר תמונות', 150, 0.1, 'c']
  ];
  Campus.sim('t1-loads', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.5);
    var cam = api.slider({ label: 'המצלמה עובדת', min: 0, max: 40, step: 1, value: 15, digits: 0, unit: '% מההקפה' });
    var tx = api.slider({ label: 'המשדר עובד', min: 0, max: 40, step: 1, value: 10, digits: 0, unit: '% מההקפה' });
    var out = { set: H.say(api.readout()) }, mt = 0;
    api.note('הקפה אחת של הלוויין שלנו, 98.6 דקות. כל פס הוא מכשיר, והגובה שלו הוא ההספק. האזור הכהה הוא הצל. המצלמה עובדת רק באור, והחימום בעיקר בצל.');
    api.onState(function (s) { if (s.cam != null) cam.set(s.cam); if (s.tx != null) tx.set(s.tx); });
    /* When each load is on, as intervals of the orbit (0 to 1). The shadow is the last 35 minutes. */
    function spans(k) {
      var sh = 1 - S.te / S.T, u;
      if (k === 4) return [[1 - 0.6, 1]];
      if (k === 5) { u = cam.value / 100; return [[0.32 - u / 2, 0.32 + u / 2]]; }
      if (k === 6) { u = tx.value / 100; return [[Math.min(0.62, 0.98 - u), Math.min(0.62, 0.98 - u) + u]]; }
      return [[0, 1]];
    }
    H.alive(api, function (dt) { mt += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, o = { x0: 44, x1: w - 10, y0: 16, y1: h - (nar ? 78 : 58), xmin: 0, xmax: 1, ymin: 0, ymax: 560 }, P = H.plot(o), n = 200, base = [], k, j;
      ctx.clearRect(0, 0, w, h);
      for (j = 0; j < n; j++) base.push(0);
      H.rect(ctx, P.X(1 - S.te / S.T), o.y0, o.x1 - P.X(1 - S.te / S.T), o.y1 - o.y0, C.line + '55');
      K.text(ctx, 'צל', (P.X(1 - S.te / S.T) + o.x1) / 2, o.y0 + 12, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'אור', (o.x0 + P.X(1 - S.te / S.T)) / 2, o.y0 + 12, C.muted, K.SMALL, 'center', true);
      var avg = 0, peak = 0;
      LOADS.forEach(function (L, i) {
        var sp = spans(i), on;
        for (j = 0; j < n; j++) {
          var x = (j + 0.5) / n; on = sp.some(function (s) { return x >= s[0] && x < s[1]; });
          if (!on) continue;
          H.col(ctx, P.X(j / n), P.X((j + 1) / n), P.Y(base[j] + L[1]), P.Y(base[j]), C[L[3]] + 'bb'); base[j] += L[1];
        }
        avg += L[1] * (i === 5 ? cam.value / 100 : i === 6 ? tx.value / 100 : L[2]);
      });
      base.forEach(function (b) { if (b > peak) peak = b; });
      H.frame(ctx, o, C); o.yt = [0, 100, 200, 300, 400, 500]; H.ticks(ctx, o, C, null, function (v) { return K.fmt(v); });
      K.text(ctx, 'ואט', o.x0 - 8, o.y0 - 6, C.muted, K.SMALL, 'right', true);
      K.line(ctx, o.x0, P.Y(avg), o.x1, P.Y(avg), C.text, 2, [7, 5]);
      K.tag(ctx, 'ממוצע ' + K.fmt(avg) + ' ואט', o.x0 + 8, P.Y(avg) - 14, C.text, K.SMALL, 'left', true);
      /* the satellite on its way around: where it is now, and how much it takes at this moment */
      var u = (mt / 14) % 1, X = P.X(u), now = base[Math.min(n - 1, Math.floor(u * n))];
      K.line(ctx, X, o.y0 + 46, X, o.y1, C.text + '66', 1.4, [3, 4]); K.dot(ctx, X, P.Y(now), 9, C.text + '33'); K.dot(ctx, X, P.Y(now), 4.5, C.text);
      H.craft(ctx, K.clamp(X, o.x0 + 18, o.x1 - 18), o.y0 + 34, 17, C, 1, u < 1 - S.te / S.T);
      H.legend(ctx, LOADS.map(function (L) { return [C[L[3]] + 'dd', L[0] + ' ' + L[1]]; }), w - 8, o.y1 + 20, 6, C);
      out.set('ממוצע: <b>' + K.fmt(avg) + ' ואט</b>. עם מרווח של 20%: <b>' + K.fmt(avg * 1.2) + ' ואט</b>. הרגע העמוס ביותר: ' + K.fmt(peak) + ' ואט. אנרגיה בהקפה אחת: ' + K.fmt(avg * S.T / 60) + ' ואט-שעה.');
    });
  });

  /* =====================================================================================
     2. Sunlight on one square metre, at every distance from the Sun.
     ===================================================================================== */
  var PLANETS = [['חמה', 0.387], ['נוגה', 0.723], ['כדור הארץ', 1], ['מאדים', 1.524], ['צדק', 5.203], ['שבתאי', 9.58], ['אורנוס', 19.2], ['נפטון', 30.07]];
  Campus.sim('t1-sunlight', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.47);
    var d = H.logSlider(api, { label: 'מרחק מהשמש', min: 0.3, max: 35, value: 1, unit: 'מרחקי ארץ-שמש', format: function (v) { return K.fmt(v, v < 10 ? 2 : 1); }, onInput: function () { api.redraw(); } });
    var out = { set: H.say(api.readout()) }, mt = 0;
    api.note('שני הצירים בסולם לוגריתמי: כל קו הוא פי 10. גררו את הנקודה, או לחצו על שם של כוכב לכת.');
    api.onState(function (s) { if (s.d) d.set(s.d); });
    function box() { return { x0: 54, x1: cv.w - 14, y0: 18, y1: cv.h - H.foot(cv.w), xmin: 0.3, xmax: 35, ymin: 0.8, ymax: 20000, xlog: true, ylog: true }; }
    var g = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(d.value), P.Y(H.flux(d.value))]; }, set: function (x) { d.set(H.plot(box()).XI(x)); }, r: 20 }], { hint: 'גררו לאורך הקו' });
    api.drag(cv, { low: true, start: function (x, y) { var P = H.plot(box()), hit = PLANETS.filter(function (p) { return Math.abs(P.X(p[1]) - x) < 16 && Math.abs(P.Y(H.flux(p[1])) - y) < 34; })[0]; if (hit) { d.set(hit[1]); } return false; } });
    H.alive(api, function (dt) { mt += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, o = box(), P = H.plot(o), k, pts = [];
      ctx.clearRect(0, 0, cv.w, cv.h); o.yt = [1, 10, 100, 1000, 10000]; o.xt = [0.3, 1, 3, 10, 30];
      H.grid(ctx, o, C); H.frame(ctx, o, C); H.ticks(ctx, o, C, function (v) { return String(v); }, function (v) { return K.fmt(v); });
      for (k = 0; k <= 60; k++) { var x = 0.3 * Math.pow(35 / 0.3, k / 60); pts.push([P.X(x), P.Y(H.flux(x))]); }
      H.curve(ctx, pts, C.you, 3);
      PLANETS.forEach(function (p, i) {               // names above the line; the last two below it, where there is room; clear of the handle
        var X = P.X(p[1]), Y = P.Y(H.flux(p[1])), near = Math.abs(P.X(d.value) - X) < 22; K.dot(ctx, X, Y, 4.5, C.a);
        if (i > 5) K.text(ctx, p[0], X - (near ? 24 : 9), Y + (near ? 14 : 9), C.muted, K.SMALL, 'right', true); else K.text(ctx, p[0], X + (near ? 24 : 9), Y - (near ? 14 : 9), C.muted, K.SMALL, 'left', true);
      });
      K.text(ctx, 'ואט למטר רבוע', o.x0 + 8, o.y1 - 12, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'מרחק מהשמש (כדור הארץ = 1)', (o.x0 + o.x1) / 2, o.y1 + 30, C.muted, K.SMALL, 'center', true);
      K.dot(ctx, P.X(d.value), P.Y(H.flux(d.value)), 7, C.b); g.paint(ctx, C.b);
      /* one square metre at this distance: fewer photons reach it as the Sun gets farther (their number goes with the square root, so that a few are still seen far away) */
      var f = H.flux(d.value), side = Math.min(54, cv.w * 0.13), sx = o.x1 - side - 14, sy = o.y0 + 34;
      H.panel(ctx, sx + side / 2, sy + side / 2, side, side, C, 1, 3, 3); H.hits(ctx, sx, sy, side, side, mt, K.clamp(Math.round(9 * Math.sqrt(f / H.S0)), 1, 26), C.you); K.text(ctx, 'מטר רבוע', sx + side / 2, sy + side + 13, C.muted, K.SMALL, 'center', true);
      out.set('על כל מטר רבוע שפונה לשמש נופלים <b>' + (f < 10 ? K.fmt(f, 1) : K.fmt(f)) + ' ואט</b> של אור' + (Math.abs(d.value - 1) < 0.02 ? '.' : ', ' + (f < H.S0 ? 'פי ' + K.fmt(H.S0 / f, H.S0 / f < 10 ? 1 : 0) + ' פחות' : 'פי ' + K.fmt(f / H.S0, 1) + ' יותר') + ' מאשר ליד כדור הארץ.'));
    });
  });

  /* =====================================================================================
     3. The shadow of the Earth, for any altitude and any angle between the orbit and the Sun.
     ===================================================================================== */
  Campus.sim('t1-eclipse', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.52), u = 0.2;
    var alt = K.altSlider(api, { min: 400, max: 36000, value: 700 });
    var be = api.slider({ label: 'זווית השמש מעל מישור המסלול', min: 0, max: 90, step: 0.5, value: 22.5, digits: 0, unit: '°' });
    var out = api.readout();
    api.note('השמש משמאל. הרצועה הכהה היא הצל, מפושט לגליל ברוחב של כדור הארץ. בזווית 0 המסלול חוצה את אמצע הצל. ב-90 מעלות הלוויין רוכב על קו הזריחה.');
    api.onState(function (s) { if (s.h) alt.set(s.h); if (s.b != null) be.set(s.b); });
    var YAW = 24 * D2R, PIT = 26 * D2R;
    /* x points away from the Sun, z up. Returns [screen x, screen y, depth]. */
    function proj(p, sc, cx, cy) {
      var x = p[0] * Math.cos(YAW) - p[1] * Math.sin(YAW), y = p[0] * Math.sin(YAW) + p[1] * Math.cos(YAW);
      return [cx + x * sc, cy - (p[2] * Math.cos(PIT) - y * Math.sin(PIT) * -1) * sc, y * Math.cos(PIT) - p[2] * Math.sin(PIT)];
    }
    function pos(r, th, b) { return [r * Math.cos(th) * Math.cos(b), r * Math.sin(th), r * Math.cos(th) * Math.sin(b)]; }
    function dark(p) { return p[0] > 0 && p[1] * p[1] + p[2] * p[2] < K.RE * K.RE; }
    api.loop(function (dt) { u = (u + dt / 9) % 1; api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, r = K.rOf(alt.h), b = be.value * D2R, cx = w * 0.5, cy = h * 0.46, sc = Math.min(w * 0.4, h * 0.4) / r, R = K.RE * sc, k, n = 180;
      ctx.clearRect(0, 0, w, h);
      var dx = Math.cos(YAW), dy = -Math.sin(YAW) * Math.sin(PIT), al = w * 0.1;                // the direction of sunlight on the screen
      for (k = 0; k < 5; k++) { var yy = h * (0.17 + k * 0.16); K.arrow(ctx, 8, yy, 8 + al * dx, yy + al * dy, C.you + '99', 2); }
      K.text(ctx, 'אור השמש', 10, h * 0.05, C.you, K.SMALL, 'left', true);
      var far = proj([r * 2.2, 0, 0], sc, cx, cy), sg = ctx.createLinearGradient(cx + R * 0.8, 0, w, 0); sg.addColorStop(0, C.line + 'aa'); sg.addColorStop(1, C.line + '00');   // the shadow goes on behind the Earth: it fades, it is not cut by the edge of the drawing
      ctx.save(); ctx.strokeStyle = sg; ctx.lineWidth = 2 * R; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(far[0], far[1]); ctx.stroke(); ctx.restore();
      function seg(back) {
        for (var k = 0; k < n; k++) {
          var p = pos(r, 2 * Math.PI * k / n, b), q = pos(r, 2 * Math.PI * (k + 1) / n, b), a = proj(p, sc, cx, cy), c = proj(q, sc, cx, cy);
          if ((a[2] > 0) !== back) continue;
          K.line(ctx, a[0], a[1], c[0], c[1], dark(p) ? C.b : C.a, dark(p) ? 4 : 2.5);
        }
      }
      seg(true); K.earthDisc(ctx, cx, cy, R, C); seg(false);
      var s = pos(r, 2 * Math.PI * u + 0.4, b), sp = proj(s, sc, cx, cy), hid = sp[2] > 0 && Math.hypot(sp[0] - cx, sp[1] - cy) < R;
      if (!hid) K.sat(ctx, sp[0], sp[1], C, dark(s) ? C.muted : C.you, 5);
      /* the orbit as a strip of time */
      var T = K.period(r) / 60, te = H.shadowMin(alt.h, be.value), y0 = h - 30, bx = 14, bw = w - 28;
      H.rect(ctx, bx, y0, bw, 14, C.you + '88'); H.rect(ctx, bx, y0, bw * te / T, 14, C.b);
      K.text(ctx, 'אור', bx + bw - 4, y0 - 10, C.you, K.SMALL, 'right', true); if (te > 0) K.text(ctx, 'צל', bx + 2, y0 - 10, C.b, K.SMALL, 'left', true);
      function mins(m) { return m < 119 ? K.fmt(m) + ' דקות' : K.fmt(m / 60, 1) + ' שעות'; }
      out.set('הקפה: ' + mins(T) + '. ' + (te > 0 ? 'בצל: <b>' + mins(te) + '</b>, ' + K.fmt(te / T * 100) + '% מההקפה. באור: ' + mins(T - te) + '.' : '<b>אין צל בכלל:</b> המסלול כולו עובר לצד הצל.'));
    });
  });

  /* =====================================================================================
     4. The four parts of the power system, through sunlight and shadow, and what one more device drags with it.
     ===================================================================================== */
  var PARTS = { src: 'מקור', reg: 'ויסות', sto: 'אגירה', dis: 'חלוקה' };
  Campus.sim('t1-parts', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1 : 0.56), mode = 'all', hi = null, u = 0.1, t = 0, box = {};
    var mc = api.choice({ label: 'איפה הלוויין', options: [{ value: 'all', label: 'הקפה שלמה' }, { value: 'sun', label: 'באור' }, { value: 'dark', label: 'בצל' }], value: 'all', onChange: function (v) { mode = v; } });
    var add = api.slider({ label: 'מכשיר נוסף, שעובד תמיד', min: 0, max: 200, step: 10, value: 0, digits: 0, unit: 'ואט' });
    var say = H.say(api.readout());
    api.note('הלוויין שלנו: 240 ואט, 35 דקות צל בכל הקפה. הלוח והסוללה גדלים בציור לפי מה שהמכשיר הנוסף דורש. לחצו על אחד החלקים.');
    api.onState(function (s) { if (s.m) { mode = s.m; mc.set(s.m); } if (s.add != null) add.set(s.add); hi = s.hi || null; });
    api.keeps(function () { return hi; }, function (v) { hi = v; });
    api.drag(cv, { low: true, start: function (x, y) { var k, b; for (k in box) { b = box[k]; if (Math.abs(x - b[0]) < b[2] / 2 + 8 && Math.abs(y - b[1]) < b[3] / 2 + 8) { hi = hi === k ? null : k; break; } } return false; } });
    H.alive(api, function (dt) { t += dt; u = (u + dt / 14) % 1; });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 460, sh = S.te / S.T, uu = mode === 'sun' ? 0.3 : mode === 'dark' ? 1 - sh / 2 : u, sun = uu < 1 - sh, k;
      /* what the device asks for: panels for its share of the whole orbit, and battery for the shadow */
      var W = S.plan + add.value, dA = H.pArray(add.value, S.te, S.td) / (H.perM2(S.eff, S.sun) * H.life(S.deg, S.years)), dKg = add.value * S.te / 60 / 0.9 / S.dod / 130, area = S.area + dA, lev = sun ? 0.8 + 0.2 * Math.min(1, uu / (1 - sh) * 1.15) : 1 - 0.2 * (uu - 1 + sh) / sh;
      ctx.clearRect(0, 0, w, h);
      var xs = w * 0.85, xr = w * 0.575, xd = w * 0.33, xl = w * 0.105, y = h * 0.42, yb = h * 0.82;
      var ps = Math.sqrt(area / 2), pw = Math.min(w * 0.17, h * 0.3) * ps, ph = pw * 0.72, rw = w * 0.15, rh = h * 0.2, bs = Math.sqrt(W / S.plan), bw = Math.min(w * 0.15, h * 0.24) * bs, bh = bw * 0.72;
      box = { src: [xs, y, pw, ph], reg: [xr, y, rw, rh], sto: [xr, yb, bw, bh], dis: [xd, y, w * 0.06, h * 0.56] };
      /* wires */
      K.line(ctx, xs - pw / 2, y, xr + rw / 2, y, C.line, 3); K.line(ctx, xr - rw / 2, y, xd, y, C.line, 3); K.line(ctx, xr, y + rh / 2, xr, yb - bh / 2 - 6, C.line, 3);
      var L = add.value ? [['מחשב', 1], ['מצלמה', 1], ['משדר', 1], ['מכשיר נוסף', 2]] : [['מחשב', 1], ['מצלמה', 1], ['משדר', 1]], y0 = h * 0.16, y1 = h * 0.68;
      L.forEach(function (q, i) { q[2] = y0 + (y1 - y0) * i / (L.length - 1); K.line(ctx, xd, q[2], xl + w * 0.085, q[2], C.line, 2.5); });
      /* what flows now */
      if (sun) { H.flow(ctx, [[xs - pw / 2, y], [xr + rw / 2, y]], t * 0.75, 4, C.you, 3.4); if (lev < 0.999) H.flow(ctx, [[xr, y + rh / 2], [xr, yb - bh / 2 - 6]], t * 0.9, 3, C.c, 3.2); }
      else H.flow(ctx, [[xr, yb - bh / 2 - 6], [xr, y + rh / 2]], t * 0.9, 3, C.c, 3.4);
      var fc = sun ? C.you : C.c; H.flow(ctx, [[xr - rw / 2, y], [xd, y]], t * 0.9, 3, fc, 3.2);
      L.forEach(function (q, i) { H.flow(ctx, [[xd, q[2]], [xl + w * 0.085, q[2]]], t * 0.6 + i * 0.31, 2, fc, 2.6); });
      /* sunlight on the panel */
      if (sun) for (k = 0; k < 5; k++) { var v = (t * 0.7 + k * 0.37) % 1, X = xs - pw * 0.4 + pw * 0.8 * k / 4, Y0 = h * 0.03, Y1 = y - ph / 2 - 3; ctx.save(); ctx.globalAlpha = Math.min(1, 5 * v, 5 * (1 - v)); K.line(ctx, X, Y0 + (Y1 - Y0) * v - 11, X, Y0 + (Y1 - Y0) * v, C.you, 2.4); ctx.restore(); }
      /* the parts */
      H.panel(ctx, xs, y, pw, ph, C, sun ? 1 : 0, 4, 3);
      H.round(ctx, xr - rw / 2, y - rh / 2, rw, rh, 9, '#152238', C.text, 1.8);
      var gx = xr, gy = y + rh * 0.1, gr = Math.min(rw * 0.36, rh * 0.36); ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = C.line; ctx.beginPath(); ctx.arc(gx, gy, gr, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.strokeStyle = C.ok || C.c; ctx.beginPath(); ctx.arc(gx, gy, gr, Math.PI * 1.4, Math.PI * 1.6); ctx.stroke(); ctx.restore();
      var na = Math.PI * 1.5 + 0.09 * Math.sin(t * 1.7); K.line(ctx, gx, gy, gx + Math.cos(na) * gr * 0.86, gy + Math.sin(na) * gr * 0.86, C.text, 2.2); K.dot(ctx, gx, gy, 3, C.text); K.text(ctx, '28 וולט', gx, y + rh * 0.36, C.muted, K.SMALL, 'center', true);
      H.battery(ctx, xr - bw / 2, yb - bh / 2, bw, bh, lev, C.c, C);
      H.round(ctx, xd - 5, h * 0.12, 10, h * 0.6, 4, '#8b97ab', null); L.forEach(function (q) { K.dot(ctx, xd, q[2], 5, C.text); });
      L.forEach(function (q) { var lw = w * 0.17, lh = Math.min(30, h * 0.105), ex = q[1] === 2; H.round(ctx, xl - lw / 2, q[2] - lh / 2, lw, lh, 7, ex ? C.b + '33' : '#152238', ex ? C.b : C.line, 1.5); K.text(ctx, nar && ex ? 'הנוסף' : q[0], xl, q[2], C.text, K.SMALL, 'center', true); });
      /* names, and a ring on the part in question */
      function name(k, x, yy) { K.text(ctx, PARTS[k], x, yy, hi === k ? C.you : C.text, K.LABEL, 'center', true); }
      name('src', xs, y + ph / 2 + 15); name('reg', xr, y - rh / 2 - 13); name('sto', xr - bw / 2 - 28, yb); name('dis', xd, h * 0.76);
      if (hi && box[hi]) { var b = box[hi], pu = 0.5 + 0.5 * Math.sin(t * 2.6); ctx.save(); ctx.globalAlpha = 0.55 + 0.45 * pu; H.round(ctx, b[0] - b[2] / 2 - 8, b[1] - b[3] / 2 - 8, b[2] + 16, b[3] + 16, 11, null, C.you, 2.4); ctx.restore(); }
      /* where the satellite is */
      var ox = w * 0.87, oy = h * 0.83, R = Math.min(w * 0.045, h * 0.08), r = R * 1.62, half = sh * Math.PI, th = Math.PI / 2 + half + uu * TAU;       // the shadow is under the Earth in the picture; the count starts at the way out of it
      ctx.save(); ctx.lineWidth = 2.5; ctx.strokeStyle = C.you + '99'; ctx.beginPath(); ctx.arc(ox, oy, r, Math.PI / 2 + half, Math.PI / 2 - half + TAU); ctx.stroke(); ctx.strokeStyle = C.line; ctx.beginPath(); ctx.arc(ox, oy, r, Math.PI / 2 - half, Math.PI / 2 + half); ctx.stroke(); ctx.restore();
      K.earthDisc(ctx, ox, oy, R, C); K.sat(ctx, ox + r * Math.cos(th), oy + r * Math.sin(th), C, sun ? C.you : C.muted, 4);
      K.text(ctx, sun ? 'באור' : 'בצל', ox - r - 10, oy, sun ? C.you : C.muted, K.SMALL, 'right', true);
      var more = add.value ? ' עוד ' + K.fmt(add.value) + ' ואט' : '', a1 = K.fmt(dA, 1) + ' מ"ר', k1 = K.fmt(dKg, 1) + ' ק"ג';
      say(hi === 'src' ? '<b>מקור:</b> מייצר חשמל כל עוד יש אור.' + (more ? more + ' דורשים <b>עוד ' + a1 + '</b> של לוח.' : '')
        : hi === 'sto' ? '<b>אגירה:</b> מתמלאת באור ומתרוקנת בצל.' + (more ? more + ' דורשים <b>עוד ' + k1 + '</b> של סוללה.' : '')
        : hi === 'reg' ? '<b>ויסות:</b> שומר על מתח יציב, ועוצר את הטעינה כשהסוללה מלאה.'
        : hi === 'dis' ? '<b>חלוקה:</b> קו משלו לכל מכשיר, עם מתג והגנה.'
        : more ? 'בשביל' + more + ' הלוויין צריך <b>עוד ' + a1 + '</b> של לוח <b>ועוד ' + k1 + '</b> של סוללה.'
        : mode === 'dark' ? '<b>בצל:</b> הסוללה מזינה את כל המכשירים.' : mode === 'sun' ? '<b>באור:</b> הלוחות מזינים את המכשירים, וגם ממלאים את הסוללה.' : 'באור הלוחות מזינים את המכשירים וממלאים את הסוללה. בצל הסוללה מזינה לבד.');
    });
  });
})();
