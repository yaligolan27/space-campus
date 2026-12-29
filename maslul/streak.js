/* What moves over the photograph of the daily practice (PADS, runNow() and runShow() in app.js, where the whole of it is told), and the line-up of
   all the launchers (#/practice/launchers).

   The photograph of the day stands behind the screen like any other one (photo()). Over it, here: the part of today, which hangs from a crane over
   its golden outline and comes down with every answer; in the evening the parts that go at midnight; after a day that was missed the outlines of
   what went; and the film of the launch, which begins at this photograph and ends at the next one. All of it is one element, .df, right after its photograph in #bg,
   so whatever covers or removes the one does the same to the other. Nothing in it is an <img>: photo() takes the last <img> of #bg for the
   photograph that stands there.

     CampusStreak.lay(host, o, K)   over the photograph o.src in host (#bg), as soon as it is there. o: {src, at (the folder of the photographs), cut (of the
                                    parts and their outlines), m (the model), on (its parts that stand), lost (how many of them went, up to 2), s ('wait',
                                    'eve', 'lost', or '' when nothing hangs), f (in a round of questions: how much of it is behind, 0 to 1; null: none is
                                    open)}. K: getFile, tryAgain and gotIt of app.js
     CampusStreak.fit()             the words have another height now, so on a phone the launcher has another place
     CampusStreak.hot(f)            another answer: the part comes down, and the camera goes closer
     CampusStreak.ready(o, films, K)   what the next moment needs is fetched now: the part and the photograph of o ({at, cut, m, on}), and the films of a launch
     CampusStreak.dock()            the part goes into its place. A promise of when it stands there
     CampusStreak.drop(on)          the parts above on go, one after the other. A promise too
     CampusStreak.play(films, on)   the films of a launch, one after the other, with their sound (on) or without it. A promise of when they ended, or were
                                    passed by a press (each by its own). On a weak line there is none, and it says so at once
     CampusStreak.back()            the words are here again: the film goes, and its last picture stays
     CampusStreak.fleet(box, o, pick, K)   the line-up, see there
     CampusStreak.show(at, films, on)      a launch that was asked for in the line-up, over the whole screen

   How it looks is in app.css and light.css (.df, .dp, .fl), and what moves in fx.css. */
(function () {
  'use strict';
  var D = document, O = null, K = null, HOST = null, EL = null, TWO = null, FILMS = {}, PICS = {}, OVER = null, WAIT = [], Z = 1, FULL = false, NEAR = [1];
  var SIZE = window.ResizeObserver ? new ResizeObserver(fit) : null, SEE = window.MutationObserver ? new MutationObserver(settle) : null;

  /* Where everything is in the photographs. They are 2560x1440, and those of a phone are a piece of them, 1480 wide, that begins at off. box: the whole
     launcher, for its fuel. days: the four of its parts. p: where the part stands, o: its outline, r: its reflection in the wet ground, all as
     [left, top, right, bottom]; at: where it docks, and hook: where the crane holds it (x, y, half of the sling), in parts of the photograph.
     A day without p is a day of fuel. night: the crane is light. The pictures were made with these numbers (docs/launchers.md) */
  var PLAN = [null,
    { x: .318, lo: .82, tp: .117, off: 72, box: [527,169,1100,1166], days: [
      { at: [0.318,0.6], p: [521,536,1106,1172], o: [491,500,1137,1204], r: [538,1185,1082,1440], hook: [0.313,0.381, 0.02] },
      { at: [0.309,0.64], p: [732,735,850,1100], o: [699,708,884,1129], r: [719,1185,869,1440], hook: [0.3105,0.52, 0.012] },
      { at: [0.315,0.32], p: [745,325,873,575], o: [712,296,909,604], hook: [0.3158,0.236, 0.0199] },
      { at: [0.318,0.2], p: [753,164,866,516], o: [719,136,908,548], hook: [0.3172,0.118, 0.006] }] },
    { x: .292, lo: .83, tp: .205, off: 8, box: [649,295,844,1157], night: true, days: [
      { at: [0.291,0.58], p: [690,502,801,1158], o: [655,468,836,1193], r: [663,1209,820,1440], hook: [0.2912,0.357, 0.014] },
      { at: [0.291,0.52], p: [644,339,848,1162], o: [611,308,884,1200], r: [617,1209,872,1440], hook: [0.2912,0.242, 0.007] },
      { at: [0.291,0.24], p: [722,290,775,362], o: [692,264,805,396], hook: [0.2925,0.206, 0.002] },
      { at: [0.291,0.45], o: [611,264,884,1197] }] },
    { x: .314, lo: .73, tp: .076, off: 64, box: [744,110,897,1005], days: [
      { at: [0.314,0.52], p: [751,470,856,1010], o: [716,436,892,1045], r: [724,1077,882,1379], hook: [0.3135,0.335, 0.015] },
      { at: [0.318,0.52], p: [739,413,902,1010], o: [704,379,936,1045], r: [712,1077,900,1379], hook: [0.3128,0.292, 0.014] },
      { at: [0.313,0.24], p: [753,225,854,441], o: [720,192,888,476], hook: [0.3132,0.163, 0.015] },
      { at: [0.313,0.16], p: [753,106,856,330], o: [720,80,889,365], hook: [0.3146,0.078, 0.003] }] },
    { x: .312, lo: .7, tp: .166, off: 56, box: [742,239,858,901], night: true, days: [
      { at: [0.312,0.53], p: [738,606,862,906], o: [708,572,893,941], r: [713,1098,880,1440], hook: [0.3125,0.429, 0.012] },
      { at: [0.312,0.4], p: [759,499,841,625], o: [727,464,876,660], hook: [0.3125,0.353, 0.012] },
      { at: [0.312,0.32], p: [761,391,839,520], o: [728,359,872,556], hook: [0.3125,0.279, 0.008] },
      { at: [0.312,0.23], p: [773,234,828,408], o: [740,208,861,444], hook: [0.3126,0.17, 0.0015] }] },
    { x: .322, lo: .61, tp: .227, off: 80, box: [724,327,900,753], days: [
      { at: [0.325,0.4], p: [766,397,904,753], o: [731,368,937,788], hook: [0.3262,0.285, 0.0175] },
      { at: [0.326,0.36], p: [791,322,878,712], o: [756,296,913,748], hook: [0.3263,0.229, 0.002] },
      { at: [0.314,0.42], p: [719,450,897,758], o: [688,424,928,788], hook: [0.313,0.318, 0.006] },
      { at: [0.33,0.42], o: [688,296,937,788] }] },
    { x: .332, lo: .74, tp: .0875, off: 112, box: [754,126,949,1000], night: true, days: [
      { at: [0.332,0.5], p: [814,427,886,1005], o: [780,395,921,1040], r: [787,1113,913,1440], hook: [0.3326,0.303, 0.0095] },
      { at: [0.332,0.5], p: [749,454,954,998], o: [716,428,988,1033], r: [722,1113,981,1440], hook: [0.3324,0.322, 0.0235] },
      { at: [0.332,0.26], p: [820,302,884,438], o: [787,268,920,473], hook: [0.3326,0.216, 0.0095] },
      { at: [0.332,0.15], p: [809,122,897,318], o: [775,96,932,353], hook: [0.3328,0.09, 0.002] }] },
    { x: .318, lo: .8, tp: .116, off: 72, box: [776,167,869,977], days: [
      { at: [0.321,0.58], p: [772,701,873,982], o: [739,667,909,1017], r: [745,1166,885,1440], hook: [0.321,0.494, 0.013] },
      { at: [0.321,0.43], p: [778,521,867,716], o: [744,487,901,752], r: [751,1168,876,1440], hook: [0.3212,0.371, 0.013] },
      { at: [0.321,0.32], p: [779,391,871,539], o: [744,356,905,573], hook: [0.3215,0.28, 0.013] },
      { at: [0.321,0.2], p: [781,162,871,413], o: [747,136,905,448], hook: [0.322,0.118, 0.002] }] }
  ];

  function calm() { return !(window.CampusFx && CampusFx.motion()); }
  function loud() { return !!(window.CampusFx && CampusFx.sound()); }
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function paper() { return D.documentElement.getAttribute('data-theme') === 'light'; }
  function small() { return innerWidth <= 760; }
  function piece() { return /m\/$/.test(O.at); }                                /* the photographs of a phone */
  function unit() { return piece() ? 1480 : 2560; }
  function day(n) { return PLAN[O.m].days[n - 1]; }
  function still(o, n) { return o.at + o.m + '-' + n + '.webp'; }
  function cut(o, n, c) { return o.cut + o.m + '-' + n + c + '.webp'; }
  /* a picture, once it is here. One that did not come is asked for again as long as there is a layer that waits for it */
  function pic(u) {
    if (!PICS[u]) PICS[u] = new Promise(function (ok) {
      var key = 'df ' + u;
      function ask() {
        var im = new Image();
        function here() {
          if (im.naturalWidth) { K.gotIt(key); ok(im); return; }
          K.tryAgain(key, function () { if (EL && EL.isConnected) ask(); else { K.gotIt(key); delete PICS[u]; } });
        }
        im.src = u; if (im.decode) im.decode().then(here, here); else im.onload = im.onerror = here;
      }
      ask();
    });
    return PICS[u];
  }
  function all(l) { return Promise.all(l.map(pic)); }
  function face(e, u) { e.style.backgroundImage = 'url("' + u + '")'; }
  function put(e, b) {                           /* a layer goes to its place in the photograph */
    var U = unit(), off = piece() ? PLAN[O.m].off : 0, s = e.style;
    s.left = (b[0] - off) / U * 100 + '%'; s.top = b[1] / 14.4 + '%'; s.width = (b[2] - b[0]) / U * 100 + '%'; s.height = (b[3] - b[1]) / 14.4 + '%';
  }

  function lay(host, o, k) {
    if (HOST !== host && SEE) SEE.observe(host, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    HOST = host; O = o; K = k; settle(); if (EL && EL.isConnected && EL._src === o.src) paint();
  }
  /* its photograph is here: the layer goes right over it, and under whatever comes after it. A photograph that was taken away takes its layer along */
  function settle() {
    var im, from; if (!O) return;
    [].forEach.call(HOST.querySelectorAll('.df'), function (e) { if (!e._im.isConnected) e.remove(); });
    if (!HOST.querySelector('img[src*="/streak/"]')) { ['--pan', '--pad-s', '--pad-x', '--pad-y'].forEach(function (n) { HOST.style.removeProperty(n); }); return; }      /* another screen, or the photograph has not come yet and is asked for again (photo() in app.js) */
    im = [].filter.call(HOST.querySelectorAll('img.on'), function (x) { return x.getAttribute('src') === O.src; }).pop();
    if (!im || EL && EL._im === im && EL.isConnected) return;
    if (!im.naturalWidth) { im.addEventListener('load', settle, { once: true }); return; }      /* the one that index.html put there stands in its place before it is here */
    if (SIZE && EL) SIZE.unobserve(EL);
    EL = D.createElement('div'); EL.className = 'df'; EL.setAttribute('aria-hidden', 'true'); EL.setAttribute('data-m', O.m);
    EL.innerHTML = '<div class="dp"><i class="dp-l"></i><i class="dp-n"></i><i class="dp-r"></i><i class="dp-k"></i><div class="dp-u"><div class="dp-q"><svg class="dp-c"></svg><i class="dp-p"></i></div></div><i class="dp-o"></i><i class="dp-x"></i><i class="dp-x"></i><i class="dp-g"></i></div>';
    EL._l = {}; ['l', 'n', 'r', 'u', 'c', 'p', 'o', 'g'].forEach(function (c) { EL._l[c] = EL.querySelector('.dp-' + c); }); EL._x = EL.querySelectorAll('.dp-x');
    EL._im = im; EL._src = O.src; im.parentNode.insertBefore(EL, im.nextSibling); if (SIZE) SIZE.observe(EL);
    from = im.classList.contains('open') && im.getBoundingClientRect();
    fit(); EL.classList.add('on'); paint(); if (from) begins(im, from); WAIT.splice(0).forEach(function (f) { f(true); });
  }
  /* the photograph opens out of the round window that was pressed (photo() in app.js). On a phone the camera has just taken it elsewhere, and still its way begins
     in that window */
  function begins(im, at) {
    var c = im.getBoundingClientRect(), z = parseFloat(HOST.style.getPropertyValue('--pad-s')) || 1;
    function put(n, f, unit) { im.style.setProperty(n, f(parseFloat(im.style.getPropertyValue(n)) || 0) + unit); }
    put('--x', function (v) { return v + (at.left + at.width / 2 - c.left - c.width / 2) / z; }, 'px');
    put('--y', function (v) { return v + (at.top + at.height / 2 - c.top - c.height / 2) / z; }, 'px');
    put('--s', function (v) { return v * at.width / c.width; }, '');
  }
  /* what happens on the pad waits for the photograph of the pad */
  function here() { return O && EL && EL.isConnected && EL._src === O.src ? Promise.resolve(true) : soon(new Promise(function (ok) { WAIT.push(ok); }), 3500); }
  /* the photograph is on its way in (it opens out of the round window that was pressed): what hangs over it waits until it stands */
  function stands(im) {
    return Promise.all((im.getAnimations ? im.getAnimations() : []).map(function (a) { return a.finished.catch(function () {}); })).then(function () { im.classList.remove('open'); });
  }

  /* ---------- where it stands ----------
     The photograph fills its box (object-fit: cover), and what lies over it has the very same place */
  function fit() {
    if (!O || !EL || !EL.isConnected) return;
    pan();
    var c = getComputedStyle(EL), w = parseFloat(c.width), h = parseFloat(c.height), ar = unit() / 1440, W = Math.max(w, h * ar), H = W / ar, at = getComputedStyle(EL._im).objectPosition.split(' '), s = EL.firstChild.style;
    function lead(v, room) { return /%$/.test(v) ? room * parseFloat(v) / 100 : parseFloat(v) || 0; }
    EL._w = W; EL._h = H; EL._y = lead(at[1], h - H);
    s.width = W.toFixed(2) + 'px'; s.height = H.toFixed(2) + 'px'; s.left = lead(at[0], w - W).toFixed(2) + 'px'; s.top = EL._y.toFixed(2) + 'px';
    if (!FULL) camera(NEAR[0], NEAR[1]);
    if (EL._up1) { if (day(EL._n).p) EL._dy = high(day(EL._n)); move(EL._f || 0); }
  }
  /* On a phone the photograph goes up and down behind the words, and a little closer or back, to what has to be seen (T: where its upper edge is, Z: how close).
     On the place the launcher stands whole, right over the words (--gz in app.css). Where the words have come higher since, at the end of a round, the camera goes
     back, as far as the photograph still covers the phone. While the questions take the room it is with the part of today and its place, or with the fuel that
     rises, and on the day of the launch it goes down along the launcher, from the nose to the engines. In the light mode it goes no closer: the photograph
     is seen through a window there */
  function pan() {
    Z = 1; if (!piece() || !small()) { HOST.style.removeProperty('--pan'); return; }
    var p = PLAN[O.m], bar = D.querySelector('.ptop,#bar'), top = bar ? bar.offsetHeight : 56, day0 = paper(), css = getComputedStyle(HOST), pt = day0 ? parseFloat(css.getPropertyValue('--pt')) || 0 : 0;
    var foot = day0 ? parseFloat(css.getPropertyValue('--lb')) : parseFloat(HOST.style.getPropertyValue('--fy')) || innerHeight * .52, box = getComputedStyle(EL), w = parseFloat(box.width), H = Math.max(parseFloat(box.height), w * 1440 / 1480);
    var ground = foot + (day0 ? -14 : 4), cover = HOST.clientWidth / w, d, a, b, c, t, T;
    if (!H || !foot) return;
    if (O.f != null) {
      d = O.on < 4 ? day(O.on + 1) : null; Z = 1.25;
      if (!d) c = p.tp + (p.lo - .08 - p.tp) * O.f;
      else if (!d.p) c = 1 - level(O.f);
      else {
        a = d.p[1] / 1440 - .14 * (1 - .8 * O.f); b = d.p[3] / 1440; Z = (foot - top) * .94 / ((b - a) * H);
        if (Z < .85) a = b - (foot - top) * .96 / (H * .85) + (d.p[3] - d.p[1]) / 1440 * .3;      /* no room for all of it: its place, and what hangs over it comes down into the picture */
        c = (a + b) / 2;
      }
      Z = day0 ? 1 : clamp(Z, Math.max(cover, .85), 1.5); T = (top + foot) / 2 - c * H * Z;
    } else {
      d = O.s === 'wait' || O.s === 'eve' ? day(O.on + 1) : null; t = Math.max(14, top - 44);      /* the nose stands between the logo and the button at the ends of the bar */
      if (!day0) Z = clamp((ground - t) / ((p.lo - Math.min(p.tp, d && d.p ? d.p[1] / 1440 - .13 : 1)) * H), Math.max(cover, ground / (p.lo * H)), 1);
      a = d && d.p ? Math.max(0, d.p[1] / 1440 - .1) : O.on + (O.lost || 0) > 2 || O.src.indexOf('-5.') > 0 ? p.tp : p.tp + .1;
      T = ground - p.lo * H * Z + clamp(t - ground + (p.lo - a) * H * Z, 0, .11 * H);
    }
    HOST.style.setProperty('--pan', (clamp(T, Math.min(0, foot + 8 - H * Z), 0) - pt).toFixed(1) + 'px');
  }
  /* The camera goes closer to a point of the photograph (s: how much), and the point stays where it is. On a phone pan() says how close it is; whole: there it grows
     until it fills the screen, with that point in its middle */
  function camera(s, at, whole) {
    var x = 0, y = 0, w, h, z, W, H, c, l, t, phone = small() && piece();
    FULL = !!(whole && small()); if (!FULL) NEAR = [s, at]; if (!whole && phone) s = Z;
    if (!EL || paper() || !whole && s === 1) s = 1;
    else {
      c = getComputedStyle(EL); w = parseFloat(c.width); h = parseFloat(c.height); if (at && piece()) at = [(at[0] * 2560 - PLAN[O.m].off) / 1480, at[1]];
      if (whole && small()) {
        W = HOST.clientWidth; H = HOST.clientHeight; z = s = Math.max(1, W / w, H / h);
        l = clamp(W / 2 - at[0] * w * z, W - w * z, 0); t = clamp(H * .46 - at[1] * h * z, H - h * z, 0);
        x = l + w * z / 2 - EL.offsetLeft - w / 2; y = t + h * z / 2 - (parseFloat(HOST.style.getPropertyValue('--pan')) || 0) - h / 2;
      } else if (phone) y = h * (s - 1) / 2;
      else { x = (at[0] - .5) * w * (1 - s); y = (at[1] - .5) * h * (1 - s); }
    }
    [['s', s.toFixed(4)], ['x', x.toFixed(1) + 'px'], ['y', y.toFixed(1) + 'px']].forEach(function (v) { HOST.style.setProperty('--pad-' + v[0], v[1]); });
  }

  /* ---------- the part of today ---------- */
  function paint() {
    var e = EL, s = O.f == null ? O.s : 'round', n = O.on + 1;
    e.setAttribute('data-s', s); e.classList.toggle('night', !!PLAN[O.m].night);
    if (n < 5 && /^(wait|eve|round)$/.test(s)) hang(n); else empty();
    marks(s); hot(O.f == null ? null : O.f);
  }
  function empty() { var e = EL, l = e._l; e._n = e._up = e._up1 = 0; l.u.className = 'dp-u'; l.o.className = 'dp-o'; l.n.className = 'dp-n'; l.r.style.opacity = 0; }
  /* how high it hangs: about its own height, and not out of the screen */
  function high(d) {
    var y = EL._y + (paper() ? 0 : EL.offsetTop) + (paper() ? 0 : parseFloat(HOST.style.getPropertyValue('--pan')) || 0) + d.p[1] / 1440 * EL._h * Z;
    return clamp((y - 14) / Z, .03 * EL._h, clamp((d.p[3] - d.p[1]) / 1440 * EL._h * 1.06, .15 * EL._h, .25 * EL._h));
  }
  function cable(d) {                            /* the hook, the sling and the cable, which goes up out of the photograph */
    var x = d.hook[0] * 2560 - (piece() ? PLAN[O.m].off : 0), y = d.hook[1] * 1440, s = d.hook[2] * 2560, r = y - Math.max(24, s * 1.1), c = EL._l.c;
    c.setAttribute('viewBox', '0 0 ' + unit() + ' 1440');
    c.innerHTML = '<path d="M' + x + ' ' + r + 'V-1900"/><path class="t" d="' + (s > 9 ? 'M' + (x - s) + ' ' + (y + 5) + 'L' + x + ' ' + r + 'L' + (x + s) + ' ' + (y + 5) : 'M' + x + ' ' + (y + 6) + 'V' + r) + '"/><circle cx="' + x + '" cy="' + r + '" r="' + (s > 9 ? 7 : 5) + '"/>';
    c.parentNode.style.transformOrigin = x / unit() * 100 + '% ' + (r - 1500) / 14.4 + '%';
  }
  function level(f) { var b = PLAN[O.m].box; return 1 - (b[3] - (b[3] - b[1] + 40) * f) / 1440; }      /* how high the fuel stands */
  /* it comes down from above, once the photograph stands, and stops over its outline. On a day of fuel the frost of the full tanks waits at its foot */
  function hang(n) {
    var e = EL, l = e._l, d = day(n), o = O; if (e._n === n) return;
    if (e._n) empty();
    e._n = n; e._up1 = 0;
    e._up = Promise.all([all([cut(o, n, 'o'), d.p ? cut(o, n, 'p') : still(o, n)].concat(d.r ? cut(o, n, 'r') : [])), stands(e._im)]).then(function () {
      if (EL !== e || e._n !== n) return false;
      face(l.o, cut(o, n, 'o')); put(l.o, d.o);
      if (d.p) {
        face(l.p, cut(o, n, 'p')); put(l.p, d.p); cable(d); if (d.r) { face(l.r, cut(o, n, 'r')); put(l.r, d.r); }
        e._dy = high(d); l.u.style.transition = 'none'; l.u.style.transform = 'translate3d(0,' + -(e._dy + .3 * e._h) + 'px,0)'; l.u.getBoundingClientRect(); l.u.style.transition = ''; l.u.className = 'dp-u on come';
      } else { face(l.n, still(o, n)); l.n.style.transition = 'none'; l.n.style.setProperty('--dp-f', level(0)); l.n.className = 'dp-n fuel'; l.n.getBoundingClientRect(); l.n.style.transition = ''; }
      l.o.className = 'dp-o on'; e._up1 = 1; hot(O.f == null ? null : O.f); return true;
    });
  }
  function move(f) {                             /* how far it has come: 0 in the air, 1 in its place */
    var e = EL, l = e._l, d = day(e._n), y; e._f = f;
    if (!d.p) { l.n.style.setProperty('--dp-f', level(f).toFixed(4)); return; }
    y = e._dy * (1 - f); l.u.style.transform = 'translate3d(0,' + (-y).toFixed(1) + 'px,0)';
    if (d.r) { l.r.style.transform = 'translate3d(0,' + (y * .5).toFixed(1) + 'px,0)'; l.r.style.opacity = clamp(.25 + f * .75, 0, 1); }
  }
  function hot(f) {                              /* f: how much of the round is behind. null: none is open */
    var e = EL, n = O && O.on + 1, d; if (!O || !e || OVER) return;
    O.f = f;
    if (e._up1) { if (f > 0) e._l.u.classList.remove('come'); e._l.o.style.setProperty('--dp-h', (.5 + .5 * (f || 0)).toFixed(2)); move(.94 * (f || 0)); }
    pan(); if (f == null) { camera(1); return; }
    d = n < 5 ? day(n) : null;
    camera(1 + (d ? .24 : .16) * f, d ? d.at : [PLAN[O.m].x, PLAN[O.m].lo - .08]);
  }
  /* In the evening the two upper parts come and go, with an outline of what goes at midnight. After a day that was missed there is an outline of what went */
  function marks(s) {
    var e = EL, l = e._l, o = O, from = s === 'eve' ? o.on : s === 'lost' ? Math.min(4, o.on + o.lost) : 0, many = s === 'eve' ? Math.min(2, o.on) : s === 'lost' ? o.lost : 0, L = [], i, me = e._m = {};
    [].forEach.call(e._x, function (x) { x.classList.remove('on'); }); l.l.classList.remove('on'); if (!many) return;
    for (i = 0; i < many; i++) if (from - i > 0 && day(from - i).p) L.push(from - i);
    all(L.map(function (n) { return cut(o, n, 'o'); }).concat(s === 'eve' ? still(o, o.on - many) : [])).then(function () {
      if (EL !== e || e._m !== me) return;
      if (s === 'eve') { face(l.l, still(o, o.on - many)); l.l.classList.add('on'); }
      L.forEach(function (n, k) { face(e._x[k], cut(o, n, 'o')); put(e._x[k], day(n).o); e._x[k].classList.add('on'); });
    });
  }

  /* ---------- what happens on the pad ---------- */
  function soon(p, ms) { return Promise.race([p, wait(ms).then(function () { return false; })]); }      /* a weak line: nothing waits longer than this */
  /* The photograph itself becomes the one of that day, under a layer that shows the same already, so nothing is seen of it. The screen that is drawn after it
     asks for this photograph, and it stands there (photo()) */
  function swap(u) { EL._im.setAttribute('src', u); EL._src = O.src = u; }
  function dock() { return here().then(docks); }
  function docks() {
    var e = EL, l = e && e._l, n = O && O.on + 1, d, u; if (!e || !e.isConnected || !(n < 5)) return Promise.resolve();
    d = day(n); u = still(O, n); if (!e._n) hang(n);
    return soon(Promise.all([e._up, pic(u)]), 3500).then(function (r) {
      if (!r || !r[0] || EL !== e) return null;
      if (d.p) face(l.n, u); e.setAttribute('data-s', 'dock'); if (paper()) HOST.classList.add('roll'); camera(1.24, d.at, true);
      return wait(small() ? 520 : 260).then(function () { l.u.classList.remove('come'); l.u.classList.add('dock'); move(1); return wait(d.p ? 230 : 480); }).then(function () {
        if (EL !== e) return null;
        if (window.CampusFx) { CampusFx.play('dock'); CampusFx.buzz(18); }
        l.o.className = 'dp-o flash'; l.u.classList.add('free'); if (d.p) l.n.classList.add('on');
        return wait(620);
      }).then(function () {
        if (EL !== e) return null;
        swap(u); O.on = n; O.f = null; O.s = ''; l.u.className = 'dp-u'; e._n = e._up1 = 0; l.r.style.opacity = 0;
        setTimeout(function () { if (EL === e && !e._n) l.n.className = 'dp-n'; }, 320); return null;
      });
    });
  }
  function drop(on) { return here().then(function () { return drops(on); }); }
  function drops(on) {
    var e = EL, l = e && e._l;
    function next() {
      var n = O && O.on, d, u; if (!e || EL !== e || !e.isConnected || !(n > on)) return Promise.resolve();
      d = day(n); u = still(O, n - 1);
      return soon(Promise.all([all([u].concat(d.p ? cut(O, n, 'p') : [])), stands(e._im)]), 3500).then(function (r) {
        if (!r || EL !== e) return null;
        if (d.p) { l.g.style.transition = 'none'; face(l.g, cut(O, n, 'p')); put(l.g, d.p); l.g.className = 'dp-g on'; l.g.getBoundingClientRect(); l.g.style.transition = ''; }
        face(l.n, u); l.n.className = 'dp-n on';
        return wait(140).then(function () { l.g.classList.add('off'); return wait(460); }).then(function () {
          if (EL !== e) return null;
          swap(u); O.on = n - 1; l.g.className = 'dp-g'; return wait(90).then(function () { l.n.className = 'dp-n'; return next(); });
        });
      });
    }
    return next();
  }

  /* ---------- the launch ---------- */
  function film(u) {
    if (!FILMS[u]) {
      FILMS[u] = K.getFile(u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(function (b) { return URL.createObjectURL(b); });
      FILMS[u].catch(function () { delete FILMS[u]; });
    }
    return FILMS[u];
  }
  /* two screens in turn: when a film ends, the next one stands at its first picture already, so nothing is seen between them */
  function screen(i) {
    if (!TWO) TWO = [0, 1].map(function () { var v = D.createElement('video'); v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.disablePictureInPicture = true; v.tabIndex = -1; return v; });
    return TWO[i % 2];
  }
  function load(v, u) { if (v._u !== u) v._u = v.src = u; else if (v.currentTime) v.currentTime = 0; }
  /* What comes next is fetched while there is time. Safari lets a film speak only when it was begun by a press. So the first press in the round, once the
     films are here, begins them and holds them at once */
  function ready(o, films, k) {
    var d = PLAN[o.m].days[o.on]; K = k; if ((navigator.connection || {}).saveData) return;
    if (d) all([cut(o, o.on + 1, 'o'), still(o, o.on + 1)].concat(d.p ? cut(o, o.on + 1, 'p') : [], d.r ? cut(o, o.on + 1, 'r') : [])); else pic(still(o, 5));
    if (!films.length) return;
    Promise.all(films.map(function (n) { return film(o.at + n + '.mp4'); })).then(function (us) {
      if (OVER) return;
      us.forEach(function (u, i) { load(screen(i), u); });
      function press() {
        D.removeEventListener('pointerup', press); if (OVER || !loud()) return;
        us.forEach(function (u, i) { var v = screen(i); if (v._u !== u) return; v.muted = false; Promise.resolve(v.play()).then(function () { if (!OVER) { v.pause(); v.currentTime = 0; } }, function () { /* then it is shown without its sound */ }); });
      }
      D.addEventListener('pointerup', press);
    }, function () { /* the day ends with its photograph */ });
  }
  /* the films at + films[0], films[1]... in box, one after the other. first(): the first picture is on the screen. Says 'ended', 'passed' or false: none was seen */
  function roll(box, at, films, on, first) {
    if (OVER) OVER();
    return new Promise(function (ok) {
      var i = -1, done = false, shown = false, t = 0;
      function over(how) {
        if (done) return;
        done = true; OVER = null; clearTimeout(t); [0, 1].forEach(function (n) { screen(n).onended = null; screen(n).pause(); });
        D.removeEventListener('pointerdown', pass, true); D.removeEventListener('keydown', pass, true); D.removeEventListener('campus:fx', mute); window.removeEventListener('hashchange', over);
        ok(shown && (how === 'ended' ? how : 'passed'));
      }
      function pass(ev) {                        /* a press passes a film, and what can be pressed meanwhile (the way back, the sound) goes on working */
        if (ev.type === 'keydown' ? !/^(Enter|Escape| )$/.test(ev.key) : ev.target.closest && ev.target.closest('a,button')) return;
        ev.preventDefault(); ev.stopPropagation(); if (shown && i + 1 < films.length) next(); else over();
      }
      function mute() { on = loud(); screen(0).muted = screen(1).muted = !on; }
      function next() {
        var me = ++i, v = screen(me), last = screen(me + 1); last.onended = null;
        if (me >= films.length) { over('ended'); return; }
        clearTimeout(t); t = setTimeout(over, me || first.asked ? 6000 : 3000);      /* a weak line: the day does not wait for its film */
        if (films[me + 1]) film(at + films[me + 1] + '.mp4').catch(function () {});
        film(at + films[me] + '.mp4').then(function (u) {
          if (done || me !== i) return null;
          load(v, u); v.muted = !on; if (v.parentNode !== box) box.appendChild(v);
          return Promise.resolve(v.play()).catch(function () { v.muted = true; return v.play(); }).then(function () {
            var is = false;
            function seen() {                    /* its first picture is on the screen */
              if (is || done || me !== i) return;
              is = true; if (!shown) { shown = true; first(); }
              v.classList.add('on'); last.classList.remove('on'); last.pause(); v.onended = next; clearTimeout(t); t = setTimeout(over, 1000 * (v.duration || 8) + 2500); if (v.ended) next();
            }
            if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(seen); setTimeout(seen, v.requestVideoFrameCallback ? 900 : 60);
          });
        }).catch(function () { if (me === i) over(); });
      }
      OVER = over; screen(0).classList.remove('on'); screen(1).classList.remove('on');
      D.addEventListener('pointerdown', pass, true); D.addEventListener('keydown', pass, true); D.addEventListener('campus:fx', mute); window.addEventListener('hashchange', over);
      next();
    });
  }
  function play(films, on) { return here().then(function () { return plays(films, on); }); }
  function plays(films, on) {
    var e = EL, u; if (!e || !e.isConnected || !O) return Promise.resolve(false);
    u = still(O, 5); pic(u);
    return roll(e.firstChild, O.at, films, on, function () {
      if (small() || paper()) HOST.classList.add('roll');
      if (small() && !paper()) camera(1, [PLAN[O.m].x, .5], true); else camera(1);
      e.setAttribute('data-s', ''); e.classList.add('film'); e.classList.remove('gone');
    }).then(function (how) {                     /* its last picture is the photograph of this day from here on */
      if (EL !== e) return how;
      e._cut = how !== 'ended';
      return soon(pic(u), 900).then(function (im) { if (im && EL === e) { swap(u); O.f = null; O.s = ''; } return how; });
    });
  }
  function back() {
    var e = EL; if (HOST) HOST.classList.remove('roll'); if (!e) return;
    if (O && O.f == null) camera(1);
    if (O && e._im.getAttribute('src') !== still(O, 5)) return;      /* a weak line: the last moment of the film stays until its photograph comes */
    if (e.classList.contains('film')) { e.classList.add('gone'); setTimeout(function () { if (EL === e && !OVER) { e.classList.remove('film', 'gone'); [0, 1].forEach(function (i) { screen(i).classList.remove('on'); }); } }, e._cut ? 700 : 900); }
  }

  /* ---------- the line-up ----------
     A photograph of the seven side by side, in the dark, and over it the same one with the lights on, one strip of it for every launcher. LINE: where each of them
     stands in it (left, nose, right, ground; in parts of the photograph).
     o: {at, up (how many have flown), on (the parts of the present one), of (how many make it whole), cur (the present one), names [[year, short, name]...]}.
     pick(k): one was pressed */
  var LINE = {
    w: [null, [0.9422,0.7847,0.9473,0.8], [0.8555,0.6549,0.8738,0.8], [0.7656,0.609,0.784,0.8], [0.5508,0.2486,0.6051,0.8], [0.4195,0.5201,0.4844,0.8], [0.3,0.4514,0.3438,0.8], [0.1598,0.1799,0.1996,0.8]],
    m: [null, [0.95,0.6863,0.9639,0.7], [0.8583,0.5699,0.9104,0.7], [0.7736,0.5289,0.8257,0.7], [0.5882,0.2066,0.7417,0.7], [0.3917,0.4496,0.5757,0.7], [0.2319,0.3879,0.3556,0.7], [0.0563,0.1449,0.1694,0.7]]
  };
  var FL = null;
  function fleet(box, o, pick, k) {
    var i, h = ''; K = k;
    for (i = 1; i < 8; i++) h += '<i class="fl-l"></i>';
    box.innerHTML = '<div class="fl-i"><i class="fl-d"></i>' + h + '<i class="fl-g"></i></div><div class="fl-t">' + o.names.map(function (n, k) { return n ? '<button type="button" class="fl-b' + (k === o.cur ? ' cur' : '') + '" data-k="' + k + '" aria-pressed="false" aria-label="' + n[2] + ', ' + n[0] + '"><b>' + n[0] + '</b><span>' + n[1] + '</span></button>' : ''; }).join('') + '</div>';
    FL = { box: box, o: o, i: box.firstChild, lit: box.querySelectorAll('.fl-l'), b: box.querySelectorAll('.fl-b') };
    box.lastChild.onclick = function (ev) { var b = ev.target.closest('.fl-b'); if (b) { choose(+b.dataset.k); pick(+b.dataset.k); lineup(); } };
    choose(o.up || o.on ? o.cur : 0); lineup(true);
    window.removeEventListener('resize', lineup); window.addEventListener('resize', lineup);
  }
  function choose(k) { [].forEach.call(FL.b, function (b) { b.setAttribute('aria-pressed', +b.dataset.k === k); }); }
  function strip(v, k) {                         /* from the middle of the way to the one beside it, to the middle of the way to the other */
    var B = LINE[v]; function mid(a, b) { return (B[a][2] + B[b][0]) / 2; }
    return [k < 7 ? mid(k + 1, k) : 0, k > 1 ? mid(k, k - 1) : 1];
  }
  function pc(v) { return (v * 100).toFixed(2) + '%'; }
  function lamp(e, v, k, part) {                 /* the light on one of them: all of it, or as high as it is built, with its reflection */
    var s = strip(v, k), b = LINE[v][k], g = b[3], h = (g - b[1]) * part, d = .012;
    var m = 'linear-gradient(to right,' + (s[0] > 0 ? 'transparent ' + pc(s[0] - d) + ',#000 ' + pc(s[0] + d) : '#000 0%') + ',' + (s[1] < 1 ? '#000 ' + pc(s[1] - d) + ',transparent ' + pc(s[1] + d) : '#000 100%') + ')';
    if (part < 1) m += ',linear-gradient(to bottom,transparent ' + pc(g - h - .002) + ',#000 ' + pc(g - h + .002) + ',#000 ' + pc(g + .002) + ',rgba(0,0,0,.9) ' + pc(Math.min(1, g + h * .8)) + ',transparent ' + pc(Math.min(1, g + h)) + ')';
    e.style.webkitMaskImage = m; e.style.maskImage = m; e.style.webkitMaskComposite = 'source-in'; e.style.maskComposite = 'intersect';
  }
  /* All seven are whole on every screen. On a wide one, and on a phone that lies on its side, the words stand over the small ones; on a phone that stands they are
     under all of them */
  function lineup(first) {
    if (!FL || !FL.box.isConnected) { window.removeEventListener('resize', lineup); FL = null; return; }
    var o = FL.o, m = small() && innerHeight >= innerWidth, v = m ? 'm' : 'w', at = o.at.replace(/[wm]\/$/, v + '/'), B = LINE[v], W = FL.box.clientWidth, H = FL.box.clientHeight, say = FL.box.parentNode.querySelector('.fl-w'), bar = D.querySelector('.ptop').offsetHeight, pad = m ? 0 : Math.max(40, parseFloat(getComputedStyle(say).right) || 0);
    var g = B[1][3], up = B[7][1], A = m ? 9 / 16 : 16 / 9, lab = m ? 26 : 50, T = m ? say.getBoundingClientRect().top - 12 : H - 8, h = W / A, w, x, y, s = FL.i.style, side, mask, k, b, wd, t, on = [];
    if (!m) h = Math.max(h, Math.min((T - lab) / g, (W - 64) / (1 - B[7][0]) / A));      /* a high window: the sky reaches its top, and what is cut is the empty side beside the tallest */
    h = Math.min(h, (T - lab - (m ? bar + 6 : 20)) / (g - up)); w = h * A; y = T - lab - g * h; x = w > W ? W - w : (W - w) / 2;
    if (!m && W > H) x = Math.max(Math.min(x, W - pad - 300 - B[4][2] * w), Math.min(x, 30 + (parseFloat(getComputedStyle(FL.box).paddingLeft) || 0) - (B[7][0] + B[7][2]) / 2 * w));      /* a small one: they move to the left, as far as the tallest and its name stay whole, beside the camera of the phone, and the words have their room */
    side = w < W - 2 ? 9 : x + w < W - 2 ? 5 : 0;
    if (m) y -= Math.max(0, y + up * h - bar - 6) * .45;      /* a long phone: they stand in the middle of their room */
    mask = 'linear-gradient(to bottom,transparent,#000 ' + (y > 0 ? clamp(200 * y / h, 4, 16).toFixed(1) : 0) + '%,#000 86%,transparent 99%),linear-gradient(to right,transparent,#000 ' + side + '%,#000 ' + (100 - side) + '%,transparent)';
    s.width = w + 'px'; s.height = h + 'px'; s.left = x + 'px'; s.top = y + 'px'; s.webkitMaskImage = mask; s.maskImage = mask; s.webkitMaskComposite = 'source-in'; s.maskComposite = 'intersect';
    if (FL.v !== v) {
      FL.v = v; s = strip(v, o.cur); FL.i.lastChild.style.clipPath = 'inset(0 ' + pc(1 - s[1]) + ' 0 ' + pc(s[0]) + ')';
      for (k = 1; k < 8; k++) lamp(FL.lit[k - 1], v, k, k <= o.up ? 1 : k === o.cur ? o.on / o.of : 0);
      all([at + 'line-off.webp', at + 'line-on.webp', at + 'line-gold.webp']).then(function () {
        if (!FL || FL.v !== v) return;
        face(FL.i.firstChild, at + 'line-off.webp'); face(FL.i.lastChild, at + 'line-gold.webp'); FL.i.classList.add('on');
        [].forEach.call(FL.lit, function (e, i) { face(e, at + 'line-on.webp'); e.style.setProperty('--i', i); e.classList.toggle('on', i < o.up || i === o.cur - 1 && o.on > 0); });
      });
    }
    for (k = 1; k < 8; k++) {
      b = B[k]; wd = Math.max(m ? 40 : 60, (b[2] - b[0]) * w + 22); t = Math.min(y + b[1] * h - 10, y + g * h - 44); s = FL.b[k - 1].style;
      s.left = clamp(x + (b[0] + b[2]) / 2 * w - wd / 2, 0, W - wd) + 'px'; s.width = wd + 'px'; s.top = t + 'px'; s.height = y + g * h + lab - t + 'px';
    }
    /* on a phone no name stands on another one: first the one that was pressed and the present one, and then those that have room */
    [+(FL.box.querySelector('[aria-pressed="true"]') || { dataset: { k: o.cur } }).dataset.k, o.cur, 7, 1, 6, 5, 4, 3, 2].forEach(function (k) {
      var c = parseFloat(FL.b[k - 1].style.left) + parseFloat(FL.b[k - 1].style.width) / 2, ok; if (on.some(function (j) { return j[0] === k; })) return;
      ok = !m || on.every(function (j) { return Math.abs(j[1] - c) > 37; }); FL.b[k - 1].classList.toggle('mum', !ok); if (ok) on.push([k, c]);
    });
    if (!m) {      /* in the middle of the sky over the small ones. Words that are higher than it begin under the bar and end over the years */
      say.style.setProperty('--fl-w', Math.max(288, W - pad - x - B[4][2] * w) + 'px'); b = say.offsetHeight / 2;
      say.style.setProperty('--fl-y', Math.max(bar + b, Math.min(bar + Math.max(b + 14, (y + B[3][1] * h - 14 - bar) / 2), T - lab - b)) + 'px');
    }
    if (first === true) FL.box.classList.add('on');
  }
  function show(at, films, on) {
    var e = D.createElement('div'); e.className = 'fl-f'; e.setAttribute('aria-hidden', 'true'); D.body.appendChild(e);
    function first() { e.classList.add('on'); } first.asked = true;
    return roll(e, at, films, on, first).then(function (how) { e.classList.remove('on'); setTimeout(function () { e.remove(); }, 520); return how; });
  }

  window.CampusStreak = { lay: lay, fit: fit, hot: hot, ready: ready, dock: dock, drop: drop, play: play, back: back, fleet: fleet, show: show };
})();
