/* Course videos from chapter 6 on: the three-dimensional layer (Earth, satellite, sky), loaded after core.js and hq.js.
   Everything is a pure function of the options passed in, so a frame can be drawn in any order.
   Pictures: NASA Blue Marble (July 2004, with bathymetry), NASA Black Marble 2016 (city lights), clouds of 22 September 2024 from
   VIIRS on NOAA-20 (NASA GIBS) and NASA's Deep Star Maps 2020: all NASA material, free to use with credit. See assets/README.md.

   Axes. World: x, y, z with y towards the north pole (three.js). A place: G3.ll(lat, lon) on the unit sphere, east positive;
   the Earth turns eastward by o.spin (radians). Inertial (X, Y, Z = north) -> world: G3.eci(x, y, z).
   Satellite body frame, as in the chapter simulations: +X forward (flight), +Y across to the right, +Z the camera (nadir).

   G3.earth({cam, look, up, fov, sun, spin, clouds, sky, skyKey, earth}) draws the Earth and the sky over the whole frame and returns a
     projector P(v) -> {x, y, d, hid} in the 1280x720 design space (hid: behind the Earth).
   G3.sat({cam, look, up, fov, sun, q, xray, wheel, wing, lit, off}) draws the satellite over what is already on the frame and
     returns B(v): a point of the body frame -> {x, y, d}. q is a rotation from G3.att(roll, pitch, yaw) (degrees) or a quaternion. */
'use strict';
const G3 = (() => {
  let R = null, RE3 = null, envTex = null, loaded = false;
  const TX = {}, V = (a) => new THREE.Vector3(a[0], a[1], a[2]);
  const ASSET = 'assets/';

  /* ---------------------------------------------------------------- setup */
  async function load() {
    if (loaded) return; loaded = true;
    const L = new THREE.TextureLoader();
    const get = async (k, f, o) => { const t = await L.loadAsync(ASSET + f); t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; Object.assign(t, o || {}); TX[k] = t; };
    await Promise.all([get('day', 'earth-day.jpg'), get('lights', 'earth-lights.jpg'), get('clouds', 'earth-clouds.jpg'), get('stars', 'stars.jpg')]);
  }
  function init() {
    if (!R) {
      R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
      R.toneMapping = THREE.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
      RE3 = new THREE.WebGLRenderer({ antialias: false, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
      buildEarth(); buildSat();
    }
    [R, RE3].forEach((r) => { r.setPixelRatio(1); r.setSize(Math.round(W * K), Math.round(H * K), false); });
  }
  const ll = (lat, lon, r) => { const a = lat * D2R, b = lon * D2R, k = r || 1; return [k * Math.cos(a) * Math.cos(b), k * Math.sin(a), -k * Math.cos(a) * Math.sin(b)]; };
  const eci = (x, y, z) => [x, z, -y];
  const spinY = (v, th) => { const c = Math.cos(th), s = Math.sin(th); return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c]; };
  const add = (a, b, k) => [a[0] + b[0] * (k === undefined ? 1 : k), a[1] + b[1] * (k === undefined ? 1 : k), a[2] + b[2] * (k === undefined ? 1 : k)];
  const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k], dotp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const len = (a) => Math.hypot(a[0], a[1], a[2]), unit = (a) => mul(a, 1 / len(a)), lerp3 = (a, b, u) => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * u);

  /* ---------------------------------------------------------------- the Earth */
  let eScene, eQuad, eMat, eCam;          // one screen-sized quad: every pixel follows its own ray to the globe, the air and the sky
  function buildEarth() {
    eScene = new THREE.Scene(); eCam = new THREE.PerspectiveCamera(35, W / H, 0.0005, 400); const u = (v) => ({ value: v }), v3 = () => ({ value: new THREE.Vector3() });
    eMat = new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false, transparent: true, blending: THREE.NoBlending,
      uniforms: { day: u(TX.day), lights: u(TX.lights), clouds: u(TX.clouds), stars: u(TX.stars), sun: v3(), cp: v3(), iP: u(new THREE.Matrix4()), cw: u(new THREE.Matrix3()), spin: u(0), shift: u(0), ck: u(1), amb: u(0.02), dim: u(1), hs: u(0.012), ak: u(1), sk: u(1), px: u(0.001), globe: u(1), sky: u(1), ss: u(0) },
      vertexShader: 'uniform mat4 iP; uniform mat3 cw; varying vec3 D; void main(){ vec4 v = iP * vec4(position.xy, 1., 1.); D = cw * (v.xyz / v.w); gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: `
        uniform sampler2D day, lights, clouds, stars; uniform vec3 sun, cp; uniform float spin, shift, ck, amb, dim, hs, ak, sk, px, globe, sky, ss; varying vec3 D;
        const float TAU = 6.2831853;
        vec2 ang(vec3 q, float turn){ return vec2(fract(.5 + (atan(-q.z, q.x) - turn) / TAU), .5 + asin(clamp(q.y, -1., 1.)) / 3.14159265); }
        void main(){
          vec3 rd = normalize(D); float tc = -dot(cp, rd); vec3 q = cp + rd * max(tc, 0.); float b = length(q), pw = max(tc, 0.) * px;
          float cover = tc > 0. ? globe * (1. - smoothstep(1. - pw, 1. + pw * .3, b)) : 0.; vec3 col = vec3(0.); float al = 0.;
          if (cover < 1. && sky > 0.) { vec2 w = ang(rd, ss); w.x = 1. - w.x;
            col = (textureLod(stars, w, max(log2(px * 4096. / TAU), 0.) - .4).rgb * sk + vec3(.013, .022, .058) + vec3(.02, .03, .075) * smoothstep(-.6, 1., rd.y + rd.x * .4) * .6) * sky; al = sky; }
          if (globe > 0.) {                                                                   // the air: brightest where the ray grazes the surface
            float h = max(b - 1., 0.), mu = dot(q / b, sun), I = exp(-h / hs) * smoothstep(-.30, .28, mu) * globe * ak * step(0., tc);
            if (I > .002) { vec3 c = mix(vec3(1., .40, .14), vec3(.25, .55, 1.), smoothstep(-.10, .20, mu)); c = mix(c, vec3(.75, .9, 1.), exp(-h / (hs * .22)) * .6 * smoothstep(0., .3, mu)); c *= I; float a = clamp(max(c.r, max(c.g, c.b)), 0., 1.); col = col * (1. - a) + c; al = al * (1. - a) + a; } }
          if (cover > 0.) {
            float t = tc - sqrt(max(1. - b * b, 0.)); vec3 N = normalize(cp + rd * t), E = -rd; vec2 u = ang(N, spin); float mu = dot(N, sun), dif = max(mu, 0.), ce = max(dot(N, E), 0.);
            float lod = max(log2(t * px * 4096. / TAU / sqrt(max(ce, .06))), 0.) - .35;
            vec3 d = textureLod(day, u, lod).rgb; d *= d; float sea = smoothstep(.0, .05, d.b - max(d.r, d.g) * 1.15);
            d = mix(d * 1.10, d * .42 + vec3(.003, .013, .034), sea);
            vec2 cu = vec2(fract(u.x + shift), u.y); float c = textureLod(clouds, cu, lod).r * ck;
            vec3 east = normalize(vec3(N.z, 0., -N.x)); float cs = textureLod(clouds, cu + vec2(dot(sun, east), dot(sun, cross(N, east))) * .0022, lod + 1.).r * ck;
            float lit = smoothstep(-.10, .16, mu); vec3 warm = mix(vec3(1.35, .62, .30), vec3(1.), smoothstep(-.02, .34, mu));
            vec3 g = d * (amb + 1.42 * pow(dif, .82) * warm) * (1. - .55 * cs * (1. - c));
            float sp = pow(max(dot(reflect(-sun, N), E), 0.), 28.); g += sea * (1. - c) * sp * vec3(1., .86, .62) * .07 * lit;
            g = mix(g, vec3(.96, .98, 1.) * (amb * 1.4 + .80 * pow(dif, .9) * warm), clamp(c * 1.05, 0., 1.) * .94);
            if (mu < .04) g += pow(textureLod(lights, u, max(lod, 0.)).r, 1.25) * vec3(1., .70, .36) * 1.7 * (1. - smoothstep(-.16, .04, mu)) * (1. - .8 * c);
            g += (1. - lit) * d * vec3(.25, .4, .9) * .018;
            vec3 air = mix(vec3(1., .42, .16), vec3(.26, .56, 1.), smoothstep(-.06, .22, mu)); g += air * pow(1. - ce, 3.2) * smoothstep(-.18, .30, mu) * .62 + air * .022 * lit;
            g *= dim; g = (g * (2.51 * g + .03)) / (g * (2.43 * g + .59) + .14); g = pow(clamp(g, 0., 1.), vec3(1. / 2.2)); col = mix(col, g, cover); al = mix(al, 1., cover);
          }
          gl_FragColor = vec4(col, al);
        }`
    });
    eQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), eMat); eQuad.frustumCulled = false; eScene.add(eQuad);
  }
  function aim(cam, o) {
    cam.fov = o.fov || 35; cam.up.set(...(o.up || [0, 1, 0])); cam.position.set(...o.cam); cam.lookAt(...(o.look || [0, 0, 0]));
    if (o.roll) cam.rotateZ(o.roll);
    cam.setViewOffset(W, H, -(o.dx || 0), -(o.dy || 0), W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  }
  function proj(cam) {
    const m = new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse), v = new THREE.Vector4(), cp = [cam.position.x, cam.position.y, cam.position.z];
    return (a) => {
      v.set(a[0], a[1], a[2], 1).applyMatrix4(m); const w = v.w, d = [a[0] - cp[0], a[1] - cp[1], a[2] - cp[2]], L = len(d), u = mul(d, 1 / L), tc = -dotp(cp, u);
      const b2 = dotp(cp, cp) - tc * tc, hid = tc > 0 && b2 < 1 && L > tc - Math.sqrt(1 - b2) + 1e-3;
      return { x: (v.x / w * 0.5 + 0.5) * W, y: (0.5 - v.y / w * 0.5) * H, d: w, hid: hid, off: w <= 0 };
    };
  }
  let glowCv = null;
  function blit(r, bloom) {                 // the 3-D picture onto the frame, with a soft glow around its brightest parts
    ctx.drawImage(r.domElement, 0, 0, W, H);
    if (!bloom) return;
    if (!glowCv) glowCv = document.createElement('canvas');
    const w = Math.round(W * K / 6), h = Math.round(H * K / 6); if (glowCv.width !== w) { glowCv.width = w; glowCv.height = h; }
    const g = glowCv.getContext('2d'); g.clearRect(0, 0, w, h); g.filter = 'brightness(.62) contrast(2.1) blur(' + (3 * K).toFixed(1) + 'px)'; g.drawImage(r.domElement, 0, 0, w, h); g.filter = 'none';
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= bloom; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(glowCv, 0, 0, W, H); ctx.restore();
  }
  function earth(o) {                       // o.sky: false = none; 'still' = one fixed star field (o.skyKey) behind a camera that travels; default: the true sky of this camera
    if (o.sky === 'still') ctx.drawImage(still('orbit' + (o.skyKey || 1), { cam: [0, 0, 5], look: [5 * Math.sin(2.2 + (o.skyKey || 1)), 1, 0], earth: false, fov: 50, stars: 0.85 }).cv, 0, 0, W, H);
    aim(eCam, o); const s = unit(o.sun || [1, 0.3, 0.6]), U = eMat.uniforms, def = (v, d) => (v === undefined ? d : v);
    U.sun.value.set(...s); U.cp.value.copy(eCam.position); U.iP.value.copy(eCam.projectionMatrixInverse); U.cw.value.setFromMatrix4(eCam.matrixWorld); U.px.value = 2 * Math.tan(eCam.fov * D2R / 2) / (H * K);
    U.spin.value = o.spin || 0; U.shift.value = o.shift || 0; U.ck.value = def(o.clouds, 1); U.amb.value = def(o.amb, 0.02); U.dim.value = def(o.dim, 1); U.ak.value = def(o.air, 1); U.hs.value = o.hs || 0.012;
    U.globe.value = o.earth === false ? 0 : 1; U.sky.value = o.sky === false || o.sky === 'still' ? 0 : 1; U.sk.value = def(o.stars, 0.85); U.ss.value = o.skySpin || 0;
    RE3.setClearColor(0x000000, 0); RE3.render(eScene, eCam); if (o.draw !== false) blit(RE3, o.bloom === undefined ? 0.28 : o.bloom);
    return proj(eCam);
  }

  /* ---------------------------------------------------------------- the satellite */
  let sScene, sCam, sGroup, sKey, sFill, sEarthLight, bus, wingL, wingR, wheels = [], inner, ghost, solid = [], M = {};
  function cv2(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; }
  function foilNormal() {                // crumpled foil: folds in many directions, sharp on one side and soft on the other
    const rnd = prng(77), n = 512, TWO = 2 * Math.PI, F = [];
    for (let k = 0; k < 34; k++) { const m = 1 + Math.floor(Math.pow(rnd(), 1.4) * 9); let a = Math.round((rnd() - 0.5) * 2 * m), b = Math.round((rnd() - 0.5) * 2 * m); if (!a && !b) a = 1; F.push({ a: a, b: b, ph: rnd() * TWO, amp: 1 / Math.pow(Math.hypot(a, b), 0.9), wx: Math.round(rnd() * 3), wy: Math.round(rnd() * 3), wp: rnd() * TWO, wa: 0.9 * rnd() }); }
    const hgt = new Float32Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let h = 0; for (const f of F) { const u = TWO * (f.a * x + f.b * y) / n + f.ph + f.wa * Math.sin(TWO * (f.wx * x + f.wy * y) / n + f.wp); h += f.amp * (1 - Math.abs(Math.sin(u / 1))); } hgt[y * n + x] = h; }
    return cv2(n, n, (g) => {
      const im = g.createImageData(n, n), at = (x, y) => hgt[((y + n) % n) * n + (x + n) % n];
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const k = (y * n + x) * 4, dx = (at(x - 1, y) - at(x + 1, y)) * 5.2, dy = (at(x, y - 1) - at(x, y + 1)) * 5.2, l = Math.hypot(dx, dy, 1); im.data[k] = 127.5 + 127.5 * dx / l; im.data[k + 1] = 127.5 + 127.5 * dy / l; im.data[k + 2] = 127.5 + 127.5 / l; im.data[k + 3] = 255; }
      g.putImageData(im, 0, 0);
    });
  }
  function cellTex() {                   // one solar panel: rows of dark blue cells with fine silver lines
    const rnd = prng(5);
    return cv2(512, 512, (g, w, h) => {
      g.fillStyle = '#aab4c4'; g.fillRect(0, 0, w, h);
      const nx = 6, ny = 8, mx = 14, cw = (w - 2 * mx) / nx, ch = (h - 2 * mx) / ny;
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
        const x = mx + i * cw, y = mx + j * ch, u = rnd(), gr = g.createLinearGradient(x, y, x + cw, y + ch);
        gr.addColorStop(0, mix('#16306e', '#1d3f8f', u)); gr.addColorStop(1, mix('#0b1a45', '#122a63', u)); g.fillStyle = gr;
        g.beginPath(); g.moveTo(x + 8, y + 2); g.lineTo(x + cw - 8, y + 2); g.lineTo(x + cw - 2, y + 8); g.lineTo(x + cw - 2, y + ch - 2); g.lineTo(x + 2, y + ch - 2); g.lineTo(x + 2, y + 8); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(190,210,240,.35)'; g.lineWidth = 1; for (let k = 1; k < 7; k++) { const yy = y + 2 + k * (ch - 4) / 7; g.beginPath(); g.moveTo(x + 3, yy); g.lineTo(x + cw - 3, yy); g.stroke(); }
        g.fillStyle = 'rgba(215,225,245,.65)'; g.fillRect(x + cw * 0.33, y + 3, 2, ch - 6); g.fillRect(x + cw * 0.66, y + 3, 2, ch - 6);
      }
    });
  }
  function wheelTex() { return cv2(256, 256, (g, w) => { g.fillStyle = '#c9ced8'; g.fillRect(0, 0, w, w); g.translate(w / 2, w / 2); for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.fillStyle = i % 2 ? '#7d8696' : '#f4c767'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, w * 0.42, -0.24, 0.24); g.closePath(); g.fill(); } g.fillStyle = '#3a4356'; g.beginPath(); g.arc(0, 0, w * 0.1, 0, 7); g.fill(); g.strokeStyle = '#8b94a5'; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, w * 0.46, 0, 7); g.stroke(); }); }
  function buildSat() {
    sScene = new THREE.Scene(); sCam = new THREE.PerspectiveCamera(30, W / H, 0.05, 200);
    // what the foil and the glass reflect: black space, a small bright Sun, the lit Earth on the camera side
    const es = new THREE.Scene(), ball = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
      fragmentShader: 'varying vec3 d; void main(){ vec3 q = normalize(d); vec3 c = vec3(.012,.016,.03); c += vec3(.10,.24,.48) * smoothstep(-.15,-.85,q.y) * 1.8; c += vec3(1.,.93,.8) * 26. * smoothstep(.965,.995,dot(q, normalize(vec3(.55,.55,.62)))); c += vec3(.55,.6,.75) * .55 * smoothstep(.55,1.,dot(q, normalize(vec3(-.8,.35,.5)))); gl_FragColor = vec4(c,1.); }' }));
    es.add(ball); const pm = new THREE.PMREMGenerator(R); envTex = pm.fromScene(es, 0.02).texture; sScene.environment = envTex;
    sKey = new THREE.DirectionalLight(0xfff1dc, 3.4); sKey.castShadow = true; sKey.shadow.mapSize.set(1536, 1536); Object.assign(sKey.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.5, far: 30 }); sKey.shadow.bias = -0.0012; sKey.shadow.normalBias = 0.02; sKey.shadow.radius = 3;
    sEarthLight = new THREE.DirectionalLight(0x6aa8ff, 0.7); sFill = new THREE.AmbientLight(0x8fa4d8, 0.34); sScene.add(sKey, sKey.target, sEarthLight, sEarthLight.target, sFill);

    const nm = new THREE.CanvasTexture(foilNormal()); nm.wrapS = nm.wrapT = THREE.RepeatWrapping; nm.repeat.set(1, 1.2); nm.anisotropy = 8;
    const ct = new THREE.CanvasTexture(cellTex()); ct.colorSpace = THREE.SRGBColorSpace; ct.anisotropy = 8;
    const wt = new THREE.CanvasTexture(wheelTex()); wt.colorSpace = THREE.SRGBColorSpace; wt.anisotropy = 4;
    const std = (c, r, m, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: m }, o || {}));
    M = { foil: std(0xe9a63c, 0.34, 1, { normalMap: nm, normalScale: new THREE.Vector2(0.8, 0.8), envMapIntensity: 1.7 }), cells: new THREE.MeshPhysicalMaterial({ map: ct, roughness: 0.32, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 0.9 }),
      back: std(0xb9bfca, 0.6, 0.35), alu: std(0xd4d9e2, 0.34, 0.9), dark: std(0x12161f, 0.55, 0.3), white: std(0xb9c0cc, 0.6, 0.1), rad: std(0x8a93a4, 0.42, 0.55), black: std(0x05070b, 0.9, 0), wheel: std(0xffffff, 0.35, 0.75, { map: wt }),
      glass: new THREE.MeshPhysicalMaterial({ color: 0x0c1a3a, roughness: 0.05, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 2.2 }), cam: std(0x2a3140, 0.42, 0.6) };
    sGroup = new THREE.Group(); sScene.add(sGroup); bus = new THREE.Group(); inner = new THREE.Group(); sGroup.add(bus, inner);
    const mesh = (g, m, p, r, parent) => { const x = new THREE.Mesh(g, m); if (p) x.position.set(...p); if (r) x.rotation.set(...r); x.castShadow = x.receiveShadow = true; (parent || bus).add(x); return x; };
    const box = (a, b, c) => new THREE.BoxGeometry(a, b, c), cyl = (a, b, h, n) => new THREE.CylinderGeometry(a, b, h, n || 48), HP = Math.PI / 2;
    mesh(box(1.0, 1.0, 1.34), M.foil);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([i, j]) => mesh(box(0.045, 0.045, 1.38), M.alu, [i * 0.5, j * 0.5, 0]));                       // frame
    [-0.68, 0.68].forEach((z) => { [-0.5, 0.5].forEach((s) => { mesh(box(1.045, 0.045, 0.045), M.alu, [0, s, z]); mesh(box(0.045, 1.045, 0.045), M.alu, [s, 0, z]); }); });
    solid = [-1, 1].map((s) => mesh(box(0.50, 0.012, 0.62), M.rad, [0, s * 0.508, -0.16]));                                                              // radiators behind the wings
    mesh(box(0.5, 0.5, 0.05), M.alu, [0, 0, -0.71]); mesh(cyl(0.2, 0.2, 0.09), M.dark, [0, 0, -0.74], [HP, 0, 0]);                                  // the launcher ring side
    // the telescope: a tube on +Z with a dark mouth and a glass
    mesh(cyl(0.40, 0.44, 0.14), M.alu, [0, 0, 0.75], [HP, 0, 0]); mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.72, 64, 1, true), M.cam, [0, 0, 1.14], [HP, 0, 0]);
    const inside = new THREE.MeshStandardMaterial({ color: 0x05070b, roughness: 0.9, side: THREE.BackSide }); mesh(new THREE.CylinderGeometry(0.335, 0.335, 0.72, 64, 1, true), inside, [0, 0, 1.14], [HP, 0, 0]);
    mesh(new THREE.TorusGeometry(0.348, 0.022, 16, 72), M.alu, [0, 0, 1.5]); mesh(new THREE.TorusGeometry(0.362, 0.014, 12, 72), M.alu, [0, 0, 1.16]); mesh(cyl(0.33, 0.33, 0.02, 64), M.glass, [0, 0, 1.26], [HP, 0, 0]); mesh(cyl(0.1, 0.1, 0.06), M.dark, [0, 0, 1.3], [HP, 0, 0]);
    // star trackers (two baffles looking away from the Earth), antennas, thrusters
    [[0.32, 0.55, [-0.25, 0, 0]], [-0.32, 0.55, [0.25, 0, 0]]].forEach(([x, y]) => { const g = new THREE.Group(); g.position.set(x, 0.3, -0.72); g.rotation.set(-HP * 0.72, 0, x > 0 ? -0.5 : 0.5); bus.add(g); mesh(cyl(0.12, 0.07, 0.26, 32), M.dark, [0, 0.2, 0], null, g); mesh(new THREE.TorusGeometry(0.12, 0.012, 12, 40), M.alu, [0, 0.33, 0], [HP, 0, 0], g); mesh(cyl(0.112, 0.112, 0.01, 32), M.glass, [0, 0.322, 0], null, g); mesh(box(0.17, 0.12, 0.17), M.alu, [0, 0.03, 0], null, g); });
    const dish = new THREE.Group(); dish.position.set(0.34, -0.34, 0.74); dish.rotation.set(HP, 0, 0); bus.add(dish); mesh(new THREE.SphereGeometry(0.2, 40, 20, 0, 2 * Math.PI, 0, 0.95), Object.assign(M.white.clone(), { side: THREE.DoubleSide }), [0, 0.30, 0], [Math.PI, 0, 0], dish); mesh(cyl(0.025, 0.035, 0.2, 16), M.alu, [0, 0.02, 0], null, dish); mesh(cyl(0.006, 0.006, 0.16, 8), M.alu, [0, 0.18, 0], null, dish);
    [[-0.3, -0.45], [0.3, -0.45], [-0.3, 0.45], [0.3, 0.45]].forEach(([y, z]) => mesh(cyl(0.03, 0.065, 0.12, 24), M.dark, [-0.56, y, z], [0, 0, -HP]));
    mesh(cyl(0.008, 0.008, 0.5, 10), M.alu, [0.42, -0.42, -0.9], [HP, 0, 0]);
    // wings: a yoke and three panels on each side; the cells look to +X
    const wing = (s) => {
      const g = new THREE.Group(); g.position.set(0, s * 0.5, 0); sGroup.add(g);
      mesh(cyl(0.035, 0.035, 0.34, 20), M.alu, [0, s * 0.17, 0], null, g);
      [-1, 1].forEach((k) => mesh(box(0.025, 0.3, 0.025), M.alu, [0, s * 0.4, k * 0.2], [k * s * 0.62, 0, 0], g));
      for (let i = 0; i < 3; i++) { const y = s * (0.98 + i * 0.86); mesh(box(0.03, 0.82, 1.16), M.back, [-0.008, y, 0], null, g); const f = mesh(new THREE.PlaneGeometry(1.12, 0.79), M.cells, [0.0085, y, 0], null, g); f.rotation.set(0, HP, 0); if (i) [-0.36, 0.36].forEach((z) => mesh(box(0.05, 0.05, 0.08), M.alu, [0, y - s * 0.43, z], null, g)); }
      return g;
    };
    wingR = wing(1); wingL = wing(-1);
    // inside: three reaction wheels, seen when the body is drawn as glass
    [[[0, 0, 0.12], [HP, 0, 0]], [[0, -0.36, -0.3], [0, 0, 0]], [[-0.36, 0, -0.3], [0, 0, HP]]].forEach(([p, r], i) => { const h = new THREE.Group(); h.position.set(...p); h.rotation.set(...r); inner.add(h); const k = i ? 0.17 : 0.42; const w = mesh(cyl(k, k, k * 0.32, 64), [M.alu, M.wheel, M.wheel], null, null, h); wheels.push(w); });
    M.ghost = new THREE.MeshPhysicalMaterial({ color: 0x9fc4ea, roughness: 0.12, metalness: 0, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.6 });
    M.foilOut = M.foil.clone(); M.radOut = M.rad.clone(); [M.foilOut, M.radOut].forEach((m) => { m.transparent = true; m.depthWrite = false; }); M.foilOut.onBeforeCompile = M.foil.onBeforeCompile;
    ghost = mesh(box(1.0, 1.0, 1.34), M.ghost); ghost.castShadow = false;
  }
  const Q = (axis, deg) => new THREE.Quaternion().setFromAxisAngle(V(axis), deg * D2R);
  const att = (roll, pitch, yaw) => Q([0, 0, 1], yaw || 0).multiply(Q([0, 1, 0], pitch || 0)).multiply(Q([1, 0, 0], roll || 0));      // body turned from the orbital frame: yaw, pitch, roll
  /* The orbital frame (x forward, y right, z down) drawn in the satellite scene: x -> world -z? The scene uses: forward = world +x, up = world +y, so down (z) = -y and right (y) = +z. */
  const ORB = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, -1, 0)));
  function sat(o) {
    aim(sCam, Object.assign({ cam: [4.5, 1.8, 7.5], look: [0, 0, 0], fov: 30 }, o));
    const s = unit(o.sun || [0.55, 0.55, 0.62]); sKey.position.set(...mul(s, 12)); sKey.intensity = o.key === undefined ? 3.4 : o.key; const e = unit(o.nadir || [0, -1, 0]); sEarthLight.position.set(...mul(e, 10)); sEarthLight.intensity = o.shine === undefined ? 0.7 : o.shine;
    sGroup.quaternion.copy(o.world ? new THREE.Quaternion() : ORB); if (o.q) sGroup.quaternion.multiply(o.q); sGroup.scale.setScalar(o.scale || 1); sGroup.position.set(...(o.at || [0, 0, 0]));
    // xray: the foil and the radiators fade out over a glass box with the wheels inside
    const x = clamp(o.xray || 0), open = x > 0.02; M.ghost.opacity = 0.15 * x; ghost.visible = inner.visible = open;
    [[bus.children[0], M.foil, M.foilOut]].concat(solid.map((m) => [m, M.rad, M.radOut])).forEach(([m, whole, out]) => { m.material = open ? out : whole; out.opacity = 1 - x; m.visible = x < 0.98; m.castShadow = !open; });
    const w = o.wheel || [0, 0, 0]; wheels.forEach((h, i) => { h.rotation.y = w[i] || 0; });
    wingL.rotation.y = wingR.rotation.y = (o.wing || 0) * D2R; wingL.visible = wingR.visible = o.wings !== false;
    R.setClearColor(0x000000, 0); R.render(sScene, sCam); if (o.draw !== false) blit(R, o.bloom === undefined ? 0.32 : o.bloom);
    sGroup.updateMatrixWorld(); const P = proj(sCam), m = sGroup.matrixWorld, t = new THREE.Vector3();
    const B = (a) => { t.set(a[0], a[1], a[2]).applyMatrix4(m); return P([t.x, t.y, t.z]); };
    B.world = P; B.orb = (a) => { t.set(a[0], a[1], a[2]).applyQuaternion(ORB); if (o.at) t.add(V(o.at)); return P([t.x, t.y, t.z]); };        // orbital-frame axes at the satellite
    return B;
  }

  /* ---------------------------------------------------------------- drawing helpers on a projector */
  function path3(P, pts, col, w, o) {    // a line through world points; the part behind the Earth is faint (o.back: its alpha, 0 hides it)
    o = o || {}; const n = Math.max(2, Math.round((pts.length - 1) * (o.p === undefined ? 1 : clamp(o.p))) + 1); if (o.p !== undefined && o.p <= 0) return;
    let run = [], hid = null; const flush = () => { if (run.length > 1) { ctx.save(); ctx.globalAlpha *= hid ? (o.back === undefined ? 0.22 : o.back) : 1; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (o.dash) ctx.setLineDash(o.dash); if (o.glow && !hid) { ctx.shadowColor = col; ctx.shadowBlur = o.glow * K; } ctx.beginPath(); run.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.stroke(); ctx.restore(); } };
    for (let i = 0; i < Math.min(n, pts.length); i++) { const q = P(pts[i]); if (q.off) { flush(); run = []; continue; } if (hid !== null && q.hid !== hid) { run.push(q); flush(); run = []; } hid = q.hid; run.push(q); }
    flush();
  }
  function orbit(r, inc, raan, n) {      // a circular orbit in world axes: points and a position function of the angle from the ascending node
    const i = inc * D2R, O = raan * D2R, at = (u) => { const c = Math.cos(u), s = Math.sin(u); return eci(r * (Math.cos(O) * c - Math.sin(O) * s * Math.cos(i)), r * (Math.sin(O) * c + Math.cos(O) * s * Math.cos(i)), r * s * Math.sin(i)); };
    const N = n || 180; return { at: at, pts: Array.from({ length: N + 1 }, (_, k) => at(k / N * 2 * Math.PI)) };
  }
  function ring(e1, dir, r, n) {         // a circle around the Earth's centre that starts at direction e1 and leaves it towards dir
    const a = unit(e1), b = unit(add(dir, a, -dotp(dir, a))), at = (u) => mul(add(mul(a, Math.cos(u)), b, Math.sin(u)), r), N = n || 180;
    return { at: at, pts: Array.from({ length: N + 1 }, (_, k) => at(k / N * 2 * Math.PI)) };
  }
  return { load, init, ring, earth, sat, att, Q, ll, eci, spinY, add, mul, dot: dotp, cross, unit, len, lerp3, path3, orbit, ORB };
})();
