/* Chapter 8, topic 5: the electro-optical sensor: detectors and numbers, pushbroom scanning, slow-down, noise and TDI.
   Also the design sandbox of the summary (t5-design). */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH08, fmt = K.fmt;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var HREF = 500;                 // km, the altitude of the guiding question
  var DREF = 1.1;                 // m, the mirror of the worked example [f23, f25]
  var GREF = 0.3;                 // m, the pixel of the worked example
  var FW = 20000;                 // electrons, the well of one pixel in these demonstrations (an assumption, typical order of magnitude)
  var PDET = 8e-6;                // m, one detector [f38]
  var NDET = 35000;               // detectors in one line, as in WorldView-3's panchromatic line [f25]
  var LAM = H.LAM_V * 1e-6;       // m
  /* electrons per microsecond for reflectance 1 in a 30 cm pixel behind a 1.1 m mirror at 500 km [f43] */
  var RATE = H.electrons({ H: HREF, gsd: GREF, D: DREF, rho: 1 }).e / (H.electrons({ H: HREF, gsd: GREF, D: DREF }).tline * 1e6);
  var SURF3 = [[0.085, 'כביש', 'כביש'], [0.24, 'מדרכה', 'מדרכה'], [0.55, 'מכונית בהירה', 'מכונית']];

  /* A log slider seen by api.scrub as a linear one. */
  function logView(sl) { return { get value() { return Math.log(sl.value); }, set: function (v) { sl.set(H.tidy2(Math.exp(v))); } }; }

  /* =====================================================================================
     1. From light to a number: three pixels as three wells.
     ===================================================================================== */
  Campus.sim('t5-well', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.52), bits = 11;
    var exp = H.logSlider(api, { label: 'זמן חשיפה', min: 10, max: 3000, value: 300, unit: 'מיקרו-שניות' });
    var bc = api.choice({ label: 'סיביות', options: [{ value: 8, label: '8' }, { value: 11, label: '11' }, { value: 12, label: '12' }], value: 11, onChange: function (v) { bits = +v; } });
    var out = api.readout();
    api.note('שלושה פיקסלים מאותה שורה: כביש (החזרה 8.5%), מדרכה (24%) ומכונית בהירה (55%). מראה של 1.1 מ\' ופיקסל של 30 ס"מ מגובה 500 ק"מ. כל באר מחזיקה עד 20,000 אלקטרונים: הנחה, בסדר הגודל של גלאים אמיתיים. הריבוע האפור מתחת לכל באר הוא הפיקסל כפי שיוצג על המסך.');
    api.onState(function (s) { if (s.t != null) exp.set(s.t); if (s.b != null) bc.set(s.b); });
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480, ww = nar ? w * 0.2 : Math.min(90, w * 0.13), top = 46, wh = h - (nar ? 166 : 144);
      return { w: w, h: h, nar: nar, ww: ww, top: top, wh: wh, xs: [w * 0.2, w * 0.5, w * 0.8] };
    }
    var hand = api.grab(cv, [{ color: C.a, at: function () { var L = lay(), f = Math.min(1, RATE * SURF3[1][0] * exp.value / FW); return [L.xs[1], L.top + L.wh * (1 - f)]; },
      set: function (x, y) { var L = lay(), f = K.clamp((L.top + L.wh - y) / L.wh, 0.002, 1); exp.set(K.clamp(H.tidy2(f * FW / (RATE * SURF3[1][0])), 10, 3000)); } }], { hint: 'גררו את פני המים בבאר האמצעית' });
    api.onDraw(function () {
      var ctx = cv.ctx, L = lay(), w = L.w, h = L.h, max = Math.pow(2, bits) - 1, parts = [], sat = [];
      ctx.clearRect(0, 0, w, h);
      K.text(ctx, 'אור', w / 2, 10, C.you, K.SMALL, 'center', true);
      SURF3.forEach(function (sf, k) {
        var x = L.xs[k], e = RATE * sf[0] * exp.value, full = e >= FW, ef = Math.min(e, FW), f = ef / FW, dn = Math.round(f * max);
        var x0 = x - L.ww / 2, y1 = L.top + L.wh;
        /* incoming light: a few arrows whose number grows with the light */
        var na = Math.max(1, Math.min(5, Math.round(1 + Math.log(1 + sf[0] * exp.value / 30))));
        for (var j = 0; j < na; j++) { var ax = x0 + L.ww * (j + 0.5) / na; K.arrow(ctx, ax, 20, ax, L.top - 4, C.you + 'aa', 1.4); }
        ctx.save(); ctx.fillStyle = (full ? C.bad : C.a) + '66'; ctx.fillRect(x0, y1 - L.wh * f, L.ww, L.wh * f); ctx.restore();
        ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, L.top); ctx.lineTo(x0, y1); ctx.lineTo(x0 + L.ww, y1); ctx.lineTo(x0 + L.ww, L.top); ctx.stroke(); ctx.restore();
        K.line(ctx, x0, y1 - L.wh * f, x0 + L.ww, y1 - L.wh * f, full ? C.bad : C.a, 2);
        if (full) K.tag(ctx, 'רווי', x, L.top + 14, C.bad, K.SMALL, 'center', true);
        K.text(ctx, L.nar ? sf[2] : sf[1], x, y1 + 14, C.text, K.SMALL, 'center', true);
        K.text(ctx, fmt(ef, 0) + ' e⁻', x, y1 + 30, C.a, K.NUMS, 'center');
        var g = Math.round(255 * Math.pow(dn / max, 1 / 2.2));
        ctx.save(); ctx.fillStyle = 'rgb(' + g + ',' + g + ',' + g + ')'; ctx.fillRect(x - 14, y1 + 42, 28, 28); ctx.strokeStyle = C.line; ctx.strokeRect(x - 14 + 0.5, y1 + 42.5, 28, 28); ctx.restore();
        K.text(ctx, fmt(dn, 0), x + 20, y1 + 56, C.you, K.NUMS, 'left');
        parts.push('ה' + sf[1] + ': <b>' + fmt(dn, 0) + '</b>');
        if (full) sat.push(sf[1]);
      });
      hand.paint(ctx);
      out.set('עם <b>' + bits + ' סיביות</b> יש <b>' + fmt(max + 1, 0) + '</b> רמות, מ-0 עד ' + fmt(max, 0) + ', וכל רמה היא כ-' + H.n2(FW / max) + ' אלקטרונים. הערכים: ' + parts.join(', ') + '. ' +
        (sat.length ? 'ה' + sat.join(' וה') + ' <b>רוויה</b>: הבאר מלאה, אור נוסף הולך לאיבוד, והפרטים בה נעלמים.' : RATE * SURF3[0][0] * exp.value < 200 ? 'הכביש קיבל מעט מאוד אור: הוא כהה, והרעש בו יהיה גבוה (נושא של סעיף 4).' : 'אף באר לא מלאה: כל הפרטים נשמרים.'));
    });
  });

  /* =====================================================================================
     2. Pushbroom: one line of detectors sweeps the street; the line time must fit the motion.
     ===================================================================================== */
  Campus.sim('t5-pushbroom', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.38 : 0.44);
    var VG = H.vg(HREF) * 1000, TM = GREF / VG * 1e6, WAIT = 1.6, pos, pause, cols;      /* WAIT: seconds between the end of a picture and the next one */
    var tl = api.slider({ label: 'זמן שורה', min: 15, max: 120, step: 0.5, value: 42.5, unit: 'מיקרו-שניות', digits: 1, onInput: restart });
    api.button('מההתחלה', restart);
    var out = api.readout();
    api.note('מבט מלמעלה על רחוב של 20 על 12 מ\'. הלוויין טס משמאל לימין במהירות של ' + fmt(VG / 1000, 2) + ' ק"מ בשנייה (מוצג בהילוך איטי מאוד), ושורת הגלאים, הקו הצהוב, מצלמת פס ברוחב 30 ס"מ בכל זמן שורה. בתמונה מימין כל שורה מוצגת כעמודה ברוחב פיקסל אחד.');
    api.onState(function (s) { if (s.t != null) tl.set(s.t); });
    api.scrub(cv, tl, { per: 0.25, min: 15, max: 120, hint: 'גררו לצדדים לשינוי זמן השורה' });
    var S = H.scene(), NR = Math.round(H.SCENE_H / GREF), rowsAvg = null, groundCv = null;
    function prep() {
      if (rowsAvg) return;
      var cpr = Math.round(GREF / H.SCENE_D), i, j, r;
      rowsAvg = [];                                    // rowsAvg[r][i]: the scene averaged over one 30 cm row band, at 5 cm steps along track
      for (r = 0; r < NR; r++) { var a = new Float32Array(S.nx); for (j = r * cpr; j < Math.min(S.ny, (r + 1) * cpr); j++) for (i = 0; i < S.nx; i++) a[i] += S.a[j * S.nx + i] / cpr; rowsAvg.push(a); }
      groundCv = document.createElement('canvas');
      var img = H.image({ gsd: 0.1 }); groundCv.width = img.nx; groundCv.height = img.ny;
      var o = groundCv.getContext('2d'), d = o.createImageData(img.nx, img.ny), k, g;
      for (k = 0; k < img.v.length; k++) { g = Math.round(255 * Math.pow(K.clamp(img.v[k] / 0.6, 0, 1), 0.8)); d.data[4 * k] = g; d.data[4 * k + 1] = g; d.data[4 * k + 2] = g; d.data[4 * k + 3] = 255; }
      o.putImageData(d, 0, 0);
    }
    function column(x0) {                               // one recorded line: the ground from x0 to x0 + 30 cm, all rows
      var c = new Float32Array(NR), i0 = Math.round(x0 / H.SCENE_D), n = Math.round(GREF / H.SCENE_D), r, i, s;
      for (r = 0; r < NR; r++) { s = 0; for (i = i0; i < i0 + n; i++) s += rowsAvg[r][Math.min(S.nx - 1, i)]; c[r] = s / n; }
      return c;
    }
    /* where motion is turned off the picture is there at once, whole, and its time, once it is started, begins with a new one */
    function restart() { var whole = !!(Campus.still && Campus.still()); pos = whole ? H.SCENE_W : 0; pause = whole ? WAIT : 0; cols = []; }
    restart();
    api.loop(function (dt) {
      if (dt) { if (pos < H.SCENE_W) pos = Math.min(H.SCENE_W, pos + dt * 5); else { pause += dt; if (pause > WAIT) restart(); } }
      api.redraw();
    });
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480, L = { w: w, h: h, nar: nar };
      if (nar) { L.gw = L.iw = Math.min(w - 20, (h - 64) / 1.2); L.gx = L.ix = (w - L.gw) / 2; L.gy = 22; L.iy = 22 + L.gw * 0.6 + 34; }      /* one under the other, and both of them inside the picture */
      else { L.gx = 10; L.gy = 26; L.gw = w * 0.4; L.ix = w * 0.4 + 30; L.iy = 26; L.iw = w - (w * 0.4 + 30) - 10; }
      L.gh = L.gw * H.SCENE_H / H.SCENE_W;
      return L;
    }
    api.onDraw(function () {
      prep();
      var ctx = cv.ctx, L = lay(), w = L.w, h = L.h, step = GREF * tl.value / TM, r = step / GREF, k, j;      // step: ground between two lines, m
      while (cols.length * step <= pos - GREF && cols.length * step <= H.SCENE_W - GREF) cols.push(column(cols.length * step));
      ctx.clearRect(0, 0, w, h);
      /* the ground and the line of detectors */
      ctx.save(); ctx.imageSmoothingEnabled = true; ctx.drawImage(groundCv, L.gx, L.gy, L.gw, L.gh); ctx.restore();
      var sc = L.gw / H.SCENE_W;
      ctx.save(); ctx.fillStyle = C.you + '40';
      for (k = 0; k < cols.length; k++) ctx.fillRect(L.gx + k * step * sc, L.gy, Math.max(1, GREF * sc), L.gh);
      ctx.restore();
      var lx = L.gx + Math.min(pos, H.SCENE_W) * sc;
      K.line(ctx, lx, L.gy - 6, lx, L.gy + L.gh + 6, C.you, 3);
      K.text(ctx, 'הקרקע מתחת ללוויין', L.gx + L.gw, L.gy - 12, C.muted, K.SMALL, 'right', true);
      K.arrow(ctx, L.gx, L.gy - 12, L.gx + 34, L.gy - 12, C.you, 1.5);
      /* the recorded image: one column per line, at the width of one pixel */
      var cw2 = L.iw / (H.SCENE_W / GREF), ih2 = NR * cw2;      // one column per line, sized so that the correct image fills the frame
      ctx.save(); ctx.fillStyle = '#000'; ctx.fillRect(L.ix, L.iy, L.iw, ih2); ctx.restore();
      for (k = 0; k < cols.length; k++) {
        var x = L.ix + k * cw2; if (x > L.ix + L.iw) break;
        for (j = 0; j < NR; j++) { var g = Math.round(255 * Math.pow(K.clamp(cols[k][j] / 0.6, 0, 1), 0.8)); ctx.fillStyle = 'rgb(' + g + ',' + g + ',' + g + ')'; ctx.fillRect(x, L.iy + j * cw2, cw2 + 0.5, cw2 + 0.5); }
      }
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(L.ix + 0.5, L.iy + 0.5, L.iw, ih2); ctx.restore();
      var tw = (H.SCENE_W / GREF) * cw2;
      ctx.save(); ctx.strokeStyle = C.c; ctx.setLineDash([4, 3]); ctx.strokeRect(L.ix + 0.5, L.iy + 0.5, Math.min(tw, L.iw), ih2); ctx.restore();
      K.text(ctx, 'התמונה שנבנית', L.ix + L.iw, L.iy - 12, C.muted, K.SMALL, 'right', true);
      var verdict = Math.abs(r - 1) < 0.03 ? 'זמן השורה מתאים לתנועה: כל שורה מתחילה בדיוק איפה שהקודמת נגמרה, והתמונה נכונה.' :
        r > 1 ? 'זמן השורה ארוך מדי: בין שורה לשורה הקרקע זזה ' + H.len(step) + ', יותר מהפיקסל. נשארים פסים שלא צולמו, והתמונה <b>נדחסת</b> פי ' + fmt(r, 2) + ' לאורך המסלול: המכוניות נראות קצרות.' :
          'זמן השורה קצר מדי: בין שורה לשורה הקרקע זזה רק ' + H.len(step) + '. השורות חופפות, והתמונה <b>נמתחת</b> פי ' + fmt(1 / r, 2) + ' לאורך המסלול: המכוניות נראות ארוכות.';
      out.set('זמן שורה של <b>' + fmt(tl.value, 1) + ' מיקרו-שניות</b>: ' + fmt(1e6 / tl.value, 0) + ' שורות בשנייה. ' + verdict + ' הזמן המתאים לפיקסל של 30 ס"מ מגובה 500 ק"מ: ' + fmt(TM, 1) + ' מיקרו-שניות.');
    });
  });

  /* =====================================================================================
     3. Slow-down: tilting the line of sight during the pass so the line moves slower over the ground.
     ===================================================================================== */
  Campus.sim('t5-slowdown', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.5), u = 0, hold = 0, T = 6;
    var VG = H.vg(HREF), TM = GREF / (VG * 1000) * 1e6;
    var kk = api.slider({ label: 'מהירות הסריקה ביחס ללוויין', min: 0.1, max: 2, step: 0.05, value: 0.5, digits: 2, format: function (v) { return 'פי ' + fmt(v, 2); } });
    var out = api.readout();
    api.note('צילום של ' + T + ' שניות. בזמן הזה הנקודה שמתחת ללוויין מתקדמת ' + fmt(VG * T, 0) + ' ק"מ. הציור לא בקנה מידה: הגובה מוקטן מאוד, ולכן זוויות ההטיה נראות גדולות. הקרקע שטוחה.');
    api.onState(function (s) { if (s.k != null) kk.set(s.k); });
    api.loop(function (dt) { if (u < 1) u = Math.min(1, u + dt / 3.5); else { hold += dt; if (hold > 1.2) { u = 0; hold = 0; } } api.redraw(); });
    function lay() { var w = cv.w, h = cv.h, nar = w < 480; return { w: w, h: h, nar: nar, sy: nar ? 70 : 60, gy: h - (nar ? 74 : 64), Ls: w * (nar ? 0.42 : 0.4), mid: w / 2 }; }
    var hand = api.grab(cv, [{ color: C.you, at: function () { var L = lay(); return [L.mid + kk.value * L.Ls / 2, L.gy]; },
      set: function (x) { var L = lay(); kk.set(H.step(2 * (x - L.mid) / L.Ls, 0.05, 0.1, 2)); } }], { hint: 'גררו את קצה הרצועה' });
    api.onDraw(function () {
      var ctx = cv.ctx, L = lay(), w = L.w, h = L.h, k = kk.value;
      var xs0 = L.mid - L.Ls / 2, xs1 = L.mid + L.Ls / 2, g0 = L.mid - k * L.Ls / 2, g1 = L.mid + k * L.Ls / 2, xs = xs0 + u * L.Ls, gx = g0 + u * k * L.Ls;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, 8, L.gy, w - 8, L.gy, C.c + 'aa', 2);
      K.line(ctx, xs0, L.sy, xs1, L.sy, C.muted, 1, [4, 4]); K.arrow(ctx, xs1 - 20, L.sy, xs1 + 14, L.sy, C.muted, 1.4);
      /* start and end of the pass, faint */
      K.line(ctx, xs0, L.sy, g0, L.gy, C.you + '55', 1.2, [3, 3]); K.line(ctx, xs1, L.sy, g1, L.gy, C.you + '55', 1.2, [3, 3]);
      /* the strip on the ground */
      ctx.save(); ctx.strokeStyle = C.you + '66'; ctx.setLineDash([5, 4]); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(g0, L.gy); ctx.lineTo(g1, L.gy); ctx.stroke(); ctx.restore();
      K.line(ctx, g0, L.gy, gx, L.gy, C.you, 6);
      K.line(ctx, xs, L.sy, gx, L.gy, C.you, 2);
      H.satIcon(ctx, xs, L.sy, C);
      K.line(ctx, xs, L.sy + 8, xs, L.gy, C.muted + '88', 1, [2, 4]);
      K.text(ctx, 'הלוויין מתקדם ' + fmt(VG * T, 0) + ' ק"מ', L.mid, L.sy - 22, C.text, K.SMALL, 'center', true);
      K.text(ctx, 'הרצועה שצולמה: ' + fmt(k * VG * T, 1) + ' ק"מ', L.mid, L.gy + 18, C.you, K.SMALL, 'center', true);
      K.text(ctx, 'לא בקנה מידה', 10, 14, C.muted, K.SMALL, 'left', true);
      hand.paint(ctx);
      var mode = Math.abs(k - 1) < 0.03 ? 'סריקה רגילה: קו הראייה נשאר מאונך לקרקע, והשורה זזה על הקרקע באותה מהירות כמו הלוויין.' :
        k < 1 ? 'קו הראייה מתחיל לפני הלוויין ומסיים מאחוריו: הלוויין כבר עבר את המטרה ועדיין סורק אותה. בספר הקורס זה נקרא <b>קיזוז לאחור</b>.' :
          'קו הראייה מתחיל מאחורי הלוויין ומסיים לפניו: הוא מצלם מטרות רחוקות יותר. בספר הקורס זה נקרא <b>קיזוז לפנים</b>.';
      out.set('מהירות הסריקה על הקרקע: <b>' + fmt(k * VG, 2) + ' ק"מ בשנייה</b>, פי ' + fmt(k, 2) + ' מהלוויין. ' + mode + ' לפיקסל של 30 ס"מ זמן השורה הוא <b>' + fmt(TM / k, 0) + ' מיקרו-שניות</b>: פי ' + H.n2(1 / k) + ' אור בכל שורה. ' +
        (k < 1 ? 'המחיר: בשש שניות מצולמת רצועה של ' + fmt(k * VG * T, 1) + ' ק"מ במקום ' + fmt(VG * T, 0) + '.' : k > 1 ? 'המחיר: פחות אור בכל שורה, ויותר רעש.' : ''));
    });
  });

  /* =====================================================================================
     4. Noise: the same street with fewer and fewer photons, and TDI to win them back.
     ===================================================================================== */
  Campus.sim('t5-snr', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.66 : 0.62), tdi = 1, seed = 3;
    var gsd = H.logSlider(api, { label: 'גודל הפיקסל', min: 0.1, max: 1, value: 0.3, fmt: H.len });
    var tc = api.choice({ label: 'שלבי TDI', options: [{ value: 1, label: 'בלי' }, { value: 4, label: '4' }, { value: 16, label: '16' }, { value: 64, label: '64' }], value: 1, onChange: function (v) { tdi = +v; } });
    api.button('צילום נוסף', function () { seed++; });
    var out = api.readout();
    api.note('אותו רחוב, מגובה 500 ק"מ דרך מראה של 1.1 מ\', בפנכרומטי ובשמש של צהריים. האור בכל פיקסל מחושב בהערכה של סדר גודל, והרעש הוא רעש פוטונים בלבד. "צילום נוסף" מגריל רעש חדש.');
    api.onState(function (s) { if (s.g != null) gsd.set(s.g); if (s.tdi != null) tc.set(s.tdi); });
    api.scrub(cv, logView(gsd), { per: 0.008, min: Math.log(0.1), max: Math.log(1), hint: 'גררו על התמונה לשינוי הפיקסל' });
    var cache = { k: '', img: null };
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = gsd.value, el = H.electrons({ H: HREF, gsd: g, D: DREF, tdi: tdi }), ratio = Math.pow(g / GREF, 3);
      var key = g + '|' + tdi + '|' + seed;
      if (cache.k !== key) { cache.img = H.image({ gsd: g, blur: H.blurSigma(DREF, LAM, HREF), e20: el.e, seed: seed }); cache.k = key; }
      var iw = Math.min(w - 16, (h - 14) * H.SCENE_W / H.SCENE_H), ih = iw * H.SCENE_H / H.SCENE_W, ix = (w - iw) / 2;
      ctx.clearRect(0, 0, w, h);
      H.drawGrey(ctx, cache.img, ix, 6, iw, ih, 0.6);
      var snr = el.snr, look = snr >= 50 ? 'הרעש כמעט לא נראה.' : snr >= 15 ? 'הרעש נראה, אבל המכוניות ברורות.' : snr >= 6 ? 'הרעש בולט, והמכונית הכהה כמעט נבלעת בכביש.' : 'התמונה נבלעת ברעש.';
      out.set('פיקסל של <b>' + H.len(g) + '</b>' + (tdi > 1 ? ' עם <b>' + tdi + '</b> שלבי TDI' : '') + ': קרקע רגילה (החזרה 20%) נותנת כ-<b>' + fmt(el.e, 0) + '</b> אלקטרונים, והרעש הוא כ-' + fmt(Math.sqrt(el.e), 0) + '. יחס האות לרעש: <b>' + fmt(snr, 0) + '</b>. ' +
        (Math.abs(g - GREF) > 0.01 ? 'לעומת פיקסל של 30 ס"מ, בלי TDI: פי ' + H.n2(ratio < 1 ? 1 / ratio : ratio) + (ratio < 1 ? ' פחות' : ' יותר') + ' אור, כי השטח משתנה בריבוע וגם זמן השורה משתנה. ' : '') + look);
    });
  });

  /* =====================================================================================
     5. The design sandbox of the summary: altitude, mirror, pixel and TDI against two requirements.
     ===================================================================================== */
  Campus.sim('t5-design', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.96 : 0.6), tdi = 1;
    var hk = api.slider({ label: 'גובה', min: 400, max: 800, step: 10, value: 600, unit: 'ק"מ', digits: 0 });
    var dia = H.logSlider(api, { label: 'קוטר המראה', min: 0.3, max: 1.5, value: 0.7, fmt: H.len });
    var gsd = H.logSlider(api, { label: 'גודל הפיקסל', min: 0.2, max: 1, value: 0.5, fmt: H.len });
    var tc = api.choice({ label: 'שלבי TDI', options: [{ value: 1, label: 'בלי' }, { value: 8, label: '8' }, { value: 16, label: '16' }, { value: 32, label: '32' }], value: 1, onChange: function (v) { tdi = +v; } });
    var out = api.readout();
    api.note('הדרישות: להבחין בפרטים של 40 ס"מ לכל היותר, כדי לראות את צורת המכונית, ויחס אות לרעש של 50 לפחות על קרקע רגילה. הגלאי 8 מיקרומטר, ובשורה ' + fmt(NDET, 0) + ' גלאים. הפרט שמובחן מוערך כגס מבין הפיקסל וגבול העקיפה. אור בשמש של צהריים, בהערכה של סדר גודל.');
    api.onState(function (s) { if (s.H != null) hk.set(s.H); if (s.D != null) dia.set(s.D); if (s.g != null) gsd.set(s.g); if (s.tdi != null) tc.set(s.tdi); });
    api.scrub(cv, logView(gsd), { per: 0.008, min: Math.log(0.2), max: Math.log(1), hint: 'גררו על התמונה לשינוי הפיקסל' });
    var cache = { k: '', img: null };
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, Hk = hk.value, D = dia.value, g = gsd.value;
      var el = H.electrons({ H: Hk, gsd: g, D: D, tdi: tdi }), rd = H.diffGround(D, LAM, Hk), grd = Math.max(g, rd), f = PDET * Hk * 1000 / g;
      var key = [Hk, D, g, tdi].join('|');
      if (cache.k !== key) { cache.img = H.image({ gsd: g, blur: H.blurSigma(D, LAM, Hk), e20: el.e, seed: 5 }); cache.k = key; }
      var nar = w < 480, room = nar ? 94 : 14;          /* on a phone the two verdicts go under the picture, not over it */
      var iw = Math.min(w - 16, (h - room) * H.SCENE_W / H.SCENE_H), ih = iw * H.SCENE_H / H.SCENE_W, ix = (w - iw) / 2;
      ctx.clearRect(0, 0, w, h);
      H.drawGrey(ctx, cache.img, ix, 6, iw, ih, 0.6);
      var ok1 = grd <= 0.4 + 1e-9, ok2 = el.snr >= 50, ty = nar ? ih + 26 : 22;
      K.tag(ctx, (ok1 ? '✓' : '✗') + ' פרט: ' + H.len(grd) + ' (עד 40 ס"מ)', ix + iw - 8, ty, ok1 ? C.ok : C.bad, K.SMALL, 'right', true);
      K.tag(ctx, (ok2 ? '✓' : '✗') + ' אות לרעש: ' + fmt(el.snr, 0) + ' (לפחות 50)', ix + iw - 8, ty + 24, ok2 ? C.ok : C.bad, K.SMALL, 'right', true);
      var lines = H.vg(Hk) * 1000 / g;
      out.set((ok1 && ok2 ? '<b>המצלמה עומדת בשתי הדרישות.</b> ' : '<b>המצלמה עוד לא עומדת בדרישות.</b> ') +
        'פרט שמובחן: כ-<b>' + H.len(grd) + '</b> (פיקסל ' + H.len(g) + ', גבול העקיפה ' + H.len(rd) + '). יחס אות לרעש: <b>' + fmt(el.snr, 0) + '</b>. ' +
        'אורך המוקד הדרוש: <b>' + H.n2(f) + ' מ\'</b>. קצב: <b>' + fmt(lines, 0) + '</b> שורות בשנייה. רוחב הפס: <b>' + H.n2(NDET * g / 1000) + ' ק"מ</b>.');
    });
  });

  /* ---- glossary picture ---- */
  Campus.gloss('g-pushbroom', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), r = 1;
    api.choice({ label: 'זמן שורה', options: [{ value: 0.5, label: 'קצר' }, { value: 1, label: 'מתאים' }, { value: 2, label: 'ארוך' }], value: 1, onChange: function (v) { r = +v; } });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, R = Math.min(h * 0.28, (w - 44) / 6), cx1 = 12 + R, cx2 = w - 12 - 2 * R, cy = h * 0.5;        // room for the circle that is drawn out to twice its width
      ctx.clearRect(0, 0, w, h);
      K.ring(ctx, cx1, cy, R, C.c, 3);
      K.line(ctx, cx1 - R * 0.3, cy - R - 10, cx1 - R * 0.3, cy + R + 10, C.you, 3);
      K.arrow(ctx, cx1 - R, cy + R + 18, cx1 + R, cy + R + 18, C.muted, 1.4);
      ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx2, cy, R / r, R, 0, 0, 7); ctx.stroke(); ctx.restore();
      K.text(ctx, 'על הקרקע', cx1, 12, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'בתמונה', cx2, 12, C.muted, K.SMALL, 'center', true);
    });
  });
})();
