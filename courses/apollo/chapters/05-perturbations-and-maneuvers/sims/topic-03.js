/* Chapter 5, topic 3: atmospheric drag and orbital decay. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH05, fmt = K.fmt, D2R = K.D2R, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var RHO_SEA = 1.225;          // kg/m^3, air density at sea level (standard atmosphere)
  var B_TYP = 100;              // kg/m^2, ballistic coefficient m / (Cd A) of the typical satellite in this topic
  var HP_DECAY = 250;           // km, starting perigee of the orbit in t3-decay
  var BS = { light: [50, 'לוויין קל ורחב'], typ: [100, 'לוויין טיפוסי'], heavy: [200, 'לוויין כבד וצפוף'] };
  var FS = { low: H.F_LOW, mid: H.F_MID, high: H.F_HIGH };
  var DAY = 86400, YEAR = 365.25 * DAY;

  function big(x) {
    if (x < 1e4) return fmt(x < 100 ? Math.round(x * 10) / 10 : Math.round(x / 10) * 10, x < 10 ? 1 : 0);
    if (x < 1e6) return fmt(Math.round(x / 1000)) + ' אלף';
    if (x < 1e9) return fmt(x / 1e6, x < 1e7 ? 1 : 0) + ' מיליון';
    return fmt(x / 1e9, x < 1e10 ? 1 : 0) + ' מיליארד';
  }
  function pow10(e) { var sup = '⁰¹²³⁴⁵⁶⁷⁸⁹', t = String(Math.abs(e)), s = '', k; for (k = 0; k < t.length; k++) s += sup[+t[k]]; return '10' + (e < 0 ? '⁻' : '') + s; }
  function actWord(f) { return f < 90 ? 'שקטה' : f < 180 ? 'בינונית' : 'סוערת'; }
  function halving(h, f) { return 10 * Math.LN2 / Math.log(H.rho(h - 5, f) / H.rho(h + 5, f)); }     // km over which the density halves

  /* =====================================================================================
     1. How much air is left: density against altitude, for the chosen solar activity.
     ===================================================================================== */
  Campus.sim('t3-density', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.92 : 0.54);
    var alt = api.slider({ label: 'גובה', min: 150, max: 900, step: 10, value: 400, unit: 'ק"מ', digits: 0 });
    var act = api.slider({ label: 'פעילות השמש', min: 65, max: 250, step: 5, value: 140, digits: 0 });
    var out = api.readout();
    api.note('ערכי ייחוס של תקן החלל האירופי (מודל JB-2006), ממוצע על פני כדור הארץ כולו. מדד הפעילות הוא F10.7, עוצמת קרינת הרדיו של השמש: 65 בשמש שקטה, 140 בפעילות בינונית, 250 בשיא חזק. הציר האנכי לוגריתמי: כל שנתה היא פי 10.');
    api.onState(function (s) { if (s.h != null) alt.set(s.h); if (s.f != null) act.set(s.f); });
    function box() { return { x0: 54, y0: cv.w < 480 ? 58 : 14, x1: cv.w - 14, y1: cv.h - 40, xmin: 150, xmax: 900, ymin: 1e-15, ymax: 1e-8, ylog: true }; }
    /* Two handles: the gold point slides along the curve (altitude), and a point on the orange curve, where the blue band is wide,
       moves the curve up or down inside the band (solar activity: the value whose density at that altitude lands under the pointer). */
    var hc = 750;
    function curveAlt() { return alt.value <= 550 ? 750 : 300; }
    var hand = api.grab(cv, [
      { at: function () { var P = H.plot(box()); return [P.X(alt.value), P.Y(H.rho(alt.value, act.value))]; },
        set: function (x) { alt.set(H.step(H.plot(box()).XI(x), 10, 150, 900)); } },
      { color: C.b, at: function () { var P = H.plot(box()); if (!hand || hand.held !== this) hc = curveAlt(); return [P.X(hc), P.Y(H.rho(hc, act.value))]; },
        set: function (x, y) {
          var r = Math.log(H.plot(box()).YI(y)), lo = H.F_LOW, hi = H.F_HIGH, k, m;
          if (r <= Math.log(H.rho(hc, lo))) hi = lo; else if (r >= Math.log(H.rho(hc, hi))) lo = hi;
          else for (k = 0; k < 30; k++) { m = (lo + hi) / 2; if (Math.log(H.rho(hc, m)) < r) lo = m; else hi = m; }
          act.set(H.step((lo + hi) / 2, 5, H.F_LOW, H.F_HIGH));
        } }
    ], { hint: 'גררו את הנקודה, או את העקומה למעלה ולמטה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, o = box(), P = H.plot(o), e, q, k, pts;
      ctx.clearRect(0, 0, w, h);
      H.frame(ctx, o, C);
      for (e = -15; e <= -8; e++) { K.line(ctx, o.x0, P.Y(Math.pow(10, e)), o.x1, P.Y(Math.pow(10, e)), 'rgba(255,255,255,0.07)', 1); if (!nar || e % 2) K.text(ctx, pow10(e), o.x0 - 6, P.Y(Math.pow(10, e)), C.muted, K.NUMS, 'right'); }
      for (q = 200; q <= 900; q += 100) { K.line(ctx, P.X(q), o.y1, P.X(q), o.y1 + 4, C.muted, 1); if (!nar || q % 200 === 0) K.text(ctx, String(q), P.X(q), o.y1 + 14, C.muted, K.NUMS); }
      K.text(ctx, 'גובה, ק"מ', (o.x0 + o.x1) / 2, o.y1 + 31, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'צפיפות האוויר, ק"ג למ"ק', o.x1 - 8, o.y0 + 13, C.muted, K.SMALL, 'right', true);
      ctx.save(); ctx.fillStyle = C.a + '26'; ctx.beginPath();
      for (k = 0; k <= 75; k++) { q = 150 + k * 10; ctx[k ? 'lineTo' : 'moveTo'](P.X(q), P.Y(H.rho(q, H.F_HIGH))); }
      for (k = 75; k >= 0; k--) { q = 150 + k * 10; ctx.lineTo(P.X(q), P.Y(H.rho(q, H.F_LOW))); }
      ctx.closePath(); ctx.fill(); ctx.restore();
      pts = []; for (k = 0; k <= 75; k++) { q = 150 + k * 10; pts.push([P.X(q), P.Y(H.rho(q, act.value))]); }
      H.curve(ctx, pts, C.b, 2.6);
      var rho = H.rho(alt.value, act.value), x = P.X(alt.value), y = P.Y(rho);
      K.line(ctx, x, o.y1, x, y, C.text + '66', 1, [2, 4]); K.line(ctx, o.x0, y, x, y, C.text + '66', 1, [2, 4]);
      K.dot(ctx, x, y, 6, C.you); K.ring(ctx, x, y, 6, C.text, 1.5);
      K.legend(ctx, [[C.b, 'הצפיפות בפעילות שבחרתם'], [C.a + '77', 'הטווח בין שמש שקטה לסוערת']], nar ? w - 10 : o.x1 - 10, nar ? 16 : o.y0 + 38, C);
      hand.paint(ctx);
      var lo = H.rho(alt.value, H.F_LOW), hi = H.rho(alt.value, H.F_HIGH);
      out.set('בגובה <b>' + fmt(alt.value) + ' ק"מ</b>, כשמדד הפעילות של השמש הוא <b>' + fmt(act.value) + '</b> (שמש ' + actWord(act.value) + '), צפיפות האוויר היא <b><span dir=\'ltr\'>' + H.sci(rho, 1) + '</span> ק"ג למ"ק</b>: דלילה פי <b>' + big(RHO_SEA / rho) + '</b> מהאוויר שאתם נושמים. בין שמש שקטה לשמש סוערת היא גדלה כאן פי <b>' + big(hi / lo) + '</b>. סביב הגובה הזה הצפיפות נחתכת בחצי בכל <b>' + fmt(halving(alt.value, act.value), 0) + ' ק"מ</b>.');
    });
  });

  /* =====================================================================================
     2. Decay of an elliptical orbit: the apogee comes down first, and the orbit becomes a circle.
     ===================================================================================== */
  Campus.sim('t3-decay', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.3 : 0.5), cache = null;
    var apo = api.slider({ label: 'אפוגיאה התחלתית', min: 300, max: 3000, step: 50, value: 2000, unit: 'ק"מ', digits: 0 });
    var tim = api.slider({ label: 'זמן שעבר', min: 0, max: 100, step: 1, value: 0, unit: '%', digits: 0 });
    var out = api.readout();
    api.note('הפריגיאה מתחילה בגובה 250 ק"מ. לוויין טיפוסי (100 ק"ג לכל מטר רבוע של שטח חתך), פעילות שמש בינונית וקבועה. המסלול מחושב בממוצע על כל הקפה, עד שהפריגיאה מגיעה לגובה 120 ק"מ. הזמן מוצג כאחוז מחיי המסלול.');
    api.onState(function (s) { if (s.ha != null) apo.set(s.ha); if (s.t != null) tim.set(s.t); });
    function path() {
      if (cache && cache.ha === apo.value) return cache;
      var p = H.decayPath(HP_DECAY, apo.value, H.F_MID, B_TYP, Math.max(2, apo.value / 150));
      cache = { ha: apo.value, p: p, life: p[p.length - 1][0] };
      return cache;
    }
    function at(Q, t) {
      var p = Q.p, k = 1;
      while (k < p.length - 1 && p[k][0] < t) k++;
      var a = p[k - 1], b = p[k], u = b[0] > a[0] ? K.clamp((t - a[0]) / (b[0] - a[0]), 0, 1) : 0;
      return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
    }
    /* Layout: the orbit picture (pic, its scale sc and the Earth's centre ex, ey) and the graph box. While the apogee is dragged the
       scale and the centre stay frozen (hold), so the apogee follows the pointer. */
    var hold = null;
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480, pic = nar ? { x: 0, y: 0, w: w, h: h * 0.46 } : { x: 0, y: 0, w: w * 0.4, h: h };
      var a0 = K.RE + (HP_DECAY + apo.value) / 2, c0 = (apo.value - HP_DECAY) / 2, sc = Math.min(pic.w * 0.9 / (2 * a0), pic.h * 0.9 / (2 * a0));
      return { pic: pic, o: nar ? { x0: 54, y0: h * 0.46 + 46, x1: w - 14, y1: h - 38 } : { x0: w * 0.4 + 56, y0: 46, x1: w - 14, y1: h - 38 },
        a0: a0, sc: hold ? hold.sc : sc, ex: hold ? hold.ex : pic.x + pic.w / 2 + c0 * sc, ey: pic.y + pic.h / 2 };
    }
    function graph(L, Q) { return H.plot({ x0: L.o.x0, y0: L.o.y0, x1: L.o.x1, y1: L.o.y1, xmin: 0, xmax: Q.life, ymin: 0, ymax: apo.value * 1.06 }); }
    /* Two handles: the time line on the graph (along its whole height), and the apogee of the starting orbit in the picture. */
    var hand = api.grab(cv, [
      { at: function () { var L = lay(), Q = path(), t = Q.life * tim.value / 100; return [graph(L, Q).X(t), graph(L, Q).Y(at(Q, t)[1])]; },
        hit: function (x, y) { var L = lay(), Q = path(); return y < L.o.y0 || y > L.o.y1 || x < L.o.x0 - 12 ? Infinity : Math.abs(x - graph(L, Q).X(Q.life * tim.value / 100)); },
        set: function (x) { var L = lay(), Q = path(); tim.set(H.step(graph(L, Q).XI(x) / Q.life * 100, 1, 0, 100)); } },
      { color: C.b, at: function () { var L = lay(); return [L.ex - (K.RE + apo.value) * L.sc, L.ey]; },
        start: function () { var L = lay(); hold = { sc: L.sc, ex: L.ex }; },
        set: function (x) { var L = lay(); apo.set(H.step((L.ex - x) / L.sc - K.RE, 50, 300, 3000)); },
        end: function () { hold = null; api.redraw(); } }
    ], { hint: 'גררו את קו הזמן, או את האפוגיאה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, Q = path(), t = Q.life * tim.value / 100, now = at(Q, t), k, pts;
      var Lo = lay(), pic = Lo.pic, o = Lo.o;
      ctx.clearRect(0, 0, w, h);
      /* the orbit, to scale */
      var a0 = Lo.a0, sc = Lo.sc, ex = Lo.ex, ey = Lo.ey;
      function ell(hp, ha, color, lw, dash) {
        var a = K.RE + (hp + ha) / 2, c = (ha - hp) / 2, b = Math.sqrt(a * a - c * c);
        ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash);
        ctx.beginPath(); ctx.ellipse(ex - c * sc, ey, a * sc, b * sc, 0, 0, TAU); ctx.stroke(); ctx.restore();
      }
      K.dot(ctx, ex, ey, (K.RE + 120) * sc, C.a + '2a');
      K.earthDisc(ctx, ex, ey, K.RE * sc, C);
      ell(HP_DECAY, apo.value, C.muted, 1.2, [4, 5]);
      ell(now[0], now[1], C.you, 2.4);
      K.dot(ctx, ex + (K.RE + now[0]) * sc, ey, 4, C.c); K.dot(ctx, ex - (K.RE + now[1]) * sc, ey, 4, C.b);
      /* the two altitudes against time */
      var G = { x0: o.x0, y0: o.y0, x1: o.x1, y1: o.y1, xmin: 0, xmax: Q.life, ymin: 0, ymax: apo.value * 1.06 }, P = H.plot(G);
      H.frame(ctx, G, C);
      var st = apo.value > 1600 ? 500 : apo.value > 700 ? 250 : 100;
      for (k = 0; k <= G.ymax; k += st) { K.line(ctx, G.x0, P.Y(k), G.x1, P.Y(k), 'rgba(255,255,255,0.07)', 1); K.text(ctx, fmt(k), G.x0 - 6, P.Y(k), C.muted, K.NUMS, 'right'); }
      K.text(ctx, 'גובה, ק"מ', G.x0 + 6, G.y0 - 12, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'התחלה', G.x0, G.y1 + 14, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'כניסה לאטמוספרה, אחרי ' + H.span(Q.life), G.x1, G.y1 + 14, C.muted, K.SMALL, 'right', true);
      pts = Q.p.map(function (q) { return [P.X(q[0]), P.Y(q[2])]; }); H.curve(ctx, pts, C.b, 2.4);
      pts = Q.p.map(function (q) { return [P.X(q[0]), P.Y(q[1])]; }); H.curve(ctx, pts, C.c, 2.4);
      K.line(ctx, P.X(t), G.y0, P.X(t), G.y1, C.text + '77', 1, [2, 4]);
      K.dot(ctx, P.X(t), P.Y(now[1]), 5, C.b); K.dot(ctx, P.X(t), P.Y(now[0]), 5, C.c);
      K.legend(ctx, [[C.b, 'גובה האפוגיאה'], [C.c, 'גובה הפריגיאה']], G.x1 - 8, G.y0 + 14, C);
      hand.paint(ctx);
      var T0 = K.period(a0), T1 = K.period(K.RE + (now[0] + now[1]) / 2);
      if (tim.value === 0) out.set('נקודת ההתחלה: פריגיאה בגובה <b>' + HP_DECAY + ' ק"מ</b>, אפוגיאה בגובה <b>' + fmt(apo.value) + ' ק"מ</b>, זמן מחזור של <b>' + fmt(T0 / 60, 1) + ' דקות</b>. המסלול הזה יחזיק מעמד <b>' + H.span(Q.life) + '</b>. הזיזו את הזמן וראו מי יורדת ראשונה.');
      else if (tim.value >= 100) out.set('אחרי <b>' + H.span(Q.life) + '</b> המסלול כבר מעגל נמוך, והלוויין נכנס לאטמוספרה. האפוגיאה ירדה <b>' + fmt(apo.value - now[1]) + ' ק"מ</b>, והפריגיאה <b>' + fmt(HP_DECAY - now[0]) + ' ק"מ</b> בלבד.');
      else out.set('אחרי <b>' + H.span(t) + '</b>: האפוגיאה ירדה ל-<b>' + fmt(now[1]) + ' ק"מ</b>, והפריגיאה ל-<b>' + fmt(now[0]) + ' ק"מ</b>. האפוגיאה איבדה <b>' + fmt(apo.value - now[1]) + ' ק"מ</b>, והפריגיאה רק <b>' + fmt(HP_DECAY - now[0]) + '</b>: המסלול מתעגל. זמן המחזור התקצר מ-<b>' + fmt(T0 / 60, 1) + '</b> ל-<b>' + fmt(T1 / 60, 1) + ' דקות</b>.');
    });
  });

  /* =====================================================================================
     3. Lifetime against altitude: how long a satellite that is left alone stays up.
     ===================================================================================== */
  Campus.sim('t3-life', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.98 : 0.56), bk = 'typ', fk = 'mid';
    var alt = api.slider({ label: 'גובה', min: 200, max: 1000, step: 10, value: 400, unit: 'ק"מ', digits: 0 });
    var bs = api.choice({ label: 'לוויין', options: [{ value: 'light', label: 'קל ורחב' }, { value: 'typ', label: 'טיפוסי' }, { value: 'heavy', label: 'כבד וצפוף' }], value: 'typ', onChange: function (v) { bk = v; } });
    var fs = api.choice({ label: 'פעילות השמש', options: [{ value: 'low', label: 'שקטה' }, { value: 'mid', label: 'בינונית' }, { value: 'high', label: 'סוערת' }], value: 'mid', onChange: function (v) { fk = v; } });
    var out = api.readout();
    api.note('מסלול מעגלי, לוויין שלא מתקן את המסלול, ופעילות שמש קבועה לאורך כל הדרך. במציאות הפעילות עולה ויורדת במחזור של כ-11 שנים, ולכן התחזית האמיתית נמצאת בין הקווים. לוויין טיפוסי: 100 ק"ג לכל מטר רבוע של שטח חתך. קל ורחב: 50. כבד וצפוף: 200.');
    api.onState(function (s) { if (s.h != null) alt.set(s.h); if (s.b != null && BS[s.b]) bs.set(s.b); if (s.f != null && FS[s.f]) fs.set(s.f); });
    var TICKS = [[DAY, 'יום'], [30.44 * DAY, 'חודש'], [YEAR, 'שנה'], [10 * YEAR, '10 שנים'], [100 * YEAR, '100 שנים'], [1000 * YEAR, '1,000 שנים']];
    function box() { var nar = cv.w < 480; return { x0: nar ? 72 : 74, y0: nar ? 62 : 14, x1: cv.w - 14, y1: cv.h - 40, xmin: 200, xmax: 1000, ymin: 0.5 * DAY, ymax: 5000 * YEAR, ylog: true }; }
    /* The gold point slides along the curve: dragging it sideways sets the altitude. */
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(alt.value), P.Y(H.life(alt.value, FS[fk], BS[bk][0]))]; },
      set: function (x) { alt.set(H.step(H.plot(box()).XI(x), 10, 200, 1000)); } }], { hint: 'גררו את הנקודה לאורך העקומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, B = BS[bk][0], o = box(), P = H.plot(o), q, k, pts;
      ctx.clearRect(0, 0, w, h);
      H.frame(ctx, o, C);
      TICKS.forEach(function (t) { K.line(ctx, o.x0, P.Y(t[0]), o.x1, P.Y(t[0]), 'rgba(255,255,255,0.07)', 1); K.text(ctx, t[1], o.x0 - 6, P.Y(t[0]), C.muted, K.SMALL, 'right', true); });
      for (q = 200; q <= 1000; q += 100) { K.line(ctx, P.X(q), o.y1, P.X(q), o.y1 + 4, C.muted, 1); if (!nar || q % 200 === 0) K.text(ctx, fmt(q), q === 1000 ? o.x1 + 10 : P.X(q), o.y1 + 14, C.muted, K.NUMS, q === 1000 ? 'right' : 'center'); }
      K.text(ctx, 'גובה המסלול, ק"מ', (o.x0 + o.x1) / 2, o.y1 + 31, C.muted, K.SMALL, 'center', true);
      [[5, C.c], [25, C.d]].forEach(function (r) {
        K.line(ctx, o.x0, P.Y(r[0] * YEAR), o.x1, P.Y(r[0] * YEAR), r[1] + 'aa', 1.2, [6, 4]);
        K.text(ctx, r[0] + ' שנים', o.x0 + 8, P.Y(r[0] * YEAR) - 9, r[1], K.SMALL, 'left', true);
      });
      ctx.save(); ctx.fillStyle = C.a + '26'; ctx.beginPath();
      for (k = 0; k <= 80; k++) { q = 200 + k * 10; ctx[k ? 'lineTo' : 'moveTo'](P.X(q), P.Y(H.life(q, H.F_LOW, B))); }
      for (k = 80; k >= 0; k--) { q = 200 + k * 10; ctx.lineTo(P.X(q), P.Y(H.life(q, H.F_HIGH, B))); }
      ctx.closePath(); ctx.fill(); ctx.restore();
      pts = []; for (k = 0; k <= 80; k++) { q = 200 + k * 10; pts.push([P.X(q), P.Y(H.life(q, FS[fk], B))]); }
      H.curve(ctx, pts, C.b, 2.6);
      var L = H.life(alt.value, FS[fk], B), x = P.X(alt.value), y = P.Y(L);
      K.line(ctx, x, o.y1, x, y, C.text + '66', 1, [2, 4]);
      K.dot(ctx, x, y, 6, C.you); K.ring(ctx, x, y, 6, C.text, 1.5);
      K.legend(ctx, [[C.b, 'זמן החיים בפעילות שבחרתם'], [C.a + '77', 'הטווח בין שמש סוערת לשקטה']], nar ? w - 10 : o.x1 - 10, nar ? 16 : o.y1 - 36, C);
      hand.paint(ctx);
      var others = ['low', 'mid', 'high'].filter(function (z) { return z !== fk; });
      out.set(BS[bk][1] + ' שנעזב בגובה <b>' + fmt(alt.value) + ' ק"מ</b>, בשמש ' + actWord(FS[fk]) + ', ייכנס לאטמוספרה בתוך <b>' + H.span(L) + '</b>. בשמש ' + actWord(FS[others[0]]) + ': <b>' + H.span(H.life(alt.value, FS[others[0]], B)) + '</b>. בשמש ' + actWord(FS[others[1]]) + ': <b>' + H.span(H.life(alt.value, FS[others[1]], B)) + '</b>. 50 ק"מ גבוה יותר, באותה שמש: <b>' + H.span(H.life(alt.value + 50, FS[fk], B)) + '</b>.');
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Drag: a force opposite to the velocity, growing with the area that faces the flow. */
  Campus.gloss('g-drag', function (host, api) {
    var C = api.colors, cv = api.canvas(0.7), t = 0;
    var area = api.slider({ label: 'שטח חתך', min: 1, max: 4, step: 0.5, value: 2, unit: 'מ"ר', digits: 1 });
    /* The top edge of the plate is a handle: pulling it up makes the plate, and the drag, bigger. */
    var hand = api.grab(cv, [{ at: function () { return [cv.w / 2, cv.h / 2 + 14 - (9 + area.value * 7)]; },
      set: function (x, y) { area.set(H.step((cv.h / 2 + 14 - y - 9) / 7, 0.5, 1, 4)); } }], { hint: 'גררו את קצה הלוח' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2 + 14, s = 9 + area.value * 7, k, x, y;
      ctx.clearRect(0, 0, w, h);
      for (k = 0; k < 14; k++) { x = ((k * 53 + 17) % 100) / 100; y = ((k * 31 + 7) % 100) / 100; K.dot(ctx, ((x * w - t * 60) % w + w) % w, 44 + y * (h - 54), 1.6, C.muted + '99'); }
      ctx.save(); ctx.fillStyle = C.you; ctx.fillRect(cx - 7, cy - s, 14, 2 * s); ctx.restore();
      K.arrow(ctx, cx + 9, cy, cx + 9 + w * 0.3, cy, C.a, 3);
      K.arrow(ctx, cx - 9, cy, cx - 9 - w * 0.07 * area.value, cy, C.b, 3);
      K.legend(ctx, [[C.a, 'המהירות'], [C.b, 'כוח הגרר']], w - 4, 10, C);
      hand.paint(ctx);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
  /* Density: each 100 km up the air thins by a large factor; a hot Sun lifts the whole column. */
  Campus.gloss('g-density', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8);
    var act = api.slider({ label: 'פעילות השמש', min: 65, max: 250, step: 5, value: 140, digits: 0 });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, k, q, y, L, n = 7, rowH = (h - 40) / n;
      ctx.clearRect(0, 0, w, h);
      for (k = 0; k < n; k++) {
        q = 800 - k * 100; y = 6 + k * rowH + rowH / 2; L = (Math.log(H.rho(q, act.value)) / Math.LN10 + 15.5) / 6.5 * (w - 50);
        K.text(ctx, String(q), 4, y, C.muted, K.NUMS, 'left');
        ctx.save(); ctx.fillStyle = C.b + 'cc'; ctx.fillRect(40, y - rowH * 0.3, Math.max(2, L), rowH * 0.6); ctx.restore();
      }
      K.text(ctx, 'משמאל: גובה בק"מ', w / 2, h - 26, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'אורך הפס: צפיפות, בסולם של פי 10', w / 2, h - 9, C.muted, K.SMALL, 'center', true);
    });
  });
  /* Decay: the ellipse shrinks from the far side and ends as a low circle. */
  Campus.gloss('g-decay', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8), p = null;
    var tim = api.slider({ label: 'זמן שעבר', min: 0, max: 100, step: 1, value: 40, unit: '%', digits: 0 });
    /* Dragging sideways on the picture moves the time: the whole width is the life of the orbit. */
    api.scrub(cv, tim, { per: 100 / Math.max(120, cv.w * 0.8), min: 0, max: 100, hint: 'גררו הצידה להזזת הזמן' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, k = 1, t, a, b, u, hp, ha;
      if (!p) p = H.decayPath(300, 4000, H.F_MID, B_TYP, 40);
      t = p[p.length - 1][0] * tim.value / 100;
      while (k < p.length - 1 && p[k][0] < t) k++;
      a = p[k - 1]; b = p[k]; u = b[0] > a[0] ? K.clamp((t - a[0]) / (b[0] - a[0]), 0, 1) : 0; hp = a[1] + (b[1] - a[1]) * u; ha = a[2] + (b[2] - a[2]) * u;
      var a0 = K.RE + 2150, c0 = 1850, sc = Math.min(w, h) * 0.92 / (2 * a0), ex = w / 2 + c0 * sc, ey = h / 2;
      ctx.clearRect(0, 0, w, h);
      function ell(hp1, ha1, color, lw, dash) {
        var aa = K.RE + (hp1 + ha1) / 2, c = (ha1 - hp1) / 2, bb = Math.sqrt(aa * aa - c * c);
        ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash);
        ctx.beginPath(); ctx.ellipse(ex - c * sc, ey, aa * sc, bb * sc, 0, 0, TAU); ctx.stroke(); ctx.restore();
      }
      K.earthDisc(ctx, ex, ey, K.RE * sc, C);
      ell(300, 4000, C.muted, 1, [3, 4]); ell(hp, ha, C.you, 2.2);
    });
  });
})();
