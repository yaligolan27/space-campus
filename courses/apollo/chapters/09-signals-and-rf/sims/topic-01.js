/* Chapter 9, topic 1: charge, field, voltage and current, and a voltage that changes in time. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH09, TAU = 2 * Math.PI, sig = H.sig;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var Q_BALL = 1e-6;            // C, charge on each ball in t1-coulomb (one microcoulomb) [f1, f3]
  var Q_SRC = 1e-9;             // C, source charges in t1-field (one nanocoulomb)
  var Q_TEST = 1e-9;            // C, the test charge in t1-field

  /* Coulomb force (N) between two charges q1, q2 (C) at distance r (m). [f1] */
  function coulomb(q1, q2, r) { return H.KC * q1 * q2 / (r * r); }
  /* Field (N/C) at (x, y) in cm from a list of point charges {q, x, y}: returns [Ex, Ey] per source and the sum. */
  function field(src, x, y) {
    var parts = src.map(function (s) {
      var dx = (x - s.x) / 100, dy = (y - s.y) / 100, r2 = dx * dx + dy * dy, r = Math.sqrt(r2), e = H.KC * s.q / r2;
      return r < 1e-4 ? [0, 0] : [e * dx / r, e * dy / r];
    });
    var sx = 0, sy = 0; parts.forEach(function (p) { sx += p[0]; sy += p[1]; });
    return { parts: parts, sum: [sx, sy] };
  }

  /* =====================================================================================
     1. Coulomb's law: two charged balls, and the force against distance.
     ===================================================================================== */
  Campus.sim('t1-coulomb', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.0 : 0.56);
    var R_MIN = 6, R_MAX = 40, F_TOP = 2.5;                                 // cm, cm, N (top of the graph)
    var dist = api.slider({ label: 'מרחק', min: R_MIN, max: R_MAX, step: 0.5, value: 10, unit: 'ס"מ', format: function (v) { return sig(v, 3); } });
    var sign = api.choice({ label: 'המטען השני', options: [{ value: 1, label: 'חיובי' }, { value: -1, label: 'שלילי' }], value: 1 });
    var out = api.readout();
    api.note('שני מטענים נקודתיים, של מיקרו-קולון אחד (מיליונית קולון) כל אחד, באוויר. החצים מראים את כיוון הכוח על כל כדור; הגרף מראה את גודלו.');
    api.onState(function (s) { if (s.r != null) dist.set(s.r); if (s.sign != null) sign.set(s.sign); });
    function F(rcm) { return coulomb(Q_BALL, Q_BALL, rcm / 100); }
    function lay() {
      var w = cv.w, h = cv.h, sh = h * (N ? 0.34 : 0.38), m = N ? 46 : 74;
      var P = H.axes({ x0: N ? 40 : 52, y0: sh + 26, x1: w - 14, y1: h - 30 }, [0, R_MAX], [0, F_TOP]);
      return { w: w, h: h, yc: sh * 0.55, x1: m, ppc: (w - 2 * m) / R_MAX, m: m, P: P, sh: sh };
    }
    var hand = api.grab(cv, [
      { color: C.you, at: function () { var g = lay(); return [g.x1 + dist.value * g.ppc, g.yc]; },
        set: function (x) { var g = lay(); dist.set(H.step((x - g.x1) / g.ppc, 0.5, R_MIN, R_MAX)); } },
      { color: C.you, at: function () { var g = lay(); return [g.P.X(dist.value), g.P.Y(Math.min(F(dist.value), F_TOP))]; },
        set: function (x, y) { var g = lay(); dist.set(H.step(api.nearest(function (r) { return [g.P.X(r), g.P.Y(Math.min(F(r), F_TOP))]; }, R_MIN, R_MAX, 144, x, y), 0.5, R_MIN, R_MAX)); } }
    ], { hint: 'גררו את הכדור השני' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), w = g.w, P = g.P, r = dist.value, f = F(r), s = sign.value, k;
      var xa = g.x1, xb = g.x1 + r * g.ppc, yc = g.yc, len = 8 + (g.m - 14) * Math.min(1, f / F_TOP);
      ctx.clearRect(0, 0, w, g.h);
      /* the scene: two balls on a ruler */
      var ry = yc + 30;
      K.line(ctx, xa, ry, g.x1 + R_MAX * g.ppc, ry, C.line, 1.5);
      for (k = 0; k <= R_MAX; k += 5) K.line(ctx, xa + k * g.ppc, ry - (k % 10 ? 3 : 6), xa + k * g.ppc, ry + (k % 10 ? 3 : 6), C.muted, 1);
      for (k = 0; k <= R_MAX; k += N ? 20 : 10) K.text(ctx, String(k), xa + k * g.ppc, ry + 15, C.muted, K.NUMS);
      K.line(ctx, xa, yc, xb, yc, C.muted + '66', 1, [3, 4]);
      K.tag(ctx, 'מרחק: ' + sig(r, 3) + ' ס"מ', (xa + xb) / 2, yc + (N ? -38 : -40), C.text, K.SMALL, 'center', true);
      /* forces: repulsion points away, attraction toward; ball 1's arrow above the line, ball 2's below so they never overlap */
      var d1 = s > 0 ? -1 : 1, d2 = -d1;
      K.arrow(ctx, xa, yc - 19, xa + d1 * len, yc - 19, C.d, 3);
      K.arrow(ctx, xb, yc + 19, xb + d2 * len, yc + 19, C.d, 3);
      H.charge(ctx, xa, yc, 11, 1, C); H.charge(ctx, xb, yc, 11, s, C);
      /* the graph */
      H.frame(ctx, P, C, { xt: [10, 20, 30], yt: [0.5, 1, 1.5, 2] });
      H.ticks(ctx, P, C, [0, 10, 20, 30, 40], null, [0, 1, 2], null);
      K.text(ctx, 'כוח (ניוטון)', P.b.x0 + 6, P.b.y0 + 12, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'מרחק (ס"מ)', P.b.x0 + 4, P.b.y1 + 24, C.muted, K.SMALL, 'left', true);
      H.curve(ctx, P, F, R_MIN, R_MAX, 160, C.d, 2.5);
      var px = P.X(r), py = P.Y(Math.min(f, F_TOP));
      K.line(ctx, px, py, px, P.b.y1, C.you + '88', 1, [3, 3]);
      if (2 * r <= R_MAX) {
        var qx = P.X(2 * r), qy = P.Y(f / 4), hy = P.Y(Math.min(f / 2, F_TOP));
        K.line(ctx, qx, hy, qx, P.b.y1, C.muted + '88', 1, [3, 3]);
        K.ring(ctx, qx, hy, 5, C.muted, 1.5, [2, 2]);
        if (qx + 44 < w) K.text(ctx, 'חצי?', qx + 10, hy, C.muted, K.SMALL, 'left', true); else K.text(ctx, 'חצי?', Math.min(qx, w - 20), hy - 16, C.muted, K.SMALL, 'center', true);
        K.dot(ctx, qx, qy, 5, C.c);
        K.tag(ctx, 'רבע', qx - 10, qy, C.c, K.SMALL, 'right', true);
      }
      K.dot(ctx, px, py, 6, C.you);
      hand.paint(ctx);
      out.set('מרחק <b>' + sig(r, 3) + ' ס"מ</b>: כוח של <b>' + sig(f, 3) + ' ניוטון</b>, בערך המשקל של <b>' + sig(f / H.G0 * 1000, 2) + ' גרם</b>. ' +
        (s > 0 ? 'שני מטענים חיוביים <b>דוחים</b> זה את זה.' : 'מטען חיובי ומטען שלילי <b>מושכים</b> זה את זה.') +
        (2 * r <= R_MAX ? ' במרחק כפול, ' + sig(2 * r, 3) + ' ס"מ, הכוח <span class="c-c">' + sig(f / 4, 3) + ' ניוטון</span>: רבע, לא חצי.' : ''));
    });
  });

  /* =====================================================================================
     2. The electric field: each charge adds an arrow, and the arrows add up.
     ===================================================================================== */
  var FIELD_SETS = {
    one: { src: [[1, 0, 0]], test: [7, 4] },
    dipole: { src: [[1, -6, 0], [-1, 6, 0]], test: [0, 5] },
    two: { src: [[1, -6, 0], [1, 6, 0]], test: [0, 5] }
  };
  function fieldScene(api, cv, o) {
    var C = api.colors, st = { src: [], test: [0, 5], mode: o.mode || 'dipole' };
    function load(m) { var d = FIELD_SETS[m]; st.mode = m; st.src = d.src.map(function (a) { return { q: a[0] * Q_SRC, x: a[1], y: a[2] }; }); st.test = d.test.slice(); }
    load(st.mode);
    function view() { var w = cv.w, h = cv.h, ppc = Math.min(w / 30, h / 16); return { w: w, h: h, ppc: ppc, cx: w / 2, cy: h / 2 + (o.top || 0) / 2 }; }
    function toPx(x, y) { var v = view(); return [v.cx + x * v.ppc, v.cy - y * v.ppc]; }
    function toW(px, py) { var v = view(); return [K.clamp((px - v.cx) / v.ppc, -v.w / 2 / v.ppc + 0.6, v.w / 2 / v.ppc - 0.6), K.clamp((v.cy - py) / v.ppc, -(v.h - v.cy) / v.ppc + 0.6, (v.cy - (o.top || 0)) / v.ppc - 0.6)]; }
    var list = [{ color: C.you, at: function () { return toPx(st.test[0], st.test[1]); }, set: function (x, y) { st.test = toW(x, y); if (o.change) o.change(); } }];
    [0, 1].forEach(function (i) {
      list.push({ r: 16, off: function () { return !st.src[i]; }, at: function () { var s = st.src[i]; return s ? toPx(s.x, s.y) : null; },
        set: function (x, y) { var p = toW(x, y); st.src[i].x = p[0]; st.src[i].y = p[1]; if (o.change) o.change(); } });
    });
    st.hand = api.grab(cv, list, { hint: o.hint || 'גררו את המטען הבוחן' });
    st.load = load;
    st.draw = function () {
      var ctx = cv.ctx, v = view(), w = v.w, h = v.h, step = Math.max(30, Math.min(44, w / 14)), key = o.key ? o.key() : [w, 0], gx, gy;
      ctx.clearRect(0, 0, w, h);
      /* a light grid of field directions; brighter where the field is stronger. The corner of the legend stays free: key is its left edge and its foot */
      for (gx = step / 2; gx < w; gx += step) for (gy = (o.top || 0) + step / 2; gy < h; gy += step) {
        var p = toW(gx, gy), near = st.src.some(function (s) { return Math.hypot(p[0] - s.x, p[1] - s.y) < 1.6; });
        if (near || gx + 8 > key[0] && gy - 8 < key[1]) continue;
        var e = field(st.src, p[0], p[1]).sum, m = Math.hypot(e[0], e[1]); if (m < 1e-9) continue;
        var a = K.clamp((Math.log(m) / Math.LN10 - 1.6) / 2.2, 0.12, 0.9), L = 7;
        K.arrow(ctx, gx - e[0] / m * L, gy + e[1] / m * L, gx + e[0] / m * L, gy - e[1] / m * L, C.muted + Math.round(a * 255).toString(16).padStart(2, '0'), 1.5);
      }
      st.src.forEach(function (s, i) { var q = toPx(s.x, s.y); K.ring(ctx, q[0], q[1], 17, i ? C.e : C.c, 1.5); H.charge(ctx, q[0], q[1], 12, s.q > 0 ? 1 : -1, C); });
      /* the test charge: one arrow per source, then the sum */
      var t = toPx(st.test[0], st.test[1]), F = field(st.src, st.test[0], st.test[1]);
      var close = st.src.some(function (s) { return Math.hypot(st.test[0] - s.x, st.test[1] - s.y) < 1.2; });
      if (!close) {
        var S = 55 / (H.KC * Q_SRC / 0.0036), arrows = F.parts.concat([F.sum]), mx = 0;
        arrows.forEach(function (e) { mx = Math.max(mx, Math.hypot(e[0], e[1]) * S); });
        if (mx > Math.min(110, w * 0.28)) S *= Math.min(110, w * 0.28) / mx;
        var tip = [t[0], t[1]];
        if (F.parts.length > 1) {
          F.parts.forEach(function (e, i) { K.arrow(ctx, t[0], t[1], t[0] + e[0] * S, t[1] - e[1] * S, i ? C.e : C.c, 2.5); });
          var e0 = F.parts[0], e1 = F.parts[1]; tip = [t[0] + e0[0] * S, t[1] - e0[1] * S];
          K.line(ctx, tip[0], tip[1], tip[0] + e1[0] * S, tip[1] - e1[1] * S, C.e + 'aa', 1.5, [4, 4]);
        }
        K.arrow(ctx, t[0], t[1], t[0] + F.sum[0] * S, t[1] - F.sum[1] * S, C.you, 3.5);
      }
      H.charge(ctx, t[0], t[1], 7, 1, C); K.ring(ctx, t[0], t[1], 9, C.you, 2);
      st.hand.paint(ctx);
      return Math.hypot(F.sum[0], F.sum[1]);
    };
    return st;
  }
  Campus.sim('t1-field', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 0.95 : 0.56), sc;
    var mode = api.choice({ label: 'מטענים', options: [{ value: 'one', label: 'מטען אחד' }, { value: 'dipole', label: 'חיובי ושלילי' }, { value: 'two', label: 'שני חיוביים' }], value: 'dipole',
      onChange: function (m) { if (sc) sc.load(m); } });
    var out = api.readout();
    api.note('מטעני המקור: ננו-קולון אחד (מיליארדית קולון) כל אחד. החצים הקטנים ברקע מראים רק כיוון; הבהירות שלהם גדלה עם עוצמת השדה. בכל נקודה החצים מתחברים כמו אצל המטען הבוחן.');
    function rows() { var many = sc.src.length > 1; return (many ? [[C.c, 'מהמטען הראשון'], [C.e, 'מהמטען השני']] : []).concat([[C.you, many ? 'השדה: הסכום' : 'השדה']]); }
    sc = fieldScene(api, cv, { mode: 'dipole', key: function () { var ctx = cv.ctx, q = rows(), wide = 0; ctx.save(); ctx.font = K.SMALL; q.forEach(function (r) { wide = Math.max(wide, ctx.measureText(r[1]).width); }); ctx.restore(); return [cv.w - 28 - wide, 3 + 19 * q.length]; } });
    api.onState(function (s) { if (s.mode) mode.set(s.mode); });
    api.onDraw(function () {
      var E = sc.draw(), many = sc.src.length > 1;
      K.legend(cv.ctx, rows(), cv.w - 6, 12, C);
      out.set('השדה במקום של <span class="c-you">המטען הבוחן</span>: <b>' + sig(E, 3) + ' ניוטון לקולון</b>. על מטען בוחן של ננו-קולון יפעל כוח של <b>' + sig(E * Q_TEST * 1e6, 3) + ' מיקרו-ניוטון</b>, בכיוון של החץ הצהוב.' +
        (many ? ' כל מטען תורם חץ משלו, <span class="c-c">ירוק</span> ו<span class="c-e">סגול</span>, והשדה הוא הסכום שלהם.' : ''));
    });
  });

  /* =====================================================================================
     3. Ohm's law: a battery, a resistor, and the operating point on the I-V graph.
     ===================================================================================== */
  Campus.sim('t1-ohm', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.12 : 0.5), phase = 0;
    var V_MAX = 12, I_MAX = 120;                                             // V, mA (graph range)
    var volt = api.slider({ label: 'מתח', min: 0, max: V_MAX, step: 0.5, value: 9, unit: 'וולט', format: function (v) { return sig(v, 3); } });
    var res = api.slider({ label: 'התנגדות', min: 100, max: 2000, step: 10, value: 450, unit: 'אום', digits: 0, format: function (v) { return H.fmt(v); } });
    var out = api.readout();
    api.note('הנקודות מסמנות את זרימת המטען, ומהירותן יחסית לזרם. בכבל אמיתי נעים אלקטרונים, שליליים, בכיוון ההפוך, ובפחות ממילימטר בשנייה.');
    api.onState(function (s) { if (s.V != null) volt.set(s.V); if (s.R != null) res.set(s.R); });
    function I() { return volt.value / res.value * 1000; }                  // mA
    function lay() {
      var w = cv.w, h = cv.h, cb, P;
      if (N) { cb = { x0: 30, y0: 30, x1: w - 30, y1: h * 0.42 }; P = H.axes({ x0: 46, y0: h * 0.42 + 40, x1: w - 14, y1: h - 30 }, [0, V_MAX], [0, I_MAX]); }
      else { cb = { x0: 36, y0: 30, x1: w * 0.44, y1: h - 40 }; P = H.axes({ x0: w * 0.54, y0: 22, x1: w - 16, y1: h - 34 }, [0, V_MAX], [0, I_MAX]); }
      return { w: w, h: h, cb: cb, P: P };
    }
    function lineEnd(P) { var R = res.value, iEnd = V_MAX / R * 1000; return iEnd <= I_MAX ? [V_MAX, iEnd] : [I_MAX * R / 1000, I_MAX]; }
    var hand = api.grab(cv, [
      { color: C.you, at: function () { var P = lay().P; return [P.X(volt.value), P.Y(Math.min(I(), I_MAX))]; },
        set: function (x) { var P = lay().P; volt.set(H.step(P.vx(x), 0.5, 0, V_MAX)); } },
      { color: C.c, r: 16, at: function () { var P = lay().P, e = lineEnd(P); return [P.X(e[0]), P.Y(e[1])]; },
        set: function (x, y) { var P = lay().P, v = K.clamp(P.vx(x), 0.5, V_MAX), i = K.clamp(P.vy(y), 1, I_MAX); res.set(H.step(v / i * 1000, 10, 100, 2000)); } }
    ], { hint: 'גררו את הנקודה על הגרף' });
    /* the loop of wire, clockwise from the battery's + terminal: a point at distance s along it */
    function loopPt(cb, s) {
      var W = cb.x1 - cb.x0, Hh = cb.y1 - cb.y0, Pm = 2 * (W + Hh); s = ((s % Pm) + Pm) % Pm;
      if (s < W) return [cb.x0 + s, cb.y0]; s -= W;
      if (s < Hh) return [cb.x1, cb.y0 + s]; s -= Hh;
      if (s < W) return [cb.x1 - s, cb.y1]; s -= W;
      return [cb.x0, cb.y1 - s];
    }
    function draw() {
      var ctx = cv.ctx, g = lay(), cb = g.cb, P = g.P, w = g.w, i = I(), k;
      var midY = (cb.y0 + cb.y1) / 2, rh = Math.min(70, (cb.y1 - cb.y0) * 0.5);
      ctx.clearRect(0, 0, w, g.h);
      /* wires */
      ctx.save(); ctx.strokeStyle = C.muted; ctx.lineWidth = 2.5; ctx.strokeRect(cb.x0, cb.y0, cb.x1 - cb.x0, cb.y1 - cb.y0); ctx.restore();
      /* battery on the left side: gap in the wire, long plate (+) above the short plate (-) */
      ctx.save(); ctx.fillStyle = C.bg || '#060a19'; ctx.fillRect(cb.x0 - 16, midY - 12, 32, 24); ctx.restore();
      K.line(ctx, cb.x0 - 15, midY - 6, cb.x0 + 15, midY - 6, C.b, 3); K.line(ctx, cb.x0 - 8, midY + 6, cb.x0 + 8, midY + 6, C.b, 5);
      K.text(ctx, '+', cb.x0 + 24, midY - 12, C.b, K.LABEL); K.text(ctx, '−', cb.x0 + 24, midY + 14, C.b, K.LABEL);
      K.tag(ctx, sig(volt.value, 3) + ' וולט', cb.x0 + 26, midY + (N ? 38 : 42), C.b, K.SMALL, 'left', true);
      /* resistor on the right side: a zigzag */
      ctx.save(); ctx.fillStyle = C.bg || '#060a19'; ctx.fillRect(cb.x1 - 12, midY - rh / 2, 24, rh); ctx.strokeStyle = C.c; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.beginPath();
      ctx.moveTo(cb.x1, midY - rh / 2); for (k = 1; k < 8; k++) ctx.lineTo(cb.x1 + (k % 2 ? 10 : -10), midY - rh / 2 + rh * k / 8); ctx.lineTo(cb.x1, midY + rh / 2); ctx.stroke(); ctx.restore();
      K.tag(ctx, H.fmt(res.value) + ' אום', cb.x1 - 18, midY, C.c, K.SMALL, 'right', true);
      /* moving charges: spacing 22 px, speed proportional to the current */
      var W = cb.x1 - cb.x0, Hh = cb.y1 - cb.y0, Pm = 2 * (W + Hh), n = Math.floor(Pm / 22);
      for (k = 0; k < n; k++) { var p = loopPt(cb, k * Pm / n + phase); K.dot(ctx, p[0], p[1], 3.2, C.you); }
      /* two current labels: before and after the resistor */
      K.tag(ctx, 'I = ' + sig(i, 3) + ' mA', (cb.x0 + cb.x1) / 2, cb.y0 - 14, C.you, K.SMALL, 'center');
      K.tag(ctx, 'I = ' + sig(i, 3) + ' mA', (cb.x0 + cb.x1) / 2, cb.y1 + 16, C.you, K.SMALL, 'center');
      /* the graph */
      H.frame(ctx, P, C, { xt: [3, 6, 9], yt: [30, 60, 90] });
      H.ticks(ctx, P, C, [0, 3, 6, 9, 12], null, [0, 30, 60, 90, 120], null);
      K.text(ctx, 'זרם (מיליאמפר)', P.b.x0 + 6, P.b.y0 + 12, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'מתח (וולט)', P.b.x0 + 4, P.b.y1 + 24, C.muted, K.SMALL, 'left', true);
      var e = lineEnd(P);
      K.line(ctx, P.X(0), P.Y(0), P.X(e[0]), P.Y(e[1]), C.c, 2.5);
      var px = P.X(volt.value), py = P.Y(Math.min(i, I_MAX));
      K.line(ctx, px, py, px, P.b.y1, C.you + '88', 1, [3, 3]); K.line(ctx, P.b.x0, py, px, py, C.you + '88', 1, [3, 3]);
      K.dot(ctx, px, py, 6, C.you);
      hand.paint(ctx);
    }
    api.onDraw(function () {
      draw();
      var i = I(), pw = volt.value * i;                                      // mW
      out.set('מתח <b>' + sig(volt.value, 3) + ' וולט</b> והתנגדות <b>' + H.fmt(res.value) + ' אום</b>: זרם של <b>' + sig(i, 3) + ' מיליאמפר</b>, אותו זרם לפני הנגד ואחריו. ' +
        'ההספק בנגד: <b>' + (pw < 1000 ? sig(pw, 3) + ' מיליוואט' : sig(pw / 1000, 3) + ' וואט') + '</b>, שהופכים לחום. השיפוע של <span class="c-c">הקו</span> הוא 1 חלקי ההתנגדות.');
    });
    api.loop(function (dt) { phase += dt * I() * 1.2; draw(); });
  });

  /* =====================================================================================
     4. A signal: a voltage that changes in time. Amplitude, frequency, phase.
     ===================================================================================== */
  Campus.sim('t1-scope', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 0.82 : 0.46);
    var T_WIN = 8, Y_TOP = 2.3;                                              // ms shown, V
    var amp = api.slider({ label: 'אמפליטודה', min: 0.1, max: 2, step: 0.1, value: 1, unit: 'וולט', digits: 1 });
    var freq = api.slider({ label: 'תדירות', min: 250, max: 1500, step: 10, value: 440, unit: 'הרץ', digits: 0, format: function (v) { return H.fmt(v); } });
    var ph = api.slider({ label: 'פאזה', min: 0, max: 345, step: 15, value: 0, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('על המסך 8 אלפיות שנייה של אות. הקו המקווקו: אותו אות בפאזה אפס, להשוואה.');
    api.onState(function (s) { if (s.A != null) amp.set(s.A); if (s.f != null) freq.set(s.f); if (s.ph != null) ph.set(s.ph); });
    function lay() { var w = cv.w, h = cv.h; return { w: w, h: h, P: H.axes({ x0: N ? 36 : 44, y0: 30, x1: w - 14, y1: h - 34 }, [0, T_WIN], [-Y_TOP, Y_TOP]) }; }
    function frac() { return (((90 - ph.value) / 360) % 1 + 1) % 1; }                    // first peak, in periods after t = 0
    function peak1() { return frac() / freq.value * 1000; }                               // ms
    var hand = api.grab(cv, [
      { color: C.you, at: function () { var P = lay().P; return [P.X(peak1()), P.Y(amp.value)]; },
        set: function (x, y) { var P = lay().P, t = K.clamp(P.vx(x), 0, T_WIN); amp.set(H.step(P.vy(y), 0.1, 0.1, 2));
          var deg = 90 - 360 * freq.value * t / 1000; ph.set(H.step(((deg % 360) + 360) % 360, 15, 0, 345) % 360); } },
      { color: C.c, at: function () { var P = lay().P; return [P.X(peak1() + 1000 / freq.value), P.Y(amp.value)]; },
        set: function (x) { var P = lay().P, t = K.clamp(P.vx(x), 0.3, T_WIN); freq.set(H.step((frac() + 1) / t * 1000, 10, 250, 1500)); } }
    ], { hint: 'גררו את הפסגה' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), P = g.P, A = amp.value, f = freq.value, phi = ph.value * Math.PI / 180, T = 1000 / f, t1 = peak1();
      ctx.clearRect(0, 0, g.w, g.h);
      H.frame(ctx, P, C, { xt: [2, 4, 6], yt: [-2, -1, 1, 2] });
      H.ticks(ctx, P, C, [0, 2, 4, 6, 8], null, [-2, 0, 2], null);
      K.text(ctx, 'מתח (וולט)', P.b.x0 + 6, P.b.y0 - 14, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'זמן (אלפיות שנייה)', P.b.x0 + 4, P.b.y1 + 24, C.muted, K.SMALL, 'left', true);
      if (ph.value) H.curve(ctx, P, function (t) { return A * Math.sin(TAU * f * t / 1000); }, 0, T_WIN, 600, C.muted + 'aa', 1.5, [5, 4]);
      H.curve(ctx, P, function (t) { return A * Math.sin(TAU * f * t / 1000 + phi); }, 0, T_WIN, 800, C.a, 2.5);
      /* amplitude bracket at the first peak, period bracket between two peaks */
      var x1 = P.X(t1), x2 = P.X(t1 + T), yA = P.Y(A), y0 = P.Y(0);
      K.line(ctx, x1, y0, x1, yA, C.you, 2);
      K.tag(ctx, 'אמפליטודה', x1 + 6, (y0 + yA) / 2, C.you, K.SMALL, 'left', true);
      if (t1 + T <= T_WIN) {
        var yb = Math.max(P.b.y0 + 10, yA - 14);
        K.arrow(ctx, (x1 + x2) / 2, yb, x2 - 2, yb, C.c, 1.8); K.arrow(ctx, (x1 + x2) / 2, yb, x1 + 2, yb, C.c, 1.8);
        K.line(ctx, x2, yA, x2, y0, C.c + '88', 1, [3, 3]);
        var name = 'מחזור: ' + sig(T, 3) + ' אלפיות'; ctx.font = K.SMALL; var half = ctx.measureText(name).width / 2 + 7;
        K.tag(ctx, name, K.clamp((x1 + x2) / 2, P.b.x0 + half, P.b.x1 - half), yb - 14 < P.b.y0 ? yb + 16 : yb - 14, C.c, K.SMALL, 'center', true);
      }
      hand.paint(ctx);
      out.set('אמפליטודה <b>' + sig(A, 2) + ' וולט</b>. תדירות <b>' + H.fmt(f) + ' הרץ</b>: ' + H.fmt(f) + ' מחזורים בשנייה, וכל מחזור נמשך <span class="c-c">' + sig(T, 3) + ' אלפיות שנייה</span>. ' +
        'פאזה <b>' + ph.value + '°</b>' + (ph.value ? ': הגל מוזז ב-' + sig(ph.value / 360 * T, 3) + ' אלפיות שנייה לעומת הקו המקווקו.' : '.'));
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-coulomb', function (host, api) {
    var C = api.colors, cv = api.canvas(0.42);
    var dist = api.slider({ label: 'מרחק', min: 5, max: 30, step: 1, value: 10, unit: 'ס"מ', digits: 0 });
    var hand = api.grab(cv, [{ color: C.you, at: function () { return [40 + dist.value * (cv.w - 80) / 30, cv.h * 0.5]; },
      set: function (x) { dist.set(H.step((x - 40) / ((cv.w - 80) / 30), 1, 5, 30)); } }], { hint: 'גררו את הכדור' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, ppc = (w - 80) / 30, xa = 40, xb = 40 + dist.value * ppc, y = h * 0.5, f = coulomb(Q_BALL, Q_BALL, dist.value / 100), L = 6 + 34 * Math.min(1, f / 3.6);
      ctx.clearRect(0, 0, w, h);
      K.arrow(ctx, xa, y - 18, xa - L, y - 18, C.d, 3); K.arrow(ctx, xb, y + 18, xb + L, y + 18, C.d, 3);
      H.charge(ctx, xa, y, 10, 1, C); H.charge(ctx, xb, y, 10, 1, C);
      K.text(ctx, 'F = ' + sig(f, 2) + ' N', w / 2, 14, C.d, K.NUMS);
      hand.paint(ctx);
    });
  });
  Campus.gloss('g-field', function (host, api) {
    var cv = api.canvas(0.62), sc = fieldScene(api, cv, { mode: 'dipole', hint: 'גררו את המטען הבוחן' });
    api.onDraw(function () { sc.draw(); });
  });
  Campus.gloss('g-ohm', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6);
    var volt = api.slider({ label: 'מתח', min: 0, max: 12, step: 0.5, value: 6, unit: 'וולט', digits: 1 });
    var RS = [[200, C.d], [450, C.c], [1000, C.a]];
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, P = H.axes({ x0: 42, y0: 14, x1: w - 12, y1: h - 30 }, [0, 12], [0, 60]);
      ctx.clearRect(0, 0, w, h);
      H.frame(ctx, P, C, { xt: [3, 6, 9], yt: [20, 40] }); H.ticks(ctx, P, C, [0, 6, 12], null, [0, 20, 40, 60], null);
      K.text(ctx, 'וולט', P.b.x0 + 4, h - 8, C.muted, K.SMALL, 'left', true);
      RS.forEach(function (r, k) {
        H.curve(ctx, P, function (v) { return v / r[0] * 1000; }, 0, 12, 2, r[1], 2.2);
        var i = volt.value / r[0] * 1000; if (i <= 60) K.dot(ctx, P.X(volt.value), P.Y(i), 5, r[1]);
        K.text(ctx, r[0] + ' Ω', P.b.x0 + 6, P.b.y0 + 28 + k * 15, r[1], K.NUMS, 'left');      /* the corner that no line reaches */
      });
      K.text(ctx, 'מיליאמפר', P.b.x0 + 6, P.b.y0 + 12, C.muted, K.SMALL, 'left', true);
    });
  });
  Campus.gloss('g-sine', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5);
    var ph = api.slider({ label: 'פאזה', min: 0, max: 345, step: 15, value: 0, unit: '°', digits: 0 });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, P = H.axes({ x0: 12, y0: 18, x1: w - 12, y1: h - 14 }, [0, 2.5], [-1.3, 1.3]), phi = ph.value * Math.PI / 180;
      ctx.clearRect(0, 0, w, h);
      H.frame(ctx, P, C, {});
      if (ph.value) H.curve(ctx, P, function (t) { return Math.sin(TAU * t); }, 0, 2.5, 200, C.muted + 'aa', 1.5, [5, 4]);
      H.curve(ctx, P, function (t) { return Math.sin(TAU * t + phi); }, 0, 2.5, 300, C.a, 2.5);
      var t1 = (((0.25 - ph.value / 360) % 1) + 1) % 1, x1 = P.X(t1), x2 = P.X(t1 + 1), yA = P.Y(1), y0 = P.Y(0);
      K.line(ctx, x1, y0, x1, yA, C.you, 2); K.text(ctx, 'A', x1 + 8.5, y0 - 9, C.you, K.SYM.replace(/\d+px/, '15px'));
      K.arrow(ctx, (x1 + x2) / 2, yA - 6, x2, yA - 6, C.c, 1.6); K.arrow(ctx, (x1 + x2) / 2, yA - 6, x1, yA - 6, C.c, 1.6);
      K.text(ctx, 'T = 1/f', (x1 + x2) / 2, P.b.y0 - 6, C.c, K.NUMS);
    });
  });
})();
