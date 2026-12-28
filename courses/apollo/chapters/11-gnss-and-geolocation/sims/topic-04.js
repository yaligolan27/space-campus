/* Chapter 11, topic 4: corrections and the navigation systems. A reference station and its corrections, the carrier-phase ruler,
   the four global constellations in the sky. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH11, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;

  /* ---- differential correction: an illustrative error model, metres of range for one satellite at 45 degrees,
     single frequency, open sky (the same values as t3-budget). L: distance (km) over which the correction stops matching,
     linear (illustrative). st: the station's own share of a local error, which the correction carries over. ---- */
  var COMP = [
    { key: 'orbit', he: 'מסלול ושעון', v: 1.0, L: 20000 },
    { key: 'iono', he: 'יונוספרה', v: 3.4, L: 600 },
    { key: 'tropo', he: 'טרופוספרה', v: 0.42, L: 200 },
    { key: 'mp', he: 'ריבוי נתיבים', v: 0.88, st: 0.3 },
    { key: 'noise', he: 'רעש המקלט', v: 0.30, st: 0.2 }
  ];
  function after(b, d) { return b.L ? b.v * Math.min(1, d / b.L) : Math.sqrt(b.v * b.v + b.st * b.st); }
  function rss(a) { return Math.sqrt(a.reduce(function (s, v) { return s + v * v; }, 0)); }
  var AREA = { w: 620, h: 480 }, STATION = [100, 240];   // km: the stylized region of t4-diff and the station in it

  /* Fits a model rectangle into a box of the canvas; y grows downwards. */
  function fitBox(x, y, w, h, W, Hh) {
    var s = Math.min(w / W, h / Hh), ox = x + (w - W * s) / 2, oy = y + (h - Hh * s) / 2;
    return { s: s, ox: ox, oy: oy, X: function (v) { return ox + v * s; }, Y: function (v) { return oy + v * s; },
      XI: function (px) { return (px - ox) / s; }, YI: function (py) { return (py - oy) / s; } };
  }

  /* =====================================================================================
     1. Differential correction: a station at a known place measures the errors; nearby they cancel, far away less.
     ===================================================================================== */
  Campus.sim('t4-diff', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.2 : 0.5), S = STATION, R = [S[0] + 40 * Math.cos(0.6), S[1] - 40 * Math.sin(0.6)], lock = false;
    var cols = { orbit: C.e, iono: C.d, tropo: C.a, mp: C.b, noise: C.c };
    function place(x, y) { R = [K.clamp(x, 4, AREA.w - 4), K.clamp(y, 4, AREA.h - 4)]; }
    var dk = api.slider({ label: 'מרחק המקלט מהתחנה', min: 0, max: 500, step: 5, value: 40, unit: 'ק"מ', digits: 0,
      onInput: function (v) {
        if (lock) return;
        var dx = R[0] - S[0], dy = R[1] - S[1], L = Math.sqrt(dx * dx + dy * dy);
        if (L < 1e-6) { dx = 1; dy = 0; L = 1; }
        var x = S[0] + dx / L * v, y = S[1] + dy / L * v;
        if (x < 4 || x > AREA.w - 4 || y < 4 || y > AREA.h - 4) { x = S[0] + v; y = S[1]; }   // no room that way: go east
        place(x, y);
      } });
    var out = api.readout();
    api.note('אזור מסוגנן ומודל להמחשה: החלק של היונוספרה, הטרופוספרה והמסלול שהתיקון לא מבטל גדל ליניארית עם המרחק מהתחנה. ריבוי הנתיבים והרעש מקומיים: התיקון לא מבטל אותם, ואף מוסיף להם את החלק של התחנה עצמה. שגיאות של לוויין אחד בהגבהה 45°, מקלט חד-תדר.');
    api.onState(function (s) { if (s.R) R = s.R.slice(); if (s.d != null) dk.set(s.d); });
    api.keeps(function () { return R; }, function (v) { R = v; });
    var L = null;
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480;
      if (nar) L = { nar: true, F: fitBox(8, 6, w - 16, h * 0.5, AREA.w, AREA.h), bx0: 108, bx1: w - 34, by0: h * 0.5 + 40, by1: h - 22 };
      else L = { nar: false, F: fitBox(8, 8, w * 0.5 - 16, h - 16, AREA.w, AREA.h), bx0: w * 0.5 + 104, bx1: w - 40, by0: 50, by1: h - 34 };
      return L;
    }
    var hand = api.grab(cv, [{ color: C.you, r: 20,
      at: function () { if (!L) lay(); return [L.F.X(R[0]), L.F.Y(R[1])]; },
      set: function (x, y) {
        if (!L) lay(); place(L.F.XI(x), L.F.YI(y));
        var d = H.dist(R, S);
        if (d > 500) { place(S[0] + (R[0] - S[0]) * 500 / d, S[1] + (R[1] - S[1]) * 500 / d); d = 500; }
        lock = true; dk.set(H.step(d, 5, 0, 500)); lock = false;
      } }], { hint: 'גררו את המקלט' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h; lay();
      var F = L.F, d = dk.value, k, nar = L.nar;
      ctx.clearRect(0, 0, w, h);
      /* the region: where the correction still matches (a soft glow round the station), rings every 100 km */
      var x0 = F.X(0), y0 = F.Y(0), mw = AREA.w * F.s, mh = AREA.h * F.s;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, mw, mh); ctx.clip();
      ctx.fillStyle = C.a + '0a'; ctx.fillRect(x0, y0, mw, mh);
      var gr = ctx.createRadialGradient(F.X(S[0]), F.Y(S[1]), 0, F.X(S[0]), F.Y(S[1]), 420 * F.s);
      gr.addColorStop(0, C.ok + '40'); gr.addColorStop(1, C.ok + '00');
      ctx.fillStyle = gr; ctx.fillRect(x0, y0, mw, mh);
      for (k = 100; k <= 500; k += 100) K.ring(ctx, F.X(S[0]), F.Y(S[1]), k * F.s, 'rgba(255,255,255,0.14)', 1, [3, 4]);
      ctx.restore();
      ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y0 + 0.5, mw, mh); ctx.restore();
      [200, 400].forEach(function (r) { var a = 30 * D2R, tx = F.X(S[0]) + r * F.s * Math.cos(a), ty = F.Y(S[1]) + r * F.s * Math.sin(a); if (ty > y0 + 10) K.tag(ctx, r + ' ק"מ', tx, ty, C.muted, K.SMALL, 'center', true); });
      /* the correction link, the station and the receiver */
      var sx = F.X(S[0]), sy = F.Y(S[1]), rx = F.X(R[0]), ry = F.Y(R[1]);
      K.line(ctx, sx, sy, rx, ry, C.muted, 1.3, [4, 4]);
      if (d >= 60) K.tag(ctx, d + ' ק"מ', (sx + rx) / 2, (sy + ry) / 2 - 12, C.text, K.NUMS, 'center');
      H.mast(ctx, sx, sy, C.c, nar ? 0.85 : 1);
      K.text(ctx, 'תחנת ייחוס', sx, sy + 20, C.c, K.SMALL, 'center', true);
      H.phone(ctx, rx, ry, C, nar ? 0.8 : 0.9);
      /* the bars: before (outline) and after (filled) the correction */
      var B = COMP.map(function (b) { return { he: b.he, key: b.key, a: b.v, b: after(b, d) }; });
      B.push({ he: 'סך הכל (UERE)', key: 'tot', a: rss(COMP.map(function (b) { return b.v; })), b: rss(B.map(function (b) { return b.b; })) });
      var max = 4, n = B.length, gap = (L.by1 - L.by0) / n, bh = Math.min(20, gap * 0.56);
      function bx(v) { return L.bx0 + (L.bx1 - L.bx0) * Math.min(v, max) / max; }
      var ty = nar ? L.by1 + 8 : L.by0 - 14;
      for (k = 0; k <= max; k++) { K.line(ctx, bx(k), L.by0, bx(k), L.by1 - 4, 'rgba(255,255,255,0.06)', 1); K.text(ctx, String(k), bx(k), ty, C.muted, K.NUMS); }
      K.text(ctx, 'מטרים', L.bx0 - 8, ty, C.muted, K.SMALL, 'right', true);
      B.forEach(function (b, j) {
        var y = L.by0 + gap * (j + 0.5), c = b.key === 'tot' ? C.you : cols[b.key];
        ctx.save(); ctx.strokeStyle = C.muted; ctx.lineWidth = 1; ctx.setLineDash([3, 2]); ctx.strokeRect(L.bx0 + 0.5, y - bh / 2 + 0.5, Math.max(1, bx(b.a) - L.bx0), bh); ctx.restore();
        ctx.save(); ctx.fillStyle = c + (b.key === 'tot' ? 'dd' : 'bb'); ctx.fillRect(L.bx0, y - bh / 2 + 3, Math.max(1.5, bx(b.b) - L.bx0), bh - 6); ctx.restore();
        K.text(ctx, b.he, L.bx0 - 8, y, b.key === 'tot' ? C.text : C.muted, K.SMALL, 'right', true);
        K.text(ctx, b.b < 0.005 ? '0' : fmt(b.b, b.b < 1 ? 2 : 1), Math.max(bx(b.a), bx(b.b)) + 5, y, C.text, K.NUMS, 'left');
      });
      /* legend: outline = before, filled = after */
      var lgY = nar ? L.by0 - 18 : 14, lgX = w - 16;
      ctx.save(); ctx.fillStyle = C.text + 'aa'; ctx.fillRect(lgX - 12, lgY - 5, 12, 10); ctx.restore();
      K.text(ctx, 'אחרי התיקון', lgX - 18, lgY, C.muted, K.SMALL, 'right', true);
      var lx2 = lgX - 108;
      ctx.save(); ctx.strokeStyle = C.muted; ctx.setLineDash([3, 2]); ctx.strokeRect(lx2 - 12.5, lgY - 5.5, 12, 10); ctx.restore();
      K.text(ctx, 'לפני', lx2 - 18, lgY, C.muted, K.SMALL, 'right', true);
      hand.paint(ctx);
      var bt = B[B.length - 1], io = B[1].b;
      out.set('המקלט במרחק <b>' + d + ' ק"מ</b> מהתחנה. שגיאת הטווח יורדת מ-<b>' + fmt(bt.a, 1) + ' מ\'</b> ל-<b>' + fmt(bt.b, 1) + ' מ\'</b>. ' +
        (d < 150 ? 'השגיאות של הדרך כמעט זהות כאן ובתחנה, ומתבטלות. מה שנשאר הוא בעיקר ריבוי נתיבים ורעש, שהם מקומיים.'
          : 'האות למקלט כבר עובר באוויר אחר מהאות לתחנה: נשארו <b>' + fmt(io, 1) + ' מ\'</b> של יונוספרה שהתיקון לא מבטל.'));
    });
  });

  /* =====================================================================================
     2. The carrier-phase ruler: the code measurement leaves a band; the carrier phase leaves a tick every wavelength.
        The receiver needs the one tick that is right (the integer ambiguity). A second frequency thins the ticks.
     ===================================================================================== */
  var L1 = H.L1.lam, L5 = H.L5.lam, TOL5 = 0.1;   // m, m, cycles of L5 within which both phases count as matching
  function both(k) { var q = k * L1 / L5; return Math.abs(q - Math.round(q)) < TOL5; }
  function candidates(e, sg, two) {
    var out = [], k;
    for (k = Math.ceil((e - sg) / L1); k * L1 <= e + sg + 1e-9; k++) if (!two || both(k)) out.push(k);
    return out;
  }
  Campus.sim('t4-carrier', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.74 : 0.44), ef = 0.35, XR = 3;
    var fr = api.choice({ label: 'תדרים', value: 1, options: [{ value: 1, label: 'L1 בלבד' }, { value: 2, label: 'L1 ו-L5' }] });
    var sg = api.slider({ label: 'שגיאת מדידת הקוד (±)', min: 0.1, max: 2.5, step: 0.05, value: 1, unit: 'מ\'', digits: 2 });
    var out = api.readout();
    api.note('חד-ממד: המרחק ללוויין אחד, ביחס למרחק האמיתי (0). הפאזה של הגל נמדדת בדיוק של מילימטרים, אבל היא חוזרת על עצמה בכל אורך גל. בפועל המקלט פותר את כל הלוויינים יחד, ונעזר גם בתנועת הלוויינים לאורך זמן.');
    api.onState(function (s) { if (s.f) fr.set(s.f); if (s.s != null) sg.set(s.s); if (s.e != null) ef = s.e; });
    api.keeps(function () { return ef; }, function (v) { ef = v; });
    var L = null;
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480, x0 = nar ? 14 : 30, x1 = w - (nar ? 14 : 30);
      L = { nar: nar, x0: x0, x1: x1, X: function (v) { return x0 + (v + XR) / (2 * XR) * (x1 - x0); }, XI: function (px) { return (px - x0) / (x1 - x0) * 2 * XR - XR; },
        y1: h * 0.2, y5: h * 0.42, ya: h * 0.64, yb: h * 0.8, amp: Math.min(16, h * 0.07) };
      return L;
    }
    var hand = api.grab(cv, [
      { color: C.b, r: 18, at: function () { if (!L) lay(); return [L.X(ef * sg.value + sg.value), L.yb]; },
        set: function (x) { if (!L) lay(); sg.set(H.step(L.XI(x) - ef * sg.value, 0.05, 0.1, 2.5)); } },
      { color: C.b, r: 16, at: function () { if (!L) lay(); return [L.X(ef * sg.value), L.ya - 22]; },
        set: function (x) { if (!L) lay(); ef = K.clamp(L.XI(x) / sg.value, -0.9, 0.9); } }],
      { hint: 'גררו את קצה הפס או את מרכזו' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h; lay();
      var s = sg.value, e = ef * s, two = fr.value === 2, X = L.X, k, x, nar = L.nar;
      ctx.clearRect(0, 0, w, h);
      /* the code band: everything the code measurement allows */
      var bl = X(Math.max(-XR, e - s)), br = X(Math.min(XR, e + s));
      ctx.save(); ctx.fillStyle = C.b + '22'; ctx.fillRect(bl, L.y1 - L.amp - 10, br - bl, L.yb - L.y1 + L.amp + 18); ctx.restore();
      K.line(ctx, bl, L.y1 - L.amp - 10, bl, L.yb + 8, C.b + 'aa', 1.2); K.line(ctx, br, L.y1 - L.amp - 10, br, L.yb + 8, C.b + 'aa', 1.2);
      K.line(ctx, X(e), L.ya - 30, X(e), L.yb + 8, C.b, 1.6, [3, 3]);
      K.tag(ctx, 'מדידת הקוד: \u200E±' + H.len(s), (bl + br) / 2, L.yb + 2, C.b, K.SMALL, 'center', true);
      /* the two carrier waves; a tick where the measured phase fits */
      function wave(y, lam, color, lab) {
        var pts = [], px;
        for (px = L.x0; px <= L.x1; px += 1.5) pts.push([px, y - L.amp * Math.cos(TAU * L.XI(px) / lam)]);
        H.curve(ctx, pts, color + 'aa', 1.6);
        for (k = Math.ceil(-XR / lam); k * lam <= XR; k++) { x = X(k * lam); K.line(ctx, x, y - L.amp - 4, x, y + L.amp + 2, color + '55', 1); }
        K.tag(ctx, lab, L.x1, y - L.amp - 12, color, K.SMALL, 'right', true);
      }
      wave(L.y1, L1, C.a, 'L1: גל של ' + H.len(L1, 0));
      if (two) wave(L.y5, L5, C.c, 'L5: גל של ' + H.len(L5, 0));
      /* the candidates on the axis */
      K.line(ctx, L.x0, L.ya, L.x1, L.ya, C.muted, 1.2);
      var cand = candidates(e, s, two);
      for (k = Math.ceil(-XR / L1); k * L1 <= XR; k++) {
        x = X(k * L1);
        var inb = Math.abs(k * L1 - e) <= s, ok = inb && (!two || both(k));
        K.dot(ctx, x, L.ya, ok ? 4.5 : 2.2, ok ? (two ? C.c : C.a) : 'rgba(255,255,255,0.25)');
        if (ok && two) K.line(ctx, x, L.y1 + L.amp + 2, x, L.y5 - L.amp - 4, C.c + '88', 1.2, [2, 3]);
      }
      /* the truth, which the receiver does not see until one candidate is left */
      var one = cand.length === 1;
      ctx.save(); ctx.fillStyle = one ? C.you : C.you + '66'; ctx.beginPath(); ctx.moveTo(X(0), L.ya + 7); ctx.lineTo(X(0) - 6, L.ya + 17); ctx.lineTo(X(0) + 6, L.ya + 17); ctx.closePath(); ctx.fill(); ctx.restore();
      if (one) K.ring(ctx, X(0), L.ya, 9, C.you, 2);
      K.text(ctx, '0', X(0), L.ya + 26, C.muted, K.NUMS);
      if (!nar) { K.text(ctx, '−' + XR + ' מ\'', L.x0, L.ya + 26, C.muted, K.NUMS, 'left', true); K.text(ctx, '+' + XR + ' מ\'', L.x1, L.ya + 26, C.muted, K.NUMS, 'right', true); }
      hand.paint(ctx);
      var head = 'שגיאת הקוד עד <b>' + H.len(s) + '</b> לכל צד, והפעם הקוד טעה ב-<b>' + H.len(Math.abs(e)) + '</b>. ';
      if (one) out.set(head + 'נשאר <b>מועמד אחד</b>: מספר הגלים השלמים ידוע, והמרחק נקבע בדיוק של <b>מילימטרים</b>.');
      else if (!two) out.set(head + 'הגל L1 מתאים לפאזה שנמדדה כל <b>' + H.len(L1, 0) + '</b>, ולכן בתוך הפס יש <b>' + cand.length + '</b> מועמדים. המקלט לא יודע איזה מהם נכון.');
      else out.set(head + 'רק במקומות שבהם גם L1 וגם L5 מתאימים לפאזה שנמדדה: בערך כל <b>' + H.len(4 * L1, 0) + '</b>. בתוך הפס נשארו <b>' + cand.length + '</b> מועמדים.');
    });
  });

  /* =====================================================================================
     3. The systems in 2026: the four global constellations over a map (2D/3D), and the sky above the learner.
     ===================================================================================== */
  var KEYS = ['gps', 'glo', 'gal', 'bds'], MASK = 10;
  /* Earth central angle (deg) inside which a satellite at altitude h is above the elevation e (deg). */
  function capDeg(h, e) { return (Math.acos(K.RE / (K.RE + h) * Math.cos(e * D2R)) - e * D2R) * R2D; }
  Campus.sim('t4-systems', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.12 : 0.46), U = { lat: 32, lon: 35 };
    var col = { gps: C.a, glo: C.b, gal: C.c, bds: C.d };
    var V = window.ApolloView.add(api, cv, { lat0: 30, lon0: 35 });
    var sys = api.choice({ label: 'מערכת', value: 'gps', options: [{ value: 'gps', label: 'GPS' }, { value: 'glo', label: 'GLONASS' }, { value: 'gal', label: 'Galileo' }, { value: 'bds', label: 'BeiDou' }, { value: 'all', label: 'כל הארבע' }] });
    var tm = api.slider({ label: 'זמן', min: 0, max: 24, step: 0.25, value: 0, unit: 'שעות', digits: 2 });
    var out = api.readout();
    api.note('קונסטלציות נומינליות אחידות: 24 לוויינים בכל מערכת, ב-GPS בשישה מישורים ובאחרות בשלושה. בפועל יש יותר לוויינים (ב-GPS כ-31), והמקומות שונים במקצת. מ-BeiDou מוצג רק החלק שבמסלולי MEO. נקודה בהירה: לוויין מעל 10° בשמיים של המקלט. העיגול על המפה: האזור שמעליו לוויין GPS נראה מעל 10°.');
    api.onState(function (s) { if (s.sys) sys.set(s.sys); if (s.t != null) tm.set(s.t); if (s.lat != null) { U.lat = s.lat; U.lon = s.lon; } });
    api.keeps(function () { return U; }, function (v) { U = v; });
    var Mlast = null;
    var hand = api.grab(cv, [{ color: C.you, off: function () { return V.is3d; },
      at: function () { if (!Mlast || Mlast.is3d) return null; return [Mlast.X(U.lon), Mlast.Y(U.lat)]; },
      set: function (x, y) { var M = Mlast; if (!M || M.is3d) return; U.lon = H.step(K.clamp((x - M.x) / M.w * 360 - 180, -179.5, 179.5), 0.5, -180, 180); U.lat = H.step(K.clamp(90 - (y - M.y) / M.h * 180, -80, 80), 0.5, -80, 80); } }],
      { hint: 'גררו את המקלט על המפה' });
    function sky(keys, t) {
      var all = [];
      keys.forEach(function (key) {
        H.constellation(key, t).forEach(function (s) { s.key = key; s.lk = H.look(U.lat, U.lon, H.ecef(s.lat, s.lon, s.r)); all.push(s); });
      });
      return all;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, t = tm.value * 3600;
      var keys = sys.value === 'all' ? KEYS : [sys.value];
      ctx.clearRect(0, 0, w, h);
      var mw, mh, mx, my, scx, scy, sR;
      if (nar) { mw = w - 8; mh = mw / 2; mx = 4; my = 4; sR = Math.min(w * 0.3, (h - mh - 50) / 2); scx = w * 0.36; scy = mh + 26 + sR; }
      else { mw = Math.min(w * 0.64, (h - 10) * 2); mh = mw / 2; mx = 4; my = Math.max((h - mh) / 2, Math.min(h - mh - 4, 36 * cv.z)); var rw = w - mw - 8; sR = Math.min(rw / 2 - 26, (h - 110) / 2); scx = mw + 8 + rw / 2; scy = h - 46 - sR; }
      var M = V.map(K, ctx, mx, my, mw, mh, C, { dim: true }, { lat0: K.clamp(U.lat, -60, 60), lon0: U.lon });
      Mlast = M;
      var all = sky(keys, t);
      M.cap(U.lat, U.lon, capDeg(H.SYS.gps.h, MASK) * D2R, C.you + '0c', C.you + '66', 1.2, [5, 4]);
      all.forEach(function (s) {
        var up = s.lk.el > MASK;
        M.sat(s.lat, s.lon, H.SYS[s.key].h, function (x, y, behind) { if (behind) return; K.dot(ctx, x, y, up ? 3.6 : 2.2, up ? col[s.key] : col[s.key] + '55'); });
      });
      var up = M.xy(U.lat, U.lon); if (up.vis) H.phone(ctx, up.x, up.y, C, nar ? 0.7 : 0.8);
      if (M.end) M.end();
      if (!V.is3d) hand.paint(ctx);
      /* the sky above the receiver */
      var P = H.sky(ctx, scx, scy, sR, C);
      K.ring(ctx, scx, scy, sR * (90 - MASK) / 90, C.muted, 1, [2, 3]);
      var vis = all.filter(function (s) { return s.lk.el > MASK; });
      vis.forEach(function (s) { var p = P.P(s.lk.az, s.lk.el); K.dot(ctx, p[0], p[1], nar ? 4 : 4.5, col[s.key]); });
      var rows = KEYS.map(function (k) { return [col[k], H.SYS[k].he, keys.indexOf(k) >= 0 ? C.text : C.muted]; });
      if (nar) K.legend(ctx, rows, w - 10, scy - 30, C);
      else { K.legend(ctx, rows.slice(0, 2), w - 8, 14, C); K.legend(ctx, rows.slice(2), w - 100, 14, C); }
      /* counts and DOP */
      var cnt = {}; KEYS.forEach(function (k) { cnt[k] = 0; }); vis.forEach(function (s) { cnt[s.key]++; });
      var D = H.dop(vis.map(function (s) { return s.lk; }));
      var gv = sky(['gps'], t).filter(function (s) { return s.lk.el > MASK; }), Dg = H.dop(gv.map(function (s) { return s.lk; }));
      var tags = { gps: 'a', glo: 'b', gal: 'c', bds: 'd' };
      var list = keys.map(function (k) { return '<span class=\'c-' + tags[k] + '\'>' + H.SYS[k].he + '</span> <b>' + cnt[k] + '</b>'; }).join(', ');
      var pd = D ? '<b>' + fmt(D.p, 1) + '</b>' : 'אין פתרון';
      out.set('מעל 10° בשמיים של המקלט: ' + list + (keys.length > 1 ? '. סך הכל <b>' + vis.length + '</b> לוויינים' : '') + '. PDOP ' + pd +
        (keys.length > 1 && Dg ? ' (מ-GPS לבדה: <b>' + fmt(Dg.p, 1) + '</b>). יותר לוויינים בכיוונים חדשים: DOP קטן יותר, ופחות חשש שבניין יסתיר את רובם.' : '.'));
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Differential correction: a station and a receiver under the same sky; the station sends the error it measured. */
  Campus.gloss('g-diff', function (host, api) {
    var C = api.colors, cv = api.canvas(0.45), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, gy = h * 0.8, sx = w * 0.26, rx = w * 0.7, satx = w * 0.5, saty = h * 0.12, u = (t % 2.4) / 1.6;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = C.d + '22'; ctx.fillRect(0, h * 0.34, w, h * 0.16); ctx.restore();
      K.text(ctx, 'יונוספרה', w - 8, h * 0.42, C.d, K.SMALL, 'right', true);
      K.line(ctx, satx, saty, sx, gy - 10, C.a + '99', 1.5, [4, 4]); K.line(ctx, satx, saty, rx, gy - 10, C.a + '99', 1.5, [4, 4]);
      K.line(ctx, 0, gy + 8, w, gy + 8, C.muted, 1.2);
      if (u <= 1) H.packet(ctx, sx + (rx - sx) * Math.max(0, u - 0.15), gy - 4, sx + (rx - sx) * u, gy - 4, 2, 4, C.c, 2);
      H.gsat(ctx, satx, saty, C.a, 0.8); H.mast(ctx, sx, gy - 2, C.c, 0.9); H.phone(ctx, rx, gy - 2, C, 0.85);
      K.text(ctx, 'תחנת ייחוס', sx, gy + 20, C.c, K.SMALL, 'center', true); K.text(ctx, 'מקלט', rx, gy + 20, C.you, K.SMALL, 'center', true);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
  /* Carrier phase: the code band shrinks, and the ticks of the wave inside it are counted down to one. */
  Campus.gloss('g-carrier', function (host, api) {
    var C = api.colors, cv = api.canvas(0.45), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, x0 = 12, x1 = w - 12, XR = 1.2, k, x;
      var ph = (t % 6) / 6, s = 1.0 - 0.92 * Math.min(1, ph * 1.4), e = 0.3 * s;
      function X(v) { return x0 + (v + XR) / (2 * XR) * (x1 - x0); }
      ctx.clearRect(0, 0, w, h);
      var y = h * 0.4, ya = h * 0.68, amp = h * 0.1, pts = [], px;
      ctx.save(); ctx.fillStyle = C.b + '22'; ctx.fillRect(X(e - s), y - amp - 8, X(e + s) - X(e - s), ya - y + amp + 16); ctx.restore();
      for (px = x0; px <= x1; px += 1.5) pts.push([px, y - amp * Math.cos(TAU * ((px - x0) / (x1 - x0) * 2 * XR - XR) / L1)]);
      H.curve(ctx, pts, C.a + 'aa', 1.6);
      K.line(ctx, x0, ya, x1, ya, C.muted, 1.2);
      var n = 0;
      for (k = Math.ceil(-XR / L1); k * L1 <= XR; k++) { x = X(k * L1); var inb = Math.abs(k * L1 - e) <= s; if (inb) n++; K.dot(ctx, x, ya, inb ? 4 : 2, inb ? C.a : 'rgba(255,255,255,0.25)'); }
      K.text(ctx, n === 1 ? 'מועמד אחד: הסנטימטרים ידועים' : n + ' מועמדים בתוך פס הקוד', w / 2, h * 0.88, n === 1 ? C.you : C.text, K.SMALL, 'center', true);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
})();
