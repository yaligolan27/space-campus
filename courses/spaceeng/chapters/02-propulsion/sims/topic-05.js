/* Space engineering, chapter 2, topic 5: launchers. Staging, the gravity loss, the launch trajectory and the launch site.
   Needs sims/00-kit.js (window.HN02) and the course kit (window.ApolloKit). Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02, D2R = Math.PI / 180;

  /* =====================================================================================
     1. One, two or three stages: launch mass for every tonne of payload.
     ===================================================================================== */
  /* Payload share of one stage that gives dv with exhaust speed c, when its structure is eps of (structure + propellant). */
  function stageShare(dv, c, eps) { var R = Math.exp(dv / c); return 1 / R - eps / (1 - eps) * (1 - 1 / R); }
  /* The stack of N equal stages. Returns null when it cannot reach, else { m0, stages: [{ prop, dry }] } per tonne of payload, bottom stage first. */
  function stack(N, dv, isp, eps) {
    var c = H.cOf(isp), x = stageShare(dv / N, c, eps), k, top = 1, st = [];
    if (x <= 0) return null;
    for (k = 0; k < N; k++) {
      var m0 = top / x, R = Math.exp(dv / N / c), prop = m0 * (1 - 1 / R), dry = eps / (1 - eps) * prop;
      st.unshift({ prop: prop, dry: dry }); top = m0;
    }
    return { m0: top, stages: st };
  }
  Campus.sim('t5-stages', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.0 : 0.5);
    var sd = api.slider({ label: 'שינוי מהירות עד המסלול', min: 7000, max: 12000, step: 100, value: 9400, unit: 'מ/ש', digits: 0 });
    var si = api.slider({ label: 'דחף סגולי ממוצע', min: 250, max: 460, step: 5, value: 340, unit: 'שניות', digits: 0 });
    var ss = api.slider({ label: 'מבנה: מכלים ומנועים', min: 3, max: 15, step: 1, value: 8, unit: '% מכל שלב', digits: 0 });
    var out = api.readout();
    api.note('כל השלבים כאן זהים בדחף הסגולי ובמבנה, וכל אחד נותן חלק שווה משינוי המהירות. הגובה של כל משגר: מסת ההמראה שלו לכל טון של מטען. בכחול הדלק, בכתום המכלים והמנועים, ובזהב המטען.');
    api.onState(function (s) { if (s.dv) sd.set(s.dv); if (s.isp) si.set(s.isp); if (s.s) ss.set(s.s); });
    var SC = ['b', 'c', 'e'];
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, eps = ss.value / 100;
      ctx.clearRect(0, 0, w, h);
      var res = [1, 2, 3].map(function (n) { return stack(n, sd.value, si.value, eps); });
      var top = 0; res.forEach(function (r) { if (r && r.m0 < 120) top = Math.max(top, r.m0); });
      top = Math.max(top, 10) * 1.08;
      var y0 = 46, y1 = h - 44, colW = nar ? 46 : 58;
      ['שלב אחד', 'שני שלבים', 'שלושה שלבים'].forEach(function (name, k) {
        var cx = w * (0.2 + 0.3 * k), r = res[k], x = cx - colW / 2;
        K.text(ctx, name, cx, h - 26, C.text, K.LABEL, 'center', true);
        if (!r || r.m0 > top) {
          ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = C.bad || C.d; ctx.lineWidth = 1.5; ctx.strokeRect(x + 0.5, y0, colW - 1, y1 - y0); ctx.restore();
          K.text(ctx, r ? K.fmt(r.m0, 0) + ' טון' : 'לא מגיע', cx, y0 - 26, C.bad || C.d, K.LABEL, 'center', true);
          K.text(ctx, r ? 'לכל טון מטען' : 'גם בלי מטען', cx, y0 - 9, C.muted, K.SMALL, 'center', true);
          return;
        }
        var px = (y1 - y0) / top, y = y1;
        r.stages.forEach(function (s, j) {
          var col = C[SC[j]];
          H.rect(ctx, x, y - s.dry * px, colW, s.dry * px, C.a + 'dd'); y -= s.dry * px;
          H.rect(ctx, x, y - s.prop * px, colW, s.prop * px, col + 'aa'); y -= s.prop * px;
          if (s.prop * px > 18) K.text(ctx, 'שלב ' + (j + 1), cx, y + s.prop * px / 2, C.text, K.SMALL, 'center', true);
          K.line(ctx, x - 4, y, x + colW + 4, y, C.bg, 2);
        });
        var ph = Math.max(4, px);
        ctx.save(); ctx.fillStyle = C.you; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + colW, y); ctx.lineTo(cx, y - ph - 10); ctx.closePath(); ctx.fill(); ctx.restore();
        K.text(ctx, K.fmt(r.m0, r.m0 < 20 ? 1 : 0) + ' טון', cx, y - ph - 36, C.text, K.LABEL, 'center', true);
        K.text(ctx, 'לכל טון מטען', cx, y - ph - 19, C.muted, K.SMALL, 'center', true);
      });
      K.line(ctx, 8, y1 + 0.5, w - 8, y1 + 0.5, C.line, 1);
      var r4 = stack(4, sd.value, si.value, eps), s2 = res[1], s3 = res[2], txt;
      if (!s2) txt = 'גם בשני שלבים <b>המשגר לא מגיע</b>. צריך מנוע חסכוני יותר, מבנה קל יותר או שלבים נוספים.';
      else if (!res[0]) txt = 'שלב אחד לא מגיע בכלל. שני שלבים: <b>' + K.fmt(s2.m0, 0) + ' טון</b> בהמראה לכל טון מטען, כלומר ' + K.fmt(100 / s2.m0, 1) + '% מהמשגר מגיע למסלול.' + (s3 ? ' שלב שלישי מוריד ל-' + K.fmt(s3.m0, 0) + ' טון.' : '');
      else txt = 'שלב אחד: ' + K.fmt(res[0].m0, 0) + ' טון לכל טון מטען. שני שלבים: <b>' + K.fmt(s2.m0, 0) + '</b>.' + (s3 ? ' שלושה: ' + K.fmt(s3.m0, 0) + '.' : '');
      if (s3 && r4) txt += ' שלב רביעי היה חוסך עוד ' + K.fmt((1 - r4.m0 / s3.m0) * 100, 0) + '% בלבד, ומוסיף מנועים, הפרדה ונקודות כשל.';
      out.set(txt);
    });
  });

  /* =====================================================================================
     2. The gravity loss: a stage that climbs straight up, at different thrust-to-weight ratios.
     ===================================================================================== */
  Campus.sim('t5-gravity', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.48), CEX = 3000, RAT = 4, p = 1, run = false, mode = 'f';
    var tw = api.slider({ label: 'יחס דחף למשקל בהמראה', min: 1, max: 4, step: 0.05, value: 1.3, digits: 2, onInput: function () { start(); } });
    var mc = api.choice({ label: 'איך המנוע דוחף', options: [{ value: 'f', label: 'דחף קבוע' }, { value: 'hover', label: 'ריחוף במקום' }], value: 'f', onChange: function (v) { mode = v; start(); } });
    api.button('הדלקה', function () { start(); });
    var out = api.readout();
    api.note('שלב שמהירות הפליטה שלו 3,000 מטר בשנייה, ו-75% מהמסה שלו דלק, עולה ישר למעלה. הקו המקווקו: המהירות שהדלק היה נותן בלי כבידה. הקו המלא: המהירות שיש לו באמת. בלי אוויר.');
    api.onState(function (s) { if (s.tw) tw.set(s.tw); if (s.mode) { mode = s.mode; mc.set(s.mode); } start(); });
    function start() { p = H.STILL ? 1 : 0; run = !H.STILL; api.redraw(); }
    api.loop(function (dt) { if (!run) return; p += dt / 2.5; if (p >= 1) { p = 1; run = false; } api.redraw(); });
    function model() {
      var f = 1 - 1 / RAT, ideal = CEX * Math.log(RAT), g = H.G0;
      if (mode === 'hover') { var tb = CEX / g * Math.log(RAT); return { tb: tb, ideal: ideal, vid: function (t) { return g * t; }, v: function () { return 0; } }; }
      var T = tw.value * g, tb2 = f * CEX / T;                       // T: thrust per unit of starting mass
      return { tb: tb2, ideal: ideal, vid: function (t) { return -CEX * Math.log(1 - T * t / CEX); }, v: function (t) { return -CEX * Math.log(1 - T * t / CEX) - g * t; } };
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, M = model();
      ctx.clearRect(0, 0, w, h);
      var o = { x0: nar ? 44 : 60, x1: w - 14, y0: 18, y1: h - 40, xmin: 0, xmax: 450, ymin: 0, ymax: 4500, xt: [0, 100, 200, 300, 400], yt: [0, 1000, 2000, 3000, 4000] }, P = H.plot(o);
      H.grid(ctx, o, C); H.frame(ctx, o, C);
      H.ticks(ctx, o, C, function (v) { return K.fmt(v); }, function (v) { return K.fmt(v / 1000); });
      K.text(ctx, 'מהירות (ק"מ/ש)', 8, 8, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'זמן מההמראה (שניות)', (o.x0 + o.x1) / 2, o.y1 + 30, C.muted, K.SMALL, 'center', true);
      var tn = M.tb * p, n = 80, k, A = [], B = [];
      for (k = 0; k <= n; k++) { var t = tn * k / n; A.push([P.X(t), P.Y(M.vid(t))]); B.push([P.X(t), P.Y(Math.max(0, M.v(t)))]); }
      ctx.save(); ctx.fillStyle = (C.bad || C.d) + '33'; ctx.beginPath(); ctx.moveTo(A[0][0], A[0][1]);
      A.forEach(function (q) { ctx.lineTo(q[0], q[1]); }); for (k = B.length - 1; k >= 0; k--) ctx.lineTo(B[k][0], B[k][1]); ctx.closePath(); ctx.fill(); ctx.restore();
      H.curve(ctx, A, C.c, 2.5, [7, 5]); H.curve(ctx, B, C.you, 3.5);
      var last = M.tb * p, vl = M.v(last), vi = M.vid(last);
      K.dot(ctx, P.X(last), P.Y(vl), 5, C.you);
      if (vi - vl > 500) K.text(ctx, 'הפסד הכבידה', P.X(last) - 8, P.Y((vi + vl) / 2), C.bad || C.d, K.SMALL, 'right', true);
      K.text(ctx, 'בלי כבידה', P.X(last) - 8, P.Y(vi) - 12, C.c, K.SMALL, 'right', true);
      var loss = M.ideal - M.v(M.tb);
      if (p < 1) { out.set('המנוע בוער... ' + H.span(last)); return; }
      out.set(mode === 'hover'
        ? 'השלב מרחף במקום ' + H.span(M.tb) + '. הדלק נתן ' + K.fmt(M.ideal, 0) + ' מטר בשנייה, <b>וכולם הלכו על הכבידה</b>: הוא נשאר בלי מהירות בכלל.'
        : 'המנוע בער ' + H.span(M.tb) + '. הדלק נתן ' + K.fmt(M.ideal, 0) + ' מטר בשנייה, והשלב נשאר עם ' + K.fmt(M.v(M.tb), 0) + '. הכבידה לקחה <b>' + K.fmt(loss, 0) + '</b> (' + K.fmt(loss / M.ideal * 100, 0) + '%): תאוצת הכבידה כפול זמן הבעירה.');
    });
  });

  /* =====================================================================================
     3. The launch trajectory of a first stage: vertical rise, a small pitch kick, then a gravity turn.
     ===================================================================================== */
  var LV = { m0: 550e3, mp: 410e3, tsl: 7.6e6, ispSl: 282, ispVac: 311, area: 10.8, vKick: 60 };   // an example first stage, about the size of today's medium launchers
  function rhoAir(hm) { return 1.225 * Math.exp(-hm / (H.HS * 1000)); }
  function sound(hm) { return hm < 11000 ? 340 - 0.0039 * hm : 297; }
  function cdOf(M) { if (M < 0.8) return 0.3; if (M < 1.1) return 0.3 + (M - 0.8) / 0.3 * 0.22; if (M < 1.5) return 0.52; if (M < 4) return 0.52 - (M - 1.5) / 2.5 * 0.27; return 0.25; }
  /* Flies the stage with a pitch kick of kickDeg degrees. Returns the samples every half second and the totals. */
  function ascent(kickDeg) {
    var RE = K.RE * 1000, tvac = LV.tsl * LV.ispVac / LV.ispSl, mdot = LV.tsl / (LV.ispSl * H.G0);
    var t = 0, v = 0, gam = Math.PI / 2, x = 0, hm = 0, m = LV.m0, dt = 0.05, lg = 0, ld = 0, q = { q: 0 }, kicked = false, pts = [], next = 0, fell = false;
    while (m > LV.m0 - LV.mp) {
      var pr = Math.exp(-hm / (H.HS * 1000)), T = LV.tsl + (tvac - LV.tsl) * (1 - pr), qd = 0.5 * rhoAir(hm) * v * v;
      var D = qd * cdOf(v / sound(hm)) * LV.area, g = H.G0 * Math.pow(RE / (RE + hm), 2);
      if (qd > q.q) q = { q: qd, t: t, x: x, h: hm };
      if (t >= next) { pts.push({ t: t, x: x, h: hm, v: v, gam: gam, q: qd }); next += 0.5; }
      lg += g * Math.sin(gam) * dt; ld += D / m * dt;
      if (!kicked && v >= LV.vKick) { gam = Math.PI / 2 - kickDeg * D2R; kicked = true; }
      if (kicked && v > 1) gam += -(g / v - v / (RE + hm)) * Math.cos(gam) * dt;
      v += (T / m - D / m - g * Math.sin(gam)) * dt; x += v * Math.cos(gam) * dt; hm += v * Math.sin(gam) * dt; m -= mdot * dt; t += dt;
      if (hm < 0) { fell = true; hm = 0; break; }
    }
    pts.push({ t: t, x: x, h: hm, v: v, gam: gam, q: 0 });
    return { pts: pts, lossG: lg, lossD: ld, max: q, end: pts[pts.length - 1], fell: fell };
  }
  Campus.sim('t5-ascent', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.5), A = null, p = 1, run = false;
    var sk = api.slider({ label: 'זווית ההטיה אחרי ההמראה', min: 0, max: 6, step: 0.1, value: 2.2, unit: 'מעלות', digits: 1, onInput: whole });
    api.button('שיגור', function () { start(); });
    var out = api.readout();
    api.note('שלב ראשון לדוגמה: 550 טון בהמראה, 410 טון דלק, כשתי דקות וחצי של בעירה. הוא עולה ישר עד 60 מטר בשנייה, נוטה מזרחה בזווית שבחרתם, ומשם רק הכבידה מכופפת את המסלול. הצבע של המסלול: הלחץ הדינמי. בלי סיבוב כדור הארץ.');
    api.onState(function (s) { if (s.k != null) sk.set(s.k); whole(); });
    function whole() { A = null; p = 1; run = false; api.redraw(); }   // the whole path at once, so it bends under the finger; the button flies it
    function start() { p = H.STILL ? 1 : 0; run = !H.STILL; api.redraw(); }
    api.loop(function (dt) { if (!run) return; p += dt / 5; if (p >= 1) { p = 1; run = false; } api.redraw(); });
    api.onDraw(function () {
      if (!A) A = ascent(sk.value);
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, n = A.pts.length;
      ctx.clearRect(0, 0, w, h);
      var o = { x0: nar ? 40 : 54, x1: nar ? w - 12 : w * 0.66, y0: 16, y1: nar ? Math.min(h * 0.7, h - 104) : h - 38, xmin: 0, xmax: 160, ymin: 0, ymax: 130, xt: [0, 40, 80, 120, 160], yt: [0, 40, 80, 120] }, P = H.plot(o);
      var sky = ctx.createLinearGradient(0, o.y1, 0, P.Y(40));
      sky.addColorStop(0, C.c + '30'); sky.addColorStop(1, C.c + '00');
      ctx.fillStyle = sky; ctx.fillRect(o.x0, P.Y(40), o.x1 - o.x0, o.y1 - P.Y(40));
      H.grid(ctx, o, C); H.frame(ctx, o, C);
      H.ticks(ctx, o, C, function (v) { return K.fmt(v); }, function (v) { return K.fmt(v); });
      K.text(ctx, 'מרחק אופקי מאתר השיגור (ק"מ)', (o.x0 + o.x1) / 2, o.y1 + 28, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'גובה (ק"מ)', o.x0 + 6, o.y0 + 10, C.muted, K.SMALL, 'left', true);
      var upto = Math.max(1, Math.round((n - 1) * p)), k, qmax = A.max.q || 1;
      for (k = 1; k <= upto; k++) {
        var a = A.pts[k - 1], b = A.pts[k], s = K.clamp(b.q / 35000, 0, 1);
        K.line(ctx, P.X(a.x / 1000), P.Y(a.h / 1000), P.X(b.x / 1000), P.Y(b.h / 1000), s > 0.6 ? (C.bad || C.d) : s > 0.25 ? C.b : C.you, 3);
      }
      if (A.max.t != null && A.pts[upto].t >= A.max.t && A.max.h / 1000 < 130) {
        var mx = P.X(A.max.x / 1000), my = P.Y(A.max.h / 1000);
        K.ring(ctx, mx, my, 7, C.text, 2);
        /* beside the ring, under the path that goes up from it; and where there is no room there, above the path that led to it */
        var most = 'לחץ דינמי מרבי: ' + K.fmt(A.max.q / 1000, 0) + ' קילופסקל, אחרי ' + K.fmt(A.max.t, 0) + ' שניות'; ctx.font = K.SMALL;
        var long = ctx.measureText(most).width, fits = mx + 12 + long < w - 4;
        K.text(ctx, most, fits ? mx + 14 : Math.max(mx - 4, o.x0 + 4 + long), fits ? my + 2 : my - 18, C.text, K.SMALL, fits ? 'left' : 'right', true);
      }
      var c = A.pts[upto];
      H.rocket(ctx, P.X(c.x / 1000), P.Y(c.h / 1000), 26, C, Math.PI / 2 - c.gam, p < 1 ? 0.8 : 0);
      /* the losses so far, as bars */
      var bx = nar ? o.x0 : w * 0.7, bw = nar ? w - o.x0 - 12 : w * 0.28, by = nar ? o.y1 + 44 : 40, lg = 0, ld = 0, j;
      for (j = 1; j <= upto; j++) { var dtj = A.pts[j].t - A.pts[j - 1].t, pj = A.pts[j - 1]; lg += H.G0 * Math.sin(pj.gam) * dtj; }
      ld = A.lossD * (c.t / A.end.t);
      [['הכבידה לקחה', lg, C.bad || C.d], ['הגרר לקח', ld, C.b], ['המהירות עכשיו', c.v, C.you]].forEach(function (r, i) {
        var yy = by + i * (nar ? 21 : 44);
        K.text(ctx, r[0] + ': ' + K.fmt(r[1], 0) + ' מ/ש', bx + bw, yy, r[2], K.SMALL, 'right', true);
        H.rect(ctx, bx, yy + 8, bw, nar ? 4 : 9, C.line + '55');
        H.rect(ctx, bx + bw - bw * K.clamp(r[1] / 3500, 0, 1), yy + 8, bw * K.clamp(r[1] / 3500, 0, 1), nar ? 4 : 9, r[2]);
      });
      var e = A.end, gd = e.gam / D2R, verdict;
      if (A.fell || e.h < 40000 || gd < 3) verdict = '<b>שטוח מדי:</b> המשגר נשאר באוויר הצפוף, הגרר והחום עולים מאוד' + (A.fell ? ', והוא נופל לפני שהשלב נגמר.' : ', והשלב העליון מקבל אותו נמוך מדי.');
      else if (gd > 45) verdict = '<b>תלול מדי:</b> המשגר גבוה, אבל רוב המהירות שלו כלפי מעלה. הכבידה לקחה הרבה, ובשביל מסלול צריך מהירות אופקית.';
      else verdict = '<b>מסלול טוב:</b> גבוה מעל רוב האוויר, עם מהירות שכבר נוטה אל האופק. מכאן השלב העליון ממשיך כמעט אופקית אל המסלול.';
      out.set('בסוף השלב הראשון, אחרי ' + K.fmt(e.t, 0) + ' שניות: גובה ' + K.fmt(e.h / 1000, 0) + ' ק"מ, ' + K.fmt(e.v, 0) + ' מטר בשנייה, ' + K.fmt(gd, 0) + ' מעלות מעל האופק. ' + verdict);
    });
  });

  /* =====================================================================================
     4. The launch site: what Earth's rotation gives in the launch direction, and the inclination you get.
     ===================================================================================== */
  var SITES = [   // [name, latitude, longitude]
    ['קורו, גיאנה הצרפתית', 5.2, -52.8],
    ['ונצ\u05f3אנג, סין', 19.6, 110.9],
    ['כף קנוורל, פלורידה', 28.5, -80.6],
    ['ונדנברג, קליפורניה', 34.7, -120.6],
    ['בייקונור, קזחסטן', 45.6, 63.3]
  ];
  /* A point at angular distance d (deg) from (lat, lon) along the azimuth az (deg from north, clockwise). */
  function along(lat, lon, az, d) {
    var p = lat * D2R, a = az * D2R, s = d * D2R;
    var p2 = Math.asin(Math.sin(p) * Math.cos(s) + Math.cos(p) * Math.sin(s) * Math.cos(a));
    var l2 = lon + Math.atan2(Math.sin(a) * Math.sin(s) * Math.cos(p), Math.cos(s) - Math.sin(p) * Math.sin(p2)) / D2R;
    return [p2 / D2R, l2];
  }
  Campus.sim('t5-site', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.1 : 0.5), si = 2;
    var sc = api.choice({ label: 'אתר השיגור', options: SITES.map(function (s, k) { return { value: k, label: s[0].split(',')[0] }; }), value: 2, onChange: function (v) { si = +v; } });
    var sa = api.slider({ label: 'כיוון השיגור, מהצפון', min: 0, max: 359, step: 1, value: 90, unit: 'מעלות', digits: 0 });
    var out = api.readout();
    api.note('90 מעלות הם מזרח, 180 דרום ו-270 מערב. הקו הזהב: המישור של המסלול שמתקבל, כפי שהוא עובר מעל כדור הארץ. החץ הכתום: המהירות שהקרקע כבר נותנת למשגר, מזרחה.');
    api.onState(function (s) { if (s.site != null) { si = s.site; sc.set(s.site); } if (s.az != null) sa.set(s.az); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, S = SITES[si], lat = S[1], lon = S[2], az = sa.value;
      ctx.clearRect(0, 0, w, h);
      var R = nar ? Math.min(w * 0.42, h * 0.3, Math.max(50, (h - 176) / 2)) : Math.min(h * 0.44, w * 0.24), gx = nar ? w / 2 : w * 0.3, gy = nar ? R + 14 : h / 2;
      var G = K.globe(ctx, gx, gy, R, C, { lat0: lat * 0.6, lon0: lon + 15 });
      var eq = [], k; for (k = -180; k <= 180; k += 3) eq.push([0, k]);
      G.path(eq, C.c + 'aa', 1.5, { dash: [4, 4] });
      var orb = []; for (k = -180; k <= 180; k += 2) orb.push(along(lat, lon, az, k));
      G.path(orb, C.you, 2.5, { back: C.you + '40' });
      var s0 = G.P(lat, lon), sE = G.P.apply(null, along(lat, lon, 90, 16 * Math.cos(lat * D2R))), dir = G.P.apply(null, along(lat, lon, az, 16));
      K.arrow(ctx, s0.x, s0.y, sE.x, sE.y, C.a, 3);
      K.arrow(ctx, s0.x, s0.y, dir.x, dir.y, C.you, 3);
      K.dot(ctx, s0.x, s0.y, 6, C.text); K.dot(ctx, s0.x, s0.y, 3.5, C.b);
      var inc = Math.acos(K.clamp(Math.cos(lat * D2R) * Math.sin(az * D2R), -1, 1)) / D2R;
      var vr = H.V_EQ * Math.cos(lat * D2R), help = vr * Math.sin(az * D2R);
      /* the help from the ground, as a bar from -465 to +465 */
      var bx = nar ? 24 : w * 0.6, bw = nar ? w - 48 : w * 0.36, by = nar ? gy + R + 40 : h * 0.3, mid = bx + bw / 2, X = function (v) { return mid + v / H.V_EQ * bw / 2; };
      K.text(ctx, 'המהירות שהקרקע נותנת בכיוון השיגור', bx + bw, by - 18, C.muted, K.SMALL, 'right', true);
      H.rect(ctx, bx, by, bw, 14, C.line + '44');
      H.rect(ctx, Math.min(mid, X(help)), by, Math.abs(X(help) - mid), 14, help >= 0 ? C.a : (C.bad || C.d));
      K.line(ctx, mid, by - 4, mid, by + 18, C.muted, 1);
      K.text(ctx, '+465', bx + bw, by + 30, C.muted, K.NUMS, 'right'); K.text(ctx, '0', mid, by + 30, C.muted, K.NUMS, 'center'); K.text(ctx, '−465', bx, by + 30, C.muted, K.NUMS, 'left');
      K.text(ctx, (help >= 0 ? '+' : '') + K.fmt(help, 0) + ' מ/ש', K.clamp(X(help), bx + 40, bx + bw - 40), by + 50, help >= 0 ? C.a : (C.bad || C.d), K.LABEL, 'center', true);
      var iy = by + 88;
      K.text(ctx, 'הנטייה של המסלול: ' + K.fmt(inc, 1) + '°', bx + bw, iy, C.you, K.LABEL, 'right', true);
      K.text(ctx, 'הנטייה הקטנה ביותר מכאן: ' + K.fmt(lat, 1) + '°', bx + bw, iy + 22, C.muted, K.SMALL, 'right', true);
      var txt = 'מ' + S[0] + ', קו רוחב ' + K.fmt(lat, 1) + '°, הקרקע נעה מזרחה ב-' + K.fmt(vr, 0) + ' מטר בשנייה. ';
      if (help > 5) txt += 'בכיוון הזה המשגר מקבל ממנה <b>' + K.fmt(help, 0) + '</b> מטר בשנייה במתנה, ומגיע לנטייה של ' + K.fmt(inc, 1) + '°.';
      else if (help < -5) txt += 'בכיוון הזה הוא צריך קודם לבטל אותה: <b>' + K.fmt(-help, 0) + '</b> מטר בשנייה נוספים, למסלול בנטייה של ' + K.fmt(inc, 1) + '°.';
      else txt += 'בכיוון הזה הסיבוב כמעט לא עוזר ולא מפריע: מסלול קוטבי, בנטייה של ' + K.fmt(inc, 1) + '°.';
      out.set(txt);
    });
  });

  /* =====================================================================================
     5. Step 4: a launcher is unstable. The air pushes its nose further over, and only a tilted engine brings it back.
     th'' = AIR * th + ENG * tilt + wind, in degrees and seconds: a small rocket for the hand, not a model of a real one.
     ===================================================================================== */
  Campus.sim('t5-gimbal', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.98 : 0.58), AIR = 0.55, ENG = 1.5, MAX = 6, who = 'none', th = 0.6, om = 0, de = 0, gust = 0, side = 1, t = 0, fell = false, acc = 0, last = null, SHOW = 3;
    var wc = api.choice({ label: 'מי מטה את המנוע', options: [{ value: 'none', label: 'אף אחד' }, { value: 'you', label: 'אתם' }, { value: 'auto', label: 'מחשב הניווט' }], value: 'none', onChange: function (v) { who = v; again(); } });
    var ds = api.slider({ label: 'הטיית המנוע', min: -MAX, max: MAX, step: 0.1, value: 0, digits: 0, unit: '°', format: function (v) { return String(Math.round(v) || 0); }, onInput: function () { if (own) return; if (who !== 'you') { var v = ds.value; wc.set('you'); put(v); } } }), own = false;
    api.button('משב רוח', function () { if (fell) again(); gust = 0.55; side = -side; });
    api.button('מהתחלה', function () { again(); });
    var out = api.readout();
    api.note('הטיית המנוע מצוירת גדולה פי 3 ממה שהיא, כדי שיראו אותה. הקצב נבחר כדי שאפשר יהיה לנסות ביד, והוא לא של משגר מסוים.');
    function put(v) { own = true; ds.set(v); own = false; }
    function again() { th = 0.6 * side; om = 0; gust = 0; t = 0; fell = false; de = 0; put(0); api.redraw(); }
    api.onState(function (s) { if (s.who) wc.set(s.who); if (s.gust) { gust = 0.55; } });
    function geo() { var h = cv.h, len = Math.min(h * 0.55, 210); return { x: cv.w / 2, y: h * 0.47, len: len }; }
    /* a point of the body: u along it (nose is positive), v across it (right is positive) */
    function body(u, v) { var g = geo(), a = th * D2R; return [g.x + u * Math.sin(a) + v * Math.cos(a), g.y - u * Math.cos(a) + v * Math.sin(a)]; }
    function flame(L) { var g = geo(), b = body(-g.len / 2, 0), a = th * D2R - de * SHOW * D2R; return [b, [b[0] - L * Math.sin(a), b[1] + L * Math.cos(a)]]; }
    var hand = api.grab(cv, [{ at: function () { return flame(geo().len * 0.33)[1]; }, set: function (x, y) { var g = geo(), b = body(-g.len / 2, 0), a = Math.atan2(b[0] - x, y - b[1]) / D2R, v = K.clamp((th - a) / SHOW, -MAX, MAX); if (who !== 'you') wc.set('you'); put(v); }, r: 24 }], { hint: 'גררו את הלהבה' });
    function step(dt) {
      t += dt; gust = Math.max(0, gust - dt);
      var want = who === 'auto' ? K.clamp(-(1.5 * th + 1.7 * om), -MAX, MAX) : who === 'you' ? ds.value : 0;
      de += K.clamp(want - de, -22 * dt, 22 * dt); if (who === 'auto') put(de);
      /* light air that never stops: this is why the engine moves all the time */
      om += (AIR * K.clamp(th, -45, 45) + ENG * de + (gust > 0 ? 17 * side : 0) + 1.6 * Math.sin(1.7 * t) + 1.3 * Math.sin(3.1 * t + 1)) * dt; th += om * dt;
      if (Math.abs(th) > 80) { th = 80 * (th > 0 ? 1 : -1); fell = true; }
    }
    api.loop(function (dt) { if (fell) return; acc += Math.min(dt, 0.05); if (acc < 0.03) return; step(acc); acc = 0; api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, g = geo(), F = flame(g.len * 0.33), dir = th * D2R, a = dir - de * SHOW * D2R, n = body(g.len * 0.4, 0), wd = g.len * 0.22, f, i;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, g.x, 12, g.x, h - 12, C.line, 1.5, [5, 6]); K.text(ctx, 'הכיוון המתוכנן', g.x + (th > 0 ? -10 : 10), 16, C.muted, K.SMALL, th > 0 ? 'right' : 'left', true);
      if (gust > 0) for (i = 0; i < 3; i++) { var gx = n[0] - side * (g.len * 0.5 + 14), gy = n[1] - 18 + i * 18; K.arrow(ctx, gx, gy, gx + side * 46, gy, C.text, 2.4); }
      /* the flame, tilted with the engine */
      f = ctx.createLinearGradient(F[0][0], F[0][1], F[1][0], F[1][1]); f.addColorStop(0, C.you); f.addColorStop(0.5, C.b + 'cc'); f.addColorStop(1, C.b + '00');
      ctx.save(); ctx.fillStyle = f; ctx.beginPath(); ctx.moveTo(F[0][0] - wd * 0.42 * Math.cos(a), F[0][1] - wd * 0.42 * Math.sin(a)); ctx.lineTo(F[0][0] + wd * 0.42 * Math.cos(a), F[0][1] + wd * 0.42 * Math.sin(a)); ctx.lineTo(F[1][0], F[1][1]); ctx.closePath(); if (!fell) ctx.fill(); ctx.restore();
      H.rocket(ctx, g.x, g.y, g.len, C, dir, 0);
      /* the line of the thrust: when it misses the centre of mass it turns the rocket */
      if (!fell) {
        var up = g.len * 0.66, p = [F[0][0] + up * Math.sin(a), F[0][1] - up * Math.cos(a)]; K.line(ctx, F[0][0], F[0][1], p[0], p[1], C.b, 2, [4, 4]);
        if (Math.abs(th) > 1.5) { var s = th > 0 ? 1 : -1, al = K.clamp(12 + Math.abs(th) * 3, 12, nar ? 56 : 84); K.arrow(ctx, n[0] - s * (al + 6), n[1], n[0] - s * 6, n[1], C.d, 4); K.text(ctx, 'האוויר', n[0] - s * (al + 12), n[1] - 14, C.d, K.SMALL, s > 0 ? 'right' : 'left', true); }
      }
      K.dot(ctx, g.x, g.y, 8, C.bg2 || '#0b1020'); K.ring(ctx, g.x, g.y, 8, C.you, 2.4); K.dot(ctx, g.x, g.y, 3, C.you);
      if (fell || Math.abs(th) < 25) K.text(ctx, 'מרכז הכובד', g.x + (fell ? 10 : (th > 0 ? -1 : 1) * (wd / 2 + 20)), g.y - (fell ? wd / 2 + 20 : 0), C.you, K.SMALL, th > 0 && !fell ? 'right' : 'left', true);
      if (!fell) K.text(ctx, 'הדחף', F[0][0] + (de >= 0 ? -1 : 1) * (wd * 0.9 + 8), F[0][1] + 26, C.b, K.SMALL, de >= 0 ? 'right' : 'left', true);
      if (!fell) hand.paint(ctx, C.b);
      var sec = Math.max(1, Math.round(t)), time = sec === 1 ? 'שנייה' : sec + ' שניות', txt = fell ? (who === 'you' ? 'המשגר התהפך אחרי <b>' + time + '</b>. נסו שוב, עם תיקונים קטנים ומוקדמים.' : 'בלי תיקון המשגר התהפך אחרי <b>' + time + '</b>.')
        : who === 'none' ? 'המנוע ישר ואף אחד לא מתקן. האוויר <b>מגדיל כל סטייה</b>, גם קטנה.'
        : who === 'you' ? 'מחזיקים כבר <b>' + time + '</b>. כשהחרטום בורח ימינה, גררו את הלהבה שמאלה.'
        : 'המחשב מטה את המנוע <b>כל הזמן</b>, מעט לכל צד, והסטייה נשארת קטנה.';
      if (txt !== last) { last = txt; out.set(txt); }
    });
  });
})();
