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
    var dv = H.logSlider(api, { label: 'שינוי מהירות', min: 10, max: 10000, value: 1000, unit: 'מ\'/ש', onInput: function () {} });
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
      out.set('<b>' + e.n + ':</b> ' + e.say + ' לשינוי מהירות של ' + K.fmt(dv.value) + ' מ\'/ש צריך <b>' + mass(kg) + ' ק"ג</b> דלק מתוך כל טון. בתמונה: ' + e.see + '.');
    });
  });

  /* =====================================================================================
     5. One electric power: a lot of gas that leaves slowly, or a little gas that leaves fast. On one side a real engine at work (a Hall thruster, and from 2,900 seconds an ion engine),
        with the gas that leaves it: as dense and as fast as the numbers say. Beside it thrust against specific impulse: one line for one power, and three real engines, each at its own.
     ===================================================================================== */
  /* the name of the engine, its power (W), its thrust (N), its specific impulse (s), its photograph (campus/assets/ground/engine-…), and the square of it that the round window shows: [left, top, side] in shares of its width */
  var REAL = [
    ['מנוע יונים', 2300, 0.092, 3100, 'ion', [0.27, 0.11, 0.50]],            // Deep Space 1
    ['מנוע הול', 4500, 0.26, 1660, 'hall', [0.29, 0.15, 0.51]],              // Psyche, in space (on the ground 0.30)
    ['מנוע הול גדול', 12000, 0.586, 2736, 'aeps', [0.42, 0.10, 0.48]]        // AEPS, NASA
  ];
  Campus.sim('t2-power', function (host, api) {
    var S = window.Sat3, L = window.Lab, R = window.Real, N = window.Nozzle, C = api.colors, cv = N.sheet(api, 1, 0.6, 0.5), ETA = 0.55, SHEET = 0.049;      // the part of the electric power that goes into the jet; the weight of a sheet of paper, in newtons
    var pw = H.logSlider(api, { label: 'הספק חשמלי', min: 1000, max: 20000, value: 1500, unit: 'ואט', onInput: function () {} });
    var isp = H.logSlider(api, { label: 'דחף סגולי', min: 1000, max: 10000, value: 1600, unit: 'שניות', onInput: function () {} });
    var out = api.readout(), now = null, run = false, pulled = false, way = 0, kind = 0;                    // way = how far the gas has gone; kind = 0 a Hall thruster, 1 an ion engine
    api.note('הספק הסילון הוא חצי הדחף כפול מהירות הפליטה. כאן 55% מההספק החשמלי הופך להספק סילון, והקו הצהוב מראה את כל הדחפים שאפשר לקבל ממנו. כל נקודה שיוצאת מהמנוע היא אותה כמות של גז. שלושת המנועים בגרף אמיתיים, כל אחד בהספק שלו: מנוע היונים של Deep Space 1, מנוע ההול של Psyche ומנוע הול חדש של נאס"א. דף נייר שוקל כאן 5 גרם.');
    api.onState(function (s) { if (s.p) pw.set(s.p); if (s.isp) isp.set(s.isp); });
    function lg(x) { return Math.log(x) / Math.LN10; }
    function force(p, i) { return 2 * ETA * p / (i * H.G0); }
    function parts() { var w = K.clamp(cv.w * 0.3, 108, cv.h * 0.62); return [{ x: 0, y: 0, w: w, h: cv.h }, { x: w + 6, y: cv.low ? 4 : 0, w: cv.w - w - 6, h: cv.h - (cv.low ? 4 : 0) }]; }
    function axes(ctx) { return L.graph(ctx, parts()[1], { x: [1000, 10000], y: [0.01, 10], xlog: true, ylog: true, xt: [1000, 2000, 5000, 10000], yt: [0.01, 0.1, 1, 10], fy: function (v) { return K.fmt(v, v < 0.1 ? 2 : v < 1 ? 1 : 0); }, xn: 'דחף סגולי (שניות)', yn: 'דחף (ניוטון)' }, C); }
    function rad(P) { return K.clamp(Math.min((P.y1 - P.y0) * 0.075, (P.x1 - P.x0) * 0.085), 13, 40); }
    function spot(P, e) { return [P.X(e[3]), P.Y(e[2])]; }
    function is(e) { return Math.abs(Math.log(pw.value / e[1])) < 0.015 && Math.abs(Math.log(isp.value / e[3])) < 0.015; }
    /* a press on an engine gives its power and its specific impulse; the point runs along the line of the chosen power */
    var grips = REAL.map(function (e) { return { at: function () { return spot(axes(null), e); }, get r() { return rad(axes(null)) + 2; }, start: function () { pw.set(e[1]); isp.set(e[3]); }, set: function () {} }; });
    var dot = { at: function () { var P = axes(null); return [P.X(isp.value), P.Y(force(pw.value, isp.value))]; }, off: function () { return REAL.some(is); }, set: function (x) { pulled = true; isp.set(H.tidy2(axes(null).XI(x))); }, end: function () { pulled = false; } };
    var hand = api.grab(cv, [dot].concat(grips), { hint: 'גררו את הנקודה' });
    function goal() { return [lg(pw.value), lg(isp.value)]; }
    function ion() { return isp.value > 2900 ? 1 : 0; }
    L.alive(api, function (dt) {
      var g = goal(), u = 1 - Math.exp(-dt / 0.14); if (run && now) { now = now.map(function (v, k) { return v + (g[k] - v) * u; }); if (Math.abs(g[0] - now[0]) + Math.abs(g[1] - now[1]) < 0.01) { now = g; run = false; } }
      kind += (ion() - kind) * (1 - Math.exp(-dt / 0.12)); if (Math.abs(ion() - kind) < 0.01) kind = ion();
      way += dt * Math.pow(10, now ? now[1] : g[1]) / 1600;                                                 // one = the way of a second at 1,600 seconds
    });
    api.onDraw(function () {
      var ctx = cv.ctx, g = goal(), P, I; run = !!now && !L.STILL && !pulled && (run || Math.abs(g[0] - now[0]) + Math.abs(g[1] - now[1]) > 0.12); if (!run) now = g; if (L.STILL) kind = ion();
      ctx.clearRect(0, 0, cv.w, cv.h); jet(ctx, parts()[0], Math.pow(10, now[0]), Math.pow(10, now[1])); graph(ctx, Math.pow(10, now[0]), Math.pow(10, now[1]));
      var F = force(pw.value, isp.value), t = 1e6 / F;                                                       // one tonne, 1,000 m/s, a constant thrust
      out.set('בהספק של ' + K.fmt(pw.value) + ' ואט ובדחף סגולי ' + K.fmt(isp.value) + ' שניות: דחף של <b>' + (F < 1 ? K.fmt(F * 1000, 0) + ' מיליניוטון' : K.fmt(F, 2) + ' ניוטון') + '</b>. ללוויין של טון, 1,000 מ\'/ש לוקחים <b>' + H.span(t) + '</b> של דחיפה רצופה ו-<b>' + K.fmt(fuel(isp.value), 0) + ' ק"ג</b> של דלק.');
    });
    function fuel(i) { return 1000 * (1 - Math.exp(-1000 / (i * H.G0))); }
    /* the engine and the gas that leaves it */
    function jet(ctx, r, p, i) {
      var v = i * H.G0, F = force(p, i), flow = F / v, q = r.w / 480, low = r.h < 280, yd = r.y + r.h * (low ? 0.43 : 0.36), x = r.x + r.w / 2, foot = low ? 34 : 74, end = r.y + r.h - foot, len = end - yd, k, n, bold = '700 ' + K.clamp(Math.round(r.w / 9), 13, 20) + 'px "Noto Sans Hebrew", sans-serif';
      R.inside(ctx, r, function () {
        var redraw = function () { api.redraw(); }, im = ['hall', 'ion'].map(function (a) { return S.shot('jet-' + a, redraw); }), glow = Math.round(K.clamp(0.62 + 0.30 * lg(flow / 6.7e-6), 0.22, 1) * 40) / 40;
        L.keep(ctx, 'jet', r, [kind.toFixed(2), glow, !!im[0], !!im[1]], function (c) {
          L.rect(c, r.x, r.y, r.w, r.h, '#02050b'); c.globalCompositeOperation = 'lighter'; im.forEach(function (a, k) { c.globalAlpha = k ? kind : 1 - kind; if (a) c.drawImage(a, r.x, yd - 300 * q, 480 * q, 1500 * q); });
          /* less gas gives less light under the engine */
          var G = c.createLinearGradient(0, yd + 50 * q, 0, yd + 170 * q); G.addColorStop(0, 'rgba(2,5,11,0)'); G.addColorStop(1, 'rgba(2,5,11,' + (1 - glow).toFixed(3) + ')'); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.fillStyle = G; c.fillRect(r.x, yd + 50 * q, r.w, r.h);
          G = c.createLinearGradient(0, end - 24, 0, end + 14); G.addColorStop(0, 'rgba(2,5,11,0)'); G.addColorStop(1, 'rgba(2,5,11,0.88)'); c.fillStyle = G; c.fillRect(r.x, end - 24, r.w, r.h);
        }, 'map');
        /* the gas: every point is the same amount of it */
        ctx.save(); n = K.clamp(150 * (p / 1500) * Math.pow(1600 / i, 3) * r.w / 120 * len / 200, 1, 520); var s = Math.max(2, 0.026 * 105 * i / 1600), wide = 0.26 - 0.13 * kind;
        ctx.strokeStyle = '#C9F1FF'; ctx.lineCap = 'round'; ctx.lineWidth = K.clamp(r.w / 95, 1.2, 2.6);
        for (k = 0; k < n; k++) {
          var u = (L.rnd(k, 1) + way * 105 / len) % 1, y = u * len, w = L.rnd(k, 2) * 2 * Math.PI, z = Math.sqrt(L.rnd(k, 3)), x0 = Math.cos(w) * ((90 + 45 * z) * (1 - kind) + 62 * z * kind) * q, d = (L.rnd(k, 4) - 0.5) * 2 * wide, y0 = yd + Math.sin(w) * ((40 + 20 * z) * (1 - kind) + 22 * z * kind) * q;
          ctx.globalAlpha = 0.85 * Math.min(1, u * 8) * Math.min(1, (1 - u) * 4) * Math.min(1, n - k); ctx.beginPath(); ctx.moveTo(x + x0 + d * y, y0 + y); ctx.lineTo(x + x0 + d * (y - s), y0 + y - s); ctx.stroke();
        }
        ctx.restore();
        /* the thrust, and what weighs as much */
        var big = F < 0.9995 ? K.fmt(F * 1000, 0) + ' מיליניוטון' : K.fmt(F, 1) + ' ניוטון', m = Math.round(F / SHEET), sheets = F / SHEET < 0.75 ? 'פחות מדף נייר' : m < 2 ? 'כמו דף נייר אחד' : 'כמו ' + m + ' דפי נייר', top = r.y + 13, step = low ? 16 : 19;
        R.word(ctx, 'דחף', x, top, '#FFFFFF', K.SMALL, true); R.word(ctx, big, x, top + step, '#FFFFFF', bold, true); R.word(ctx, sheets, x, top + 2 * step, '#FFFFFF', K.SMALL, true);
        var A = K.fmt(v / 1000, 1) + ' ק"מ בשנייה', B = K.fmt(flow * 1e6, flow * 1e6 < 9.95 ? 1 : 0) + ' מ"ג בשנייה', bot = r.y + r.h - 12;
        if (low) { R.word(ctx, A, x, bot - 17, '#FFFFFF', K.SMALL, true); R.word(ctx, B, x, bot, '#FFFFFF', K.SMALL, true); }
        else { R.word(ctx, 'מהירות הגז', x, bot - 56, '#FFFFFF', K.SMALL, true); R.word(ctx, A, x, bot - 38, '#FFFFFF', bold, true); R.word(ctx, 'כמות הגז', x, bot - 18, '#FFFFFF', K.SMALL, true); R.word(ctx, B, x, bot, '#FFFFFF', bold, true); }
      });
    }
    function graph(ctx, p, i) {
      var P = axes(ctx), r = rad(P), F = force(p, i), W = P.x1 - P.x0, f = 'px "Noto Sans Hebrew", sans-serif', k = K.clamp(W / 420, 1, 1.4), small = '600 ' + 12 * k + f, bold = '700 ' + 13 * k + f, on = REAL.filter(is)[0], at = [P.X(i), P.Y(F)], amber = C.you.slice(0, 7), grey = C.muted.slice(0, 7);
      function word(s, x, y, color, font) { var w = L.wide(ctx, s, font); ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fillRect(x - w - 3, y - 8 * k, w + 6, 16 * k); ctx.restore(); K.text(ctx, s, x, y, color, font, 'right', true); }
      /* a weight that everybody knows */
      var paper = 'משקל של דף נייר', py = P.Y(SHEET); K.line(ctx, P.x0, py, P.x1, py, grey + '77', 1.2, [2, 5]);
      L.area(ctx, L.trace(P, function (x) { return force(p, x); }, 1000, 10000, 40), P.y1, amber + '14'); L.curve(ctx, L.trace(P, function (x) { return force(p, x); }, 1000, 10000, 40), C.you, 2.6);
      K.line(ctx, P.x0, at[1], at[0], at[1], amber + '88', 1.3, [3, 4]); K.line(ctx, at[0], P.y1, at[0], at[1], amber + '88', 1.3, [3, 4]);
      word(paper, P.x0 + 6 + L.wide(ctx, paper, K.NUMS), py + 11, C.muted, K.NUMS);
      REAL.forEach(function (e, j) {
        var c = spot(P, e), z = 2 * r / e[5][2], me = on === e, s = K.fmt(e[1] / 1000, 1).replace('.0', '') + ' קו"ט', w = Math.max(L.wide(ctx, e[0], small), L.wide(ctx, s, bold)), x = c[0] + r + 6 + w, y = c[1]; if (j === 1) { x = Math.max(P.x0 + w + 3, Math.min(c[0] + w / 2, spot(P, REAL[2])[0] - r - 5)); y -= r + (P.y1 - P.y0 < 150 ? 20 : 26) * k; }          // the name of the second engine stands over it: beside it there is no room
        R.inside(ctx, { x: c[0] - r, y: c[1] - r, w: 2 * r, h: 2 * r }, function () { L.rect(ctx, c[0] - r, c[1] - r, 2 * r, 2 * r, '#05070d'); R.pic(ctx, 'engine-' + e[4], { x: c[0] - r - e[5][0] * z, y: c[1] - r - e[5][1] * z, w: z, h: z * 0.755 }, api); }, r);
        ctx.save(); ctx.strokeStyle = me || hand.hover === grips[j] ? C.you : C.muted; ctx.lineWidth = me ? 3 : 1.6; ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, 7); ctx.stroke(); ctx.restore();
        word(e[0], x - (w - L.wide(ctx, e[0], small)) / (j === 1 ? 2 : 1e9), y - 8 * k, C.muted, small); word(s, x - (w - L.wide(ctx, s, bold)) / (j === 1 ? 2 : 1e9), y + 8 * k, me ? C.you : C.text, bold);
      });
      if (!on) { var near = hand.hover === dot || hand.held === dot; K.dot(ctx, at[0], at[1], 7, C.you); ctx.save(); ctx.strokeStyle = C.you; ctx.globalAlpha *= near ? 0.95 : hand.used ? 0.4 : 0.7; ctx.lineWidth = near ? 2 : 1.4; ctx.setLineDash(near ? [] : [3, 4]); ctx.beginPath(); ctx.arc(at[0], at[1], near ? 17 : 14, 0, 7); ctx.stroke(); ctx.restore(); }
      /* what it means for a satellite */
      var right = P.x1 - 4, y = P.y0 + 10 * k, high = P.y1 - P.y0 > 190, x = right; word('ללוויין של טון, ל-1,000 מ\'/ש', right, y, C.muted, small);
      [['דלק', K.fmt(fuel(i), 0) + ' ק"ג'], ['זמן', H.span(1e6 / F)]].forEach(function (q, j) {
        var w = L.wide(ctx, q[0], small) + 7; y += j && !high ? 0 : 18 * k; if (high) x = right; word(q[0], x, y, C.muted, small); word(q[1], x - w, y, C.you, bold); x -= w + L.wide(ctx, q[1], bold) + 14;
      });
    }
  });
})();
