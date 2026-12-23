// The light of the characters: a small photo studio that is reflected in glass and metal, and three material helpers
// (skin that lets a little light through, fabric with a soft edge, eyes with a wet surface).
import * as T from './vendor/three.module.min.js';

// a dark room with a large soft window on the left, a cool one on the right and two thin strips behind
export function studio() {
  const s = new T.Scene(),
    box = (w, h, x, y, z, c, i) => {
      const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide }));
      m.position.set(x, y, z);
      m.lookAt(0, 0, 0);
      s.add(m);
    };
  const dome = new T.Mesh(
    new T.SphereGeometry(20, 32, 20),
    new T.ShaderMaterial({
      side: T.BackSide,
      vertexShader: 'varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader:
        'varying vec3 p; void main(){ vec3 lo=vec3(.30,.27,.28), mid=vec3(.42,.45,.52), hi=vec3(.62,.68,.78); vec3 c=mix(mix(lo,mid,smoothstep(-.7,.05,p.y)),hi,smoothstep(.05,.9,p.y)); gl_FragColor=vec4(c,1.); }',
    }),
  );
  s.add(dome);
  box(7, 8, -8, 6, 8, '#fff3e4', 5.2);
  box(4, 7, 10, 3, 5, '#cfe2ff', 2.2);
  box(1.4, 9, -8, 3, -8, '#ffffff', 7);
  box(1.4, 9, 8, 3, -8, '#dbe8ff', 7);
  box(9, 5, 0, 11, 0, '#ffffff', 1.6);
  return s;
}

const swap = (m, key, fn) => {
  const old = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    old?.call(m, s, r);
    fn(s);
  };
  const k = m.customProgramCacheKey?.bind(m);
  m.customProgramCacheKey = () => (k ? k() : '') + key;
  return m;
};

// light creeps a little past the edge of the shadow and turns red there, as in real skin
export const skin = (m, wrap = 0.38, painted = true) =>
  swap(m, 'skin' + wrap + painted, (s) => {
    // hair, brows and lashes are painted on the same picture: they get neither the shine nor the red of the skin
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>\n float skinny=${painted ? 'smoothstep(.012,.11,dot(diffuseColor.rgb,vec3(.3,.59,.11)))' : '1.'};`,
      )
      .replace(
        '#include <lights_physical_fragment>',
        '#include <lights_physical_fragment>\n material.specularColor*=mix(.12,1.,skinny); material.specularF90*=mix(.1,1.,skinny);',
      )
      .replace(
        '#include <lights_physical_pars_fragment>',
        T.ShaderChunk.lights_physical_pars_fragment
          .replace(
            'vec3 irradiance = dotNL * directLight.color;',
            `float nl0=dot(geometryNormal,directLight.direction); vec3 wr=${wrap.toFixed(3)}*vec3(1.,.5,.36); vec3 soft=clamp((vec3(nl0)+wr)/((1.+wr)*(1.+wr)),0.,1.); vec3 irradiance=dotNL*directLight.color; vec3 softIr=soft*directLight.color;`,
          )
          .replace(
            'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );',
            'reflectedLight.directDiffuse += softIr * BRDF_Lambert( material.diffuseColor );',
          )
          .replace(
            'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );',
            'reflectedLight.directDiffuse += softIr * BRDF_Lambert( material.diffuseContribution );',
          ),
      );
  });

// ---------- the eye: a ball that really turns, with an iris that lies deeper than its clear surface ----------
const EYE = `
uniform vec3 uIris; uniform float uR,uPupil,uTear,uDizzy,uStar,uTime,uSideE; uniform vec3 uUpQ,uLoQ; varying vec3 vE,vVe,vHe;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float ring(float a,float k,float r){ float x=a/6.2831853*k; float i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(h1(mod(i,k)+r*31.),h1(mod(i+1.,k)+r*31.),f); }
float star5(vec2 p,float r){ p.x=abs(p.x); float a=atan(p.x,p.y),s=6.2831853/5.; a=mod(a+s*.5,s)-s*.5; vec2 q=length(p)*vec2(cos(a),abs(sin(a))); vec2 a1=vec2(r,0.),b1=r*.48*vec2(cos(s*.5),sin(s*.5)); vec2 e=b1-a1,w=q-a1; vec2 d=w-e*clamp(dot(w,e)/dot(e,e),0.,1.); return length(d)*sign(e.x*w.y-e.y*w.x)*-1.; }
vec3 eyeGlow; float eyeWet;`;
const EYE_COLOR = `
 float uLid=dot(uUpQ,vec3(vHe.x*vHe.x,vHe.x,1.)), uLow=dot(uLoQ,vec3(vHe.x*vHe.x,vHe.x,1.)); if(vHe.y>uLid+.13||vHe.y<uLow-.13||abs(vHe.x)>.93) discard; vec3 e=normalize(vE); vec3 v=normalize(vVe); float zi=sqrt(1.-uR*uR)*.93; vec2 q=e.xy; if(e.z>0.) q=e.xy-v.xy/max(v.z,.25)*(e.z-zi)*smoothstep(uR*1.25,uR*.8,length(e.xy)); float r=length(q)/uR, rs=length(e.xy)/uR; float w=max(fwidth(r),.012);
 vec3 white=mix(vec3(.80,.79,.80),vec3(.72,.55,.52),smoothstep(.55,1.05,abs(vHe.x))*.5); white=mix(white,vec3(.70,.56,.54),smoothstep(.35,.0,vHe.y-uLow)*.28);
 float an=atan(q.y,q.x); float fib=ring(an,46.,1.)*.5+ring(an,97.,2.)*.35+ring(an,23.,3.)*.3; float rr=clamp(r,0.,1.);
 vec3 dark=uIris*.18, lite=uIris*2.1+vec3(.05,.022,.004); float up=smoothstep(.75,-.85,q.y/uR); vec3 ir=mix(dark,lite,up*(.35+.75*fib)*smoothstep(1.02,.55,rr)); ir+=uIris*.9*smoothstep(.16,.0,abs(rr-uPupil-.1))*up*.35; ir*=mix(1.,.16,smoothstep(.80,1.,rr));
 ir=mix(ir,vec3(.0035,.003,.004),smoothstep(uPupil+.05+w,uPupil-.01,r));
 float sp=sin(an+r*11.-uTime*7.); vec3 dz=mix(vec3(.8),uIris*.5,smoothstep(-.15,.15,sp)); ir=mix(ir,dz,uDizzy); float im=smoothstep(1.+w,1.-w*.6,rs); vec3 c=mix(white,ir,im*step(0.,e.z)); c=mix(c,c*vec3(.72,.66,.68),smoothstep(1.16,1.,rs)*(1.-im)*.55);
 float sh=smoothstep(-.02,.42,uLid-vHe.y); c*=mix(vec3(.26,.2,.2),vec3(1.),sh); c*=mix(vec3(.6,.5,.5),vec3(1.),smoothstep(-.02,.2,vHe.y-uLow)); c*=mix(vec3(1.),vec3(.62,.54,.54),smoothstep(.62,1.02,abs(vHe.x)));
 if(uStar>.02){ float s=star5(q,uR*.74*uStar); c=mix(c,vec3(1.,.7,.12),smoothstep(w*uR,-w*uR,s)*uStar); }
 vec3 nv=normalize(vNormal); vec2 h=nv.xy-vec2(.235,.30); float wob=uTear*.03*sin(uTime*5.); float hl=smoothstep(.088+.03*uTear,.066+.03*uTear,length(h*vec2(1.,.92))); vec2 h2=nv.xy-vec2(-.27,-.25-wob); float hb=(.10+.4*uTear)*smoothstep(.17+.05*uTear,.05,length(h2*vec2(.8,1.25)));
 float vis=smoothstep(-.03,.05,uLid-vHe.y); eyeGlow=(vec3(1.)*hl*.95+vec3(.7,.85,1.)*hb)*vis*(1.-uDizzy*.8); float water=uTear*smoothstep(.26,.05,vHe.y-uLow); c=mix(c,vec3(.55,.75,.95),water*.4); eyeGlow+=vec3(.5,.7,.9)*water*.18; c*=1.-hl;
 diffuseColor=vec4(c,1.);`;

export function eyeMaterial(iris, R) {
  const u = {
    uIris: { value: new T.Color(iris) },
    uR: { value: R },
    uPupil: { value: 0.5 },
    uTear: { value: 0 },
    uDizzy: { value: 0 },
    uStar: { value: 0 },
    uTime: { value: 0 },
    uUpQ: { value: new T.Vector3(0, 0, 0.7) },
    uLoQ: { value: new T.Vector3(0, 0, -0.7) },
    uSideE: { value: 1 },
    uTurn: { value: new T.Matrix3() },
  };
  const m = new T.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 0.3 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vE,vVe,vHe; uniform mat3 uTurn;')
      .replace(
        '#include <project_vertex>',
        '#include <project_vertex>\nvE=position; vHe=uTurn*position; vVe=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz-position;',
      );
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\n' + EYE)
      .replace('#include <map_fragment>', EYE_COLOR)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=eyeGlow;');
  };
  m.userData.u = u;
  return m;
}
