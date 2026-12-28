/* Chapter 10, topic 3: resolution. Range resolution from the pulse length, pulse compression with a chirp,
   azimuth resolution of a real antenna, and steering a beam with a phased array. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH10, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var RV = 1600;                 // m, the stretch of range shown in t3-range
  var RA = 100;                  // m, where the first target of t3-range sits inside that stretch
  var CH_TMAX = 10;              // microseconds, the longest pulse in t3-chirp (peak heights are drawn relative to it)
  var CH_TAX = 12;               // microseconds, the time axis of the first two panels of t3-chirp
  var CH_X0 = -200, CH_X1 = 500; // m, the range window of the compressed output

  /* A rounded "nice" number at or above v: 1, 2 or 5 times a power of ten. */
  function niceUp(v) { var p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10)), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; }

  /* An illustrative pulse drawn between xa and xb around height y: constant frequency, or rising (a chirp) with a sweep
     that grows with the bandwidth. The real carrier is far faster: this is a picture of the idea, not of the numbers. */
  function wave(ctx, xa, xb, y, amp, color, cycles, sweep, w) {
    var n = Math.max(24, Math.round(Math.abs(xb - xa))), pts = [], k, u, ph;
    for (k = 0; k <= n; k++) {
      u = k / n;
      ph = TAU * cycles * (sweep ? (1 - sweep) * u + sweep * u * u : u);
      pts.push([xa + (xb - xa) * u, y - amp * Math.sin(ph)]);
    }
    H.curve(ctx, pts, color, w || 1.4);
  }

  /* =====================================================================================
     1. Range resolution: two echoes, each as long as the pulse. They are two only if they do not overlap: c tau / 2.
     ===================================================================================== */
  Campus.sim('t3-range', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.5);
    var tau = api.slider({ label: 'משך הפולס', min: 0.1, max: 4, step: 0.1, value: 2, unit: 'מיקרו-שנייה', digits: 1 });
    var dd = api.slider({ label: 'מרחק בין המטרות', min: 0, max: 900, step: 10, value: 200, unit: 'מ\'', digits: 0 });
    var out = api.readout();
    api.note('קטע של 1.6 ק"מ רחוק מהמכ"ם, מחוץ לטווח העיוור. כל הד מצויר כמלבן באורך הפולס, בלי הנחתה ובלי רעש, והמקלט מקבל את הסכום של שניהם.');
    api.onState(function (s) { if (s.tau != null) tau.set(s.tau); if (s.d != null) dd.set(s.d); });
    function lay() { var w = cv.w, h = cv.h, nar = w < 480, low = cv.low; return { x0: nar ? 40 : 70, x1: w - (nar ? 14 : 30), gy: low ? 60 : h * (nar ? 0.3 : 0.34), ty: low ? 186 : h * (nar ? 0.74 : 0.76), hE: nar || low ? 22 : 26, nar: nar }; }
    function xr(L, m) { return L.x0 + (L.x1 - L.x0) * m / RV; }
    function mx(L, x) { return (x - L.x0) / (L.x1 - L.x0) * RV; }
    var hand = api.grab(cv, [
      { at: function () { var L = lay(); return [xr(L, RA + dd.value), L.gy - 16]; },
        set: function (x) { var L = lay(); dd.set(H.step(mx(L, x) - RA, 10, 0, 900)); } },
      { color: C.a, at: function () { var L = lay(); return [xr(L, RA + dd.value + tau.value * H.US_M), L.ty - L.hE / 2]; },
        set: function (x) { var L = lay(); tau.set(H.step((mx(L, x) - RA - dd.value) / H.US_M, 0.1, 0.1, 4)); } }
    ], { hint: 'גררו את המטרה השנייה, או את סוף ההד שלה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), nar = L.nar, ta = tau.value, d = dd.value, res = ta * H.US_M, k;
      ctx.clearRect(0, 0, w, h);
      /* the scene: the radar far away to the left, then a stretch of ground with two targets */
      H.dish(ctx, 16, L.gy - 16, 0, C, nar ? 0.6 : 0.75);
      K.text(ctx, '≈', (16 + L.x0) / 2 + 4, L.gy - 14, C.muted, K.LABEL);
      K.line(ctx, L.x0, L.gy, L.x1, L.gy, C.line, 1);
      for (k = 0; k <= RV; k += 200) { K.line(ctx, xr(L, k), L.gy - 3, xr(L, k), L.gy + 4, C.muted, 1); if (!nar || k % 400 === 0) K.text(ctx, fmt(k), xr(L, k), L.gy + 16, C.muted, K.NUMS); }
      K.text(ctx, 'מטרים מתחילת הקטע', (L.x0 + L.x1) / 2, L.gy + 34, C.muted, K.SMALL, 'center', true);
      H.plane(ctx, xr(L, RA), L.gy - 16, C.c, nar ? 0.7 : 0.85);
      H.plane(ctx, xr(L, RA + d), L.gy - 16 - (d < 60 ? 12 : 0), C.b, nar ? 0.7 : 0.85);
      /* energy in the pulse, at a fixed peak power: proportional to its length */
      var bx1 = L.x1, bx0 = L.x1 - (nar ? 90 : 130), by = nar ? 14 : 16;
      K.text(ctx, 'אנרגיה בפולס', bx0 - 8, by + 4, C.muted, K.SMALL, 'right', true);
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(bx0 + 0.5, by - 2.5, bx1 - bx0, 10); ctx.fillStyle = C.a; ctx.fillRect(bx1 - (bx1 - bx0) * ta / 4, by - 2, (bx1 - bx0) * ta / 4, 9); ctx.restore();
      /* what comes back: each echo lasts as long as the pulse; drawn on the same scale (1 microsecond = 150 m) */
      var y = L.ty, hE = L.hE, a0 = RA, b0 = RA + d;
      K.text(ctx, 'ההדים, לפי זמן החזרה', L.x1, y - 2 * hE - 22, C.muted, K.SMALL, 'right', true);
      ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = C.c; ctx.fillRect(xr(L, a0), y - hE, xr(L, a0 + res) - xr(L, a0), hE);
      ctx.fillStyle = C.b; ctx.fillRect(xr(L, b0), y - hE, xr(L, b0 + res) - xr(L, b0), hE); ctx.restore();
      /* the sum, which is all the receiver gets */
      var pts = [], x, v, N = 400;
      for (k = 0; k <= N; k++) { x = RV * k / N; v = (x >= a0 && x <= a0 + res ? 1 : 0) + (x >= b0 && x <= b0 + res ? 1 : 0); pts.push([xr(L, x), y - v * hE]); }
      H.curve(ctx, pts, C.text, 2);
      K.line(ctx, L.x0, y, L.x1, y, C.muted, 1.2);
      var st = nar ? 2 : 1;
      for (k = 0; k * H.US_M <= RV; k += 1) { K.line(ctx, xr(L, k * H.US_M), y - 3, xr(L, k * H.US_M), y + 3, C.muted, 1); if (k % st === 0) K.text(ctx, String(k), xr(L, k * H.US_M), y + 14, C.muted, K.NUMS); }
      K.text(ctx, 'זמן מתחילת הקטע, מיקרו-שניות', (L.x0 + L.x1) / 2, y + 32, C.muted, K.SMALL, 'center', true);
      var sep = d >= res && d > 0;
      if (d > 0) K.tag(ctx, sep ? 'שני הדים' : 'גוש אחד', xr(L, Math.min(b0 + res, RV) / 2 + a0 / 2), y - (sep ? hE : 2 * hE) - 16, sep ? C.c : C.d, K.SMALL, 'center', true);
      hand.paint(ctx);
      out.set('פולס של <b>' + fmt(ta, 1) + ' מיקרו-שניות</b>: כל הד נמשך אותו זמן, שהם <b>' + fmt(res, 0) + ' מ\'</b> של טווח (חצי מאורך הפולס באוויר, בגלל ההלוך-חזור). ' +
        (d === 0 ? 'שתי המטרות באותו מקום: הד אחד.' : sep ? 'המטרות במרחק <b>' + fmt(d) + ' מ\'</b>, לא פחות מ-' + fmt(res, 0) + ': יש רווח בין ההדים, ו<b>רואים שתי מטרות</b>.' :
          'המטרות במרחק <b>' + fmt(d) + ' מ\'</b>, פחות מ-' + fmt(res, 0) + ': ההדים חופפים, והמקלט רואה <b>גוש אחד ארוך</b>.') +
        ' האנרגיה בפולס יחסית למשך שלו: פולס של ' + fmt(ta, 1) + ' מיקרו-שניות נושא <b>' + fmt(ta / 4 * 100) + '%</b> מהאנרגיה של הארוך ביותר כאן.');
    });
  });

  /* =====================================================================================
     2. Chirp and pulse compression. The matched filter output of a linear chirp of length T and bandwidth B is
        (T - |t|) sinc(pi k t (T - |t|)), k = B / T (the ambiguity function at zero Doppler). Without the chirp (k = 0)
        it is a triangle as long as the pulse. Two echoes are added in power (no interference between them).
     ===================================================================================== */
  Campus.sim('t3-chirp', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.62 : 0.7);
    var bw = api.slider({ label: 'רוחב סרט', min: 1, max: 20, step: 0.5, value: 5, unit: 'מגה-הרץ', digits: 1 });
    var tl = api.slider({ label: 'משך הפולס', min: 1, max: 10, step: 0.5, value: 5, unit: 'מיקרו-שנייה', digits: 1 });
    var dd = api.slider({ label: 'מרחק בין המטרות', min: 5, max: 300, step: 5, value: 60, unit: 'מ\'', digits: 0 });
    var chirp = api.toggle({ label: 'chirp: התדירות עולה לאורך הפולס', value: true });
    var out = api.readout();
    api.note('ציור הגל סכמטי: התדירות האמיתית גבוהה פי אלפים, ומספר המחזורים בציור לא אמיתי. העקומה התחתונה מחושבת במדויק לפולס עם רוחב הסרט והמשך שנבחרו. ההדים שווים בעוצמתם ומתחברים בהספק, בלי התאבכות ביניהם, ובלי רעש.');
    api.onState(function (s) { if (s.B != null) bw.set(s.B); if (s.T != null) tl.set(s.T); if (s.d != null) dd.set(s.d); if (s.chirp != null) chirp.set(!!s.chirp); });
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480;
      /* a low place: the two waves at the left, what is left of them after the compression at the right */
      if (cv.low || h < 300) return { x0: 14, x1: w * 0.47, y1: 48, y2: 130, amp: 26, b: { x0: w * 0.47 + 34, x1: w - 14, y0: 26, y1: h - 52, xmin: CH_X0, xmax: CH_X1, ymin: 0, ymax: 1.08 }, nar: false, low: true };
      /* a wide place that is not high: the three parts stand closer, so that the name of the time axis and the title of the last part keep a line each */
      var near = !nar && h < 440;
      return { x0: nar ? 14 : 30, x1: w - (nar ? 14 : 30), y1: nar ? 50 : near ? 42 : h * 0.11, y2: nar ? 132 : near ? 106 : h * 0.31, amp: nar || near ? 18 : 22,
        b: { x0: nar ? 14 : 30, x1: w - (nar ? 14 : 30), y0: nar ? 232 : near ? 190 : h * 0.5, y1: h - (near ? 54 : 76), xmin: CH_X0, xmax: CH_X1, ymin: 0, ymax: 1.08 }, nar: nar };
    }
    function xt(L, us) { return L.x0 + (L.x1 - L.x0) * us / CH_TAX; }
    function chi(x) {                                   // matched filter output for one point target at range offset x (m)
      var t = Math.abs(2 * x / H.C * 1e6), T = tl.value, k = chirp.value ? bw.value / T : 0;
      return t >= T ? 0 : (T - t) * H.sinc(Math.PI * k * t * (T - t));
    }
    function outAt(x) { var a = chi(x), b = chi(x - dd.value); return Math.sqrt(a * a + b * b) / CH_TMAX; }
    function cycles() { return K.clamp(2.2 * tl.value, 3, 24); }
    function sweep() { return chirp.value ? 0.45 + 0.3 * (bw.value - 1) / 19 : 0; }
    var hand = api.grab(cv, [
      { color: C.a, at: function () { var L = lay(); return [xt(L, tl.value), L.y1]; },
        set: function (x) { var L = lay(); tl.set(H.step((x - L.x0) / (L.x1 - L.x0) * CH_TAX, 0.5, 1, 10)); } },
      { color: C.b, at: function () { var L = lay(), P = H.plot(L.b); return [P.X(dd.value), L.b.y1 + 9]; },
        set: function (x) { var L = lay(), P = H.plot(L.b); dd.set(H.step(P.XI(x), 5, 5, 300)); } }
    ], { hint: 'גררו את סוף הפולס, או את המטרה השנייה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), nar = L.nar, T = tl.value, B = bw.value, d = dd.value, k;
      ctx.clearRect(0, 0, w, h);
      var cyc = cycles(), sw = sweep(), dt = 2 * d / H.C * 1e6;
      /* panel 1: the pulse that goes out */
      K.text(ctx, chirp.value ? 'הפולס המשודר: התדירות עולה' : 'הפולס המשודר: תדירות קבועה', L.x1, L.y1 - L.amp - 12, C.text, K.SMALL, 'right', true);
      K.line(ctx, L.x0, L.y1, L.x1, L.y1, C.line, 1);
      wave(ctx, xt(L, 0), xt(L, T), L.y1, L.amp, C.a, cyc, sw, 1.6);
      /* panel 2: the two echoes, overlapping */
      K.text(ctx, 'ההד משתי המטרות, לפני עיבוד', L.x1, L.y2 - L.amp - 12, C.text, K.SMALL, 'right', true);
      ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = C.c; ctx.fillRect(xt(L, 0), L.y2 - L.amp, xt(L, T) - xt(L, 0), 2 * L.amp);
      ctx.fillStyle = C.b; ctx.fillRect(xt(L, dt), L.y2 - L.amp, xt(L, T + dt) - xt(L, dt), 2 * L.amp); ctx.restore();
      wave(ctx, xt(L, 0), xt(L, T), L.y2, L.amp * 0.8, C.c + 'cc', cyc, sw, 1.2);
      wave(ctx, xt(L, dt), xt(L, T + dt), L.y2, L.amp * 0.8, C.b + 'cc', cyc, sw, 1.2);
      K.line(ctx, L.x0, L.y2 + L.amp + 4, L.x1, L.y2 + L.amp + 4, C.muted, 1);
      for (k = 0; k <= CH_TAX; k += 2) { K.line(ctx, xt(L, k), L.y2 + L.amp + 1, xt(L, k), L.y2 + L.amp + 7, C.muted, 1); K.text(ctx, String(k), xt(L, k), L.y2 + L.amp + 18, C.muted, K.NUMS); }
      K.text(ctx, 'זמן, מיקרו-שניות', (L.x0 + L.x1) / 2, L.y2 + L.amp + 34, C.muted, K.SMALL, 'center', true);
      /* panel 3: after compression (correlation with a copy of the pulse) */
      var o = L.b, P = H.plot(o), pts = [], x, N = 500;
      K.text(ctx, o.x1 - o.x0 < 220 ? 'אחרי דחיסה' : 'אחרי דחיסה: קורלציה עם עותק של הפולס', o.x1, o.y0 - 12, C.text, K.SMALL, 'right', true);
      H.frame(ctx, o, C);
      for (k = -200; k <= 500; k += 100) { K.line(ctx, P.X(k), o.y1, P.X(k), o.y1 + 4, C.muted, 1); if (!(nar || L.low) || k % 200 === 0) K.text(ctx, String(k), P.X(k), o.y1 + 26, C.muted, K.NUMS); }
      K.text(ctx, 'טווח, מטרים', (o.x0 + o.x1) / 2, o.y1 + 40, C.muted, K.SMALL, 'center', true);
      var pa = [], pb = [];
      for (k = 0; k <= N; k++) {
        x = CH_X0 + (CH_X1 - CH_X0) * k / N;
        pts.push([P.X(x), P.Y(outAt(x))]); pa.push([P.X(x), P.Y(Math.abs(chi(x)) / CH_TMAX)]); pb.push([P.X(x), P.Y(Math.abs(chi(x - d)) / CH_TMAX)]);
      }
      H.curve(ctx, pa, C.c + '66', 1.2, [4, 3]); H.curve(ctx, pb, C.b + '66', 1.2, [4, 3]);
      H.curve(ctx, pts, C.text, 2.2);
      /* the targets: where they really are */
      [[0, C.c], [d, C.b]].forEach(function (q) { var X = P.X(q[0]); ctx.save(); ctx.fillStyle = q[1]; ctx.beginPath(); ctx.moveTo(X, o.y1 + 2); ctx.lineTo(X - 5, o.y1 + 11); ctx.lineTo(X + 5, o.y1 + 11); ctx.closePath(); ctx.fill(); ctx.restore(); });
      hand.paint(ctx);
      var resC = H.C / (2 * B * 1e6), resP = Math.round(T * H.US_M / 5) * 5, res = chirp.value ? resC : resP, sep = d >= res;
      out.set((chirp.value ?
        'chirp של <b>' + fmt(T, 1) + ' מיקרו-שניות</b> שסורק <b>' + fmt(B, 1) + ' מגה-הרץ</b>. אחרי הקורלציה כל הד נדחס לפסגה ברוחב <b>' + fmt(resC, resC < 10 ? 1 : 0) + ' מ\'</b>, שהם <span class=\'c-a\'>c</span> חלקי <span class=\'c-a\'>2B</span>, במקום <b>' + fmt(resP) + ' מ\'</b> של פולס פשוט באותו משך: <b>דחיסה ' + H.times(B * T) + '</b>. ' :
        'פולס פשוט של <b>' + fmt(T, 1) + ' מיקרו-שניות</b> בתדירות קבועה. הקורלציה לא מחדדת אותו: כל הד נשאר רחב, והרזולוציה <b>' + fmt(resP) + ' מ\'</b>. ') +
        'המטרות במרחק <b>' + fmt(d) + ' מ\'</b>: ' + (sep ? '<b>שתי פסגות נפרדות</b>.' : '<b>הפסגות מתמזגות</b>.') +
        ' גובה הפסגה גדל עם משך הפולס: יותר אנרגיה, הד בולט יותר מעל הרעש.');
    });
  });

  /* =====================================================================================
     3. Azimuth resolution of a real antenna: the beam is about lambda / D wide, so at range R it covers R lambda / D.
        Seen from above; range is not to scale, the azimuth axis is.
     ===================================================================================== */
  Campus.sim('t3-azimuth', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.15 : 0.56);
    var dl = H.logSlider(api, { label: 'אורך האנטנה', min: 0.5, max: 20000, value: H.S1.L, unit: 'מ\'', format: function (x) { return x >= 1000 ? fmt(x / 1000, x < 10000 ? 1 : 0) + ' אלף' : fmt(x, x < 10 ? 1 : 0); } });
    var rr = H.logSlider(api, { label: 'טווח', min: 1, max: 1000, value: 850, unit: 'ק"מ', format: function (x) { return fmt(x, x < 10 ? 1 : 0); } });
    var band = api.choice({ label: 'אורך גל', value: 'C', options: [{ value: 'X', label: 'X, ‏3.1 ס"מ' }, { value: 'C', label: 'C, ‏5.5 ס"מ' }, { value: 'L', label: 'L, ‏24 ס"מ' }] });
    var sp = H.logSlider(api, { label: 'מרחק בין המטרות', min: 0.5, max: 50000, value: 2000, unit: 'מ\'', format: function (x) { return x >= 1000 ? fmt(x / 1000, x < 10000 ? 1 : 0) + ' אלף' : fmt(x, x < 10 ? 1 : 0); } });
    var out = api.readout();
    api.note('מבט מלמעלה. הטווח לא בקנה מידה, ציר האזימוט כן. רוחב האלומה λ/D בלי מקדם, והבהירות בתמונה לפי תבנית האנטנה, כמו בהדמיית האונות בנושא 1.');
    api.onState(function (s) { if (s.D != null) dl.set(s.D); if (s.R != null) rr.set(s.R); if (s.band) band.set(s.band); if (s.s != null) sp.set(s.s); });
    var view = 0;
    function foot() { return rr.value * 1000 * H.BANDS[band.value].lam / dl.value; }
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480;
      return { xa: nar ? 26 : 50, xr: w * (nar ? 0.5 : 0.52), xp0: w * (nar ? 0.5 : 0.52) + 16, xp1: w - (nar ? 12 : 30), yc: h * 0.5 - 4, half: h * 0.5 - 40, nar: nar };
    }
    function scaleNow() { if (!hand || !hand.held || !view) view = niceUp(Math.max(foot() * 0.75, sp.value * 0.62)); return view; }
    function antLen(L, D) { return 10 + (2 * L.half - 10) * Math.log(D / 0.5) / Math.log(40000); }
    var hand = null;
    hand = api.grab(cv, [
      { color: C.b, at: function () { var L = lay(), W = view || scaleNow(); return [L.xr, L.yc - sp.value / 2 * L.half / W]; },
        set: function (x, y) { var L = lay(), W = view; sp.set(K.clamp(H.tidy2(Math.max(0.5, 2 * (L.yc - y) / L.half * W)), 0.5, Math.min(50000, 1.9 * W))); } },
      { color: C.a, at: function () { var L = lay(); return [L.xa, L.yc - antLen(L, dl.value) / 2]; },
        set: function (x, y) { var L = lay(), la = K.clamp(2 * (L.yc - y), 10, 2 * L.half); dl.set(K.clamp(H.tidy2(0.5 * Math.pow(40000, (la - 10) / (2 * L.half - 10))), 0.5, 20000)); } }
    ], { hint: 'גררו את המטרה העליונה, או את קצה האנטנה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), nar = L.nar, F = foot(), W = scaleNow(), s = sp.value, px = L.half / W, k;
      ctx.clearRect(0, 0, w, h);
      function ya(m) { return L.yc - m * px; }
      /* the beam: from the antenna to the footprint at range R */
      var fh = Math.min(F / 2 * px, L.half + 30), la = antLen(L, dl.value);
      H.fill(ctx, [[L.xa + 4, L.yc], [L.xr, L.yc - fh], [L.xr, L.yc + fh]], C.a + '30');
      K.line(ctx, L.xa + 4, L.yc, L.xr, L.yc - fh, C.a + '99', 1); K.line(ctx, L.xa + 4, L.yc, L.xr, L.yc + fh, C.a + '99', 1);
      ctx.save(); ctx.fillStyle = C.text; ctx.fillRect(L.xa - 3, L.yc - la / 2, 6, la); ctx.restore();
      K.text(ctx, 'אנטנה', L.xa + 8, L.yc + la / 2 + (la > 2 * L.half - 30 ? -6 : 12), C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'R = ' + fmt(rr.value, rr.value < 10 ? 1 : 0) + ' ק"מ', (L.xa + L.xr) / 2 + 10, L.yc - 8, C.a, K.NUMS);
      K.text(ctx, '(לא בקנה מידה)', (L.xa + L.xr) / 2 + 10, L.yc + 10, C.muted, K.SMALL, 'center', true);
      /* the azimuth ruler at range R, with the footprint and the two targets */
      K.line(ctx, L.xr, L.yc - L.half, L.xr, L.yc + L.half, C.muted, 1.2);
      [-1, -0.5, 0, 0.5, 1].forEach(function (f) { K.line(ctx, L.xr - 4, ya(f * W), L.xr + 4, ya(f * W), C.muted, 1); });
      K.text(ctx, H.len(W), L.xr - 6, ya(W), C.muted, K.NUMS, 'right');
      K.text(ctx, H.len(W), L.xr - 6, ya(-W), C.muted, K.NUMS, 'right');
      if (fh < L.half + 20) { K.line(ctx, L.xr - 10, L.yc - fh, L.xr - 10, L.yc + fh, C.a, 2); }
      K.dot(ctx, L.xr, ya(-s / 2), 5, C.c); K.dot(ctx, L.xr, ya(s / 2), 5, C.b);
      /* the image: brightness along the azimuth, as the beam sweeps over the two targets */
      K.text(ctx, nar ? 'התמונה' : 'התמונה: בהירות לאורך האזימוט', L.xp1, L.yc - L.half - 16, C.text, K.SMALL, 'right', true);
      K.line(ctx, L.xp0, L.yc - L.half, L.xp0, L.yc + L.half, C.line, 1);
      var pts = [], N = 300, m, v;
      for (k = 0; k <= N; k++) {
        m = W * (1 - 2 * k / N);
        v = Math.pow(H.sinc(Math.PI * (m - s / 2) / F), 2) + Math.pow(H.sinc(Math.PI * (m + s / 2) / F), 2);
        pts.push([L.xp0 + (L.xp1 - L.xp0) * v / 2.05, ya(m)]);
      }
      H.curve(ctx, pts, C.text, 2);
      hand.paint(ctx);
      var lam = H.BANDS[band.value].lam, sep = s >= F, need = rr.value * 1000 * lam, deg = lam / dl.value * R2D;
      out.set('אנטנה של <b>' + H.len(dl.value) + '</b> בגל של ' + H.len(lam) + ': האלומה ברוחב <b>' + fmt(deg, K.clamp(1 - Math.floor(Math.log(deg) / Math.LN10), 0, 7)) + '°</b>. ב-' + fmt(rr.value, rr.value < 10 ? 1 : 0) +
        ' ק"מ היא מכסה <b>' + H.len(F) + '</b> לאורך הכיוון, וזו רזולוציית האזימוט. ' +
        (sep ? 'המטרות במרחק ' + H.len(s) + ': <b>שתי פסגות</b>.' : 'המטרות במרחק ' + H.len(s) + ', פחות מזה: <b>כתם אחד</b>.') +
        ' כדי להבחין כאן בפרטים של מטר אחד צריך אנטנה באורך <b>' + H.len(need, need < 1000 ? 1 : need < 100000 ? 1 : 0) + '</b>.');
    });
  });

  /* =====================================================================================
     4. Phased array: N small antennas half a wavelength apart. A fixed phase step between neighbours turns the beam:
        sin(theta) = dphi / pi. Wavefronts drawn as circles from each element (Huygens); the beam pattern on top.
     ===================================================================================== */
  Campus.sim('t3-phased', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.0 : 0.56), t = 0;
    var nn = api.slider({ label: 'מספר רכיבים', min: 4, max: 32, step: 1, value: 16, digits: 0 });
    var ph = api.slider({ label: 'הפרש פאזה בין שכנים', min: -180, max: 180, step: 1, value: 60, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('המרווח בין הרכיבים חצי אורך גל. כל רכיב משדר גלים עגולים, והם מתחברים לחזית ישרה בכיוון האלומה. ההנפשה מואטה מאוד. העקומה הצהובה היא עוצמת האלומה לפי הכיוון.');
    api.onState(function (s) { if (s.N != null) nn.set(s.N); if (s.dphi != null) ph.set(s.dphi); });
    function lay() { var w = cv.w, h = cv.h, nar = w < 480, N = nn.value, spc = Math.min((h - 70) / N, nar ? 12 : 16); return { xa: nar ? 22 : 40, yc: h / 2, spc: spc, Rp: Math.min(w - (nar ? 22 : 40) - 30, h / 2 - 16), nar: nar }; }
    function th0() { return Math.asin(K.clamp(ph.value / 180, -1, 1)); }
    function af(th) { var N = nn.value, psi = Math.PI * Math.sin(th) - ph.value * D2R, den = N * Math.sin(psi / 2); return Math.abs(den) < 1e-9 ? 1 : Math.pow(Math.sin(N * psi / 2) / den, 2); }
    var hand = api.grab(cv, [{ color: C.you, at: function () { var L = lay(), a = th0(); return [L.xa + L.Rp * Math.cos(a), L.yc - L.Rp * Math.sin(a)]; },
      set: function (x, y) { var L = lay(), a = Math.atan2(L.yc - y, Math.max(1, x - L.xa)); ph.set(H.step(180 * Math.sin(a), 1, -180, 180)); } }], { hint: 'גררו את קצה האלומה' });
    api.loop(function (dt) { t = ((t + dt * 0.7) % 1000 + 1000) % 1000; api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), N = nn.value, dp = ph.value, lam = 2 * L.spc, k, m, r, yn;
      ctx.clearRect(0, 0, w, h);
      /* wavefronts: element n lags n * dphi behind; its circles are smaller by that fraction of a wavelength */
      var rmax = Math.hypot(w - L.xa, h / 2);
      ctx.save(); ctx.lineWidth = 1; ctx.strokeStyle = C.a; ctx.globalAlpha = Math.min(0.35, 2.2 / N);
      for (k = 0; k < N; k++) {
        yn = L.yc + ((N - 1) / 2 - k) * L.spc;                    // element 0 at the bottom, element N-1 at the top
        for (m = 0; m * lam < rmax + lam; m++) {
          r = (m + (t % 1) - k * dp / 360) * lam; if (r <= 0 || r > rmax) continue;
          ctx.beginPath(); ctx.arc(L.xa, yn, r, -Math.PI / 2, Math.PI / 2); ctx.stroke();
        }
      }
      ctx.restore();
      /* the beam pattern */
      var pts = [], a;
      for (k = 0; k <= 360; k++) { a = -Math.PI / 2 + Math.PI * k / 360; r = L.Rp * af(a); pts.push([L.xa + r * Math.cos(a), L.yc - r * Math.sin(a)]); }
      H.fill(ctx, [[L.xa, L.yc]].concat(pts), C.you + '22'); H.curve(ctx, pts, C.you, 1.8);
      var a0 = th0();
      K.line(ctx, L.xa, L.yc, L.xa + L.Rp * Math.cos(a0), L.yc - L.Rp * Math.sin(a0), C.you + '88', 1, [4, 4]);
      K.line(ctx, L.xa, L.yc, L.xa + L.Rp, L.yc, C.muted + '88', 1, [2, 5]);
      /* the elements, coloured by their phase */
      for (k = 0; k < N; k++) { yn = L.yc + ((N - 1) / 2 - k) * L.spc; K.dot(ctx, L.xa, yn, Math.max(2.5, Math.min(5, L.spc * 0.35)), H.hue(-k * dp * D2R, 75, 60)); }
      if (!L.nar) K.text(ctx, 'ניצב למערך', L.xa + L.Rp + 6, L.yc + 14, C.muted, K.SMALL, 'right', true);
      hand.paint(ctx);
      var bw = 2 / (N * Math.max(0.05, Math.cos(a0))) * R2D;
      out.set('הפרש פאזה של <b><span dir="ltr">' + dp + '°</span></b> בין כל שני רכיבים שכנים: האלומה פונה <b>' + fmt(Math.abs(a0 * R2D), 1) + '°</b> ' + (dp === 0 ? 'ישר קדימה, בניצב למערך' : dp > 0 ? 'מעלה מהניצב' : 'מטה מהניצב') +
        '. רוחב האלומה כ-<b>' + fmt(bw, 1) + '°</b>' + (Math.abs(a0) > 0.5 ? ', רחב יותר מאשר בניצב, כי מהצד המערך נראה קצר יותר' : '') + '. שום חלק לא זז: רק הפאזות השתנו.');
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* A chirp, and what is left of it after correlation with a copy: one narrow peak. */
  Campus.gloss('g-chirp', function (host, api) {
    var C = api.colors, cv = api.canvas(0.72);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, x0 = 12, x1 = w - 12, y1 = h * 0.3, y2 = h - 10, k, pts = [], u;
      ctx.clearRect(0, 0, w, h);
      K.text(ctx, 'פולס ארוך, התדירות עולה', x1, 12, C.a, K.SMALL, 'right', true);
      wave(ctx, x0 + 6, x1 - 6, y1, h * 0.1, C.a, 14, 0.55, 1.6);
      K.arrow(ctx, w / 2, y1 + h * 0.15, w / 2, y2 - h * 0.34, C.muted, 1.4);
      K.text(ctx, 'קורלציה עם עותק', w / 2 - 8, (y1 + h * 0.15 + y2 - h * 0.34) / 2, C.muted, K.SMALL, 'right', true);
      K.line(ctx, x0, y2, x1, y2, C.line, 1);
      for (k = 0; k <= 300; k++) { u = (k / 300 - 0.5) * 24; pts.push([x0 + (x1 - x0) * k / 300, y2 - h * 0.3 * Math.abs(H.sinc(Math.PI * u))]); }
      H.curve(ctx, pts, C.you, 2);
      K.text(ctx, 'פסגה צרה: \u2066c/(2B)\u2069', w / 2 + 14, y2 - h * 0.2, C.you, K.SMALL, 'left', true);
    });
  });
  /* A real beam: the footprint grows with range, R lambda / D. */
  Campus.gloss('g-beam', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, xa = 24, yc = h / 2, x1 = w * 0.45, x2 = w * 0.86, s = h * 0.09;
      ctx.clearRect(0, 0, w, h);
      H.fill(ctx, [[xa, yc], [x2, yc - 2 * s], [x2, yc + 2 * s]], C.a + '30');
      K.line(ctx, xa, yc, x2, yc - 2 * s, C.a, 1); K.line(ctx, xa, yc, x2, yc + 2 * s, C.a, 1);
      ctx.save(); ctx.fillStyle = C.text; ctx.fillRect(xa - 3, yc - 12, 6, 24); ctx.restore();
      K.text(ctx, 'D', xa, yc + 24, C.text, K.NUMS);
      K.line(ctx, x1, yc - s, x1, yc + s, C.b, 2.5); K.line(ctx, x2, yc - 2 * s, x2, yc + 2 * s, C.b, 2.5);
      K.text(ctx, 'R·λ/D', x1, yc - s - 12, C.b, K.NUMS); K.text(ctx, '2R·λ/D', x2, yc - 2 * s - 12, C.b, K.NUMS);
      K.text(ctx, 'R', x1, yc + s + 16, C.muted, K.NUMS); K.text(ctx, '2R', x2, yc + 2 * s + 16, C.muted, K.NUMS);
    });
  });
})();
