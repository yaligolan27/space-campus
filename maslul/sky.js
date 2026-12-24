/* The sky of the learner, behind their progress (#/me): every topic that was finished lights a real star, and the lines of a
   constellation are drawn between the stars that are lit. Orion comes first, and then what stands round it in the sky of winter.
   The camera stands close while there is only Orion, and moves back as more is lit. A name stands beside its constellation:
   faint while it is on its way, clear when it is complete.

     CampusSky.show(canvas, zone, n, o)   n stars are lit, and what is lit fills zone (an element: the place on the screen that has no words).
                                      o.from: how many were lit when it was last seen here; the new ones light up one after the other
                                      o.still: no movement
     CampusSky.about(n)               {names: the constellations that are complete, next: the one on its way, left: how many stars it lacks}
     both are promises: the stars are in media/sky/mine.json (tools/sky_chart.py)                                                        */
(function () {
  'use strict';
  var HUE = ['#A9C4FF', '#C6D7FF', '#E8EEFF', '#FFFDF6', '#FFF1D8', '#FFE0B4', '#FFCB8E', '#FFB874'], data = null, live = null;
  function load() {
    return data || (data = Promise.all([
      fetch('media/sky/mine.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }),
      new Promise(function (ok) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { ok(null); }; im.src = 'media/sky/mine-haze.webp'; })
    ]).then(function (a) {
      var b = atob(a[0].s), s = [], i;
      for (i = 0; i < b.length; i += 4) {
        var h = b.charCodeAt(i) << 16 | b.charCodeAt(i + 1) << 8 | b.charCodeAt(i + 2), k = b.charCodeAt(i + 3);
        s.push([(h >> 12) * .05 - 100, (h & 4095) * .05 - 100, (k >> 4) / 2 - 1.5, k & 7]);
      }
      return { s: s, c: a[0].c, haze: a[1] };
    }, function (e) { data = null; throw e; }));
  }
  /* where n stars reach: [index of the constellation, how many of its stars are lit] */
  function reach(d, n) { for (var i = 0; i < d.c.length && n >= d.c[i].p.length; i++) n -= d.c[i].p.length; return [i, n]; }
  function about(n) {
    return load().then(function (d) {
      var r = reach(d, n), c = d.c[r[0]];
      return { names: d.c.slice(0, r[0]).map(function (x) { return x.n; }).filter(Boolean), next: c ? c.n || d.c[0].n : '', left: c ? c.p.length - r[1] : 0, on: r[1] };
    });
  }
  function show(cv, zone, n, o) {
    o = o || {};
    return load().then(function (d) {
      if (live) live(); live = null; if (!cv.isConnected) return;
      var x = cv.getContext('2d'), W, H, S, X, Y, now = n, raf = 0, css = getComputedStyle(document.documentElement), face = getComputedStyle(document.body).fontFamily;
      var ink = css.getPropertyValue('--ink').trim() || '#fff', sun = css.getPropertyValue('--sun').trim() || '#FFB52E', from = o.still || o.from == null || o.from >= n ? n : Math.max(o.from, n - 12), A, B;
      function view(k, z) {      /* what is seen when k stars are lit: the constellations that are complete, and the one on its way */
        var b = [1e9, 1e9, -1e9, -1e9];
        d.c.slice(0, Math.min(d.c.length, reach(d, k)[0] + 1)).forEach(function (c) { c.p.forEach(function (p) { b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }); });
        return [Math.log(Math.min(z.width / (b[2] - b[0] + 5), z.height / (b[3] - b[1] + 5), Math.min(z.width, z.height) / 24)), (b[0] + b[2]) / 2, (b[1] + b[3]) / 2];
      }
      function frame() {
        var z = zone.getBoundingClientRect(), g = cv.getBoundingClientRect(), q = Math.min(2, window.devicePixelRatio || 1);
        W = g.width; H = g.height; if (!W || !H) return false;
        cv.width = Math.round(W * q); cv.height = Math.round(H * q); x.setTransform(q, 0, 0, q, 0, 0);
        A = view(from, z); B = view(n, z); A.mid = [z.left - g.left + z.width / 2, z.top - g.top + z.height / 2];
        return true;
      }
      function stand(t) {      /* the camera on its way from where it stood (0) to where it stands now (1) */
        var e = t < .5 ? 8 * t * t * t * t : 1 - 8 * Math.pow(1 - t, 4), v = A.map(function (a, i) { return a + (B[i] - a) * e; });
        S = Math.exp(v[0]); X = A.mid[0] - S * v[1]; Y = A.mid[1] - S * v[2];
      }
      function dot(px, py, r, c, a) { x.globalAlpha = a; x.fillStyle = c; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
      function size(m) { return Math.max(1.6, 4.7 - m * .62) * Math.min(1.25, .72 + S / 26); }
      function paint(t) {      /* t: how many are lit now, with a part: the star that is coming */
        var r = reach(d, Math.floor(t)), part = t - Math.floor(t);
        x.clearRect(0, 0, W, H);
        if (d.haze) { x.globalAlpha = 1; x.drawImage(d.haze, X - 100 * S, Y - 100 * S, 200 * S, 200 * S); }
        var u = Math.min(1.5, .8 + S / 24);
        d.s.forEach(function (s) {
          var px = X + s[0] * S, py = Y + s[1] * S; if (px < -4 || py < -4 || px > W + 4 || py > H + 4) return;
          dot(px, py, Math.max(.55, (6 - s[2]) * .38) * u, HUE[s[3]], Math.max(.26, Math.min(.8, 1.02 - s[2] * .135)));
        });
        d.c.forEach(function (c, i) {
          if (i > r[0]) return;
          var on = i < r[0] ? c.p.length : r[1], P = c.p.map(function (p) { return [X + p[0] * S, Y + p[1] * S]; });
          c.l.forEach(function (l) {
            var a = P[l[0]], b = P[l[1]], to = l[1] < on ? 1 : l[1] === on && i === r[0] && part ? part : 0, D = Math.hypot(b[0] - a[0], b[1] - a[1]), e = Math.min(9, D * .2), ux = (b[0] - a[0]) / D, uy = (b[1] - a[1]) / D, far = D - 2 * e;
            x.lineWidth = 1.2; x.strokeStyle = ink; x.lineCap = 'round';
            if (to < 1) { x.globalAlpha = .17; x.beginPath(); x.moveTo(a[0] + ux * e, a[1] + uy * e); x.lineTo(b[0] - ux * e, b[1] - uy * e); x.stroke(); }
            if (to) { x.globalAlpha = .62; x.beginPath(); x.moveTo(a[0] + ux * e, a[1] + uy * e); x.lineTo(a[0] + ux * (e + far * to), a[1] + uy * (e + far * to)); x.stroke(); }
          });
          c.p.forEach(function (p, j) {
            var lit = j < on ? 1 : j === on && i === r[0] ? part : 0, s = size(p[2]), q = P[j];
            if (lit) {
              var g = x.createRadialGradient(q[0], q[1], 0, q[0], q[1], s * 4.4); g.addColorStop(0, HUE[p[3]]); g.addColorStop(1, 'transparent');
              x.globalAlpha = .3 * lit; x.fillStyle = g; x.beginPath(); x.arc(q[0], q[1], s * 4.4, 0, 7); x.fill();
              dot(q[0], q[1], s * (.55 + .45 * lit), HUE[p[3]], lit);
            }
            if (j === on && i === r[0] && !part) { x.globalAlpha = 1; x.strokeStyle = sun; x.lineWidth = 1.75; x.beginPath(); x.arc(q[0], q[1], 9, 0, 7); x.stroke(); }
          });
        });
        /* the names, the newest first; one that would lie on another is left out */
        var fs = Math.min(W > 700 ? 15 : 13, 9 + S), said = [], i, c, w, tx, ty;
        x.font = '500 ' + fs + 'px ' + face; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = ink;
        for (i = Math.min(r[0], d.c.length - 1); i >= 0; i--) {
          c = d.c[i]; if (!c.t) continue;
          w = x.measureText(c.n).width / 2 + 3; tx = X + c.t[0] * S; ty = Y + c.t[1] * S;
          if (said.some(function (o) { return Math.abs(o[0] - tx) < o[2] + w && Math.abs(o[1] - ty) < fs + 2; })) continue;
          said.push([tx, ty, w]); x.globalAlpha = i < r[0] ? .78 : .36 + (r[1] === c.p.length - 1 ? .42 * part : 0); x.fillText(c.n, tx, ty);
        }
        x.globalAlpha = 1;
      }
      function again() { if (!cv.isConnected) { off(); return; } if (frame()) { stand(now === n ? 1 : 0); paint(now); } }
      function off() { cancelAnimationFrame(raf); window.removeEventListener('resize', again); }
      live = off; window.addEventListener('resize', again);
      if (!frame()) return;
      var t0 = 0, one = 420, long = from === n ? 0 : Math.max((n - from) * one, String(A) === String(B) ? 0 : 1100);
      now = from; stand(long ? 0 : 1); paint(from);
      if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(function () { if (cv.isConnected && live === off) paint(now); });      /* the names, in the letters of the page */
      if (long) {
        raf = requestAnimationFrame(function go(t) {
          if (!cv.isConnected) { off(); return; }
          t0 = t0 || t + 500; t = Math.max(0, t - t0); now = Math.min(n, from + t / one); stand(Math.min(1, t / long)); paint(now);
          if (t < long) raf = requestAnimationFrame(go);
        });
      }
    });
  }
  window.CampusSky = { show: show, about: about };
})();
