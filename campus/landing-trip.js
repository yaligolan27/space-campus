/* The scroll of the entry page (campus/landing.html). The page is one screen that stays in place; how far it was scrolled is
   a moment `p` on one way: 0 opening, 1 orbits, 2 a satellite photographs Israel, 3 the picture comes down, 4 to 8 the campus from
   inside, a screen to a moment (film, question, simulation, daily practice, my progress), 9 the whole Earth and the way in.
   frame(p, t) draws a moment, so any of them can be held for a picture or a test: LandingTrip.hold(p, t). Nothing here is needed to
   read the page or to sign in. */
(function () {
  'use strict';
  var root = document.documentElement; if (!root.classList.contains('trip')) return;
  var $ = function (q) { return document.getElementById(q); }, S = null, D = Math.PI / 180;
  function still() {     /* no moving picture here: the parts stand one under the other, as they were written */
    root.classList.remove('trip'); [].forEach.call(document.querySelectorAll('#main,#main [style]'), function (e) { e.removeAttribute('style'); });
  }
  try { S = window.EarthScene($('gl'), $('ov')); } catch (e) { S = null; }
  if (!S) return still();
  $('gl').addEventListener('webglcontextlost', function () { over = true; still(); });
  var trip = $('main'), stage = $('stage'), DIR = $('iss').getAttribute('src').replace(/iss\.webp.*$/, 'globe/'), W, H, small, over = false;
  var UPRIGHT = matchMedia('(max-width:760px) and (min-height:481px),(max-width:560px)');      /* the phone's page of landing.css and landing.html, word for word */
  var IN = 4, OUT = 8, END = 9;      /* the first and the last screen of the campus, and the way in */
  /* the length of every leg, in screens */
  var LEG = [0.9, 0.9, 0.85, 1.05, 0.62, 0.62, 0.62, 0.62, 1.15], SUM = LEG.reduce(function (a, b) { return a + b; }, 0);
  trip.style.height = (SUM + 1) * 100 + 'svh';
  var HOME = [34.9, 31.7];
  /* behind the screens of the campus: the lights of the region at night, and the camera goes on very slowly over them */
  function inside(k) { return { lon: 34.6 - k * 0.55, lat: 31 + k * 0.4, d: 1.3 + k * 0.02, pitch: 0, roll: 0, sx: 0, sy: 0, fov: 42, sunLon: -84, sunLat: 6, cl: 0.3, ex: 0.95, st: 0.8, orb: 0, sw: 0, link: 0, m: {} }; }
  /* where the camera stands at every moment; m = what differs on a phone */
  var K = [
    { lon: 27, lat: 9, d: 1.46, pitch: 33, roll: 0, sx: 0, sy: -0.1, fov: 38, sunLon: -62, sunLat: 14, cl: 0.75, ex: 1.35, st: 0.8, orb: 0, sw: 0, link: 0, m: { d: 1.62, pitch: 24, sy: -0.42, lon: 31 } },
    { lon: 42, lat: 24, d: 21.5, pitch: 0, roll: -12, sx: -0.3, sy: -0.03, fov: 38, sunLon: 8, sunLat: 16, cl: 0.9, ex: 1.4, st: 1, orb: 1, sw: 0, link: 0, m: { d: 58, sx: 0, sy: -0.2 } },
    { lon: 35.5, lat: 31, d: 1.5, pitch: 0, roll: 0, sx: -0.3, sy: 0.02, fov: 38, sunLon: 12, sunLat: 18, cl: 0.42, ex: 1.3, st: 1, orb: 0, sw: 1, link: 0, m: { lon: 34.5, lat: 31.5, d: 1.7, sx: 0, sy: 0.16 } },
    { lon: 31, lat: 13.5, d: 1.32, pitch: 45, roll: 0, sx: -0.34, sy: -0.24, fov: 42, sunLon: -68, sunLat: 12, cl: 0.45, ex: 1.45, st: 0.9, orb: 0, sw: 0, link: 1, m: { lon: 36.5, lat: 14, d: 1.36, pitch: 38, sx: 0, sy: -0.4 } },
    inside(0), inside(1), inside(2), inside(3), inside(4),
    { lon: 30, lat: 17, d: 4.1, pitch: 0, roll: 0, sx: -0.34, sy: 0, fov: 38, sunLon: 2, sunLat: 14, cl: 0.85, ex: 1.35, st: 1, orb: 0, sw: 0, link: 0, m: { d: 6.4, sx: 0, sy: -0.3 } }
  ];
  var KEYS = ['lon', 'lat', 'pitch', 'roll', 'sx', 'sy', 'fov', 'sunLon', 'sunLat', 'cl', 'ex', 'st', 'orb', 'sw', 'link'];
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ss(a, b, v) { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }
  function ease(v) { v = clamp(v, 0, 1); return v * v * v * (v * (v * 6 - 15) + 10); }
  function key(i) { var k = K[Math.min(i, K.length - 1)], o = {}; Object.keys(k).forEach(function (n) { if (n !== 'm') o[n] = small && n in k.m ? k.m[n] : k[n]; }); return o; }
  function at(p) {
    var i = Math.min(Math.floor(p), K.length - 1), a = key(i), b = key(i + 1), f = p - i, o = {};
    f = i === IN - 1 ? ease((f - 0.08) / 0.72) : i === OUT ? ease((f - 0.42) / 0.56) : i < IN ? ease(f) : f;
    KEYS.forEach(function (n) { o[n] = a[n] + (b[n] - a[n]) * f; });
    o.d = 1 + Math.exp(Math.log(a.d - 1) + (Math.log(b.d - 1) - Math.log(a.d - 1)) * f);
    return o;
  }
  /* the pass of the photographing satellite: one great circle, from the Black Sea to the Red Sea, over the coast */
  var T = (function () {
    var p = S.ll(HOME[0], HOME[1]), north = S.norm(S.cross(p, S.norm(S.cross([0, 0, 1], p)))), east = S.norm(S.cross([0, 0, 1], p)), h = 190 * D;
    var dir = S.norm(S.mix3(north, Math.cos(h), east, Math.sin(h))), n = S.norm(S.cross(p, dir)); return { n: n, a: p, b: S.cross(n, p), w: 0.03, s0: -0.34, s1: 0 };
  })();
  function onTrack(al, cr, r) { var c = Math.cos(cr), q = S.mix3(S.mix3(T.a, Math.cos(al), T.b, Math.sin(al)), c, T.n, Math.sin(cr)); return [q[0] * r, q[1] * r, q[2] * r]; }

  var x = S.x;
  function line(pts, col, w, al) {
    x.lineWidth = w; x.strokeStyle = col; x.lineCap = 'round'; var open = false; x.globalAlpha = al; x.beginPath();
    pts.forEach(function (q) { var s = S.project(q); if (!s || s.hid) { open = false; return; } if (open) x.lineTo(s.x, s.y); else x.moveTo(s.x, s.y); open = true; }); x.stroke(); x.globalAlpha = 1;
  }
  function dot(q, col, r, al) {
    var s = S.project(q); if (!s || s.hid) return null; x.globalAlpha = al;
    var gr = x.createRadialGradient(s.x, s.y, 0, s.x, s.y, r * 5); gr.addColorStop(0, col); gr.addColorStop(0.18, col); gr.addColorStop(0.2, col + '55'); gr.addColorStop(1, col + '00');
    x.fillStyle = gr; x.beginPath(); x.arc(s.x, s.y, r * 5, 0, 7); x.fill(); x.fillStyle = '#FFFFFF'; x.beginPath(); x.arc(s.x, s.y, r * 0.62, 0, 7); x.fill(); x.globalAlpha = 1; return s;
  }
  /* three real orbits, to scale (400, 20,200 and 35,786 km); every satellite moves at its real pace against the others */
  var ORB = [{ r: 1.085, i: 52, n: 100, T: 7, c: '#7FE3D4' }, { r: 4.17, i: 55, n: 100, T: 7 * 718 / 92.6, c: '#C9BCFF' }, { r: 6.61, i: 0, n: 0, T: 7 * 1436 / 92.6, c: '#FFC74A' }];
  function orbPt(o, u) { var c = Math.cos(u), s = Math.sin(u), ci = Math.cos(o.i * D), si = Math.sin(o.i * D), N = o.n * D; return [o.r * (Math.cos(N) * c - Math.sin(N) * s * ci), o.r * (Math.sin(N) * c + Math.cos(N) * s * ci), o.r * s * si]; }
  function orbits(a, grow, t) {
    ORB.forEach(function (o, k) {
      var g = ss(k * 0.16, 0.62 + k * 0.19, grow); if (g <= 0) return;
      var u = t / o.T * 6.2832 + 2.2 + k * 1.9, pts = [], n = 220, tail = [], j;
      for (j = 0; j <= n * g; j++) pts.push(orbPt(o, u - j / n * 6.2832));
      line(pts, o.c, 1.25, 0.55 * a);
      for (j = 0; j <= 46; j++) tail.push(orbPt(o, u - j / 46 * 0.5)); for (j = 0; j < 45; j += 3) line(tail.slice(j, j + 4), o.c, 3.2 * (1 - j / 46), a * (1 - j / 46));
      dot(orbPt(o, u), o.c, k ? 4.4 : 3.6, a);
    });
  }
  function pass(a) {
    var al = T.s1, sat = onTrack(al, 0, 1.12), s = S.project(sat), l = S.project(onTrack(al, -T.w, 1)), r = S.project(onTrack(al, T.w, 1));
    line(Array.from({ length: 80 }, function (_, i) { return onTrack(-0.75 + i / 79 * 1.5, 0, 1.12); }), '#FFFFFF', 1, 0.28 * a);
    if (s && l && r) { var g = x.createLinearGradient(s.x, s.y, (l.x + r.x) / 2, (l.y + r.y) / 2); g.addColorStop(0, 'rgba(255,214,120,.62)'); g.addColorStop(1, 'rgba(255,214,120,.14)'); x.globalAlpha = a; x.fillStyle = g; x.beginPath(); x.moveTo(s.x, s.y); x.lineTo(l.x, l.y); x.lineTo(r.x, r.y); x.closePath(); x.fill(); x.globalAlpha = 1; }
    dot(sat, '#FFD778', 5, a);
  }
  function link(a, t, q) {
    var gs = S.ll(HOME[0], HOME[1], 1.0005), al = -0.2 + q * 0.12, sat = onTrack(al, 0.035, 1.15), A = S.project(sat), B = S.project(gs), i, k;
    line(Array.from({ length: 90 }, function (_, i) { return onTrack(al - i / 89 * 0.7, 0.035, 1.15); }), '#FFFFFF', 1.2, 0.35 * a);
    if (A && B) {
      line([sat, gs], '#8FD8FF', 1.2, 0.5 * a);
      for (i = 0; i < 9; i++) { k = (t * 0.42 + i / 9) % 1; line([S.mix3(sat, 1 - k, gs, k), S.mix3(sat, 1 - Math.min(1, k + 0.045), gs, Math.min(1, k + 0.045))], '#DFF5FF', 3.4, a * Math.sin(k * 3.14)); }
      var n = S.norm(gs), e = S.norm(S.cross([0, 0, 1], n)), m = S.cross(n, e);
      for (i = 0; i < 3; i++) { k = (t * 0.42 + i / 3) % 1; line(Array.from({ length: 49 }, function (_, j) { var c = j / 48 * 6.2832; return S.mix3(gs, 1, S.mix3(e, Math.cos(c), m, Math.sin(c)), k * 0.035); }), '#8FD8FF', 1.6, a * (1 - k)); }
    }
    dot(sat, '#8FD8FF', 5, a); dot(gs, '#8FD8FF', 3, a);
  }

  /* a headline arrives word after word, a little behind each other, as far as the scroll takes it */
  function split(e) { var h = e.querySelector('h2'); if (!h) return []; var w = h.textContent.split(' '); h.textContent = ''; return w.map(function (s, i) { var q = document.createElement('span'); q.className = 'w'; q.textContent = s; if (i) h.appendChild(document.createTextNode(' ')); return h.appendChild(q); }); }
  var says = [].slice.call(document.querySelectorAll('.say')).map(function (e) { return { e: e, w: split(e), p: e.querySelector('p'), at: +e.closest('.part').getAttribute('data-at') }; });
  var devs = [].slice.call(document.querySelectorAll('.dev')).map(function (e) { return { e: e, i: e.querySelector('img') }; }), dev = { x: 0, y: 0 }, issY = 0;
  /* a picture that is not on the screen right now is not there at all */
  function put(el, o, tr) { el.style.visibility = o > 0.004 ? 'visible' : 'hidden'; el.style.opacity = o; el.style.transform = tr; }

  function frame(p, t) {
    var s = at(p);
    if (p < 1) { s.lon += t * 0.05 * (1 - p); }
    T.s1 = -0.3 + 0.62 * ss(1.45, 2.5, p) ; T.s0 = -0.34; s.track = T;
    /* the camera leans a little towards the mouse, and what is near leans more than what is far */
    s.lon += mx * 1.1 * Math.min(s.d - 1, 4); s.lat -= my * 0.8 * Math.min(s.d - 1, 4);
    s.sw *= ss(1.45, 1.8, p) * (1 - ss(2.45, 2.8, p));
    S.draw(s, t);
    var oa = ss(0.42, 0.75, p) * (1 - ss(1.35, 1.62, p)); if (oa > 0) orbits(oa, ss(0.45, 1, p), t);
    var pa = ss(1.62, 1.85, p) * (1 - ss(2.4, 2.65, p)); if (pa > 0) pass(pa);
    var la = ss(2.6, 2.9, p) * (1 - ss(3.6, 3.8, p)); if (la > 0) link(la, t, clamp(p - 2.6, 0, 1.2));
    says.forEach(function (o1) {
      /* the words of one screen of the campus leave just before those of the next one come */
      var e = o1.e, c = o1.at, d = p - c, tour = c >= IN && c <= OUT, y = small ? -d * (tour ? 26 : 40) : -d * 90;
      var o = c === 0 ? 1 - ss(0.1, 0.42, p) : c === END ? ss(-0.2, -0.04, d) : ss(tour ? -0.47 : -0.42, tour ? -0.2 : -0.14, d) * (1 - ss(tour ? 0.22 : 0.16, tour ? 0.47 : 0.42, d));
      e.style.opacity = o; e.style.pointerEvents = o > 0.5 ? '' : 'none'; e.style.transform = 'translateY(calc(var(--c) + ' + y + 'px))';
      if (!(o > 0) || !c) return;
      function rise(late) { return (1 - ss((c === END ? -0.24 : tour ? -0.46 : -0.4) + late, (c === END ? -0.06 : tour ? -0.18 : -0.1) + late, d)) * (small && tour ? 0.45 : 0.7); }
      o1.w.forEach(function (q, i) { q.style.transform = 'translateY(' + rise(0.1 * i / (i + 2)) + 'em)'; });
      if (o1.p) o1.p.style.transform = 'translateY(' + rise(0.08) * o1.f + 'px)';
    });
    var io = 1 - ss(0.2, 0.6, p), a = ease(p / 0.7);
    put($('iss'), io, 'translate(' + (small ? W * 0.08 - a * W * 0.7 : W * 0.13 - a * W * 0.42 + Math.sin(t * 0.21) * 5 + mx * 16) + 'px,' + (small ? issY - a * H * 0.3 : H * 0.17 + Math.cos(t * 0.17) * 6 + my * 11 - a * H * 0.5) + 'px) rotate(' + (-8 + a * 26 + Math.sin(t * 0.13) * 0.8) + 'deg) scale(' + (1 + a * 1.1) + ')');
    $('veil').style.opacity = ss(IN - 0.45, IN, p) * (1 - ss(OUT + 0.5, OUT + 0.86, p)) * 0.7;
    $('cue').style.opacity = 1 - ss(0.02, 0.2, p);
    $('credit').style.opacity = ss(END - 0.2, END, p);
    /* the picture that came down opens into the campus, one screen follows the other in the same place, as when a page is scrolled,
       and at the end it goes back to where it came from */
    var B = S.project(S.ll(HOME[0], HOME[1])) || { x: W / 2, y: H / 2 }, e = ease((p - IN + 0.48) / 0.46) * (1 - ease((p - OUT - 0.46) / 0.42)), there = ss(IN - 0.48, IN - 0.42, p) * (1 - ss(OUT + 0.82, OUT + 0.88, p));
    var tr = 'translate(' + ((B.x - dev.x) * (1 - e) + mx * 5 * e) + 'px,' + ((B.y - dev.y) * (1 - e) + my * 3 * e) + 'px) perspective(1500px) rotateX(' + (1 - e) * 62 + 'deg) scale(' + (0.02 + 0.98 * e) + ')';
    var q = clamp(p, IN, OUT), i = Math.floor(q), roll = i - IN + ease((q - i - 0.2) / 0.6);
    devs.forEach(function (d, k) { var off = k - roll, on = Math.abs(off) < 1; put(d.e, k && !on ? 0 : there, tr); if (on) d.i.style.transform = 'translateY(' + off * 100 + '%)'; d.i.style.visibility = on ? '' : 'hidden'; });
    var n = clamp(Math.round(p - (p > OUT ? 0.18 : 0)), 0, END); if (n !== dotsAt) { dotsAt = n;[].forEach.call($('dots').children, function (l, i) { if (i === n) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); }); }
  }
  var dotsAt = -1, NAMES = ['פתיחה', 'מסלולים', 'צילום מהחלל', 'תחנת קרקע', 'סרטון', 'שאלה', 'סימולציה', 'תרגול יומי', 'ההתקדמות שלי', 'כניסה'];
  function yOf(p) { var i = Math.min(Math.floor(p), LEG.length - 1), y = 0; for (var k = 0; k < i; k++) y += LEG[k]; return (y + (p - i) * LEG[i]) * H; }
  function pOf(y) { y /= H; for (var i = 0; i < LEG.length; i++) { if (y <= LEG[i] || i === LEG.length - 1) return i + clamp(y / LEG[i], 0, 1); y -= LEG[i]; } return LEG.length; }
  function go(i, how) { scrollTo({ top: Math.ceil(yOf(i === IN ? IN + 0.02 : i)), behavior: how || 'smooth' }); }
  NAMES.forEach(function (n, i) { var l = document.createElement('a'); l.href = '#' + (i === END ? 'enter' : i >= IN ? 'inside' : 'main'); l.setAttribute('aria-label', n); l.title = n; l.addEventListener('click', function (e) { e.preventDefault(); go(i); }); $('dots').appendChild(l); });
  /* a browser that doesn't know `overflow: clip` can still scroll inside the picture: back at once, and never at a press, or the button jumps away from under the finger */
  stage.addEventListener('scroll', function () { stage.scrollTop = 0; });
  /* the keyboard, and a link to #enter, reach a part that is not on the screen: the page goes to its moment */
  stage.addEventListener('focusin', function (e) { var q = e.target.closest('.part'); if (q && Math.abs(cur - q.getAttribute('data-at')) > 0.4) go(+q.getAttribute('data-at'), 'instant'); });
  document.querySelector('.skip').addEventListener('click', function (e) { e.preventDefault(); go(END, 'instant'); cur = END; frame(END, t0); document.querySelector('.last .go').focus({ preventScroll: true }); });

  if ($('peek')) $('peek').addEventListener('click', function (e) { e.preventDefault(); go(IN); });

  function size() {
    W = stage.clientWidth; H = stage.clientHeight; small = UPRIGHT.matches;
    function foot(o) { return o.e.offsetTop + o.e.offsetHeight; }
    /* where the words stand above the screen of the campus, it begins under the longest of them */
    var tall = 0; says.forEach(function (o) { var h = o.e.querySelector('h2'); o.f = h ? parseFloat(getComputedStyle(h).fontSize) : 0; if (o.at >= IN && o.at <= OUT) tall = Math.max(tall, foot(o)); });
    stage.style.setProperty('--dt', tall + 24 + 'px');
    var d = devs[0].e; dev = { x: d.offsetLeft + d.offsetWidth / 2, y: d.offsetTop + d.offsetHeight / 2 };
    /* on a phone the station floats between the first words and the foot of the window, and the whole Earth of the end between the last
       words and the small print. The arrow of the link under the first words says there what the mouse at the foot says */
    $('cue').hidden = small && !!$('peek');
    issY = Math.max(foot(says[0]) + 4, (foot(says[0]) + H - ($('cue').hidden ? 16 : 70) - $('iss').offsetHeight) / 2);
    /* the widest of the three orbits ends before the words of the question that stand beside it, so that no line crosses a letter. On a
       tablet held upright the question stands over the orbits, and there they fit into the window, with the Earth in the middle */
    if (!small) {
      var up = W <= H, side = Math.min.apply(null, says[1].w.map(function (q) { return q.getBoundingClientRect().left; }));
      K[1].sx = up ? 0 : -0.3; K[1].d = 21.5 * Math.max(1, 0.47 * H / (up ? 0.44 * W : side - 0.37 * W));
    }
    if (small) {
      K[3].m.sy = -0.4 - Math.max(0, foot(says[3]) + 24 - 0.25 * H) / (H / 2);        /* and the satellite sends from under the question, not from behind it */
      var top = foot(says[says.length - 1]) + 14, room = Math.max(120, H - 88 - top), r = Math.min(room / 2, 0.23 * H), k = K[END];
      k.m.d = 1 / Math.sin(Math.atan(r / (H / 2) * Math.tan(k.fov / 2 * D))); k.m.sy = 1 - (top + room / 2) / (H / 2);
    }
    S.size(W, H, Math.min(devicePixelRatio || 1, small ? 1.6 : 1.5) * Q);
  }
  var Q = 1, cur = 0, last = 0, t0 = 0, slow = 0, ready = false, manual = false, mx = 0, my = 0, tx = 0, ty = 0;
  addEventListener('resize', function () { size(); });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    addEventListener('pointermove', function (e) { tx = e.clientX / W * 2 - 1; ty = e.clientY / H * 2 - 1; }, { passive: true });
    root.addEventListener('pointerleave', function () { tx = ty = 0; });
  }
  /* follows the scroll like a camera on a rail: always from where it is now, so it can turn back at any moment */
  function loop(now) {
    if (manual || over) return; requestAnimationFrame(loop);
    var dt = Math.min(0.1, (now - last) / 1000 || 0.016); last = now;
    var goal = pOf(scrollY); cur += (goal - cur) * (1 - Math.exp(-dt * 7.5)); if (Math.abs(goal - cur) < 0.0004) cur = goal;
    mx += (tx - mx) * (1 - Math.exp(-dt * 2.6)); my += (ty - my) * (1 - Math.exp(-dt * 2.6));
    /* a computer that can't keep up gets a smaller picture, not a slower one */
    if (ready && dt > 0.034 && document.visibilityState === 'visible') { if (++slow > 25 && Q > 0.5) { Q *= 0.8; slow = 0; size(); } } else slow = Math.max(0, slow - 0.5);
    t0 += dt; frame(cur, t0);
  }
  size();
  if (location.hash === '#enter') { go(END, 'instant'); cur = END; }
  if (location.hash === '#inside') { go(IN, 'instant'); cur = IN; }
  var m = small ? '-m' : '';
  var ok = Promise.all([S.tex(0, 'day', DIR + 'day' + m + '.webp', 1), S.tex(1, 'cloud', DIR + 'cloud.webp', 1), S.tex(2, 'lights', DIR + 'lights' + m + '.webp', 1), S.tex(3, 'water', DIR + 'water.webp', 1),
    S.tex(4, 'lv', DIR + 'levant' + m + '.webp'), S.tex(5, 'lvl', DIR + 'levant-lights.webp'), document.fonts ? document.fonts.load('600 20px Rubik', 'אב') : 0]);
  ok.then(function () {
    ready = true; stage.classList.add('on'); size();
    /* the screens are made ready now, so that none of them comes up empty when its moment arrives */
    [].forEach.call(document.querySelectorAll('.dev img'), function (i) { i.loading = 'eager'; if (i.decode) i.decode().catch(function () { /* it is drawn when it comes */ }); });
  }, function () { over = true; still(); });
  window.LandingTrip = { ok: ok, y: yOf, at: function () { return cur; }, hold: function (p, t) { manual = true; mx = my = 0; size(); frame(p, t || 3); } };
  requestAnimationFrame(loop);
})();
