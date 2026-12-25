/* Chapter 2, topic 2: exhaust velocity and specific impulse.
   The specific-impulse ladder, and thrust against specific impulse at a fixed power. The two engines with their tanks and the thrust against altitude are in c2-topic-02.js. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02;

  /* =====================================================================================
     1. The ladder of specific impulse. Every engine rides on its own exhaust: the column under it is as high as its specific impulse, so it is as long as the way its gas flies in one moment, and the dots
     in all the columns come down together. Under every engine stands a satellite of one tonne as a glass: the colour in it is the propellant for the change of speed that was asked.
     The pictures: tools/figures3d/photos.py, `engines` and `row`.
     ===================================================================================== */
  /* n = the kind of engine, s = on the slider, i = its specific impulse in vacuum, from and to (s); pic = its photograph, see = what it shows, at = the point of it that stays in the middle when it is cut
     (shares of its width and height); say = in words */
  var FAM = [
    { n: 'גז קר', s: 'גז קר', i: [60, 75], pic: 'gas', at: [0.56, 0.40], see: 'ריחוף ליד מעבורת החלל, 1984', say: 'חנקן דחוס שיוצא דרך נחיר קטן, בלי שריפה ובלי חום.' },
    { n: 'חד-רכיבי (הידרזין)', s: 'הידרזין', i: [220, 235], pic: 'mono', at: [0.45, 0.5], see: 'מנוע של לוויין, חתוך לאורכו', say: 'נוזל אחד שמתפרק ומתחמם כשהוא נוגע בזרז. זה המנוע הנפוץ בלוויינים.' },
    { n: 'מוצק', s: 'מוצק', i: [260, 300], pic: 'solid', at: [0.54, 0.62], see: 'ניסוי במנוע של מעבורת החלל, 1989', say: 'הדלק והמחמצן מעורבבים מראש בגוש אחד. כך בנויים מאיצים של משגרים.' },
    { n: 'דו-רכיבי אגיר', s: 'דו-רכיבי אגיר', i: [300, 325], pic: 'draco', at: [0.62, 0.55], see: 'שני מנועי Draco של Dragon, 2025', say: 'שני נוזלים שנדלקים כשהם נפגשים, ואפשר לשמור אותם במכל שנים.' },
    { n: 'נפט וחמצן נוזלי', s: 'נפט וחמצן', i: [300, 350], pic: 'f1', at: [0.5, 0.62], see: 'ניסוי במנוע F-1 של Saturn V, 1965', say: 'זה המנוע של רוב השלבים הראשונים של משגרים.' },
    { n: 'מתאן וחמצן נוזלי', s: 'מתאן וחמצן', i: [330, 380], pic: 'methane', at: [0.52, 0.6], see: 'ניסוי במנוע של Morpheus, 2012', say: 'זה הדור החדש של מנועי המשגרים.' },
    { n: 'מימן וחמצן נוזלי', s: 'מימן וחמצן', i: [420, 465], pic: 'rs25', at: [0.47, 0.6], see: 'ניסוי במנוע RS-25, 2024', say: 'המנוע הכימי החסכוני ביותר. המימן קר מאוד ותופס הרבה מקום.' },
    { n: 'גרעיני-תרמי', s: 'גרעיני-תרמי', i: [850, 1000], pic: 'nuclear', at: [0.55, 0.4], see: 'הנחיר של Kiwi, מנוע גרעיני, 1964', say: 'כור גרעיני מחמם מימן. המנוע נוסה על הקרקע בשנות ה-60 וה-70, ומעולם לא טס.' },
    { n: 'חשמלי, הול', s: 'חשמלי, הול', i: [1200, 2500], pic: 'hall', at: [0.5, 0.53], see: 'מנוע כמו של Psyche בתא ריק, 2020', say: 'שדה חשמלי מאיץ יונים. כך מתקדמים היום הרבה לוויינים.' },
    { n: 'חשמלי, יוני', s: 'חשמלי, יוני', i: [2500, 4500], pic: 'ion', at: [0.5, 0.52], see: 'המנוע של Deep Space 1 בתא ריק', say: 'רשתות טעונות מאיצות את היונים. כך טסות גשושיות אל החלל העמוק.' }
  ];
  FAM.forEach(function (e) { e.mid = Math.sqrt(e.i[0] * e.i[1]); });
  Campus.sim('t2-ladder', function (host, api) {
    var S = window.Sat3, L = window.Lab, R = window.Real, C = api.colors, cv = L.canvas(api, K.narrow() ? 0.95 : 0.66), F = 'px "Noto Sans Hebrew", sans-serif', sel = 0, now = null, clock = 0, spot = null, top = FAM[9].mid;
    var album = H.album(api, cv, 'engine');
    var sl = api.slider({ label: 'המנוע', min: 0, max: FAM.length - 1, step: 1, value: 0, format: function (v) { return FAM[Math.round(v)].s; }, onInput: function (v) { sel = Math.round(v); } });
    var dv = H.logSlider(api, { label: 'שינוי מהירות', min: 10, max: 10000, value: 1000, unit: 'מ/ש', onInput: function () {} });
    var out = api.readout();
    api.note('גובה כל מנוע הוא הדחף הסגולי שלו בריק, בשניות, באמצע הטווח הטיפוסי של הסוג שלו. הנקודות הן הגז: אצל כל המנועים הן יורדות באותו זמן, ולכן בעמודה גבוהה פי שניים הגז מהיר פי שניים. כל כוס היא לוויין של טון, כולל הדלק. הכתום הוא הדלק שצריך לשינוי המהירות שבחרתם, והמספר שמתחתיו הוא המסה שלו בק"ג.');
    api.onState(function (s) { if (s.sel != null) sl.set(s.sel); if (s.dv) dv.set(s.dv); });
    /* a press on a column chooses its engine, a press on the photograph brings the next one */
    api.drag(cv, { tap: true, start: function (x, y) { var P = spot; if (P && x >= P.x && x <= P.x + P.w && y <= P.y + P.h) sl.set((sel + 1) % FAM.length); else sl.set(K.clamp(Math.floor(x / (cv.w / FAM.length)), 0, FAM.length - 1)); return false; } });
    L.alive(api, function (dt) {
      var u = 1 - Math.exp(-dt / 0.13); if (now) goal().forEach(function (v, k) { var d = v - now[k]; now[k] = Math.abs(d) > 0.002 ? now[k] + d * u : v; }); album.step(dt); clock = (clock + dt / 2.4) % 1;
    });
    /* what glides: how full each glass is, and how bright each engine */
    function goal() { return FAM.map(function (e) { return H.propFrac(dv.value, H.cOf(e.mid)); }).concat(FAM.map(function (e, k) { return k === sel ? 1 : 0; })); }
    /* where everything stands: h1 = the ground of the columns, g0 and g1 = the top and the foot of the glasses, m = pixels for a second, A = the free place above the low columns */
    function place() {
      var w = cv.w, h = cv.h, n = FAM.length, f = K.clamp(Math.round(Math.min(w / 31, h / 23)), 12, 15), col = w / n, r = Math.min(col / 2 - 2.5, h * 0.08, 38), t = { f: f, col: col, r: r, names: col > 84 };
      t.g1 = h - f * 1.5; t.g0 = t.g1 - K.clamp(h * 0.24, 46, 190); t.h1 = t.g0 - (t.names ? f * 2.1 : 9); t.m = (t.h1 - 2 * r - f * 1.75) / top;
      t.x = function (k) { return col * (k + 0.5); }; t.y = function (k) { return t.h1 - FAM[k].mid * t.m - r; };
      t.A = { x: 0, y: 0, w: col * 7 - 4, h: t.y(6) - r - f * 1.55 }; return t;
    }
    /* a glass: its outline, and the propellant that fills a share of its height */
    function glass(ctx, x, t, share, v) {
      var w = Math.min(t.col * 0.58, 46), h = t.g1 - t.g0, l = x - w / 2, q = Math.min(6, w * 0.22), g = 2.5, s = share * (h - g), y = t.g1 - g - s;
      function cup(g) { ctx.beginPath(); ctx.moveTo(l + g, t.g0); ctx.arcTo(l + g, t.g1 - g, x, t.g1 - g, q); ctx.arcTo(l + w - g, t.g1 - g, l + w - g, t.g0, q); ctx.lineTo(l + w - g, t.g0); }
      ctx.save(); cup(0); ctx.fillStyle = C.text + '0c'; ctx.fill(); ctx.restore();
      if (s > 0.4) {
        ctx.save(); cup(g); ctx.closePath(); ctx.clip(); var d = ctx.createLinearGradient(l, 0, l + w, 0), c = C.b.slice(0, 7), a = Math.round(150 + 105 * v).toString(16); d.addColorStop(0, c + a); d.addColorStop(0.3, c + (v > 0.5 ? 'ff' : 'd0')); d.addColorStop(1, c + '88'); ctx.fillStyle = d; ctx.fillRect(l, y, w, s + g);
        ctx.fillStyle = C.text + '55'; ctx.fillRect(l, y, w, 1.4); ctx.restore();
      }
      ctx.save(); cup(0); ctx.strokeStyle = C.muted + 'aa'; ctx.lineWidth = 1.2; ctx.stroke(); if (v > 0.02) { ctx.globalAlpha *= v; ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.stroke(); } ctx.restore();
    }
    /* the gas between the engine and the ground: three layers, each softer and wider than the one in it */
    function jet(ctx, x, y0, y1, r, al) {
      ctx.save(); ctx.globalAlpha *= al;
      [[0.85, 0.16], [0.55, 0.26], [0.26, 0.75]].forEach(function (q) {
        var d = ctx.createLinearGradient(0, y0, 0, y1), c = C.b.slice(0, 7), b = r * q[0]; d.addColorStop(0, c + hex(q[1])); d.addColorStop(1, c + hex(q[1] * 0.45));
        ctx.fillStyle = d; ctx.beginPath(); ctx.moveTo(x - b * 0.5, y0); ctx.lineTo(x + b * 0.5, y0); ctx.lineTo(x + b, y1); ctx.lineTo(x - b, y1); ctx.closePath(); ctx.fill();
      }); ctx.restore();
    }
    function hex(a) { return ('0' + Math.round(255 * a).toString(16)).slice(-2); }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, e = FAM[sel], t = place(), f = t.f, r = t.r, A = t.A, one = '600 ' + (f - 0.5) + F, bold = '700 ' + f + F, big = '700 ' + Math.round(f * 1.25) + F, kg = 1000 * H.propFrac(dv.value, H.cOf(e.mid)); ctx.clearRect(0, 0, w, h);
      if (!now || L.STILL) now = goal();
      /* the photograph of the chosen engine, and its words beside it. The widest words of all ten decide how wide it is, so that it does not change from engine to engine. */
      function mass(v) { return K.fmt(v, v < 10 ? 1 : 0); }
      function told(e) { return K.fmt(e.i[0]) + ' עד ' + K.fmt(e.i[1]) + ' שניות'; }
      var need = 0; FAM.forEach(function (o) { need = Math.max(need, L.wide(ctx, o.n, big), L.wide(ctx, told(o), bold), L.wide(ctx, '9,999 ק"ג דלק מתוך טון', bold)); });
      var P = { y: 0, h: A.h, w: Math.min(A.h * 1.42, A.w - need - 14) }, room; P.x = A.w - P.w; spot = P; room = P.x - 12; album.draw(ctx, P, e, { round: true });
      var lines = [[e.n, big, C.text], ['דחף סגולי ' + told(e), bold, C.you], [mass(kg) + ' ק"ג דלק מתוך טון', bold, C.b]]; if (L.wide(ctx, 'דחף סגולי ' + told(FAM[9]), bold) > room) lines.splice(1, 1, ['דחף סגולי', bold, C.you], [told(e), bold, C.you]);
      lines.forEach(function (q, i) { K.text(ctx, q[0], room, A.h / 2 + (i - (lines.length - 1) / 2) * Math.min(f * 1.6, A.h / lines.length), q[2], q[1], 'right', true); });
      /* the columns of gas, the engines on them, and the numbers above them */
      K.line(ctx, 0, t.h1, w, t.h1, C.muted + '66', 1);
      var row = S.shot('engine-row', function () { api.redraw(); }); if (!row) cv.el.waits = true;
      FAM.forEach(function (o, k) {
        var x = t.x(k), y = t.y(k), v = now[10 + k];
        jet(ctx, x, y, t.h1, r, 0.55 + 0.45 * v);
        if (!L.STILL) for (var i = 0; i < 3; i++) { var u = (clock + i / 3) % 1; K.dot(ctx, x, y + (t.h1 - y) * u, Math.max(1.6, r * 0.13), C.text + (v > 0.5 ? 'ee' : '99')); }
        if (row) { ctx.save(); ctx.globalAlpha *= 0.8 + 0.2 * v; R.inside(ctx, { x: x - r, y: y - r, w: 2 * r, h: 2 * r }, function () { ctx.drawImage(row, k * row.height, 0, row.height, row.height, x - r, y - r, 2 * r, 2 * r); }, r); ctx.restore(); }
        if (v > 0.02) { ctx.save(); ctx.globalAlpha *= v; ctx.strokeStyle = C.you; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.restore(); }
        K.text(ctx, K.fmt(H.tidy2(o.mid)), x, y - r - f * 0.75, k === sel ? C.you : C.muted, k === sel ? bold : one, 'center');
        if (t.names) K.text(ctx, o.s, x, t.h1 + f * 1.1, k === sel ? C.text : C.muted, one, 'center', true);
        glass(ctx, x, t, now[k], v); K.text(ctx, mass(1000 * H.propFrac(dv.value, H.cOf(o.mid))), x, t.g1 + f * 0.9, k === sel ? C.you : C.muted, k === sel ? bold : one, 'center');
      });
      out.set('<b>' + e.n + ':</b> ' + e.say + ' לשינוי מהירות של ' + K.fmt(dv.value) + ' מ/ש צריך <b>' + mass(kg) + ' ק"ג</b> דלק מתוך כל טון. בתמונה: ' + e.see + '.');
    });
  });

  /* =====================================================================================
     2. A fixed electric power: faster exhaust means less thrust. F = 2 eta P / ve.
     ===================================================================================== */
  var REAL = [   // [name, power W, thrust N, Isp s, side of the dot the label stands on, label shift in px, name on a phone]
    ['מנוע הול קטן', 1350, 0.083, 1600, 'left', 14],
    ['מנוע יונים של גשושית', 2300, 0.092, 3100, 'right', -12, 'מנוע יונים'],
    ['מנוע הול גדול', 4500, 0.29, 1800, 'right', -10]
  ];
  Campus.sim('t2-power', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1 : 0.58);
    var pw = H.logSlider(api, { label: 'הספק חשמלי', min: 100, max: 30000, value: 1500, unit: 'ואט', onInput: function () {} });
    var isp = H.logSlider(api, { label: 'דחף סגולי', min: 200, max: 10000, value: 1600, unit: 'שניות', onInput: function () {} });
    var ETA = 0.55;
    var out = api.readout();
    api.note('הספק הסילון הוא חצי הדחף כפול מהירות הפליטה. כאן 55% מההספק החשמלי הופך להספק סילון. הנקודות: מנועים אמיתיים, כל אחד בהספק שלו.');
    api.onState(function (s) { if (s.p) pw.set(s.p); if (s.isp) isp.set(s.isp); });
    function box() { return { x0: 54, x1: cv.w - 24, y0: 20, y1: cv.h - 40, xmin: 200, xmax: 10000, xlog: true, ymin: 0.001, ymax: 20, ylog: true }; }
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(isp.value), P.Y(2 * ETA * pw.value / (isp.value * H.G0))]; },
      set: function (x) { isp.set(H.tidy2(H.plot(box()).XI(x))); } }], { hint: 'גררו את הנקודה לאורך הקו' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = box(), P = H.plot(o), F = 2 * ETA * pw.value / (isp.value * H.G0);
      ctx.clearRect(0, 0, w, h);
      [0.001, 0.01, 0.1, 1, 10].forEach(function (v) { K.line(ctx, o.x0, P.Y(v), o.x1, P.Y(v), 'rgba(255,255,255,0.07)', 1); K.text(ctx, K.fmt(v, v < 1 ? 3 : 0), o.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right'); });
      [200, 500, 1000, 2000, 5000, 10000].forEach(function (v) { K.text(ctx, K.fmt(v), P.X(v), o.y1 + 12, C.muted, K.NUMS); });
      K.text(ctx, 'דחף סגולי (שניות)', (o.x0 + o.x1) / 2, o.y1 + 27, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'ניוטון', o.x0 - 4, 9, C.muted, K.NUMS, 'right', true);
      H.frame(ctx, o, C);
      var pts = [], v;
      for (v = Math.log10(200); v <= 4.0001; v += 0.02) { var s = Math.pow(10, v); pts.push([P.X(s), P.Y(2 * ETA * pw.value / (s * H.G0))]); }
      H.curve(ctx, pts, C.c, 3);
      REAL.forEach(function (r) {                        // no two labels meet, and none runs past the frame on a phone
        var x = P.X(r[3]), y = P.Y(r[2]), s = (w < 520 && r[6] || r[0]) + ', ' + K.fmt(r[1] / 1000, 1) + ' קו"ט', end;
        K.dot(ctx, x, y, 5, C.d); ctx.font = K.NUMS;
        end = r[4] === 'left' ? x - 8 : Math.min(o.x1 - 4, x + 8 + ctx.measureText(s).width);
        K.text(ctx, s, end, y + r[5], C.d, K.NUMS, 'right', true);
      });
      K.dot(ctx, P.X(isp.value), P.Y(F), 7, C.you); hand.paint(ctx);
      var days = 1000 * 1000 / F / 86400;   // one tonne, 1,000 m/s, thrust held constant
      out.set('בהספק של ' + K.fmt(pw.value) + ' ואט ובדחף סגולי ' + K.fmt(isp.value) + ' שניות: דחף של <b>' + (F < 1 ? K.fmt(F * 1000, 0) + ' מיליניוטון' : K.fmt(F, 2) + ' ניוטון') + '</b>. ללוויין של טון, 1,000 מ/ש לוקחים כ-<b>' + K.fmt(days, days < 10 ? 1 : 0) + ' ימים</b> של דחיפה רצופה.');
    });
  });
})();
