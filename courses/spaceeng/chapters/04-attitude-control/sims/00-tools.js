/* Drawing, controls and motion shared by the simulations of chapters 4 to 7 of הנדסת חלל (chapters 5 to 7 hold a symbolic link to this
   file). Everything hangs on window.Lab. Uses the course kit (window.ApolloKit) for fonts and numbers and the satellite in three
   dimensions (window.Sat3). Nothing here registers a simulation. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab = {}, D = Math.PI / 180;
  L.D = D;
  /* The device asks for less motion, and the reader did not start this drawing (Campus.still): its loops do not run, so it must show at once what its motion leads to. Asked anew each time:
     the button ▶ beside the controls gives the drawing its time, and then it moves as everywhere */
  Object.defineProperty(L, 'STILL', { get: Campus.still });
  L.clamp = K.clamp; L.f = K.fmt;
  /* a number with two or three figures that mean something: 0.032, 0.32, 3.2, 32, 320 */
  L.num = function (v) { var a = Math.abs(v); return K.fmt(v, a >= 100 || a === 0 ? 0 : a >= 10 ? (Math.abs(v - Math.round(v)) < 0.05 ? 0 : 1) : a >= 1 ? 1 : a >= 0.1 ? 2 : a >= 0.01 ? 3 : 4); };
  /* metres on the ground, in the words people use */
  L.metres = function (m) { return m >= 10000 ? K.fmt(m / 1000, 0) + ' ק"מ' : m >= 995 ? K.fmt(m / 1000, 1) + ' ק"מ' : m >= 10 ? K.fmt(m, 0) + ' מטר' : K.fmt(m, 1) + ' מטר'; };
  L.time = function (sec) {
    if (sec < 90) return K.fmt(sec, 0) + ' שניות'; if (sec < 5400) return K.fmt(sec / 60, sec < 600 ? 1 : 0) + ' דקות';
    if (sec < 172800) return K.fmt(sec / 3600, 1) + ' שעות'; return K.fmt(sec / 86400, sec < 864000 ? 1 : 0) + ' ימים';
  };
  /* smooth start and end, 0 to 1 */
  L.ease = function (u) { u = K.clamp(u, 0, 1); return u * u * (3 - 2 * u); };

  /* ---- places in the figure ---- */
  L.small = function (cv) { return cv.w < 560; };
  L.canvas = function (api, aspect) { api.rec.wide = true; return api.canvas(aspect); };
  /* Two parts of the figure: side by side (u = share of the first, on the left), or one above the other on a phone (v = share of the first, on top).
     The place above the text of a phone is low and wide (cv.low), so there they stand side by side too. need: the height that the second part
     takes in that place, so that it stands in the middle of it. least: the height that the second part needs when it stands below, also when its
     share would be less (the place behind the text of a phone is between the two, 390 x 293). */
  L.split = function (cv, u, v, need, least) {
    if (least) v = Math.min(v, 1 - least / cv.h);
    var y = !cv.low ? 0 : need ? Math.max(8, (cv.h - need) / 2) : 8;
    if (!cv.low && (L.small(cv) || cv.w / cv.h < 1.1)) return [{ x: 0, y: 0, w: cv.w, h: cv.h * v }, { x: 0, y: cv.h * v, w: cv.w, h: cv.h * (1 - v) }, true];
    return [{ x: 0, y: 0, w: cv.w * u, h: cv.h }, { x: cv.w * u, y: y, w: cv.w * (1 - u), h: cv.h - y }, false];
  };
  L.all = function (cv) { return { x: 0, y: 0, w: cv.w, h: cv.h }; };

  /* ---- the camera of a scene, turned by the hand ---- */
  /* o: { yaw, pitch, dist, fov, at, upz, min, max } -> v(rect, more) gives a camera for this part of the figure. */
  L.view = function (api, cv, o) {
    var lo = o.min == null ? -20 : o.min, hi = o.max == null ? 80 : o.max, rot = o.fixed ? { yaw: 0, pitch: 0 } : api.orbit(cv, { min: lo - o.pitch, max: hi - o.pitch });
    function v(r, m) { m = Object.assign({}, o, m || {}); return S.orbitCam(Object.assign({}, m, { x: r.x, y: r.y, w: r.w, h: r.h, yaw: m.yaw - rot.yaw, pitch: K.clamp(m.pitch + rot.pitch, lo, hi) })); }
    v.rot = rot; S.onPhotos(function () { api.redraw(); }); return v;
  };

  /* ---- graphs ---- */
  /* A graph in the box r = { x, y, w, h }. o: { x: [min, max], y: [min, max], xlog, ylog, xt, yt: marks, fx, fy: how a mark is written,
     xn, yn: names of the axes, xu: the unit of the numbers below, which a graph with no room for xn writes beside the last of them ("60 שניות"),
     pad: [left, top, right, bottom] }. Gives X(v), Y(v), their inverses, the inner box, and at(x, y): a point of a
     curve. X and Y keep a value that is out of the range on the edge, which is right for a dot; at also remembers how far out it is, and L.curve
     then lets the line leave the graph there (K.path). */
  L.graph = function (ctx, r, o, C) {
    var sm = r.w < 420, p = o.pad || [sm ? 40 : 52, o.yn ? 26 : 12, 14, o.xn ? 38 : 24], x0 = r.x + p[0], y0 = r.y + p[1], x1 = r.x + r.w - p[2], y1 = r.y + r.h - p[3];
    function f(v, a, lg) { return lg ? Math.log(Math.max(v, a[0] * 1e-6) / a[0]) / Math.log(a[1] / a[0]) : (v - a[0]) / (a[1] - a[0]); }
    function g(u, a, lg) { u = K.clamp(u, 0, 1); return lg ? a[0] * Math.pow(a[1] / a[0], u) : a[0] + (a[1] - a[0]) * u; }
    var P = { x0: x0, y0: y0, x1: x1, y1: y1,
      X: function (v) { return x0 + K.clamp(f(v, o.x, o.xlog), 0, 1) * (x1 - x0); }, Y: function (v) { return y1 - K.clamp(f(v, o.y, o.ylog), 0, 1) * (y1 - y0); },
      XI: function (px) { return g((px - x0) / (x1 - x0), o.x, o.xlog); }, YI: function (py) { return g((y1 - py) / (y1 - y0), o.y, o.ylog); },
      at: function (x, y) { return K.point(P.X(x), y1 - f(y, o.y, o.ylog) * (y1 - y0), y0, y1); } };
    if (!ctx) return P;
    ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.025)'; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.restore();
    /* a number that has no room beside its neighbours is left out, on a narrow graph and on a low one: the ends come first */
    var had = [], put = []; function marks(a) { a = (a || []).slice(); a.unshift(a.pop()); return a.filter(function (v) { return v != null; }); }
    marks(o.xt).forEach(function (v, i) {
      var X = P.X(v), s = o.fx ? o.fx(v) : K.fmt(v), half = L.wide(ctx, s, K.NUMS) / 2 + 2, u = o.xu && !o.xn && !i ? s + ' ' + o.xu : '', left = u ? L.wide(ctx, u, K.NUMS) / 2 + 5 - half : 0;
      K.line(ctx, X, y0, X, y1, 'rgba(255,255,255,0.07)', 1); if (had.some(function (q) { return Math.abs(q[0] - X + left) < q[1] + half + left; })) return;
      had.push([X - left, half + left]); if (u) K.text(ctx, u, X + half - 2, y1 + 12, C.muted, K.NUMS, 'right', true); else K.text(ctx, s, X, y1 + 12, C.muted, K.NUMS); });
    marks(o.yt).forEach(function (v) {
      var Y = P.Y(v); K.line(ctx, x0, Y, x1, Y, 'rgba(255,255,255,0.07)', 1); if (put.some(function (q) { return Math.abs(q - Y) < 12; })) return;
      put.push(Y); K.text(ctx, o.fy ? o.fy(v) : K.fmt(v), x0 - 7, Y, C.muted, K.NUMS, 'right'); });
    K.line(ctx, x0, y1, x1, y1, C.muted, 1);
    if (o.xn) K.text(ctx, o.xn, (x0 + x1) / 2, y1 + 28, C.muted, K.SMALL, 'center', true);
    if (o.yn) K.text(ctx, o.yn, x1, y0 - 13, C.muted, K.SMALL, 'right', true);
    return P;
  };
  L.curve = function (ctx, pts, color, w, dash) {
    if (pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
    K.path(ctx, pts); ctx.stroke(); ctx.restore();
  };
  L.area = function (ctx, pts, base, color) {
    if (pts.length < 2) return; ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(pts[0][0], base);
    pts.forEach(function (q) { ctx.lineTo(q[0], q[1]); }); ctx.lineTo(pts[pts.length - 1][0], base); ctx.closePath(); ctx.fill(); ctx.restore();
  };
  /* points of y = fn(x) over a graph */
  L.trace = function (P, fn, a, b, n) { var out = [], k; for (k = 0; k <= (n || 120); k++) { var x = a + (b - a) * k / (n || 120), y = fn(x); if (y != null && isFinite(y)) out.push(P.at ? P.at(x, y) : [P.X(x), P.Y(y)]); } return out; };

  /* ---- shapes and words ---- */
  L.rect = function (ctx, x, y, w, h, fill, stroke) { ctx.save(); if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); } ctx.restore(); };
  L.round = function (ctx, x, y, w, h, r, fill, stroke, lw) {
    r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);      /* a bar of a few pixels keeps its shape: corners wider than half of it cross each other */
    ctx.save(); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); } ctx.restore();
  };
  L.wide = function (ctx, s, font) { ctx.save(); ctx.font = font; var w = ctx.measureText(s).width; ctx.restore(); return w; };
  /* Words on a dark plate, readable over any picture. align: 'center' (default), 'right' or 'left' = where x is. Stays inside the box o.in. */
  L.pill = function (ctx, s, x, y, color, o) {
    o = o || {}; var font = o.font || K.SMALL, w = L.wide(ctx, s, font) + 16, h = o.h || 22, a = o.align || 'center', X = a === 'center' ? x - w / 2 : a === 'right' ? x - w : x, b = o['in'];
    if (b) { X = K.clamp(X, b.x + 4, b.x + b.w - w - 4); y = K.clamp(y, b.y + h / 2 + 3, b.y + b.h - h / 2 - 3); }
    L.round(ctx, X, y - h / 2, w, h, h / 2, o.bg || 'rgba(6,11,20,0.72)', o.line || null, 1); K.text(ctx, s, X + w / 2, y + 0.5, color, font, 'center', true); return [X, y - h / 2, w, h];
  };
  /* A gauge: its name on the right, its value on the left, and under them a bar that fills from the right. mark: a limit, as a share. */
  L.meter = function (ctx, x, y, w, name, value, u, color, C, mark) {
    var fit = shrink(ctx, w, [[name, value]]); K.text(ctx, name, x + w, y, C.muted, fit(K.SMALL), 'right', true); K.text(ctx, value, x, y, color, fit(K.LABEL), 'left', true);
    var by = y + 13; L.round(ctx, x, by, w, 7, 3.5, 'rgba(255,255,255,0.1)'); u = K.clamp(u, 0, 1); if (u > 0.005) L.round(ctx, x + w * (1 - u), by, Math.max(7, w * u), 7, 3.5, color);
    if (mark != null) { var mx = x + w * (1 - K.clamp(mark, 0, 1)); K.line(ctx, mx, by - 4, mx, by + 11, C.text, 2); }
  };
  /* Where a block is too narrow for a name and its value side by side, the letters of the whole block get a little smaller, so that the two never touch.
     Gives a function that turns a font into the one that fits. */
  function shrink(ctx, w, rows) {
    var u = 1; rows.forEach(function (q) { u = Math.min(u, (w - 10) / (L.wide(ctx, q[0], K.SMALL) + L.wide(ctx, q[1], K.LABEL))); }); u = Math.max(0.7, u);
    return function (f) { return u > 0.99 ? f : f.replace(/[\d.]+px/, function (m) { return (parseFloat(m) * u).toFixed(1) + 'px'; }); };
  }
  /* Rows of [name, value, colour] in a quiet block, the names on the right. Gives the height used. */
  L.rows = function (ctx, x, y, w, rows, C, step) {
    var font = shrink(ctx, w, rows);
    rows.forEach(function (q, i) { var Y = y + i * (step || 22); K.text(ctx, q[0], x + w, Y, C.muted, font(K.SMALL), 'right', true); K.text(ctx, q[1], x, Y, q[2] || C.text, font(K.LABEL), 'left', true); }); return rows.length * (step || 22);
  };
  L.legend = function (ctx, rows, x, y, x0, C) {
    var X = x; rows.forEach(function (r) { var tw = L.wide(ctx, r[1], K.SMALL); if (X < x && X - 16 - tw < x0) { X = x; y += 19; } L.round(ctx, X - 12, y - 5, 12, 10, 3, r[0]); K.text(ctx, r[1], X - 17, y, C.muted, K.SMALL, 'right', true); X -= tw + 34; }); return y;
  };
  /* An arc arrow about a point, from angle a to angle b (degrees, clockwise on the screen). */
  L.turnArrow = function (ctx, x, y, r, a, b, color, w) {
    var A = a * D, B = b * D, s = b > a ? 1 : -1; if (Math.abs(b - a) < 2) return;
    ctx.save(); ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = w || 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, r, A, B, s < 0); ctx.stroke();
    var ex = x + r * Math.cos(B), ey = y + r * Math.sin(B), t = B + s * Math.PI / 2, q = 5 + (w || 3); ctx.beginPath(); ctx.moveTo(ex + q * Math.cos(t), ey + q * Math.sin(t)); ctx.lineTo(ex + q * 0.7 * Math.cos(t + 2.2), ey + q * 0.7 * Math.sin(t + 2.2)); ctx.lineTo(ex + q * 0.7 * Math.cos(t - 2.2), ey + q * 0.7 * Math.sin(t - 2.2)); ctx.closePath(); ctx.fill(); ctx.restore();
  };
  /* A circle in space, about the point c, square to the direction n: used for turning arrows and rings of a scene. */
  L.ring3 = function (ctx, cam, c, n, r, a, b, color, w, tip) {
    n = S.unit(n); var u = S.unit(S.cross(n, Math.abs(n[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), v = S.cross(n, u), pts = [], k, N = Math.max(8, Math.round(Math.abs(b - a) / 6));
    for (k = 0; k <= N; k++) { var t = (a + (b - a) * k / N) * D; pts.push([0, 1, 2].map(function (i) { return c[i] + r * (Math.cos(t) * u[i] + Math.sin(t) * v[i]); })); }
    S.path(ctx, cam, pts, color, w || 2.5); var e = tip && cam.at(pts[pts.length - 1]), f = tip && cam.at(pts[pts.length - 2]); if (!e || !f) return;
    /* the last step of the ring is too short to carry an arrow, so its head is drawn here, by the width of the line */
    var h = Math.atan2(e[1] - f[1], e[0] - f[0]), q = 5 + 1.6 * (w || 2.5); ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(e[0] + q * Math.cos(h), e[1] + q * Math.sin(h)); [2.25, -2.25].forEach(function (d) { ctx.lineTo(e[0] + 0.8 * q * Math.cos(h + d), e[1] + 0.8 * q * Math.sin(h + d)); }); ctx.closePath(); ctx.fill(); ctx.restore();
  };

  /* ---- the ground from above: one farm in Kansas in real pictures, from 60 km across down to 1 km (campus/assets/ground/) ---- */
  /* All four are centred on the same point; the farm house is FARM.at metres east and north of it. far: two wide ones, whose middle stands further north. */
  L.FARM = { at: [128, 60], pics: [['fields-60km', 60000, 40000], ['fields-12km', 12000, 8000], ['fields-3km', 3600, 2400], ['farm-1km', 1200, 800]], far: [['fields-1000km', 1000000, 800000, 250000], ['fields-240km', 160000, 240000, 85000]] };
  /* Draws the ground in the box r around the point (e, n), in metres from the farm house, at mpp metres to a pixel of the figure. far: a view that is too wide for
     them goes on to the whole plains north of the farm, from the Rocky Mountains to the Missouri. */
  L.ground = function (ctx, r, e, n, mpp, redraw, far) {
    var W = r.w * mpp, H = r.h * mpp, cx = e + L.FARM.at[0], cy = n + L.FARM.at[1], any = false;
    ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip(); ctx.fillStyle = '#2c4a2c'; ctx.fillRect(r.x, r.y, r.w, r.h); ctx.imageSmoothingQuality = 'high';
    function room(p) { return Math.min((p[1] / 2 - Math.abs(cx)) / (W / 2), (p[2] / 2 - Math.abs(cy - (p[3] || 0))) / (H / 2)); }
    (far && room(L.FARM.pics[0]) < 1.12 ? L.FARM.far.concat(L.FARM.pics) : L.FARM.pics).forEach(function (p, i) {
      /* a sharper picture comes in only when it covers the whole view, so its edge is never seen */
      var a = i ? K.clamp((room(p) - 1) / 0.12, 0, 1) : 1; if (!a) return;
      var im = S.shot(p[0], redraw); if (!im) return; any = true; ctx.globalAlpha = a;
      ctx.drawImage(im, r.x + r.w / 2 - (cx + p[1] / 2) / mpp, r.y + r.h / 2 + (cy - (p[3] || 0) - p[2] / 2) / mpp, p[1] / mpp, p[2] / mpp);
    });
    ctx.restore(); return any;
  };
  /* A round length for a scale bar about px pixels long: [metres, pixels, words] */
  L.scaleBar = function (mpp, px) { var m = mpp * px, b = Math.pow(10, Math.floor(Math.log(m) / Math.LN10)), k = m / b >= 5 ? 5 : m / b >= 2 ? 2 : 1, v = k * b; return [v, v / mpp, v >= 1000 ? K.fmt(v / 1000) + ' ק"מ' : K.fmt(v) + ' מטר']; };
  L.bar = function (ctx, x, y, mpp, px, color) { var b = L.scaleBar(mpp, px); K.line(ctx, x, y, x + b[1], y, color, 2.5); K.line(ctx, x, y - 5, x, y + 5, color, 2); K.line(ctx, x + b[1], y - 5, x + b[1], y + 5, color, 2); L.pill(ctx, b[2], x + b[1] / 2, y - 15, color, { h: 19 }); return b; };

  /* ---- controls and motion ---- */
  /* A slider over a wide range. set(v) keeps the value exactly, a drag rounds to two figures. o: { label, min, max, value, unit, format, onInput } */
  L.log = function (api, o) {
    var lo = o.min, hi = o.max, v = o.value, N = 1000, exact = v; function toT(x) { return Math.round(N * Math.log(x / lo) / Math.log(hi / lo)); } var exactT = toT(v);
    function tidy(x) { var m = Math.pow(10, Math.floor(Math.log(x) / Math.LN10 + 1e-9) - 1); return Math.round(x / m) * m; }
    function cur(t) { return Math.abs(t - exactT) < 0.5 ? exact : tidy(lo * Math.pow(hi / lo, t / N)); }
    var s = api.slider({ label: o.label, min: 0, max: N, step: 1, value: exactT, unit: o.unit, format: function (t) { return o.format ? o.format(cur(t)) : L.num(cur(t)); }, onInput: function (t) { v = cur(t); if (o.onInput) o.onInput(v); } });
    return { get value() { return v; }, set: function (x) { x = K.clamp(x, lo, hi); exact = x; exactT = toT(x); v = x; s.set(exactT); }, el: s.el };
  };
  /* Runs step(dt) and draws again, at most 30 times a second. step returns false when nothing moved: no picture is drawn then, and no button to start it is shown to a reader who asked for
     less motion. It is asked with no time at all too (dt = 0): would you move now? What waits in acc for the next picture stays there then: a drawing that was stopped stands still. */
  L.alive = function (api, step) { var acc = 0; api.loop(function (dt) { acc += dt; if (dt && acc < 0.03) return; var d = dt && acc; acc -= d; if (step(d) !== false) api.redraw(); }); };
  /* The page around a figure is one that is read: a topic as a page or as an article (html.cap, said by maslul/lesson.js), also after the figure was opened from there. */
  L.read = function () { return document.documentElement.classList.contains('cap'); };
  /* The left side of this sheet is the side of the screen, as on a phone: what is cut there goes on outside it. Cut anywhere else, a light or a body has to melt. */
  L.edge = function (cv) { return !!Campus.atSides && Campus.atSides(cv.el, 0, cv.el.clientWidth)[0]; };
  /* The same for a box on the sheet: [does it end at the left, at the right side of the screen]. A sheet that L.keep paints does not know where it will stand. */
  L.sides = function (ctx, r) {
    var v = ctx.canvas, t = ctx.getTransform ? ctx.getTransform() : null; if (!t || !Campus.atSides || !v.isConnected) return [false, false];
    return Campus.atSides(v, (t.a * r.x + t.e) * v.clientWidth / v.width, (t.a * (r.x + r.w) + t.e) * v.clientWidth / v.width);
  };
  /* Most of a drawing stands still while something in it moves: fn(pen) paints the rectangle r only when the key is another one than before, and its picture is laid down in every
     frame. name: which of the pictures of this drawing it is; ground: 'map' when it fills its rectangle with a photograph (docs/lesson.md). What fn asks about the page goes into
     the key as well, but for L.read, which is always there: L.fade asks it. */
  L.keep = function (ctx, name, r, key, fn, ground) {
    var z = ctx.getTransform ? Math.min(2.5, Math.max(1, ctx.getTransform().a)) : 1, all = ctx.canvas.kept || (ctx.canvas.kept = {}), p = all[name] || (all[name] = { c: document.createElement('canvas') }); key = [r.w, r.h, z, L.read()].concat(key).join();
    if (p.key !== key) { p.key = key; p.c.width = Math.ceil(r.w * z); p.c.height = Math.ceil(r.h * z); if (ground) p.c.ground = ground; var x = p.c.getContext('2d'); x.setTransform(z, 0, 0, z, -r.x * z, -r.y * z); fn(x); }
    ctx.drawImage(p.c, r.x, r.y, p.c.width / z, p.c.height / z); if (p.c.view) Campus.scene.apply(null, [ctx].concat(p.c.view));
  };
  /* A picture that fills the box r melts into the night: over w points at its two sides, but for a side that is the side of the screen, and over low points at its foot. On a page
     that is read (L.read) it does not melt: it ends like the photographs of that page, with round corners (Campus.scene). glow: what is cut there is no view but a light or a body,
     and it melts everywhere. What has to stay whole, words before all, is drawn after it. A picture that melts nowhere (no w, no low) always ends with round corners. */
  L.fade = function (ctx, r, w, low, glow) {
    ctx.canvas.view = null; if (!glow && (L.read() || !w && !low)) { if (!Campus.scene(ctx, r.x, r.y, r.w, r.h)) ctx.canvas.view = [r.x, r.y, r.w, r.h]; return; } ctx.save(); ctx.globalCompositeOperation = 'destination-out';
    var at = L.sides(ctx, r), g1 = w ? 1 : 0, g2 = low ? 1 : 0;      /* one point further than the box: a box that ends inside a pixel of the screen leaves no thin line there */
    [[r.x, 0, r.x + w, 0, r.x - g1, r.y, w + g1, r.h], [r.x + r.w, 0, r.x + r.w - w, 0, r.x + r.w - w, r.y, w + g1, r.h], [0, r.y + r.h, 0, r.y + r.h - (low || 0), r.x, r.y + r.h - (low || 0), r.w, (low || 0) + g2]].forEach(function (a, i) {
      if (!a[6] || !a[7] || at[i]) return; var g = ctx.createLinearGradient(a[0], a[1], a[2], a[3]); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(a[4], a[5], a[6], a[7]);
    }); ctx.restore();
  };
  /* The sentence under a figure, written only when its words change. */
  L.say = function (api) { var out = api.readout(), last = null; return function (html) { html = html.replace(/([בלמ])-(<b>)?מינוס/g, '$1$2מינוס'); if (html !== last) { last = html; out.set(html); } }; };
  /* A fixed pseudo-random number, 0 to 1. */
  L.rnd = function (i, k) { var x = Math.sin(i * 127.1 + (k || 0) * 311.7 + 0.5) * 43758.5453; return x - Math.floor(x); };

  /* ---- "our satellite", for every calculation of these chapters ---- */
  L.SAT = { I: 120, m: 400, h: 700, T: 98.6 * 60, wheelH: 4, wheelT: 0.1, wheelRpm: 6000, wheelI: 4 / (6000 * 2 * Math.PI / 60), rod: 30, isp: 225, arm: 0.4 };
  L.onGround = function (deg, h) { return Math.tan(deg * D) * (h || L.SAT.h) * 1000; };      /* metres on the ground for a small angle, straight down */
  /* ---- the small moving pictures of the glossary ---- */
  L.label = function (ctx, s, x, y, c, font, align) {     /* always inside the picture: shrinks a little, slides in from an edge */
    font = font || K.SMALL; align = align || 'center'; var W = ctx.canvas.sheet || ctx.canvas.clientWidth || ctx.canvas.width, m = 6, tw = L.wide(ctx, s, font);
    if (tw > W - 2 * m) { var px = parseFloat((/([\d.]+)px/.exec(font) || [0, 12])[1]), f = Math.max(9, px * (W - 2 * m) / tw); font = font.replace(/[\d.]+px/, f.toFixed(1) + 'px'); tw = tw * f / px; }
    var l = align === 'center' ? x - tw / 2 : align === 'right' ? x - tw : x; if (l < m) x += m - l; else if (l + tw > W - m) x -= l + tw - (W - m); K.text(ctx, s, x, y, c, font, align, true);
  };
  /* One small picture: how high it is for its width, and draw(ctx, w, h, t, C, api) with t in seconds. A hand can also pull its time back, never below 0, so a drawing remembers nothing
     from one moment to the next. And its first moment tells the idea already: a reader who asked for less motion sees only that one.
     own(api, cv) builds the controls of a picture that has any, before it is drawn; what it gives back comes to draw as its last word. */
  L.pic = function (aspect, draw, own) {
    return function (host, api) {
      var cv = api.canvas(aspect), t = 0, seen = -1, o = own && own(api, cv);
      api.onDraw(function () { cv.ctx.clearRect(0, 0, cv.w, cv.h); cv.ctx.imageSmoothingQuality = 'high'; draw(cv.ctx, cv.w, cv.h, t, api.colors, api, o); });
      api.loop(function (dt) { if (!dt) return; t = Math.max(0, t + dt); if (Math.abs(t - seen) < 0.03) return; seen = t; api.redraw(); });
    };
  };
  /* A small picture in which nothing moves by itself: draw(ctx, w, h, C, api, own). */
  L.fixed = function (aspect, draw, own) {
    return function (host, api) { var cv = api.canvas(aspect), o = own && own(api, cv); api.onDraw(function () { cv.ctx.clearRect(0, 0, cv.w, cv.h); cv.ctx.imageSmoothingQuality = 'high'; draw(cv.ctx, cv.w, cv.h, api.colors, api, o); }); };
  };
  /* A story of T seconds that is told again and again. u: where it is now. veil: how much of it is covered at the turn (L.dark), so that nothing jumps; never at the very first moment. */
  L.lap = function (t, T) { var u = t % T, e = 0.35; return { u: u, veil: u > T - e ? (u - T + e) / e : t > T && u < e ? 1 - u / e : 0 }; };
  /* The same turn for a story that stands on the page itself: everything fades out and comes back. */
  L.gone = function (ctx, w, h, v) { if (v > 0.01) { ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.globalAlpha = Math.min(1, v); ctx.fillRect(0, 0, w, h); ctx.restore(); } };
  L.dark = function (ctx, r, v) { if (v > 0.01) { ctx.fillStyle = 'rgba(4,8,16,' + v.toFixed(2) + ')'; ctx.fillRect(r.x, r.y, r.w, r.h); } };
  /* What fn draws on a photograph gets a dark rim, which keeps it clear of what is behind it. */
  L.rim = function (ctx, blur, fn) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.95)'; ctx.shadowBlur = blur; fn(); fn(); ctx.restore(); fn(); };
  /* Words on a photograph, in a picture w points wide. They never leave it: they move in from its edge, and get smaller when they are too long for it. */
  L.word = function (ctx, w, s, x, y, col, font, al) {
    font = font || K.SMALL; al = al || 'center'; var m = 8, tw = L.wide(ctx, s, font), px = parseFloat(/([\d.]+)px/.exec(font)[1]);
    if (tw > w - 2 * m) { font = font.replace(/[\d.]+px/, Math.max(9, px * (w - 2 * m) / tw).toFixed(1) + 'px'); tw = L.wide(ctx, s, font); }
    var l = al === 'center' ? x - tw / 2 : al === 'right' ? x - tw : x; x += Math.max(0, m - l) - Math.max(0, l + tw - w + m); L.rim(ctx, 4, function () { K.text(ctx, s, x, y, col, font, al, true); });
  };
  /* Everything that fn draws stays inside the box r, with round corners; at a side of the screen they are square, as those of every picture (Campus.atSides), but for a box that asks for
     its own round. The box ends with a whole pixel of the screen: at 125% or 150%, where a picture ended inside one, a shade over it did not cover its last line, and a thin light line
     stood there. */
  L.inside = function (ctx, r, fn, round) {
    var q = round == null ? 14 : round, t = ctx.getTransform ? ctx.getTransform() : null, cut = [false, false]; ctx.save();
    if (t && t.a > 0 && t.d > 0 && !t.b && !t.c) {
      var x0 = Math.ceil(t.a * r.x + t.e - 0.02), y0 = Math.ceil(t.d * r.y + t.f - 0.02), x1 = Math.floor(t.a * (r.x + r.w) + t.e + 0.02), y1 = Math.floor(t.d * (r.y + r.h) + t.f + 0.02);
      r = { x: (x0 - t.e) / t.a, y: (y0 - t.f) / t.d, w: (x1 - x0) / t.a, h: (y1 - y0) / t.d };
      if (round == null) cut = L.sides(ctx, r);
    }
    q = Math.max(0, Math.min(q, r.w / 2, r.h / 2)); var a = cut[0] ? 0 : q, b = cut[1] ? 0 : q;
    ctx.beginPath(); ctx.moveTo(r.x + a, r.y); ctx.arcTo(r.x + r.w, r.y, r.x + r.w, r.y + r.h, b); ctx.arcTo(r.x + r.w, r.y + r.h, r.x, r.y + r.h, b);
    ctx.arcTo(r.x, r.y + r.h, r.x, r.y, a); ctx.arcTo(r.x, r.y, r.x + r.w, r.y, a); ctx.closePath(); ctx.clip(); ctx.imageSmoothingQuality = 'high'; fn(); ctx.restore();
  };
  /* The Sun, as the satellite SDO sees it (campus/assets/ground/sun-disk.webp), with its light around it; glow: how far the light reaches, in radii (0 = none). */
  L.sun = function (ctx, x, y, r, C, glow) {
    var g = ctx.createRadialGradient(x, y, r * 0.7, x, y, r * (glow || 2.6)), c = C.you.slice(0, 7), im = S.shot('sun-disk'); g.addColorStop(0, c + 'aa'); g.addColorStop(0.4, c + '3a'); g.addColorStop(1, c + '00');
    ctx.save(); if (glow !== 0) { ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * (glow || 2.6), 0, 7); ctx.fill(); }
    ctx.imageSmoothingQuality = 'high'; if (im) ctx.drawImage(im, x - r, y - r, 2 * r, 2 * r); else { ctx.canvas.waits = true; ctx.fillStyle = '#ffc93c'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } ctx.restore();
  };
  L.scene = function (ctx, w, h, items, o) {     /* a small three-dimensional picture; returns its camera */
    o = o || {}; var cam = S.orbitCam({ x: o.x || 0, y: o.y || 0, w: w, h: h, dist: o.dist || 7, yaw: o.yaw == null ? 40 : o.yaw, pitch: o.pitch == null ? 18 : o.pitch, fov: o.fov || 34, at: o.at || [0, 0, 0], shift: o.shift });
    if (o.stars !== 0) S.stars(ctx, cam, { a: o.stars || 0.5 }); S.draw(ctx, { cam: cam, items: items, sun: o.sun || [0.35, 0.55, -0.75], shine: 0.5, amb: o.amb == null ? 0.26 : o.amb, earth: o.earth }); return cam;
  };
  /* Our satellite as a small picture that can move in every frame: painted once for each way it is seen, and then laid down with its middle at (x, y). s: pixels to a metre (its body is about 1 metre, 4 with its wings).
     o: as in S.sat (wing, dish, fire, hide), yaw and pitch: from where it is seen (S.orbitCam), sun: where its light comes from, turn: how far the picture itself is turned, in radians */
  var SATS = {}, many = 0;
  L.sat = function (ctx, x, y, s, o) {
    o = o || {}; var z = 2 * (ctx.getTransform ? Math.min(2.5, Math.max(1, Math.hypot(ctx.getTransform().a, ctx.getTransform().b))) : 1), b = Math.ceil(4.6 * s * z), key = b + JSON.stringify(o, function (k, v) { return k === 'turn' ? undefined : v; }), c = SATS[key];
    if (!c) {
      if (++many > 60) { SATS = {}; many = 1; } c = SATS[key] = document.createElement('canvas'); c.width = c.height = b;
      S.draw(c.getContext('2d'), { cam: S.orbitCam({ x: 0, y: 0, w: b, h: b, yaw: o.yaw == null ? 40 : o.yaw, pitch: o.pitch == null ? 18 : o.pitch, dist: 40, fov: 2 * Math.atan(2.3 / 40) / D }), items: S.sat(o), sun: o.sun || [0.35, 0.55, -0.75], shine: 0.5, amb: 0.3, shadow: 0 });
    }
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.turn || 0); ctx.drawImage(c, -b / z / 2, -b / z / 2, b / z, b / z); ctx.restore();
  };
  L.flow = function (ctx, x0, y0, x1, y1, n, v, t, c, r) { for (var i = 0; i < n; i++) { var u = ((t * v + i / n) % 1 + 1) % 1; K.dot(ctx, x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, r || 3, c); } };
  L.wave = function (t, a) { a = a || 4; var u = (t % a) / a; return u < 0.5 ? L.ease(2 * u) : L.ease(2 - 2 * u); };     /* 0 to 1 and back */
})();
