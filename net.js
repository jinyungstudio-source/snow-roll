// 같이 굴리기: 파이어베이스 실시간 데이터베이스로 위치와 점수를 나눈다
// rooms/<방>/p/<자리>  {u 사용자, n 이름, s "x,y,z,vx,vz,r,땅,자리비움(2는 보호 중),vy,점수,시각,ax,az"}   끊기면 서버가 지운다
// rooms/<방>/w/<키>    부수거나 주운 것 (값은 쓰러진 방향)
// rooms/<방>/e/<자리>  그 사람에게 보낸 충돌 {f 보낸 자리, m 내용(bump.js)}
// rooms/<방>/m/<자리>  그 사람이 방금 한 말 {u 사용자, m 글, t 시각}   자리마다 하나뿐이고 10초 뒤에 지운다
// rooms/<방>/c/<자리>  서버와 시계를 맞추려고 쓰는 칸
import { initializeApp, _addOrOverwriteComponent } from 'firebase/app';
import { Component } from '@firebase/component';
import { initializeAuth, signInAnonymously, connectAuthEmulator, browserLocalPersistence, browserPopupRedirectResolver } from 'firebase/auth';
import { getDatabase, goOffline, goOnline, connectDatabaseEmulator, ref, child, get, set, push, remove, onValue, onChildAdded, onChildChanged, onChildRemoved, onDisconnect, serverTimestamp } from 'firebase/database';
import { EMU, cfg, cleanName } from './shared.js';
import { predict } from './motion.js';

const CAP = 8, TICK = 25, STATE_N = 13, DAYMS = 1e7, PLAZAS = 12, PLAZA_RE = /^plaza\d+$/;
const parse = s => { const a = typeof s === 'string' && s.length < 120 ? s.split(',').map(Number) : []; return a.length === STATE_N && a.every(v => isFinite(v) && Math.abs(v) < 1e8) ? a : null; };

let app, auth, db;
function init(){
  if (app) return;
  app = initializeApp(cfg);
  // IndexedDB는 쓰지 않는다. 뜨자마자 떠난 페이지가 뒤로 가기 캐시에 남으면 저장소를 잠가 로그인이 멈춘다.
  // 그래서 로그인은 localStorage에 두고, IndexedDB를 쓰는 SDK 사용 통계(heartbeat)는 끈다
  _addOrOverwriteComponent(app, new Component('heartbeat', () => ({triggerHeartbeat: async () => {}, getHeartbeatsHeader: async () => ''}), 'PRIVATE'));
  auth = initializeAuth(app, {persistence: browserLocalPersistence, popupRedirectResolver: browserPopupRedirectResolver});
  db = getDatabase(app);
  if (EMU){ connectAuthEmulator(auth, 'http://localhost:9099', {disableWarnings:true}); connectDatabaseEmulator(db, 'localhost', 9000); }
  // 다른 탭을 3분 넘게 보고 있으면 연결을 쉬고, 돌아오면 다시 잇는다
  let t = 0;
  document.addEventListener('visibilitychange', () => { clearTimeout(t); if (!db._instanceStarted) return; if (document.hidden) t = setTimeout(() => goOffline(db), nap.ms); else goOnline(db); });
}
export const nap = {ms:180000};

export function firebase(){ init(); return {auth, db}; }

// h: { status(s), roster(list), state(slot, arr), joined(near), hit(from, 내용), say(자리, 사용자, 글), take(key, angle, live), mine(), near() 가장 가까운 사람까지 거리 }
export function createNet(h){
  const net = {on:false, slot:-1, code:'', name:'', plaza:false, nap};
  const people = new Map(); let subs = [], sent = null, sentS = null, sentT = 0, timer = 0, offset = 0, uid = '', live = false, last = '', room = null, gen = 0, solo = null, retryT = 0, tryN = 0, held = {code:'', k:-1}, want = '', wipeT = 0, beat = 0, stamp = 0, pings = [], pingT = 0;
  const at = (...p) => child(room, p.join('/'));
  // 서버 시각. 두 사람의 시계가 맞아야 같은 순간을 견줄 수 있어서 직접 왕복 시간을 재서 맞춘다
  net.now = () => performance.now() + offset;
  async function ping(){
    const r = at('c', net.slot), t0 = performance.now(); await set(r, serverTimestamp()); const t1 = performance.now();
    if (!stamp) return; pings.push({d:t1 - t0, o:stamp - (t0 + t1)/2}); if (pings.length > 8) pings.shift();
    offset = pings.reduce((a, b) => b.d < a.d ? b : a).o;
  }
  const roster = () => {
    h.roster(Array.from(people, ([k, v]) => [k, v.n, v.u]).sort((a, b) => a[0]-b[0]));
    // 혼자 남으면, 나갈 때 부순 자국까지 서버가 치우게 한다
    const alone = people.size === 1; if (alone === solo || !live) return; solo = alone;
    for (const k of ['w', 'e']){ const d = onDisconnect(at(k)); (alone ? d.remove() : d.cancel()).catch(() => {}); }
  };
  function put(k, v){
    if (!v || typeof v !== 'object') return;
    const was = people.get(k), n = cleanName(v.n), s = v.s; people.set(k, {n, s, u:v.u});
    if (!was || was.n !== n) roster();
    if (k !== net.slot && s && (!was || was.s !== s)){ const a = parse(s); if (a){ const t = net.now(), m = ((t - a[10]) % DAYMS + DAYMS) % DAYMS; a[10] = t - (m > DAYMS/2 ? m - DAYMS : m); h.state(k, a); } }
  }
  function unlisten(){ subs.forEach(f => f()); subs = []; }

  // 자리를 잡는 도중 끊기면 SDK가 답을 영영 주지 않는 요청이 있다. 끊긴 걸 알아채 바로 다시 시도하게 한다
  const unlessCut = p => new Promise((res, rej) => {
    let was = false, off = null; const end = (f, v) => { clearTimeout(t); setTimeout(() => off(), 0); f(v); };
    const t = setTimeout(() => end(rej, new Error('slow')), 15000);
    off = onValue(ref(db, '.info/connected'), s => { if (s.val()) was = true; else if (was) end(rej, new Error('cut')); });
    p.then(v => end(res, v), e => end(rej, e));
  });
  // 빈 자리를 잡는다. 규칙이 남의 자리에 쓰는 것을 막아 주므로 먼저 쓴 사람이 임자다
  async function claim(prefer, my){
    if (prefer < 0 && held.code === net.code) prefer = held.k;      // 아까 잡다 만 자리가 있으면 그 자리부터
    const now = (await get(at('p'))).val() || {}, empty = !Object.keys(now).some(k => now[k] && now[k].u !== uid);
    const order = [prefer, 0, 1, 2, 3, 4, 5, 6, 7].filter((k, i, a) => k >= 0 && a.indexOf(k) === i);
    for (const k of order){
      if (now[k] && !(now[k].u === uid && k === prefer)) continue;
      if (my !== tryN) return null;
      held = {code:net.code, k}; try { await set(at('p', k), {u:uid, n:net.name, s:h.mine().join(',')}); } catch(e) { continue; }
      await onDisconnect(at('p', k)).remove(); await onDisconnect(at('c', k)).remove(); await onDisconnect(at('m', k)).remove().catch(() => {});
      return {k, empty, now};
    }
    return null;
  }
  async function attempt(g){
    const my = ++tryN; clearTimeout(retryT); live = false; h.status('connecting');
    try {
      init(); await auth.authStateReady(); if (!auth.currentUser) await signInAnonymously(auth); uid = auth.currentUser.uid;
      const first = net.slot < 0; let got = null;
      const list = net.plaza && first ? Array.from({length:PLAZAS}, (_, i) => 'plaza' + (i+1)) : [net.code];
      if (want) list.unshift(want);   // 친구가 있는 눈밭부터
      for (const c of list){ if (got) break; net.code = c;
        room = ref(db, 'rooms/' + net.code); got = await unlessCut(claim(net.slot, my)); if (g !== gen || my !== tryN) return;
      }
      if (!got){ net.on = false; gen++; h.status('full'); return; }
      want = ''; if (got.empty && first) await Promise.all([remove(at('w')), remove(at('e'))]).catch(() => {});
      await Promise.all(['e', 'm'].map(p => remove(at(p, got.k)).catch(() => {}))); if (g !== gen) return;
      net.slot = got.k; people.clear(); solo = null; last = ''; sent = sentS = null;
      const near = Object.keys(got.now).filter(k => +k !== got.k).map(k => parse(got.now[k] && got.now[k].s)).filter(Boolean)[0];
      if (first) h.joined(near ? [near[0], near[2]] : null);
      unlisten(); pings = []; stamp = 0; live = true; listen(g); roster();
      for (let i=0; i<4; i++) await ping().catch(() => {});
      if (g !== gen || my !== tryN || !live) return;      // 시계를 맞추는 사이 끊겼으면 새 접속이 이어받는다
      if (!people.has(net.slot)) return attempt(g);       // 자리를 잡자마자 끊겨 서버가 내 자리를 치운 경우
      clearInterval(pingT); pingT = setInterval(() => { if (live && !document.hidden) ping().catch(() => {}); }, 20000);
      h.status('on');
    } catch(e) { if (g === gen && my === tryN && net.on){ h.status('offline'); retryT = setTimeout(() => attempt(g), 4000); } }
  }
  function listen(g){
    let loaded = false, heard = false; const id = s => +s.key, said = s => { const v = s.val(), p = people.get(id(s)); if (heard && id(s) !== net.slot && v && p && p.u === v.u) h.say(id(s), v.u, String(v.m)); };
    subs.push(
      onChildAdded(at('p'), s => put(id(s), s.val())), onChildChanged(at('p'), s => put(id(s), s.val())),
      onChildRemoved(at('p'), s => { people.delete(id(s)); if (id(s) === net.slot) return; roster();
        if (Math.min(...people.keys()) === net.slot) remove(at('m', id(s))).catch(() => {}); }),
      onChildAdded(at('w'), s => h.take(s.key, +s.val() || 0, loaded)), onValue(at('w'), () => { loaded = true; }, {onlyOnce:true}),
      onChildAdded(at('e', net.slot), s => { const v = s.val(); remove(s.ref).catch(() => {}); if (v && v.m) h.hit(v.f|0, v.m); }),
      onChildAdded(at('m'), said), onChildChanged(at('m'), said), onValue(at('m'), () => { heard = true; }, {onlyOnce:true}),      // 들어오기 전에 한 말은 보이지 않는다
      onValue(at('c', net.slot), s => { stamp = +s.val() || 0; }),
      onValue(ref(db, '.info/serverTimeOffset'), s => { if (!pings.length) offset = Date.now() - performance.now() + (s.val() || 0); }),
      onValue(ref(db, '.info/connected'), s => {
        if (g !== gen || !net.on) return;
        if (s.val() === false && live){ live = false; h.status('connecting'); }
        else if (s.val() === true && net.slot >= 0 && !live) attempt(g);   // 끊겼다 돌아오면 자리를 다시 잡는다
      })
    );
  }
  function tick(){
    if (!net.on || !live) return;
    // 받는 쪽은 마지막 속도로 위치를 앞질러 그린다. 그 예측이 어긋날 때만 보내 전송량을 아낀다
    // 가까우면 방향을 꺾자마자(1초에 스무 번까지), 멀면 열 번까지
    const near = h.near(); if (++beat % 4 && near > 40 || performance.now() - sentT < 45) return;
    const a = h.mine(), t = performance.now(), el = (t - sentT)/1000, still = body(a);
    if (still === last) return;
    if (sent){
      const g = predict(sentS, a.t), off = Math.hypot(g.x - a[0], g.z - a[2]);
      const lim = near < 40 ? .05 : near < 80 ? .3 : near < 160 ? 1.5 : 8, flag = near < 160 && (sent[6] !== a[6] || sent[7] !== a[7] || Math.abs(sent[5]-a[5]) > .04);
      if (off < lim && !flag && el < (near < 160 ? 1 : 3)) return;
    }
    post(a);
  }
  // 받는 쪽과 똑같이 예측할 수 있게 보낸 것을 기억해 둔다
  const body = a => a.slice(0, 10).join(',');      // 시각은 빼고 달라진 게 있는지 본다
  function post(a){
    const s = a.join(','); last = body(a); sent = a; sentT = performance.now();
    sentS = {t:a.t, x:a[0], y:a[1], z:a[2], vx:a[3], vy:a[8], vz:a[4], ax:a[11], az:a[12], r:a[5], air:a[6] ? 0 : 1};
    set(at('p', net.slot, 's'), s).catch(() => {});
  }

  net.enter = (code, name) => { want = PLAZA_RE.test(code) ? code : ''; net.plaza = !code || !!want; net.code = net.plaza ? '' : code; net.name = cleanName(name); net.slot = -1; held = {code:'', k:-1}; net.on = true; clearInterval(timer); timer = setInterval(tick, TICK); attempt(++gen); };
  net.leave = async () => {
    const was = live; clearTimeout(wipeT); net.on = live = false; gen++; clearInterval(timer); clearInterval(pingT); clearTimeout(retryT); unlisten(); if (!was) return;
    if (people.size === 1) await Promise.all([remove(at('w')), remove(at('e'))]).catch(() => {});
    await Promise.all([remove(at('c', net.slot)), remove(at('p', net.slot)), remove(at('m', net.slot))]).catch(() => {});
  };
  // 튕긴 바로 그 순간의 움직임을 기다리지 않고 보낸다
  net.sync = () => { if (live) post(h.mine()); };
  net.take = (key, ang) => { if (live) set(at('w', key), Math.round(ang*100)/100).catch(() => {}); };
  net.say = text => {
    if (!live) return Promise.reject(new Error('off')); const r = at('m', net.slot); clearTimeout(wipeT);
    return set(r, {u:uid, m:text, t:serverTimestamp()}).then(() => { clearTimeout(wipeT); wipeT = setTimeout(() => { if (live) remove(r).catch(() => {}); }, 10000); });
  };
  net.hit = (to, m) => live ? push(at('e', to), {f:net.slot, m}) : Promise.reject(new Error('off'));
  return net;
}
