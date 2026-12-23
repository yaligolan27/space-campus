/* The scroll of the entry page (campus/landing.html). The page is one screen that stays in place; how far it was scrolled is
   a moment `p` on one way: 0 opening, 1 orbits, 2 a satellite photographs Israel, 3 the picture comes down, 4 the campus,
   5 and on: the courses, one step for each. frame(p, t) draws a moment, so any of them can be held for a picture or a test:
   LandingTrip.hold(p, t). Nothing here is needed to read the page or to sign in. */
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
  var list = document.querySelector('.crs .list'), N = list.querySelectorAll('li').length;
  /* the length of every leg, in screens; the courses after the first add a short one each, and never more than two screens together */
  var LEG = [1, 1.15, 0.95, 1.05, 1.5].concat(Array(Math.max(0, N - 1)).fill(Math.min(0.7, 2 / Math.max(1, N - 1)))), SUM = LEG.reduce(function (a, b) { return a + b; }, 0);
  trip.style.height = (SUM + 1) * 100 + 'svh';
  var HOME = [34.9, 31.7];
  /* where the camera stands at every moment; m = what differs on a phone */
  var K = [
    { lon: 27, lat: 9, d: 1.46, pitch: 33, roll: 0, sx: 0, sy: -0.1, fov: 38, sunLon: -62, sunLat: 14, cl: 0.75, ex: 1.35, st: 0.8, orb: 0, sw: 0, link: 0, m: { d: 1.62, pitch: 24, sy: -0.42, lon: 31 } },
    { lon: 42, lat: 24, d: 21.5, pitch: 0, roll: -12, sx: -0.3, sy: -0.03, fov: 38, sunLon: 8, sunLat: 16, cl: 0.9, ex: 1.4, st: 1, orb: 1, sw: 0, link: 0, m: { d: 58, sx: 0, sy: -0.2 } },
    { lon: 35.5, lat: 31, d: 1.5, pitch: 0, roll: 0, sx: -0.3, sy: 0.02, fov: 38, sunLon: 12, sunLat: 18, cl: 0.42, ex: 1.3, st: 1, orb: 0, sw: 1, link: 0, m: { lon: 34.5, lat: 31.5, d: 1.7, sx: 0, sy: 0.16 } },
    { lon: 31, lat: 13.5, d: 1.32, pitch: 45, roll: 0, sx: -0.34, sy: -0.24, fov: 42, sunLon: -68, sunLat: 12, cl: 0.45, ex: 1.45, st: 0.9, orb: 0, sw: 0, link: 1, m: { lon: 36.5, lat: 14, d: 1.36, pitch: 38, sx: 0, sy: -0.4 } },
    { lon: 34.6, lat: 31, d: 1.3, pitch: 0, roll: 0, sx: 0, sy: 0, fov: 42, sunLon: -84, sunLat: 6, cl: 0.3, ex: 0.95, st: 0.8, orb: 0, sw: 0, link: 0, m: {} }
  ];
  var KEYS = ['lon', 'lat', 'pitch', 'roll', 'sx', 'sy', 'fov', 'sunLon', 'sunLat', 'cl', 'ex', 'st', 'orb', 'sw', 'link'];
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ss(a, b, v) { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }
  function ease(v) { v = clamp(v, 0, 1); return v * v * v * (v * (v * 6 - 15) + 10); }
  function key(i) { var k = K[Math.min(i, K.length - 1)], o = {}; Object.keys(k).forEach(function (n) { if (n !== 'm') o[n] = small && n in k.m ? k.m[n] : k[n]; }); return o; }
  function at(p) {
    var i = Math.min(Math.floor(p), K.length - 1), a = key(i), b = key(i + 1), f = ease(i === 3 ? (p - 3.08) / 0.72 : p - i), o = {};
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
  var says = [].slice.call(document.querySelectorAll('.say')).map(function (e) { return { e: e, w: split(e), at: +e.closest('.part').getAttribute('data-at') }; }), pics = [].slice.call(document.querySelectorAll('.crs .ph img')), step = -1;
  /* a picture that is not on the screen right now is not there at all */
  function put(el, o, tr) { el.style.visibility = o > 0.004 ? 'visible' : 'hidden'; el.style.opacity = o; el.style.transform = tr; }

  function frame(p, t) {
    var s = at(Math.min(p, 4)), rtl = small ? 0 : 1;
    if (p < 1) { s.lon += t * 0.05 * (1 - p); }
    T.s1 = -0.3 + 0.62 * ss(1.45, 2.5, p) ; T.s0 = -0.34; s.track = T;
    /* the camera leans a little towards the mouse, and what is near leans more than what is far */
    s.lon += mx * 1.1 * Math.min(s.d - 1, 4); s.lat -= my * 0.8 * Math.min(s.d - 1, 4);
    s.sw *= ss(1.45, 1.8, p) * (1 - ss(2.45, 2.8, p));
    var seen = p < 4.62;
    if (seen) {
      S.draw(s, t);
      var oa = ss(0.42, 0.75, p) * (1 - ss(1.35, 1.62, p)); if (oa > 0) orbits(oa, ss(0.45, 1, p), t);
      var pa = ss(1.62, 1.85, p) * (1 - ss(2.4, 2.65, p)); if (pa > 0) pass(pa);
      var la = ss(2.6, 2.9, p) * (1 - ss(3.6, 3.8, p)); if (la > 0) link(la, t, clamp(p - 2.6, 0, 1.2));
    }
    says.forEach(function (o1) {
      var e = o1.e, c = o1.at, d = p - c, o = c === 0 ? 1 - ss(0.1, 0.42, p) : ss(-0.42, -0.14, d) * (1 - ss(0.16, 0.42, d)), y = small ? -d * 40 : -d * 90;
      e.style.opacity = o; e.style.pointerEvents = o > 0.5 ? '' : 'none'; e.style.transform = small ? 'translateY(' + y + 'px)' : 'translateY(calc(-50% + ' + y + 'px))';
      if (o > 0) o1.w.forEach(function (q, i) { var late = 0.1 * i / (i + 2); q.style.transform = 'translateY(' + (1 - ss(-0.4 + late, -0.1 + late, d)) * 0.7 + 'em)'; });
    });
    var io = 1 - ss(0.2, 0.6, p), a = ease(p / 0.7);
    put($('iss'), io, 'translate(' + (small ? W * 0.08 - a * W * 0.7 : W * 0.13 - a * W * 0.42 + Math.sin(t * 0.21) * 5 + mx * 16) + 'px,' + (small ? H * 0.42 - a * H * 0.3 : H * 0.17 + Math.cos(t * 0.17) * 6 + my * 11 - a * H * 0.5) + 'px) rotate(' + (-8 + a * 26 + Math.sin(t * 0.13) * 0.8) + 'deg) scale(' + (1 + a * 1.1) + ')');
    $('veil').style.opacity = ss(3.55, 4, p) * 0.66;
    $('cue').style.opacity = 1 - ss(0.02, 0.2, p);
    /* the picture that came down opens into the campus */
    var B = S.project(S.ll(HOME[0], HOME[1])) || { x: W / 2, y: H / 2 }, e = ease((p - 3.52) / 0.46), sc = 0.02 + 0.98 * e, dx = (B.x - W / 2) * (1 - e), dy = (B.y - H / 2) * (1 - e) + (small ? 0 : 34);
    var shift = ss(4.32, 4.55, p), out = ss(4.7, 4.96, p);
    if (!small) {
      put($('scr'), ss(3.52, 3.58, p) * (1 - ss(4.86, 4.98, p)), 'translate(-50%,-50%) translate(' + (dx + shift * W * 0.05 + mx * 5 * e) + 'px,' + (dy - out * H * 0.06) + 'px) perspective(1500px) rotateX(' + (1 - e) * 62 + 'deg) scale(' + sc * (1 - out * 0.04) + ')');
      $('u2').style.clipPath = 'inset(0 0 0 ' + (1 - ss(4.04, 4.3, p)) * 100 + '%)';
      $('u1').style.transform = 'translateX(' + ss(4.04, 4.3, p) * 12 + '%)';
      put($('phn'), shift * (1 - ss(4.86, 4.98, p)), 'translate(-50%,-50%) translate(' + (-W * 0.335 + mx * 14) + 'px,' + ((1 - shift) * H * 0.5 + 60 - out * H * 0.1) + 'px)');
    } else {
      put($('phn'), ss(3.52, 3.58, p) * (1 - ss(4.86, 4.98, p)), 'translate(-50%,-50%) translate(' + dx + 'px,' + (dy + 34) + 'px) perspective(1200px) rotateX(' + (1 - e) * 62 + 'deg) scale(' + sc + ')');
    }
    var c = ss(4.66, 4.92, p), crs = $('courses'); crs.style.visibility = c > 0 ? 'visible' : 'hidden'; crs.style.clipPath = c < 1 ? 'inset(' + (1 - c) * 100 + '% 0 0 0)' : 'none';
    if (c > 0) pics.forEach(function (e) { e.style.transform = 'scale(' + (1.12 - 0.12 * ss(4.66, 5, p)) + ')'; });
    /* a list longer than the screen goes up as the scroll goes over it */
    if (c > 0) { $('roll').style.transform = over1 > 1 ? 'translateY(' + (30 - (over1 + 60) * clamp((p - 5) / Math.max(1, N - 1), 0, 1)) + 'px)' : ''; }
    var k = clamp(Math.round(p - 5), 0, N - 1); if (k !== step) { step = k; if (window.LandingCourse) window.LandingCourse(k); }
    var n = clamp(Math.round(p + (p > 4 ? -0.18 : 0)), 0, 5); if (n !== dotsAt) { dotsAt = n;[].forEach.call($('dots').children, function (l, i) { if (i === n) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); }); }
  }
  var dotsAt = -1, NAMES = ['פתיחה', 'בקצב שלך', 'רואים איך זה עובד', 'כמה דקות ביום', 'הקמפוס', 'הקורסים'];
  function yOf(p) { var i = Math.min(Math.floor(p), LEG.length - 1), y = 0; for (var k = 0; k < i; k++) y += LEG[k]; return (y + (p - i) * LEG[i]) * H; }
  function pOf(y) { y /= H; for (var i = 0; i < LEG.length; i++) { if (y <= LEG[i] || i === LEG.length - 1) return i + clamp(y / LEG[i], 0, 1); y -= LEG[i]; } return LEG.length; }
  function go(i, how) { scrollTo({ top: Math.ceil(yOf(i === 4 ? 4.02 : i)), behavior: how || 'smooth' }); }
  NAMES.forEach(function (n, i) { var l = document.createElement('a'); l.href = '#' + (i === 5 ? 'courses' : 'main'); l.setAttribute('aria-label', n); l.title = n; l.addEventListener('click', function (e) { e.preventDefault(); go(i); }); $('dots').appendChild(l); });
  /* the keyboard, and a link to #courses, reach a part that is not on the screen: the page goes to its moment */
  stage.addEventListener('focusin', function (e) { stage.scrollTop = 0; var q = e.target.closest('.part'); if (q && Math.abs(cur - q.getAttribute('data-at')) > 0.4 && cur < 5) go(+q.getAttribute('data-at'), 'instant'); });
  document.querySelector('.skip').addEventListener('click', function (e) { e.preventDefault(); go(5, 'instant'); cur = 5; frame(5, t0); document.querySelector('.crs li a').focus({ preventScroll: true }); });

  function size() { W = stage.clientWidth; H = stage.clientHeight; small = W < 760; S.size(W, H, Math.min(devicePixelRatio || 1, small ? 1.6 : 1.5) * Q); over1 = $('roll').offsetHeight - list.clientHeight; list.classList.toggle('long', over1 > 1); }
  var Q = 1, cur = 0, last = 0, t0 = 0, slow = 0, ready = false, manual = false, over1 = 0, mx = 0, my = 0, tx = 0, ty = 0;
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
  if (location.hash === '#courses') { go(5, 'instant'); cur = 5; }
  var m = W < 760 ? '-m' : '';
  var ok = Promise.all([S.tex(0, 'day', DIR + 'day' + m + '.webp', 1), S.tex(1, 'cloud', DIR + 'cloud.webp', 1), S.tex(2, 'lights', DIR + 'lights' + m + '.webp', 1), S.tex(3, 'water', DIR + 'water.webp', 1),
    S.tex(4, 'lv', DIR + 'levant' + m + '.webp'), S.tex(5, 'lvl', DIR + 'levant-lights.webp'), document.fonts ? document.fonts.load('600 20px Rubik', 'אב') : 0]);
  ok.then(function () {
    ready = true; stage.classList.add('on'); size();
    /* the screens and the photographs are made ready now, so that none of them comes up empty when its moment arrives */
    [].forEach.call(document.querySelectorAll('.scr img,.phn img,.ph img'), function (i) { i.loading = 'eager'; if (i.decode) i.decode().catch(function () { /* it is drawn when it comes */ }); });
  }, function () { over = true; still(); });
  window.LandingTrip = { ok: ok, y: yOf, at: function () { return cur; }, hold: function (p, t) { manual = true; mx = my = 0; size(); frame(p, t || 3); } };
  requestAnimationFrame(loop);
})();
