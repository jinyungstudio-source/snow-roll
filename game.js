// 눈 굴리기 — 3D 겨울 눈덩이 게임
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { newCode, cleanName, nameKey, nameError, isBad, rest, CODE_RE, READY as NET_READY } from './shared.js';
import { createDuel, speed, LEADER, REVENGE, STREAK, SMALL, SHIELD } from './bump.js';
import { turning, predict, sample, sweep } from './motion.js';
import { weekId, addWeek, weekScore } from './week.js';
import { createSocial } from './social.js';
import { createNews } from './news.js';
import { createChat } from './chat.js';

const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;
const fmt = n => Math.floor(n).toLocaleString('ko-KR');
const setText = (el, s) => { if (el._t !== s){ el._t = s; el.textContent = s; } };

/* ================= 저장 ================= */
const KEY = 'snowroll.v1';
const blank = () => ({total:0, totalDist:0, best:0, crystals:0, snowmen:0, x:0, z:0, dayT:.08, r:1, trees:0, days:0, found:{}});
let save = blank();
let offset = 0; const clock = () => Date.now() + offset;   // 서버 시각을 알게 되면 맞춘다
// 점수는 어디서 굴리든 "이번 주 점수" 하나다. 예전 기록의 화면 점수는 이번 주 점수로 옮긴다
function upgrade(o){ const r = o.run && o.run.score; if (r > 0) o.week = {w:weekId(clock()), s:Math.max(r, weekScore(o.week, clock()))}; if (o.run) delete o.run.score; return o; }
try { Object.assign(save, upgrade(JSON.parse(localStorage.getItem(KEY) || '{}'))); } catch(e) {}
const score = () => weekScore(save.week, clock());
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch(e) {} };

/* ================= 노이즈 ================= */
function hash2(x, z){ let h = (Math.imul(x|0, 374761393) + Math.imul(z|0, 668265263))|0; h = Math.imul(h ^ (h>>>13), 1274126177); h ^= h>>>16; return (h>>>0)/4294967296; }
function vnoise(x, z, P){
  const xi = Math.floor(x), zi = Math.floor(z), xf = x-xi, zf = z-zi;
  const u = xf*xf*(3-2*xf), v = zf*zf*(3-2*zf);
  let x0 = xi, x1 = xi+1, z0 = zi, z1 = zi+1;
  if (P){ x0 = ((x0%P)+P)%P; x1 = ((x1%P)+P)%P; z0 = ((z0%P)+P)%P; z1 = ((z1%P)+P)%P; }
  const a = hash2(x0,z0), b = hash2(x1,z0), c = hash2(x0,z1), d = hash2(x1,z1);
  return a + (b-a)*u + (c-a)*v + (a-b-c+d)*u*v;
}
const sstep = (a, b, v) => { v = (v-a)/(b-a); v = v < 0 ? 0 : v > 1 ? 1 : v; return v*v*(3-2*v); };
const LAKE_Y = -4, ICE = .965;
// 호수 분지(0~1), 큰 언덕(0~1), 숲 종류
const basin = (x, z) => {
  const lake = sstep(.57, .77, vnoise(x*.008+LOX, z*.008+LOZ)), river = 1 - sstep(.012, .075, Math.abs(vnoise(x*.0034+RVX, z*.0034+RVZ) - .5));
  const b = lake > river ? lake : river; return b > 0 ? b*(1 - sstep(.01, .16, mount(x, z))) : 0;
};
// 큰 산: 760 m 격자에 하나씩 있을 수 있다
const RVX = 11.3, RVZ = -7.7, MC = 760, mts = new Map();
function mountOf(x, z){
  const cx = Math.floor(x/MC), cz = Math.floor(z/MC), k = cx*100003 + cz; let m = mts.get(k);
  if (m !== undefined) return m;
  m = hash2(cx*5+71, cz*9-23) < .75 ? {x:(cx + .5 + (hash2(cx+31, cz-4)-.5)*.36)*MC, z:(cz + .5 + (hash2(cx-14, cz+9)-.5)*.36)*MC, R:125 + hash2(cx+2, cz+44)*45, H:36 + hash2(cx-9, cz-9)*20, key:'p'+cx+','+cz} : null;
  mts.set(k, m); return m;
}
function mount(x, z){ const m = mountOf(x, z); if (!m) return 0; const t = 1 - Math.hypot(x-m.x, z-m.z)/m.R; return t <= 0 ? 0 : t*t*(3-2*t); }
// 크리스마스 마을: 420 m 격자에 하나씩 있을 수 있다
const VC = 420, vils = new Map();
function villageOf(x, z){
  const cx = Math.floor(x/VC), cz = Math.floor(z/VC), k = cx*100003 + cz; let v = vils.get(k);
  if (v !== undefined) return v;
  v = null;
  if (hash2(cx*3-19, cz*7+37) < .62 || (cx === 0 && cz === -1)) for (let i=0; i<18 && !v; i++){
    const vx = (cx + .5 + (hash2(cx+i*13, cz-6)-.5)*.66)*VC, vz = (cz + .5 + (hash2(cx-3, cz+i*17)-.5)*.66)*VC;
    let ok = vx*vx + vz*vz > 8100;
    for (let a=0; a<9 && ok; a++){ const r = a ? 32 : 0, px = vx + Math.sin(a*.785)*r, pz = vz + Math.cos(a*.785)*r; if (basin(px, pz) > .12 || mount(px, pz) > .02 || Math.abs(rawHeight(px, pz) - rawHeight(vx, vz)) > 4) ok = false; }
    if (ok) v = {x:vx, z:vz, y:rawHeight(vx, vz), a:hash2(cx, cz+5)*6.28, key:'v'+cx+','+cz};
  }
  vils.set(k, v); return v;
}
const villageDist = (x, z) => { const v = villageOf(x, z); return v ? Math.hypot(x-v.x, z-v.z) : 1e9; };
const hills = (x, z) => sstep(.58, .75, vnoise(x*.0062+42.47, z*.0062+65.41));
const biome = (x, z) => vnoise(x*.0085+83.43, z*.0085+17.29);
const LOX = 26.01, LOZ = -75.03;
// 큰 격자마다 점프대가 있을 수도 있다
const FC = 56, feats = new Map();
function feature(cx, cz){
  const k = cx*100003 + cz; let f = feats.get(k);
  if (f !== undefined) return f;
  f = null;
  const h = hash2(cx*7+13, cz*11-5), x = (cx+.5+(hash2(cx+3, cz-8)-.5)*.5)*FC, z = (cz+.5+(hash2(cx-6, cz+2)-.5)*.5)*FC;
  const b = basin(x, z);
  if (x*x+z*z > 900 && h < .5 && (b < .15 || b > .995) && mount(x, z) < .02 && villageDist(x, z) > 74){
    const a = hash2(cx+21, cz+17)*Math.PI*2;
    f = {x, z, a, s:Math.sin(a), c:Math.cos(a), key:'f'+cx+','+cz};
  }
  feats.set(k, f); return f;
}
const RAMP_H = 2.8, RAMP_L = 9;
function rampAt(x, z){
  const f = feature(Math.floor(x/FC), Math.floor(z/FC));
  if (!f) return 0;
  const dx = x-f.x, dz = z-f.z, v = Math.abs(dx*f.c - dz*f.s); if (v > 4.6) return 0;
  const u = dx*f.s + dz*f.c; if (u < -RAMP_L || u > 3.2) return 0;
  const t = (u+RAMP_L)/RAMP_L;
  return (u < 0 ? t*t : 1 - sstep(0, 3.2, u)) * (1 - sstep(3, 4.6, v));
}
function nearFeature(x, z, pad){
  const cx = Math.floor(x/FC), cz = Math.floor(z/FC);
  for (let a=-1; a<=1; a++) for (let b=-1; b<=1; b++){
    const f = feature(cx+a, cz+b); if (!f) continue;
    const dx = x-f.x, dz = z-f.z, u = dx*f.s + dz*f.c, v = Math.abs(dx*f.c - dz*f.s);
    if (v < 6.5+pad && u > -18-pad && u < 26+pad) return true;
  }
  return false;
}
let lastB = 0;   // 방금 계산한 자리의 분지 값
function rawHeight(x, z){
  const b = lastB = basin(x, z), mt = mount(x, z);
  let h = (vnoise(x*.011, z*.011)-.5)*18 + (vnoise(x*.043+31, z*.043-17)-.5)*4 + (vnoise(x*.16, z*.16)-.5)*.45;
  const m = hills(x, z);
  if (m > 0) h += m*((vnoise(x*.03+4.4, z*.03+8.8)-.35)*19);
  // 바람이 만든 눈 물결
  const du = sstep(.6, .74, vnoise(x*.0056-31.7, z*.0056+12.4));
  if (du > 0) h += du*1.7*Math.sin((x*.8+z*.6)*.27 + vnoise(x*.02, z*.02)*6);
  // 층층이 내려가는 언덕
  const te = sstep(.6, .7, vnoise(x*.0058+57.2, z*.0058-44.9));
  if (te > 0){ const q = h/4.5, f = Math.floor(q); h += te*((f + sstep(.5, 1, q-f))*4.5 - h); }
  if (mt > 0) h += mountOf(x, z).H*mt*(.45+.55*mt) + (vnoise(x*.045+3, z*.045)-.5)*20*mt*(1-mt);
  return h + (LAKE_Y-h)*b;
}
function height(x, z){
  let h = rawHeight(x, z); const v = villageOf(x, z);
  if (v){ const d = Math.hypot(x-v.x, z-v.z); if (d < 46) h += (v.y-h)*(1 - sstep(24, 46, d)); }
  return h + rampAt(x, z)*RAMP_H;
}
const CELL = 7;

/* ================= 텍스처 ================= */
function fbmField(size, base, oct){
  const f = new Float32Array(size*size);
  for (let y=0; y<size; y++) for (let x=0; x<size; x++){
    let v = 0, a = .5, p = base;
    for (let o=0; o<oct; o++){ v += vnoise(x/size*p, y/size*p, p)*a; a *= .5; p *= 2; }
    f[y*size+x] = v + Math.random()*.06;
  }
  return f;
}
function normalTex(size, base, strength, rx, ry){
  const h = fbmField(size, base, 5), c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'), img = g.createImageData(size, size), d = img.data, m = size-1;
  for (let y=0; y<size; y++) for (let x=0; x<size; x++){
    const dx = (h[y*size+((x+1)&m)] - h[y*size+((x-1)&m)])*strength, dy = (h[((y+1)&m)*size+x] - h[((y-1)&m)*size+x])*strength;
    const l = Math.hypot(dx, dy, 1), k = (y*size+x)*4;
    d[k] = (-dx/l*.5+.5)*255; d[k+1] = (-dy/l*.5+.5)*255; d[k+2] = (1/l*.5+.5)*255; d[k+3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx||1, ry||1);
  t.anisotropy = 4; return t;
}
function dotTex(){
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32,32,0,32,32,31);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0,0,64,64);
  return new THREE.CanvasTexture(c);
}
const DOT = dotTex();

/* ================= 렌더러 ================= */
const renderer = new THREE.WebGLRenderer({antialias:false, powerPreference:'high-performance'});
renderer.debug.checkShaderErrors = false;   // 셰이더 검사를 기다리지 않아 더 빨리 뜬다
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xdde3ee, .0068);
const camera = new THREE.PerspectiveCamera(54, innerWidth/innerHeight, .1, 2600);

const rt = new THREE.WebGLRenderTarget(1, 1, {type:THREE.HalfFloatType, samples:4});
const composer = new EffectComposer(renderer, rt);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .5, .6, 3.2);
composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: {tDiffuse:{value:null}, uTime:{value:0}, uSat:{value:1.16}},
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse;uniform float uTime,uSat;varying vec2 vUv;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  void main(){vec4 c=texture2D(tDiffuse,vUv);vec2 d=(vUv-.5)*vec2(1.15,1.);
  c.rgb*=mix(.84,1.,smoothstep(.85,.3,length(d)));
  float lu=dot(c.rgb,vec3(.3,.59,.11));c.rgb=mix(vec3(lu),c.rgb,uSat);c.rgb=mix(c.rgb,c.rgb*c.rgb*(3.-2.*c.rgb),.28);
  c.rgb+=(h(vUv*977.+fract(uTime)*31.)-.5)*.022;gl_FragColor=c;}`
});
composer.addPass(grade);

/* ================= 시간대 팔레트 ================= */
const C = h => new THREE.Color(h);
const AZ = new THREE.Vector3(-.85, 0, -.38).normalize();
const elev = e => new THREE.Vector3(AZ.x*Math.cos(e), Math.sin(e), AZ.z*Math.cos(e)).normalize();
const MOON = new THREE.Vector3(.42, .5, -.76).normalize();
const DAY = {top:C(0x3f78cc), hor:C(0xd3e2f4), sun:C(0xffe9cf), si:3.0, hs:C(0xa9c6f5), hg:C(0xdfe8f8), hi:1.0, sd:elev(.42), ld:elev(.42), sv:1, night:0, aur:0, exp:1.0, gl:7, mtn:C(0xe9eef8), win:0, fl:1, smoke:C(0xd8dbe4)};
const NIGHT = {top:C(0x060a18), hor:C(0x1b2849), sun:C(0x9db4ff), si:.8, hs:C(0x2c3d6e), hg:C(0x2b3454), hi:.6, sd:elev(-.35), ld:MOON, sv:0, night:1, aur:1, exp:1.4, gl:1.8, mtn:C(0x2b3962), win:1, fl:.5, smoke:C(0x3a4466)};
const KEYS = [
  {t:0, ...DAY},
  {t:.2, top:C(0x5774ad), hor:C(0xf1c5ab), sun:C(0xffb27c), si:2.0, hs:C(0xb9c3e6), hg:C(0xf1e1da), hi:.95, sd:elev(.1), ld:elev(.14), sv:1, night:0, aur:0, exp:1.0, gl:8, mtn:C(0xf3d6cb), win:.25, fl:.95, smoke:C(0xe9cfc6)},
  {t:.32, top:C(0x2b3b6d), hor:C(0x9da5d0), sun:C(0x9aa6e0), si:.5, hs:C(0x7180b8), hg:C(0x8f97bd), hi:.75, sd:elev(-.06), ld:MOON, sv:.3, night:.35, aur:.1, exp:1.15, gl:2, mtn:C(0x8e98c6), win:1, fl:.7, smoke:C(0x8890b0)},
  {t:.44, ...NIGHT},
  {t:.74, ...NIGHT, top:C(0x0a1024), aur:.7},
  {t:.88, top:C(0x4e5f95), hor:C(0xefc0c6), sun:C(0xffc2a6), si:1.6, hs:C(0xaab3dc), hg:C(0xe9d7dd), hi:.95, sd:elev(.07), ld:elev(.12), sv:1, night:.1, aur:0, exp:1.0, gl:7, mtn:C(0xe2c6d1), win:.3, fl:.9, smoke:C(0xe0cbd0)},
  {t:1, ...DAY}
];
const ST = {};
for (const f in KEYS[0]){ const v = KEYS[0][f]; ST[f] = v && v.clone ? v.clone() : v; }
function mixKeys(t){
  let i = 0; while (i < KEYS.length-2 && t >= KEYS[i+1].t) i++;
  const a = KEYS[i], b = KEYS[i+1]; let k = (t-a.t)/(b.t-a.t); k = k*k*(3-2*k);
  for (const f in a){
    if (f === 't') continue; const va = a[f], vb = b[f];
    if (va.isColor) ST[f].copy(va).lerp(vb, k);
    else if (va.isVector3) ST[f].copy(va).lerp(vb, k).normalize();
    else ST[f] = va + (vb-va)*k;
  }
}
const clockName = t => t < .17 ? '오후' : t < .3 ? '해질녘' : t < .42 ? '저녁' : t < .8 ? '밤' : t < .93 ? '새벽' : '아침';

/* ================= 하늘 ================= */
const skyU = {top:{value:new THREE.Color()}, hor:{value:new THREE.Color()}, sunDir:{value:new THREE.Vector3()}, sunCol:{value:new THREE.Color()}, moonDir:{value:MOON}, sv:{value:1}, night:{value:0}, aur:{value:0}, time:{value:0}};
const sky = new THREE.Mesh(new THREE.SphereGeometry(2000, 48, 24), new THREE.ShaderMaterial({
  side:THREE.BackSide, depthWrite:false, uniforms:skyU,
  vertexShader: 'varying vec3 vp;void main(){vp=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform vec3 top,hor,sunDir,sunCol,moonDir;uniform float sv,night,aur,time;varying vec3 vp;
  float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
  float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=n2(p)*a;p=p*2.03+17.1;a*=.5;}return v;}
  void main(){
    vec3 d=normalize(vp);float y=d.y;
    vec3 c=mix(hor,top,pow(smoothstep(-.02,.75,y),.55));
    float s=max(dot(d,sunDir),0.);
    c+=sunCol*(pow(s,5.)*.35+pow(s,48.)*.6)*sv;
    c+=sunCol*smoothstep(.99955,.9998,s)*24.*sv*smoothstep(-.03,.01,sunDir.y);
    if(y>0.){
      vec2 uv=d.xz/(y+.12)*1.3+vec2(time*.004,time*.0015);
      float cl=smoothstep(.48,.86,fbm(uv));
      vec3 cc=mix(hor*1.04,sunCol*.9+hor*.3,pow(s,3.)*sv)*mix(1.,.35,night);
      c=mix(c,cc,cl*.6*smoothstep(.0,.18,y));
      vec3 sd=d*260.;vec3 id=floor(sd);float r=h31(id);
      float st=step(.9965,r)*smoothstep(.45,.0,length(fract(sd)-.5))*(.55+.45*sin(time*2.5+r*400.));
      c+=vec3(.9,.93,1.)*st*night*smoothstep(.02,.25,y)*(1.-cl)*2.2;
      if(aur>0.){
        vec2 q=d.xz/(y+.3);float band=0.;
        for(int i=0;i<3;i++){float fi=float(i);
          float w=sin(q.x*1.1+fi*2.1+time*.04+n2(q*.7+fi*3.+time*.02)*3.2);
          band+=exp(-pow((q.y+1.3+fi*.45-w*.55)*2.6,2.))*(.6+.4*n2(vec2(q.x*6.+time*.3,fi)));}
        vec3 ac=mix(vec3(.15,1.,.55),vec3(.55,.3,1.),smoothstep(.25,.7,y));
        c+=ac*band*aur*.55*smoothstep(.02,.3,y)*(1.-cl*.7);
      }
    }
    float m=max(dot(d,moonDir),0.);
    c+=vec3(.85,.9,1.)*(smoothstep(.99965,.9998,m)*6.+pow(m,60.)*.25)*night;
    c=mix(c,hor,smoothstep(.0,-.1,y));
    gl_FragColor=vec4(c,1.);
  }`
}));
sky.frustumCulled = false; sky.renderOrder = 9; scene.add(sky);   // 가려지는 하늘을 계산하지 않게 마지막에 그린다

// 먼 산
const mtnMats = [];
function mountainRing(radius, base, amp, seed, haze){
  const N = 260, pos = [], kk = [], idx = [];
  for (let i=0; i<=N; i++){
    const a = i/N*Math.PI*2, p = (i%N)/N*14;
    let h = base + amp*(vnoise(p, seed, 14)*.65 + vnoise(p*3.2, seed+5, 44.8)*.25 + vnoise(p*9, seed+9, 126)*.1);
    const x = Math.cos(a)*radius, z = Math.sin(a)*radius;
    pos.push(x, -40, z, x, h, z); kk.push(0, 1);
    if (i < N){ const k = i*2; idx.push(k, k+1, k+2, k+1, k+3, k+2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('k', new THREE.Float32BufferAttribute(kk, 1));
  g.setIndex(idx);
  const m = new THREE.ShaderMaterial({
    uniforms:{hor:skyU.hor, lit:{value:new THREE.Color()}, haze:{value:haze}}, side:THREE.DoubleSide,
    vertexShader:'attribute float k;varying float vk;varying vec3 vp;void main(){vk=k;vp=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform vec3 hor,lit;uniform float haze;varying float vk;varying vec3 vp;
    void main(){float r=fract(sin(dot(floor(vp.xz*.05),vec2(12.9,78.2)))*43758.5);
    vec3 c=mix(hor,lit*(.92+.08*r),(1.-haze)*(.35+.65*smoothstep(.15,1.,vk)));gl_FragColor=vec4(c,1.);}`
  });
  mtnMats.push(m);
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 8; return mesh;
}
const mountains = new THREE.Group();
mountains.add(mountainRing(1500, 60, 260, 3, .55), mountainRing(1100, 25, 160, 9, .3));
scene.add(mountains);

/* ================= 빛 ================= */
const hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 1); scene.add(hemi);
const sunLight = new THREE.DirectionalLight(0xffffff, 2);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
Object.assign(sunLight.shadow.camera, {left:-42, right:42, top:42, bottom:-42, near:1, far:260});
sunLight.shadow.bias = -.0004; sunLight.shadow.normalBias = .05;
scene.add(sunLight, sunLight.target);

/* ================= 재질 ================= */
const snowN = normalTex(256, 8, 4, 1, 1);
const ballN = normalTex(256, 6, 5, 3, 2);
const smN = ballN.clone(); smN.repeat.set(2, 2); smN.needsUpdate = true;

// 눈 위 굴린 자국 맵 (월드 좌표 캔버스)
const TRS = 512, TRW = 140, UPP = TRW/TRS;
const trailCv = document.createElement('canvas'); trailCv.width = trailCv.height = TRS;
const tctx = trailCv.getContext('2d');
const trailTmp = document.createElement('canvas'); trailTmp.width = trailTmp.height = TRS;
const trailTex = new THREE.CanvasTexture(trailCv);
trailTex.flipY = false; trailTex.generateMipmaps = false; trailTex.minFilter = THREE.LinearFilter;
const trailO = new THREE.Vector2();
let trailDirty = false;
function trailRecenter(px, pz, force){
  const cx = trailO.x + TRW/2, cz = trailO.y + TRW/2;
  if (!force && Math.abs(px-cx) < TRW*.22 && Math.abs(pz-cz) < TRW*.22) return;
  if (force){ tctx.clearRect(0,0,TRS,TRS); trailO.set(Math.round(px/UPP)*UPP - TRW/2, Math.round(pz/UPP)*UPP - TRW/2); trailDirty = true; return; }
  const sx = Math.round((px-cx)/UPP), sz = Math.round((pz-cz)/UPP);
  const t = trailTmp.getContext('2d'); t.clearRect(0,0,TRS,TRS); t.drawImage(trailCv, 0, 0);
  tctx.clearRect(0,0,TRS,TRS); tctx.drawImage(trailTmp, -sx, -sz);
  trailO.x += sx*UPP; trailO.y += sz*UPP; trailDirty = true;
}
function stamp(x, z, r, a){
  const u = (x-trailO.x)/UPP, v = (z-trailO.y)/UPP, rp = r/UPP;
  const g = tctx.createRadialGradient(u, v, 0, u, v, rp);
  g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(.55, `rgba(255,255,255,${a*.75})`); g.addColorStop(1, 'rgba(255,255,255,0)');
  tctx.fillStyle = g; tctx.beginPath(); tctx.arc(u, v, rp, 0, 6.3); tctx.fill(); trailDirty = true;
}
function trailFade(){ tctx.globalCompositeOperation = 'destination-out'; tctx.fillStyle = 'rgba(0,0,0,.02)'; tctx.fillRect(0,0,TRS,TRS); tctx.globalCompositeOperation = 'source-over'; trailDirty = true; }

const groundU = {uTrail:{value:trailTex}, uTrailO:{value:trailO}, uTrailS:{value:TRW}, uGlint:{value:new THREE.Color()}, uSkyT:skyU.top, uSkyH:skyU.hor};
const groundMat = new THREE.MeshStandardMaterial({color:0xf3f6fc, roughness:.86, normalMap:snowN, normalScale:new THREE.Vector2(.35,.35)});
groundMat.onBeforeCompile = s => {
  Object.assign(s.uniforms, groundU);
  s.vertexShader = s.vertexShader
    .replace('#include <common>', `#include <common>
uniform sampler2D uTrail;uniform vec2 uTrailO;uniform float uTrailS;varying vec3 vW;attribute vec3 aB;varying vec3 vB;`)
    .replace('#include <begin_vertex>', `#include <begin_vertex>
vec4 wq=modelMatrix*vec4(transformed,1.);vec2 tuv=(wq.xz-uTrailO)/uTrailS;
float trv=textureLod(uTrail,tuv,0.).a*step(0.,tuv.x)*step(tuv.x,1.)*step(0.,tuv.y)*step(tuv.y,1.);
transformed.y-=trv*.42;vW=wq.xyz;vW.y-=trv*.42;vB=aB;`);
  s.fragmentShader = s.fragmentShader
    .replace('#include <common>', `#include <common>
uniform sampler2D uTrail;uniform vec2 uTrailO;uniform float uTrailS;uniform vec3 uGlint,uSkyT,uSkyH;varying vec3 vW;varying vec3 vB;
float trl(vec2 w){vec2 t=(w-uTrailO)/uTrailS;if(t.x<0.||t.y<0.||t.x>1.||t.y>1.)return 0.;return texture2D(uTrail,t).a;}
float hsh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y);}
float crk(vec2 p,float w){vec2 i=floor(p),f=fract(p);float a=8.,b=8.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 o=vec2(hsh(i+g),hsh(i+g+31.7));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return 1.-smoothstep(0.,w,b-a);}`)
    .replace('#include <color_fragment>', `#include <color_fragment>
float tr0=trl(vW.xz);diffuseColor.rgb*=mix(vec3(1.),vec3(.78,.84,.98),tr0);
diffuseColor.rgb*=mix(vec3(1.),vec3(.74,.9,1.04),vB.z)*mix(vec3(1.),vec3(.6,.79,1.),vB.y);
float iN=vn(vW.xz*.35)*.6+vn(vW.xz*1.3)*.4;
float ice=smoothstep(.93,.975,vB.x+(iN-.5)*.05)*(1.-smoothstep(.02,.12,vB.y));
float drift=smoothstep(.6,.8,vn(vW.xz*vec2(.09,.16)+7.)*.75+iN*.25);
ice*=1.-drift*.85;
if(ice>.001){vec2 cw=vW.xz+(iN-.5)*2.2;float ck=crk(cw*.13,.035)*.8+crk(cw*.42+9.,.03)*.3;
vec3 ic=mix(vec3(.05,.17,.27),vec3(.16,.36,.47),iN);ic=mix(ic,vec3(.62,.8,.9),clamp(ck,0.,1.)*.75);
diffuseColor.rgb=mix(diffuseColor.rgb,ic,ice);}`)
    .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.4,ice);`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
vec2 tg=vec2(trl(vW.xz+vec2(.3,0.))-trl(vW.xz-vec2(.3,0.)),trl(vW.xz+vec2(0.,.3))-trl(vW.xz-vec2(0.,.3)));
normal=normalize(mix(normal,nonPerturbedNormal,ice*.9));
normal=normalize(normal+(viewMatrix*vec4(tg.x*1.5,0.,tg.y*1.5,0.)).xyz);`)
    .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{vec2 gc=vW.xz*24.;vec2 gi=floor(gc);vec2 gf=fract(gc)-.5;vec3 vd=normalize(cameraPosition-vW);
float k=hsh(gi+floor(vd.x*7.+vd.z*5.+vd.y*9.)*.173);
float sp=step(.988,k)*smoothstep(.2,.02,length(gf))*smoothstep(32.,3.,distance(cameraPosition,vW));
totalEmissiveRadiance+=uGlint*sp*(1.-tr0*.8)*(1.-ice);
if(ice>.001){float fr=pow(1.-clamp(vd.y,0.,1.),3.);totalEmissiveRadiance+=ice*mix(uSkyT,uSkyH,clamp(1.1-vd.y*1.3,0.,1.))*(.1+.6*fr);}}`);
};
groundMat.customProgramCacheKey = () => 'ground-v3';

const snowMat = new THREE.MeshStandardMaterial({color:0xf4f7fd, roughness:.88, normalMap:ballN, normalScale:new THREE.Vector2(.9,.9), emissive:0x0b1222});

/* ================= 지형 타일 ================= */
const TILE = 64, SEG = 48, TR = 3, NV = SEG+1;
const tileIndex = [];
for (let j=0; j<SEG; j++) for (let i=0; i<SEG; i++){ const a = j*NV+i, b = a+1, c = a+NV, d = c+1; tileIndex.push(a, c, b, b, c, d); }
const hgrid = new Float32Array((NV+2)*(NV+2)), bgrid = new Float32Array((NV+2)*(NV+2));
const tiles = new Map(), tilePool = [], tileQueue = [];
const now = () => performance.now();
// 타일 하나를 여러 프레임에 나눠 계산한다. 다 되면 true
let job = null;
function tileRows(until){
  const st = TILE/SEG, W = NV+2;
  while (job.j < W){
    const z = job.tz*TILE + (job.j-1)*st, r = job.j++*W;
    for (let i=0; i<W; i++){ hgrid[r+i] = height(job.tx*TILE + (i-1)*st, z); bgrid[r+i] = lastB; }
    if (now() > until) break;
  }
  return job.j >= W;
}
function fillTile(mesh, tx, tz){
  const g = mesh.geometry, p = g.attributes.position.array, n = g.attributes.normal.array, uv = g.attributes.uv.array, B = g.attributes.aB.array;
  const st = TILE/SEG, W = NV+2;
  for (let j=0; j<NV; j++) for (let i=0; i<NV; i++){
    const k = j*NV+i, lx = i/SEG*TILE, lz = j/SEG*TILE, wx = tx*TILE+lx, wz = tz*TILE+lz;
    const q0 = (j+1)*W+i+1, h = hgrid[q0], hx = (hgrid[q0+1]-hgrid[q0-1])/(2*st), hz = (hgrid[q0+W]-hgrid[q0-W])/(2*st);
    B[k*3] = bgrid[q0]; B[k*3+1] = rampAt(wx, wz); B[k*3+2] = 0;
    const l = Math.hypot(hx, 1, hz);
    p[k*3] = lx; p[k*3+1] = h; p[k*3+2] = lz;
    n[k*3] = -hx/l; n[k*3+1] = 1/l; n[k*3+2] = -hz/l;
    uv[k*2] = wx/5; uv[k*2+1] = wz/5;
  }
  g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = g.attributes.uv.needsUpdate = g.attributes.aB.needsUpdate = true;
  g.computeBoundingSphere(); g.boundingSphere.radius += 2;
  mesh.position.set(tx*TILE, 0, tz*TILE); mesh.visible = true;
}
function newTileMesh(){
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NV*NV*3), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(NV*NV*3), 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(NV*NV*2), 2));
  g.setAttribute('aB', new THREE.BufferAttribute(new Float32Array(NV*NV*3), 3));
  g.setIndex(tileIndex);
  const m = new THREE.Mesh(g, groundMat); m.receiveShadow = true; scene.add(m); return m;
}
let tileC = '';
function updateTiles(px, pz, all){
  const cx = Math.floor(px/TILE), cz = Math.floor(pz/TILE), at = cx+','+cz;
  if (at !== tileC || all){
    tileC = at;
    for (const [k, m] of tiles){
      const [tx, tz] = k.split(',').map(Number);
      if (Math.abs(tx-cx) > TR+1 || Math.abs(tz-cz) > TR+1){ m.visible = false; tilePool.push(m); tiles.delete(k); }
    }
    tileQueue.length = 0; job = null;
    for (let dz=-TR; dz<=TR; dz++) for (let dx=-TR; dx<=TR; dx++) if (!tiles.has((cx+dx)+','+(cz+dz))) tileQueue.push([cx+dx, cz+dz, dx*dx+dz*dz]);
    tileQueue.sort((a, b) => a[2]-b[2]);
  }
  const until = all ? Infinity : now() + 2;
  while (tileQueue.length){
    const [tx, tz] = tileQueue[0]; if (!job) job = {tx, tz, j:0};
    if (!tileRows(until)) return;
    const m = tilePool.pop() || newTileMesh(); fillTile(m, tx, tz); tiles.set(tx+','+tz, m); tileQueue.shift(); job = null;
    if (!all) return;
  }
}

/* ================= 지오메트리 도구 ================= */
function colorize(g, fn){
  const p = g.attributes.position, n = g.attributes.normal, a = new Float32Array(p.count*3);
  for (let i=0; i<p.count; i++){
    const c = fn(p.getX(i), p.getY(i), p.getZ(i), n ? n.getY(i) : 1);
    a[i*3] = c[0]; a[i*3+1] = c[1]; a[i*3+2] = c[2];
  }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g;
}
function merge(list){
  let total = 0; for (const g of list) total += g.attributes.position.count;
  const pos = new Float32Array(total*3), nor = new Float32Array(total*3), col = new Float32Array(total*3), uv = new Float32Array(total*2), idx = [];
  let off = 0;
  for (let g of list){
    if (!g.index) g = (() => { const ix = []; for (let i=0; i<g.attributes.position.count; i++) ix.push(i); g.setIndex(ix); return g; })();
    const c = g.attributes.position.count;
    pos.set(g.attributes.position.array, off*3); nor.set(g.attributes.normal.array, off*3); col.set(g.attributes.color.array, off*3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, off*2);
    for (const i of g.index.array) idx.push(i+off);
    off += c;
  }
  const m = new THREE.BufferGeometry();
  m.setAttribute('position', new THREE.BufferAttribute(pos, 3)); m.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  m.setAttribute('color', new THREE.BufferAttribute(col, 3)); m.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  m.setIndex(idx); m.computeBoundingSphere(); return m;
}
const mix3 = (a, b, t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t];
const cl01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
function lumpySphere(r, ws, hs, amt){
  const g = new THREE.SphereGeometry(r, ws, hs), p = g.attributes.position, v = new THREE.Vector3();
  for (let i=0; i<p.count; i++){
    v.fromBufferAttribute(p, i).normalize();
    const n = vnoise(v.x*3+7, v.y*3+v.z*1.3) + vnoise(v.z*4-2, v.x*4+v.y*2) + vnoise(v.y*9, v.z*9+v.x*3)*.5;
    v.multiplyScalar(r*(1 + amt*(n/2.5 - .5))); p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals(); return g;
}
const SNOWC = [.86,.89,.96];

/* ================= 나무 ================= */
function pine(seed, H, W, green, lo){
  let sd = seed*97; const rnd = () => hash2(sd++, 811);
  const parts = [], tips = green.map((v, i) => v*[2.6, 2.3, 2.1][i]);
  const trunk = new THREE.CylinderGeometry(.03, .24, H*.97, 7, 4); trunk.translate(0, H*.47 - .5, 0);
  parts.push(colorize(trunk, () => [.05,.028,.016]));
  // 안쪽을 채우는 어두운 심
  const core = new THREE.ConeGeometry(W*.5, H*.86, 9, 1, true); core.translate(0, H*.53, 0);
  parts.push(colorize(core, () => green.map(v => v*.55)));
  const NS = 4, NR = 6, rows = Math.round(H*1.75);
  for (let L=0; L<rows; L++){
    const f = L/(rows-1), y = .75 + (H-1.25)*Math.pow(f, .93), len = (W*Math.pow(1-f, .82) + .2)*(.9 + rnd()*.2), n = Math.max(4, Math.round(11 - f*6.5)), a0 = L*2.4 + rnd();
    for (let b=0; b<n; b++){
      const a = a0 + b/n*Math.PI*2 + (rnd()-.5)*.35, l = len*(.8 + rnd()*.32), ca = Math.cos(a), sa = Math.sin(a), droop = l*(.3 + rnd()*.16), load = .55 + rnd()*.45, w0 = Math.min(.62, l*.36) + .05;
      const pos = [], col = [], idx = [];
      for (let i=0; i<=NS; i++){
        const keep = !lo || i%2 === 0, ring = i/2*3;
        const t = i/NS, d = t*l, cy = y + .12*Math.sin(t*2.2) - droop*Math.pow(t, 1.7), w = w0*(i === NS ? .1 : Math.pow(Math.sin(Math.PI*Math.min(.97, .2+t*.72)), .8))*(i%2 ? 1.14 : .9), th = w*.5;
        for (let k=0; k<NR; k++){
          const q = k/NR*Math.PI*2, side = Math.cos(q)*w, up = Math.sin(q), top = up > .3;
          const lift = top ? th*(.55 + load*.75) : up < -.3 ? -th*.55 : -th*.3;
          const c = top ? mix3(tips, SNOWC, cl01(load*1.7 - t*t*1.25 + (rnd()-.5)*.3)) : up < -.3 ? green.map(v => v*.7) : mix3(tips, SNOWC, rnd()*.07);
          if (lo){
            if (!keep || k%2) continue; const wide = side*1.25; pos.push(ca*d - sa*wide, cy + lift, sa*d + ca*wide); col.push(c[0], c[1], c[2]);
            if (i < NS){ const p = ring + k/2, q2 = ring + (k/2+1)%3; idx.push(p, p+3, q2, q2, p+3, q2+3); }
            continue;
          }
          pos.push(ca*d - sa*side, cy + lift, sa*d + ca*side); col.push(c[0], c[1], c[2]);
          if (i < NS){ const p = i*NR+k, q2 = i*NR+(k+1)%NR; idx.push(p, p+NR, q2, q2, p+NR, q2+NR); }
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      g.setIndex(idx); g.computeVertexNormals(); parts.push(g);
    }
  }
  const cap = new THREE.SphereGeometry(.13, 8, 6); cap.scale(1, 1.9, 1); cap.translate(0, H - .25, 0); parts.push(colorize(cap, () => SNOWC));
  return merge(parts);
}
const treeMat = new THREE.MeshStandardMaterial({vertexColors:true, roughness:.92});
const windU = {uTime:{value:0}};
// 카메라 바로 앞이나 눈덩이를 가리는 부분은 점묘로 비쳐 보이게
const focU = {value:new THREE.Vector4(0, 0, 11, 1)};
function seeThrough(s){
  s.uniforms.uFoc = focU;
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vNear;').replace('#include <project_vertex>', '#include <project_vertex>\nvNear=-mvPosition.z;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vNear;uniform vec4 uFoc;')
    .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
float keep=min(smoothstep(3.5,9.5,vNear),max(smoothstep(uFoc.z-1.5,uFoc.z,vNear),.12+.88*smoothstep(.13,.24,length(gl_FragCoord.xy-uFoc.xy)/uFoc.w)));
if(keep<.999&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>=keep)discard;`);
}
treeMat.onBeforeCompile = s => {
  s.uniforms.uTime = windU.uTime;
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;')
    .replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17;
float sw=sin(uTime*1.1+ph)*.6+sin(uTime*2.3+ph*1.7)*.3;
transformed.x+=sw*.0025*transformed.y*transformed.y;transformed.z+=sw*.0015*transformed.y*transformed.y;
#endif`);
  seeThrough(s);
};
treeMat.customProgramCacheKey = () => 'tree-v4';
const TREE_MAX = 700;
// 상고대 핀 자작나무
function birch(seed, berry, lo){
  let sd = seed; const rnd = () => hash2(sd++, 4711);
  const parts = [], up = new THREE.Vector3(0, 1, 0), Q = new THREE.Quaternion();
  const trunk = new THREE.CylinderGeometry(.07, .2, 7, lo ? 6 : 12, lo ? 24 : 60, true); trunk.translate(0, 3.2, 0);
  { const p = trunk.attributes.position; for (let i=0; i<p.count; i++){ const y = p.getY(i); p.setX(i, p.getX(i) + Math.sin(y*.55)*.16); } trunk.computeVertexNormals(); }
  parts.push(colorize(trunk, (x, y, z) => { const a = Math.atan2(z, x); return vnoise(a*1.4+9, y*7) > .72 || vnoise(a*.9, y*2.3+40) > .84 ? [.035,.03,.03] : mix3([.62,.6,.58], SNOWC, vnoise(x*4, y*2)); }));
  let nth = 0;
  const twig = (o, d, len, r, lv) => {
    if (lo && lv > 1 && nth++%2) return;
    const g = new THREE.CylinderGeometry(r*.45, r, len, lo || lv > 1 ? 3 : 5, 1, true); g.translate(0, len/2, 0);
    g.applyQuaternion(Q.setFromUnitVectors(up, d)); g.translate(o.x, o.y, o.z);
    parts.push(colorize(g, (x, y, z, ny) => lv === 0 ? mix3([.16,.13,.12], SNOWC, cl01(ny*1.6+.35)) : mix3([.5,.56,.68], SNOWC, cl01(ny+.6))));
    if (berry && lv === 1 && rnd() < .55) for (let i=0; i<4; i++){
      const b = new THREE.SphereGeometry(.085, lo ? 4 : 6, lo ? 3 : 5); b.translate(o.x + d.x*len + (rnd()-.5)*.2, o.y + d.y*len - rnd()*.2, o.z + d.z*len + (rnd()-.5)*.2);
      parts.push(colorize(b, (x, y, z, ny) => ny > .75 ? SNOWC : [.62,.02,.02]));
    }
    if (lv >= 2) return;
    const n = lv ? 4 : 5;
    for (let i=0; i<n; i++){
      const t = .35 + .65*(i+1)/n, p = o.clone().addScaledVector(d, len*t);
      const e = d.clone().add(new THREE.Vector3(rnd()-.5, (rnd()-.5)*.7+.1, rnd()-.5).multiplyScalar(1.7)).normalize();
      twig(p, e, len*(.42+rnd()*.2), r*.55, lv+1);
    }
  };
  for (let i=0; i<11; i++){
    const y = 2.5 + i*.4, a = i*2.4 + rnd(), k = 1 - i/15;
    twig(new THREE.Vector3(Math.sin(y*.55)*.16, y, 0), new THREE.Vector3(Math.cos(a), .75+rnd()*.5, Math.sin(a)).normalize(), 1.9*k+.3, .05*k+.012, 0);
  }
  return merge(parts);
}
const trees = lo => [pine(1, 7.4, 2.25, [.014,.062,.040], lo), pine(2, 5.6, 2.1, [.020,.070,.040], lo), pine(3, 8.8, 2.35, [.010,.052,.042], lo), birch(7, false, lo), birch(91, true, lo)];
const KINDS = 5, treeGeos = trees(false).concat(trees(true));   // 앞의 다섯은 가까이, 뒤의 다섯은 멀리
let treeFar = 45;
const treeMeshes = treeGeos.map(g => {
  const m = new THREE.InstancedMesh(g, treeMat, TREE_MAX); m.castShadow = m.receiveShadow = true; scene.add(m); return m;
});

/* ================= 바위 ================= */
const rockGeo = (() => {
  const g = new THREE.IcosahedronGeometry(1, 3), p = g.attributes.position, v = new THREE.Vector3();
  for (let i=0; i<p.count; i++){
    v.fromBufferAttribute(p, i);
    const n = vnoise(v.x*1.7+3, v.z*1.7+v.y) + vnoise(v.y*3.1, v.x*3.1-v.z)*.5;
    v.multiplyScalar(.75 + n*.35); v.y = v.y*.62; p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  colorize(g, (x, y, z, ny) => mix3([.035,.035,.04], SNOWC, cl01((ny - .45)*4 + (vnoise(x*3, z*3)-.5))));
  return g;
})();
const ROCK_MAX = 200;
const rocks = new THREE.InstancedMesh(rockGeo, new THREE.MeshStandardMaterial({vertexColors:true, roughness:.95, flatShading:true}), ROCK_MAX);
rocks.castShadow = rocks.receiveShadow = true; scene.add(rocks);

/* ================= 눈사람 ================= */
const snowmanGeo = (() => {
  const parts = [], M = new THREE.Matrix4();
  const put = (g, col, x, y, z, rx, rz) => { if (rx || rz){ M.makeRotationFromEuler(new THREE.Euler(rx||0, 0, rz||0)); g.applyMatrix4(M); } g.translate(x, y, z); parts.push(colorize(g, () => col)); };
  put(lumpySphere(.95, 40, 28, .07), SNOWC, 0, .78, 0);
  put(lumpySphere(.68, 36, 24, .07), SNOWC, 0, 2.02, 0);
  put(lumpySphere(.48, 32, 22, .07), SNOWC, 0, 2.94, 0);
  const coal = [.008,.008,.01];
  put(new THREE.SphereGeometry(.065, 8, 6), coal, -.16, 3.04, .43);
  put(new THREE.SphereGeometry(.065, 8, 6), coal, .16, 3.04, .43);
  for (let i=0; i<5; i++){ const a = (i-2)*.17; put(new THREE.SphereGeometry(.04, 6, 4), coal, Math.sin(a)*.4, 2.76 - Math.abs(a)*.25 + .05, Math.cos(a)*.4 + .02); }
  for (let i=0; i<3; i++) put(new THREE.SphereGeometry(.06, 8, 6), coal, 0, 2.3 - i*.3, .66 - i*.01);
  put(new THREE.ConeGeometry(.075, .55, 10), [.75,.16,.02], 0, 2.93, .68, Math.PI/2);
  put(new THREE.TorusGeometry(.5, .13, 10, 24), [.42,.015,.02], 0, 2.52, 0, Math.PI/2);
  put(new THREE.BoxGeometry(.22, .7, .09), [.42,.015,.02], .3, 2.2, .44, 0, .18);
  const hat = new THREE.CylinderGeometry(.32, .34, .42, 16); put(hat, [.01,.01,.012], 0, 3.52, 0);
  put(new THREE.CylinderGeometry(.5, .5, .05, 20), [.01,.01,.012], 0, 3.32, 0);
  put(new THREE.CylinderGeometry(.33, .35, .08, 16), [.42,.015,.02], 0, 3.38, 0);
  for (const s of [-1, 1]) put(new THREE.CylinderGeometry(.03, .05, 1.4, 5), [.05,.03,.016], s*1.08, 2.35, 0, 0, s*-1.0);
  return merge(parts);
})();
const SM_MAX = 16, SM_GOLD = new THREE.Color().setRGB(1.6, .98, .3), WHITEC = new THREE.Color(1, 1, 1);
const snowmanMesh = new THREE.InstancedMesh(snowmanGeo, new THREE.MeshStandardMaterial({vertexColors:true, roughness:.86, normalMap:smN, normalScale:new THREE.Vector2(.6,.6)}), SM_MAX);
snowmanMesh.castShadow = snowmanMesh.receiveShadow = true; scene.add(snowmanMesh);

/* ================= 통나무집 ================= */
const cabin = (() => {
  const parts = [], win = [];
  const wood = [.09,.045,.022], dark = [.03,.016,.01], stone = [.06,.06,.065];
  const box = (w, h, d, x, y, z, fn, sy) => { const g = new THREE.BoxGeometry(w, h, d, 1, sy||1, 1); g.translate(x, y, z); parts.push(colorize(g, fn)); return g; };
  box(5.2, 2.6, 4.2, 0, 1.3, 0, (x, y) => { const k = (y*3.1)%1; return mix3(wood, dark, k < .18 ? .7 : 0); }, 16);
  box(5.6, 2.4, 4.6, 0, -1.15, 0, () => stone);
  const a = .62, L = 1.75, ridge = 2.6 + L*Math.sin(a) + .15;
  for (const s of [1, -1]){
    const g = new THREE.BoxGeometry(6.2, .42, 3.6); g.rotateX(s*a); g.translate(0, ridge - L*Math.sin(a), s*L*Math.cos(a));
    g.computeVertexNormals(); parts.push(colorize(g, (x, y, z, ny) => ny > .3 ? SNOWC : dark));
  }
  for (const sx of [-2.6, 2.6]){
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([sx,2.6,-2.1, sx,2.6,2.1, sx,ridge-.05,0], 3));
    g.setIndex(sx > 0 ? [0,2,1] : [0,1,2]); g.computeVertexNormals(); parts.push(colorize(g, () => wood));
  }
  box(.7, 2, .7, 1.6, 3.7, -.9, (x, y, z, ny) => ny > .5 ? SNOWC : stone);
  box(1, 1.8, .1, 0, .9, 2.12, () => dark);
  const wq = (w, h, x, y, z, ry) => { const g = new THREE.PlaneGeometry(w, h); if (ry) g.rotateY(ry); g.translate(x, y, z); win.push(colorize(g, () => [1,1,1])); };
  wq(.85, .75, -1.6, 1.45, 2.13); wq(.85, .75, 1.6, 1.45, 2.13); wq(.9, .75, 2.63, 1.45, 0, Math.PI/2); wq(.9, .75, -2.63, 1.45, 0, -Math.PI/2);
  return {body:merge(parts), win:merge(win)};
})();
const CAB_MAX = 14;
const cabinMesh = new THREE.InstancedMesh(cabin.body, new THREE.MeshStandardMaterial({vertexColors:true, roughness:.9}), CAB_MAX);
cabinMesh.castShadow = cabinMesh.receiveShadow = true; scene.add(cabinMesh);
const winMat = new THREE.MeshBasicMaterial({color:0x000000});
const winMesh = new THREE.InstancedMesh(cabin.win, winMat, CAB_MAX); scene.add(winMesh);
const glowGeo = new THREE.PlaneGeometry(11, 9); glowGeo.rotateX(-Math.PI/2);
const glowMat = new THREE.MeshBasicMaterial({map:DOT, color:0xffa050, transparent:true, opacity:0, blending:THREE.AdditiveBlending, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-4});
const glowMesh = new THREE.InstancedMesh(glowGeo, glowMat, CAB_MAX); scene.add(glowMesh);
const WIN_ON = new THREE.Color().setRGB(7, 3.4, 1.1), WIN_OFF = new THREE.Color().setRGB(.02, .025, .035);

/* ================= 점프대 깃발 ================= */
const flagGeo = (() => {
  const pole = new THREE.CylinderGeometry(.045, .055, 3.6, 8); pole.translate(0, 1.2, 0);
  const tip = new THREE.SphereGeometry(.085, 10, 8); tip.translate(0, 3.03, 0);
  const cloth = new THREE.BoxGeometry(1.25, .72, .035, 14, 1, 1), p = cloth.attributes.position;
  for (let i=0; i<p.count; i++){ const t = (p.getX(i)+.625)/1.25; p.setXYZ(i, t*1.25+.04, 2.6 + p.getY(i)*(1-t*.92), p.getZ(i) + Math.sin(t*6)*.11*t); }
  cloth.computeVertexNormals();
  return merge([colorize(pole, () => [.55,.56,.6]), colorize(tip, () => [.9,.55,.1]), colorize(cloth, () => [.78,.05,.035])]);
})();
const FE_MAX = 24, FL_MAX = FE_MAX*4;
const flags = new THREE.InstancedMesh(flagGeo, treeMat, FL_MAX); flags.castShadow = true; scene.add(flags);

/* ================= 크리스마스 마을과 희귀한 것들 ================= */
const WARM = [1,.62,.24], RED = [1,.1,.06], GOLD = [1,.74,.2], ICEB = [.6,.8,1];
const bulbMat = new THREE.MeshBasicMaterial({vertexColors:true});   // 밤이 되면 밝아진다
const plainMat = new THREE.MeshStandardMaterial({vertexColors:true, roughness:.8});
const ballAt = (r, x, y, z, c, d) => { const g = new THREE.SphereGeometry(r, d||7, d ? d-2 : 5); g.translate(x, y, z); return colorize(g, () => c); };
// 나무를 감고 올라가는 꼬마전구
function wrapBulbs(H, W, n, turns, r){
  const out = [];
  for (let i=0; i<n; i++){
    const f = i/(n-1)*.93, y = .95 + (H-1.25)*Math.pow(f, .93), rad = (W*Math.pow(1-f, .82) + .2)*.97, a = Math.sqrt(f)*turns*Math.PI*2, q = hash2(i, 77);
    out.push(ballAt(r, Math.cos(a)*rad, y - rad*.2, Math.sin(a)*rad, q < .66 ? WARM : q < .84 ? RED : GOLD));
  }
  return out;
}
function starGeo(R0, depth){
  const s = new THREE.Shape(); for (let i=0; i<10; i++){ const a = i/10*Math.PI*2 + Math.PI/2, q = i%2 ? R0*.44 : R0; s[i ? 'lineTo' : 'moveTo'](Math.cos(a)*q, Math.sin(a)*q); }
  const g = new THREE.ExtrudeGeometry(s, {depth, bevelEnabled:true, bevelSize:R0*.08, bevelThickness:depth*.8, bevelSegments:2}); g.translate(0, 0, -depth/2); return g;
}
function giftGeo(box, rib, w, h){
  const out = [], bx = (a, b, c, x, y, z, col) => { const g = new THREE.BoxGeometry(a, b, c); g.translate(x, y, z); out.push(colorize(g, (px, py, pz, ny) => col === box && ny > .9 ? mix3(box, SNOWC, .25) : col)); };
  bx(w, h, w, 0, h/2, 0, box); bx(w*1.08, h*.2, w*1.08, 0, h*.96, 0, box);
  bx(w*.17, h*1.09, w*1.1, 0, h*.55, 0, rib); bx(w*1.1, h*1.09, w*.17, 0, h*.55, 0, rib);
  for (const q of [-1, 1]){ const g = new THREE.TorusGeometry(w*.17, w*.055, 7, 14); g.scale(1.25, .85, 1.5); g.rotateZ(q*.5); g.translate(q*w*.2, h*1.18, 0); out.push(colorize(g, () => rib)); }
  out.push(ballAt(w*.08, 0, h*1.12, 0, rib, 8)); return out;
}
const CRIM = [.5,.018,.022], PINE = [.02,.12,.06], CREAM = [.8,.74,.62], GOLDP = [.72,.42,.08];
const place3 = (list, x, z, ry) => { for (const g of list){ g.rotateY(ry); g.translate(x, 0, z); } return list; };
const POSTS = 6, POST_R = 11.5;
const village = (() => {
  const H = 13, body = [pine(5, H, 4.1, [.012,.058,.038])], bulbs = wrapBulbs(H, 4.1, 150, 8, .1);
  for (let i=0; i<34; i++){ const f = hash2(i, 5)*.82, y = .8 + (H-1.25)*Math.pow(f, .93), rad = (4.1*Math.pow(1-f, .82)+.2)*.9, a = i*2.4; body.push(ballAt(.19, Math.cos(a)*rad, y - rad*.27, Math.sin(a)*rad, i%2 ? CRIM : GOLDP, 10)); }
  { const g = starGeo(.75, .16); g.translate(0, H+.45, 0); bulbs.push(colorize(g, () => GOLD)); }
  const iron = [.018,.02,.026];
  for (let i=0; i<POSTS; i++){
    const a = i/POSTS*Math.PI*2, x = Math.sin(a)*POST_R, z = Math.cos(a)*POST_R;
    const cyl = (r0, r1, h, y, c, n) => { const g = new THREE.CylinderGeometry(r0, r1, h, n||8); g.translate(x, y, z); body.push(colorize(g, c || (() => iron))); };
    cyl(.05, .08, 4.2, 1.9); cyl(.14, .2, .5, .15); cyl(.24, .16, .08, 4.02); cyl(.05, .3, .24, 4.72, (px, py, pz, ny) => ny > .2 ? SNOWC : iron); cyl(.025, .025, .6, 4.32, null, 5);
    { const g = new THREE.CylinderGeometry(.19, .14, .5, 6); g.translate(x, 4.32, z); bulbs.push(colorize(g, () => WARM)); }
    // 등에서 나무로 늘어진 전구 줄
    const N = 17; let px = 0, py = 0, pz = 0;
    for (let k=0; k<=N; k++){
      const t = k/N, q = 1 - t*.86, wx = x*q, wz = z*q, wy = 4.7 + t*4.6 - Math.sin(t*Math.PI)*1.35;
      if (k){ const d = new THREE.Vector3(wx-px, wy-py, wz-pz), l = d.length(), g = new THREE.CylinderGeometry(.012, .012, l, 3, 1, true); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0), d.normalize())); g.translate((wx+px)/2, (wy+py)/2, (wz+pz)/2); body.push(colorize(g, () => iron)); }
      if (k && k < N) bulbs.push(ballAt(.075, wx, wy-.09, wz, k%4 === 2 ? RED : WARM)); px = wx; py = wy; pz = wz;
    }
  }
  [[CRIM, CREAM, 1.1, .8, 3.4, .4], [PINE, GOLDP, .8, .9, 3.7, 1.1], [CREAM, CRIM, .7, .5, 3.2, 1.75], [PINE, CRIM, 1.2, .7, 3.6, 2.9], [CRIM, GOLDP, .75, .95, 3.3, 3.6], [CREAM, PINE, 1, .6, 3.6, 4.7], [CRIM, CREAM, .7, .55, 3.4, 5.5]]
    .forEach(g => body.push(...place3(giftGeo(g[0], g[1], g[2], g[3]), Math.sin(g[5])*g[4], Math.cos(g[5])*g[4], g[5]*2.3)));
  const G = new THREE.Group(), m = new THREE.Mesh(merge(body), plainMat), b = new THREE.Mesh(merge(bulbs), bulbMat);
  m.castShadow = m.receiveShadow = true; G.add(m, b); G.visible = false; scene.add(G); return G;
})();
const inst = (g, mat, n, shadow) => { const m = new THREE.InstancedMesh(g, mat, n); m.count = 0; m.castShadow = m.receiveShadow = !!shadow; scene.add(m); return m; };
const GIFT_MAX = 6, giftMeshes = [inst(merge(giftGeo(CRIM, CREAM, 1.25, 1)), plainMat, GIFT_MAX, true), inst(merge(giftGeo(PINE, CRIM, 1.25, 1)), plainMat, GIFT_MAX, true)];
const litMesh = inst(merge(wrapBulbs(7.4, 2.25, 70, 6, .075).concat([ (() => { const g = starGeo(.42, .1); g.translate(0, 7.55, 0); return colorize(g, () => GOLD); })() ])), bulbMat, 8);
const fallenGeo = starGeo(.75, .2), fallenMesh = inst(fallenGeo, new THREE.MeshStandardMaterial({color:0xffd98a, emissive:0xffb640, emissiveIntensity:3.4, roughness:.3}), 4);
const fallenGlow = inst(glowGeo, new THREE.MeshBasicMaterial({map:DOT, color:0xffc060, transparent:true, opacity:.32, blending:THREE.AdditiveBlending, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-4}), 4);
fallenMesh.frustumCulled = fallenGlow.frustumCulled = false; let villageHere = null; const fallen = [];

// 하늘을 가로지르는 빛: 별똥별
const streak = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.ShaderMaterial({transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, side:THREE.DoubleSide, uniforms:{k:{value:0}},
  vertexShader:'attribute vec2 q;varying vec2 v;void main(){v=q;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float k;varying vec2 v;void main(){float w=1.-abs(v.y);gl_FragColor=vec4(vec3(1.6,1.75,2.2)*k*pow(v.x,2.2)*w*w,1.);}'}));
streak.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12), 3)); streak.geometry.setAttribute('q', new THREE.BufferAttribute(new Float32Array([0,-1, 0,1, 1,-1, 1,1]), 2)); streak.geometry.setIndex([0,1,2,2,1,3]);
streak.frustumCulled = streak.visible = false; scene.add(streak);
const stA = new THREE.Vector3(), stB = new THREE.Vector3(), stH = new THREE.Vector3(), stT = new THREE.Vector3(), stS = new THREE.Vector3(); let stK = -1, stWait = 9; const announced = new Set();
const ahead = (out, az, el, d) => { const a = camYaw + az; return out.set(camera.position.x - Math.sin(a)*Math.cos(el)*d, camera.position.y + Math.sin(el)*d, camera.position.z - Math.cos(a)*Math.cos(el)*d); };
function updateStreak(dt){
  if (stK < 0){
    if (ST.night < .5 || !started){ streak.visible = false; return; }
    stWait -= dt; const f = fallen.find(v => !announced.has(v.key));
    if (!f && stWait > 0) return;
    stWait = 14 + Math.random()*26; stK = 0;
    if (f){ announced.add(f.key); stB.set(f.x, f.y, f.z); stA.set(f.x + 150, f.y + 170, f.z - 90); }
    else { const side = Math.random() < .5 ? -1 : 1, az = (Math.random()-.5)*.5; ahead(stA, az - side*.3, .27, 700); ahead(stB, az + side*.25, .11, 700); }
  }
  stK += dt*1.1; if (stK > 1.25){ stK = -1; streak.visible = false; return; }
  const h = Math.min(1, stK), t = Math.max(0, stK-.25); stH.lerpVectors(stA, stB, h); stT.lerpVectors(stA, stB, t);
  stS.subVectors(stH, camera.position).cross(stB.clone().sub(stA)).normalize().multiplyScalar(stH.distanceTo(camera.position)*.0022);
  const p = streak.geometry.attributes.position.array;
  [[stT, -1], [stT, 1], [stH, -1], [stH, 1]].forEach((v, i) => { p[i*3] = v[0].x + stS.x*v[1]; p[i*3+1] = v[0].y + stS.y*v[1]; p[i*3+2] = v[0].z + stS.z*v[1]; });
  streak.geometry.attributes.position.needsUpdate = true; streak.material.uniforms.k.value = Math.min(1, stK*5)*Math.min(1, (1.25-stK)*4); streak.visible = true;
}

// 밤하늘을 지나가는 산타 썰매 (멀리 있는 빛의 실루엣)
const santa = (() => {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 176; const g = c.getContext('2d'); g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = g.lineJoin = 'round';
  const line = (w, pts) => { g.lineWidth = w; g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); g.stroke(); };
  const deer = (x, y, k) => {
    g.save(); g.translate(x, y); g.rotate(-.06);
    g.beginPath(); g.moveTo(-34, -8); g.bezierCurveTo(-30, -22, 14, -20, 26, -24); g.bezierCurveTo(34, -30, 38, -42, 44, -50); g.bezierCurveTo(50, -56, 58, -50, 68, -44); g.bezierCurveTo(70, -38, 58, -38, 53, -36); g.bezierCurveTo(48, -24, 42, -8, 28, 0); g.bezierCurveTo(8, 6, -16, 0, -30, 4); g.closePath(); g.fill();
    line(3, [[-34,-9],[-41,-14]]); line(2.6, [[46,-51],[40,-66],[44,-80]]); line(2.2, [[41,-65],[32,-73]]); line(2.2, [[49,-52],[51,-68],[59,-79]]); line(2, [[51,-67],[60,-68]]); line(3, [[44,-49],[38,-53]]);
    const f = k ? 1 : -1; line(4.6, [[24,-3],[42+f*4,8],[58+f*3,4]]); line(4, [[20,0],[34-f*3,16],[46,24]]); line(4.6, [[-28,0],[-42-f*4,12],[-58,16]]); line(4, [[-24,2],[-30+f*4,18],[-44,28]]);
    g.restore();
  };
  [[470,112,0], [610,98,1], [750,84,0], [890,70,1]].forEach(d => deer(d[0], d[1], d[2]));
  line(1.8, [[236,104],[420,106],[500,92],[640,78],[780,64],[916,50]]);
  g.beginPath(); g.moveTo(74, 66); g.bezierCurveTo(60, 60, 58, 78, 72, 84); g.bezierCurveTo(74, 116, 96, 132, 130, 132); g.lineTo(196, 132); g.bezierCurveTo(226, 130, 240, 112, 236, 84); g.bezierCurveTo(222, 84, 214, 104, 190, 104); g.lineTo(150, 102); g.bezierCurveTo(120, 100, 104, 90, 98, 62); g.closePath(); g.fill();
  line(5, [[70,150],[214,150],[246,144],[258,128],[250,118]]); line(4, [[110,130],[104,150]]); line(4, [[188,130],[192,150]]);
  g.beginPath(); g.ellipse(122, 66, 28, 32, -.2, 0, 7); g.fill(); g.beginPath(); g.ellipse(172, 82, 21, 26, 0, 0, 7); g.fill(); g.beginPath(); g.arc(176, 48, 11, 0, 7); g.fill();
  g.beginPath(); g.moveTo(165, 43); g.bezierCurveTo(166, 24, 176, 20, 156, 22); g.bezierCurveTo(176, 12, 186, 26, 188, 42); g.closePath(); g.fill(); line(6, [[180,74],[204,80],[232,78]]);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 176/1024), new THREE.MeshBasicMaterial({map:t, transparent:true, depthWrite:false, fog:false, side:THREE.DoubleSide})); m.visible = false; m.frustumCulled = false; scene.add(m); return m;
})();
let saSeen = false, saT = -1, saDir = 1, saNight = -1, saYaw = 0, saBell = 0; const saP = new THREE.Vector3();
function startSanta(){ saT = 0; saSeen = false; saYaw = camYaw; saDir = Math.random() < .5 ? -1 : 1; saBell = 0; }
function updateSanta(dt){
  if (saT < 0){
    if (started && ST.night > .8 && dayT > .5 && dayT < .6 && saNight !== dayNo){ saNight = dayNo; if (hash2(dayNo, 77) < .5) startSanta(); }
    return;
  }
  saT += dt/17; if (saT >= 1){ saT = -1; santa.visible = false; return; }
  const u = (saT-.5)*1.7*saDir, d = 420, el = .135 + Math.sin(saT*Math.PI)*.045 + Math.sin(saT*21)*.003, a = saYaw - u;
  saP.set(camera.position.x - Math.sin(a)*d, camera.position.y + Math.tan(el)*d, camera.position.z - Math.cos(a)*d);
  santa.position.copy(saP); santa.rotation.set(0, a, 0); santa.scale.set(96*saDir, 96, 1);
  const fade = Math.min(1, saT*7, (1-saT)*7); santa.material.color.setRGB(3.4*fade, 2.5*fade, 1.35*fade); santa.material.opacity = fade; santa.visible = true;
  saBell -= dt; if (saBell <= 0){ saBell = .31; const v = .022*fade; tone(3136, 0, .22, v); tone(4186, .015, .16, v*.7); }
  if (!saSeen){ stH.copy(saP).project(camera); if (stH.z < 1 && Math.abs(stH.x) < .8 && Math.abs(stH.y) < .9 && saT > .12){ saSeen = true; discover('santa', 500, '산타 썰매가 지나가요'); } }
}

// 큰 눈덩이에 넘어지는 나무
const falling = [];
function fellTree(o, dx, dz){
  const m = new THREE.Mesh(treeGeos[o.v], treeMat); m.castShadow = true; m.scale.setScalar(o.s);
  m.position.set(o.x, height(o.x, o.z) - .3, o.z); scene.add(m);
  falling.push({m, t:0, q0:new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0), o.ry), ax:new THREE.Vector3(dz, 0, -dx).normalize(), y:m.position.y, dx, dz, h:5*o.s, hit:false});
}
const fq = new THREE.Quaternion();
function updateFalling(dt){
  for (let i=falling.length-1; i>=0; i--){
    const f = falling[i]; f.t += dt;
    const a = Math.min(1.5, .35*f.t + 2.6*f.t*f.t);
    f.m.quaternion.copy(fq.setFromAxisAngle(f.ax, a)).multiply(f.q0);
    if (a >= 1.5 && !f.hit){ f.hit = true; for (let k=1; k<4; k++) burst(f.m.position.x + f.dx*f.h*k/3, f.y + .6, f.m.position.z + f.dz*f.h*k/3, 22, 2.6, .6); }
    if (f.t > 1.6) f.m.position.y = f.y - (f.t-1.6)*1.6;
    if (f.t > 3.4){ scene.remove(f.m); falling.splice(i, 1); }
  }
}

/* ================= 눈꽃 결정 ================= */
const crystalGeo = new THREE.OctahedronGeometry(.42, 0); crystalGeo.scale(1, 1.75, 1);
const CR_MAX = 80;
const crystalMesh = new THREE.InstancedMesh(crystalGeo, new THREE.MeshStandardMaterial({color:0xd8f2ff, emissive:0x9fdcff, emissiveIntensity:5, roughness:.1, metalness:.3, flatShading:true}), CR_MAX);
crystalMesh.castShadow = true; crystalMesh.frustumCulled = false; scene.add(crystalMesh);

/* ================= 파티클 ================= */
const ptPx = {value:1};
function pointsMat(opts){
  return new THREE.ShaderMaterial({
    uniforms: Object.assign({map:{value:DOT}, px:ptPx, col:{value:new THREE.Color(1,1,1)}}, opts.uniforms || {}),
    transparent:true, depthWrite:false, blending: opts.add ? THREE.AdditiveBlending : THREE.NormalBlending,
    vertexShader: opts.vs, fragmentShader: opts.fs || 'uniform sampler2D map;uniform vec3 col;varying float va;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(col,t.a*va);}'
  });
}
// 내리는 눈 (GPU에서 움직임)
const FALL = coarse ? 2600 : 6500;
const fallU = {uTime:{value:0}, uC:{value:new THREE.Vector3()}, uBox:{value:new THREE.Vector3(80, 40, 80)}};
const fallGeo = new THREE.BufferGeometry();
fallGeo.setAttribute('position', new THREE.BufferAttribute(Float32Array.from({length:FALL*3}, Math.random), 3));
const fall = new THREE.Points(fallGeo, pointsMat({uniforms:fallU, vs:`uniform float uTime,px;uniform vec3 uC,uBox;varying float va;
void main(){vec3 s=position;vec3 p=s*uBox;float sp=.9+fract(s.x*13.7)*1.3;
p.y-=uTime*sp;p.x+=uTime*.6+sin(uTime*.7+s.z*40.)*.9;p.z+=cos(uTime*.5+s.x*30.)*.7;
p=mod(p-uC+uBox*.5,uBox)+uC-uBox*.5;
vec4 mv=modelViewMatrix*vec4(p,1.);float d=-mv.z;
gl_PointSize=min((.05+fract(s.z*9.1)*.08)*px/d,48.);
va=smoothstep(.3,2.5,d)*(1.-smoothstep(32.,44.,d))*(.6+.4*fract(s.y*7.7));
gl_Position=projectionMatrix*mv;}`}));
fall.frustumCulled = false; scene.add(fall);

// 결정 후광
const crGlowGeo = new THREE.BufferGeometry();
crGlowGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(CR_MAX*3), 3));
crGlowGeo.setAttribute('a', new THREE.BufferAttribute(new Float32Array(CR_MAX), 1));
const crGlow = new THREE.Points(crGlowGeo, pointsMat({add:true, vs:'attribute float a;uniform float px;varying float va;void main(){va=a;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=2.6*px/-mv.z;gl_Position=projectionMatrix*mv;}'}));
crGlow.material.uniforms.col.value.setRGB(.5, .9, 1.6); crGlow.frustumCulled = false; scene.add(crGlow);

// 굴뚝 연기
const SMOKE_N = 36;
const smokeU = {uTime:{value:0}, uO:{value:Array.from({length:CAB_MAX}, () => new THREE.Vector4())}};
const smokeGeo = new THREE.BufferGeometry();
{ const p = new Float32Array(CAB_MAX*SMOKE_N*3); for (let i=0; i<CAB_MAX*SMOKE_N; i++){ p[i*3] = Math.floor(i/SMOKE_N); p[i*3+1] = Math.random(); p[i*3+2] = Math.random(); } smokeGeo.setAttribute('position', new THREE.BufferAttribute(p, 3)); }
const smoke = new THREE.Points(smokeGeo, pointsMat({uniforms:smokeU, vs:`uniform float uTime,px;uniform vec4 uO[${CAB_MAX}];varying float va;
void main(){vec4 o=uO[int(position.x+.5)];float ph=fract(uTime*.09+position.y);
vec3 p=o.xyz+vec3(ph*ph*4.+sin(uTime*.6+position.z*20.)*.35*ph,ph*9.,sin(position.z*50.)*.4*ph);
vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(.7+ph*3.2)*px/-mv.z;
va=o.w*(1.-ph)*smoothstep(0.,.08,ph)*.32;gl_Position=projectionMatrix*mv;}`}));
smoke.frustumCulled = false; scene.add(smoke);

// 눈가루 퍼프 (CPU)
const PUFF = 600;
const puffGeo = new THREE.BufferGeometry();
puffGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(PUFF*3), 3));
puffGeo.setAttribute('a', new THREE.BufferAttribute(new Float32Array(PUFF), 1));
puffGeo.setAttribute('s', new THREE.BufferAttribute(new Float32Array(PUFF), 1));
const puff = new THREE.Points(puffGeo, pointsMat({vs:'attribute float a;attribute float s;uniform float px;varying float va;void main(){va=a;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=min(s*px/-mv.z,90.);gl_Position=projectionMatrix*mv;}'}));
puff.frustumCulled = false; scene.add(puff);
const pv = new Float32Array(PUFF*3), plife = new Float32Array(PUFF);
let pnext = 0, puffLive = 0;
function burst(x, y, z, n, power, size){
  const p = puffGeo.attributes.position.array, s = puffGeo.attributes.s.array;
  for (let k=0; k<n; k++){
    const i = pnext = (pnext+1) % PUFF;
    p[i*3] = x + (Math.random()-.5); p[i*3+1] = y + Math.random()*.6; p[i*3+2] = z + (Math.random()-.5);
    const a = Math.random()*6.283, u = Math.random();
    pv[i*3] = Math.cos(a)*power*u; pv[i*3+1] = power*(.35 + Math.random()*.9); pv[i*3+2] = Math.sin(a)*power*u;
    plife[i] = .7 + Math.random()*.5; s[i] = size*(.5 + Math.random());
  }
  puffLive = 2.5; puffGeo.attributes.s.needsUpdate = true;
}

// 세게 부딪힌 자리에서 바닥을 따라 퍼지는 눈 고리
function ring(x, y, z, n, power, size){
  const p = puffGeo.attributes.position.array, s = puffGeo.attributes.s.array;
  for (let k=0; k<n; k++){
    const i = pnext = (pnext+1) % PUFF, a = k/n*6.283 + Math.random()*.1, u = .85 + Math.random()*.3;
    p[i*3] = x + Math.cos(a)*.6; p[i*3+1] = y; p[i*3+2] = z + Math.sin(a)*.6;
    pv[i*3] = Math.cos(a)*power*u; pv[i*3+1] = 1.4 + Math.random()*1.2; pv[i*3+2] = Math.sin(a)*power*u; plife[i] = .6 + Math.random()*.3; s[i] = size*(.6 + Math.random()*.8);
  }
  puffLive = 2.5; puffGeo.attributes.s.needsUpdate = true;
}

/* ================= 눈덩이 ================= */
const R = 1;
const ball = new THREE.Mesh(lumpySphere(R, 128, 96, .085), snowMat);
ball.castShadow = ball.receiveShadow = true; scene.add(ball);

/* ================= 월드 배치 ================= */
const RAD = 15;
const obstacles = [], crystals = [], taken = new Set();
let lastCell = '', worldDirty = true;
const dummy = new THREE.Object3D();
const isCabin = (gx, gz) => hash2(gx*3+101, gz*5-7) < .006 && (gx*gx + gz*gz) > 16 && basin((gx+.5)*CELL, (gz+.5)*CELL) < .3 && mount((gx+.5)*CELL, (gz+.5)*CELL) < .15 && villageDist((gx+.5)*CELL, (gz+.5)*CELL) > 60 && !nearFeature((gx+.5)*CELL, (gz+.5)*CELL, 3);
function nearCabin(gx, gz){ for (let a=-2; a<=2; a++) for (let b=-2; b<=2; b++) if (isCabin(gx+a, gz+b)) return true; return false; }
function setInst(mesh, i, x, y, z, ry, s, rx, rz){
  dummy.position.set(x, y, z); dummy.rotation.set(rx||0, ry, rz||0); dummy.scale.setScalar(s); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
}
// 칸마다 무엇이 있는지는 늘 같으므로 한 번 계산하면 기억해 둔다
const cellMem = new Map();
function cellAt(gx, gz){
  const k = gx*100003 + gz; let c = cellMem.get(k);
  if (c === undefined){ if (cellMem.size > 9000) cellMem.clear(); c = makeCell(gx, gz); cellMem.set(k, c); }
  return c;
}
function makeCell(gx, gz){
  const r = hash2(gx, gz), key = gx+','+gz, x = (gx + .15 + .7*hash2(gx+11, gz-7))*CELL, z = (gz + .15 + .7*hash2(gx-5, gz+19))*CELL;
  if (x*x + z*z < 170) return null;
  if (isCabin(gx, gz)){ const a = (gx+.5)*CELL, b = (gz+.5)*CELL; return {t:'cabin', x:a, z:b, y:height(a, b) - .1, ry:(hash2(gx, gz+3)-.5)*.8}; }
  if (villageDist(x, z) < 31 || nearCabin(gx, gz) || nearFeature(x, z, 0)) return null;
  const bs = basin(x, z), rare = hash2(gx*13+5, gz*7-3);
  if (rare < .0013 && bs < .5) return {t:'gift', v:rare < .00065 ? 0 : 1, key, x, z, y:height(x, z) - .08, ry:hash2(gx, gz-9)*6.3};
  if (rare > .9993 && bs < .5) return {t:'star', key, x, z, y:height(x, z) + 1.5};
  if (bs > .9) return bs >= ICE && r > .955 ? {t:'crystal', key, x, z, y:height(x, z) + 1.45} : null;
  const bio = biome(x, z), isB = bio > .62, isR = bio < .33, mt = mount(x, z);
  let forest = .05 + .45*vnoise(gx*.12+50, gz*.12-20);
  if (hills(x, z) > .4) forest *= .3; else if (isB) forest = Math.max(.2, forest*.85);
  forest *= 1 - sstep(.25, .7, mt)*.96;
  if (r < forest){
    const v = isB && hash2(gx-8, gz-1) < .88 ? 3 : isR && hash2(gx-8, gz-1) < .5 ? 4 : Math.floor(hash2(gx-3, gz+5)*3);
    return {t:'tree', key, v, x, z, y:height(x, z) - .3, ry:hash2(gx+1, gz)*6.3, s:.7 + hash2(gx+9, gz+2)*.9, rx:(hash2(gx, gz+1)-.5)*.06, rz:(hash2(gx+2, gz)-.5)*.06, lit:v === 0 && hash2(gx+77, gz-31) < .012};
  }
  if (r < forest + .035){ const s = .6 + hash2(gx+7, gz+7)*1.1; return {t:'rock', x, z, y:height(x, z) - .15*s, ry:hash2(gx, gz-9)*6.3, s}; }
  if (r > .955) return {t:'crystal', key, x, z, y:height(x, z) + 1.45};
  if (r > .942){
    const q = hash2(gx+61, gz+23), giant = q > .965;
    return {t:'snowman', key, x, z, y:height(x, z) - .1, ry:(hash2(gx+4, gz)-.5)*1.2, s:giant ? 2.6 : .9 + hash2(gx, gz+8)*.3, gold:q < .035, giant};
  }
  return null;
}
function rebuildWorld(px, pz){
  const cx = Math.floor(px/CELL), cz = Math.floor(pz/CELL), id = cx+','+cz;
  if (id === lastCell && !worldDirty) return; lastCell = id; worldDirty = false;
  const tc = treeMeshes.map(() => 0); let fc = 0, rc = 0, sc = 0, cc = 0, kc = 0;
  obstacles.length = 0; crystals.length = 0; fallen.length = 0;
  const gc = [0, 0]; let lc = 0;
  // 가까운 마을
  villageHere = null;
  for (const [a, b] of [[0,0],[-1,0],[1,0],[0,-1],[0,1]]){
    const v = villageOf(px + a*130, pz + b*130); if (!v || Math.hypot(v.x-px, v.z-pz) > 170) continue;
    villageHere = v; village.position.set(v.x, v.y - .1, v.z); village.rotation.y = v.a;
    obstacles.push({x:v.x, z:v.z, r:2.6, h:99, kind:'xmas'});
    for (let i=0; i<POSTS; i++){ const q = v.a + i/POSTS*Math.PI*2; obstacles.push({x:v.x + Math.sin(q)*POST_R, z:v.z + Math.cos(q)*POST_R, r:.2, h:99, kind:'post'}); }
    for (let i=0; i<5; i++){
      const q = v.a + (i+.5)/6*Math.PI*2, x = v.x + Math.sin(q)*20, z = v.z + Math.cos(q)*20, y = v.y - .1, ry = q + Math.PI, cs = Math.cos(ry), sn = Math.sin(ry);
      setInst(cabinMesh, kc, x, y, z, ry, 1); setInst(winMesh, kc, x, y, z, ry, 1); setInst(glowMesh, kc, x + sn*1.5, y + .12, z + cs*1.5, ry, 1);
      smokeU.uO.value[kc].set(x + 1.6*cs - .9*sn, y + 4.7, z - 1.6*sn - .9*cs, 1); obstacles.push({x, z, r:3.3, h:99, kind:'cabin'}); kc++;
    }
    break;
  }
  village.visible = !!villageHere;
  // 산꼭대기의 깃발과 결정
  { const m = mountOf(px, pz); if (m && Math.hypot(m.x-px, m.z-pz) < 150){
    setInst(flags, fc++, m.x, height(m.x, m.z), m.z, 0, 1.7);
    for (let i=0; i<6; i++){ const key = m.key+'c'+i, x = m.x + Math.sin(i*1.047)*6, z = m.z + Math.cos(i*1.047)*6; if (!taken.has(key)) crystals.push({key, x, z, y:height(x, z) + 1.5, i:cc++}); }
  } }
  const fx = Math.floor(px/FC), fz = Math.floor(pz/FC);
  for (let a=-2; a<=2; a++) for (let b=-2; b<=2; b++){
    const f = feature(fx+a, fz+b); if (!f || fc > FL_MAX-4) continue;
    const at = (u, v) => [f.x + f.s*u + f.c*v, f.z + f.c*u - f.s*v];
    {
      for (const u of [-RAMP_L+1, -.4]) for (const s of [-1, 1]){ const p = at(u, s*4.7); setInst(flags, fc++, p[0], height(p[0], p[1]), p[1], f.a + (s > 0 ? 0 : Math.PI), 1); }
      [[5, 1.9], [9.5, 2.1], [14, .9]].forEach(([u, up], i) => {
        const key = f.key+'c'+i, p = at(u, 0);
        if (!taken.has(key) && cc < CR_MAX) crystals.push({key, x:p[0], z:p[1], y:Math.max(height(f.x, f.z) + up + .9, height(p[0], p[1]) + 1.6), i:cc++});
      });
    }
  }
  for (let dz=-RAD; dz<=RAD; dz++) for (let dx=-RAD; dx<=RAD; dx++){
    if (dx*dx + dz*dz > RAD*RAD) continue;
    const c = cellAt(cx+dx, cz+dz); if (!c || c.key && taken.has(c.key)) continue;
    const {x, z, y, ry, s, v, key} = c;
    if (c.t === 'tree'){
      const tm = Math.hypot(x-px, z-pz) > treeFar ? v + KINDS : v; if (tc[tm] >= TREE_MAX) continue;
      setInst(treeMeshes[tm], tc[tm]++, x, y, z, ry, s, c.rx, c.rz);
      const lit = c.lit && lc < 8; if (lit) setInst(litMesh, lc++, x, y, z, ry, s, c.rx, c.rz);
      obstacles.push({lit, x, z, r:(v >= 3 ? .4 : .9)*s, h:99, kind:'tree', key, v, s, ry});
    } else if (c.t === 'rock'){
      if (rc >= ROCK_MAX) continue;
      setInst(rocks, rc++, x, y, z, ry, s); obstacles.push({x, z, r:.8*s, h:.55*s, kind:'rock'});
    } else if (c.t === 'crystal'){
      if (cc < CR_MAX) crystals.push({key, x, z, y, i:cc++});
    } else if (c.t === 'snowman'){
      if (sc >= SM_MAX) continue;
      snowmanMesh.setColorAt(sc, c.gold ? SM_GOLD : WHITEC); setInst(snowmanMesh, sc++, x, y, z, ry, s);
      obstacles.push({x, z, r:c.giant ? 2.4 : .95, h:99, kind:'snowman', key, gold:c.gold, giant:c.giant});
    } else if (c.t === 'cabin'){
      if (kc >= CAB_MAX) continue;
      setInst(cabinMesh, kc, x, y, z, ry, 1); setInst(winMesh, kc, x, y, z, ry, 1);
      setInst(glowMesh, kc, x, y + .12, z + 1.5, ry, 1);
      const cs = Math.cos(ry), sn = Math.sin(ry);
      smokeU.uO.value[kc].set(x + 1.6*cs - .9*sn, y + 4.7, z - 1.6*sn - .9*cs, 1);
      obstacles.push({x, z, r:3.3, h:99, kind:'cabin'}); kc++;
    } else if (c.t === 'gift'){
      if (gc[v] >= GIFT_MAX) continue;
      setInst(giftMeshes[v], gc[v]++, x, y, z, ry, 1); obstacles.push({x, z, r:.7, h:1.3, kind:'gift', key});
    } else if (fallen.length < 4) fallen.push({key, x, z, y});
  }
  treeMeshes.forEach((m, i) => { m.count = tc[i]; m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); });
  flags.count = fc; flags.instanceMatrix.needsUpdate = true; flags.computeBoundingSphere();
  rocks.count = rc; rocks.instanceMatrix.needsUpdate = true; rocks.computeBoundingSphere();
  if (snowmanMesh.instanceColor) snowmanMesh.instanceColor.needsUpdate = true;
  giftMeshes.forEach((m, i) => { m.count = gc[i]; m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); });
  litMesh.count = lc; litMesh.instanceMatrix.needsUpdate = true; litMesh.computeBoundingSphere();
  snowmanMesh.count = sc; snowmanMesh.instanceMatrix.needsUpdate = true; snowmanMesh.computeBoundingSphere();
  for (const m of [cabinMesh, winMesh, glowMesh]){ m.count = kc; m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); }
  for (let i=kc; i<CAB_MAX; i++) smokeU.uO.value[i].w = 0;
  crystalMesh.count = cc; crGlow.geometry.setDrawRange(0, cc);
  for (const m of [...treeMeshes, ...giftMeshes, flags, rocks, litMesh, snowmanMesh, cabinMesh, winMesh, glowMesh, crystalMesh]) m.visible = m.count > 0;
}

/* ================= 소리 ================= */
let ac = null, master = null, rollG = null, rollF = null, muted = false;
try { muted = localStorage.getItem(KEY+'.mute') === '1'; } catch(e) {}
function noiseBuf(sec, crunch){
  const b = ac.createBuffer(1, ac.sampleRate*sec, ac.sampleRate), d = b.getChannelData(0); let l = 0;
  for (let i=0; i<d.length; i++){ l = l*.55 + (Math.random()*2-1)*.45; d[i] = l*(crunch && Math.random() < .012 ? 4 : 1); }
  return b;
}
function initAudio(){
  if (ac){ ac.resume?.(); return; }
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = muted ? 0 : .85; master.connect(ac.destination);
    const src = ac.createBufferSource(); src.buffer = noiseBuf(3, true); src.loop = true;
    rollF = ac.createBiquadFilter(); rollF.type = 'bandpass'; rollF.frequency.value = 600; rollF.Q.value = .8;
    rollG = ac.createGain(); rollG.gain.value = 0;
    src.connect(rollF).connect(rollG).connect(master); src.start();
    const w = ac.createBufferSource(); w.buffer = noiseBuf(5); w.loop = true;
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 360;
    const wg = ac.createGain(); wg.gain.value = .045;
    const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = .06; lg.gain.value = .03;
    lfo.connect(lg).connect(wg.gain); lfo.start();
    w.connect(lp).connect(wg).connect(master); w.start();
  } catch(e) { ac = null; }
}
// 잔잔한 오르골: 시간대에 따라 화음이 바뀐다
const CAROL = [[7,3],[9,1],[7,2],[4,6],[7,3],[9,1],[7,2],[4,6],[14,4],[14,2],[11,6],[12,4],[12,2],[7,6],[9,4],[9,2],[12,3],[11,1],[9,2],[7,3],[9,1],[7,2],[4,6],[9,4],[9,2],[12,3],[11,1],[9,2],[7,3],[9,1],[7,2],[4,6],[14,4],[14,2],[17,3],[14,1],[11,2],[12,6],[16,6],[12,2],[7,2],[4,2],[7,3],[5,1],[2,2],[0,12]];
let carol = 0, musT = 0, musI = 0, musOut = null;
const CHORDS = [[0,4,7,11,14], [-3,0,4,7,12], [5,9,12,16,19], [-5,2,7,11,14]], NCHORDS = [[-3,0,4,7,11], [-7,0,5,9,12], [0,4,7,11,16], [-8,-1,4,7,11]];
function music(){
  if (!ac || !playing || ac.state !== 'running') return;
  if (!musOut){
    musOut = ac.createGain(); musOut.gain.value = .5; musOut.connect(master);
    const d = ac.createDelay(1), fb = ac.createGain(), lp = ac.createBiquadFilter(); d.delayTime.value = .46; fb.gain.value = .42; lp.type = 'lowpass'; lp.frequency.value = 2200;
    musOut.connect(d); d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(master);
  }
  if (musT < ac.currentTime) musT = ac.currentTime + .1;
  const note = (semi, t, dur, vol, type) => {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = 261.63*Math.pow(2, semi/12);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + (type === 'sine' && dur > 3 ? 1.4 : .008)); g.gain.exponentialRampToValueAtTime(.0001, t+dur);
    o.connect(g); g.connect(musOut); o.start(t); o.stop(t+dur+.05);
  };
  const nv = villageHere && Math.hypot(P.x-villageHere.x, P.z-villageHere.z) < 65;
  if (!nv) carol = 0;
  while (musT < ac.currentTime + .6){
    if (nv){ const [n, l] = CAROL[carol++ % CAROL.length], d = l*.3; note(n+12, musT, Math.max(1.6, d*1.3), .075, 'sine'); note(n+24, musT, .6, .016, 'triangle'); if (l >= 2) note((n+48)%12 - 12, musT, d*1.5, .035, 'sine'); musT += d; continue; }
    const set = dayT > .3 && dayT < .84 ? NCHORDS : CHORDS, ch = set[(musI>>4)%4], s = musI%16;
    if (s === 0){ note(ch[0]-12, musT, 7, .10, 'sine'); note(ch[2]-12, musT, 7, .06, 'sine'); note(ch[1], musT, 7, .04, 'sine'); }
    if (s%2 === 0 ? Math.random() < .62 : Math.random() < .16){ const n = ch[Math.floor(Math.random()*5)] + 12; note(n, musT, 1.9, .06, 'sine'); note(n+12, musT, .7, .014, 'triangle'); }
    musT += .4; musI++;
  }
}
setInterval(music, 200);
function tone(f, t0, dur, vol, type, f2){
  if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + t0;
  o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t+dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t+.01); g.gain.exponentialRampToValueAtTime(.0001, t+dur);
  o.connect(g).connect(master); o.start(t); o.stop(t+dur+.05);
}
function whoosh(vol, dur, freq){
  if (!ac) return;
  const s = ac.createBufferSource(); s.buffer = noiseBuf(dur);
  const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = freq || 1400;
  const g = ac.createGain(), t = ac.currentTime; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t+dur);
  s.connect(f).connect(g).connect(master); s.start();
}
const sfx = {
  crystal(){ [1568, 2093, 2637, 3136].forEach((f, i) => tone(f, i*.06, 1.1, .09)); },
  thud(v){ tone(120, 0, .35, .35*v, 'sine', 45); whoosh(.22*v, .45); },
  smash(){ tone(90, 0, .5, .35, 'sine', 40); whoosh(.5, 1, 1800); tone(660, .12, .6, .05); tone(990, .2, .6, .04); },
  bump(v){ tone(150, 0, .3, .4*v, 'sine', 55); tone(420, 0, .12, .1*v, 'triangle', 200); whoosh(.4*v, .5, 1600); },
  slam(v){ tone(62, 0, .7, .5*v, 'sine', 28); tone(190, 0, .18, .22*v, 'triangle', 60); whoosh(.55*v, .9, 2200); whoosh(.3*v, .35, 5200); },
  lose(){ [523, 440, 349].forEach((f, i) => tone(f, i*.11, .5, .08, 'triangle')); },
  tree(){ tone(70, 0, .6, .4, 'sine', 35); whoosh(.35, .9, 900); },
  goal(){ [784, 988, 1175, 1568].forEach((f, i) => tone(f, i*.09, .7, .09, 'triangle')); },
  jump(){ whoosh(.12, .25, 2400); },
  land(v){ tone(80, 0, .25, .25*v, 'sine', 40); whoosh(.18*v, .35, 900); }
};
const muteBtn = $('mute');
function syncMute(){ muteBtn.classList.toggle('off', muted); muteBtn.setAttribute('aria-label', muted ? '소리 켜기' : '소리 끄기'); if (master) master.gain.value = muted ? 0 : .85; }
function toggleMute(){ muted = !muted; try { localStorage.setItem(KEY+'.mute', muted ? '1' : '0'); } catch(e) {} initAudio(); syncMute(); }
muteBtn.onclick = () => { toggleMute(); muteBtn.blur(); };
syncMute();

/* ================= 입력 ================= */
const keys = {};
const MAP = {KeyW:'u', ArrowUp:'u', KeyS:'d', ArrowDown:'d', KeyA:'l', ArrowLeft:'l', KeyD:'r', ArrowRight:'r'};
let jumpQ = 0;
addEventListener('keydown', e => {
  if (e.code === 'Escape' && trail.length && !playing){ back(); return; }
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'BUTTON' && !playing && (e.code === 'Space' || e.code === 'Enter')) return;
  if (!playing && !home()) { if (e.code === 'Escape' && started) togglePause(); return; }
  if (MAP[e.code]){ keys[MAP[e.code]] = 1; e.preventDefault(); if (!playing && ready && !e.repeat) start(); }
  else if (e.code === 'Space'){ e.preventDefault(); if (!playing && ready) start(); else jumpQ = .15; }
  else if (e.code === 'Escape' || e.code === 'KeyP') togglePause();
  else if (e.code === 'KeyM') toggleMute();
  else if ((e.code === 'Enter' || e.code === 'NumpadEnter') && !e.repeat && chat.can()){ e.preventDefault(); chat.show(); }
});
addEventListener('keyup', e => { if (MAP[e.code]) keys[MAP[e.code]] = 0; });
addEventListener('blur', () => { for (const k in keys) keys[k] = 0; });
const joy = $('joy'), joyK = joy.firstElementChild, jumpBtn = $('jump');
if (coarse){
  document.body.classList.add('touch');
  $('keys').textContent = '왼쪽을 끌면 굴리기 · 오른쪽을 끌면 화면 돌리기';
}
jumpBtn.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); jumpQ = .15; });
let touch = null, look = null, camYaw = 0, camTilt = 4.6;
renderer.domElement.addEventListener('pointerdown', e => {
  if (!playing || (e.pointerType === 'mouse' && e.button !== 0 && e.button !== 2)) return;
  try { renderer.domElement.setPointerCapture(e.pointerId); } catch(err) {}
  // 터치: 왼쪽 절반은 조이스틱, 그 밖(오른쪽·두 번째 손가락·마우스)은 화면 돌리기
  if (e.pointerType !== 'mouse' && !touch && e.clientX < innerWidth*.5){
    touch = {id:e.pointerId, x:e.clientX, y:e.clientY, dx:0, dy:0};
    joy.style.display = 'block'; joy.style.left = e.clientX+'px'; joy.style.top = e.clientY+'px'; joyK.style.transform = '';
  } else if (!look) look = {id:e.pointerId, x:e.clientX, y:e.clientY};
});
renderer.domElement.addEventListener('contextmenu', e => e.preventDefault());
function releasePointers(){ touch = look = null; joy.style.display = 'none'; }
addEventListener('blur', releasePointers);
addEventListener('pointermove', e => {
  if (look && e.pointerId === look.id){
    camYaw -= (e.clientX - look.x)*.006;
    camTilt = Math.max(2, Math.min(13, camTilt + (e.clientY - look.y)*.035));
    look.x = e.clientX; look.y = e.clientY;
    return;
  }
  if (!touch || e.pointerId !== touch.id) return;
  let dx = e.clientX - touch.x, dy = e.clientY - touch.y; const l = Math.hypot(dx, dy), m = 52;
  if (l > m){ dx *= m/l; dy *= m/l; }
  touch.dx = dx/m; touch.dy = dy/m; joyK.style.transform = `translate(${dx}px,${dy}px)`;
});
const endTouch = e => { if (look && e.pointerId === look.id) look = null; if (touch && e.pointerId === touch.id){ touch = null; joy.style.display = 'none'; } };
addEventListener('pointerup', endTouch); addEventListener('pointercancel', endTouch);

/* ================= 상태 ================= */
let time = 0;
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), tp = new THREE.Vector3(), tl = new THREE.Vector3();
const RMAX = 3.4, BIG = 1.6, GROW = .0035;
const P = {x:save.x||0, z:save.z||0, y:0, vx:0, vz:0, vy:0, ground:true, air:0, r:Math.min(save.r||1, RMAX), rt:Math.min(save.r||1, RMAX), ice:0};
const newRun = () => ({dist:0, since:0, bonus:0});
let run = Object.assign(newRun(), save.run), dayNo = save.days || 0;
// 부딪히지 않고 굴리면 오르고(250 m마다 +1, 최대 +2), 결정이나 희귀한 것이 더해 준다. 쿵 부딪히면 처음부터
const mult = () => Math.min(5, 1 + Math.min(2, run.since/250) + run.bonus);
const boost = v => { run.bonus = Math.min(2, run.bonus + v); };
function crash(){ if (mult() >= 1.3) toast('쿵! 배율이 처음으로 돌아갔어요'); run.since = run.bonus = 0; }
const FOUND = {gift:'선물 상자', gold:'황금 눈사람', giant:'거대 눈사람', lit:'꼬마전구 나무', star:'떨어진 별', santa:'산타 썰매', village:'크리스마스 마을', peak:'산꼭대기'};
function discover(k, pts, txt){ const n = Math.round(pts*mult()); if (!save.found || typeof save.found !== 'object') save.found = {}; save.found[k] = (save.found[k]||0) + 1; addScore(n); toast(`${txt} +${fmt(n)}`); sfx.goal(); }
const reached = new Set();
let playing = false, paused = false, started = false, ready = false, shake = 0, toastT = 0, dayT = save.dayT ?? .08;
const DAY_LEN = 540;
const hot = window.claude?.hot;
hot?.snapshot?.(() => net.on ? {} : ({run, x:P.x, z:P.z, dayT}));

// sub: 작은 둘째 줄, big: 위에 크게 뜨는 점수 {n, p 세기}
function toast(txt, sub, big){
  const t = $('toast'); t.textContent = txt; t.classList.toggle('big', !!big);
  if (big){ const b = document.createElement('b'); b.className = big.n > 0 ? '' : 'bad'; b.textContent = (big.n > 0 ? '+' : '−') + fmt(Math.abs(big.n)); b.style.fontSize = Math.round(34 + big.p*30) + 'px'; t.insertBefore(b, t.firstChild); }
  if (sub){ const s = document.createElement('small'); s.textContent = sub; t.appendChild(s); } t.classList.remove('show'); void t.offsetWidth; t.classList.add('show'); toastT = sub ? 2.4 : 1.7;
}
function addScore(n){
  const w = save.week && save.week.w; save.total += n; save.week = addWeek(save.week, n, clock()); save.best = Math.max(save.best, save.week.s);
  if (w && w !== save.week.w && playing) toast('새로운 한 주가 시작됐어요');
}
// 굴린 만큼 커지되, 클수록 천천히 큰다
function grow(d){
  const was = P.rt; P.rt = Math.max(1, Math.min(RMAX, P.rt + d));
  if (was < BIG && P.rt >= BIG) toast('이제 나무도 넘길 수 있어요');
}

/* ================= 메뉴 ================= */
const SITE = 'https://jinyungstudio-source.github.io/snow-roll/';
const embedded = !!window.claude || /claudeusercontent|claude\.ai/.test(location.hostname);   // 아티팩트 안에서는 직접 연결이 막힌다
const VIEWS = ['home', 'together', 'room', 'rank', 'friends', 'person', 'nameV', 'report', 'inbox', 'loginV', 'newsV', 'askV'], DEEP = VIEWS.slice(3);
let at = 'home', noteT = 0; const trail = [];   // 지금 화면과 되돌아갈 화면들
function view(v){
  at = v; VIEWS.forEach(k => { $(k).hidden = k !== v; }); if (DEEP.indexOf(v) < 0) trail.length = 0;
  $('veil').classList.toggle('deep', DEEP.indexOf(v) >= 0); $('veil').scrollTop = 0; note(''); $('top').hidden = v !== 'home';
}
function openView(v){ if (v === at) return; trail.push(at); const keep = trail.slice(); view(v); trail.splice(0, trail.length, ...keep); const h = $(v).querySelector('h2'); if (h) h.focus(); }
function back(){ const v = trail.pop() || 'home', keep = trail.slice(); view(v); trail.splice(0, trail.length, ...keep); if (DEEP.indexOf(v) >= 0) social.refresh(); else recLine(); }
function note(t){ setText($('note'), t); clearTimeout(noteT); if (t) noteT = setTimeout(() => setText($('note'), ''), 6000); }
document.querySelectorAll('.back').forEach(b => { b.onclick = back; });
const home = () => !$('home').hidden;
const foundText = () => { const l = Object.keys(FOUND).filter(k => save.found && save.found[k]); return l.length ? `희귀한 것 ${l.length}/${Object.keys(FOUND).length} · ` + l.map(k => FOUND[k]).join(', ') : ''; };
function recLine(){
  const on = !!me();
  setText($('rec'), save.total > 0 ? `이번 주 ${fmt(score())}점 · 누적 ${fmt(save.total)}점` : '');
  setText($('found'), on ? '' : foundText());
  $('reset').hidden = on || !(save.total > 0); $('keys').hidden = save.total > 500;
  setText($('go'), paused ? '계속 굴리기' : save.total > 0 ? '이어서 굴리기' : '혼자 굴리기');
}
let hintT = 0;
function hint(txt){ setText($('hint'), txt); $('hint').classList.add('show'); clearTimeout(hintT); hintT = setTimeout(() => $('hint').classList.remove('show'), 9000); }
function start(){
  initAudio();
  if (!started) hint(net.on ? '더 빠른 쪽이 점수를 뺏어요. 세게 부딪힐수록 많이!' + (coarse ? '' : ' 채팅은 Enter.') : '굴릴수록 커져요. 커지면 나무도 넘길 수 있어요.');
  playing = true; paused = false; started = true;
  document.body.classList.add('playing'); $('top').hidden = true; $('veil').classList.add('off'); $('hud').classList.add('on'); newsLine();
}
function togglePause(){
  if (!started) return;
  chat.hide(); paused = !paused; playing = !paused; releasePointers(); for (const k in keys) keys[k] = 0;
  if (paused){
    if (!net.on) rollG?.gain.setTargetAtTime(0, ac.currentTime, .03);
    flush(true); recLine(); view(net.on ? 'room' : 'home'); setText($('lead'), '잠시 멈췄어요. 눈은 계속 내리고 있어요.');
    document.body.classList.remove('playing'); $('veil').classList.remove('off'); newsLine(); $(net.on ? 'back' : 'go').focus();
  } else start();
}
$('go').onclick = $('back').onclick = e => { e.currentTarget.blur(); start(); };
$('pause').onclick = () => { $('pause').blur(); togglePause(); };
let resetArm = false;
$('reset').onclick = () => {
  if (!resetArm){ resetArm = true; setText($('reset'), '한 번 더 누르면 기록이 모두 지워져요'); setTimeout(() => { resetArm = false; setText($('reset'), '기록 지우기'); }, 4000); return; }
  wipe();
  resetArm = false; setText($('reset'), '기록 지우기'); recLine();
};
function wipe(){ save = blank(); run = newRun(); respawn(0, 0, 0); persist(); hud(); }
function respawn(x, z, yaw, keep){
  if (!keep) P.r = P.rt = 1; taken.clear(); place(x, z, yaw);
}
function place(x, z, yaw){
  Object.assign(P, {x, z, vx:0, vz:0, vy:0, ground:true, air:0}); P.y = groundY(x, z);
  hist.length = 0; shieldT = net.on ? net.now() + 2000 : 0;      // 막 도착한 사람은 잠깐 보호한다
  camYaw = yaw; camTilt = 4.6; releasePointers(); worldDirty = true; trailRecenter(x, z, true);
  updateTiles(x, z, true); rebuildWorld(x, z);
  camPos.set(x + Math.sin(yaw)*12, P.y + 5, z + Math.cos(yaw)*12); camLook.set(x, P.y + 1, z);
}
let visited = false;   // 방에 들어간 뒤로는 혼자 하던 자리를 덮어쓰지 않는다
function flush(now){ if (!visited){ save.x = P.x; save.z = P.z; save.dayT = dayT; } save.r = P.rt; save.run = Object.assign({}, run); persist(); return account ? account.save(now === true) : Promise.resolve(); }
setInterval(() => { if (playing) flush(); }, 3000);
addEventListener('visibilitychange', () => { if (document.hidden){ flush(true); if (playing && !net.on) togglePause(); } });
addEventListener('pagehide', () => flush(true));

/* ================= 같이 굴리기 ================= */
const VIEW_R = 130;   // 작은 지도가 보여주는 반경(m)
const COLORS = ['#ff8f8f', '#7fc4ff', '#ffd27a', '#9be39b', '#c9a4ff', '#ffa86b', '#7fe3da', '#ff9fd2'];
const others = new Map();   // slot -> 다른 사람의 눈덩이
let names = new Map(), uids = new Map(), netState = '';
// 서버 코드는 첫 화면이 뜬 뒤에 불러온다. 그전에는 혼자 굴리는 상태로 둔다
let net = {on:false, slot:-1, code:'', plaza:false}, account = null, onlineP = null;
const VER = ((document.currentScript && document.currentScript.src) || '').split('?')[1] || '';
function online(){
  if (!onlineP) onlineP = new Promise((ok, no) => {
    const t = document.createElement('script'); t.src = 'online.bundle.js' + (VER ? '?' + VER : ''); t.onload = ok; t.onerror = () => { onlineP = null; t.remove(); no(new Error('load')); }; document.head.appendChild(t);
  }).then(() => { net = window.SnowOnline.createNet(netH); account = window.SnowOnline.createAccount(accH); });
  return onlineP;
}
const netH = {
  status(s){
    netState = s;
    if (s === 'full'){ if (started){ leave(); return; } toRoomForm('이 방은 여덟 명이 다 찼어요. 다른 방을 만들어 주세요.'); return; }
    if (s === 'offline' && !started) setText($('msg'), '연결 서버에 닿지 않아요. 인터넷을 확인하는 동안 계속 시도할게요.');
    roomLine();
  },
  roster(l){
    const next = new Map(l.map(v => [v[0], isBad(v[1]) ? '눈덩이' : v[1]])); uids = new Map(l.map(v => [v[0], v[2]]));
    if (started) next.forEach((n, k) => { if (k !== net.slot && !names.has(k) && names.size) toast(`${n} 님이 들어왔어요`); });
    names = next;
    others.forEach((o, k) => { if (!names.has(k)) removeOther(k); });
    ball.material.color.set(0xf4f7fd).lerp(new THREE.Color(COLORS[net.slot]), .22);
    const ul = $('members'); ul.textContent = '';
    names.forEach((n, k) => { const li = document.createElement('li'), i = document.createElement('i'); i.style.background = COLORS[k]; li.append(i, n + (k === net.slot ? ' (나)' : ''));
      if (k !== net.slot){ const b = document.createElement('button'); b.type = 'button'; b.className = 't'; b.textContent = '옆으로 가기'; b.setAttribute('aria-label', n + ' 옆으로 가기'); b.onclick = () => goTo(k); const p = b.cloneNode(); p.textContent = '프로필'; p.setAttribute('aria-label', n + ' 프로필'); p.onclick = () => social.person(uids.get(k), n); li.append(b, p); }
      ul.appendChild(li); });
    roomLine();
  },
  state(k, s){ if (names.has(k)) other(k).push(s); },
  joined(near){ enterRoom(near); },
  hit(f, m){ if (others.has(f)) duel.receive(f, m); },
  say(k, uid, text){ if (names.has(k)) chat.receive(k, uid, text); },
  take(key, ang, live){
    if (taken.has(key)) return; taken.add(key); worldDirty = true;
    const o = live && obstacles.find(v => v.key === key); if (o) breakFx(o, Math.sin(ang), Math.cos(ang));
  },
  mine(){ const t = hist.length ? hist[hist.length-1].t : net.now(), a = [P.x, P.y, P.z, P.vx, P.vz, P.r, P.ground ? 1 : 0, resting() ? 1 : shielded() ? 2 : 0, P.vy, Math.floor(score())].map(v => Math.round(v*100)/100); a.push(Math.round(t) % 1e7, ...turning(hist).map(v => Math.round(v*10)/10)); a.t = t; return a; },
  near(){ let d = 1e9; others.forEach(o => { if (o.s && o.away !== 1) d = Math.min(d, Math.hypot(o.x-P.x, o.z-P.z)); }); return d; }
};

const chat = createChat({
  can: () => net.on && names.size > 1 && netState === 'on', send: t => net.say(t), me: () => ({n:names.get(net.slot) || '나', k:net.slot}), name: k => names.get(k) || '눈덩이', color: k => COLORS[k],
  opened(){ releasePointers(); for (const k in keys) keys[k] = 0; $('hint').classList.remove('show'); }
});
// 친구 가까이에 내려앉는다. 자리마다 방향이 달라 겹치지 않는다
function beside(x, z){ const a = Math.max(0, net.slot)/8*Math.PI*2; return [x + Math.sin(a)*12, z + Math.cos(a)*12, a]; }
function goTo(k){ const o = others.get(k); if (!o || !o.s) return; place(...beside(o.x, o.z)); start(); }

// 순위: 앞의 셋과 나만 보여준다
const boardRows = [];
function drawBoard(){
  const l = [{k:net.slot, v:Math.floor(score())}]; others.forEach((o, k) => l.push({k, v:o.score}));
  l.sort((a, b) => b.v-a.v || a.k-b.k); l.forEach((r, i) => { r.n = i+1; });
  const show = names.size < 2 ? [] : l.filter(r => r.n <= 3 || r.k === net.slot);
  while (boardRows.length < show.length){
    const li = document.createElement('li'), p = {li, n:document.createElement('b'), i:document.createElement('i'), t:document.createElement('span'), v:document.createElement('em')};
    li.append(p.n, p.i, p.t, p.v); $('board').appendChild(li); boardRows.push(p);
  }
  $('board').className = show.length ? '' : 'none';
  boardRows.forEach((p, i) => {
    const r = show[i]; p.li.hidden = !r; if (!r) return;
    setText(p.n, r.n); setText(p.t, names.get(r.k) || ''); setText(p.v, fmt(r.v)); p.i.style.background = COLORS[r.k]; p.li.className = r.k === net.slot ? 'me' : '';
  });
}

// 다른 사람의 눈덩이: 받은 소식의 시각과 속도로 지금 있을 자리를 계산해 그린다
const seat = p => p.air ? Math.max(height(p.x, p.z) + p.r*.6, p.y) : height(p.x, p.z) + p.r*.95 - .3;
const otherGeo = lumpySphere(1, 64, 48, .085), oq = new THREE.Quaternion(), oax = new THREE.Vector3(), ov = new THREE.Vector3();
function other(k){
  let o = others.get(k); if (o) return o;
  const m = new THREE.Mesh(otherGeo, snowMat.clone()); m.material.color.set(0xf4f7fd).lerp(new THREE.Color(COLORS[k]), .22); m.castShadow = m.receiveShadow = true; m.visible = false; scene.add(m);
  const tag = document.createElement('div'), i = document.createElement('i'), n = document.createElement('span'); i.style.background = COLORS[k]; tag.append(i, n); $('tags').appendChild(tag);
  o = {k, m, tag, n, x:0, y:0, z:0, vx:0, vz:0, r:1, rr:1, air:0, away:0, score:0, s:null, ex:0, ey:0, ez:0, was:null, hold:0, kmh:0, st:0,
    push(s){
      const n = {t:s[10], x:s[0], y:s[1], z:s[2], vx:s[3], vy:s[8], vz:s[4], r:Math.max(.8, Math.min(RMAX, s[5])), air:s[6] ? 0 : 1, ax:s[11], az:s[12]};
      o.score = Math.max(0, Math.floor(s[9])); o.away = s[7];
      if (n.t < o.hold) return;      // 방금 튕긴 상대의, 튕기기 전 소식
      const p = predict(n, net.now());
      if (!o.s || Math.hypot(p.x-o.x, p.z-o.z) > 25){ o.ex = o.ey = o.ez = 0; o.x = p.x; o.z = p.z; o.y = seat(p); o.rr = n.r; o.was = null; m.visible = true; }
      else { o.ex = o.x - p.x; o.ez = o.z - p.z; o.ey = o.y - seat(p); }      // 예측이 어긋난 만큼은 짧게 나눠 바로잡는다
      o.s = n;
    }};
  others.set(k, o); return o;
}
function removeOther(k){ const o = others.get(k); if (!o) return; duel.forget(k); scene.remove(o.m); o.m.material.dispose(); o.tag.remove(); others.delete(k); }
function updateOthers(dt){
  others.forEach(o => {
    if (!o.s) return;
    const p = predict(o.s, net.now()), e = Math.exp(-dt*12), px = o.x, pz = o.z;
    o.was = {x:o.x, y:o.y, z:o.z}; o.ex *= e; o.ey *= e; o.ez *= e; o.vx = p.vx; o.vz = p.vz; o.vy = p.vy; o.air = p.air; o.r = p.r;
    o.x = p.x + o.ex; o.z = p.z + o.ez; o.y = seat(p) + o.ey; o.rr += (o.r-o.rr)*Math.min(1, dt*5);
    const dx = o.x-px, dz = o.z-pz, d = Math.hypot(dx, dz);
    if (d > 1e-4){ oax.set(dz/d, 0, -dx/d); oq.setFromAxisAngle(oax, d/o.rr); o.m.quaternion.premultiply(oq); }
    o.m.position.set(o.x, o.y, o.z); o.m.scale.setScalar(o.rr);
    o.st += d;
    if (o.st > .3 && !o.air){ o.st = 0; if (Math.abs(o.x-P.x) < 60 && Math.abs(o.z-P.z) < 60 && basin(o.x, o.z) < ICE) stamp(o.x, o.z, 1.1*o.rr, .5); }
  });
}
function drawTags(){
  others.forEach((o, k) => {
    ov.set(o.x, o.y + o.rr + .9, o.z).project(camera);
    const on = o.s && playing && ov.z < 1 && Math.abs(ov.x) < 1.1 && Math.abs(ov.y) < 1.1;
    o.tag.style.opacity = on ? 1 : 0;
    if (on) o.tag.style.transform = `translate(${((ov.x*.5+.5)*innerWidth).toFixed(1)}px,${((.5-ov.y*.5)*innerHeight).toFixed(1)}px) translate(-50%,-100%)`;
    const far = Math.hypot(o.x-P.x, o.z-P.z);
    setText(o.n, `${names.get(k) || ''}${o.away === 1 ? ' · 쉬는 중' : o.away === 2 ? ' · 보호 중' : far <= 60 ? ` · ${o.kmh} km/h` : far > 60 ? ` · ${fmt(Math.round(far/10)*10)} m` : ''}`);
  });
}
const radar = $('radar'), rc = radar.getContext('2d');
function drawRadar(){
  const S = 240, c = S/2, k = (c-16)/VIEW_R, cs = Math.cos(camYaw), sn = Math.sin(camYaw);
  rc.clearRect(0, 0, S, S); rc.fillStyle = 'rgba(24,38,74,.42)'; rc.beginPath(); rc.arc(c, c, c-4, 0, 7); rc.fill();
  rc.strokeStyle = 'rgba(255,255,255,.5)'; rc.lineWidth = 3; rc.beginPath(); rc.arc(c, c, c-16, 0, 7); rc.stroke();
  const dot = (x, z, r, col, me) => {
    x -= P.x; z -= P.z; let u = (x*cs - z*sn)*k, v = (x*sn + z*cs)*k; const l = Math.hypot(u, v), m = c-12; if (l > m){ u *= m/l; v *= m/l; }
    rc.fillStyle = col; rc.beginPath();
    if (me){ rc.moveTo(c+u, c+v-13); rc.lineTo(c+u+10, c+v+10); rc.lineTo(c+u, c+v+5); rc.lineTo(c+u-10, c+v+10); }
    else rc.arc(c+u, c+v, 4 + r*3.2, 0, 7);
    rc.fill();
  };
  others.forEach((o, i) => { if (o.s) dot(o.x, o.z, o.r, COLORS[i]); }); dot(P.x, P.z, P.r, '#fff', true);
}

/* 부딪히기. 판정은 bump.js가 하고, 여기서는 튕기고 보여주고 점수를 옮긴다 */
const hist = [];               // 내가 지나온 자리 1.5초
const robbed = new Set();      // 나를 털어간 사람. 되갚으면 복수
let shieldT = 0, idleT = 0, combo = 0, comboT = 0, punch = 0;
const shielded = () => net.now() < shieldT;
const resting = () => document.hidden || idleT > 1.2;      // 메뉴를 열어 두거나 다른 탭을 보면 부딪히지 않는다
const snap = () => ({t:net.now(), x:P.x, y:P.y, z:P.z, vx:P.vx, vy:P.vy, vz:P.vz, r:P.r, air:P.ground ? 0 : 1, guard:shielded() ? 1 : 0});
function record(dt){ idleT = playing ? 0 : idleT + dt; hist.push(snap()); while (hist.length > 2 && hist[0].t < hist[hist.length-1].t - 1500) hist.shift(); }
function topScore(){ let m = Math.floor(score()); others.forEach(o => { m = Math.max(m, o.score); }); return m; }
const duel = createDuel({
  slot:() => net.slot, now:() => net.now(), send:(k, m) => net.hit(k, m), at:t => sample(hist, t),
  info:k => { const v = Math.floor(score()); return {score:v, guard:shielded() ? 1 : 0, grudge:robbed.has(uids.get(k)) ? 1 : 0, streak:time < comboT ? combo : 0, top:v > 0 && v >= topScore() ? 1 : 0, away:resting()}; },
  bounce, result:struck
});
function bumpOthers(){
  const from = hist[hist.length-1], now = snap(); if (!from || resting()) return;
  others.forEach((o, k) => {
    if (!o.s || !o.m.visible || o.away === 1) return;
    const R = P.r + o.r, was = o.was || o, u = sweep({x:from.x-was.x, y:from.y-was.y, z:from.z-was.z}, {x:P.x-o.x, y:P.y-o.y, z:P.z-o.z}, R); if (u < 0) return;
    const mix = (a, b) => a + (b-a)*u, me = Object.assign({}, now, {t:mix(from.t, now.t), x:mix(from.x, P.x), y:mix(from.y, P.y), z:mix(from.z, P.z)});
    const him = {x:mix(was.x, o.x), y:mix(was.y, o.y), z:mix(was.z, o.z), vx:o.vx, vy:o.vy, vz:o.vz, r:o.r, air:o.air};
    if (-((me.vx-him.vx)*(me.x-him.x) + (me.vz-him.vz)*(me.z-him.z)) > 0 || me.air && me.vy < -3) duel.touch(k, me, him);
    // 겹치지 않게 서로 반씩 물러난다
    const dx = P.x-o.x, dz = P.z-o.z, dy = P.y-o.y, fl = Math.hypot(dx, dz) || .01, need = Math.sqrt(Math.max(0, R*R - dy*dy)) - fl;
    if (need > 0){ P.x += dx/fl*need*.5; P.z += dz/fl*need*.5; }
  });
}
// 튕기기. 빠른 쪽은 밀고 지나가고, 느린 쪽은 멀리 날아간다. m과 a는 부딪힌 순간의 나와 상대
function bounce(k, m, a){
  const o = others.get(k), fl = Math.hypot(m.x-a.x, m.z-a.z) || .01, nx = (m.x-a.x)/fl, nz = (m.z-a.z)/fl;
  const close = Math.max(0, -((m.vx-a.vx)*nx + (m.vz-a.vz)*nz)), drop = Math.max(0, (a.air ? -a.vy : 0), (m.air ? -m.vy : 0)), p = Math.min(1, Math.max(close, drop*1.4)/28);
  const ma = m.r*m.r, mb = a.r*a.r, j = (1.8*close + 3 + drop*.6)/(1/ma + 1/mb), w = Math.max(-1, Math.min(1, (speed(m)-speed(a))/9));
  const mine = Math.min(30, j/ma*(1 - .72*w)), his = Math.min(30, j/mb*(1 + .6*w));
  P.vx += nx*mine; P.vz += nz*mine;
  if (m.y - a.y > .5*(m.r+a.r)){ P.vy = 7 + p*4; P.ground = false; P.air = 0; }                  // 위에서 밟으면 통 튀어 오른다
  else if (w < 0 && p > .3 && P.ground){ P.vy = 3 + p*6*-w; P.ground = false; P.air = 0; }      // 지면 붕 떠오른다
  if (o && o.s){ o.hold = m.t; o.s = {t:m.t, x:a.x, y:a.y, z:a.z, vx:a.vx - nx*his, vy:a.vy, vz:a.vz - nz*his, r:a.r, air:0, ax:0, az:0}; const q = predict(o.s, net.now()); o.ex = o.x-q.x; o.ez = o.z-q.z; o.ey = 0; }
  net.sync();
  const mx = (m.x*a.r + a.x*m.r)/(m.r+a.r), mz = (m.z*a.r + a.z*m.r)/(m.r+a.r), my = (m.y+a.y)/2;
  burst(mx, my, mz, 24 + p*90, 3 + p*5, .4 + p*.3); if (p > .35) ring(mx, height(mx, mz) + .4, mz, 30 + Math.round(p*40), 7 + p*11, .5 + p*.35);
  if (p > .5) sfx.slam(p); else sfx.bump(.35 + p);
  if (!reduce){ shake = Math.max(shake, .15 + p*.95); punch = Math.max(punch, p); }
}
// 결과. 상대와 나에게 똑같은 점수가 적용된다
const HOW = {head:'정면으로 쾅!', side:'옆구리 쾅!', rear:'뒤에서 쾅!', slam:'위에서 내려찍기!'};
function struck(k, r){
  if (!net.on) return;
  const o = others.get(k), id = uids.get(k), who = names.get(k) || '누군가', km = v => Math.round(v*3.6), vs = `${km(r.me)} 대 ${km(r.them)} km/h`;
  if (!r.win){ if (r.power > .3) toast('막상막하! 점수는 그대로예요', vs); return; }
  if (r.bits & SHIELD){ if (r.win > 0) toast(`${who} 님은 잠깐 보호받고 있어요`); return; }
  const d = r.win > 0 ? r.n : -Math.min(r.n, Math.floor(score())); if (!d) return;
  save.week = addWeek(save.week, d, clock()); save.best = Math.max(save.best, save.week.s); hud();
  if (d > 0){
    combo = time < comboT ? combo + 1 : 1; comboT = time + 15; robbed.delete(id); shieldT = 0; grow(.03 + r.power*.12); boost(.1 + r.power*.3);
    const why = r.bits & REVENGE ? '복수 성공!' : r.bits & LEADER && others.size > 1 ? '1등을 잡았어요!' : r.bits & SMALL ? '작은 고추가 맵다!' : r.bits & STREAK ? `${combo}번 연속!` : HOW[r.kind];
    toast(`${why} ${who}에게서 뺏었어요`, vs, {n:d, p:r.power}); sfx.goal();
  } else {
    combo = 0; robbed.add(id); shieldT = net.now() + 3000; grow(-P.rt*(.03 + r.power*.15));
    toast(`${who}에게 뺏겼어요`, `${vs} · 되갚으면 1.5배`, {n:d, p:r.power}); sfx.lose();
  }
  if (o) spill(d > 0 ? o : P, d > 0 ? P : o, r.power);
}
// 뺏긴 눈이 뭉치로 튀어나와 뺏은 쪽으로 빨려 간다
const CHUNK = 36, chunkMesh = new THREE.InstancedMesh(lumpySphere(1, 14, 10, .2), snowMat, CHUNK), chunks = [];
chunkMesh.count = 0; chunkMesh.visible = false; chunkMesh.frustumCulled = false; chunkMesh.castShadow = true; scene.add(chunkMesh);
function spill(from, to, p){
  const n = Math.round(6 + p*20);
  for (let i=0; i<n; i++){ if (chunks.length >= CHUNK) chunks.shift(); const a = Math.random()*6.283, v = 3 + Math.random()*5; chunks.push({x:from.x, y:from.y + .4, z:from.z, vx:Math.cos(a)*v, vy:4 + Math.random()*6, vz:Math.sin(a)*v, s:.12 + Math.random()*(.12 + p*.2), a:0, w:.35 + Math.random()*.35, to, sp:Math.random()*6}); }
}
function updateChunks(dt){
  if (!chunks.length){ chunkMesh.visible = false; return; }
  for (let i=chunks.length-1; i>=0; i--){
    const c = chunks[i]; c.a += dt;
    if (c.a < c.w){ c.vy -= 16*dt; c.x += c.vx*dt; c.y = Math.max(height(c.x, c.z) + c.s, c.y + c.vy*dt); c.z += c.vz*dt; }
    else { const k = Math.min(1, dt*(4 + (c.a-c.w)*26)); c.x += (c.to.x-c.x)*k; c.y += (c.to.y-c.y)*k; c.z += (c.to.z-c.z)*k; if (Math.hypot(c.to.x-c.x, c.to.y-c.y, c.to.z-c.z) < .7 || c.a > 2) chunks.splice(i, 1); }
  }
  chunks.forEach((c, i) => setInst(chunkMesh, i, c.x, c.y, c.z, c.sp + c.a*5, c.s, c.a*7)); chunkMesh.count = chunks.length; chunkMesh.visible = chunks.length > 0; chunkMesh.instanceMatrix.needsUpdate = true;
}

function breakFx(o, dx, dz){
  const gy = height(o.x, o.z);
  if (o.kind === 'gift') burst(o.x, gy + .8, o.z, 70, 5, .4);
  else if (o.kind === 'snowman'){ const k = o.giant ? 2.4 : 1; burst(o.x, gy + .9*k, o.z, 110, 5.5*k, .75*k); burst(o.x, gy + 2.6*k, o.z, 60, 4.5*k, .55*k); }
  else if (o.kind === 'tree'){ fellTree(o, dx, dz); burst(o.x, gy + 2.5, o.z, 60, 3, .6); }
}

function enterRoom(near){
  visited = true;
  $('hud').classList.add('multi'); account.setRoom(net.code);
  respawn(...(near ? beside(near[0], near[1]) : [0, 0, 0]), true); if (!net.plaza) try { history.replaceState(null, '', '#' + net.code); } catch(e) {}
  setText($('codeL'), net.plaza ? '같이 굴리는 중' : '방 코드'); setText($('code'), net.plaza ? '모두의 눈밭' : net.code); $('code').classList.toggle('word', net.plaza); $('copy').hidden = net.plaza; start(); roomLine();
}
function roomLine(){
  const w = net.on && (netState === 'connecting' || netState === 'offline');
  setText($('wait'), !net.on ? '' : w ? '다시 연결하는 중' : names.size < 2 ? (net.plaza ? '모두의 눈밭 · 지금은 혼자예요' : `방 ${net.code} · 친구를 기다리는 중`) : '');
  document.body.classList.toggle('talk', chat.can()); if (!chat.can()) chat.hide();
  $('invite').hidden = !(net.on && !net.plaza && !w && names.size < 2);
}
function toRoomForm(msg){ view('together'); $('nameBox').hidden = !!(me() && me().name); setText($('msg'), msg || ''); busy(false); }
function busy(b){ $('plaza').disabled = $('make').disabled = $('join').disabled = b; }
let myName = ''; try { myName = localStorage.getItem(KEY+'.name') || ''; } catch(e) {}
$('name').value = myName;
// 모두의 눈밭에서는 모르는 사람과 만나므로 이름을 직접 쓰지 않고 정해 준다
const ADJ = ['포근한', '반짝이는', '졸린', '느긋한', '동그란', '수줍은', '씩씩한', '고요한', '폭신한', '용감한'], NOUN = ['눈송이', '고드름', '눈토끼', '솔방울', '찐빵', '귤', '벙어리장갑', '눈사람', '호빵', '썰매'];
const pick = a => a[Math.floor(Math.random()*a.length)];
const iceName = () => { for (;;){ const n = pick(ADJ) + ' ' + pick(NOUN); if (n.length <= 10) return n; } };
async function connect(code){
  const m = me(), typed = $('name').value.trim(), shared = CODE_RE.test(code); let n = m && m.name;
  if (!n && shared && typed){ const bad = nameError(typed); if (bad){ setText($('msg'), bad); $('name').focus(); return; } }
  initAudio(); busy(true); setText($('msg'), '연결하는 중');
  try {
    await online();
    if (!n){   // 다른 사람이 등록한 이름은 쓸 수 없다
      const free = async v => !(await rest('names/' + nameKey(v)));
      if (shared){
        n = cleanName(typed); if (!await free(n)){ busy(false); setText($('msg'), '이미 다른 사람이 쓰는 이름이에요. 다른 이름을 적거나 로그인해 주세요.'); $('name').focus(); return; }
        myName = n; try { localStorage.setItem(KEY+'.name', n); } catch(e) {}
      } else { for (let i=0; i<5; i++){ n = iceName(); if (await free(n)) break; } }
    }
  } catch(e) { busy(false); setText($('msg'), '연결 서버에 닿지 않아요. 인터넷을 확인하고 다시 눌러 주세요.'); return; }
  flush(); started = playing = paused = false; net.enter(code, n);
}
$('with').onclick = () => { if (embedded) return; toRoomForm(); };
$('with').hidden = !NET_READY; $('plaza').onclick = () => connect('');
if (embedded){ $('with').hidden = true; $('withLink').hidden = !NET_READY; $('withLink').href = SITE; }
$('make').onclick = () => connect(newCode());
$('joinF').onsubmit = e => {
  e.preventDefault(); const c = $('codeIn').value.trim().toUpperCase();
  if (!CODE_RE.test(c)){ setText($('msg'), '방 코드는 다섯 글자예요. 친구가 보낸 코드를 확인해 주세요.'); $('codeIn').focus(); return; }
  connect(c);
};
$('cancel').onclick = () => { if (net.on){ leave(); return; } view('home'); };
async function leave(){ flush(true); await Promise.race([net.leave(), new Promise(r => setTimeout(r, 900))]); try { history.replaceState(null, '', location.pathname + location.search); } catch(e) {} location.reload(); }
$('leave').onclick = leave;
async function share(btn){
  const url = location.origin + location.pathname + '#' + net.code, was = btn.textContent; let ok = false;
  if (coarse && navigator.share){ try { await navigator.share({title:'눈 굴리기', text:`같이 눈 굴려요! 방 코드 ${net.code}`, url}); return; } catch(e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(url); ok = true; } catch(e) {
    const t = document.createElement('textarea'); t.value = url; document.body.appendChild(t); t.select(); try { ok = document.execCommand('copy'); } catch(er) {} t.remove(); }
  btn.textContent = ok ? '링크를 복사했어요' : url; setTimeout(() => { btn.textContent = was; }, ok ? 1800 : 8000);
}
$('invite').onclick = $('copy').onclick = e => { e.currentTarget.blur(); share(e.currentTarget); };

const el = {sc:$('sc'), sub:$('sub'), mult:$('mult')};
function hud(){
  setText(el.sc, fmt(score())); document.body.classList.toggle('long', score() >= 1e5); setText(el.sub, `지름 ${(P.r*2).toFixed(2)} m${net.on ? ` · ${Math.round(Math.hypot(P.vx, P.vz)*3.6)} km/h` : ''}`);
  const m = mult(); setText(el.mult, `×${m.toFixed(1)}`); el.mult.classList.toggle('hot', m >= 2);
  if (net.on){ roomLine(); drawBoard(); drawRadar(); others.forEach(o => { o.kmh = Math.round(Math.hypot(o.vx, o.vz)*3.6); }); }
}

/* ================= 물리 ================= */
const groundY = (x, z) => height(x, z) + P.r*.95 - .3*(1-P.ice);
const q = new THREE.Quaternion(), ax = new THREE.Vector3();
const G = 24, ACC = 21, MAX = 18;
let stampAcc = 0;
function step(dt){
  let ix = (keys.r||0) - (keys.l||0), iz = (keys.d||0) - (keys.u||0);
  if (touch){ ix += touch.dx; iz += touch.dy; }
  const il = Math.hypot(ix, iz); if (il > 1){ ix /= il; iz /= il; }
  if (!playing){ ix = iz = 0; jumpQ = 0; }
  // 입력을 보는 방향 기준으로 회전
  const cy = Math.cos(camYaw), sy = Math.sin(camYaw), rx = ix*cy + iz*sy;
  iz = iz*cy - ix*sy; ix = rx;

  const onIce = basin(P.x, P.z) > ICE && rampAt(P.x, P.z) < .05;
  P.ice += ((onIce ? 1 : 0) - P.ice)*Math.min(1, dt*6);
  P.r += (P.rt - P.r)*Math.min(1, dt*5); ball.scale.setScalar(P.r);
  let top = MAX + (P.r-1)*2.4 + P.ice*4; const acc = onIce ? 13 : ACC;   // 클수록 빠르다
  if (P.ground){
    const gx = height(P.x+.5, P.z) - height(P.x-.5, P.z), gz = height(P.x, P.z+.5) - height(P.x, P.z-.5);
    const v0 = Math.hypot(P.vx, P.vz); if (v0 > 4) top += Math.max(0, Math.min(8, -(P.vx*gx + P.vz*gz)/v0*14));
    P.vx += (ix*acc - gx*11)*dt; P.vz += (iz*acc - gz*11)*dt;
    const drag = Math.exp(-dt*(onIce ? .22 : il > .1 ? .85 : 1.7)); P.vx *= drag; P.vz *= drag;
  } else { P.vx += ix*ACC*.35*dt; P.vz += iz*ACC*.35*dt; }
  let sp = Math.hypot(P.vx, P.vz);
  if (sp > top){ const k = Math.max(top/sp, 1 - dt*2.5); P.vx *= k; P.vz *= k; sp *= k; }
  if (!playing && sp < .02){ P.vx = P.vz = 0; sp = 0; }
  P.x += P.vx*dt; P.z += P.vz*dt;
  if (net.on){ bumpOthers(); sp = Math.hypot(P.vx, P.vz); }

  // 충돌
  const lift = P.y - groundY(P.x, P.z);
  for (const o of obstacles){
    const dx = P.x - o.x, dz = P.z - o.z, rr = P.r + o.r;
    if (dx > rr || dx < -rr || dz > rr || dz < -rr) continue;
    const d = Math.hypot(dx, dz);
    if (d >= rr || d === 0 || lift > o.h) continue;
    const nx = dx/d, nz = dz/d, vn = P.vx*nx + P.vz*nz, man = o.kind === 'snowman' && (!o.giant || P.r >= 2.2), gift = o.kind === 'gift';
    if (man && sp > 4 || gift || o.kind === 'tree' && P.r >= BIG && sp > 6){
      const ux = P.vx/(sp||1), uz = P.vz/(sp||1);
      taken.add(o.key); worldDirty = true; breakFx(o, ux, uz); o.r = -99; shake = reduce ? 0 : .45;
      if (gift){ sfx.crystal(); grow(.12); boost(.5); discover('gift', 300, '선물 상자를 열었어요'); }
      else if (man){
        sfx.smash(); save.snowmen++; grow(o.giant ? .2 : .06);
        if (o.gold){ boost(1); discover('gold', 1000, '황금 눈사람!'); } else if (o.giant) discover('giant', 500, '거대 눈사람을 무너뜨렸어요');
        else { const n = Math.round(100*mult()); addScore(n); toast(`눈사람 와장창 +${fmt(n)}`); }
      } else { sfx.tree(); save.trees++; if (o.lit){ boost(.5); discover('lit', 300, '꼬마전구 나무'); } else addScore(30*mult()); }
      if (net.on) net.take(o.key, Math.atan2(ux, uz));
      P.vx *= .85; P.vz *= .85; continue;
    }
    P.x = o.x + nx*rr; P.z = o.z + nz*rr;
    if (vn < 0){
      P.vx -= 1.55*vn*nx; P.vz -= 1.55*vn*nz;
      if (-vn > 4.5){
        const gy = height(o.x, o.z);
        burst(P.x - nx*P.r, P.y + .3, P.z - nz*P.r, 30, 3, .45);
        if (o.kind === 'tree') burst(o.x, gy + 3 + Math.random()*2, o.z, 50, 2.2, .6);
        shake = reduce ? 0 : Math.min(1, -vn/12); sfx.thud(Math.min(1, -vn/10));
        if (o.kind !== 'rock') crash();
        if (o.kind !== 'rock' && -vn > 8 && P.rt > 1.05){ grow(-P.rt*.08); burst(P.x, P.y, P.z, 50, 4, .6); }
      }
    }
  }
  // 눈꽃 결정: 주우면 조금 커진다
  for (const c of crystals){
    if (c.taken) continue;
    const dx = P.x - c.x, dz = P.z - c.z, dy = P.y - c.y;
    if (playing && dx*dx + dz*dz < (P.r+1)**2 && Math.abs(dy) < 1.6 + P.r){
      c.taken = true; taken.add(c.key); worldDirty = true; grow(.04); boost(.1); addScore(20*mult()); save.crystals++;
      burst(c.x, c.y - .4, c.z, 34, 3.2, .22); sfx.crystal(); if (net.on) net.take(c.key, 0);
    }
  }

  // 밤에만 보이는 떨어진 별
  if (ST.night > .4) for (const c of fallen){
    if (taken.has(c.key) || !playing) continue; const dx = P.x-c.x, dz = P.z-c.z;
    if (dx*dx + dz*dz < (P.r+1.1)**2 && Math.abs(P.y-c.y) < 2 + P.r){ taken.add(c.key); worldDirty = true; grow(.15); boost(1); burst(c.x, c.y, c.z, 60, 4, .3); sfx.crystal(); discover('star', 700, '떨어진 별을 주웠어요'); if (net.on) net.take(c.key, 0); }
  }
  if (playing){
    const m = mountOf(P.x, P.z), v = villageHere;
    if (m && !reached.has(m.key) && Math.hypot(P.x-m.x, P.z-m.z) < 9){ reached.add(m.key); discover('peak', 300, '산꼭대기에 올랐어요'); }
    if (v && !reached.has(v.key) && Math.hypot(P.x-v.x, P.z-v.z) < 26){ reached.add(v.key); discover('village', 200, '크리스마스 마을을 찾았어요'); }
  }

  // 수직 이동 (지형 따라 굴러가다 언덕 꼭대기에서 살짝 뜨기도)
  const gy = groundY(P.x, P.z);
  if (jumpQ > 0){ jumpQ -= dt; if (P.ground){ P.vy = 9; P.ground = false; P.air = 0; jumpQ = 0; sfx.jump(); burst(P.x, gy - .4, P.z, 14, 2, .4); } }
  if (P.ground){
    const tvy = (gy - P.y)/dt;
    if (P.vy - tvy > G*dt*2.4 && P.vy > 2.5){ P.ground = false; P.air = 0; }
    else { P.vy = Math.min(tvy, 14); P.y = gy; }
  }
  if (!P.ground){
    P.vy -= G*dt; P.y += P.vy*dt; P.air += dt;
    if (P.y <= gy){
      const impact = -P.vy; P.y = gy; P.vy = 0; P.ground = true;
      if (P.air > .3){
        burst(P.x, gy - .3, P.z, 28 + impact*2, 2.5 + impact*.15, .5); sfx.land(Math.min(1, impact/14));
        if (!reduce) shake = Math.max(shake, Math.min(.35, impact/40));
        if (!onIce) stamp(P.x, P.z, 1.6*P.r, .7);
        if (P.air > .95 && playing){ const pts = Math.round(P.air*40*mult()); addScore(pts); toast(`${P.air.toFixed(1)}초 날았어요 +${fmt(pts)}`); }
      }
      P.air = 0;
    }
  }

  // 굴리기
  const dist = sp*dt;
  if (dist > 0){
    ax.set(P.vz, 0, -P.vx).normalize(); q.setFromAxisAngle(ax, dist/P.r); ball.quaternion.premultiply(q);
    if (playing){ run.dist += dist; run.since += dist; save.totalDist += dist; addScore(dist*mult()); if (P.ground && !onIce) grow(dist*GROW*Math.pow(P.rt, -2.2)); }
    if (P.ground){
      stampAcc += dist;
      if (stampAcc > .22){ stampAcc = 0; if (!onIce) stamp(P.x, P.z, 1.1*P.r, .5); }
      if (sp > 7 && Math.random() < sp*dt*.9) burst(P.x - P.vx/sp*.9, gy - P.r*.6, P.z - P.vz/sp*.9, 2, 1.4, .32*P.r);
    }
  }
  ball.position.set(P.x, P.y, P.z);
  if (rollG){
    rollG.gain.setTargetAtTime(P.ground ? Math.min(.55, sp/MAX*.55) : 0, ac.currentTime, .06);
    rollF.frequency.setTargetAtTime(450 + sp*30, ac.currentTime, .1);
  }
  trailRecenter(P.x, P.z);
  updateTiles(P.x, P.z);
  rebuildWorld(P.x, P.z);
  return sp;
}

/* ================= 품질 자동 조절 ================= */
const DPR = Math.min(devicePixelRatio || 1, 2);
// 해상도, 그림자, 빛 번짐, 계단 현상 줄이기, 나무를 간단히 그리기 시작하는 거리(m)
const LEVELS = [{pr:DPR, sh:2048, bloom:true, aa:4, far:45}, {pr:Math.min(DPR, 1.5), sh:2048, bloom:true, aa:4, far:32}, {pr:Math.min(DPR, 1.1), sh:1024, bloom:true, aa:2, far:24}, {pr:.85, sh:1024, bloom:false, aa:2, far:18}];
let qLevel = coarse ? 1 : 0, ftAvg = 16, qTimer = 0;
function applyQuality(){
  const L = LEVELS[qLevel];
  renderer.setPixelRatio(L.pr); composer.setPixelRatio(L.pr);
  if (sunLight.shadow.mapSize.x !== L.sh){ sunLight.shadow.mapSize.set(L.sh, L.sh); sunLight.shadow.map?.dispose(); sunLight.shadow.map = null; }
  for (const t of [composer.renderTarget1, composer.renderTarget2]) if (t.samples !== L.aa){ t.samples = L.aa; t.dispose(); }
  if (treeFar !== L.far){ treeFar = L.far; worldDirty = true; }
  bloom.enabled = L.bloom; resize();
}
function resize(){
  const w = innerWidth, h = innerHeight;
  camera.aspect = w/h; camera.updateProjectionMatrix();
  renderer.setSize(w, h); composer.setSize(w, h);
  ptPx.value = h*renderer.getPixelRatio()/(2*Math.tan(camera.fov*Math.PI/360));
}
addEventListener('resize', resize);

/* ================= 루프 ================= */
const GL_WARM = new THREE.Color(1, .95, .85), GL_COOL = new THREE.Color(.7, .8, 1.2), WHITE = new THREE.Color(1, 1, 1);
const focV = new THREE.Vector3();
let prev = performance.now(), hudT = 0, fadeT = 0, frame = 0;
function frameLoop(now){
  requestAnimationFrame(frameLoop);
  const raw = now - prev; prev = now;
  const dt = Math.max(0, Math.min(.05, raw/1000)); time += dt; frame++;
  if (net.on) updateOthers(dt);
  const sp = paused && !net.on ? 0 : step(dt);
  if (net.on) record(dt); updateChunks(dt);
  updateFalling(dt);

  // 시간 흐름
  { const d = dayT + dt/DAY_LEN; if (d >= 1){ dayNo++; if (!visited) save.days = dayNo; } dayT = d % 1; }
  if (net.on && started){ const d = net.now()/1000/DAY_LEN; dayNo = Math.floor(d); dayT = d - dayNo; }
  mixKeys(dayT);
  skyU.top.value.copy(ST.top); skyU.hor.value.copy(ST.hor); skyU.sunDir.value.copy(ST.sd); skyU.sunCol.value.copy(ST.sun);
  skyU.sv.value = ST.sv; skyU.night.value = ST.night; skyU.aur.value = ST.aur; skyU.time.value = time;
  scene.fog.color.copy(ST.hor);
  hemi.color.copy(ST.hs); hemi.groundColor.copy(ST.hg); hemi.intensity = ST.hi;
  sunLight.color.copy(ST.sun); sunLight.intensity = ST.si;
  renderer.toneMappingExposure = ST.exp;
  groundU.uGlint.value.copy(GL_WARM).lerp(GL_COOL, ST.night).multiplyScalar(ST.gl);
  grade.uniforms.uSat.value = 1.16 - ST.night*.42;
  winMat.color.copy(WIN_OFF).lerp(WIN_ON, ST.win); glowMat.opacity = ST.win*.55;
  fall.material.uniforms.col.value.setScalar(ST.fl);
  smoke.material.uniforms.col.value.copy(ST.smoke); puff.material.uniforms.col.value.copy(ST.hs).lerp(WHITE, .7);
  for (const m of mtnMats) m.uniforms.lit.value.copy(ST.mtn);

  bulbMat.color.setScalar(1.1 + ST.win*2.7 + Math.sin(time*1.7)*.25*ST.win);
  { const on = ST.night > .4; let n = 0; if (on) for (const c of fallen){ if (taken.has(c.key)) continue; setInst(fallenMesh, n, c.x, c.y + Math.sin(time*1.6)*.15, c.z, time*.9, 1); setInst(fallenGlow, n, c.x, c.y - 1.35, c.z, 0, .8); n++; }
    fallenMesh.count = fallenGlow.count = n; fallenMesh.visible = fallenGlow.visible = n > 0; fallenMesh.instanceMatrix.needsUpdate = fallenGlow.instanceMatrix.needsUpdate = true; }

  // 카메라
  if (!started){
    const a = time*.07; tp.set(P.x + Math.sin(a)*13, P.y + 4.2, P.z + Math.cos(a)*13); tl.set(P.x, P.y + 1.4, P.z);
  } else {
    const bx = Math.sin(camYaw), bz = Math.cos(camYaw), zs = 1 + (P.r-1)*.5, cx = P.x + bx*11*zs, cz = P.z + bz*11*zs;
    tp.set(cx, Math.max(P.y + camTilt*zs, height(cx, cz) + 2.2), cz);
    tl.set(P.x - bx*8 + P.vx*.12, P.y + 1.3, P.z - bz*8 + P.vz*.12);
  }
  camPos.lerp(tp, 1 - Math.exp(-dt*(!started ? 1.5 : look ? 14 : 3.6)));
  camLook.lerp(tl, 1 - Math.exp(-dt*6));
  camera.position.copy(camPos);
  if (shake > 0){ camera.position.x += (Math.random()-.5)*shake*.6; camera.position.y += (Math.random()-.5)*shake*.6; shake = Math.max(0, shake - dt*2.5); }
  camera.lookAt(camLook);
  const fov = 54 + Math.min(1.8, sp/MAX)*7;
  if (punch > 0){ camera.fov += punch*dt*70; punch = Math.max(0, punch - dt*7); }      // 쾅 하는 순간 시야가 확 넓어졌다 돌아온다
  if (Math.abs(camera.fov - fov) > .05){ camera.fov += (fov - camera.fov)*Math.min(1, dt*3); camera.updateProjectionMatrix(); }

  camera.updateMatrixWorld();
  { const w = innerWidth*renderer.getPixelRatio(), h = innerHeight*renderer.getPixelRatio(), d = camera.position.distanceTo(ball.position);
    focV.copy(ball.position).project(camera); focU.value.set((focV.x*.5+.5)*w, (focV.y*.5+.5)*h, started ? d : 0, h); }
  updateStreak(dt); updateSanta(dt);
  if (net.on) drawTags();
  sky.position.copy(camera.position);
  mountains.position.set(camera.position.x, 0, camera.position.z);
  const texel = 84/sunLight.shadow.mapSize.x, sx = Math.round(P.x/texel)*texel, sz = Math.round(P.z/texel)*texel;
  sunLight.target.position.set(sx, P.y, sz);
  sunLight.position.set(sx + ST.ld.x*120, P.y + ST.ld.y*120, sz + ST.ld.z*120);

  windU.uTime.value = time; fallU.uTime.value = time; smokeU.uTime.value = time; grade.uniforms.uTime.value = time;
  fallU.uC.value.set(camera.position.x - Math.sin(camYaw)*14, camera.position.y - 4, camera.position.z - Math.cos(camYaw)*14);

  // 결정 회전
  if (crystals.length){
    const gp = crGlowGeo.attributes.position.array, ga = crGlowGeo.attributes.a.array;
    for (const c of crystals){
      const y = c.y + Math.sin(time*2 + c.z)*.18;
      if (c.taken){ setInst(crystalMesh, c.i, 0, -999, 0, 0, 0); ga[c.i] = 0; continue; }
      setInst(crystalMesh, c.i, c.x, y, c.z, time*1.3 + c.x, 1);
      gp[c.i*3] = c.x; gp[c.i*3+1] = y; gp[c.i*3+2] = c.z; ga[c.i] = .55 + .2*Math.sin(time*3 + c.x);
    }
    crystalMesh.instanceMatrix.needsUpdate = true;
    crGlowGeo.attributes.position.needsUpdate = crGlowGeo.attributes.a.needsUpdate = true;
  }
  // 퍼프
  if (puffLive > 0){
    puffLive -= dt;
    const p = puffGeo.attributes.position.array, a = puffGeo.attributes.a.array, dr = Math.exp(-dt*1.6);
    for (let i=0; i<PUFF; i++){
      if (plife[i] <= 0){ a[i] = 0; continue; }
      plife[i] -= dt*.85; pv[i*3+1] -= 6.5*dt; pv[i*3] *= dr; pv[i*3+2] *= dr;
      p[i*3] += pv[i*3]*dt; p[i*3+1] += pv[i*3+1]*dt; p[i*3+2] += pv[i*3+2]*dt;
      a[i] = Math.max(0, plife[i])*.85;
    }
    puffGeo.attributes.position.needsUpdate = puffGeo.attributes.a.needsUpdate = true;
  }
  // 자국: 눈이 조금씩 덮음
  fadeT += dt; if (fadeT > 1.5){ fadeT = 0; trailFade(); }
  if (trailDirty && (frame & 1)){ trailTex.needsUpdate = true; trailDirty = false; }

  if (toastT > 0){ toastT -= dt; if (toastT <= 0) $('toast').classList.remove('show'); }
  hudT -= dt; if (hudT <= 0){ hudT = .1; hud(); }

  // 버거운 기기에서는 그림자를 두 프레임에 한 번만 다시 그린다
  renderer.shadowMap.autoUpdate = qLevel < 2; if (qLevel >= 2 && frame & 1) renderer.shadowMap.needsUpdate = true;
  composer.render(dt);

  // 프레임이 버거우면 품질 한 단계 낮추기
  if (raw < 200){ ftAvg += (raw - ftAvg)*.05; qTimer += dt; }
  if (qTimer > 2.5){ qTimer = 0; if (ftAvg > 24 && qLevel < LEVELS.length-1){ qLevel++; applyQuality(); } }
}

/* ================= 계정 ================= */
const me = () => account && account.me.uid ? account.me : null;
let wasIn = false;
const accH = {
  read: () => save, now: clock, offset(v){ offset = v; },
  adopt(from, rec){
    rec = upgrade(Object.assign({}, rec));
    if (from === 'local'){ Object.assign(save, rec); persist(); return; }
    save = Object.assign(blank(), rec); dayNo = save.days || 0; run = Object.assign(newRun(), save.run);
    P.rt = Math.max(1, Math.min(save.r || 1, RMAX)); if (!visited){ P.r = P.rt; dayT = save.dayT; place(save.x || 0, save.z || 0, 0); }
    persist(); hud();
  },
  changed(m){
    setText($('meT'), !m.uid ? '로그인' : m.ready ? '내 정보' : '불러오는 중'); $('dot').hidden = !Object.keys(m.asks).some(k => !m.friends[k]);
    if (m.uid) note(''); recLine();
    if (m.ready && !wasIn){ wasIn = true; if (at === 'loginV') back(); if (!m.name && !playing && (at === 'home' || DEEP.indexOf(at) >= 0)) social.nameForm(save.named ? '쓰던 이름은 더 이상 쓸 수 없어요. 새 이름을 정해 주세요.' : ''); else if (DEEP.indexOf(at) >= 0) social.refresh(); return; }
    if (!m.uid) wasIn = false;
    if (at === 'friends') social.refresh();
  },
  failed(){ note('계정에 아직 닿지 않아요. 기록은 이 기기에 남아 있고, 다시 시도할게요.'); }
};
// 앱 안 브라우저에서는 구글이 로그인을 막는다
const IN_APP = /KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(inapp|\bLine\/|; wv\)/i.test(navigator.userAgent);
async function google(){
  if (IN_APP){ note('이 앱 안에서는 구글 로그인이 막혀요. 아이디로 로그인하거나 Chrome, Safari로 열어 주세요.'); return; }
  $('googleB').disabled = true;
  try { await online(); await account.signIn(); }
  catch(e) {
    const c = e && e.code;
    if (c !== 'auth/popup-closed-by-user' && c !== 'auth/cancelled-popup-request') note(c === 'auth/popup-blocked' ? '팝업이 막혔어요. 팝업을 허용하고 다시 눌러 주세요.' : c === 'auth/operation-not-allowed' || c === 'auth/unauthorized-domain' || c === 'auth/configuration-not-found' ? '로그인 설정이 아직 끝나지 않았어요.' : '로그인하지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.');
  }
  $('googleB').disabled = false;
}
const social = createSocial({ chat,
  acc: () => account, me, score, total: () => save.total, best: () => save.best, now: clock, fmt, open: openView, back, at: () => at, note, online, google, version: () => news.version, wipe,
  home(){ view('home'); recLine(); }, join: code => { view('together'); connect(code); }, joinable: () => !net.on && !embedded,
  extra: () => [foundText(), `굴린 거리 ${fmt(save.totalDist)} m`].filter(Boolean), suggest: () => myName && !nameError(myName) ? myName : iceName(), named(){ save.named = 1; persist(); }
});
$('rankB').onclick = social.rank; $('friendB').onclick = social.friends;
$('meB').onclick = () => { const m = me(); if (!m) social.login(); else if (m.ready) social.person(m.uid, m.name); };

/* ================= 공지와 새 버전 ================= */
let later = false;      // 굴리는 동안에는 알림을 닫아 둘 수 있다
const news = createNews({fresh: !(save.total > 0), live: !embedded, changed(){ newsLine(); }});
function newsLine(){
  $('newsD').hidden = !news.unread; $('newsB').setAttribute('aria-label', news.unread ? '공지, 새 글 있음' : '공지');
  const up = news.update && !(later && playing); $('up').hidden = !up; document.body.classList.toggle('upd', up);
}
$('newsB').onclick = () => { openView('newsV'); social.news(news.items); news.read(); };
$('askB').onclick = () => social.ask(); $('askB').hidden = !NET_READY || embedded;
$('upX').onclick = () => { later = true; $('up').hidden = true; document.body.classList.remove('upd'); $('upX').blur(); };
// 기록을 남기고 새로 연다. 친구 방에 있었으면 주소에 방 코드가 남아 바로 다시 들어갈 수 있다
$('upB').onclick = async () => { $('upB').disabled = true; const w = ms => new Promise(r => setTimeout(r, ms)); await Promise.race([flush(true), w(1500)]); if (net.on) await Promise.race([net.leave(), w(900)]); location.reload(); };
newsLine();

/* ================= 시작 ================= */
function boot(d){
  if (d && d.run){ run = Object.assign(newRun(), d.run); delete run.score; P.x = d.x ?? P.x; P.z = d.z ?? P.z; dayT = d.dayT ?? dayT; }
  P.y = groundY(P.x, P.z);
  trailRecenter(P.x, P.z, true);
  updateTiles(P.x, P.z, true); rebuildWorld(P.x, P.z);
  ball.position.set(P.x, P.y, P.z);
  camPos.set(P.x + 6, P.y + 5, P.z + 12); camLook.set(P.x, P.y + 1, P.z);
  applyQuality();
  ready = true; window.__snowReady = true;
  $('load').remove(); $('top').hidden = at !== 'home'; $('go').disabled = $('with').disabled = false; recLine(); hud();
  const c = location.hash.slice(1).toUpperCase();
  if (NET_READY && !embedded && CODE_RE.test(c)){ toRoomForm(`친구 방 ${c}에 초대받았어요. 이름을 적고 들어가세요.`); $('codeIn').value = c; $('together').classList.add('invited'); }
  requestAnimationFrame(t => { prev = t; frameLoop(t); });
  if (NET_READY && !embedded){ $('nav').hidden = false; setTimeout(() => online().catch(() => {}), 600); }
}
if (hot?.ready) hot.ready(boot); else boot(hot?.data ?? {});
