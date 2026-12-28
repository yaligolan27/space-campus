/* Chapter 10, topic 6: advanced capabilities. Four polarization channels and a false-colour pixel; the phase of the echo
   as a ruler of half a wavelength; deformation fringes over an uplift, and what vegetation does to them; height fringes
   from two antennas at once. Fact log: plan/01-sources.md (ids in brackets). */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH10, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;

  /* ---- constants (units in the comments) ---- */
  /* Backscatter by channel, dB, C band near 35 deg incidence. Relative, qualitative values that follow the pattern of
     NASA Earthdata's scattering diagram [f44]: a rough surface is strongest in VV, vegetation (volume) is high in HV,
     a wall-and-ground corner (double bounce) is strongest in HH. HV = VH (reciprocity). The buildings stand parallel
     to the flight track. */
  var POL = [
    { id: 'water', he: 'מים שקטים', sh: 'מים', hh: -24, hv: -33, vv: -21 },
    { id: 'soil', he: 'קרקע חשופה', sh: 'קרקע', hh: -15, hv: -24, vv: -9 },
    { id: 'forest', he: 'יער', sh: 'יער', hh: -8, hv: -12, vv: -8.5 },
    { id: 'city', he: 'בניינים', sh: 'בניינים', hh: 0, hv: -18, vv: -7 }
  ];
  var STR = { hh: [-22, 2], hv: [-28, -6], vv: [-22, 2] };   // dB range shown as 0 to full in each colour of the composite
  var BAR = [-34, 2];                                        // dB range of the bars
  /* t6-fringes: a vertical uplift seen along a line of sight 35 deg from the vertical [f46, f53] */
  var INC_IF = 35;                 // deg
  var MAP_KM = 40, SIG_KM = 5;     // km: the map is 40 x 40 km, the uplift a Gaussian of 5 km (one sigma)
  var LOOKS = 4;                   // looks averaged in each interferogram pixel
  /* Coherence after 12 days: illustrative values; bare rock keeps it, forest loses it except in a long wave [f45, f55] */
  var COH = { rock: { X: 0.8, C: 0.85, L: 0.92 }, forest: { X: 0.1, C: 0.15, L: 0.6 } };
  /* t6-dem: a TanDEM-X-like pair: X band, 514 km, incidence 35 deg, one satellite transmits and both receive [f38, f39, f54] */
  var DEM = { h: 514, inc: 35, lam: 0.0311, map: 30 };
  var BANDS3 = [{ value: 'X', label: 'X, ‏3.1 ס"מ' }, { value: 'C', label: 'C, ‏5.5 ס"מ' }, { value: 'L', label: 'L, ‏24 ס"מ' }];

  /* ---- shared: colour wheel for phase, a fixed noise field, the interferogram painter ---- */
  /* The same wheel as H.hue (one turn of colour per 2 pi), as numbers for ImageData. */
  function hueRGB(ph) {
    var h = ((ph / TAU) % 1 + 1) % 1 * 6, s = 0.8, l = 0.55, c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(h % 2 - 1)), m = l - c / 2, i = Math.min(5, Math.floor(h));
    var r = [c, x, 0, 0, x, c][i], g = [x, c, c, x, 0, 0][i], b = [0, 0, x, c, c, x][i];
    return [Math.round(255 * (r + m)), Math.round(255 * (g + m)), Math.round(255 * (b + m))];
  }
  /* Standard normal numbers, one per pixel, from a seed: the noise pattern stays put while the uplift changes. */
  function noiseField(n, seed) {
    var r = H.rng(seed), a = new Float32Array(n * n), k, u, v;
    for (k = 0; k < n * n; k++) { u = Math.max(1e-9, r()); v = r(); a[k] = Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }
    return a;
  }
  /* Phase noise (rad) of a pixel with coherence g, averaged over LOOKS looks (Cramer-Rao bound, a fair guide above g = 0.3). */
  function sigPhi(g) { return Math.min(4, Math.sqrt((1 - g * g) / (2 * LOOKS * g * g))); }
  /* Paints an n x n interferogram into the offscreen canvas off: phase(x, y) in rad, sig(x, y) the noise; x, y from -1 to 1. */
  function paintIfg(off, n, phase, sig, noise) {
    if (off.width !== n) { off.width = n; off.height = n; }
    var c = off.getContext('2d'), img = c.createImageData(n, n), d = img.data, i, j, k, x, y, rgb;
    for (j = 0; j < n; j++) for (i = 0; i < n; i++) {
      k = j * n + i; x = (i + 0.5) / n * 2 - 1; y = 1 - (j + 0.5) / n * 2;
      rgb = hueRGB(phase(x, y) + (sig ? sig(x, y) * noise[k] : 0));
      d[4 * k] = rgb[0]; d[4 * k + 1] = rgb[1]; d[4 * k + 2] = rgb[2]; d[4 * k + 3] = 255;
    }
    c.putImageData(img, 0, 0);
  }
  /* A colour bar of one full turn, with a label on its right, for the legend of an interferogram. */
  function wheelBar(ctx, x, y, w, h, label, C) {
    for (var k = 0; k < w; k++) { ctx.fillStyle = H.hue(k / w * TAU); ctx.fillRect(x + k, y, 1.2, h); }
    ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(x + 0.5, y + 0.5, w, h); ctx.restore();
    if (label) K.text(ctx, label, x - 8, y + h / 2, C.muted, K.SMALL, 'right', true);
  }
  /* A profile graph with a horizontal line at every step of the colour wheel, and the colour of the phase under it.
     o: { x0, y0, x1, y1, xmin, xmax, ymax, step, f(x) -> value, unit, phase(x), C, ylab } */
  function profile(ctx, o) {
    var C = o.C, P = H.plot({ x0: o.x0, y0: o.y0, x1: o.x1, y1: o.y1, xmin: o.xmin, xmax: o.xmax, ymin: 0, ymax: o.ymax }), k, pts = [];
    H.frame(ctx, o, C);
    for (k = 1; k * o.step < o.ymax; k++) {
      var yy = P.Y(k * o.step); K.line(ctx, o.x0, yy, o.x1, yy, C.muted + '88', 1, [3, 4]);
    }
    for (k = 0; k <= 200; k++) { var xv = o.xmin + (o.xmax - o.xmin) * k / 200; pts.push([P.X(xv), P.Y(o.f(xv))]); }
    H.fill(ctx, pts.concat([[o.x1, o.y1], [o.x0, o.y1]]), C.b + '22');
    H.curve(ctx, pts, C.b, 2.4);
    for (k = 0; k < o.x1 - o.x0; k++) { ctx.fillStyle = H.hue(o.phase(o.xmin + (o.xmax - o.xmin) * k / (o.x1 - o.x0))); ctx.fillRect(o.x0 + k, o.y1 + 6, 1.2, 9); }
    K.text(ctx, o.ylab, o.x1, o.y0 - 28, C.muted, K.SMALL, 'right', true);
    return P;
  }

  /* =====================================================================================
     1. Polarization: what the wave does when it is sent in H, in V or in between, and the four channels of each surface.
        Incoherent model: received H = HH cos^2 + HV sin^2 of the sent angle, received V = HV cos^2 + VV sin^2.
     ===================================================================================== */
  function lin(db) { return Math.pow(10, db / 10); }
  function chan(db, k) { var r = STR[k]; return K.clamp((db - r[0]) / (r[1] - r[0]), 0, 1); }
  function rgbOf(s) { return 'rgb(' + [chan(s.hh, 'hh'), chan(s.hv, 'hv'), chan(s.vv, 'vv')].map(function (v) { return Math.round(255 * Math.pow(v, 0.85)); }).join(',') + ')'; }
  function surfIcon(ctx, id, cx, gy, s, C) {
    var k;
    if (id === 'water') { K.line(ctx, cx - s, gy, cx + s, gy, C.a, 2.4); return; }
    if (id === 'soil') { var p = [], r = H.rng(5); for (k = 0; k <= 24; k++) p.push([cx - s + 2 * s * k / 24, gy - (k % 2 ? 4 + 3 * r() : 0)]); H.curve(ctx, p, C.b, 2); return; }
    K.line(ctx, cx - s, gy, cx + s, gy, C.b, 2.2);
    if (id === 'forest') { for (k = 0; k < 4; k++) { var tx = cx - s + 2 * s * (k + 0.5) / 4; K.line(ctx, tx, gy, tx, gy - s * 0.4, C.b, 2); ctx.save(); ctx.fillStyle = C.c + '66'; ctx.beginPath(); ctx.arc(tx, gy - s * 0.52, s * 0.2, 0, TAU); ctx.fill(); ctx.restore(); } return; }
    ctx.save(); ctx.fillStyle = C.b + '33'; ctx.strokeStyle = C.b; ctx.lineWidth = 1.6;
    [[-0.85, 0.35, 0.75], [-0.25, 0.3, 0.55], [0.3, 0.38, 0.9]].forEach(function (b) { ctx.fillRect(cx + b[0] * s, gy - b[2] * s, b[1] * s, b[2] * s); ctx.strokeRect(cx + b[0] * s, gy - b[2] * s, b[1] * s, b[2] * s); });
    ctx.restore();
  }
  function dblArrow(ctx, cx, cy, r, ang, color, w) {
    var dx = r * Math.cos(ang), dy = -r * Math.sin(ang);
    K.arrow(ctx, cx, cy, cx + dx, cy + dy, color, w); K.arrow(ctx, cx, cy, cx - dx, cy - dy, color, w);
  }
  Campus.sim('t6-pol', function (host, api) {
    var C = api.colors, nar = K.narrow(), cv = api.canvas(nar ? 1.28 : 0.62);
    var surf = api.choice({ label: 'משטח', value: 'soil', options: POL.map(function (s) { return { value: s.id, label: s.he }; }) });
    var psi = api.slider({ label: 'כיוון השידור', min: 0, max: 90, step: 1, value: 0, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('הקיטוב מצויר כפי שהוא נראה כשמביטים לאורך הקרן: 0° הוא אופקי (H), ‏90° אנכי (V). מכ"ם אמיתי משדר ב-H או ב-V, ובמצב של קיטוב מלא מחליף ביניהם מפולס לפולס; הזוויות שביניהן הן להמחשה. העוצמות יחסיות (תחום C, זווית פגיעה של כ-35°), לפי הדפוס שמתארת NASA. בצבע המדומה: אדום HH, ירוק HV, כחול VV.');
    api.onState(function (s) { if (s.surf) surf.set(s.surf); if (s.psi != null) psi.set(s.psi); });
    function S() { for (var k = 0; k < POL.length; k++) if (POL[k].id === surf.value) return POL[k]; return POL[0]; }
    function lay() {
      var w = cv.w, h = cv.h, n = w < 480, r = n ? Math.min(w * 0.12, 44) : Math.min(h * 0.17, w * 0.085), cy = n ? 30 + r : 34 + r;
      if (cv.low) return { w: w, h: h, nar: false, low: true, r: 34, cy: 54, xt: w - 60, xs: w / 2, xe: 60, by: 126 };
      return { w: w, h: h, nar: n, r: r, cy: cy, xt: w - 14 - r * 1.25, xs: w / 2, xe: 14 + r * 1.25, by: n ? cy + r + 58 : cy + r + 52 };
    }
    var hand = api.grab(cv, [{ color: C.a,
      at: function () { var L = lay(), a = psi.value * D2R; return [L.xt + L.r * Math.cos(a), L.cy - L.r * Math.sin(a)]; },
      set: function (x, y) { var L = lay(), a = Math.atan2(L.cy - y, x - L.xt) * R2D; a = ((a % 180) + 180) % 180; if (a > 90) a = a > 135 ? 0 : 90; psi.set(H.step(a, 1, 0, 90)); } }],
      { hint: 'גררו את כיוון התנודה של השידור' });
    api.onDraw(function () {
      var ctx = cv.ctx, L = lay(), w = L.w, h = L.h, s = S(), a = psi.value * D2R, ca = Math.cos(a), sa = Math.sin(a), k;
      ctx.clearRect(0, 0, w, h);
      var HH = lin(s.hh), HV = lin(s.hv), VV = lin(s.vv), pH = HH * ca * ca + HV * sa * sa, pV = HV * ca * ca + VV * sa * sa;
      /* the two circles: what is sent, and what comes back, seen along the beam */
      [[L.xt, 'שידור', C.a], [L.xe, 'הד', C.you]].forEach(function (q) {
        K.ring(ctx, q[0], L.cy, L.r, C.line, 1);
        K.line(ctx, q[0] - L.r, L.cy, q[0] + L.r, L.cy, C.line, 1, [2, 4]); K.line(ctx, q[0], L.cy - L.r, q[0], L.cy + L.r, C.line, 1, [2, 4]);
        K.text(ctx, 'H', q[0] + L.r + 7, L.cy + 12, C.muted, K.SMALL); K.text(ctx, 'V', q[0] - 12, L.cy - L.r - 4, C.muted, K.SMALL);
        K.text(ctx, q[1], q[0], L.cy + L.r + 14, q[2], K.SMALL, 'center', true);
      });
      dblArrow(ctx, L.xt, L.cy, L.r * 0.92, a, C.a, 2.6);
      /* the surface in the middle, with the wave going in and out */
      var gy = L.cy + L.r * 0.55, ss = Math.min(L.r * 1.05, (L.xt - L.xe) / 2 - L.r * 1.6);
      surfIcon(ctx, s.id, L.xs, gy, ss, C);
      K.text(ctx, s.he, L.xs, gy + 16, C.text, K.SMALL, 'center', true);
      H.packet(ctx, L.xt - L.r - 8, L.cy - 6, L.xs + ss * 0.3, gy - ss * 0.7, 4, 4, C.a, 1.6);
      H.packet(ctx, L.xs - ss * 0.3, gy - ss * 0.7, L.xe + L.r + 8, L.cy - 6, 4, 4, C.you, 1.6);
      /* the echo: its direction of oscillation and how much of it there is */
      var tot = pH + pV, len = L.r * 0.92 * K.clamp((H.db(tot) - BAR[0]) / (BAR[1] - BAR[0]), 0.08, 1);
      if (s.id === 'forest') {
        var rr = H.rng(17);
        for (k = 0; k < 9; k++) dblArrow(ctx, L.xe, L.cy, len * (0.55 + 0.4 * rr()), rr() * Math.PI, C.you + '77', 1.3);
      } else {
        var ea = Math.atan2(Math.sqrt(VV) * sa, Math.sqrt(HH) * ca);
        dblArrow(ctx, L.xe, L.cy, len, s.id === 'city' ? -ea : ea, C.you, 2.6);
      }
      /* received in H and in V */
      var bw = L.nar ? L.r * 2.4 : L.r * 2.2, bx = L.low ? L.xs - bw : L.xe - bw / 2, by = L.cy + L.r + (L.low ? 20 : 30);
      [['H', pH], ['V', pV]].forEach(function (q, i) {
        var f = K.clamp((H.db(q[1]) - BAR[0]) / (BAR[1] - BAR[0]), 0, 1), yy = by + i * 14;
        ctx.fillStyle = C.line; ctx.fillRect(bx, yy, bw, 8); ctx.fillStyle = C.you; ctx.fillRect(bx, yy, bw * f, 8);
        K.text(ctx, 'קליטה ב-' + q[0], bx + bw + 8, yy + 4, C.muted, K.SMALL, 'left', true);
      });
      /* the four channels of this surface, and its false-colour pixel */
      var top = L.by + (L.nar ? 26 : 30), bh = L.nar ? 58 : L.low ? h - top - 26 : Math.max(50, h - top - 60), chw = L.nar ? 26 : 30, gap = L.nar ? 12 : 16;
      var cx0 = L.nar ? w - 16 - 4 * chw - 3 * gap : w - 30 - 4 * chw - 3 * gap;
      K.text(ctx, 'ארבעת הערוצים', cx0 + 4 * chw + 3 * gap, top - 14, C.text, K.SMALL, 'right', true);
      [['HH', s.hh, C.d], ['HV', s.hv, C.c], ['VH', s.hv, C.c], ['VV', s.vv, C.a]].forEach(function (q, i) {
        var f = K.clamp((q[1] - BAR[0]) / (BAR[1] - BAR[0]), 0, 1), x = cx0 + i * (chw + gap);
        ctx.fillStyle = C.line; ctx.fillRect(x, top, chw, bh); ctx.fillStyle = q[2]; ctx.fillRect(x, top + bh * (1 - f), chw, bh * f);
        K.text(ctx, q[0], x + chw / 2, top + bh + 12, q[2], K.SMALL);
      });
      var px = L.nar ? 16 : cx0 - (L.low ? 120 : 150), pw = L.nar ? 70 : 92, ph = L.nar ? 50 : Math.min(bh, 70);
      if (L.nar) { px = cx0 - 22 - pw; }
      ctx.fillStyle = rgbOf(s); ctx.fillRect(px, top + (bh - ph) / 2, pw, ph);
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.strokeRect(px - 1, top + (bh - ph) / 2 - 1, pw + 2, ph + 2); ctx.restore();
      K.text(ctx, 'צבע מדומה', px + pw / 2, top + bh + 12, C.muted, K.SMALL, 'center', true);
      /* all four surfaces side by side */
      var rowY = L.nar ? top + bh + 44 : top, sw = L.nar ? (w - 32 - 3 * 10) / 4 : Math.min(64, (px - (L.low ? 46 : 60) - 3 * 14) / 4), sh = L.nar ? 34 : Math.min(bh - 18, 52), sg = L.nar ? 10 : 14;
      if (!L.nar) K.text(ctx, 'השוואה', 16 + 4 * sw + 42, rowY - 14, C.text, K.SMALL, 'right', true);
      POL.forEach(function (q, i) {
        var x = L.nar ? w - 16 - (i + 1) * sw - i * sg : 16 + (3 - i) * (sw + sg);
        ctx.fillStyle = rgbOf(q); ctx.fillRect(x, rowY, sw, sh);
        ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, rowY + 0.5, sw - 1, sh - 1); ctx.restore();
        if (q.id === s.id) { ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.strokeRect(x - 2, rowY - 2, sw + 4, sh + 4); ctx.restore(); }
        K.text(ctx, q.sh, x + sw / 2, rowY + sh + 12, q.id === s.id ? C.you : C.muted, K.SMALL, 'center', true);
      });
      hand.paint(ctx);
      /* words */
      var sent = psi.value === 0 ? 'ב-<b>H</b>' : psi.value === 90 ? 'ב-<b>V</b>' : 'בזווית של <b>' + psi.value + '°</b>';
      var why = {
        water: 'מים שקטים מחזירים כמו מראה, הלאה מהמכ"ם. כל ארבעת הערוצים כהים, והצבע המדומה כמעט שחור.',
        soil: 'פיזור ממשטח: הגל חוזר כמעט באותו כיוון תנודה שבו נשלח. <span class="c-a">VV</span> הכי חזק, ו-<span class="c-c">HV</span> חלש ממנו ' + H.times(lin(s.vv - s.hv)) + ': בצבע המדומה הקרקע כחולה-סגולה.',
        forest: 'פיזור בנפח: בין העלים והענפים הגל מתפזר שוב ושוב ומאבד את כיוון התנודה, וההד חוזר מעורבב. <span class="c-c">HV</span> חלש מ-<span class="c-a">VV</span> רק ' + H.times(lin(s.vv - s.hv)) + ': בצבע המדומה היער ירוק.',
        city: 'החזרה כפולה מקיר וקרקע: הכיוון האופקי נשמר, והאנכי מתהפך. <span class="c-d">HH</span> חזק מ-<span class="c-a">VV</span> ' + H.times(lin(s.hh - s.vv)) + ', ו-<span class="c-c">HV</span> חלש: בצבע המדומה הבניינים ורודים-אדומים.'
      }[s.id];
      out.set('<b>' + s.he + '</b>, שידור ' + sent + '. במקלט: <b>' + Math.round(100 * pH / tot) + '%</b> מההד ב-<b>H</b> ו-<b>' + Math.round(100 * pV / tot) + '%</b> ב-<b>V</b>. ' + why);
    });
  });

  /* =====================================================================================
     2. The phase as a ruler: the ground moves away along the line of sight by d; the round trip grows by 2d and the
        phase of the echo turns by 4 pi d / lambda. A full turn every half wavelength.
     ===================================================================================== */
  Campus.sim('t6-phase', function (host, api) {
    var C = api.colors, nar = K.narrow(), cv = api.canvas(nar ? 1.0 : 0.46);
    var band = api.choice({ label: 'תחום', value: 'C', options: BANDS3 });
    var dd = api.slider({ label: 'תזוזת הקרקע', min: 0, max: 60, step: 0.5, value: 0, unit: 'מ"מ', digits: 1 });
    var out = api.readout();
    api.note('קו הראייה מצויר אופקי, והמכ"ם רחוק מאוד משמאל: בדרך יש מיליוני אורכי גל, ומצוירים רק האחרונים. אורכי הגל של שלושת התחומים בקנה מידה זה לזה ולתזוזה. הגלים מצוירים ברגע אחד, כאילו קפאו.');
    api.onState(function (s) { if (s.band) band.set(s.band); if (s.d != null) dd.set(s.d); });
    function lay() {
      var w = cv.w, h = cv.h, n = w < 480, sc = n ? 1.15 : 2.3;                  // px per mm
      var xR = n ? 46 : 172, xg0 = w - 30 - 60 * sc - 12, y1 = n ? 50 : h * 0.24, y2 = n ? 128 : h * 0.6;
      return { w: w, h: h, nar: n, sc: sc, xR: xR, xg0: xg0, y1: y1, y2: y2, dx: n ? 70 : 70, dy: n ? y2 + 98 : (y1 + y2) / 2, dr: n ? 46 : Math.min(50, h * 0.2) };
    }
    var hand = api.grab(cv, [{ color: C.b, at: function () { var L = lay(); return [L.xg0 + dd.value * L.sc, (L.y1 + L.y2) / 2]; },
      set: function (x) { var L = lay(); dd.set(H.step((x - L.xg0) / L.sc, 0.5, 0, 60)); } }], { hint: 'גררו את הקרקע' });
    api.onDraw(function () {
      var ctx = cv.ctx, L = lay(), w = L.w, h = L.h, lamMm = H.BANDS[band.value].lam * 1000, d = dd.value, kx = TAU / (lamMm * L.sc), A = L.nar ? 10 : 14, k;
      ctx.clearRect(0, 0, w, h);
      var xg = L.xg0 + d * L.sc, mid = (L.y1 + L.y2) / 2;
      /* the ground: where it was, and where it is */
      K.line(ctx, L.xg0, L.y1 - 30, L.xg0, L.y2 + 30, C.muted, 1.2, [4, 4]);
      K.text(ctx, L.nar ? 'קודם' : 'בצילום הראשון', L.xg0 - 6, L.y2 + 40, C.muted, K.SMALL, 'right', true);
      ctx.save(); ctx.fillStyle = C.b + '33'; ctx.fillRect(xg, L.y1 - 30, w - xg, L.y2 - L.y1 + 60); ctx.strokeStyle = C.b; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(xg, L.y1 - 30); ctx.lineTo(xg, L.y2 + 30); ctx.stroke();
      ctx.lineWidth = 1; ctx.strokeStyle = C.b + '66'; for (k = -6; k < 30; k++) { ctx.beginPath(); ctx.moveTo(xg + k * 10, L.y2 + 30); ctx.lineTo(xg + k * 10 + 30, L.y1 - 30); ctx.stroke(); }
      ctx.restore();
      if (d > 0.4) { K.arrow(ctx, L.xg0, L.y2 + 22, xg, L.y2 + 22, C.b, 1.8); K.text(ctx, fmt(d, 1) + ' מ"מ', (L.xg0 + xg) / 2, L.y2 + 56, C.b, K.SMALL, 'center', true); }
      /* the wave going out, and the echo coming back; the echo of the first image, dashed */
      var po = [], pe = [], pr = [], x;
      for (x = L.xR; x <= xg; x += 1.5) po.push([x, L.y1 - A * Math.sin(kx * (x - L.xR))]);
      for (x = L.xR; x <= xg; x += 1.5) pe.push([x, L.y2 - A * Math.sin(kx * ((xg - L.xR) + (xg - x)))]);
      for (x = L.xR; x <= L.xg0; x += 1.5) pr.push([x, L.y2 - A * Math.sin(kx * ((L.xg0 - L.xR) + (L.xg0 - x)))]);
      H.curve(ctx, pr, C.muted, 1.6, [4, 4]);
      H.curve(ctx, po, C.a, 2.2); H.curve(ctx, pe, C.you, 2.4);
      K.arrow(ctx, xg - 40, L.y1 - A - 10, xg - 14, L.y1 - A - 10, C.a, 1.6);
      K.arrow(ctx, L.xR + 40, L.y2 + A + 10, L.xR + 14, L.y2 + A + 10, C.you, 1.6);
      if (!L.nar) { K.text(ctx, 'הגל יוצא', L.xR + 4, L.y1 - A - 12, C.a, K.SMALL, 'left', true); K.text(ctx, 'ההד חוזר', L.xR + 48, L.y2 + A + 12, C.you, K.SMALL, 'left', true); }
      /* one wavelength, for scale */
      var sx0 = L.nar ? L.xR + 6 : L.xR + 120, sy = L.nar ? L.y1 - A - 26 : L.y1 - A - 28, lp = lamMm * L.sc;
      if (sx0 + lp < xg - 10) { K.line(ctx, sx0, sy, sx0 + lp, sy, C.muted, 1.2); K.line(ctx, sx0, sy - 4, sx0, sy + 4, C.muted, 1.2); K.line(ctx, sx0 + lp, sy - 4, sx0 + lp, sy + 4, C.muted, 1.2); K.text(ctx, 'λ = ' + fmt(lamMm / 10, 1) + ' ס"מ', sx0 + lp + 6, sy, C.muted, K.SMALL, 'left'); }
      /* the receiver: a dial of the echo's phase, compared with the first image */
      H.dish(ctx, L.xR - 14, mid, 0, C, L.nar ? 0.7 : 0.9);
      var turns = 2 * d / lamMm, ph = turns * TAU;
      K.ring(ctx, L.dx, L.dy, L.dr, C.line, 1.2);
      K.arrow(ctx, L.dx, L.dy, L.dx + L.dr * 0.9, L.dy, C.muted, 1.8);
      K.arrow(ctx, L.dx, L.dy, L.dx + L.dr * 0.9 * Math.cos(ph), L.dy - L.dr * 0.9 * Math.sin(ph), C.you, 2.6);
      if (ph > 0.05) { ctx.save(); ctx.strokeStyle = C.you + '88'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(L.dx, L.dy, L.dr * 0.35, 0, -Math.min(ph, TAU - 1e-3), true); ctx.stroke(); ctx.restore(); }
      K.text(ctx, 'הפאזה במקלט', L.dx, L.dy - L.dr - 12, C.text, K.SMALL, 'center', true);
      K.text(ctx, 'סיבובים: ' + Math.floor(turns + 1e-9), L.dx, L.dy + L.dr + 13, C.muted, K.SMALL, 'center', true);
      hand.paint(ctx);
      /* words */
      var half = lamMm / 2, deg = Math.round((turns % 1) * 360 + 1e-6) % 360, full = Math.floor(turns + 1e-9);
      var t = 'תחום <b>' + band.value + '</b>, אורך גל <b>' + fmt(lamMm / 10, 1) + ' ס"מ</b>: סיבוב שלם של הפאזה לכל <b>' + fmt(half, 1) + ' מ"מ</b> של תזוזה. ';
      if (d === 0) t += 'הקרקע במקום שבו הייתה בצילום הראשון, וההד חוזר באותה פאזה.';
      else t += 'הקרקע התרחקה מהמכ"ם ב-<b>' + fmt(d, 1) + ' מ"מ</b>, והדרך הלוך וחזור התארכה ב-<b>' + fmt(2 * d, 1) + ' מ"מ</b>: הפאזה של ההד זזה ב-' +
        (full ? '<b>' + full + '</b> ' + (full === 1 ? 'סיבוב שלם' : 'סיבובים שלמים') + ' ועוד ' : '') + '<b>' + deg + '°</b>.' +
        (full ? ' המקלט רואה רק את השארית: סיבוב שלם נראה בדיוק כמו אפס.' : '');
      out.set(t);
    });
  });

  /* =====================================================================================
     3. Deformation fringes: a vertical Gaussian uplift between two passes, seen along a line of sight 35 deg from the
        vertical. One fringe (one turn of colour) per half wavelength of motion along the line of sight. Vegetation on part
        of the map loses coherence: its pixels get random phase, less so in a long wave.
     ===================================================================================== */
  Campus.sim('t6-fringes', function (host, api) {
    var C = api.colors, nar = K.narrow(), cv = api.canvas(nar ? 1.75 : 0.56), N = 150, off = document.createElement('canvas'), noise = noiseField(N, 29);
    var band = api.choice({ label: 'תחום', value: 'C', options: BANDS3 });
    var up = api.slider({ label: 'התרוממות במרכז', min: 0, max: 30, step: 0.5, value: 10, unit: 'ס"מ', digits: 1 });
    var veg = api.toggle({ label: 'יער על המדרון המזרחי', value: false });
    var out = api.readout();
    api.note('מודל: התרוממות אנכית בלבד, בצורת פעמון ברוחב של כ-5 ק"מ, וקו ראייה בזווית של 35° מהאנך. בין שני הצילומים עברו 12 ימים. הקוהרנטיות של כל כיסוי היא ערך להמחשה. במפות אמיתיות מסירים קודם את הפסים שיוצרים הגיאומטריה והטופוגרפיה, וכאן הם כבר הוסרו.');
    api.onState(function (s) { if (s.band) band.set(s.band); if (s.U != null) up.set(s.U); if (s.veg != null) veg.set(s.veg); });
    function inForest(x, y) { return veg.value && x * MAP_KM / 2 > 2 + 3 * Math.sin(y * MAP_KM / 2 / 5); }
    function los(U, r2) { return U * Math.cos(INC_IF * D2R) * Math.exp(-r2 / (2 * SIG_KM * SIG_KM)); }   // cm along the line of sight
    var key = '';
    function render() {
      var lam = H.BANDS[band.value].lam * 100, U = up.value, k2 = band.value + U + veg.value;
      if (k2 === key) return; key = k2;
      var gR = sigPhi(COH.rock[band.value]), gF = sigPhi(COH.forest[band.value]), hk = MAP_KM / 2;
      paintIfg(off, N, function (x, y) { return 4 * Math.PI * los(U, (x * hk) * (x * hk) + (y * hk) * (y * hk)) / lam; },
        function (x, y) { return inForest(x, y) ? gF : gR; }, noise);
    }
    function lay() {
      var w = cv.w, h = cv.h, n = w < 480, ms = n ? Math.min(w - 24, h * 0.48) : Math.min(h - 66, w * 0.46);
      var mx = n ? (w - ms) / 2 : 14, my = n ? 26 : 26;
      var gx0 = n ? 30 : mx + ms + 46, gx1 = w - (n ? 24 : 30), gy0 = n ? my + ms + 74 : 56, gy1 = n ? h - 80 : h - 70;
      return { w: w, h: h, nar: n, ms: ms, mx: mx, my: my, gx0: gx0, gx1: gx1, gy0: gy0, gy1: gy1 };
    }
    var frozen = null;                                   // the graph's scale stays put while the peak is dragged
    function ymax() { if (frozen) return frozen; var lam = H.BANDS[band.value].lam * 100, p = los(up.value, 0); return Math.max(p * 1.18, lam / 2 * 1.25, 1); }
    var hand = api.grab(cv, [{ color: C.you,
      at: function () { var L = lay(), P = H.plot({ x0: L.gx0, y0: L.gy0, x1: L.gx1, y1: L.gy1, xmin: -MAP_KM / 2, xmax: MAP_KM / 2, ymin: 0, ymax: ymax() }); return [P.X(0), P.Y(los(up.value, 0))]; },
      set: function (x, y) { var L = lay(), ym = ymax(), v = (L.gy1 - y) / (L.gy1 - L.gy0) * ym; up.set(H.step(v / Math.cos(INC_IF * D2R), 0.5, 0, 30)); },
      start: function () { frozen = ymax(); }, end: function () { frozen = null; } }],
      { hint: 'גררו את הפסגה בגרף' });
    api.onDraw(function () {
      var ctx = cv.ctx, L = lay(), w = L.w, h = L.h, lam = H.BANDS[band.value].lam * 100, U = up.value, p0 = los(U, 0), nf = p0 / (lam / 2);
      ctx.clearRect(0, 0, w, h);
      render();
      ctx.save(); ctx.imageSmoothingEnabled = true; ctx.drawImage(off, L.mx, L.my, L.ms, L.ms); ctx.restore();
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(L.mx + 0.5, L.my + 0.5, L.ms, L.ms); ctx.restore();
      K.text(ctx, 'מפה אינטרפרומטרית' + (L.mx + L.ms > 205 ? ', ' + MAP_KM + ' על ' + MAP_KM + ' ק"מ' : ''), L.mx + L.ms, L.my - 12, C.text, K.SMALL, 'right', true);
      if (veg.value) K.tag(ctx, 'יער', L.mx + L.ms * 0.86, L.my + L.ms - 18, C.c, K.SMALL, 'center', true);
      /* scale bar and the colour legend under the map */
      var sb = L.ms * 10 / MAP_KM, sy = L.my + L.ms + 14;
      K.line(ctx, L.mx, sy, L.mx + sb, sy, C.muted, 2); K.text(ctx, '10 ק"מ', L.mx + sb + 6, sy, C.muted, K.SMALL, 'left', true);
      wheelBar(ctx, L.mx + L.ms - 70, sy + 11, 70, 10, 'פס = ' + fmt(lam / 2, lam < 10 ? 1 : 0) + ' ס"מ', C);
      /* the profile through the centre */
      var o = { x0: L.gx0, y0: L.gy0, x1: L.gx1, y1: L.gy1, xmin: -MAP_KM / 2, xmax: MAP_KM / 2, ymax: ymax(), step: lam / 2, C: C,
        f: function (x) { return los(U, x * x); }, phase: function (x) { return 4 * Math.PI * los(U, x * x) / lam; }, ylab: 'תזוזה לאורך קו הראייה, ס"מ' };
      var P = profile(ctx, o);
      K.text(ctx, '0', o.x0 - 6, o.y1, C.muted, K.NUMS, 'right');
      K.text(ctx, fmt(o.ymax, o.ymax < 10 ? 1 : 0), o.x0 - 6, o.y0 + 2, C.muted, K.NUMS, 'right');
      K.text(ctx, L.nar ? 'חתך דרך המרכז' : 'חתך ממערב למזרח, דרך המרכז', (o.x0 + o.x1) / 2, o.y1 + 28, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'קווים: כל ' + fmt(lam / 2, lam < 10 ? 1 : 0) + ' ס"מ', o.x1, o.y0 - 12, C.muted, K.SMALL, 'right', true);
      hand.paint(ctx);
      /* words */
      var t = 'הקרקע במרכז עלתה <b>' + fmt(U, 1) + ' ס"מ</b>. לאורך קו הראייה, בזווית של <b>' + INC_IF + '°</b> מהאנך, זה <b>' + fmt(p0, 1) + ' ס"מ</b>. ' +
        'בתחום <b>' + band.value + '</b> פס אחד, סיבוב שלם של הצבעים, הוא <b>' + fmt(lam / 2, lam < 10 ? 1 : 0) + ' ס"מ</b>, ולכן מהשוליים ועד המרכז יש <b>' + fmt(nf, 1) + '</b> פסים. ';
      if (veg.value) t += band.value === 'L' ? 'ביער, הגל הארוך חודר עד הגזעים והענפים הגדולים, שכמעט לא זזו בין הצילומים: הפסים נשמרים, עם קצת רעש.' :
        'ביער, הגל ' + (band.value === 'X' ? 'הקצר' : 'הבינוני') + ' חוזר מעלים וענפים קטנים, שזזו ברוח ובצמיחה: הפאזה שם אקראית, ו<b>הפסים נמחקים</b>.';
      else t += 'הקרקע חשופה ויציבה, והפסים חדים.';
      out.set(t);
    });
  });

  /* =====================================================================================
     4. Height from two antennas at once: the path difference between the two depends on the height of each point.
        One fringe per height of ambiguity h_a = lambda R sin(inc) / B (one antenna sends, both receive). Flat-earth
        fringes removed.
     ===================================================================================== */
  Campus.sim('t6-dem', function (host, api) {
    var C = api.colors, nar = K.narrow(), cv = api.canvas(nar ? 1.75 : 0.56), N = 170, off = document.createElement('canvas');
    var G = H.sideGeom(DEM.h, DEM.inc), R = G.slant * 1000;     // m, slant range
    var bl = H.logSlider(api, { label: 'מרחק בין האנטנות', min: 50, max: 500, value: 200, unit: 'מ\'', format: function (v) { return fmt(v); } });
    var hm = api.slider({ label: 'גובה ההר', min: 100, max: 1500, step: 10, value: 600, unit: 'מ\'', digits: 0, format: function (v) { return fmt(v); } });
    var out = api.readout();
    api.note('גיאומטריה כמו של TanDEM-X: תחום X, גובה 514 ק"מ, זווית פגיעה של 35°; לוויין אחד משדר ושניהם קולטים. המרחק בין האנטנות נמדד בניצב לקו הראייה. הפסים של קרקע שטוחה, שהגיאומטריה יוצרת, כבר הוסרו. ההר מדומה.');
    api.onState(function (s) { if (s.B != null) bl.set(s.B); if (s.hm != null) hm.set(s.hm); });
    function ha() { return DEM.lam * R * Math.sin(DEM.inc * D2R) / bl.value; }      // m of height per fringe
    function hill(xk, yk) {                                                             // m, at x, y in km from the centre
      var a = Math.exp(-((xk + 2) * (xk + 2) + (yk - 1) * (yk - 1)) / (2 * 20.25)), b = 0.45 * Math.exp(-((xk - 6) * (xk - 6) + (yk + 5) * (yk + 5)) / (2 * 12.25));
      return hm.value * (a + b) / 1.0076;
    }
    var key = '';
    function render() {
      var k2 = bl.value + '|' + hm.value; if (k2 === key) return; key = k2;
      var hk = DEM.map / 2, a = ha();
      paintIfg(off, N, function (x, y) { return TAU * hill(x * hk, y * hk) / a; }, null, null);
    }
    function lay() {
      var w = cv.w, h = cv.h, n = w < 480, ms = n ? Math.min(w - 24, h * 0.48) : Math.min(h - 66, w * 0.46);
      var mx = n ? (w - ms) / 2 : 14, my = 26;
      return { w: w, h: h, nar: n, ms: ms, mx: mx, my: my, gx0: n ? 34 : mx + ms + 52, gx1: w - (n ? 24 : 30), gy0: n ? my + ms + 74 : 56, gy1: n ? h - 80 : h - 70 };
    }
    var frozen = null;
    function ymax() { return frozen || hm.value * 1.15; }
    var hand = api.grab(cv, [{ color: C.you,
      at: function () { var L = lay(), P = H.plot({ x0: L.gx0, y0: L.gy0, x1: L.gx1, y1: L.gy1, xmin: -DEM.map / 2, xmax: DEM.map / 2, ymin: 0, ymax: ymax() }); return [P.X(-2), P.Y(hill(-2, 1))]; },
      set: function (x, y) { var L = lay(), v = (L.gy1 - y) / (L.gy1 - L.gy0) * ymax(); hm.set(H.step(v, 10, 100, 1500)); },
      start: function () { frozen = ymax(); }, end: function () { frozen = null; } }],
      { hint: 'גררו את הפסגה בגרף' });
    api.onDraw(function () {
      var ctx = cv.ctx, L = lay(), w = L.w, h = L.h, a = ha(), nf = hm.value / a;
      ctx.clearRect(0, 0, w, h);
      render();
      ctx.save(); ctx.imageSmoothingEnabled = true; ctx.drawImage(off, L.mx, L.my, L.ms, L.ms); ctx.restore();
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(L.mx + 0.5, L.my + 0.5, L.ms, L.ms); ctx.restore();
      K.text(ctx, 'מפה של הפרש הפאזה, ' + DEM.map + ' על ' + DEM.map + ' ק"מ', L.mx + L.ms, L.my - 12, C.text, K.SMALL, 'right', true);
      var sb = L.ms * 10 / DEM.map, sy = L.my + L.ms + 14;
      K.line(ctx, L.mx, sy, L.mx + sb, sy, C.muted, 2); K.text(ctx, '10 ק"מ', L.mx + sb + 6, sy, C.muted, K.SMALL, 'left', true);
      wheelBar(ctx, L.mx + L.ms - 70, sy + 11, 70, 10, 'פס = ' + fmt(a) + ' מ\'', C);
      var o = { x0: L.gx0, y0: L.gy0, x1: L.gx1, y1: L.gy1, xmin: -DEM.map / 2, xmax: DEM.map / 2, ymax: ymax(), step: a, C: C,
        f: function (x) { return hill(x, 1); }, phase: function (x) { return TAU * hill(x, 1) / a; }, ylab: 'גובה, מטרים' };
      profile(ctx, o);
      K.text(ctx, '0', o.x0 - 6, o.y1, C.muted, K.NUMS, 'right');
      K.text(ctx, fmt(o.ymax), o.x0 - 6, o.y0 + 2, C.muted, K.NUMS, 'right');
      K.text(ctx, L.nar ? 'חתך דרך הפסגה' : 'חתך ממערב למזרח, דרך הפסגה', (o.x0 + o.x1) / 2, o.y1 + 28, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'קווים: כל ' + fmt(a) + ' מ\'', o.x1, o.y0 - 12, C.muted, K.SMALL, 'right', true);
      hand.paint(ctx);
      out.set('שתי אנטנות במרחק <b>' + fmt(bl.value) + ' מ\'</b> זו מזו. כל נקודה במרחק קצת אחר מכל אחת, וההפרש תלוי בגובה שלה: פס אחד, סיבוב שלם של הצבעים, הוא <b>' + fmt(a) + ' מ\'</b> של גובה. ' +
        'ההר בגובה <b>' + fmt(hm.value) + ' מ\'</b> מכוסה ב-<b>' + fmt(nf, nf < 10 ? 1 : 0) + '</b> פסים, והם קווי גובה, כמו במפה טופוגרפית. ' +
        (bl.value >= 350 ? 'מרחק גדול: פסים צפופים ומדידה רגישה, אבל במדרונות תלולים קשה כבר לספור אותם.' : bl.value <= 80 ? 'מרחק קטן: פסים מעטים, קל לספור אותם, אבל כל טעות בפאזה היא הרבה מטרים.' : ''));
    });
  });

  /* =====================================================================================
     Glossary visuals: polarization (a wave that swings in V, then in H) and fringes (an uplift that grows and shrinks).
     ===================================================================================== */
  Campus.gloss('g-pol', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), t0 = 0;
    api.onDraw(draw);
    api.loop(function (dt, t) { t0 = t; draw(); });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cy = h * 0.58, x0 = 44, x1 = w - 44, A = h * 0.28, V = Math.floor(t0 / 3) % 2 === 0, k, pts = [];
      ctx.clearRect(0, 0, w, h);
      /* a floor in perspective, to say "horizontal"; its depth direction is (0.87, -0.5) */
      H.fill(ctx, [[x0 - 28, cy + 16], [x1 - 28, cy + 16], [x1 + 28, cy - 16], [x0 + 28, cy - 16]], C.a + '16');
      K.arrow(ctx, x0, cy, x1, cy, C.muted, 1.4);
      for (k = 0; k <= 160; k++) {
        var u = k / 160, x = x0 + (x1 - x0) * u, s = Math.sin(TAU * (3 * u - t0 * 0.8));
        pts.push(V ? [x, cy - A * s] : [x + 0.87 * 28 * s, cy - 0.5 * 28 * s]);
      }
      H.curve(ctx, pts, V ? C.a : C.b, 2.4);
      K.tag(ctx, V ? 'קיטוב אנכי (V)' : 'קיטוב אופקי (H)', w / 2, 16, V ? C.a : C.b, K.SMALL, 'center', true);
    }
  });
  Campus.gloss('g-fringe', function (host, api) {
    var C = api.colors, cv = api.canvas(0.55), N = 70, off = document.createElement('canvas'), lam = H.BANDS.C.lam * 100, t0 = 2;
    api.onDraw(draw);
    api.loop(function (dt) { t0 += dt; draw(); });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, ms = Math.round(Math.min(h - 34, w * 0.54)), bx = ms + 24, U = 6 * (1 - Math.cos(t0 * 0.7));            // cm, 0 to 12 and back
      ctx.clearRect(0, 0, w, h);
      paintIfg(off, N, function (x, y) { return 4 * Math.PI * U * Math.cos(INC_IF * D2R) * Math.exp(-(x * x + y * y) * 8) / lam; }, null, null);
      ctx.save(); ctx.imageSmoothingEnabled = true; ctx.drawImage(off, 12, 10, ms, ms); ctx.restore();
      K.text(ctx, 'התרוממות', w - 14, 24, C.text, K.SMALL, 'right', true); K.text(ctx, fmt(U, 1) + ' ס"מ', w - 14, 42, C.text, K.SMALL, 'right', true);
      wheelBar(ctx, bx, h * 0.55, w - 14 - bx, 10, '', C);
      K.text(ctx, 'פס = 2.8 ס"מ', w - 14, h * 0.55 + 24, C.muted, K.SMALL, 'right', true);
    }
  });
})();
