/* Chapter 10, topic 5: reading a SAR image. Range ordering, shadow, foreshortening and layover over a mountain or a building;
   what makes a pixel bright; speckle and multilooking. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH10, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var MT = { W: 10000, xl: 0.45, xr: 0.85, hmax: 2000 };    // m: the mountain scene, base 4.5 to 8.5 km, peak up to 2 km
  var BD = { W: 320, x0: 170, x1: 215, hmax: 80 };          // m: the building scene, a 45 m wide building up to 80 m tall
  var INC_MIN = 25, INC_MAX = 60;                          // deg, incidence angles in t5-relief

  /* =====================================================================================
     The relief model. A terrain profile (polyline) lit by plane waves from the left at incidence th (deg).
     Each point maps to slant range s = x sin(th) - z cos(th); the image is drawn against xg = s / sin(th), so flat ground
     lands where it is. Brightness: cos^2 of the local incidence, times the length that falls into each image cell; nothing
     from faces turned away or hidden behind higher ground (shadow). A building adds a double bounce at the foot of its wall.
     ===================================================================================== */
  function profile(mode, f, pf) {
    if (mode === 'building') { var hb = f * BD.hmax; return { W: BD.W, pts: [[0, 0], [BD.x0, 0], [BD.x0, hb], [BD.x1, hb], [BD.x1, 0], [BD.W, 0]], h: hb }; }
    var xl = MT.xl * MT.W, xr = MT.xr * MT.W, xp = xl + (xr - xl) * pf, hp = f * MT.hmax;
    return { W: MT.W, pts: [[0, 0], [xl, 0], [xp, hp], [xr, 0], [MT.W, 0]], h: hp, xp: xp, xl: xl, xr: xr };
  }
  function image(P, th, nb, dbl) {
    var t = th * D2R, st = Math.sin(t), ct = Math.cos(t), cot = ct / st, rx = -st, rz = ct, bins = new Float64Array(nb);
    var umax = -1e18, k, j, n, a, b, dx, dz, L, nx, nz, c, x, z, u, xg, bi, fr, W = P.W, step = W / (nb * 16);
    for (k = 0; k + 1 < P.pts.length; k++) {
      a = P.pts[k]; b = P.pts[k + 1]; dx = b[0] - a[0]; dz = b[1] - a[1]; L = Math.hypot(dx, dz); if (L < 1e-9) continue;
      nx = -dz / L; nz = dx / L; c = nx * rx + nz * rz; n = Math.max(1, Math.ceil(L / step));
      for (j = 0; j < n; j++) {
        x = a[0] + dx * (j + 0.5) / n; z = a[1] + dz * (j + 0.5) / n; u = z + x * cot;
        var shadowed = u < umax - 1e-6; if (u > umax) umax = u;
        xg = x - z * cot; fr = xg / W * nb - 0.5; bi = Math.floor(fr); fr -= bi;
        if (c > 0 && !shadowed) {
          if (bi >= 0 && bi < nb) bins[bi] += (1 - fr) * c * c * (L / n);
          if (bi + 1 >= 0 && bi + 1 < nb) bins[bi + 1] += fr * c * c * (L / n);
        }
      }
    }
    if (dbl) { bi = Math.floor(BD.x0 / W * nb); if (bi >= 0 && bi < nb) bins[bi] += 8 * W / nb; if (bi > 0) bins[bi - 1] += 3 * W / nb; }
    var flat = ct * ct * (W / nb);
    for (k = 0; k < nb; k++) bins[k] = bins[k] / flat;          // 1 = flat ground at this incidence
    return { I: bins, cot: cot };
  }

  /* =====================================================================================
     1. Relief: a mountain or a building, its image strip below, and the lines of equal range that carry each point down
        to its place in the image.
     ===================================================================================== */
  Campus.sim('t5-relief', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.6);
    var mode = api.choice({ label: 'מה בשטח', value: 'mountain', options: [{ value: 'mountain', label: 'הר' }, { value: 'building', label: 'בניין' }],
      onChange: function () { if (hg) hg.set(hg.value); } });          // the height slider shows metres of the mountain or of the building
    var inc = api.slider({ label: 'זווית פגיעה', min: INC_MIN, max: INC_MAX, step: 1, value: 40, unit: '°', digits: 0 });
    var hg = api.slider({ label: 'גובה', min: 0.05, max: 1, step: 0.01, value: 0.8, unit: '',
      format: function (v) { return fmt(v * (mode.value === 'building' ? BD.hmax : MT.hmax)) + ' מ\''; } });
    var pf = 0.7;                                          // where the peak sits between the two feet of the mountain (0 to 1)
    var out = api.readout();
    api.note('חתך בקנה מידה (בלי הגזמה בגובה). המכ"ם רחוק משמאל, והגלים מגיעים כגל מישורי. הבהירות בתמונה יחסית: לפי הזווית שבה כל משטח פונה אל המכ"ם ולפי כמה מהקרקע נדחס לכל פיקסל.');
    api.onState(function (s) { if (s.mode) mode.set(s.mode); if (s.inc != null) inc.set(s.inc); if (s.h != null) hg.set(s.h); if (s.pf != null) { pf = s.pf; api.redraw(); } });
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480, x0 = nar ? 10 : 24, x1 = w - (nar ? 10 : 24), P = profile(mode.value, hg.value, pf);
      var k = (x1 - x0) / P.W, gy = h * (nar ? 0.5 : 0.55);
      return { x0: x0, x1: x1, k: k, gy: gy, iy: gy + (nar ? 46 : 56), ih: nar ? 24 : 30, P: P, nar: nar };
    }
    function sx(L, x) { return L.x0 + x * L.k; }
    function sy(L, z) { return L.gy - z * L.k; }
    var hand = api.grab(cv, [
      { at: function () { var L = lay(), P = L.P; return mode.value === 'building' ? [sx(L, BD.x0), sy(L, P.h)] : [sx(L, P.xp), sy(L, P.h)]; },
        set: function (x, y) {
          var L = lay(), P = L.P, top = (L.gy - y) / L.k;
          if (mode.value === 'building') { hg.set(H.step(top / BD.hmax, 0.01, 0.05, 1)); return; }
          hg.set(H.step(top / MT.hmax, 0.01, 0.05, 1));
          pf = K.clamp(((x - L.x0) / L.k - P.xl) / (P.xr - P.xl), 0.1, 0.9); api.redraw();
        } },
      { color: C.a, at: function () { var L = lay(), t = inc.value * D2R, cx = (L.x0 + L.x1) / 2, R = Math.min(L.gy - 18, (L.x1 - L.x0) * 0.45); return [cx - R * Math.sin(t), L.gy - R * Math.cos(t)]; },
        set: function (x, y) { var L = lay(), cx = (L.x0 + L.x1) / 2, a = Math.atan2(cx - x, L.gy - y) * R2D; inc.set(H.step(a, 1, INC_MIN, INC_MAX)); } }
    ], { hint: 'גררו את הפסגה, או את הקרן מהמכ"ם' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), P = L.P, nar = L.nar, th = inc.value, t = th * D2R, k, j;
      ctx.clearRect(0, 0, w, h);
      var nb = Math.round((L.x1 - L.x0) / 2), im = image(P, th, nb, mode.value === 'building'), cot = im.cot;
      /* incoming waves: parallel rays from the upper left */
      var cx = (L.x0 + L.x1) / 2, R = Math.min(L.gy - 18, (L.x1 - L.x0) * 0.45);
      K.arrow(ctx, cx - R * Math.sin(t), L.gy - R * Math.cos(t), cx - R * 0.55 * Math.sin(t), L.gy - R * 0.55 * Math.cos(t), C.a, 1.8);
      for (j = -2; j <= 2; j++) { if (!j) continue; var ox = j * 60 * Math.cos(t), oy = j * 60 * Math.sin(t); K.line(ctx, cx - R * Math.sin(t) + ox, L.gy - R * Math.cos(t) + oy, cx - R * 0.7 * Math.sin(t) + ox, L.gy - R * 0.7 * Math.cos(t) + oy, C.a + '55', 1.2); }
      K.text(ctx, 'מהמכ"ם', cx - R * Math.sin(t) - 16, L.gy - R * Math.cos(t) + 18, C.a, K.SMALL, 'right', true);
      /* the ground and the terrain, the shadow on the ground behind it */
      var pts = P.pts.map(function (p) { return [sx(L, p[0]), sy(L, p[1])]; });
      H.fill(ctx, pts.concat([[sx(L, P.W), L.gy + 6], [sx(L, 0), L.gy + 6]]), C.b + '22');
      H.curve(ctx, pts, C.b, 2.2);
      /* the parts in shadow: walk along the profile again */
      var umax = -1e18, a, b, n, x, z, u, sh = [];
      for (k = 0; k + 1 < P.pts.length; k++) {
        a = P.pts[k]; b = P.pts[k + 1]; n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / (P.W / 600)));
        for (j = 0; j <= n; j++) { x = a[0] + (b[0] - a[0]) * j / n; z = a[1] + (b[1] - a[1]) * j / n; u = z + x * cot; if (u < umax - 1e-6) sh.push([sx(L, x), sy(L, z)]); else umax = u; }
      }
      sh.forEach(function (p) { K.dot(ctx, p[0], p[1], 1.6, '#000000'); });
      /* lines of equal range through the key points, down to the ground and on to the image */
      var keys = mode.value === 'building' ? [[BD.x0, 0, C.c], [BD.x0, P.h, C.you], [BD.x1, P.h, C.d]] : [[P.xl, 0, C.c], [P.xp, P.h, C.you], [P.xr, 0, C.d]];
      keys.forEach(function (q) { var xg = q[0] - q[1] * cot; K.line(ctx, sx(L, q[0]), sy(L, q[1]), sx(L, xg), L.gy, q[2] + 'aa', 1.2, [4, 3]); K.line(ctx, sx(L, xg), L.gy, sx(L, xg), L.iy - 4, q[2] + '66', 1, [2, 3]); K.dot(ctx, sx(L, q[0]), sy(L, q[1]), 3.5, q[2]); });
      /* the image strip */
      K.text(ctx, nar ? 'התמונה, לפי מרחק מהמכ"ם' : 'התמונה: כל נקודה במקום שקובע המרחק שלה מהמכ"ם', L.x1, L.iy - 14, C.text, K.SMALL, 'right', true);
      for (k = 0; k < nb; k++) { var g = Math.round(255 * Math.min(1, Math.pow(Math.max(0, im.I[k]) * 0.42, 0.7))); ctx.fillStyle = 'rgb(' + g + ',' + g + ',' + g + ')'; ctx.fillRect(L.x0 + k * 2, L.iy, 2.2, L.ih); }
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(L.x0 + 0.5, L.iy + 0.5, L.x1 - L.x0, L.ih); ctx.restore();
      keys.forEach(function (q) { var xg = q[0] - q[1] * cot; if (xg >= 0 && xg <= P.W) { var X = sx(L, xg); ctx.save(); ctx.fillStyle = q[2]; ctx.beginPath(); ctx.moveTo(X, L.iy + L.ih + 2); ctx.lineTo(X - 5, L.iy + L.ih + 11); ctx.lineTo(X + 5, L.iy + L.ih + 11); ctx.closePath(); ctx.fill(); ctx.restore(); } });
      /* labels under the strip */
      var lab = [], fa, ba;
      if (mode.value === 'building') {
        lab.push(['הטלה', (BD.x0 - P.h * cot + BD.x0) / 2, C.you]);
        lab.push(['צל', (Math.max(BD.x0, BD.x1 - P.h * cot) + BD.x1 + P.h * Math.tan(t)) / 2, C.muted]);
      } else {
        fa = Math.atan2(P.h, P.xp - P.xl) * R2D; ba = Math.atan2(P.h, P.xr - P.xp) * R2D;
        lab.push([fa > th ? 'הטלה' : 'קיצור', (P.xl + P.xp - P.h * cot) / 2, C.you]);
        if (ba > 90 - th) lab.push(['צל', (Math.max(P.xl, P.xp - P.h * cot) + P.xp + P.h * Math.tan(t)) / 2, C.muted]);
      }
      lab.forEach(function (q) { if (q[1] > 0 && q[1] < P.W) K.text(ctx, q[0], sx(L, q[1]), L.iy + L.ih + (nar ? 21 : 24), q[2], K.SMALL, 'center', true); });
      hand.paint(ctx);
      /* words */
      if (mode.value === 'building') {
        out.set('בניין בגובה <b>' + fmt(P.h) + ' מ\'</b>, זווית פגיעה <b>' + th + '°</b>. הגג קרוב למכ"ם יותר מבסיס הקיר, ולכן הקיר והגג מופיעים <b>לפני הבסיס</b>, <b>' + fmt(P.h * cot) + ' מ\'</b> לכיוון המכ"ם: הבניין "שוכב" אל המכ"ם (<b>הטלה</b>). ' +
          'בבסיס הקיר, הפינה בין הקיר לקרקע מחזירה את הגל ישר חזרה: <b>קו בוהק</b>. מאחורי הבניין, <b>צל</b> באורך <b>' + fmt(P.h * Math.tan(t)) + ' מ\'</b>, שחור לגמרי.');
      } else {
        var lyr = fa > th, shd = ba > 90 - th, img = (P.xp - P.h * cot) - P.xl;
        out.set('מדרון קדמי של <b>' + fmt(fa) + '°</b>, מדרון אחורי של <b>' + fmt(ba) + '°</b>, זווית פגיעה <b>' + th + '°</b>. ' +
          (lyr ? 'המדרון הקדמי תלול מזווית הפגיעה: הפסגה קרובה למכ"ם יותר מהבסיס, ומופיעה <b>לפניו</b> בתמונה, <b>' + H.len(-img) + '</b> לכיוון המכ"ם (<b>הטלה</b>). ' :
            'המדרון הקדמי, <b>' + H.len(P.xp - P.xl) + '</b> על הקרקע, נדחס בתמונה ל-<b>' + H.len(Math.max(1, img)) + '</b> ובוהק (<b>קיצור חזיתי</b>). ') +
          (shd ? 'המדרון האחורי תלול מ-<b>' + (90 - th) + '°</b>: הגל לא מגיע אליו, והוא <b>שחור</b> (<b>צל</b>).' : 'המדרון האחורי מואר, אבל בזווית חדה, ולכן כהה יותר.'));
      }
    });
  });

  /* =====================================================================================
     2. What makes a pixel bright: a qualitative model. Rough or smooth compared with the wavelength (Rayleigh criterion
        h < lambda / (8 cos th)), volume scattering in a forest, double bounce in a city. Relative values only.
     ===================================================================================== */
  var SURF = [
    { id: 'calm', he: 'מים שקטים', h: 0.05 },
    { id: 'wind', he: 'מים ברוח', h: 1.0 },
    { id: 'road', he: 'כביש', h: 0.3 },
    { id: 'field', he: 'שדה חרוש', h: 3 },
    { id: 'forest', he: 'יער', vol: { X: 0.4, C: 0.45, L: 0.55 } },
    { id: 'city', he: 'עיר', dbl: true }
  ];
  function rayleigh(lamCm, th) { return lamCm / (8 * Math.cos(th * D2R)); }
  function bright(s, band, th) {
    var lam = H.BANDS[band].lam * 100, c = Math.cos(th * D2R);
    if (s.dbl) return 0.95;
    if (s.vol) return s.vol[band] * (0.85 + 0.15 * c);
    var rho = s.h / rayleigh(lam, th), rough = 1 - Math.exp(-rho * rho / 2);
    return 0.03 + rough * (0.25 + 0.5 * c * c);
  }
  function gray(b) { var g = Math.round(255 * Math.min(1, Math.pow(b, 0.75))); return 'rgb(' + g + ',' + g + ',' + g + ')'; }
  Campus.sim('t5-surfaces', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.12 : 0.52);
    var surf = api.choice({ label: 'משטח', value: 'calm', options: SURF.map(function (s) { return { value: s.id, label: s.he }; }) });
    var band = api.choice({ label: 'תחום', value: 'C', options: [{ value: 'X', label: 'X, ‏3.1 ס"מ' }, { value: 'C', label: 'C, ‏5.5 ס"מ' }, { value: 'L', label: 'L, ‏24 ס"מ' }] });
    var inc = api.slider({ label: 'זווית פגיעה', min: 20, max: 60, step: 1, value: 35, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('מודל איכותי: הבהירות יחסית, לא בדציבלים. גובה החספוס של כל משטח הוא ערך טיפוסי שנבחר להדגמה. משטח נחשב חלק אם החספוס קטן משמינית אורך הגל, חלקי הקוסינוס של זווית הפגיעה (קריטריון ריילי).');
    api.onState(function (s) { if (s.surf) surf.set(s.surf); if (s.band) band.set(s.band); if (s.inc != null) inc.set(s.inc); });
    function S() { for (var k = 0; k < SURF.length; k++) if (SURF[k].id === surf.value) return SURF[k]; return SURF[0]; }
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480, cols = nar ? 3 : 6, gy = h * (nar ? 0.43 : 0.56);
      return { cx: w / 2, gy: gy, R: Math.min(w * (nar ? 0.36 : 0.26), gy - 26), px: 10, py: gy + (nar ? 26 : 30), pw: w - 20, cols: cols, nar: nar };
    }
    var hand = api.grab(cv, [{ color: C.a, at: function () { var L = lay(), t = inc.value * D2R; return [L.cx - L.R * Math.sin(t), L.gy - L.R * Math.cos(t)]; },
      set: function (x, y) { var L = lay(), a = Math.atan2(L.cx - x, L.gy - y) * R2D; inc.set(H.step(a, 1, 20, 60)); } }], { hint: 'גררו את הקרן מהמכ"ם' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), nar = L.nar, s = S(), th = inc.value, t = th * D2R, bd = band.value, b = bright(s, bd, th), k, j;
      ctx.clearRect(0, 0, w, h);
      var lamCm = H.BANDS[bd].lam * 100, rl = rayleigh(lamCm, th), rho = s.h != null ? s.h / rl : 0, rough = s.h != null ? 1 - Math.exp(-rho * rho / 2) : 1;
      var gx0 = L.cx - L.R * 1.05, gx1 = L.cx + L.R * 1.05, rnd = H.rng(7), pts = [];
      /* the surface */
      var wx = L.cx + L.R * 0.25 * Math.tan(t);              // the city: the wall stands where a ray reflected at the centre meets it a quarter R up
      if (s.id === 'city') {
        K.line(ctx, gx0, L.gy, gx1, L.gy, C.b, 2.2);
        ctx.save(); ctx.fillStyle = C.b + '33'; ctx.strokeStyle = C.b; ctx.lineWidth = 2; ctx.fillRect(wx, L.gy - L.R * 0.75, L.R * 0.45, L.R * 0.75); ctx.strokeRect(wx, L.gy - L.R * 0.75, L.R * 0.45, L.R * 0.75); ctx.restore();
      } else if (s.id === 'forest') {
        K.line(ctx, gx0, L.gy, gx1, L.gy, C.b, 2.2);
        for (j = 0; j < 6; j++) { var tx = gx0 + (gx1 - gx0) * (j + 0.5) / 6; K.line(ctx, tx, L.gy, tx, L.gy - L.R * 0.35, C.b, 2); ctx.save(); ctx.fillStyle = C.c + '55'; ctx.beginPath(); ctx.arc(tx, L.gy - L.R * 0.45, L.R * 0.16, 0, TAU); ctx.fill(); ctx.restore(); }
      } else {
        var amp = Math.min(L.R * 0.12, 3 + s.h * 4);
        for (k = 0; k <= 120; k++) pts.push([gx0 + (gx1 - gx0) * k / 120, L.gy - (s.h < 0.2 ? 0 : amp * (rnd() - 0.5) * 2)]);
        H.curve(ctx, pts, s.id === 'calm' || s.id === 'wind' ? C.a : C.b, 2);
      }
      /* the wave from the radar */
      var ix = L.cx - L.R * Math.sin(t), iy = L.gy - L.R * Math.cos(t);
      K.arrow(ctx, ix, iy, L.cx - 4 * Math.sin(t), L.gy - 4 * Math.cos(t), C.a, 2);
      if (ix - 16 > 56) K.text(ctx, 'מהמכ"ם', ix - 16, iy + 18, C.a, K.SMALL, 'right', true); else K.text(ctx, 'מהמכ"ם', ix + 16, iy - 12, C.a, K.SMALL, 'left', true);
      /* where it goes: a mirror ray (smooth part) and a spread of rays (rough part), or the special cases */
      var hitx = L.cx, hity = L.gy;
      if (s.id === 'city') {
        var yy = L.gy - L.R * 0.25;
        K.line(ctx, hitx, hity, wx, yy, C.a, 2);
        K.arrow(ctx, wx, yy, wx - L.R * 0.95 * Math.sin(t), yy - L.R * 0.95 * Math.cos(t), C.you, 2.8);
        K.tag(ctx, 'החזרה כפולה', wx + L.R * 0.22, L.gy - L.R * 0.75 - 14, C.you, K.SMALL, 'center', true);
      } else if (s.id === 'forest') {
        for (j = 0; j < 9; j++) { var aa = -Math.PI / 2 + (j - 4) * 0.33; K.arrow(ctx, hitx, L.gy - L.R * 0.45, hitx + L.R * 0.45 * Math.sin(aa + Math.PI / 2) * (j === 0 ? 1 : 0.8), L.gy - L.R * 0.45 - L.R * 0.45 * Math.cos(aa + Math.PI / 2), C.c + 'aa', 1.2); }
        K.tag(ctx, 'פיזור בנפח', hitx, L.gy - L.R * 0.95, C.c, K.SMALL, 'center', true);
      } else {
        var spec = 1 - rough;
        if (spec > 0.05) K.arrow(ctx, hitx, hity, hitx + L.R * spec * Math.sin(t), hity - L.R * spec * Math.cos(t), C.a, 1 + 2 * spec);
        if (rough > 0.05) for (j = 0; j < 9; j++) { var an = (j / 8 - 0.5) * Math.PI * 0.9, len = L.R * 0.55 * rough * Math.max(0.15, Math.cos(an)); K.arrow(ctx, hitx, hity, hitx + len * Math.sin(an), hity - len * Math.cos(an), C.b + 'aa', 1.2); }
        if (spec > 0.5) K.tag(ctx, nar ? 'כמו מראה' : 'כמו מראה: הלאה מהמכ"ם', hitx + L.R * 0.6 * spec * Math.sin(t) + 12, hity - L.R * 0.6 * spec * Math.cos(t), C.a, K.SMALL, 'left', true);   // beside the mirror ray, not across it
      }
      /* the radar's share: the ray back toward it (in the city it is the double bounce, drawn above) */
      if (s.id !== 'city') K.arrow(ctx, hitx, s.id === 'forest' ? L.gy - L.R * 0.45 : hity, hitx - L.R * 0.6 * b * Math.sin(t), (s.id === 'forest' ? L.gy - L.R * 0.45 : hity) - L.R * 0.6 * b * Math.cos(t), C.you, 2.6);
      /* the pixels: this surface, and all of them side by side for comparison */
      var gap = nar ? 10 : 14, cw = (L.pw - (L.cols - 1) * gap) / L.cols, ch = nar ? 30 : 34;
      K.text(ctx, 'איך זה נראה בתמונה', L.px + L.pw, L.py, C.text, K.SMALL, 'right', true);
      SURF.forEach(function (q, i) {
        var col = i % L.cols, row = Math.floor(i / L.cols), X = L.px + L.pw - (col + 1) * cw - col * gap, Y = L.py + 12 + row * (ch + 30), bb = bright(q, bd, th);
        ctx.fillStyle = gray(bb); ctx.fillRect(X, Y, cw, ch);
        ctx.save(); if (q.id === s.id) { ctx.strokeStyle = C.you; ctx.lineWidth = 2.5; ctx.strokeRect(X - 2, Y - 2, cw + 4, ch + 4); } else { ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(X + 0.5, Y + 0.5, cw - 1, ch - 1); } ctx.restore();      /* the brightest ends on paper too, and the darkest at night */
        K.text(ctx, q.he, X + cw / 2, Y + ch + 16, q.id === s.id ? C.you : C.muted, K.SMALL, 'center', true);
      });
      hand.paint(ctx);
      var txt = '<b>' + s.he + '</b> בתחום <b>' + bd + '</b> (<b>' + fmt(lamCm, 1) + ' ס"מ</b>), זווית פגיעה <b>' + th + '°</b>. ';
      if (s.h != null) txt += 'גובה החספוס כ-' + fmt(s.h, s.h < 1 ? 2 : 0) + ' ס"מ, וגבול ריילי כאן ' + fmt(rl, 2) + ' ס"מ: ' +
        (rho < 0.5 ? 'המשטח <b>חלק</b> לגל הזה. הוא מחזיר כמו מראה, הלאה מהמכ"ם, ונראה <b>כהה</b>.' : rho < 2 ? 'המשטח <b>חלק למחצה</b>: חלק מהגל מתפזר, וחלק חוזר אל המכ"ם.' : 'המשטח <b>מחוספס</b> לגל הזה: הגל מתפזר לכל הכיוונים, וחלק חוזר אל המכ"ם. הוא נראה <b>בהיר</b>.');
      else if (s.vol) txt += 'בין העלים, הענפים והגזעים הגל מתפזר שוב ושוב (<b>פיזור בנפח</b>), וחלק ממנו חוזר. ' + (bd === 'L' ? 'גל ארוך חודר עד הגזעים והקרקע, ומחזיר יותר.' : bd === 'X' ? 'גל קצר נעצר בצמרת.' : 'גל בינוני מגיע לענפים.');
      else txt += 'קיר וקרקע יוצרים פינה, כמו המחזיר הפינתי מנושא 2: הגל פוגע בקרקע, בקיר, וחוזר <b>ישר אל המכ"ם</b>. לכן ערים בוהקות.';
      out.set(txt);
    });
  });

  /* =====================================================================================
     3. Speckle: many scatterers in one resolution cell add up with random phases. A uniform field looks grainy; averaging
        L independent looks smooths it by sqrt(L), at the price of a pixel L times larger.
     ===================================================================================== */
  Campus.sim('t5-speckle', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.3 : 0.4);
    var FC = 24, FR = 12;                               // the fine grid (full resolution)
    var LOOKS = [1, 2, 4, 9, 16], BLK = { 1: [1, 1], 2: [2, 1], 4: [2, 2], 9: [3, 3], 16: [4, 4] };
    var lk = api.slider({ label: 'מספר מבטים', min: 0, max: 4, step: 1, value: 0, unit: '', format: function (v) { return String(LOOKS[Math.round(v)]); } });
    var ns = api.slider({ label: 'מפזרים בכל תא', min: 2, max: 20, step: 1, value: 8, unit: '', digits: 0 });
    var seed = 11, turn = 0;
    api.button('ערבבו מחדש', function () { seed = (seed * 7 + 13) % 9973; turn = 0; api.redraw(); });
    var out = api.readout();
    api.note('שדה אחיד: לכל התאים אותה בהירות ממוצעת. בכל תא כמה מפזרים באותה עוצמה ובפאזה אקראית. מבט נוסף מדומה כאן בתאים שכנים, ממוצע של בלוק של תאים: כך עובד גם ריבוי מבטים אמיתי, שמחלק את המפתח הסינתטי לחלקים.');
    api.onState(function (s) { if (s.L != null) lk.set(LOOKS.indexOf(s.L) >= 0 ? LOOKS.indexOf(s.L) : 0); if (s.N != null) ns.set(s.N); });
    api.keeps(function () { return [seed, turn]; }, function (v) { seed = v[0]; turn = v[1]; });
    function phases() {                                  // phases[r][c] = array of N phases, from the seed
      var rnd = H.rng(seed), N = ns.value, P = [], r, c, k;
      for (r = 0; r < FR; r++) { P.push([]); for (c = 0; c < FC; c++) { var a = []; for (k = 0; k < N; k++) a.push(rnd() * TAU); P[r].push(a); } }
      return P;
    }
    var SEL = [5, 9];                                     // the highlighted fine cell [row, col]
    function cellI(ph, extra) { var re = 0, im = 0, N = ph.length; for (var k = 0; k < N; k++) { var p = ph[k] + (k === 0 ? extra : 0); re += Math.cos(p); im += Math.sin(p); } return (re * re + im * im) / N; }
    function lay() { var w = cv.w, h = cv.h, nar = w < 480, gw = nar ? w - 20 : w * 0.56, cs = Math.min(gw / FC, (nar ? h * 0.42 : h - 70) / FR); return { gx: nar ? 10 : 20, gy: nar ? 28 : 34, cs: cs, pcx: nar ? w / 2 : w * 0.8, pcy: nar ? h * 0.7 : h * 0.52, pr: nar ? Math.min(w * 0.15, h * 0.105) : Math.min(w * 0.085, h * 0.2), nar: nar }; }
    function tipOf(L, ph) { var N = ph.length, sc = L.pr / Math.sqrt(N), p = ph[0] + turn; return [L.pcx + Math.cos(p) * sc, L.pcy - Math.sin(p) * sc]; }
    var cache = null, ckey = '';
    function P() { var k = seed + '|' + ns.value; if (k !== ckey) { cache = phases(); ckey = k; } return cache; }
    var hand = api.grab(cv, [{ color: C.you, at: function () { return tipOf(lay(), P()[SEL[0]][SEL[1]]); },
      set: function (x, y) { var L = lay(), ph = P()[SEL[0]][SEL[1]]; turn = Math.atan2(L.pcy - y, x - L.pcx) - ph[0]; api.redraw(); } }], { hint: 'גררו את החץ הראשון: מפזר אחד זז' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), nar = L.nar, Ph = P(), Lv = LOOKS[Math.round(lk.value)], bl = BLK[Lv], r, c, i, j;
      ctx.clearRect(0, 0, w, h);
      /* the image: block averages of the fine cells */
      var I = [], sum = 0, sum2 = 0, nB = 0;
      for (r = 0; r < FR; r++) { I.push([]); for (c = 0; c < FC; c++) I[r].push(cellI(Ph[r][c], r === SEL[0] && c === SEL[1] ? turn : 0)); }
      for (r = 0; r < FR; r += bl[1]) for (c = 0; c < FC; c += bl[0]) {
        var v = 0; for (i = 0; i < bl[1]; i++) for (j = 0; j < bl[0]; j++) v += I[r + i][c + j]; v /= Lv;
        sum += v; sum2 += v * v; nB++;
        var g = Math.round(255 * Math.min(1, Math.sqrt(v * 0.3)));
        ctx.fillStyle = 'rgb(' + g + ',' + g + ',' + g + ')'; ctx.fillRect(L.gx + c * L.cs, L.gy + r * L.cs, bl[0] * L.cs + 0.5, bl[1] * L.cs + 0.5);
      }
      Campus.scene(ctx, L.gx, L.gy, FC * L.cs, FR * L.cs);
      var mean = sum / nB, sd = Math.sqrt(Math.max(0, sum2 / nB - mean * mean));
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; var br = Math.floor(SEL[0] / bl[1]) * bl[1], bc = Math.floor(SEL[1] / bl[0]) * bl[0];
      ctx.strokeRect(L.gx + bc * L.cs, L.gy + br * L.cs, bl[0] * L.cs, bl[1] * L.cs); ctx.restore();
      K.text(ctx, 'שדה אחיד בתמונת SAR', L.gx + FC * L.cs, L.gy - 14, C.text, K.SMALL, 'right', true);
      /* the phasors of the highlighted cell, head to tail */
      var ph = Ph[SEL[0]][SEL[1]], N = ph.length, sc = L.pr / Math.sqrt(N), x = L.pcx, y = L.pcy, k;
      ctx.save(); ctx.strokeStyle = C.line; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.arc(L.pcx, L.pcy, L.pr, 0, TAU); ctx.stroke(); ctx.restore();
      K.text(ctx, 'ממוצע', L.pcx + L.pr * 0.72 + 4, L.pcy + L.pr * 0.72 + 10, C.muted, K.SMALL, 'left', true);
      for (k = 0; k < N; k++) { var p = ph[k] + (k === 0 ? turn : 0), nx = x + Math.cos(p) * sc, ny = y - Math.sin(p) * sc; K.arrow(ctx, x, y, nx, ny, k === 0 ? C.you : C.a + 'cc', k === 0 ? 2 : 1.3); x = nx; y = ny; }
      K.arrow(ctx, L.pcx, L.pcy, x, y, C.b, 2.6);
      K.text(ctx, 'התא המסומן: ' + N + ' הדים מתחברים', L.pcx, nar ? L.gy + FR * L.cs + 22 : L.gy - 14, C.text, K.SMALL, 'center', true);
      hand.paint(ctx);
      var Ic = I[SEL[0]][SEL[1]];
      out.set('בתא המסומן ' + N + ' מפזרים. כל אחד מחזיר הד באותה עוצמה, אבל בפאזה אחרת, ו<span class="c-b">הסכום</span> שלהם יוצא <b>פי ' + fmt(Ic, 1) + '</b> מהממוצע. ' +
        'בכל השדה, הפיזור של הבהירות סביב הממוצע הוא <b>' + fmt(sd / mean * 100) + '%</b> ממנו' + (Lv > 1 ? ', אחרי מיצוע של ' + Lv + ' מבטים (צפוי: ' + fmt(100 / Math.sqrt(Lv)) + '%). הפיקסל גדל פי ' + Lv + '.' : ' (צפוי: 100%): זו הגרעיניות.'));
    });
  });

  /* =====================================================================================
     Glossary visual: a mountain, its image, and the three effects named.
     ===================================================================================== */
  Campus.gloss('g-relief', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6);
    /* two hills at incidence 35 deg: the first has a gentle face (foreshortening) and a steep back (shadow); the second a steep face (layover) */
    var G = { W: 8000, pts: [[0, 0], [800, 0], [2800, 900], [3200, 0], [4800, 0], [5200, 1000], [7800, 0], [8000, 0]] }, TH = 35;
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, x0 = 10, x1 = w - 10, k = (x1 - x0) / G.W, gy = h * 0.58, iy = gy + 16, ih = 16, t = TH * D2R, j;
      ctx.clearRect(0, 0, w, h);
      var nb = Math.round((x1 - x0) / 2), im = image(G, TH, nb, false), cot = im.cot;
      var pts = G.pts.map(function (p) { return [x0 + p[0] * k, gy - p[1] * k]; });
      H.fill(ctx, pts.concat([[x1, gy + 4], [x0, gy + 4]]), C.b + '22'); H.curve(ctx, pts, C.b, 2);
      var ax = x0 + 6, ay = gy - 1100 * k - 30;
      for (j = 0; j < 3; j++) K.arrow(ctx, ax + j * 26, ay, ax + j * 26 + 34 * Math.sin(t), ay + 34 * Math.cos(t), C.a, 1.6);
      K.text(ctx, 'מהמכ"ם', ax + 40, ay - 10, C.a, K.SMALL, 'center', true);
      [[2800, 900, C.c], [5200, 1000, C.you]].forEach(function (q) { K.line(ctx, x0 + q[0] * k, gy - q[1] * k, x0 + (q[0] - q[1] * cot) * k, gy, q[2] + 'cc', 1.2, [3, 3]); K.dot(ctx, x0 + q[0] * k, gy - q[1] * k, 3, q[2]); });
      for (j = 0; j < nb; j++) { var g = Math.round(255 * Math.min(1, Math.pow(Math.max(0, im.I[j]) * 0.42, 0.7))); ctx.fillStyle = 'rgb(' + g + ',' + g + ',' + g + ')'; ctx.fillRect(x0 + j * 2, iy, 2.2, ih); }
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(x0 + 0.5, iy + 0.5, x1 - x0, ih); ctx.restore();
      var fA = 2800 - 900 * cot, sB = 2800 + 900 * Math.tan(t), lB = 5200 - 1000 * cot;
      K.text(ctx, 'קיצור', x0 + (800 + fA) / 2 * k, iy + ih + 14, C.c, K.SMALL, 'center', true);
      K.text(ctx, 'צל', x0 + (fA + sB) / 2 * k, iy + ih + 14, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'הטלה', x0 + (lB + 4800) / 2 * k, iy + ih + 14, C.you, K.SMALL, 'center', true);
    });
  });
})();
