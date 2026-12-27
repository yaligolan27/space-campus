/* "Our satellite" in three dimensions, for the simulations and the films of chapters 4 to 7 of הנדסת חלל (chapters 5 to 7 hold a
   symbolic link to this file). One hidden WebGL canvas draws a scene: the satellite with all its parts, the Earth from NASA's Blue
   Marble, sunlight and shadows. The figure copies the picture into its own 2D canvas and writes words and arrows over it.
   Without WebGL the same scene is worked out dot by dot (see "without WebGL"), so every figure shows the same thing.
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
  /* WIDE: how much of a pattern one dot of the picture covers. Tiles and creases that are finer than a dot would flicker on a small satellite, so a line
     between two tiles (net) covers as much of a dot as it does, and a crease that is too fine fades out (fine) */
  var FS = '#ifdef GL_OES_standard_derivatives\n#extension GL_OES_standard_derivatives:enable\n#define WIDE(x) fwidth(x)\n#else\n#define WIDE(x) ((x)*0.)\n#endif\n' +
    'precision highp float;varying vec3 w,nn,lp,op;varying vec2 uv;uniform vec3 eye,sun,col,em,ed,rim;uniform float metal,rough,alpha,pat,amb,el,sh,cs,nite,cov;uniform vec2 rep;uniform vec3 pu,pv;uniform mat4 L;uniform sampler2D day,cloud,shade,pic;' +
    'float h1(vec3 p){p=fract(p*.3183099+vec3(.1,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}' +
    'float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}' +
    'vec3 gr(vec3 x){float e=.06,a=vn(x);return vec3(vn(x+vec3(e,0,0))-a,vn(x+vec3(0,e,0))-a,vn(x+vec3(0,0,e))-a)/e;}' +
    'float net(vec2 g,float l){vec2 q=max(WIDE(g),.002),a=g+.5*(l+q),b=a-q,i=(floor(a)+min(fract(a)/l,1.)-floor(b)-min(fract(b)/l,1.))*l/q;return 1.-(1.-i.x)*(1.-i.y);}' +
    'float fine(float o){return 1.-smoothstep(.7,1.6,o);}' +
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
    'if(pat>.5&&pat<1.5){float o=length(WIDE(op));vec3 g=gr(op*9.)*.4*fine(o*9.)+gr(op*23.)*.34*fine(o*23.)+gr(op*51.)*.14*fine(o*51.);n=normalize(n+g-n*dot(g,n));k=1.03+.22*(vn(op*31.)-.5)*fine(o*31.);float ta=net(uv*rep,.028);c=mix(c,c*.62,ta);ro=mix(ro,.55,ta);}' +      /* crinkled foil with taped seams */
    'if(pat>1.5&&pat<2.5){vec2 g=uv*rep,q=WIDE(g);float li=net(g,.07);k=1.+.2*(h1(vec3(floor(g),3.))-.5)*fine(max(q.x,q.y)*2.);float bus=net(vec2(g.x*2.,.5),.03)*.35;c=mix(c*k,vec3(.55,.62,.72),max(li*.75,bus*.4));k=1.;ro=mix(.18,.6,li);me=mix(.55,.2,li);}' +      /* solar cells */
    'if(pat>3.5&&pat<4.5){vec2 g=uv*rep,q=WIDE(g);c=mix(c,c*.55,net(g,.07));k=1.+.1*(h1(vec3(floor(g),7.))-.5)*fine(max(q.x,q.y)*2.);}' +      /* radiator tiles */
    'if(pat>4.5&&pat<5.5){float a=fract(uv.x*rep.x);c=mix(c,c*.35,step(.5,a));}' +                /* sectors, to see a wheel turn */
    'if(pat>5.5&&pat<6.5){float r=clamp(1.-max(dot(n,-v),0.),0.,1.);c=mix(vec3(.02,.03,.07),vec3(.32,.16,.55),r);me=.9;ro=.06;}' +        /* glass */
    'if(pat>6.5&&pat<7.5){float f=pow(max(dot(n,-v),0.),1.4);gl_FragColor=vec4(pow(col+em,vec3(1./2.2)),1.)*alpha*f*(1.-clamp(uv.y*rep.y,0.,1.));return;}' +        /* a plume or a beam: fades out along its length */
    'c=pow(c,vec3(2.2))*k;float nl=max(dot(n,sun),0.),s=lit(lp);vec3 hv=normalize(sun-v);float gl=2./(ro*ro*ro*ro+.0008)-2.;float bp=pow(max(dot(n,hv),0.),gl)*(gl+8.)/32.;' +
    'vec3 f0=mix(vec3(.045),c,me),fr=f0+(1.-f0)*pow(1.-max(dot(n,-v),0.),5.)*(1.-ro);vec3 di=c*(1.-me);' +
    'vec3 o=di*nl*s*2.6+min(bp,14.)*fr*nl*s*2.2;o+=di*(amb+el*.55*max(dot(n,ed),0.)*vec3(.7,.85,1.));o+=env(reflect(v,n),v)*fr*(1.-ro*.6)*1.7+c*me*amb*.5;' +
    'o+=rim*pow(1.-max(dot(n,-v),0.),2.2);o+=em;o=1.-exp(-o*1.25);gl_FragColor=vec4(pow(o,vec3(1./2.2)),1.)*alpha;}';
  var DS = 'precision highp float;varying vec3 lp;void main(){float z=lp.z*.5+.5;vec4 e=fract(z*vec4(1.,255.,65025.,16581375.));e-=e.yzww*vec4(1./255.,1./255.,1./255.,0.);gl_FragColor=e;}';
  var G = null, tried = false, buf = {}, dir = null, born = 0;
  function flat(m) { return new Float32Array(m); }
  function open() {
    if (tried) return G; tried = true; born = Date.now();
    try {
      var c = document.createElement('canvas'); c.width = 64; c.height = 64;
      var g = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true, preserveDrawingBuffer: true }); if (!g) { if (dir) pictures(); return null; } g.getExtension('OES_standard_derivatives');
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
      c.addEventListener('webglcontextlost', function () { if (G && G.c === c) fell(); });
    } catch (e) { G = null; if (window.console) console.warn('Sat3: ' + e.message); }
    if (dir) pictures(); return G;
  }
  /* The graphics card let go of the painter: a computer that slept, a phone that needed its memory, more painters than a browser keeps. What stands on the
     drawings stays, and the next picture gets a new one. One that lived less than ten seconds is not made again, and the code paints by itself (soft) */
  function fell() { G = null; buf = {}; tried = Date.now() - born < 1e4; }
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
      Campus.picture(dir + q[1], function (im) { pics[q[0]] = pot(im); set(q[0], pics[q[0]]); if (pics.day && pics.cloud) { S.ready = true; here(waiting); } });
    });
  }
  S.photos = function (d) { dir = d; if (tried) pictures(); Object.keys(shots).forEach(fetchShot); };
  /* Photographs of the ground from satellites (campus/assets/ground/), for a flat piece of the Earth under the satellite and for what the
     camera sees. S.shot(name) gives the picture when it has come, and null until then; fn is called when it comes. */
  var shots = {};
  function fetchShot(n) {
    var q = shots[n]; if (q.im || !dir) return;
    Campus.insist(function (no) {
      q.im = new Image(); q.im.onload = function () { q.ok = true; here(q.on); }; q.im.onerror = no; q.im.src = dir + '../../ground/' + n + '.webp';
    });
  }
  S.shot = function (n, fn) { var q = shots[n] || (shots[n] = { on: [] }); if (!q.ok) wait(q.on, fn); fetchShot(n); return q.ok ? q.im : null; };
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
  S.onPhotos = function (f) { wait(waiting, f); };
  /* Whoever is painted while a file is on its way is painted once more when it is here: wait and here in engine/campus.js. An engine that a browser kept from before does not know them */
  function wait(list, fn) { if (Campus.wait) Campus.wait(list, fn); else if (fn && list.indexOf(fn) < 0) list.push(fn); }
  function here(list) { if (Campus.here) Campus.here(list); else list.splice(0).forEach(function (f) { f(); }); }
  if (window.Campus && Campus.photos) { var was = Campus.photos; Campus.photos = function (d) { S.photos(d); return was(d); }; }
  function coast() {
    if (S.coast !== undefined) return S.coast; S.coast = null; var K = window.ApolloKit; if (!K || !K.map) return null;
    var c = document.createElement('canvas'); c.width = 1024; c.height = 512; var x = c.getContext('2d'), C = { bg: '#0d1b2c', bg2: '#123a63', line: '#3c6f8f', text: '#cfe0ee', muted: '#5b87a8', a: '#6aa9e9', b: '#e9925e', c: '#7ccf9b', d: '#b79cf0', e: '#e97a9b', you: '#ffcf6b' };
    x.fillStyle = '#123a63'; x.fillRect(0, 0, 1024, 512); try { K.map(x, 0, 0, 1024, 512, C, { grid: false }); } catch (e) {} return (S.coast = c);
  }
  function mesh(name) {
    if (buf[name]) return buf[name]; var a = flat(SH[name]()), b = { a: a, n: a.length / 8, far: 0 }; for (var k = 0; k < a.length; k += 8) b.far = Math.max(b.far, Math.sqrt(a[k] * a[k] + a[k + 1] * a[k + 1] + a[k + 2] * a[k + 2]));      /* far: how far from its middle it reaches */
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
  /* A body that was made elsewhere comes as a file of points and triangles (campus/assets/ground/<name>.bin; tools/figures3d/webb.py writes one). S.model(name, fn)
     answers true when it has come: each of its parts is then a shape by the name <name>-<part>, in metres. Until then it answers false, and fn is called when it comes. */
  var bodies = {};
  S.model = function (n, fn) {
    var q = bodies[n] || (bodies[n] = { on: [] }); if (q.ok) return true; wait(q.on, fn);
    if (!q.asked && dir && Campus.bytes) { q.asked = true; Campus.bytes(dir + '../../ground/' + n + '.bin', function (b) { parts(n, b); q.ok = true; here(q.on); }); }
    return false;
  };
  function parts(n, buf) {
    var u = new Uint8Array(buf), at = u.indexOf(10) + 1, head = JSON.parse(String.fromCharCode.apply(null, u.subarray(0, at)));
    head.forEach(function (p) {
      var V = new Int16Array(buf, at, p.v * 3), T = new Uint16Array(buf, at + p.v * 6, p.t * 3), a = null; at += p.v * 6 + p.t * 6;
      SH[n + '-' + p.n] = function () { return a || (a = faces(V, T, p)); };
    });
  }
  /* the normal of a corner is the mean of the faces around its point, of those that turn away from its own face by less than p.soft degrees */
  function faces(V, T, p) {
    var k, i, j, m, P = new Float32Array(V.length), A = new Float32Array(T.length), N = new Float32Array(T.length), first = new Uint32Array(p.v + 1), on = new Uint32Array(T.length), c = Math.cos(p.soft * D), o = new Float32Array(T.length * 8);
    for (k = 0; k < V.length; k++) P[k] = p.lo[k % 3] + (V[k] + 32768) / 65535 * (p.hi[k % 3] - p.lo[k % 3]);
    for (k = 0; k < T.length; k += 3) {
      var a = T[k] * 3, b = T[k + 1] * 3, d = T[k + 2] * 3, n = cross([P[b] - P[a], P[b + 1] - P[a + 1], P[b + 2] - P[a + 2]], [P[d] - P[a], P[d + 1] - P[a + 1], P[d + 2] - P[a + 2]]), l = len(n) || 1;
      for (i = 0; i < 3; i++) { A[k + i] = n[i]; N[k + i] = n[i] / l; first[T[k + i] + 1]++; }
    }
    for (k = 0; k < p.v; k++) first[k + 1] += first[k]; var next = first.slice(); for (k = 0; k < T.length; k++) on[next[T[k]]++] = k - k % 3;
    for (k = 0; k < T.length; k++) {
      var f = k - k % 3, x = 0, y = 0, z = 0, v = T[k]; for (j = first[v]; j < first[v + 1]; j++) { m = on[j]; if (N[m] * N[f] + N[m + 1] * N[f + 1] + N[m + 2] * N[f + 2] >= c) { x += A[m]; y += A[m + 1]; z += A[m + 2]; } }
      l = Math.sqrt(x * x + y * y + z * z) || 1; o.set([P[v * 3], P[v * 3 + 1], P[v * 3 + 2], x / l, y / l, z / l, P[v * 3], P[v * 3 + 1]], k * 8);
    }
    return o;
  }

  /* ---- the camera ---- */
  /* o: { eye, at, up, fov (degrees, the height of the picture), w, h, x, y, shift: [sx, sy] in shares of the picture } */
  S.camera = function (o) {
    var f = unit(add(o.at || [0, 0, 0], o.eye, -1)), up = o.up || [0, 0, -1], r = unit(cross(f, up)), u = cross(r, f), t = Math.tan((o.fov || 30) * D / 2), as = o.w / o.h, n = o.near || 0.05, far = o.far || 600, sx = (o.shift || [0, 0])[0], sy = (o.shift || [0, 0])[1];
    if (as < 1) t = t / as * (o.fit == null ? 1 : o.fit);      /* on a tall picture the width decides */
    var e = o.eye, V = [r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -dot(r, e), -dot(u, e), dot(f, e), 1];
    var P = [1 / (t * as), 0, 0, 0, 0, 1 / t, 0, 0, -2 * sx, 2 * sy, -(far + n) / (far - n), -1, 0, 0, -2 * far * n / (far - n), 0];
    var cam = { eye: e, f: f, r: r, u: u, VP: mm(P, V), o: o, k: [t * as, t, sx, sy] };      /* k: half the width and half the height that are seen at a distance of 1, and the shift */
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
  /* The matrix of the camera, with its depth measured from just before the nearest thing. The graphics card counts depth in steps that grow with
     the distance over the near end: measured from the camera itself, a satellite seen from 60 metres had its solar cells, which lie a millimetre
     over their plate, half inside it. */
  function deep(s, items) {
    var o = s.cam.o, e = s.cam.eye, V = s.cam.VP.slice(), far = o.far || 600, n = Infinity, k;
    items.forEach(function (i) { var M = i.M; n = Math.min(n, dot(add([M[12], M[13], M[14]], e, -1), s.cam.f) - mesh(i.m).far * Math.max(len([M[0], M[1], M[2]]), len([M[4], M[5], M[6]]), len([M[8], M[9], M[10]]))); });
    n = Math.min(far / 2, Math.max(o.near || 0.05, n * 0.98)); for (k = 0; k < 4; k++) V[2 + 4 * k] = V[3 + 4 * k] * (far + n) / (far - n); V[14] -= 2 * far * n / (far - n); return V;
  }
  /* s: { cam, items, sun: direction to the Sun, amb: light without a source (0.1 to 0.3), earth: direction to the Earth, shine: 0..1,
     shadow: half the size of the shadowed area in metres (0 = none), around: its middle. On the Earth: clouds: how far they moved (0..1),
     cover: how thick they are (1 = as they are, 0 = none, where the land has to be read), night: how dark the night side is (0..1) } */
  S.draw = function (ctx, s) {
    var o = s.cam.o; if (below(s)) Campus.scene(ctx, o.x, o.y, o.w, o.h); if (G && G.g.isContextLost()) fell(); open();
    var sun = unit(s.sun || [0.4, 0.5, -0.8]), items = s.items.filter(function (i) { return i && (i.a == null || i.a > 0.003); }), R = s.shadow == null ? 2.6 : s.shadow, L = mat([0, 0, 0]);
    if (!S.ready && items.some(function (i) { return i.k === 3; })) wait(waiting);
    if (R) {
      var c0 = s.around || [0, 0, 0], q = Math.abs(sun[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1], lx = unit(cross(q, sun)), ly = cross(sun, lx), F = R * 4;
      L = [lx[0] / R, ly[0] / R, -sun[0] / F, 0, lx[1] / R, ly[1] / R, -sun[1] / F, 0, lx[2] / R, ly[2] / R, -sun[2] / F, 0, -dot(lx, c0) / R, -dot(ly, c0) / R, dot(sun, c0) / F, 1];
    }
    if (!G) return soft(ctx, s, items, sun, R ? L : null);
    var g = G.g, m = ctx.getTransform ? ctx.getTransform() : { a: 1, d: 1 }, z = Math.min(2.5, Math.max(1, Math.abs(m.a) || 1)), W = Math.max(2, Math.round(o.w * z)), H = Math.max(2, Math.round(o.h * z));
    if (G.c.width < W || G.c.height < H) { G.c.width = Math.max(G.c.width, W); G.c.height = Math.max(G.c.height, H); }
    if (!pics.day && !G.drawn) { G.drawn = true; if (coast()) set('day', coast()); }
    /* the Earth: its ball is a hair larger than it is, so that its flat faces reach the edge everywhere, and the edge itself is painted as a circle, with a thin layer of air above it (air: 0 = without) */
    items = items.reduce(function (list, i) {
      if (i.k !== 3) { list.push(i); return list; }
      var mid = [i.M[12], i.M[13], i.M[14]], r = len([i.M[0], i.M[1], i.M[2]]), to = add(mid, s.cam.eye, -1), px = Math.sqrt(Math.max(1e-9, dot(to, to) - r * r)) * 2 * s.cam.k[1] / H, air = i.air !== 0;
      list.push(Object.assign({}, i, { m: 'globe', M: mm(i.M, mat([0, 0, 0], null, 1.0004 + 2 * px / r)), pu: mid, rep: [r, air ? -px : px] })); if (air) list.push({ m: 'ball', k: 11, M: mm(i.M, mat([0, 0, 0], null, 1.03 + 2 * px / r)), pu: mid, rep: [r, px], a: i.a, noShadow: true }); return list;
    }, []);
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
    g.uniformMatrix4fv(P.u('V'), false, flat(deep(s, items))); g.uniformMatrix4fv(P.u('L'), false, flat(L)); g.uniform3fv(P.u('eye'), s.cam.eye); g.uniform3fv(P.u('sun'), sun); g.uniform3fv(P.u('ed'), unit(s.earth || [0, 0, 1]));
    g.uniform1f(P.u('el'), s.shine == null ? 0.35 : s.shine); g.uniform1f(P.u('amb'), s.amb == null ? 0.16 : s.amb); g.uniform1f(P.u('sh'), R ? 1 : 0); g.uniform1f(P.u('cs'), s.clouds || 0); g.uniform1f(P.u('nite'), s.night == null ? 1 : s.night); g.uniform1f(P.u('cov'), s.cover == null ? 1 : s.cover);
    function one(i) {
      var photo = i.k > 7 && i.k !== 11, tx = photo ? i.k === 10 ? wideTex(i.pic) : shotTex(i.pic) : null; if ((i.k === 8 || i.k === 10) && !tx) return;      /* until the picture of a body has come, the body has its plain colour c */
      if (tx) { g.activeTexture(g.TEXTURE3); g.bindTexture(g.TEXTURE_2D, tx); g.uniform1i(P.u('pic'), 3); g.activeTexture(g.TEXTURE0); g.uniform3fv(P.u('pu'), i.pu || [1, 0, 0]); g.uniform3fv(P.u('pv'), i.pv || [0, 1, 0]); }
      if (i.k === 3 || i.k === 11) g.uniform3fv(P.u('pu'), i.pu);
      var b = mesh(i.m), M = i.M; geo(b); g.uniformMatrix4fv(P.u('M'), false, flat(M)); g.uniformMatrix3fv(P.u('N'), false, flat(normalOf(M))); g.uniform3fv(P.u('sz'), i.sz || [len([M[0], M[1], M[2]]), len([M[4], M[5], M[6]]), len([M[8], M[9], M[10]])]);
      g.uniform3fv(P.u('col'), hex((i.k === 9 || i.k === 12) && tx ? i.tint || '#ffffff' : i.c || '#cccccc')); g.uniform3fv(P.u('em'), i.e ? hex(i.e).map(function (v) { return Math.pow(v, 2.2) * (i.ek == null ? 0.8 : i.ek); }) : [0, 0, 0]); g.uniform3fv(P.u('rim'), i.rim ? hex(i.rim) : [0, 0, 0]);
      g.uniform1f(P.u('metal'), i.metal || 0); g.uniform1f(P.u('rough'), i.k === 12 && tx ? i.glint || 300 : i.r == null ? 0.6 : i.r); g.uniform1f(P.u('alpha'), i.a == null ? 1 : i.a); g.uniform1f(P.u('pat'), (i.k === 9 || i.k === 12) && !tx ? 0 : i.k || 0); g.uniform2fv(P.u('rep'), i.rep || [1, 1]);
      if (i.k === 3 || i.k === 11) g.enable(g.CULL_FACE); g.drawArrays(g.TRIANGLES, 0, b.n); g.disable(g.CULL_FACE);
    }
    g.disable(g.BLEND); g.depthMask(true); items.forEach(function (i) { if ((i.a == null || i.a >= 1) && i.k !== 7 && i.k !== 8 && i.k !== 11) one(i); });
    var glass = items.filter(function (i) { return i.a != null && i.a < 1 || i.k === 7 || i.k === 8 || i.k === 11; }).map(function (i) { return [dot(add([i.M[12], i.M[13], i.M[14]], s.cam.eye, -1), s.cam.f), i]; }).sort(function (a, b) { return b[0] - a[0]; });
    if (glass.length) { g.enable(g.BLEND); g.depthMask(false); glass.forEach(function (q) { g.blendFunc(g.ONE, q[1].k === 7 ? g.ONE : g.ONE_MINUS_SRC_ALPHA); one(q[1]); }); g.depthMask(true); g.disable(g.BLEND); }
    ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(G.c, 0, G.c.height - H, W, H, o.x, o.y, o.w, o.h); ctx.restore();
    return true;
  };
  /* ---- without WebGL ---- */
  /* A browser can refuse to draw in three dimensions: a computer without a graphics card, a rule of an organisation, a card that fell. The
     same scene is then worked out here dot by dot, on a canvas of its own: what stands in front of what (a depth for every dot), sunlight and
     its shadows, the photographs of the Earth and of the ground. It is the light of the shader above, worked out at the corners of the faces
     and spread between them. */
  var soft = (function () {
    var SIDE = 512, NEAR = 0.02, F = 27, P = new Float64Array(3 * F), W = 0, H = 0, can = null, pen, im, px, far, dark, tone, lin, foil, maps = {};
    var ex, ey, ez, fx, fy, fz, rx, ry, rz, ux, uy, uz, mx, my, kx, ky, sx, sy, sz, gx, gy, gz, AM, EL, L, R, veil;      /* the camera; the Sun (s) and the Earth (g) as directions; the light */
    var tr = 0, tg = 0, tb = 0, mu = 0, mv = 0;
    function begin(w, h) {
      var k, j;
      if (!can) {
        can = document.createElement('canvas'); can.ground = ''; pen = can.getContext('2d'); dark = new Float32Array(SIDE * SIDE); tone = new Uint8Array(2049); lin = new Float32Array(256);
        for (k = 0; k < 2049; k++) tone[k] = Math.round(255 * Math.pow(1 - Math.exp(-k / 512 * 1.25), 1 / 2.2)); for (k = 0; k < 256; k++) lin[k] = Math.pow(k / 255, 2.2);
      }
      if (W !== w || H !== h) { can.width = W = w; can.height = H = h; im = pen.createImageData(w, h); px = im.data; far = new Float32Array(w * h); } else { px.fill(0); far.fill(0); }
    }
    function step(a, b, v) { v = v <= a ? 0 : v >= b ? 1 : (v - a) / (b - a); return v * v * (3 - 2 * v); }
    /* crinkled foil: a square metre of it, how bright every four millimetres are */
    function crinkle() {
      if (foil) return foil; foil = new Float32Array(65536); var s = 7, r = function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
      [[9, 0.62], [23, 0.4], [51, 0.2]].forEach(function (q) {
        var n = q[0], g = [], k, x, y; for (k = 0; k < n * n; k++) g.push(r());
        for (y = 0; y < 256; y++) for (x = 0; x < 256; x++) { var u = x / 256 * n, v = y / 256 * n, i = u | 0, j = v | 0, a = u - i, b = v - j, i1 = (i + 1) % n, j1 = (j + 1) % n; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
          foil[y * 256 + x] += q[1] * ((g[j * n + i1] - g[j * n + i]) * (1 - b) + (g[j1 * n + i1] - g[j1 * n + i]) * b + 0.6 * ((g[j1 * n + i] - g[j * n + i]) * (1 - a) + (g[j1 * n + i1] - g[j * n + i1]) * a)); }
      });
      for (var k = 0; k < 65536; k++) foil[k] = Math.max(0.28, Math.min(2.2, 1 + foil[k] * 1.5)); return foil;
    }
    /* a photograph as numbers, in the size that is asked for */
    function map(key, src, w, h) {
      if (maps[key] && maps[key].src === src) return maps[key]; var c = document.createElement('canvas'), x; c.width = w; c.height = h; x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, w, h);
      return (maps[key] = { src: src, w: w, h: h, d: x.getImageData(0, 0, w, h).data });
    }
    /* A photograph that stands small in the picture is read from a smaller copy of itself, about one dot for one dot: read from the large one it
       would flicker. n: the side of its largest copy, share: how much of that side one dot of the picture covers */
    function copy(i, n, share) { while (n > 32 && n * share > 1.5) n /= 2; return map(i.pic + ' ' + n, i.im, n, n); }
    /* its colour at a point, between the four nearest dots: tr, tg, tb, 0 to 255. round: the picture goes on from its other side */
    function pick(t, u, v, round) {
      var d = t.d, w = t.w, h = t.h, x = u * w - 0.5, y = v * h - 0.5, i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, i1 = i + 1, j1 = j + 1;
      if (round) { i = (i % w + w) % w; i1 = (i1 % w + w) % w; } else { i = i < 0 ? 0 : i >= w ? w - 1 : i; i1 = i1 < 0 ? 0 : i1 >= w ? w - 1 : i1; } j = j < 0 ? 0 : j >= h ? h - 1 : j; j1 = j1 < 0 ? 0 : j1 >= h ? h - 1 : j1;
      var p = (j * w + i) * 4, q = (j * w + i1) * 4, r = (j1 * w + i) * 4, s = (j1 * w + i1) * 4, A = (1 - a) * (1 - b), B = a * (1 - b), C = (1 - a) * b, D = a * b;
      tr = d[p] * A + d[q] * B + d[r] * C + d[s] * D; tg = d[p + 1] * A + d[q + 1] * B + d[r + 1] * C + d[s + 1] * D; tb = d[p + 2] * A + d[q + 2] * B + d[r + 2] * C + d[s + 2] * D;
    }
    /* a mirror (k: 12) at the place x, y, z, where it looks to nx, ny, nz: the point of its picture that is seen in it there (mu, mv), and how much the Sun glints */
    function mirror(i, x, y, z, nx, ny, nz) {
      x -= ex; y -= ey; z -= ez; var l = Math.sqrt(x * x + y * y + z * z) || 1, m = 2 * (x * nx + y * ny + z * nz) / (nx * nx + ny * ny + nz * nz || 1); x = (x - m * nx) / l; y = (y - m * ny) / l; z = (z - m * nz) / l; l = x * gx + y * gy + z * gz;
      var qx = x - l * gx, qy = y - l * gy, qz = z - l * gz; m = 0.5 * Math.min(1, Math.acos(l < -1 ? -1 : l > 1 ? 1 : l) / 1.5708) / Math.max(1e-4, Math.sqrt(qx * qx + qy * qy + qz * qz)); mu = 0.5 + m * (qx * i.pu[0] + qy * i.pu[1] + qz * i.pu[2]); mv = 0.5 + m * (qx * i.pv[0] + qy * i.pv[1] + qz * i.pv[2]);
      l = x * sx + y * sy + z * sz; return l > 0 ? Math.pow(l, i.glint) * 255 : 0;
    }
    /* one dot of the picture; colours 0 to 255, a: how full it is, add: light on top of what is there */
    function put(n, r, g, b, a, add) {
      var p = n * 4, o = add ? 1 : 1 - a; veil = true;
      px[p] = r * a + px[p] * o; px[p + 1] = g * a + px[p + 1] * o; px[p + 2] = b * a + px[p + 2] * o; px[p + 3] = 255 * a + px[p + 3] * o;
    }
    /* does the Sun reach this place in the light? 1 = all of it */
    function lit(x, y, z) {
      x = (x * 0.5 + 0.5) * SIDE; y = (y * 0.5 + 0.5) * SIDE; z = z * 0.5 + 0.496; if (!(x > 1 && y > 1 && x < SIDE - 1 && y < SIDE - 1)) return 1;
      var a = (x - 0.7) | 0, b = (x + 0.7) | 0, c = ((y - 0.7) | 0) * SIDE, d = ((y + 0.7) | 0) * SIDE; return ((z <= dark[c + a] ? 1 : 0) + (z <= dark[c + b] ? 1 : 0) + (z <= dark[d + a] ? 1 : 0) + (z <= dark[d + b] ? 1 : 0)) * 0.25;
    }
    /* what a face is made of: its colour, and the second colour of its pattern */
    function matter(c, me, ro) { var g = 2 / (ro * ro * ro * ro + 0.0008) - 2; return { c: c.map(function (v) { return Math.pow(v, 2.2); }), me: me, ro: ro, g: g, gk: (g + 8) / 32 }; }
    function look(i, photo) {
      var c = hex(photo ? i.tint || '#ffffff' : i.c || '#cccccc'), me = i.metal || 0, ro = i.r == null ? 0.6 : i.r, k = i.k, by = function (v) { return c.map(function (q) { return q * v; }); };
      if (k === 1) return [matter(c, me, ro), matter(by(0.62), me, 0.55)];
      if (k === 2) return [matter(c, 0.55, 0.18), matter(c.map(function (q, n) { return q * 0.25 + [0.55, 0.62, 0.72][n] * 0.75; }), 0.2, 0.6)];
      if (k === 4) return [matter(c, me, ro), matter(by(0.55), me, ro)]; if (k === 5) return [matter(c, me, ro), matter(by(0.35), me, ro)]; if (k === 6) return [matter(c, 0.9, 0.06)];
      return [matter(c, me, ro)];
    }
    /* the light on one corner (n: where it stands in P), from all around and from the Sun, for the material q: written from P[n + to] */
    function light(n, to, q, i) {
      var x = P[n + 6], y = P[n + 7], z = P[n + 8], vx = P[n + 3] - ex, vy = P[n + 4] - ey, vz = P[n + 5] - ez, l = Math.sqrt(vx * vx + vy * vy + vz * vz) || 1; vx /= l; vy /= l; vz /= l;
      var nv = -(x * vx + y * vy + z * vz), nl = x * sx + y * sy + z * sz, ng = x * gx + y * gy + z * gz, c = q.c, k, f5, bp = 0; if (nv < 0) nv = 0; if (nl < 0) nl = 0; if (ng < 0) ng = 0;
      if (i.k === 6) { f5 = 1 - nv; c = [Math.pow(0.02 + 0.3 * f5, 2.2), Math.pow(0.03 + 0.13 * f5, 2.2), Math.pow(0.07 + 0.48 * f5, 2.2)]; }
      if (nl > 0) { var hx = sx - vx, hy = sy - vy, hz = sz - vz, h = Math.sqrt(hx * hx + hy * hy + hz * hz) || 1, nh = (x * hx + y * hy + z * hz) / h; if (nh > 0) bp = Math.min(14, Math.pow(nh, q.g) * q.gk); }
      f5 = 1 - nv; f5 = f5 * f5 * f5 * f5 * f5 * (1 - q.ro);
      var ax = vx + 2 * nv * x, ay = vy + 2 * nv * y, az = vz + 2 * nv * z, e = step(-0.35, 0.95, ax * gx + ay * gy + az * gz) * EL * 0.75, w = -(ax * vx + ay * vy + az * vz), s = ax * sx + ay * sy + az * sz;
      w = ((w > 0 ? w * w * 0.5 : 0) + 0.14 + (s > 0 ? 0.5 * s * s * s * s : 0)) * AM * 4.5; s = (1 - q.ro * 0.6) * 1.7;
      for (k = 0; k < 3; k++) {
        var f0 = 0.045 + (c[k] - 0.045) * q.me, fr = f0 + (1 - f0) * f5, di = c[k] * (1 - q.me), v = k === 0 ? 0.05 + 0.55 * e + w : k === 1 ? 0.058 + 0.72 * e + 0.96 * w : 0.08 + e + 0.9 * w;
        P[n + to + k] = di * (AM + EL * 0.55 * ng * (k === 0 ? 0.7 : k === 1 ? 0.85 : 1)) + v * fr * s + c[k] * q.me * AM * 0.5 + i.glow[k] + (i.edge ? i.edge[k] * Math.pow(1 - nv, 2.2) : 0);
        P[n + to + 3 + k] = nl * (di * 2.6 + bp * fr * 2.2);
      }
    }
    var ROUND = { box: 1, rod: 1, ball: 1, ring: 1 };      /* closed shapes: a face that is turned away is behind the others */
    /* one face: a = eight numbers for every corner, i0 to i2 = where the three corners begin, i = the part it belongs to */
    function face(a, i0, i1, i2, i, deep) {
      var M = i.at, N = i.N, k, j, n, back = 0, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, x, y, z, dx, dy, dz, w;
      for (k = 0; k < 3; k++) {
        j = k === 0 ? i0 : k === 1 ? i1 : i2; n = k * F; x = a[j]; y = a[j + 1]; z = a[j + 2];
        P[n + 3] = dx = M[0] * x + M[4] * y + M[8] * z + M[12]; P[n + 4] = dy = M[1] * x + M[5] * y + M[9] * z + M[13]; P[n + 5] = dz = M[2] * x + M[6] * y + M[10] * z + M[14];
        dx -= ex; dy -= ey; dz -= ez; w = dx * fx + dy * fy + dz * fz; if (w < NEAR) { back++; continue; }
        P[n + 2] = 1 / w; P[n] = x = mx + (dx * rx + dy * ry + dz * rz) / w * kx; P[n + 1] = y = my - (dx * ux + dy * uy + dz * uz) / w * ky;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
      if (back) { if (back < 3 && deep < 6) split(a, i0, i1, i2, i, deep); return; }
      if (x1 <= 0 || y1 <= 0 || x0 >= W || y0 >= H || Math.ceil(x0 - 0.5) >= Math.ceil(x1 - 0.5) || Math.ceil(y0 - 0.5) >= Math.ceil(y1 - 0.5)) return;
      x = a[i0 + 3] + a[i1 + 3] + a[i2 + 3]; y = a[i0 + 4] + a[i1 + 4] + a[i2 + 4]; z = a[i0 + 5] + a[i1 + 5] + a[i2 + 5];
      var turn = (N[0] * x + N[3] * y + N[6] * z) * (P[3] - ex) + (N[1] * x + N[4] * y + N[7] * z) * (P[4] - ey) + (N[2] * x + N[5] * y + N[8] * z) * (P[5] - ez) > 0 ? -1 : 1;
      if (turn < 0 && i.shut) return;
      if (deep < 5 && Math.max(x1 - x0, y1 - y0) > i.big) { split(a, i0, i1, i2, i, deep); return; }
      for (k = 0; k < 3; k++) {
        j = k === 0 ? i0 : k === 1 ? i1 : i2; n = k * F; x = N[0] * a[j + 3] + N[3] * a[j + 4] + N[6] * a[j + 5]; y = N[1] * a[j + 3] + N[4] * a[j + 4] + N[7] * a[j + 5]; z = N[2] * a[j + 3] + N[5] * a[j + 4] + N[8] * a[j + 5]; w = turn / (Math.sqrt(x * x + y * y + z * z) || 1);
        P[n + 6] = x * w; P[n + 7] = y * w; P[n + 8] = z * w; P[n + 9] = a[j + 6]; P[n + 10] = a[j + 7];
        if (R) { x = P[n + 3]; y = P[n + 4]; z = P[n + 5]; P[n + 11] = L[0] * x + L[4] * y + L[8] * z + L[12]; P[n + 12] = L[1] * x + L[5] * y + L[9] * z + L[13]; P[n + 13] = L[2] * x + L[6] * y + L[10] * z + L[14]; }
        if (i.k === 7) { dx = P[n + 3] - ex; dy = P[n + 4] - ey; dz = P[n + 5] - ez; P[n + 26] = i.full * Math.pow(Math.max(0, -(P[n + 6] * dx + P[n + 7] * dy + P[n + 8] * dz) / (Math.sqrt(dx * dx + dy * dy + dz * dz) || 1)), 1.4) * (1 - Math.max(0, Math.min(1, a[j + 7] * i.ry))); continue; }
        if (i.sky) continue;
        light(n, 14, i.mat[0], i); if (i.mat[1]) light(n, 20, i.mat[1], i);
      }
      fill(i);
    }
    /* a face that is large, or partly behind the camera, as four smaller ones */
    function split(a, i0, i1, i2, i, deep) {
      var b = new Float64Array(48), k; for (k = 0; k < 8; k++) { b[k] = a[i0 + k]; b[8 + k] = a[i1 + k]; b[16 + k] = a[i2 + k]; b[24 + k] = (b[k] + b[8 + k]) / 2; b[32 + k] = (b[8 + k] + b[16 + k]) / 2; b[40 + k] = (b[16 + k] + b[k]) / 2; }
      face(b, 0, 24, 40, i, deep + 1); face(b, 24, 8, 32, i, deep + 1); face(b, 40, 32, 16, i, deep + 1); face(b, 24, 32, 40, i, deep + 1);
    }
    /* the dots of the face whose corners stand in P, row after row; what is far is worked out in the true proportion of the distance */
    function fill(i) {
      var k = i.k, X0 = P[0], Y0 = P[1], I0 = P[2], X1 = P[F], Y1 = P[F + 1], I1 = P[F + 2], X2 = P[2 * F], Y2 = P[2 * F + 1], I2 = P[2 * F + 2], A = (X1 - X0) * (Y2 - Y0) - (X2 - X0) * (Y1 - Y0); if (Math.abs(A) < 1e-9) return;
      var l1x = (Y2 - Y0) / A, l2x = (Y0 - Y1) / A, ix = l1x * (I1 - I0) + l2x * (I2 - I0), top = 0, mid = F, low = 2 * F, q; if (P[mid + 1] < P[top + 1]) { q = top; top = mid; mid = q; } if (P[low + 1] < P[mid + 1]) { q = mid; mid = low; low = q; if (P[mid + 1] < P[top + 1]) { q = top; top = mid; mid = q; } }
      var tx = P[top], ty = P[top + 1], hx = P[mid], hy = P[mid + 1], bx = P[low], by = P[low + 1], e = Math.min(H, Math.ceil(by - 0.5)), y, x, xe, yc, xa, xb, l1, l2, iw, n, b1, b2, s, r, g, b, t, m, u, v, a, see = i.see, two = i.mat && i.mat[1], pic = i.skin;
      var sunny = R && (P[17] + P[F + 17] + P[2 * F + 17] + P[18] + P[F + 18] + P[2 * F + 18] + P[19] + P[F + 19] + P[2 * F + 19] > 0), ru = i.ru, rv = i.ry, half = 0.5;
      if (two && k !== 5) { q = Math.abs((P[F + 9] - P[9]) * l1x + (P[2 * F + 9] - P[9]) * l2x) * ru; half = Math.min(0.5, Math.max(0.004, q + Math.abs((P[F + 10] - P[10]) * l1x + (P[2 * F + 10] - P[10]) * l2x) * rv)); }      /* how much of a tile one dot covers */
      if (pic) { q = (P[F + 9] - P[9]) * (P[2 * F + 10] - P[10]) - (P[2 * F + 9] - P[9]) * (P[F + 10] - P[10]); pic = copy(i, 512, Math.sqrt(Math.abs(q / A * (i.pu[0] * i.pv[1] - i.pu[1] * i.pv[0])))); }
      if (i.sky) { q = [0, F, 2 * F].map(function (c) { mirror(i, P[c + 3], P[c + 4], P[c + 5], P[c + 6], P[c + 7], P[c + 8]); return [mu, mv]; }); pic = copy(i, 512, Math.sqrt(Math.abs(((q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[2][0] - q[0][0]) * (q[1][1] - q[0][1])) / A))); }
      var line = k === 1 ? 0.485 : 0.465;
      for (y = Math.max(0, Math.ceil(ty - 0.5)); y < e; y++) {
        yc = y + 0.5; xa = tx + (yc - ty) * (bx - tx) / (by - ty); xb = yc < hy ? tx + (yc - ty) * (hx - tx) / (hy - ty) : hx + (yc - hy) * (bx - hx) / (by - hy); if (xa > xb) { q = xa; xa = xb; xb = q; }
        x = Math.max(0, Math.ceil(xa - 0.5)); xe = Math.min(W, Math.ceil(xb - 0.5)); if (x >= xe) continue;
        l1 = ((x + 0.5 - X0) * (Y2 - Y0) - (X2 - X0) * (yc - Y0)) / A; l2 = ((X1 - X0) * (yc - Y0) - (x + 0.5 - X0) * (Y1 - Y0)) / A; iw = I0 + l1 * (I1 - I0) + l2 * (I2 - I0); n = y * W + x;
        for (; x < xe; x++, n++, l1 += l1x, l2 += l2x, iw += ix) {
          if (iw <= far[n]) continue; b1 = l1 * I1 / iw; b2 = l2 * I2 / iw;
          if (k === 7) { a = P[26] + b1 * (P[F + 26] - P[26]) + b2 * (P[2 * F + 26] - P[26]); if (a > 0) put(n, i.beam[0], i.beam[1], i.beam[2], a, true); continue; }
          if (i.sky) {
            m = mirror(i, P[3] + b1 * (P[F + 3] - P[3]) + b2 * (P[2 * F + 3] - P[3]), P[4] + b1 * (P[F + 4] - P[4]) + b2 * (P[2 * F + 4] - P[4]), P[5] + b1 * (P[F + 5] - P[5]) + b2 * (P[2 * F + 5] - P[5]), P[6] + b1 * (P[F + 6] - P[6]) + b2 * (P[2 * F + 6] - P[6]), P[7] + b1 * (P[F + 7] - P[7]) + b2 * (P[2 * F + 7] - P[7]), P[8] + b1 * (P[F + 8] - P[8]) + b2 * (P[2 * F + 8] - P[8]));
            pick(pic, mu, mv); r = Math.min(255, tr * i.sky[0] + 5 + m); g = Math.min(255, tg * i.sky[1] + 5 + 0.96 * m); b = Math.min(255, tb * i.sky[2] + 5 + 0.9 * m);
          } else {
            s = sunny ? lit(P[11] + b1 * (P[F + 11] - P[11]) + b2 * (P[2 * F + 11] - P[11]), P[12] + b1 * (P[F + 12] - P[12]) + b2 * (P[2 * F + 12] - P[12]), P[13] + b1 * (P[F + 13] - P[13]) + b2 * (P[2 * F + 13] - P[13])) : 1;
            r = P[14] + b1 * (P[F + 14] - P[14]) + b2 * (P[2 * F + 14] - P[14]) + s * (P[17] + b1 * (P[F + 17] - P[17]) + b2 * (P[2 * F + 17] - P[17]));
            g = P[15] + b1 * (P[F + 15] - P[15]) + b2 * (P[2 * F + 15] - P[15]) + s * (P[18] + b1 * (P[F + 18] - P[18]) + b2 * (P[2 * F + 18] - P[18]));
            b = P[16] + b1 * (P[F + 16] - P[16]) + b2 * (P[2 * F + 16] - P[16]) + s * (P[19] + b1 * (P[F + 19] - P[19]) + b2 * (P[2 * F + 19] - P[19]));
            if (two || pic) {
              u = P[9] + b1 * (P[F + 9] - P[9]) + b2 * (P[2 * F + 9] - P[9]); v = P[10] + b1 * (P[F + 10] - P[10]) + b2 * (P[2 * F + 10] - P[10]);
              if (pic) { pick(pic, i.pu[0] * u + i.pu[1] * v + i.pu[2], i.pv[0] * u + i.pv[1] * v + i.pv[2]); r *= lin[tr | 0]; g *= lin[tg | 0]; b *= lin[tb | 0]; }
              else {
                if (k === 1) { m = foil[(((v * i.lv * 256) & 255) << 8) | ((u * i.lu * 256) & 255)]; r *= m; g *= m; b *= m; }
                t = u * ru; q = v * rv; if (k === 5) m = t - Math.floor(t) >= 0.5 ? 1 : 0; else { t = Math.abs(t - Math.floor(t) - 0.5); q = Math.abs(q - Math.floor(q) - 0.5); if (q > t) t = q; m = (t - line + half) / (2 * half); m = (m < 0 ? 0 : m > 1 ? 1 : m) * Math.min(1, (0.5 - line) / half * 1.2); if (k === 2) m *= 0.95; }
                if (m > 0) {
                  r += m * (P[20] + b1 * (P[F + 20] - P[20]) + b2 * (P[2 * F + 20] - P[20]) + s * (P[23] + b1 * (P[F + 23] - P[23]) + b2 * (P[2 * F + 23] - P[23])) - r);
                  g += m * (P[21] + b1 * (P[F + 21] - P[21]) + b2 * (P[2 * F + 21] - P[21]) + s * (P[24] + b1 * (P[F + 24] - P[24]) + b2 * (P[2 * F + 24] - P[24])) - g);
                  b += m * (P[22] + b1 * (P[F + 22] - P[22]) + b2 * (P[2 * F + 22] - P[22]) + s * (P[25] + b1 * (P[F + 25] - P[25]) + b2 * (P[2 * F + 25] - P[25])) - b);
                }
              }
            }
            r = tone[r > 4 ? 2048 : r > 0 ? (r * 512) | 0 : 0]; g = tone[g > 4 ? 2048 : g > 0 ? (g * 512) | 0 : 0]; b = tone[b > 4 ? 2048 : b > 0 ? (b * 512) | 0 : 0];
          }
          if (see) put(n, r, g, b, i.full, false); else { far[n] = iw; q = n * 4; px[q] = r; px[q + 1] = g; px[q + 2] = b; px[q + 3] = 255; }
        }
      }
    }
    /* the shadows: from the Sun, how far the first thing is */
    function cast(i) {
      var a = mesh(i.m).a, M = mm(L, i.M), n, k, x, y, z; for (n = 0; n < a.length; n += 24) {
        var X = [0, 0, 0], Y = [0, 0, 0], Zz = [0, 0, 0]; for (k = 0; k < 3; k++) { x = a[n + 8 * k]; y = a[n + 8 * k + 1]; z = a[n + 8 * k + 2]; X[k] = ((M[0] * x + M[4] * y + M[8] * z + M[12]) * 0.5 + 0.5) * SIDE; Y[k] = ((M[1] * x + M[5] * y + M[9] * z + M[13]) * 0.5 + 0.5) * SIDE; Zz[k] = (M[2] * x + M[6] * y + M[10] * z + M[14]) * 0.5 + 0.5; }
        var y0 = Math.max(0, Math.ceil(Math.min(Y[0], Y[1], Y[2]) - 0.5)), y1 = Math.min(SIDE, Math.ceil(Math.max(Y[0], Y[1], Y[2]) - 0.5)); if (y0 >= y1 || Math.ceil(Math.min(X[0], X[1], X[2]) - 0.5) >= Math.ceil(Math.max(X[0], X[1], X[2]) - 0.5)) continue;
        var A = (X[1] - X[0]) * (Y[2] - Y[0]) - (X[2] - X[0]) * (Y[1] - Y[0]); if (Math.abs(A) < 1e-9) continue; var zx = ((Zz[1] - Zz[0]) * (Y[2] - Y[0]) - (Zz[2] - Zz[0]) * (Y[1] - Y[0])) / A, zy = ((X[1] - X[0]) * (Zz[2] - Zz[0]) - (X[2] - X[0]) * (Zz[1] - Zz[0])) / A;
        for (; y0 < y1; y0++) {
          var yc = y0 + 0.5, xa = 1e9, xb = -1e9; for (k = 0; k < 3; k++) { var p = k, q = (k + 1) % 3; if (Y[p] > Y[q]) { p = q; q = k; } if (yc < Y[p] || yc >= Y[q]) continue; x = X[p] + (yc - Y[p]) * (X[q] - X[p]) / (Y[q] - Y[p]); if (x < xa) xa = x; if (x > xb) xb = x; }
          x = Math.max(0, Math.ceil(xa - 0.5)); xb = Math.min(SIDE, Math.ceil(xb - 0.5)); z = Zz[0] + (x + 0.5 - X[0]) * zx + (yc - Y[0]) * zy; for (k = y0 * SIDE + x; x < xb; x++, k++, z += zx) if (z < dark[k]) dark[k] = z;
        }
      }
    }
    /* the Earth, a flat photograph of the ground (k: 8) and a place that was photographed all around (k: 10): a look from every dot */
    function rays(i, jump) {
      var M = i.M, k = i.k, x, y, a, b, dx, dy, dz, t, w, n, u, v, r, g, l, al, i2, j2, hr = 0, hg = 0, hb = 0, haze = 0, cx = M[12] - ex, cy = M[13] - ey, cz = M[14] - ez, day, cloud, c = hex(i.c || '#ffffff'), em = i.glow, X0 = 0, X1 = W, Y0 = 0, Y1 = H;
      if (k === 3) {
        var R2 = M[0] * M[0] + M[1] * M[1] + M[2] * M[2], ball = Math.sqrt(R2), D2 = cx * cx + cy * cy + cz * cz, D = Math.sqrt(D2), cc = D2 - R2, dots, fine = kx / Math.sqrt(cc) / jump, wide = 2048, cs = i.clouds || 0, cov = i.cover, nite = i.night; if (cc <= 0) return;
        w = cx * fx + cy * fy + cz * fz; if (w < -ball) return; dots = kx * ball / Math.max(1e-3, D - ball) * 2 * Math.PI; while (wide > 256 && wide * jump > dots * 1.5) wide /= 2;
        if (w > ball * 1.02) { r = kx * ball / Math.sqrt(cc) * D / w * 1.25 + 3; l = mx + (cx * rx + cy * ry + cz * rz) / w * kx; al = my - (cx * ux + cy * uy + cz * uz) / w * ky; X0 = Math.max(0, Math.floor(l - r)); X1 = Math.min(W, Math.ceil(l + r)); Y0 = Math.max(0, Math.floor(al - r)); Y1 = Math.min(H, Math.ceil(al + r)); }
        day = i.day && map('day' + wide, i.day, wide, wide / 2); cloud = cov > 0 && i.cloud && map('cloud' + Math.min(1024, wide), i.cloud, Math.min(1024, wide), Math.min(1024, wide) / 2);
      } else if (!i.im) return;
      if (k === 8) { var ax = [M[0], M[1], M[2]], ay = [M[4], M[5], M[6]], nn = unit(cross(ax, ay)), cn = cx * nn[0] + cy * nn[1] + cz * nn[2], aa = dot(ax, ax), bb = dot(ay, ay), pu = i.pu, pv = i.pv, ro = i.r == null ? 0.6 : i.r;
        w = Math.max(NEAR, cx * fx + cy * fy + cz * fz); var tex = copy(i, 1024, jump * Math.sqrt(w * w * w * Math.abs(pu[0] * pv[1] - pu[1] * pv[0]) / (kx * ky * Math.sqrt(aa * bb) * Math.max(1e-9, Math.abs(cn))))); }
      if (k === 10) tex = map(i.pic, i.im, i.im.naturalWidth || i.im.width, i.im.naturalHeight || i.im.height);
      for (y = Y0; y < Y1; y += jump) for (x = X0; x < X1; x += jump) {
        a = (x + jump / 2 - mx) / kx; b = (my - y - jump / 2) / ky; dx = fx + rx * a + ux * b; dy = fy + ry * a + uy * b; dz = fz + rz * a + uz * b; al = 1;
        if (k === 3) {
          l = 1 + a * a + b * b; t = cx * dx + cy * dy + cz * dz; if (t <= 0) continue; w = Math.sqrt(Math.max(0, D2 - t * t / l)); u = (ball - w) * fine; al = u + 0.5; haze = i.air && u < 1 ? Math.min(1 - u, Math.exp((1 - w / ball) * 230)) : 0; if (al <= 0 && haze < 0.004) continue; al = al > 1 ? 1 : al < 0 ? 0 : al;
          if (haze) { t /= l; v = step(-0.12, 0.22, ((dx * t - cx) * sx + (dy * t - cy) * sy + (dz * t - cz) * sz) / w) * i.night + 1 - i.night; haze *= (0.35 + 0.65 * v) * i.full; v = (0.75 + 0.25 * v) * (0.12 + 0.88 * v) * 553; hr = tone[v * 0.24 | 0]; hg = tone[v * 0.5 | 0]; hb = tone[v | 0]; t *= l; }
          t = al ? (t - Math.sqrt(Math.max(0, t * t - l * cc))) / l : t / l; w = 1 / t;
        } else if (k === 8) { t = dx * nn[0] + dy * nn[1] + dz * nn[2]; t = cn / t; if (!(t > NEAR)) continue; w = 1 / t; u = dx * t - cx; v = dy * t - cy; l = dz * t - cz; a = u * ax[0] + v * ax[1] + l * ax[2]; v = (u * ay[0] + v * ay[1] + l * ay[2]) / bb + 0.5; u = a / aa + 0.5; if (u < 0 || v < 0 || u > 1 || v > 1) continue; }
        else w = 0.004;
        n = y * W + x; if (w <= far[n] && (jump === 1 || w <= far[n + (x + 1 < W ? 1 : 0)] && w <= far[n + (y + 1 < H ? W : 0)] && w <= far[n + (y + 1 < H ? W : 0) + (x + 1 < W ? 1 : 0)])) continue;
        if (k === 3 && al) {
          var nx = (dx * t - cx) / ball, ny = (dy * t - cy) / ball, nz = (dz * t - cz) / ball, lx = (M[0] * nx + M[1] * ny + M[2] * nz) / ball, ly = (M[4] * nx + M[5] * ny + M[6] * nz) / ball, lz = (M[8] * nx + M[9] * ny + M[10] * nz) / ball;
          u = Math.atan2(ly, lx) / (2 * Math.PI) + 0.5; v = 0.5 - Math.asin(lz < -1 ? -1 : lz > 1 ? 1 : lz) / Math.PI; tr = 26; tg = 62; tb = 108; if (day) pick(day, u, v, true); r = lin[tr | 0] * 1.3; g = lin[tg | 0] * 1.3; b = lin[tb | 0] * 1.3;
          l = Math.sqrt(1 + a * a + (my - y - jump / 2) / ky * ((my - y - jump / 2) / ky)); var nl = nx * sx + ny * sy + nz * sz, nv = -(nx * dx + ny * dy + nz * dz) / l, lit1 = 1 + (step(-0.12, 0.22, nl) - 1) * nite, cl = 0; if (nl < 0) nl = 0; if (nv < 0) nv = 0;
          var sea = step(0.02, 0.16, (tb - tr) / 255); if (cloud) { pick(cloud, u + cs, v, true); cl = tr / 255 * cov * 1.2; if (cl > 1) cl = 1; r += (0.95 - r) * cl; g += (0.97 - g) * cl; b += (1 - b) * cl; }
          t = 0.8 + (nl * 1.15 + 0.02 - 0.8) * nite; r *= t; g *= t; b *= t;
          t = ((dx + 2 * nv * l * nx) * sx + (dy + 2 * nv * l * ny) * sy + (dz + 2 * nv * l * nz) * sz) / l; if (t > 0.86) { t = Math.pow(t, 40) * sea * (1 - cl) * 0.5 * lit1; r += t; g += t * 0.9; b += t * 0.72; }
          t = 1 - nv; t = t * t * t * (0.6 + 0.4 * t) * 1.02 + 0.03; if (t > 1) t = 1; a = (0.75 + 0.25 * lit1) * (0.12 + 0.88 * lit1); r += (0.24 * a - r) * t; g += (0.5 * a - g) * t; b += (a - b) * t;
          r = tone[Math.min(2048, (r + em[0]) * 553 | 0)]; g = tone[Math.min(2048, (g + em[1]) * 553 | 0)]; b = tone[Math.min(2048, (b + em[2]) * 553 | 0)];
        } else if (k === 3) r = g = b = 0;
        else if (k === 8) {
          a = pu[0] * u + pu[1] * v + pu[2]; b = pv[0] * u + pv[1] * v + pv[2]; if (a < 0 || b < 0 || a > 1 || b > 1) continue; pick(tex, a, b); u = Math.abs(u - 0.5) * 2; v = Math.abs(v - 0.5) * 2; al = i.full * (1 - step(0.78, 1, Math.sqrt(u * u + v * v) * (1 - ro) + ro * Math.max(u, v))); if (al <= 0) continue; r = tr * c[0]; g = tg * c[1]; b = tb * c[2];
        } else {
          l = Math.sqrt(dx * dx + dy * dy + dz * dz); var gr = 1, gg = 1, gb = 1, qx = dx, qy = dy, qz = dz;
          if (dz / l < -0.0005) { t = -ez / dz; qx = ex + dx * t; qy = ey + dy * t; t = 1; var hx = qx, hy = qy; qx -= i.pu[0]; qy -= i.pu[1]; qz = -i.pu[2]; if (R) t = lit(L[0] * hx + L[4] * hy + L[12], L[1] * hx + L[5] * hy + L[13], L[2] * hx + L[6] * hy + L[14]); t = i.r + (1 - i.r) * t; a = Math.pow(1 + (hx * hx + hy * hy) / (i.ry * i.ry), -1.5); gr = t * (1 + em[0] * a); gg = t * (1 + em[1] * a); gb = t * (1 + em[2] * a); }
          a = Math.atan2(qy, qx) - i.pv[0]; a -= 2 * Math.PI * Math.floor(a / (2 * Math.PI) + 0.5); b = Math.asin(qz / Math.sqrt(qx * qx + qy * qy + qz * qz)); u = 0.5 - a / (2 * i.ru); v = (i.pv[1] - b) / (i.pv[1] - i.pv[2]);
          pick(tex, u < 0.001 ? 0.001 : u > 0.999 ? 0.999 : u, v < 0.001 ? 0.001 : v > 0.999 ? 0.999 : v); r = Math.min(255, tr * c[0] * gr); g = Math.min(255, tg * c[1] * gg); b = Math.min(255, tb * c[2] * gb);
        }
        for (j2 = 0; j2 < jump && y + j2 < Y1; j2++) for (i2 = 0; i2 < jump && x + i2 < X1; i2++) { n = (y + j2) * W + x + i2; if (w <= far[n]) continue; if (al < 1) { if (al) put(n, r, g, b, al, false); } else { l = n * 4; px[l] = r; px[l + 1] = g; px[l + 2] = b; px[l + 3] = 255; } if (haze) put(n, hr, hg, hb, haze, false); if (k !== 8 && al) far[n] = w; }
      }
    }
    /* How many dots are worked out for one dot of the page: more than one, for a smooth edge. Pictures that follow one another, under a hand that
       drags or in a film, are allowed some 40 milliseconds each: where they take longer they get fewer dots (ease), and when they stop, one more
       is drawn, fine again. A picture is all that a figure draws in one go, and it may hold several scenes. */
    function ease(c) {
      var f = c.closest && c.closest('figure.sim'), q = c.soft || (c.soft = { end: -1e4, ease: 1 }); if (!f) return 1;
      if (!q.on) {
        q.on = performance.now(); q.quick = q.on - q.end < 250; Promise.resolve().then(function () {
          var now = q.end = performance.now(), ms = now - q.on; q.on = 0; clearTimeout(q.rest); if (!q.quick) return;
          if (q.ease < 1) q.rest = setTimeout(function () { q.end = -1e4; if (f._api) f._api.redraw(); }, 300);
          q.ease = Math.max(0.5, Math.min(1, q.ease * (ms > 45 ? 0.8 : ms < 22 ? 1.2 : 1)));
        });
      }
      return q.quick ? q.ease : 1;
    }
    /* L: from the scene to the light (see S.draw), or null where nothing casts a shadow */
    return function (ctx, s, items, sun, light) {
      var cam = s.cam, o = cam.o, m = ctx.getTransform ? ctx.getTransform() : { a: 1 }, z = Math.min(2.5, Math.max(1, Math.abs(m.a) || 1)), t, k;
      z = Math.min(Math.max(z, Math.min(2.2, z * 1.6)), Math.sqrt(9e5 / (o.w * o.h))) * ease(ctx.canvas); begin(Math.max(2, Math.round(o.w * z)), Math.max(2, Math.round(o.h * z)));
      ex = cam.eye[0]; ey = cam.eye[1]; ez = cam.eye[2]; fx = cam.f[0]; fy = cam.f[1]; fz = cam.f[2]; rx = cam.r[0]; ry = cam.r[1]; rz = cam.r[2]; ux = cam.u[0]; uy = cam.u[1]; uz = cam.u[2];
      kx = W / (2 * cam.k[0]); ky = H / (2 * cam.k[1]); mx = W * (0.5 + cam.k[2]); my = H * (0.5 + cam.k[3]); sx = sun[0]; sy = sun[1]; sz = sun[2]; t = unit(s.earth || [0, 0, 1]); gx = t[0]; gy = t[1]; gz = t[2]; AM = s.amb == null ? 0.16 : s.amb; EL = s.shine == null ? 0.35 : s.shine; L = light; R = !!light; veil = false;
      if (R) { dark.fill(1); items.forEach(function (i) { if (!(i.a != null && i.a < 0.6 || i.k === 3 || i.k === 7 || i.noShadow)) cast(i); }); }
      items = items.map(function (i) {
        var M = i.M, q = shots[i.pic], ok = q && q.ok, photo = i.k === 9 && ok, j = { k: (i.k === 9 || i.k === 12) && !ok ? 0 : i.k || 0, m: i.m, M: M, at: M, c: i.c, r: i.r, full: i.a == null ? 1 : i.a, see: i.a != null && i.a < 1 || i.k === 7 || i.k === 8, pu: i.pu || [1, 0, 0], pv: i.pv || [0, 1, 0], ru: (i.rep || [1, 1])[0], ry: (i.rep || [1, 1])[1], big: 64 * z, pic: i.pic, im: ok ? q.im : null, skin: photo, sky: i.k === 12 && ok && hex(i.tint || '#ffffff'), glint: i.glint || 300 };
        j.glow = i.e ? hex(i.e).map(function (v) { return Math.pow(v, 2.2) * (i.ek == null ? 0.8 : i.ek); }) : [0, 0, 0]; j.edge = i.rim && hex(i.rim); j.shut = !j.see && ROUND[i.m];
        if (j.k === 3) { j.air = i.air !== 0; j.day = pics.day || coast(); j.cloud = pics.cloud; j.clouds = s.clouds; j.cover = s.cover == null ? 1 : s.cover; j.night = s.night == null ? 1 : s.night; }
        else if (j.k !== 8 && j.k !== 10) {
          if (j.k === 7) j.beam = hex(i.c || '#cccccc').map(function (v, n) { return 255 * Math.min(1, Math.pow(v + j.glow[n], 1 / 2.2)); }); else j.mat = look(i, photo);
          j.N = normalOf(M); if (j.k === 1) { crinkle(); q = i.sz || [len([M[0], M[1], M[2]]), len([M[4], M[5], M[6]]), len([M[8], M[9], M[10]])]; q = q.slice().sort(function (a, b) { return b - a; }); j.lu = q[1]; j.lv = q[0]; }
        }
        j.z = dot(add([M[12], M[13], M[14]], cam.eye, -1), cam.f); return j;
      });
      function all(j) { var a, n; if (j.k === 8) { rays(j, z >= 1.5 ? 2 : 1); return; } a = mesh(j.m).a; for (n = 0; n < a.length; n += 24) face(a, n, n + 8, n + 16, j, 0); }
      items.forEach(function (j) { if (!j.see && j.k !== 3 && j.k !== 10) all(j); }); items.forEach(function (j) { if (j.k === 3 || j.k === 10) rays(j, z >= 1.5 ? 2 : 1); });
      items.filter(function (j) { return j.see; }).sort(function (a, b) { return b.z - a.z; }).forEach(all);
      if (veil) for (k = 0; k < px.length; k += 4) { t = px[k + 3]; if (t && t < 255) { t = 255 / t; px[k] *= t; px[k + 1] *= t; px[k + 2] *= t; } }
      pen.putImageData(im, 0, 0); ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(can, 0, 0, W, H, o.x, o.y, o.w, o.h); ctx.restore(); return false;
    };
  })();
  S.hasGL = function () { open(); return true; };      /* the photographs are shown without WebGL too: a figure waits for them either way */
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
     light comes from, on the picture (to the right, up, towards us). */
  var GLOBES = {};
  S.globe = function (ctx, x, y, r, o) {
    o = o || {}; if (o.api && !o.api.globe) { o.api.globe = 1; S.onPhotos(function () { o.api.redraw(); }); }
    var lon = o.lon == null ? 30 : o.lon, lat = o.lat == null ? 22 : o.lat, s = o.sun || [-0.5, 0.45, 0.74], day = document.documentElement.classList.contains('day'), key = [Math.round(r * 5), lon, lat, s, day].join(), c = S.ready && GLOBES[key], n = r * 1.3 + 1, p, g, u, e, m;
    if (!c) {
      c = document.createElement('canvas'); c.width = c.height = Math.ceil(5 * n); p = c.getContext('2d'); p.setTransform(2.5, 0, 0, 2.5, 0, 0); u = S.ll(lon, lat); e = [-Math.sin(lon * D), Math.cos(lon * D), 0]; m = cross(u, e);
      g = p.createRadialGradient(n, n, r * 0.94, n, n, r * 1.28); g.addColorStop(0, day ? 'rgba(74,140,214,0.6)' : 'rgba(140,195,255,0.7)'); g.addColorStop(0.35, 'rgba(96,158,245,0.24)'); g.addColorStop(1, 'rgba(80,140,240,0)'); p.fillStyle = g; p.fillRect(0, 0, 2 * n, 2 * n);
      S.draw(p, { cam: S.camera({ x: 0, y: 0, w: 2 * n, h: 2 * n, eye: S.scale(u, 60), at: [0, 0, 0], up: m, fov: 2 * Math.atan(n / r / 60) / D, near: 58, far: 62 }), items: [Object.assign(S.earthBall([0, 0, 0], 1), { air: 0 })],
        sun: unit(add(add(S.scale(e, s[0]), m, s[1]), u, s[2])), shadow: 0, amb: 0.2, shine: 0, cover: 0.4, night: 0.8 });
      c.ground = 'ball'; if (S.ready) GLOBES[key] = c; else ctx.canvas.waits = true;
    }
    ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(c, x - n, y - n, 2 * n, 2 * n); ctx.restore();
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
