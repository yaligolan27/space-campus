/* Chapter 3, topic 4, with real bodies: inside a lithium-ion cell, how deep three glass cells are emptied, and the battery of a mission on a scale.
   The bodies stand still and are painted once; the ions and the electrons move over them. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = window.Sat3, L = window.Lab, R = window.Real;
  var sheet = L.canvas || function (api, a) { return api.canvas(a); };

  /* =====================================================================================
     1. Inside a lithium-ion cell: the ions cross inside, the electrons go round outside. Every ion that crosses has an electron of its own.
     The layers of each electrode lie one above the other, and the ions stand between them.
     ===================================================================================== */
  var N = 20, G = 4, STEP = 0.37, ZT = 2.72, WAY = 0.16, LOW = 0.05;
  function z(g) { return 0.34 + g * STEP; }
  function smooth(u) { return u * u * (3 - 2 * u); }
  Campus.sim('t4-cell', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 0.86 : 0.54), soc = 0.9, mode = 'dis', t = 0, still = H.still(cv, C);
    var mc = api.choice({ label: 'מה קורה', options: [{ value: 'dis', label: 'פריקה, בצל' }, { value: 'chg', label: 'טעינה, באור' }], value: 'dis', onChange: function (v) { mode = v; if (L.STILL) soc = v === 'dis' ? 0.9 : 0.1; } });
    var out = { set: H.say(api.readout()) };
    api.note('תא ליתיום-יון פתוח. שכבות כהות: האלקטרודה השלילית, מגרפיט. שכבות ורודות: האלקטרודה החיובית. היונים (בזהב) עוברים בתוך התא, והאלקטרונים (בכחול) מקיפים דרך המעגל. מספר החלקיקים והגודל שלהם להמחשה בלבד.');
    api.onState(function (s) { if (s.mode) { mode = s.mode; mc.set(s.mode); } if (s.soc != null) soc = s.soc; });
    H.alive(api, function (dt) { t += dt; soc = K.clamp(soc + (mode === 'dis' ? -1 : 1) * dt / 9, LOW, 1); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, dis = mode === 'dis', moving = dis ? soc > LOW + 0.001 : soc < 0.999, k, foot = 26;
      var q0 = { x: 0, y: 4, w: w, h: h - foot - 4 }, cam = H.eye(q0, [0, -9, 3.4], [0, 0, 1.3], [[-2.35, -0.65, -0.12], [2.35, -0.65, -0.12], [-2.3, 0, ZT + 0.1], [2.3, 0, ZT + 0.1], [0, 0, ZT + 0.42]], 0.02), dev = [0, 0, ZT + 0.02], work = dis && moving;
      ctx.clearRect(0, 0, w, h);
      still([dis, work, moving].join(), function (g) {
        var it = [];
        function put(m, p, sz, look) { it.push(Object.assign({ m: m, M: S.mat(p, look.q, sz), sz: sz }, look)); }
        /* the open case, and a copper and an aluminium sheet that carry the electrons out */
        put('box', [0, 0, -0.06], [4.66, 1.3, 0.12], { c: '#2a303b', metal: 0.4, r: 0.5 }); put('box', [0, 0.62, 0.86], [4.66, 0.05, 1.8], { c: '#2a303b', metal: 0.3, r: 0.6 });
        [[-1, '#c47a3e'], [1, '#c6ccd6']].forEach(function (s) {
          put('box', [s[0] * 2.2, 0, 0.88], [0.07, 1.06, 1.76], { c: s[1], metal: 0.85, r: 0.32 }); put('box', [s[0] * 2.2, 0, 1.92], [0.07, 0.24, 0.36], { c: s[1], metal: 0.85, r: 0.32 });
          put('rod', [s[0] * 2.2, 0, (2.05 + ZT) / 2], [0.03, 0.03, ZT - 2.05], { c: '#c98a4b', metal: 0.85, r: 0.3 }); put('ball', [s[0] * 2.2, 0, ZT], [0.03, 0.03, 0.03], { c: '#c98a4b', metal: 0.85, r: 0.3 });
          put('rod', [s[0] * 1.3, 0, ZT], [0.03, 0.03, 1.8], { q: S.turn([0, 1, 0], 90), c: '#c98a4b', metal: 0.85, r: 0.3 });
          for (k = 0; k <= G; k++) put('box', [s[0] * 1.38, 0, z(k) - STEP / 2], [1.56, 1.0, 0.06], s[0] < 0 ? { c: '#4a515e', metal: 0.55, r: 0.34 } : { c: '#b9689f', metal: 0.15, r: 0.45 });
        });
        /* the separator: a thin white sheet full of holes, wet with electrolyte */
        put('box', [0, 0, 0.88], [0.09, 1.12, 1.76], { c: '#eef3f8', r: 0.8, metal: 0 });
        put('box', [0, 0, 0.84], [1.1, 1.0, 1.66], { c: '#7fc4f2', a: 0.16, r: 0.2, metal: 0, noShadow: true });
        /* outside: a device in the shadow, a panel in the light */
        if (dis) { put('box', dev, [0.92, 0.5, 0.44], { c: '#4a5568', metal: 0.45, r: 0.4 }); put('box', S.add(dev, [0, -0.255, 0]), [0.76, 0.01, 0.28], { c: '#141a24', r: 0.6 }); for (k = 0; k < 6; k++) put('box', S.add(dev, [(k - 2.5) * 0.15, 0, 0.27]), [0.05, 0.48, 0.12], { c: '#8d97a6', metal: 0.7, r: 0.35 }); for (k = 0; k < 4; k++) put('box', S.add(dev, [(k - 1.5) * 0.17, -0.265, 0.03]), [0.09, 0.01, 0.09], work ? { c: '#57d8a4', e: '#57d8a4', ek: 0.8 } : { c: '#2b3340' }); }
        else it = it.concat(H.flat(dev, 1.52, 0.6, S.turn([1, 0, 0], 50), { cell: 0.19, glow: moving ? 0.4 : 0 }));
        S.draw(g, { cam: cam, items: it, sun: [0.35, -0.55, 0.75], shine: 0.25, amb: 0.3, shadow: 2.9, around: [0, 0, 1.3] });
      });
      /* where every ion is: it follows from the charge alone, so it goes back the same way */
      var path = [[-2.2, 0, 1.76], [-2.2, 0, ZT], [2.2, 0, ZT], [2.2, 0, 1.76]].map(cam.at), along = H.along(path), r = cam.px([0, -0.4, 0.9], 0.098), e = [];
      for (k = N - 1; k >= 0; k--) {
        var from = 1 - (1 - WAY - LOW) * k / (N - 1), p = K.clamp((from - soc) / WAY, 0, 1), col = Math.floor(k / G), x0 = -0.8 - col * 0.29, x1 = 1.97 - col * 0.29, x = x0 + (x1 - x0) * smooth(p), v = cam.at([x, -0.4 + 0.12 * (k % 2), z(k % G)]), inside = Math.abs(x) < 0.12;
        R.ball(ctx, v[0], v[1], inside ? r * 0.8 : r, '#f2b63c', inside ? 0.5 : 1); if (p > 0 && p < 1) e.push(p);
      }
      e.forEach(function (p) { var v = along(smooth(p)); if (Math.abs(v[0] - w / 2) > cam.px(dev, dis ? 0.5 : 0.76)) { K.dot(ctx, v[0], v[1], r * 1.15, C.a + '33'); R.ball(ctx, v[0], v[1], r * 0.62, C.a); } });
      if (!dis && moving) for (k = 0; k < 6; k++) { var u = (t * 0.8 + Math.abs(Math.sin(k * 12.9898) * 43758.5) % 1) % 1, f = S.add(dev, [(k % 3 - 1) * 0.42, (k % 2 - 0.5) * 0.22, 0.02]), sd = [0.35, -0.3, 0.75], o = cam.at(S.add(f, sd, 0.55 * (1 - u))), o2 = cam.at(S.add(f, sd, 0.55 * (1 - u) + 0.16)); ctx.save(); ctx.globalAlpha = Math.min(1, 5 * u, 5 * (1 - u)); K.line(ctx, o[0], o[1], o2[0], o2[1], C.you, 2.2); ctx.restore(); }

      /* names */
      var a = cam.at([-1.38, -0.65, -0.12]), y = Math.min(h - 9, a[1] + 16), b = cam.at([1.38, -0.65, -0.12]), c0 = cam.at([0, -0.65, -0.12]), nx = cam.at([-1.35, 0, ZT]);
      K.text(ctx, 'אלקטרודה שלילית', a[0], y, C.text, K.SMALL, 'center', true); K.text(ctx, 'אלקטרודה חיובית', b[0], y, C.d, K.SMALL, 'center', true); K.text(ctx, 'אלקטרוליט', c0[0], y, C.muted, K.SMALL, 'center', true); K.text(ctx, 'יונים', w / 2, cam.at([0, 0.62, 1.76])[1] - 11, C.you, K.SMALL, 'center', true);
      /* with less motion nothing flows, so an arrow by each word says which way */
      if (L.STILL && moving) { var to = dis ? 1 : -1, yi = cam.at([0, 0.62, 1.76])[1] - 11, ye = nx[1] + 31; K.arrow(ctx, w / 2 + to * 22, yi, w / 2 + to * 46, yi, C.you, 2); K.arrow(ctx, nx[0] - to * 15, ye, nx[0] + to * 15, ye, C.a, 2); }
      K.text(ctx, 'אלקטרונים', nx[0], nx[1] + 17, C.a, K.SMALL, 'center', true); K.text(ctx, dis ? 'מכשיר' : 'לוח סולרי', w / 2, cam.at([0, -0.25, ZT - (dis ? 0.24 : 0.23)])[1] + 10, C.muted, K.SMALL, 'center', true);

      var V = 3.0 + 1.1 * soc - 0.35 * Math.pow(1 - soc, 6);
      out.set('התא טעון ל-<b>' + K.fmt(soc * 100) + '%</b> ונותן ' + K.fmt(V, 1) + ' וולט. ' + (moving ? (dis ? 'היונים עוברים לצד החיובי, והאלקטרונים מפעילים בדרך את המכשיר.' : 'הלוח דוחף את האלקטרונים ואת היונים חזרה לצד השלילי.') : dis ? 'המתח נמוך מדי, ופריקה נוספת תפגע בתא. כאן מנתקים.' : 'התא מלא. טעינה נוספת תפגע בו, ולכן מפסיקים.'));
    });
  });

  /* =====================================================================================
     2. Depth of discharge against the number of cycles, with three cells that are emptied to the chosen depth and filled again.
     ===================================================================================== */
  Campus.sim('t4-dod', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 0.95 : 0.49), still = H.still(cv, C);
    var d = api.slider({ label: 'עומק הפריקה בכל מחזור', min: 5, max: 100, step: 1, value: 60, digits: 0, unit: '%' });
    var out = { set: H.say(api.readout()) }, mt = 0;
    api.note('עקומה מפושטת לתאי ליתיום-יון לחלל, לפי ערכים מעוגלים שפורסמו. סוללה אמיתית נבחרת לפי ניסוי של שנים. ציר המחזורים בסולם לוגריתמי. גררו את הנקודה.');
    api.onState(function (s) { if (s.d) d.set(s.d); });
    function box() { return { x0: 70, x1: cv.w - 20, y0: 16, y1: cv.h - H.foot(cv.w), xmin: 5, xmax: 100, ymin: 500, ymax: 1e6, ylog: true }; }
    var g = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(d.value), P.Y(H.cycles(d.value / 100))]; }, set: function (x) { d.set(H.plot(box()).XI(x)); }, r: 20 }], { hint: 'גררו לאורך העקומה' });
    H.alive(api, function (dt) { mt += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, o = box(), P = H.plot(o), k, pts = [], n = H.cycles(d.value / 100), leo = 37300, geo = 1350, share = d.value / 100;
      ctx.clearRect(0, 0, cv.w, cv.h); o.xt = [20, 40, 60, 80, 100]; o.yt = [1000, 10000, 100000, 1000000]; H.grid(ctx, o, C); H.frame(ctx, o, C); H.ticks(ctx, o, C, function (v) { return v + '%'; }, function (v) { return K.fmt(v); });
      /* the cells: what is emptied in every cycle is yellow, what always stays is green */
      var left = Math.round(share * H.breath(mt, 3.2) * 24) / 24, bh = Math.min(120, P.Y(leo) - o.y0 - 22), bw = bh * 0.82, q = { x: Math.round(o.x1 - bw - (cv.low ? 206 : 8)), y: Math.round(o.y0 + 4), w: Math.round(bw), h: Math.round(bh) };
      still([d.value, left].join(), function (x) {
        var c = H.eye(q, [0.5, -3, 1.1], [0, 0, 0.15], [[-0.11, -0.04, -0.02], [0.11, -0.04, -0.02], [-0.11, 0.04, 0.34], [0.11, 0.04, 0.34]], 0.02, true);
        S.draw(x, { cam: c, items: H.cells([0, 0, 0], 1, 1 - share, C.c, { n: 3, m: 1, used: Math.max(0, share - left), usedColor: C.you }), sun: [-0.4, -0.6, 0.7], shine: 0.35, amb: 0.38, shadow: 0 });
      });
      for (k = 5; k <= 100; k++) pts.push([P.X(k), P.Y(H.cycles(k / 100))]); H.curve(ctx, pts, C.c, 3);
      [[leo, 'מסלול נמוך, 7 שנים: 37,000', C.you], [geo, 'גאוסטציונרי, 15 שנים: 1,350', C.a]].forEach(function (q, i) { K.line(ctx, o.x0, P.Y(q[0]), o.x1, P.Y(q[0]), q[2], 1.5, [6, 5]); K.text(ctx, q[1], i ? o.x0 + 8 : o.x1 - 6, P.Y(q[0]) + (i ? 11 : -10), q[2], K.SMALL, i ? 'left' : 'right', true); });
      K.text(ctx, 'עומק הפריקה', (o.x0 + o.x1) / 2, o.y1 + 29, C.muted, K.SMALL, 'center', true); K.text(ctx, 'מחזורים', o.x0 + 6, o.y0 + 11, C.muted, K.SMALL, 'left', true);
      K.dot(ctx, P.X(d.value), P.Y(n), 7, C.b); g.paint(ctx, C.b);
      out.set('בפריקה של ' + K.fmt(d.value) + '% הסוללה שורדת כ-<b>' + K.fmt(H.tidy2(n)) + '</b> מחזורים. במסלול נמוך, 14.6 מחזורים ביום: ' + years(n / 5332) + '. במסלול גאוסטציונרי, 90 בשנה: ' + years(n / 90) + '.');
    });
  });
  function years(v) { var x = Math.round(v * 10) / 10; return v > 40 ? 'יותר מ-40 שנים' : v < 2 ? K.fmt(v * 12) + ' חודשים' : K.fmt(x, x < 10 && x % 1 ? 1 : 0) + ' שנים'; }

  /* =====================================================================================
     3. How large a battery, for a mission and for a depth of discharge: it stands on a scale, and under it is the time of the mission, year after year,
     with the part that the battery lasts.
     ===================================================================================== */
  /* name, watt-hours in a kilogram (SMAD, table 21-18), cycles for a depth of discharge, and how large a cylinder is drawn: the nickel ones take more room */
  var CH = { li: ['ליתיום-יון', 130, function (d) { return H.cycles(d); }, 1], nih: ['ניקל-מימן', 60, function (d) { return 40000 * Math.pow(0.35 / d, 2.3); }, 1.55], nicd: ['ניקל-קדמיום', 30, function (d) { return 38000 * Math.pow(0.2 / d, 2.3); }, 1.63] }, ONE = 50;
  Campus.sim('t4-size', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 0.88 : 0.46), chem = 'li', orb = 'leo', t = 0, still = H.still(cv, C);
    var oc = api.choice({ label: 'המסלול', options: [{ value: 'leo', label: 'נמוך: 35 דקות צל, 7 שנים' }, { value: 'geo', label: 'גאוסטציונרי: 70 דקות, 15 שנים' }], value: 'leo', onChange: function (v) { orb = v; } });
    var cc = api.choice({ label: 'סוג הסוללה', options: Object.keys(CH).map(function (k) { return { value: k, label: CH[k][0] }; }), value: 'li', onChange: function (v) { chem = v; } });
    var d = api.slider({ label: 'עומק פריקה', min: 10, max: 90, step: 1, value: 50, digits: 0, unit: '%' });
    var p = api.slider({ label: 'צריכה בצל', min: 50, max: 600, step: 10, value: 240, digits: 0, unit: 'ואט' });
    var out = { set: H.say(api.readout()) };
    api.note('כל גליל בציור הוא ' + ONE + ' ואט-שעה. בסוללות ניקל אותה אנרגיה תופסת יותר מקום ושוקלת יותר. יעילות הפריקה: 90%.');
    api.onState(function (s) { if (s.o) { orb = s.o; oc.set(s.o); } if (s.c) { chem = s.c; cc.set(s.c); } if (s.p) p.set(s.p); if (s.d) d.set(s.d); });
    H.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, leo = orb === 'leo', te = leo ? 35 : 70, need = leo ? 37300 : 1350, span = leo ? 7 : 15, share = d.value / 100, E = p.value * te / 60 / 0.9, cap = E / share, wh = cap < 1000 ? Math.round(cap / 5) * 5 : H.tidy2(cap), kg = cap / CH[chem][1], n = CH[chem][2](share), ok = n >= need * 0.985, live = n / (leo ? 5332 : 90), i;
      ctx.clearRect(0, 0, w, h);
      /* the battery on the scale. Yellow: what one shadow empties, and the light fills again */
      var N = K.clamp(Math.round(cap / ONE), 1, 170), k = CH[chem][3], m = Math.max(2, Math.round(Math.sqrt(N / 2.4))), a = Math.ceil(N / m), foot = 62, q = { x: 0, y: 20, w: Math.round(w), h: Math.round(h - foot - 22) };
      var PW = Math.max(w / h < 1.35 ? 0.62 : 0.74, a * H.STEP * k + 0.12), PD = Math.max(0.42, m * H.STEP * k + 0.1), top = 0.33 * k, c = H.eye(q, [0.9, -4.2, 1.9], [0, 0, 0.1], [[-PW / 2, -PD / 2, -0.12], [PW / 2, -PD / 2, -0.12], [-PW / 2, PD / 2, 0], [PW / 2, PD / 2, 0], [0, m * H.STEP * k / 2, Math.max(top, 0.4)]], 0.03, true);
      var fill = N <= 60 ? Math.round((1 - H.breath(t, 4)) * 12) / 12 : 1;
      still([N, k, d.value, fill].join(), function (g) {
        var it = [], PL = { c: '#c3cad4', metal: 0.8, r: 0.32 };
        function put(mesh, at, sz, look) { it.push(Object.assign({ m: mesh, M: S.mat(at, null, sz), sz: sz }, look)); }
        put('box', [0, 0, -0.022], [PW, PD, 0.022], PL); put('box', [0, 0, -0.07], [PW * 0.94, PD * 0.94, 0.074], { c: '#3a4352', metal: 0.4, r: 0.5 });
        S.draw(g, { cam: c, items: it.concat(H.cells([0, 0, 0.012], k, 1 - share, C.c, { n: a, m: m, count: N, used: share * fill, usedColor: C.you })), sun: [-0.45, -0.6, 0.85], shine: 0.35, amb: 0.36, shadow: Math.max(PW, PD) * 0.9, around: [0, 0, 0.1] });
      });
      var f = c.at([0, -PD * 0.47, -0.07]); H.display(ctx, f[0], f[1], 74, Math.max(17, Math.min(26, c.px([0, -PD / 2, 0], 0.07))), K.fmt(kg, 1) + ' ק"ג', C.c);
      var tp = c.at([0, m * H.STEP * k / 2, top + 0.01]); K.text(ctx, K.fmt(wh) + ' ואט-שעה', tp[0], Math.max(12, Math.min(tp[1], c.at([0, -m * H.STEP * k / 2, top + 0.01])[1]) - 14), C.text, K.LABEL, 'center', true);

      /* the mission, year after year, and how much of it the battery lasts */
      var x0 = 14, x1 = w - 14, y = h - 22, part = ok ? 1 : Math.min(1, live / span), X = function (v) { return x0 + (x1 - x0) * v; };
      H.rect(ctx, x0, y - 7, x1 - x0, 14, C.b + '40'); H.rect(ctx, x0, y - 7, X(part) - x0, 14, C.c);
      for (i = 1; i < span; i++) K.line(ctx, X(i / span), y - 7, X(i / span), y + 7, C.bg, 1.5);
      if (!ok) K.line(ctx, X(part), y - 11, X(part), y + 11, C.b, 3);
      K.text(ctx, 'הסוללה מחזיקה ' + years(ok ? Math.max(live, span) : live), x0, y - 21, ok ? C.c : C.b, K.LABEL, 'left', true); K.text(ctx, 'המשימה: ' + span + ' שנים', x1, y - 21, C.text, K.LABEL, 'right', true);
      out.set('בכל צל נפרקים ' + K.fmt(E) + ' ואט-שעה. הסוללה: <b>' + K.fmt(wh) + ' ואט-שעה, ' + K.fmt(kg, 1) + ' ק"ג</b>. ' + (ok ? 'היא שורדת את המשימה.' : '<b>היא לא תשרוד:</b> צריך פריקה רדודה יותר, כלומר סוללה גדולה יותר.'));
    });
  });
})();
