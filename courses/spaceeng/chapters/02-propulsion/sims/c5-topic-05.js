/* Topic 5 of this chapter with a real launcher: one, two and three stages that carry the same payload into orbit, the way up of a first stage, and an engine that tilts to hold the direction.
   The launcher is put together from rendered parts (c4-launcher.js), the fire is painted by c0-nozzle.js, the numbers come from 00-kit.js. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02, L = window.Lab, R = window.Real, N = window.Nozzle, V = window.Launcher, D2R = Math.PI / 180;

  /* ---- one, two or three stages: launch mass for every tonne of payload, and what happens on the way ---- */
  /* Payload share of one stage that gives dv with exhaust speed c, when its structure is eps of (structure + propellant). */
  function share(dv, c, eps) { var R = Math.exp(dv / c); return 1 / R - eps / (1 - eps) * (1 - 1 / R); }
  /* The stack of n equal stages. Returns null when it cannot reach, else { m0, stages: [{ prop, dry }] } per tonne of payload, bottom stage first. */
  function stack(n, dv, isp, eps) {
    var c = H.cOf(isp), x = share(dv / n, c, eps), k, top = 1, st = [];
    if (x <= 0) return null;
    for (k = 0; k < n; k++) { var m0 = top / x, R = Math.exp(dv / n / c), prop = m0 * (1 - 1 / R), dry = eps / (1 - eps) * prop; st.unshift({ prop: prop, dry: dry }); top = m0; }
    return { m0: top, stages: st };
  }
  var FULL = 120, TIME = 8, REST = 0.55;      // a heavier launcher is drawn at the full height; seconds of the flight; seconds between two stages
  Campus.sim('t5-stages', function (host, api) {
    var C = api.colors, cv = N.sheet(api, 1.02, 0.74, 0.54), t = 0, run = false, clock = 0;
    var sd = api.slider({ label: 'שינוי מהירות עד המסלול', min: 7000, max: 12000, step: 100, value: 9400, unit: 'מ\'/ש', digits: 0, onInput: stand });
    var si = api.slider({ label: 'דחף סגולי ממוצע', min: 250, max: 460, step: 5, value: 340, unit: 'שניות', digits: 0, onInput: stand });
    var ss = api.slider({ label: 'מבנה: מכלים ומנועים', min: 3, max: 15, step: 1, value: 8, unit: '% מכל שלב', digits: 0, onInput: stand });
    api.button('שיגור', function () { t = H.STILL ? TIME + 2 : 0.001; run = !H.STILL; api.redraw(); });
    var out = api.readout();
    api.note('גובה המכלים מראה כמה דלק (כתום) ומחמצן (כחול) צריך לכל טון של מטען. החרטום והמנועים לא בקנה מידה, ומשגר שלא מגיע למסלול מצויר בגובה המלא. כל השלבים כאן זהים בדחף הסגולי ובאחוז המבנה, וכל אחד נותן חלק שווה משינוי המהירות.');
    function stand() { t = 0; run = false; api.redraw(); }
    api.onState(function (s) { if (s.dv) sd.set(s.dv); if (s.isp) si.set(s.isp); if (s.s) ss.set(s.s); stand(); if (s.at) t = s.at; });
    api.loop(function (dt) { if (!run) return; if (!dt) return api.redraw(); clock += Math.min(dt, 0.05); if (clock < 0.03) return; t += clock; clock = 0; if (t > TIME + 1.5) run = false; api.redraw(); });

    /* The three launchers as they stand on the page: k = pixels in a metre of the body, every tank as high as its propellant is heavy */
    function plan() {
      var h = cv.h, k = K.clamp(h * 0.0245, 5.6, 11), y1 = h - 2.9 * k, base = y1 - V.BELLS * k, eps = ss.value / 100, c = H.cOf(si.value), px = 1e9;
      var L = [1, 2, 3].map(function (n) {
        var r = stack(n, sd.value, si.value, eps), sum = 0; if (r) r.stages.forEach(function (s) { sum += s.prop; });
        return { n: n, r: r, fits: r && r.m0 < FULL, sum: sum, room: base - 46 - (V.FOOT + (n - 1) * V.RING + V.NOSE) * k, each: r ? sd.value / n : c * Math.log(1 / eps), c: c, burn: (TIME - (n - 1) * REST) / n };
      });
      L.forEach(function (o) { if (o.fits) px = Math.min(px, o.room / Math.max(9, o.sum)); });
      L.forEach(function (o) { var g = o.r ? o.r.stages.map(function (s) { return s.prop; }) : [1, 0.24, 0.06].slice(0, o.n), q = 0; g.forEach(function (v) { q += v; }); o.tank = g.map(function (v) { return v * (o.fits ? px : o.room / q); }); });
      L.k = k; L.y1 = y1; L.base = base; return L;
    }
    /* t seconds after the launch: which stage burns, how much of it is gone, and the speed so far */
    function flight(o) { var a = o.burn + REST, j = Math.min(o.n - 1, Math.floor(t / a)), u = K.clamp((t - j * a) / o.burn, 0, 1); return { j: j, u: u, v: j * o.each + o.c * Math.log(1 / (1 - u * (1 - Math.exp(-o.each / o.c)))) }; }
    function launcher(ctx, im, o, x, L) {
      var k = L.k, f = t ? flight(o) : null, i, y = L.base - V.FOOT * k, at = [], low = V.low(si.value), air = f ? H.pAir(70 * Math.pow(f.v / 3000, 1.5)) : 0;
      for (i = 0; i < o.n; i++) { at.push(y); y -= o.tank[i] + V.RING * k; }
      for (i = o.n - 1; i >= 0; i--) {
        var yb = at[i], yt = yb - o.tank[i], gone = f && i < o.n - 1 ? t - (i * (o.burn + REST) + o.burn + 0.12) : 0, full = !f || i > f.j ? 1 : i < f.j ? 0 : 1 - f.u;
        if (gone > 1.2) continue;
        ctx.save(); if (gone > 0) { ctx.translate(x, (yb + yt) / 2 + 46 * k * gone * gone); ctx.rotate((i % 2 ? -0.5 : 0.5) * gone * gone); ctx.translate(-x, -(yb + yt) / 2); ctx.globalAlpha = K.clamp((1.2 - gone) / 0.5, 0, 1); }
        if (f && i === f.j && f.u < 1) V.fire(ctx, x, i ? yb + 1.98 * k : L.y1, (i ? 1.35 : 3.1) * k, (i ? 6 : 9) * k, t, i ? 0 : air);
        if (i) V.put(ctx, im, 'vac', x, yb + 0.02 * k, k * 0.54); else { V.put(ctx, im, 'nine', x, L.base, k); V.put(ctx, im, 'skirt', x, L.base, k); }
        V.tanks(ctx, im, x, yb + 0.3, yt, k, full, low, C.b, C.a);
        if (i < o.n - 1) V.put(ctx, im, 'inter', x, yt + 0.3, k); else { V.put(ctx, im, 'bay', x, yt + 0.3, k); if (o.r) V.put(ctx, im, 'sat', x, yt - V.FLOOR * k, k); }
        ctx.restore();
      }
      return f;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = plan(), im = V.sheet(api), r2 = L[1].r, r3 = L[2].r, r4 = stack(4, sd.value, si.value, ss.value / 100), txt;
      ctx.clearRect(0, 0, w, h); ctx.imageSmoothingQuality = 'high'; var nar = w < 400;
      L.forEach(function (o, i) {
        var x = w * (0.5 + 0.325 * (i - 1)), f = null, bad = C.bad || C.d, line, col = C.text, down = 46 * L.k * t * t;
        if (im) { if (down < h) V.put(ctx, im, 'pad', x, L.y1 + down, L.k); f = launcher(ctx, im, o, x, L); }
        K.text(ctx, ['שלב אחד', 'שני שלבים', 'שלושה שלבים'][i], x, 13, C.text, K.LABEL, 'center', true);
        if (!t) { line = o.r ? K.fmt(o.r.m0, o.r.m0 < 20 ? 1 : 0) + ' טון לכל טון מטען' : 'לא מגיע למסלול'; if (!o.fits) col = bad; }
        else { f = f || flight(o); line = K.fmt(f.v / 1000, 1) + ' ק"מ/ש'; if (t >= TIME) { line = o.r ? nar ? 'במסלול' : line + ', במסלול' : nar ? 'חסרים ' + K.fmt((sd.value - f.v) / 1000, 1) + ' ק"מ/ש' : line + ', לא מספיק'; col = o.r ? C.c : bad; } }
        K.text(ctx, nar ? line.replace(' לכל טון מטען', ' לטון מטען') : line, x, 32, col, K.SMALL, 'center', true);
      });
      if (!r2) txt = 'גם בשני שלבים <b>המשגר לא מגיע</b>. צריך מנוע חסכוני יותר, מבנה קל יותר או שלבים נוספים.';
      else if (!L[0].r) txt = 'שלב אחד לא מגיע בכלל. שני שלבים: <b>' + K.fmt(r2.m0, 0) + ' טון</b> בהמראה לכל טון מטען, כלומר ' + K.fmt(100 / r2.m0, 1) + '% מהמשגר מגיע למסלול.' + (r3 ? ' שלב שלישי מוריד ל-' + K.fmt(r3.m0, 0) + ' טון.' : '');
      else txt = 'שלב אחד: ' + K.fmt(L[0].r.m0, 0) + ' טון לכל טון מטען. שני שלבים: <b>' + K.fmt(r2.m0, 0) + '</b>.' + (r3 ? ' שלושה: ' + K.fmt(r3.m0, 0) + '.' : '');
      if (r3 && r4) txt += ' שלב רביעי היה חוסך עוד ' + K.fmt((1 - r4.m0 / r3.m0) * 100, 0) + '% בלבד, ומוסיף מנועים, הפרדה ונקודות כשל.';
      out.set(txt);
    });
  });

  /* ---- the way up of a first stage: straight up, a small tilt, and from there gravity bends the path ---- */
  var LV = { m0: 550e3, mp: 410e3, tsl: 7.6e6, ispSl: 282, ispVac: 311, area: 10.8, vKick: 60 };   // an example first stage, about the size of today's medium launchers
  function rhoAir(hm) { return 1.225 * Math.exp(-hm / (H.HS * 1000)); }
  function sound(hm) { return hm < 11000 ? 340 - 0.0039 * hm : 297; }
  function cdOf(M) { if (M < 0.8) return 0.3; if (M < 1.1) return 0.3 + (M - 0.8) / 0.3 * 0.22; if (M < 1.5) return 0.52; if (M < 4) return 0.52 - (M - 1.5) / 2.5 * 0.27; return 0.25; }
  /* Flies the stage with a tilt of `kick` degrees. Returns the samples every half second and the totals. */
  function ascent(kick) {
    var RE = K.RE * 1000, tvac = LV.tsl * LV.ispVac / LV.ispSl, mdot = LV.tsl / (LV.ispSl * H.G0);
    var t = 0, v = 0, gam = Math.PI / 2, x = 0, hm = 0, m = LV.m0, dt = 0.05, lg = 0, ld = 0, q = { q: 0 }, kicked = false, pts = [], next = 0, fell = false;
    while (m > LV.m0 - LV.mp) {
      var pr = Math.exp(-hm / (H.HS * 1000)), T = LV.tsl + (tvac - LV.tsl) * (1 - pr), qd = 0.5 * rhoAir(hm) * v * v;
      var D = qd * cdOf(v / sound(hm)) * LV.area, g = H.G0 * Math.pow(RE / (RE + hm), 2);
      if (qd > q.q) q = { q: qd, t: t, x: x, h: hm };
      if (t >= next) { pts.push({ t: t, x: x, h: hm, v: v, gam: gam, q: qd, lg: lg, ld: ld }); next += 0.5; }
      lg += g * Math.sin(gam) * dt; ld += D / m * dt;
      if (!kicked && v >= LV.vKick) { gam = Math.PI / 2 - kick * D2R; kicked = true; }
      if (kicked && v > 1) gam += -(g / v - v / (RE + hm)) * Math.cos(gam) * dt;
      v += (T / m - D / m - g * Math.sin(gam)) * dt; x += v * Math.cos(gam) * dt; hm += v * Math.sin(gam) * dt; m -= mdot * dt; t += dt;
      if (hm < 0) { fell = true; hm = 0; break; }
    }
    pts.push({ t: t, x: x, h: hm, v: v, gam: gam, q: 0, lg: lg, ld: ld });
    return { pts: pts, max: q, end: pts[pts.length - 1], fell: fell };
  }
  Campus.sim('t5-ascent', function (host, api) {
    var C = api.colors, cv = N.sheet(api, 1.05, 0.76, 0.56), A = null, p = 1, run = false, bad = C.bad || C.d, XM = 160, YM = 130, own = false;
    var sk = api.slider({ label: 'זווית ההטיה אחרי ההמראה', min: 0, max: 6, step: 0.1, value: 2.2, unit: 'מעלות', digits: 1, onInput: whole });
    api.button('שיגור', function () { start(); });
    var out = api.readout();
    api.note('שלב ראשון לדוגמה: 550 טון בהמראה, 410 טון דלק, כשתי דקות וחצי של בעירה. הוא עולה ישר עד 60 מטר בשנייה, נוטה מזרחה בזווית שבחרתם, ומשם רק הכבידה מכופפת את המסלול. הבהירות של השמיים מראה כמה אוויר יש בכל גובה. בלי סיבוב כדור הארץ, והמשגר מצויר גדול בהרבה ממה שהוא.');
    api.onState(function (s) { if (s.k != null) sk.set(s.k); whole(); if (s.at != null) p = s.at; });
    function whole() { A = null; p = 1; run = false; api.redraw(); }   // the whole path at once, so it bends under the finger; the button flies it
    function start() { p = H.STILL ? 1 : 0; run = !H.STILL; api.redraw(); }
    api.loop(function (dt) { if (!run) return; p += Math.min(dt, 0.05) / 6; if (p >= 1) { p = 1; run = false; } api.redraw(); });
    /* the picture, and the place of the three gauges: beside it where the drawing is low, else under it */
    function lay() { var w = cv.w, h = cv.h, side = w / h > 1.2, g = side ? Math.max(118, w * 0.25) : 0, e = side ? 9 : 0; return { side: side, x: 0, y: 0, w: side ? w - g - 14 - e : w, h: side ? h : h - 58, gx: side ? w - g - e : 0, gw: side ? g : w }; }      /* e: on a phone the edge of the drawing is the edge of the screen */
    function plane(b) { var gr = 20, kx = (b.w - 14) / (XM + 6), ky = (b.h - gr - 8) / (YM + 4); return { gr: gr, X: function (km) { return b.x + 14 + (km + 3) * kx; }, Y: function (km) { return b.y + b.h - gr - km * ky; }, XI: function (x) { return (x - b.x - 14) / kx - 3; }, YI: function (y) { return (b.y + b.h - gr - y) / ky; } }; }
    function head() { if (!A) A = ascent(sk.value); var P = plane(lay()), c = A.pts[Math.max(1, Math.round((A.pts.length - 1) * p))]; return [P.X(c.x / 1000), P.Y(c.h / 1000)]; }
    var hand = api.grab(cv, [{ at: head, set: function (x, y) {        // the angle of the hand above the pad says which tilt leads there
      var P = plane(lay()), want = Math.atan2(Math.max(0, P.YI(y)), Math.max(0.01, P.XI(x))), lo = 0, hi = 6, i, m, e; for (i = 0; i < 7; i++) { m = (lo + hi) / 2; e = ascent(m).end; if (Math.atan2(e.h, Math.max(1, e.x)) > want) lo = m; else hi = m; }
      sk.set(Math.round((lo + hi) * 5) / 10); whole(); }, r: 28 }], { hint: 'גררו את המשגר' });
    var stars = []; for (var si = 0; si < 60; si++) stars.push([L.rnd(si, 1), L.rnd(si, 2), L.rnd(si, 3)]);
    api.onDraw(function () {
      if (!A) A = ascent(sk.value); V.sheet(api);      /* the small launcher is drawn again when its picture comes */
      var ctx = cv.ctx, w = cv.w, h = cv.h, b = lay(), P = plane(b), n = A.pts.length, upto = Math.max(1, Math.round((n - 1) * p)), k, i, g, y0 = P.Y(0);
      ctx.clearRect(0, 0, w, h); ctx.save(); L.round(ctx, b.x, b.y, b.w, b.h, 10, '#010309'); ctx.beginPath(); ctx.rect(b.x, b.y, b.w, b.h); ctx.clip();
      /* the sky as it is: its light follows the density of the air, on the true scale of heights */
      g = ctx.createLinearGradient(0, P.Y(0), 0, P.Y(60)); for (i = 0; i <= 14; i++) { var km = 60 * Math.pow(i / 14, 1.6), u = 1 - Math.exp(-3.4 * Math.exp(-km / H.HS)); g.addColorStop(km / 60, 'rgba(' + [94 + 60 * u * u, 150 + 54 * u * u, 226 + 14 * u].map(Math.round).join(',') + ',' + u.toFixed(3) + ')'); }
      ctx.fillStyle = g; ctx.fillRect(b.x, P.Y(60), b.w, y0 - P.Y(60));
      stars.forEach(function (s) { var sy = b.y + s[1] * (P.Y(34) - b.y); ctx.globalAlpha = (0.25 + 0.6 * s[2] * s[2]) * K.clamp((P.Y(26) - sy) / 60, 0, 1); K.dot(ctx, b.x + s[0] * b.w, sy, 0.5 + 0.7 * s[2], '#FFFFFF'); }); ctx.globalAlpha = 1;
      g = ctx.createLinearGradient(0, y0, 0, b.y + b.h); g.addColorStop(0, '#2E5F86'); g.addColorStop(0.3, '#17405F'); g.addColorStop(1, '#0B2236'); ctx.fillStyle = g; ctx.fillRect(b.x, y0, b.w, b.y + b.h - y0);
      ctx.fillStyle = '#5C6650'; ctx.beginPath(); ctx.moveTo(b.x, y0 - 1); ctx.lineTo(P.X(3), y0 - 1); ctx.quadraticCurveTo(P.X(7), y0, P.X(8), y0 + 4); ctx.lineTo(P.X(5), b.y + b.h); ctx.lineTo(b.x, b.y + b.h); ctx.closePath(); ctx.fill();
      [40, 80, 120].forEach(function (q) { K.line(ctx, b.x, P.Y(q), b.x + b.w, P.Y(q), 'rgba(190,212,245,0.16)', 1); R.word(ctx, q === 120 ? 'גובה ' + q + ' ק"מ' : String(q), b.x + b.w - 7, P.Y(q) - 9, '#B9C9E4', K.SMALL, q === 120, 'right'); });
      [40, 80, 120].forEach(function (q) { K.line(ctx, P.X(q), y0, P.X(q), y0 + 4, 'rgba(210,226,250,0.6)', 1); R.word(ctx, q === 120 ? q + ' ק"מ' : String(q), P.X(q), y0 + 12, '#D6E2F6', K.SMALL, q === 120, 'center'); });
      /* the path, as a camera with an open shutter sees it */
      function col(s) { return s > 0.6 ? '#FF6A5C' : s > 0.25 ? '#FFA24A' : '#FFD67A'; }
      [[13, 0.10], [7, 0.22], [3.4, 1], [1.2, 0.8]].forEach(function (q, j) {
        ctx.save(); ctx.globalAlpha = q[1]; ctx.lineWidth = q[0]; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; var from = 0;
        while (from < upto) { var c0 = col(K.clamp(A.pts[from + 1].q / 35000, 0, 1)); k = from + 1; while (k < upto && col(K.clamp(A.pts[k + 1].q / 35000, 0, 1)) === c0) k++; ctx.strokeStyle = j === 3 ? '#FFF6E0' : c0; ctx.beginPath(); for (i = from; i <= k; i++) ctx[i === from ? 'moveTo' : 'lineTo'](P.X(A.pts[i].x / 1000), P.Y(A.pts[i].h / 1000)); ctx.stroke(); from = k; }
        ctx.restore();
      });
      if (A.pts[upto].t >= A.max.t && A.max.h / 1000 < YM) {
        /* what the ring says: over the sea, under the path; and where the path itself passes there, above it */
        var mx = P.X(A.max.x / 1000), my = P.Y(A.max.h / 1000), press = K.fmt(A.max.q / 1000, 0) + ' קילופסקל', after = 'אחרי ' + K.fmt(A.max.t, 0) + ' שניות';
        var say = b.w < 300 ? ['לחץ דינמי מרבי', press, after] : ['לחץ דינמי מרבי: ' + press, after], tx = b.x + b.w - 9, tw = L.wide(ctx, say[0], K.SMALL), tall = say.length * 15, low = 1e9, top = 0, tl = tx - tw - 10;
        A.pts.forEach(function (q) { if (P.X(q.x / 1000) > tl) { low = Math.min(low, y0 - P.Y(q.h / 1000)); top = Math.max(top, y0 - P.Y(q.h / 1000)); } });
        var ty = y0 - tall + 5; if (low < tall + 16 || mx > tl) { ty = y0 - top - tall - 12; tx -= 26; } if (ty > y0 - top && mx + 24 < tl) K.line(ctx, mx + 9, my, tl + 4, ty + 7, 'rgba(255,255,255,0.65)', 1.2);
        K.ring(ctx, mx, my, 7, '#FFFFFF', 2); say.forEach(function (s, j) { R.word(ctx, s, tx, ty + 15 * j, '#FFFFFF', K.SMALL, true, 'right'); });
      }
      var c = A.pts[upto]; H.rocket(ctx, P.X(c.x / 1000), P.Y(c.h / 1000), K.clamp(b.w * 0.11, 30, 46), C, Math.PI / 2 - c.gam, p < 1 ? 1 : 0); if (p >= 1) hand.paint(ctx, '#FFFFFF'); ctx.restore();
      /* what gravity and the air took so far, and what is left */
      var W = b.side ? b.gw : (b.gw - 28) / 3;
      [['הכבידה לקחה', c.lg, bad], ['הגרר לקח', c.ld, C.b], ['המהירות עכשיו', c.v, C.you]].forEach(function (r, j) {
        var gx = b.side ? b.gx : b.gw - (j + 1) * W - j * 14, gy = b.side ? h * (0.2 + 0.27 * j) : b.h + 13;
        K.text(ctx, r[0], gx + W, gy, C.muted, K.SMALL, 'right', true); K.text(ctx, K.fmt(r[1], 0) + ' מ\'/ש', gx + W, gy + 18, r[2], K.LABEL, 'right', true);
        var f = K.clamp(r[1] / 3500, 0, 1); L.round(ctx, gx, gy + 31, W, 6, 3, C.line); if (f > 0.01) L.round(ctx, gx + W * (1 - f), gy + 31, Math.max(6, W * f), 6, 3, r[2]);
      });
      var e = A.end, gd = e.gam / D2R, verdict;
      if (A.fell || e.h < 40000 || gd < 3) verdict = '<b>שטוח מדי:</b> המשגר נשאר באוויר הצפוף, הגרר והחום עולים מאוד' + (A.fell ? '.' : ', והשלב העליון מקבל אותו נמוך מדי.');
      else if (gd > 45) verdict = '<b>תלול מדי:</b> המשגר גבוה, אבל רוב המהירות שלו כלפי מעלה. הכבידה לקחה הרבה, ובשביל מסלול צריך מהירות אופקית.';
      else verdict = '<b>מסלול טוב:</b> גבוה מעל רוב האוויר, עם מהירות שכבר נוטה אל האופק. מכאן השלב העליון ממשיך כמעט אופקית אל המסלול.';
      var tilt = Math.round(gd);
      out.set(A.fell ? 'אחרי ' + K.fmt(e.t, 0) + ' שניות המשגר פוגע בקרקע, עוד לפני שהשלב הראשון נגמר. ' + verdict :
        'בסוף השלב הראשון, אחרי ' + K.fmt(e.t, 0) + ' שניות: גובה ' + K.fmt(e.h / 1000, 0) + ' ק"מ, ' + K.fmt(e.v, 0) + ' מטר בשנייה, ' + (tilt < 0 ? -tilt + ' מעלות <b>מתחת</b> לאופק. ' : tilt + ' מעלות מעל האופק. ') + verdict);
    });
  });

  /* ---- steering: the engine tilts, its thrust passes beside the centre of mass, and the launcher turns ---- */
  Campus.sim('t5-gimbal', function (host, api) {
    var C = api.colors, cv = N.sheet(api, 0.98, 0.76, 0.56), AIR = 0.55, ENG = 1.5, MAX = 6, who = 'none', th = 0.6, om = 0, de = 0, gust = 0, side = 1, t = 0, fell = false, acc = 0, last = null, SHOW = 3;
    var TA = 10, TB = 5, TALL = V.tall(TA, TB), HINGE = 1.2, ARM = 1.6, OUT = ARM + 2.62;      // metres: the two tanks and the whole launcher; the joint of the engine above the foot, and from it down to the throat and to the exit
    var wc = api.choice({ label: 'מי מטה את המנוע', options: [{ value: 'none', label: 'אף אחד' }, { value: 'you', label: 'אתם' }, { value: 'auto', label: 'מחשב הניווט' }], value: 'none', onChange: function (v) { who = v; again(); } });
    var ds = api.slider({ label: 'הטיית המנוע', min: -MAX, max: MAX, step: 0.1, value: 0, digits: 0, unit: '°', format: function (v) { return String(Math.round(v) || 0); }, onInput: function () { if (own) return; if (who !== 'you') { var v = ds.value; wc.set('you'); put(v); } if (H.STILL) begin(); } }), own = false;
    api.button('משב רוח', function () { if (H.STILL && who !== 'auto') zero(); else if (fell) again(); gust = 0.55; side = -side; if (H.STILL) lead(0.45); });
    api.button('מהתחלה', function () { again(); });
    var out = api.readout();
    api.note('הטיית המנוע מצוירת גדולה פי 3 ממה שהיא, כדי שיראו אותה. הקצב נבחר כדי שאפשר יהיה לנסות ביד, והוא לא של משגר מסוים.');
    function put(v) { own = true; ds.set(v); own = false; }
    function zero() { th = 0.6 * side; om = 0; gust = 0; t = 0; fell = false; de = 0; }
    /* with less motion nothing runs by itself, so each choice shows at once where it leads: with nobody to steer it is on its way over, and the computer holds it */
    function lead(sec) { for (var i = Math.round(sec / 0.03); i > 0 && Math.abs(th) < 38; i--) step(0.03); api.redraw(); }
    function begin() { zero(); if (H.STILL) lead(who === 'none' ? 9 : who === 'you' ? 1 : 3.45); }
    function again() { put(0); begin(); api.redraw(); }
    api.onState(function (s) { if (s.who) wc.set(s.who); if (s.gust) { gust = 0.55; if (H.STILL) lead(0.45); } });
    function geo() { var h = cv.h, len = Math.min(h * 0.6, 280); return { x: cv.w / 2, y: h * 0.425, len: len, k: len / TALL }; }
    /* a point of the body: u along it (nose is positive), v across it (right is positive) */
    function body(u, v) { var g = geo(), a = th * D2R; return [g.x + u * Math.sin(a) + v * Math.cos(a), g.y - u * Math.cos(a) + v * Math.sin(a)]; }
    function joint() { var g = geo(); return body(-g.len / 2 + HINGE * g.k, 0); }
    function along(d) { var j = joint(), a = (th - de * SHOW) * D2R; return [j[0] - d * Math.sin(a), j[1] + d * Math.cos(a)]; }      // a point under the joint, on the line of the thrust
    function tilt(x, y) { var j = joint(), a = Math.atan2(j[0] - x, y - j[1]) / D2R; return K.clamp((th - a) / SHOW, -MAX, MAX); }      // the angle of the engine that brings the flame to this place
    var hand = api.grab(cv, [{ at: function () { var g = geo(); return along(OUT * g.k + g.len * 0.2); }, set: function (x, y) { var v = tilt(x, y); if (who !== 'you') wc.set('you'); put(v); if (H.STILL) for (var i = 0; i < 6; i++) { begin(); put(tilt(x, y)); } }, r: 28 }], { hint: 'גררו את הלהבה' });
    function step(dt) {
      t += dt; gust = Math.max(0, gust - dt);
      var want = who === 'auto' ? K.clamp(-(1.5 * th + 1.7 * om), -MAX, MAX) : who === 'you' ? ds.value : 0;
      de += K.clamp(want - de, -22 * dt, 22 * dt); if (who === 'auto') put(de);
      /* light air that never stops: this is why the engine moves all the time */
      om += (AIR * K.clamp(th, -45, 45) + ENG * de + (gust > 0 ? 17 * side : 0) + 1.6 * Math.sin(1.7 * t) + 1.3 * Math.sin(3.1 * t + 1)) * dt; th += om * dt;
      if (Math.abs(th) > 80) { th = 80 * (th > 0 ? 1 : -1); fell = true; }
    }
    begin();
    api.loop(function (dt) { if (fell) return; if (!dt) return api.redraw(); acc += Math.min(dt, 0.05); if (acc < 0.03) return; step(acc); acc = 0; api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, g = geo(), k = g.k, dir = th * D2R, a = dir - de * SHOW * D2R, n = body(g.len * 0.4, 0), im = V.sheet(api), E = along(OUT * k), i, ink = '#FFFFFF', wd = 2 * V.R * k;
      ctx.clearRect(0, 0, w, h); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip(); N.stay(ctx, { x: 0, y: 0, w: w, h: h * 1.12 }, 8, api); ctx.imageSmoothingQuality = 'high';
      K.line(ctx, g.x, 10, g.x, h - 10, 'rgba(255,255,255,0.45)', 1.5, [5, 6]); R.word(ctx, 'הכיוון המתוכנן', g.x + (th > 0 ? -9 : 9), 15, ink, K.SMALL, true, th > 0 ? 'right' : 'left');
      if (gust > 0) for (i = 0; i < 3; i++) { var gx = n[0] - side * (g.len * 0.5 + 34), gy = Math.max(31, n[1] - 18) + i * 17; R.arrow(ctx, gx, gy, gx + side * 46, gy, ink, 2.6); }
      if (!fell) V.fire(ctx, E[0], E[1] - 0, 2.36 * k, g.len * 0.4, t, H.pAir(9), a);
      if (im) {
        var j = joint(); ctx.save(); ctx.translate(j[0], j[1]); ctx.rotate(a); V.put(ctx, im, 'big', 0, ARM * k, k); ctx.restore();
        ctx.save(); ctx.translate(g.x, g.y); ctx.rotate(dir); V.ship(ctx, im, 0, g.len / 2, k, TA, TB); ctx.restore();
      }
      /* the line of the thrust: when it misses the centre of mass it turns the rocket */
      if (!fell) {
        var q = along(-g.len * 0.62); K.line(ctx, E[0], E[1], q[0], q[1], 'rgba(20,8,0,0.45)', 4.4, [6, 5]); K.line(ctx, E[0], E[1], q[0], q[1], '#FF8A3C', 2.4, [6, 5]);
        if (Math.abs(th) > 1.5) { var s = th > 0 ? 1 : -1, al = K.clamp(12 + Math.abs(th) * 3, 12, nar ? 56 : 84), ax = n[0] - s * (wd * 0.5 + 4); R.arrow(ctx, ax - s * al, n[1], ax, n[1], '#FF8FC4', 4); if (gust <= 0) R.word(ctx, 'האוויר', ax - s * (al + 6), n[1], '#FFB7DA', K.SMALL, true, s > 0 ? 'right' : 'left'); }
      }
      K.dot(ctx, g.x, g.y, 9, '#0B1020'); K.ring(ctx, g.x, g.y, 9, '#FFC94A', 2.6); K.dot(ctx, g.x, g.y, 3, '#FFC94A');
      if (fell || Math.abs(th) < 25) R.word(ctx, 'מרכז הכובד', g.x + (fell ? 10 : (th > 0 ? -1 : 1) * (wd / 2 + 14)), g.y - (fell ? wd / 2 + 20 : 0), '#FFD978', K.SMALL, true, th > 0 && !fell ? 'right' : 'left');
      if (!fell) { var m = along(OUT * k * 0.75); R.word(ctx, 'הדחף', m[0] + (de >= 0 ? -1 : 1) * (wd * 0.62 + 8), m[1], '#FFB27A', K.SMALL, true, de >= 0 ? 'right' : 'left'); hand.paint(ctx, '#FFFFFF'); }
      ctx.restore();
      var sec = Math.max(1, Math.round(t)), time = sec === 1 ? 'שנייה' : sec + ' שניות', txt = fell ? (who === 'you' ? 'המשגר התהפך אחרי <b>' + time + '</b>. נסו שוב, עם תיקונים קטנים ומוקדמים.' : 'בלי תיקון המשגר התהפך אחרי <b>' + time + '</b>.')
        : who === 'none' ? 'המנוע ישר ואף אחד לא מתקן. האוויר <b>מגדיל כל סטייה</b>, גם קטנה.'
        : who === 'you' ? 'מחזיקים כבר <b>' + time + '</b>. כשהחרטום בורח ימינה, גררו את הלהבה שמאלה.'
        : 'המחשב מטה את המנוע <b>כל הזמן</b>, מעט לכל צד, והסטייה נשארת קטנה.';
      if (txt !== last) { last = txt; out.set(txt); }
    });
  });
})();
