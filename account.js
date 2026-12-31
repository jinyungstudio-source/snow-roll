// 계정(구글 또는 아이디): 기록 저장, 이름, 주간 메달, 친구, 접속 표시, 신고, 의견. 자료 모양은 README의 "자료" 참고
import { GoogleAuthProvider, signInWithPopup, signInAnonymously, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, deleteUser } from 'firebase/auth';
import { ref, get, set, update, query, orderByKey, startAt, endAt, limitToFirst, runTransaction, onValue, onDisconnect, serverTimestamp } from 'firebase/database';
import { firebase } from './net.js';
import { parseRecord, newer, pickRecord } from './record.js';
import { weekId, podium } from './week.js';
import { nameKey, topOf } from './shared.js';

// 아이디 로그인은 파이어베이스의 이메일 로그인을 쓴다. 진짜 메일 주소가 아니라 아이디에 우리 도메인을 붙인 것이다
const MAIL = '@id.snow-roll.firebaseapp.com';

const EVERY = 60000;   // 굴리는 동안 계정에 올리는 간격. 멈추거나 나갈 때는 바로 올린다

// h: { read() 지금 기록, adopt(from, record) 고른 기록 적용, now() 서버 시각, offset(ms), changed(me) 로그인·이름·요청이 바뀜, failed() }
export function createAccount(h){
  const {auth, db} = firebase(), R = p => ref(db, p), val = p => get(R(p)).then(s => s.val());
  const me = {uid:'', id:'', name:'', ready:false, admin:false, friends:{}, asks:{}};
  let sent = '', sentAt = 0, retry = 0, subs = [], room = null;
  const week = () => 'w' + weekId(h.now());

  /* ---- 기록 ---- */
  async function pull(id){
    clearTimeout(retry);
    try {
      const [s, p, a] = await Promise.all([val('saves/' + id), val('profiles/' + id), val('admins/' + id)]);
      if (me.uid !== id) return;
      const k = pickRecord(h.read(), parseRecord(s), id); h.adopt(k.from, k.record);
      me.name = p && p.n || ''; me.admin = a === true; me.ready = true;   // 계정 기록을 읽기 전에는 쓰지 않는다
      watch(id); h.changed(me);
      save(true).then(() => settle(id)).catch(() => {});
    } catch(e) { if (me.uid === id){ h.failed(); retry = setTimeout(() => pull(id), 5000); } }
  }
  async function save(now){
    if (!me.ready || !now && Date.now() - sentAt < EVERY) return;
    const s = JSON.stringify(h.read()); if (s === sent) return;
    sent = s; sentAt = Date.now(); const id = me.uid, mine = JSON.parse(s);
    try {
      // 다른 기기가 더 새 기록을 올려 두었으면 덮어쓰지 않는다
      const r = await runTransaction(R('saves/' + id), cur => { const c = parseRecord(cur); return c && newer(c, mine) ? undefined : s; }, {applyLocally:false});
      if (!r.committed || me.uid !== id) return;
      const jobs = [update(R('profiles/' + id), {c:Math.floor(mine.total), b:Math.floor(mine.best), t:serverTimestamp()})];
      if (me.name && mine.week && 'w' + mine.week.w === week() && mine.week.s >= 1) jobs.push(set(R('weekly/' + week() + '/' + id), {n:me.name, s:Math.floor(mine.week.s), t:serverTimestamp()}));
      await Promise.all(jobs);
    } catch(e) { sent = ''; }
  }

  /* ---- 메달: 끝난 주를 처음 본 사람이 금·은·동을 정한다. 틀리게 정하면 규칙이 막고, 더 높은 점수가 있으면 다음 사람이 바로잡는다 ---- */
  async function settle(id){
    let done = []; try { done = JSON.parse(localStorage.getItem('snowroll.settled') || '[]'); } catch(e) {}
    const cur = weekId(h.now());
    for (let w = cur - 1; w >= cur - 4; w--){
      if (done.indexOf(w) >= 0) continue;
      const [rows, was] = await Promise.all([topOf(w, 3), val('awards/w' + w)]), next = podium(rows), u = {};
      if (me.uid !== id) return;
      const sum = o => ['a', 'b', 'c'].reduce((n, k) => n + (o && o[k] ? o[k].s : 0), 0);
      if (rows.length && sum(next) > sum(was)){
        u['awards/w' + w] = next;
        if (was) ['a', 'b', 'c'].forEach(k => { if (was[k]) u['medals/' + was[k].u + '/w' + w] = null; });
        rows.slice(0, 3).forEach((r, i) => { u['medals/' + r.uid + '/w' + w] = i + 1; });
        await update(R('/'), u).catch(() => {});
      }
      done.push(w);
    }
    try { localStorage.setItem('snowroll.settled', JSON.stringify(done.filter(w => w >= cur - 4))); } catch(e) {}
    h.changed(me);
  }

  /* ---- 접속 표시와 친구 요청 ---- */
  const here = () => { const v = {o:true, t:serverTimestamp()}; if (room) v.r = room; return v; };
  function watch(id){
    unwatch(); const p = R('presence/' + id);
    subs = [
      onValue(R('.info/connected'), s => { if (s.val() === true) onDisconnect(p).set({o:false, t:serverTimestamp()}).then(() => { if (me.uid === id) return set(p, here()); }).catch(() => {}); }),
      onValue(R('.info/serverTimeOffset'), s => h.offset(s.val() || 0)),
      onValue(R('friends/' + id), s => { me.friends = s.val() || {}; h.changed(me); }, () => {}),
      onValue(R('asks/' + id), s => { me.asks = s.val() || {}; h.changed(me); }, () => {})
    ];
  }
  function unwatch(){ subs.forEach(f => f()); subs = []; }
  onAuthStateChanged(auth, user => {
    const id = user && !user.isAnonymous ? user.uid : ''; if (id && id === me.uid) return;
    unwatch(); clearTimeout(retry); Object.assign(me, {uid:id, id:id && user.email && user.email.endsWith(MAIL) ? user.email.slice(0, -MAIL.length) : '', name:'', ready:false, admin:false, friends:{}, asks:{}}); sent = ''; sentAt = 0;
    h.changed(me); if (id) pull(id);
  });

  /* ---- 이름 ---- */
  // 결과: 'ok' | 'taken' | 'blocked'
  async function rename(n){
    const k = nameKey(n), old = me.name && nameKey(me.name), id = me.uid, owner = await val('names/' + k);
    if (owner && owner !== id) return 'taken';
    if (await val('blocked/' + k)) return 'blocked';
    const u = {}; u['names/' + k] = id; u['profiles/' + id + '/n'] = n; if (old && old !== k) u['names/' + old] = null;
    try { await update(R('/'), u); } catch(e) { if (/permission/i.test(String(e && (e.code || e.message)))) return 'taken'; throw e; }
    me.name = n; sent = ''; h.changed(me); await save(true); return 'ok';
  }
  async function search(text){
    const k = nameKey(text), s = await get(query(R('names'), orderByKey(), startAt(k), endAt(k + '\uf8ff'), limitToFirst(10))), ids = [];
    s.forEach(c => { if (c.val() !== me.uid) ids.push(c.val()); });
    return (await Promise.all(ids.map(uid => val('profiles/' + uid + '/n').then(n => ({uid, n}))))).filter(r => r.n);
  }

  /* ---- 사람 ---- */
  // 'me' | 'friend' 서로 추가함 | 'sent' 내가 요청함 | 'asked' 나에게 요청함 | 'none'
  async function person(uid){
    const mine = uid === me.uid, sentTo = !!me.friends[uid];
    const [p, w, m, back] = await Promise.all([val('profiles/' + uid), val('weekly/' + week() + '/' + uid + '/s'), val('medals/' + uid), sentTo ? val('friends/' + uid + '/' + me.uid) : null]);
    const seen = back ? await val('presence/' + uid) : null, medals = [0, 0, 0];
    Object.keys(m || {}).forEach(k => { medals[m[k] - 1]++; });
    return {uid, exists:!!p, n:p && p.n || '', total:p && p.c || 0, best:p && p.b || 0, week:w || 0, medals, rel: mine ? 'me' : back ? 'friend' : sentTo ? 'sent' : me.asks[uid] ? 'asked' : 'none',
      on:!!(seen && seen.o), at:seen && seen.t || 0, room:seen && seen.o && seen.r || ''};
  }
  const T = serverTimestamp;
  function befriend(uid){
    const u = {}; u[`friends/${me.uid}/${uid}`] = T(); if (me.asks[uid]) u[`asks/${me.uid}/${uid}`] = null; else u[`asks/${uid}/${me.uid}`] = T();
    return update(R('/'), u);
  }
  const decline = uid => set(R(`asks/${me.uid}/${uid}`), null);
  function unfriend(uid){
    const u = {}; u[`friends/${me.uid}/${uid}`] = u[`friends/${uid}/${me.uid}`] = u[`asks/${uid}/${me.uid}`] = null; return update(R('/'), u);
  }

  /* ---- 신고 ---- */
  // 같은 사람을 하루에 여러 번 신고하면 규칙이 막는다. 이미 접수된 것이므로 성공으로 본다
  const report = (uid, n, r, m) => set(R(`reports/${uid}/${auth.currentUser.uid}`), Object.assign({n, r, t:T()}, m ? {m} : null)).catch(e => { if (!/permission/i.test(String(e && (e.code || e.message)))) throw e; });
  async function reports(){
    const v = await val('reports') || {};
    return Object.keys(v).map(uid => { const l = Object.keys(v[uid]).map(k => v[uid][k]).sort((a, b) => b.t - a.t); return {uid, n:l[0].n, count:l.length, reasons:l.map(x => x.r).filter((x, i, a) => a.indexOf(x) === i), said:l.map(x => x.m).filter((x, i, a) => x && a.indexOf(x) === i).slice(0, 5), t:l[0].t}; }).sort((a, b) => b.count - a.count || b.t - a.t);
  }
  // 이름을 지우고 다시 못 쓰게 한다. 이미 다른 이름으로 바꿨으면 신고된 이름만 막는다
  async function removeName(uid, n){
    const k = nameKey(n), now = weekId(h.now()), u = {}; u['blocked/' + k] = true; u['reports/' + uid] = null;
    const cur = await val('profiles/' + uid + '/n');
    if (cur && nameKey(cur) === k){
      u['names/' + k] = null; u['profiles/' + uid + '/n'] = null;
      for (const w of [now, now-1]) if (await val(`weekly/w${w}/${uid}/n`)) u[`weekly/w${w}/${uid}/n`] = null;
    }
    return update(R('/'), u);
  }
  // 채팅만 막는다. 되돌리려면 콘솔에서 muted/<uid>를 지운다
  const mute = uid => update(R('/'), {['muted/' + uid]:true, ['reports/' + uid]:null});
  const dismiss = uid => set(R('reports/' + uid), null);

  /* ---- 의견 ---- */
  // 한 사람이 하루 다섯 번까지. 칸 다섯 개를 돌려 쓰고, 하루가 지난 칸만 규칙이 받아 준다. 결과: 'ok' | 'full'
  async function feedback(v){
    await auth.authStateReady(); if (!auth.currentUser) await signInAnonymously(auth);
    const id = auth.currentUser.uid, was = await val('feedback/' + id) || {}, k = [0, 1, 2, 3, 4].find(i => !was[i] || h.now() - was[i].t > 86500e3);
    if (k === undefined) return 'full';
    const o = {k:v.kind, m:v.text, v:v.version, t:T()}; if (v.contact) o.c = v.contact; if (v.agent) o.a = v.agent.slice(0, 200); if (me.name) o.n = me.name;
    await set(R(`feedback/${id}/${k}`), o); return 'ok';
  }
  async function letters(){
    const v = await val('feedback') || {}, l = [];
    Object.keys(v).forEach(uid => Object.keys(v[uid]).forEach(k => { if (v[uid][k]) l.push(Object.assign({uid, slot:k}, v[uid][k])); }));
    return l.sort((a, b) => b.t - a.t);
  }
  const discard = (uid, slot) => set(R(`feedback/${uid}/${slot}`), null);

  /* ---- 나가기 ---- */
  async function away(){ unwatch(); const p = R('presence/' + me.uid); await onDisconnect(p).cancel().catch(() => {}); await set(p, {o:false, t:T()}).catch(() => {}); }
  const within = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);
  async function out(){ await within(save(true).then(away), 2000); await signOut(auth); }
  async function erase(){
    const id = me.uid, u = {}, user = auth.currentUser; unwatch(); me.ready = false;
    await onDisconnect(R('presence/' + id)).cancel().catch(() => {});
    ['saves/', 'profiles/', 'medals/', 'presence/', 'friends/', 'asks/'].forEach(k => { u[k + id] = null; });
    u['weekly/' + week() + '/' + id] = null; if (me.name) u['names/' + nameKey(me.name)] = null;
    Object.keys(me.friends).forEach(f => { u[`friends/${f}/${id}`] = u[`asks/${f}/${id}`] = null; });
    await update(R('/'), u);
    await deleteUser(user).catch(() => signOut(auth));   // 로그인한 지 오래면 구글 연결만 끊는다. 자료는 이미 지워졌다
  }
  return {
    me, save, rename, search, person, befriend, decline, unfriend, report, reports, removeName, mute, dismiss, feedback, letters, discard, signOut:out, erase,
    signIn: () => signInWithPopup(auth, new GoogleAuthProvider()),
    enter: (id, pw) => signInWithEmailAndPassword(auth, id + MAIL, pw), join: (id, pw) => createUserWithEmailAndPassword(auth, id + MAIL, pw),
    setRoom(r){ room = r; if (me.ready) set(R('presence/' + me.uid), here()).catch(() => {}); }
  };
}
