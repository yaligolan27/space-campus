/* Topic 6 of this chapter: the map of all engines with a picture of the one that is chosen, and a solid motor that burns from the inside.
   The pictures: NASA's photographs, and three small engines cut open that show what heats the gas in each (tools/figures3d/cuts.py). Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02, S = window.Sat3, L = window.Lab, R = window.Real, N = window.Nozzle, TAU = 2 * Math.PI;

  /* =====================================================================================
     1. The map of engines: thrust against specific impulse, with the power lines of electric engines, and a picture of the chosen family.
     ===================================================================================== */
  var FAMS = [   // name, thrust low and high (N), specific impulse low and high (s), colour, what it is for; the name on the map and the sides of the box where it may stand; the picture, what is seen in it (and in fewer words), the point of it that has to be seen
    ['גז קר', 0.001, 10, 50, 75, 'muted', 'גז דחוס שיוצא דרך נחיר. פשוט ובטוח מאוד, ומתאים לדחיפות זעירות ומדויקות.', 'גז קר', 'cbt', 'gas', 'ריחוף בלי חבל, 1984. את הדחף נותן תרמיל עם חנקן דחוס.', 'ריחוף בעזרת חנקן דחוס, 1984', 0.56, 0.36],
    ['חד-רכיבי, הידרזין', 0.5, 500, 200, 235, 'b', 'נוזל אחד שמתפרק על זרז. המנוע הנפוץ ביותר בלוויינים, לשמירה על המסלול ולכיוון.', 'הידרזין', 'bl', 'mono', 'מנוע חתוך: הנוזל פוגש גרגירים של זרז, מתפרק והופך לגז חם.', 'הנוזל מתפרק על גרגירי זרז והופך לגז חם'],
    ['דו-רכיבי אגיר', 10, 1000, 290, 325, 'b', 'דלק ומחמצן שנדלקים במגע ונשמרים שנים. מנועי האפוגיאה של לווייני התקשורת.', 'דו-רכיבי', 'tl', 'draco', 'שני מנועי Draco של חללית Dragon פועלים מעל כדור הארץ, 2025.', 'מנועי Draco פועלים בחלל, 2025', 0.62, 0.5],
    ['מוצק', 1e3, 1.5e7, 250, 300, 'd', 'דלק ומחמצן מעורבבים בגוש אחד. מאיצי צד של משגרים ומנועי בעיטה. נדלק פעם אחת.', 'מוצק', 'bl', 'solid', 'ניסוי של מאיץ מעבורת החלל, כשהוא שוכב על הקרקע, 1989.', 'ניסוי של מאיץ מעבורת החלל, 1989', 0.5, 0.62],
    ['נוזלי למשגרים: נפט, מתאן', 5e4, 1e7, 280, 380, 'a', 'המנועים של רוב השלבים הראשונים. דחף עצום, ואפשר לווסת אותו.', 'נפט, מתאן', 'CL', 'f1', 'מנוע F-1 בניסוי, 1965. חמישה כאלה הרימו את המשגר אל הירח.', 'מנוע F-1 בניסוי, 1965', 0.5, 0.62],
    ['מימן וחמצן נוזלי', 6e4, 2.3e6, 420, 465, 'c', 'הכימי החסכוני ביותר. שלבים עליונים ושלבי ליבה גדולים.', 'מימן', 'tr', 'rs25', 'מנוע RS-25 בניסוי, 2024.', 'מנוע RS-25 בניסוי, 2024', 0.46, 0.6],
    ['גרעיני-תרמי', 2.5e5, 1.1e6, 850, 1000, 'e', 'כור שמחמם מימן. נוסה על הקרקע בשנות ה-60 וה-70, ועדיין לא טס.', 'גרעיני', 'trl', 'nuclear', 'בונים נחיר למנוע גרעיני ניסיוני, 1964.', 'בונים נחיר למנוע גרעיני, 1964', 0.5, 0.42],
    ['חימום חשמלי', 0.05, 0.5, 250, 350, 'you', 'גוף חימום חשמלי מחמם גז או הידרזין. מעט יותר חסכוני מכימי.', 'חימום', 'lb', 'coil', 'מנוע חתוך: הגז עובר לאורך סליל מתכת לוהט, שהחשמל מחמם.', 'הגז עובר לאורך סליל שהחשמל מחמם'],
    ['קשת חשמלית', 0.1, 1, 450, 650, 'you', 'קשת חשמלית מחממת את הגז לטמפרטורה שאף שריפה לא מגיעה אליה.', 'קשת חשמלית', 'rl', 'arc', 'מנוע חתוך: בפתח הצר בוערת קשת חשמלית, והגז עובר דרכה.', 'קשת חשמלית בוערת בפתח הצר'],
    ['הול', 0.01, 1, 1200, 2500, 'you', 'שדות חשמלי ומגנטי מאיצים יונים של קסנון או קריפטון. לוויינים מודרניים.', 'הול', 'cr', 'hall', 'מנוע הול כמו של הגשושית Psyche פועל בתא ריק מאוויר, 2020.', 'פועל בתא ריק מאוויר, 2020', 0.5, 0.55],
    ['יוני (רשתות)', 0.001, 0.3, 2500, 4500, 'you', 'רשתות טעונות מאיצות יונים. הכי חסכוני, ולכן לגשושיות לחלל העמוק.', 'יוני', 'cr', 'ion', 'מנוע היונים של הגשושית Deep Space 1 פועל בתא ריק מאוויר.', 'פועל בתא ריק מאוויר', 0.5, 0.5]
  ];
  var CUT = { mono: 1, coil: 1, arc: 1 };      // the engines that were cut open
  function wrap(ctx, s, wide, font) {
    var rows = [''], i = 0; s.split(' ').forEach(function (q) { var t = rows[i] ? rows[i] + ' ' + q : q; if (rows[i] && L.wide(ctx, t, font) > wide) rows[++i] = q; else rows[i] = t; }); return rows;
  }
  Campus.sim('t6-map', function (host, api) {
    var C = api.colors, cv = N.sheet(api, 1.24, 0.6, 0.54), sel = 9, near = null, was = null, mix = 1;
    var out = api.readout();
    api.note('הדחף בציר האופקי והדחף הסגולי בציר האנכי. שני הצירים לוגריתמיים: בציר האופקי כל קו ברשת הוא פי 100. הקווים המקווקווים: הדחף הגדול ביותר שמנוע חשמלי יכול לתת בהספק נתון, ביעילות של 60%. לחצו על משפחה, או עברו ביניהן בכפתורים.');
    api.onState(function (s) { if (s.sel != null) sel = s.sel; });
    api.keeps(function () { return sel; }, function (v) { sel = v; });
    api.button('המשפחה הקודמת', function () { sel = (sel + FAMS.length - 1) % FAMS.length; api.redraw(); });
    api.button('המשפחה הבאה', function () { sel = (sel + 1) % FAMS.length; api.redraw(); });
    function place() {
      var p = R.split(cv, 0.62, 0.36), tall = p[2], a = p[tall ? 1 : 0], b = p[tall ? 0 : 1];
      return { o: { x0: 56, x1: a.x + a.w - (tall ? 8 : 14), y0: a.y + (tall ? 30 : 24), y1: a.y + a.h - 34, xmin: 4e-4, xmax: 4e7, ymin: 40, ymax: 6000, xlog: true, ylog: true }, r: tall ? { x: 0, y: 0, w: b.w, h: b.h - 2 } : { x: b.x, y: 0, w: b.w, h: b.h } };
    }
    function spot(P, f) { var x = P.X(f[1]), y = P.Y(f[4]); return { x: x, y: y, w: Math.max(8, P.X(f[2]) - x), h: Math.max(8, P.Y(f[3]) - y) }; }
    api.drag(cv, { tap: true, start: function (x, y) {
      var P = H.plot(place().o), best = 15, hit = -1;
      FAMS.forEach(function (f, k) { var q = spot(P, f), d = Math.hypot(Math.max(q.x - x, 0, x - q.x - q.w), Math.max(q.y - y, 0, y - q.y - q.h)) + (q.w * q.h) / 1e5; if (d < best) { best = d; hit = k; } });
      if (hit >= 0) { sel = hit; api.redraw(); } return false;
    } });
    api.loop(function (dt) { if (mix < 1) { mix = Math.min(1, mix + dt / 0.35); api.redraw(); } });
    function ready(f) { return !!S.shot('engine-' + f[9], function () { api.redraw(); }); }
    /* the picture of a family and its words: on the photograph when it is wide enough, else under it. An engine that was cut open is seen whole, with its words beside it or under it. */
    function photo(ctx, r, f, al) {
      var cut = CUT[f[9]], slim = r.w < 230, on = !cut && !slim, side = cut && r.w > r.h * 1.3, gap = on || cv.low ? 10 : 2, room = side ? r.w - r.h * 4 / 3 - 14 - gap : r.w - (on ? 20 : 2 + gap), name = L.wide(ctx, f[0], K.LABEL) > room ? wrap(ctx, f[0], room, K.LABEL) : [f[0]], rows = wrap(ctx, f[slim ? 11 : 10], room, K.SMALL), n = name.length * 19 + rows.length * 16;
      var q = side ? { x: r.x, y: r.y, w: r.h * 4 / 3, h: r.h } : on ? r : { x: r.x, y: r.y, w: r.w, h: cut ? r.w * 0.75 : r.h - n - 13 }, x = r.x + r.w - gap, y = side ? r.y + (r.h - n) / 2 + 9 : r.y + r.h - n + 2;
      if (cut && !side) { q.y += (r.h - q.h - n - 8) / 2; y = q.y + q.h + 17; }
      ctx.save(); ctx.globalAlpha *= al;
      R.inside(ctx, q, function () {
        R.pic(ctx, 'engine-' + f[9], cut ? q : R.cover(q, 4 / 3, f[12], f[13]), api);
        if (on) { var g = ctx.createLinearGradient(0, r.y + r.h - n - 40, 0, r.y + r.h - n * 0.6); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.72)'); ctx.fillStyle = g; ctx.fillRect(r.x, r.y + r.h - n - 40, r.w, n + 40); }
      });
      function word(s, font, night, day) { if (on) R.word(ctx, s, x, y, night, font, true, 'right'); else K.text(ctx, s, x, y, day, font, 'right', true); }
      name.forEach(function (s) { word(s, K.LABEL, '#FFFFFF', C.text); y += 19; }); y -= 1; rows.forEach(function (s) { word(s, K.SMALL, '#E8EEF8', C.muted); y += 16; });
      ctx.restore();
    }
    api.onDraw(function () {
      var ctx = cv.ctx, b = place(), o = b.o, r = b.r, P = H.plot(o), f = FAMS[sel], big = o.x1 - o.x0 > 260; ctx.clearRect(0, 0, cv.w, cv.h);
      /* the picture; it stays until the next one has come */
      if (!near) near = f; else if (f !== near && ready(f)) { was = near; near = f; mix = H.STILL ? 1 : 0; }
      if (was && mix < 1) photo(ctx, r, was, 1 - mix); photo(ctx, r, near, mix);
      /* the axes */
      o.xt = [0.01, 1, 100, 1e4, 1e6]; o.yt = [100, 1000]; H.grid(ctx, o, C); H.frame(ctx, o, C);
      [[0.01, '0.01'], [1, '1'], [100, '100'], [1e4, '10,000'], [1e6, 'מיליון']].forEach(function (q) { if (big || q[0] !== 1e4) K.text(ctx, q[1], P.X(q[0]), o.y1 + 12, C.muted, K.NUMS, 'center', true); });
      (o.y1 - o.y0 > 190 ? [50, 100, 200, 500, 1000, 2000, 5000] : [100, 1000, 5000]).forEach(function (v) { K.text(ctx, K.fmt(v), o.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right'); });
      K.text(ctx, 'דחף (ניוטון)', (o.x0 + o.x1) / 2, o.y1 + 26, C.muted, K.SMALL, 'center', true);
      ctx.save(); ctx.translate(7, (o.y0 + o.y1) / 2); ctx.rotate(-Math.PI / 2); K.text(ctx, 'דחף סגולי (שניות)', 0, 0, C.muted, K.SMALL, 'center', true); ctx.restore();
      /* lines of equal electric power: F = 2 eta P / (g0 Isp). Their names stand above the map. */
      [[100, '0.1'], [1e3, '1'], [1e4, '10'], [1e5, '100 קילוואט']].forEach(function (q) {
        function at(isp) { return [P.X(2 * 0.6 * q[0] / (H.G0 * isp)), P.Y(isp)]; }
        if (!big && (q[0] === 100 || q[0] === 1e4)) return;
        H.curve(ctx, [at(6000), at(750)], C.you + '88', 1.3, [5, 5]); var top = at(6000); K.text(ctx, big ? q[1] : q[0] === 1e3 ? '1' : '100 קילוואט', top[0] + (q[0] === 1e5 ? -9 : 0), o.y0 - 10, C.you, K.NUMS, q[0] === 1e5 ? 'left' : 'center', true);
      });
      var sail = big ? 'מפרש שמש: בלי דלק, מעל המפה' : ''; if (sail && L.wide(ctx, sail, K.SMALL) > o.x1 - P.X(2) - 74) sail = 'מפרש שמש: בלי דלק'; if (sail) K.text(ctx, sail, o.x1, o.y0 - 10, C.e, K.SMALL, 'right', true);
      /* the families */
      var box = FAMS.map(function (q) { return spot(P, q); }), put = [];
      FAMS.forEach(function (q, k) { if (k !== sel) H.round(ctx, box[k].x, box[k].y, box[k].w, box[k].h, 5, C[q[5]] + '44', C[q[5]], 1.2); });
      H.round(ctx, box[sel].x, box[sel].y, box[sel].w, box[sel].h, 5, C[f[5]] + 'bb', C.text, 2.5);
      /* their names: each one stands where it covers no box and no other name, or it is not written */
      function free(q, own) { return q.x > o.x0 + 2 && q.x + q.w < o.x1 - 1 && q.y > o.y0 + 1 && q.y + q.h < o.y1 - 1 && put.concat(box.filter(function (p, i) { return i !== own; })).every(function (p) { return q.x > p.x + p.w + 2 || q.x + q.w < p.x - 2 || q.y > p.y + p.h + 1 || q.y + q.h < p.y - 1; }); }
      [sel, 9, 10, 0, 6, 5, 4, 3, 2, 1, 8, 7].forEach(function (k, i) {
        if (i && k === sel) return; var q = FAMS[k], p = box[k], wd = L.wide(ctx, q[7], K.SMALL) + 4, mx = p.x + p.w / 2, my = p.y + p.h / 2, j, c;
        for (j = 0; j < q[8].length; j++) {
          c = { c: [mx - wd / 2, my - 7], C: [mx - wd / 2, p.y + 1], t: [mx - wd / 2, p.y - 16], b: [mx - wd / 2, p.y + p.h + 2], l: [p.x - wd - 4, my - 7], L: [p.x - wd - 4, p.y - 3], r: [p.x + p.w + 4, my - 7] }[q[8][j]]; c = { x: c[0], y: c[1], w: wd, h: q[8][j] === 'C' ? 10 : 14 };
          if (/c/i.test(q[8][j]) && (p.w < wd + 4 || p.h < 14) || !free(c, k)) continue;
          put.push(c); K.text(ctx, q[7], c.x + wd / 2, c.y + (c.h < 14 ? 6.5 : 7), k === sel ? C.text : q[5] === 'muted' ? C.muted : C[q[5]], K.SMALL, 'center', true); return;
        }
      });
      /* what the map says */
      [[C.you, 13, 1900, ['חשמליים: חלשים,', 'אבל חסכוניים'], 0], [C.b, 3e5, 120, ['כימיים: חזקים,', 'אבל זוללים דלק'], 0.5], [C.muted, 2.2e6, 3300, ['חזק וגם חסכוני:', 'אין עדיין מנוע כזה'], 0.5]].forEach(function (q) {
        var wd = Math.max(L.wide(ctx, q[3][0], K.SMALL), L.wide(ctx, q[3][1], K.SMALL)) + 4, x = Math.min(P.X(q[1]) - wd * q[4], o.x1 - wd - 4), c, i;
        for (i = 0; i < 4; i++) { c = { x: x, y: P.Y(q[2] * Math.pow(0.86, i)) - 15, w: wd, h: 31 }; if (free(c, -1)) break; } if (i === 4) return;
        put.push(c); q[3].forEach(function (s, j) { K.text(ctx, s, x + wd / 2, c.y + 7 + 16 * j, q[0], K.SMALL, 'center', true); });
      });
      function num(v) { return v >= 1e6 ? K.fmt(v / 1e6, 1) + ' מיליון' : v >= 1e3 ? K.fmt(v / 1e3, 0) + ' אלף' : H.sig(v); }
      out.set('<b>' + f[0] + ':</b> דחף של ' + num(f[1]) + ' עד ' + num(f[2]) + ' ניוטון, דחף סגולי של ' + K.fmt(f[3]) + ' עד ' + K.fmt(f[4]) + ' שניות. ' + f[6]);
    });
  });

  /* =====================================================================================
     2. A solid motor that burns from the inside. Its case and its propellant are rendered (campus/assets/ground/solid-motor.webp, tools/figures3d/solid.py);
   the hole is cut here, in its true shape at every moment, and the fire of the whole motor beside it is painted by c0-nozzle.js.
   The propellant burns away at the same speed everywhere, always straight into its surface: after the depth w the hole is the first one, widened by w on all sides.
   So the burning surface, and with it the thrust, is as large as the edge of the hole is long. Fact log: plan/01-sources.md.
     ===================================================================================== */
  var RING = [0, 0, 608, 608, 1.17], FACE = [612, 0, 530, 530, 1.02];      // where the two pictures stand in the file, and how far each reaches from the axis (1 = the inside of the case)
  function parts(api) { return S.shot('solid-motor', function () { api.redraw(); }); }

  /* ---- the hole ---- */
  /* n points that reach out to a, with teeth of propellant between them that reach in to b. The seven points of the plain star are such that the edge stays as long as it was for three quarters of the burn. */
  var SHAPE = { tube: { name: 'חור עגול', a: 0.30, n: 0 }, star: { name: 'כוכב', a: 0.60, b: 0.16, n: 7 }, spokes: { name: 'כוכב עמוק', a: 0.80, b: 0.30, n: 11 } }, SOFT = 0.02;      // SOFT: the points are a little round from the start
  /* the edge from the end of a point (angle 0) to the middle of a tooth (angle pi / n), after w has burned */
  function half(s, w) {
    var b = Math.PI / s.n, cx = Math.cos(b), cy = Math.sin(b), ex = s.b * cx - s.a, ey = s.b * cy, e = Math.sqrt(ex * ex + ey * ey), nx = ey / e, ny = -ex / e, a1 = Math.atan2(ny, nx), pts = [], i, m = 9, p, q, u;
    for (i = 0; i <= m; i++) {
      p = [s.a + w * Math.cos(a1 * i / m), w * Math.sin(a1 * i / m)]; u = p[1] * cx - p[0] * cy;      // u > 0: it has crossed the middle of the tooth
      if (u > 0) { var v = q[1] * cx - q[0] * cy, f = v / (v - u); pts.push([q[0] + (p[0] - q[0]) * f, q[1] + (p[1] - q[1]) * f]); return pts; }
      pts.push(p); q = p;
    }
    u = (nx * s.a + w) / (nx * cx + ny * cy); pts.push([u * cx, u * cy]); return pts;
  }
  function far(p) { return Math.sqrt(p[0] * p[0] + p[1] * p[1]); }
  /* the same edge inside the case: what has reached the wall lies on it, and no longer burns. Every point is [x, y, does the edge burn from here to the next] */
  function inside(pts) {
    var out = [], i, a, b, ra, rb, f;
    for (i = 0; i < pts.length; i++) {
      a = pts[i]; ra = far(a); b = pts[i + 1]; rb = b ? far(b) : 0; out.push([ra > 1 ? a[0] / ra : a[0], ra > 1 ? a[1] / ra : a[1], ra < 1 && !!b]);
      if (b && (ra < 1) !== (rb < 1)) { f = (1 - ra) / (rb - ra); out.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, rb < 1]); }
    }
    return out;
  }
  /* how long the burning edge is */
  function edge(s, w) {
    if (!s.n) return s.a + w < 1 ? TAU * (s.a + w) : 0;
    var p = inside(half(s, w)), sum = 0, i; for (i = 0; i < p.length - 1; i++) if (p[i][2]) sum += far([p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]]);
    return 2 * s.n * sum;
  }
  Object.keys(SHAPE).forEach(function (k) {
    var s = SHAPE[k], a = 0, b = 1, i, m; s.w0 = s.n ? SOFT : 0;
    for (i = 0; i < 20; i++) { m = (a + b) / 2; if (edge(s, m) > 1e-6) a = m; else b = m; }
    s.web = a - s.w0; s.curve = []; for (i = 0; i <= 72; i++) s.curve.push(edge(s, s.w0 + s.web * Math.min(i / 72, 0.9999)));
  });
  var SLOW = SHAPE.tube.web, MOST = 12.4;      // the round hole burns the longest: its burn is the whole axis of time
  function thrust(s, p) { var u = K.clamp(p, 0, 1) * 72, i = Math.min(71, Math.floor(u)); return s.curve[i] + (s.curve[i + 1] - s.curve[i]) * (u - i); }

  /* the edge all around, one point up: [[x, y, burns]…] on the canvas (y down) */
  function around(s, w) {
    var out = [], i;
    if (!s.n) { for (i = 0; i < 72; i++) out.push([Math.min(1, s.a + w) * Math.cos(TAU * i / 72), Math.min(1, s.a + w) * Math.sin(TAU * i / 72), s.a + w < 1]); return out; }
    var h = inside(half(s, w)), back = [];
    for (i = h.length - 1; i > 0; i--) back.push([h[i][0], -h[i][1], h[i - 1][2]]);      // the other side of the point, from the tooth to its end
    for (i = 0; i < s.n; i++) {
      var q = TAU * i / s.n - Math.PI / 2, c = Math.cos(q), z = Math.sin(q);
      back.concat(h.slice(0, -1)).forEach(function (p) { out.push([p[0] * c - p[1] * z, p[0] * z + p[1] * c, p[2]]); });
    }
    return out;
  }

  /* ---- the motor cut across, painted on a sheet of its own: x, y in inner radii of the case ---- */
  var sheet = document.createElement('canvas'), deep = document.createElement('canvas'), DEEP = 0.36, soft = document.createElement('canvas'), SMALL = 0.25;      // deep: the inside of the hole; soft: the light around its edge. Both are painted small, because nothing in them is sharp
  function mix(a, b, u) { return [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * u; }); }
  function rgb(c, a) { return 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + (a == null ? 1 : a) + ')'; }
  function stops(list, u) { var i = 0; while (i < list.length - 2 && u > list[i + 1][0]) i++; return mix(list[i][1], list[i + 1][1], K.clamp((u - list[i][0]) / (list[i + 1][0] - list[i][0]), 0, 1)); }
  var HOT = [[0, [206, 72, 18]], [0.16, [244, 122, 34]], [0.42, [255, 184, 82]], [0.72, [255, 230, 160]], [1, [255, 250, 230]]];
  var COLD = [[0, [122, 108, 100]], [0.14, [96, 85, 79]], [0.42, [56, 50, 47]], [0.76, [25, 23, 24]], [1, [11, 11, 14]]], BARE = [[0, [104, 88, 78]], [0.16, [68, 57, 52]], [0.45, [33, 29, 28]], [1, [10, 10, 13]]];
  /* o: q (pixels in an inner radius), s, p (0 to 1 of the burn), heat (0 to 1), t (seconds) */
  /* the case and the propellant in the size of the drawing, made once: to scale a picture again for every frame of the fire is slow */
  var READY = {};
  function scaled(im, part, wide) {
    var k = wide + (part === RING ? 'r' : 'f'), c = READY[k]; if (c) return c;
    if (Object.keys(READY).length > 7) READY = {};
    c = READY[k] = document.createElement('canvas'); c.width = c.height = wide; var x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, part[0], part[1], part[2], part[3], 0, 0, wide, wide); return c;
  }
  function across(im, o) {
    var q = o.q, W = Math.ceil(2 * q * RING[4]), c = sheet.getContext('2d'), rim = around(o.s, o.s.w0 + o.s.web * o.p), M = 30, k, u, e = o.heat, gone = N.smooth((o.p - 0.9) / 0.1), z, g;
    if (sheet.width !== W) sheet.width = sheet.height = W; else c.clearRect(0, 0, W, W);
    c.save(); c.translate(W / 2, W / 2); c.imageSmoothingQuality = 'high'; c.lineJoin = 'round';
    var wf = Math.round(2 * q * FACE[4]); c.drawImage(scaled(im, FACE, wf), -wf / 2, -wf / 2);
    /* the hole goes on into the motor: the same edge again and again, smaller with the distance. The deeper, the more glowing gas is seen at once */
    var Q = Math.ceil(2 * q * DEEP), d = deep.getContext('2d'), v = q * DEEP; if (deep.width !== Q) deep.width = deep.height = Q;
    d.setTransform(1, 0, 0, 1, Q / 2, Q / 2); d.fillStyle = rgb(mix(mix(COLD[0][1], BARE[0][1], gone), HOT[0][1], e)); d.fillRect(-Q, -Q, 2 * Q, 2 * Q);
    for (k = 1; k <= M; k++) {
      u = k / M; z = (1 - 0.86 * u) * v * (1 + e * (0.020 * Math.sin(o.t * 9 + k * 0.6) + 0.012 * Math.sin(o.t * 17 + k * 1.4))); var ox = e * v * 0.007 * Math.sin(o.t * 7 + k * 0.4) * u, oy = e * v * 0.007 * Math.cos(o.t * 6 + k * 0.5) * u;
      d.beginPath(); rim.forEach(function (p, i) { if (i) d.lineTo(p[0] * z + ox, p[1] * z + oy); else d.moveTo(p[0] * z + ox, p[1] * z + oy); }); d.closePath(); d.fillStyle = rgb(mix(mix(stops(COLD, u), stops(BARE, u), gone), stops(HOT, u), e)); d.fill();
    }
    if (e > 0.05) for (k = 0; k < 16; k++) {        // clouds of gas that leave the edge and are carried away into the depth
      u = k * 0.618 + o.t * (0.55 + 0.25 * Math.sin(k * 5.1)); var step = Math.floor(u); u -= step; z = (k * 2.399 + step * 1.7) % TAU; var far0 = rim[Math.floor(z / TAU * rim.length) % rim.length], x1 = far0[0] * v * (1 - 0.9 * u), y1 = far0[1] * v * (1 - 0.9 * u), size = v * (0.10 + 0.16 * (1 - u));
      g = d.createRadialGradient(x1, y1, 0, x1, y1, size); g.addColorStop(0, rgb(k % 2 ? [255, 246, 214] : [196, 58, 10], 0.34 * e * Math.sin(Math.PI * u))); g.addColorStop(1, rgb(k % 2 ? [255, 246, 214] : [196, 58, 10], 0)); d.fillStyle = g; d.fillRect(x1 - size, y1 - size, 2 * size, 2 * size);
    }
    c.save(); c.beginPath(); rim.forEach(function (p, i) { if (i) c.lineTo(p[0] * q, p[1] * q); else c.moveTo(p[0] * q, p[1] * q); }); c.closePath(); c.clip(); c.drawImage(deep, -Q / 2 / DEEP, -Q / 2 / DEEP, Q / DEEP, Q / DEEP);
    if (e < 1) {        // without fire: the far end of the motor lets in a little light, and the wall that looks up at the lamp is brighter
      g = c.createRadialGradient(0, 0, 0, 0, 0, q * 0.075); g.addColorStop(0, rgb([126, 140, 162], 0.9 * (1 - e))); g.addColorStop(0.7, rgb([92, 104, 124], 0.8 * (1 - e))); g.addColorStop(1, rgb([60, 70, 86], 0)); c.fillStyle = g; c.fillRect(-q, -q, 2 * q, 2 * q);
      g = c.createLinearGradient(-q * 0.6, -q * 0.6, q * 0.6, q * 0.6); g.addColorStop(0, rgb([0, 0, 0], 0.5 * (1 - e))); g.addColorStop(0.5, 'rgba(0,0,0,0)'); g.addColorStop(1, rgb([255, 226, 200], 0.13 * (1 - e))); c.fillStyle = g; c.fillRect(-q, -q, 2 * q, 2 * q);
    }
    c.restore();
    function burning(c, q, w, color) { c.beginPath(); rim.forEach(function (p, i) { if (!p[2]) return; var n = rim[(i + 1) % rim.length]; c.moveTo(p[0] * q, p[1] * q); c.lineTo(n[0] * q, n[1] * q); }); c.lineCap = 'round'; c.lineWidth = w; c.strokeStyle = color; c.stroke(); }
    if (e > 0.01) {
      var qs = q * SMALL, S1 = Math.ceil(2 * qs), l = soft.getContext('2d'); if (soft.width !== S1) soft.width = soft.height = S1; else { l.setTransform(1, 0, 0, 1, 0, 0); l.globalCompositeOperation = 'source-over'; l.clearRect(0, 0, S1, S1); }
      l.setTransform(1, 0, 0, 1, S1 / 2, S1 / 2); l.globalCompositeOperation = 'lighter'; l.lineJoin = 'round';
      var mean = 0; rim.forEach(function (p) { mean += far(p) / rim.length; }); z = 1 + 0.06 * Math.sin(o.t * 13) + 0.05 * Math.sin(o.t * 23);
      g = l.createRadialGradient(0, 0, qs * mean * 0.7, 0, 0, qs * Math.min(1.25, mean + 0.55)); g.addColorStop(0, rgb([255, 120, 44], 0.42 * e * z)); g.addColorStop(1, 'rgba(255,90,20,0)'); l.fillStyle = g; l.fillRect(-qs, -qs, 2 * qs, 2 * qs);
      for (k = 0; k < 7; k++) burning(l, qs, qs * (0.23 - 0.029 * k), rgb([255, 92 + 8 * k, 18 + 4 * k], (0.030 + 0.014 * k) * e));
      c.save(); c.beginPath(); c.arc(0, 0, q, 0, TAU); c.clip(); c.globalCompositeOperation = 'lighter'; c.drawImage(soft, -S1 / 2 / SMALL, -S1 / 2 / SMALL, S1 / SMALL, S1 / SMALL);
      burning(c, q, Math.max(2, q * 0.030), rgb([255, 196, 110], 0.9 * e)); burning(c, q, Math.max(1, q * 0.013), rgb([255, 244, 214], e)); c.restore();
    } else burning(c, q, Math.max(1, q * 0.010), 'rgba(20,16,15,0.75)');
    c.drawImage(scaled(im, RING, W), -W / 2, -W / 2);
    if (e > 0.01) {        // the fire shines on the steel around it
      c.globalCompositeOperation = 'source-atop'; g = c.createRadialGradient(0, 0, q * 0.97, 0, 0, q * 1.14); g.addColorStop(0, rgb([255, 140, 60], 0.40 * e)); g.addColorStop(1, 'rgba(255,120,40,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, q * 1.15, 0, TAU); c.arc(0, 0, q * 0.975, 0, TAU, true); c.fill();
    }
    c.restore(); return W;
  }

  /* ---- the whole motor from its side, cut along its axis: box = its place. The nozzle and the fire are those of topic 3 ---- */
  var LONG = {};
  function along(ctx, im, box, o, C) {
    var rc = 3.1, k = (box.h / 2 - 5) / (rc + 0.4), lc = Math.round(box.w * 0.47 / k), sh = LONG[lc] || (LONG[lc] = { b: N.bell(4.5, { rc: rc, lc: lc }) }), b = sh.b, fl = sh.f || (sh.f = N.flow(b)), y = box.y + box.h / 2, x = box.x + 8 + lc * k, end = box.x + box.w - x, f = thrust(o.s, o.p) / 11;
    var room = end - b.L * k, w = o.s.w0 + o.s.web * o.p, up = Math.min(1, o.s.a + w), down = up, stop = -(1.9 * (rc - 1) + 0.55) * k, x0 = -lc * k + 0.5, r = rc * k;
    if (o.s.n) { var h = half(o.s, w); down = Math.min(1, far(h[h.length - 1])); }
    N.cut(ctx, { x: x, y: y, k: k, sh: b, fl: fl, pc: (1.6 + 6.4 * f) * 1e6, pa: 101325, t: o.t, end: end, half: box.h / 2 + 6, tail: room * (0.30 + 0.70 * f), glow: o.heat, wall: Math.max(3, k * 0.42), feed: 0 });
    ctx.save(); ctx.translate(x, y);
    [[-r, r * (1 - up)], [r * down, r * (1 - down)]].forEach(function (q, i) {
      if (q[1] < 0.6) return; ctx.save(); ctx.beginPath(); ctx.moveTo(x0, q[0]); ctx.lineTo(stop, q[0]); ctx.lineTo(stop, q[0] + q[1]); ctx.lineTo(x0, q[0] + q[1]); ctx.closePath(); ctx.clip();
      var sw = FACE[2] * 0.72, sx = FACE[0] + FACE[2] * 0.14; ctx.drawImage(im, sx, FACE[1] + FACE[3] * (i ? 0.52 : 0.30), sw, Math.min(FACE[3] * 0.3, sw * q[1] / (stop - x0)), x0, q[0], stop - x0, q[1]); ctx.restore();
    });
    if (o.heat < 1 && down + up > 0) { var g0 = ctx.createLinearGradient(0, -r * up, 0, r * down), cold = o.p > 0.98 ? BARE : COLD; g0.addColorStop(0, rgb(cold[3][1], 1 - o.heat)); g0.addColorStop(0.55, rgb(cold[1][1], 1 - o.heat)); g0.addColorStop(1, rgb(cold[2][1], 1 - o.heat)); ctx.fillStyle = g0; ctx.fillRect(x0, -r * up, stop - x0, r * (up + down)); }
    if (o.heat > 0.01) [[-r * up, up], [r * down, down]].forEach(function (q) { if (q[1] >= 0.995) return; [[3.4, [255, 120, 30], 0.45], [1.5, [255, 236, 190], 1]].forEach(function (g) { ctx.strokeStyle = rgb(g[1], g[2] * o.heat); ctx.lineWidth = g[0]; ctx.beginPath(); ctx.moveTo(x0, q[0]); ctx.lineTo(stop, q[0]); ctx.lineTo(stop, q[0] < 0 ? -r : r); ctx.stroke(); }); });
    ctx.restore();
    /* where the other picture cuts it */
    var cx = x + (x0 + stop) / 2; K.line(ctx, cx, y - r - k * 0.9, cx, y + r + k * 0.9, C.you, 1.6, [4, 3]); return cx;
  }

  Campus.sim('t6-grain', function (host, api) {
    var C = api.colors, cv = N.sheet(api, 1.16, 0.62, 0.5), key = 'tube', p = 0, seen = 0, run = false, heat = 0, t = 0, acc = 0, old = {};      // p: the moment that is shown; seen: how much of the burn has been drawn; old: the shapes that burned before
    var ch = api.choice({ label: 'צורת החור בדלק', options: Object.keys(SHAPE).map(function (k) { return { value: k, label: SHAPE[k].name }; }), value: 'tube', onChange: function (v) { if (v) { cool(v); api.redraw(); } } });
    api.button('הדלקה', light);
    var out = api.readout();
    api.note('הדלק בוער רק מפני השטח שלו, באותה מהירות בכל מקום, ולכן החור מתרחב לכל הכיוונים. הדחף תלוי באורך הקו הבוהק סביב החור: כמה דלק בוער בכל רגע. העמודה הצהובה בגרף היא הקו הזה, מתוח ישר. הגרף זוכר גם את הצורות שכבר נשרפו, כדי שאפשר יהיה להשוות. פישוט: במנוע אמיתי, כשיש יותר שטח בוער הלחץ בתא עולה והדלק נשרף מהר יותר, ולכן הדחף משתנה אפילו יותר מכפי שרואים כאן.');
    function cool(v) { if (seen > 0.98) old[key] = true; key = v; delete old[v]; p = seen = 0; run = false; heat = 0; }
    function light() { cool(key); if (H.STILL) { p = 0.45; seen = 1; heat = 1; } else run = true; api.redraw(); }
    api.onState(function (s) { if (s.g) { cool(s.g); ch.set(s.g); } if (s.p != null) { p = seen = s.p; run = false; heat = p > 0 && p < 1 ? 1 : 0; } else light(); api.redraw(); });
    api.keeps(function () { return { p: p, seen: seen, run: run, old: old }; }, function (v) { p = v.p; seen = v.seen; run = v.run; old = v.old; heat = p > 0 && p < 1 ? 1 : 0; });
    /* the fire moves as long as it burns; without fire nothing is drawn again */
    api.loop(function (dt) {
      var fire = (run || p > 0 && p < 1); if (!fire && heat < 0.01 || H.STILL) return; if (!dt) return api.redraw(); acc += Math.min(dt, 0.05); if (acc < 0.03) return;
      t += acc; if (run) { p += acc * SLOW / SHAPE[key].web / 5; if (p >= 1) { p = 1; run = false; } seen = Math.max(seen, p); }
      heat += ((fire && p < 1 ? 1 : 0) - heat) * Math.min(1, acc * (p < 1 ? 9 : 4)); if (heat < 0.01 && !run) heat = 0; acc = 0; api.redraw();
    });

    function plan() {
      var w = cv.w, h = cv.h, tall = h > w * 0.92, d, x, o = { xmin: 0, xmax: 1.02, ymin: 0, ymax: MOST }, g;
      if (tall) { d = Math.min(w - 24, h * 0.50); g = { d: d, x: w / 2, y: 6 + d / 2 }; g.side = { x: 10, y: d + 14, w: w - 20, h: K.clamp(h * 0.155, 44, 74) }; o.x0 = 44; o.x1 = w - 12; o.y0 = g.side.y + g.side.h + 12; o.y1 = h - 24; }
      else { d = Math.min(h - 10, w * 0.45); g = { d: d, x: 4 + d / 2, y: h / 2 }; x = d + 14; o.x0 = x + 34; o.x1 = w - 10; o.y1 = h - 24; if (h > 190) { g.side = { x: x + 2, y: 6, w: w - x - 8, h: K.clamp(h * 0.27, 52, 96) }; o.y0 = g.side.y + g.side.h + 14; } else o.y0 = 10; }
      g.o = o; return g;
    }
    function span(k) { return SHAPE[k].web / SLOW; }      // the part of the axis of time that this shape needs
    api.grab(cv, [{ at: function () { var g = plan(), P = H.plot(g.o); return seen > 0 ? [P.X(p * span(key)), P.Y(thrust(SHAPE[key], Math.min(p, 0.999)))] : null; }, r: 24, set: function (x) { var P = H.plot(plan().o); run = false; p = K.clamp(P.XI(x) / span(key), 0.001, 1); seen = Math.max(seen, p); heat = p < 1 ? 1 : 0; api.redraw(); } }], { hint: 'גררו את הזמן' });

    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = plan(), im = parts(api), s = SHAPE[key], zoom = Math.min(2, ctx.getTransform().a || 1), o = g.o, P = H.plot(o), q = g.d / 2 / 1.145;
      ctx.clearRect(0, 0, w, h);
      var state = { q: q * zoom, s: s, p: Math.min(p, 0.9999), heat: heat, t: t };
      if (im) { var W = across(im, state) / zoom; ctx.drawImage(sheet, g.x - W / 2, g.y - W / 2, W, W); if (g.side) along(ctx, im, g.side, state, C); }
      /* the thrust, moment after moment */
      K.line(ctx, o.x0, o.y0, o.x0, o.y1, C.line, 1.4); K.line(ctx, o.x0, o.y1, o.x1, o.y1, C.line, 1.4);
      function line(k, upTo) { var z = SHAPE[k], a = [], i, u; for (i = 0; i <= 72; i++) { u = Math.min(i / 72, upTo); a.push([P.X(u * span(k)), P.Y(thrust(z, u))]); if (i / 72 >= upTo) break; } return a; }
      /* the names stand above their lines, each where no other line passes */
      function name(k, col, strong) { var u = k === 'tube' ? 0.985 : k === 'star' ? 0.63 : 0.10, X = P.X(u * span(k)) + (k === 'spokes' ? 8 : 0), Y = P.Y(thrust(SHAPE[k], u)) - 14; K.text(ctx, SHAPE[k].name, X, Y, col, strong ? K.LABEL : K.SMALL, k === 'tube' ? 'right' : k === 'star' ? 'center' : 'left', true); }
      Object.keys(old).forEach(function (k) { H.curve(ctx, line(k, 1), C.muted + '99', 1.6, [5, 4]); name(k, C.muted); });
      if (!seen && !Object.keys(old).length) K.text(ctx, 'כאן יופיע הדחף', (o.x0 + o.x1) / 2, (o.y0 + o.y1) / 2, C.muted, K.SMALL, 'center', true);
      if (seen > 0) { var a = line(key, seen), X = P.X(p * span(key)); if (heat > 0.05) { K.line(ctx, X, o.y1, X, P.Y(thrust(s, p)), C.b + '55', 9); K.line(ctx, X, o.y1, X, P.Y(thrust(s, p)), C.you, 3); } H.curve(ctx, a, C.b, 3.2); if (seen > (key === 'tube' ? 0.93 : key === 'star' ? 0.74 : 0.5)) name(key, C.b, true); K.dot(ctx, P.X(p * span(key)), P.Y(thrust(s, p)), 5.5, C.you); }
      K.text(ctx, 'דחף', o.x0 - 6, o.y0 + 8, C.muted, K.SMALL, 'right', true); K.text(ctx, 'זמן', o.x1, o.y1 + 14, C.muted, K.SMALL, 'right', true);
      /* said while it burns, and what it means at the end */
      out.set(!seen ? 'המנוע מוכן. לחצו על <b>הדלקה</b>.' : p < 0.97 ? 'השטח הבוער עכשיו: <b>' + K.fmt(Math.round(thrust(s, p) / s.curve[0] * 20) * 5) + '%</b> ממה שהיה ברגע ההדלקה, וכך גם הדחף.' : {
        tube: '<b>דחף עולה:</b> החור העגול גדל, ופני השריפה גדלים איתו. המנוע נותן את הדחף הגדול ביותר בסוף, כשהמשגר כבר קל.',
        star: '<b>דחף כמעט קבוע:</b> הצלעות של הכוכב מתקצרות בזמן שהקודקודים מתרחבים, והשטח הבוער נשאר דומה. בסוף נשארות פינות דלק ליד הדופן, והדחף דועך.',
        spokes: '<b>דחף יורד:</b> הקודקודים הארוכים נותנים שטח בוער גדול בהתחלה, ואז מגיעים לדופן ונעלמים. דחף גדול בהמראה, ופחות אחר כך.'
      }[key]);
    });
  });
  H.grain = { parts: parts, across: across, sheet: sheet, SHAPE: SHAPE };      // the glossary shows the same motor (glossary.js)
})();
