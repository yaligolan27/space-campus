/* Chapter 2, topic 4: the rocket equation. The share of the propellant in the mass against the velocity change.
   The launcher that burns portion by portion, the tank of a satellite and the single stage are in c4-topic-04.js. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02;

  /* =====================================================================================
     The wall of the rocket equation: how much propellant brings one tonne to each velocity change. A launcher stands at every km/s of the axis with the same tonne on its top,
     and its tank is as high as the propellant is heavy; the bar under them measures the axis in exhaust speeds of the engine.
     ===================================================================================== */
  var ENG = [['הידרזין, 220 ש\'', 220], ['דו-רכיבי, 320 ש\'', 320], ['נפט וחמצן, 340 ש\'', 340], ['מימן וחמצן, 450 ש\'', 450], ['חשמלי, 1,600 ש\'', 1600]];
  var AIMS = [[1500, 'מ-GTO ל-GEO'], [9400, 'מהקרקע למסלול נמוך']];
  Campus.sim('t4-ratio', function (host, api) {
    var S = window.Sat3, L = window.Lab, R = window.Real, V = window.Launcher, C = api.colors, cv = L.canvas(api, K.narrow() ? 0.86 : 0.66), sel = 2, dv = 3000, now = 3000, ex = Math.log(H.cOf(340)), MAX = 36;
    var pick = api.choice({ label: 'מנוע', options: ENG.map(function (e, k) { return { value: k, label: e[0] }; }), value: 2, onChange: function (v) { sel = v; } });
    var sd = api.slider({ label: 'שינוי מהירות', min: 0, max: 12000, step: 100, value: dv, unit: 'מ/ש', digits: 0, onInput: function (v) { dv = v; } });
    var say = L.say(api);
    api.note('חישוב לפי משוואת הרקטה. ב-9,400 מטר בשנייה, מהקרקע למסלול נמוך, כבר נכללו ההפסדים בדרך. הגובה של כל מכל מראה כמה הדלק שוקל, לא את הנפח שלו. בטונה שמגיעה נכלל כל מה שאינו דלק: הלוויין, המכלים והמנוע.');
    api.onState(function (s) { if (s.e != null) pick.set(s.e); if (s.dv != null) sd.set(s.dv); });
    function need(v, c) { return Math.exp(v / c) - 1; }                                  /* tonnes of propellant for one tonne that arrives */
    function short(v, d) { v = +v.toFixed(d); return K.fmt(v, v % 1 ? d : 0); }
    function ton(t) { return t < 0.95 ? K.fmt(t * 1000, 0) + ' ק"ג' : short(t, t < 19.95 ? 1 : 0) + ' טון'; }
    function pct(f) { return short(f * 100, f > 0.99 ? 1 : 0) + '%'; }
    function geo() {
      var w = cv.w, h = cv.h, foot = 56, A = { x: 0, y: 0, w: w, h: h - foot }, x0 = 50, x1 = w - 22, slot = (x1 - x0) / 12, d = K.clamp(slot * 0.56, 9, 38), k = d / 3.9, y = A.h - Math.max(9, d * 0.6), ppt = (y - k * 10.4 - 14) / MAX;
      return { A: A, x0: x0, x1: x1, d: d, k: k, y: y, ppt: ppt, X: function (v) { return x0 + (x1 - x0) * v / 12000; } };
    }
    var hand = api.grab(cv, [{ at: function () { var G = geo(); return [G.X(now), G.y - G.k * 1.4]; },
      hit: function (x, y) { var G = geo(); return y > G.A.h + 30 ? Infinity : Math.abs(x - G.X(now)); },
      set: function (x) { var G = geo(), v = Math.round((x - G.x0) / (G.x1 - G.x0) * 120) * 100; AIMS.forEach(function (a) { if (Math.abs(x - G.X(a[0])) < 5) v = a[0]; }); sd.set(K.clamp(v, 0, 12000)); } }],
      { hint: 'גררו את המשגר המואר' });
    V.sheet(api); S.shot('fall-field', function () { api.redraw(); });
    L.alive(api, function (dt) {
      var c = Math.log(H.cOf(ENG[sel][1])); if (L.STILL || Math.abs(dv - now) + Math.abs(c - ex) * 3000 < 1) { if (now === dv && ex === c) return false; now = dv; ex = c; return; }
      now += (dv - now) * (1 - Math.exp(-dt / 0.1)); ex += (c - ex) * (1 - Math.exp(-dt / 0.28));
    });
    /* One launcher: its engine, a tank with t tonnes in it, and the tonne that it carries. The liquid stands exactly at its number, and the tank closes above it. */
    function roof(G, t) { var h = t * G.ppt; return G.y - 2.5 * G.k - h - 1.06 * G.k * Math.min(1, h / G.k / 2); }
    function tower(p, im, G, x, t) {
      var k = G.k, yb = G.y - 2.5 * k, y = yb - t * G.ppt, yt = roof(G, t), w = V.WINDOW * k; V.put(p, im, 'big', x, G.y - 2.65 * k, k); V.body(p, im, 'open', x, yb, Math.max(yt, -30), k); V.liquid(p, x, yb, Math.max(y, -30), k, C.b);
      p.save(); p.beginPath(); p.rect(x - w, yt, 2 * w, y - yt); p.clip(); V.put(p, im, 'dome', x, y, k); p.restore();
      [yb, yt].forEach(function (y) { L.rect(p, x - 1.95 * k, y - 0.16 * k, 3.9 * k, 0.32 * k, '#3a4150'); }); V.put(p, im, 'sat', x, yt - 0.1 * k, k * 1.7);
    }

    api.onDraw(function () {
      if (L.STILL) { now = dv; ex = Math.log(H.cOf(ENG[sel][1])); }
      var ctx = cv.ctx, G = geo(), A = G.A, c = Math.exp(ex), im = V.sheet(api), bg = S.shot('fall-field'), k, x, f = need(now, c); ctx.clearRect(0, 0, cv.w, cv.h); if (!im || !bg) ctx.canvas.waits = true;
      /* the field at night, with its horizon as high as the eyes of a person who stands there */
      var hor = G.y - G.d * 1.0;
      L.keep(ctx, 'field', A, [!!bg], function (p) {
        L.rect(p, A.x, A.y, A.w, A.h, '#070b14'); if (bg) { var z = Math.max(A.w / 1032, hor / 928); p.drawImage(bg, A.x + (A.w - 1032 * z) / 2, hor - 928 * z, 1032 * z, 1224 * z); }
        var g = p.createLinearGradient(0, A.y, 0, hor); g.addColorStop(0, 'rgba(3,6,14,0.72)'); g.addColorStop(1, 'rgba(3,6,14,0.25)'); p.fillStyle = g; p.fillRect(A.x, A.y, A.w, hor); L.fade(p, A, 0, 0);
      }, 'map');
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();
      [10, 20, 30].forEach(function (t) { var y = G.y - 2.5 * G.k - t * G.ppt; K.line(ctx, G.x0 - 6, y, A.w - 8, y, 'rgba(255,255,255,0.13)', 1); K.text(ctx, t + ' טון', G.x0 - 10, y, 'rgba(222,230,244,0.8)', K.SMALL, 'right', true); });
      if (im) {
        /* the row waits in the dark, one launcher for every km/s; the chosen one stands in the light */
        var q = Math.min(2.5, Math.max(1, ctx.getTransform().a)), row = ctx.canvas.row || (ctx.canvas.row = document.createElement('canvas')), key = [cv.w, cv.h, q, ex.toFixed(4), C.b].join();
        if (row.key !== key) {
          row.key = key; row.width = Math.ceil(A.w * q); row.height = Math.ceil(A.h * q); row.ground = 'map'; var p = row.getContext('2d'); p.setTransform(q, 0, 0, q, 0, 0); p.imageSmoothingQuality = 'high';
          for (k = 0; k <= 12; k++) tower(p, im, G, G.X(k * 1000), k ? need(k * 1000, c) : 0); p.globalCompositeOperation = 'source-atop'; p.fillStyle = 'rgba(5,9,20,0.56)'; p.fillRect(0, 0, A.w, A.h);
        }
        ctx.drawImage(row, 0, 0, A.w, A.h); x = G.X(now); var yt = roof(G, f), lit = G.d * 2.6, beam = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
        beam.addColorStop(0, 'rgba(190,214,255,0.34)'); beam.addColorStop(1, 'rgba(190,214,255,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = beam;
        ctx.translate(x, G.y); ctx.scale(lit, Math.max(lit, G.y - Math.max(yt, -A.h) + 9 * G.k)); ctx.fillRect(-1, -1, 2, 2); ctx.restore(); ctx.imageSmoothingQuality = 'high'; tower(ctx, im, G, x, f);
        /* what stands above it: how much, and which part of the launcher that is */
        var aim = AIMS.filter(function (a) { return Math.abs(a[0] - now) < 40; })[0], T = (aim ? [[aim[1], '#dfe6f2']] : []).concat([[ton(f) + ' דלק', C.b], [pct(f / (1 + f)) + ' מהמסה', '#dfe6f2']]), n = T.length, y0 = yt - 6 * G.k - 18 * n + 6, high = y0 < 12, wide = Math.max.apply(null, T.map(function (t) { return L.wide(ctx, t[0], K.SMALL) + 14; })), xr = high ? x - G.d * 0.5 - 6 : Math.max(x + G.d * 0.5 + 4, G.x0 + wide - 4);
        T.forEach(function (t, j) { L.pill(ctx, t[0], xr, (high ? 14 : y0) + 18 * j, t[1], { h: 18, 'in': A, align: 'right' }); });
      }
      ctx.restore();
      K.text(ctx, 'דלק לכל טונה שמגיעה', 12, 15, 'rgba(222,230,244,0.92)', K.SMALL, 'left', true); hand.paint(ctx, C.text);

      /* the axis, and the same axis measured in exhaust speeds: after each of them the share of the propellant is the same for every engine */
      var y1 = A.h + 11, y2 = A.h + 21, cs = 'c = ' + K.fmt(c / 1000, 1) + ' ק"מ/ש\'', a, b; for (k = 0; k <= 12; k += 2) K.text(ctx, '' + k, G.X(k * 1000), y1, C.muted, K.NUMS); K.text(ctx, 'ק"מ/ש\'', G.x0 - 10, y1, C.muted, K.SMALL, 'right', true);
      ctx.save(); ctx.beginPath(); ctx.rect(G.x0, y2 - 1, G.x1 - G.x0 + 1, 40); ctx.clip();
      for (k = 0; k * c < 12000; k++) { a = G.X(k * c); b = G.X((k + 1) * c); L.rect(ctx, a + 1, y2, b - a - 2, 13, k % 2 ? C.a + '40' : C.a + '66'); x = (a + Math.min(b, G.x1)) / 2; if (k || b - a < L.wide(ctx, cs, K.SMALL) + 9) K.text(ctx, 'c', x, y2 + 7, C.text, K.SMALL); else K.text(ctx, cs, x, y2 + 7, C.text, K.SMALL, 'center', true); }
      ctx.restore();
      for (k = 1; k * c < 12000 && k < 4; k++) K.text(ctx, pct(1 - Math.exp(-k)), G.X(k * c), y2 + 24, C.text, K.NUMS);
      say('<b>' + ENG[sel][0] + '</b>, ' + K.fmt(dv) + ' מ/ש: לכל טונה שמגיעה צריך <b>' + ton(need(dv, H.cOf(ENG[sel][1]))) + '</b> דלק. יחס המסות ' + K.fmt(1 + need(dv, H.cOf(ENG[sel][1])), 1) + ', ו-<b>' + pct(H.propFrac(dv, H.cOf(ENG[sel][1]))) + '</b> מהמסה בהתחלה הם דלק.');
    });
  });
})();
