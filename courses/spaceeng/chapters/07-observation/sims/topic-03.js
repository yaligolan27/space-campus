/* Topic 3: a good picture and not only a sharp one. Contrast, light against noise, lines that are added, and the number of shades. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, E = window.Eye;

  /* =====================================================================================
     1. An island smaller than the pixel: Landsat Island, measured by Sentinel-2B on 2022-07-28.
     ===================================================================================== */
  var IW = 132, IH = 96, NOISE = { blue: 0.0016, red: 0.0014, nir: 0.0011 };      /* noise of one pixel, as a share of the sunlight: an example of a good camera */
  Campus.sim('t3-island', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), p = 80, b = 'nir', off = 0, sheet = null, was = '', val = 0, sea = 0, W = 0, H = 0, big = 1, hot = null;
    var s = api.slider({ label: 'פיקסל', min: 10, max: 200, step: 10, value: p, digits: 0, unit: 'מטר', onInput: function (v) { p = v; } }), cb = api.choice({ label: 'פס צבע', options: [{ value: 'nir', label: 'תת-אדום קרוב' }, { value: 'red', label: 'אדום' }, { value: 'blue', label: 'כחול' }], value: b, onChange: function (v) { b = v; } });
    var say = L.say(api); api.note('האי לנדסאט, מול חופי לברדור שבקנדה. המדידה מהלוויין Sentinel-2B (28.7.2022, פיקסל של 10 מטר), וכאן היא ממוצעת לפיקסלים גדולים יותר. הבהירות נמתחת מחדש בכל תמונה.');
    api.onState(function (q) { if (q.p) { p = q.p; s.set(q.p); } if (q.b) { b = q.b; cb.set(q.b); } });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.6, 0.62), sm = G[2], A = G[0], R = G[1], o = E.island(function () { api.redraw(); }), i, j; ctx.clearRect(0, 0, cv.w, cv.h); var P = E.place(sm ? A : { x: 0, y: 0, w: A.w - 6, h: cv.h }, IW, IH, 'fill', 0.5, 0.5); if (!o) { E.wait(ctx, A, C); return; }
      if (was !== p + b) {
        was = p + b; big = p / 10; var c = E.coarse(o[b], IW, IH, big), bell = E.bell(), a = c.a, srt, hi; W = c.w; H = c.h; for (i = 0; i < a.length; i++) a[i] += NOISE[b] * bell[(i * 7 + 13) & 65535];
        srt = Array.prototype.slice.call(a).sort(function (x, y) { return x - y; }); sea = srt[srt.length >> 1]; hot = [Math.floor(67 / big), Math.floor(48.5 / big)]; val = -1; for (j = -1; j <= 1; j++) for (i = -1; i <= 1; i++) { var X = hot[0] + i, Y = hot[1] + j; if (X >= 0 && Y >= 0 && X < W && Y < H && a[Y * W + X] > val) { val = a[Y * W + X]; off = [X, Y]; } } hot = off;
        hi = Math.max(val, srt[srt.length - 1]); sheet = E.fill(E.sheet(W, H), function (i, q) { var v = K.clamp((a[i] - sea + 5 * NOISE[b]) / (hi - sea + 5 * NOISE[b]), 0, 1); q[0] = q[1] = q[2] = Math.pow(v, 0.8); });
      }
      E.show(ctx, sheet.c, { x: P.x, y: P.y, w: W * big * P.k, h: H * big * P.k, box: P.box }, false);
      var x = P.x + hot[0] * big * P.k, y = P.y + hot[1] * big * P.k, q = big * P.k; ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.strokeRect(x - 2, y - 2, q + 4, q + 4); ctx.restore(); var iw = 4.5 * P.k, il = 2.5 * P.k; ctx.save(); ctx.strokeStyle = 'rgba(255,141,122,0.95)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(P.X(67.3), P.Y(48.9), iw / 2 + 3, il / 2 + 3, 0.5, 0, 7); ctx.stroke(); ctx.restore(); L.pill(ctx, 'האי: 25 על 45 מטר', P.X(67.3), Math.max(18, y - 22), '#ff8d7a', { h: 20, 'in': P.box }); L.bar(ctx, P.box.x + 14, P.box.y + P.box.h - 14, 10 / P.k, 70, '#FFFFFF');
      var n = (val - sea) / NOISE[b], col = n > 5 ? C.c : n > 2.5 ? C.you : C.b, xx = R.x + (sm ? 10 : 14), w = R.w - (sm ? 20 : 28), Y0 = R.y + (sm ? 14 : 34), share = Math.min(1, 25 * 45 * 0.785 / (p * p));
      if (sm) { L.meter(ctx, xx, Y0, w, 'הפיקסל של האי, מעל הרעש', 'פי ' + E.n(Math.max(0, n), n < 9.95 ? 1 : 0), Math.log(Math.max(1, n)) / Math.log(200), col, C, Math.log(5) / Math.log(200)); L.rows(ctx, xx, Y0 + 40, w, [['האי מכסה מהפיקסל', E.pct(share)], ['אור מהפיקסל, מול אור מהים', E.pct(val) + ' מול ' + E.pct(Math.max(0, sea))]], C, 23); }
      else { K.text(ctx, 'הפיקסל שבו האי', xx + w, Y0, C.text, K.LABEL, 'right', true); L.rows(ctx, xx, Y0 + 32, w, [['האי מכסה מהפיקסל', E.pct(share)], ['אור שחוזר מהפיקסל', E.pct(val), C.you], ['אור שחוזר מהים', E.pct(Math.max(0, sea)), E.band(b)[3]], ['הרעש של פיקסל', K.fmt(NOISE[b] * 100, 2) + '%']], C, 27); L.meter(ctx, xx, Y0 + 168, w, 'ההבדל מול הרעש', 'פי ' + E.n(Math.max(0, n), n < 9.95 ? 1 : 0), Math.log(Math.max(1, n)) / Math.log(200), col, C, Math.log(5) / Math.log(200)); K.text(ctx, n > 5 ? 'הנקודה בולטת, אי אפשר לטעות בה' : n > 2.5 ? 'אולי אי, ואולי רעש' : 'הנקודה נבלעת ברעש', xx + w, Y0 + 210, col, K.SMALL, 'right', true); }
      say('האי מכסה ' + E.pct(share) + ' מהפיקסל, וההבדל בינו לבין הים גדול פי <b>' + E.n(Math.max(0, n), n < 9.95 ? 1 : 0) + '</b> מהרעש.' + (n > 5 ? ' רואים אותו.' : ''));
    });
  });

  /* =====================================================================================
     2. Light against noise: the opening, the pixel, and how dark the ground is.
     ===================================================================================== */
  /* the ground: the farm in Kansas at 5 metres to a pixel, as a share of the light, 240 by 160 pixels */
  var land = null; function field(redraw) { if (land) return land; var r = E.read('fields-3km', redraw); if (!r) return null; var c = document.createElement('canvas'), W = 240, H = 160, x, d, i; c.width = W; c.height = H; x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(r.im, r.w * 0.33, r.h * 0.33, r.w / 3, r.w / 3 * H / W, 0, 0, W, H); d = x.getImageData(0, 0, W, H).data; land = new Float32Array(W * H); for (i = 0; i < W * H; i++) { var v = (0.5 * d[4 * i] + 0.5 * d[4 * i + 1]) / 255; land[i] = 0.004 + 0.2 * Math.pow(v, 2.1); } return land; }
  Campus.sim('t3-noise', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), o = 0.2, n = 1, W = 240, H = 160, sheet = E.sheet(W, H), was = '';
    var so = api.slider({ label: 'פתח הטלסקופ', min: 5, max: 60, step: 1, value: 20, digits: 0, unit: 'ס"מ', onInput: function (v) { o = v / 100; } }), sn = api.slider({ label: 'שורות שמחברים', min: 0, max: 6, step: 1, value: 0, format: function (v) { return String(1 << v); }, onInput: function (v) { n = 1 << v; } });
    var say = L.say(api); api.note('שדות בקנזס בפיקסל של 5 מטר, והרעש מחושב מהאור שהמצלמה אוספת: השמש בגובה 45 מעלות, פס אדום, ורעש קריאה של 50 אלקטרונים.');
    api.onState(function (q) { if (q.o) { o = q.o / 100; so.set(q.o); } if (q.n) { n = q.n; sn.set(Math.round(Math.log(q.n) / Math.LN2)); } });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.62, 0.6), sm = G[2], low = cv.low, A = G[0], R = G[1], a = field(function () { api.redraw(); }), i, bell = E.bell(); ctx.clearRect(0, 0, cv.w, cv.h); var P = E.place(sm ? A : { x: 0, y: 0, w: A.w - 6, h: cv.h }, W, H, 'fill', 0.5, 0.5); if (!a) { E.wait(ctx, A, C); return; }
      if (was !== o + '/' + n) { was = o + '/' + n; var k = E.electrons(1, o, 5) * n; E.fill(sheet, function (i, q) { var e = a[i] * k, v = (e + Math.sqrt(e + E.READ * E.READ) * bell[(i * 11 + 5) & 65535]) / k; q[0] = q[1] = q[2] = E.tone(v, 0.17, 0.6); }); }
      E.show(ctx, sheet.c, P, false); L.bar(ctx, P.box.x + 14, P.box.y + P.box.h - 14, 5 / P.k, 70, '#FFFFFF'); L.pill(ctx, n > 1 ? n + ' שורות מחוברות' : 'שורה אחת', P.box.x + P.box.w - 8, 18, C.you, { align: 'right', h: 22 });
      var eB = E.electrons(0.1, o, 5) * n, eD = E.electrons(0.01, o, 5) * n, sB = E.clean(eB), sD = E.clean(eD), xx = R.x + (sm ? 10 : 14), w = R.w - (sm ? 20 : 28), Y = R.y + (sm ? 14 : low ? 10 : 40), lg = function (v) { return Math.log(Math.max(1, v)) / Math.log(1000); }; function col(v) { return v >= 20 ? C.c : v >= 8 ? C.you : C.b; }
      L.meter(ctx, xx, Y, w, sm ? 'שדה בהיר, אור מול רעש' : 'שדה בהיר (מחזיר 10%)', 'פי ' + E.n(sB, 0), lg(sB), col(sB), C); L.meter(ctx, xx, Y + (sm ? 34 : low ? 40 : 56), w, sm ? 'מים כהים, אור מול רעש' : 'מים כהים (מחזירים 1%)', sD < 0.95 ? K.fmt(sD * 100, 0) + '%' : 'פי ' + E.n(sD, sD < 9.95 ? 1 : 0), lg(sD), col(sD), C, lg(20));
      if (sm) L.rows(ctx, xx, Y + 74, w, [['אלקטרונים מפיקסל כהה', K.fmt(eD, 0)]], C); else { K.text(ctx, 'מה שנאסף בפיקסל אחד', xx + w, Y + (low ? 90 : 122), C.text, K.LABEL, 'right', true); L.rows(ctx, xx, Y + (low ? 113 : 152), w, [['מהשדה הבהיר', K.fmt(eB, 0) + ' אלקטרונים'], ['מהמים הכהים', K.fmt(eD, 0) + ' אלקטרונים'], ['רעש הקריאה', '50 אלקטרונים']], C, low ? 21 : 26); K.text(ctx, 'הקו הדק: פי 20, היעד שלנו', xx + w, Y + (low ? 192 : 246), C.muted, K.SMALL, 'right', true); }
      say('משטח כהה: האור ' + (sD < 0.95 ? 'חלש מהרעש, רק <b>' + K.fmt(sD * 100, 0) + '%</b> ממנו' : sD < 1.05 ? '<b>שווה</b> לרעש' : 'גדול פי <b>' + E.n(sD, sD < 9.95 ? 1 : 0) + '</b> מהרעש') + '. שדה בהיר: פי <b>' + E.n(sB, 0) + '</b>.');
    });
  });

  /* =====================================================================================
     3. Adding lines while the ground slides past, and the price: the satellite must hold still.
     ===================================================================================== */
  Campus.sim('t3-smear', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), n = 32, w = 0.01, W = 240, H = 160, sheet = E.sheet(W, H), was = '', t = 0;
    var sn = api.slider({ label: 'שורות שמחברים', min: 0, max: 8, step: 1, value: 5, format: function (v) { return String(1 << v); }, onInput: function (v) { n = 1 << v; } }), sw = L.log(api, { label: 'סיבוב בכל שנייה', min: 0.001, max: 0.1, value: 0.01, format: function (v) { return K.fmt(v, 3) + '°'; }, onInput: function (v) { w = v; } });
    var say = L.say(api); api.note('הגלאי מצויר מהצד. המטען של כל שורה עובר לשורה הבאה בדיוק בקצב שבו הקרקע זזה, וכך אותו פס קרקע נאסף שוב ושוב. בציור עד 12 שורות.');
    api.onState(function (q) { if (q.n) { n = q.n; sn.set(Math.round(Math.log(q.n) / Math.LN2)); } if (q.w) { w = q.w; sw.set(q.w); } });
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.58, 0.58), sm = G[2], low = cv.low, A = G[0], R = G[1], a = field(function () { api.redraw(); }), i, bell = E.bell(), time = n * E.CAM.line, slip = Math.tan(w * L.D) * 700000 * time, px = slip / 5, sD = E.clean(E.electrons(0.01, 0.2, 5) * n); ctx.clearRect(0, 0, cv.w, cv.h); var P = E.place(sm ? A : { x: 0, y: 0, w: A.w - 6, h: cv.h }, W, H, 'fill', 0.5, 0.5); if (!a) { E.wait(ctx, A, C); return; }
      if (was !== n + '/' + w) { was = n + '/' + w; var k = E.electrons(1, 0.2, 5) * n, z = E.smear(a, W, H, Math.min(40, px)); E.fill(sheet, function (i, q) { var e = z[i] * k, v = (e + Math.sqrt(e + E.READ * E.READ) * bell[(i * 11 + 5) & 65535]) / k; q[0] = q[1] = q[2] = E.tone(v, 0.17, 0.6); }); }
      E.show(ctx, sheet.c, P, false); L.bar(ctx, P.box.x + 14, P.box.y + P.box.h - 14, 5 / P.k, 70, '#FFFFFF'); var good = px <= 1 && sD >= 20; L.pill(ctx, px > 1 ? 'נמרח' : sD < 20 ? 'רועש' : 'נקי וחד', P.box.x + P.box.w - 8, 18, good ? C.c : C.b, { align: 'right', h: 22 });
      /* the detector from the side: a bright strip of ground slides past, and its charge grows from line to line */
      var xx = R.x + (sm ? 10 : 14), W2 = R.w - (sm ? 20 : 28), rows = Math.min(12, Math.max(1, n)), dy = sm ? 0 : 30, cw = W2 / 12, y0 = R.y + (sm ? 6 : low ? 24 : 58), hh = sm ? 26 : low ? 36 : 66, step = (t * 2.2) % (rows + 3), at = Math.floor(step), k2;
      if (!sm) { K.text(ctx, 'הגלאי: ' + (n > 1 ? n + ' שורות' : 'שורה אחת'), xx + W2, y0 - (low ? 17 : 32), C.text, K.LABEL, 'right', true); }
      for (k2 = 0; k2 < rows; k2++) { var X = xx + W2 - (k2 + 1) * cw, on = at >= k2 && at < rows ? (k2 === at ? 1 : 0) : 0; L.rect(ctx, X + 1.5, y0, cw - 3, hh, on ? 'rgba(244,199,103,0.18)' : 'rgba(255,255,255,0.05)', on ? C.you : 'rgba(255,255,255,0.16)'); if (on) { var fh = (hh - 6) * (k2 + 1) / rows; L.rect(ctx, X + 4, y0 + hh - 3 - fh, cw - 8, fh, C.you); } }
      if (!sm) { var gx = xx + W2 - (Math.min(step, rows + 0.5) + 0.5) * cw; K.line(ctx, xx, y0 + hh + 12, xx + W2, y0 + hh + 12, '#5d7a4d', 6); K.dot(ctx, K.clamp(gx, xx, xx + W2), y0 + hh + 12, 6, C.you); K.text(ctx, 'אותו פס קרקע עובר מול שורה אחרי שורה', xx + W2, y0 + hh + (low ? 28 : 32), C.muted, K.SMALL, 'right', true); }
      var Y = y0 + hh + (sm ? 16 : low ? 50 : 74); L.meter(ctx, xx, Y, W2, sm ? 'מים כהים, אור מול רעש' : 'משטח כהה: אור מול רעש', 'פי ' + E.n(sD, sD < 9.95 ? 1 : 0), Math.log(Math.max(1, sD)) / Math.log(400), sD >= 20 ? C.c : C.b, C, Math.log(20) / Math.log(400)); L.meter(ctx, xx, Y + (sm ? 32 : low ? 38 : 52), W2, sm ? 'מריחה בפיקסלים' : 'מריחה בזמן האיסוף', sm ? E.n(px, px < 9.95 ? 1 : 0) : E.n(px, px < 9.95 ? 1 : 0) + ' פיקסל', px / 3, px <= 1 ? C.c : C.b, C, 1 / 3);
      if (!sm) L.rows(ctx, xx, Y + (low ? 76 : 106), W2, [['זמן האיסוף', E.n(time * 1000, time < 0.00995 ? 1 : 0) + ' אלפיות שנייה'], ['החלקה על הקרקע', E.n(slip, slip < 9.95 ? 1 : 0) + ' מטר']], C, low ? 20 : 24);
      say('האור מהמשטח הכהה גדול פי <b>' + E.n(sD, sD < 9.95 ? 1 : 0) + '</b> מהרעש, והתמונה נמרחת על <b>' + (px < 0.05 ? 'פחות מ-0.1' : E.n(px, px < 9.95 ? 1 : 0)) + '</b> פיקסל.');
    });
  });

  /* =====================================================================================
     4. The number of shades: snow in the Sun and a valley in the shade, in one picture (Sentinel-2B, 2024-02-25, 12 bits).
     ===================================================================================== */
  Campus.sim('t3-bits', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), b = 12, top = 4095, W = 480, H = 320, v = null, sheet = E.sheet(W, H), was = '', hist = null, gr = null;
    var sb = api.slider({ label: 'ביטים לפיקסל', min: 3, max: 12, step: 1, value: 12, digits: 0, onInput: function (x) { b = x; } }), st = L.log(api, { label: 'הערך שיוצג כלבן', min: 60, max: 4095, value: 4095, format: function (x) { return E.n(x / 40.95, x < 409 ? 1 : 0) + '%'; }, onInput: function (x) { top = x; } });
    var say = L.say(api); api.note('עמק יוסמיטי בקליפורניה בחורף, בתת-אדום הקרוב: שלג בשמש ועמק עמוק בצל. מדידה אמיתית של Sentinel-2B מ-25 בפברואר 2024, ב-12 ביטים.');
    api.onState(function (q) { if (q.b) { b = q.b; sb.set(q.b); } if (q.top) { top = q.top; st.set(q.top); } });
    api.grab(cv, [{ at: function () { return gr ? [gr.X(top), gr.y1] : null; }, hit: function (x, y) { return gr && y > gr.y0 - 8 && y < gr.y1 + 24 ? Math.abs(x - gr.X(top)) : 999; }, set: function (x) { if (gr) st.set(K.clamp(gr.XI(x), 60, 4095)); }, r: 26 }], { hint: 'גררו את הקו' });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.62, 0.64), sm = G[2], A = G[0], R = G[1], r = E.read('see-valley', function () { api.redraw(); }), i; ctx.clearRect(0, 0, cv.w, cv.h); var P = E.place(sm ? A : { x: 0, y: 0, w: A.w - 6, h: cv.h }, W, H, 'fill', 0.5, 0.5); if (!r) { E.wait(ctx, A, C); return; }
      if (!v) { v = new Uint16Array(W * H); hist = new Float32Array(60); for (i = 0; i < W * H; i++) { v[i] = r.d[4 * i] * 16 + (r.d[4 * i + 1] >> 4); hist[K.clamp(Math.floor(60 * Math.log(Math.max(v[i], 20) / 20) / Math.log(4096 / 20)), 0, 59)]++; } }
      var stp = 4096 / Math.pow(2, b), lev = Math.max(1, Math.min(256, Math.floor(top / stp) + 1)); if (was !== b + '/' + top) { was = b + '/' + top; E.fill(sheet, function (i, q) { var x = (Math.floor(v[i] / stp) + (stp > 1 ? 0.5 : 0)) * stp; q[0] = q[1] = q[2] = Math.pow(K.clamp(x / top, 0, 1), 0.75); }); } E.show(ctx, sheet.c, P, true);
      var lost = 0, dark = 0; for (i = 0; i < W * H; i += 7) { if (v[i] > top) lost++; if (v[i] < 400) dark++; } var nLost = lost / (W * H / 7), dk = Math.max(1, Math.round(400 / stp)); L.pill(ctx, top > 2500 ? 'השלג נראה, הצל שחור' : top < 1000 ? 'הצל נפתח, השלג נשרף' : 'באמצע הדרך', P.box.x + P.box.w - 8, 18, C.you, { align: 'right', h: 22 });
      var xx = R.x + (sm ? 10 : 14), w = R.w - (sm ? 20 : 28), hb = sm ? { x: xx, y: R.y + 4, w: w, h: R.h - 32 } : { x: xx - 4, y: 34, w: w + 8, h: cv.h * 0.42 }, mx = 0; for (i = 0; i < 60; i++) mx = Math.max(mx, hist[i]); gr = L.graph(ctx, hb, { x: [20, 4096], xlog: true, y: [0, 1], xt: [], pad: sm ? [4, 2, 4, 4] : [6, 24, 6, 24], yn: sm ? '' : 'כמה פיקסלים בכל בהירות' }, C);
      for (i = 0; i < 60; i++) { var x0 = gr.x0 + (gr.x1 - gr.x0) * i / 60, h = (gr.y1 - gr.y0) * hist[i] / mx; ctx.fillStyle = x0 > gr.X(top) ? '#ff9a5c' : 'rgba(200,216,240,0.5)'; ctx.fillRect(x0 + 0.5, gr.y1 - h, (gr.x1 - gr.x0) / 60 - 1, h); } K.line(ctx, gr.X(top), gr.y0, gr.X(top), gr.y1, C.you, 2.5); K.dot(ctx, gr.X(top), gr.y1, 6, C.you); if (!sm) { K.text(ctx, 'צל', gr.x0 + 14, gr.y1 + 14, C.muted, K.SMALL, 'left', true); K.text(ctx, 'שלג', gr.x1 - 10, gr.y1 + 14, C.muted, K.SMALL, 'right', true); }
      if (sm) L.rows(ctx, xx, R.y + R.h - 14, w, [['גוונים בצל העמוק', String(dk), dk < 8 ? C.b : C.c]], C); else { L.rows(ctx, xx, hb.y + hb.h + 24, w, [['גוונים בסך הכול', K.fmt(Math.pow(2, b), 0)], ['מהם בצל העמוק', String(dk), dk < 8 ? C.b : C.c], ['פיקסלים שנשרפו ללבן', E.pct(nLost), nLost > 0.1 ? C.b : C.text]], C, 26); K.text(ctx, 'צל עמוק: פחות מעשירית מהאור', xx + w, hb.y + hb.h + 108, C.muted, K.SMALL, 'right', true); }
      say(K.fmt(Math.pow(2, b), 0) + ' גוונים, ורק <b>' + (dk === 1 ? 'אחד' : dk) + '</b> מהם לכל הצל העמוק. ' + E.pct(nLost) + ' מהפיקסלים לבנים לגמרי בתצוגה הזאת.');
    });
  });
})();
