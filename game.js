// 눈 굴리기 — 3D 겨울 눈덩이 게임
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;
const fmt = n => Math.floor(n).toLocaleString('ko-KR');
const setText = (el, s) => { if (el._t !== s){ el._t = s; el.textContent = s; } };

/* ================= 저장 ================= */
const KEY = 'snowroll.v1';
const blank = () => ({total:0, totalDist:0, best:0, crystals:0, snowmen:0, x:0, z:0, dayT:.08});
let save = blank();
try { Object.assign(save, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch(e) {}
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
function height(x, z){
  return (vnoise(x*.011, z*.011)-.5)*18 + (vnoise(x*.043+31, z*.043-17)-.5)*4 + (vnoise(x*.16, z*.16)-.5)*.45;
}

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
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xdde3ee, .0085);
const camera = new THREE.PerspectiveCamera(54, innerWidth/innerHeight, .1, 2600);

const rt = new THREE.WebGLRenderTarget(1, 1, {type:THREE.HalfFloatType, samples:4});
const composer = new EffectComposer(renderer, rt);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .5, .6, 3.2);
composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: {tDiffuse:{value:null}, uTime:{value:0}},
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse;uniform float uTime;varying vec2 vUv;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  void main(){vec4 c=texture2D(tDiffuse,vUv);vec2 d=(vUv-.5)*vec2(1.15,1.);
  c.rgb*=mix(.74,1.,smoothstep(.82,.22,length(d)));
  c.rgb+=(h(vUv*977.+fract(uTime)*31.)-.5)*.022;gl_FragColor=c;}`
});
composer.addPass(grade);

/* ================= 시간대 팔레트 ================= */
const C = h => new THREE.Color(h);
const AZ = new THREE.Vector3(-.85, 0, -.38).normalize();
const elev = e => new THREE.Vector3(AZ.x*Math.cos(e), Math.sin(e), AZ.z*Math.cos(e)).normalize();
const MOON = new THREE.Vector3(.42, .5, -.76).normalize();
const DAY = {top:C(0x6b8fcb), hor:C(0xdde3ee), sun:C(0xfff1e2), si:2.1, hs:C(0xc8d8f2), hg:C(0xf0f2f8), hi:1.1, sd:elev(.42), ld:elev(.42), sv:1, night:0, aur:0, exp:1.0, gl:7, mtn:C(0xe9eef8), win:0, fl:1, smoke:C(0xd8dbe4)};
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
sky.frustumCulled = false; scene.add(sky);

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
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; return mesh;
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

const groundU = {uTrail:{value:trailTex}, uTrailO:{value:trailO}, uTrailS:{value:TRW}, uGlint:{value:new THREE.Color()}};
const groundMat = new THREE.MeshStandardMaterial({color:0xf3f6fc, roughness:.86, normalMap:snowN, normalScale:new THREE.Vector2(.35,.35)});
groundMat.onBeforeCompile = s => {
  Object.assign(s.uniforms, groundU);
  s.vertexShader = s.vertexShader
    .replace('#include <common>', `#include <common>
uniform sampler2D uTrail;uniform vec2 uTrailO;uniform float uTrailS;varying vec3 vW;`)
    .replace('#include <begin_vertex>', `#include <begin_vertex>
vec4 wq=modelMatrix*vec4(transformed,1.);vec2 tuv=(wq.xz-uTrailO)/uTrailS;
float trv=textureLod(uTrail,tuv,0.).a*step(0.,tuv.x)*step(tuv.x,1.)*step(0.,tuv.y)*step(tuv.y,1.);
transformed.y-=trv*.42;vW=wq.xyz;vW.y-=trv*.42;`);
  s.fragmentShader = s.fragmentShader
    .replace('#include <common>', `#include <common>
uniform sampler2D uTrail;uniform vec2 uTrailO;uniform float uTrailS;uniform vec3 uGlint;varying vec3 vW;
float trl(vec2 w){vec2 t=(w-uTrailO)/uTrailS;if(t.x<0.||t.y<0.||t.x>1.||t.y>1.)return 0.;return texture2D(uTrail,t).a;}
float hsh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`)
    .replace('#include <color_fragment>', `#include <color_fragment>
float tr0=trl(vW.xz);diffuseColor.rgb*=mix(vec3(1.),vec3(.78,.84,.98),tr0);`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
vec2 tg=vec2(trl(vW.xz+vec2(.3,0.))-trl(vW.xz-vec2(.3,0.)),trl(vW.xz+vec2(0.,.3))-trl(vW.xz-vec2(0.,.3)));
normal=normalize(normal+(viewMatrix*vec4(tg.x*1.5,0.,tg.y*1.5,0.)).xyz);`)
    .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{vec2 gc=vW.xz*24.;vec2 gi=floor(gc);vec2 gf=fract(gc)-.5;vec3 vd=normalize(cameraPosition-vW);
float k=hsh(gi+floor(vd.x*7.+vd.z*5.+vd.y*9.)*.173);
float sp=step(.988,k)*smoothstep(.2,.02,length(gf))*smoothstep(32.,3.,distance(cameraPosition,vW));
totalEmissiveRadiance+=uGlint*sp*(1.-tr0*.8);}`);
};
groundMat.customProgramCacheKey = () => 'ground-v2';

const snowMat = new THREE.MeshStandardMaterial({color:0xf4f7fd, roughness:.88, normalMap:ballN, normalScale:new THREE.Vector2(.9,.9), emissive:0x0b1222});

/* ================= 지형 타일 ================= */
const TILE = 64, SEG = 48, TR = 3, NV = SEG+1;
const tileIndex = [];
for (let j=0; j<SEG; j++) for (let i=0; i<SEG; i++){ const a = j*NV+i, b = a+1, c = a+NV, d = c+1; tileIndex.push(a, c, b, b, c, d); }
const tiles = new Map(), tilePool = [], tileQueue = [];
function fillTile(mesh, tx, tz){
  const g = mesh.geometry, p = g.attributes.position.array, n = g.attributes.normal.array, uv = g.attributes.uv.array;
  for (let j=0; j<NV; j++) for (let i=0; i<NV; i++){
    const k = j*NV+i, lx = i/SEG*TILE, lz = j/SEG*TILE, wx = tx*TILE+lx, wz = tz*TILE+lz;
    const h = height(wx, wz), hx = height(wx+.5, wz) - height(wx-.5, wz), hz = height(wx, wz+.5) - height(wx, wz-.5);
    const l = Math.hypot(hx, 1, hz);
    p[k*3] = lx; p[k*3+1] = h; p[k*3+2] = lz;
    n[k*3] = -hx/l; n[k*3+1] = 1/l; n[k*3+2] = -hz/l;
    uv[k*2] = wx/5; uv[k*2+1] = wz/5;
  }
  g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = g.attributes.uv.needsUpdate = true;
  g.computeBoundingSphere(); g.boundingSphere.radius += 2;
  mesh.position.set(tx*TILE, 0, tz*TILE); mesh.visible = true;
}
function newTileMesh(){
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NV*NV*3), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(NV*NV*3), 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(NV*NV*2), 2));
  g.setIndex(tileIndex);
  const m = new THREE.Mesh(g, groundMat); m.receiveShadow = true; scene.add(m); return m;
}
function updateTiles(px, pz, all){
  const cx = Math.floor(px/TILE), cz = Math.floor(pz/TILE);
  for (const [k, m] of tiles){
    const [tx, tz] = k.split(',').map(Number);
    if (Math.abs(tx-cx) > TR+1 || Math.abs(tz-cz) > TR+1){ m.visible = false; tilePool.push(m); tiles.delete(k); }
  }
  tileQueue.length = 0;
  for (let dz=-TR; dz<=TR; dz++) for (let dx=-TR; dx<=TR; dx++){
    const k = (cx+dx)+','+(cz+dz); if (!tiles.has(k)) tileQueue.push([cx+dx, cz+dz, dx*dx+dz*dz]);
  }
  tileQueue.sort((a, b) => a[2]-b[2]);
  let budget = all ? 999 : 1;
  while (budget-- > 0 && tileQueue.length){
    const [tx, tz] = tileQueue.shift(), m = tilePool.pop() || newTileMesh();
    fillTile(m, tx, tz); tiles.set(tx+','+tz, m);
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
function pine(seed, tiers, green){
  const parts = [];
  const trunk = new THREE.CylinderGeometry(.14, .32, 2.4, 8); trunk.translate(0, .6, 0);
  parts.push(colorize(trunk, () => [.05,.028,.016]));
  let y = .95, r = 2.35;
  for (let L=0; L<tiers; L++){
    const h = r*1.18, g = new THREE.ConeGeometry(r, h, 28, 5);
    g.translate(0, y + h/2, 0);
    const p = g.attributes.position;
    for (let i=0; i<p.count; i++){
      const x = p.getX(i), yy = p.getY(i), z = p.getZ(i), rad = Math.hypot(x, z);
      if (rad < 1e-4) continue;
      const ang = Math.atan2(z, x), t = (yy - y)/h;
      const tips = 1 + .2*Math.sin(ang*9 + seed*1.7 + L*1.3) + .07*Math.sin(ang*23 + L*2.1 + seed);
      const k = rad*tips/rad;
      p.setX(i, x*k); p.setZ(i, z*k);
      p.setY(i, yy - Math.pow(rad/r, 2.2)*.55*(1-t) + .12*Math.sin(ang*9 + seed*1.7 + L*1.3)*(rad/r));
    }
    g.computeVertexNormals();
    colorize(g, (x, yy, z, ny) => {
      const t = (yy - y)/h, n = vnoise(x*2.3 + L*7, z*2.3 + seed*3);
      const s = cl01((ny - .35)*3.2 + (t - .2)*.9 + (n - .5)*1.1);
      return mix3(green, SNOWC, s);
    });
    parts.push(g);
    y += h*.5; r *= .73;
  }
  return merge(parts);
}
const treeMat = new THREE.MeshStandardMaterial({vertexColors:true, roughness:.92});
const windU = {uTime:{value:0}};
treeMat.onBeforeCompile = s => {
  s.uniforms.uTime = windU.uTime;
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;')
    .replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17;
float sw=sin(uTime*1.1+ph)*.6+sin(uTime*2.3+ph*1.7)*.3;
transformed.x+=sw*.0025*transformed.y*transformed.y;transformed.z+=sw*.0015*transformed.y*transformed.y;
#endif`);
};
treeMat.customProgramCacheKey = () => 'tree-v2';
const TREE_MAX = 700;
const treeGeos = [pine(1, 5, [.010,.040,.026]), pine(2, 4, [.014,.050,.030]), pine(3, 6, [.008,.034,.028])];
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
const SM_MAX = 16;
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
const CAB_MAX = 8;
const cabinMesh = new THREE.InstancedMesh(cabin.body, new THREE.MeshStandardMaterial({vertexColors:true, roughness:.9}), CAB_MAX);
cabinMesh.castShadow = cabinMesh.receiveShadow = true; scene.add(cabinMesh);
const winMat = new THREE.MeshBasicMaterial({color:0x000000});
const winMesh = new THREE.InstancedMesh(cabin.win, winMat, CAB_MAX); scene.add(winMesh);
const glowGeo = new THREE.PlaneGeometry(11, 9); glowGeo.rotateX(-Math.PI/2);
const glowMat = new THREE.MeshBasicMaterial({map:DOT, color:0xffa050, transparent:true, opacity:0, blending:THREE.AdditiveBlending, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-4});
const glowMesh = new THREE.InstancedMesh(glowGeo, glowMat, CAB_MAX); scene.add(glowMesh);
const WIN_ON = new THREE.Color().setRGB(7, 3.4, 1.1), WIN_OFF = new THREE.Color().setRGB(.02, .025, .035);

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

/* ================= 눈덩이 ================= */
const R = 1;
const ball = new THREE.Mesh(lumpySphere(R, 128, 96, .085), snowMat);
ball.castShadow = ball.receiveShadow = true; scene.add(ball);

/* ================= 월드 배치 ================= */
const CELL = 7, RAD = 15;
const obstacles = [], crystals = [], taken = new Set();
let lastCell = '', worldDirty = true;
const dummy = new THREE.Object3D();
const isCabin = (gx, gz) => hash2(gx*3+101, gz*5-7) < .006 && (gx*gx + gz*gz) > 16;
function nearCabin(gx, gz){ for (let a=-2; a<=2; a++) for (let b=-2; b<=2; b++) if (isCabin(gx+a, gz+b)) return true; return false; }
function setInst(mesh, i, x, y, z, ry, s, rx, rz){
  dummy.position.set(x, y, z); dummy.rotation.set(rx||0, ry, rz||0); dummy.scale.setScalar(s); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
}
function rebuildWorld(px, pz){
  const cx = Math.floor(px/CELL), cz = Math.floor(pz/CELL), id = cx+','+cz;
  if (id === lastCell && !worldDirty) return; lastCell = id; worldDirty = false;
  const tc = [0,0,0]; let rc = 0, sc = 0, cc = 0, kc = 0;
  obstacles.length = 0; crystals.length = 0;
  for (let dz=-RAD; dz<=RAD; dz++) for (let dx=-RAD; dx<=RAD; dx++){
    if (dx*dx + dz*dz > RAD*RAD) continue;
    const gx = cx+dx, gz = cz+dz, r = hash2(gx, gz), key = gx+','+gz;
    const ox = (gx + .15 + .7*hash2(gx+11, gz-7))*CELL, oz = (gz + .15 + .7*hash2(gx-5, gz+19))*CELL;
    if (ox*ox + oz*oz < 170) continue;
    if (isCabin(gx, gz)){
      if (kc >= CAB_MAX) continue;
      const x = (gx+.5)*CELL, z = (gz+.5)*CELL, y = height(x, z) - .1, ry = (hash2(gx, gz+3)-.5)*.8;
      setInst(cabinMesh, kc, x, y, z, ry, 1); setInst(winMesh, kc, x, y, z, ry, 1);
      setInst(glowMesh, kc, x, y + .12, z + 1.5, ry, 1);
      const cs = Math.cos(ry), sn = Math.sin(ry);
      smokeU.uO.value[kc].set(x + 1.6*cs - .9*sn, y + 4.7, z - 1.6*sn - .9*cs, 1);
      obstacles.push({x, z, r:3.3, h:99, kind:'cabin'}); kc++; continue;
    }
    if (nearCabin(gx, gz)) continue;
    const forest = .05 + .45*vnoise(gx*.12+50, gz*.12-20);
    if (r < forest){
      const v = Math.floor(hash2(gx-3, gz+5)*3), s = .7 + hash2(gx+9, gz+2)*.9;
      if (tc[v] >= TREE_MAX) continue;
      setInst(treeMeshes[v], tc[v]++, ox, height(ox, oz) - .3, oz, hash2(gx+1, gz)*6.3, s, (hash2(gx, gz+1)-.5)*.06, (hash2(gx+2, gz)-.5)*.06);
      obstacles.push({x:ox, z:oz, r:.9*s, h:99, kind:'tree'});
    } else if (r < forest + .035){
      if (rc >= ROCK_MAX) continue;
      const s = .6 + hash2(gx+7, gz+7)*1.1;
      setInst(rocks, rc++, ox, height(ox, oz) - .15*s, oz, hash2(gx, gz-9)*6.3, s);
      obstacles.push({x:ox, z:oz, r:.8*s, h:.55*s, kind:'rock'});
    } else if (r > .955 && cc < CR_MAX && !taken.has(key)){
      crystals.push({key, x:ox, z:oz, y:height(ox, oz) + 1.45, i:cc++});
    } else if (r > .942 && r <= .955 && sc < SM_MAX && !taken.has(key)){
      const y = height(ox, oz) - .1;
      setInst(snowmanMesh, sc++, ox, y, oz, (hash2(gx+4, gz)-.5)*1.2, .9 + hash2(gx, gz+8)*.3);
      obstacles.push({x:ox, z:oz, r:.95, h:99, kind:'snowman', key});
    }
  }
  treeMeshes.forEach((m, i) => { m.count = tc[i]; m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); });
  rocks.count = rc; rocks.instanceMatrix.needsUpdate = true; rocks.computeBoundingSphere();
  snowmanMesh.count = sc; snowmanMesh.instanceMatrix.needsUpdate = true; snowmanMesh.computeBoundingSphere();
  for (const m of [cabinMesh, winMesh, glowMesh]){ m.count = kc; m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); }
  for (let i=kc; i<CAB_MAX; i++) smokeU.uO.value[i].w = 0;
  crystalMesh.count = cc; crGlow.geometry.setDrawRange(0, cc);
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
  jump(){ whoosh(.12, .25, 2400); },
  land(v){ tone(80, 0, .25, .25*v, 'sine', 40); whoosh(.18*v, .35, 900); }
};
const muteBtn = $('mute');
function syncMute(){ setText(muteBtn, muted ? '꺼짐' : '소리'); muteBtn.setAttribute('aria-label', muted ? '소리 켜기' : '소리 끄기'); if (master) master.gain.value = muted ? 0 : .85; }
function toggleMute(){ muted = !muted; try { localStorage.setItem(KEY+'.mute', muted ? '1' : '0'); } catch(e) {} initAudio(); syncMute(); }
muteBtn.onclick = () => { toggleMute(); muteBtn.blur(); };
syncMute();

/* ================= 입력 ================= */
const keys = {};
const MAP = {KeyW:'u', ArrowUp:'u', KeyS:'d', ArrowDown:'d', KeyA:'l', ArrowLeft:'l', KeyD:'r', ArrowRight:'r'};
let jumpQ = 0;
addEventListener('keydown', e => {
  if (MAP[e.code]){ keys[MAP[e.code]] = 1; e.preventDefault(); if (!playing && ready && !e.repeat) start(); }
  else if (e.code === 'Space'){ e.preventDefault(); if (!playing && ready) start(); else jumpQ = .15; }
  else if (e.code === 'Escape' || e.code === 'KeyP') togglePause();
  else if (e.code === 'KeyM') toggleMute();
});
addEventListener('keyup', e => { if (MAP[e.code]) keys[MAP[e.code]] = 0; });
addEventListener('blur', () => { for (const k in keys) keys[k] = 0; });
const joy = $('joy'), joyK = joy.firstElementChild, jumpBtn = $('jump');
if (coarse) jumpBtn.style.display = 'block';
jumpBtn.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); jumpQ = .15; });
let touch = null;
renderer.domElement.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse' || !playing) return;
  touch = {id:e.pointerId, x:e.clientX, y:e.clientY, dx:0, dy:0};
  joy.style.display = 'block'; joy.style.left = e.clientX+'px'; joy.style.top = e.clientY+'px'; joyK.style.transform = '';
});
addEventListener('pointermove', e => {
  if (!touch || e.pointerId !== touch.id) return;
  let dx = e.clientX - touch.x, dy = e.clientY - touch.y; const l = Math.hypot(dx, dy), m = 52;
  if (l > m){ dx *= m/l; dy *= m/l; }
  touch.dx = dx/m; touch.dy = dy/m; joyK.style.transform = `translate(${dx}px,${dy}px)`;
});
const endTouch = e => { if (touch && e.pointerId === touch.id){ touch = null; joy.style.display = 'none'; } };
addEventListener('pointerup', endTouch); addEventListener('pointercancel', endTouch);

/* ================= 상태 ================= */
const P = {x:save.x||0, z:save.z||0, y:0, vx:0, vz:0, vy:0, ground:true, air:0};
let run = {score:0, dist:0, since:0, bonus:0};
let playing = false, paused = false, started = false, ready = false, shake = 0, toastT = 0, dayT = save.dayT ?? .08;
const DAY_LEN = 540;
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({run, x:P.x, z:P.z, dayT}));

const mult = () => Math.min(5, 1 + Math.min(2, run.since/250) + run.bonus);
function toast(txt){ const t = $('toast'); t.textContent = txt; t.classList.remove('show'); void t.offsetWidth; t.classList.add('show'); toastT = 1.7; }
function addScore(n){ run.score += n; save.total += n; if (run.score > save.best) save.best = run.score; }

function recLine(){
  setText($('rec'), save.total > 0 ? `누적 ${fmt(save.total)}점 · ${fmt(save.totalDist)} m 굴림 · 최고 ${fmt(save.best)}점 · 눈꽃 ${fmt(save.crystals)} · 눈사람 ${fmt(save.snowmen)}` : '');
  $('reset').hidden = !(save.total > 0);
  setText($('go'), paused ? '계속 굴리기' : save.total > 0 ? '이어서 굴리기' : '굴리기 시작');
}
function start(){
  initAudio();
  playing = true; paused = false; started = true;
  $('veil').classList.add('off'); $('hud').classList.add('on');
  setTimeout(() => $('hint').style.opacity = 0, 10000);
}
function togglePause(){
  if (!started) return;
  paused = !paused; playing = !paused;
  if (paused){ flush(); recLine(); setText($('lead2'), '잠시 멈춤 — 눈은 계속 내리고 있어요.'); $('veil').classList.remove('off'); $('go').focus(); }
  else start();
}
$('go').onclick = () => { $('go').blur(); start(); };
let resetArm = false;
$('reset').onclick = () => {
  if (!resetArm){ resetArm = true; setText($('reset'), '정말 지울까요? 한 번 더 누르면 지워집니다'); setTimeout(() => { resetArm = false; setText($('reset'), '기록 지우기'); }, 4000); return; }
  save = blank(); persist();
  run = {score:0, dist:0, since:0, bonus:0}; Object.assign(P, {x:0, z:0, vx:0, vz:0, vy:0, ground:true}); P.y = groundY(0, 0);
  taken.clear(); worldDirty = true; trailRecenter(0, 0, true);
  resetArm = false; setText($('reset'), '기록 지우기'); recLine(); hud();
};
function flush(){ save.x = P.x; save.z = P.z; save.dayT = dayT; persist(); }
setInterval(() => { if (playing) flush(); }, 3000);
addEventListener('visibilitychange', () => { if (document.hidden){ flush(); if (playing) togglePause(); } });
addEventListener('pagehide', flush);

const el = {sc:$('sc'), dist:$('dist'), mult:$('mult'), tot:$('tot'), totd:$('totd'), clock:$('clock')};
function hud(){
  setText(el.sc, fmt(run.score)); setText(el.dist, fmt(run.dist) + ' m');
  const m = mult(); setText(el.mult, '×' + m.toFixed(1)); el.mult.classList.toggle('hot', m >= 2);
  setText(el.tot, fmt(save.total)); setText(el.totd, fmt(save.totalDist) + ' m 굴림'); setText(el.clock, clockName(dayT));
}

/* ================= 물리 ================= */
const groundY = (x, z) => height(x, z) + R*.95 - .3;
const q = new THREE.Quaternion(), ax = new THREE.Vector3();
const G = 24, ACC = 21, MAX = 18;
let stampAcc = 0;
function step(dt){
  let ix = (keys.r||0) - (keys.l||0), iz = (keys.d||0) - (keys.u||0);
  if (touch){ ix += touch.dx; iz += touch.dy; }
  const il = Math.hypot(ix, iz); if (il > 1){ ix /= il; iz /= il; }
  if (!playing){ ix = iz = 0; }

  if (P.ground){
    const gx = height(P.x+.5, P.z) - height(P.x-.5, P.z), gz = height(P.x, P.z+.5) - height(P.x, P.z-.5);
    P.vx += (ix*ACC - gx*11)*dt; P.vz += (iz*ACC - gz*11)*dt;
    const drag = Math.exp(-dt*(il > .1 ? .85 : 1.7)); P.vx *= drag; P.vz *= drag;
  } else { P.vx += ix*ACC*.35*dt; P.vz += iz*ACC*.35*dt; }
  let sp = Math.hypot(P.vx, P.vz);
  if (sp > MAX){ P.vx *= MAX/sp; P.vz *= MAX/sp; sp = MAX; }
  if (!playing && sp < .02){ P.vx = P.vz = 0; sp = 0; }
  P.x += P.vx*dt; P.z += P.vz*dt;

  // 충돌
  const lift = P.y - groundY(P.x, P.z);
  for (const o of obstacles){
    const dx = P.x - o.x, dz = P.z - o.z, rr = R + o.r;
    if (dx > rr || dx < -rr || dz > rr || dz < -rr) continue;
    const d = Math.hypot(dx, dz);
    if (d >= rr || d === 0 || lift > o.h) continue;
    const nx = dx/d, nz = dz/d, vn = P.vx*nx + P.vz*nz;
    if (o.kind === 'snowman' && sp > 4){
      taken.add(o.key); worldDirty = true;
      const gy = height(o.x, o.z);
      burst(o.x, gy + .9, o.z, 110, 5.5, .75); burst(o.x, gy + 2.6, o.z, 60, 4.5, .55);
      shake = reduce ? 0 : .55; sfx.smash();
      const pts = Math.round(150*mult()); addScore(pts); save.snowmen++;
      toast(`눈사람 와장창 +${fmt(pts)}`); P.vx *= .75; P.vz *= .75;
      o.r = -99; continue;
    }
    P.x = o.x + nx*rr; P.z = o.z + nz*rr;
    if (vn < 0){
      P.vx -= 1.55*vn*nx; P.vz -= 1.55*vn*nz;
      if (-vn > 4.5){
        const gy = height(o.x, o.z);
        burst(P.x - nx*R, P.y + .3, P.z - nz*R, 30, 3, .45);
        if (o.kind === 'tree') burst(o.x, gy + 3 + Math.random()*2, o.z, 50, 2.2, .6);
        shake = reduce ? 0 : Math.min(1, -vn/12); sfx.thud(Math.min(1, -vn/10));
        if (o.kind !== 'rock'){ if (run.since > 30 || run.bonus > 0) toast('쿵! 배율 초기화'); run.since = 0; run.bonus = 0; }
      }
    }
  }
  // 결정
  for (const c of crystals){
    if (c.taken) continue;
    const dx = P.x - c.x, dz = P.z - c.z, dy = P.y - c.y;
    if (dx*dx + dz*dz < (R+.9)**2 && Math.abs(dy) < 2.4){
      c.taken = true; taken.add(c.key); worldDirty = true;
      run.bonus = Math.min(2, run.bonus + .2); addScore(50); save.crystals++;
      burst(c.x, c.y - .4, c.z, 34, 3.2, .22); sfx.crystal(); toast('눈꽃 결정 +50 · 배율 ↑');
    }
  }

  // 수직 이동 (지형 따라 굴러가다 언덕 꼭대기에서 살짝 뜨기도)
  const gy = groundY(P.x, P.z);
  if (jumpQ > 0){ jumpQ -= dt; if (P.ground && playing){ P.vy = 9; P.ground = false; P.air = 0; jumpQ = 0; sfx.jump(); burst(P.x, gy - .4, P.z, 14, 2, .4); } }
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
        stamp(P.x, P.z, 1.6, .7);
        if (P.air > .65 && playing){ const pts = Math.round(P.air*40*mult()); addScore(pts); toast(`붕~ +${fmt(pts)}`); }
      }
      P.air = 0;
    }
  }

  // 굴리기
  const dist = sp*dt;
  if (dist > 0){
    ax.set(P.vz, 0, -P.vx).normalize(); q.setFromAxisAngle(ax, dist/R); ball.quaternion.premultiply(q);
    if (playing){ run.dist += dist; run.since += dist; save.totalDist += dist; addScore(dist*mult()); }
    if (P.ground){
      stampAcc += dist;
      if (stampAcc > .22){ stampAcc = 0; stamp(P.x, P.z, 1.1, .5); }
      if (sp > 7 && Math.random() < sp*dt*.9) burst(P.x - P.vx/sp*.9, gy - .5, P.z - P.vz/sp*.9, 2, 1.4, .32);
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
const LEVELS = [{pr:DPR, sh:2048, bloom:true}, {pr:Math.min(DPR, 1.5), sh:2048, bloom:true}, {pr:Math.min(DPR, 1.1), sh:1024, bloom:true}, {pr:.85, sh:1024, bloom:false}];
let qLevel = coarse ? 1 : 0, ftAvg = 16, qTimer = 0;
function applyQuality(){
  const L = LEVELS[qLevel];
  renderer.setPixelRatio(L.pr); composer.setPixelRatio(L.pr);
  if (sunLight.shadow.mapSize.x !== L.sh){ sunLight.shadow.mapSize.set(L.sh, L.sh); sunLight.shadow.map?.dispose(); sunLight.shadow.map = null; }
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
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), tp = new THREE.Vector3(), tl = new THREE.Vector3();
let time = 0, prev = performance.now(), hudT = 0, fadeT = 0, frame = 0;
function frameLoop(now){
  requestAnimationFrame(frameLoop);
  const raw = now - prev; prev = now;
  const dt = Math.min(.05, raw/1000); time += dt; frame++;
  const sp = step(dt);

  // 시간 흐름
  dayT = (dayT + dt/DAY_LEN) % 1;
  mixKeys(dayT);
  skyU.top.value.copy(ST.top); skyU.hor.value.copy(ST.hor); skyU.sunDir.value.copy(ST.sd); skyU.sunCol.value.copy(ST.sun);
  skyU.sv.value = ST.sv; skyU.night.value = ST.night; skyU.aur.value = ST.aur; skyU.time.value = time;
  scene.fog.color.copy(ST.hor);
  hemi.color.copy(ST.hs); hemi.groundColor.copy(ST.hg); hemi.intensity = ST.hi;
  sunLight.color.copy(ST.sun); sunLight.intensity = ST.si;
  renderer.toneMappingExposure = ST.exp;
  groundU.uGlint.value.copy(GL_WARM).lerp(GL_COOL, ST.night).multiplyScalar(ST.gl);
  winMat.color.copy(WIN_OFF).lerp(WIN_ON, ST.win); glowMat.opacity = ST.win*.55;
  fall.material.uniforms.col.value.setScalar(ST.fl);
  smoke.material.uniforms.col.value.copy(ST.smoke); puff.material.uniforms.col.value.copy(ST.hs).lerp(WHITE, .7);
  for (const m of mtnMats) m.uniforms.lit.value.copy(ST.mtn);

  // 카메라
  if (!started){
    const a = time*.07; tp.set(P.x + Math.sin(a)*13, P.y + 4.2, P.z + Math.cos(a)*13); tl.set(P.x, P.y + 1.4, P.z);
  } else {
    tp.set(P.x, Math.max(P.y + 4.6, height(P.x, P.z + 11) + 2.2), P.z + 11);
    tl.set(P.x + P.vx*.12, P.y + 1.3, P.z - 8 + P.vz*.12);
  }
  camPos.lerp(tp, 1 - Math.exp(-dt*(started ? 3.6 : 1.5)));
  camLook.lerp(tl, 1 - Math.exp(-dt*6));
  camera.position.copy(camPos);
  if (shake > 0){ camera.position.x += (Math.random()-.5)*shake*.6; camera.position.y += (Math.random()-.5)*shake*.6; shake = Math.max(0, shake - dt*2.5); }
  camera.lookAt(camLook);
  const fov = 54 + Math.min(1, sp/MAX)*7;
  if (Math.abs(camera.fov - fov) > .05){ camera.fov += (fov - camera.fov)*Math.min(1, dt*3); camera.updateProjectionMatrix(); }

  sky.position.copy(camera.position);
  mountains.position.set(camera.position.x, 0, camera.position.z);
  const texel = 84/sunLight.shadow.mapSize.x, sx = Math.round(P.x/texel)*texel, sz = Math.round(P.z/texel)*texel;
  sunLight.target.position.set(sx, P.y, sz);
  sunLight.position.set(sx + ST.ld.x*120, P.y + ST.ld.y*120, sz + ST.ld.z*120);

  windU.uTime.value = time; fallU.uTime.value = time; smokeU.uTime.value = time; grade.uniforms.uTime.value = time;
  fallU.uC.value.set(camera.position.x, camera.position.y - 4, camera.position.z - 14);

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

  composer.render(dt);

  // 프레임이 버거우면 품질 한 단계 낮추기
  if (raw < 200){ ftAvg += (raw - ftAvg)*.05; qTimer += dt; }
  if (qTimer > 2.5){ qTimer = 0; if (ftAvg > 24 && qLevel < LEVELS.length-1){ qLevel++; applyQuality(); } }
}

/* ================= 시작 ================= */
function boot(d){
  if (d && d.run){ run = Object.assign(run, d.run); P.x = d.x ?? P.x; P.z = d.z ?? P.z; dayT = d.dayT ?? dayT; }
  P.y = groundY(P.x, P.z);
  trailRecenter(P.x, P.z, true);
  updateTiles(P.x, P.z, true); rebuildWorld(P.x, P.z);
  ball.position.set(P.x, P.y, P.z);
  camPos.set(P.x + 6, P.y + 5, P.z + 12); camLook.set(P.x, P.y + 1, P.z);
  applyQuality();
  ready = true; window.__snowReady = true;
  $('load').remove(); $('go').disabled = false; recLine(); hud();
  requestAnimationFrame(t => { prev = t; frameLoop(t); });
}
if (hot?.ready) hot.ready(boot); else boot(hot?.data ?? {});
