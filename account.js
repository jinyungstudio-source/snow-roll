// 구글 로그인과 계정 기록. saves/<uid> 에 기록을 JSON 문자열로 둔다
import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { ref, get, runTransaction, query, orderByChild, limitToLast, remove } from 'firebase/database';
import { firebase } from './net.js';
import { parseRecord, newer, pickRecord } from './record.js';
import { weekId } from './week.js';

// 앱 안 브라우저에서는 구글이 로그인을 막는다
export const IN_APP = /KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(inapp|\bLine\/|; wv\)/i.test(navigator.userAgent);
const EVERY = 15000;

// h: { read() 지금 기록, adopt(from, record) 고른 기록 적용, nick() 순위에 보일 이름, user(이름 | null), saved(), failed() }
export function createAccount(h){
  const {auth, db} = firebase();
  let uid = '', synced = false, retry = 0, sent = '', sentAt = 0;   // 계정 기록을 읽기 전에는 쓰지 않는다
  const at = () => ref(db, 'saves/' + uid);
  const mineInWeek = () => ref(db, 'weekly/w' + weekId(Date.now()) + '/' + uid);
  async function pull(id){
    clearTimeout(retry);
    try {
      const snap = await get(at()); if (uid !== id) return;
      const p = pickRecord(h.read(), parseRecord(snap.val()), id);
      h.adopt(p.from, p.record); synced = true; save(true).then(h.saved);
    } catch(e) { if (uid === id){ h.failed(); retry = setTimeout(() => pull(id), 5000); } }
  }
  function save(now){
    if (!synced || !now && Date.now() - sentAt < EVERY) return Promise.resolve();
    const s = JSON.stringify(h.read()); if (s === sent) return Promise.resolve();
    sent = s; sentAt = Date.now(); const mine = JSON.parse(s);
    // 다른 기기가 더 새 기록을 올려 두었으면 덮어쓰지 않는다
    const record = runTransaction(at(), cur => { const c = parseRecord(cur); return c && newer(c, mine) ? undefined : s; }, {applyLocally:false}).catch(() => { sent = ''; });
    return Promise.all([record, rank(mine.week)]);
  }
  // 이번 주 순위에는 이번 주에 모은 점수를 올린다. 여러 기기라면 큰 쪽
  function rank(week){
    if (!week || week.w !== weekId(Date.now()) || week.s < 1) return Promise.resolve();
    const n = h.nick(), pts = Math.floor(week.s);
    return runTransaction(mineInWeek(), cur => ({n, s: Math.max(pts, cur && cur.s || 0)}), {applyLocally:false}).catch(() => {});
  }
  // 점수가 높은 순서로
  async function top(w, count){
    const snap = await get(query(ref(db, 'weekly/w' + w), orderByChild('s'), limitToLast(count))), list = [];
    snap.forEach(c => { const v = c.val(); list.unshift({uid:c.key, n:String(v.n).slice(0, 10), s:+v.s || 0}); });
    return list;
  }
  onAuthStateChanged(auth, user => {
    const g = user && !user.isAnonymous ? user : null;
    uid = g ? g.uid : ''; synced = false; sent = ''; sentAt = 0; clearTimeout(retry);
    h.user(g ? g.displayName || '' : null);
    if (g) pull(g.uid);
  });
  return {
    save, top,
    dropWeek: () => { if (uid) remove(mineInWeek()).catch(() => {}); },
    uid: () => uid,
    signIn: () => signInWithPopup(auth, new GoogleAuthProvider()),
    signOut: async () => { await Promise.race([save(true), new Promise(r => setTimeout(r, 1500))]); await signOut(auth); }
  };
}
