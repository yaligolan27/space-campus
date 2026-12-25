/* Chapter 13, topic 6: mission planning and the mission chain. Imaging opportunities, a plan for one pass, the chain from request to product.
   Uses 00-shared.js (window.CH13). */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH13, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D;
  /* Sentinel-2's track repeats after 143 orbits in 10 days [f1, f2]. Its nodal period is a little longer than the Kepler period
     of the model orbit (J2), so argpRate slows the motion along the orbit to that rate; without it the model track nearly
     repeats every 3 days and drifts, and some targets get no pass at all in a month. */
  var ALT = H.S2.h, A = K.RE + ALT, ALONG = 143 * 360 / (10 * 86400);   // deg/s along the orbit for the 10-day repeat
  var ORB = { a: A, inc: H.S2.inc, node: -40, nodeRate: K.SUN_RATE / 86400, argpRate: ALONG - Math.sqrt(K.MU / (A * A * A)) * R2D };
  var HALF_SWATH = 145;                 // km, half of Sentinel-2's 290 km swath [f1]
  var DAYS = 30, STEP = 10, NS = DAYS * 86400 / STEP;
  /* 30 days of the satellite: unit vectors of the ground point, and whether the pass is descending (the daylight side at 10:30) */
  var TR = null;
  function track() {
    if (TR) return TR;
    TR = { x: new Float32Array(NS + 1), y: new Float32Array(NS + 1), z: new Float32Array(NS + 1), lat: new Float32Array(NS + 1), lon: new Float32Array(NS + 1), desc: new Uint8Array(NS + 1) };
    var k, p, prev = null;
    for (k = 0; k <= NS; k++) {
      p = K.sub(ORB, k * STEP);
      var la = p[0] * D2R, lo = p[1] * D2R;
      TR.x[k] = Math.cos(la) * Math.cos(lo); TR.y[k] = Math.cos(la) * Math.sin(lo); TR.z[k] = Math.sin(la); TR.lat[k] = p[0]; TR.lon[k] = p[1];
      if (prev !== null) TR.desc[k] = p[0] < prev ? 1 : 0;
      prev = p[0];
    }
    TR.desc[0] = TR.desc[1];
    return TR;
  }
  /* The ground reach of a look at off-nadir angle eta (deg), as an Earth central angle (rad), plus half the swath. */
  function reach(eta) { var r = (K.RE + ALT) / K.RE, e = eta * D2R; return Math.asin(Math.min(1, r * Math.sin(e))) - e + HALF_SWATH / K.RE; }
  /* For each day: the closest daylight pass to the target (central angle, rad) and the sample where it happens. */
  function days(lat, lon) {
    var T = track(), tx = Math.cos(lat * D2R) * Math.cos(lon * D2R), ty = Math.cos(lat * D2R) * Math.sin(lon * D2R), tz = Math.sin(lat * D2R), out = [], d, k, per = 86400 / STEP;
    for (d = 0; d < DAYS; d++) {
      var best = -2, bk = -1;
      for (k = d * per; k < (d + 1) * per; k++) { if (!T.desc[k]) continue; var c = T.x[k] * tx + T.y[k] * ty + T.z[k] * tz; if (c > best) { best = c; bk = k; } }
      out.push({ ang: Math.acos(Math.min(1, best)), k: bk });
    }
    return out;
  }
  function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }   // a fixed pseudo-random number per day

  /* =====================================================================================
     1. Imaging opportunities: when does the satellite pass close enough, in daylight, without clouds?
     ===================================================================================== */
  Campus.sim('t6-opportunity', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.08 : 0.68);
    var la = api.slider({ label: 'קו רוחב של המטרה', min: -70, max: 70, step: 1, value: 45, unit: '°', digits: 0 });
    var lo = api.slider({ label: 'קו אורך של המטרה', min: -180, max: 180, step: 1, value: 11, unit: '°', digits: 0 });
    var et = api.slider({ label: 'זווית הטיה מרבית', min: 0, max: 45, step: 1, value: 0, unit: '°', digits: 0 });
    var cl = api.slider({ label: 'סיכוי לעננים', min: 0, max: 90, step: 5, value: 50, unit: '%', digits: 0 });
    var out = api.readout();
    api.note('לוויין אחד במסלול של Sentinel-2, 786 ק"מ, ורוחב רצועה של 290 ק"מ. 0° הוא צילום אנכי בלבד, כמו Sentinel-2; לוויין זריז יכול להטות את עצמו הצידה. רק המעברים מצפון לדרום, בצד המואר של כדור הארץ, נספרים. העננים מוגרלים לכל יום לפי הסיכוי, להמחשה.');
    api.onState(function (s) { if (s.lat != null) la.set(s.lat); if (s.lon != null) lo.set(s.lon); if (s.eta != null) et.set(s.eta); if (s.cloud != null) cl.set(s.cloud); });
    var V = window.ApolloView.add(api, cv, { lat0: 35, lon0: 10 });
    var cache = { key: '', d: null };
    function D() { var key = la.value + ',' + lo.value; if (cache.key !== key) { cache.key = key; cache.d = days(la.value, lo.value); } return cache.d; }
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 520, top = nar ? 38 : 8, calH = nar ? 90 : 60, head = nar ? 52 : 34;
      var mw = Math.min(w - 16, (h - top - calH - head - (nar ? 10 : 40)) * 2), mh = mw / 2;
      return { mx: (w - mw) / 2, my: top, mw: mw, mh: mh, cy: top + mh + head, cols: nar ? 10 : 15, nar: nar };
    }
    var hand = api.grab(cv, [{ r: 20, color: C.you, off: function () { return V.is3d; },
      at: function () { var L = lay(); return [L.mx + (lo.value + 180) / 360 * L.mw, L.my + (90 - la.value) / 180 * L.mh]; },
      set: function (x, y) { var L = lay(); lo.set(Math.round(K.clamp((x - L.mx) / L.mw * 360 - 180, -180, 180))); la.set(Math.round(K.clamp(90 - (y - L.my) / L.mh * 180, -70, 70))); } }],
      { hint: 'גררו את המטרה על המפה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), dd = D(), R = reach(et.value), T = track(), d, n = 0, clear = 0, per = 86400 / STEP;
      ctx.clearRect(0, 0, w, h);
      var M = V.map(K, ctx, L.mx, L.my, L.mw, L.mh, C, {}, { lat0: K.clamp(la.value, -50, 50), lon0: lo.value });
      M.cap(la.value, lo.value, R, C.you + '22', C.you, 1.4);
      for (d = 0; d < DAYS; d++) {
        if (dd[d].ang > R) continue;
        n++; var cloudy = rnd(d) * 100 < cl.value; if (!cloudy) clear++;
        var pts = [], k;
        for (k = dd[d].k - 60; k <= dd[d].k + 60; k += 3) if (k >= 0 && k <= NS) pts.push([T.lat[k], T.lon[k]]);
        M.track(pts, cloudy ? 'rgba(255,255,255,0.35)' : C.c, cloudy ? 1.2 : 2);
      }
      M.dot(la.value, lo.value, 5, C.you);
      if (M.end) M.end();
      /* the month: one box per day */
      var cols = L.cols, bw = Math.min(30, (w - 24) / cols - 4), bh = 24, x0 = w - 12, y0 = L.cy;
      for (d = 0; d < DAYS; d++) {
        var cx = x0 - (d % cols) * (bw + 4) - bw, cy = y0 + Math.floor(d / cols) * (bh + 6), ok = dd[d].ang <= R, cloudy2 = ok && rnd(d) * 100 < cl.value;
        H.box(ctx, cx, cy, bw, bh, ok ? (cloudy2 ? 'rgba(255,255,255,0.18)' : C.c + 'cc') : 'rgba(255,255,255,0.04)', C.line);
        K.text(ctx, String(d + 1), cx + bw / 2, cy + bh / 2, ok && !cloudy2 ? '#06110c' : C.muted, K.NUMS, 'center');
      }
      K.text(ctx, 'חודש אחד, יום אחר יום', w - 12, y0 - (L.nar ? 32 : 12), C.text, K.SMALL, 'right', true);
      H.legendRow(ctx, [[C.c + 'cc', 'אפשר לצלם'], ['rgba(255,255,255,0.3)', 'עובר, אבל מעונן'], ['rgba(255,255,255,0.1)', 'לא עובר']], L.nar ? w - 12 : w - 170, y0 - 12, C);
      if (!V.is3d) hand.paint(ctx);
      out.set('ב-30 יום: <b>' + n + '</b> הזדמנויות צילום' + (n ? ', בממוצע אחת ל-<b>' + String(Math.round(DAYS / n * 10) / 10) + '</b> ימים' : '') + ' · מהן <b class="c-c">' + clear + '</b> בלי עננים · טווח ההטיה מגיע עד <b>' + fmt(R * K.RE, 0) + ' ק"מ</b> מהעקבה');
    });
  });

  /* =====================================================================================
     2. One pass, nine requests: what fits, and who decides
     ===================================================================================== */
  var IMG = 8, WIN = 10, SETTLE = 3;      // s to image one target, s it may be early or late, s to settle after a turn (illustrations)
  var TGT0 = [[12, -20, 2], [20, 14, 3], [31, -4, 1], [41, 24, 3], [52, -24, 1], [61, 9, 2], [74, 21, 3], [84, -15, 2], [100, 4, 1]];
  function feasible(T, set, rate) {
    var s = set.slice().sort(function (a, b) { return T[a][0] - T[b][0]; }), t = 0, ang = 0, plan = [], i;
    for (i = 0; i < s.length; i++) {
      var q = T[s[i]], st = Math.max(t + Math.abs(q[1] - ang) / rate + SETTLE, q[0] - WIN);
      if (st > q[0] + WIN) return null;
      plan.push({ i: s[i], t0: st, t1: st + IMG, a: q[1], from: t, a0: ang });
      t = st + IMG; ang = q[1];
    }
    return plan;
  }
  function schedule(T, rate, policy) {
    var idx = T.map(function (q, i) { return i; }), chosen = [];
    idx.sort(policy === 'prio' ? function (a, b) { return T[a][2] - T[b][2] || T[a][0] - T[b][0]; } : function (a, b) { return T[a][0] - T[b][0]; });
    idx.forEach(function (i) { if (feasible(T, chosen.concat([i]), rate)) chosen.push(i); });
    return { set: chosen, plan: feasible(T, chosen, rate) || [] };
  }
  Campus.sim('t6-plan', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.0 : 0.5), T = TGT0.map(function (q) { return q.slice(); }), policy = 'prio';
    var rt = api.slider({ label: 'מהירות הסיבוב של הלוויין', min: 0.5, max: 5, step: 0.1, value: 1.5, unit: '° בשנייה', digits: 1 });
    var pc = api.choice({ label: 'סדר המילוי', value: 'prio', options: [{ value: 'prio', label: 'לפי עדיפות' }, { value: 'first', label: 'לפי הסדר ביעף' }], onChange: function (v) { policy = v; } });
    api.button('החזירו את המטרות', function () { T = TGT0.map(function (q) { return q.slice(); }); });
    var out = api.readout();
    api.note('יעף של שתי דקות מעל אזור אחד. כל מטרה צריכה 8 שניות צילום, ואפשר לצלם אותה עד 10 שניות לפני או אחרי הרגע שבו הלוויין עובר מולה. בין מטרה למטרה הלוויין מסתובב ומתייצב עוד 3 שניות. המספרים להמחשה; המתכנן ממלא את התכנית מטרה אחרי מטרה, לפי הסדר שנבחר.');
    api.onState(function (s) { if (s.rate != null) rt.set(s.rate); if (s.policy != null) pc.set(s.policy); if (s.reset) T = TGT0.map(function (q) { return q.slice(); }); });
    api.keeps(function () { return T; }, function (v) { T = v; });
    function lay() { var w = cv.w, h = cv.h, nar = w < 520; return { x: nar ? 40 : 56, y: 26, w: w - (nar ? 56 : 80), h: h - (nar ? 96 : 66), nar: nar }; }
    function X(L, t) { return L.x + t / 120 * L.w; }
    function Y(L, a) { return L.y + (30 - a) / 60 * L.h; }
    var hand = api.grab(cv, T.map(function (q, i) {
      return { r: 16, color: [C.d, C.b, C.muted][q[2] - 1], at: function () { var L = lay(); return [X(L, T[i][0]), Y(L, T[i][1])]; },
        set: function (x, y) { var L = lay(); T[i][0] = Math.round(K.clamp((x - L.x) / L.w * 120, 5, 115)); T[i][1] = Math.round(K.clamp(30 - (y - L.y) / L.h * 60, -28, 28)); } };
    }), { hint: 'גררו מטרות כדי ליצור או לפתור התנגשויות' });
    api.onDraw(function () {
      var ctx = cv.ctx, L = lay(), S = schedule(T, rt.value, policy), k;
      ctx.clearRect(0, 0, cv.w, cv.h);
      H.chart(ctx, L.x, L.y, L.w, L.h, C, { x0: 0, x1: 120, y0: -30, y1: 30, xt: [0, 30, 60, 90, 120], yt: [-30, 0, 30], fx: function (v) { return v + ''; }, fy: function (v) { return v + '°'; } });
      if (L.nar) K.text(ctx, 'זווית ההטיה', L.x + L.w, L.y - 12, C.muted, K.SMALL, 'right', true);
      else K.text(ctx, 'זווית ההטיה', L.x, L.y - 12, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'שניות מתחילת היעף', L.x + L.w / 2, L.y + L.h + 26, C.muted, K.SMALL, 'center', true);
      /* windows */
      T.forEach(function (q) { K.line(ctx, X(L, q[0] - WIN), Y(L, q[1]), X(L, q[0] + WIN), Y(L, q[1]), 'rgba(255,255,255,0.25)', 3); });
      /* the plan: turns (thin) and images (thick) */
      var px = X(L, 0), py = Y(L, 0);
      S.plan.forEach(function (p) {
        K.line(ctx, px, py, X(L, p.t0), Y(L, p.a), C.a, 1.6, [4, 3]);
        K.line(ctx, X(L, p.t0), Y(L, p.a), X(L, p.t1), Y(L, p.a), C.a, 5);
        px = X(L, p.t1); py = Y(L, p.a);
      });
      /* targets */
      var got = [0, 0, 0], all = [0, 0, 0];
      T.forEach(function (q, i) {
        var inn = S.set.indexOf(i) >= 0, col = [C.d, C.b, C.muted][q[2] - 1], r = [8, 6.5, 5][q[2] - 1];
        all[q[2] - 1]++; if (inn) got[q[2] - 1]++;
        if (inn) K.dot(ctx, X(L, q[0]), Y(L, q[1]), r, col);
        else { K.ring(ctx, X(L, q[0]), Y(L, q[1]), r, col, 2); K.line(ctx, X(L, q[0]) - r, Y(L, q[1]) - r, X(L, q[0]) + r, Y(L, q[1]) + r, col, 1.5); }
      });
      H.legendRow(ctx, [[C.d, 'עדיפות גבוהה'], [C.b, 'בינונית'], [C.muted, 'נמוכה']], L.x + L.w, L.nar ? L.y + L.h + 52 : L.y - 12, C);
      hand.paint(ctx);
      out.set('נכנסו לתכנית <b>' + S.set.length + '</b> מתוך <b>' + T.length + '</b> מטרות · עדיפות גבוהה: <b class="c-d">' + got[0] + ' מתוך ' + all[0] + '</b> · בינונית: <b>' + got[1] + ' מתוך ' + all[1] + '</b> · נמוכה: <b>' + got[2] + ' מתוך ' + all[2] + '</b>');
    });
  });

  /* =====================================================================================
     3. The chain from request to product, along three paths
     ===================================================================================== */
  /* Stage kinds and their colours are set inside the sim. Durations in hours; the sourced ones are marked [f20], the rest are illustrations. */
  Campus.sim('t6-chain', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.35), cur = 3;
    var KIND = { plan: [C.a, 'תכנון'], wait: ['rgba(255,255,255,0.16)', 'המתנה'], shot: [C.you, 'צילום'], down: [C.c, 'הורדה'], proc: [C.b, 'עיבוד'], give: [C.d, 'מסירה'] };
    var wt = api.slider({ label: 'המתנה ליעף מעל המטרה', min: 0, max: 72, step: 1, value: 20, unit: 'שעות', digits: 0 });
    var pl = api.toggle({ label: 'תחנה קוטבית ברשת', value: true });
    var out = api.readout();
    api.note('הזמנים טיפוסיים ולהמחשה, לא של משימה מסוימת. בתחנת קליטה ישירה: בקשה עד כ-45 דקות לפני החליפה, הנתונים יורדים תוך דקות ועיבוד בפחות מחצי שעה, כפי שמפעיל מסחרי אחד מפרסם. ההמתנה לחליפה מעל תחנה נלקחת מהפערים בין החליפות בנושא 5: עם תחנה קוטבית כ-45 דקות, בלעדיה כשלוש וחצי שעות.');
    api.onState(function (s) { if (s.wait != null) wt.set(s.wait); if (s.polar != null) pl.set(s.polar); if (s.t != null) cur = s.t; });
    api.keeps(function () { return cur; }, function (v) { cur = v; });
    function paths() {
      var st = pl.value ? 0.75 : 3.5, w = wt.value;
      return [
        { he: 'דרך המפעיל', s: [['בקשה ובדיקת היתכנות', 'plan', 1], ['שיבוץ בתכנית', 'plan', 1], ['המתנה לחליפת העלאה', 'wait', st], ['המתנה ליעף מעל המטרה', 'wait', w], ['צילום', 'shot', 0.05], ['אחסון עד חליפה מעל תחנה', 'wait', st], ['הורדה', 'down', 0.2], ['עיבוד', 'proc', 1.5], ['מסירה ללקוח', 'give', 0.3]] },
        { he: 'קליטה ישירה', s: [['בקשה, עד 45 דקות לפני החליפה', 'plan', 0.75], ['המתנה ליעף מעל אזור התחנה', 'wait', w], ['צילום והורדה ישירה', 'down', 0.1], ['עיבוד בתחנה', 'proc', 0.5], ['מסירה', 'give', 0.1]] },
        { he: 'מהארכיון', s: [['חיפוש בקטלוג והזמנה', 'plan', 0.5], ['הכנת המוצר', 'proc', 1], ['מסירה', 'give', 0.5]] }
      ];
    }
    function lay() { var w = cv.w, h = cv.h, nar = w < 520; return { x: 14, w: w - (nar ? 28 : 130), y: nar ? 60 : 34, rh: nar ? 62 : 50, nar: nar }; }
    function span(P) { var m = 0; P.forEach(function (p) { var s = 0; p.s.forEach(function (q) { s += q[2]; }); m = Math.max(m, s); }); return Math.max(6, Math.ceil(m / 6) * 6); }
    function X(L, t, top) { return L.x + t / top * L.w; }
    var hand = api.grab(cv, [{ r: 20, at: function () { var L = lay(), P = paths(), top = span(P); return [X(L, Math.min(cur, top), top), L.y + 3 * L.rh + 6]; },
      set: function (x) { var L = lay(), top = span(paths()); cur = Math.round(K.clamp((x - L.x) / L.w * top, 0, top) * 4) / 4; } }], { hint: 'גררו את סמן הזמן' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), P = paths(), top = span(P), now = Math.min(cur, top), lines = [];
      ctx.clearRect(0, 0, w, h);
      /* hour grid */
      var stepH = top <= 12 ? 2 : top <= 36 ? 6 : 12, k;
      for (k = 0; k <= top; k += stepH) { K.line(ctx, X(L, k, top), L.y - 6, X(L, k, top), L.y + 3 * L.rh - 6, 'rgba(255,255,255,0.07)', 1); K.text(ctx, String(k), X(L, k, top), L.y + 3 * L.rh + 2, C.muted, K.NUMS, 'center'); }
      K.text(ctx, 'שעות מהבקשה', X(L, top, top), L.y + 3 * L.rh + 20, C.muted, K.SMALL, 'right', true);
      P.forEach(function (p, r) {
        var y = L.y + r * L.rh + (L.nar ? 16 : 0), t = 0, longest = null, bh = L.nar ? 22 : 26;
        p.s.forEach(function (q) {
          var x0 = X(L, t, top), x1 = X(L, t + q[2], top);
          H.box(ctx, x0, y, Math.max(2, x1 - x0), bh, KIND[q[1]][0], null);
          if (!longest || q[2] > longest.d) longest = { d: q[2], x0: x0, x1: x1, he: q[0] };
          if (now >= t && now < t + q[2]) lines.push('<b>' + p.he + '</b>: ' + q[0]);
          t += q[2];
        });
        if (now >= t) lines.push('<b>' + p.he + '</b>: <span class="c-c">התמונה אצל הלקוח</span>');
        /* the longest link of the chain */
        ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 1.5; ctx.strokeRect(longest.x0 + 0.5, y + 0.5, Math.max(2, longest.x1 - longest.x0) - 1, bh - 1); ctx.restore();
        ctx.font = K.SMALL;
        if (longest.x1 - longest.x0 > ctx.measureText(longest.he).width + 30) K.text(ctx, longest.he, (longest.x0 + longest.x1) / 2, y + bh / 2, C.text, K.SMALL, 'center', true);
        if (L.nar) K.text(ctx, p.he + ': ' + fmt(t, 1) + ' שעות', w - 14, y - 9, C.text, K.SMALL, 'right', true);
        else { K.text(ctx, p.he, w - 10, y + 8, C.text, K.SMALL, 'right', true); K.text(ctx, fmt(t, 1) + ' שעות', w - 10, y + 22, C.muted, K.SMALL, 'right', true); }
      });
      K.line(ctx, X(L, now, top), L.y - 10, X(L, now, top), L.y + 3 * L.rh - 4, C.text, 1.4);
      var lg = Object.keys(KIND).map(function (k2) { return [KIND[k2][0], KIND[k2][1]]; });
      if (L.nar) { H.legendRow(ctx, lg.slice(0, 3), w - 10, 12, C); H.legendRow(ctx, lg.slice(3), w - 10, 32, C); }
      else H.legendRow(ctx, lg, w - 10, L.y - 20, C);
      hand.paint(ctx);
      out.set('אחרי <b>' + fmt(now, 1) + ' שעות</b>: ' + lines.join(' · '));
    });
  });

  /* =====================================================================================
     Glossary visual
     ===================================================================================== */
  /* The chain: request, plan, command, image, store, downlink, process (L0 to L2A), deliver. A dot runs along it. */
  Campus.gloss('g-chain', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), t = 0;
    var S = ['בקשה', 'תכנון', 'פקודה', 'צילום', 'הורדה', 'L0', 'L1C', 'L2A', 'מסירה'];
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, n = S.length, cols = 3, gx = Math.max(10, w * 0.05), gy = Math.max(12, h * 0.1), i, P = [];
      var bw = (w - 20 - (cols - 1) * gx) / cols, bh = (h - 24 - 2 * gy) / 3, cur = Math.floor(t * 0.8) % n;
      ctx.clearRect(0, 0, w, h);
      for (i = 0; i < n; i++) {
        var row = Math.floor(i / cols), c = row % 2 ? cols - 1 - (i % cols) : i % cols;   // a snake, from the top right
        P.push([w - 10 - (c + 1) * bw - c * gx, 12 + row * (bh + gy)]);
      }
      for (i = 1; i < n; i++) {
        var A = P[i - 1], B = P[i];
        if (A[1] === B[1]) { var lft = A[0] > B[0]; K.arrow(ctx, lft ? A[0] : A[0] + bw, A[1] + bh / 2, lft ? B[0] + bw : B[0], B[1] + bh / 2, 'rgba(255,255,255,0.45)', 1.5); }
        else K.arrow(ctx, A[0] + bw / 2, A[1] + bh, B[0] + bw / 2, B[1], 'rgba(255,255,255,0.45)', 1.5);
      }
      for (i = 0; i < n; i++) {
        var proc = i >= 5 && i <= 7, on = i === cur;
        H.box(ctx, P[i][0], P[i][1], bw, bh, C.panel, on ? C.you : proc ? C.b : C.line);
        if (on) { ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.strokeRect(P[i][0] + 1, P[i][1] + 1, bw - 2, bh - 2); ctx.restore(); }
        K.text(ctx, S[i], P[i][0] + bw / 2, P[i][1] + bh / 2, on ? C.you : proc ? C.b : C.text, K.SMALL, 'center', true);
      }
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
})();
