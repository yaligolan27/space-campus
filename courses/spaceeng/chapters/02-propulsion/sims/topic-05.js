/* Space engineering, chapter 2, topic 5: launchers. The gravity loss and the launch site; the stages, the way up and the steering are in c5-topic-05.js.
   Needs sims/00-kit.js (window.HN02) and the course kit (window.ApolloKit). Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02, D2R = Math.PI / 180;

  /* =====================================================================================
     1. The gravity loss: a launcher with one stage climbs straight up, at different thrust-to-weight ratios. Beside it its speed, with gravity and without it: the distance between the two
        lines is 9.8 m/s for every second of burning, so the end of the burn always lies on one straight line, and the reader pulls it along that line.
     ===================================================================================== */
  Campus.sim('t5-gravity', function (host, api) {
    var L = window.Lab, R = window.Real, N = window.Nozzle, V = window.Launcher, C = api.colors, red = C.bad || C.d, cv = N.sheet(api, 1, 0.6, 0.5);
    var CEX = 3000, RAT = 4, G = H.G0, IDEAL = CEX * Math.log(RAT), TANK = 10, TALL = V.BELLS + V.FOOT + TANK + V.NOSE;      // speed of the exhaust; mass at the start / at the end; metres of the tanks and of the whole launcher
    var FAST = 50, mode = 'f', u = 0, run = false, wait = 0, since = 0, clock = 0;                                             // u = the part of the burn that the scene shows; one second here is 50 of the flight
    var tw = api.slider({ label: 'יחס הדחף למשקל', min: 1, max: 4, step: 0.05, value: 1.3, digits: 2, onInput: function () { if (mode === 'hover') mc.set('f'); stand(); wait = 0.7; } });
    var mc = api.choice({ label: 'איך המנוע דוחף', options: [{ value: 'f', label: 'דחף קבוע' }, { value: 'hover', label: 'ריחוף במקום' }], value: 'f', onChange: function (v) { mode = v; light(); } });
    api.button('הדלקה', function () { light(); });
    var out = L.say(api);
    api.note('משגר עם שלב אחד עולה ישר למעלה, בלי אוויר. מהירות הפליטה שלו 3,000 מטר בשנייה, ו-75% מהמסה שלו דלק. החץ הירוק הוא הדחף, והאדום הוא המשקל, שקטן ככל שהדלק נשרף. בגרף, המרחק בין שני הקווים גדל ב-9.8 מטר בשנייה בכל שנייה של בעירה. בסימולציה הזמן רץ פי 50.');
    api.onState(function (s) { if (s.tw) tw.set(s.tw); if (s.mode && s.mode !== mode) mc.set(s.mode); light(); if (s.at != null) { u = s.at; run = false; } });      // at: a moment, as a part of the burn
    api.keeps(function () { return u; }, function (v) { u = v; run = v > 0 && v < 1 && !H.STILL; wait = 0; }, true);
    function stand() { u = 0; run = false; wait = 0; api.redraw(); }                    // on the ground, before the start
    function light() { u = H.STILL ? 1 : 0; run = !H.STILL; wait = since = 0; api.redraw(); }
    /* the burn: how long it is, and after s seconds the part of the mass that is left, the speed without gravity (m/s), the height (m) */
    function burn() {
      var a = tw.value * G; if (mode === 'hover') return { tb: CEX / G * Math.log(RAT), m: function (s) { return Math.exp(-G * s / CEX); }, v: function (s) { return G * s; }, h: function (s) { return 9 * L.ease(s / 24); } };
      return { tb: (1 - 1 / RAT) * CEX / a, m: function (s) { return 1 - a * s / CEX; }, v: function (s) { return -CEX * Math.log(1 - a * s / CEX); }, h: function (s) { var x = a * s / CEX; return CEX * CEX / a * ((1 - x) * Math.log(1 - x) + x) - G * s * s / 2; } };
    }
    L.alive(api, function (dt) {
      if (wait > 0 && !hand.held) { wait -= dt; if (wait <= 0) light(); return false; }
      if (!run) return false; clock += dt; since += dt;
      u += dt * FAST * K.clamp(0.06 + since / 0.9, 0, 1) / burn().tb; if (u >= 1) { u = 1; run = false; }       // the first metres are slower, so that the start is seen
    });
    function parts() { var w = K.clamp(cv.w * 0.3, 108, cv.h * 0.62); return [{ x: 0, y: 0, w: w, h: cv.h }, { x: w + 6, y: cv.low ? 4 : 0, w: cv.w - w - 6, h: cv.h - (cv.low ? 4 : 0) }]; }
    function axes(ctx) { return L.graph(ctx, parts()[1], { x: [0, 440], y: [0, 4900], xt: [0, 100, 200, 300, 400], yt: [0, 1000, 2000, 3000, 4000], xn: 'שניות מההמראה', yn: 'מהירות (מ\'/ש)' }, C); }
    function longest() { return (1 - 1 / RAT) * CEX / G; }                              // seconds of burning when the thrust only just lifts the launcher
    var hand = api.grab(cv, [{ at: function () { var P = axes(null), T = burn().tb; return [P.X(T), P.Y(burn().v(T) - G * T)]; }, off: function () { return mode === 'hover'; },
      set: function (x) { tw.set(longest() / K.clamp(axes(null).XI(x), longest() / 4, longest())); }, end: function () { light(); } }], { hint: 'גררו את הנקודה' });
    api.onDraw(function () {
      var ctx = cv.ctx, two = parts(), B = burn(), s = u * B.tb; ctx.clearRect(0, 0, cv.w, cv.h);
      scene(ctx, two[0], B, s);
      graph(ctx, B, s);
      out(mode === 'hover'
        ? 'המשגר מרחף במקום ' + H.span(B.tb) + ', עד שהדלק נגמר. כל ' + K.fmt(IDEAL, 0) + ' המטרים בשנייה שהדלק נתן הלכו על הכבידה, והמשגר נשאר <b>בלי מהירות בכלל</b>.'
        : 'הדלק נשרף ב-' + K.fmt(B.tb, 0) + ' שניות. בלי כבידה המשגר היה מגיע ל-' + K.fmt(IDEAL, 0) + ' מטר בשנייה, והוא מגיע ל-' + K.fmt(IDEAL - G * B.tb, 0) + '. הכבידה לקחה <b>' + K.fmt(G * B.tb, 0) + ' מטר בשנייה</b>, ' + K.fmt(G * B.tb / IDEAL * 100, 0) + '%.');
    });
    /* the launcher in its sky, as high as it is; beside it the thrust and the weight, on one scale */
    function scene(ctx, r, B, s) {
      var im = V.sheet(api), k = Math.min((r.h - 30) / (TALL + 10.7), r.w / 12), x = r.x + r.w * 0.37, up = B.h(s), ground = r.h - 2.9 * k, fly = Math.min(r.h - 10.5 * k, r.h * 0.25 + TALL * k), rise = Math.min(up, (ground - fly) / k), fire = run || (u > 0 && u < 1) || (u >= 1 && mode === 'hover'), plate = { 'in': r, h: 20 };
      R.inside(ctx, r, function () {
        N.sky(ctx, r, up / 1000, api, 0.96); N.shade(ctx, r, 40);
        var y1 = ground - rise * k, base = y1 - V.BELLS * k, yb = base - V.FOOT * k, yt = yb - TANK * k, sink = (up - rise) * k, m = B.m(s);
        if (im) {
          if (sink < 4 * k) V.put(ctx, im, 'pad', x, ground + sink, k);
          if (fire) V.fire(ctx, x, y1, 3.1 * k, 9 * k, clock, H.pAir(up / 1000));
          V.put(ctx, im, 'nine', x, base, k); V.put(ctx, im, 'skirt', x, base, k); V.tanks(ctx, im, x, yb + 0.3, yt, k, K.clamp((m - 1 / RAT) / (1 - 1 / RAT), 0, 1), V.low(CEX / G), C.b, C.a); V.put(ctx, im, 'nose', x, yt + 0.3, k);
        }
        var ax = r.x + r.w * 0.75, y0 = y1 - TALL * k * 0.36, q = (fly - TALL * k * 0.36 - r.y - 46) / 4.05, a = mode === 'hover' ? m : tw.value, line = K.clamp(r.w / 40, 3, 6);
        if (u < 1 || fire) { R.arrow(ctx, ax, y0 - 1, ax, y0 - Math.max(9, a * q), C.c, line); L.pill(ctx, 'דחף', ax, y0 - Math.max(9, a * q) - 13, C.c, plate); }
        R.arrow(ctx, ax, y0 + 1, ax, y0 + Math.max(9, m * q), red, line); L.pill(ctx, 'משקל', ax, y0 + Math.max(9, m * q) + 13, red, plate);
        R.word(ctx, u <= 0 ? 'לפני השיגור' : mode === 'hover' ? 'מרחף במקום' : 'גובה ' + (up < 999.5 ? K.fmt(up, 0) + ' מטר' : K.fmt(up / 1000, 0) + ' ק"מ'), r.x + r.w / 2, 13, '#FFFFFF', K.SMALL, true);
      });
    }
    /* the speed with gravity and without it: both lines are always whole, and in the flight a point runs along them */
    function graph(ctx, B, s) {
      var P = axes(ctx), T = B.tb, hov = mode === 'hover', now = run || (u > 0 && u < 1) ? s : T, big = K.clamp((P.x1 - P.x0) / 15, 15, 26), bold = '700 ' + Math.round(big) + 'px "Noto Sans Hebrew", sans-serif', k;
      function real(t) { return hov ? 0 : B.v(t) - G * t; }
      function word(t, x, y, color, font, high) { var w = L.wide(ctx, t, font); ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fillRect(x - w - 3, y - high / 2, w + 6, high); ctx.restore(); K.text(ctx, t, x, y, color, font, 'right', true); }
      /* what gravity has taken, every twenty seconds */
      ctx.save(); ctx.globalAlpha *= 0.42; for (k = 20; k < now - 6; k += 20) K.line(ctx, P.X(k), P.Y(B.v(k)), P.X(k), P.Y(real(k)), red, 1.4); ctx.restore();
      /* the line on which every burn ends */
      if (!hov) { ctx.save(); ctx.globalAlpha *= 0.75; L.curve(ctx, [[P.X(longest() / 4), P.Y(IDEAL - G * longest() / 4)], [P.X(longest()), P.Y(IDEAL - G * longest())]], C.muted, 1.4, [1.5, 5]); ctx.restore(); }
      if (now < T) { ctx.save(); ctx.globalAlpha *= 0.3; L.curve(ctx, L.trace(P, B.v, 0, T), C.c, 2.5, [7, 5]); L.curve(ctx, L.trace(P, real, 0, T), C.you, 3.2); ctx.restore(); }
      L.curve(ctx, L.trace(P, B.v, 0, now), C.c, 2.5, [7, 5]); L.curve(ctx, L.trace(P, real, 0, now), C.you, 3.2);
      /* the distance between them now, and in the end */
      var x = P.X(now), ya = P.Y(B.v(now)), yz = P.Y(real(now)), end = P.X(T), ye = P.Y(hov ? 0 : IDEAL - G * T);
      if (yz - ya > 3) { K.line(ctx, x, ya, x, yz, red, 2.6); K.line(ctx, x - 5, ya, x + 5, ya, red, 2.6); }
      var t1 = 'הכבידה לקחה', t2 = K.fmt(G * now, 0) + ' מ\'/ש', w = Math.max(L.wide(ctx, t1, K.SMALL), L.wide(ctx, t2, bold)), right = hov ? end - 12 : end + 12 + 9 * K.clamp((tw.value - 1.6) / 0.8, 0, 1) + w,      // beside a short distance it leaves room for the ring of the point too
        mid = hov ? P.Y(1500) : Math.max((P.Y(IDEAL) + ye) / 2, P.Y(IDEAL) + big * 0.55 + 6);
      word(t1, right, mid - big * 0.55, red, K.SMALL, 16); word(t2, right, mid + big * 0.55, red, bold, big + 2);
      word('בלי כבידה', Math.min(P.x1, end + L.wide(ctx, 'בלי כבידה', K.SMALL) / 2), P.Y(IDEAL) - 13, C.c, K.SMALL, 16);
      var low = 0; while (!hov && low < T && real(low) < 620) low += 2; var name = 'עם כבידה'; word(name, hov ? end - 12 : P.X(low) + 10 + L.wide(ctx, name, K.SMALL), hov ? P.Y(0) - 13 : P.Y(430), C.you, K.SMALL, 16);
      if (now < T) K.dot(ctx, x, ya, 3.6, C.c); K.dot(ctx, x, yz, 6, C.you); if (now >= T && !hov) hand.paint(ctx);
    }
  });

  /* =====================================================================================
     2. The launch site: what Earth's rotation gives in the launch direction, and the inclination you get.
     ===================================================================================== */
  var SITES = [   // [name, latitude, longitude]
    ['קורו, גיאנה הצרפתית', 5.2, -52.8],
    ['ונצ\u05f3אנג, סין', 19.6, 110.9],
    ['כף קנוורל, פלורידה', 28.5, -80.6],
    ['ונדנברג, קליפורניה', 34.7, -120.6],
    ['בייקונור, קזחסטן', 45.6, 63.3]
  ];
  /* A point at angular distance d (deg) from (lat, lon) along the azimuth az (deg from north, clockwise). */
  function along(lat, lon, az, d) {
    var p = lat * D2R, a = az * D2R, s = d * D2R;
    var p2 = Math.asin(Math.sin(p) * Math.cos(s) + Math.cos(p) * Math.sin(s) * Math.cos(a));
    var l2 = lon + Math.atan2(Math.sin(a) * Math.sin(s) * Math.cos(p), Math.cos(s) - Math.sin(p) * Math.sin(p2)) / D2R;
    return [p2 / D2R, l2];
  }
  Campus.sim('t5-site', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.1 : 0.5), si = 2;
    var sc = api.choice({ label: 'אתר השיגור', options: SITES.map(function (s, k) { return { value: k, label: s[0].split(',')[0] }; }), value: 2, onChange: function (v) { si = +v; } });
    var sa = api.slider({ label: 'כיוון השיגור, מהצפון', min: 0, max: 359, step: 1, value: 90, unit: 'מעלות', digits: 0 });
    var out = api.readout();
    api.note('90 מעלות הם מזרח, 180 דרום ו-270 מערב. הקו הצהוב: המישור של המסלול שמתקבל, כפי שהוא עובר מעל כדור הארץ. החץ הכתום: המהירות שהקרקע כבר נותנת למשגר, מזרחה.');
    api.onState(function (s) { if (s.site != null) { si = s.site; sc.set(s.site); } if (s.az != null) sa.set(s.az); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, S = SITES[si], lat = S[1], lon = S[2], az = sa.value;
      ctx.clearRect(0, 0, w, h);
      var R = nar ? Math.min(w * 0.42, h * 0.3, Math.max(50, (h - 176) / 2)) : Math.min(h * 0.44, w * 0.24), gx = nar ? w / 2 : w * 0.3, gy = nar ? R + 14 : h / 2;
      var G = K.globe(ctx, gx, gy, R, C, { lat0: lat * 0.6, lon0: lon + 15 });
      var eq = [], k; for (k = -180; k <= 180; k += 3) eq.push([0, k]);
      G.path(eq, C.c + 'aa', 1.5, { dash: [4, 4] });
      var orb = []; for (k = -180; k <= 180; k += 2) orb.push(along(lat, lon, az, k));
      G.path(orb, C.you, 2.5, { back: C.you + '40' });
      var s0 = G.P(lat, lon), sE = G.P.apply(null, along(lat, lon, 90, 16 * Math.cos(lat * D2R))), dir = G.P.apply(null, along(lat, lon, az, 16));
      K.arrow(ctx, s0.x, s0.y, sE.x, sE.y, C.a, 3);
      K.arrow(ctx, s0.x, s0.y, dir.x, dir.y, C.you, 3);
      K.dot(ctx, s0.x, s0.y, 6, C.text); K.dot(ctx, s0.x, s0.y, 3.5, C.b);
      var inc = Math.acos(K.clamp(Math.cos(lat * D2R) * Math.sin(az * D2R), -1, 1)) / D2R;
      var vr = H.V_EQ * Math.cos(lat * D2R), help = vr * Math.sin(az * D2R);
      /* the help from the ground, as a bar from -465 to +465 */
      var bx = nar ? 24 : w * 0.6, bw = nar ? w - 48 : w * 0.36, by = nar ? gy + R + 40 : h * 0.3, mid = bx + bw / 2, X = function (v) { return mid + v / H.V_EQ * bw / 2; };
      K.text(ctx, 'המהירות שהקרקע נותנת בכיוון השיגור', bx + bw, by - 18, C.muted, K.SMALL, 'right', true);
      H.rect(ctx, bx, by, bw, 14, C.line + '44');
      H.rect(ctx, Math.min(mid, X(help)), by, Math.abs(X(help) - mid), 14, help >= 0 ? C.a : (C.bad || C.d));
      K.line(ctx, mid, by - 4, mid, by + 18, C.muted, 1);
      K.text(ctx, '+465', bx + bw, by + 30, C.muted, K.NUMS, 'right'); K.text(ctx, '0', mid, by + 30, C.muted, K.NUMS, 'center'); K.text(ctx, '−465', bx, by + 30, C.muted, K.NUMS, 'left');
      K.text(ctx, (help >= 0 ? '+' : '') + K.fmt(help, 0) + ' מ\'/ש', K.clamp(X(help), bx + 40, bx + bw - 40), by + 50, help >= 0 ? C.a : (C.bad || C.d), K.LABEL, 'center', true);
      var iy = by + 88;
      K.text(ctx, 'הנטייה של המסלול: ' + K.fmt(inc, 1) + '°', bx + bw, iy, C.you, K.LABEL, 'right', true);
      K.text(ctx, 'הנטייה הקטנה ביותר מכאן: ' + K.fmt(lat, 1) + '°', bx + bw, iy + 22, C.muted, K.SMALL, 'right', true);
      var txt = 'מ' + S[0] + ', קו רוחב ' + K.fmt(lat, 1) + '°, הקרקע נעה מזרחה ב-' + K.fmt(vr, 0) + ' מטר בשנייה. ';
      if (help > 5) txt += 'בכיוון הזה המשגר מקבל ממנה <b>' + K.fmt(help, 0) + '</b> מטר בשנייה במתנה, ומגיע לנטייה של ' + K.fmt(inc, 1) + '°.';
      else if (help < -5) txt += 'בכיוון הזה הוא צריך קודם לבטל אותה: <b>' + K.fmt(-help, 0) + '</b> מטר בשנייה נוספים, למסלול בנטייה של ' + K.fmt(inc, 1) + '°.';
      else txt += 'בכיוון הזה הסיבוב כמעט לא עוזר ולא מפריע: מסלול קוטבי, בנטייה של ' + K.fmt(inc, 1) + '°.';
      out.set(txt);
    });
  });
})();
