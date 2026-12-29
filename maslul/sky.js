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
  var D = document, NOW = null, TURN = 0;

  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function sizeOf(c) { return !c ? .16 : c.k === 'full' ? .74 + .4 * c.m : c.k === 'part' ? .42 + .4 * c.p : c.k === 'none' ? .3 : .22; }
  function lightOf(c) { return !c ? .5 : c.k === 'full' ? .62 + .38 * c.m : c.k === 'part' ? 1 : c.k === 'none' ? .62 : .42; }
  /* when it is all there. By the clock of its own motion: on a busy computer that sets out later than a timer, and the sky before it would go too early */
  function covers(box) { return Promise.all(box.getAnimations ? box.getAnimations().map(function (a) { return a.finished; }) : []).catch(function () { /* it was taken away on the way */ }); }
  function comes(u, now) { return new Promise(function (ok) { var im = new Image(); im.onload = im.onerror = ok; im.src = u; if (now && im.complete && im.naturalWidth) ok(); else if (im.decode) im.decode().then(ok, ok); }); }      /* now: without motion, and what is at hand stands on the first frame */

  function show(main, sky, ch, o) {
    var turn = ++TURN, last = D.querySelector('.sky-me'), box = last, was = o.was || [], now = sky.p.map(function (p, i) { return Math.round(100 * sizeOf(ch[i])); });
    [].forEach.call(D.querySelectorAll('.sky-me:not(.on)'), function (b) { if (b !== last) b.remove(); });      /* one that was still on its way */
    if (last.firstChild) { box = last.cloneNode(false); box.className = 'sky-me'; last.after(box); }      /* another course: its sky comes over the one that is here */
    box.innerHTML = '<i class="sk-p"></i><svg class="sk-l"></svg>' + sky.p.map(function (p, i) {
      return '<i class="sk-s" style="background-image:url(media/sky/star-' + p[2] + '.webp);opacity:' + lightOf(ch[i]).toFixed(2) + ';--k:' + (was[i] < now[i] - 1 && !o.still ? was[i] : now[i]) / 100 + '"></i>';
    }).join('') + ch.map(function (c, i) { return i < sky.p.length ? '<em class="sk-d k-' + c.k + (c.now ? ' k-here' : '') + '">' + c.num + '</em>' : ''; }).join('') + '<b class="sk-b">' + sky.n + '</b>';
    NOW = { box: box, main: main, sky: sky, ch: ch }; fit();
    return Promise.all([sky.u].concat([0, 1, 2].map(function (c) { return 'media/sky/star-' + c + '.webp'; })).map(function (u) { return comes(u, o.still); })).then(function () {
      if (turn !== TURN || !box.isConnected) return null;
      box.querySelector('.sk-p').style.backgroundImage = 'url("' + sky.u + '")';
      box.getBoundingClientRect(); box.classList.add('on'); main.classList.add('lit');
      return covers(box).then(function () {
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
    var f = v.sky, box = v.box, say = v.main.querySelector('.mp-say').getBoundingClientRect(), top = D.getElementById('bar').offsetHeight, W = box.clientWidth, H = window.innerHeight, foot = H, w, q, e, k, z, cx, cy, at;
    var css = getComputedStyle(box), head = css.position === 'absolute', side = parseFloat(css.paddingLeft) || 0, low = H < 700;      /* head: a narrow screen, and the sky is the head of the page */
    if (head) { foot = say.top + window.scrollY; box.style.setProperty('--lb', foot - 14 + 'px'); }      /* the light mode: how low its window comes (light.css) */
    w = glass(box, W);
    function stands(m) {      /* [the scale of the constellation, where its middle stands], .at: every star */
      var q = w ? inside(f.p, w, { l: 24, t: head ? top + 10 : w.y - w.r, r: W - 24, b: head ? foot : H - 96 }, m, head ? 99 : 46) :
        middle(f.p, head ? { l: Math.max(34, side), t: top + 14, r: W - Math.max(34, side), b: foot - 46 } : { l: Math.max(96, W * .06) + m, t: top + (low ? 40 : 66), r: say.left - 150 - m, b: H - (low ? 74 : 104) }, head ? 99 : 46);
      q.at = f.p.map(function (p) { return [q[1] + p[0] * q[0], q[2] + p[1] * q[0]]; }); return q;
    }
    q = head ? stands(30) : beside(v.main, f, stands, { l: 14, t: top - 4, r: say.left - 14, b: H - 10, w: w }); z = q[0]; cx = q[1]; cy = q[2]; at = q.at;
    /* the photograph reaches every edge of what is seen: where it would not, it is a little larger than its stars */
    e = w ? { l: Math.max(0, w.x - w.r), t: Math.max(0, w.y - w.r), r: Math.min(W, w.x + w.r), b: Math.min(box.clientHeight, w.y + w.r) } : { l: 0, t: 0, r: head ? W : Math.min(W, say.left + 170), b: box.clientHeight };
    k = Math.max(z / f.px, (cx - e.l) / f.at[0], (cy - e.t) / f.at[1], (e.r - cx) / (f.size[0] - f.at[0]), (e.b - cy) / (f.size[1] - f.at[1]));
    box.querySelector('.sk-p').style.cssText += ';width:' + f.size[0] * k + 'px;height:' + f.size[1] * k + 'px;left:' + (cx - f.at[0] * k) + 'px;top:' + (cy - f.at[1] * k) + 'px';
    box.style.setProperty('--z', head ? clamp(W / 620, .62, .9) : clamp(z / f.px, .75, 1.15));
    box.querySelector('.sk-l').innerHTML = f.l.map(function (l) { return line(at[l[0]], at[l[1]], lit(v.ch[l[0]], v.ch[l[1]], l[1] > l[0]), head ? 10 : 15); }).join('');
    [].forEach.call(box.querySelectorAll('.sk-s'), function (s, i) { put(s, at[i]); });
    if (head) {
      q = numbers(box.querySelectorAll('.sk-d'), at, f.l, { l: Math.max(6, side), t: top - 12, r: W - Math.max(6, side), b: foot, w: w });
      e = box.querySelector('.sk-b'); k = { l: Math.max(6, side - 14), t: top - 10, r: Math.min(W + 6, W - side + 26), b: foot + 2, w: w }; put(e, corner(e, at, f.l, k, 24, !w, w && q, 34) || corner(e, at, f.l, k, 24, !w));      /* in a round window it stands clear of the numbers: beside one of them it would read as its name */
      v.main.querySelector('.mp-map').classList.remove('brief'); [].forEach.call(v.main.querySelectorAll('.mp-map li,.mp-map li>*,.sk-n'), function (e) { e.hidden = false; e.style.cssText = ''; });      /* a list again: nothing stays of where the names stood beside their stars */
    }
  }
  function put(el, p) { el.style.left = p[0] + 'px'; el.style.top = p[1] + 'px'; }
  /* the largest constellation that is inside a, in the middle of it: [its scale, where its middle stands] */
  function middle(p, a, most) {
    var xs = p.map(function (q) { return q[0]; }), ys = p.map(function (q) { return q[1]; }), x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys);
    var z = Math.max(4, Math.min((a.r - a.l) / (x1 - x0), (a.b - a.t) / (y1 - y0), most)); return [z, (a.l + a.r) / 2 - z * (x0 + x1) / 2, (a.t + a.b) / 2 - z * (y0 + y1) / 2];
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
  /* the name of the constellation (and on a wide screen what a star says) stands in a corner of the sky r where no star and no line is nearer than
     free. The lower ones first, beginning at the right, or at the left. A round window has no corners: there it is the lowest place inside it.
     taken: the names, when they stand already: then it is the lowest place between them, at least gap from each, or none */
  function corner(el, at, lines, r, free, left, taken, gap) {
    var w = el.offsetWidth, h = el.offsetHeight, x0 = r.l + 14, x1 = r.r - 26 - w, y0 = r.t + 14, y1 = r.b - 14 - h, to = [[left ? x0 : x1, y1], [left ? x1 : x0, y1], [x0, y0], [x1, y0]], best = to[0], far = -1, i, j;
    if (r.w || taken) for (to = [], j = y1; j > y0; j -= 12) for (i = 0; x0 + i < x1; i += 12) to.push([left ? x0 + i : x1 - i, j]);
    to.forEach(function (c) {
      var d = Infinity; if (far >= free || beyond([c[0], c[1], w, h], r.w, 22) || (taken || []).some(function (q) { return c[0] < q[0] + q[2] + gap && c[0] + w > q[0] - gap && c[1] < q[1] + q[3] + 10 && c[1] + h > q[1] - 10; })) return;
      lines.forEach(function (l) { for (var k = 0, x, y; k <= 20; k++) { x = at[l[0]][0] + (at[l[1]][0] - at[l[0]][0]) * k / 20; y = at[l[0]][1] + (at[l[1]][1] - at[l[0]][1]) * k / 20; d = Math.min(d, Math.hypot(Math.max(c[0] - x, 0, x - c[0] - w), Math.max(c[1] - y, 0, y - c[1] - h))); } });
      if (d > far) { far = d; best = c; }
    });
    return taken && far < 24 ? null : best.concat(w, h);
  }
  function wide(e) {                             /* of the words themselves: a name of two lines leaves its box partly empty */
    var r = D.createRange(), w = 0; [].forEach.call(e.querySelectorAll('b,small'), function (x) { r.selectNodeContents(x); w = Math.max(w, r.getBoundingClientRect().width); }); return Math.ceil(w);
  }
  /* What is written at a star (the name of its chapter, on a narrow screen its number) stands beside it, where it covers no other one, no star and
     no line, and stays inside r: at one of its sides, in the middle of it or a little along it, or at one of its corners. Every two of them look
     together for the best places that the others leave them, until none finds a better one: two that stand in each other's way would not find it one
     by one. size: the shapes that each of them can take, [[width, height, how much less it is liked], ...]. g: how far from the star [sideways, up
     and down, at a corner x, y]. keep: a place that is taken. It returns [left, top, width, height, how its words are aligned] of each, and .bad:
     how much is still covered */
  function places(size, at, lines, r, g, keep) {
    var n = size.length, dots = [], all, pick, moved, t, i, j;
    lines.forEach(function (l) { for (var k = 1; k < 20; k++) dots.push([at[l[0]][0] + (at[l[1]][0] - at[l[0]][0]) * k / 20, at[l[0]][1] + (at[l[1]][1] - at[l[0]][1]) * k / 20]); });
    function meet(a, b, p) { var x = Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0]) + p, y = Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]) + p; return x > 0 && y > 0 ? 3 * x * y : 0; }
    function alone(q, i) {
      var v = 400 * (Math.max(0, r.l - q[0]) + Math.max(0, q[0] + q[2] - r.r) + Math.max(0, r.t - q[1]) + Math.max(0, q[1] + q[3] - r.b) + beyond(q, r.w, 10)) + (keep ? meet(q, keep, 8) : 0);
      at.forEach(function (p, j) { if (j !== i) v += meet(q, [p[0] - 12, p[1] - 12, 24, 24], 0); });
      dots.forEach(function (d) { if (d[0] > q[0] - 2 && d[0] < q[0] + q[2] + 2 && d[1] > q[1] + 1 && d[1] < q[1] + q[3] - 1) v += 120; });
      return v;
    }
    all = size.map(function (shapes, i) {
      var to = [], x = at[i][0], y = at[i][1];
      shapes.forEach(function (s) {
        var w = s[0], h = s[1];
        function add(dx, dy, lean, v) { var q = [x + dx, y + dy, w, h, lean]; q.like = v + (s[2] || 0); q.v = alone(q, i) + q.like; to.push(q); }
        [0, -.2, .2, -.4, .4].forEach(function (k, j) {
          var lean = k > .3 ? 'left' : k < -.3 ? 'right' : 'center';
          add(g[0], (k - .5) * h, 'left', 8 * j); add(-g[0] - w, (k - .5) * h, 'right', 12 + 8 * j);
          add((k - .5) * w, g[1], lean, 24 + 8 * j); add((k - .5) * w, -g[1] - h, lean, 36 + 8 * j);
        });
        add(g[2], g[3], 'left', 48); add(-g[2] - w, g[3], 'right', 60); add(g[2], -g[3] - h, 'left', 72); add(-g[2] - w, -g[3] - h, 'right', 84);
      });
      return to.sort(function (a, b) { return a.v - b.v; }).slice(0, 36);
    });
    pick = all.map(function (to) { return to[0]; });
    function sum(i, q, but) { var v = q.v, k; for (k = 0; k < n; k++) if (k !== i && k !== but) v += meet(q, pick[k], 6); return v; }
    function two(i, j) {
      var a = all[i].map(function (q) { return sum(i, q, j); }), b = all[j].map(function (q) { return sum(j, q, i); }), x = pick[i], y = pick[j], was = sum(i, x, j) + sum(j, y) - .01, best = was;
      all[i].forEach(function (p, m) { if (a[m] < best) all[j].forEach(function (q, k) { var v = a[m] + b[k]; if (v < best && (v += meet(p, q, 6)) < best) { best = v; x = p; y = q; } }); });
      pick[i] = x; pick[j] = y; return best < was;
    }
    for (moved = true, t = 0; moved && t < 8; t++) for (moved = false, i = 1; i < n; i++) for (j = 0; j < i; j++) moved = two(i, j) || moved;
    pick.bad = pick.reduce(function (v, q, i) { return v + sum(i, q) - q.like; }, 0); return pick;
  }
  /* A wide screen: the names beside their stars, and the note, what a star says. In the dark the note has its corner, and the names keep away from it.
     Where that leaves no room for them, and in a round window, the names stand first and the note finds its place between them, narrower if it has to.
     Where something is still covered the constellation is a little larger or smaller, and at last the names stand without the results. The first way
     in which all of it is clean is taken, or the best one. stands(m): the constellation with m more around it. It returns the one that was taken */
  function beside(main, f, stands, r) {
    var map = main.querySelector('.mp-map'), li = [].slice.call(map.children), key = main.querySelector('.sk-n'), best = null;
    li.forEach(function (e, i) { e.hidden = i >= f.p.length; }); li = li.slice(0, f.p.length); key.hidden = false;
    function note(q, most, taken, gap) { key.style.maxWidth = most; var c = corner(key, q.at, f.l, r, 60, 0, taken, gap); if (c) c.most = most; return c; }
    [false, true].some(function (brief) {
      var size = shapes(map, li, brief);
      (r.w ? [.2, .14, .26, .1].map(function (m) { return r.w.r * m; }) : [0, -36, 30]).some(function (m) {
        var q = stands(m);
        return (r.w ? [true] : [false, true]).some(function (after) {
          var c = after ? null : note(q, ''), n = places(size, q.at, f.l, r, [17, 14, 7, 9], c), bad;
          c = c || note(q, '', n, 34) || note(q, '200px', n, 34) || note(q, '', n, 14) || note(q, '200px', n, 14); bad = n.bad + (c ? 0 : 400) + (brief ? 900 : 0);
          if (!best || bad < best.bad) { best = q; best.bad = bad; best.names = n; best.brief = brief; best.note = c; }
          return c && n.bad < 500;
        });
      });
      return best.names.bad < 500;
    });
    map.classList.toggle('brief', best.brief);
    best.names.forEach(function (n, i) {
      put(li[i], best.at[i]); li[i].firstChild.style.cssText = 'width:' + n[2] + 'px;max-width:none;--x:' + (n[0] - best.at[i][0]) + 'px;--y:' + (n[1] - best.at[i][1]) + 'px;text-align:' + n[4];
    });
    key.hidden = !best.note; if (best.note) { key.style.maxWidth = best.note.most; put(key, best.note); } return best;
  }
  /* how large each name is: in two lines, and where that finds no room in a long one or in three short ones */
  function shapes(map, li, brief) {
    var size = li.map(function () { return []; }); map.classList.toggle('brief', brief);
    [['', 0], ['250px', 25], ['128px', 70]].forEach(function (most) {
      li.forEach(function (e) { e.firstChild.style.width = ''; e.firstChild.style.maxWidth = most[0]; });
      li.map(function (e) { return [wide(e.firstChild) + 12, e.firstChild.offsetHeight, most[1]]; }).forEach(function (s, i) { if (!size[i].some(function (o) { return Math.abs(o[0] - s[0]) < 4; })) size[i].push(s); });
    });
    return size;
  }
  function numbers(el, at, lines, r) {
    el = [].slice.call(el); if (!el.length) return [];
    var q = places(el.map(function (e) { return [[e.offsetWidth, e.offsetHeight]]; }), at, lines, r, [11, 9, 6, 6]); q.forEach(function (p, i) { put(el[i], p); }); return q;
  }
  window.addEventListener('resize', fit);
  if (D.fonts && D.fonts.ready) D.fonts.ready.then(fit);
  window.CampusSky = { show: show, fit: fit };
})();
