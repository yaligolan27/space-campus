/* Chapter 10, topic 4: synthetic aperture radar. Looking sideways, the Doppler shift along the pass, the synthetic aperture,
   and the swath of Sentinel-1 on the map (2D / 3D). */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH10, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var S1 = H.S1;                                   // Sentinel-1: 693 km, C band 5.55 cm, antenna 12.3 x 0.821 m [f27, f28]
  var V_SAT = H.vOrb(S1.h);                        // km/s, 7.50 [f33]
  var EL_HALF = S1.lam / S1.W / 2 * R2D;           // deg, half the elevation beamwidth of the 0.821 m antenna height (1.94)
  var IW_LOOK = [H.sideGeom(S1.h, S1.incNear).look, H.sideGeom(S1.h, S1.incFar).look];   // deg, 26.0 to 40.4 [f32]
  var DR_CELL = 3;                                 // m, a slant-range cell (50 MHz of bandwidth) for the readout of t4-side
  var LOOK_MAX = 50;                               // deg, the largest look angle in t4-side

  /* Ground angle (rad, signed: positive to the right) where a ray at the look angle (deg, signed) meets the Earth. */
  function gAt(look) { var g = H.sideFromLook(S1.h, Math.abs(look)); return (look < 0 ? -1 : 1) * (g ? g.ground / K.RE : 0); }
  /* A point on the Earth's surface, ground distance d (km) from (lat, lon) along the bearing brg (deg from north). */
  function dest(lat, lon, brg, d) {
    var p1 = lat * D2R, b = brg * D2R, dl = d / K.RE;
    var p2 = Math.asin(Math.sin(p1) * Math.cos(dl) + Math.cos(p1) * Math.sin(dl) * Math.cos(b));
    var l2 = lon * D2R + Math.atan2(Math.sin(b) * Math.sin(dl) * Math.cos(p1), Math.cos(dl) - Math.sin(p1) * Math.sin(p2));
    return [p2 * R2D, K.wrap(l2 * R2D)];
  }
  /* Bearing (deg from north) from point a to point b, both [lat, lon]. */
  function bearing(a, b) {
    var p1 = a[0] * D2R, p2 = b[0] * D2R, dl = (b[1] - a[1]) * D2R;
    return Math.atan2(Math.sin(dl) * Math.cos(p2), Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl)) * R2D;
  }
  /* A small satellite marker with solar panels. */
  function sat(ctx, x, y, color, s) {
    s = s || 1;
    ctx.save(); ctx.translate(x, y); ctx.fillStyle = color;
    ctx.fillRect(-4 * s, -4 * s, 8 * s, 8 * s);
    ctx.globalAlpha = 0.8; ctx.fillRect(-15 * s, -2.5 * s, 9 * s, 5 * s); ctx.fillRect(6 * s, -2.5 * s, 9 * s, 5 * s);
    ctx.restore();
  }

  /* =====================================================================================
     1. Looking sideways. A cut through the Earth across the orbit, to scale. Rings of equal slant range show why a radar
        that looks straight down mixes the two sides, and how a slant-range cell stretches on the ground near nadir.
     ===================================================================================== */
  Campus.sim('t4-side', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.54);
    var look = api.slider({ label: 'זווית מבט', min: 0, max: LOOK_MAX, step: 0.1, value: 32.9, unit: '°', digits: 1 });
    var nadir = api.toggle({ label: 'מבט ישר למטה, לשני הצדדים', value: false });
    var out = api.readout();
    api.note('חתך דרך כדור הארץ, בניצב למסלול, בקנה מידה: גובה 693 ק"מ, כמו Sentinel-1. הקשתות המקווקוות הן טבעות של טווח משופע שווה, כל 50 ק"מ. הרצועה הירוקה היא רצועת הצילום הרחבה (IW) של Sentinel-1.');
    api.onState(function (s) { if (s.look != null) look.set(s.look); if (s.nadir != null) nadir.set(!!s.nadir); });
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480, m = nar ? 10 : 24, x0 = -460, x1 = 960;
      var k = Math.min((w - 2 * m) / (x1 - x0), (h - (nar ? 64 : 76)) / (S1.h + 75));
      return { k: k, cx: m - x0 * k + ((w - 2 * m) - (x1 - x0) * k) / 2, ys: nar ? 30 : 36, nar: nar };
    }
    function gp(L, g) { return [L.cx + K.RE * Math.sin(g) * L.k, L.ys + (K.RE + S1.h - K.RE * Math.cos(g)) * L.k]; }
    var hand = api.grab(cv, [{ color: C.you, at: function () { return gp(lay(), gAt(look.value)); },
      set: function (x, y) { var L = lay(); look.set(H.step(api.nearest(function (p) { return gp(L, gAt(p)); }, 0, LOOK_MAX, 100, x, y), 0.1, 0, LOOK_MAX)); } }],
      { hint: 'גררו את נקודת הפגיעה של האלומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), nar = L.nar, k = L.k, phi = look.value, nd = nadir.value, j, a;
      ctx.clearRect(0, 0, w, h);
      var ecx = L.cx, ecy = L.ys + (K.RE + S1.h) * k, ER = K.RE * k;
      /* the Earth */
      ctx.save(); var gr = ctx.createRadialGradient(ecx, ecy, ER * 0.96, ecx, ecy, ER);
      gr.addColorStop(0, C.a + '05'); gr.addColorStop(1, C.a + '30'); ctx.fillStyle = gr;
      ctx.beginPath(); ctx.arc(ecx, ecy, ER, 0, TAU); ctx.fill();
      ctx.strokeStyle = C.a + '99'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
      /* the IW swath of Sentinel-1 on the ground */
      ctx.save(); ctx.strokeStyle = C.c + 'aa'; ctx.lineWidth = 5; ctx.beginPath();
      ctx.arc(ecx, ecy, ER, -Math.PI / 2 + gAt(IW_LOOK[0]), -Math.PI / 2 + gAt(IW_LOOK[1])); ctx.stroke(); ctx.restore();
      var iw = gp(L, (gAt(IW_LOOK[0]) + gAt(IW_LOOK[1])) / 2), gm = gp(L, gAt(phi) / 2), gy = gm[1] + (nar ? 22 : 26);      // gm, gy: where the ground range has its name; IW goes under it when the two meet
      K.text(ctx, 'IW', iw[0] + 4, iw[1] + 16 + (!nd && Math.abs(gm[0] - iw[0] - 4) < 48 && Math.abs(gy - iw[1] - 16) < 16 ? 22 : 0), C.c, K.NUMS);
      /* rings of equal slant range, every 50 km, where they cut the ground */
      var Rs = K.RE + S1.h, S, g, p, ang, dl;
      for (S = 700; S <= 1250; S += 50) {
        g = Math.acos(K.clamp((K.RE * K.RE + Rs * Rs - S * S) / (2 * K.RE * Rs), -1, 1));
        [g, -g].forEach(function (gg) {
          p = gp(L, gg); if (p[0] < 2 || p[0] > w - 2) return;
          ang = Math.atan2(p[1] - L.ys, p[0] - L.cx); dl = 14 / (S * k);
          ctx.save(); ctx.strokeStyle = C.muted + '99'; ctx.setLineDash([2, 3]); ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(L.cx, L.ys, S * k, ang - dl, ang + dl); ctx.stroke(); ctx.restore();
          K.dot(ctx, p[0], p[1], 1.8, C.muted);
        });
      }
      /* the beam */
      var a1 = nd ? -Math.max(phi, 4) - EL_HALF : phi - EL_HALF, a2 = nd ? Math.max(phi, 4) + EL_HALF : phi + EL_HALF;
      var q1 = gp(L, gAt(a1)), q2 = gp(L, gAt(a2));
      H.fill(ctx, [[L.cx, L.ys], q1, q2], C.a + (nd ? '22' : '38'));
      if (nd) { var pts = []; for (j = 0; j <= 40; j++) pts.push(gp(L, gAt(a1 + (a2 - a1) * j / 40))); H.fill(ctx, [[L.cx, L.ys]].concat(pts), C.a + '22'); }
      K.line(ctx, L.cx, L.ys, q1[0], q1[1], C.a + '99', 1); K.line(ctx, L.cx, L.ys, q2[0], q2[1], C.a + '99', 1);
      /* nadir line */
      var gn = gp(L, 0);
      K.line(ctx, L.cx, L.ys, gn[0], gn[1], C.muted, 1, [4, 4]);
      if (!nar) K.text(ctx, 'נדיר', gn[0], gn[1] + 14, C.muted, K.SMALL, 'center', true);
      var gh = gAt(phi), ph = gp(L, gh), geo = H.sideFromLook(S1.h, Math.max(phi, 0.001)) || { inc: 0, ground: 0, slant: S1.h };
      if (nd) {
        /* the same slant range on both sides */
        var pl = gp(L, -gh);
        ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.arc(L.cx, L.ys, geo.slant * k, Math.atan2(ph[1] - L.ys, ph[0] - L.cx) - 0.05, Math.atan2(pl[1] - L.ys, pl[0] - L.cx) + 0.05); ctx.stroke(); ctx.restore();
        K.line(ctx, L.cx, L.ys, ph[0], ph[1], C.you, 1.6); K.line(ctx, L.cx, L.ys, pl[0], pl[1], C.you, 1.6);
        K.dot(ctx, pl[0], pl[1], 5, C.c); K.dot(ctx, ph[0], ph[1], 5, C.b);
        K.tag(ctx, 'אותו טווח', L.cx, K.clamp(L.ys + geo.slant * k + 16, gn[1] + (nar ? 16 : 34), h - 12), C.d, K.SMALL, 'center', true);
      } else {
        /* slant range, ground range, look angle, incidence angle */
        K.line(ctx, L.cx, L.ys, ph[0], ph[1], C.you, 2);
        var mx = (L.cx + ph[0]) / 2, my = (L.ys + ph[1]) / 2;
        K.tag(ctx, 'טווח משופע', mx + (nar ? 6 : 14), my - 8, C.you, K.SMALL, 'left', true);
        ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(ecx, ecy, ER - 7, -Math.PI / 2, -Math.PI / 2 + gh); ctx.stroke(); ctx.restore();
        if (gh > 0.01) K.text(ctx, 'טווח קרקע', gm[0], gy, C.b, K.SMALL, 'center', true);
        if (phi > 2) {
          ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(L.cx, L.ys, 40, Math.PI / 2 - phi * D2R, Math.PI / 2); ctx.stroke(); ctx.restore();
          K.text(ctx, 'זווית מבט', L.cx - 8, L.ys + 30, C.text, K.SMALL, 'right', true);
          var up = Math.atan2(-Math.cos(gh), Math.sin(gh)), back = Math.atan2(L.ys - ph[1], L.cx - ph[0]);
          K.line(ctx, ph[0], ph[1], ph[0] + 34 * Math.cos(up), ph[1] + 34 * Math.sin(up), C.muted, 1, [3, 3]);
          ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(ph[0], ph[1], 26, back, up); ctx.stroke(); ctx.restore();
          if (ph[0] + 82 < w) K.text(ctx, 'זווית פגיעה', ph[0] + 10, ph[1] - 40, C.text, K.SMALL, 'left', true); else K.text(ctx, 'זווית פגיעה', w - 4, ph[1] - 46, C.text, K.SMALL, 'right', true);
        }
      }
      sat(ctx, L.cx, L.ys, C.text, nar ? 0.8 : 1);
      hand.paint(ctx);
      var t = 2 * geo.slant / K.C_LIGHT * 1000, dg = DR_CELL / Math.sin(Math.max(geo.inc, 0.3) * D2R);
      var inIW = phi >= IW_LOOK[0] - 0.05 && phi <= IW_LOOK[1] + 0.05;
      if (nd) out.set('במבט לשני הצדדים, כל טבעת טווח חותכת את הקרקע <b>בשתי נקודות</b>, אחת מכל צד של העקבה. הנקודות ב-' + fmt(geo.ground) + ' ק"מ משמאל ומימין נמצאות שתיהן ב-<b>' + fmt(geo.slant) + ' ק"מ</b> מהלוויין: ההדים שלהן מגיעים <b>באותו רגע</b>, והמכ"ם לא יודע מאיזה צד כל אחד בא. לכן SAR מביט רק לצד אחד.');
      else out.set('זווית מבט של <b>' + fmt(phi, 1) + '°</b> מהאנך. האלומה פוגעת בקרקע <b>' + fmt(geo.ground) + ' ק"מ</b> מהעקבה, בזווית פגיעה של <b>' + fmt(geo.inc, 1) + '°</b>' + (phi > 1 ? ' (גדולה מזווית המבט, בגלל העקמומיות)' : '') +
        '. הטווח המשופע: <b>' + fmt(geo.slant) + ' ק"מ</b>, וההד חוזר אחרי ' + fmt(t, 2) + ' מילי-שניות.' + (inIW ? ' זה בתוך רצועת IW של Sentinel-1.' : '') +
        ' תא של ' + DR_CELL + ' מ\' בטווח המשופע משתרע כאן על <b>' + (dg > 1000 ? 'יותר מקילומטר' : fmt(dg, dg < 10 ? 1 : 0) + ' מ\'') + '</b> על הקרקע' + (geo.inc < 15 ? ': ליד הנדיר הוא נמתח מאוד.' : '.'));
    });
  });

  /* =====================================================================================
     2. Doppler along the pass. Seen from above (range not to scale): the satellite slides past a point; the echo is
        shifted by 2 v_r / lambda while the point is in the beam. The shift runs almost in a straight line, + to -.
     ===================================================================================== */
  Campus.sim('t4-doppler', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.15 : 0.56);
    var XV = 6;                                         // km of track shown each side of the point
    var xs = api.slider({ label: 'מיקום הלוויין', min: -XV, max: XV, step: 0.05, value: -1.5, unit: 'ק"מ', digits: 2 });
    var r0 = api.slider({ label: 'טווח לנקודה', min: 400, max: 1200, step: 10, value: 850, unit: 'ק"מ', digits: 0 });
    var out = api.readout();
    api.note('מבט מלמעלה; המרחק לנקודה לא בקנה מידה, ומסלול הלוויין ישר. מהירות 7.5 ק"מ בשנייה, גל של 5.5 ס"מ ואנטנה באורך 12.3 מטר, כמו Sentinel-1. המספר על ציר ההיסט הוא בהרץ, מתוך תדר של 5.4 מיליארד הרץ.');
    api.onState(function (s) { if (s.x != null) xs.set(s.x); if (s.R != null) r0.set(s.R); });
    function foot() { return S1.lam * r0.value / S1.L; }                        // km, the beam on the ground along the track (3.83 at 850 km)
    function fd(x) { var vr = -V_SAT * x / Math.sqrt(x * x + r0.value * r0.value); return 2 * vr * 1000 / S1.lam; }   // Hz
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480;
      return { x0: nar ? 44 : 70, x1: w - (nar ? 12 : 30), yT: nar ? 30 : 34, yP: h * (nar ? 0.3 : 0.33),
        b: { x0: nar ? 44 : 70, x1: w - (nar ? 12 : 30), y0: h * (nar ? 0.42 : 0.48), y1: h - (nar ? 72 : 50), xmin: -XV, xmax: XV, ymin: -2000, ymax: 2000 }, nar: nar };
    }
    function xx(L, km) { return L.x0 + (L.x1 - L.x0) * (km + XV) / (2 * XV); }
    var hand = api.grab(cv, [
      { at: function () { var L = lay(); return [xx(L, xs.value), L.yT]; }, set: function (x) { var L = lay(); xs.set(H.step((x - L.x0) / (L.x1 - L.x0) * 2 * XV - XV, 0.05, -XV, XV)); } },
      { color: C.b, at: function () { var L = lay(), P = H.plot(L.b); return [P.X(xs.value), P.Y(K.clamp(fd(xs.value), -2000, 2000))]; },
        set: function (x) { var L = lay(), P = H.plot(L.b); xs.set(H.step(P.XI(x), 0.05, -XV, XV)); } }
    ], { hint: 'גררו את הלוויין לאורך המסלול' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), nar = L.nar, x = xs.value, F = foot(), inB = Math.abs(x) <= F / 2, f = fd(x), k;
      ctx.clearRect(0, 0, w, h);
      /* the track and the point */
      K.line(ctx, L.x0, L.yT, L.x1, L.yT, C.line, 1.2);
      K.text(ctx, 'מסלול', L.x1, L.yT - 16, C.muted, K.SMALL, 'right', true);
      var px = xx(L, 0), sx = xx(L, x);
      ctx.save(); ctx.fillStyle = C.a + '28'; ctx.fillRect(xx(L, x - F / 2), L.yP - 8, xx(L, x + F / 2) - xx(L, x - F / 2), 16); ctx.restore();
      H.fill(ctx, [[sx, L.yT], [xx(L, x - F / 2), L.yP], [xx(L, x + F / 2), L.yP]], C.a + '18');
      K.line(ctx, sx, L.yT, xx(L, x - F / 2), L.yP, C.a + '77', 1); K.line(ctx, sx, L.yT, xx(L, x + F / 2), L.yP, C.a + '77', 1);
      K.line(ctx, sx, L.yT, px, L.yP, inB ? C.you : C.muted, 1.4, [5, 4]);
      K.dot(ctx, px, L.yP, 6, inB ? C.you : C.muted);
      K.text(ctx, nar ? 'הנקודה' : 'נקודה על הקרקע, ' + fmt(r0.value) + ' ק"מ מהמסלול', px + 10, L.yP + 18, inB ? C.you : C.muted, K.SMALL, 'left', true);
      /* velocity, and its part along the line of sight */
      K.arrow(ctx, sx, L.yT, sx + 40, L.yT, C.text, 1.6);
      sat(ctx, sx, L.yT, C.text, nar ? 0.8 : 1);
      /* the Doppler curve: dashed where there is no echo (the point is outside the beam) */
      var o = L.b, P = H.plot(o), pin = [], pout1 = [], pout2 = [], q;
      H.frame(ctx, o, C);
      K.line(ctx, o.x0, P.Y(0), o.x1, P.Y(0), C.line, 1);
      ctx.save(); ctx.fillStyle = C.a + '14'; ctx.fillRect(P.X(-F / 2), o.y0, P.X(F / 2) - P.X(-F / 2), o.y1 - o.y0); ctx.restore();
      for (k = 0; k <= 240; k++) { q = -XV + 2 * XV * k / 240; var pt = P.at(q, fd(q)); if (q < -F / 2) pout1.push(pt); else if (q > F / 2) pout2.push(pt); else pin.push(pt); }
      H.curve(ctx, pout1, C.muted, 1.2, [4, 4]); H.curve(ctx, pout2, C.muted, 1.2, [4, 4]); H.curve(ctx, pin, C.b, 2.6);
      [-2000, -1000, 0, 1000, 2000].forEach(function (v) { if (!nar || v % 2000 === 0) K.text(ctx, (v > 0 ? '+' : '') + fmt(v), o.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right'); });
      for (k = -XV; k <= XV; k += 2) K.text(ctx, String(k), P.X(k), o.y1 + 13, C.muted, K.NUMS);
      K.text(ctx, 'מיקום הלוויין ביחס לנקודה, ק"מ', (o.x0 + o.x1) / 2, o.y1 + 31, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'היסט דופלר, הרץ', o.x1 - 6, o.y0 + 12, C.muted, K.SMALL, 'right', true);
      if (!nar) K.text(ctx, 'הנקודה באלומה', (P.X(-F / 2) + P.X(F / 2)) / 2, o.y1 - 10, C.a, K.SMALL, 'center', true);
      K.dot(ctx, P.X(x), P.Y(K.clamp(f, -2000, 2000)), 5, inB ? C.you : C.muted);
      hand.paint(ctx);
      var vr = -V_SAT * x / Math.sqrt(x * x + r0.value * r0.value) * 1000, half = V_SAT * 1000 / S1.L;
      var where = Math.abs(x) < 0.025 ? 'בדיוק מול הנקודה' : fmt(Math.abs(x), 2) + ' ק"מ ' + (x < 0 ? 'לפני' : 'אחרי') + ' הנקודה';
      out.set('הלוויין ' + where + '. ' + (Math.abs(x) < 0.025 ? 'המרחק לא משתנה ברגע זה, ו<b>ההיסט אפס</b>.' :
        'הוא ' + (vr > 0 ? 'מתקרב' : 'מתרחק') + ' ממנה ב-<b>' + fmt(Math.abs(vr), 1) + ' מטר בשנייה</b>, וההד חוזר בתדר ' + (f > 0 ? 'גבוה' : 'נמוך') + ' ב-<b>' + fmt(Math.abs(f)) + ' הרץ</b>.') +
        (inB ? '' : ' אבל הנקודה מחוץ לאלומה, <b>ואין ממנה הד</b>.') +
        ' האלומה מכסה ' + fmt(F, 1) + ' ק"מ לאורך המסלול. בזמן שהנקודה בתוכה, ההיסט יורד בקו כמעט ישר, מ-' + fmt(half) + ' הרץ כלפי מעלה עד ' + fmt(half) + ' הרץ כלפי מטה: טווח של <b>' + fmt(2 * half) + ' הרץ</b>, בכל מרחק.');
    });
  });

  /* =====================================================================================
     3. The synthetic aperture. Two point targets a few metres apart along the track, at the same range.
        Real antenna: a spot R lambda / D wide (kilometres). Synthetic: the echoes gathered along L = lambda R / D of track
        are combined, and the response is about D / 2 wide (sinc^2 with its first null at D / 2), whatever the range.
     ===================================================================================== */
  Campus.sim('t4-synth', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.1 : 0.52);
    var XW = 40;                                      // m, the azimuth window of the graph
    var dl = api.slider({ label: 'אורך האנטנה', min: 2, max: 15, step: 0.1, value: 12.3, unit: 'מ\'', digits: 1 });
    var r0 = api.slider({ label: 'טווח', min: 400, max: 1200, step: 10, value: 850, unit: 'ק"מ', digits: 0 });
    var sp = api.slider({ label: 'מרחק בין המטרות', min: 1, max: 30, step: 0.5, value: 8, unit: 'מ\'', digits: 1 });
    var real = api.toggle({ label: 'להשוואה: אנטנה אמיתית', value: true });
    var out = api.readout();
    api.note('הסכמה העליונה לא בקנה מידה. גל של 5.5 ס"מ (תחום C), מהירות 7.5 ק"מ בשנייה, וכדור הארץ שטוח. העיבוד אידיאלי: בפועל, אחרי עיבוד, הרזולוציה מעט שונה מ-D/2. הבהירות של שתי המטרות מתחברת בהספק.');
    api.onState(function (s) { if (s.D != null) dl.set(s.D); if (s.R != null) r0.set(s.R); if (s.s != null) sp.set(s.s); if (s.real != null) real.set(!!s.real); });
    function synL() { return S1.lam * r0.value / dl.value; }                    // km, the synthetic aperture = the beam on the ground
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480;
      if (cv.low) return { x0: w * 0.6, x1: w - 12, yT: 48, yP: 152, b: { x0: 14, x1: w * 0.55, y0: 30, y1: h - 52, xmin: -XW, xmax: XW, ymin: 0, ymax: 2.25 }, nar: false, low: true };
      return { x0: nar ? 14 : 30, x1: w - (nar ? 14 : 30), yT: nar ? 34 : 36, yP: h * (nar ? 0.27 : 0.3),
        b: { x0: nar ? 14 : 30, x1: w - (nar ? 14 : 30), y0: h * (nar ? 0.4 : 0.44), y1: h - (nar ? 82 : 62), xmin: -XW, xmax: XW, ymin: 0, ymax: 2.25 }, nar: nar };
    }
    var hand = api.grab(cv, [{ color: C.b, at: function () { var L = lay(), P = H.plot(L.b); return [P.X(sp.value / 2), L.b.y1 + 10]; },
      set: function (x) { var L = lay(), P = H.plot(L.b); sp.set(H.step(2 * P.XI(x), 0.5, 1, 30)); } }], { hint: 'גררו את המטרה הכתומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), nar = L.nar, D = dl.value, Ls = synL(), s = sp.value, res = D / 2, F = Ls * 1000, k;
      ctx.clearRect(0, 0, w, h);
      /* schematic: the satellite at several points along the synthetic aperture, all looking at the same spot */
      var Lmax = S1.lam * 1200 / 2, span = (L.x1 - L.x0) * 0.92, lp = span * Ls / Lmax, cx = (L.x0 + L.x1) / 2, n = 7, j;
      K.line(ctx, L.x0, L.yT, L.x1, L.yT, C.line, 1);
      for (j = 0; j < n; j++) { var sx = cx - lp / 2 + lp * j / (n - 1); K.line(ctx, sx, L.yT, cx, L.yP, C.a + '55', 1); sat(ctx, sx, L.yT, C.text + (j === (n - 1) / 2 ? '' : '88'), nar ? 0.55 : 0.7); }
      K.dot(ctx, cx, L.yP, 5, C.you);
      K.line(ctx, cx - lp / 2, L.yT - 16, cx + lp / 2, L.yT - 16, C.you, 1.6); K.line(ctx, cx - lp / 2, L.yT - 21, cx - lp / 2, L.yT - 11, C.you, 1.6); K.line(ctx, cx + lp / 2, L.yT - 21, cx + lp / 2, L.yT - 11, C.you, 1.6);
      K.text(ctx, 'מפתח סינתטי: ' + fmt(Ls, 1) + ' ק"מ', cx, L.yT - 28 < 8 ? 8 : L.yT - 28, C.you, K.SMALL, 'center', true);
      if (!nar) K.text(ctx, 'שתי מטרות, ' + fmt(r0.value) + ' ק"מ מהמסלול', L.low ? cx : cx + 12, L.yP + (L.low ? 20 : 2), C.muted, K.SMALL, L.low ? 'center' : 'left', true);
      /* the image along the track: brightness against position */
      var o = L.b, P = H.plot(o), syn = [], rl = [], x;
      K.text(ctx, 'התמונה לאורך המסלול', o.x1, o.y0 - 12, C.text, K.SMALL, 'right', true);
      H.frame(ctx, o, C);
      for (k = 0; k <= 400; k++) {
        x = -XW + 2 * XW * k / 400;
        syn.push([P.X(x), P.Y(Math.pow(H.sinc(Math.PI * (x - s / 2) / res), 2) + Math.pow(H.sinc(Math.PI * (x + s / 2) / res), 2))]);
        rl.push([P.X(x), P.Y(Math.pow(H.sinc(Math.PI * (x - s / 2) / F), 2) + Math.pow(H.sinc(Math.PI * (x + s / 2) / F), 2))]);
      }
      if (real.value) { H.curve(ctx, rl, C.d, 2, [6, 4]); K.text(ctx, nar ? 'אמיתית' : 'אנטנה אמיתית: כתם של ' + fmt(Ls, 1) + ' ק"מ', o.x0 + 8, P.Y(2) - 12, C.d, K.SMALL, 'left', true); }
      H.curve(ctx, syn, C.you, 2.4);
      for (k = -40; k <= 40; k += 10) { K.line(ctx, P.X(k), o.y1, P.X(k), o.y1 + 4, C.muted, 1); if (!nar || k % 20 === 0) K.text(ctx, String(k), P.X(k), o.y1 + 26, C.muted, K.NUMS); }
      K.text(ctx, 'מיקום לאורך המסלול, מטרים', (o.x0 + o.x1) / 2, o.y1 + 42, C.muted, K.SMALL, 'center', true);
      [[-s / 2, C.c], [s / 2, C.b]].forEach(function (q) { var X = P.X(q[0]); ctx.save(); ctx.fillStyle = q[1]; ctx.beginPath(); ctx.moveTo(X, o.y1 + 2); ctx.lineTo(X - 5, o.y1 + 11); ctx.lineTo(X + 5, o.y1 + 11); ctx.closePath(); ctx.fill(); ctx.restore(); });
      hand.paint(ctx);
      var sep = s >= res, secs = Ls / V_SAT;
      out.set('אנטנה של <b>' + fmt(D, 1) + ' מ\'</b> בטווח ' + fmt(r0.value) + ' ק"מ: כל נקודה נשארת באלומה לאורך <b>' + fmt(Ls, 1) + ' ק"מ</b> של מסלול, כ-' + fmt(secs, 2) + ' שניות. ' +
        'צירוף ההדים לאורך הקטע הזה פועל כמו אנטנה באורך הזה, והרזולוציה יוצאת כחצי אורך האנטנה האמיתית: <b>' + fmt(res, 1) + ' מ\'</b>. ' +
        'המטרות במרחק ' + fmt(s, 1) + ' מ\': ' + (sep ? '<b>שתי פסגות</b>.' : '<b>פסגה אחת</b>.') + (real.value ? ' האנטנה האמיתית, בלי הצירוף, רואה את כל החלון כפיקסל אחד.' : ''));
    });
  });

  /* =====================================================================================
     4. The swath from orbit: Sentinel-1 (693 km, 98.18 deg) looks to the right. On an ascending pass (heading north) the swath
        lies east of the track; on a descending pass, west. 2D map or 3D globe.
     ===================================================================================== */
  Campus.sim('t4-swath', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.78 : 0.58);
    var ORB = { a: K.RE + S1.h, e: 0, inc: S1.inc, node: 12, argp: 0, M0: 0 };
    var PER = K.period(ORB.a) / 60;                    // minutes, 98.6
    var tm = api.slider({ label: 'זמן מתחילת ההקפה', min: 0, max: 98.5, step: 0.5, value: 14, unit: 'דקות', digits: 1 });
    var side = api.choice({ label: 'האנטנה מביטה', value: 'R', options: [{ value: 'R', label: 'ימינה' }, { value: 'L', label: 'שמאלה' }] });
    var trail = api.toggle({ label: 'כל מה שצולם בהקפה', value: true });
    var out = api.readout();
    api.note('מסלול של Sentinel-1: גובה 693 ק"מ, נטייה 98.18°. הרצועה: 343 עד 617 ק"מ מהעקבה (מצב IW, ‏250 ק"מ). בפועל הלוויין לא מצלם כל הזמן, אלא לפי תוכנית; כאן הוא מצלם לאורך כל ההקפה. בתצוגת 3D גוררים כדי לסובב את הכדור, והזמן נשלט במחוון.');
    api.onState(function (s) { if (s.t != null) tm.set(s.t); if (s.side) side.set(s.side); if (s.trail != null) trail.set(!!s.trail); });
    var V = window.ApolloView.add(api, cv, { lat0: 30, lon0: 15 });
    var GN = H.sideGeom(S1.h, S1.incNear).ground, GF = H.sideGeom(S1.h, S1.incFar).ground;
    function sub(min) { return K.sub(ORB, min * 60); }
    function edges(min) {
      var a = sub(min), b = sub(min + 0.05), brg = bearing(a, b) + (side.value === 'R' ? 90 : -90);
      return { p: a, n: dest(a[0], a[1], brg, GN), f: dest(a[0], a[1], brg, GF), asc: b[0] > a[0] };
    }
    var Mlast = null;
    var hand = api.grab(cv, [{ color: C.you, off: function () { return V.is3d; },
      at: function () { if (!Mlast || Mlast.is3d) return null; var p = sub(tm.value), q = Mlast.xy(p[0], p[1]); return [q.x, q.y]; },
      set: function (x, y) { if (!Mlast) return; var M = Mlast; tm.set(H.step(api.nearest(function (m) { var p = sub(m), q = M.xy(p[0], p[1]); return [q.x, q.y]; }, 0, 98.5, 197, x, y), 0.5, 0, 98.5)); } }],
      { hint: 'גררו את הלוויין לאורך העקבה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, k, m;
      ctx.clearRect(0, 0, w, h);
      var mw = w - 8, mh = mw / 2, my = 4;
      if (mh > h - (nar ? 52 : 40)) { mh = h - (nar ? 52 : 40); mw = mh * 2; }
      var now = sub(tm.value), mx = (w - mw) / 2, M = V.map(K, ctx, mx, my, mw, mh, C, { dim: true }, { lat0: K.clamp(now[0], -60, 60), lon0: now[1] });
      Mlast = M;
      /* the whole orbit, faint */
      var all = []; for (m = 0; m <= PER; m += 0.5) { var s0 = sub(m); all.push([s0[0], s0[1]]); }
      M.track(all, C.a + '66', 1.2, [3, 4]);
      /* the swath: short lines from the near edge to the far edge, close together */
      var t = tm.value, e, a, b, step = 0.2, t0 = trail.value ? 0 : Math.max(0, t - 3);
      ctx.save(); ctx.lineWidth = M.is3d ? 2 : Math.max(1.5, mw / 360 * 0.6);
      for (m = t0; m <= t; m += step) {
        e = edges(m); a = M.xy(e.n[0], e.n[1]); b = M.xy(e.f[0], e.f[1]);
        if (!a.vis || !b.vis || Math.abs(a.x - b.x) > mw / 4) continue;
        ctx.strokeStyle = C.c + '88'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      ctx.restore();
      /* the track so far */
      var past = []; for (m = 0; m <= t; m += 0.5) { var s1 = sub(m); past.push([s1[0], s1[1]]); }
      if (past.length > 1) M.track(past, C.a, 2);
      /* now: the beam across the swath, and the satellite */
      e = edges(t); a = M.xy(e.n[0], e.n[1]); b = M.xy(e.f[0], e.f[1]);
      if (a.vis && b.vis && Math.abs(a.x - b.x) < mw / 4) K.line(ctx, a.x, a.y, b.x, b.y, C.you, 3);
      M.sat(e.p[0], e.p[1], S1.h, function (x, y, behind) { if (!behind) sat(ctx, x, y, C.you, nar ? 0.75 : 0.95); });
      if (M.end) M.end();
      if (!V.is3d) hand.paint(ctx);
      var ly = my + mh + 16;
      K.legend(ctx, [[C.a, 'עקבת הלוויין']], w - 6, ly, C); K.legend(ctx, [[C.c, 'רצועת הצילום']], w - (nar ? 118 : 150), ly, C);
      var dir = e.asc ? 'צפונה' : 'דרומה', look = side.value === 'R' ? 'ימינה' : 'שמאלה', east = (e.asc ? 1 : -1) * (side.value === 'R' ? 1 : -1) > 0;
      var lat = e.p[0], lon = e.p[1];
      out.set('הלוויין מעל <b>' + fmt(Math.abs(lat), 1) + '° ' + (lat >= 0 ? 'צפון' : 'דרום') + ', ' + fmt(Math.abs(lon), 1) + '° ' + (lon >= 0 ? 'מזרח' : 'מערב') + '</b>, ב<b>מעבר ' + (e.asc ? 'עולה' : 'יורד') + '</b>: הוא נע ' + dir + '. ' +
        'האנטנה מביטה ' + look + ', ולכן הרצועה <b>' + (east ? 'ממזרח' : 'ממערב') + ' לעקבה</b>, ' + fmt(GN) + ' עד ' + fmt(GF) + ' ק"מ ממנה, ברוחב ' + fmt(GF - GN) + ' ק"מ. ' +
        (Math.abs(lat) > 78 ? 'קרוב לקוטב העקבה מסתובבת, והרצועה איתה.' : 'במעבר ה' + (e.asc ? 'יורד' : 'עולה') + ' אותה אנטנה תראה את אותו אזור מהצד השני.'));
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Slant range and ground range, look angle and incidence angle. */
  Campus.gloss('g-slant', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, sx = w * 0.28, sy = 18, gy = h - 26, px = w * 0.74;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.strokeStyle = C.a + '99'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(6, gy + 6); ctx.quadraticCurveTo(w / 2, gy - 10, w - 6, gy + 6); ctx.stroke(); ctx.restore();
      var gyP = gy - 2;
      K.line(ctx, sx, sy, sx, gy, C.muted, 1, [4, 4]);
      K.line(ctx, sx, sy, px, gyP, C.you, 2);
      ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(sx, gy + 8); ctx.quadraticCurveTo((sx + px) / 2, gy, px, gyP + 8); ctx.stroke(); ctx.restore();
      sat(ctx, sx, sy, C.text, 0.8);
      K.text(ctx, 'טווח משופע', (sx + px) / 2 + 8, (sy + gyP) / 2 - 10, C.you, K.SMALL, 'left', true);
      K.text(ctx, 'טווח קרקע', (sx + px) / 2, gy + 18, C.b, K.SMALL, 'center', true);
      var a = Math.atan2(gyP - sy, px - sx);
      ctx.save(); ctx.strokeStyle = C.text; ctx.beginPath(); ctx.arc(sx, sy, 34, a, Math.PI / 2); ctx.stroke(); ctx.restore();
      K.text(ctx, 'זווית מבט', sx - 6, sy + 44, C.text, K.SMALL, 'right', true);
      K.line(ctx, px, gyP, px + 6, gyP - 40, C.muted, 1, [3, 3]);
      ctx.save(); ctx.strokeStyle = C.text; ctx.beginPath(); ctx.arc(px, gyP, 24, Math.PI + a, -Math.PI / 2 + 0.15); ctx.stroke(); ctx.restore();
      K.text(ctx, 'זווית פגיעה', px - 10, gyP - 52, C.text, K.SMALL, 'left', true);
    });
  });
  /* Doppler: ahead, abreast, behind. */
  Campus.gloss('g-doppler', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, ty = 22, py = h - 22, cx = w / 2, u = ((t * 0.18) % 1.4) - 0.2, x = 16 + (w - 32) * K.clamp(u, 0, 1), j;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, 10, ty, w - 10, ty, C.line, 1);
      K.dot(ctx, cx, py, 5, C.you);
      var d = (x - cx) / (w / 2), col = d < -0.04 ? C.d : d > 0.04 ? C.a : C.muted;
      K.line(ctx, x, ty, cx, py, col, 1.4, [4, 3]);
      for (j = 1; j <= 3; j++) { var r = j * 9 * (1 + 0.35 * d); ctx.save(); ctx.strokeStyle = col; ctx.globalAlpha = 0.7; ctx.beginPath(); ctx.arc(cx, py, r, -Math.PI * 0.85, -Math.PI * 0.15); ctx.stroke(); ctx.restore(); }
      K.arrow(ctx, x, ty, x + 26, ty, C.text, 1.4); sat(ctx, x, ty, C.text, 0.7);
      K.text(ctx, d < -0.04 ? 'מתקרב: תדר גבוה' : d > 0.04 ? 'מתרחק: תדר נמוך' : 'מול הנקודה: אפס', cx + 12, py - 34, col, K.SMALL, 'left', true);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
  /* The synthetic aperture: one small antenna at many points along the track, all aimed at the same spot. */
  Campus.gloss('g-synth', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, ty = 30, py = h - 18, x0 = w * 0.12, x1 = w * 0.88, cx = w / 2, n = 7, j, x;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, 6, ty, w - 6, ty, C.line, 1);
      for (j = 0; j < n; j++) { x = x0 + (x1 - x0) * j / (n - 1); K.line(ctx, x, ty, cx, py, C.a + '66', 1); sat(ctx, x, ty, C.text + (j === 3 ? '' : '77'), 0.6); }
      K.dot(ctx, cx, py, 4.5, C.you);
      K.line(ctx, x0, 12, x1, 12, C.you, 1.6); K.line(ctx, x0, 7, x0, 17, C.you, 1.6); K.line(ctx, x1, 7, x1, 17, C.you, 1.6);
      ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(cx - 52, 3, 104, 18); ctx.restore();
      K.text(ctx, 'מפתח סינתטי', cx, 12, C.you, K.SMALL, 'center', true);
    });
  });
})();
