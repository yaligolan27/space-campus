/* Chapter 5, topic 1: Earth's oblateness and the precession of the line of nodes. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH05, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var H_BELT = 420;            // km, altitude of the satellite in t1-belt (the space station's)
  var H_KICK = 800;            // km, altitude of the orbit integrated in t1-kick
  var K_KICK = 40;             // the oblateness is multiplied by this in t1-kick, so three revolutions show the drift
  var REVS = 3;                // revolutions integrated in t1-kick
  var SATS = [                 // real satellites marked on the graph of t1-rate: name, altitude km, inclination deg
    ['תחנת החלל', 420, 51.6], ['Sentinel-2', 786, 98.6], ['GPS', 20200, 55]];

  function parallel(lat) { var p = [], lo; for (lo = -180; lo <= 180; lo += 5) p.push([lat, lo]); return p; }
  /* Earth as seen from a frame that does not rotate: the house-style disc, a belt on the equator, and no coastlines. */
  function sky(ctx, cx, cy, R, C, lat0, lon0, belt) {
    K.earthDisc(ctx, cx, cy, R, C, { lat0: lat0, lon0: lon0 });
    var G = K.globe(ctx, cx, cy, R, C, { lat0: lat0, lon0: lon0 }, { bare: true });
    if (belt) G.band(-6, 6, C.b + '55');
    G.path(parallel(0), belt ? C.b : 'rgba(255,255,255,0.4)', 1.5);
    return G;
  }

  /* =====================================================================================
     1. The belt model: where the pull of gravity points, at each latitude.
     ===================================================================================== */
  Campus.sim('t1-belt', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.98 : 0.56);
    var lat = api.slider({ label: 'קו רוחב', min: -90, max: 90, step: 1, value: 40, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('מבט מהצד, לא בקנה מידה. החגורה מוגזמת, והחץ הכתום מוגדל פי 700 ביחס לחץ הכחול. המספרים מחושבים לגובה 420 ק"מ.');
    api.onState(function (s) { if (s.lat != null) lat.set(s.lat); });
    function geo() { var w = cv.w, h = cv.h, R = Math.min(w * 0.2, h * 0.3), ro = R * 1.5; return { R: R, ro: ro, cx: w / 2, cy: w < 480 ? h - ro - 16 : h / 2 }; }
    /* The satellite is a handle: dragging it round the side view sets the latitude (the right half only, as the slider). */
    var hand = api.grab(cv, [{ at: function () { var g = geo(), la = lat.value * D2R; return [g.cx + g.ro * Math.cos(la), g.cy - g.ro * Math.sin(la)]; },
      set: function (x, y) { var g = geo(); lat.set(H.step(Math.atan2(g.cy - y, Math.max(0, x - g.cx)) * R2D, 1, -90, 90)); } }], { hint: 'גררו את הלוויין צפונה או דרומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = geo(), R = g.R, ro = g.ro, cx = g.cx, cy = g.cy, la = lat.value * D2R;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, cx - ro - 46, cy, cx + ro + 46, cy, C.muted + '88', 1, [4, 5]);
      K.earthDisc(ctx, cx, cy, R, C, { lat0: 7, lon0: 30 });
      ctx.save(); ctx.fillStyle = C.b + '66'; ctx.strokeStyle = C.b; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(cx, cy, R * 1.09, R * 0.13, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
      K.ring(ctx, cx, cy, ro, C.muted + '55', 1, [2, 5]);
      K.text(ctx, 'מישור המשווה', cx - ro - 44, cy + 12, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'צפון', cx, cy - R - 12, C.muted, K.SMALL, 'center', true);
      var sx = cx + ro * Math.cos(la), sy = cy - ro * Math.sin(la), L = Math.min(78, ro * 0.62);
      var ux = -Math.cos(la), uy = Math.sin(la);                           // screen direction toward the centre
      var tx = -Math.sin(la), ty = -Math.cos(la);                          // screen direction of growing latitude
      var side = -2 * Math.sin(la) * Math.cos(la);                         // sideways pull along the meridian, as a share of its largest value
      var ax = sx + ux * L, ay = sy + uy * L, bx = sx + tx * side * L, by = sy + ty * side * L;
      K.arrow(ctx, sx, sy, ax, ay, C.a, 3.5);
      if (Math.abs(side) > 0.03) {
        K.arrow(ctx, sx, sy, bx, by, C.b, 3.5);
        K.line(ctx, ax, ay, ax + (bx - sx), ay + (by - sy), C.muted + '77', 1, [3, 4]); K.line(ctx, bx, by, ax + (bx - sx), ay + (by - sy), C.muted + '77', 1, [3, 4]);
        K.arrow(ctx, sx, sy, ax + (bx - sx), ay + (by - sy), C.you, 2, [5, 4]);
      }
      K.sat(ctx, sx, sy, C);
      K.legend(ctx, [[C.a, 'משיכה אל המרכז'], [C.b, 'המשיכה הצידית של החגורה'], [C.you, 'הכבידה בפועל']], w - 10, 16, C);
      hand.paint(ctx);
      var p = H.bulgePull(K.RE + H_BELT, lat.value), ang = Math.atan(p.side / p.centre) * R2D;
      if (Math.abs(p.side) < 2e-4) out.set('בקו רוחב <b>' + fmt(Math.abs(lat.value)) + '°</b> ' + (Math.abs(lat.value) < 45 ? 'הלוויין נמצא במישור המשווה' : 'הלוויין נמצא מעל הקוטב') + ': החגורה מושכת אותו בדיוק לכיוון מרכז כדור הארץ, ואין משיכה צידית.');
      else out.set('בקו רוחב <b>' + fmt(Math.abs(lat.value)) + '° ' + (lat.value > 0 ? 'צפון' : 'דרום') + '</b> החגורה מושכת את הלוויין גם הצידה, ' + (lat.value > 0 ? 'דרומה' : 'צפונה') + ', אל מישור המשווה: <b>' + fmt(Math.abs(p.side) * 1000, 1) + ' מ"מ/ש²</b>, לעומת <b>' + fmt(p.centre, 2) + ' מ/ש²</b> אל המרכז. זה אחד חלקי <b>' + fmt(p.centre / Math.abs(p.side), 0) + '</b>, והכבידה סוטה מכיוון המרכז ב-<b>' + fmt(Math.abs(ang), 2) + '°</b> בלבד.');
    });
  });

  /* =====================================================================================
     2. Why the plane turns instead of tipping over: three revolutions around an Earth whose
        oblateness is exaggerated 40 times, integrated numerically.
     ===================================================================================== */
  Campus.sim('t1-kick', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.02 : 0.62), r0 = K.RE + H_KICK, T0 = K.period(r0), clock = 0, cache = null;
    var inc = api.slider({ label: 'נטייה', min: 10, max: 170, step: 0.1, value: 51.6, unit: '°', digits: 1 });
    var out = api.readout();
    api.note('הפחיסות מוגזמת פי 40, כדי שהנדידה תיראה כבר בשלוש הקפות. המסלול מחושב צעד אחרי צעד מהכוחות, בגובה 800 ק"מ. הקו המקווקו: המסלול סביב כדור מושלם. הנקודה הלבנה: תחילת המסלול. הנקודות הוורודות: החציות שאחריה, לפי הסדר.');
    api.onState(function (s) { if (s.inc != null) inc.set(s.inc); });
    function compute() {
      if (cache && cache.inc === inc.value) return cache;
      var S = H.integrate(H.nodeState(r0, K.vcirc(r0), inc.value), T0 * (REVS + 0.08), 620, K_KICK), pts = [], nodes = [0], k, a, b, f, lon;
      for (k = 0; k < S.length; k++) {
        a = S[k]; var r = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]);
        pts.push([Math.asin(a[2] / r) * R2D, Math.atan2(a[1], a[0]) * R2D, r / K.RE]);
        if (k && S[k - 1][2] < 0 && a[2] >= 0) {                              // an ascending equator crossing: interpolate its longitude
          b = S[k - 1]; f = -b[2] / (a[2] - b[2]);
          lon = Math.atan2(b[1] + (a[1] - b[1]) * f, b[0] + (a[0] - b[0]) * f) * R2D; nodes.push(lon);
        }
      }
      var e = S[S.length - 1], hx = e[1] * e[5] - e[2] * e[4], hy = e[2] * e[3] - e[0] * e[5], hz = e[0] * e[4] - e[1] * e[3];
      cache = { inc: inc.value, pts: pts, nodes: nodes, shift: nodes.length > 1 ? K.wrap(nodes[nodes.length - 1] - nodes[0]) / (nodes.length - 1) : 0,
        incEnd: Math.acos(hz / Math.sqrt(hx * hx + hy * hy + hz * hz)) * R2D };
      return cache;
    }
    /* The northernmost point of the orbit is a handle: dragging it over the globe tilts the orbit (api.nearest finds the inclination
       whose top point lands under the pointer, on the globe of the last frame). */
    var lastG = null, RHO = r0 / K.RE;
    function top(G, d) { return G.P(90 - Math.abs(90 - d), d <= 90 ? 90 : -90, RHO); }
    var hand = api.grab(cv, [{ at: function () { if (!lastG) return null; var p = top(lastG, inc.value); return p.hid ? null : [p.x, p.y]; },
      set: function (x, y) { if (lastG) inc.set(H.step(api.nearest(function (d) { return top(lastG, d); }, 10, 170, 160, x, y), 0.1, 10, 170)); } }],
      { hint: 'גררו את המסלול כדי לשנות את הנטייה' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, R = Math.min(w * 0.27, h * 0.36), Q = compute(), rho = RHO, cx = w / 2, cy = nar ? h - R * rho - 12 : h / 2 + 4, k, p;
      ctx.clearRect(0, 0, w, h);
      var G = lastG = sky(ctx, cx, cy, R, C, 24, -8, true);
      G.path(K.ring3(inc.value, 0, 120), C.muted, 1.2, { rho: rho, back: C.muted + '55', dash: [4, 5] });
      G.path(Q.pts, C.you, 2, { vary: true, back: C.you + '44' });
      /* crossings that are close to one another have only their numbers, and when all of them are in one place they have one name */
      var N = Q.nodes.map(function (lon) { return G.P(0, lon, rho); }), gap = N.length > 2 && !N[0].hid && !N[2].hid ? Math.abs(N[2].x - N[0].x) : 99, num = nar || gap < 62;
      for (k = 0; k < N.length; k++) {
        p = N[k];
        if (p.hid) continue;
        K.dot(ctx, p.x, p.y, 5, k ? C.d : C.text);
        if (gap < 14) { if (!k) K.tag(ctx, 'כל החציות כאן', p.x, p.y + 19, C.d, K.SMALL, 'center', true); }
        else K.tag(ctx, num ? String(k) : k ? 'חצייה ' + k : 'התחלה', p.x, p.y + (k % 2 ? 19 : -19), k ? C.d : C.text, num ? K.NUMS : K.SMALL, 'center', !num);
      }
      var n = Math.floor((clock * 0.11) % 1 * (Q.pts.length - 1)), s = Q.pts[n]; p = G.P(s[0], s[1], s[2]);
      if (!p.hid) K.sat(ctx, p.x, p.y, C);
      K.legend(ctx, [[C.you, 'המסלול בפועל'], [C.d, 'חציית קו המשווה, צפונה'], [C.b, 'החגורה']], w - 10, 16, C);
      hand.paint(ctx);
      var real = K.nodeRate(K.RE_EQ + H_KICK, 0, inc.value), perRev = real * K.period(K.RE_EQ + H_KICK) / 86400, dir = Q.shift < 0 ? 'מערבה' : 'מזרחה';
      if (Math.abs(Q.shift) < 0.25) out.set('בנטייה של <b>' + fmt(inc.value, 1) + '°</b> הלוויין חוצה את קו המשווה בכל הקפה באותה נקודה: המישור <b>לא מסתובב</b>. במסלול קוטבי החגורה מושכת את הלוויין באותה מידה משני צדי המישור.');
      else out.set('בנטייה של <b>' + fmt(inc.value, 1) + '°</b> כל חצייה של קו המשווה נופלת <b>' + fmt(Math.abs(Q.shift), 1) + '° ' + dir + '</b> מקודמתה: המישור מסתובב ' + dir + '. הנטייה בסוף ההקפה השלישית: <b>' + fmt(Q.incEnd, 1) + '°</b>, כמעט בלי שינוי. במציאות, בלי ההגזמה: <b>' + fmt(Math.abs(perRev), 2) + '°</b> בהקפה, שהם <b>' + fmt(Math.abs(real), 2) + '° ביום</b>.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { clock += dt; draw(); });
  });

  /* =====================================================================================
     3. How fast: the book's formula, against altitude, for the chosen inclination.
     ===================================================================================== */
  Campus.sim('t1-rate', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.78 : 0.54), YM = 9.5;                 // deg/day, half-range of the vertical axis
    var alt = K.altSlider(api, { min: 200, max: 40000, value: 420, label: 'גובה' });
    var inc = api.slider({ label: 'נטייה', min: 0, max: 180, step: 0.1, value: 51.6, unit: '°', digits: 1 });
    var out = api.readout();
    api.note('מסלול מעגלי. הקצב מחושב מנוסחת הספר, עם a שווה לרדיוס המשווה (6,378 ק"מ) ועוד הגובה. ציר הגובה לוגריתמי.');
    api.onState(function (s) { if (s.h != null) alt.set(s.h); if (s.inc != null) inc.set(s.inc); });
    function box() { return { x0: 46, y0: 14, x1: cv.w - 14, y1: cv.h - 40, xmin: 200, xmax: 40000, xlog: true, ymin: -YM, ymax: YM }; }
    /* Two handles: the gold point slides along the curve (altitude, snapping to the three real satellites), and a point on the
       orange curve, low down where the curve swings widely, lifts or lowers the whole curve (inclination). */
    var hc = 1200;
    function curveAlt() { return alt.h <= 600 ? 1200 : 300; }
    var hand = api.grab(cv, [
      { at: function () { var P = H.plot(box()); return [P.X(alt.h), P.Y(K.nodeRate(K.RE_EQ + alt.h, 0, inc.value))]; },
        set: function (x) {
          var P = H.plot(box()), v = H.tidyAlt(P.XI(x));
          SATS.forEach(function (q) { if (Math.abs(x - P.X(q[1])) < 6) v = q[1]; });
          alt.set(K.clamp(v, 200, 40000));
        } },
      { color: C.b, at: function () { var P = H.plot(box()); if (!hand || hand.held !== this) hc = curveAlt(); return [P.X(hc), P.Y(K.nodeRate(K.RE_EQ + hc, 0, inc.value))]; },
        set: function (x, y) {
          var P = H.plot(box()), c = P.YI(y) / K.nodeRate(K.RE_EQ + hc, 0, 0);
          inc.set(Math.abs(y - P.Y(0)) < 4 ? 90 : H.step(Math.acos(K.clamp(c, -1, 1)) * R2D, 0.1, 0, 180));
        } }
    ], { hint: 'גררו את הנקודה, או את העקומה למעלה ולמטה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = box(), P = H.plot(o), v, k, pts, x;
      ctx.clearRect(0, 0, w, h);
      H.frame(ctx, o, C);
      for (v = -8; v <= 8; v += 4) { K.line(ctx, o.x0, P.Y(v), o.x1, P.Y(v), v ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.32)', 1); K.text(ctx, (v > 0 ? '+' : '') + v + '°', o.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right'); }
      [200, 500, 1000, 2000, 5000, 10000, 20000, 40000].forEach(function (q) {
        K.line(ctx, P.X(q), o.y1, P.X(q), o.y1 + 4, C.muted, 1);
        if (q === 40000) K.text(ctx, fmt(q), o.x1 + 10, o.y1 + 14, C.muted, K.NUMS, 'right');
        else if (w > 480 || q === 200 || q === 1000 || q === 10000) K.text(ctx, fmt(q), P.X(q), o.y1 + 14, C.muted, K.NUMS);
      });
      K.text(ctx, 'גובה המסלול, ק"מ', (o.x0 + o.x1) / 2, o.y1 + 31, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'מזרחה, מעלות ביום', o.x1 - 8, o.y0 + 13, C.muted, K.SMALL, 'right', true);
      K.text(ctx, 'מערבה, מעלות ביום', o.x1 - 8, o.y1 - 12, C.muted, K.SMALL, 'right', true);
      function curve(i, color, lw, dash) {
        pts = [];
        for (k = 0; k <= 80; k++) { x = 200 * Math.pow(200, k / 80); pts.push([P.X(x), P.Y(K.nodeRate(K.RE_EQ + x, 0, i))]); }
        H.curve(ctx, pts, color, lw, dash);
      }
      curve(0, C.muted + '88', 1.2, [3, 4]); curve(180, C.muted + '88', 1.2, [3, 4]);
      K.text(ctx, '0°', P.X(215), P.Y(-7.4), C.muted, K.NUMS, 'left'); K.text(ctx, '180°', P.X(215), P.Y(7.4), C.muted, K.NUMS, 'left');
      curve(inc.value, C.b, 2.5);
      SATS.forEach(function (s, n) {
        var sx = P.X(s[1]), sy = P.Y(K.nodeRate(K.RE_EQ + s[1], 0, s[2]));
        K.ring(ctx, sx, sy, 5, C.c, 2);
        K.tag(ctx, s[0], sx + (n === 2 ? 0 : 8), sy + (n === 0 ? 0 : n === 1 ? -17 : -17), C.c, K.SMALL, n === 2 ? 'center' : 'left', n === 0);
      });
      var a = K.RE_EQ + alt.h, rate = K.nodeRate(a, 0, inc.value);
      K.line(ctx, P.X(alt.h), o.y0, P.X(alt.h), o.y1, C.text + '55', 1, [2, 4]);
      K.dot(ctx, P.X(alt.h), P.Y(rate), 6, C.you); K.ring(ctx, P.X(alt.h), P.Y(rate), 6, C.text, 1.5);
      hand.paint(ctx);
      var abs = Math.abs(rate), per = abs > 1e-9 ? 360 / abs : Infinity;
      out.set('בגובה <b>' + fmt(alt.h) + ' ק"מ</b> ובנטייה של <b>' + fmt(inc.value, 1) + '°</b> ' +
        (abs < 0.0005 ? 'מישור המסלול <b>לא מסתובב</b>.' : 'מישור המסלול מסתובב <b>' + fmt(abs, abs < 0.1 ? 3 : 2) + '° ביום ' + (rate > 0 ? 'מזרחה' : 'מערבה') + '</b>: סיבוב שלם ב-<b>' + (per < 800 ? fmt(per, 0) + ' ימים' : fmt(per / 365.25, 1) + ' שנים') + '</b>.' +
          (abs > 0.1 ? '' : ' בגובה כזה הפחיסות כמעט לא מורגשת.')));
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Oblateness: the real ellipse is indistinguishable from a circle, so the flattening is multiplied by a slider. */
  Campus.gloss('g-oblate', function (host, api) {
    var C = api.colors, cv = api.canvas(0.86);
    var ex = api.slider({ label: 'הגזמה', min: 1, max: 60, step: 1, value: 30, digits: 0, format: function (v) { return 'פי ' + v; } });
    var FL = (K.RE_EQ - H.RE_POL) / K.RE_EQ;
    function geo() { var w = cv.w, h = cv.h, top = 46, R = Math.min(w * 0.42, (h - top - 8) / 2); return { R: R, cx: w / 2, cy: top + (h - top) / 2 }; }
    /* The north pole is a handle: pulling it down flattens the Earth more (the exaggeration slider follows). */
    var hand = api.grab(cv, [{ color: C.c, at: function () { var g = geo(); return [g.cx, g.cy - g.R * (1 - FL * ex.value)]; },
      set: function (x, y) { var g = geo(); ex.set(H.step((1 - (g.cy - y) / g.R) / FL, 1, 1, 60)); } }], { hint: 'גררו את הקוטב' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = geo(), R = g.R, cx = g.cx, cy = g.cy, f = FL * ex.value;
      ctx.clearRect(0, 0, w, h);
      K.legend(ctx, [[C.b, 'רדיוס המשווה: 6,378 ק"מ'], [C.c, 'רדיוס הקוטב: 6,357 ק"מ']], w - 4, 10, C);
      K.ring(ctx, cx, cy, R, C.muted + '99', 1, [3, 4]);
      ctx.save(); ctx.fillStyle = C.a + '55'; ctx.strokeStyle = C.a; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(cx, cy, R, R * (1 - f), 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
      K.line(ctx, cx, cy, cx + R, cy, C.b, 2.5); K.line(ctx, cx, cy, cx, cy - R * (1 - f), C.c, 2.5);
      K.dot(ctx, cx, cy, 2.5, C.text);
      hand.paint(ctx);
    });
  });
  /* Precession of the line of nodes: the ring keeps its tilt and turns around Earth's axis. */
  Campus.gloss('g-nodes', function (host, api) {
    var C = api.colors, cv = api.canvas(0.66), t = 0;
    var inc = api.slider({ label: 'נטייה', min: 20, max: 160, step: 1, value: 52, unit: '°', digits: 0 });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.27, rho = 1.35;
      var node = -Math.cos(inc.value * D2R) * 34 * t, G, a, b;
      ctx.clearRect(0, 0, w, h);
      G = sky(ctx, cx, cy, R, C, 26, 0, false);
      a = G.P(0, node, rho); b = G.P(0, node + 180, rho);
      K.line(ctx, a.x, a.y, b.x, b.y, C.d, 2, [5, 4]);
      G.path(K.ring3(inc.value, node, 90), C.b, 2.5, { rho: rho, back: C.b + '55' });
      K.dot(ctx, a.hid ? b.x : a.x, a.hid ? b.y : a.y, 4.5, C.d);
      K.text(ctx, 'קו הצמתים', cx, cy + R * rho + 16, C.d, K.SMALL, 'center', true);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
})();
