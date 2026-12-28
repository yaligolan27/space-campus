/* Chapter 8, topic 2: geometric optics: pinhole, refraction, dispersion, lenses and mirrors. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH08, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var PH_L = 200;               // mm, depth of the pinhole box (hole to back wall)
  var PH_U = 10000;             // mm, distance of the object (a 1.6 m arrow 10 m away)
  var PH_OBJ = 1600;            // mm, height of the object
  var LAM_MM = 0.00055;         // mm, green light
  var N_MAT = { water: [1.333, 'מים'], glass: [1.5, 'זכוכית'], diamond: [2.42, 'יהלום'] };   // [f11]
  /* N-BK7 glass: n = A + B / lambda^2 (lambda in um), fitted to 1.5224 at 486 nm and 1.5143 at 656 nm [f14] */
  var BK7_B = (1.5224 - 1.5143) / (1 / (0.486 * 0.486) - 1 / (0.656 * 0.656)), BK7_A = 1.5168 - BK7_B / (0.588 * 0.588);
  var PRISM_X = 4;              // the drawn spread of colours is 4 times the real one (stated in the note)
  /* Example camera for t2-cassegrain (an illustrative design, not a particular satellite): primary 1.1 m across with a focal length
     of 2.2 m, final focus 0.6 m behind the primary. */
  var CS_D = 1.1, CS_F1 = 2.2, CS_B = 0.6, DET = 8e-6;   // m; DET = detector size [f25]
  var CAR_ANG = H.CAR_L / 500e3;                          // rad, a car's length seen from 500 km [f22]

  /* ---- 2D vector helpers for ray tracing ---- */
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function mul(a, k) { return [a[0] * k, a[1] * k]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
  function norm(a) { var l = Math.hypot(a[0], a[1]); return [a[0] / l, a[1] / l]; }
  /* Refraction of unit direction d at a surface with unit normal nrm (either side), from index n1 into n2. null = total internal reflection. */
  function refract(d, nrm, n1, n2) {
    var N = dot(d, nrm) < 0 ? nrm : mul(nrm, -1), ci = -dot(d, N), eta = n1 / n2, k = 1 - eta * eta * (1 - ci * ci);
    if (k < 0) return null;
    return norm(add(mul(d, eta), mul(N, eta * ci - Math.sqrt(k))));
  }
  function reflect(d, nrm) { return sub(d, mul(nrm, 2 * dot(d, nrm))); }
  /* Distance along the ray p + t d to the segment a-b (or Infinity). */
  function hit(p, d, a, b) {
    var e = sub(b, a), den = d[0] * e[1] - d[1] * e[0];
    if (Math.abs(den) < 1e-12) return Infinity;
    var w = sub(a, p), t = (w[0] * e[1] - w[1] * e[0]) / den, u = (w[0] * d[1] - w[1] * d[0]) / den;
    return t > 1e-6 && u >= 0 && u <= 1 ? t : Infinity;
  }
  /* Fresnel reflectance (unpolarized) at incidence angle i (rad) from n1 to n2. */
  function fresnel(i, n1, n2) {
    var s = n1 / n2 * Math.sin(i); if (s >= 1) return 1;
    var t = Math.asin(s), ci = Math.cos(i), ct = Math.cos(t);
    var rs = (n1 * ci - n2 * ct) / (n1 * ci + n2 * ct), rp = (n1 * ct - n2 * ci) / (n1 * ct + n2 * ci);
    return (rs * rs + rp * rp) / 2;
  }
  /* Disk offsets for drawing a blurred shape. */
  function disk(n) { var o = [], k; for (k = 0; k < n; k++) { var r = Math.sqrt((k + 0.5) / n), a = k * 2.39996; o.push([r * Math.cos(a), r * Math.sin(a)]); } return o; }
  var DISK = disk(36);

  /* =====================================================================================
     1. Pinhole camera: a big hole is bright and blurred, a tiny one sharp and dark (until diffraction).
     ===================================================================================== */
  function phBlur(d) {             // mm on the back wall: geometric (the hole's shadow) and diffraction (Airy diameter)
    var g = d * (1 + PH_L / PH_U), f = 2.44 * LAM_MM * PH_L / d;
    return { g: g, f: f, t: Math.sqrt(g * g + f * f) };
  }
  function arrowPath(ctx, x, y, hgt, wd) {   // an arrow with its tip at (x, y) pointing up (hgt > 0) or down (hgt < 0)
    var s = hgt > 0 ? 1 : -1, H2 = Math.abs(hgt);
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x + wd, y + s * H2 * 0.3); ctx.lineTo(x + wd * 0.35, y + s * H2 * 0.3); ctx.lineTo(x + wd * 0.35, y + s * H2);
    ctx.lineTo(x - wd * 0.35, y + s * H2); ctx.lineTo(x - wd * 0.35, y + s * H2 * 0.3); ctx.lineTo(x - wd, y + s * H2 * 0.3); ctx.closePath();
  }
  function pinholeDraw(ctx, C, w, h, d, nar, mini) {
    var dg = mini ? { x0: 0, y0: 0, w: w, h: h } : nar ? { x0: 0, y0: 0, w: w, h: h * 0.52 } : { x0: 0, y0: 0, w: w * 0.6, h: h };
    var yc = dg.y0 + dg.h * 0.5, ox = dg.x0 + dg.w * 0.08, oh = dg.h * 0.34, xh = dg.x0 + dg.w * 0.55, xs = dg.x0 + dg.w * 0.93, bh = dg.h * 0.36;
    var hd = 3 + 26 * Math.log(d / 0.1) / Math.log(80);   // drawn hole size (not to scale)
    var top = [ox, yc + oh * 0.5 - oh], bot = [ox, yc + oh * 0.5], k, P;
    /* the object */
    ctx.save(); ctx.fillStyle = C.c; arrowPath(ctx, ox, top[1], oh, 10); ctx.fill(); ctx.restore();
    /* the light cones from the top and the bottom of the object through the hole */
    [[top, C.c], [bot, C.c]].forEach(function (q) {
      P = q[0];
      var a = [xh, yc - hd / 2], b = [xh, yc + hd / 2];
      function ext(e) { var t = (xs - P[0]) / (e[0] - P[0]); return [xs, P[1] + (e[1] - P[1]) * t]; }
      var ea = ext(a), eb = ext(b);
      ctx.save(); ctx.fillStyle = q[1] + '30'; ctx.beginPath(); ctx.moveTo(P[0], P[1]); ctx.lineTo(a[0], a[1]); ctx.lineTo(ea[0], ea[1]); ctx.lineTo(eb[0], eb[1]); ctx.lineTo(b[0], b[1]); ctx.closePath(); ctx.fill(); ctx.restore();
      K.line(ctx, P[0], P[1], ea[0], ea[1], q[1] + '99', 1); K.line(ctx, P[0], P[1], eb[0], eb[1], q[1] + '99', 1);
      K.line(ctx, xs - 2, ea[1], xs - 2, eb[1], C.you, 4);
    });
    /* the box: front wall with the hole, back wall */
    ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 3; ctx.beginPath();
    ctx.moveTo(xh, yc - bh); ctx.lineTo(xh, yc - hd / 2); ctx.moveTo(xh, yc + hd / 2); ctx.lineTo(xh, yc + bh);
    ctx.moveTo(xh, yc - bh); ctx.lineTo(xs + 4, yc - bh); ctx.lineTo(xs + 4, yc + bh); ctx.lineTo(xh, yc + bh); ctx.stroke(); ctx.restore();
    return { dg: dg, xh: xh, yc: yc, hd: hd, xs: xs };
  }
  Campus.sim('t2-pinhole', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.15 : 0.5);
    var dia = H.logSlider(api, { label: 'קוטר הנקב', min: 0.1, max: 8, value: 2, unit: 'מ"מ' });
    var out = api.readout();
    api.note('לא בקנה מידה. קופסה בעומק 20 ס"מ, וחץ בגובה 1.6 מ' + "'" + ' במרחק 10 מ' + "'" + '. בתמונה שמימין הבהירות דחוסה, כדי שגם נקב זעיר ייראה; את הבהירות האמיתית מראה הפס.');
    api.onState(function (s) { if (s.d != null) dia.set(s.d); });
    var L = null;
    /* The upper edge of the hole is a handle: up and down opens and closes it. */
    var hand = api.grab(cv, [{ color: C.you, at: function () { return L ? [L.xh, L.yc - L.hd / 2] : null; },
      set: function (x, y) { var hd = K.clamp(2 * (L.yc - y), 3, 29); dia.set(H.tidy2(0.1 * Math.pow(80, (hd - 3) / 26))); } }], { hint: 'גררו את שולי הנקב' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, d = dia.value, B = phBlur(d);
      ctx.clearRect(0, 0, w, h);
      L = pinholeDraw(ctx, C, w, h, d, nar);
      /* the picture on the back wall, seen face on */
      var pn = nar ? { x: w * 0.12, y: h * 0.56, s: Math.min(w * 0.76, h * 0.36) } : { x: w * 0.64, y: Math.max(20, h * 0.08), s: Math.min(w * 0.32, h * 0.74) };
      var fieldMm = 50, pxmm = pn.s / fieldMm, img = PH_OBJ * PH_L / PH_U * pxmm, rb = B.t / 2 * pxmm;
      /* the inside of the box is dark, on a light page too: light is added on it */
      var dark = 'rgba(0,0,0,0.5)'; if (document.documentElement.classList.contains('day')) { dark = ctx.createLinearGradient(0, pn.y, 0, pn.y + pn.s); dark.addColorStop(0, '#0b1018'); dark.addColorStop(1, '#060a10'); }
      ctx.save(); ctx.fillStyle = dark; ctx.fillRect(pn.x, pn.y, pn.s, pn.s); ctx.strokeStyle = C.line; ctx.strokeRect(pn.x + 0.5, pn.y + 0.5, pn.s, pn.s);
      ctx.beginPath(); ctx.rect(pn.x, pn.y, pn.s, pn.s); ctx.clip();
      var bright = K.clamp(0.22 + 0.78 * Math.pow(d / 8, 0.7), 0.22, 1);
      ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = C.c;
      DISK.forEach(function (o) { ctx.globalAlpha = bright / DISK.length * 2.2; arrowPath(ctx, pn.x + pn.s / 2 + o[0] * rb, pn.y + pn.s / 2 + img / 2 + o[1] * rb, -img, img * 0.2); ctx.fill(); });
      ctx.restore();
      K.text(ctx, 'הדמות על הדופן האחורית', pn.x + pn.s, pn.y - 10, C.muted, K.SMALL, 'right', true);
      /* light meter: relative amount of light, log scale from 0.1 mm to 8 mm */
      var mx = pn.x, my = pn.y + pn.s + 14, mw = pn.s, u = Math.log(d / 0.1) / Math.log(80);
      ctx.save(); ctx.fillStyle = C.you + '33'; ctx.fillRect(mx, my, mw, 8); ctx.fillStyle = C.you; ctx.fillRect(mx, my, mw * u, 8); ctx.restore();
      K.text(ctx, 'כמות האור', nar ? mx : mx + mw, my + 20, C.muted, K.SMALL, nar ? 'left' : 'right', true);
      hand.paint(ctx);
      out.set('נקב בקוטר <b>' + H.n2(d) + ' מ"מ</b>. הצל של הנקב מורח כל נקודה לכתם של <b>' + H.n2(B.g) + ' מ"מ</b>, והעקיפה מוסיפה <b>' + H.n2(B.f) + ' מ"מ</b>: ' +
        'הכתם הכולל כ-<b>' + H.n2(B.t) + ' מ"מ</b>, על דמות בגובה 32 מ"מ. נכנס פי <b>' + H.n2(d * d) + '</b> יותר אור מאשר בנקב של מילימטר. ' +
        (d > 1.5 ? 'הנקב גדול: בהיר ומטושטש.' : d < 0.35 ? 'הנקב כל כך קטן שהעקיפה מטשטשת יותר מהנקב עצמו, והאור מעט מאוד.' : 'קרוב לנקב הטוב ביותר לקופסה הזאת, כחצי מילימטר: חד ככל האפשר, אבל חשוך.'));
    });
  });

  /* =====================================================================================
     2. Reflection and refraction at one boundary: Snell's law and the critical angle.
     ===================================================================================== */
  function snellGeo(w, h) { return { ox: w / 2, oy: h * 0.5, R: Math.min(w * 0.42, h * 0.44) }; }
  function snellDraw(ctx, C, w, h, th1, n1, n2, names, small) {
    var G = snellGeo(w, h), ox = G.ox, oy = G.oy, R = G.R, i = th1 * D2R, s2 = n1 / n2 * Math.sin(i), tir = s2 > 1, t = tir ? null : Math.asin(s2);
    var Rf = fresnel(i, n1, n2);
    ctx.save();
    ctx.fillStyle = C.a + Math.round(K.clamp((n1 - 1) * 60, 0, 200)).toString(16).padStart(2, '0'); ctx.fillRect(0, 0, w, oy);
    ctx.fillStyle = C.a + Math.round(K.clamp((n2 - 1) * 60, 0, 200)).toString(16).padStart(2, '0'); ctx.fillRect(0, oy, w, h - oy);
    ctx.restore();
    K.line(ctx, 0, oy, w, oy, C.line, 1.5);
    K.line(ctx, ox, oy - R - 10, ox, oy + R + 10, C.muted, 1, [4, 5]);
    if (!small) { K.text(ctx, names[0], 12, 16, C.muted, K.SMALL, 'left', true); K.text(ctx, names[1], 12, oy + 18, C.muted, K.SMALL, 'left', true); }
    var P = [ox - R * Math.sin(i), oy - R * Math.cos(i)], Q = [ox + R * Math.sin(i), oy - R * Math.cos(i)];
    K.arrow(ctx, P[0], P[1], ox, oy, C.you, 3);
    K.arrow(ctx, ox, oy, Q[0], Q[1], C.b + (tir ? '' : Math.round(55 + 200 * Math.sqrt(Rf)).toString(16).padStart(2, '0')), tir ? 3 : 2);
    if (!tir) K.arrow(ctx, ox, oy, ox + R * Math.sin(t), oy + R * Math.cos(t), C.c, 3);
    /* angle arcs from the normal */
    ctx.save(); ctx.lineWidth = 1.5; ctx.strokeStyle = C.you; ctx.beginPath(); ctx.arc(ox, oy, R * 0.28, -Math.PI / 2 - i, -Math.PI / 2); ctx.stroke();
    if (!tir) { ctx.strokeStyle = C.c; ctx.beginPath(); ctx.arc(ox, oy, R * 0.34, Math.PI / 2 - t, Math.PI / 2); ctx.stroke(); }
    ctx.restore();
    if (!small) {
      K.text(ctx, 'θ₁', ox - R * 0.36 * Math.sin(i / 2) - 4, oy - R * 0.36 * Math.cos(i / 2) - 6, C.you, K.SYM);
      if (!tir) K.text(ctx, 'θ₂', ox + R * 0.44 * Math.sin(t / 2) + 4, oy + R * 0.44 * Math.cos(t / 2) + 6, C.c, K.SYM);
    }
    return { P: P, tir: tir, t: t, Rf: Rf };
  }
  Campus.sim('t2-snell', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.52), mat = 'water', dir = 'in';
    var ang = api.slider({ label: 'זווית הפגיעה', min: 0, max: 89, step: 1, value: 30, unit: '°', digits: 0 });
    var matC = api.choice({ label: 'החומר', options: [{ value: 'water', label: 'מים' }, { value: 'glass', label: 'זכוכית' }, { value: 'diamond', label: 'יהלום' }], value: 'water', onChange: function (v) { mat = v; } });
    var dirC = api.choice({ label: 'הכיוון', options: [{ value: 'in', label: 'מאוויר לחומר' }, { value: 'out', label: 'מהחומר לאוויר' }], value: 'in', onChange: function (v) { dir = v; } });
    var out = api.readout();
    api.note('הקרן הצהובה פוגעת בגבול, הקרן הירוקה נשברת והקרן הכתומה מוחזרת. עובי הקרן הכתומה גדל עם החלק המוחזר. הזוויות נמדדות מהאנך המקווקו. מקדם השבירה של אוויר: 1.0003, כאן 1.');
    api.onState(function (s) { if (s.a != null) ang.set(s.a); if (s.mat) matC.set(s.mat); if (s.dir) dirC.set(s.dir); });
    var hand = api.grab(cv, [{ color: C.you,
      at: function () { var G = snellGeo(cv.w, cv.h), i = ang.value * D2R; return [G.ox - G.R * Math.sin(i), G.oy - G.R * Math.cos(i)]; },
      set: function (x, y) { var G = snellGeo(cv.w, cv.h); ang.set(H.step(Math.atan2(G.ox - x, Math.max(1, G.oy - y)) * R2D, 1, 0, 89)); } }], { hint: 'גררו את הקרן הצהובה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, n = N_MAT[mat][0], n1 = dir === 'in' ? 1 : n, n2 = dir === 'in' ? n : 1;
      var names = dir === 'in' ? ['אוויר', N_MAT[mat][1]] : [N_MAT[mat][1], 'אוויר'];
      ctx.clearRect(0, 0, w, h);
      var r = snellDraw(ctx, C, w, h, ang.value, n1, n2, names);
      hand.paint(ctx);
      var crit = Math.asin(1 / n) * R2D, txt;
      if (r.tir) txt = 'זווית הפגיעה <b>' + ang.value + '°</b> גדולה מהזווית הקריטית, <b>' + fmt(crit, 1) + '°</b>: אין קרן נשברת, וכל האור מוחזר פנימה. זו <b>החזרה גמורה</b>.';
      else txt = 'זווית הפגיעה <b>' + ang.value + '°</b>, וזווית השבירה <b>' + fmt(r.t * R2D, 1) + '°</b>: הקרן ' +
        (ang.value === 0 ? 'לא משנה כיוון, כי היא פוגעת לאורך האנך.' : n2 > n1 ? '<b>מתקרבת לאנך</b>, כי היא נכנסת לחומר שבו האור איטי יותר.' : '<b>מתרחקת מהאנך</b>, כי היא יוצאת לחומר שבו האור מהיר יותר.') +
        ' כ-<b>' + Math.round(r.Rf * 100) + '%</b> מהאור מוחזר.' + (dir === 'out' ? ' הזווית הקריטית כאן: <b>' + fmt(crit, 1) + '°</b>.' : '');
      var nb = '\u00a0', lhs = fmt(n1, 2) + nb + '×' + nb + 'sin' + nb + ang.value + '°';   /* one left-to-right run, so a line break cannot split a term */
      out.set(txt + ' לפי חוק סנל: <b>' + lhs + ' = ' + fmt(n1 * Math.sin(ang.value * D2R), 3) + '</b>' + (r.tir ? ', יותר ממקדם השבירה של האוויר.' : ', וגם <b>' + fmt(n2, 2) + nb + '×' + nb + 'sin' + nb + fmt(r.t * R2D, 1) + '° = ' + fmt(n1 * Math.sin(ang.value * D2R), 3) + '</b>.'));
    });
  });

  /* =====================================================================================
     3. A prism splits white light: blue bends more than red.
     ===================================================================================== */
  var COLS = [[420, 'e'], [470, 'a'], [530, 'c'], [575, 'you'], [610, 'b'], [660, 'bad']];
  function nBK7(nm, x) { var l = nm / 1000, B = BK7_B * x, A = 1.5168 - B / (0.588 * 0.588); return A + B / (l * l); }
  function prismGeo(w, h) {
    var nar = w < 480, s = nar ? w * 0.5 : Math.min(w * 0.4, h * 0.78), cx = w * (nar ? 0.42 : 0.46), cy = h * (nar ? 0.5 : 0.56);
    var A = [cx, cy - s / Math.sqrt(3)], B = [cx - s / 2, cy + s / (2 * Math.sqrt(3))], Cc = [cx + s / 2, cy + s / (2 * Math.sqrt(3))];
    var E = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], nOut = norm([-(A[1] - B[1]), A[0] - B[0]]);   // outward normal of the left face
    if (dot(nOut, sub(E, [cx, cy])) < 0) nOut = mul(nOut, -1);
    return { A: A, B: B, Cc: Cc, E: E, nOut: nOut, s: s };
  }
  function inDir(G, th) { var v = mul(G.nOut, -1), c = Math.cos(th * D2R), s = Math.sin(th * D2R); return [v[0] * c + v[1] * s, -v[0] * s + v[1] * c]; }
  /* Traces one colour through the prism. Returns the path points and the exit direction (or null). */
  function trace(G, th, n, len) {
    var d = inDir(G, th), pts = [G.E], p = G.E, faces = [[G.A, G.Cc], [G.B, G.Cc], [G.A, G.B]], k, j, best, bt, t, e, nrm;
    d = refract(d, G.nOut, 1, n); if (!d) return null;
    for (k = 0; k < 4; k++) {
      best = -1; bt = Infinity;
      for (j = 0; j < 3; j++) { t = hit(p, d, faces[j][0], faces[j][1]); if (t < bt) { bt = t; best = j; } }
      if (best < 0) break;
      p = add(p, mul(d, bt)); pts.push(p);
      e = sub(faces[best][1], faces[best][0]); nrm = norm([-e[1], e[0]]);
      var nd = refract(d, nrm, n, 1);
      if (nd) { pts.push(add(p, mul(nd, len))); return { pts: pts, out: nd }; }
      d = reflect(d, nrm);
    }
    return { pts: pts, out: null };
  }
  function deviation(G, th, n) { var r = trace(G, th, n, 10), d0 = inDir(G, th); if (!r || !r.out) return null; return Math.acos(K.clamp(dot(d0, r.out), -1, 1)) * R2D; }
  Campus.sim('t2-prism', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.75 : 0.5);
    var ang = api.slider({ label: 'זווית הפגיעה', min: 10, max: 80, step: 1, value: 48, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('מנסרה משולשת מזכוכית אופטית רגילה (BK7). הפיזור בין הצבעים בציור מוגדל פי 4 כדי שייראה; המספרים בשורת המצב הם של הזכוכית האמיתית.');
    api.onState(function (s) { if (s.a != null) ang.set(s.a); });
    var hand = api.grab(cv, [{ color: C.text,
      at: function () {                                   /* on the white ray, pulled in so that it stays on the canvas of a phone */
        var G = prismGeo(cv.w, cv.h), d = inDir(G, ang.value), L = G.s * 0.75, m = 16;
        if (d[0] > 0) L = Math.min(L, (G.E[0] - m) / d[0]);
        if (d[1] > 0) L = Math.min(L, (G.E[1] - m) / d[1]); else if (d[1] < 0) L = Math.min(L, (cv.h - m - G.E[1]) / -d[1]);
        return sub(G.E, mul(d, Math.max(L, 20)));
      },
      set: function (x, y) {
        var G = prismGeo(cv.w, cv.h), v = norm(sub(G.E, [x, y])), m = mul(G.nOut, -1);
        var th = Math.atan2(m[0] * v[1] - m[1] * v[0], dot(m, v)) * R2D;   // signed angle from the inward normal
        ang.set(H.step(-th, 1, 10, 80));
      } }], { hint: 'גררו את הקרן הלבנה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, G = prismGeo(w, h), th = ang.value, d0 = inDir(G, th), P0 = sub(G.E, mul(d0, G.s * 0.75));
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = C.a + '22'; ctx.strokeStyle = C.a + 'aa'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(G.A[0], G.A[1]); ctx.lineTo(G.B[0], G.B[1]); ctx.lineTo(G.Cc[0], G.Cc[1]); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      /* white light is white on paper too, so the ray is a filled beam with a thin edge, and not a line in the colour of the words */
      var half = mul([-d0[1], d0[0]], 1.5);
      K.line(ctx, P0[0], P0[1], G.E[0], G.E[1], C.muted, 4.6);
      ctx.save(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath();
      [add(P0, half), add(G.E, half), sub(G.E, half), sub(P0, half)].forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]); });
      ctx.closePath(); ctx.fill(); ctx.restore();
      var nl = mul(G.nOut, G.s * 0.22); K.line(ctx, G.E[0] - nl[0], G.E[1] - nl[1], G.E[0] + nl[0], G.E[1] + nl[1], C.muted, 1, [4, 4]);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      COLS.forEach(function (c) {
        var r = trace(G, th, nBK7(c[0], PRISM_X), w);
        if (r) H.curve(ctx, r.pts, C[c[1]] + 'cc', 2);
      });
      ctx.restore();
      hand.paint(ctx);
      var dr = deviation(G, th, nBK7(656, 1)), db = deviation(G, th, nBK7(486, 1));
      if (dr == null || db == null) out.set('בזווית פגיעה של <b>' + th + '°</b> האור פוגע בפאה השנייה בזווית גדולה מהזווית הקריטית ומוחזר פנימה, ולא יוצא בצד השני.');
      else out.set('זווית הפגיעה <b>' + th + '°</b>. מקדם השבירה של הזכוכית לאדום (656 ננומטר) <b>1.514</b>, ולכחול (486 ננומטר) <b>1.522</b>. ' +
        'האדום סוטה <b>' + fmt(dr, 1) + '°</b> מהכיוון המקורי, והכחול <b>' + fmt(db, 1) + '°</b>: הפרש של <b>' + fmt(db - dr, 2) + '°</b>. הכחול נשבר יותר, וזו הנפיצה.');
    });
  });

  /* =====================================================================================
     4. A lens: parallel rays meet at the focus; image size = focal length x angle; aberrations.
     ===================================================================================== */
  function lensGeo(w, h) { return { xl: w * 0.3, yc: h * 0.47, s: (w * 0.7 - 24) / 34, half: h * 0.34 }; }
  function lensDraw(ctx, C, w, h, f, alpha, sph, chrom, small) {
    var G = lensGeo(w, h), xl = G.xl, yc = G.yc, s = G.s, ta = Math.tan(alpha * D2R), N = small ? 7 : 9, k, hh;
    /* the lens */
    ctx.save(); ctx.fillStyle = C.a + '33'; ctx.strokeStyle = C.a; ctx.lineWidth = 1.5; ctx.beginPath();
    ctx.moveTo(xl, yc - G.half); ctx.quadraticCurveTo(xl + 16, yc, xl, yc + G.half); ctx.quadraticCurveTo(xl - 16, yc, xl, yc - G.half); ctx.fill(); ctx.stroke(); ctx.restore();
    K.line(ctx, 0, yc, w, yc, C.line, 1, [3, 5]);
    var cols = chrom ? [[C.a, -0.045], [C.c, 0], [C.bad, 0.035]] : [[C.you, 0]];
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (k = 0; k < N; k++) {
      hh = (k / (N - 1) * 2 - 1) * G.half * 0.9;
      cols.forEach(function (c) {
        var fe = f * (1 + c[1]) * (sph ? 1 - 0.14 * Math.pow(hh / G.half, 2) : 1), ix = xl + fe * s, iy = yc + fe * s * ta;
        var y0 = yc + hh - xl * ta, yl = yc + hh, ux = ix - xl, uy = iy - yl, xe = w - 4, ye = yl + uy * (xe - xl) / ux;
        K.line(ctx, 0, y0, xl, yl, c[0] + '99', 1.4);
        K.line(ctx, xl, yl, xe, ye, c[0] + '99', 1.4);
      });
    }
    ctx.restore();
    var I = [xl + f * s, yc + f * s * ta];
    K.line(ctx, I[0], yc - G.half, I[0], yc + G.half, C.muted, 1, [2, 4]);
    K.dot(ctx, I[0], I[1], 4, C.text);
    return { I: I, G: G };
  }
  Campus.sim('t2-lens', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.5);
    var foc = api.slider({ label: 'אורך מוקד', min: 5, max: 30, step: 1, value: 20, unit: 'ס"מ', digits: 0 });
    var ang = api.slider({ label: 'זווית הקרניים', min: -8, max: 8, step: 0.5, value: 0, unit: '°', digits: 1 });
    var sph = api.toggle({ label: 'סטייה כדורית', value: false }), chr = api.toggle({ label: 'סטייה כרומטית', value: false });
    var out = api.readout();
    api.note('עדשה דקה, וקרניים מעצם רחוק מאוד, ולכן מקבילות. כשמדליקים את הסטיות הן מוגזמות פי כמה, כדי שייראו.');
    api.onState(function (s) { if (s.f != null) foc.set(s.f); if (s.a != null) ang.set(s.a); if (s.sph != null) sph.set(s.sph); if (s.chr != null) chr.set(s.chr); });
    /* The meeting point of the rays is a handle: sideways sets the focal length, up and down the angle of the incoming rays. */
    var hand = api.grab(cv, [{ color: C.you,
      at: function () { var G = lensGeo(cv.w, cv.h); return [G.xl + foc.value * G.s, G.yc + foc.value * G.s * Math.tan(ang.value * D2R)]; },
      set: function (x, y) {
        var G = lensGeo(cv.w, cv.h), f = H.step((x - G.xl) / G.s, 1, 5, 30); foc.set(f);
        ang.set(H.step(Math.atan((y - G.yc) / (f * G.s)) * R2D, 0.5, -8, 8));
      } }], { hint: 'גררו את נקודת המפגש של הקרניים' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, f = foc.value, a = ang.value;
      ctx.clearRect(0, 0, w, h);
      lensDraw(ctx, C, w, h, f, a, sph.value, chr.value);
      K.text(ctx, 'מישור המוקד', lensGeo(w, h).xl + f * lensGeo(w, h).s, 12, C.muted, K.SMALL, 'center', true);
      hand.paint(ctx);
      var img = f * 10 * Math.tan(a * D2R), car = f / 100 * H.CAR_W / 500e3 * 1e6;
      out.set('אורך המוקד <b>' + f + ' ס"מ</b>. הקרניים מגיעות בזווית של <b>' + fmt(a, 1) + '°</b>, ונפגשות <b>' + fmt(Math.abs(img), 1) + ' מ"מ</b> ' + (a === 0 ? 'מהציר: בדיוק במוקד.' : (a > 0 ? 'מתחת' : 'מעל') + ' לציר: הדמות הפוכה.') +
        ' גודל הדמות הוא אורך המוקד כפול הזווית: מכונית ברוחב 1.8 מ' + "'" + ' מגובה 500 ק"מ הייתה יוצרת כאן דמות של <b>' + fmt(car, 2) + ' מיקרומטר</b>, קטנה מגלאי אחד של מצלמה. ' +
        (sph.value || chr.value ? 'עם הסטיות הקרניים כבר לא נפגשות בנקודה אחת, ובמקום נקודה יש כתם.' : ''));
    });
  });

  /* =====================================================================================
     5. A Cassegrain telescope folds a long focal length into a short tube.
     ===================================================================================== */
  /* low: a place that is wide and not high, so the height sets the size of the telescope */
  function csGeo(w, h, low) { var s = low ? Math.min((w - 40) / 3.4, (h - 84) / 1.12 / CS_D) : (w - 40) / 3.4; return { s: s, xp: w - 20 - 0.8 * s, yc: low ? 26 + CS_D / 2 * s * 1.12 : h * 0.4, R: CS_D / 2 * s }; }
  function efl(d) { return CS_F1 * (d + CS_B) / (CS_F1 - d); }
  function csDraw(ctx, C, w, h, d, small, low) {
    var G = csGeo(w, h, low), s = G.s, xp = G.xp, yc = G.yc, R = G.R, xs = xp - d * s, xf = xp + CS_B * s, rs = R * (CS_F1 - d) / CS_F1, k, y;
    function sag(yy) { return (yy * yy) / (4 * CS_F1 * s); }
    /* tube */
    ctx.save(); ctx.strokeStyle = C.line; ctx.setLineDash([4, 4]); ctx.strokeRect(xs - 0.12 * s, yc - R * 1.12, xp - xs + 0.12 * s, R * 2.24); ctx.restore();
    /* rays */
    var ys = small ? [-0.8, 0.8] : [-0.85, -0.55, 0.55, 0.85];
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (k = 0; k < ys.length; k++) {
      y = ys[k] * R;
      var xm = xp - sag(y), ysec = y * (CS_F1 - d) / CS_F1;
      K.line(ctx, 6, yc + y, xm, yc + y, C.you + 'aa', 1.5);
      K.line(ctx, xm, yc + y, xs, yc + ysec, C.you + 'aa', 1.5);
      K.line(ctx, xs, yc + ysec, xf, yc, C.you + 'aa', 1.5);
    }
    ctx.restore();
    /* primary with its central hole, secondary */
    ctx.save(); ctx.strokeStyle = C.a; ctx.lineWidth = 4; ctx.beginPath();
    for (y = -R; y <= -0.1 * R; y += 2) ctx[y === -R ? 'moveTo' : 'lineTo'](xp - sag(y) + 3, yc + y);
    ctx.moveTo(xp - sag(0.1 * R) + 3, yc + 0.1 * R);
    for (y = 0.1 * R; y <= R; y += 2) ctx.lineTo(xp - sag(y) + 3, yc + y);
    ctx.stroke();
    ctx.strokeStyle = C.b; ctx.beginPath(); ctx.moveTo(xs - 3, yc - rs - 2); ctx.quadraticCurveTo(xs - 7, yc, xs - 3, yc + rs + 2); ctx.stroke(); ctx.restore();
    K.dot(ctx, xf, yc, 4, C.text);
    if (!small) {
      K.text(ctx, 'מראה ראשית', xp, yc + R + 16, C.a, K.SMALL, 'center', true);
      K.text(ctx, 'מראה משנית', xs, yc - R * 1.12 - 12, C.b, K.SMALL, 'center', true);
      K.text(ctx, 'מוקד', xf, yc + 18, C.text, K.SMALL, 'center', true);
    }
    return { xs: xs, yc: yc, rs: rs, G: G };
  }
  Campus.sim('t2-cassegrain', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.8 : 0.52), hold = null;
    function low() { return cv.low || cv.h < cv.w * 0.5; }      /* less height than the picture and its two bars need: the telescope is drawn a little smaller */
    var sep = api.slider({ label: 'מרחק בין המראות', min: 1, max: 2, step: 0.01, value: 1.6, unit: 'מ\'', digits: 2 });
    var out = api.readout();
    api.note('טלסקופ לדוגמה: מראה ראשית בקוטר 1.1 מ' + "'" + ' ובאורך מוקד של 2.2 מ' + "'" + ', והמוקד הסופי 60 ס"מ מאחוריה. הקרניים מצוירות בקירוב של זוויות קטנות. למטה: אורך הצינור מול אורך המוקד, באותו קנה מידה.');
    api.onState(function (s) { if (s.d != null) sep.set(s.d); });
    var hand = api.grab(cv, [{ color: C.b,
      at: function () { var G = csGeo(cv.w, cv.h, low()); return [G.xp - sep.value * G.s, G.yc]; },
      hit: function (x, y) { var G = csGeo(cv.w, cv.h, low()), xs = G.xp - sep.value * G.s; return Math.abs(y - G.yc) > G.R * 0.5 + 10 ? Infinity : Math.abs(x - xs); },
      set: function (x) { var G = csGeo(cv.w, cv.h, low()); sep.set(H.step((G.xp - x) / G.s, 0.01, 1, 2)); } }], { hint: 'גררו את המראה המשנית' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, d = sep.value, F = efl(d);
      ctx.clearRect(0, 0, w, h);
      csDraw(ctx, C, w, h, d, false, low());
      /* bars: tube length and focal length on one scale. The longest focal length leaves room for its name at the left */
      var by = h - (low() ? 34 : 62), end = w - 20, bw = (w - 124) / efl(2), tube = d + CS_B + 0.12;
      [[tube, C.b, 'אורך הצינור', by], [F, C.you, 'אורך המוקד', by + 18]].forEach(function (q) {
        ctx.save(); ctx.fillStyle = q[1]; ctx.fillRect(end - bw * q[0], q[3], bw * q[0], 6); ctx.restore();
        K.text(ctx, q[2], end - bw * q[0] - 8, q[3] + 3, q[1], K.SMALL, 'right', true);
      });
      hand.paint(ctx);
      var carUm = F * CAR_ANG * 1e6;
      out.set('המראה המשנית במרחק <b>' + fmt(d, 2) + ' מ\'</b> מהראשית, ובקוטר של <b>' + fmt(CS_D * (CS_F1 - d) / CS_F1 * 100) + ' ס"מ</b>. אורך המוקד של כל המערכת: <b>' + fmt(F, 1) + ' מ\'</b>, ' +
        'בתוך כ-<b>' + fmt(d + CS_B, 1) + ' מ\'</b> של טלסקופ: פי <b>' + fmt(F / (d + CS_B), 1) + '</b>. מכונית באורך 4.5 מ' + "'" + ' מגובה 500 ק"מ יוצרת כאן דמות באורך <b>' + fmt(carUm) + ' מיקרומטר</b>, ' +
        'כמו <b>' + fmt(carUm / (DET * 1e6), 0) + '</b> גלאים של 8 מיקרומטר.');
    });
  });

  /* ---- glossary pictures ---- */
  Campus.gloss('g-pinhole', function (host, api) {
    var C = api.colors, cv = api.canvas(0.55);
    var dia = H.logSlider(api, { label: 'קוטר הנקב', min: 0.1, max: 8, value: 2, unit: 'מ"מ' });
    api.onDraw(function () { var ctx = cv.ctx; ctx.clearRect(0, 0, cv.w, cv.h); pinholeDraw(ctx, C, cv.w, cv.h, dia.value, false, true); });
  });
  Campus.gloss('g-snell', function (host, api) {
    var C = api.colors, cv = api.canvas(0.7);
    var ang = api.slider({ label: 'זווית הפגיעה', min: 0, max: 85, step: 1, value: 40, unit: '°', digits: 0 });
    api.onDraw(function () { var ctx = cv.ctx; ctx.clearRect(0, 0, cv.w, cv.h); snellDraw(ctx, C, cv.w, cv.h, ang.value, 1, 1.5, ['אוויר', 'זכוכית']); });
  });
  Campus.gloss('g-lens', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6);
    var foc = api.slider({ label: 'אורך מוקד', min: 5, max: 30, step: 1, value: 15, unit: 'ס"מ', digits: 0 });
    api.onDraw(function () { var ctx = cv.ctx; ctx.clearRect(0, 0, cv.w, cv.h); lensDraw(ctx, C, cv.w, cv.h, foc.value, 0, false, false, true); });
  });
  Campus.gloss('g-cassegrain', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6);
    var sep = api.slider({ label: 'מרחק המראות', min: 1, max: 2, step: 0.1, value: 1.6, unit: 'מ\'', digits: 1 });
    api.onDraw(function () { var ctx = cv.ctx; ctx.clearRect(0, 0, cv.w, cv.h); csDraw(ctx, C, cv.w, cv.h, sep.value, true); K.text(ctx, 'אורך מוקד ' + fmt(efl(sep.value), 1) + ' מ\'', cv.w - 8, cv.h - 12, C.you, K.SMALL, 'right', true); });
  });
})();
