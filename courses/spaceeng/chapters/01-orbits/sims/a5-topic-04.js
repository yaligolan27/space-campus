/* Chapter 5, topic 4: maneuvers. Delta-v and propellant, the two-burn (Hohmann) transfer, the plane change. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH05, fmt = K.fmt, D2R = K.D2R, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var H0 = 420;                               // km, the starting orbit of every maneuver in this topic (the space station's altitude)
  var R0 = K.RE + H0, V0 = K.vcirc(R0);
  var ENG = {                                 // typical specific impulse, seconds; name; colour; how many kilograms a cubic metre of its tank holds; how many tanks
    hyd: [220, 'מנוע הידרזין קטן', 'b', 1004, 1],
    bi: [320, 'מנוע כימי דו-רכיבי', 'c', 1160, 2],
    el: [1600, 'מנוע חשמלי', 'e', 1600, 1]
  };
  /* =====================================================================================
     1. What a change of speed costs. Our satellite (400 kg without fuel) flies over the photographed Earth, and behind it stands the tank that this manoeuvre
     needs, at the same scale: a two-part engine has two. With it, the share of the mass that is fuel, for three engines. World: metres; x = flight, z = down.
     ===================================================================================== */
  Campus.sim('t7-fuel', function (host, api) {
    var S = window.Sat3, L = window.Lab, C = api.colors, cv = L.canvas(api, K.narrow() ? 0.95 : 0.66), DRY = 400, YAW = 107, DIP = 14, GAP = 0.2, eng = 'hyd', now = null;
    var SUN = S.unit([-0.35, 0.55, -0.76]), STEEL = '#9aa3b0', X = [1, 0, 0], BACK = S.turn([0, 1, 0], -90), WING = 24;
    var dv = H.logSlider(api, { label: 'שינוי מהירות', min: 0.5, max: 10000, value: 100, unit: 'מ/ש' });
    var pick = api.choice({ label: 'מנוע', options: [{ value: 'hyd', label: 'הידרזין' }, { value: 'bi', label: 'דו-רכיבי' }, { value: 'el', label: 'חשמלי' }], value: 'hyd', onChange: function (v) { eng = v; } });
    var say = L.say(api);
    api.note('משוואת הרקטה, לשלושה מנועים טיפוסיים: דחף סגולי של 220, 320 ו-1,600 שניות. הלוויין שוקל 400 ק"ג בלי דלק. כל מכל הוא הכדור שמכיל בדיוק את הדלק של התמרון, ולמנוע הדו-רכיבי יש שניים: אחד לדלק ואחד למחמצן. כדי שיראו אותו, המכל מצויר מאחורי הלוויין; בלוויינים קטנים הוא בפנים. החישוב לא מוסיף את המסה של המכל עצמו, ומניח פעימה קצרה: מנוע חשמלי חסכוני מאוד, אבל תמרון גדול נמשך איתו שבועות או חודשים. ציר שינוי המהירות לוגריתמי.');
    api.onState(function (s) { if (s.eng != null && ENG[s.eng]) pick.set(s.eng); if (s.dv != null) dv.set(s.dv); }); S.onPhotos(function () { api.redraw(); });

    /* the fuel for this manoeuvre in kilograms, and what is drawn: the radii of the two tanks, and how much of their skin is carbon fibre */
    function fuel(e) { return DRY * (Math.exp(dv.value / (ENG[e][0] * H.G0)) - 1); }
    function aim() { var e = ENG[eng], r = Math.pow(0.75 * fuel(eng) / e[3] / e[4] / Math.PI, 1 / 3); return [r, e[4] > 1 ? r : 0, eng === 'el' ? 1 : 0]; }
    L.alive(api, function (dt) {
      var a = aim(), u = 1 - Math.exp(-dt / 0.16), go = false; if (!now) return false;
      a.forEach(function (v, k) { var d = v - now[k]; if (Math.abs(d) > 0.002 * Math.max(0.1, v)) { now[k] += d * u; go = true; } else now[k] = v; }); return go;
    });

    function box() {
      var w = cv.w, h = cv.h, side = cv.low || (h < 480 && w / h > 1.4), y = cv.low ? 6 : 0, top = Math.round(h * (h < 300 ? 0.58 : 0.56));
      return side ? { A: { x: 0, y: 0, w: Math.round(w * 0.5), h: h }, B: { x: w * 0.5 + 8, y: y, w: w * 0.5 - 12, h: h - y } } : { A: { x: 0, y: 0, w: w, h: top }, B: { x: 0, y: top + 6, w: w, h: h - top - 6 } };
    }
    function graph(ctx, B) { return L.graph(ctx, B, { x: [0.5, 10000], xlog: true, y: [0, 1], xt: B.w < 250 ? [1, 100, 10000] : [1, 10, 100, 1000, 10000], yt: B.h < 150 ? [0, 0.5, 1] : [0, 0.25, 0.5, 0.75, 1], fx: function (v) { return fmt(v); }, fy: function (v) { return Math.round(v * 100) + '%'; }, xn: B.w < 260 ? 'שינוי המהירות, מ/ש' : 'שינוי המהירות, מטר בשנייה', yn: ' ', pad: [42, 26, 14, 40] }, C); }
    function line(P, e) { var a = [], x; for (x = P.x0; x < P.x1 + 1; x += 2) a.push([Math.min(x, P.x1), P.Y(H.propFrac(P.XI(Math.min(x, P.x1)), ENG[e][0]))]); return a; }
    function setDv(v) { dv.set(K.clamp(H.tidy2(K.clamp(v, 0.5, 10000)), 0.5, 10000)); }
    var hand = api.grab(cv, [{ at: function () { return graph(null, box().B).at(dv.value, H.propFrac(dv.value, ENG[eng][0])); }, set: function (x) { setDv(graph(null, box().B).XI(x)); } }], { hint: 'גררו את הנקודה לאורך העקומה' });

    /* the module behind the satellite: a frame of rods, the tank (or two), and the engine. `at` = where its parts stand along the flight axis */
    function bar(a, b, r) { var d = S.add(b, a, -1); return { id: 'rod', m: 'rod', M: S.mat(S.add(a, d, 0.5), S.toZ(S.unit(d)), [r, r, S.len(d)]), c: STEEL, metal: 0.8, r: 0.32 }; }
    function module(n) {
      var r = n[0], q = n[1], c1 = -0.5 - GAP - r, gap = 0.05 * Math.min(1, q / 0.05), c2 = c1 - r - gap - q, end = q > 0.004 ? c2 - q : c1 - r, d = Math.hypot(r + GAP, 0.66), th = Math.min(Math.PI / 2, Math.atan2(0.66, r + GAP) + Math.acos(Math.min(1, r / d)));
      return { c1: c1, c2: c2, end: end, ring: [c1 + 1.02 * r * Math.cos(th), 1.02 * r * Math.sin(th)] };
    }
    function parts(n) {
      var m = module(n), I = [], r = n[0], q = n[1], skin = S.mixHex('#b4b9c1', '#24262c', n[2]), look = { c: skin, metal: 0.92 - 0.55 * n[2], r: 0.3 + 0.12 * n[2] }, k, t = Math.max(0.006, Math.min(0.03, 0.02 + 0.004 * r));
      function tank(x, r, id) { I.push(Object.assign({ id: id, m: 'ball', M: S.mat([x, 0, 0], BACK, [r, r, r]) }, look)); I.push({ id: 'seam', m: 'ring', M: S.mat([x, 0, 0], BACK, [r * 0.985, r * 0.985, r * 0.5]), c: STEEL, metal: 0.8, r: 0.35 }); }
      tank(m.c1, r, 'tank'); if (q > 0.004) { tank(m.c2, q, 'tank2'); for (k = 0; k < 8; k++) { var a = (k + 0.5) * Math.PI / 4, e = [0, Math.cos(a), Math.sin(a)]; I.push(bar(S.add([m.c1, 0, 0], e, 1.01 * r), S.add([m.c2, 0, 0], e, 1.01 * q), t * 0.8)); } }
      for (k = 0; k < 8; k++) { var u = (k + 0.5) * Math.PI / 4, y = Math.cos(u) > 0 ? 0.45 : -0.45, z = Math.sin(u) > 0 ? 0.5 : -0.5; I.push(bar([-0.5, y, z], [m.ring[0], m.ring[1] * Math.cos(u), m.ring[1] * Math.sin(u)], t)); }
      var last = q > 0.004 ? q : r, R = Math.max(0.07, last * 0.42), x0 = m.end + last - Math.sqrt(Math.max(0, last * last - Math.min(R, last) * Math.min(R, last)));
      I.push({ id: 'cone', m: 'fuel-cone', M: S.mat([x0, 0, 0], BACK, [R, R, x0 - m.end + 0.09]), c: '#2b2e35', metal: 0.3, r: 0.5 });
      if (n[2] < 0.5) I.push({ id: 'bell', m: 'bell', M: S.mat([m.end - 0.07, 0, 0], BACK, [0.1, 0.1, 0.2]), c: '#a08c7c', metal: 0.85, r: 0.32 });
      else I.push({ id: 'bell', m: 'pipe', M: S.mat([m.end - 0.13, 0, 0], BACK, [0.11, 0.11, 0.1]), c: '#c9ccd2', metal: 0.4, r: 0.4 }, { id: 'glow', m: 'rod', M: S.mat([m.end - 0.12, 0, 0], BACK, [0.095, 0.095, 0.08]), c: '#1a2a44', e: '#4f8dff', ek: 0.6 });
      I.push({ id: 'plume', m: 'cone', k: 7, M: S.mat([m.end - 0.2, 0, 0], BACK, [0.18, 0.18, 0.75]), c: n[2] > 0.5 ? '#5f9dff' : q > 0.004 ? '#ffb070' : '#c9d8f0', a: n[2] > 0.5 ? 0.6 : 0.42 });
      return I;
    }
    S.shape('fuel-cone', function () { return S.lathe([[1, 0], [0.4, 1]], 40); });

    api.onDraw(function () {
      var ctx = cv.ctx, G = box(), A = G.A, B = G.B, sm = A.w < 300, col = C[ENG[eng][2]], f = H.propFrac(dv.value, ENG[eng][0]), kg = fuel(eng), k;
      if (!now || L.STILL) now = aim(); ctx.clearRect(0, 0, cv.w, cv.h); if (S.hasGL() && !S.ready) ctx.canvas.waits = true;
      L.keep(ctx, 'earth', A, [S.ready], function (p) {
        var c = S.orbitCam({ x: A.x, y: A.y, w: A.w, h: A.h, yaw: YAW, pitch: DIP, dist: 6.6, at: [0, 0, 0], fov: 34, near: 1, far: 900 });
        L.rect(p, A.x, A.y, A.w, A.h, '#04070d'); S.stars(p, c, { a: 0.7 }); L.rect(p, A.x, A.y, A.w, 42, '#04070d'); S.draw(p, { cam: c, items: S.move([S.earthUnder(8, 38, 120, 700)], c.eye), sun: SUN, shadow: 0, amb: 0.06, cover: 0.7 });
      }, 'map');
      /* how far everything reaches on the screen, in metres; the largest scale at which it all has room; the satellite stands at the right, its tank at the left */
      var a = YAW * D2R, b = DIP * D2R, r = [Math.sin(a), -Math.cos(a), 0], g = S.unit([-Math.cos(b) * Math.cos(a), -Math.cos(b) * Math.sin(a), Math.sin(b)]), u = S.cross(r, g), m = module(now), e = [1e9, -1e9, 1e9, -1e9];
      function reach(p, d) { var x = S.dot(p, r), y = S.dot(p, u); e = [Math.min(e[0], x - d), Math.max(e[1], x + d), Math.min(e[2], y - d), Math.max(e[3], y + d)]; }
      [-1, 1].forEach(function (i) { [-1, 1].forEach(function (j) { reach([i * 0.4 * Math.cos(WING * D2R), j * 1.98, -i * 0.4 * Math.sin(WING * D2R)], 0.08); [-0.7, 0.62].forEach(function (z) { reach([i * 0.5, j * 0.5, z], 0); }); }); }); reach([0, 0, 0.97], 0.1);
      reach([m.c1, 0, 0], now[0]); if (now[1] > 0.004) reach([m.c2, 0, 0], now[1]); reach([m.end - 0.95, 0, 0], 0.05);
      var top = 40, W = A.w - 20, Hh = A.h - top - 8, s = Math.min(W / (e[1] - e[0]), Hh / (e[3] - e[2])), mid = S.add(S.scale(r, (e[0] + e[1]) / 2), u, (e[2] + e[3]) / 2), far = 60, need = A.h / 2 / s;
      var cam = S.camera({ x: A.x, y: A.y, w: A.w, h: A.h, eye: S.add(mid, g, -far), at: mid, fov: 2 * Math.atan(need / far) / D2R, near: 40, far: 80, shift: [0, (top - 8) / 2 / A.h] });
      L.keep(ctx, 'craft', A, [S.ready, now.join(), cam.o.fov.toFixed(4)], function (p) { S.draw(p, { cam: cam, items: S.sat({ wing: WING, hide: { thr: 1, mag: 1 } }).concat(parts(now)), sun: SUN, shine: 0.5, amb: 0.22, shadow: Math.max(2.6, (e[1] - e[0]) / 2) }); });
      function word(x, al, name, v, color) { K.text(ctx, name, x, A.y + 14, color, K.SMALL, al, true); K.text(ctx, v, x, A.y + 32, color, sm ? K.SMALL : K.LABEL, al, true); }
      word(A.x + A.w - 10, 'right', sm ? 'הלוויין' : 'הלוויין בלי דלק', DRY + ' ק"ג', C.a); word(A.x + 10, 'left', 'הדלק', mass(kg), col);
      L.fade(ctx, A, A.w > 500 ? 60 : 0, A.w > 500 ? 16 : 0);

      /* the graph; at the chosen change of speed stands the whole mass as a column: its lower part is fuel */
      var P = graph(ctx, B), x = P.X(dv.value), y = P.Y(f), wide = B.w > 330 ? 5 : 4;
      ['el', 'bi', 'hyd'].forEach(function (n) { if (n !== eng) L.curve(ctx, line(P, n), C[ENG[n][2]] + '77', 1.5); });
      L.rect(ctx, x - wide, P.y0, 2 * wide, y - P.y0, C.a + '66'); L.rect(ctx, x - wide, y, 2 * wide, P.y1 - y, col + 'cc');
      L.curve(ctx, line(P, eng), col, 3);
      ['hyd', 'bi', 'el'].forEach(function (n, k) { var q = P.y0 + 11 + k * 16; K.line(ctx, P.x0 + 8, q, P.x0 + 22, q, C[ENG[n][2]] + (n === eng ? '' : '99'), n === eng ? 3 : 1.5); K.text(ctx, { hyd: 'הידרזין', bi: 'דו-רכיבי', el: 'חשמלי' }[n], P.x0 + 27, q, n === eng ? col : C.muted, K.SMALL, 'left', true); });
      K.dot(ctx, x, y, 6.5, C.you); hand.paint(ctx, C.you);
      K.text(ctx, share(f) + ' מהמסה הם דלק', P.x1, P.y0 - 13, col, K.LABEL, 'right', true);

      var other = eng === 'el' ? 'hyd' : 'el';
      say('שינוי מהירות של <b>' + fmt(dv.value, dv.value < 10 ? 1 : 0) + ' מ/ש</b> ב' + ENG[eng][1] + ' דורש <b>' + mass(kg) + '</b> דלק ללוויין של ' + DRY + ' ק"ג: <b>' + share(f) + '</b> מהמסה ברגע התמרון. ב' + ENG[other][1] + ' היו דרושים <b>' + mass(fuel(other)) + '</b>.');
    });
    function share(f) { return fmt(f * 100, f < 0.1 ? f < 0.001 ? 2 : 1 : 0) + '%'; }
    function mass(m) { return m < 0.95 ? fmt(m * 1000, 0) + ' גרם' : m < 9.5 ? fmt(m, 1) + ' ק"ג' : m < 9950 ? fmt(m, 0) + ' ק"ג' : fmt(m / 1000, 0) + ' טון'; }
  });

  /* =====================================================================================
     2. From one circular orbit to a higher one: two burns, half a revolution apart.
     ===================================================================================== */
  Campus.sim('t7-hohmann', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.0 : 0.6), stage = 0, clock = 0;
    var alt = K.altSlider(api, { min: 500, max: 36000, value: 4500, label: 'גובה היעד' });
    var st = api.choice({ label: 'שלב', options: [{ value: 0, label: 'לפני' }, { value: 1, label: 'פעימה אחת' }, { value: 2, label: 'שתי פעימות' }], value: 0, onChange: function (v) { stage = v; clock = 0; } });
    var out = api.readout();
    api.note('בקנה מידה. שתי הפעימות מחושבות כרגעיות, ושני המסלולים המעגליים באותו מישור. הלוויין נע בסימולציה מהר מהמציאות, אבל היחס בין המהירויות שלו בנקודות השונות נשמר.');
    api.onState(function (s) { if (s.h != null) alt.set(s.h); if (s.stage != null) st.set(s.stage); });
    /* The picture zooms to fit the target orbit. While the target ring is dragged the zoom is frozen (hold), so the ring follows the pointer. */
    var hold = null;
    function geo() { var w = cv.w, h = cv.h, top = w < 480 ? 78 : 10; return { cx: w / 2, cy: top + (h - top - 10) / 2, sc: hold || Math.min((w - 20) / 2, (h - top - 10) / 2) / (K.RE + alt.h) }; }
    var hand = api.grab(cv, [{ color: C.c,
      at: function () { var g = geo(), r = (K.RE + alt.h) * g.sc; return [g.cx + r * Math.SQRT1_2, g.cy + r * Math.SQRT1_2]; },
      hit: function (x, y) { var g = geo(); return Math.abs(Math.hypot(x - g.cx, y - g.cy) - (K.RE + alt.h) * g.sc); },
      start: function () { hold = geo().sc; },
      set: function (x, y) {
        var g = geo(), v = H.tidyAlt(Math.hypot(x - g.cx, y - g.cy) / g.sc - K.RE);
        alt.set(Math.abs(v - K.H_GEO) < 250 ? K.H_GEO : K.clamp(v, 500, 36000));
      },
      end: function () { hold = null; draw(); } }], { hint: 'גררו את מסלול היעד פנימה או החוצה' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, r2 = K.RE + alt.h, T = H.hohmann(R0, r2), g = geo();
      var sc = g.sc, cx = g.cx, cy = g.cy, e = (r2 - R0) / (r2 + R0), c = T.at - R0, b = Math.sqrt(T.at * T.at - c * c), p, M, E, per;
      ctx.clearRect(0, 0, w, h);
      K.earthDisc(ctx, cx, cy, K.RE * sc, C);
      K.ring(ctx, cx, cy, R0 * sc, C.a, stage === 0 ? 2.4 : 1.4, stage === 0 ? null : [4, 4]);
      K.ring(ctx, cx, cy, r2 * sc, C.c, stage === 2 ? 2.4 : 1.4, stage === 2 ? null : [4, 4]);
      if (stage > 0) {
        ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = stage === 1 ? 2.4 : 1.8; ctx.beginPath();
        ctx.ellipse(cx - c * sc, cy, T.at * sc, b * sc, 0, stage === 1 ? 0 : Math.PI, stage === 1 ? TAU : TAU); ctx.stroke(); ctx.restore();
        K.arrow(ctx, cx + R0 * sc, cy, cx + R0 * sc, cy - 30, C.b, 3);
        K.dot(ctx, cx + R0 * sc, cy, 4, C.b);
      }
      if (stage === 2) { K.arrow(ctx, cx - r2 * sc, cy, cx - r2 * sc, cy + 30, C.b, 3); K.dot(ctx, cx - r2 * sc, cy, 4, C.b); }
      /* the satellite */
      if (stage === 0) { M = clock * 0.9; p = [cx + R0 * sc * Math.cos(M), cy - R0 * sc * Math.sin(M)]; }
      else if (stage === 2) { per = K.period(r2) / K.period(R0); M = Math.PI + clock * 0.9 / per; p = [cx + r2 * sc * Math.cos(M), cy - r2 * sc * Math.sin(M)]; }
      else { per = K.period(T.at) / K.period(R0); M = clock * 0.9 / per; E = K.kepler(M, e); p = [cx + T.at * (Math.cos(E) - e) * sc, cy - b * Math.sin(E) * sc]; }
      K.sat(ctx, p[0], p[1], C);
      K.legend(ctx, [[C.a, 'מסלול ההתחלה, 420 ק"מ'], [C.you, 'מסלול המעבר'], [C.c, 'מסלול היעד'], [C.b, 'פעימת מנוע']], w - 10, 16, C);
      hand.paint(ctx);
      if (stage === 0) out.set('הלוויין במסלול מעגלי בגובה <b>420 ק"מ</b>, במהירות של <b>' + fmt(T.v1, 2) + ' ק"מ בשנייה</b>. היעד: מסלול מעגלי בגובה <b>' + fmt(alt.h) + ' ק"מ</b>, שבו המהירות היא <b>' + fmt(T.v2, 2) + ' ק"מ בשנייה</b> בלבד. עברו לשלב הבא ותנו פעימה.');
      else if (stage === 1) out.set('פעימה אחת בכיוון התנועה: <b>' + fmt(T.dv1 * 1000, 0) + ' מ/ש</b>. הצד הנגדי של המסלול עלה לגובה <b>' + fmt(alt.h) + ' ק"מ</b>, אבל נקודת הפעימה נשארה בגובה <b>420 ק"מ</b>, והלוויין חוזר אליה בכל הקפה. זה עוד לא מסלול מעגלי. בנקודה הגבוהה הוא נע רק ב-<b>' + fmt(T.va, 2) + ' ק"מ בשנייה</b>, לאט מדי בשביל להישאר שם.');
      else out.set('פעימה שנייה בנקודה הגבוהה, <b>' + K.dur(T.time) + '</b> אחרי הראשונה: עוד <b>' + fmt(T.dv2 * 1000, 0) + ' מ/ש</b> בכיוון התנועה. עכשיו גם הצד השני עלה, והמסלול מעגלי בגובה <b>' + fmt(alt.h) + ' ק"מ</b>. המחיר הכולל: <b>' + fmt(T.dv * 1000, 0) + ' מ/ש</b>.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { clock += dt; draw(); });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Delta-v: the burn adds a small vector to the velocity; its direction decides what changes. */
  Campus.gloss('g-dv', function (host, api) {
    var C = api.colors, cv = api.canvas(0.7);
    var dir = api.slider({ label: 'כיוון הפעימה', min: 0, max: 360, step: 5, value: 60, unit: '°', digits: 0 });
    /* The head of the burn arrow is a handle: turning it round sets the direction of the burn. */
    var hand = api.grab(cv, [{ color: C.b, at: function () { var x1 = cv.w * 0.62, oy = cv.h / 2 + 20, d = cv.w * 0.21, a = dir.value * D2R; return [x1 + d * Math.cos(a), oy - d * Math.sin(a)]; },
      set: function (x, y) { var a = Math.atan2(cv.h / 2 + 20 - y, x - cv.w * 0.62) * K.R2D; dir.set(H.step((a + 360) % 360, 5, 0, 360)); } }], { hint: 'גררו את ראש הפעימה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = w * 0.5, ox = w * 0.12, oy = h / 2 + 20, a = dir.value * D2R, d = L * 0.42, x1 = ox + L, x2 = x1 + d * Math.cos(a), y2 = oy - d * Math.sin(a);
      ctx.clearRect(0, 0, w, h);
      K.arrow(ctx, ox, oy, x1, oy, C.a, 3);
      K.arrow(ctx, x1, oy, x2, y2, C.b, 3);
      K.arrow(ctx, ox, oy, x2, y2, C.c, 2, [5, 4]);
      K.legend(ctx, [[C.a, 'המהירות לפני'], [C.b, 'הפעימה'], [C.c, 'המהירות אחרי']], w - 4, 10, C);
      hand.paint(ctx);
    });
  });
  /* Hohmann transfer: half an ellipse that touches both circles. */
  Campus.gloss('g-hohmann', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8);
    var ratio = api.slider({ label: 'יחס הרדיוסים', min: 1.2, max: 5, step: 0.1, value: 2.5, digits: 1, format: function (v) { return 'פי ' + v.toFixed(1); } });
    /* The inner circle is a handle (anywhere along it): pulling it in or out sets the ratio of the radii. */
    var hand = api.grab(cv, [{ color: C.a,
      at: function () { var r1 = Math.min(cv.w, cv.h) * 0.45 / ratio.value; return [cv.w / 2 - r1 * 0.5, cv.h / 2 + r1 * 0.866]; },
      hit: function (x, y) { return Math.abs(Math.hypot(x - cv.w / 2, y - cv.h / 2) - Math.min(cv.w, cv.h) * 0.45 / ratio.value); },
      set: function (x, y) { ratio.set(H.step(Math.min(cv.w, cv.h) * 0.45 / Math.max(1, Math.hypot(x - cv.w / 2, y - cv.h / 2)), 0.1, 1.2, 5)); } }],
      { hint: 'גררו את המסלול הפנימי' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, r2 = Math.min(w, h) * 0.45, r1 = r2 / ratio.value, a = (r1 + r2) / 2, c = a - r1, b = Math.sqrt(a * a - c * c);
      ctx.clearRect(0, 0, w, h);
      K.dot(ctx, cx, cy, Math.min(r1 * 0.7, 12), C.a + 'aa');
      K.ring(ctx, cx, cy, r1, C.a, 1.6); K.ring(ctx, cx, cy, r2, C.c, 1.6);
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(cx - c, cy, a, b, 0, Math.PI, TAU); ctx.stroke(); ctx.restore();
      K.dot(ctx, cx + r1, cy, 4.5, C.b); K.dot(ctx, cx - r2, cy, 4.5, C.b);
      hand.paint(ctx);
    });
  });
  /* Plane change: two rings that share the line of nodes and differ in tilt. */
  Campus.gloss('g-plane', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8);
    var di = api.slider({ label: 'שינוי נטייה', min: 0, max: 60, step: 1, value: 20, unit: '°', digits: 0 });
    /* The southernmost point of the green ring is a handle: dragging it tilts the ring (api.nearest on the globe of the last frame). */
    var lastG = null;
    function low(G, d) { return G.P(-(30 + d), -90, 1.45); }
    var hand = api.grab(cv, [{ color: C.c, at: function () { if (!lastG) return null; var p = low(lastG, di.value); return p.hid ? null : [p.x, p.y]; },
      set: function (x, y) { if (lastG) di.set(H.step(api.nearest(function (d) { return low(lastG, d); }, 0, 60, 60, x, y), 1, 0, 60)); } }],
      { hint: 'גררו את הטבעת הירוקה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.26, rho = 1.45, G, a, b;
      ctx.clearRect(0, 0, w, h);
      K.earthDisc(ctx, cx, cy, R, C, { lat0: 22, lon0: -35 });
      G = lastG = K.globe(ctx, cx, cy, R, C, { lat0: 22, lon0: -35 }, { bare: true });
      a = G.P(0, 0, rho); b = G.P(0, 180, rho);
      K.line(ctx, a.x, a.y, b.x, b.y, C.muted, 1, [3, 4]);
      G.path(K.ring3(30, 0, 90), C.a, 2.2, { rho: rho, back: C.a + '55' });
      G.path(K.ring3(30 + di.value, 0, 90), C.c, 2.2, { rho: rho, back: C.c + '55' });
      K.dot(ctx, a.x, a.y, 4.5, C.b);
      hand.paint(ctx);
    });
  });
})();
