/* Chapter 1, topic 2: forces and Newton's laws. */
(function () {
  'use strict';
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var G0 = 9.80665;               // m/s^2, standard gravity (shown as 9.81)
  var G_MOON = 1.62;              // m/s^2, surface gravity of the Moon
  var G_MARS = 3.73;              // m/s^2, surface gravity of Mars
  var PUSH_V0 = 4;                // m/s, speed of the puck right after the push (illustrative)
  var TRACK = 40;                 // m, length of the drawn track
  var M_PERSON = 80;              // kg, the person on the scale
  var M_ASTRO = 200;              // kg, astronaut with suit (illustrative round number)
  var PUSH_F = 200, PUSH_T = 0.5; // N and s, the astronaut's push on the bag (illustrative)

  /* true while nothing moves by itself: the device asks for less motion, and the drawing was not started */
  function still() { return !!(Campus.still && Campus.still()); }
  /* ---- drawing helpers ---- */
  function arrow(ctx, x1, y1, x2, y2, color, w, dash) {
    var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy);
    ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = w || 3; ctx.lineCap = 'round';
    if (dash) ctx.setLineDash(dash);
    if (len < 1.5) { ctx.restore(); return; }
    var ux = dx / len, uy = dy / len, head = Math.min(12, len * 0.45);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * head * 0.7, y2 - uy * head * 0.7); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * head - uy * head * 0.5, y2 - uy * head + ux * head * 0.5);
    ctx.lineTo(x2 - ux * head + uy * head * 0.5, y2 - uy * head - ux * head * 0.5); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function text(ctx, s, x, y, color, font, align, rtl) {
    ctx.save(); ctx.font = font; ctx.fillStyle = color; ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore();
  }
  function dot(ctx, x, y, r, color) { ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); }
  function box(ctx, x, y, w, h, r, fill, stroke) {
    ctx.save(); ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); }
    ctx.restore();
  }
  function line(ctx, x1, y1, x2, y2, color, w, dash) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 1; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }
  function fmt(n, d) { return Campus.number(n, d); }
  /* a small spacecraft: body with two solar panels */
  function craft(ctx, x, y, s, C) {
    box(ctx, x - s * 1.9, y - s * 0.28, s * 1.2, s * 0.56, 2, C.a + '66', C.a);
    box(ctx, x + s * 0.7, y - s * 0.28, s * 1.2, s * 0.56, 2, C.a + '66', C.a);
    box(ctx, x - s * 0.7, y - s * 0.7, s * 1.4, s * 1.4, 4, C.you, null);
  }
  /* a standing person, feet at (x, yFeet) */
  function person(ctx, x, yFeet, hgt, color) {
    ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    var head = hgt * 0.11, hip = yFeet - hgt * 0.45, neck = yFeet - hgt * 0.78;
    ctx.beginPath(); ctx.arc(x, neck - head, head, 0, 7); ctx.fill();
    ctx.lineWidth = hgt * 0.13; ctx.beginPath(); ctx.moveTo(x, neck + hgt * 0.04); ctx.lineTo(x, hip); ctx.stroke();
    ctx.lineWidth = hgt * 0.075;
    ctx.beginPath(); ctx.moveTo(x - hgt * 0.02, hip); ctx.lineTo(x - hgt * 0.07, yFeet - 2); ctx.moveTo(x + hgt * 0.02, hip); ctx.lineTo(x + hgt * 0.07, yFeet - 2); ctx.stroke();
    ctx.lineWidth = hgt * 0.06;
    ctx.beginPath(); ctx.moveTo(x - hgt * 0.07, neck + hgt * 0.07); ctx.lineTo(x - hgt * 0.14, hip - hgt * 0.02); ctx.moveTo(x + hgt * 0.07, neck + hgt * 0.07); ctx.lineTo(x + hgt * 0.14, hip - hgt * 0.02); ctx.stroke();
    ctx.restore();
  }

  /* =====================================================================================
     1. Net force: several forces on one body add up as vectors. Drag the arrow heads.
     ===================================================================================== */
  Campus.sim('t2-net-force', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.6);
    var f1 = [40, 0], f2 = [0, 40], f3 = [-30, -20], three = false;
    var tg = api.toggle({ label: 'כוח שלישי', value: false, onChange: function (v) { three = v; } });
    api.button('אזנו את הכוחות', function () {
      if (three) { f1 = [40, 0]; f2 = [-20, 30]; f3 = [-20, -30]; } else { f2 = [-f1[0], -f1[1]]; }
    });
    api.button('התחילו מחדש', function () { f1 = [40, 0]; f2 = [0, 40]; f3 = [-30, -20]; });
    var out = api.readout();
    api.note('כל משבצת היא 10 ניוטון. אפשר לגרור את ראשי החצים.');
    api.onState(function (s) { if (s.f1) f1 = s.f1.slice(); if (s.f2) f2 = s.f2.slice(); if (s.f3) f3 = s.f3.slice(); if (s.three != null) tg.set(s.three); });
    api.keeps(function () { return [f1, f2, f3]; }, function (v) { f1 = v[0]; f2 = v[1]; f3 = v[2]; });
    function geom() { return { k: Math.min(cv.w / 190, (cv.w - 68) / 160, cv.h / 124), ox: cv.w / 2, oy: cv.h / 2 }; }      /* 80 newtons, and the name past the head of the arrow */
    function toPx(v, g) { return [g.ox + v[0] * g.k, g.oy - v[1] * g.k]; }
    function put(f, x, y) {
      var g = geom(), mx = Math.floor(cv.w / 2 / g.k / 10) * 10 - 10, my = Math.floor(cv.h / 2 / g.k / 10) * 10 - 10;
      f[0] = Math.max(-mx, Math.min(mx, Math.round((x - g.ox) / g.k / 5) * 5));
      f[1] = Math.max(-my, Math.min(my, Math.round((g.oy - y) / g.k / 5) * 5));
    }
    var hand = api.grab(cv, [
      { r: 22, color: C.a, at: function () { return toPx(f1, geom()); }, set: function (x, y) { put(f1, x, y); } },
      { r: 22, color: C.b, at: function () { return toPx(f2, geom()); }, set: function (x, y) { put(f2, x, y); } },
      { r: 22, color: C.e, off: function () { return !three; }, at: function () { return toPx(f3, geom()); }, set: function (x, y) { put(f3, x, y); } }
    ], { hint: 'גררו את ראשי החצים' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = geom(), i, p;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.globalAlpha = 0.55;
      for (i = -12; i <= 12; i++) { p = g.ox + i * 10 * g.k; ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, h); ctx.stroke(); }
      for (i = -8; i <= 8; i++) { p = g.oy - i * 10 * g.k; ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(w, p); ctx.stroke(); }
      ctx.restore();
      var net = [f1[0] + f2[0] + (three ? f3[0] : 0), f1[1] + f2[1] + (three ? f3[1] : 0)];
      var o = [g.ox, g.oy], p1 = toPx(f1, g), p2 = toPx(f2, g), p3 = toPx(f3, g), p12 = toPx([f1[0] + f2[0], f1[1] + f2[1]], g), pn = toPx(net, g);
      arrow(ctx, p1[0], p1[1], p12[0], p12[1], C.b + 'aa', 2, [6, 5]);                       // F2 moved to the head of F1
      if (three) arrow(ctx, p12[0], p12[1], pn[0], pn[1], C.e + 'aa', 2, [6, 5]);
      arrow(ctx, o[0], o[1], p1[0], p1[1], C.a, 3.5); arrow(ctx, o[0], o[1], p2[0], p2[1], C.b, 3.5);
      if (three) arrow(ctx, o[0], o[1], p3[0], p3[1], C.e, 3.5);
      var ln = Math.hypot(net[0], net[1]), balanced = ln < 0.5;
      if (balanced) { ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(o[0], o[1], 26, 0, 7); ctx.stroke(); ctx.restore(); }
      else arrow(ctx, o[0], o[1], pn[0], pn[1], C.c, 5);
      craft(ctx, o[0], o[1], 11, C);
      /* each name stands past the head of its arrow. Two heads in one place: one name on each side of the arrow */
      var names = [['F₁', p1, f1, C.a], ['F₂', p2, f2, C.b]]; if (three) names.push(['F₃', p3, f3, C.e]); if (!balanced) names.push(['ΣF', pn, net, C.c]);
      names = names.map(function (q) { var l = Math.hypot(q[2][0], q[2][1]) || 1, x = q[2][0] / l, y = -q[2][1] / l; return { s: q[0], x: q[1][0] + x * 18, y: q[1][1] + y * 18, nx: y, ny: -x, c: q[3] }; });
      names.forEach(function (a, i) { names.slice(i + 1).forEach(function (b) {
        if (Math.abs(a.x - b.x) > 20 || Math.abs(a.y - b.y) > 16) return;
        a.x += a.nx * 13; a.y += a.ny * 13; b.x -= a.nx * 13; b.y -= a.ny * 13;
      }); });
      names.forEach(function (q) { text(ctx, q.s, q.x, q.y, q.c, F.sym); });
      hand.paint(ctx);
      var s = '<span class="c-a">F₁</span>: <b>' + fmt(Math.hypot(f1[0], f1[1])) + ' N</b> · <span class="c-b">F₂</span>: <b>' + fmt(Math.hypot(f2[0], f2[1])) + ' N</b>' +
        (three ? ' · <span class="c-e">F₃</span>: <b>' + fmt(Math.hypot(f3[0], f3[1])) + ' N</b>' : '') + ' · הכוח השקול <span class="c-c">ΣF</span>: <b>' + fmt(ln) + ' N</b>. ';
      out.set(s + (balanced ? 'הכוחות מאוזנים: החללית מתנהגת כאילו לא פועל עליה שום כוח.' : 'החללית תאיץ בכיוון של החץ הירוק, כאילו פעל עליה רק הכוח הזה.'));
    });
  });

  /* =====================================================================================
     2. Newton's first law: one push, less and less friction. With none, the puck never stops.
     ===================================================================================== */
  Campus.sim('t2-inertia', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.6), t = 0, hold = 0;
    function again() { t = 0; hold = 0; }
    var mu = api.slider({ label: 'מקדם החיכוך', min: 0, max: 0.3, step: 0.01, value: 0.1, digits: 2, onInput: again });
    api.button('דחפו שוב', again);
    var out = api.readout();
    api.note('הדחיפה זהה בכל פעם: הדיסקית יוצאת ב-4 מ\'/ש. המסילה באורך 40 מ\'. בלי התנגדות אוויר.');
    api.onState(function (s) { if (s.mu != null) mu.set(s.mu); });
    function at(time) {
      var a = mu.value * G0, ts = a > 0 ? PUSH_V0 / a : 1e9, tt = Math.min(time, ts);
      return { a: a, ts: ts, x: PUSH_V0 * tt - 0.5 * a * tt * tt, v: Math.max(0, PUSH_V0 - a * tt) };
    }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, s = at(t), i;
      ctx.clearRect(0, 0, w, h);
      /* the track */
      var x0 = 44, x1 = w - 34, yT = h * 0.27, kx = (x1 - x0) / TRACK;
      ctx.save(); ctx.strokeStyle = C.e; ctx.globalAlpha = Math.min(1, mu.value / 0.3 + 0.0); ctx.lineWidth = 1.5;
      for (i = x0 - 20; i < x1 + 20; i += 7) { ctx.beginPath(); ctx.moveTo(i, yT + 2); ctx.lineTo(i - 5, yT + 9); ctx.stroke(); }
      ctx.restore();
      line(ctx, x0 - 24, yT, x1 + 24, yT, C.muted, 2);
      for (i = 0; i <= TRACK; i += 10) { line(ctx, x0 + i * kx, yT, x0 + i * kx, yT + 13, C.muted, 1.5); text(ctx, String(i), x0 + i * kx, yT + 26, C.muted, F.num); }
      text(ctx, 'מטרים', x1 + 4, yT + 44, C.muted, F.label, 'right', true);
      var d = s.a > 0 ? PUSH_V0 * PUSH_V0 / (2 * s.a) : 1e9;
      if (d <= TRACK) { line(ctx, x0 + d * kx, yT - 30, x0 + d * kx, yT, C.you + '99', 1.5, [3, 3]); }
      var px = x0 + s.x * kx;
      if (s.x <= TRACK + 0.6) {
        box(ctx, px - 13, yT - 13, 26, 12, 5, C.you, null);
        if (s.v > 0.02) {
          arrow(ctx, px, yT - 26, px + s.v * 15, yT - 26, C.b, 3); text(ctx, 'v', px + s.v * 15 + 10, yT - 28, C.b, F.sym);
          if (mu.value > 0) { arrow(ctx, px - 14, yT - 7, px - 14 - mu.value / 0.3 * 46, yT - 7, C.e, 3); }
        }
      } else { text(ctx, '»', x1 + 22, yT - 12, C.you, F.num); }
      /* speed against time */
      var gx0 = 58, gx1 = w - 34, gy0 = h * 0.93, gy1 = h * 0.5, TT = 15, kt = (gx1 - gx0) / TT, kv = (gy0 - gy1) / 4.6;
      line(ctx, gx0, gy0, gx1, gy0, C.muted, 1.5); line(ctx, gx0, gy0, gx0, gy1 - 10, C.muted, 1.5);
      for (i = 5; i <= TT; i += 5) { line(ctx, gx0 + i * kt, gy0, gx0 + i * kt, gy0 + 5, C.muted, 1.5); text(ctx, String(i), gx0 + i * kt, gy0 + 15, C.muted, F.num); }
      for (i = 2; i <= 4; i += 2) { line(ctx, gx0 - 5, gy0 - i * kv, gx1, gy0 - i * kv, C.line, 1); text(ctx, String(i), gx0 - 16, gy0 - i * kv, C.muted, F.num); }
      text(ctx, 'מהירות (מ\'/ש)', gx0 + 10, gy1 - 6, C.b, F.label, 'left', true);
      text(ctx, 'זמן (שניות)', gx1, gy0 - 14, C.muted, F.label, 'right', true);
      var te = Math.min(TT, s.ts), ve = Math.max(0, PUSH_V0 - s.a * te);
      ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(gx0, gy0 - PUSH_V0 * kv); ctx.lineTo(gx0 + te * kt, gy0 - ve * kv);
      if (s.ts < TT) ctx.lineTo(gx1, gy0); ctx.stroke(); ctx.restore();
      var tc = Math.min(t, TT); dot(ctx, gx0 + tc * kt, gy0 - at(tc).v * kv, 6, C.you);
      if (mu.value === 0) out.set('בלי חיכוך אין שום כוח אופקי על הדיסקית. המהירות נשארת <b>4.0 מ\'/ש</b>, הקו בגרף אופקי, והדיסקית לא נעצרת.');
      else out.set('מקדם חיכוך <b>' + mu.value.toFixed(2) + '</b>: <span class="c-e">החיכוך</span> מאט את הדיסקית ב-<b>' + s.a.toFixed(2) + ' מ\'/ש²</b>. היא נעצרת אחרי <b>' + fmt(d, 1) + ' מ\'</b>, בתוך <b>' + fmt(s.ts, 1) + ' שניות</b>.');
    }
    api.onDraw(draw);
    api.loop(function (dt) {
      var s = at(t), done = (t >= s.ts) || t > 15;
      if (done) { hold += dt; if (hold > 1.8) again(); } else t += dt;
      draw();
    });
  });

  /* =====================================================================================
     3. Newton's second law: force, mass and the slope of the speed line.
     ===================================================================================== */
  Campus.sim('t2-fma', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.62);
    var force = api.slider({ label: 'כוח המנוע', min: 0, max: 100, step: 1, value: 50, unit: 'N', digits: 0 });
    var mass = api.slider({ label: 'מסת החללית', min: 200, max: 1000, step: 10, value: 500, unit: 'ק"ג', digits: 0 });
    var out = api.readout();
    api.note('הכוח קבוע והמסה קבועה. בלי כבידה ובלי חיכוך: רק המנוע פועל על החללית.');
    api.onState(function (s) { if (s.f != null) force.set(s.f); if (s.m != null) mass.set(s.m); });
    function craftAt() { return { bx: cv.w * 0.3, by: cv.h * 0.19, s: 9 + 9 * Math.sqrt((mass.value - 200) / 800) }; }
    var hand = api.grab(cv, [
      { color: C.b, at: function () { var c = craftAt(); return [c.bx - c.s * 0.7 - 8 - force.value * 0.5, c.by]; }, set: function (x) { var c = craftAt(); force.set(Math.max(0, Math.min(100, Math.round((c.bx - c.s * 0.7 - 8 - x) * 2)))); } },
    ], { hint: 'גררו את הלהבה כדי לשנות את הכוח' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, a = force.value / mass.value, i;
      ctx.clearRect(0, 0, w, h);
      /* the spacecraft: size grows with mass; force and acceleration arrows */
      var bx = w * 0.3, by = h * 0.19, s = 9 + 9 * Math.sqrt((mass.value - 200) / 800);
      if (force.value > 0) { ctx.save(); ctx.fillStyle = C.b + '77'; ctx.beginPath(); ctx.moveTo(bx - s * 0.7, by - s * 0.35); ctx.lineTo(bx - s * 0.7 - 8 - force.value * 0.5, by); ctx.lineTo(bx - s * 0.7, by + s * 0.35); ctx.closePath(); ctx.fill(); ctx.restore(); }
      craft(ctx, bx, by, s, C);
      hand.paint(ctx);
      arrow(ctx, bx + s * 0.7 + 4, by + s + 12, bx + s * 0.7 + 4 + force.value * 1.5, by + s + 12, C.e, 4);
      if (force.value > 0) text(ctx, 'F', bx + s * 0.7 + 18 + force.value * 1.5, by + s + 12, C.e, F.sym);
      arrow(ctx, bx + s * 0.7 + 4, by - s - 12, bx + s * 0.7 + 4 + a * 300, by - s - 12, C.d, 4);
      if (force.value > 0) text(ctx, 'a', bx + s * 0.7 + 18 + a * 300, by - s - 14, C.d, F.sym);
      /* speed against time over one minute */
      var gx0 = 58, gx1 = w - 30, gy0 = h * 0.93, gy1 = h * 0.42, TT = 60, VM = 12, kt = (gx1 - gx0) / TT, kv = (gy0 - gy1) / VM;
      line(ctx, gx0, gy0, gx1, gy0, C.muted, 1.5); line(ctx, gx0, gy0, gx0, gy1 - 8, C.muted, 1.5);
      for (i = 20; i <= TT; i += 20) { line(ctx, gx0 + i * kt, gy0, gx0 + i * kt, gy0 + 5, C.muted, 1.5); text(ctx, String(i), gx0 + i * kt, gy0 + 15, C.muted, F.num); }
      for (i = 4; i <= VM; i += 4) { line(ctx, gx0 - 5, gy0 - i * kv, gx1, gy0 - i * kv, C.line, 1); text(ctx, String(i), gx0 - 18, gy0 - i * kv, C.muted, F.num); }
      text(ctx, 'מהירות (מ\'/ש)', gx0 + 10, gy1 - 4, C.b, F.label, 'left', true);
      text(ctx, 'זמן (שניות)', gx1, gy0 - 14, C.muted, F.label, 'right', true);
      var te = a * TT > VM ? VM / a : TT;
      ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(gx0, gy0); ctx.lineTo(gx0 + te * kt, gy0 - a * te * kv); ctx.stroke(); ctx.restore();
      dot(ctx, gx0 + te * kt, gy0 - a * te * kv, 5, C.you);
      if (force.value === 0) out.set('בלי כוח אין תאוצה: המהירות לא משתנה, והקו אופקי. זה החוק הראשון, כמקרה פרטי של השני.');
      else out.set('כוח של <b>' + fmt(force.value) + ' N</b> על מסה של <b>' + fmt(mass.value) + ' ק"ג</b>: התאוצה <span class="c-d">a = F/m</span> היא <b>' + a.toFixed(3) + ' מ\'/ש²</b>. אחרי דקה החללית נעה ב-<b>' + fmt(a * 60, 1) + ' מ\'/ש</b>, שהם <b>' + fmt(a * 60 * 3.6) + ' קמ"ש</b>.');
    });
  });

  /* =====================================================================================
     4. Newton's third law: the astronaut pushes the bag, the bag pushes the astronaut.
     ===================================================================================== */
  Campus.sim('t2-recoil', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.46), t = 0, hold = 0;
    function again() { t = still() ? WAIT + PUSH_T * 0.98 : 0; hold = 0; }                 // a picture that stands: the end of the push, with both forces
    var mb = api.slider({ label: 'מסת התיק', min: 5, max: 200, step: 5, value: 20, unit: 'ק"ג', digits: 0, onInput: again });
    api.button('דחפו שוב', again);
    var out = api.readout();
    api.note('המסות והכוח להמחשה: אסטרונאוט עם חליפה 200 ק"ג, דחיפה של 200 ניוטון במשך חצי שנייה. החצים הסגולים מוצגים רק בזמן הדחיפה.');
    api.onState(function (s) { if (s.m != null) mb.set(s.m); });
    var X_WALL = 1.2, X_A = 4.2, GAP = 0.7, WAIT = 0.9;   // metres; seconds before the push starts
    again();
    function pos(m, time) {       // displacement of a body of mass m pushed by PUSH_F for PUSH_T, then coasting
      var a = PUSH_F / m, tp = Math.max(0, Math.min(PUSH_T, time - WAIT)), tc = Math.max(0, time - WAIT - PUSH_T);
      return { x: 0.5 * a * tp * tp + a * PUSH_T * tc, v: a * tp };
    }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, k = (w - 20) / 20, y = h * 0.55;
      ctx.clearRect(0, 0, w, h);
      var pa = pos(M_ASTRO, t), pb = pos(mb.value, t), xa = Math.max(X_WALL + 0.45, X_A - pa.x), xb = X_A + GAP + pb.x, arrived = X_A - pa.x <= X_WALL + 0.45;
      box(ctx, 6, h * 0.12, X_WALL * k, h * 0.76, 10, C.a + '44', C.a + '99');
      box(ctx, 6 + X_WALL * k * 0.25, h * 0.4, X_WALL * k * 0.5, h * 0.3, 6, C.a + '33', C.a + '77');
      text(ctx, 'התחנה', 12 + X_WALL * k, h * 0.07, C.a, F.label, 'left', true);
      var ax = 10 + xa * k, bxp = 10 + xb * k, bs = 9 + 3.2 * Math.pow(mb.value, 1 / 3);
      /* astronaut */
      box(ctx, ax - 22, y - 16, 12, 30, 4, C.muted, null);
      dot(ctx, ax, y - 20, 11, C.you); box(ctx, ax - 11, y - 12, 22, 30, 7, C.you, null);
      box(ctx, ax - 6, y - 25, 12, 8, 3, C.bg, null);
      /* bag */
      if (bxp < w + 40) box(ctx, bxp - bs, y - bs + 2, bs * 2, bs * 2, 5, C.b, null);
      var pushing = t > WAIT && t < WAIT + PUSH_T;
      if (pushing) {
        arrow(ctx, bxp, y - bs - 14, bxp + 70, y - bs - 14, C.e, 4); arrow(ctx, ax, y - 44, ax - 70, y - 44, C.e, 4);
        text(ctx, 'F', bxp + 82, y - bs - 16, C.e, F.sym); text(ctx, '−F', ax - 86, y - 46, C.e, F.sym);
      } else if (t >= WAIT + PUSH_T) {
        if (bxp < w + 20) { arrow(ctx, bxp, y - bs - 14, bxp + Math.min(160, pb.v * 12), y - bs - 14, C.b, 3); }
        if (!arrived) arrow(ctx, ax, y - 44, ax - Math.max(6, pa.v * 12), y - 44, C.b, 3);
      }
      var vb = PUSH_F * PUSH_T / mb.value, va = PUSH_F * PUSH_T / M_ASTRO;
      out.set('האסטרונאוט דוחף את התיק בכוח של <b>' + PUSH_F + ' N</b>, והתיק דוחף אותו בחזרה באותו כוח בדיוק. התיק (<b>' + fmt(mb.value) + ' ק"ג</b>) מאיץ ב-<b>' + fmt(PUSH_F / mb.value, 1) + ' מ\'/ש²</b> ויוצא ב-<b>' + fmt(vb, 2) + ' מ\'/ש</b>. האסטרונאוט (<b>' + M_ASTRO + ' ק"ג</b>) מאיץ ב-<b>' + fmt(PUSH_F / M_ASTRO, 1) + ' מ\'/ש²</b> ונע אל התחנה ב-<b>' + fmt(va, 2) + ' מ\'/ש</b>.');
      return arrived;
    }
    api.onDraw(draw);
    api.loop(function (dt) { var arrived = draw(); if (arrived) { hold += dt; if (hold > 1.6) again(); } else t += dt; });
  });

  /* =====================================================================================
     5. Mass and weight: the same person on a scale under different gravity.
     ===================================================================================== */
  Campus.sim('t2-weight', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.56);
    var g = api.slider({ label: 'תאוצת הכובד', min: 0, max: 12, step: 0.01, value: 9.81, unit: 'מ\'/ש²', digits: 2 });
    api.button('הירח', function () { g.set(G_MOON); });
    api.button('מאדים', function () { g.set(G_MARS); });
    api.button('כדור הארץ', function () { g.set(9.81); });
    var out = api.readout();
    api.note('האדם עומד במנוחה על המאזניים. אורך החצים יחסי לגודל הכוח.');
    api.onState(function (s) { if (s.g != null) g.set(s.g); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, W = M_PERSON * g.value, x = w * 0.36, yG = h * 0.84, L = W / (M_PERSON * 12) * h * 0.3;
      ctx.clearRect(0, 0, w, h);
      line(ctx, 20, yG, w - 20, yG, C.muted, 2);
      box(ctx, x - 62, yG - 22, 124, 22, 5, C.panel, C.muted);
      text(ctx, fmt(W) + ' N', x, yG - 10.5, C.you, F.num);
      person(ctx, x, yG - 29, h * 0.5, C.you);
      var yc = yG - 29 - h * 0.3;
      arrow(ctx, x + 64, yc, x + 64, yc + L, C.e, 4.5); if (L > 8) text(ctx, 'W', x + 82, yc + L / 2, C.e, F.sym);
      arrow(ctx, x - 64, yG - 23, x - 64, yG - 23 - L, C.a, 4.5); if (L > 8) text(ctx, 'N', x - 82, yG - 23 - L / 2, C.a, F.sym);
      /* the two gauges: mass stays, weight changes */
      var gx = w * 0.72, bw = Math.min(150, w * 0.22);
      text(ctx, 'מסה', gx + bw, h * 0.2, C.muted, F.label, 'right', true); text(ctx, M_PERSON + ' kg', gx, h * 0.2, C.text, F.num, 'left');
      box(ctx, gx, h * 0.26, bw, 10, 5, C.line, null); box(ctx, gx, h * 0.26, bw * 80 / 120, 10, 5, C.text, null);
      text(ctx, 'משקל', gx + bw, h * 0.46, C.e, F.label, 'right', true); text(ctx, fmt(W) + ' N', gx, h * 0.46, C.e, F.num, 'left');
      box(ctx, gx, h * 0.52, bw, 10, 5, C.line, null); if (W > 4) box(ctx, gx, h * 0.52, Math.max(10, bw * W / (M_PERSON * 12)), 10, 5, C.e, null);
      var where = Math.abs(g.value - G_MOON) < 0.02 ? 'על הירח' : Math.abs(g.value - G_MARS) < 0.02 ? 'על מאדים' : Math.abs(g.value - 9.81) < 0.02 ? 'על כדור הארץ' : '';
      if (where) text(ctx, where, gx + bw, h * 0.7, C.muted, F.label, 'right', true);
      if (g.value === 0) out.set('בלי כבידה המשקל הוא <b>0 N</b>, והמאזניים לא מראים דבר. המסה עדיין <b>80 ק"ג</b>: כדי להאיץ את האדם הזה ב-1 מ\'/ש² עדיין צריך לדחוף אותו ב-80 ניוטון.');
      else out.set((where ? where + ', ' : '') + 'תאוצת כובד של <b>' + g.value.toFixed(2) + ' מ\'/ש²</b>: המסה נשארת <b>80 ק"ג</b>, והמשקל <span class="c-e">W = mg</span> הוא <b>' + fmt(W) + ' N</b>. מאזני אמבטיה היו מציגים כאן <b>' + fmt(W / 9.81, 1) + '</b> "קילו", כי הם מודדים כוח ומניחים שהם על כדור הארץ.');
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-net-force', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = [w * 0.42, h * 0.6], L = Math.min(w, h) * 0.34, ang = 1.05 + 0.75 * Math.sin(t * 0.8);
      var a = [L, 0], b = [L * Math.cos(ang), -L * Math.sin(ang)];
      ctx.clearRect(0, 0, w, h);
      arrow(ctx, o[0] + a[0], o[1] + a[1], o[0] + a[0] + b[0], o[1] + a[1] + b[1], C.b + '99', 2, [5, 4]);
      arrow(ctx, o[0], o[1], o[0] + a[0], o[1] + a[1], C.a, 3); arrow(ctx, o[0], o[1], o[0] + b[0], o[1] + b[1], C.b, 3);
      arrow(ctx, o[0], o[1], o[0] + (a[0] + b[0]) * 0.999, o[1] + (a[1] + b[1]) * 0.999, C.c, 4);
      dot(ctx, o[0], o[1], 7, C.you);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-inertia', function (host, api) {
    var C = api.colors, cv = api.canvas(0.4), t = 1.1;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.6, x = 20 + ((t * 60) % (w + 40)) - 20, i;
      ctx.clearRect(0, 0, w, h);
      line(ctx, 10, y + 8, w - 10, y + 8, C.muted, 1.5);
      for (i = 20; i < x - 10; i += 36) dot(ctx, i, y, 3, C.you + '66');
      box(ctx, x - 12, y - 6, 24, 12, 5, C.you, null);
      arrow(ctx, x, y - 18, x + 40, y - 18, C.b, 3);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-action-reaction', function (host, api) {
    var C = api.colors, cv = api.canvas(0.45), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.58, ph = t % 4, push = ph > 0.6 && ph < 1.2, tc = Math.max(0, ph - 0.9);
      var xa = w * 0.42 - tc * w * 0.035, xb = w * 0.42 + 34 + tc * w * 0.14;
      ctx.clearRect(0, 0, w, h);
      box(ctx, xa - 24, y - 24, 48, 48, 8, C.you, null); box(ctx, xb - 10, y - 10, 20, 20, 5, C.b, null);
      if (push) { arrow(ctx, xb, y - 30, xb + 46, y - 30, C.e, 3.5); arrow(ctx, xa, y - 40, xa - 46, y - 40, C.e, 3.5); }
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
