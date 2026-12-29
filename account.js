// 구글 로그인과 계정 기록. saves/<uid> 에 기록을 JSON 문자열로 둔다
import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { ref, get, runTransaction } from 'firebase/database';
import { firebase } from './net.js';
import { parseRecord, newer, pickRecord } from './record.js';

// 앱 안 브라우저에서는 구글이 로그인을 막는다
export const IN_APP = /KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(inapp|\bLine\/|; wv\)/i.test(navigator.userAgent);
const EVERY = 15000;

// h: { read() 지금 기록, adopt(from, record) 고른 기록 적용, user(이름 | null), failed() }
export function createAccount(h){
  const {auth, db} = firebase();
  let uid = '', synced = false, retry = 0, sent = '', sentAt = 0;   // 계정 기록을 읽기 전에는 쓰지 않는다
  const at = () => ref(db, 'saves/' + uid);
  async function pull(id){
    clearTimeout(retry);
    try {
      const snap = await get(at()); if (uid !== id) return;
      const p = pickRecord(h.read(), parseRecord(snap.val()), id);
      h.adopt(p.from, p.record); synced = true; save(true);
    } catch(e) { if (uid === id){ h.failed(); retry = setTimeout(() => pull(id), 5000); } }
  }
  function save(now){
    if (!synced || !now && Date.now() - sentAt < EVERY) return Promise.resolve();
    const s = JSON.stringify(h.read()); if (s === sent) return Promise.resolve();
    sent = s; sentAt = Date.now(); const mine = JSON.parse(s);
    // 다른 기기가 더 새 기록을 올려 두었으면 덮어쓰지 않는다
    return runTransaction(at(), cur => { const c = parseRecord(cur); return c && newer(c, mine) ? undefined : s; }, {applyLocally:false}).catch(() => { sent = ''; });
  }
  onAuthStateChanged(auth, user => {
    const g = user && !user.isAnonymous ? user : null;
    uid = g ? g.uid : ''; synced = false; sent = ''; sentAt = 0; clearTimeout(retry);
    h.user(g ? g.displayName || '' : null);
    if (g) pull(g.uid);
  });
  return {
    save,
    uid: () => uid,
    signIn: () => signInWithPopup(auth, new GoogleAuthProvider()),
    signOut: async () => { await Promise.race([save(true), new Promise(r => setTimeout(r, 1500))]); await signOut(auth); }
  };
}
