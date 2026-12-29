// 서버 연결 없이도 쓰는 공통 값과 함수
import { CONFIG } from './firebase-config.js';

export const EMU = location.hostname === 'localhost' && /[?&]emu\b/.test(location.search);   // 내 컴퓨터에서 시험할 때
export const cfg = EMU ? {apiKey:'demo', authDomain:'demo-snow.firebaseapp.com', projectId:'demo-snow', databaseURL:'http://localhost:9000/?ns=demo-snow-default-rtdb'} : CONFIG;
export const READY = !!cfg;
export const EXTRAP = 1;   // 위치를 예측하는 최대 시간(초)
export const CODE_RE = /^[A-HJKMNP-Z2-9]{5}$/;
export function newCode(){
  const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', b = new Uint32Array(5); crypto.getRandomValues(b);
  let s = ''; for (let i=0; i<5; i++) s += A[b[i] % A.length]; return s;
}

/* 이름: 한글, 영문, 숫자와 사이 띄어쓰기. 띄어쓰기와 대소문자만 다른 이름은 같은 이름으로 본다 */
const tidy = s => String(s == null ? '' : s).normalize('NFC').replace(/[^가-힣A-Za-z0-9 ]/g, '').replace(/ +/g, ' ').trim().slice(0, 10).trim();
export const cleanName = s => tidy(s) || '눈덩이';
export const nameKey = s => String(s).toLowerCase().replace(/ /g, '');
const BAD = /시발|씨발|씨팔|ㅅㅂ|병신|븅신|개새|새끼|지랄|좆|존나|니미|엠창|느금|보지|자지|섹스|창녀|걸레년|강간|야동|fuck|shit|bitch|cunt|nigger|nigga|faggot|porn|sex/i;
const RESERVED = /^(눈덩이|운영자|관리자|눈굴리기|admin|누군가|이름없음)$/;
// 문제가 있으면 안내 문구를, 괜찮으면 ''를 돌려준다
export function nameError(raw){
  const s = String(raw).normalize('NFC').trim(), k = nameKey(s);
  if (k.length < 2) return '두 글자 이상 적어 주세요.';
  if (s.length > 10) return '이름은 열 글자까지 쓸 수 있어요.';
  if (tidy(s) !== s) return '한글, 영문, 숫자만 쓸 수 있어요.';
  if (RESERVED.test(k) || BAD.test(k)) return '쓸 수 없는 이름이에요. 다른 이름을 적어 주세요.';
  return '';
}
export const isBad = s => BAD.test(nameKey(s));

/* 누구나 볼 수 있는 자료는 연결을 열지 않고 읽는다 */
export async function rest(path, query){
  const [base, own] = cfg.databaseURL.split('?'), q = [own, query].filter(Boolean).join('&');
  const r = await fetch(base.replace(/\/$/, '') + '/' + path.split('/').map(encodeURIComponent).join('/') + '.json' + (q ? '?' + q : ''));
  if (!r.ok) throw new Error('rest ' + r.status); return r.json();
}
// 그 주의 점수 순위. 점수가 같으면 아이디 순서로 정해 누가 세어도 같다
export async function topOf(week, count){
  const v = await rest('weekly/w' + week, `orderBy="s"&limitToLast=${count}`) || {};
  return Object.keys(v).map(uid => ({uid, n: v[uid].n ? cleanName(v[uid].n) : '', s: +v[uid].s || 0})).filter(r => r.s > 0).sort((a, b) => b.s - a.s || (a.uid < b.uid ? 1 : -1));
}
