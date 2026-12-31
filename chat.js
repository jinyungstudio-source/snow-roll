// 같은 눈밭에 있는 사람끼리 하는 짧은 채팅. 남이 쓴 글은 항상 textContent로만 넣는다
export const CHAT_MAX = 40;      // 한 번에 쓸 수 있는 글자 수
const GAP = 2000, SHOW = 9000, KEEP = 6;

const BAD = [
  /(시|씨|쓰)[0-9.,_\-*~!^]{0,3}(발|팔|벌)(?![점역견표령행생사휘음])/g, /ㅆ\s?ㅂ|ㅅ\s?ㅂ|ㅂ\s?ㅅ|ㅄ|ㅈ\s?ㄹ/g, /[병븅빙][0-9.,_\-*~!^]{0,3}신/g,
  /((개|병신|미친)|(^|\s)[이그저요])\s?새끼(?![손발줄])|새꺄|개같은|지랄|[좆좇]|존나|엠창|느금|니애미|느개비/g, /섹스|창녀|걸레년|강간|야동/g,
  /\b(fuck\w*|shit\w*|bitch\w*|cunts?|nigg(er|a)s?|fag(got)?s?|porn\w*|sex)\b/gi
];
const CONTACT = /[^\s@]+@[^\s@]+\.[a-z]{2,}|01[016789][\s.\-]*\d{3,4}[\s.\-]*\d{4}|\d{10,}/gi;
const LINK = /(https?:\/\/|www\.)\S+|[a-z0-9-]+\.(com|net|org|kr|jp|gg|io|me|co|ly|link|xyz|app|site|shop|tv|to|be)\b\S*/gi;
// 보이지 않는 글자와 겹쳐 쌓는 글자를 빼고, 욕설과 링크, 연락처를 가린다. 보낼 때와 받을 때 모두 거친다
export function cleanChat(raw, max = CHAT_MAX){
  let s = String(raw == null ? '' : raw).normalize('NFC').replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff\u115f\u1160\u3164\uffa0\u0300-\u036f\u0483-\u0489\u20d0-\u20ff]/g, '')
    .replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max).replace(/[\ud800-\udbff]$/, '').trim();
  s = s.replace(CONTACT, '(가림)').replace(LINK, '(가림)'); BAD.forEach(r => { s = s.replace(r, '***'); });
  return s;
}

const $ = id => document.getElementById(id);
// io: { can() 지금 쓸 수 있는지, send(글) → Promise, me() → {n, k 자리}, name(자리), color(자리), opened() }
export function createChat(io){
  const log = $('chatL'), form = $('chatF'), inp = $('chatI'), KEY = 'snowroll.v1.hush';
  const said = new Map(), beat = new Map(); let open = false, sentAt = -1e9, told = false, hush = [];
  try { const l = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(l)) hush = l.filter(x => typeof x === 'string').slice(-200); } catch(e) {}
  function line(k, text){
    const p = document.createElement('p');
    if (k >= 0){ const i = document.createElement('i'), b = document.createElement('b'); i.style.background = io.color(k); b.textContent = k === io.me().k ? io.me().n : io.name(k); p.append(i, b, ' '); }
    p.append(text); log.appendChild(p); while (log.children.length > KEEP) log.firstChild.remove();
    setTimeout(() => p.classList.add('old'), SHOW); return p;
  }
  function show(){
    if (open || !io.can()) return; open = true; form.hidden = false; document.body.classList.add('chat'); io.opened(); inp.focus();
    if (!told){ told = true; line(-1, '같은 눈밭 사람 모두에게 보여요. 연락처는 적지 마세요.'); }
  }
  function hide(){ if (!open) return; open = false; form.hidden = true; document.body.classList.remove('chat'); inp.blur(); }
  form.onsubmit = e => {
    e.preventDefault(); const text = cleanChat(inp.value); if (!text){ inp.value = ''; hide(); return; }
    if (performance.now() - sentAt < GAP){ line(-1, '조금만 천천히 보내 주세요.'); return; }
    sentAt = performance.now(); inp.value = ''; const p = line(io.me().k, text); hide();
    io.send(text).catch(() => { p.append(' (보내지 못했어요)'); p.classList.add('fail'); });
  };
  inp.addEventListener('keydown', e => { if (e.isComposing) return; if (e.code === 'Escape'){ e.preventDefault(); e.stopPropagation(); hide(); } });
  inp.addEventListener('blur', hide);
  $('chatS').addEventListener('pointerdown', e => e.preventDefault());      // 누르는 동안 글자판이 닫히지 않게
  $('chatB').onclick = () => { $('chatB').blur(); show(); };
  return {
    show, hide, can: io.can, said: uid => said.get(uid) || '', hushed: uid => hush.indexOf(uid) >= 0,
    quiet(uid, on){ hush = hush.filter(x => x !== uid); if (on) hush.push(uid); try { localStorage.setItem(KEY, JSON.stringify(hush.slice(-200))); } catch(e) {} },
    // 규칙이 간격을 지키게 하지만, 고친 프로그램이 쏟아 내도 화면이 덮이지 않게 한 번 더 막는다
    receive(k, uid, raw){
      const t = performance.now(), text = cleanChat(raw, 80); if (!text || hush.indexOf(uid) >= 0 || t - (beat.get(uid) || -1e9) < 1000) return;
      beat.set(uid, t); said.set(uid, text); line(k, text);
    }
  };
}
