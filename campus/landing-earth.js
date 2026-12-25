/* The Earth of the entry page: one full-screen shader (day, night, clouds, air), and a 2D layer above it for the orbits.
   scene(state, time) draws one frame; everything the camera does is in the state, so the scroll can hold any moment. */
window.EarthScene = function (gl, ov) {
  'use strict';
  var g = gl.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!g) return null;
  /* a computer with no graphics card to use draws this picture about three times a second and is stuck with it: it gets the photographs */
  var card = g.getExtension('WEBGL_debug_renderer_info');
  if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(g.getParameter(card ? card.UNMASKED_RENDERER_WEBGL : g.RENDERER))) return null;
  var x = ov.getContext('2d'), D = Math.PI / 180, aniso = g.getExtension('EXT_texture_filter_anisotropic');
  var VS = '#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}';
  var FS = `#version 300 es
precision highp float;
in vec2 v; out vec4 o;
uniform vec2 res, off; uniform vec3 ro, F, R, U, sun, sn, sa, sb; uniform float k, asp, cs, cl, sw, sw0, sw1, sww, exposure, stars;
uniform sampler2D day, cloud, lights, water, lv, lvl;
const float PI = 3.14159265;
float hash(vec3 p){ p = fract(p*.3183099+vec3(.1,.17,.13)); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
vec3 sky(vec3 d){
  vec3 c = vec3(0.);
  for(int i=0;i<2;i++){ float s = i==0 ? 90. : 190.; vec3 q = d*s, id = floor(q); float h = hash(id);
    if(h>.988){ vec3 p = id+.25+.5*vec3(hash(id+3.1),hash(id+7.7),hash(id+1.3)); float r = length(q-p)/s*res.y/(2.*k); float m = pow(fract(h*917.),6.)*1.3+.16;
      c += mix(vec3(1.,.86,.72),vec3(.74,.85,1.),fract(h*431.))*m*exp(-r*r*1.1); } }
  return c;
}
vec4 tx(sampler2D s, vec2 uv, vec2 dx, vec2 dy){ return textureGrad(s, uv, dx, dy); }
void main(){
  vec3 rd = normalize(F + R*(v.x*asp-off.x)*k + U*(v.y-off.y)*k);
  float b = dot(ro,rd), c = dot(ro,ro)-1., near = sqrt(max(dot(ro,ro)-b*b,0.)), px = 2.*k/res.y*max(-b,.05);
  float cov = b<0. ? clamp((1.-near)/px+.5,0.,1.) : 0.;
  vec3 col = sky(rd)*stars*(1.-cov);
  /* the air outside the edge */
  if(b<0.){
    vec3 pn = normalize(ro - rd*b); float hgt = max(near-1.,0.), lit = dot(pn,sun);
    float fw = pow(max(dot(rd,sun),0.),6.);
    float s = smoothstep(-.32,.35,lit)+fw*.55*smoothstep(-.6,.1,lit);
    vec3 air = mix(vec3(1.,.42,.16),vec3(.26,.54,1.),smoothstep(-.16,.22,lit));
    col += air*s*(exp(-hgt/.0085)*1.15+exp(-hgt/.034)*.22)*(1.-cov);
  }
  if(cov>0.){
    float h = sqrt(max(b*b-c,0.)), t = -b-h; vec3 n = normalize(ro+rd*t);
    float lon = atan(n.y,n.x), lat = asin(clamp(n.z,-1.,1.));
    vec2 uv = vec2(lon/(2.*PI)+.5,.5-lat/PI), dx = dFdx(uv), dy = dFdy(uv);
    dx.x -= round(dx.x); dy.x -= round(dy.x);
    vec3 dc = tx(day,uv,dx,dy).rgb; float li = tx(lights,uv,dx,dy).r, wa = tx(water,uv,dx,dy).r;
    vec2 q = vec2((lon/PI*180.-20.)/30.,(46.-lat/PI*180.)/30.);
    float w = smoothstep(0.,.12,q.x)*smoothstep(1.,.88,q.x)*smoothstep(0.,.12,q.y)*smoothstep(1.,.88,q.y);
    if(w>0.){ vec2 px2 = dx*vec2(12.,6.), py2 = dy*vec2(12.,6.); dc = mix(dc,tx(lv,q,px2,py2).rgb,w); li = mix(li,tx(lvl,q,px2,py2).r,w); }
    dc = pow(dc,vec3(2.1)); 
    float ndl = dot(n,sun), ndv = max(dot(n,-rd),0.), d = smoothstep(-.09,.16,ndl);
    vec2 cu = uv+vec2(cs,0.); float cc = pow(tx(cloud,cu,dx,dy).r,1.25)*cl, shd = pow(tx(cloud,cu+vec2(dot(sun,R),dot(sun,U))*-.0016,dx,dy).r,1.25)*cl;
    float L = max(ndl,0.);
    vec3 sf = dc*(L*1.55+.02)*(1.-.62*shd);
    vec3 hv = normalize(sun-rd); sf += vec3(1.,.86,.66)*pow(max(dot(n,hv),0.),70.)*wa*.42*d*(1.-cc);
    sf = mix(sf,vec3(.93,.96,1.)*(L*1.15+.015),min(cc*1.15,1.));
    sf = mix(sf,sf*vec3(1.35,.78,.52),smoothstep(.26,.02,ndl)*d*.5);
    sf += dc*vec3(.3,.52,1.)*.03*(1.-d);
    sf += vec3(1.,.66,.3)*(li*li*1.9+li*.35)*(1.-smoothstep(-.14,.06,ndl))*(1.-.75*cc);
    float fr = pow(1.-ndv,3.2);
    vec3 air = mix(vec3(1.,.45,.2),vec3(.22,.5,1.),smoothstep(-.12,.25,ndl));
    sf = mix(sf,air*(smoothstep(-.28,.4,ndl)*1.05),clamp(fr*.92+.06*d,0.,1.));
    /* the strip a satellite photographs: everything around it steps back */
    if(sw>0.){ float cr = asin(clamp(dot(n,sn),-1.,1.)), al = atan(dot(n,sb),dot(n,sa)), e = px*1.2;
      float ins = smoothstep(sww+e,sww-e,abs(cr))*smoothstep(sw0-e,sw0+e,al)*smoothstep(sw1+e,sw1-e,al);
      float g1 = dot(sf,vec3(.3,.55,.15)); vec3 out1 = mix(sf,vec3(g1)*vec3(.55,.8,1.3),.78)*.15;
      vec3 in1 = sf*1.12; vec3 m = mix(out1,in1,ins);
      float ln = (1.-smoothstep(e*.6,e*1.5,abs(abs(cr)-sww)))*smoothstep(sw0-e,sw0+e,al)*smoothstep(sw1+e,sw1-e,al);
      float hd = (1.-smoothstep(e*.8,e*2.,abs(al-sw1)))*smoothstep(sww+e,sww-e,abs(cr));
      m += vec3(1.,.78,.32)*(ln*.55+hd*1.5); sf = mix(sf,m,sw); }
    col = mix(col,sf,cov);
  }
  col = 1.-exp(-col*exposure);
  col = pow(col,vec3(1./2.2));
  col += (hash(vec3(gl_FragCoord.xy,1.))-.5)/255.;
  o = vec4(col,1.);
}`;
  function sh(t, s) { var q = g.createShader(t); g.shaderSource(q, s); g.compileShader(q); if (!g.getShaderParameter(q, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(q)); return q; }
  var P = g.createProgram(); g.attachShader(P, sh(g.VERTEX_SHADER, VS)); g.attachShader(P, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(P); g.useProgram(P);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  var a = g.getAttribLocation(P, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
  var un = {}; function u(n) { return un[n] || (un[n] = g.getUniformLocation(P, n)); }
  function tex(i, name, src, wrap) {
    g.uniform1i(u(name), i);
    return new Promise(function (ok, no) {
      var im = new Image(); im.crossOrigin = 'anonymous'; im.onerror = no;
      im.onload = function () {
        var t = g.createTexture(); g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); g.generateMipmap(g.TEXTURE_2D);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, wrap ? g.REPEAT : g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
        if (aniso) g.texParameterf(g.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
        ok();
      }; im.src = src;
    });
  }
  /* vectors */
  function ll(lon, lat, r) { r = r || 1; var c = Math.cos(lat * D); return [r * c * Math.cos(lon * D), r * c * Math.sin(lon * D), r * Math.sin(lat * D)]; }
  function dot(p, q) { return p[0] * q[0] + p[1] * q[1] + p[2] * q[2]; }
  function cross(p, q) { return [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; }
  function norm(p) { var l = Math.hypot(p[0], p[1], p[2]); return [p[0] / l, p[1] / l, p[2] / l]; }
  function mix3(p, m, q, n) { return [p[0] * m + q[0] * n, p[1] * m + q[1] * n, p[2] * m + q[2] * n]; }
  var W = 0, H = 0, dpr = 1, cam = {};
  function size(w, h, r) { W = w; H = h; dpr = r; gl.width = Math.round(w * r); gl.height = Math.round(h * r); ov.width = Math.round(w * Math.max(r, Math.min(2, devicePixelRatio || 1))); ov.height = Math.round(h * ov.width / w); g.viewport(0, 0, gl.width, gl.height); }
  function look(s) {
    var ro = ll(s.lon, s.lat, s.d), f = norm(mix3(ro, -1, ro, 0)), up = [0, 0, 1], r = norm(cross(f, up)), w = cross(r, f), p = (s.pitch || 0) * D, y = (s.roll || 0) * D;
    var f2 = mix3(f, Math.cos(p), w, Math.sin(p)), w2 = mix3(w, Math.cos(p), f, -Math.sin(p)), r2 = mix3(r, Math.cos(y), w2, Math.sin(y)), w3 = mix3(w2, Math.cos(y), r, -Math.sin(y));
    cam = { ro: ro, F: f2, R: r2, U: w3, k: Math.tan(s.fov * D / 2), asp: W / H, ox: s.sx * W / H, oy: s.sy };
  }
  function project(p) {
    var q = mix3(p, 1, cam.ro, -1), z = dot(q, cam.F); if (z <= 0.001) return null;
    var X = (dot(q, cam.R) / z / cam.k + cam.ox) / cam.asp, Y = dot(q, cam.U) / z / cam.k + cam.oy;
    var l = Math.hypot(q[0], q[1], q[2]), rd = [q[0] / l, q[1] / l, q[2] / l], b = dot(cam.ro, rd), c = dot(cam.ro, cam.ro) - 1, h = b * b - c, hid = h > 0 && b < 0 && (-b - Math.sqrt(h)) < l - 0.004;
    return { x: (X + 1) / 2 * W, y: (1 - Y) / 2 * H, z: z, hid: hid };
  }
  function draw(s, t) {
    look(s);
    g.uniform2f(u('res'), gl.width, gl.height); g.uniform2f(u('off'), cam.ox, cam.oy);
    g.uniform3fv(u('ro'), cam.ro); g.uniform3fv(u('F'), cam.F); g.uniform3fv(u('R'), cam.R); g.uniform3fv(u('U'), cam.U); g.uniform3fv(u('sun'), ll(s.sunLon, s.sunLat));
    g.uniform1f(u('k'), cam.k); g.uniform1f(u('asp'), cam.asp); g.uniform1f(u('cs'), -t * 0.00012 + 0.02); g.uniform1f(u('cl'), s.cl); g.uniform1f(u('exposure'), s.ex); g.uniform1f(u('stars'), s.st * Math.min(1, Math.pow(gl.height / H, 2)));      /* a star is one pixel of the picture: on a slow computer, where the picture is drawn small, that pixel is large, so it is fainter */
    g.uniform1f(u('sw'), s.sw || 0);
    if (s.sw) { var T = s.track; g.uniform3fv(u('sn'), T.n); g.uniform3fv(u('sa'), T.a); g.uniform3fv(u('sb'), T.b); g.uniform1f(u('sw0'), T.s0); g.uniform1f(u('sw1'), T.s1); g.uniform1f(u('sww'), T.w); }
    g.drawArrays(g.TRIANGLES, 0, 3);
    var z = ov.width / W; x.setTransform(z, 0, 0, z, 0, 0); x.clearRect(0, 0, W, H);
  }
  return { tex: tex, size: size, draw: draw, project: project, x: x, ll: ll, dot: dot, cross: cross, norm: norm, mix3: mix3, W: function () { return W; }, H: function () { return H; } };
};
