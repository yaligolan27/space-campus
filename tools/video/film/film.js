/* The film engine of הנדסת חלל (chapters 4 on). A film is one riddle: a real event, the wrong idea it breaks, what really happens, one
   number, and the event again, now understood. The pictures are the course's own: its photographs (with depth), the satellite in three
   dimensions (window.Sat3) and the very simulations the learner touches right after the film, driven here by the narration.

   Every frame is a pure function of time, in a space of 1920 x 1080, so any machine can draw any part of a film.
   A film is a file in films/ that calls FILM({ rows, scenes }); how to write one: README.md in this folder.
   The page gives the renderer (../render_video.js, ../snap.js) window.VIDEO: prepare, init(timeline, scale), draw(t), frame(i). */
(function () {
  'use strict';
  var W = 1920, H = 1080, R = 1, D2R = Math.PI / 180, cv = document.getElementById('cv');
  var MAIN = cv.getContext('2d', { willReadFrequently: true }), LAY = document.createElement('canvas'), LX = LAY.getContext('2d', { willReadFrequently: true });
  var x = MAIN, T = 0, TL = null, DEF = null, SC = [], cur = null, dry = false, F = window.F = {};
  var C = F.C = { w: '#FFFFFF', ink: '#EAF1FF', dim: '#B4C3DE', sun: '#FFC857', ice: '#8FE3FF', mint: '#7FF0CF', coral: '#FF8A73', vio: '#C3B2FF', bg: '#050914' };
  var FONT = 'Heebo';

  /* ---- numbers and time ---- */
  var clamp = F.clamp = function (v, a, b) { a = a == null ? 0 : a; b = b == null ? 1 : b; return v < a ? a : v > b ? b : v; };
  var lerp = F.lerp = function (a, b, u) { return a + (b - a) * u; };
  var ss = F.ss = function (a, b, v) { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
  var eio = F.eio = function (v) { v = clamp(v); return v * v * v * (v * (v * 6 - 15) + 10); };
  var eo = F.eo = function (v) { return 1 - Math.pow(1 - clamp(v), 3); };
  var row = function (id) { var r = TL.rows.find(function (q) { return q.id === id; }); if (!r) throw new Error('no row ' + id); return r; };
  /* a moment: seconds, 'row' (its first word), 'row.cue' (the word after |cue|), 'row.end' (its last word), each with +1.2 or -0.4 after it */
  var at = F.at = function (s) {
    if (typeof s === 'number') return s;
    var m = /^([a-z0-9]+)(?:\.([a-z0-9]+))?\s*([+-]\s*[\d.]+)?$/i.exec(s); if (!m) throw new Error('bad moment ' + s);
    var r = row(m[1]), k = m[3] ? parseFloat(m[3].replace(/\s/g, '')) : 0; if (!m[2]) return r.t + k; if (m[2] === 'end') return r.t + r.d + k;
    if (r.cues[m[2]] == null) throw new Error('no cue ' + s); return r.cues[m[2]] + k;
  };
  Object.defineProperty(F, 't', { get: function () { return T; } });
  /* F.x: the canvas of this moment. While one scene turns into the next each of them is painted on a canvas of its own, so this is a stand-in that
     always speaks to the right one, and a film may keep it once: var X = F.x */
  var pen = new Proxy({}, { get: function (o, k) { var v = x[k], m; if (typeof v !== 'function') return v; m = x === LX ? 'l' : 'm'; k = m + k; return o[k] || (o[k] = v.bind(x)); }, set: function (o, k, v) { x[k] = v; return true; } });
  Object.defineProperty(F, 'x', { get: function () { return pen; } });
  /* 0 to 1 while the time goes from a to b */
  F.go = function (a, b) { a = at(a); return eio((T - a) / (at(b) - a)); };
  F.lin = function (a, b) { a = at(a); return clamp((T - a) / (at(b) - a)); };
  F.after = function (a) { return T >= at(a); };
  /* comes in at a, goes out by b */
  F.io = function (a, b, i, o) { a = at(a); b = b == null ? 1e9 : at(b); return ss(a, a + (i || 0.5), T) * (1 - ss(b - (o || 0.4), b, T)); };
  /* keyed values: [[moment, {..}], ...]; numbers and lists of numbers glide from key to key, other things change at their key.
     A key with ease: 'lin' in its values moves evenly. A key without some value keeps the one before it. */
  function mix(a, b, u) { return Array.isArray(a) ? a.map(function (v, i) { return mix(v, b[i], u); }) : typeof a === 'number' && typeof b === 'number' ? a + (b - a) * u : u >= 1 ? b : a; }
  function keyed(K, t) {
    if (!K.full) { var last = {}; K.full = K.map(function (k) { last = Object.assign({}, last, k[1]); delete last.ease; return [at(k[0]), last, k[1].ease]; }); }
    var Q = K.full, i = 0; while (i < Q.length - 1 && t >= Q[i + 1][0]) i++; if (t <= Q[0][0] || i >= Q.length - 1) return Q[t <= Q[0][0] ? 0 : i][1];
    var u = (t - Q[i][0]) / (Q[i + 1][0] - Q[i][0]), a = Q[i][1], b = Q[i + 1][1], o = {}, n; u = Q[i + 1][2] === 'lin' ? u : eio(u); for (n in b) o[n] = n in a ? mix(a[n], b[n], u) : b[n]; return o;
  }
  F.key = function (K, t) { return keyed(K, t == null ? T : t); };
  F.rnd = function (i, k) { var v = Math.sin(i * 127.1 + (k || 0) * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };

  /* ---- pictures ---- */
  var IMG = {}, LOADING = {}, need = [];
  var ROOT = new URL('../../../', location.href).href, CH = { ch1: '01-orbits', ch2: '02-propulsion', ch3: '03-power', ch4: '04-attitude-control', ch5: '05-thermal', ch6: '06-comms-ground', ch7: '07-observation' };
  /* 'ch4/stars' a photograph of a chapter; 'ground/farm-1km'; 'film/x' a picture of the films (pics/); 'clip:name/12' a frame of footage */
  function url(n) {
    var m = /^(ch\d)\/(.+)$/.exec(n); if (m) return ROOT + 'courses/spaceeng/chapters/' + CH[m[1]] + '/img/' + m[2] + '.webp';
    m = /^ground\/(.+)$/.exec(n); if (m) return ROOT + 'campus/assets/ground/' + m[1] + '.webp';
    m = /^chapters\/(.+)$/.exec(n); if (m) return ROOT + 'campus/assets/chapters/' + m[1] + '.webp';
    m = /^clip:(.+)$/.exec(n); if (m) return 'cache/' + m[1] + '.jpg';
    m = /^film\/(.+)$/.exec(n); if (m) return 'pics/' + m[1]; return ROOT + n;
  }
  function img(n) { if (IMG[n]) return IMG[n]; if (need.indexOf(n) < 0) need.push(n); return null; }
  F.img = img;
  function load(n) {
    if (LOADING[n]) return LOADING[n];
    return (LOADING[n] = new Promise(function (ok, no) { var i = new Image(); i.onload = function () { IMG[n] = i; ok(i); }; i.onerror = function () { if (/-depth$/.test(n)) { IMG[n] = { none: true }; ok(null); } else no(new Error('no picture ' + n + ' at ' + url(n))); }; i.src = url(n); }));
  }
  async function loads() { while (need.length) { var q = need.splice(0); await Promise.all(q.map(load)); } }

  /* a photograph from a camera that moved a little: the same rays as maslul/depth.js, over the depth map that lies beside each photograph */
  var GLP = null;
  function depthGL() {
    if (GLP) return GLP; var c = document.createElement('canvas'); c.width = 1536; c.height = 864; var g = c.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true });
    var V = '#version 300 es\nout vec2 v;void main(){vec2 a=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0.,1.);}';
    var P = '#version 300 es\nprecision highp float;in vec2 v;out vec4 o;uniform sampler2D pic,dep;uniform vec4 crop;uniform vec3 cam;const int N=20;const float F=.4;\n' +
      'void main(){vec2 x=crop.xy+v*crop.zw,s=cam.xy*crop.zw+(x-crop.xy-.5*crop.zw)*cam.z,p=x,q=x;float t=1.,pt=1.,pd=0.,d=0.;bool hit=false;\n' +
      'for(int i=0;i<=N;i++){p=x-s*(t-F);d=textureLod(dep,p,0.).r;if(d>=t){if(d-t<.16||i==0){hit=true;break;}}else{q=p;pt=t;pd=d;}t-=1./float(N);}\n' +
      'if(!hit)p=q;else if(t<.999){float a=pt-pd;p=mix(q,p,clamp(a/max(a+d-t,1e-4),0.,1.));}o=vec4(texture(pic,p).rgb,1.);}';
    var p = g.createProgram(); [[g.VERTEX_SHADER, V], [g.FRAGMENT_SHADER, P]].forEach(function (s) { var q = g.createShader(s[0]); g.shaderSource(q, s[1]); g.compileShader(q); if (!g.getShaderParameter(q, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(q)); g.attachShader(p, q); });
    g.linkProgram(p); g.useProgram(p); g.bindVertexArray(g.createVertexArray()); var u = {}; ['pic', 'dep', 'crop', 'cam'].forEach(function (n) { u[n] = g.getUniformLocation(p, n); }); g.uniform1i(u.pic, 0); g.uniform1i(u.dep, 1);
    return (GLP = { g: g, c: c, u: u, tex: {} });
  }
  function depthTex(name, im, unit, grey) {
    var G = GLP, g = G.g; g.activeTexture(g.TEXTURE0 + unit); if (G.tex[name]) { g.bindTexture(g.TEXTURE_2D, G.tex[name]); return; }
    var t = G.tex[name] = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    if (grey) { g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texImage2D(g.TEXTURE_2D, 0, g.R8, g.RED, g.UNSIGNED_BYTE, im); } else { g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); g.generateMipmap(g.TEXTURE_2D); }
  }
  /* fills the frame with a photograph. o.z: [from, to] how close (1 = it just fills), o.x, o.y: where in it (0 left/top, 1 right/bottom), or
     [from, to]; o.move: [side, up] how far the camera goes along it (shares, 1 is the most), o.a, o.b: the moments between which it moves */
  F.photo = function (name, o) {
    o = o || {}; var im = img(name), map = o.flat || /^clip:|^film\//.test(name) ? null : img(name + '-depth'); if (!im || dry) return;
    var u = clamp((T - at(o.a == null ? cur.a : o.a)) / (at(o.b == null ? cur.b : o.b) - at(o.a == null ? cur.a : o.a))), g2 = function (v, d) { v = v == null ? d : v; return Array.isArray(v) ? lerp(v[0], v[1], u) : v; };
    var z = g2(o.z, [1.02, 1.1]), px = g2(o.x, 0.5), py = g2(o.y, 0.5), mv = o.move || [0.8, 0.25], iw = im.naturalWidth, ih = im.naturalHeight, k = Math.max(W / iw, H / ih) * z, cw = W / k / iw, ch = H / k / ih, cx = (1 - cw) * px, cy = (1 - ch) * py;
    x.save(); x.imageSmoothingQuality = 'high'; x.globalAlpha *= o.al == null ? 1 : o.al;
    if (map && !map.none) {
      depthGL(); var G = GLP, g = G.g; depthTex(name, im, 0); depthTex(name + '-depth', map, 1, true); g.viewport(0, 0, 1536, 864); var e = 0.05, s = 2 * u - 1;
      g.uniform4f(G.u.crop, cx + cw * e / 2, cy + ch * e / 2, cw * (1 - e), ch * (1 - e)); g.uniform3f(G.u.cam, -0.03 * mv[0] * s, -0.03 * mv[1] * s, 0.05 * u); g.drawArrays(g.TRIANGLES, 0, 3); x.drawImage(G.c, 0, 0, W, H);
    } else x.drawImage(im, cx * iw, cy * ih, cw * iw, ch * ih, 0, 0, W, H);
    x.restore(); if (o.dim) F.fill('#040814', o.dim); if (o.shade) F.shade(o.shade, o.deep);
  };
  /* footage: clip 'name' from second s of the cut, at a speed; flip mirrors it; frames come from cache/<name>/00001.jpg on (footage.py) */
  F.clip = function (name, o) {
    o = o || {}; var c = (TL.clips || {})[name]; if (!c) throw new Error('no clip ' + name); var sec = (o.from || 0) + (T - at(o.a == null ? cur.a : o.a)) * (o.speed || 1), f = clamp(sec * 30, 0, c - 1.001), n = Math.floor(f), u = (o.speed || 1) < 0.95 ? f - n : 0;
    [[n, 1], [n + 1, u]].forEach(function (q) { if (q[1] < 0.03) return; var im = img('clip:' + name + '/' + ('0000' + (q[0] + 1)).slice(-5)); if (!im || dry) return; var z = (o.z || 1) * Math.max(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * z, h = im.naturalHeight * z; x.save(); x.imageSmoothingQuality = 'high'; x.globalAlpha *= q[1]; if (o.flip) { x.translate(W, 0); x.scale(-1, 1); } x.translate((W - w) * (o.x == null ? 0.5 : o.x), (H - h) * (o.y == null ? 0.5 : o.y)); x.drawImage(im, 0, 0, w, h);
      /* patch: parts of the picture that do not belong to the scene (a piece of the station in a dark sky), covered softly: [[colour, [x, y], ...], ...] in shares of the picture */
      (o.patch || []).forEach(function (q) { x.fillStyle = x.shadowColor = q[0]; x.shadowBlur = 16 * R; for (var k = 0; k < 2; k++) { x.beginPath(); q.slice(1).forEach(function (p, i) { x[i ? 'lineTo' : 'moveTo'](p[0] * w, p[1] * h); }); x.closePath(); x.fill(); } }); x.restore(); });
    if (o.dim) F.fill('#040814', o.dim); if (o.shade) F.shade(o.shade, o.deep);
  };
  F.fill = function (c, al) { x.save(); x.globalAlpha *= al == null ? 1 : al; x.fillStyle = c; x.fillRect(0, 0, W, H); x.restore(); };
  /* a soft dark side for words: 'r', 'l', 't', 'b', or all of them together 'rb' */
  F.shade = function (side, deep) {
    deep = deep == null ? 0.82 : deep; String(side).split('').forEach(function (s) {
      var g = s === 'b' ? x.createLinearGradient(0, H * 0.4, 0, H) : s === 't' ? x.createLinearGradient(0, H * 0.55, 0, 0) : s === 'r' ? x.createLinearGradient(W * 0.34, 0, W, 0) : x.createLinearGradient(W * 0.66, 0, 0, 0);
      g.addColorStop(0, 'rgba(4,8,20,0)'); g.addColorStop(0.55, 'rgba(4,8,20,' + deep * 0.62 + ')'); g.addColorStop(1, 'rgba(4,8,20,' + deep + ')'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    });
  };
  /* the quiet sky behind a simulation */
  var SKY = null;
  F.space = function (al) {
    x.save(); x.globalAlpha *= al == null ? 1 : al; var g = x.createRadialGradient(W * 0.5, H * 0.36, 60, W * 0.5, H * 0.4, W * 0.72); g.addColorStop(0, '#101c38'); g.addColorStop(0.55, '#0a1226'); g.addColorStop(1, '#04070f'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    if (!SKY) { SKY = []; for (var i = 0; i < 260; i++) SKY.push([F.rnd(i, 1) * W, F.rnd(i, 2) * H, 0.5 + 1.3 * Math.pow(F.rnd(i, 3), 5), F.rnd(i, 4)]); }
    SKY.forEach(function (s) { x.globalAlpha = (al == null ? 1 : al) * (0.16 + 0.4 * s[3]); x.fillStyle = s[3] > 0.7 ? '#ffe9cf' : '#dbe7ff'; x.beginPath(); x.arc((s[0] - T * 2 * (0.3 + s[3]) + 5 * W) % W, s[1], s[2], 0, 7); x.fill(); }); x.restore();
  };

  /* ---- light ---- */
  F.poly = function (pts, col, w, o) { o = o || {}; if (pts.length < 2) return; x.save(); x.globalAlpha *= o.al == null ? 1 : o.al; x.strokeStyle = col; x.lineWidth = w || 4; x.lineCap = o.dash ? 'butt' : 'round'; x.lineJoin = 'round'; if (o.dash) x.setLineDash(o.dash); if (o.glow) { x.shadowColor = col; x.shadowBlur = o.glow * R; } x.beginPath(); var on = false; pts.forEach(function (p) { if (!p) { on = false; return; } if (on) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); on = true; }); if (o.close) x.closePath(); if (o.fill) { x.fillStyle = o.fill; x.fill(); } x.stroke(); x.restore(); };
  F.dot = function (px, py, r, col, o) { o = o || {}; x.save(); x.globalAlpha *= o.al == null ? 1 : o.al; x.fillStyle = col; if (o.glow) { x.shadowColor = col; x.shadowBlur = o.glow * R; } x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); x.restore(); };
  F.arrow = function (a, b, col, w, o) {
    o = o || {}; var l = Math.hypot(b[0] - a[0], b[1] - a[1]); w = w || 6; if (l < 6) return; var u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], h = Math.min(w * 4, l * 0.6), n = [-u[1], u[0]], e = [b[0] - u[0] * h * 0.8, b[1] - u[1] * h * 0.8];
    F.poly([a, e], col, w, o); x.save(); x.globalAlpha *= o.al == null ? 1 : o.al; x.fillStyle = col; if (o.glow) { x.shadowColor = col; x.shadowBlur = o.glow * R; } x.beginPath(); x.moveTo(b[0], b[1]); x.lineTo(b[0] - u[0] * h + n[0] * h * 0.5, b[1] - u[1] * h + n[1] * h * 0.5); x.lineTo(b[0] - u[0] * h - n[0] * h * 0.5, b[1] - u[1] * h - n[1] * h * 0.5); x.closePath(); x.fill(); x.restore();
  };

  /* ---- words ---- */
  /* o: s size, w weight, a 'right' | 'left' | 'center', c colour, al, sh shadow (0 none), ls letter space, ltr */
  F.text = function (s, px, py, o) {
    o = o || {}; var al = o.al == null ? 1 : o.al; if (al <= 0.003) return 0; x.save(); x.globalAlpha *= al; x.font = (o.w || 500) + ' ' + (o.s || 40) + 'px ' + (o.f || FONT) + ', "Noto Sans Hebrew"'; x.direction = o.ltr ? 'ltr' : 'rtl'; x.textAlign = o.a || 'right'; x.textBaseline = o.b || 'alphabetic'; if (o.ls) x.letterSpacing = o.ls + 'px';
    if (o.sh !== 0) { x.shadowColor = 'rgba(2,6,18,' + (o.sh || 0.8) + ')'; x.shadowBlur = (o.s || 40) * 0.4 * R; x.shadowOffsetY = 2 * R; } x.fillStyle = o.c || C.w; x.fillText(s, px, py); var w = x.measureText(s).width; x.restore(); return w;
  };
  F.wide = function (s, size, weight) { x.save(); x.font = (weight || 500) + ' ' + size + 'px ' + FONT + ', "Noto Sans Hebrew"'; var w = x.measureText(s).width; x.restore(); return w; };
  function rise(p) { return (1 - eo(p)) * 22; }
  /* where words stand: 'r' the right side, 'l' the left side, 'c' the middle; y from the top */
  function place(o) { var s = o.side || 'r'; return s === 'c' ? [W / 2, 'center'] : s === 'l' ? [o.px || 130, 'left'] : [o.px || W - 130, 'right']; }
  /* lines of large words that come in at a and leave by b: F.say('a', 'b', ['...', '...'], { side, y, s }) */
  F.say = function (a, b, lines, o) {
    o = o || {}; var p = F.io(a, b, 0.6, 0.4), q = place(o), s = o.s || 84; if (p <= 0) return; if (!Array.isArray(lines)) lines = [lines];
    lines.forEach(function (l, i) { var pi = clamp(p * 1.3 - i * 0.15); F.text(l, q[0], (o.y || 500) + i * s * (o.lead || 1.16) + rise(pi), { s: s, w: o.w || 700, a: q[1], c: (o.cs || [])[i] || o.c, al: eo(pi) }); });
  };
  /* a term: the word, a thin amber line, and one plain sentence under it */
  F.term = function (a, b, name, sub, o) {
    o = o || {}; var p = F.io(a, b, 0.7, 0.4), q = place(o), s = o.s || 96, y = o.y || 470; if (p <= 0) return; F.text(name, q[0], y + rise(p), { s: s, w: 800, a: q[1], al: eo(p) });
    var lw = 130 * eo((p - 0.2) / 0.8); x.save(); x.globalAlpha *= eo(p); x.fillStyle = C.sun; x.fillRect(q[1] === 'right' ? q[0] - lw : q[1] === 'left' ? q[0] : q[0] - lw / 2, y + s * 0.34, lw, 6); x.restore();
    [].concat(sub || []).forEach(function (l, i) { var u = clamp((p - 0.25 - i * 0.1) / 0.65); F.text(l, q[0], y + s * 0.34 + 74 + i * 62 + rise(u), { s: o.ss || 46, w: 400, a: q[1], c: C.ink, al: eo(u) }); });
  };
  /* one large number and what it counts. num may be a function of the time */
  F.num = function (a, b, num, unit, o) {
    o = o || {}; var p = F.io(a, b, 0.6, 0.4), q = place(o), s = o.s || 210, y = o.y || 560; if (p <= 0) return; num = typeof num === 'function' ? num() : num;
    var w = F.text(num, q[0], y + rise(p), { s: s, w: 800, a: q[1], al: eo(p), c: o.c, ls: -2 }); if (unit) [].concat(unit).forEach(function (l, i) { F.text(l, q[0], y + 82 + i * 1.22 * (o.us || 52) + rise(p), { s: o.us || 52, w: 500, a: q[1], c: C.ink, al: eo(clamp((p - 0.2) / 0.7)) }); }); return w;
  };
  /* a calculation, one line after another: [[moment, 'what', '1.45', 'unit'], ...]. The line of this moment is bright, those before it quiet */
  F.sum = function (b, lines, o) {
    o = o || {}; var out = 1 - ss(at(b) - 0.4, at(b), T), X = o.px || W - 130, y = o.y || 330, st = o.step || 128, wide = o.wide || 900, now = -1; lines.forEach(function (l, i) { if (T >= at(l[0])) now = i; });
    lines.forEach(function (l, i) {
      var p = ss(at(l[0]), at(l[0]) + 0.6, T) * out, on = i === now || o.keep, d = on ? 1 : 0.62; if (p <= 0) return; var Y = y + i * st + rise(p);
      F.text(l[1], X, Y, { s: 46, w: 400, a: 'right', c: C.ink, al: p * d }); var u = l[3] ? F.text(l[3], X - wide, Y, { s: 38, w: 400, a: 'left', c: C.dim, al: p * d }) : 0; F.text(l[2], X - wide + u + (l[3] ? 18 : 0), Y, { s: 72, w: 800, a: 'left', al: p * d, c: i === lines.length - 1 && o.last !== false ? C.sun : C.w, ltr: true });
      x.save(); x.globalAlpha *= p * 0.22; x.fillStyle = '#fff'; x.fillRect(X - wide, y + i * st + 32, wide * eo(p), 1.5); x.restore();
    });
  };
  /* a small word on a thing in the picture, with a thin line to it */
  F.tag = function (a, b, s, from, to, o) {
    o = o || {}; var p = F.io(a, b, 0.45, 0.3); if (p <= 0) return; var c = o.c || C.w, z = o.s || 42, w = F.wide(s, z, 600), al = o.a || (to[0] > from[0] ? 'left' : 'right'), hx = al === 'left' ? to[0] - 14 : al === 'right' ? to[0] + 14 : to[0];
    F.poly([from, [lerp(from[0], hx, eo(p)), lerp(from[1], to[1] - z * 0.32, eo(p))]], c, 2.5, { al: p * 0.8 }); F.dot(from[0], from[1], 6, c, { al: p }); F.text(s, to[0], to[1], { s: z, w: 600, a: al, c: c, al: p }); return w;
  };
  /* the title of the film: a small line above it, and the one question */
  F.title = function (a, b, over, lines, o) {
    o = o || {}; var p = F.io(a, b, 0.9, 0.6), q = place(o), s = o.s || 104, y = o.y || 480; if (p <= 0) return; lines = [].concat(lines); if (over) F.text(over, q[0], y - s * 1.1 + rise(p), { s: 42, w: 500, a: q[1], c: C.sun, al: eo(p) });
    lines.forEach(function (l, i) { var u = clamp(p * 1.4 - 0.2 - i * 0.12); F.text(l, q[0], y + i * s * 1.14 + rise(u), { s: s, w: 800, a: q[1], al: eo(u) }); });
  };
  /* the three lines to take: [[moment, 'line', 'second line'], ...], with their numbers; o.plain: no numbers, for things that have no order */
  F.take = function (b, items, o) {
    o = o || {}; var out = 1 - ss(at(b) - 0.5, at(b), T), y = o.y || 300, st = o.step || 210;
    items.forEach(function (l, i) { var p = ss(at(l[0]), at(l[0]) + 0.7, T) * out; if (p <= 0) return; var Y = y + i * st + rise(p); if (!o.plain) F.text(String(i + 1), W - 130, Y + 8, { s: 84, w: 800, a: 'right', c: C.sun, al: p }); l.slice(1).forEach(function (s, k) { F.text(s, W - (o.plain ? 130 : 230), Y + k * 66, { s: k ? 46 : 58, w: k ? 400 : 700, a: 'right', c: k ? C.ink : C.w, al: p }); }); });
  };
  /* the one sentence of a part, alone on the screen and quiet for a moment: the picture behind it goes dark. lines: 1 or 2 */
  F.rule = function (a, b, lines, o) {
    o = o || {}; var p = F.io(a, b, 0.7, 0.5), s = o.s || 92, y = o.y || 500; if (p <= 0) return; lines = [].concat(lines); F.fill('#040814', 0.74 * p); y -= (lines.length - 1) * s * 0.6;
    var y0 = y - s * 2.1, y1 = y + (lines.length - 1) * s * 1.24 + s * 1.6, g = x.createLinearGradient(0, y0, 0, y1); [0, 0.9, 0.9, 0].forEach(function (v, i) { g.addColorStop([0, 0.3, 0.72, 1][i], 'rgba(4,8,20,' + v + ')'); });
    x.save(); x.globalAlpha *= p; x.fillStyle = g; x.fillRect(0, y0, W, y1 - y0); x.restore();      /* right behind the words nothing of the picture is left: a name under a sentence is only a smudge */
    lines.forEach(function (l, i) { var u = clamp(p * 1.4 - i * 0.25); F.text(l, W / 2, y + i * s * 1.24 + rise(u), { s: s, w: 800, a: 'center', c: (o.cs || [])[i], al: eo(u) }); });
    var lw = 170 * eo((p - 0.3) / 0.7); x.save(); x.globalAlpha *= eo(p); x.fillStyle = C.sun; x.fillRect(W / 2 - lw / 2, y + (lines.length - 1) * s * 1.24 + 52, lw, 7); x.restore();
  };
  /* where we are in the film, always in the same corner. DEF.parts: [[moment, 'a small line above', 'the name of this part'], ...]; a part without a name hides it */
  function head(t) {
    var L = DEF.parts, i = -1; if (!L) return; L.forEach(function (p, k) { if (t >= at(p[0])) i = k; }); if (i < 0) return;
    var P = L[i], N = L[i + 1], a = at(P[0]), b = N ? at(N[0]) : TL.duration + 9, al = ss(a, a + 0.6, t) * (1 - ss(b - 0.35, b, t)), old = L[i - 1]; if (!P[2]) return;
    var top = Math.max(al, old && old[2] ? 1 - ss(a, a + 0.6, t) : 0, N && N[2] ? ss(b - 0.35, b, t) : 0), one = Math.max(al, old && old[1] === P[1] && old[2] || N && N[1] === P[1] && N[2] ? top : 0);
    var g = x.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, 'rgba(4,8,20,.78)'); g.addColorStop(0.5, 'rgba(4,8,20,.5)'); g.addColorStop(1, 'rgba(4,8,20,0)'); x.save(); x.globalAlpha *= top; x.fillStyle = g; x.fillRect(0, 0, W, 260); x.restore();
    F.text(P[1], W - 130, 84, { s: 36, w: 500, c: C.sun, al: one }); F.text(P[2], W - 130, 146, { s: 54, w: 700, al: al });
  }
  /* the round window of the campus: everything drawn by fn is seen through it. c: [x, y, r] */
  F.window = function (c, fn, o) {
    o = o || {}; if (c[2] <= 1) return; x.save(); x.beginPath(); x.arc(c[0], c[1], c[2], 0, 7); x.clip(); fn(); x.restore(); x.save(); x.globalAlpha *= o.al == null ? 1 : o.al; x.lineWidth = 5; x.strokeStyle = o.c || 'rgba(255,255,255,.9)'; x.beginPath(); x.arc(c[0], c[1], c[2], 0, 7); x.stroke(); x.restore();
  };
  /* a picture inside a window of its own */
  F.port = function (name, c, o) { o = o || {}; var im = img(name); if (!im || dry) return; F.window(c, function () { var z = 2 * c[2] / Math.min(im.naturalWidth, im.naturalHeight) * (o.z || 1.04), w = im.naturalWidth * z, h = im.naturalHeight * z; x.imageSmoothingQuality = 'high'; x.drawImage(im, c[0] - c[2] - (w - 2 * c[2]) * (o.x == null ? 0.5 : o.x), c[1] - c[2] - (h - 2 * c[2]) * (o.y == null ? 0.5 : o.y), w, h); }, o); };

  /* the parts of a film as a row of round windows, the first one on the right. on[i]: how far each is open, 0 to 1; a closed one shows its number.
     draw(i, x, y, r, shift) paints inside, shift is the middle of the window for the camera of F.sat. o: { wait: how clearly the closed ones show,
     names: [[line, line], ...], lit: the one that is spoken of now, y: the middle of the row } */
  F.windows = function (on, o, draw) {
    var n = on.length, step = [0, 0, 640, 540, 420, 350, 306][n], r = [0, 0, 200, 190, 156, 134, 116][n], s = [0, 0, 52, 52, 48, 40, 35][n], y = o.y || 460, wait = o.wait == null ? 1 : o.wait;
    on.forEach(function (p, i) {
      var px = W / 2 + step * ((n - 1) / 2 - i), e = eo(p); if (i) F.arrow([px + step / 2 + step / 13, y], [px + step / 2 - step / 13, y], 'rgba(255,255,255,.5)', 5, { al: wait });
      if (p < 1) { x.save(); x.globalAlpha *= wait * (1 - p); x.beginPath(); x.arc(px, y, r * 0.92, 0, 7); x.fillStyle = 'rgba(255,255,255,.05)'; x.fill(); x.lineWidth = 4; x.strokeStyle = 'rgba(255,255,255,.6)'; x.stroke(); x.restore(); F.text(String(i + 1), px, y + r * 0.27, { s: r * 0.77, w: 700, a: 'center', c: C.dim, al: wait * (1 - p) }); }
      if (p <= 0) return; x.save(); x.globalAlpha *= p;
      F.window([px, y, r * (0.92 + 0.08 * e)], function () { x.fillStyle = '#0a1430'; x.fillRect(px - r, y - r, 2 * r, 2 * r); draw(i, px, y, r, [(px - W / 2) / W, (y - H / 2) / H]); }, { c: o.lit === i ? C.sun : 'rgba(255,255,255,.85)' }); x.restore();
      ((o.names || [])[i] || []).forEach(function (l, j) { F.text(l, px, y + r + s * 1.65 + j * s * 1.25, { s: s, w: 700, a: 'center', al: p }); });
    });
  };

  /* ---- the satellite in three dimensions ---- */
  /* Draws a scene in a space of 768 x 432 (words of the course kit keep their size on a phone). fn(ctx, w, h) */
  F.scene3 = function (fn) { x.save(); x.scale(2.5, 2.5); fn(x, 768, 432); x.restore(); };
  /* o: { cam: {yaw, pitch, dist, fov, at, shift}, sat: options of Sat3.sat, q: its turn, items: more parts, under: [lon, lat, az, km] the Earth below,
     sun, shine, amb, stars, clouds, over: function (ctx, cam) }. Numbers of cam may come from F.key */
  F.sat = function (o) {
    var S = window.Sat3; F.scene3(function (c, w, h) {
      var cam = S.orbitCam(Object.assign({ x: 0, y: 0, w: w, h: h, yaw: 60, pitch: 30, dist: 7, fov: 32, at: [0, 0, 0] }, o.cam || {})), it = o.sat === null ? [] : S.sat(o.sat || {}); if (o.map) it = o.map(it); if (o.q) it = S.move(it, o.p || [0, 0, 0], o.q);
      if (o.stars !== 0) S.stars(c, cam, { a: o.stars || 0.8, q: o.sky }); if (o.sunDisc) S.sun(c, cam, o.sunDisc, o.sunR || 14); if (o.before) o.before(c, cam);
      if (o.under) { var U = o.under, e = S.earthUnder(U[0], U[1], U[2], U[3]); S.draw(c, { cam: cam, items: [e], sun: o.sun, shadow: 0, clouds: o.clouds || 0, night: o.night }); }
      S.draw(c, { cam: cam, items: it.concat(o.items || []), sun: o.sun || [0.35, 0.55, -0.75], shine: o.shine == null ? 0.5 : o.shine, amb: o.amb == null ? 0.2 : o.amb, shadow: o.shadow });
      if (o.over) o.over(c, cam);
      /* marks: { name: [x, y, z] } in the space of the scene; where they fell on the screen is in F.spot.name (null: behind the camera) */
      Object.keys(o.marks || {}).forEach(function (k) { var p = cam.at(o.marks[k]); F.spot[k] = p ? [p[0] * 2.5, p[1] * 2.5] : null; });
    });
  };
  F.spot = {};

  /* ---- the simulations of the chapters, driven by the film ---- */
  var DEFS = {}, colors = {}, INS = {}, LEFT = 0;      /* LEFT: photographs and bodies that were asked for and did not come yet */
  /* What a simulation asks of the engine is answered by the engine of the site itself (film.html loads it), such as Campus.number(). Here stands only what a film does in its own way */
  window.Campus = Object.assign({}, window.Campus, { sim: function (id, fn) { DEFS[id] = fn; }, gloss: function (id, fn) { DEFS[id] = fn; }, photos: function () { }, earth: function () { }, earthMap: function () { }, scene: function () { return false; }, free: function () { return false; }, flat: function () { return false; },
    picture: function (u, fn) { var im = new Image(); im.onload = function () { fn(im); }; im.src = u; },      /* the engine's own loads a picture in the background: a film waits for it (prepare) */
    insist: function (ask) { ask(none); },      /* the files stand beside the page, so nothing has to be asked for twice */
    bytes: function (u, fn) { var q = new XMLHttpRequest(); LEFT++; q.open('GET', u); q.responseType = 'arraybuffer'; q.onload = function () { LEFT--; fn(q.response); }; q.send(); } });
  function none() { }
  function mount(id, w, h, den) {
    if (!DEFS[id]) throw new Error('no simulation ' + id);
    var c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), I = { loops: [], states: [], press: {}, draw: none, rot: { yaw: 0, pitch: 0, touched: false }, c: c, dirty: true, said: '' }, info = { el: c, ctx: g, w: w, h: h };
    c.width = Math.round(w * den); c.height = Math.round(h * den); g.setTransform(den, 0, 0, den, 0, 0); Object.defineProperty(c, 'clientWidth', { value: w }); Object.defineProperty(c, 'clientHeight', { value: h });
    var api = I.api = {
      host: document.createElement('div'), colors: colors, fonts: { label: '600 14px "Noto Sans Hebrew"', num: '500 18px "Handjet"', sym: 'italic 600 19px "STIX Two Text"' }, rec: { sliders: [], home: [], loops: I.loops },
      canvas: function () { return info; }, onDraw: function (fn) { I.draw = fn; fn(); }, redraw: function () { I.dirty = true; },
      slider: function (o) { var v = o.value, whole = o.step >= 1 && (o.max - o.min) / o.step <= 12; return { get value() { return v; }, set: function (q) { q = clamp(+q, o.min, o.max); if (whole) q = o.min + Math.round((q - o.min) / o.step) * o.step; v = q; if (o.onInput) o.onInput(v); I.dirty = true; }, roll: function (q) { v = clamp(+q, o.min, o.max); }, el: document.createElement('input') }; },
      choice: function (o) { var v = o.value; return { get value() { return v; }, set: function (q) { v = q; if (o.onChange) o.onChange(v); I.dirty = true; } }; },
      toggle: function (o) { var v = !!o.value; return { get value() { return v; }, set: function (q) { v = !!q; if (o.onChange) o.onChange(v); I.dirty = true; } }; },
      button: function (label, fn) { I.press[label] = fn; return document.createElement('button'); }, readout: function () { return { set: function (s) { I.said = s; } }; }, note: none, loop: function (fn) { I.loops.push(fn); },
      drag: none, scrub: none, grab: function () { return { paint: none, held: null, used: true, hover: null }; }, orbit: function () { return I.rot; }, onState: function (fn) { I.states.push(fn); }, keeps: none,
      nearest: function (fn, lo) { return lo; },
      project: function (p, v) { var cy = Math.cos(v.yaw), sy = Math.sin(v.yaw), cp = Math.cos(v.pitch), sp = Math.sin(v.pitch), X = p[0] * cy - p[1] * sy, Y = p[0] * sy + p[1] * cy, z = p[2]; return { x: v.cx + v.scale * X, y: v.cy - v.scale * (Y * sp + z * cp), d: Y * cp - z * sp }; }
    };
    api.setState = function (s) { if (s.press) { if (!I.press[s.press]) throw new Error('no button ' + s.press + ' in ' + id); I.press[s.press](); } I.states.forEach(function (f) { f(s); }); I.dirty = true; };
    api.glide = api.setState; DEFS[id](api.host, api); return I;
  }
  /* F.sim(id, { st: keys of the state, rot: keys {yaw, pitch}, w, h: the size it thinks it has, box: [x, y, w, h] where it goes in the frame, crop: [x, y, w, h] the part of it to show, in its own size, fade: [left, right, top, bottom] how many pixels of the box melt into what stands behind it, a: the moment it starts })
     A key's state is given to the simulation as a link in the text would give it; numbers glide. A state that does not change is given once. */
  F.sim = function (id, o) {
    o = o || {}; var w = o.w || 576, h = o.h || 324, box = o.box || [150, 14, 1620, 911], a = at(o.a == null ? cur.a : o.a), k = cur.n + ':' + id + (o.k || ''), I = INS[k], den = box[2] / (o.crop ? o.crop[2] : w) * R, now = Math.round(T * 30), n, was; if (T < a) a = T;
    function give(t) { if (o.st) { var s = Array.isArray(o.st) ? keyed(o.st, t) : typeof o.st === 'function' ? o.st(t) : o.st, j = JSON.stringify(s); if (j !== I.last) { I.last = j; I.api.setState(s); } } if (o.rot) Object.assign(I.rot, keyed(o.rot, t)); }
    if (!I || now < I.n || now > I.n + 40) { was = window.Sat3.draw; window.Sat3.draw = none; I = INS[k] = mount(id, w, h, den); window.Sat3.draw = was; I.c.kept = null; I.n = Math.round(a * 30); give(a); if (dry) { I.draw(); return I; } }
    if (dry) return I;
    /* everything between the last frame and this one happens here too, without the expensive picture, so a film cut into parts has no seams. What a drawing keeps
       of such a picture (L.keep in 00-tools.js) would stay without its bodies, so it is thrown away */
    for (n = I.n + 1; n <= now; n++) { give(n / 30); I.loops.forEach(function (f) { f(1 / 30, n / 30); }); if (n < now && I.dirty && I.loops.length) { was = window.Sat3.draw; window.Sat3.draw = none; I.draw(); window.Sat3.draw = was; I.c.kept = null; I.dirty = false; } }
    I.n = now; I.draw(); I.dirty = false; x.save(); x.globalAlpha *= o.al == null ? 1 : o.al; x.imageSmoothingQuality = 'high';
    if (o.fade) soft(I.c, o.crop.map(function (v) { return v * den; }), box, o.fade); else if (o.crop) x.drawImage(I.c, o.crop[0] * den, o.crop[1] * den, o.crop[2] * den, o.crop[3] * den, box[0], box[1], box[2], box[3]); else x.drawImage(I.c, box[0], box[1], box[2], h * den / R); x.restore(); return I;
  };

  /* a part of a picture whose edges melt into the background */
  function soft(c, from, box, f) {
    var q = soft.c || (soft.c = document.createElement('canvas')), y = q.getContext('2d'), w = Math.ceil(box[2] * R), h = Math.ceil(box[3] * R); if (q.width !== w || q.height !== h) { q.width = w; q.height = h; }
    y.globalCompositeOperation = 'source-over'; y.clearRect(0, 0, w, h); y.imageSmoothingQuality = 'high'; y.drawImage(c, from[0], from[1], from[2], from[3], 0, 0, w, h); y.globalCompositeOperation = 'destination-out';
    f.forEach(function (d, i) {
      if (!d) return; var up = i > 1, far = i % 2, n = up ? h : w, a = far ? n : 0, b = far ? n - d * R : d * R, g = up ? y.createLinearGradient(0, a, 0, b) : y.createLinearGradient(a, 0, b, 0);
      g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); y.fillStyle = g; if (up) y.fillRect(0, Math.min(a, b), w, d * R); else y.fillRect(Math.min(a, b), 0, d * R, h);
    }); x.drawImage(q, box[0], box[1], box[2], box[3]);
  }

  /* ---- the captions: Hebrew. One line, large, below y = 975, where scenes put nothing (films before 24.12.2026 have two smaller lines) ---- */
  function captions(t) {
    var c = (TL.caps || []).find(function (q) { return t >= q[0] && t < q[1]; }), al, lines, one, top, g; if (!c) return; al = Math.min(1, (t - c[0]) / 0.12, (c[1] - t) / 0.12); lines = c[2]; one = lines.length < 2; top = one ? 170 : 250;
    g = x.createLinearGradient(0, H - top, 0, H); g.addColorStop(0, 'rgba(3,6,15,0)'); g.addColorStop(0.5, 'rgba(3,6,15,.62)'); g.addColorStop(1, 'rgba(3,6,15,.86)'); x.save(); x.globalAlpha = 1; x.fillStyle = g; x.fillRect(0, H - top, W, top); x.restore();
    lines.forEach(function (l, i) { F.text(l, W / 2, H - (one ? 40 : 46) - (lines.length - 1 - i) * 62, { s: one ? 52 : 48, w: 500, a: 'center', al: al, sh: 0.95 }); });
  }

  /* ---- the film ---- */
  function vignette(c) { var g = c.createRadialGradient(W / 2, H / 2, H * 0.62, W / 2, H / 2, H * 1.15); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,2,10,.5)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  function paint(s, c) { x = c; cur = s; c.save(); c.setTransform(R, 0, 0, R, 0, 0); c.globalAlpha = 1; c.fillStyle = C.bg; c.fillRect(0, 0, W, H); s.draw(T); vignette(c); c.restore(); }
  function draw(t, o) {
    T = t; o = o || {}; var act = SC.filter(function (s) { return t >= s.a && t < s.b + s.out; }), s = act[act.length - 1] || SC[SC.length - 1], p = act.length > 1 ? act[act.length - 2] : null, u = s.fi ? clamp((t - s.a) / s.fi) : 1; MAIN.setTransform(R, 0, 0, R, 0, 0);
    if (p && u < 1) {
      paint(p, MAIN); paint(s, LX); x = MAIN; MAIN.save(); MAIN.setTransform(R, 0, 0, R, 0, 0);
      if (s.open) { var c = s.open, far = Math.hypot(Math.max(c[0], W - c[0]), Math.max(c[1], H - c[1])) + 10, r = (c[2] || 0) + (far - (c[2] || 0)) * eio(u); MAIN.beginPath(); MAIN.arc(c[0], c[1], r, 0, 7); MAIN.save(); MAIN.clip(); MAIN.drawImage(LAY, 0, 0, W, H); MAIN.restore(); MAIN.lineWidth = 6; MAIN.strokeStyle = 'rgba(255,255,255,' + 0.9 * (1 - eio(u)) + ')'; MAIN.stroke(); }
      else { MAIN.globalAlpha = eio(u); MAIN.drawImage(LAY, 0, 0, W, H); } MAIN.restore();
    } else { paint(s, MAIN); if (!p && u < 1) { x = MAIN; MAIN.save(); MAIN.setTransform(R, 0, 0, R, 0, 0); F.fill('#02040b', 1 - eio(u)); MAIN.restore(); } }
    x = MAIN; MAIN.save(); MAIN.setTransform(R, 0, 0, R, 0, 0); head(t); if (o.captions !== false) captions(t); var e = TL.duration - 0.9; if (t > e && !o.still) F.fill('#02040b', clamp((t - e) / 0.8)); MAIN.restore();
  }
  window.FILM = function (d) { DEF = d; };
  window.G3 = true;      /* tells render_video.js that these are pictures: JPEG frames */
  window.VIDEO = {
    prepare: async function () {
      var cs = getComputedStyle(document.documentElement); ['bg', 'bg2', 'panel', 'line', 'text', 'muted', 'a', 'b', 'c', 'd', 'e', 'you', 'ok', 'bad', 'accent'].forEach(function (n) { colors[n] = cs.getPropertyValue('--' + n).trim(); });
      var jobs = []; ['400', '500', '600', '700', '800'].forEach(function (w) { jobs.push(document.fonts.load(w + ' 40px Heebo', 'אבA1')); }); ['600 14px "Noto Sans Hebrew"', '500 18px "Handjet"', 'italic 600 19px "STIX Two Text"', '400 40px "STIX Two Math"'].forEach(function (f) { jobs.push(document.fonts.load(f, 'אA1√')); }); await Promise.all(jobs);
      var S = window.Sat3; S.hasGL(); S.photos(ROOT + 'campus/assets/entry/globe/'); await new Promise(function (ok) { if (S.ready) ok(); else S.onPhotos(ok); }); var ready = S.shot;      /* the ground: wait for each photograph once it is asked for */
      S.shot = function (n, fn) { var im = ready(n, fn); if (!im && !S.shot['w' + n]) { S.shot['w' + n] = 1; LEFT++; ready(n, function () { LEFT--; }); } return im; }; window.VIDEO.ground = async function () { while (LEFT > 0) await new Promise(function (r) { setTimeout(r, 20); }); };
    },
    init: async function (tl, k) {
      TL = tl; R = k / 1.5; cv.width = LAY.width = Math.round(W * R); cv.height = LAY.height = Math.round(H * R); if (!DEF) throw new Error('the film did not register itself');
      SC = DEF.scenes(F).map(function (s, n) { return Object.assign({ n: n, fi: 0.6, out: 0 }, s, { a: n ? at(s.a) : 0 }); }); SC.sort(function (p, q) { return p.a - q.a; }); SC.forEach(function (s, i) { s.b = i < SC.length - 1 ? SC[i + 1].a : tl.duration; if (i < SC.length - 1) s.out = SC[i + 1].fi || 0; });
      /* a first walk through the film without drawing, to find every picture it needs */
      dry = true; var real = window.Sat3.draw; window.Sat3.draw = none; for (var j = 0; j < 2; j++) { SC.forEach(function (s) { [0.01, 0.25, 0.5, 0.75, 0.99].forEach(function (u) { T = lerp(s.a, s.b, u); need = need.filter(function (n) { return !/^clip:/.test(n); }); paint(s, LX); }); }); need = need.filter(function (n) { return !/^clip:/.test(n); }); await loads(); await window.VIDEO.ground(); }
      window.Sat3.draw = real; dry = false; INS = {}; return { frames: Math.round(tl.duration * 30), w: cv.width, h: cv.height };
    },
    draw: draw,
    frame: async function (i, type, q) {
      var t = i / 30; draw(t); if (need.length) { await loads(); INS = {}; draw(t); } var old = Object.keys(IMG).filter(function (n) { return /^clip:/.test(n); }); if (old.length > 10) old.slice(0, old.length - 4).forEach(function (n) { delete IMG[n]; delete LOADING[n]; }); return cv.toDataURL(type || 'image/jpeg', q || 0.94);
    },
    scenes: function () { return SC.map(function (s) { return [s.a, s.b]; }); }
  };
})();
