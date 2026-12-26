/* Chapter 9, topic 2: analog and digital. Bits and formats, sampling (Nyquist and aliasing), quantisation, data rate. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH09, TAU = 2 * Math.PI, sig = H.sig, fmt = H.fmt;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var F_TONE = 1000;            // Hz, the tone in t2-sample
  var PH_TONE = 0.6;            // rad, its phase: keeps samples off the zero crossings when the rate is exactly twice the tone
  var TEL = [8000, 8];          // samples/s and bits per sample of digital telephony (ITU-T G.711): 64 kbit/s [f9]
  var CD = [44100, 16];         // samples/s and bits per sample of a CD, per channel (two channels: 1,411.2 kbit/s) [f11]

  /* A short piece of "speech": three tones inside the telephone band, in volts, kept within +-1. */
  function speech(t) { return 0.55 * Math.sin(TAU * 500 * t + 0.3) + 0.3 * Math.sin(TAU * 1300 * t + 1.1) + 0.12 * Math.sin(TAU * 2900 * t + 2.0); }
  /* Mid-rise quantiser with 2^n levels over [-1, 1] V. */
  function quant(x, n) { var L = Math.pow(2, n), d = 2 / L, k = Math.floor((x + 1) / d); k = K.clamp(k, 0, L - 1); return { v: -1 + (k + 0.5) * d, k: k, d: d }; }
  function bin(k, n) { var s = k.toString(2); while (s.length < n) s = '0' + s; return s; }

  /* =====================================================================================
     1. Eight bits: one pattern, three meanings.
     ===================================================================================== */
  Campus.sim('t2-bits', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 0.78 : 0.42);
    var val = api.slider({ label: 'הערך', min: 0, max: 255, step: 1, value: 41, digits: 0 });
    var form = api.choice({ label: 'קראו כ', options: [{ value: 'num', label: 'מספר' }, { value: 'ascii', label: 'תו ASCII' }, { value: 'gray', label: 'פיקסל' }], value: 'num' });
    var out = api.readout();
    api.note('הביט השמאלי שווה 128 והימני 1, כמו שכותבים מספרים: הספרה השמאלית היא הגדולה. ASCII מגדיר תווים רק עד 127; מעבר לזה כל קובץ בוחר טבלה משלו.');
    api.onState(function (s) { if (s.v != null) val.set(s.v); if (s.fmt) form.set(s.fmt); });
    function lay() { var w = cv.w, bw = Math.min(58, (w - 24) / 8), x0 = (w - 8 * bw) / 2; return { w: w, h: cv.h, bw: bw, bh: Math.min(52, bw * 1.1), x0: x0, y0: 22 }; }
    var list = [];
    for (var i = 0; i < 8; i++) (function (i) {
      list.push({ r: 20, at: function () { var g = lay(); return [g.x0 + (i + 0.5) * g.bw, g.y0 + g.bh / 2]; },
        hit: function (x, y) { var g = lay(), cx = g.x0 + (i + 0.5) * g.bw, cy = g.y0 + g.bh / 2; return Math.max(Math.abs(x - cx) - g.bw / 2 + 4, Math.abs(y - cy) - g.bh / 2 + 4, 0); },
        start: function () { val.set(val.value ^ (1 << (7 - i))); }, set: function () {} });
    })(i);
    var hand = api.grab(cv, list, { hint: 'הקישו על ביט' });
    function ascii(v) { if (v >= 33 && v <= 126) return String.fromCharCode(v); if (v === 32) return 'רווח'; if (v < 32 || v === 127) return 'תו בקרה'; return 'לא ב-ASCII'; }
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), v = val.value, k, terms = [];
      ctx.clearRect(0, 0, g.w, g.h);
      for (k = 0; k < 8; k++) {
        var on = (v >> (7 - k)) & 1, x = g.x0 + k * g.bw, pv = 1 << (7 - k);
        ctx.save(); ctx.fillStyle = on ? C.you + '33' : C.line + '55'; ctx.strokeStyle = on ? C.you : C.line; ctx.lineWidth = 1.5;
        ctx.fillRect(x + 3, g.y0, g.bw - 6, g.bh); ctx.strokeRect(x + 3.5, g.y0 + 0.5, g.bw - 7, g.bh - 1); ctx.restore();
        K.text(ctx, String(on), x + g.bw / 2, g.y0 + g.bh / 2 + 1, on ? C.you : C.muted, '500 ' + Math.round(g.bh * 0.55) + 'px "Handjet", monospace');
        K.text(ctx, String(pv), x + g.bw / 2, g.y0 + g.bh + 13, on ? C.text : C.muted, K.NUMS);
        if (on) terms.push(pv);
      }
      var ey = g.y0 + g.bh + 40;
      K.text(ctx, (terms.length ? terms.join(' + ') : '0') + ' = ' + v, g.w / 2, ey, C.text, K.NUMS);
      /* the interpretation in the chosen format */
      var by = ey + Math.min(84, (g.h - ey) / 2) + 4, f = form.value, big = '500 ' + Math.round(Math.min(64, (g.h - ey) * 0.6)) + 'px "Handjet", monospace';
      if (f === 'num') K.text(ctx, String(v), g.w / 2, by, C.c, big);
      else if (f === 'ascii') { var a = ascii(v); K.text(ctx, a, g.w / 2, by, C.c, a.length > 1 ? K.LABEL : big, 'center', a.length > 1); }
      else { var s = Math.min(70, (g.h - ey) * 0.7); ctx.save(); ctx.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; ctx.strokeStyle = C.muted; ctx.lineWidth = 1.5; ctx.fillRect(g.w / 2 - s / 2, by - s / 2, s, s); ctx.strokeRect(g.w / 2 - s / 2, by - s / 2, s, s); ctx.restore(); }
      hand.paint(ctx);
      out.set('הביטים <b><span dir="ltr">' + bin(v, 8) + '</span></b>. כמספר: <b>' + v + '</b>. כתו בקוד ASCII: <b>' + (/[֐-׿]/.test(ascii(v)) ? ascii(v) : H.ltr(ascii(v))) + '</b>. כפיקסל בתמונה בגווני אפור: גוון <b>' + v + '</b> מתוך 255. ' +
        'הביטים זהים בשלושת המקרים; רק הפורמט אומר איך לקרוא אותם.');
    });
  });

  /* =====================================================================================
     2. Sampling a 1 kHz tone: above twice the frequency it is kept, below it a false, lower tone appears.
     ===================================================================================== */
  function sampleScene(api, cv, fsGet, recGet, o) {
    var C = api.colors;
    function lay() { var w = cv.w, h = cv.h; return { w: w, h: h, P: H.axes({ x0: o.x0 || 14, y0: o.y0 || 14, x1: w - 14, y1: h - (o.bottom || 30) }, [0, o.win], [-1.25, 1.25]) }; }
    function alias(fs) { var k = Math.round(F_TONE / fs); return F_TONE - k * fs; }     // signed apparent frequency, Hz
    function draw() {
      var ctx = cv.ctx, g = lay(), P = g.P, fs = fsGet(), dt = 1000 / fs, fa = alias(fs), rec = recGet(), n, t;
      ctx.clearRect(0, 0, g.w, g.h);
      H.frame(ctx, P, C, { xt: o.xt || [] });
      H.curve(ctx, P, function (t) { return Math.sin(TAU * F_TONE * t / 1000 + PH_TONE); }, 0, o.win, 600, C.a + (rec === 'dots' ? 'cc' : '66'), 2);
      var xs = [], ys = [];
      for (n = 0; (t = n * dt) <= o.win + 1e-9; n++) { xs.push(t); ys.push(Math.sin(TAU * F_TONE * t / 1000 + PH_TONE)); }
      if (rec === 'lines') H.poly(ctx, P, xs, ys, C.e, 2);
      if (rec === 'smooth') H.curve(ctx, P, function (t) { return Math.sin(TAU * fa * t / 1000 + PH_TONE); }, 0, o.win, 600, Math.abs(Math.abs(fa) - F_TONE) < 1 ? C.c : C.d, 2.5);
      xs.forEach(function (x, k) { var px = P.X(x), py = P.Y(ys[k]); K.line(ctx, px, P.Y(0), px, py, C.you + '77', 1.2); K.dot(ctx, px, py, xs.length > 40 ? 2.6 : 4, C.you); });
      return { P: P, fa: fa, dt: dt };
    }
    return { draw: draw, lay: lay, alias: alias };
  }
  Campus.sim('t2-sample', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 0.72 : 0.42), WIN = 5;   // ms
    var fs = api.slider({ label: 'קצב דגימה', min: 500, max: 10000, step: 50, value: 4000, unit: 'בשנייה', digits: 0, format: function (v) { return fmt(v); } });
    var rec = api.choice({ label: 'מה לצייר', options: [{ value: 'dots', label: 'רק דגימות' }, { value: 'lines', label: 'קו בין הנקודות' }, { value: 'smooth', label: 'שחזור מלא' }], value: 'smooth' });
    var out = api.readout();
    api.note('הצליל: סינוס טהור של 1,000 הרץ, על המסך 5 אלפיות שנייה ממנו. "שחזור מלא" מצייר את הסינוס האיטי ביותר שעובר דרך כל הדגימות, וזה מה שמחשב מנגן מהן.');
    api.onState(function (s) { if (s.fs != null) fs.set(s.fs); if (s.rec) rec.set(s.rec); });
    var sc = sampleScene(api, cv, function () { return fs.value; }, function () { return rec.value; }, { win: WIN, xt: [1, 2, 3, 4], x0: 14, bottom: 30 });
    var hand = api.grab(cv, [{ color: C.you, at: function () { var P = sc.lay().P, t = 1000 / fs.value; return [P.X(t), P.Y(Math.sin(TAU * F_TONE * t / 1000 + PH_TONE))]; },
      set: function (x) { var P = sc.lay().P, t = K.clamp(P.vx(x), 0.1, 2); fs.set(H.step(1000 / t, 50, 500, 10000)); } }], { hint: 'גררו את הדגימה השנייה' });
    api.onDraw(function () {
      var r = sc.draw(), P = r.P, ctx = cv.ctx, f = fs.value, fa = Math.abs(r.fa), ok = f > 2 * F_TONE;
      H.ticks(ctx, P, C, [0, 1, 2, 3, 4, 5], null, null, null);
      K.text(ctx, 'זמן (אלפיות שנייה)', P.b.x0 + 4, P.b.y1 + 24, C.muted, K.SMALL, 'left', true);
      hand.paint(ctx);
      out.set('קצב דגימה <b>' + fmt(f) + '</b> בשנייה: דגימה כל <b>' + sig(1000 / f, 3) + ' אלפיות שנייה</b>, פי ' + sig(f / F_TONE, 3) + ' מתדר הצליל. ' +
        (ok ? 'יותר מפעמיים 1,000: הדגימות מספיקות, והשחזור מחזיר את הצליל המקורי.' :
          f === 2 * F_TONE ? 'בדיוק פעמיים 1,000: על הגבול. דגימה אחת בכל חצי מחזור לא מספיקה כדי לדעת את הגובה ואת הפאזה.' :
          'פחות מפעמיים 1,000: ' + (fa < 1 ? 'כל הדגימות יוצאות שוות, ומהן עולה <span class="c-d">קו ישר, בלי צליל בכלל</span>.' : 'מהדגימות עולה צליל של <span class="c-d">' + fmt(Math.round(fa)) + ' הרץ</span>, שלא היה באות בכלל.') + ' זה קיפול, ואחרי הדגימה אי אפשר לדעת שהוא מזויף.'));
    });
  });

  /* =====================================================================================
     3. Quantisation: rounding to 2^n levels, and the error that never goes away.
     ===================================================================================== */
  function quantScene(api, cv, bitsGet, o) {
    var C = api.colors, WIN = 1;
    function sigl(t) { return 0.75 * Math.sin(TAU * 1.3 * t + 0.4) + 0.2 * Math.sin(TAU * 3.1 * t + 1.0); }
    function lay() {
      var w = cv.w, h = cv.h, split = o.err ? h * 0.66 : h - 12;
      return { w: w, h: h, P: H.axes({ x0: o.x0 || 40, y0: 12, x1: w - 14, y1: split - (o.err ? 8 : 0) }, [0, WIN], [-1.05, 1.05]),
        E: o.err ? H.axes({ x0: o.x0 || 40, y0: split + 14, x1: w - 14, y1: h - 12 }, [0, WIN], [-0.55, 0.55]) : null };
    }
    function draw() {
      var ctx = cv.ctx, g = lay(), P = g.P, n = bitsGet(), L = Math.pow(2, n), d = 2 / L, k, samp = o.sampled && o.sampled();
      ctx.clearRect(0, 0, g.w, g.h);
      H.frame(ctx, P, C, {});
      if (L <= 64) for (k = 0; k <= L; k++) K.line(ctx, P.b.x0, P.Y(-1 + k * d), P.b.x1, P.Y(-1 + k * d), C.line + (L <= 16 ? 'cc' : '66'), 1);
      H.curve(ctx, P, sigl, 0, WIN, 400, C.a, 2);
      var M = 600, xs = [], ys = [], es = [], ns = 16;
      for (k = 0; k <= M; k++) {
        var t = k / M, ts = samp ? Math.min(ns - 1, Math.floor(t * ns)) / ns : t, q = quant(sigl(ts), n).v;
        xs.push(t); ys.push(q); es.push(sigl(t) - q);
      }
      H.poly(ctx, P, xs, ys, C.you, 2.2);
      if (samp) for (k = 0; k < ns; k++) { var tk = k / ns; K.dot(ctx, P.X(tk), P.Y(quant(sigl(tk), n).v), 3.5, C.you); }
      if (g.E) {
        var E = g.E; H.frame(ctx, E, C, {});
        ctx.save(); ctx.fillStyle = C.d + '22'; ctx.fillRect(E.b.x0, E.Y(d / 2), E.b.x1 - E.b.x0, E.Y(-d / 2) - E.Y(d / 2)); ctx.restore();
        K.line(ctx, E.b.x0, E.Y(d / 2), E.b.x1, E.Y(d / 2), C.d, 1.2, [4, 3]); K.line(ctx, E.b.x0, E.Y(-d / 2), E.b.x1, E.Y(-d / 2), C.d, 1.2, [4, 3]);
        H.poly(ctx, E, xs, es, C.d, 1.6);
        K.text(ctx, 'השגיאה', E.b.x0 - 4, (E.b.y0 + E.b.y1) / 2, C.d, K.SMALL, 'right', true);
      }
      return g;
    }
    return { draw: draw, lay: lay };
  }
  Campus.sim('t2-quant', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 0.95 : 0.52), sc;
    var bits = api.slider({ label: 'ביטים לדגימה', min: 1, max: 8, step: 1, value: 3, digits: 0 });
    var both = api.toggle({ label: 'גם לדגום', value: false });
    var out = api.readout();
    api.note('טווח המדידה: מינוס 1 עד 1 וולט. בלי "גם לדגום" רואים כימוי בלבד: הזמן נשאר רציף, ורק הערך מעוגל. עם דגימה, כל ערך מעוגל נשמר עד הדגימה הבאה.');
    api.onState(function (s) { if (s.n != null) bits.set(s.n); if (s.both != null) both.set(s.both); });
    sc = quantScene(api, cv, function () { return bits.value; }, { err: true, x0: N ? 52 : 60, sampled: function () { return both.value; } });
    var hand = api.grab(cv, [{ color: C.d, r: 14, at: function () { var E = sc.lay().E; return [E.b.x0 + (E.b.x1 - E.b.x0) * 0.85, E.Y(1 / Math.pow(2, bits.value))]; },
      set: function (x, y) { var E = sc.lay().E, half = K.clamp(E.vy(y), 0.002, 0.5); bits.set(K.clamp(Math.round(Math.log(1 / half) / Math.LN2), 1, 8)); } }], { hint: 'גררו את גבול השגיאה' });
    api.onDraw(function () {
      sc.draw(); var n = bits.value, L = Math.pow(2, n), d = 2 / L;
      hand.paint(cv.ctx);
      out.set('<b>' + n + (n === 1 ? ' ביט' : ' ביטים') + '</b>: ' + fmt(L) + ' רמות, ומדרגה של <b>' + sig(d * 1000, 3) + ' מיליוולט</b>. ' +
        'השגיאה הגדולה ביותר היא חצי מדרגה, <span class="c-d">' + sig(d * 500, 3) + ' מיליוולט</span>. עוד ביט אחד מכפיל את מספר הרמות ומחלק את השגיאה בשניים, אבל לא מאפס אותה.');
    });
  });

  /* =====================================================================================
     4. The four steps of the course book, and the data rate.
     ===================================================================================== */
  Campus.sim('t2-adc', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 0.9 : 0.5), WIN = 3, busy = false;    // ms
    var fs = api.slider({ label: 'קצב דגימה', min: 2000, max: 48000, step: 100, value: TEL[0], unit: 'בשנייה', digits: 0, format: function (v) { return fmt(v); }, onInput: name });
    var bits = api.slider({ label: 'ביטים לדגימה', min: 1, max: 16, step: 1, value: TEL[1], digits: 0, onInput: name });
    var ex = api.choice({ label: 'דוגמה', options: [{ value: 'tel', label: 'טלפון' }, { value: 'cd', label: 'תקליטור' }], value: 'tel',
      onChange: function (v) { if (busy || !v) return; var p = v === 'cd' ? CD : TEL; busy = true; fs.set(p[0]); bits.set(p[1]); busy = false; } });
    /* the button of the example whose numbers stand on the sliders, or none */
    function name() { if (busy || !ex) return; var v = [['tel', TEL], ['cd', CD]].filter(function (p) { return p[1][0] === fs.value && p[1][1] === bits.value; })[0]; busy = true; ex.set(v ? v[0] : null); busy = false; }
    var out = api.readout();
    api.note('קטע של 3 אלפיות שנייה מאות שדומה לדיבור: שלושה צלילים, עד 2,900 הרץ. בשורה התחתונה: הקוד הבינארי של הדגימות הראשונות, כפי שהוא נשמר.');
    api.onState(function (s) { if (s.fs != null) fs.set(s.fs); if (s.n != null) bits.set(s.n); });
    function lay() { var w = cv.w, h = cv.h; return { w: w, h: h, P: H.axes({ x0: 14, y0: N ? 50 : 26, x1: w - 14, y1: h - (N ? 84 : 72) }, [0, WIN], [-1.05, 1.05]) }; }
    var hand = api.grab(cv, [{ color: C.you, at: function () { var P = lay().P, t = 1000 / fs.value; return [P.X(t), P.Y(quant(speech(t / 1000), bits.value).v)]; },
      set: function (x) { var P = lay().P, t = K.clamp(P.vx(x), 1000 / 48000, 0.5); fs.set(H.step(1000 / t, 100, 2000, 48000)); } }], { hint: 'גררו את הדגימה השנייה' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), P = g.P, f = fs.value, n = bits.value, dt = 1000 / f, k, t, codes = [];
      ctx.clearRect(0, 0, g.w, g.h);
      H.frame(ctx, P, C, {});
      /* steps 1 and 2: the signal, and the time slots */
      var dense = (P.b.x1 - P.b.x0) / (WIN / dt) < 5;
      if (!dense) for (t = 0; t <= WIN; t += dt) K.line(ctx, P.X(t), P.b.y0, P.X(t), P.b.y1, C.line, 1, [2, 3]);
      H.curve(ctx, P, function (t) { return speech(t / 1000); }, 0, WIN, 500, C.a, 2);
      /* steps 3 and 4: the value at each slot, rounded to the nearest level */
      for (k = 0; (t = k * dt) <= WIN + 1e-9; k++) {
        var x = speech(t / 1000), q = quant(x, n);
        if (!dense) K.line(ctx, P.X(t), P.Y(x), P.X(t), P.Y(q.v), C.d, 1.5);
        K.dot(ctx, P.X(t), P.Y(q.v), dense ? 1.8 : 3.4, C.you);
        if (codes.length < (N ? 2 : 4)) codes.push(bin(q.k, n));
      }
      if (N) K.legend(ctx, [[C.a, 'האות'], [C.you, 'הדגימות, אחרי עיגול']], g.w - 6, 10, C);
      else H.legendRow(ctx, [[C.a, 'האות'], [C.you, 'הדגימות, אחרי עיגול']], g.w - 14, 12, C);       // one row: the plot starts right under it
      K.text(ctx, 'זמן: 3 אלפיות שנייה', P.b.x0 + 4, P.b.y1 + 14, C.muted, K.SMALL, 'left', true);
      K.text(ctx, codes.join(' ') + ' …', g.w / 2, P.b.y1 + (N ? 38 : 34), C.c, n > 10 && N ? K.NUMS : '500 16px "Handjet", monospace');
      hand.paint(ctx);
      var rate = f * n;
      out.set('<b>' + fmt(f) + '</b> דגימות בשנייה כפול <b>' + n + '</b> ביטים לדגימה: <b>' + H.bps(rate) + '</b>. דקה של אות כזה היא <b>' + sig(rate * 60 / 8 / 1000, 3) + ' קילובייט</b>.' +
        (f === CD[0] && n === CD[1] ? ' בתקליטור שני ערוצים, ימין ושמאל, ולכן הקצב כפול: 1,411 קילוביט בשנייה.' : '') +
        (f < 2 * 2900 ? ' <span class="c-d">שימו לב:</span> הקצב נמוך מפעמיים 2,900 הרץ, והצליל הגבוה שבאות יתקפל.' : ''));
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-sample', function (host, api) {
    var cv = api.canvas(0.5);
    var fs = api.slider({ label: 'קצב', min: 600, max: 6000, step: 100, value: 1300, unit: 'kHz', format: function (v) { return (v / 1000).toFixed(1); } });   // a short unit: the glossary card is narrow
    var sc = sampleScene(api, cv, function () { return fs.value; }, function () { return 'smooth'; }, { win: 4, bottom: 12 });
    api.onDraw(function () { sc.draw(); });
  });
  Campus.gloss('g-quant', function (host, api) {
    var cv = api.canvas(0.5);
    var bits = api.slider({ label: 'ביטים', min: 1, max: 6, step: 1, value: 2, digits: 0 });
    var sc = quantScene(api, cv, function () { return bits.value; }, { err: false, x0: 12 });
    api.onDraw(function () { sc.draw(); });
  });
})();
