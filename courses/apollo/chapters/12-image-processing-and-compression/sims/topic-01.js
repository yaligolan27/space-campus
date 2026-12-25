/* Chapter 12, topic 1: how an image is stored. The image as a matrix, bit depth, the RGB vector, a multispectral stack. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH12, fmt = H.fmt;
  /* Colours of light. These are data colours (the light the screen really makes), not the course's role colours. */
  var DATA = ['#ff4136', '#2ecc40', '#3a7bff', '#9e2a2a'];      // red, green, blue, near infrared (drawn as a deep red)
  var BAND_SCREEN = ['כחול', 'ירוק', 'אדום', 'אינפרה-אדום קרוב'];

  /* Display value of a band: the visible bands are white at 30% reflectance, the near infrared at 50% (leaves are bright there). */
  function disp(b, refl) { return b === 3 ? Math.round(255 * Math.pow(K.clamp(refl / 0.5, 0, 1), 0.8)) : H.toByte(refl); }
  var bandBytes = null;
  function bands() {
    if (bandBytes) return bandBytes;
    var S = H.scene();
    bandBytes = [0, 1, 2, 3].map(function (b) { var o = new Uint8Array(H.N), k; for (k = 0; k < H.N; k++) o[k] = disp(b, S.bands[b][k]); return o; });
    return bandBytes;
  }

  /* =====================================================================================
     1. The loupe: zoom in on the landscape until it is squares, and every square is a number.
     ===================================================================================== */
  Campus.sim('t1-zoom', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.4 : 0.46), A = H.scene().grey;
    var pos = { x: 46, y: 84 }, sel = null;          // the loupe's centre pixel; sel = [column, row] inside the loupe, or null for its centre
    var size = api.slider({ label: 'גודל הזכוכית', min: 4, max: 16, step: 1, value: 8, unit: 'פיקסלים', digits: 0, onInput: function () { sel = null; } });
    var out = api.readout();
    api.note('הנוף סינתטי: שדות, נהר, כביש וכפר, 160 על 120 פיקסלים, שנבנו בקוד. כשהריבועים גדולים מספיק, המספר של כל פיקסל כתוב בתוכו. הקישו על ריבוע בהגדלה כדי לקרוא אותו.');
    api.onState(function (s) { if (s.x != null) pos.x = s.x; if (s.y != null) pos.y = s.y; sel = null; if (s.n != null) size.set(s.n); });
    api.keeps(function () { return [pos, sel]; }, function (v) { pos = v[0]; sel = v[1]; });
    function lay() {
      var w = cv.w, h = cv.h, I, Z, zs;
      if (N) { I = H.fit(8, 8, w - 16, h * 0.42); zs = Math.min(w - 16, h - (I.y + I.h) - 26); Z = { x: (w - zs) / 2, y: I.y + I.h + 18, s: zs }; }
      else { I = H.fit(w * 0.5 + 6, 10, w * 0.5 - 16, h - 20); zs = Math.min(w * 0.5 - 44, h - 20); Z = { x: (w * 0.5 - zs) / 2, y: (h - zs) / 2, s: zs }; }
      return { w: w, h: h, I: I, Z: Z };
    }
    function win() { var n = size.value; return { n: n, x0: K.clamp(pos.x - Math.floor(n / 2), 0, H.W - n), y0: K.clamp(pos.y - Math.floor(n / 2), 0, H.H - n) }; }
    var hand = api.grab(cv, [{ color: C.you, r: 22,
      at: function () { var I = lay().I, q = win(); return [I.x + (q.x0 + Math.floor(q.n / 2)) * I.s, I.y + (q.y0 + Math.floor(q.n / 2)) * I.s]; },
      set: function (x, y) { var I = lay().I; pos.x = K.clamp(Math.round((x - I.x) / I.s), 0, H.W - 1); pos.y = K.clamp(Math.round((y - I.y) / I.s), 0, H.H - 1); sel = null; } }],
      { hint: 'גררו את הזכוכית על התמונה' });
    /* a tap (or a drag) inside the enlargement picks the square to read */
    api.grab(cv, [{ r: 1,
      at: function () { var Z = lay().Z; return [Z.x + Z.s / 2, Z.y + Z.s / 2]; },
      hit: function (x, y) { var Z = lay().Z; return x >= Z.x && x <= Z.x + Z.s && y >= Z.y && y <= Z.y + Z.s ? 0 : 1e9; },
      set: function (x, y) { var Z = lay().Z, q = win(), c = Z.s / q.n; sel = [K.clamp(Math.floor((x - Z.x) / c), 0, q.n - 1), K.clamp(Math.floor((y - Z.y) / c), 0, q.n - 1)]; } }]);
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), I = g.I, Z = g.Z, q = win(), n = q.n, c = Z.s / n, i, j;
      ctx.clearRect(0, 0, g.w, g.h);
      H.drawGrey(ctx, A, H.W, H.H, I.x, I.y, I.w, I.h);
      H.frameImg(ctx, I, C);
      var lx = I.x + q.x0 * I.s, ly = I.y + q.y0 * I.s, ls = n * I.s;
      if (N) { K.line(ctx, lx, ly + ls, Z.x, Z.y, C.you + '66', 1); K.line(ctx, lx + ls, ly + ls, Z.x + Z.s, Z.y, C.you + '66', 1); }
      else { K.line(ctx, lx, ly, Z.x + Z.s, Z.y, C.you + '66', 1); K.line(ctx, lx, ly + ls, Z.x + Z.s, Z.y + Z.s, C.you + '66', 1); }
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.strokeRect(lx - 1, ly - 1, ls + 2, ls + 2); ctx.restore();
      /* the enlargement: the same numbers, one big square each */
      var sub = new Uint8Array(n * n);
      for (j = 0; j < n; j++) for (i = 0; i < n; i++) sub[j * n + i] = A[(q.y0 + j) * H.W + q.x0 + i];
      H.drawGrey(ctx, sub, n, n, Z.x, Z.y, Z.s, Z.s);
      ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1;
      for (i = 1; i < n; i++) { ctx.beginPath(); ctx.moveTo(Z.x + i * c, Z.y); ctx.lineTo(Z.x + i * c, Z.y + Z.s); ctx.moveTo(Z.x, Z.y + i * c); ctx.lineTo(Z.x + Z.s, Z.y + i * c); ctx.stroke(); }
      ctx.restore();
      if (c >= 22) {
        var font = '600 ' + Math.round(Math.min(15, c * 0.36)) + 'px "Noto Sans Hebrew", sans-serif';
        for (j = 0; j < n; j++) for (i = 0; i < n; i++) { var v = sub[j * n + i]; K.text(ctx, String(v), Z.x + (i + 0.5) * c, Z.y + (j + 0.5) * c + 1, v > 120 ? '#111111' : '#f2f2f2', font); }
      }
      var si = sel ? sel[0] : Math.floor(n / 2), sj = sel ? sel[1] : Math.floor(n / 2);
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2.5; ctx.strokeRect(Z.x + si * c + 1.5, Z.y + sj * c + 1.5, c - 3, c - 3); ctx.restore();
      ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(Z.x - 0.5, Z.y - 0.5, Z.s + 1, Z.s + 1); ctx.restore();
      hand.paint(ctx);
      var px = q.x0 + si, py = q.y0 + sj, k = py * H.W + px;
      out.set('הריבוע המסומן: שורה <b>' + (py + 1) + '</b> מתוך 120, עמודה <b>' + (px + 1) + '</b> מתוך 160, והמספר בו <b>' + A[k] + '</b> (0 שחור, 255 לבן). ' +
        'בנוף יש שם <b>' + H.className(k) + '</b>. בזכוכית <b>' + H.ltr(n + ' × ' + n + ' = ' + n * n) + '</b> מספרים, ובכל התמונה <b>' + H.ltr('160 × 120 = 19,200') + '</b>.');
    });
  });

  /* =====================================================================================
     2. Bit depth: the same picture stored with fewer levels. The staircase is the rounding.
     ===================================================================================== */
  function qv(v, n) { var L = 1 << n; return Math.round(Math.floor(v * L / 256) * 255 / (L - 1)); }
  var qcache = {};
  function qimg(n) {
    if (qcache[n]) return qcache[n];
    var A = H.scene().grey, o = new Uint8Array(H.N), k;
    for (k = 0; k < H.N; k++) o[k] = qv(A[k], n);
    return (qcache[n] = o);
  }
  /* Two strips: the smooth run from 0 to 255, and the same run after rounding to n bits. */
  function strips(ctx, x0, x1, y, hgt, n) {
    var g = ctx.createLinearGradient(x0, 0, x1, 0), v;
    g.addColorStop(0, '#000000'); g.addColorStop(1, '#ffffff');
    ctx.save(); ctx.fillStyle = g; ctx.fillRect(x0, y, x1 - x0, hgt);
    for (v = 0; v < 256; v++) { var q = qv(v, n); ctx.fillStyle = 'rgb(' + q + ',' + q + ',' + q + ')'; ctx.fillRect(x0 + (x1 - x0) * v / 256, y + hgt + 4, (x1 - x0) / 256 + 0.6, hgt); }
    ctx.restore();
  }
  Campus.sim('t1-bits', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.2 : 0.46);
    var bits = api.slider({ label: 'ביטים לפיקסל', min: 1, max: 8, step: 1, value: 4, digits: 0 });
    var out = api.readout();
    api.note('המדרגות בגרף: כל ערך שנמדד, מ-0 עד 255, מעוגל לרמה הקרובה מתחת. בשורה העליונה מתחת לגרף: המעבר החלק מ-0 ל-255; מתחתיה: אותו מעבר אחרי השמירה.');
    api.onState(function (s) { if (s.n != null) bits.set(s.n); });
    function lay() {
      var w = cv.w, h = cv.h, I, P;
      if (N) { I = H.fit(8, 8, w - 16, h * 0.46); P = H.axes({ x0: 44, y0: I.y + I.h + 26, x1: w - 14, y1: h - 54 }, [0, 256], [0, 255]); }
      else { I = H.fit(w * 0.46, 8, w * 0.54 - 8, h - 16); P = H.axes({ x0: 48, y0: 26, x1: w * 0.46 - 24, y1: h - 54 }, [0, 256], [0, 255]); }
      return { w: w, h: h, I: I, P: P };
    }
    var hand = api.grab(cv, [{ color: C.you,
      at: function () { var P = lay().P, L = 1 << bits.value; return [P.X(256 / L), P.Y(255 / (L - 1))]; },
      set: function (x) { var P = lay().P, st = K.clamp(P.vx(x), 1, 128); bits.set(K.clamp(Math.round(8 - Math.log(st) / Math.LN2), 1, 8)); } }],
      { hint: 'גררו את המדרגה הראשונה' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), P = g.P, b = P.b, n = bits.value, L = 1 << n, v, img = qimg(n);
      ctx.clearRect(0, 0, g.w, g.h);
      H.drawGrey(ctx, img, H.W, H.H, g.I.x, g.I.y, g.I.w, g.I.h);
      H.frameImg(ctx, g.I, C);
      H.frame(ctx, P, C);
      K.line(ctx, P.X(0), P.Y(0), P.X(256), P.Y(255), C.muted + '88', 1, [4, 4]);
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath();
      for (v = 0; v < 256; v++) { var y = P.Y(qv(v, n)); if (v === 0) ctx.moveTo(P.X(0), y); else ctx.lineTo(P.X(v), y); ctx.lineTo(P.X(v + 1), y); }
      ctx.stroke(); ctx.restore();
      K.text(ctx, '255', b.x0 - 6, P.Y(255), C.muted, K.NUMS, 'right');
      K.text(ctx, 'הערך שנשמר', b.x0, b.y0 - 13, C.muted, K.SMALL, 'left', true);
      strips(ctx, b.x0, b.x1, b.y1 + 8, 10, n);
      K.text(ctx, 'מקור', b.x0 - 6, b.y1 + 13, C.muted, K.SMALL, 'right', true);
      K.text(ctx, 'שמור', b.x0 - 6, b.y1 + 27, C.muted, K.SMALL, 'right', true);
      K.text(ctx, 'הערך שנמדד, מ-0 עד 255', (b.x0 + b.x1) / 2, b.y1 + 46, C.muted, K.SMALL, 'center', true);
      hand.paint(ctx);
      out.set((n === 1 ? 'ביט <b>אחד</b>' : '<b>' + n + '</b> ביטים') + ' לפיקסל: <b>' + fmt(L) + '</b> רמות' + (n < 8 ? ', וכל רמה בולעת <b>' + 256 / L + '</b> ערכים של המקור. ' : ', כמו המקור. ') +
        'בתמונה נשארו <b>' + H.distinct(img) + '</b> גוונים שונים, והיא תופסת <b>' + fmt(H.N * n) + '</b> ביטים. ' +
        (n <= 4 ? 'איפה שהגוון משתנה לאט מופיעים <span class="c-d">פסים</span>: גבולות שאין בנוף. ' : '') +
        'הכביש, הבתים והנהר באותו מקום ובאותו גודל: הביטים קובעים כמה גוונים יש, לא כמה פרטים.');
    });
  });

  /* =====================================================================================
     3. One pixel in colour: three numbers, three lights that add up.
     ===================================================================================== */
  function colourName(r, g, b) {
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, hh, nm;
    if (mx < 28) return 'שחור';
    if (d < 22) return mn > 232 ? 'לבן' : mx < 95 ? 'אפור כהה' : mx > 185 ? 'אפור בהיר' : 'אפור';
    if (mx === r) hh = ((g - b) / d + 6) % 6; else if (mx === g) hh = (b - r) / d + 2; else hh = (r - g) / d + 4;
    hh *= 60;
    if (hh >= 15 && hh < 50 && mx < 170) return 'חום';
    nm = hh < 15 || hh >= 340 ? 'אדום' : hh < 45 ? 'כתום' : hh < 70 ? 'צהוב' : hh < 160 ? 'ירוק' : hh < 200 ? 'טורקיז' : hh < 255 ? 'כחול' : hh < 290 ? 'סגול' : 'מגנטה (ורוד-סגול)';
    if (d / mx < 0.4) nm += ' חיוור';
    else if (mx < 120) nm += ' כהה';
    return nm;
  }
  function rgbScene(api, cv, get, o) {
    var C = api.colors;
    function lay() {
      var w = cv.w, h = cv.h, N = o.narrow, P, Q, S;
      if (N) {
        P = H.axes({ x0: 40, y0: 24, x1: w - 40, y1: h * 0.46 }, [0, 3], [0, 255]);
        var q = Math.min(w * 0.4, h - P.b.y1 - 32 - 44); Q = { x: w * 0.25 - q / 2, y: P.b.y1 + 32, s: q }; S = { x: w * 0.75 - q / 2, y: P.b.y1 + 32, s: q };
      } else {
        P = H.axes({ x0: 44, y0: 24, x1: w * 0.4, y1: h - 34 }, [0, 3], [0, 255]);
        var s = Math.min(w * 0.24, h - 90); Q = { x: w * 0.545 - s / 2, y: (h - s) / 2 - 22, s: s }; S = { x: w * 0.83 - s / 2, y: (h - s) / 2 - 22, s: s };
      }
      return { w: w, h: h, P: P, Q: Q, S: S };
    }
    function barX(P, i) { return P.X(i + 0.5); }
    function draw() {
      var ctx = cv.ctx, g = lay(), P = g.P, b = P.b, v = get(), i, bw = (b.x1 - b.x0) / 3 * 0.46;
      ctx.clearRect(0, 0, g.w, g.h);
      /* the three bars */
      for (i = 0; i < 3; i++) {
        var x = barX(P, i);
        ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x - bw / 2 + 0.5, b.y0 + 0.5, bw - 1, b.y1 - b.y0); ctx.fillStyle = DATA[i]; ctx.fillRect(x - bw / 2, P.Y(v[i]), bw, b.y1 - P.Y(v[i])); ctx.restore();
        K.text(ctx, String(v[i]), x + bw / 2 + 5, P.Y(v[i]), C.text, K.NUMS, 'left');
        K.text(ctx, ['R', 'G', 'B'][i], x, b.y1 + 14, DATA[i], K.SYM);
      }
      K.text(ctx, '255', b.x0 - 6, P.Y(255), C.muted, K.NUMS, 'right'); K.text(ctx, '0', b.x0 - 6, P.Y(0), C.muted, K.NUMS, 'right');
      /* the screen up close: a 3 x 3 patch of pixels, each three stripes of light */
      var Q = g.Q, c = Q.s / 3, j, k;
      ctx.save(); ctx.fillStyle = '#000000'; ctx.fillRect(Q.x, Q.y, Q.s, Q.s);
      for (j = 0; j < 3; j++) for (i = 0; i < 3; i++) for (k = 0; k < 3; k++) {
        var col = [0, 0, 0]; col[k] = v[k];
        ctx.fillStyle = 'rgb(' + col.join(',') + ')';
        ctx.fillRect(Q.x + i * c + k * c / 3 + c * 0.04, Q.y + j * c + c * 0.08, c / 3 - c * 0.08, c * 0.84);
      }
      Campus.scene(ctx, Q.x, Q.y, Q.s, Q.s); ctx.strokeStyle = C.line; ctx.strokeRect(Q.x - 0.5, Q.y - 0.5, Q.s + 1, Q.s + 1); ctx.restore();
      if (!o.small) K.text(ctx, 'מקרוב: תת-פיקסלים', Q.x + Q.s / 2, Q.y + Q.s + 14, C.muted, K.SMALL, 'center', true);
      /* from afar: one colour */
      var S = g.S;
      ctx.save(); ctx.fillStyle = 'rgb(' + v.join(',') + ')'; ctx.fillRect(S.x, S.y, S.s, S.s); Campus.scene(ctx, S.x, S.y, S.s, S.s); ctx.strokeStyle = C.line; ctx.strokeRect(S.x - 0.5, S.y - 0.5, S.s + 1, S.s + 1); ctx.restore();
      if (!o.small) K.text(ctx, 'מרחוק: צבע אחד', S.x + S.s / 2, S.y + S.s + 14, C.muted, K.SMALL, 'center', true);
      K.text(ctx, '(' + v.join(', ') + ')', S.x + S.s / 2, S.y + S.s + (o.small ? 12 : 32), C.text, K.NUMS);
      return g;
    }
    return { lay: lay, draw: draw, barX: barX };
  }
  Campus.sim('t1-rgb', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.12 : 0.42);
    var sl = ['אדום', 'ירוק', 'כחול'].map(function (nm, i) { return api.slider({ label: nm, min: 0, max: 255, step: 1, value: [70, 150, 220][i], digits: 0 }); });
    var out = api.readout();
    api.note('כאן הצבעים בעמודות, בתת-הפיקסלים ובריבוע הם צבעי נתונים: האור שהמסך באמת מדליק. שלושה מספרים של 8 ביטים נותנים 256 בחזקת 3, כ-16.8 מיליון צירופים.');
    api.onState(function (s) { if (s.r != null) sl[0].set(s.r); if (s.g != null) sl[1].set(s.g); if (s.b != null) sl[2].set(s.b); });
    function get() { return sl.map(function (s) { return Math.round(s.value); }); }
    var sc = rgbScene(api, cv, get, { narrow: N });
    var hand = api.grab(cv, [0, 1, 2].map(function (i) {
      return { color: C.you, at: function () { var P = sc.lay().P; return [sc.barX(P, i), P.Y(sl[i].value)]; },
        set: function (x, y) { var P = sc.lay().P; sl[i].set(K.clamp(Math.round(P.vy(y)), 0, 255)); } };
    }), { hint: 'גררו את ראש העמודה' });
    api.onDraw(function () {
      sc.draw(); hand.paint(cv.ctx);
      var v = get(), grey = v[0] === v[1] && v[1] === v[2];
      out.set('הפיקסל ' + H.ltr('(' + v.join(', ') + ')') + ' נראה על המסך <b>' + colourName(v[0], v[1], v[2]) + '</b>. ' +
        (grey ? 'שלושת המספרים שווים, ולכן אין גוון, רק בהירות: מ-' + H.ltr('(0, 0, 0)') + ', שחור, עד ' + H.ltr('(255, 255, 255)') + ', לבן.' :
          'כל מספר אומר כמה אור נדלק בתת-פיקסל אחד, והאור מתחבר: מספרים גדולים יותר, צבע בהיר יותר.'));
    });
  });

  /* =====================================================================================
     4. A multispectral image: four matrices, one per band; the screen shows three of them.
     ===================================================================================== */
  Campus.sim('t1-bands', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.2 : 0.5), probe = [18, 50], band = 3;
    var view = api.choice({ label: 'תצוגה', options: [{ value: 'true', label: 'צבע אמיתי' }, { value: 'false', label: 'צבע כוזב' }, { value: 'one', label: 'ערוץ אחד' }], value: 'true' });
    var out = api.readout();
    api.note('ארבעה ערוצים: כחול, ירוק, אדום ואינפרה-אדום קרוב, כל אחד מטריצה של 160 על 120 מספרים. במצב "ערוץ אחד" הקישו על ערוץ כדי להציג אותו. כאן הצבעים בתמונה הם צבעי נתונים.');
    api.onState(function (s) { if (s.x != null) probe = [s.x, s.y]; if (s.band != null) band = s.band; if (s.view) view.set(s.view); });
    api.keeps(function () { return [probe, band]; }, function (v) { probe = v[0]; band = v[1]; });
    /* which band goes to the screen's red, green and blue */
    function map() { var m = view.value; return m === 'true' ? [2, 1, 0] : m === 'false' ? [3, 2, 1] : [band, band, band]; }
    function lay() {
      var w = cv.w, h = cv.h, I, T = [], k;
      if (N) {
        I = H.fit(8, 6, w - 16, h * 0.58);
        var tw = (w - 16 - 18) / 4;
        for (k = 0; k < 4; k++) T.push(H.fit(w - 8 - tw - k * (tw + 6), I.y + I.h + 14, tw, tw * 0.75));
      } else {
        I = H.fit(w * 0.44, 8, w * 0.56 - 8, h - 16);
        var bw = w * 0.42 - 16, cw = (bw - 10) / 2, ch = (h - 16 - 10) / 2;
        for (k = 0; k < 4; k++) T.push(H.fit(8 + (1 - k % 2) * (cw + 10), 8 + Math.floor(k / 2) * (ch + 10), cw, ch - 40));   // blue first, at the top right (Hebrew reads from the right)
      }
      return { w: w, h: h, I: I, T: T };
    }
    var hand = api.grab(cv, [{ color: C.you,
      at: function () { var I = lay().I; return [I.x + (probe[0] + 0.5) * I.s, I.y + (probe[1] + 0.5) * I.s]; },
      set: function (x, y) { var I = lay().I; probe = [K.clamp(Math.floor((x - I.x) / I.s), 0, H.W - 1), K.clamp(Math.floor((y - I.y) / I.s), 0, H.H - 1)]; } }],
      { hint: 'גררו את הכוונת' });
    api.grab(cv, [0, 1, 2, 3].map(function (b) {
      return { r: 1, at: function () { var T = lay().T[b]; return [T.x + T.w / 2, T.y + T.h / 2]; },
        hit: function (x, y) { var T = lay().T[b]; return x >= T.x && x <= T.x + T.w && y >= T.y && y <= T.y + T.h + 40 ? 0 : 1e9; },
        start: function () { band = b; if (view.value !== 'one') view.set('one'); }, set: function () {} };
    }));
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), I = g.I, B = bands(), m = map(), k, b;
      ctx.clearRect(0, 0, g.w, g.h);
      H.drawRGB(ctx, B[m[0]], B[m[1]], B[m[2]], H.W, H.H, I.x, I.y, I.w, I.h);
      H.frameImg(ctx, I, C);
      var px = I.x + (probe[0] + 0.5) * I.s, py = I.y + (probe[1] + 0.5) * I.s;
      K.ring(ctx, px, py, 7, '#ffffff', 1.5);
      [[-12, 0, -8, 0], [8, 0, 12, 0], [0, -12, 0, -8], [0, 8, 0, 12]].forEach(function (d) { K.line(ctx, px + d[0], py + d[1], px + d[2], py + d[3], '#ffffff', 1.5); });
      k = probe[1] * H.W + probe[0];
      var vals = B.map(function (a) { return a[k]; });
      for (b = 0; b < 4; b++) {
        var T = g.T[b], role = m[0] === b && m[1] === b ? 'מוצג באפור' : m[0] === b ? 'מוצג באדום' : m[1] === b ? 'מוצג בירוק' : m[2] === b ? 'מוצג בכחול' : 'לא מוצג';
        H.drawGrey(ctx, B[b], H.W, H.H, T.x, T.y, T.w, T.h);
        var used = role !== 'לא מוצג';
        ctx.save(); ctx.strokeStyle = used ? C.you : C.line; ctx.lineWidth = used ? 2 : 1; ctx.strokeRect(T.x - 1, T.y - 1, T.w + 2, T.h + 2); ctx.restore();
        K.dot(ctx, T.x + (probe[0] + 0.5) * T.s, T.y + (probe[1] + 0.5) * T.s, 2.5, C.you);
        var cx = T.x + T.w / 2, ty = T.y + T.h + 12, nm = N ? ['כחול', 'ירוק', 'אדום', 'אינפרה'][b] : BAND_SCREEN[b];
        ctx.save(); ctx.fillStyle = DATA[[2, 1, 0, 3][b]]; ctx.strokeStyle = '#000000'; ctx.fillRect(T.x + T.w - 13, T.y + 4, 9, 9); ctx.strokeRect(T.x + T.w - 13.5, T.y + 3.5, 10, 10); ctx.restore();
        H.fitText(ctx, nm + ': ' + vals[b], cx, ty, C.text, 12, T.w - 14, 'center', true);
        H.fitText(ctx, role, cx, ty + 15, used ? C.you : C.muted, 11, T.w, 'center', true);
      }
      hand.paint(ctx);
      var scr = '(' + vals[m[0]] + ', ' + vals[m[1]] + ', ' + vals[m[2]] + ')';
      out.set('בכוונת: <b>' + H.className(k) + '</b>. בפיקסל הזה ארבעה מספרים: כחול <b>' + vals[0] + '</b>, ירוק <b>' + vals[1] + '</b>, אדום <b>' + vals[2] + '</b>, אינפרה-אדום קרוב <b>' + vals[3] + '</b>. ' +
        'למסך נשלח הווקטור ' + H.ltr(scr) + ': ' + (view.value === 'true' ? 'האדום באדום, הירוק בירוק והכחול בכחול. האינפרה-אדום לא מוצג בכלל.' :
          view.value === 'false' ? 'האינפרה-אדום באדום, האדום בירוק והירוק בכחול. הכחול לא מוצג, וצמחייה נראית אדומה.' : 'אותו מספר בשלושת הצבעים, כלומר ערוץ ה' + BAND_SCREEN[band] + ' לבדו, בגווני אפור.'));
    });
  });

  /* ---- glossary visuals ---- */
  Campus.gloss('g-matrix', function (host, api) {
    var cv = api.canvas(0.5), A = H.scene().grey, x0 = 104, y0 = 22, nx = 9, ny = 5;
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, c = Math.min((w - 16) / nx, (h - 16) / ny), ox = (w - c * nx) / 2, oy = (h - c * ny) / 2, i, j, sub = new Uint8Array(nx * ny);
      ctx.clearRect(0, 0, w, h);
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) sub[j * nx + i] = A[(y0 + j) * H.W + x0 + i];
      H.drawGrey(ctx, sub, nx, ny, ox, oy, c * nx, c * ny);
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { var v = sub[j * nx + i]; K.text(ctx, String(v), ox + (i + 0.5) * c, oy + (j + 0.5) * c + 1, v > 120 ? '#111111' : '#f2f2f2', K.NUMS); }
    });
  });
  Campus.gloss('g-bits', function (host, api) {
    var cv = api.canvas(0.32);
    var bits = api.slider({ label: 'ביטים', min: 1, max: 8, step: 1, value: 3, digits: 0 });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, C = api.colors;
      ctx.clearRect(0, 0, w, h);
      strips(ctx, 12, w - 12, 10, (h - 44) / 2, bits.value);
      K.text(ctx, fmt(1 << bits.value) + ' רמות', w / 2, h - 12, C.muted, K.SMALL, 'center', true);
    });
  });
  Campus.gloss('g-rgb', function (host, api) {
    var cv = api.canvas(0.55);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, r = Math.min(w, h) * 0.27, cx = w / 2, cy = h / 2 + r * 0.12;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = '#000000'; ctx.fillRect(0, 0, w, h); ctx.globalCompositeOperation = 'lighter';
      [['#ff0000', -0.55, 0.32], ['#00ff00', 0.55, 0.32], ['#0000ff', 0, -0.62]].forEach(function (d) { ctx.fillStyle = d[0]; ctx.beginPath(); ctx.arc(cx + d[1] * r, cy - d[2] * r, r, 0, 7); ctx.fill(); });
      ctx.restore();
    });
  });
  Campus.gloss('g-cube', function (host, api) {
    var cv = api.canvas(0.6);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, C = api.colors, B = bands(), off = Math.min(w, h) * 0.09, iw = Math.min(w - 4 * off - 100, (h - 3 * off - 16) * 4 / 3), ih = iw * 0.75, b;
      var x0 = (w - iw - 3 * off) / 2 + 40, y0 = h - ih - 8;
      ctx.clearRect(0, 0, w, h);
      for (b = 3; b >= 0; b--) {
        var x = x0 + b * off, y = y0 - b * off;
        H.drawGrey(ctx, B[b], H.W, H.H, x, y, iw, ih);
        ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x - 0.5, y - 0.5, iw + 1, ih + 1); ctx.restore();
        K.text(ctx, BAND_SCREEN[b], x - 8, y + 9, C.muted, K.SMALL, 'right', true);
      }
    });
  });
})();
