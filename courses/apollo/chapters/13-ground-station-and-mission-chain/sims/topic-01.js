/* Chapter 13, topic 1: the ground station and what it does. Pass and silence, survival first, two links. Uses 00-shared.js (window.CH13). */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH13, fmt = K.fmt, D2R = K.D2R, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var REV_SECONDS = 16;               // s on screen for one revolution in t1-door
  /* t1-power: illustrative power numbers (marked as such in the note), not those of a real satellite */
  var P_SUN = 1400, P_BUS = 500, P_IMG = 600, P_SAFE = 350;   // W: solar array in sunlight, platform load, extra load while imaging, load in safe mode
  var BATT = 1200;                    // Wh, battery capacity
  var SOC0 = 90, WARN = 40, SAFE = 30, EXIT = 45;           // %: start, warning line, safe-mode entry, level needed to leave safe mode
  var SPAN = 14;                      // h shown
  var PASSES = [0.4, 2.1, 11.9, 13.55];   // h, start of each pass: two morning passes, a long gap, two evening passes (a mid-latitude station) [f14]
  var PASS_MIN = 10;                  // min, length of each pass
  var BETA = 20;                      // deg, the Sun angle of a 10:30 sun-synchronous orbit, roughly (chapter 6)
  /* t1-links */
  var IMG_MAX = 90;                   // images drawn in the X row at most

  /* =====================================================================================
     1. One revolution seen edge-on: a short pass, a long silence, commands that run by themselves
     ===================================================================================== */
  Campus.sim('t1-door', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.0 : 0.6), run = true, th = 5.2;     // th: angle of the satellite from the station, clockwise (rad)
    var alt = K.altSlider(api, { min: 300, max: 2000, value: H.S2.h, label: 'גובה' });
    var tg = api.toggle({ label: 'הלוויין נע', value: true, onChange: function (v) { run = v; } });
    var out = api.readout();
    api.note('בקנה מידה, למסלול שעובר בדיוק מעל התחנה, וזווית הגבהה מינימלית של 5°. כדור הארץ מצויר עומד במקום. שלוש הפקודות המתוזמנות הן צילומים לדוגמה.');
    api.onState(function (s) { if (s.h != null) alt.set(s.h); if (s.run != null) tg.set(s.run); if (s.th != null) th = s.th * D2R; });
    api.keeps(function () { return th; }, function (v) { th = v; }, true);
    api.loop(function (dt) { if (run) { th = (th + dt * TAU / REV_SECONDS) % TAU; api.redraw(); } });
    function geo() {
      var w = cv.w, h = cv.h, nar = w < 520, side = nar ? 0 : 120, Hh = alt.h, k = (Math.min(w - side, h - (nar ? 90 : 0)) / 2 - 34) / (K.RE + Hh);
      return { cx: (w - side) / 2, cy: (nar ? (h - 90) / 2 : h / 2) + 6, k: k, R: K.RE * k, r: (K.RE + Hh) * k, nar: nar };
    }
    var hand = api.grab(cv, [{ r: 22, at: function () { var g = geo(); return [g.cx + g.r * Math.sin(th), g.cy - g.r * Math.cos(th)]; },
      start: function () { if (run) tg.set(false); },
      set: function (x, y) { var g = geo(); th = (Math.atan2(x - g.cx, g.cy - y) + TAU) % TAU; } }], { hint: 'גררו את הלוויין סביב כדור הארץ' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = geo(), Hh = alt.h, T = H.period(Hh), lm = K.lam(Hh, H.MASK), top = -Math.PI / 2, k;
      var S = TAU - 2 * lm, phi = ((th - lm) % TAU + TAU) % TAU, inPass = phi > S;
      var px = g.cx + g.r * Math.sin(th), py = g.cy - g.r * Math.cos(th), mem, done = 0;
      ctx.clearRect(0, 0, w, h);
      K.earthDisc(ctx, g.cx, g.cy, g.R, C);
      ctx.save(); ctx.lineCap = 'butt';
      ctx.strokeStyle = C.d + 'aa'; ctx.lineWidth = 2.5; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.arc(g.cx, g.cy, g.r, top + lm, top - lm + TAU); ctx.stroke();
      ctx.setLineDash([]); ctx.strokeStyle = C.c; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(g.cx, g.cy, g.r, top - lm, top + lm); ctx.stroke();
      ctx.restore();
      for (k = -1; k <= 1; k += 2) K.line(ctx, g.cx, g.cy - g.R, g.cx + k * g.r * Math.sin(lm), g.cy - g.r * Math.cos(lm), C.c + '88', 1.2, [4, 4]);
      /* three time-tagged commands in the silence: hollow until the satellite reaches them */
      for (k = 0; k < 3; k++) {
        var fk = S * (k + 1) / 4, ak = lm + fk, qx = g.cx + g.r * Math.sin(ak), qy = g.cy - g.r * Math.cos(ak), isDone = inPass || phi >= fk;
        if (isDone && !inPass) done++;
        ctx.save(); ctx.translate(qx, qy); ctx.rotate(ak); ctx.strokeStyle = C.b; ctx.fillStyle = C.b; ctx.lineWidth = 2;
        if (isDone) ctx.fillRect(-6, -6, 12, 12); else ctx.strokeRect(-6, -6, 12, 12);
        ctx.restore();
        var lx = g.cx + (g.r + 22) * Math.sin(ak), ly = g.cy - (g.r + 22) * Math.cos(ak);
        K.tag(ctx, 'צילום ' + (k + 1), lx, ly, C.b, K.SMALL, Math.sin(ak) > 0.3 ? 'left' : Math.sin(ak) < -0.3 ? 'right' : 'center', true);
      }
      mem = inPass ? 1 - (phi - S) / (2 * lm) : done / 3;
      if (inPass) K.line(ctx, g.cx, g.cy - g.R, px, py, C.c, 2.5);
      H.dish(ctx, g.cx, g.cy - g.R + 2, 90, 1, C, 0.55, C.c);
      K.tag(ctx, 'תחנת קרקע', g.cx, g.cy - g.R + 22, C.c, K.SMALL, 'center', true);
      K.tag(ctx, inPass ? 'פקודות עולות, נתונים יורדים' : 'חליפה', g.cx, g.cy - g.r - 18, C.c, K.SMALL, 'center', true);
      K.tag(ctx, 'דממה: אין קשר', g.cx, g.cy + g.R * 0.55, C.d, K.SMALL, 'center', true);
      K.sat(ctx, px, py, C); hand.paint(ctx);
      /* the onboard memory */
      var bx, by, bw, bh;
      if (g.nar) { bx = 30; by = h - 44; bw = w - 60; bh = 18; } else { bx = w - 82; by = h * 0.2; bw = 26; bh = h * 0.6; }
      H.box(ctx, bx, by, bw, bh, 'rgba(255,255,255,0.05)', C.line);
      ctx.save(); ctx.fillStyle = C.b + 'cc';
      if (g.nar) ctx.fillRect(bx + 1, by + 1, (bw - 2) * mem, bh - 2); else ctx.fillRect(bx + 1, by + bh - 1 - (bh - 2) * mem, bw - 2, (bh - 2) * mem);
      ctx.restore();
      if (g.nar) K.text(ctx, 'נתונים בזיכרון הלוויין', w / 2, by - 12, C.muted, K.SMALL, 'center', true);
      else { K.text(ctx, 'נתונים', bx + bw / 2, by - 26, C.muted, K.SMALL, 'center', true); K.text(ctx, 'בזיכרון', bx + bw / 2, by - 11, C.muted, K.SMALL, 'center', true); }
      var tp = T * lm / Math.PI;
      out.set('הקפה <b>' + fmt(T / 60, 1) + ' דקות</b> · <span class="c-c">חליפה</span> <b>' + fmt(tp / 60, 1) + ' דקות</b>, <b>' + fmt(lm / Math.PI * 100, 0) +
        '%</b> מההקפה · <span class="c-d">דממה</span> <b>' + fmt((T - tp) / 60, 0) + ' דקות</b> · עכשיו: ' +
        (inPass ? '<span class="c-c">קשר עם התחנה</span>' : '<span class="c-d">הלוויין לבד</span>, ' + (done < 3 ? 'הפקודה הבאה: <span class="c-b">צילום ' + (done + 1) + '</span>' : 'כל הפקודות בוצעו')));
    });
  });

  /* =====================================================================================
     2. Battery telemetry over 14 hours: a fault between passes, safe mode, and what the station can see
     ===================================================================================== */
  function powerRun(imgMin, fault, tFault) {
    var T = H.period(H.S2.h) / 60, ecl = K.eclipse(H.S2.h, BETA), n = SPAN * 60, out = [], soc = SOC0, safe = false, fixed = false, k, t, ph, sun, img, load, p, inPass, tSafe = null, tKnow = null, tFix = null;
    for (k = 0; k <= n; k++) {
      t = k / 60; ph = ((k / T) % 1);
      sun = Math.abs(ph - 0.5) >= ecl / 2;
      img = !safe && sun && (Math.abs(ph) < imgMin / T / 2 || Math.abs(ph - 1) < imgMin / T / 2);
      inPass = PASSES.some(function (s) { return t >= s && t < s + PASS_MIN / 60; });
      if (fault && t >= tFault && inPass && tKnow == null) tKnow = t;                                   // the first pass after the fault shows it in the telemetry
      if (tKnow != null && !fixed && t >= tKnow + 4 / 60) { fixed = true; tFix = t; }                     // the station switches to the backup unit
      if (safe && fixed && !inPass && soc >= EXIT && out.length && out[out.length - 1].pass) safe = false;   // leaves safe mode at the end of a pass
      var broken = fault && t >= tFault && !fixed;
      load = safe ? P_SAFE : P_BUS + (img ? P_IMG : 0);
      p = (sun ? (broken ? P_SUN / 2 : P_SUN) : 0) - load;
      soc = K.clamp(soc + p / 60 / BATT * 100, 0, 100);
      if (!safe && soc < SAFE) { safe = true; tSafe = t; }
      out.push({ t: t, soc: soc, sun: sun, img: img, pass: inPass, safe: safe });
    }
    return { pts: out, tSafe: tSafe, tKnow: tKnow, tFix: tFix };
  }
  Campus.sim('t1-power', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.52), cur = 6;
    var img = api.slider({ label: 'דקות צילום בהקפה', min: 0, max: 40, step: 1, value: 15, unit: 'דקות', digits: 0 });
    var tf = api.slider({ label: 'שעת התקלה', min: 0.5, max: 12, step: 0.1, value: 3, unit: 'שעות', digits: 1 });
    var fault = api.toggle({ label: 'תקלה במערך הסולרי', value: true });
    var seen = api.toggle({ label: 'רק מה שהתחנה רואה', value: false });
    var out = api.readout();
    api.note('מספרים להמחשה: מערך סולרי של 1,400 וואט, צריכה של 500 וואט ועוד 600 בזמן צילום, סוללה של 1,200 וואט-שעה. לוויין בגובה 786 ק"מ, ליקוי של כ-34 דקות בכל הקפה. ארבע החליפות הן של תחנה בקו רוחב בינוני.');
    api.onState(function (s) { if (s.img != null) img.set(s.img); if (s.tf != null) tf.set(s.tf); if (s.fault != null) fault.set(s.fault); if (s.seen != null) seen.set(s.seen); if (s.t != null) cur = s.t; });
    api.keeps(function () { return cur; }, function (v) { cur = v; });
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 520;
      return { x: nar ? 40 : 52, y: 36, w: w - (nar ? 52 : 72), h: h - (nar ? 84 : 76) };
    }
    function X(L, t) { return L.x + t / SPAN * L.w; }
    var hand = api.grab(cv, [
      { r: 20, at: function () { var L = lay(); return [X(L, cur), L.y + 12]; }, hit: function (x, y) { var L = lay(); return y > L.y - 10 && y < L.y + L.h + 10 ? Math.abs(x - X(L, cur)) : 99; },
        set: function (x) { var L = lay(); cur = K.clamp((x - L.x) / L.w * SPAN, 0, SPAN); } },
      { r: 20, color: C.d, off: function () { return !fault.value; }, at: function () { var L = lay(); return [X(L, tf.value), L.y + L.h + 26]; },
        set: function (x) { var L = lay(); tf.set(Math.round(K.clamp((x - L.x) / L.w * SPAN, 0.5, 12) * 10) / 10); } }
    ], { hint: 'גררו את סמן הזמן, או את ברק התקלה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), R = powerRun(img.value, fault.value, tf.value), P = R.pts, k, i;
      ctx.clearRect(0, 0, w, h);
      var A = H.chart(ctx, L.x, L.y, L.w, L.h, C, { x0: 0, x1: SPAN, y0: 0, y1: 100, xt: [0, 2, 4, 6, 8, 10, 12, 14], yt: [0, 25, 50, 75, 100], fy: function (v) { return v + '%'; } });
      /* eclipses, passes and safe mode as bands */
      for (i = 0; i < P.length - 1; i++) {
        if (!P[i].sun) H.box(ctx, A.X(P[i].t), L.y, A.X(P[i + 1].t) - A.X(P[i].t) + 0.6, L.h, C.e + '24');
        if (P[i].safe) H.box(ctx, A.X(P[i].t), L.y + L.h - 8, A.X(P[i + 1].t) - A.X(P[i].t) + 0.6, 8, C.d + 'aa');
        if (P[i].pass) H.box(ctx, A.X(P[i].t), L.y, A.X(P[i + 1].t) - A.X(P[i].t) + 0.6, L.h, C.c + '38');
      }
      K.line(ctx, L.x, A.Y(WARN), L.x + L.w, A.Y(WARN), C.b + 'aa', 1.2, [5, 4]);
      K.line(ctx, L.x, A.Y(SAFE), L.x + L.w, A.Y(SAFE), C.d + 'cc', 1.2, [5, 4]);
      K.text(ctx, 'אזהרה', L.x + L.w - 4, A.Y(WARN) - 9, C.b, K.SMALL, 'right', true);
      K.text(ctx, 'סף מצב בטוח', L.x + L.w - 4, A.Y(SAFE) + 10, C.d, K.SMALL, 'right', true);
      /* the battery: the truth, and what reaches the ground */
      var pts = P.map(function (q) { return [A.X(q.t), A.Y(q.soc)]; });
      H.curve(ctx, pts, seen.value ? 'rgba(255,255,255,0.13)' : C.a, seen.value ? 1.2 : 2.2, seen.value ? [3, 4] : null);
      for (i = 0; i < P.length - 1; i++) if (P[i].pass) K.line(ctx, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], C.c, 3.5);
      if (seen.value) {
        for (k = 0; k < PASSES.length; k++) {
          var a = PASSES[k], b = a + PASS_MIN / 60, nx = PASSES[k + 1] != null ? PASSES[k + 1] : SPAN;
          H.box(ctx, A.X(b), L.y, A.X(Math.min(nx, SPAN)) - A.X(b), L.h, 'rgba(255,255,255,0.03)');
          if (nx - b > 1.2) K.text(ctx, A.X(Math.min(nx, SPAN)) - A.X(b) > 74 ? 'אין טלמטריה' : '?', (A.X(b) + A.X(Math.min(nx, SPAN))) / 2, L.y + L.h * 0.34, C.muted, K.SMALL, 'center', true);
        }
        if (PASSES[0] > 0.05) K.text(ctx, '?', A.X(PASSES[0] / 2), L.y + L.h * 0.34, C.muted, K.SMALL);
      }
      /* the fault marker */
      if (fault.value) {
        var fx = A.X(tf.value), fy = L.y + L.h + 26;
        K.line(ctx, fx, L.y, fx, L.y + L.h, C.d + '88', 1.2, [2, 3]);
        ctx.save(); ctx.fillStyle = C.d; ctx.beginPath(); ctx.moveTo(fx + 2, fy - 11); ctx.lineTo(fx - 5, fy + 1); ctx.lineTo(fx, fy + 1); ctx.lineTo(fx - 2, fy + 11); ctx.lineTo(fx + 5, fy - 1); ctx.lineTo(fx, fy - 1); ctx.closePath(); ctx.fill(); ctx.restore();
      }
      K.text(ctx, 'שעות', L.x + L.w / 2, L.y + L.h + (L.w < 400 ? 44 : 26), C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'מצב הסוללה', L.x - 30, 13, C.muted, K.SMALL, 'left', true);
      H.legendRow(ctx, [[C.c + '88', 'חליפה'], [C.e + '66', 'ליקוי'], [C.d, 'מצב בטוח']], L.x + L.w, 13, C);
      /* the time cursor */
      var q = P[Math.round(cur * 60)], cx = A.X(cur);
      K.line(ctx, cx, L.y, cx, L.y + L.h, C.you, 1.6);
      K.dot(ctx, cx, A.Y(q.soc), 5, C.you);
      hand.paint(ctx);
      var know = q.pass ? 'התחנה <b>רואה</b> את זה עכשיו' : 'התחנה <b>לא רואה</b>: אין חליפה';
      var msg = 'אחרי <b>' + fmt(cur, 1) + ' שעות</b>: סוללה <b>' + fmt(q.soc, 0) + '%</b>, ' + (q.safe ? '<span class="c-d">מצב בטוח</span>' : q.img ? '<span class="c-b">מצלם</span>' : 'רגיל') + ' · ' + know;
      if (fault.value) {
        msg += '<br>תקלה אחרי <b>' + fmt(tf.value, 1) + ' שעות</b> · ' + (R.tSafe != null ? '<span class="c-d">מצב בטוח</span> אחרי <b>' + fmt(R.tSafe, 1) + ' שעות</b>' : 'הסוללה לא ירדה לסף') +
          (R.tKnow != null ? ' · התחנה מגלה אחרי <b>' + fmt(R.tKnow, 1) + ' שעות</b>, ובחליפה הזאת היא קודם כול מתקנת' : R.tSafe != null ? ' · התחנה עוד לא יודעת' : '');
      }
      out.set(msg);
    });
  });

  /* =====================================================================================
     3. One pass, two links: the slow and sure S band, the fast X band
     ===================================================================================== */
  Campus.sim('t1-links', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.5), run = false, t = 10;     // t: minutes into the pass
    var size = api.slider({ label: 'גודל צילום', min: 0.5, max: 8, step: 0.5, value: 1, unit: 'GB', digits: 1 });
    var len = api.slider({ label: 'אורך החליפה', min: 2, max: 14, step: 1, value: 10, unit: 'דקות', digits: 0, onInput: function (v) { t = Math.min(t, v); } });
    var tg = api.toggle({ label: 'הריצו', value: false, onChange: function (v) { run = v; if (v && t >= len.value) t = 0; } });
    var out = api.readout();
    api.note('הקצבים של Sentinel-2: ערוץ S יורד ב-2 מגה-ביט בשנייה ועולה ב-64 קילו-ביט בשנייה; ערוץ X יורד ב-560 מגה-ביט בשנייה. כל ריבוע הוא צילום אחד בגודל שנבחר (GB הוא ג\'יגה-בייט, 8 ג\'יגה-ביט).');
    api.onState(function (s) { if (s.size != null) size.set(s.size); if (s.len != null) len.set(s.len); if (s.t != null) t = s.t; if (s.run != null) tg.set(s.run); });
    api.keeps(function () { return t; }, function (v) { t = v; });
    api.loop(function (dt) { if (run) { t += dt * 1.2; if (t >= len.value) { t = len.value; tg.set(false); } api.redraw(); } });
    function lay() { var w = cv.w, h = cv.h, nar = w < 520; return { x0: nar ? 16 : 30, x1: w - (nar ? 16 : 30), ty: h - (nar ? 40 : 44), nar: nar }; }
    var hand = api.grab(cv, [{ r: 20, at: function () { var L = lay(); return [L.x1 - (L.x1 - L.x0) * t / len.value, L.ty]; },
      start: function () { if (run) tg.set(false); },
      set: function (x) { var L = lay(); t = Math.round(K.clamp((L.x1 - x) / (L.x1 - L.x0) * len.value, 0, len.value) * 10) / 10; } }], { hint: 'גררו את הזמן לאורך החליפה' });
    function row(ctx, L, y, hgt, label, rate, color, nImgMax, side0) {
      var bits = rate * t * 60, per = size.value * 8e9, nDone = bits / per, w = L.x1 - L.x0, gap = 3, k;
      var total = rate * len.value * 60 / per, want = Math.min(nImgMax, Math.max(1, Math.ceil(total)));
      var side = side0 || K.clamp(Math.floor(Math.sqrt(w * (hgt - 24) / want)) - gap, 9, 34), cols, rows;
      for (;;) { cols = Math.max(1, Math.floor((w + gap) / (side + gap))); rows = Math.max(1, Math.floor((hgt - 24 + gap) / (side + gap))); if (cols * rows >= want || side <= 9) break; side--; }
      var shown = Math.min(want, cols * rows);
      K.text(ctx, label, L.x1, y, color, K.LABEL, 'right', true);
      for (k = 0; k < shown; k++) {
        var cx = L.x1 - (k % cols) * (side + gap) - side, cy = y + 14 + Math.floor(k / cols) * (side + gap), f = K.clamp(nDone - k, 0, 1);
        H.box(ctx, cx, cy, side, side, 'rgba(255,255,255,0.05)', color + '66');
        if (f > 0) { ctx.save(); ctx.fillStyle = color; ctx.fillRect(cx + side * (1 - f), cy, side * f, side); ctx.restore(); }
      }
      if (total > shown) K.text(ctx, '…ועוד ' + fmt(total - shown, 0), L.x0, y, C.muted, K.SMALL, 'left', true);
      return nDone;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), top = 18, mid = (L.ty - 26 - top);
      ctx.clearRect(0, 0, w, h);
      var sH = L.nar ? 64 : 70, nS = row(ctx, L, top, sH, L.nar ? 'ערוץ S: שליטה ובקרה' : 'ערוץ S: שליטה ובקרה, 2 מגה-ביט בשנייה', H.S2.sDown, C.a, 4, L.nar ? 30 : 36);
      var nX = row(ctx, L, top + sH + 10, mid - sH - 10, L.nar ? 'ערוץ X: נתוני מטע"ד' : 'ערוץ X: נתוני מטע"ד, 560 מגה-ביט בשנייה', H.S2.xRate, C.b, IMG_MAX);
      /* the time line: right to left, like the text */
      K.line(ctx, L.x0, L.ty, L.x1, L.ty, C.line, 2);
      var tx = L.x1 - (L.x1 - L.x0) * t / len.value;
      K.line(ctx, L.x1, L.ty, tx, L.ty, C.c, 4);
      K.text(ctx, 'תחילת החליפה', L.x1, L.ty - 14, C.muted, K.SMALL, 'right', true);
      K.text(ctx, 'סוף החליפה', L.x0, L.ty - 14, C.muted, K.SMALL, 'left', true);
      K.dot(ctx, tx, L.ty, 6, C.you); hand.paint(ctx);
      out.set('אחרי <b>' + fmt(t, 1) + ' דקות</b> בחליפה של ' + fmt(len.value, 0) + ' דקות: <span class="c-a">ערוץ S</span> הוריד <b>' + H.bits(H.S2.sDown * t * 60) + '</b>, <b>' + fmt(nS, nS < 10 ? 2 : 0) +
        '</b> צילומים · <span class="c-b">ערוץ X</span> הוריד <b>' + H.bits(H.S2.xRate * t * 60) + '</b>, <b>' + fmt(nX, nX < 10 ? 1 : 0) + '</b> צילומים · באותו זמן עלו בערוץ S <b>' + H.bits(H.S2.sUp * t * 60) + '</b> של פקודות');
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Ground station and contact window: a satellite going round, in contact only over the station. */
  Campus.gloss('g-pass', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), th = 5.6;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2 + 8, r = Math.min(w, h) / 2 - 22, R = r * K.RE / (K.RE + H.S2.h), lm = K.lam(H.S2.h, H.MASK), top = -Math.PI / 2;
      var fromSt = Math.min(th, TAU - th), on = fromSt <= lm, px = cx + r * Math.sin(th), py = cy - r * Math.cos(th);
      ctx.clearRect(0, 0, w, h);
      K.earthDisc(ctx, cx, cy, R, C);
      ctx.save(); ctx.lineCap = 'butt'; ctx.strokeStyle = C.d + '99'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.arc(cx, cy, r, top + lm, top - lm + TAU); ctx.stroke();
      ctx.setLineDash([]); ctx.strokeStyle = C.c; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy, r, top - lm, top + lm); ctx.stroke(); ctx.restore();
      if (on) K.line(ctx, cx, cy - R, px, py, C.c, 2);
      K.dot(ctx, cx, cy - R, 4, C.c);
      K.sat(ctx, px, py, C, null, 4);
      K.tag(ctx, on ? 'חלון קשר' : 'אין קשר', cx, 12, on ? C.c : C.d, K.SMALL, 'center', true);
    }
    api.onDraw(draw);
    api.loop(function (dt) { th = ((th + dt * TAU / 10) % TAU + TAU) % TAU; draw(); });
  });
  /* TT&C and payload data: a thin pipe and a thick pipe. */
  Campus.gloss('g-ttc', function (host, api) {
    var C = api.colors, cv = api.canvas(0.45), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, x0 = 26, x1 = w - 26, k;
      ctx.clearRect(0, 0, w, h);
      K.text(ctx, 'S: פקודות וטלמטריה, 2 מגה-ביט בשנייה', x1, 16, C.a, K.SMALL, 'right', true);
      H.box(ctx, x0, 28, x1 - x0, 8, C.a + '22', C.a + '88');
      for (k = 0; k < 3; k++) { var u = ((t * 0.12 + k / 3) % 1); K.dot(ctx, x1 - 4 - (x1 - x0 - 8) * u, 32, 3, C.a); }
      K.text(ctx, 'X: נתוני מטע"ד, 560 מגה-ביט בשנייה', x1, h * 0.5, C.b, K.SMALL, 'right', true);
      H.box(ctx, x0, h * 0.5 + 12, x1 - x0, h * 0.32, C.b + '22', C.b + '88');
      for (k = 0; k < 40; k++) { var v = ((t * 0.5 + k / 40) % 1), yy = h * 0.5 + 18 + (k * 7 % 5) * h * 0.055; ctx.save(); ctx.fillStyle = C.b; ctx.fillRect(x1 - 9 - (x1 - x0 - 10) * v, yy, 8, 6); ctx.restore(); }
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
})();
