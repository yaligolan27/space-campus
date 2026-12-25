/* Chapter 1, a picture of the sky around us: where the fixed axis points (topic 3).
   Seen from above the North Pole. Uses the course kit (window.ApolloKit). */
(function () {
  'use strict';
  var K = window.ApolloKit, D2R = Math.PI / 180, YEAR = 365.25;
  /* writes the readout only when its words change, so that a moving picture does not make a screen reader start again */
  function quiet(out) { var last = null; return function (html) { if (html !== last) { last = html; out.set(html); } }; }
  /* at most 30 drawings a second */
  function alive(api, step) { var acc = 0; api.loop(function (dt) { acc += dt; if (acc < 0.03) return; var d = acc; acc = 0; step(d); api.redraw(); }); }

  /* =====================================================================================
     1. Three candidates for the first axis: the Moon, the Greenwich meridian, the vernal equinox. Only the last one stays put.
     ===================================================================================== */
  var MONTH = [['במרץ', 31], ['באפריל', 30], ['במאי', 31], ['ביוני', 30], ['ביולי', 31], ['באוגוסט', 31], ['בספטמבר', 30], ['באוקטובר', 31], ['בנובמבר', 30], ['בדצמבר', 31], ['בינואר', 31], ['בפברואר', 28]];
  /* d counts from the moment of the equinox, in the afternoon of 20 March */
  function dateOf(d) { var n = 20 + Math.floor(d + 0.6), k = 0; while (n > MONTH[k % 12][1]) { n -= MONTH[k % 12][1]; k++; } return n + ' ' + MONTH[k % 12][0]; }
  var AXIS = { eq: ['נקודת האביב', 18, 'c'], moon: ['הירח', 4, 'a'], gw: ['קו גריניץ\'', 0.3, 'd'] };        // name, days a second, colour
  Campus.sim('t3-axes', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1 : 0.6), ax = 'eq', run = true, own = false;
    var cc = api.choice({ label: 'הציר מצביע אל', options: Object.keys(AXIS).map(function (k) { return { value: k, label: AXIS[k][0] }; }), value: 'eq', onChange: function (v) { ax = v; go(0); run = true; } });
    var ds = api.slider({ label: 'ימים מאז 20 במרץ', min: 0, max: 365, step: 0.05, value: 0, digits: 0, unit: 'ימים', onInput: function () { if (!own) run = false; } });
    var say = quiet(api.readout());
    api.note('מבט מלמעלה, מעל הקוטב הצפוני. לא בקנה מידה, ובלי ההטיה של 23.4° בין קו המשווה למישור שבו כדור הארץ מקיף את השמש.');
    function go(v) { own = true; ds.set(v); own = false; }
    api.onState(function (s) { if (s.ax) { ax = s.ax; cc.set(s.ax); } run = false; if (s.d != null) go(s.d); });
    function geo() { var L = Math.min(62, cv.w * 0.14, cv.h * 0.19), Ro = Math.min(cv.w / 2 - L - 26, cv.h / 2 - 40); return { cx: cv.w / 2, cy: cv.h / 2 + 2, Ro: Ro, L: L }; }
    function earthAt(d) { var g = geo(), a = Math.PI + 2 * Math.PI * d / YEAR; return [g.cx + g.Ro * Math.cos(a), g.cy - g.Ro * Math.sin(a)]; }
    var hand = api.grab(cv, [{ at: function () { return earthAt(ds.value); }, set: function (x, y) { var g = geo(), a = Math.atan2(g.cy - y, x - g.cx) - Math.PI, d = ((a / (2 * Math.PI)) % 1 + 1) % 1 * YEAR; run = false; if (Math.abs(d - ds.value) > 200) d = d > ds.value ? 0 : 365; go(Math.min(365, d)); }, r: 22 }], { hint: 'גררו את כדור הארץ סביב השמש' });
    alive(api, function (dt) { if (run) go((ds.value + dt * AXIS[ax][1]) % 365); });
    api.onDraw(function () {
      var ctx = cv.ctx, g = geo(), d = ds.value, E = earthAt(d), col = C[AXIS[ax][2]], sunA = 360 * d / YEAR, turn = ax === 'eq' ? 0 : ax === 'moon' ? 360 * d / 27.32 : 360 * d * 1.0027379, a = turn * D2R, Re = Math.max(11, g.L * 0.24), k, q;
      ctx.clearRect(0, 0, cv.w, cv.h);
      K.ring(ctx, g.cx, g.cy, g.Ro, C.line, 1.5);
      var s = ctx.createRadialGradient(g.cx, g.cy, 4, g.cx, g.cy, 44); s.addColorStop(0, C.you); s.addColorStop(0.35, C.you + '99'); s.addColorStop(1, C.you + '00'); ctx.save(); ctx.fillStyle = s; ctx.beginPath(); ctx.arc(g.cx, g.cy, 44, 0, 7); ctx.fill(); ctx.restore(); K.dot(ctx, g.cx, g.cy, 13, C.you);
      K.text(ctx, 'השמש', g.cx, g.cy - 28, C.you, K.SMALL, 'center', true);
      /* the same axis in the four seasons: parallel arrows */
      if (ax === 'eq') [[0, '20 במרץ'], [92.75, '21 ביוני'], [186.4, '23 בספטמבר'], [276.25, '21 בדצמבר']].forEach(function (z, i) {
        q = earthAt(z[0]); if (Math.hypot(q[0] - E[0], q[1] - E[1]) > 30) { ctx.save(); ctx.globalAlpha = 0.42; K.dot(ctx, q[0], q[1], Re * 0.6, C.a); K.arrow(ctx, q[0], q[1], q[0] + g.L, q[1], col, 2.4); ctx.restore(); }
        K.text(ctx, z[1], i % 3 ? q[0] : q[0] - Re - 8, q[1] + (i === 1 ? 26 : i === 2 ? 32 : 0), C.muted, K.SMALL, i % 3 ? 'center' : 'right', true);
      });
      /* from the Earth to the Sun: this direction does turn, once a year */
      K.line(ctx, E[0], E[1], g.cx, g.cy, C.you + '88', 1.6, [5, 5]);
      if (ax === 'eq' && sunA > 4 && sunA < 356) { ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(E[0], E[1], g.L * 0.6, 0, -(sunA > 180 ? sunA - 360 : sunA) * D2R, sunA <= 180); ctx.stroke(); ctx.restore(); }
      if (ax === 'moon') K.ring(ctx, E[0], E[1], g.L, C.line, 1.3, [3, 4]);
      if (ax !== 'eq' && turn > 2) { ctx.save(); ctx.fillStyle = col + '2a'; ctx.beginPath(); ctx.moveTo(E[0], E[1]); ctx.arc(E[0], E[1], g.L * 0.72, 0, -(turn % 360) * D2R, true); ctx.closePath(); ctx.fill(); ctx.restore(); }
      K.earthDisc(ctx, E[0], E[1], Re, C);
      if (ax === 'eq') { K.arrow(ctx, E[0], E[1], E[0], E[1] - g.L * 0.8, C.muted, 1.8); K.text(ctx, 'Y', E[0] + 11, E[1] - g.L * 0.8 + 4, C.muted, K.SMALL, 'center'); }
      var tip = [E[0] + g.L * Math.cos(a), E[1] - g.L * Math.sin(a)]; K.arrow(ctx, E[0], E[1], tip[0], tip[1], col, 3.6); K.text(ctx, 'X', E[0] + (g.L + 12) * Math.cos(a), E[1] - (g.L + 12) * Math.sin(a), col, K.LABEL, 'center');
      if (ax === 'moon') K.dot(ctx, tip[0], tip[1], 6, '#d9dee8');
      if (ax === 'eq') { var ly = cv.w < 520 ? cv.h - 26 : 13; K.text(ctx, cv.w < 520 ? 'אל נקודת האביב' : 'אל נקודת האביב, בין הכוכבים', cv.w - 12, ly, col, K.SMALL, 'right', true); K.arrow(ctx, cv.w - 74, ly + 16, cv.w - 14, ly + 16, col, 2); }
      hand.paint(ctx, C.b);
      var off = Math.round(Math.min(sunA, 360 - sunA)), n = Math.floor(d + 1e-6);
      say(ax === 'eq' ? (off < 1 ? 'ב-20 במרץ הציר מצביע <b>ישר אל השמש</b>. מכאן הכיוון שנבחר.' : 'ב-' + dateOf(d) + ' השמש כבר ' + off + '° משם, והציר <b>עדיין פונה לאותו כיוון</b>.')
        : ax === 'moon' ? 'אחרי ' + n + ' ימים הציר הסתובב <b>' + K.fmt(turn) + '°</b>. הירח מקיף אותנו בכל 27.3 ימים, והציר מסתובב איתו.'
        : 'אחרי ' + K.fmt(Math.floor(d * 24)) + ' שעות הציר הסתובב <b>' + K.fmt(turn) + '°</b>. קו גריניץ\' מסתובב עם כדור הארץ, פעם ביממה.');
    });
  });
})();
