/* "Our satellite" in three dimensions, for the simulations and the films of chapters 4 to 7 of הנדסת חלל (chapters 5 to 7 hold a
   symbolic link to this file). One hidden WebGL canvas draws a scene: the satellite with all its parts, the Earth from NASA's Blue
   Marble, sunlight and shadows. The figure copies the picture into its own 2D canvas and writes words and arrows over it.
   Without WebGL the same parts are painted as flat faces, so no figure is ever empty.
   Body axes, in metres: x = the way it flies, y = the line of the wings, z = the camera, down to the Earth.
   Nothing here registers a simulation; everything hangs on window.Sat3. */
(function () {
  'use strict';
  var S = window.Sat3 = {}, D = Math.PI / 180;

  /* ---- vectors, turns (quaternions: w, x, y, z) and matrices (four columns) ---- */
  var add = S.add = function (a, b, k) { k = k == null ? 1 : k; return [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]; };
  var dot = S.dot = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
  var cross = S.cross = function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; };
  var len = S.len = function (a) { return Math.sqrt(dot(a, a)); };
  var unit = S.unit = function (a) { var l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  S.scale = function (a, k) { return [a[0] * k, a[1] * k, a[2] * k]; };
  S.turn = function (axis, deg) { var u = unit(axis), h = deg * D / 2, s = Math.sin(h); return [Math.cos(h), u[0] * s, u[1] * s, u[2] * s]; };
  var mul = S.mul = function (a, b) {
    return [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3], a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
      a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1], a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]];
  };
  var spin = S.apply = function (q, v) { var t = cross([q[1], q[2], q[3]], v); t = [2 * t[0], 2 * t[1], 2 * t[2]]; return add(add(v, t, q[0]), cross([q[1], q[2], q[3]], t)); };
  S.back = function (q) { return [q[0], -q[1], -q[2], -q[3]]; };
  /* the turn that takes the z axis to the direction d */
  var toZ = S.toZ = function (d) { d = unit(d); if (d[2] < -0.99999) return [0, 1, 0, 0]; var c = cross([0, 0, 1], d), q = [1 + d[2], c[0], c[1], c[2]], l = Math.hypot(q[0], q[1], q[2], q[3]); return q.map(function (v) { return v / l; }); };
  /* place, turn and size of a part, as a matrix */
  var mat = S.mat = function (p, q, s) {
    q = q || [1, 0, 0, 0]; s = s == null ? [1, 1, 1] : typeof s === 'number' ? [s, s, s] : s;
    var a = spin(q, [s[0], 0, 0]), b = spin(q, [0, s[1], 0]), c = spin(q, [0, 0, s[2]]);
    return [a[0], a[1], a[2], 0, b[0], b[1], b[2], 0, c[0], c[1], c[2], 0, p[0], p[1], p[2], 1];
  };
  function mm(a, b) { var o = new Array(16), i, j; for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) o[j * 4 + i] = a[i] * b[j * 4] + a[4 + i] * b[j * 4 + 1] + a[8 + i] * b[j * 4 + 2] + a[12 + i] * b[j * 4 + 3]; return o; }
  var mv = S.mv = function (m, p) { return [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]]; };
  S.mm = mm;

  /* ---- shapes: triangles of position, normal and place on the surface ---- */
  var SH = {};
  function tri(o, a, b, c, na, nb, nc, ta, tb, tc) { [[a, na, ta], [b, nb, tb], [c, nc, tc]].forEach(function (v) { o.push(v[0][0], v[0][1], v[0][2], v[1][0], v[1][1], v[1][2], v[2][0], v[2][1]); }); }
  function quad(o, a, b, c, d, n) { tri(o, a, b, c, n, n, n, [0, 0], [1, 0], [1, 1]); tri(o, a, c, d, n, n, n, [0, 0], [1, 1], [0, 1]); }
  SH.box = function () {
    var o = [], h = 0.5;
    [[0, 1, 2], [1, 2, 0], [2, 0, 1]].forEach(function (ax) {
      [-1, 1].forEach(function (s) {
        function P(u, v) { var p = [0, 0, 0]; p[ax[0]] = s * h; p[ax[1]] = u * h; p[ax[2]] = v * h; return p; }
        var n = [0, 0, 0]; n[ax[0]] = s; quad(o, P(-1, -1), P(1, -1), P(1, 1), P(-1, 1), n);
      });
    });
    return o;
  };
  SH.plate = function () { var o = []; quad(o, [-0.5, -0.5, 0], [0.5, -0.5, 0], [0.5, 0.5, 0], [-0.5, 0.5, 0], [0, 0, 1]); return o; };
  /* a profile of [radius, height] points turned about z; a point given twice makes a sharp edge */
  function lathe(pts, n) {
    var o = [], k, j; n = n || 36;
    for (k = 0; k < pts.length - 1; k++) {
      var a = pts[k], b = pts[k + 1], dr = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dr, dz); if (l < 1e-6) continue;
      for (j = 0; j < n; j++) {
        var t0 = 2 * Math.PI * j / n, t1 = 2 * Math.PI * (j + 1) / n, c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1), nr = dz / l, nz = -dr / l;
        var A = [a[0] * c0, a[0] * s0, a[1]], B = [a[0] * c1, a[0] * s1, a[1]], C = [b[0] * c1, b[0] * s1, b[1]], E = [b[0] * c0, b[0] * s0, b[1]], n0 = [nr * c0, nr * s0, nz], n1 = [nr * c1, nr * s1, nz];
        tri(o, A, B, C, n0, n1, n1, [j / n, k], [(j + 1) / n, k], [(j + 1) / n, k + 1]); tri(o, A, C, E, n0, n1, n0, [j / n, k], [(j + 1) / n, k + 1], [j / n, k + 1]);
      }
    }
    return o;
  }
  SH.rod = function () { return lathe([[0, -0.5], [1, -0.5], [1, 0.5], [0, 0.5]]); };
  SH.pipe = function () { return lathe([[1, -0.5], [1, 0.5], [0.9, 0.5], [0.9, -0.5]]); };
  SH.cone = function () { return lathe([[0, 0], [1, 1]]); };                                              /* opens toward +z */
  SH.bell = function () { var p = [], k; for (k = 0; k <= 8; k++) { var u = k / 8; p.push([0.28 + 0.72 * Math.sqrt(u), u]); } return lathe(p); };
  SH.dish = function () { var p = [], k; for (k = 0; k <= 8; k++) { var r = k / 8; p.push([r, 0.32 * r * r]); } return lathe(p); };
  SH.ring = function () { var p = [], k; for (k = 0; k <= 10; k++) { var t = 2 * Math.PI * k / 10; p.push([1 + 0.06 * Math.cos(t), 0.06 * Math.sin(t)]); } return lathe(p, 60); };
  function ball(N, M) {
    var o = [], i, j;
    function P(i, j) { var lo = (i / N - 0.5) * 2 * Math.PI, la = (0.5 - j / M) * Math.PI; return [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)]; }
    for (i = 0; i < N; i++) for (j = 0; j < M; j++) {
      var a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1);
      tri(o, a, d, c, a, d, c, [i / N, j / M], [i / N, (j + 1) / M], [(i + 1) / N, (j + 1) / M]); tri(o, a, c, b, a, c, b, [i / N, j / M], [(i + 1) / N, (j + 1) / M], [(i + 1) / N, j / M]);
    }
    return o;
  }
  SH.ball = function () { return ball(72, 36); };
  SH.globe = function () { return ball(180, 90); };                                                         /* the Earth: so fine that its horizon is round */

  /* ---- the painter: WebGL ---- */
  var VS = 'attribute vec3 p,n;attribute vec2 t;uniform mat4 M,V,L;uniform mat3 N;uniform vec3 sz;varying vec3 w,nn,lp,op;varying vec2 uv;void main(){vec4 q=M*vec4(p,1.);w=q.xyz;nn=N*n;uv=t;op=p*sz;lp=(L*q).xyz;gl_Position=V*q;}';
  var FS = 'precision highp float;varying vec3 w,nn,lp,op;varying vec2 uv;uniform vec3 eye,sun,col,em,ed,rim;uniform float metal,rough,alpha,pat,amb,el,sh,cs,nite,cov;uniform vec2 rep;uniform vec3 pu,pv;uniform mat4 L;uniform sampler2D day,cloud,shade,pic;' +
    'float h1(vec3 p){p=fract(p*.3183099+vec3(.1,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}' +
    'float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}' +
    'vec3 gr(vec3 x){float e=.06,a=vn(x);return vec3(vn(x+vec3(e,0,0))-a,vn(x+vec3(0,e,0))-a,vn(x+vec3(0,0,e))-a)/e;}' +
    'float un(vec4 c){return dot(c,vec4(1.,1./255.,1./65025.,1./16581375.));}' +
    'float lit(vec3 p){if(sh<.5)return 1.;vec3 q=p*.5+.5;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 1.;float s=0.;for(int i=0;i<4;i++){vec2 o=vec2(i==0||i==2?-.7:.7,i<2?-.7:.7)/1024.;s+=step(q.z-.004,un(texture2D(shade,q.xy+o)));}return s*.25;}' +
    /* what a shiny part mirrors: dark space, the bright Earth on one side, and a faint light from behind the viewer */
    'vec3 env(vec3 r,vec3 v){float e=smoothstep(-.35,.95,dot(r,ed))*el;vec3 q=r*2.3;float ha=smoothstep(.45,.8,vn(q+4.))*.5;return vec3(.05,.058,.08)+vec3(.55,.72,1.)*e*.75+vec3(1.,.96,.9)*(pow(max(dot(r,-v),0.),2.)*.5+ha+.5*pow(max(dot(r,sun),0.),4.))*amb*4.5;}' +
    'void main(){vec3 v=normalize(w-eye),n=normalize(nn);if(dot(n,v)>0.)n=-n;vec3 c=col;float me=metal,ro=rough,k=1.,sp=1.;' +
    /* a mirror: it shows what lies in the direction from which the light comes to it. pic is a map of all directions around ed: its middle is ed itself, its edge a quarter of a turn away */
    'if(pat>11.5){vec3 r=reflect(v,n),q=r-ed*dot(r,ed);float a=acos(clamp(dot(r,ed),-1.,1.));vec2 t=.5+.5*min(a/1.5708,1.)*vec2(dot(q,pu),dot(q,pv))/max(length(q),1e-4);gl_FragColor=vec4(min(texture2D(pic,t).rgb*col+.02+vec3(1.,.96,.9)*pow(max(dot(r,sun),0.),rough),1.),1.)*alpha;return;}' +
    /* the air above the edge of the Earth: h = how far the ray passes from its middle, rep.x = its radius */
    'if(pat>10.5){vec3 d=normalize(w-eye),q=pu-eye;float b=dot(q,d),h=sqrt(max(dot(q,q)-b*b,0.)),D=mix(1.,smoothstep(-.12,.22,dot(normalize(d*b-q),sun)),nite);if(h<rep.x-rep.y||dot(w-eye,d)>b)discard;' +
    ' float a=min(exp((1.-h/rep.x)*230.),clamp((h-rep.x)/rep.y+1.,0.,1.))*alpha;vec3 s=vec3(.24,.5,1.)*mix(.75,1.,D)*(.12+.88*D);gl_FragColor=vec4(pow(1.-exp(-s*1.35),vec3(1./2.2)),1.)*a*mix(.35,1.,D);return;}' +
    /* a photographed place all around (S.place): a direction that meets the ground takes the colour of that spot of the ground, as it was seen from where
       the photograph was taken, and any other one the colour of the sky or the hills in that direction */
    'if(pat>9.5){vec3 d=v,g=vec3(1.);if(v.z<-.0005){vec3 P=eye-v*(eye.z/v.z);d=P-pu;float q=dot(P.xy,P.xy)/(rep.y*rep.y);g=mix(vec3(rough),vec3(1.),lit((L*vec4(P,1.)).xyz))*(1.+em*pow(1.+q,-1.5));}' +
    ' float a=atan(d.y,d.x)-pv.x;a-=6.2831853*floor(a/6.2831853+.5);float e=asin(clamp(d.z/length(d),-1.,1.));' +
    ' gl_FragColor=vec4(min(texture2D(pic,clamp(vec2(.5-a/(2.*rep.x),(pv.y-e)/(pv.y-pv.z)),.001,.999)).rgb*col*g,1.),1.)*alpha;return;}' +
    'if(pat>2.5&&pat<3.5){' +                                                                     /* the Earth: day, clouds, night, air */
    ' vec3 q=pu-eye;float b=dot(q,v),h=sqrt(max(dot(q,q)-b*b,0.)),rim1=rep.y>0.?clamp((rep.x-h)/rep.y+.5,0.,1.):step(h,rep.x-rep.y*.5);if(rim1<=0.)discard;vec3 d=texture2D(day,uv).rgb;d=pow(d,vec3(2.1));float cl=pow(texture2D(cloud,uv+vec2(cs,0.)).r,1.1)*cov;float nl=dot(n,sun),D=mix(1.,smoothstep(-.12,.22,nl),nite);' +
    ' vec3 s=mix(d*1.25,vec3(.95,.97,1.),min(cl*1.25,1.))*(mix(.8,max(nl,0.)*1.15+.02,nite));float wa=smoothstep(.02,.16,d.b-d.r)*(1.-cl);s+=vec3(1.,.9,.72)*pow(max(dot(reflect(v,n),sun),0.),40.)*wa*.5*D;' +
    ' float f=pow(1.-max(dot(n,-v),0.),3.4);vec3 air=vec3(.24,.5,1.)*mix(.75,1.,D)*(.12+.88*D);s=mix(s,air,clamp(f*1.02+.03,0.,1.));s+=em;s=1.-exp(-s*1.35);gl_FragColor=vec4(pow(s,vec3(1./2.2)),1.)*alpha*rim1;return;}' +
    'if(pat>7.5&&pat<8.5){vec3 q=vec3(uv,1.);vec2 t=vec2(dot(pu,q),dot(pv,q));float e=1.-smoothstep(.78,1.,length((uv-.5)*2.)*(1.-rough)+rough*max(abs(uv.x-.5),abs(uv.y-.5))*2.);if(t.x<0.||t.x>1.||t.y<0.||t.y>1.)e=0.;gl_FragColor=vec4(texture2D(pic,t).rgb*col,1.)*alpha*e;return;}' +      /* a flat photograph of the ground, its edges fading out */
    'if(pat>8.5&&pat<9.5){vec3 q=vec3(uv,1.);c=texture2D(pic,vec2(dot(pu,q),dot(pv,q))).rgb*col;}' +      /* a photograph as the colour of a body: it stands in the light and in the shadows like any other */
    'if(pat>.5&&pat<1.5){vec3 g=gr(op*9.)*.4+gr(op*23.)*.34+gr(op*51.)*.14;n=normalize(n+g-n*dot(g,n));k=.92+.22*vn(op*31.);vec2 e=abs(fract(uv*rep)-.5);float ta=smoothstep(.482,.49,max(e.x,e.y));c=mix(c,c*.62,ta);ro=mix(ro,.55,ta);}' +      /* crinkled foil with taped seams */
    'if(pat>1.5&&pat<2.5){vec2 g=uv*rep,f=abs(fract(g)-.5);float li=smoothstep(.455,.475,max(f.x,f.y));vec2 id=floor(g);k=.9+.2*h1(vec3(id,3.));float bus=smoothstep(.47,.5,abs(fract(g.x*2.)-.5))*.35;c=mix(c*k,vec3(.55,.62,.72),max(li*.75,bus*.4));k=1.;ro=mix(.18,.6,li);me=mix(.55,.2,li);}' +      /* solar cells */
    'if(pat>3.5&&pat<4.5){vec2 g=uv*rep,f=abs(fract(g)-.5);float li=smoothstep(.45,.48,max(f.x,f.y));c=mix(c,c*.55,li);k=.95+.1*h1(vec3(floor(g),7.));}' +      /* radiator tiles */
    'if(pat>4.5&&pat<5.5){float a=fract(uv.x*rep.x);c=mix(c,c*.35,step(.5,a));}' +                /* sectors, to see a wheel turn */
    'if(pat>5.5&&pat<6.5){float r=clamp(1.-max(dot(n,-v),0.),0.,1.);c=mix(vec3(.02,.03,.07),vec3(.32,.16,.55),r);me=.9;ro=.06;}' +        /* glass */
    'if(pat>6.5&&pat<7.5){float f=pow(max(dot(n,-v),0.),1.4);gl_FragColor=vec4(pow(col+em,vec3(1./2.2)),1.)*alpha*f*(1.-clamp(uv.y*rep.y,0.,1.));return;}' +        /* a plume or a beam: fades out along its length */
    'c=pow(c,vec3(2.2))*k;float nl=max(dot(n,sun),0.),s=lit(lp);vec3 hv=normalize(sun-v);float gl=2./(ro*ro*ro*ro+.0008)-2.;float bp=pow(max(dot(n,hv),0.),gl)*(gl+8.)/32.;' +
    'vec3 f0=mix(vec3(.045),c,me),fr=f0+(1.-f0)*pow(1.-max(dot(n,-v),0.),5.)*(1.-ro);vec3 di=c*(1.-me);' +
    'vec3 o=di*nl*s*2.6+min(bp,14.)*fr*nl*s*2.2;o+=di*(amb+el*.55*max(dot(n,ed),0.)*vec3(.7,.85,1.));o+=env(reflect(v,n),v)*fr*(1.-ro*.6)*1.7+c*me*amb*.5;' +
    'o+=rim*pow(1.-max(dot(n,-v),0.),2.2);o+=em;o=1.-exp(-o*1.25);gl_FragColor=vec4(pow(o,vec3(1./2.2)),1.)*alpha;}';
  var DS = 'precision highp float;varying vec3 lp;void main(){float z=lp.z*.5+.5;vec4 e=fract(z*vec4(1.,255.,65025.,16581375.));e-=e.yzww*vec4(1./255.,1./255.,1./255.,0.);gl_FragColor=e;}';
  var G = null, tried = false, buf = {}, dir = null;
  function flat(m) { return new Float32Array(m); }
  function open() {
    if (tried) return G; tried = true;
    try {
      var c = document.createElement('canvas'); c.width = 64; c.height = 64;
      var g = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true, preserveDrawingBuffer: true }); if (!g) return null;
      var make = function (fs) {
        var P = g.createProgram(); [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, fs]].forEach(function (s) { var q = g.createShader(s[0]); g.shaderSource(q, s[1]); g.compileShader(q); if (!g.getShaderParameter(q, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(q)); g.attachShader(P, q); });
        ['p', 'n', 't'].forEach(function (a, i) { g.bindAttribLocation(P, i, a); }); g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(P));
        var U = {}; return { P: P, u: function (n) { return n in U ? U[n] : (U[n] = g.getUniformLocation(P, n)); } };
      };
      G = { g: g, c: c, main: make(FS), depth: make(DS), tex: {} };
      var one = function (px) { var t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(px)); return t; };
      G.tex.day = one([26, 62, 108, 255]); G.tex.cloud = one([0, 0, 0, 255]);
      G.st = g.createTexture(); g.bindTexture(g.TEXTURE_2D, G.st); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1024, 1024, 0, g.RGBA, g.UNSIGNED_BYTE, null);
      [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER].forEach(function (k) { g.texParameteri(g.TEXTURE_2D, k, g.NEAREST); }); [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T].forEach(function (k) { g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE); });
      G.sf = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, G.sf); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, G.st, 0);
      var rb = g.createRenderbuffer(); g.bindRenderbuffer(g.RENDERBUFFER, rb); g.renderbufferStorage(g.RENDERBUFFER, g.DEPTH_COMPONENT16, 1024, 1024); g.framebufferRenderbuffer(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.RENDERBUFFER, rb); g.bindFramebuffer(g.FRAMEBUFFER, null);
      c.addEventListener('webglcontextlost', function () { G = null; });
      if (dir) pictures();
    } catch (e) { G = null; if (window.console) console.warn('Sat3: ' + e.message); }
    return G;
  }
  /* The photographs of the Earth come from the same folder that the engine is given (Campus.photos). Until they arrive, and where
     there are none, the coastlines of the course kit are painted on the ball. */
  function set(name, src) { if (!G) return; var g = G.g, t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src); g.generateMipmap(g.TEXTURE_2D);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.REPEAT); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    var a = g.getExtension('EXT_texture_filter_anisotropic'); if (a) g.texParameterf(g.TEXTURE_2D, a.TEXTURE_MAX_ANISOTROPY_EXT, 8); G.tex[name] = t; }
  var pics = {}, waiting = [];
  function pot(im) { var c, w = im.width >= 4096 ? 4096 : 2048; if (im.width === w && im.height === w / 2) return im; c = document.createElement('canvas'); c.width = w; c.height = w / 2; c.getContext('2d').drawImage(im, 0, 0, w, w / 2); return c; }      /* the size that a texture needs: the photographs have it already */
  function pictures() {
    [['day', (window.innerWidth || 0) > 900 && Math.min(screen.width, screen.height) > 620 ? 'day.webp' : 'day-m.webp'], ['cloud', 'cloud.webp']].forEach(function (q) {
      if (pics[q[0]]) { set(q[0], pics[q[0]]); return; }
      Campus.picture(dir + q[1], function (im) { pics[q[0]] = pot(im); set(q[0], pics[q[0]]); if (pics.day && pics.cloud) { S.ready = true; waiting.forEach(function (f) { f(); }); } });
    });
  }
  S.photos = function (d) { dir = d; if (G) pictures(); Object.keys(shots).forEach(fetchShot); };
  /* Photographs of the ground from satellites (campus/assets/ground/), for a flat piece of the Earth under the satellite and for what the
     camera sees. S.shot(name) gives the picture when it has come, and null until then; fn is called when it comes. */
  var shots = {};
  function fetchShot(n) {
    var q = shots[n]; if (q.im || !dir) return;
    q.im = new Image(); q.im.onload = function () { q.ok = true; q.on.forEach(function (f) { f(); }); q.on = []; }; q.im.src = dir + '../../ground/' + n + '.webp';
  }
  S.shot = function (n, fn) { var q = shots[n] || (shots[n] = { on: [] }); if (!q.ok && fn && q.on.indexOf(fn) < 0) q.on.push(fn); fetchShot(n); return q.ok ? q.im : null; };
  /* a picture for k: 9 that the code paints by itself: fn(pen, width, height) */
  S.skin = function (n, w, h, fn) { var c = document.createElement('canvas'); c.width = w; c.height = h; c.ground = 'map'; fn(c.getContext('2d'), w, h); shots[n] = { ok: true, im: c, on: [] }; };
  function shotTex(n) {
    var q = shots[n]; if (!q || !q.ok) return null; if (G.tex['shot-' + n]) return G.tex['shot-' + n];
    var c = document.createElement('canvas'); c.width = c.height = 1024; var x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(q.im, 0, 0, 1024, 1024); set('shot-' + n, c); return G.tex['shot-' + n];
  }
  /* the picture of a place is wide, and it is seen about as large as it is: it keeps its own size and needs no smaller copies of itself */
  function wideTex(n) {
    var q = shots[n], g = G.g, t = G.tex['shot-' + n]; if (t || !q || !q.ok) return t || null;
    t = G.tex['shot-' + n] = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, q.im);
    [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER].forEach(function (k) { g.texParameteri(g.TEXTURE_2D, k, g.LINEAR); }); [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T].forEach(function (k) { g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE); }); return t;
  }
  S.onPhotos = function (f) { waiting.push(f); };
  if (window.Campus && Campus.photos) { var was = Campus.photos; Campus.photos = function (d) { S.photos(d); return was(d); }; }
  function drawnMap() {
    if (pics.day || G.drawn) return; G.drawn = true;
    var K = window.ApolloKit; if (!K || !K.map) return;
    var c = document.createElement('canvas'); c.width = 1024; c.height = 512; var x = c.getContext('2d'), C = { bg: '#0d1b2c', bg2: '#123a63', line: '#3c6f8f', text: '#cfe0ee', muted: '#5b87a8', a: '#6aa9e9', b: '#e9925e', c: '#7ccf9b', d: '#b79cf0', e: '#e97a9b', you: '#ffcf6b' };
    x.fillStyle = '#123a63'; x.fillRect(0, 0, 1024, 512); try { K.map(x, 0, 0, 1024, 512, C, { grid: false }); } catch (e) {} set('day', c);
  }
  function mesh(name) {
    if (buf[name]) return buf[name]; var a = flat(SH[name]()), b = { a: a, n: a.length / 8 };
    if (G) { b.b = G.g.createBuffer(); G.g.bindBuffer(G.g.ARRAY_BUFFER, b.b); G.g.bufferData(G.g.ARRAY_BUFFER, a, G.g.STATIC_DRAW); }
    return (buf[name] = b);
  }
  S.shape = function (name, fn) { SH[name] = fn; };
  /* one shape of many parts, so that all of them are one step of the painter: list = [{ m: a shape, M: its place, turn and size }] */
  S.join = function (name, list) {
    SH[name] = function () {
      var o = []; list.forEach(function (i) { var a = SH[i.m](), N = normalOf(i.M), k; for (k = 0; k < a.length; k += 8) { var p = mv(i.M, [a[k], a[k + 1], a[k + 2]]), n = unit([0, 1, 2].map(function (j) { return N[j] * a[k + 3] + N[3 + j] * a[k + 4] + N[6 + j] * a[k + 5]; })); o.push(p[0], p[1], p[2], n[0], n[1], n[2], a[k + 6], a[k + 7]); } }); return o;
    };
  };
  S.lathe = lathe;

  /* ---- the camera ---- */
  /* o: { eye, at, up, fov (degrees, the height of the picture), w, h, x, y, shift: [sx, sy] in shares of the picture } */
  S.camera = function (o) {
    var f = unit(add(o.at || [0, 0, 0], o.eye, -1)), up = o.up || [0, 0, -1], r = unit(cross(f, up)), u = cross(r, f), t = Math.tan((o.fov || 30) * D / 2), as = o.w / o.h, n = o.near || 0.05, far = o.far || 600, sx = (o.shift || [0, 0])[0], sy = (o.shift || [0, 0])[1];
    if (as < 1) t = t / as * (o.fit == null ? 1 : o.fit);      /* on a tall picture the width decides */
    var e = o.eye, V = [r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -dot(r, e), -dot(u, e), dot(f, e), 1];
    var P = [1 / (t * as), 0, 0, 0, 0, 1 / t, 0, 0, -2 * sx, 2 * sy, -(far + n) / (far - n), -1, 0, 0, -2 * far * n / (far - n), 0];
    var cam = { eye: e, f: f, r: r, u: u, t: t, VP: mm(P, V), o: o };
    /* where a point of the scene is in the figure: [x, y, distance], or null behind the camera */
    cam.at = function (p) { var q = add(p, e, -1), z = dot(q, f); if (z < 0.01) return null; return [o.x + o.w * (0.5 + sx + dot(q, r) / z / t / as / 2), o.y + o.h * (0.5 + sy - dot(q, u) / z / t / 2), z]; };
    cam.px = function (p, m) { var z = dot(add(p, e, -1), f); return m / z / t * o.h / 2; };      /* how many pixels m metres take at that point */
    cam.ray = function (x, y) { return unit(add(add(f, r, ((x - o.x) / o.w - 0.5 - sx) * 2 * t * as), u, (0.5 + sy - (y - o.y) / o.h) * 2 * t)); };
    return cam;
  };
  /* a camera that turns about a point: yaw and pitch in degrees; the pitch is above the plane of the wings and the flight */
  S.orbitCam = function (o) {
    var a = o.yaw * D, b = o.pitch * D, at = o.at || [0, 0, 0], d = o.dist, U = o.upz == null ? -1 : o.upz;
    return S.camera(Object.assign({}, o, { at: at, eye: add(at, [d * Math.cos(b) * Math.cos(a), d * Math.cos(b) * Math.sin(a), U * d * Math.sin(b)]), up: [0, 0, U] }));
  };

  /* ---- drawing a scene ---- */
  function hex(c) { if (typeof c !== 'string') return c; var n = parseInt(c.slice(1, 7), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; }
  S.hex = hex;
  function normalOf(M) { var a = [M[0], M[1], M[2]], b = [M[4], M[5], M[6]], c = [M[8], M[9], M[10]], x = dot(a, a) || 1, y = dot(b, b) || 1, z = dot(c, c) || 1; return [a[0] / x, a[1] / x, a[2] / x, b[0] / y, b[1] / y, b[2] / y, c[0] / z, c[1] / z, c[2] / z]; }
  /* does the Earth go out of the picture at one of its corners? Then it is a view from above, and ends like a photograph */
  function below(s) {
    var o = s.cam.o, e = s.cam.eye; return s.items.some(function (i) {
      if (!i || i.k !== 3) return false; var c = add([i.M[12], i.M[13], i.M[14]], e, -1), R = len([i.M[0], i.M[1], i.M[2]]);
      return [[1, 1], [o.w - 1, 1], [1, o.h - 1], [o.w - 1, o.h - 1]].some(function (p) { var b = dot(c, s.cam.ray(o.x + p[0], o.y + p[1])); return b > 0 && dot(c, c) - b * b < R * R; });
    });
  }
  /* s: { cam, items, sun: direction to the Sun, amb: light without a source (0.1 to 0.3), earth: direction to the Earth, shine: 0..1,
     shadow: half the size of the shadowed area in metres (0 = none), around: its middle. On the Earth: clouds: how far they moved (0..1),
     cover: how thick they are (1 = as they are, 0 = none, where the land has to be read), night: how dark the night side is (0..1) } */
  S.draw = function (ctx, s) {
    var o = s.cam.o; if (below(s)) Campus.scene(ctx, o.x, o.y, o.w, o.h); open(); if (!G) return paint(ctx, s);
    var g = G.g, m = ctx.getTransform ? ctx.getTransform() : { a: 1, d: 1 }, z = Math.min(2.5, Math.max(1, Math.abs(m.a) || 1)), W = Math.max(2, Math.round(o.w * z)), H = Math.max(2, Math.round(o.h * z));
    if (G.c.width < W || G.c.height < H) { G.c.width = Math.max(G.c.width, W); G.c.height = Math.max(G.c.height, H); }
    drawnMap();
    var sun = unit(s.sun || [0.4, 0.5, -0.8]), items = [], R = s.shadow == null ? 2.6 : s.shadow, L = mat([0, 0, 0]);
    s.items.forEach(function (i) {      /* the Earth: its ball is a hair larger than it is, so that its flat faces reach the edge everywhere, and the edge itself is painted as a circle, with a thin layer of air above it (air: 0 = without) */
      if (!i || i.a != null && i.a <= 0.003) return; if (i.k !== 3) { items.push(i); return; }
      var mid = [i.M[12], i.M[13], i.M[14]], r = len([i.M[0], i.M[1], i.M[2]]), to = add(mid, s.cam.eye, -1), px = Math.sqrt(Math.max(1e-9, dot(to, to) - r * r)) * 2 * s.cam.t / H, air = i.air !== 0;
      items.push(Object.assign({}, i, { m: 'globe', M: mm(i.M, mat([0, 0, 0], null, 1.0004 + 2 * px / r)), pu: mid, rep: [r, air ? -px : px] })); if (air) items.push({ m: 'ball', k: 11, M: mm(i.M, mat([0, 0, 0], null, 1.03 + 2 * px / r)), pu: mid, rep: [r, px], a: i.a, noShadow: true });
    });
    if (R) {
      var c0 = s.around || [0, 0, 0], q = Math.abs(sun[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1], lx = unit(cross(q, sun)), ly = cross(sun, lx), F = R * 4;
      L = [lx[0] / R, ly[0] / R, -sun[0] / F, 0, lx[1] / R, ly[1] / R, -sun[1] / F, 0, lx[2] / R, ly[2] / R, -sun[2] / F, 0, -dot(lx, c0) / R, -dot(ly, c0) / R, dot(sun, c0) / F, 1];
    }
    g.enable(g.DEPTH_TEST); g.disable(g.CULL_FACE); [0, 1, 2].forEach(function (k) { g.enableVertexAttribArray(k); });
    function geo(b) { g.bindBuffer(g.ARRAY_BUFFER, b.b); g.vertexAttribPointer(0, 3, g.FLOAT, false, 32, 0); g.vertexAttribPointer(1, 3, g.FLOAT, false, 32, 12); g.vertexAttribPointer(2, 2, g.FLOAT, false, 32, 24); }
    var P;
    if (R) {
      P = G.depth; g.useProgram(P.P); g.bindFramebuffer(g.FRAMEBUFFER, G.sf); g.viewport(0, 0, 1024, 1024); g.disable(g.BLEND); g.clearColor(1, 1, 1, 1); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
      g.uniformMatrix4fv(P.u('V'), false, flat(L)); g.uniformMatrix4fv(P.u('L'), false, flat(L));
      items.forEach(function (i) { if (i.a != null && i.a < 0.6 || i.k === 3 || i.k === 7 || i.noShadow) return; var b = mesh(i.m); geo(b); g.uniformMatrix4fv(P.u('M'), false, flat(i.M)); g.drawArrays(g.TRIANGLES, 0, b.n); });
      g.bindFramebuffer(g.FRAMEBUFFER, null);
    }
    P = G.main; g.useProgram(P.P); g.viewport(0, 0, W, H); g.enable(g.SCISSOR_TEST); g.scissor(0, 0, W + 2, H + 2); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.disable(g.SCISSOR_TEST);
    ['day', 'cloud'].forEach(function (n, k) { g.activeTexture(g.TEXTURE0 + k); g.bindTexture(g.TEXTURE_2D, G.tex[n]); g.uniform1i(P.u(n), k); }); g.activeTexture(g.TEXTURE2); g.bindTexture(g.TEXTURE_2D, G.st); g.uniform1i(P.u('shade'), 2); g.activeTexture(g.TEXTURE0);
    g.uniformMatrix4fv(P.u('V'), false, flat(s.cam.VP)); g.uniformMatrix4fv(P.u('L'), false, flat(L)); g.uniform3fv(P.u('eye'), s.cam.eye); g.uniform3fv(P.u('sun'), sun); g.uniform3fv(P.u('ed'), unit(s.earth || [0, 0, 1]));
    g.uniform1f(P.u('el'), s.shine == null ? 0.35 : s.shine); g.uniform1f(P.u('amb'), s.amb == null ? 0.16 : s.amb); g.uniform1f(P.u('sh'), R ? 1 : 0); g.uniform1f(P.u('cs'), s.clouds || 0); g.uniform1f(P.u('nite'), s.night == null ? 1 : s.night); g.uniform1f(P.u('cov'), s.cover == null ? 1 : s.cover);
    function one(i) {
      var photo = i.k > 7 && i.k !== 11, tx = photo ? i.k === 10 ? wideTex(i.pic) : shotTex(i.pic) : null; if ((i.k === 8 || i.k === 10) && !tx) return;      /* until the picture of a body has come, the body has its plain colour c */
      if (tx) { g.activeTexture(g.TEXTURE3); g.bindTexture(g.TEXTURE_2D, tx); g.uniform1i(P.u('pic'), 3); g.activeTexture(g.TEXTURE0); g.uniform3fv(P.u('pu'), i.pu || [1, 0, 0]); g.uniform3fv(P.u('pv'), i.pv || [0, 1, 0]); }
      if (i.k === 3 || i.k === 11) g.uniform3fv(P.u('pu'), i.pu);
      var b = mesh(i.m), M = i.M; geo(b); g.uniformMatrix4fv(P.u('M'), false, flat(M)); g.uniformMatrix3fv(P.u('N'), false, flat(normalOf(M))); g.uniform3fv(P.u('sz'), i.sz || [len([M[0], M[1], M[2]]), len([M[4], M[5], M[6]]), len([M[8], M[9], M[10]])]);
      g.uniform3fv(P.u('col'), hex((i.k === 9 || i.k === 12) && tx ? i.tint || '#ffffff' : i.c || '#cccccc')); g.uniform3fv(P.u('em'), i.e ? hex(i.e).map(function (v) { return Math.pow(v, 2.2) * (i.ek == null ? 0.8 : i.ek); }) : [0, 0, 0]); g.uniform3fv(P.u('rim'), i.rim ? hex(i.rim) : [0, 0, 0]);
      g.uniform1f(P.u('metal'), i.metal || 0); g.uniform1f(P.u('rough'), i.k === 12 && tx ? i.glint || 300 : i.r == null ? 0.6 : i.r); g.uniform1f(P.u('alpha'), i.a == null ? 1 : i.a); g.uniform1f(P.u('pat'), (i.k === 9 || i.k === 12) && !tx ? 0 : i.k || 0); g.uniform2fv(P.u('rep'), i.rep || [1, 1]);
      g.drawArrays(g.TRIANGLES, 0, b.n);
    }
    g.disable(g.BLEND); g.depthMask(true); items.forEach(function (i) { if ((i.a == null || i.a >= 1) && i.k !== 7 && i.k !== 8 && i.k !== 11) one(i); });
    var glass = items.filter(function (i) { return i.a != null && i.a < 1 || i.k === 7 || i.k === 8 || i.k === 11; }).map(function (i) { return [dot(add([i.M[12], i.M[13], i.M[14]], s.cam.eye, -1), s.cam.f), i]; }).sort(function (a, b) { return b[0] - a[0]; });
    if (glass.length) { g.enable(g.BLEND); g.depthMask(false); glass.forEach(function (q) { g.blendFunc(g.ONE, q[1].k === 7 ? g.ONE : g.ONE_MINUS_SRC_ALPHA); one(q[1]); }); g.depthMask(true); g.disable(g.BLEND); }
    ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(G.c, 0, G.c.height - H, W, H, o.x, o.y, o.w, o.h); ctx.restore();
    return true;
  };
  /* no WebGL: every face as a flat polygon, the far ones first */
  function paint(ctx, s) {
    var faces = [], sun = unit(s.sun || [0.4, 0.5, -0.8]), cam = s.cam;
    s.items.forEach(function (i) {
      if (!i || i.k === 10 || i.a != null && i.a < 0.02) return; var a = mesh(i.m).a, c = hex(i.c || '#cccccc'), N = normalOf(i.M), step = i.m === 'ball' ? 48 : 24, k;
      if (i.k === 3) { var ce = [i.M[12], i.M[13], i.M[14]], pc = cam.at(ce), rr = len([i.M[0], i.M[1], i.M[2]]); if (pc) { var dd = len(add(ce, cam.eye, -1)), rp = cam.px(ce, rr) * dd / Math.sqrt(Math.max(1e-6, dd * dd - rr * rr)); faces.push([1e9, null, function () { ctx.beginPath(); ctx.arc(pc[0], pc[1], rp, 0, 7); var gr = ctx.createRadialGradient(pc[0], pc[1], rp * 0.2, pc[0], pc[1], rp); gr.addColorStop(0, '#2c6cab'); gr.addColorStop(1, '#0e2a4c'); ctx.fillStyle = gr; ctx.fill(); }]); } return; }
      for (k = 0; k < a.length; k += step) {
        var p = [0, 8, 16].map(function (j) { return cam.at(mv(i.M, [a[k + j], a[k + j + 1], a[k + j + 2]])); }); if (!p[0] || !p[1] || !p[2]) continue;
        var n = unit([N[0] * a[k + 3] + N[3] * a[k + 4] + N[6] * a[k + 5], N[1] * a[k + 3] + N[4] * a[k + 4] + N[7] * a[k + 5], N[2] * a[k + 3] + N[5] * a[k + 4] + N[8] * a[k + 5]]), l = 0.34 + 0.66 * Math.max(0, dot(n, sun)), e = i.e ? hex(i.e) : [0, 0, 0];
        faces.push([(p[0][2] + p[1][2] + p[2][2]) / 3, p, 'rgba(' + [0, 1, 2].map(function (j) { return Math.round(255 * Math.min(1, c[j] * l + e[j] * 0.6)); }).join(',') + ',' + (i.a == null ? 1 : i.a) + ')']);
      }
    });
    faces.sort(function (a, b) { return b[0] - a[0]; });
    ctx.save(); ctx.beginPath(); ctx.rect(cam.o.x, cam.o.y, cam.o.w, cam.o.h); ctx.clip();
    faces.forEach(function (f) { if (!f[1]) { f[2](); return; } ctx.fillStyle = f[2]; ctx.beginPath(); ctx.moveTo(f[1][0][0], f[1][0][1]); ctx.lineTo(f[1][1][0], f[1][1][1]); ctx.lineTo(f[1][2][0], f[1][2][1]); ctx.closePath(); ctx.fill(); });
    ctx.restore(); return false;
  }
  S.hasGL = function () { return !!open(); };
  /* A flat photograph of the ground, h metres under the satellite: 1 km on the ground is s metres of the scene, so every angle is true.
     o: { pic, km: [width, height] of the photograph, under: [east, south] km from its corner to the point below the satellite,
     h, scale, head: the flight direction in degrees clockwise from north (180 = south), size: half the drawn width in km }. */
  S.ground = function (o) {
    var k = o.scale, half = o.size || o.km[0] / 2, a = (o.head == null ? 180 : o.head) * D, fe = Math.sin(a), fs = -Math.cos(a), W = 2 * half;      /* east and south parts of the flight direction; the right wing is a quarter turn clockwise */
    var re = Math.cos(a), rs = Math.sin(a), u = o.under;
    /* plate coordinates (0..1) grow along x (flight) and y (right): from there to km on the photograph, and to its own 0..1 */
    var pu = [fe * W / o.km[0], re * W / o.km[0], (u[0] - (fe + re) * half) / o.km[0]], pv = [fs * W / o.km[1], rs * W / o.km[1], (u[1] - (fs + rs) * half) / o.km[1]];
    return { id: 'ground', m: 'plate', k: 8, pic: o.pic, M: mat([0, 0, o.h], null, [W * k, W * k, 1]), pu: pu, pv: pv, c: o.c || '#ffffff', r: o.square ? 1 : 0, noShadow: true, a: o.a };
  };

  /* A place on the ground that was photographed all around (z is up, and the ground is z = 0), for S.draw. The picture is a part of a panorama: o.half
     degrees to each side of the direction o.turn (degrees from x toward y), from o.hi degrees above the horizon down to o.lo. It was taken from the
     point o.from: a camera that stands there sees the photograph itself, and when it moves, the ground stays where it is and the sky stays far.
     o.lamp: { c: colour, k: how strong, r: how far } = a lamp over the middle of the scene; o.shade: how dark a shadow is (0..1); o.c: a tint. */
  S.place = function (cam, o) {
    var l = o.lamp || {}; return { id: 'place', m: 'ball', k: 10, pic: o.pic, M: mat(cam.eye, null, 250), pu: o.from, pv: [o.turn * D, o.hi * D, o.lo * D], rep: [o.half * D, l.r || 4], e: l.c, ek: l.k || 0, r: o.shade == null ? 0.5 : o.shade, c: o.c || '#ffffff', noShadow: true };
  };

  /* ---- the satellite ---- */
  /* One part: shape, place, turn, size and look. id names it for glow, heat and hide. */
  function part(L, id, m, p, s, o) { o = o || {}; L.push(Object.assign({ id: id, m: m, M: mat(p, o.q, s), sz: typeof s === 'number' ? [s, s, s] : s }, o)); }
  var X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], GOLD = '#f0ae38', DARK = '#23262d', WHITE = '#e8ebf0', STEEL = '#9aa3b0';
  S.WHEELS = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(function (a) { return unit([a[0], a[1], 1.0]); });      /* the axes of the four wheels, a pyramid */
  /* where the parts are, for words that point at them */
  S.PLACE = { camera: [0, 0, 0.95], dish: [0.33, -0.3, 0.86], star1: [-0.32, 0.3, -0.78], star2: [-0.32, -0.3, -0.78], mag: [-1.05, 0, -0.52], sun1: [0.5, 0.42, -0.52], sun2: [0.5, -0.42, 0.52], earth: [-0.36, 0.34, 0.68], gps: [0.2, 0, -0.64],
    wingL: [0, 1.5, 0], wingR: [0, -1.5, 0], rad: [0, -0.52, 0], thr: [-0.6, 0.4, 0.4], wheels: [0, 0, -0.24], rods: [0.36, 0, 0.1], tank: [-0.2, 0, 0.22], battery: [0.26, 0.24, 0.32], computer: [0.26, -0.24, 0.32], tube: [0, 0, 0.35], gyro: [-0.28, 0.28, 0.3] };
  /* o: { wing: degrees about y (0 = the cells look up, away from the Earth), open: 0..1 (1 = the box is glass and the inside is seen),
     spin: four angles of the wheels, dish: [turn, tilt], fire: { id: 0..1 }, glow: { id: colour }, heat: function (id) -> colour or null, hide: { id: 1 }, only: { id: 1 }, rad: the area of the radiator in m2 (0.6) } */
  S.sat = function (o) {
    o = o || {}; var L = [], op = o.open || 0, wa = o.wing || 0, k;
    var face = { k: 1, c: GOLD, metal: 0.9, r: 0.27, rep: [2, 2] };
    if (op > 0.01) face = { c: '#7fb2e8', a: 0.1 * op + (1 - op), metal: 0.2, r: 0.3, rim: '#2b5d92', noShadow: true };
    [['fx+', [0.5, 0, 0], [0.012, 1, 1.2]], ['fx-', [-0.5, 0, 0], [0.012, 1, 1.2]], ['fy+', [0, 0.5, 0], [1, 0.012, 1.2]], ['fy-', [0, -0.5, 0], [1, 0.012, 1.2]], ['fz+', [0, 0, 0.6], [1, 1, 0.012]], ['fz-', [0, 0, -0.6], [1, 1, 0.012]]].forEach(function (f) { part(L, f[0], 'box', f[1], f[2], Object.assign({}, face, { rep: f[0][1] === 'z' ? [2, 2] : f[0][1] === 'x' ? [2, 2] : [2, 2] })); });
    if (op < 0.5) { /* the frame of the box */
      [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (a) { part(L, 'frame', 'box', [a[0] * 0.5, a[1] * 0.5, 0], [0.03, 0.03, 1.22], { c: STEEL, metal: 0.7, r: 0.4 }); });
      (function (h) { part(L, 'rad', 'box', [0, -0.512, 0], [0.8, 0.014, h], { k: 4, c: WHITE, metal: 0.35, r: 0.16, rep: [Math.max(1, Math.round(h * 9)), 8] }); })((o.rad || 0.6) / 0.8);
    }
    /* the camera: a dark tube with a rim, and the glass inside */
    part(L, 'camera', 'pipe', [0, 0, 0.78], [0.22, 0.22, 0.36], { c: '#15171c', r: 0.7, metal: 0.1 }); part(L, 'camera', 'ring', [0, 0, 0.96], [0.215, 0.215, 0.2], { c: STEEL, metal: 0.8, r: 0.3 }); part(L, 'camera', 'rod', [0, 0, 0.69], [0.2, 0.2, 0.02], { k: 6 });
    /* the dish of the image transmitter, on its two hinges */
    var az = (o.dish || [0, 0])[0], el = (o.dish || [0, 0])[1], dq = mul(S.turn(Z, az), S.turn(Y, el)), dp = [0.33, -0.3, 0.7];
    part(L, 'dish', 'rod', [0.33, -0.3, 0.65], [0.03, 0.03, 0.12], { c: STEEL, metal: 0.8, r: 0.35 }); part(L, 'dish', 'dish', add(dp, spin(dq, [0, 0, 0.03])), [0.16, 0.16, 0.16], { q: dq, c: '#eef1f5', r: 0.45, metal: 0.1 });
    part(L, 'dish', 'rod', add(dp, spin(dq, [0, 0, 0.1])), [0.006, 0.006, 0.14], { q: dq, c: STEEL, metal: 0.8, r: 0.3 }); part(L, 'dish', 'rod', add(dp, spin(dq, [0, 0, 0.17])), [0.02, 0.02, 0.03], { q: dq, c: DARK });
    /* small antenna for commands, Earth sensor, navigation antennas */
    part(L, 'sband', 'rod', [0.36, 0.34, 0.65], [0.045, 0.045, 0.1], { c: '#f4f6f8', r: 0.5 }); part(L, 'earth', 'box', [-0.36, 0.34, 0.65], [0.12, 0.12, 0.09], { c: DARK, metal: 0.3, r: 0.5 }); part(L, 'earth', 'rod', [-0.36, 0.34, 0.7], [0.035, 0.035, 0.02], { k: 6 });
    part(L, 'gps', 'rod', [0.2, 0.0, -0.63], [0.07, 0.07, 0.03], { c: '#f4f6f8', r: 0.5 }); part(L, 'gps', 'rod', [0.2, 0.2, -0.63], [0.07, 0.07, 0.03], { c: '#f4f6f8', r: 0.5 });
    /* two star cameras, tilted away from each other */
    [[0.3, 24, 'star1'], [-0.3, -24, 'star2']].forEach(function (a) { var q = mul(S.turn(X, a[1]), S.turn(Y, 180)), p = [-0.32, a[0], -0.6]; part(L, a[2], 'box', add(p, spin(q, [0, 0, 0.03])), [0.13, 0.13, 0.1], { q: q, c: STEEL, metal: 0.6, r: 0.45 }); part(L, a[2], 'cone', add(p, spin(q, [0, 0, 0.04])), [0.09, 0.09, 0.2], { q: q, c: '#101216', r: 0.8 }); part(L, a[2], 'ring', add(p, spin(q, [0, 0, 0.24])), [0.088, 0.088, 0.1], { q: q, c: STEEL, metal: 0.7, r: 0.4 }); });
    /* sun sensors on the corners, and the magnetometer on its arm */
    [[0.5, 0.42, -0.52], [0.5, -0.42, 0.52], [-0.5, 0.42, 0.52], [-0.5, -0.42, -0.52]].forEach(function (p) { part(L, 'suns', 'box', [p[0] * 1.02, p[1], p[2]], [0.03, 0.07, 0.07], { c: '#11151d', metal: 0.5, r: 0.2 }); });
    part(L, 'mag', 'rod', [-0.76, 0, -0.52], [0.012, 0.012, 0.52], { q: S.turn(Y, 90), c: STEEL, metal: 0.7, r: 0.4 }); part(L, 'mag', 'box', [-1.05, 0, -0.52], [0.09, 0.07, 0.07], { c: WHITE, r: 0.5 });
    /* four thrusters on the back face */
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (a, i) {
      var p = [-0.52, a[0] * 0.38, a[1] * 0.42], q = S.turn(Y, -90), f = (o.fire || {})['t' + (i + 1)] || 0;
      part(L, 'thr', 'bell', add(p, [-0.01, 0, 0]), [0.045, 0.045, 0.1], { q: q, c: '#8d7f74', metal: 0.85, r: 0.35 });
      if (f) part(L, 'plume', 'cone', add(p, [-0.1, 0, 0]), [0.16, 0.16, 0.9 * f], { q: q, k: 7, c: '#7fb6ff', a: 0.55 * f });
    });
    /* the wings: an arm and two panels on each side */
    [1, -1].forEach(function (s) {
      var q = S.turn(Y, wa), id = s > 0 ? 'wingL' : 'wingR';
      part(L, id, 'rod', [0, s * 0.63, 0], [0.022, 0.022, 0.26], { q: S.turn(X, 90), c: STEEL, metal: 0.8, r: 0.35 });
      part(L, 'motor', 'rod', [0, s * 0.53, 0], [0.06, 0.06, 0.06], { q: S.turn(X, 90), c: STEEL, metal: 0.8, r: 0.35 });
      for (k = 0; k < 2; k++) {
        var c = [0, s * (1.06 + k * 0.63), 0];
        part(L, id, 'box', add(c, spin(q, [0, 0, 0.004])), [0.8, 0.61, 0.018], { q: q, c: '#c9ccd2', r: 0.6, metal: 0.05 });
        part(L, id, 'plate', add(c, spin(q, [0, 0, -0.0062])), [0.78, 0.59, 1], { q: q, k: 2, c: '#16315f', metal: 0.55, r: 0.2, rep: [10, 6] });
      }
      for (k = -1; k < 2; k += 2) part(L, id, 'rod', add([0, s * 0.73, 0], spin(q, [k * 0.12, 0, 0])), [0.01, 0.01, 0.1], { q: mul(q, S.turn(X, 90)), c: STEEL, metal: 0.8, r: 0.4 });
    });
    /* the inside */
    if (op > 0.01) {
      S.WHEELS.forEach(function (a, i) {
        var c = [a[0] * 0.3, a[1] * 0.3, -0.36 + 0.0 * i], q = mul(toZ(a), S.turn(Z, (o.spin || [])[i] || 0));
        part(L, 'w' + (i + 1), 'rod', c, [0.135, 0.135, 0.06], { q: q, k: 5, rep: [6, 1], c: '#cfd5de', metal: 0.75, r: 0.32 }); part(L, 'w' + (i + 1), 'ring', c, [0.135, 0.135, 0.5], { q: q, c: STEEL, metal: 0.8, r: 0.3 });
      });
      part(L, 'rodx', 'rod', [0, 0.43, 0.5], [0.022, 0.022, 0.6], { q: S.turn(Y, 90), c: '#b9683c', metal: 0.8, r: 0.35 }); part(L, 'rody', 'rod', [0.43, 0, 0.5], [0.022, 0.022, 0.6], { q: S.turn(X, 90), c: '#b9683c', metal: 0.8, r: 0.35 }); part(L, 'rodz', 'rod', [-0.43, 0.43, 0.05], [0.022, 0.022, 0.6], { c: '#b9683c', metal: 0.8, r: 0.35 });
      part(L, 'tank', 'ball', [-0.22, 0, 0.22], 0.2, { c: '#8f98a6', metal: 0.85, r: 0.3 }); part(L, 'tube', 'pipe', [0.02, 0, 0.42], [0.2, 0.2, 0.36], { c: '#1a1d24', r: 0.7 });
      part(L, 'battery', 'box', [0.3, 0.3, 0.12], [0.24, 0.2, 0.2], { c: '#4a7fb5', r: 0.5, metal: 0.2 }); part(L, 'computer', 'box', [0.3, -0.3, 0.12], [0.24, 0.24, 0.16], { c: '#5b8f6b', r: 0.5, metal: 0.2 }); part(L, 'gyro', 'box', [-0.3, 0.3, -0.02], [0.13, 0.13, 0.1], { c: '#b99adf', r: 0.45, metal: 0.2 });
      part(L, 'tx', 'box', [0.3, -0.3, 0.38], [0.2, 0.2, 0.12], { c: '#d0705a', r: 0.5, metal: 0.2 });
    }
    return L.filter(function (i) { if ((o.hide || {})[i.id]) return false; return !o.only || o.only[i.id]; }).map(function (i) {
      var g = (o.glow || {})[i.id], h = o.heat && o.heat(i.id, i);
      if (g) { i.e = g; i.ek = 0.5; } if (h) { i.c = h; i.e = h; i.ek = 0.42; i.k = i.k === 2 || i.k === 1 ? 0 : i.k; i.metal = 0; i.r = 0.7; }
      if (o.dim && !g && i.a == null) { i.c = S.mixHex(i.c || '#c9d0da', '#39414d', o.dim); i.metal = (i.metal || 0) * (1 - o.dim * 0.6); }
      return i;
    });
  };
  S.mixHex = function (a, b, u) { a = hex(a); b = hex(b); return [0, 1, 2].map(function (k) { return a[k] + (b[k] - a[k]) * u; }); };
  /* the whole thing somewhere else: turned by q, moved to p, scaled by k */
  S.move = function (items, p, q, k) { var M = mat(p || [0, 0, 0], q, k == null ? 1 : k); return items.map(function (i) { return Object.assign({}, i, { M: mm(M, i.M) }); }); };

  /* ---- the Earth ---- */
  /* Earth's own axes: x to longitude 0, y to longitude 90 east, z to the north pole. */
  S.ll = function (lon, lat, r) { r = r || 1; var c = Math.cos(lat * D); return [r * c * Math.cos(lon * D), r * c * Math.sin(lon * D), r * Math.sin(lat * D)]; };
  S.earthBall = function (p, R, q) { return { id: 'earth-ball', m: 'ball', k: 3, M: mat(p || [0, 0, 0], q, R || 1), noShadow: true }; };
  /* the Earth as the satellite sees it from h km, in the axes of the satellite: x forward (azimuth az from north), z down */
  S.earthUnder = function (lon, lat, az, h) {
    var R = 100, d = R * (6371 + (h || 700)) / 6371, up = S.ll(lon, lat), e = [-Math.sin(lon * D), Math.cos(lon * D), 0], n = cross(up, e), x = add(S.scale(n, Math.cos(az * D)), e, Math.sin(az * D)), z = S.scale(up, -1), y = cross(z, x);
    /* columns: where Earth's x, y, z axes go in the satellite's axes */
    var M = [x[0] * R, y[0] * R, z[0] * R, 0, x[1] * R, y[1] * R, z[1] * R, 0, x[2] * R, y[2] * R, z[2] * R, 0, 0, 0, d, 1];
    return { id: 'earth-ball', m: 'ball', k: 3, M: M, noShadow: true };
  };
  /* The Earth from the side, to scale, in the box q: its ground passes through (o.cx, o.gy), it is o.r points in radius and o.km points are a kilometre (for the air above it). We look north,
     along the ground at o.lon, o.lat, with the Sun on the right; o.cover: how thick the clouds are. What a drawing sets wholly on it, inside the box, keeps its night colours in the light mode. */
  S.limb = function (ctx, q, o) {
    var day = document.documentElement.classList.contains('day'), u = S.ll(o.lon, o.lat), e = [-Math.sin(o.lon * D), Math.cos(o.lon * D), 0], n = cross(u, e), d = 14, a = Math.asin(1 / d), y = o.gy + o.r, air = 90 * o.km, g = ctx.createRadialGradient(o.cx, y, o.r - 2, o.cx, y, o.r + air);
    ctx.save(); ctx.beginPath(); ctx.rect(q.x, q.y, q.w, q.h); ctx.clip(); g.addColorStop(0, day ? 'rgba(74,140,214,0.75)' : 'rgba(150,200,255,0.85)'); g.addColorStop(0.3, day ? 'rgba(90,155,225,0.32)' : 'rgba(96,158,245,0.32)'); g.addColorStop(1, 'rgba(80,140,240,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(o.cx, y, o.r + air, 0, 7); ctx.arc(o.cx, y, o.r - 5, 0, 7, true); ctx.fill('evenodd');
    S.draw(ctx, { cam: S.camera({ x: q.x, y: q.y, w: q.w, h: q.h, eye: S.scale(n, -d), at: [0, 0, 0], up: u, fov: 2 * Math.atan(q.h / 2 * Math.tan(a) / o.r) / D, near: d - 1.3, far: d - 1 / d + 0.004, fit: q.w / q.h, shift: [(o.cx - q.x) / q.w - 0.5, (y - q.y) / q.h - 0.5] }), items: [Object.assign(S.earthBall([0, 0, 0], 1), { air: 0 })],
      sun: S.unit(add(add(S.scale(u, 0.72), e, 0.5), n, -0.5)), shadow: 0, amb: 0.3, cover: o.cover == null ? 0.6 : o.cover, clouds: 0.13 });
    ctx.strokeStyle = day ? '#8fc0ee' : '#a9d3ff'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(o.cx, y, o.r - 0.4, 0, 7); ctx.stroke(); S.onBall(ctx, o.cx, y, o.r); ctx.restore();
  };
  /* A small photographed Earth, r points in radius, for a drawing where the Earth is one thing among others (the photograph of the engine, Campus.earth, begins at 13 points). It is
     painted once for each size and then only laid down. o.api: the drawing, which is drawn again when the photographs come; o.lon, o.lat: the point that looks at us; o.sun: where the
     light comes from, on the picture (to the right, up, towards us). Answers false without WebGL: then the drawing has its own ball. */
  var GLOBES = {};
  S.globe = function (ctx, x, y, r, o) {
    o = o || {}; if (!S.hasGL()) return false; if (o.api && !o.api.globe) { o.api.globe = 1; S.onPhotos(function () { o.api.redraw(); }); }
    var lon = o.lon == null ? 30 : o.lon, lat = o.lat == null ? 22 : o.lat, s = o.sun || [-0.5, 0.45, 0.74], day = document.documentElement.classList.contains('day'), key = [Math.round(r * 5), lon, lat, s, day].join(), c = S.ready && GLOBES[key], n = r * 1.3 + 1, p, g, u, e, m;
    if (!c) {
      c = document.createElement('canvas'); c.width = c.height = Math.ceil(5 * n); p = c.getContext('2d'); p.setTransform(2.5, 0, 0, 2.5, 0, 0); u = S.ll(lon, lat); e = [-Math.sin(lon * D), Math.cos(lon * D), 0]; m = cross(u, e);
      g = p.createRadialGradient(n, n, r * 0.94, n, n, r * 1.28); g.addColorStop(0, day ? 'rgba(74,140,214,0.6)' : 'rgba(140,195,255,0.7)'); g.addColorStop(0.35, 'rgba(96,158,245,0.24)'); g.addColorStop(1, 'rgba(80,140,240,0)'); p.fillStyle = g; p.fillRect(0, 0, 2 * n, 2 * n);
      S.draw(p, { cam: S.camera({ x: 0, y: 0, w: 2 * n, h: 2 * n, eye: S.scale(u, 60), at: [0, 0, 0], up: m, fov: 2 * Math.atan(n / r / 60) / D, near: 58, far: 62 }), items: [Object.assign(S.earthBall([0, 0, 0], 1), { air: 0 })],
        sun: unit(add(add(S.scale(e, s[0]), m, s[1]), u, s[2])), shadow: 0, amb: 0.2, shine: 0, cover: 0.4, night: 0.8 });
      c.ground = 'ball'; if (S.ready) GLOBES[key] = c; else ctx.canvas.waits = true;
    }
    ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(c, x - n, y - n, 2 * n, 2 * n); ctx.restore(); return true;
  };
  /* This round body is a photograph: what is drawn wholly on it from now on keeps its night colours (docs/lesson.md). Call it in every draw. */
  var SEALS = {}; function seal(g) { var c = SEALS[g]; if (!c) { c = SEALS[g] = document.createElement('canvas'); c.width = c.height = 1; c.ground = g; } return c; }      /* one pixel: it only marks, and no corner of it is cut on a page (corners() in EMBED_JS) */
  S.onBall = function (ctx, x, y, r) { ctx.drawImage(seal('ball'), x - r, y - r, 2 * r, 2 * r); };
  /* the same for a dark rectangle of a scene, such as the inside of an open box */
  S.onBox = function (ctx, x, y, w, h) { ctx.drawImage(seal('map'), x, y, w, h); };
  /* stars that stand still in space while the camera turns; q turns the sky */
  var SKY = null;
  S.stars = function (ctx, cam, o) {
    o = o || {}; if (!SKY) { SKY = []; var s = 7, r = function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; for (var k = 0; k < 900; k++) { var z = r() * 2 - 1, a = r() * 6.283, c = Math.sqrt(1 - z * z); SKY.push([[c * Math.cos(a), c * Math.sin(a), z], Math.pow(r(), 5) * 1.5 + 0.35, r()]); } }
    ctx.save(); ctx.beginPath(); ctx.rect(cam.o.x, cam.o.y, cam.o.w, cam.o.h); ctx.clip();
    SKY.forEach(function (s) { var d = o.q ? spin(o.q, s[0]) : s[0], p = cam.at(add(cam.eye, d, 1000)); if (!p) return; ctx.globalAlpha = Math.min(1, 0.25 + s[1] * 0.55) * (o.a == null ? 1 : o.a); ctx.fillStyle = s[2] > 0.8 ? '#ffe2c4' : s[2] < 0.25 ? '#c9dcff' : '#ffffff'; ctx.beginPath(); ctx.arc(p[0], p[1], s[1], 0, 7); ctx.fill(); });
    ctx.restore();
  };
  /* ---- words and arrows over the picture ---- */
  S.arrow = function (ctx, cam, a, b, color, w, dash) { var p = cam.at(a), q = cam.at(b); if (p && q && Math.hypot(p[0] - q[0], p[1] - q[1]) > 3) window.ApolloKit.arrow(ctx, p[0], p[1], q[0], q[1], color, w || 2.5, dash); return q; };
  S.path = function (ctx, cam, pts, color, w, dash) { ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); ctx.beginPath(); var on = false; pts.forEach(function (p) { var q = p && cam.at(p); if (!q) { on = false; return; } if (on) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); on = true; }); ctx.stroke(); ctx.restore(); };
  /* a word on a dark pill, kept inside the picture; from = the point it belongs to (a thin line leads there) */
  S.tag = function (ctx, text, x, y, color, o) {
    o = o || {}; var K = window.ApolloKit; ctx.save(); ctx.font = o.font || K.SMALL; var tw = ctx.measureText(text).width, W = tw + 16, Hh = o.h || 22, al = o.align || 'center', x0 = al === 'center' ? x - W / 2 : al === 'right' ? x - W : x, B = o.box || [2, 2, 1e4, 1e4];
    x0 = Math.max(B[0], Math.min(B[2] - W, x0)); y = Math.max(B[1] + Hh / 2, Math.min(B[3] - Hh / 2, y));
    if (o.from) { var fx = Math.max(x0, Math.min(x0 + W, o.from[0])), fy = o.from[1] > y ? y + Hh / 2 : y - Hh / 2; if (Math.abs(o.from[1] - y) < Hh / 2) { fy = y; fx = o.from[0] > x0 + W / 2 ? x0 + W : x0; } ctx.strokeStyle = color; ctx.globalAlpha = 0.8; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(o.from[0], o.from[1]); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(o.from[0], o.from[1], 2.6, 0, 7); ctx.fill(); }
    ctx.fillStyle = 'rgba(7,13,24,.78)'; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x0, y - Hh / 2, W, Hh, Hh / 2); else ctx.rect(x0, y - Hh / 2, W, Hh); ctx.fill(); if (o.line !== false) { ctx.strokeStyle = color; ctx.globalAlpha = 0.45; ctx.lineWidth = 1; ctx.stroke(); }
    ctx.restore(); K.text(ctx, text, x0 + W / 2, y + 0.5, color, o.font || K.SMALL, 'center', true); return [x0, y - Hh / 2, W, Hh];
  };
  /* a disc for the Sun, far away in the direction d */
  S.sun = function (ctx, cam, d, r) { var p = cam.at(add(cam.eye, unit(d), 900)); if (!p) return null; var g = ctx.createRadialGradient(p[0], p[1], r * 0.4, p[0], p[1], r * 5); g.addColorStop(0, 'rgba(255,246,222,1)'); g.addColorStop(0.18, 'rgba(255,226,150,.62)'); g.addColorStop(0.5, 'rgba(255,196,90,.13)'); g.addColorStop(1, 'rgba(255,190,80,0)'); ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0], p[1], r * 5, 0, 7); ctx.fill(); ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.fill(); ctx.restore(); return p; };
})();
