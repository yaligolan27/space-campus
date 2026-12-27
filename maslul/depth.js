/* ============================================================
   The depth of the photographs (window.CampusDepth).

   A photograph that fills the screen is flat until the camera moves inside it. Beside each one stands a small grey picture that
   says how far every dot of it is (tools/photo_depth.py), and here the photograph is drawn from a camera that moved a little:
   near things pass in front of far ones, and what was behind them is uncovered.

   When it moves: the camera comes a little closer as the photograph arrives; on a computer it follows the mouse; and it goes
   along with what the hand scrolls, a topic or the wheel of the chapters. Nothing moves by itself, and nothing is drawn while
   nothing moves.

   It lies on top of the photograph, which stays in the page. So whatever happens, the photograph is there: a browser without
   WebGL 2, a machine that draws too slowly (it is asked once, before anything is shown), a graphics driver that stopped, less
   motion asked for, a photograph that has no map.

   CampusDepth.show(host, img)   img (a photograph that has arrived) fills host: #bg in app.js, .les-bg in lesson.js
   CampusDepth.move(host, img)   the photograph itself went on to another layer (a topic was left), and its depth goes along, as it stands
   CampusDepth.hide()            there is no photograph now; leave(host): only if it is the one of this layer
   CampusDepth.state(to)         for the tests: {on, go: another frame is on its way, frames, x, y, z, o}; to: the camera stands there at once
   ============================================================ */
(function () {
  'use strict';
  var W = window, D = document, R = D.documentElement;
  var SIDE = 0.026, IN = 0.045, ROOM = 0.05;      /* how far the camera goes to the side and in, and the edge of the photograph that is kept for it: shares of what is seen */
  var gl = null, cv = null, u = {}, tex = [], dead = false, falls = 0, asked = false, force = false;
  var on = null;                                   /* {host, img, w, h: the size of the photograph} that is drawn now */
  var turn = 0, raf = 0, was = 0, frames = 0, late = 0, come = false, crop = [0, 0, 1, 1], lod = 0, MOST = 2.4e6;      /* MOST: no more dots than the photographs have */
  var S = { x: 0, y: 0, z: 0, o: 0 }, V = { x: 0, y: 0, z: 0, o: 0 }, T = { x: 0, y: 0, z: 0, o: 0 }, HOW = { x: 7, y: 7, z: 2.7, o: 2.7 };      /* where the camera is, how fast it goes, where to, and how soon */
  var mouse = { x: 0, y: 0 }, roll = 0, roller = null, less = W.matchMedia ? W.matchMedia('(prefers-reduced-motion: reduce)') : { matches: true };
  try { force = sessionStorage.getItem('campus:depth') === 'force'; } catch (e) { /* no storage */ }      /* the tests: also on a machine that draws without a graphics card */

  var VERT = '#version 300 es\nout vec2 v;void main(){vec2 a=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0.,1.);}';
  /* A ray goes from the eye into the photograph, from near to far, and stops at the first thing that stands in its way. One that
     passes behind the edge of something, where the photograph knows nothing, takes the last of the background it saw. */
  var FRAG = '#version 300 es\nprecision highp float;in vec2 v;out vec4 o;uniform sampler2D pic,dep;uniform vec4 crop;uniform vec3 cam;uniform float lod;const int N=24;const float F=.4;\n' +
    'void main(){vec2 x=crop.xy+v*crop.zw,s=cam.xy*crop.zw+(x-crop.xy-.5*crop.zw)*cam.z,p=x,q=x;float t=1.,pt=1.,pd=0.,d=0.;bool hit=false;\n' +
    'for(int i=0;i<=N;i++){p=x-s*(t-F);d=textureLod(dep,p,0.).r;if(d>=t){if(d-t<.16||i==0){hit=true;break;}}else{q=p;pt=t;pd=d;}t-=1./float(N);}\n' +
    'if(!hit)p=q;else if(t<.999){float a=pt-pd;p=mix(q,p,clamp(a/max(a+d-t,1e-4),0.,1.));}o=vec4(textureLod(pic,p,lod).rgb,1.);}';

  function start() {
    var made = [], ok = true, p, soft;
    cv = D.createElement('canvas'); cv.className = 'depth';
    gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: !force });
    if (!gl) return false;
    soft = gl.getExtension('WEBGL_debug_renderer_info');
    if (soft && !force && /swiftshader|llvmpipe|softpipe|software|basic render/i.test(gl.getParameter(soft.UNMASKED_RENDERER_WEBGL))) return false;
    p = gl.createProgram();
    [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(function (x) { var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); gl.attachShader(p, s); made.push(s); });
    gl.linkProgram(p); ok = gl.getProgramParameter(p, gl.LINK_STATUS); made.forEach(function (s) { gl.deleteShader(s); });
    if (!ok) return false;
    gl.useProgram(p); gl.bindVertexArray(gl.createVertexArray());
    ['pic', 'dep', 'crop', 'cam', 'lod'].forEach(function (n) { u[n] = gl.getUniformLocation(p, n); });
    tex = [0, 1].map(function (i) {
      var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, i ? gl.LINEAR : gl.LINEAR_MIPMAP_LINEAR); gl.uniform1i(i ? u.dep : u.pic, i); return t;
    });
    cv.addEventListener('webglcontextlost', fell);
    if (W.ResizeObserver) new ResizeObserver(function () { if (on && fit()) draw(); }).observe(cv);
    return true;
  }
  function stop() { dead = true; hide(); }
  function fell(e) { if (e.target !== cv) return; gl = null; hide(); if (++falls > 3) dead = true; }      /* the graphics card let go of everything (a computer that slept): the next photograph has its depth again. One that does so time after time is left alone */

  /* the same frame as object-fit: cover gives the photograph itself, in as many dots as the screen has, and never more than the photograph */
  function fit() {
    var w = cv.clientWidth, h = cv.clientHeight, k, d, at; if (!w || !h) return false;
    k = Math.max(w / on.w, h / on.h); at = getComputedStyle(on.img).objectPosition.split(' ').map(function (x) { return /%$/.test(x) ? parseFloat(x) / 100 : 0.5; });
    crop = [0, 0, w / k / on.w, h / k / on.h]; crop[0] = (1 - crop[2]) * at[0]; crop[1] = (1 - crop[3]) * at[1];
    d = Math.min(W.devicePixelRatio || 1, 1 / k); if (d < 1) d = Math.min(1, W.devicePixelRatio || 1);
    d *= Math.min(1, Math.sqrt(MOST / (w * h * d * d))); w = Math.round(w * d); h = Math.round(h * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    lod = Math.max(0, Math.log2(crop[2] * on.w / w) - 0.25);
    return true;
  }
  function draw() {
    var e = ROOM * S.o; frames++;
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform4f(u.crop, crop[0] + crop[2] * e / 2, crop[1] + crop[3] * e / 2, crop[2] * (1 - e), crop[3] * (1 - e));
    gl.uniform3f(u.cam, -SIDE * S.x * S.o, -SIDE * S.y * S.o, IN * S.z); gl.uniform1f(u.lod, lod);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function quick() {                               /* the time of one frame, and not of the first one, which also wakes the graphics card up */
    var one = new Uint8Array(4), best = 1e3, i, t;
    for (i = 0; i < 4 && (i < 2 || best > 14); i++) { t = performance.now(); draw(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one); if (i) best = Math.min(best, performance.now() - t); }
    return best < 22;
  }

  function tick(t) {
    var dt = Math.min(0.05, Math.max(0.001, (t - was) / 1000)), rest = true;
    raf = 0; if (!on) return; if (!on.host.isConnected) { hide(); return; }
    late = t - was > 45 ? late + 1 : Math.max(0, late - 1); was = t; if (late > 24 && !force) { stop(); return; }      /* a machine that cannot keep up after all */
    Object.keys(S).forEach(function (k) {          /* a spring that does not swing: it can be sent elsewhere at any moment and goes on from where it is */
      var w = HOW[k], a = S[k] - T[k], b = V[k] + w * a, e = Math.exp(-w * dt); S[k] = T[k] + (a + b * dt) * e; V[k] = (b - w * (a + b * dt)) * e;
      if (Math.abs(S[k] - T[k]) > 0.005 || Math.abs(V[k]) > 0.01) rest = false; else { S[k] = T[k]; V[k] = 0; }
    });
    draw(); if (!rest) raf = requestAnimationFrame(tick);
  }
  function aim() {
    if (!on) return; if (roller && !roller.isConnected) { roller = null; roll = 0; }
    T.x = Math.max(-1, Math.min(1, mouse.x + 0.7 * Math.sin(roll * 0.8))); T.y = Math.max(-1, Math.min(1, mouse.y + 0.7 * Math.sin(roll * 0.5)));
    T.z = come ? 1 : 0; T.o = come || T.x || T.y ? 1 : 0;
    if (raf || getComputedStyle(on.host).opacity === '0') return;      /* behind a simulation nobody sees it */
    was = performance.now(); raf = requestAnimationFrame(tick);
  }
  D.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return; mouse.x = 2 * e.clientX / W.innerWidth - 1; mouse.y = 2 * e.clientY / W.innerHeight - 1; aim();
  }, { passive: true });
  R.addEventListener('mouseleave', function () { mouse.x = mouse.y = 0; aim(); });
  D.addEventListener('scroll', function (e) {
    var t = e.target; if (!on) return;
    if (t === D) { roller = null; roll = W.scrollY / W.innerHeight; } else if (t.matches('.les-roll,.chs')) { roller = t; roll = (t.scrollTop + Math.abs(t.scrollLeft)) / (t.matches('.chs') ? 260 : t.clientHeight); } else return;
    aim();
  }, { capture: true, passive: true });

  function hide() { turn++; on = null; if (raf) cancelAnimationFrame(raf); raf = 0; if (cv && cv.parentNode) cv.remove(); if (cv) cv.classList.remove('on'); }
  function show(host, img) {
    var src = /^(.+)\.webp\?(?:.*&)?d=(\w+)/.exec(img.getAttribute('src') || ''), mine, map;
    hide(); mine = turn;
    if (dead || less.matches || !src || !W.createImageBitmap || !W.fetch || !img.naturalWidth || (navigator.connection || {}).saveData) return;
    map = new Image(); map.src = src[1] + '-depth.webp?v=' + src[2];
    /* the photograph is read once more from the browser's own copy, as a file: so it is decoded beside the page. From the picture on the screen the page itself would decode it, and a weak phone stops for a moment */
    Promise.all([fetch(img.currentSrc || img.src, { cache: 'force-cache' }).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (f) { return createImageBitmap(f); }).catch(function () { return createImageBitmap(img); }), map.decode()]).then(function (got) {
      var b = got[0];
      if (mine !== turn || !img.isConnected || less.matches || dead) { b.close(); return; }
      if (!gl && !start()) { dead = true; b.close(); return; }
      on = { host: host, img: img, w: b.width, h: b.height };
      gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, b); gl.generateMipmap(gl.TEXTURE_2D); b.close();
      gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, map);
      Object.keys(S).forEach(function (k) { S[k] = V[k] = 0; }); late = 0;
      img.after(cv); if (!fit()) { hide(); return; }
      draw(); if (!asked) { asked = true; if (!force && !quick()) { stop(); return; } }
      requestAnimationFrame(function () {            /* it begins exactly as the photograph under it, so its coming is not seen, and only then the camera moves */
        if (mine !== turn) return; cv.classList.add('on'); come = !/\bfx-(key|had)\b/.test(R.className);
        setTimeout(function () { if (mine === turn) aim(); }, 260);
      });
    }).catch(function () { /* the photograph stays as it is */ });
  }
  function leave(host) { if (on && on.host === host) hide(); }
  function move(host, img) {
    if (!on || on.img !== img) { show(host, img); return; }
    on.host = host; img.after(cv); if (fit()) draw();
  }
  if (less.addEventListener) less.addEventListener('change', function () { if (less.matches) hide(); });
  function state(to) {
    if (to && on) { if (raf) cancelAnimationFrame(raf); raf = 0; Object.keys(to).forEach(function (k) { S[k] = T[k] = to[k]; V[k] = 0; }); draw(); }
    return { on: !!on, go: !!raf, frames: frames, x: S.x, y: S.y, z: S.z, o: S.o };
  }
  W.CampusDepth = { show: show, move: move, hide: hide, leave: leave, state: state };
})();
