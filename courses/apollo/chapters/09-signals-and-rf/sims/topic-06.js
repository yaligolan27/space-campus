/* Chapter 9, topic 6: the electromagnetic wave and modulation. An antenna and its wave, frequency bands, AM/FM/PSK in noise,
   and how much bandwidth a data rate needs. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH09, TAU = 2 * Math.PI, sig = H.sig, fmt = H.fmt;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var SCENE_M = 6.4, PERSON_M = 1.75;          // metres across the t6-wave scene; a person for scale
  var NB = 8, NS = 24;                          // t6-mod: bits, samples per bit
  var CYC = 2, CYC0 = 1;                        // t6-mod: carrier cycles per bit (AM, PSK, and FSK's "1"); FSK's "0"
  var ROLL = 0.35;                              // t6-bw: roll-off of shaped pulses [f51]
  /* civil users on the frequency ruler [f45 f47 f48 f49 f36 f44] */
  var USERS = [
    { f0: 87.5, f1: 108, s: 'FM', l: 'רדיו FM: 87.5 עד 108 מגה-הרץ' },
    { f0: 145.8, f1: 145.8, s: 'ISS', l: 'תחנת החלל הבין-לאומית: ממסר החובבים ב-145.8 מגה-הרץ' },
    { f0: 435, f1: 438, s: 'חובבים', l: 'לווייני חובבים: כ-435 מגה-הרץ' },
    { f0: 1575.42, f1: 1575.42, s: 'GPS', l: 'ניווט בלוויין (GPS): 1,575.42 מגה-הרץ' },
    { f0: 2400, f1: 2483.5, s: 'Wi-Fi', l: 'רשתות Wi-Fi ותנורי מיקרוגל: כ-2.4 גיגה-הרץ' },
    { f0: 8025, f1: 8400, s: 'תצפית', l: 'הורדת נתונים מלווייני תצפית: 8,025 עד 8,400 מגה-הרץ' },
    { f0: 10700, f1: 12750, s: 'טלוויזיה', l: 'טלוויזיה ואינטרנט מלוויין: 10.7 עד 12.75 גיגה-הרץ, שבתקשורת לוויינית נקרא Ku' }
  ];
  var ITU = [['HF', 3, 30], ['VHF', 30, 300], ['UHF', 300, 3000], ['SHF', 3000, 30000], ['EHF', 30000, 300000]];        // MHz [f42]
  var LETTER = [['L', 1000, 2000], ['S', 2000, 4000], ['C', 4000, 8000], ['X', 8000, 12000], ['Ku', 12000, 18000], ['K', 18000, 27000], ['Ka', 27000, 40000]];  // MHz [f43]
  function lambda(fMHz) { return H.C / (fMHz * 1e6); }   // metres

  /* =====================================================================================
     1. An antenna and its wave: E and B, perpendicular, moving away at the speed of light.
     ===================================================================================== */
  function waveScene(api, cv, fGet, o) {
    var C = api.colors;
    function lay() {
      var w = cv.w, h = cv.h, pxm = (w - 24) / SCENE_M, gy = h - (o.small ? 8 : 26);
      var axisM = o.small ? (gy - 8) / pxm / 2 : Math.min(1.7, (gy - 30) / pxm / 2 + 0.01);
      return { w: w, h: h, pxm: pxm, gy: gy, X: function (m) { return 12 + m * pxm; }, Y: function (m) { return gy - m * pxm; }, axisM: axisM, xa: 0.35 };
    }
    function draw(ph) {
      var ctx = cv.ctx, g = lay(), lam = lambda(fGet()), k = TAU / lam, ya = g.Y(g.axisM), A = Math.min(0.85 * g.pxm, (g.gy - 20) * 0.28), x, i;
      ctx.clearRect(0, 0, g.w, g.h);
      if (!o.small) { K.line(ctx, 0, g.gy, g.w, g.gy, C.line, 1.5); }
      /* a person for scale, drawn first so the wave passes in front */
      if (!o.small) {
        var px = g.X(5.75), top = g.Y(PERSON_M), hr = 0.11 * g.pxm, col = C.muted + 'aa';
        K.dot(ctx, px, top + hr, hr, col);
        K.line(ctx, px, top + 2 * hr, px, g.Y(0.85), col, 2.5);
        K.line(ctx, px, g.Y(0.85), px - 0.18 * g.pxm, g.gy, col, 2.5); K.line(ctx, px, g.Y(0.85), px + 0.18 * g.pxm, g.gy, col, 2.5);
        K.line(ctx, px, g.Y(1.4), px - 0.22 * g.pxm, g.Y(0.95), col, 2.5); K.line(ctx, px, g.Y(1.4), px + 0.22 * g.pxm, g.Y(0.95), col, 2.5);
        if (g.w < 900) K.text(ctx, '1.75 מ\'', px - 0.3 * g.pxm, g.Y(0.5), C.muted, K.SMALL, 'right', true); else K.text(ctx, '1.75 מ\'', px + 0.3 * g.pxm, g.Y(0.5), C.muted, K.SMALL, 'left', true);
      }
      /* the axis of travel */
      var x0 = g.X(g.xa), x1 = g.X(SCENE_M - 0.2);
      K.arrow(ctx, x0, ya, x1, ya, C.muted, 1.2);
      /* B field (orange): drawn slanting, as if it came out of the screen */
      var bx = -0.42, by = 0.3, ptsB = [], ptsE = [], nP = Math.max(240, Math.round((SCENE_M - 0.3 - g.xa) / lam * 28));
      for (i = 0; i <= nP; i++) { x = g.xa + (SCENE_M - 0.3 - g.xa) * i / nP; var v = Math.sin(k * (x - g.xa) - ph); ptsB.push([g.X(x) + bx * A * v, ya + by * A * v]); ptsE.push([g.X(x), ya - A * v]); }
      var nA = Math.max(6, Math.round((SCENE_M - 0.3 - g.xa) / lam * 8));
      for (i = 0; i <= nA; i++) {
        x = g.xa + (SCENE_M - 0.3 - g.xa) * i / nA; var vv = Math.sin(k * (x - g.xa) - ph);
        K.line(ctx, g.X(x), ya, g.X(x) + bx * A * vv, ya + by * A * vv, C.b + '77', 1.2);
        K.line(ctx, g.X(x), ya, g.X(x), ya - A * vv, C.a + '88', 1.2);
      }
      [[ptsB, C.b, 2], [ptsE, C.a, 2.6]].forEach(function (q) { ctx.save(); ctx.strokeStyle = q[1]; ctx.lineWidth = q[2]; ctx.beginPath(); q[0].forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.restore(); });
      /* the dipole: two rods, half a wavelength long in all; charges at the tips swap sign every half cycle */
      var L = lam / 2 * 0.95, xa = g.X(g.xa) - 6, yTop = g.Y(g.axisM + L / 2), yBot = g.Y(g.axisM - L / 2), q = Math.cos(ph);
      K.line(ctx, xa, yTop, xa, ya - 3, C.text, 3); K.line(ctx, xa, ya + 3, xa, yBot, C.text, 3);
      if (!o.small) {
        var r = 3 + 4 * Math.abs(q);
        K.dot(ctx, xa, yTop, r, q > 0 ? C.b : C.a); K.dot(ctx, xa, yBot, r, q > 0 ? C.a : C.b);
        K.text(ctx, 'E', g.X(g.xa + 0.25), ya - A - 10, C.a, K.SYM); K.text(ctx, 'B', g.X(g.xa + 0.05) + bx * A - 10, ya + by * A + 6, C.b, K.SYM);
      }
      return { g: g, lam: lam, ya: ya, A: A };
    }
    return { draw: draw, lay: lay };
  }
  Campus.sim('t6-wave', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 0.64 : 0.56), ph = 0, UP = 26;      // the wavelength is measured this far over the crests: the letter E stands between
    var fr = api.slider({ label: 'תדר', log: true, min: 50, max: 1000, step: 1, value: 150, unit: 'מגה-הרץ', format: function (v) { return fmt(Math.round(v)); } });
    var run = api.toggle({ label: 'תנועה', value: true });
    var out = api.readout();
    api.note('הזמן מואט מאוד: ב-150 מגה-הרץ השדה מתהפך 150 מיליון פעמים בשנייה, וכאן פעם בשנייה וחצי בערך. הסצנה רחבה 6.4 מטר. השדה החשמלי (כחול) מקביל לאנטנה; השדה המגנטי (כתום) מאונך לו, כאילו יוצא מהמסך.');
    api.onState(function (s) { if (s.f != null) fr.set(s.f); });
    var sc = waveScene(api, cv, function () { return fr.value; }, {});
    var hand = api.grab(cv, [{ color: C.you, r: 15,
      at: function () { var g = sc.lay(), lam = lambda(fr.value); return [g.X(g.xa + lam), g.Y(g.axisM) - Math.min(0.85 * g.pxm, (g.gy - 20) * 0.28) - UP]; },
      set: function (x) { var g = sc.lay(), lam = K.clamp((x - g.X(g.xa)) / g.pxm, 0.3, 6); fr.set(K.clamp(Math.round(H.C / lam / 1e6), 50, 1000)); } }], { hint: 'גררו את סוף אורך הגל' });
    function draw() {
      var r = sc.draw(ph), g = r.g, ctx = cv.ctx, xs = g.X(g.xa), xe = g.X(g.xa + r.lam), yb = r.ya - r.A - UP;
      K.line(ctx, xs, yb, Math.min(xe, g.w - 4), yb, C.you, 1.5); K.line(ctx, xs, yb - 5, xs, yb + 5, C.you, 1.5); K.line(ctx, xe, yb - 5, xe, yb + 5, C.you, 1.5);
      K.tag(ctx, 'אורך גל: ' + sig(r.lam, 2) + ' מ\'', Math.min((xs + xe) / 2, g.w - 70), yb - 12, C.you, K.SMALL, 'center', true);
      hand.paint(ctx);
    }
    api.onDraw(function () {
      draw();
      var lam = lambda(fr.value);
      out.set('תדר <b>' + fmt(Math.round(fr.value)) + ' מגה-הרץ</b>: אורך הגל <b>' + H.len(lam, 2) + '</b>, ואנטנת דיפול של חצי אורך גל ארוכה כ-<b>' + H.len(lam / 2 * 0.95, 2) + '</b>. ' +
        'בכל תדר הגל מתקדם באותה מהירות, 300,000 קילומטר בשנייה; בתדר גבוה יותר הוא רק קצר יותר.');
    });
    api.loop(function (dt) { if (run.value) { ph += dt * TAU / 1.5; draw(); } });
  });

  /* =====================================================================================
     2. The frequency ruler: band names, wavelength, and who uses what.
     ===================================================================================== */
  Campus.sim('t6-bands', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.0 : 0.46);
    var fr = api.slider({ label: 'תדר', log: true, min: 3, max: 100000, step: 1, value: 1575, unit: 'מגה-הרץ', format: function (v) { return fmt(v < 100 ? Math.round(v * 10) / 10 : Math.round(v)); } });
    var out = api.readout();
    api.note('הסרגל לוגריתמי: כל שנתה היא פי 10 בתדר. שמות התחומים בשורה העליונה הם של איגוד התקשורת הבין-לאומי (ITU); האותיות בשורה השנייה הן המקובלות במכ"ם ובתקשורת לוויינית.');
    api.onState(function (s) { if (s.f != null) fr.set(s.f); });
    function lay() {
      var w = cv.w, h = cv.h, P = H.axes({ x0: 16, y0: 0, x1: w - 16, y1: h }, [3, 100000], [0, 1], { logx: true });
      return { w: w, h: h, P: P, r1: 22, r2: 50, ru: N ? 96 : 92, ax: h - (N ? 74 : 64) };
    }
    var hand = api.grab(cv, [{ color: C.you, r: 16, at: function () { var g = lay(); return [g.P.X(fr.value), g.ax]; },
      set: function (x) { var g = lay(), v = K.clamp(g.P.vx(x), 3, 100000); fr.set(v < 100 ? Math.round(v * 10) / 10 : Math.round(v)); } }], { hint: 'גררו את הסמן' });
    function near(f) { var best = null, bd = 1e9; USERS.forEach(function (u) { var d = f < u.f0 ? u.f0 / f : f > u.f1 ? f / u.f1 : 1; if (d < bd) { bd = d; best = u; } }); return bd < 1.15 ? best : null; }
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), P = g.P, f = fr.value, k;
      ctx.clearRect(0, 0, g.w, g.h);
      function block(row, list, h, cols) {
        list.forEach(function (b, j) {
          var xa = P.X(Math.max(b[1], 3)), xb = P.X(Math.min(b[2], 100000)), on = f >= b[1] && f < b[2];
          ctx.save(); ctx.fillStyle = (on ? C.you : cols[j % 2]) + (on ? '44' : '22'); ctx.fillRect(xa + 1, row, xb - xa - 2, h); ctx.restore();
          if (xb - xa > 16) K.text(ctx, b[0], (xa + xb) / 2, row + h / 2 + 1, on ? C.you : C.text, K.SMALL, 'center');
          else if (xb - xa > 9) K.text(ctx, b[0], (xa + xb) / 2, row + h / 2 + 1, on ? C.you : C.text, '600 9px "Noto Sans Hebrew", sans-serif', 'center');   // X, Ku, K, Ka on a phone
        });
      }
      block(g.r1, ITU, 22, [C.a, C.e]);
      block(g.r2, LETTER, 22, [C.c, C.a]);
      /* users: ticks on the ruler, labels staggered */
      USERS.forEach(function (u, j) {
        var xa = P.X(u.f0), xb = Math.max(P.X(u.f1), xa + 3), y = g.ru + (j % 3) * 15, on = near(f) === u;
        ctx.save(); ctx.fillStyle = on ? C.you : C.d; ctx.fillRect(xa, g.ax - 8, xb - xa, 8); ctx.restore();
        K.line(ctx, (xa + xb) / 2, g.ax - 8, (xa + xb) / 2, y + 6, (on ? C.you : C.d) + '88', 1);
        K.text(ctx, u.s, (xa + xb) / 2, y, on ? C.you : C.d, K.SMALL, 'center', true);
      });
      /* the ruler: frequency above, wavelength below */
      K.line(ctx, P.b.x0, g.ax, P.b.x1, g.ax, C.muted, 1.5);
      [10, 100, 1000, 10000, 100000].forEach(function (v) {
        var x = P.X(v); K.line(ctx, x, g.ax - 4, x, g.ax + 4, C.muted, 1.5);
        if (v <= 10000 || !N) K.text(ctx, v < 1000 ? fmt(v) + ' MHz' : fmt(v / 1000) + ' GHz', x, g.ax + 14, C.muted, K.NUMS, v === 100000 ? 'right' : 'center');
        var lm = lambda(v); if (v <= 10000 || !N) K.text(ctx, lm >= 1 ? fmt(lm) + ' m' : lm >= 0.01 ? fmt(Math.round(lm * 100)) + ' cm' : fmt(Math.round(lm * 1000)) + ' mm', x, g.ax + 30, C.muted + 'bb', K.NUMS, v === 100000 ? 'right' : 'center');
      });
      if (!N) { K.text(ctx, 'תדר', P.b.x0, g.ax + 14, C.muted, K.SMALL, 'left', true); K.text(ctx, 'אורך גל', P.b.x0, g.ax + 30, C.muted, K.SMALL, 'left', true); }
      var xc = P.X(f); K.line(ctx, xc, 12, xc, g.ax, C.you, 1.6, [4, 3]);
      hand.paint(ctx);
      var itu = ITU.filter(function (b) { return f >= b[1] && f < b[2]; })[0], lb = LETTER.filter(function (b) { return f >= b[1] && f < b[2]; })[0], u = near(f), lam = lambda(f);
      var prop = f < 30 ? 'בתדרים כאלה היונוספרה מחזירה ומכופפת את הגל: טוב לרדיו מסביב לכדור הארץ, בעייתי לתקשורת עם לוויין.' :
        f > 10000 ? 'מעל כ-10 גיגה-הרץ גשם מחליש את הגל, אבל יש מקום לפסים רחבים, ואנטנה קטנה יוצרת אלומה צרה.' :
        'התחום הזה עובר את היונוספרה בלי בעיה, והגשם כמעט לא מפריע לו.';
      out.set('<b>' + (f < 100 ? sig(f, 3) : fmt(Math.round(f))) + ' מגה-הרץ</b>' + (itu ? ', תחום ' + H.ltr(itu[0]) : '') + (lb ? ', אות ' + H.ltr(lb[0]) : '') + '. אורך גל: <b>' + H.len(lam, 2) + '</b>; דיפול של חצי גל: ' + H.len(lam / 2 * 0.95, 2) + '. ' +
        (u ? '<span class="c-you">' + u.l + '.</span> ' : '') + prop);
    });
  });

  /* =====================================================================================
     3. Modulation: the same eight bits as AM (on/off), FM (two frequencies) and PSK (two phases), in noise.
     ===================================================================================== */
  function wave(mode, b, u) {     // u: 0..1 within one bit; peak amplitude 1
    if (mode === 'am') return b ? Math.sin(TAU * CYC * u) : 0;
    if (mode === 'fm') return Math.sin(TAU * (b ? CYC : CYC0) * u);
    return (b ? 1 : -1) * Math.sin(TAU * CYC * u);
  }
  function modRun(mode, bits, snrDb, seed) {
    var E = NS / 2, s = Math.sqrt(E / (2 * H.undb(snrDb))), nz = H.noise(NB * NS, seed), rx = new Float64Array(NB * NS), stat = [], dec = [], k, j;
    for (k = 0; k < NB; k++) for (j = 0; j < NS; j++) rx[k * NS + j] = wave(mode, bits[k], (j + 0.5) / NS) + s * nz[k * NS + j];
    for (k = 0; k < NB; k++) {
      var a = 0;
      for (j = 0; j < NS; j++) {
        var u = (j + 0.5) / NS, r = rx[k * NS + j];
        a += mode === 'am' ? r * wave('am', 1, u) : mode === 'fm' ? r * (wave('fm', 1, u) - wave('fm', 0, u)) : r * wave('psk', 1, u);
      }
      a = a / E - (mode === 'am' ? 0.5 : 0);           // normalised: +1/-1 for PSK and FSK, +0.5/-0.5 for on/off
      stat.push(a); dec.push(a > 0 ? 1 : 0);
    }
    return { rx: rx, stat: stat, dec: dec, sigma: s };
  }
  var MODES = [{ value: 'am', label: 'AM' }, { value: 'fm', label: 'FM' }, { value: 'psk', label: 'PSK' }];
  Campus.sim('t6-mod', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.35 : 0.72), bits = [1, 0, 1, 1, 0, 0, 1, 0], seed = 4, cache = null;
    var mode = api.choice({ label: 'אפנון', options: MODES, value: 'psk' });
    var snr = api.slider({ label: 'יחס אות לרעש', min: 0, max: 16, step: 0.5, value: 6, unit: 'דציבל', digits: 1 });
    api.button('שלחו שוב', function () { seed += 1; });
    var out = api.readout();
    api.note('לכל השיטות אותו הספק שיא: גל באמפליטודה 1. ב-AM כאן הגל דולק ל-1 וכבוי ל-0; ב-FM לביט 1 שני מחזורים ולביט 0 מחזור אחד; ב-PSK הפאזה מתהפכת. המקלט כופל כל ביט בצורות הגל הצפויות ומסכם (כמו בקורלציה), ומחליט לפי הסימן.');
    api.onState(function (s) { if (s.mode) mode.set(s.mode); if (s.snr != null) snr.set(s.snr); if (s.bits) bits = s.bits.split('').map(Number); });
    api.keeps(function () { return [bits, seed]; }, function (v) { bits = v[0]; seed = v[1]; });
    function data() { var key = mode.value + ':' + snr.value + ':' + seed + ':' + bits.join(''); if (!cache || cache.key !== key) cache = { key: key, r: modRun(mode.value, bits, snr.value, seed) }; return cache.r; }
    function lay() {
      var w = cv.w, h = cv.h, x0 = N ? 30 : 40, x1 = w - 14, f = h / 300;
      return { w: w, h: h, B: { x0: x0, x1: x1, y0: 6 * f, y1: 34 * f },
        T: H.axes({ x0: x0, y0: 44 * f, x1: x1, y1: 104 * f }, [0, NB], [-1.5, 1.5]),
        R: H.axes({ x0: x0, y0: 116 * f, x1: x1, y1: 186 * f }, [0, NB], [-3.2, 3.2]),
        D: H.axes({ x0: x0, y0: 202 * f, x1: x1, y1: h - 40 }, [0, NB], [-2, 2]) };
    }
    var list = [];
    for (var i = 0; i < NB; i++) (function (k) {
      list.push({ color: C.you, r: 13, at: function () { var B = lay().B; return [B.x0 + (B.x1 - B.x0) * (k + 0.5) / NB, (B.y0 + B.y1) / 2]; },
        start: function () { bits[k] = 1 - bits[k]; }, set: function () {} });
    })(i);
    var hand = api.grab(cv, list, { hint: 'הקישו על ביט' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), d = data(), B = g.B, T = g.T, R = g.R, D = g.D, k, j, m = mode.value, err = 0;
      ctx.clearRect(0, 0, g.w, g.h);
      /* the bits */
      for (k = 0; k < NB; k++) {
        var xa = B.x0 + (B.x1 - B.x0) * k / NB, xb = B.x0 + (B.x1 - B.x0) * (k + 1) / NB;
        ctx.save(); ctx.fillStyle = bits[k] ? C.you + '33' : C.line + '66'; ctx.fillRect(xa + 2, B.y0, xb - xa - 4, B.y1 - B.y0); ctx.restore();
        K.text(ctx, String(bits[k]), (xa + xb) / 2, (B.y0 + B.y1) / 2 + 1, bits[k] ? C.you : C.muted, K.LABEL);
      }
      /* what is sent: the carrier alone (dashed) and the modulated wave */
      H.frame(ctx, T, C, { xt: [1, 2, 3, 4, 5, 6, 7] });
      H.curve(ctx, T, function (t) { return Math.sin(TAU * CYC * t); }, 0, NB, 800, C.muted + '66', 1, [3, 3]);
      H.curve(ctx, T, function (t) { var b = Math.min(NB - 1, Math.floor(t)); return wave(m, bits[b], t - b); }, 0, NB, 1200, C.a, 2.2);
      K.tag(ctx, 'הגל שנשלח (מקווקו: הגל הנושא לבדו)', T.b.x1 - 4, T.b.y0 + 10, C.muted, K.SMALL, 'right', true);
      /* what arrives: the same wave and noise */
      H.frame(ctx, R, C, { xt: [1, 2, 3, 4, 5, 6, 7] });
      var xs = [], ys = [];
      for (j = 0; j < NB * NS; j++) { xs.push((j + 0.5) / NS); ys.push(d.rx[j]); }
      H.poly(ctx, R, xs, ys, C.c, 1.3);
      K.tag(ctx, 'מה שמגיע: הגל ורעש', R.b.x1 - 4, R.b.y0 + 10, C.muted, K.SMALL, 'right', true);
      /* the receiver's sum for every bit, and its decision */
      H.frame(ctx, D, C, { xt: [1, 2, 3, 4, 5, 6, 7] });
      for (k = 0; k < NB; k++) {
        var v = d.stat[k], ok = d.dec[k] === bits[k]; if (!ok) err++;
        var x0 = D.X(k + 0.25), x1 = D.X(k + 0.75), y0 = D.Y(0), y1 = D.Y(K.clamp(v, -2, 2));
        ctx.save(); ctx.fillStyle = ok ? C.c : C.d; ctx.fillRect(x0, Math.min(y0, y1), x1 - x0, Math.abs(y1 - y0)); ctx.restore();
        K.text(ctx, String(d.dec[k]), D.X(k + 0.5), D.b.y1 + 12, ok ? C.text : C.d, K.LABEL);
      }
      K.text(ctx, N ? 'הסכום של המקלט; מעל האפס: 1' : 'הסכום של המקלט בכל ביט, וההחלטה מתחת: מעל האפס, 1', D.b.x1 - 4, D.b.y0 - 9, C.muted, K.SMALL, 'right', true);   // above the panel: a tall bar must not hide under it
      hand.paint(ctx);
      var name = { am: 'AM', fm: 'FM', psk: 'PSK' }, pb = H.berBpsk(snr.value), pf = H.berFsk(snr.value), pa = H.berOok(snr.value);
      function rate(p) { if (p < 1e-9) return 'פחות מאחת למיליארד'; var x = 1 / p, e = Math.pow(10, Math.max(0, Math.floor(Math.log(x) / Math.LN10) - 1)); return 'אחת ל-' + fmt(Math.round(x / e) * e); }
      out.set('הביטים ' + H.ltr(bits.join('')) + ' נשלחו ב-' + H.ltr(name[m]) + '. בשידור הזה: <b>' + (err ? (err === 1 ? 'ביט אחד שגוי' : err + ' ביטים שגויים') + '</b> מתוך 8. ' : 'אין שגיאות</b>. ') +
        'בממוצע, ב-' + H.ltr(sig(snr.value, 3)) + ' דציבל: PSK שוגה ב' + rate(pb) + ', FM ב' + rate(pf) + ', ו-AM ב' + rate(pa) + '. ' +
        (m === 'am' ? 'ב-AM הביט 0 הוא שקט, והרעש לבדו יכול להיראות כמו גל.' : m === 'fm' ? 'ב-FM המקלט משווה בין שני תדרים, וההפרש ביניהם קטן מההפרש בין שתי פאזות הפוכות.' : 'ב-PSK שני הביטים הם אותו גל בכיוונים הפוכים: המרחק ביניהם הגדול ביותר.'));
    });
  });

  /* =====================================================================================
     4. Bandwidth and data rate: the spectrum of a PSK signal and the channel it must fit into.
     ===================================================================================== */
  function sinc2(x) { if (Math.abs(x) < 1e-9) return 1; var s = Math.sin(Math.PI * x) / (Math.PI * x); return s * s; }
  function rcos(f, Rs) { var a = Math.abs(f) / Rs, lo = (1 - ROLL) / 2, hi = (1 + ROLL) / 2; if (a <= lo) return 1; if (a >= hi) return 0; return 0.5 * (1 + Math.cos(Math.PI / ROLL * (a - lo))); }
  Campus.sim('t6-bw', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 0.85 : 0.46);
    var rate = api.slider({ label: 'קצב נתונים', log: true, min: 1, max: 2000, step: 1, value: 10, unit: 'מגה-ביט בשנייה', format: function (v) { return fmt(Math.round(v)); } });
    var bps = api.choice({ label: 'ביטים בסמל', options: [{ value: 1, label: 'BPSK (1)' }, { value: 2, label: 'QPSK (2)' }, { value: 3, label: '8PSK (3)' }], value: 1 });
    var ch = api.choice({ label: 'ערוץ', options: [{ value: 36, label: '36 מגה-הרץ' }, { value: 375, label: '375 מגה-הרץ' }], value: 36 });
    var shp = api.toggle({ label: 'פולסים מעוצבים', value: false });
    var out = api.readout();
    api.note('הציר האופקי הוא ההפרש מתדר הנושא, במגה-הרץ, והגובה בדציבלים ביחס לשיא. האזור הצבוע הוא הערוץ שמותר לשדר בו. 36 מגה-הרץ הוא רוחב מקובל של משדר בלוויין תקשורת; 375 מגה-הרץ הוא התחום שמוקצה בתחום X להורדת נתונים מלווייני תצפית.');
    api.onState(function (s) { if (s.r != null) rate.set(s.r); if (s.b != null) bps.set(+s.b); if (s.ch != null) ch.set(+s.ch); if (s.shape != null) shp.set(!!s.shape); });
    function lay() { var w = cv.w, h = cv.h, W = +ch.value; return { w: w, h: h, S: H.axes({ x0: 40, y0: 16, x1: w - 14, y1: h - (N ? 58 : 42) }, [-W, W], [-40, 3]) }; }
    function Rs() { return Math.round(rate.value) / +bps.value; }          // million symbols per second
    var hand = api.grab(cv, [{ color: C.you, r: 15, at: function () { var S = lay().S, e = shp.value ? Rs() * (1 + ROLL) / 2 : Rs(); return [S.X(Math.min(e, S.xr[1])), S.Y(-20)]; },
      set: function (x) { var S = lay().S, e = Math.max(0.2, S.vx(x)), r = (shp.value ? 2 * e / (1 + ROLL) : e) * +bps.value; rate.set(K.clamp(Math.round(r), 1, 2000)); } }], { hint: 'גררו את קצה האונה' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), S = g.S, W = +ch.value, rs = Rs(), k;
      ctx.clearRect(0, 0, g.w, g.h);
      H.frame(ctx, S, C, { yt: [-30, -20, -10] });
      ctx.save(); ctx.fillStyle = C.c + '1c'; ctx.fillRect(S.X(-W / 2), S.b.y0, S.X(W / 2) - S.X(-W / 2), S.b.y1 - S.b.y0); ctx.restore();
      K.line(ctx, S.X(-W / 2), S.b.y0, S.X(-W / 2), S.b.y1, C.c, 1.5); K.line(ctx, S.X(W / 2), S.b.y0, S.X(W / 2), S.b.y1, C.c, 1.5);
      K.tag(ctx, 'הערוץ: ' + fmt(W) + ' מגה-הרץ', S.X(0), S.b.y0 + 12, C.c, K.SMALL, 'center', true);
      H.ticks(ctx, S, C, [-W, -W / 2, 0, W / 2, W], function (v) { return fmt(v); }, [-40, -20, 0], null);
      /* the spectrum, as the highest value inside each pixel column: when the side lobes are narrower than a few pixels
         (a slow signal in the wide channel) this draws their envelope instead of a comb of aliased spikes */
      var dbOf = function (f) { var p = shp.value ? rcos(f, rs) : sinc2(f / rs); return p > 1e-4 ? 10 * Math.log(p) / Math.LN10 : -60; };
      var xs = [], ys = [], px, j;
      for (px = S.b.x0; px <= S.b.x1; px += 1) {
        var fa = S.vx(px - 0.5), fb = S.vx(px + 0.5), m = -60;
        for (j = 0; j <= 8; j++) m = Math.max(m, dbOf(fa + (fb - fa) * j / 8));
        if (fa < 0 && fb > 0) m = 0;
        xs.push(S.vx(px)); ys.push(m);
      }
      H.poly(ctx, S, xs, ys, C.a, 2.2);
      var half = shp.value ? rs * (1 + ROLL) / 2 : rs;
      if (half < W) { K.line(ctx, S.X(-half), S.Y(-20), S.X(half), S.Y(-20), C.you, 1.5, [4, 3]); }
      K.text(ctx, 'הפרש מתדר הנושא (מגה-הרץ)', S.b.x0 + 2, S.b.y1 + 26, C.muted, K.SMALL, 'left', true);
      hand.paint(ctx);
      var occ = 2 * half, fits = occ <= W;
      out.set('<b>' + fmt(Math.round(rate.value)) + ' מגה-ביט בשנייה</b>, ' + bps.value + (+bps.value === 1 ? ' ביט' : ' ביטים') + ' בכל סמל: ' + H.ltr(sig(rs, 3)) + ' מיליון סמלים בשנייה. ' +
        (shp.value ? 'עם פולסים מעוצבים האות תופס כ-' : 'האונה הראשית ברוחב ') + '<b>' + H.ltr(sig(occ, 3)) + ' מגה-הרץ</b>' +
        (fits ? ' <span class="c-c">ונכנסת לערוץ.</span>' : ' <span class="c-d">ולא נכנסת לערוץ של ' + fmt(W) + ' מגה-הרץ.</span>') +
        (!shp.value && fits ? ' שימו לב לאונות הצד: הן ממשיכות מחוץ לערוץ.' : ''));
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-wave', function (host, api) {
    var cv = api.canvas(0.45), ph = 0;
    var fr = api.slider({ label: 'תדר', log: true, min: 50, max: 1000, step: 1, value: 300, unit: 'MHz', format: function (v) { return fmt(Math.round(v)); } });   // a short unit: the glossary card is narrow
    var sc = waveScene(api, cv, function () { return fr.value; }, { small: true });
    api.onDraw(function () { sc.draw(ph); });
    api.loop(function (dt) { ph += dt * TAU / 1.5; sc.draw(ph); });
  });
  Campus.gloss('g-mod', function (host, api) {
    var C = api.colors, cv = api.canvas(0.4), bits = [1, 0, 1, 1];
    var mode = api.choice({ label: 'אפנון', options: MODES, value: 'am' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, T = H.axes({ x0: 10, y0: 22, x1: w - 10, y1: h - 8 }, [0, 4], [-1.3, 1.3]), k;
      ctx.clearRect(0, 0, w, h); H.frame(ctx, T, C, { xt: [1, 2, 3] });
      for (k = 0; k < 4; k++) K.text(ctx, String(bits[k]), T.X(k + 0.5), 11, C.you, K.LABEL);
      H.curve(ctx, T, function (t) { var b = Math.min(3, Math.floor(t)); return wave(mode.value, bits[b], t - b); }, 0, 4, 600, C.a, 2);
    });
  });
})();
