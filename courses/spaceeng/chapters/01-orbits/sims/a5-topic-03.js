/* Chapter 5, topic 3: atmospheric drag and orbital decay. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH05, fmt = K.fmt, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var B_TYP = 100;              // kg/m^2, ballistic coefficient m / (Cd A) of the typical satellite in this topic
  var HP_DECAY = 250;           // km, starting perigee of the orbit in t3-decay


  /* =====================================================================================
     1. How much air is left: density against altitude, for the chosen solar activity.
     ===================================================================================== */

  /* =====================================================================================
     2. Decay of an elliptical orbit: the apogee comes down first, and the orbit becomes a circle.
     ===================================================================================== */
  Campus.sim('t8-decay', function (host, api) {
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
})();
