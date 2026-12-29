// 같이 굴리기: 파이어베이스 실시간 데이터베이스로 위치와 점수를 나눈다
// rooms/<방>/p/<자리>  {u 사용자, n 이름, s "x,y,z,vx,vz,r,땅,자리비움,vy,점수"}   끊기면 서버가 지운다
// rooms/<방>/w/<키>    부수거나 주운 것 (값은 쓰러진 방향)
// rooms/<방>/e/<자리>  그 사람에게 보낸 충돌
import { initializeApp } from 'firebase/app';
import { initializeAuth, signInAnonymously, connectAuthEmulator, indexedDBLocalPersistence, browserLocalPersistence, inMemoryPersistence, browserPopupRedirectResolver } from 'firebase/auth';
import { getDatabase, goOffline, goOnline, connectDatabaseEmulator, ref, child, get, set, push, remove, onValue, onChildAdded, onChildChanged, onChildRemoved, onDisconnect } from 'firebase/database';
import { CONFIG } from './firebase-config.js';

const EMU = location.hostname === 'localhost' && /[?&]emu\b/.test(location.search);   // 내 컴퓨터에서 시험할 때
const cfg = EMU ? {apiKey:'demo', projectId:'demo-snow', databaseURL:'http://localhost:9000/?ns=demo-snow-default-rtdb'} : CONFIG;
export const READY = !!cfg;
const CAP = 8, TICK = 100, STATE_N = 10, PLAZAS = 12;
export const CODE_RE = /^[A-HJKMNP-Z2-9]{5}$/;
export function newCode(){
  const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', b = new Uint32Array(5); crypto.getRandomValues(b);
  let s = ''; for (let i=0; i<5; i++) s += A[b[i] % A.length]; return s;
}
export const cleanName = s => String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g, '').trim().slice(0, 10) || '눈덩이';
export const EXTRAP = 1;   // 위치를 예측하는 최대 시간(초)
const parse = s => { const a = typeof s === 'string' && s.length < 120 ? s.split(',').map(Number) : []; return a.length === STATE_N && a.every(v => isFinite(v) && Math.abs(v) < 1e8) ? a : null; };

let app, auth, db;
function init(){
  if (app) return;
  app = initializeApp(cfg);
  auth = initializeAuth(app, {persistence: EMU ? inMemoryPersistence : [indexedDBLocalPersistence, browserLocalPersistence], popupRedirectResolver: browserPopupRedirectResolver});
  db = getDatabase(app);
  if (EMU){ connectAuthEmulator(auth, 'http://localhost:9099', {disableWarnings:true}); connectDatabaseEmulator(db, 'localhost', 9000); }
}

export function firebase(){ init(); return {auth, db}; }

// h: { status(s), roster(list), state(slot, arr), joined(near), bump(from, vx, vz), take(key, angle, live), mine(), near() 가장 가까운 사람까지 거리 }
export function createNet(h){
  const net = {on:false, slot:-1, code:'', name:'', plaza:false};
  const people = new Map(); let subs = [], sent = null, sentT = 0, sleepT = 0, timer = 0, offset = 0, uid = '', live = false, last = '', room = null, gen = 0, solo = null, retryT = 0;
  const at = (...p) => child(room, p.join('/'));
  net.now = () => Date.now() + offset;
  const roster = () => {
    h.roster(Array.from(people, ([k, v]) => [k, v.n]).sort((a, b) => a[0]-b[0]));
    // 혼자 남으면, 나갈 때 부순 자국까지 서버가 치우게 한다
    const alone = people.size === 1; if (alone === solo || !live) return; solo = alone;
    for (const k of ['w', 'e']){ const d = onDisconnect(at(k)); (alone ? d.remove() : d.cancel()).catch(() => {}); }
  };
  function put(k, v){
    if (!v || typeof v !== 'object') return;
    const was = people.get(k), n = cleanName(v.n), s = v.s; people.set(k, {n, s, u:v.u});
    if (!was || was.n !== n) roster();
    if (k !== net.slot && s && (!was || was.s !== s)){ const a = parse(s); if (a) h.state(k, a); }
  }
  function unlisten(){ subs.forEach(f => f()); subs = []; }

  // 빈 자리를 잡는다. 규칙이 남의 자리에 쓰는 것을 막아 주므로 먼저 쓴 사람이 임자다
  async function claim(prefer){
    const now = (await get(at('p'))).val() || {}, empty = !Object.keys(now).some(k => now[k] && now[k].u !== uid);
    const order = [prefer, 0, 1, 2, 3, 4, 5, 6, 7].filter((k, i, a) => k >= 0 && a.indexOf(k) === i);
    for (const k of order){
      if (now[k] && !(now[k].u === uid && k === prefer)) continue;
      try { await set(at('p', k), {u:uid, n:net.name, s:h.mine().join(',')}); } catch(e) { continue; }
      await onDisconnect(at('p', k)).remove();
      return {k, empty, now};
    }
    return null;
  }
  async function attempt(g){
    clearTimeout(retryT); live = false; h.status('connecting');
    try {
      init(); await auth.authStateReady(); if (!auth.currentUser) await signInAnonymously(auth); uid = auth.currentUser.uid;
      const first = net.slot < 0; let got = null;
      for (let i=1; i<=(net.plaza && first ? PLAZAS : 1) && !got; i++){
        if (net.plaza && first) net.code = 'plaza' + i;
        room = ref(db, 'rooms/' + net.code); got = await claim(net.slot); if (g !== gen) return;
      }
      if (!got){ net.on = false; gen++; h.status('full'); return; }
      if (got.empty && first) await Promise.all([remove(at('w')), remove(at('e'))]).catch(() => {});
      await remove(at('e', got.k)).catch(() => {}); if (g !== gen) return;
      net.slot = got.k; people.clear(); solo = null; last = ''; sent = null;
      const near = Object.keys(got.now).filter(k => +k !== got.k).map(k => parse(got.now[k] && got.now[k].s)).filter(Boolean)[0];
      if (first) h.joined(near ? [near[0], near[2]] : null);
      unlisten(); listen(g); live = true; roster(); h.status('on');
    } catch(e) { if (g === gen && net.on){ h.status('offline'); retryT = setTimeout(() => attempt(g), 4000); } }
  }
  function listen(g){
    let loaded = false; const id = s => +s.key;
    subs.push(
      onChildAdded(at('p'), s => put(id(s), s.val())), onChildChanged(at('p'), s => put(id(s), s.val())),
      onChildRemoved(at('p'), s => { people.delete(id(s)); if (id(s) !== net.slot) roster(); }),
      onChildAdded(at('w'), s => h.take(s.key, +s.val() || 0, loaded)), onValue(at('w'), () => { loaded = true; }, {onlyOnce:true}),
      onChildAdded(at('e', net.slot), s => { const v = s.val(); remove(s.ref).catch(() => {}); if (!v) return; if (v.p) h.loot(v.f|0, +v.p || 0); else h.bump(v.f|0, +v.x || 0, +v.z || 0); }),
      onValue(ref(db, '.info/serverTimeOffset'), s => { offset = s.val() || 0; }),
      onValue(ref(db, '.info/connected'), s => {
        if (g !== gen || !net.on) return;
        if (s.val() === false && live){ live = false; h.status('connecting'); }
        else if (s.val() === true && net.slot >= 0 && !live && loaded) attempt(g);   // 끊겼다 돌아오면 자리를 다시 잡는다
      })
    );
  }
  function tick(){
    if (!net.on || !live) return;
    // 받는 쪽은 마지막 속도로 위치를 앞질러 그린다. 그 예측이 어긋날 때만 보내 전송량을 아낀다
    const a = h.mine(), t = performance.now(), el = (t - sentT)/1000, near = h.near(), s = a.join(',');
    if (s === last) return;
    if (sent){
      const e = Math.min(EXTRAP, el), off = Math.hypot(sent[0] + sent[3]*e - a[0], sent[2] + sent[4]*e - a[2]);
      const lim = near < 14 ? .12 : near < 70 ? .35 : near < 160 ? 1.5 : 8, flag = near < 160 && (sent[6] !== a[6] || sent[7] !== a[7] || Math.abs(sent[5]-a[5]) > .04);
      if (off < lim && !flag && el < (near < 160 ? 1 : 3)) return;
    }
    last = s; sent = a; sentT = t;
    set(at('p', net.slot, 's'), s).catch(() => {});
  }

  // 다른 탭을 3분 넘게 보고 있으면 연결을 쉬고, 돌아오면 다시 잇는다
  document.addEventListener('visibilitychange', () => {
    clearTimeout(sleepT); if (!net.on || !db) return;
    if (document.hidden) sleepT = setTimeout(() => goOffline(db), net.napMs); else goOnline(db);
  });
  net.napMs = 180000;

  net.enter = (code, name) => { net.plaza = !code; net.code = code || ''; net.name = cleanName(name); net.slot = -1; net.on = true; clearInterval(timer); timer = setInterval(tick, TICK); attempt(++gen); };
  net.leave = async () => {
    const was = live; net.on = live = false; gen++; clearInterval(timer); clearTimeout(retryT); unlisten(); if (!was) return;
    if (people.size === 1) await Promise.all([remove(at('w')), remove(at('e'))]).catch(() => {});
    await remove(at('p', net.slot)).catch(() => {});
  };
  // 충돌을 알리기 전에 지금 속도를 먼저 보낸다. 받는 쪽이 누가 들이받았는지 판정할 수 있게
  net.sync = () => { if (!live) return; const a = h.mine(); last = a.join(','); sent = a; sentT = performance.now(); set(at('p', net.slot, 's'), last).catch(() => {}); };
  net.take = (key, ang) => { if (live) set(at('w', key), Math.round(ang*100)/100).catch(() => {}); };
  net.bump = (to, vx, vz) => { if (live) push(at('e', to), {f:net.slot, x:Math.round(vx*100)/100, z:Math.round(vz*100)/100}).catch(() => {}); };
  // 뺏은 점수 알림. p>0이면 받는 사람이 잃고, p<0이면 얻는다. 규칙이 거절하면 reject
  net.loot = (to, p) => live ? push(at('e', to), {f:net.slot, x:0, z:0, p}) : Promise.reject();
  return net;
}
