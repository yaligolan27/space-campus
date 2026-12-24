/* The sky of "my progress" (#/me, myScreen() in app.js): a course is a real constellation, and every chapter of it is a star. A star grows with
   what was learnt of its chapter and shines by how much of it is still remembered, and the line that sets out from it lights up with it.
   Behind them is the real sky round that constellation, a map of NASA without those stars: they are drawn here, so that each has its size
   (tools/sky_figures.py; which one a course has: tools/build_maslul.py).

     CampusSky.show(main, sky, ch, o)   main: the screen. sky: the constellation (cat.sky of the course). ch: its chapters in order, {k: 'full' it is
                                       done, 'part', 'none' or 'soon' in preparation, p: how much of its topics, m: how bright, 0 to 1, now: the
                                       learner is here}. o: {was: how large every star was when it was last seen here, still: without motion}.
                                       A promise of when the sky covers what stood behind the screen before; it brings how large the stars are now

   On a wide screen the sky fills it, the words stand at its right (.mp-say) and the name of every chapter is put beside its star (.mp-map). On a
   narrow one it is the head of the page, its stars have the numbers of the chapters, and the names are a list under the words. Which of the two
   is written in app.css alone (.sky-me). */
(function () {
  'use strict';
  var D = document, NOW = null, TURN = 0, SCENE = 520;

  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function sizeOf(c) { return !c ? .16 : c.k === 'full' ? .74 + .4 * c.m : c.k === 'part' ? .42 + .4 * c.p : c.k === 'none' ? .3 : .22; }
  function lightOf(c) { return !c ? .5 : c.k === 'full' ? .62 + .38 * c.m : c.k === 'part' ? 1 : c.k === 'none' ? .62 : .42; }
  function comes(u) { return new Promise(function (ok) { var im = new Image(); im.onload = im.onerror = ok; im.src = u; if (im.decode) im.decode().then(ok, ok); }); }

  function show(main, sky, ch, o) {
    var turn = ++TURN, last = D.querySelector('.sky-me'), box = last, was = o.was || [], now = sky.p.map(function (p, i) { return Math.round(100 * sizeOf(ch[i])); });
    [].forEach.call(D.querySelectorAll('.sky-me:not(.on)'), function (b) { if (b !== last) b.remove(); });      /* one that was still on its way */
    if (last.firstChild) { box = last.cloneNode(false); box.className = 'sky-me'; last.after(box); }      /* another course: its sky comes over the one that is here */
    box.innerHTML = '<i class="sk-p"></i><svg class="sk-l"></svg>' + sky.p.map(function (p, i) {
      return '<i class="sk-s" style="background-image:url(media/sky/star-' + p[2] + '.webp);opacity:' + lightOf(ch[i]).toFixed(2) + ';--k:' + (was[i] < now[i] - 1 && !o.still ? was[i] : now[i]) / 100 + '"></i>';
    }).join('') + ch.map(function (c, i) { return i < sky.p.length ? '<em class="sk-d k-' + c.k + (c.now ? ' k-here' : '') + '">' + c.num + '</em>' : ''; }).join('') + '<b class="sk-b">' + sky.n + '</b>';
    NOW = { box: box, main: main, sky: sky, ch: ch }; fit();
    return Promise.all([sky.u].concat([0, 1, 2].map(function (c) { return 'media/sky/star-' + c + '.webp'; })).map(comes)).then(function () {
      if (turn !== TURN || !box.isConnected) return null;
      box.querySelector('.sk-p').style.backgroundImage = 'url("' + sky.u + '")';
      box.getBoundingClientRect(); box.classList.add('on'); main.classList.add('lit');
      return new Promise(function (ok) { setTimeout(ok, o.still ? 0 : SCENE); }).then(function () {
        [].forEach.call(D.querySelectorAll('.sky-me'), function (b) { if (b !== box && turn === TURN) b.remove(); });
        box.classList.add('grow'); [].forEach.call(box.querySelectorAll('.sk-s'), function (s, i) { s.style.setProperty('--k', now[i] / 100); });      /* what was learnt since it was last seen here grows in front of the eyes, once (fx.css) */
        setTimeout(function () { box.classList.remove('grow'); }, 900); return now;
      });
    });
  }

  /* where everything stands: the constellation as large as its place allows, the photograph under it at the same scale, the lines, and the
     names. Again after every change of the window, and when the font has come */
  function fit() {
    var v = NOW; if (!v || !v.box.isConnected || !v.main.isConnected) return;
    var f = v.sky, box = v.box, say = v.main.querySelector('.mp-say').getBoundingClientRect(), top = D.getElementById('bar').offsetHeight, W = box.clientWidth, H = window.innerHeight, a, w, q, e, z, cx, cy, k, at, xs, ys, x0, x1, y0, y1, foot;
    var head = getComputedStyle(box).position === 'absolute', low = H < 700;      /* head: a narrow screen, and the sky is the head of the page */
    xs = f.p.map(function (p) { return p[0]; }); ys = f.p.map(function (p) { return p[1]; });
    x0 = Math.min.apply(0, xs); x1 = Math.max.apply(0, xs); y0 = Math.min.apply(0, ys); y1 = Math.max.apply(0, ys);
    if (head) { foot = say.top + window.scrollY; a = { l: 34, t: top + 14, r: W - 34, b: foot - 46 }; }
    else { foot = H; a = { l: Math.max(96, W * .06), t: top + (low ? 40 : 66), r: say.left - 150, b: H - (low ? 74 : 104) }; }
    if (head) box.style.setProperty('--lb', foot - 14 + 'px');      /* the light mode: how low its window comes (light.css) */
    w = glass(box, W);
    if (w) { q = inside(f.p, w, { l: 24, t: head ? top + 10 : w.y - w.r, r: W - 24, b: head ? foot : H - (low ? 34 : 56) }, head ? 30 : w.r * .2, head ? 99 : 46); z = q[0]; cx = q[1]; cy = q[2]; }
    else { z = Math.max(4, Math.min((a.r - a.l) / (x1 - x0), (a.b - a.t) / (y1 - y0), head ? 99 : 46)); cx = (a.l + a.r) / 2 - z * (x0 + x1) / 2; cy = (a.t + a.b) / 2 - z * (y0 + y1) / 2; }
    /* the photograph reaches every edge of what is seen: where it would not, it is a little larger than its stars */
    e = w ? { l: Math.max(0, w.x - w.r), t: Math.max(0, w.y - w.r), r: Math.min(W, w.x + w.r), b: Math.min(box.clientHeight, w.y + w.r) } : { l: 0, t: 0, r: head ? W : Math.min(W, say.left + 170), b: box.clientHeight };
    k = Math.max(z / f.px, (cx - e.l) / f.at[0], (cy - e.t) / f.at[1], (e.r - cx) / (f.size[0] - f.at[0]), (e.b - cy) / (f.size[1] - f.at[1]));
    box.querySelector('.sk-p').style.cssText += ';width:' + f.size[0] * k + 'px;height:' + f.size[1] * k + 'px;left:' + (cx - f.at[0] * k) + 'px;top:' + (cy - f.at[1] * k) + 'px';
    box.style.setProperty('--z', head ? clamp(W / 620, .62, .9) : clamp(z / f.px, .75, 1.15));
    at = f.p.map(function (p) { return [cx + p[0] * z, cy + p[1] * z]; });
    box.querySelector('.sk-l').innerHTML = f.l.map(function (l) { return line(at[l[0]], at[l[1]], lit(v.ch[l[0]], v.ch[l[1]], l[1] > l[0]), head ? 10 : 15); }).join('');
    [].forEach.call(box.querySelectorAll('.sk-s'), function (s, i) { s.style.left = at[i][0] + 'px'; s.style.top = at[i][1] + 'px'; });
    if (head) { numbers(box.querySelectorAll('.sk-d'), at, f.l, { l: 6, t: top - 12, r: W - 6, b: foot, w: w }); corner(box.querySelector('.sk-b'), at, f.l, { l: 6, t: top - 10, r: W + 6, b: foot + 2, w: w }, 24, 1); [].forEach.call(v.main.querySelectorAll('.mp-map li,.mp-map li>*,.sk-n'), function (e) { e.hidden = false; e.style.cssText = ''; }); }      /* a list again: nothing stays of where the names stood beside their stars */
    else { k = { l: 14, t: top - 4, r: say.left - 14, b: H - 10, w: w }; names([].slice.call(v.main.querySelectorAll('.mp-map li')), at, f.l, k, corner(v.main.querySelector('.sk-n'), at, f.l, k, 60, 0)); }
  }
  /* the light mode: the sky is seen through a round window (--wx, --wy, --wr of .sky-me, light.css), and what stands in it stays inside it */
  function glass(box, W) {
    var s = getComputedStyle(box), n = function (k) { return parseFloat(s.getPropertyValue(k)) || 0; }, r = n('--wr');
    return r ? { x: n('--wx') + (D.documentElement.classList.contains('bar-left') ? W - window.innerWidth : 0), y: n('--wy'), r: r } : null;
  }
  /* the largest constellation whose stars are all inside a, and further than m from the rim of the window w: [its scale, where its middle stands] */
  function inside(p, w, a, m, most) {
    var lo = 4, hi = most, best = null, t, z, k, x, y, ok;
    function push(q) {
      var X = x + z * q[0], Y = y + z * q[1], dx = clamp(X, a.l, a.r) - X, dy = clamp(Y, a.t, a.b) - Y, d; x += dx; y += dy;
      d = Math.hypot(X + dx - w.x, Y + dy - w.y); if (d > w.r - m) { x -= (X + dx - w.x) * (1 - (w.r - m) / d); y -= (Y + dy - w.y) * (1 - (w.r - m) / d); }
      if (Math.abs(dx) + Math.abs(dy) > .5 || d > w.r - m + .5) ok = false;
    }
    for (t = 0; t < 12; t++) {
      z = t ? (lo + hi) / 2 : lo; x = w.x; y = w.y;
      for (k = 0, ok = false; k < 80 && !ok; k++) { ok = true; p.forEach(push); }
      if (ok || !best) best = [z, x, y]; if (ok) lo = z; else hi = z;
    }
    return best;
  }
  /* how far a place [left, top, width, height] reaches beyond the window */
  function beyond(q, w, m) { return w ? Math.max(0, Math.hypot(Math.max(Math.abs(q[0] - w.x), Math.abs(q[0] + q[2] - w.x)), Math.max(Math.abs(q[1] - w.y), Math.abs(q[1] + q[3] - w.y))) - w.r + m) : 0; }
  /* how much of a line is lit: with the chapter it sets out from, on the way to the next one; a line that closes a shape, when both are done */
  function lit(a, b, on) { return !a || !b ? 0 : a.k === 'full' ? (on || b.k === 'full' ? 1 : 0) : on && a.k === 'part' ? a.p : 0; }
  function line(p, q, on, gap) {
    var d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, x = (q[0] - p[0]) / d, y = (q[1] - p[1]) / d, n = Math.max(0, d - 2 * gap);
    function part(len, cls) { return '<line x1="' + (p[0] + x * gap).toFixed(1) + '" y1="' + (p[1] + y * gap).toFixed(1) + '" x2="' + (p[0] + x * (gap + len)).toFixed(1) + '" y2="' + (p[1] + y * (gap + len)).toFixed(1) + '" class="' + cls + '"/>'; }
    return part(n, 'l0') + (on ? part(n * on, 'l1') : '');
  }
  /* the name of the constellation (and on a wide screen what a star says) stands in a corner of the sky r where no star and no line is nearer
     than free. The lower ones first, beginning at the right, or at the left. A round window has no corners: there it is the lowest place inside it */
  function corner(el, at, lines, r, free, left) {
    var w = el.offsetWidth, h = el.offsetHeight, x0 = r.l + 14, x1 = r.r - 26 - w, y0 = r.t + 14, y1 = r.b - 14 - h, to = [[left ? x0 : x1, y1], [left ? x1 : x0, y1], [x0, y0], [x1, y0]], best = to[0], far = -1, i, j;
    if (r.w) for (to = [], j = y1; j > y0; j -= 12) for (i = 0; x0 + i < x1; i += 12) to.push([left ? x0 + i : x1 - i, j]);
    to.forEach(function (c) {
      var d = Infinity; if (far >= free || beyond([c[0], c[1], w, h], r.w, 22)) return;
      lines.forEach(function (l) { for (var k = 0, x, y; k <= 20; k++) { x = at[l[0]][0] + (at[l[1]][0] - at[l[0]][0]) * k / 20; y = at[l[0]][1] + (at[l[1]][1] - at[l[0]][1]) * k / 20; d = Math.min(d, Math.hypot(Math.max(c[0] - x, 0, x - c[0] - w), Math.max(c[1] - y, 0, y - c[1] - h))); } });
      if (d > far) { far = d; best = c; }
    });
    el.style.left = best[0] + 'px'; el.style.top = best[1] + 'px'; return el;
  }
  function wide(e) {                             /* of the words themselves: a name of two lines leaves its box partly empty */
    var r = D.createRange(), w = 0; [].forEach.call(e.querySelectorAll('b,small'), function (x) { r.selectNodeContents(x); w = Math.max(w, r.getBoundingClientRect().width); }); return Math.ceil(w);
  }
  /* What is written at a star (the name of its chapter, on a narrow screen its number) stands on one of its eight sides: where it covers no other
     one, no star and no line, and stays inside r. Each looks for its best side while the others stand, a few times round, from every side as a
     beginning, and the best end is taken. size: [width, height] of each, g: how far from the star [sideways, up and down, at a corner x, y],
     keep: a place that is taken. It returns [left, top, width, height, side] of each */
  var AT = ['r', 'l', 'b', 't', 'br', 'bl', 'tr', 'tl'];
  function places(size, at, lines, r, g, keep) {
    var n = size.length, pick, end, least = Infinity, dots = [];
    lines.forEach(function (l) { for (var k = 1; k < 40; k++) dots.push([at[l[0]][0] + (at[l[1]][0] - at[l[0]][0]) * k / 40, at[l[0]][1] + (at[l[1]][1] - at[l[0]][1]) * k / 40]); });
    function rect(i, s) {
      var w = size[i][0], h = size[i][1], x = at[i][0], y = at[i][1];
      return s === 'r' ? [x + g[0], y - h / 2, w, h] : s === 'l' ? [x - g[0] - w, y - h / 2, w, h] : s === 'b' ? [x - w / 2, y + g[1], w, h] : s === 't' ? [x - w / 2, y - g[1] - h, w, h] :
        s === 'br' ? [x + g[2], y + g[3], w, h] : s === 'bl' ? [x - g[2] - w, y + g[3], w, h] : s === 'tr' ? [x + g[2], y - g[3] - h, w, h] : [x - g[2] - w, y - g[3] - h, w, h];
    }
    function meet(a, b, p) { return Math.max(0, Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0]) + p) * Math.max(0, Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]) + p); }
    function cost(i, s) {
      var q = rect(i, s), v = AT.indexOf(s) * 12, j;
      v += 400 * (Math.max(0, r.l - q[0]) + Math.max(0, q[0] + q[2] - r.r) + Math.max(0, r.t - q[1]) + Math.max(0, q[1] + q[3] - r.b) + beyond(q, r.w, 10));
      if (keep) v += 3 * meet(q, keep, 8);
      for (j = 0; j < n; j++) if (j !== i) v += 3 * meet(q, rect(j, pick[j]), 6);
      for (j = 0; j < at.length; j++) if (j !== i) v += 2.2 * meet(q, [at[j][0] - 13, at[j][1] - 13, 26, 26], 0);
      for (j = 0; j < dots.length; j++) if (dots[j][0] > q[0] - 2 && dots[j][0] < q[0] + q[2] + 2 && dots[j][1] > q[1] + 1 && dots[j][1] < q[1] + q[3] - 1) v += 60;
      return v;
    }
    AT.forEach(function (s0) {
      var sum = 0, t, i, best, w; pick = size.map(function () { return s0; });
      function look(s) { var v = cost(i, s); if (v < best) { best = v; w = s; } }
      for (t = 0; t < 6; t++) for (sum = i = 0; i < n; i++) { best = Infinity; w = pick[i]; AT.forEach(look); pick[i] = w; sum += best; }
      if (sum < least) { least = sum; end = pick; }
    });
    return end.map(function (s, i) { return rect(i, s).concat(s); });
  }
  function names(li, at, lines, r, key) {
    var k = key.offsetWidth ? key.getBoundingClientRect() : null, a; li.forEach(function (e, i) { e.hidden = i >= at.length; }); li = li.slice(0, at.length); if (!li.length) return;
    a = li.map(function (e) { var w = e.firstChild; w.style.width = ''; w.style.width = wide(w) + 12 + 'px'; return [w.offsetWidth, w.offsetHeight]; });
    places(a, at, lines, r, [17, 14, 7, 9], k && [k.left, k.top, k.width, k.height]).forEach(function (q, i) {
      li[i].style.left = at[i][0] + 'px'; li[i].style.top = at[i][1] + 'px';
      li[i].firstChild.style.cssText = 'width:' + q[2] + 'px;--x:' + (q[0] - at[i][0]) + 'px;--y:' + (q[1] - at[i][1]) + 'px;text-align:' + (/r$/.test(q[4]) ? 'left' : /l$/.test(q[4]) ? 'right' : 'center');
    });
  }
  function numbers(el, at, lines, r) {
    el = [].slice.call(el); if (!el.length) return;
    places(el.map(function (e) { return [e.offsetWidth, e.offsetHeight]; }), at, lines, r, [11, 9, 6, 6]).forEach(function (q, i) { el[i].style.left = q[0] + 'px'; el[i].style.top = q[1] + 'px'; });
  }
  window.addEventListener('resize', fit);
  if (D.fonts && D.fonts.ready) D.fonts.ready.then(fit);
  window.CampusSky = { show: show, fit: fit };
})();
