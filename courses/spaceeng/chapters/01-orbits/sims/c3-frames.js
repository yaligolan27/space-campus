/* Chapter 1, topic 3: frames of reference. Two axes laid on the photograph of a farm, an axis that has to point at something in the sky, and one day
   round the real Earth, seen by someone who stands still among the stars and by someone who turns with the ground. Uses Sat3, Lab and Real. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH06, S = window.Sat3, L = window.Lab, R = window.Real, D = Math.PI / 180, TAU = 2 * Math.PI, Z = [0, 0, 1];

  /* =====================================================================================
     1. A frame of two axes laid on the ground: the same house gets other numbers when the origin moves or the axes turn.
     World: units of 100 metres, x = east, y = north, (0, 0) = where the origin stands at the start. The house is at (4, 3).
     ===================================================================================== */
  var HOUSE = [4, 3], HOME = [31, -14];      /* HOME: the roof itself, in metres from the point that Lab.FARM calls the farm house */
  Campus.sim('t3-origin', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.0 : 0.5), O = [0, 0], land = null, key = '';
    var rot = api.slider({ label: 'סיבוב הצירים', min: -90, max: 90, step: 5, value: 0, unit: '°', digits: 0 });
    api.button('איפוס', function () { O = [0, 0]; rot.set(0); });
    var say = L.say(api), f = K.fmt;
    api.note('תצלום אוויר אמיתי של חווה בקנזס, ארצות הברית. גררו את הראשית כדי להזיז אותה, או את ציר X כדי לסובב את הצירים. הבית לא זז אף פעם: הצירים הם רק הדרך שלנו לתאר איפה הוא.');
    api.onState(function (s) { if (s.ox != null) O[0] = s.ox; if (s.oy != null) O[1] = s.oy; if (s.rot != null) rot.set(s.rot); });
    api.keeps(function () { return O; }, function (v) { O = v; });
    /* u = pixels to a unit; (cx, cy) = the middle of the picture, in units */
    function lay() { var w = cv.w, h = cv.h; return { u: Math.min(w / 11.6, h / 7.6), cx: 2.9, cy: 2.15 }; }
    function scr(g, p) { return [cv.w / 2 + (p[0] - g.cx) * g.u, cv.h / 2 - (p[1] - g.cy) * g.u]; }
    var hand = api.grab(cv, [
      { r: 20, at: function () { return scr(lay(), O); },
        set: function (x, y) { var g = lay(); O = [K.clamp(Math.round(((x - cv.w / 2) / g.u + g.cx) * 2) / 2, -2, 7.5), K.clamp(Math.round(((cv.h / 2 - y) / g.u + g.cy) * 2) / 2, -1, 5)]; } },
      { color: C.b, at: tip, set: function (x, y) { var o = scr(lay(), O), d = Math.atan2(o[1] - y, x - o[0]) / D; rot.set(K.clamp(Math.round(d / 5) * 5, -90, 90)); } }
    ], { hint: 'גררו את הראשית או את ציר X' });
    /* the farthest point of an axis that is still inside the picture */
    function end(a, far) { var g = lay(), t, q; for (t = far; t >= 1.5; t -= 0.25) { q = scr(g, [O[0] + Math.cos(a) * t, O[1] + Math.sin(a) * t]); if (q[0] > 20 && q[0] < cv.w - 20 && q[1] > 20 && q[1] < cv.h - 20) return q; } return q; }
    function tip() { return end(rot.value * D, 6.6); }
    /* the ground, drawn once for every size: the wide photograph, and over its middle the sharp one, with soft edges */
    function ground(g) {
      var z = Math.min(2, window.devicePixelRatio || 1), k = [cv.w, cv.h, z].join(), a = S.shot('fields-3km', again), b = S.shot('farm-1km', again); if (!a || !b) return null; if (k === key) return land; key = k;
      var c = document.createElement('canvas'), m = document.createElement('canvas'), x, y, mpp = 100 / g.u, W = cv.w, H = cv.h; c.width = m.width = Math.round(W * z); c.height = m.height = Math.round(H * z);
      function put(q, im, wide, high) { var e = (g.cx - HOUSE[0]) * 100 + HOME[0] + L.FARM.at[0], n = (g.cy - HOUSE[1]) * 100 + HOME[1] + L.FARM.at[1]; q.setTransform(z, 0, 0, z, 0, 0); q.imageSmoothingQuality = 'high'; q.drawImage(im, W / 2 - (e + wide / 2) / mpp, H / 2 + (n - high / 2) / mpp, wide / mpp, high / mpp); return [W / 2 - (e + wide / 2) / mpp, H / 2 + (n - high / 2) / mpp, wide / mpp, high / mpp]; }
      x = c.getContext('2d'); put(x, a, 3600, 2400); y = m.getContext('2d'); var r = put(y, b, 1200, 800), s = 40 / mpp;
      y.globalCompositeOperation = 'destination-in'; [[r[0], 0, r[0] + r[2], 0], [0, r[1], 0, r[1] + r[3]]].forEach(function (l, i) { var e = s / (i ? r[3] : r[2]), t = y.createLinearGradient(l[0], l[1], l[2], l[3]); t.addColorStop(0, 'rgba(0,0,0,0)'); t.addColorStop(e, '#000'); t.addColorStop(1 - e, '#000'); t.addColorStop(1, 'rgba(0,0,0,0)'); y.fillStyle = t; y.fillRect(-5, -5, W + 10, H + 10); });
      x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(m, 0, 0); c.ground = 'map'; return land = c;
    }
    function again() { api.redraw(); }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = lay(), a = rot.value * D, ex = [Math.cos(a), Math.sin(a)], ey = [-Math.sin(a), Math.cos(a)], d = [HOUSE[0] - O[0], HOUSE[1] - O[1]], px = d[0] * ex[0] + d[1] * ex[1], py = d[0] * ey[0] + d[1] * ey[1], im = ground(g);
      function along(e, t) { return scr(g, [O[0] + e[0] * t, O[1] + e[1] * t]); }
      ctx.clearRect(0, 0, w, h);
      R.inside(ctx, { x: 0, y: 0, w: w, h: h }, function () {
        if (im) ctx.drawImage(im, 0, 0, w, h); else { ctx.fillStyle = '#2c4a2c'; ctx.fillRect(0, 0, w, h); }
        ctx.fillStyle = 'rgba(4,10,16,.16)'; ctx.fillRect(0, 0, w, h);
        var o = scr(g, O), p = scr(g, HOUSE), fx = along(ex, px), fy = along(ey, py);
        [[ex, C.b, 'X', a, px], [ey, C.c, 'Y', a + Math.PI / 2, py]].forEach(function (q, i) {
          var e = q[0], t, s, b0 = along(e, -14), far = end(q[3], i ? 4.9 : 6.6), nx = -e[1], ny = e[0];
          K.line(ctx, b0[0], b0[1], o[0], o[1], q[1] + '88', 1.5, [4, 5]);
          R.arrow(ctx, o[0], o[1], far[0], far[1], q[1], 2.4);
          var reach = Math.hypot(far[0] - o[0], far[1] - o[1]) / g.u;
          for (t = 1; t < reach - 0.4; t++) { s = along(e, t); K.line(ctx, s[0] - nx * 4.5, s[1] + ny * 4.5, s[0] + nx * 4.5, s[1] - ny * 4.5, q[1], 1.8); }
          R.word(ctx, q[2], far[0] + nx * 15, far[1] - ny * 15, q[1], K.SYM);
        });
        K.line(ctx, p[0], p[1], fx[0], fx[1], C.c, 1.8, [4, 4]); K.line(ctx, p[0], p[1], fy[0], fy[1], C.b, 1.8, [4, 4]);
        ctx.save(); ctx.lineCap = 'round'; K.line(ctx, o[0], o[1], fx[0], fx[1], C.b, 6); K.line(ctx, o[0], o[1], fy[0], fy[1], C.c, 6); ctx.restore();
        /* the two numbers stand on what they measure, on the side away from the house */
        var taken = []; [[ex, px, C.b, ey, py], [ey, py, C.c, ex, px]].forEach(function (q) { if (Math.abs(q[1]) < 0.4) return; var m = along(q[0], q[1] / 2), s = q[4] > 0 ? -1 : 1, x = K.clamp(m[0] + q[3][0] * s * 17, 20, w - 20), y = K.clamp(m[1] - q[3][1] * s * 17, 12, h - 12); taken.push([x - 17, y - 9, x + 17, y + 9]); R.word(ctx, H.sgn(q[1], 1), x, y, q[2], K.LABEL); });
        K.ring(ctx, p[0], p[1], 0.42 * g.u, C.you, 2.5); R.word(ctx, 'הבית', p[0], p[1] - 0.42 * g.u - 12, C.you, K.LABEL, true);
        K.dot(ctx, o[0], o[1], 6, '#ffffff'); hand.paint(ctx);
        /* the origin has its name under it, or on another side where one of the numbers stands there */
        var q = K.spot(ctx, 'הראשית', K.SMALL, taken, [[-6, 22], [-6, -22], [-38, 0], [38, 0]].map(function (z) { return [K.clamp(o[0] + z[0], 34, w - 34), K.clamp(o[1] + z[1], 12, h - 12)]; })); R.word(ctx, 'הראשית', q[0], q[1], '#ffffff', K.SMALL, true);
        /* one step of the axes on the ground */
        var bx = w - 14, by = h - 13; R.word(ctx, '100 מטר', bx, by - 13, '#ffffff', K.SMALL, true, 'right'); K.line(ctx, bx - g.u, by, bx, by, '#ffffff', 2.5); K.line(ctx, bx - g.u, by - 4, bx - g.u, by + 4, '#ffffff', 2); K.line(ctx, bx, by - 4, bx, by + 4, '#ffffff', 2);
      }, 12);
      var far = Math.round(Math.sqrt(px * px + py * py) * 100);
      say('במערכת הצירים הזאת, המספרים של <span class=\'c-you\'>הבית</span> הם <b>' + H.sgn(px, 1) + '</b> לאורך <span class=\'c-b\'>X</span> ' + (py <= -0.05 ? 'ומינוס <b>' + H.sgn(-py, 1) : 'ו-<b>' + H.sgn(py, 1)) + '</b> לאורך <span class=\'c-c\'>Y</span>, במאות מטרים. המרחק שלו מהראשית: <b>' + f(far) + ' מטר</b>. ' +
        (O[0] || O[1] ? 'הראשית הוזזה, ולכן גם המרחק ממנה השתנה.' : rot.value ? 'הצירים רק סובבו: המספרים השתנו, והמרחק מהראשית נשאר 500 מטר.' : 'זו נקודת ההתחלה.'));
    });
  });

  /* =====================================================================================
     2. Three things the first axis could point at: the Moon, the Greenwich meridian, the vernal equinox. Only the last one stays put.
     World: the Sun at (0, 0, 0), the way of the Earth is a circle of radius 1 in the plane z = 0, x = the vernal equinox. Not to scale.
     ===================================================================================== */
  var YEAR = 365.25, TILT = 23.44, MOON = 27.32, POLE = [0, Math.sin(TILT * D), Math.cos(TILT * D)], EAST = [0, Math.cos(TILT * D), -Math.sin(TILT * D)];
  var MONTH = [['במרץ', 31], ['באפריל', 30], ['במאי', 31], ['ביוני', 30], ['ביולי', 31], ['באוגוסט', 31], ['בספטמבר', 30], ['באוקטובר', 31], ['בנובמבר', 30], ['בדצמבר', 31], ['בינואר', 31], ['בפברואר', 28]];
  /* d counts from the moment of the equinox, in the afternoon of 20 March */
  function dateOf(d) { var n = 20 + Math.floor(d + 0.6), k = 0; while (n > MONTH[k % 12][1]) { n -= MONTH[k % 12][1]; k++; } return n + ' ' + MONTH[k % 12][0]; }
  var AXIS = { eq: ['נקודת האביב', 18, 'c'], moon: ['הירח', 4, 'a'], gw: ['קו גריניץ\'', 0.3, 'd'] };      /* name, days a second, colour */
  var VIEW = 118;      /* where the camera stands: on the side to which the north pole leans, so the equator lies open */
  var SEASON = [[0, '20 במרץ'], [92.75, '21 ביוני'], [186.4, '23 בספטמבר'], [276.25, '21 בדצמבר']];
  Campus.sim('t3-axes', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1 : 0.5), ax = 'eq', run = true, cam = null, G = null, four = null, was = '';
    var cc = api.choice({ label: 'הציר אל', options: Object.keys(AXIS).map(function (k) { return { value: k, label: AXIS[k][0] }; }), value: 'eq', onChange: function (v) { ax = v; go(0); run = true; } });
    var ds = api.slider({ label: 'ימים מאז 20 במרץ', min: 0, max: 365, step: 0.05, value: 0, digits: 0, unit: 'ימים', onInput: function () { run = false; } });
    var say = L.say(api);
    api.note('לא בקנה מידה: השמש והירח רחוקים הרבה יותר, וכדור הארץ קטן הרבה יותר. ציר הסיבוב של כדור הארץ נטוי ב-23.4°, וגם הוא שומר על הכיוון שלו כל השנה. את הסיבוב היומי רואים רק כשהציר מכוון אל קו גריניץ\'.');
    function go(v) { ds.roll(v); }
    api.onState(function (s) { if (s.ax) { ax = s.ax; cc.set(s.ax); } run = false; if (s.d != null) go(s.d); });
    api.keeps(function () { return run; }, function (v) { run = v; });      /* opened on the whole screen it goes on running, or goes on standing */
    S.onPhotos(function () { four = null; api.redraw(); });
    function where(d) { var a = Math.PI + TAU * d / YEAR; return [Math.cos(a), Math.sin(a), 0]; }
    function ball(p, turn) { return S.earthBall(p, G.re, S.mul(S.turn([1, 0, 0], -TILT), S.turn(Z, turn))); }
    function set(w, h) {
      var up = K.clamp(26 + 25 * (h / w - 0.45), 26, 42), far = 9, long = Math.min(78, w * 0.17), ro = Math.min(w / 2 - long * 0.9 - 14, (h / 2 - 48) / Math.sin(up * D) / 1.06);
      cam = S.camera({ x: 0, y: 0, w: w, h: h, eye: [far * Math.cos(up * D) * Math.cos(VIEW * D), far * Math.cos(up * D) * Math.sin(VIEW * D), far * Math.sin(up * D)], at: [0, 0, 0], up: Z, fov: 2 * Math.atan(h / 2 / ro / far) / D, fit: w / h, shift: [0, 7 / h] });
      G = { ro: ro, len: long / ro, re: K.clamp(long * 0.37, 14, 28) / ro };
    }
    /* the Earth in the four seasons, painted once: each one is lit from the Sun */
    function seasons() {
      var z = Math.min(2, window.devicePixelRatio || 1); return SEASON.map(function (s) {
        var p = where(s[0]), q = cam.at(p), r = cam.px(p, G.re) + 3, c = document.createElement('canvas'), x; c.width = c.height = Math.ceil(2 * r * z); x = c.getContext('2d'); x.setTransform(z, 0, 0, z, (r - q[0]) * z, (r - q[1]) * z);
        S.draw(x, { cam: cam, items: [ball(p, VIEW - 25)], sun: S.scale(p, -1), shadow: 0, shine: 0.15, cover: 0.35, night: 0.45 }); return { c: c, q: q, r: r, p: p };
      });
    }
    var hand = api.grab(cv, [{ r: 22, at: function () { var q = cam && cam.at(where(ds.value)); return q ? [q[0], q[1]] : [-99, -99]; },
      set: function (x, y) { var v = cam.ray(x, y); if (v[2] > -0.05) return; var q = S.add(cam.eye, v, -cam.eye[2] / v[2]), a = Math.atan2(q[1], q[0]) - Math.PI, d = ((a / TAU) % 1 + 1) % 1 * YEAR; run = false; if (Math.abs(d - ds.value) > 200) d = d > ds.value ? 0 : 365; go(Math.min(365, d)); } }], { hint: 'גררו את כדור הארץ לאורך המסלול' });
    L.alive(api, function (dt) { if (run) go((ds.value + dt * AXIS[ax][1]) % 365); else return false; });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, d = ds.value, col = C[AXIS[ax][2]], p = where(d), sunA = 360 * d / YEAR, turn = ax === 'eq' ? 0 : ax === 'moon' ? 360 * d / MOON : 360 * d * 1.0027379, k = [w, h].join(), i, j;
      if (k !== was) { was = k; set(w, h); four = null; } if (!four) four = seasons();
      var E = cam.at(p), O = cam.at([0, 0, 0]), re = cam.px(p, G.re), way = ax === 'gw' ? S.add(S.scale([1, 0, 0], Math.cos(turn * D)), EAST, Math.sin(turn * D)) : flat(1, ax === 'moon' ? turn : 0), up = ax === 'gw' ? EAST : [0, 1, 0];
      ctx.clearRect(0, 0, w, h);
      var pts = []; for (j = 0; j <= 120; j++) pts.push(flat(1, j * 3)); S.path(ctx, cam, pts, C.line, 1.5);
      /* the Sun */
      window.Real.sun(ctx, O[0], O[1], 17, api, 2.8);
      K.text(ctx, 'השמש', O[0], O[1] - 31, C.you, K.SMALL, 'center', true);
      function arrow(from, dir, r0, len, color, wd) { return S.arrow(ctx, cam, S.add(from, dir, r0), S.add(from, dir, len), color, wd); }
      /* where the letters of its axes stand, and how free a place for a word is of them and of the Earth itself: 1, less as they come near, 0 when they are there */
      var z1 = cam.at(S.add(p, POLE, G.len * 1.2)), y1 = cam.at(S.add(p, EAST, G.len * 1.2)), t1 = cam.at(S.add(p, way, G.len * (ax === 'moon' ? 1.3 : 1.2)));
      y1[1] = Math.min(y1[1], h - 9);      /* in December the axis points out of the picture on a large screen */
      function free(s, x, y) { var tw = L.wide(ctx, s, K.SMALL), g = 99; [[E, re], [z1, 7], [y1, 7], [t1, 8]].forEach(function (o) { g = Math.min(g, Math.max(x - o[0][0], o[0][0] - x - tw, Math.abs(y - o[0][1]) - 9) - o[1]); }); return K.clamp((g - 1) / 14, 0, 1); }
      function word(s, x, y, c, a) { if (a < 0.06) return; ctx.save(); ctx.globalAlpha = a; K.text(ctx, s, x, y, c, K.SMALL, 'left', true); ctx.restore(); }
      /* the same axis in the four seasons: the arrows are parallel */
      if (ax === 'eq') four.forEach(function (s, n) { ctx.save(); if (Math.hypot(s.q[0] - E[0], s.q[1] - E[1]) > re * 1.6) { ctx.globalAlpha = 0.62; ctx.drawImage(s.c, s.q[0] - s.r, s.q[1] - s.r, 2 * s.r, 2 * s.r); ctx.globalAlpha = 0.6; arrow(s.p, [1, 0, 0], G.re, G.len, col, 2.4); } ctx.restore(); var x = s.q[0] + (n > 1 ? -6 : s.r + 7), y = s.q[1] + (n > 1 ? s.r + 11 : n ? -8 : 5); word(SEASON[n][1], x, y, C.muted, free(SEASON[n][1], x, y)); });      /* a date stands beside its Earth, unless the Earth of today passes over it */
      /* from the Earth to the Sun: this direction does turn, once a year */
      var to = S.scale(p, -1); S.path(ctx, cam, [S.add(p, to, G.re), S.add(p, to, 1 - 17 / G.ro)], C.you, 1.6, [5, 5]);
      if (ax === 'eq' && sunA > 5 && sunA < 355) { var end = sunA > 180 ? sunA - 360 : sunA, a = []; for (j = 0; j <= 30; j++) a.push(S.add(p, flat(G.len * 0.66, end * j / 30))); S.path(ctx, cam, a, C.you, 2); }
      if (ax === 'moon') { pts = []; for (j = 0; j <= 60; j++) pts.push(S.add(p, flat(G.len, j * 6))); S.path(ctx, cam, pts, C.line, 1.3, [3, 4]); }
      if (ax !== 'eq' && turn > 2) { var t0 = turn % 360, n = Math.max(3, Math.round(t0 / 6)); ctx.save(); ctx.fillStyle = col.slice(0, 7) + '2a'; ctx.beginPath(); ctx.moveTo(E[0], E[1]); for (j = 0; j <= n; j++) { var u = t0 * j / n * D, q = cam.at(S.add(S.add(p, [1, 0, 0], G.len * 0.74 * Math.cos(u)), up, G.len * 0.74 * Math.sin(u))); ctx.lineTo(q[0], q[1]); } ctx.closePath(); ctx.fill(); ctx.restore(); }
      /* the main Earth with its own axis, and the chosen one */
      var behind = S.dot(way, S.unit(cam.eye)) < 0; if (behind) arrow(p, way, 0, G.len, col, 3.6);
      arrow(p, S.scale(POLE, -1), 0, G.re * 1.45, C.muted, 1.6);
      var items = [ball(p, ax === 'gw' ? turn : VIEW - 25)]; S.draw(ctx, { cam: cam, items: items, sun: to, shadow: 0, shine: 0.2, cover: 0.35, night: 0.45 });
      arrow(p, POLE, G.re, G.len * 0.98, C.muted, 2); if (!behind) arrow(p, way, ax === 'gw' ? G.re : G.re * 0.98, G.len, col, 3.6);
      if (ax === 'eq') { arrow(p, EAST, G.re, G.len * 0.98, C.muted, 2); K.text(ctx, 'Y', y1[0], y1[1], C.muted, K.SMALL, 'center'); }
      var tip = cam.at(S.add(p, way, G.len)); K.text(ctx, 'Z', z1[0], z1[1], C.muted, K.SMALL, 'center');
      if (ax === 'moon') S.draw(ctx, { cam: cam, items: [{ id: 'moon', m: 'ball', c: '#c9c6bf', r: 0.95, M: S.mat(S.add(p, way, G.len), null, 6.5 / G.ro), noShadow: true }], sun: to, shadow: 0, amb: 0.2, shine: 0 }), K.ring(ctx, tip[0], tip[1], 6.5, C.muted, 1);
      K.text(ctx, 'X', t1[0], t1[1], col, K.LABEL, 'center');
      /* where the arrows point is written over the arrow of September, and while the Earth passes there, over the one of June */
      if (ax === 'eq') { var to1 = 'אל נקודת האביב', ends = [186.4, 92.75].map(function (t) { return cam.at(S.add(where(t), [1, 0, 0], G.len)); }), a1 = free(to1, 8, ends[0][1] - 15), x2 = ends[1][0] - L.wide(ctx, to1, K.SMALL) / 2;
        word(to1, 8, ends[0][1] - 15, col, a1); word(to1, x2, ends[1][1] - 15, col, Math.min(1 - a1, free(to1, x2, ends[1][1] - 15))); }
      hand.paint(ctx, C.b);
      var off = Math.round(Math.min(sunA, 360 - sunA)), days = Math.floor(d + 1e-6);
      say(ax === 'eq' ? (off < 1 ? 'ב-20 במרץ הציר מצביע <b>ישר אל השמש</b>. מכאן הכיוון שנבחר.' : 'ב-' + dateOf(d) + ' השמש כבר ' + off + '° משם, והציר <b>עדיין פונה לאותו כיוון</b>.')
        : ax === 'moon' ? (days ? 'אחרי ' + days + ' ימים הציר הסתובב <b>' + K.fmt(turn) + '°</b>' : 'הציר מצביע <b>אל הירח</b>') + '. הירח מקיף אותנו בכל 27.3 ימים, והציר מסתובב איתו.'
        : (d * 24 >= 1 ? 'אחרי ' + K.fmt(Math.floor(d * 24)) + ' שעות הציר הסתובב <b>' + K.fmt(turn) + '°</b>' : 'הציר מצביע <b>אל קו גריניץ\'</b>') + '. קו גריניץ\' מסתובב עם כדור הארץ, פעם ביממה.');
    });
  });

  /* =====================================================================================
     3. One day in two frames: ECI, which stands still among the stars, and ECEF, which turns with the ground.
     World: 1 = the radius of the Earth, z = north. An angle is measured from the direction of the vernal equinox, eastward.
     ===================================================================================== */
  var SITE = { lat: 32.08, lon: 34.78 }, GEO_LON = 34.78;      /* Tel Aviv, and a geostationary satellite on its meridian */
  var RATE = 360 * 3600 / K.T_SID, PLANE = 115;      /* degrees an hour, the turning of the Earth; the direction of the plane of the polar orbit */
  var RING = 2.3, POLAR = 1.2, FIELD = null;      /* where the two satellites are drawn; in truth 6.6 and about 1.1 */
  function flat(r, a) { return [r * Math.cos(a * D), r * Math.sin(a * D), 0]; }
  /* the picture in the box b. off = how far it is turned against the stars, in degrees: 0 = we stand still among them, minus the turn of the Earth = we turn with the ground */
  function frames(ctx, b, C, hours, off, m, o) {
    o = o || {}; var up = o.small ? 40 : 56, out = o.small ? 1.95 : RING + 0.12, p = Math.min((b.w / 2 - (o.small ? 6 : 12)) / out, (b.h / 2 - (o.small ? 6 : 10)) / (out * Math.sin(up * D) * 1.06)), dist = 13, th = hours * RATE, gr = off + th, j;
    var cam = S.camera({ x: b.x, y: b.y, w: b.w, h: b.h, eye: [dist * Math.cos(up * D) * Math.cos(45 * D), dist * Math.cos(up * D) * Math.sin(45 * D), dist * Math.sin(up * D)], at: [0, 0, o.small ? 0.2 : 0], up: Z, fov: 2 * Math.atan(b.h / 2 / p / dist) / D, fit: b.w / b.h }), e = S.unit(cam.eye);
    function arc(r, a0, a1, color, w, tip) { if (Math.abs(a1 - a0) < 3) return; var pts = [], n = Math.max(6, Math.round(Math.abs(a1 - a0) / 5)); for (j = 0; j <= n; j++) pts.push(flat(r, a0 + (a1 - a0) * j / n)); S.path(ctx, cam, pts, color, w); if (!tip) return; var q = cam.at(flat(r, a1)), z = cam.at(flat(r, a1 - (a1 > a0 ? 1 : -1))), g = Math.atan2(q[1] - z[1], q[0] - z[0]), s = 5 + 1.4 * w; ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(q[0] + s * Math.cos(g), q[1] + s * Math.sin(g)); [2.3, -2.3].forEach(function (d) { ctx.lineTo(q[0] + 0.8 * s * Math.cos(g + d), q[1] + 0.8 * s * Math.sin(g + d)); }); ctx.closePath(); ctx.fill(); ctx.restore(); }
    function polar(front) { var u = flat(1, PLANE + off), pts = [], n = 96; for (j = 0; j <= n; j++) { var t = j / n * TAU, q = S.add(S.scale(u, POLAR * Math.cos(t)), Z, POLAR * Math.sin(t)), was = S.add(S.scale(u, POLAR * Math.cos(t - TAU / n)), Z, POLAR * Math.sin(t - TAU / n)); pts.push(S.dot(q, e) > 0 === front || S.dot(was, e) > 0 === front ? q : null); } S.path(ctx, cam, pts, C.e, o.small ? 2 : 2.8); }
    /* far stars: they keep still together with the orange axes */
    if (!FIELD) { FIELD = []; for (j = 0; j < 230; j++) FIELD.push([flat(1.2 + 9 * Math.sqrt(L.rnd(j, 1)), 360 * L.rnd(j, 2)), 0.4 + 1.1 * Math.pow(L.rnd(j, 3), 4)]); }
    ctx.save(); ctx.beginPath(); ctx.rect(b.x, b.y, b.w, b.h); ctx.clip(); FIELD.forEach(function (s) { var q = cam.at(S.add(S.apply(S.turn(Z, off), s[0]), Z, -4)); if (!q) return; ctx.globalAlpha = 0.35 + 0.4 * s[1]; K.dot(ctx, q[0], q[1], s[1], C.text); }); ctx.restore();
    /* the plane of the equator, and the ring of the satellite that stays above one place */
    ctx.save(); ctx.beginPath(); for (j = 0; j <= 72; j++) { var g = cam.at(flat(o.small ? 1.75 : RING, j * 5)); if (j) ctx.lineTo(g[0], g[1]); else ctx.moveTo(g[0], g[1]); } ctx.fillStyle = C.a.slice(0, 7) + '14'; ctx.fill(); if (!o.small) { ctx.strokeStyle = C.line; ctx.lineWidth = 1.3; ctx.setLineDash([3, 5]); ctx.stroke(); } ctx.restore();
    polar(false);
    /* what moved since the start leaves a trail, in the colour of the thing that moved */
    var span = Math.min(th, 359);
    if (!o.small) { if (m < 0.5) { arc(RING, gr + GEO_LON - span, gr + GEO_LON, C.you.slice(0, 7) + 'aa', 3); arc(1.36, gr - span, gr, C.a, 2.4, true); } else { arc(1.94, off + span, off, C.b, 2.4, true); arc(1.36, off + PLANE + span, off + PLANE, C.e, 2.4, true); } }
    else if (m < 0.5) arc(1.3, gr - span, gr, C.a, 2, true); else arc(1.66, off + span, off, C.b, 2, true);
    /* the axes: the pair that keeps still among the stars is orange, the pair that is fixed in the ground is blue, and the third axis is the same for both */
    function axis(a, far, color, w) { S.arrow(ctx, cam, flat(1, a), flat(far, a), color, w); return cam.at(flat(far, a)); }
    var ax = [[off, o.small ? 1.85 : 2.06, C.b, 'X'], [off + 90, o.small ? 1.85 : 2.06, C.b, 'Y'], [gr, o.small ? 1.5 : 1.64, C.a, 'X'], [gr + 90, o.small ? 1.5 : 1.64, C.a, 'Y']], back = function (a) { return S.dot(flat(1, a), e) < 0; }, tips = [];
    ax.forEach(function (q, i) { if (back(q[0])) tips[i] = axis(q[0], q[1], q[2], i < 2 ? 2.6 : 3.4); });
    S.draw(ctx, { cam: cam, items: [S.earthBall([0, 0, 0], 1, S.turn(Z, gr))], sun: S.unit(flat(1, off)), shadow: 0, shine: 0.2, cover: 0.35, night: 0.5 });
    ax.forEach(function (q, i) { if (!back(q[0])) tips[i] = axis(q[0], q[1], q[2], i < 2 ? 2.6 : 3.4); });
    polar(true); S.arrow(ctx, cam, Z, [0, 0, o.small ? 1.75 : 2.15], C.muted, 2.4);
    /* Tel Aviv */
    var st = S.ll(SITE.lon + gr, SITE.lat), seen = S.dot(st, e) > 1 / dist, t = cam.at(st); if (seen) { K.dot(ctx, t[0], t[1], o.small ? 3.5 : 5, C.c); K.ring(ctx, t[0], t[1], o.small ? 3.5 : 5, '#0b1220', 1.2); }
    if (o.small) return cam;
    var s = flat(RING, gr + GEO_LON), sp = cam.at(s); S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 20 }), s, S.toZ(S.scale(S.unit(s), -1)), 7 / p), sun: S.unit(S.add(e, [0.4, -0.2, 0.3])), shadow: 0, amb: 0.35, shine: 0.4 });
    /* the names. A name goes to the first of its places where it stands on nothing else; taken = [middle x, middle y, half the width, half the height] */
    var mx = b.x + b.w / 2, my = b.y + b.h / 2, taken = [[mx, my, 0.75 * p, 0.75 * p], [b.x + 66, b.y + 16, 62, 11], [b.x + b.w - 78, b.y + 26, 74, 21], [sp[0], sp[1], 14, 12]];
    if (m < 0.5) for (j = 5; j < span; j += 7) { var c = cam.at(flat(RING, gr + GEO_LON - j)); taken.push([c[0], c[1], 3, 3]); }      /* the trail of the satellite */
    function name(i, far, side) { var a = cam.at(flat(ax[i][1] + far, ax[i][0])), z = cam.at(flat(ax[i][1], ax[i][0])), dx = a[0] - z[0], dy = a[1] - z[1], l = Math.hypot(dx, dy) || 1, x = a[0] - dy / l * side, y = a[1] + dx / l * side; K.text(ctx, ax[i][3], x, y, ax[i][2], K.SYM); taken.push([x, y, 9, 10]); }
    function put(s, color, places) {
      ctx.font = K.SMALL; var hw = ctx.measureText(s).width / 2 + 3, best, least = Infinity;
      places.forEach(function (q) { var x = K.clamp(q[0], b.x + hw, b.x + b.w - hw), y = K.clamp(q[1], b.y + 10, b.y + b.h - 10), sum = 0; taken.forEach(function (t) { sum += Math.max(0, hw + t[2] - Math.abs(x - t[0])) * Math.max(0, 9 + t[3] - Math.abs(y - t[1])); }); if (sum < least - 1) { least = sum; best = [x, y]; } });
      taken.push([best[0], best[1], hw, 9]); K.text(ctx, s, best[0], best[1], color, K.SMALL, 'center', true);
    }
    [0, 1].forEach(function (i) { var d = ((gr + GEO_LON - ax[i][0] + 180) % 360 + 360) % 360 - 180, k = K.clamp(1.6 - Math.abs(d) / 17, 0, 1); name(i, 0.17 - 0.24 * k, (d > 0 ? 17 : -17) * k); });      /* when the satellite passes the tip of an axis, the letter makes way for it */
    name(2, -0.07, 14); name(3, -0.07, 14);
    var zt = cam.at([0, 0, 2.36]); K.text(ctx, 'Z', zt[0], zt[1], C.muted, K.SYM);
    var q = cam.at(flat(2.06, off)), qx = q[0] < mx ? -1 : 1, qy = q[1] > my ? 1 : -1, sx = sp[0] < mx ? -1 : 1, sy = sp[1] > my ? 1 : -1, beside = [sp[0] + 72 * sx, sp[1] + 6 * sy], over = [sp[0], sp[1] + 27 * sy], under = [sp[0], sp[1] - 27 * sy];
    put('נקודת האביב', C.b, [[q[0] + 26 * qx, q[1] + 31 * qy], [q[0] + 62 * qx, q[1]], [q[0] + 26 * qx, q[1] - 31 * qy], [q[0] + 50 * qx, q[1] + 31 * qy]]);
    put('לוויין גאוסטציונרי', C.you, mx - RING * p > b.x + 118 ? [beside, over, under] : [over, under, beside]);
    if (seen) R.word(ctx, 'תל אביב', t[0] + (t[0] < b.x + b.w / 2 ? 1 : -1) * 34, t[1] - 1, C.c, K.SMALL, true);
    return cam;
  }
  Campus.sim('t3-frames', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.0 : 0.5), mix = 0, cam = null;
    var time = api.slider({ label: 'זמן', min: 0, max: 24, step: 0.25, value: 2, unit: 'שעות', digits: 2 });
    var frame = api.choice({ label: 'נקודת מבט', value: 'eci', options: [{ value: 'eci', label: 'אינרציאלית' }, { value: 'ecef', label: 'ECEF' }] });
    var say = L.say(api);
    api.note('כדור הארץ נראה מצד הקוטב הצפוני, ביום של שוויון האביב, והשמש מאירה אותו מכיוון נקודת האביב. הלוויין הגאוסטציונרי מצויר קרוב מהמציאות: במציאות הוא רחוק ממרכז כדור הארץ פי 6.6 מהרדיוס שלו. בזמן אפס שתי המערכות מתלכדות, והציר השלישי, Z, משותף לשתיהן.');
    api.onState(function (s) { if (s.t != null) time.set(s.t); if (s.frame != null) frame.set(s.frame); });
    S.onPhotos(function () { api.redraw(); });
    function ecef() { return frame.value === 'ecef'; }
    /* from one point of view to the other the whole picture turns: it is the same moment, only we begin to turn with the ground */
    api.loop(function (dt) { var goal = ecef() ? 1 : 0; if (mix === goal) return; mix = goal > mix ? Math.min(1, mix + dt / 0.9) : Math.max(0, mix - dt / 0.9); api.redraw(); });
    function off() { var m = L.STILL ? (ecef() ? 1 : 0) : mix, th = time.value * RATE, near = ((-th + 180) % 360 + 360) % 360 - 180; return near * m * m * (3 - 2 * m); }
    /* What moves in each view is what can be dragged: the geostationary satellite in the inertial view, the vernal equinox in ECEF.
       Its angle gives the time; past a full turn the time keeps going the same way. */
    function toTime(th) { var t = ((th % 360) + 360) % 360 / RATE, full = 360 / RATE; if (t + full <= 24 && Math.abs(t + full - time.value) < Math.abs(t - time.value)) t += full; time.set(K.clamp(Math.round(t * 4) / 4, 0, 24)); }
    function on(p) { var q = cam && cam.at(p); return q ? [q[0], q[1]] : [-99, -99]; }
    function angle(x, y) { var d = cam.ray(x, y); if (d[2] > -0.05) return null; var q = S.add(cam.eye, d, -cam.eye[2] / d[2]); return Math.atan2(q[1], q[0]) / D; }
    var hand = api.grab(cv, [
      { color: C.you, off: ecef, at: function () { return on(flat(RING, off() + time.value * RATE + GEO_LON)); }, set: function (x, y) { var a = angle(x, y); if (a != null) toTime(a - GEO_LON); } },
      { color: C.b, off: function () { return !ecef(); }, at: function () { return on(flat(2.06, off())); }, set: function (x, y) { var a = angle(x, y); if (a != null) toTime(-a); } }
    ], { hint: 'גררו את הלוויין או את נקודת האביב' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, still = ecef(), t = time.value, th = t * RATE, lam, rr = K.RE * Math.cos(SITE.lat * D), f = K.fmt;
      ctx.clearRect(0, 0, w, h); cam = frames(ctx, { x: 0, y: 0, w: w, h: h }, C, t, off(), still ? 1 : 0); hand.paint(ctx);
      K.text(ctx, t ? Campus.one('אחרי ' + f(t, t % 1 ? 2 : 0) + ' שעות') : 'ברגע ההתחלה', 12, 16, C.text, K.LABEL, 'left', true);
      K.text(ctx, still ? 'הקרקע עומדת,' : 'הקרקע מסתובבת,', w - 10, 16, still ? C.a : C.b, K.LABEL, 'right', true); K.text(ctx, still ? 'השמיים מסתובבים' : 'השמיים עומדים', w - 10, 36, still ? C.a : C.b, K.LABEL, 'right', true);
      lam = (SITE.lon + (still ? 0 : th)) * D;
      var xyz = '<span class=\'ltr\'>(<b>' + H.sgn(rr * Math.cos(lam)) + '</b>, <b>' + H.sgn(rr * Math.sin(lam)) + '</b>, <b>' + H.sgn(K.RE * Math.sin(SITE.lat * D)) + '</b>)</span> ק"מ';      /* (X, Y, Z), kept left to right */
      if (t < 0.005) say('ברגע ההתחלה שתי המערכות פונות לאותו כיוון, ולכן גם המספרים של <span class=\'c-c\'>תל אביב</span> בשתיהן זהים: ' + xyz + '. הזיזו את הזמן, וראו מה זז בכל אחת מהן.');
      else if (still) say('אחרי <b>' + f(t, 2) + ' שעות</b>, במערכת <span class=\'c-a\'>ECEF</span>: <span class=\'c-c\'>תל אביב</span> וה<span class=\'c-you\'>לוויין הגאוסטציונרי</span> לא זזו כלל. הקואורדינטות של תל אביב נשארו ' + xyz + '. מי שזז הם <span class=\'c-b\'>נקודת האביב</span> ו<span class=\'c-e\'>מישור המסלול הקוטבי</span>: שניהם הסתובבו <b>' + f(th, 1) + '°</b> מערבה.');
      else say('אחרי <b>' + f(t, 2) + ' שעות</b>, במערכת <span class=\'c-b\'>האינרציאלית</span>: <span class=\'c-b\'>נקודת האביב</span> ו<span class=\'c-e\'>מישור המסלול הקוטבי</span> לא זזו. כדור הארץ הסתובב <b>' + f(th, 1) + '°</b>. <span class=\'c-c\'>תל אביב</span> נעה ב-<b>0.39 ק"מ בשנייה</b> והקואורדינטות שלה עכשיו ' + xyz + '. ה<span class=\'c-you\'>לוויין הגאוסטציונרי</span> טס ב-<b>3.07 ק"מ בשנייה</b>.');
    });
  });

  /* ---------- the glossary: one day in each of the two frames ---------- */
  function day(turns) {
    return function (host, api) {
      var cv = api.canvas(0.7), t = 0;
      api.onDraw(function () {
        var ctx = cv.ctx, w = cv.w, h = cv.h, C = api.colors; ctx.clearRect(0, 0, w, h); frames(ctx, { x: 0, y: 0, w: w, h: h - 20 }, C, t, turns ? -t * RATE : 0, turns ? 1 : 0, { small: true });
        L.label(ctx, turns ? 'הקרקע עומדת, השמיים מסתובבים' : 'השמיים עומדים, הקרקע מסתובבת', w / 2, h - 8, turns ? C.a : C.b);
      });
      L.alive(api, function (dt) { t = (t + 1.5 * dt) % 24; });
    };
  }
  Campus.gloss('g-eci', day(false));
  Campus.gloss('g-ecef', day(true));
})();
