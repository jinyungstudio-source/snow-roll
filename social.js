// 순위, 친구, 프로필, 이름, 신고, 로그인, 공지, 문의 화면. 이름은 남이 쓴 글이므로 항상 textContent로만 넣는다
import { weekId, leftText, agoText } from './week.js';
import { topOf, nameError, idError, pwError, isBad } from './shared.js';

const $ = id => document.getElementById(id);
const REASONS = ['', '욕설이나 혐오', '성적인 말', '다른 사람 사칭', '그 밖의 문제'];
const TONE = [['#f4c84f', '#8a5a00'], ['#d5dbe8', '#4a556f'], ['#dd9a68', '#6d3511']], MEDAL = ['금메달', '은메달', '동메달'];
export function medal(i){
  const s = document.createElement('span'); s.className = 'medal'; s.setAttribute('role', 'img'); s.setAttribute('aria-label', MEDAL[i]);
  s.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 1h4l3 8h-4zM17 1h-4l-3 8h4z" fill="#8fb4e8"/><circle cx="12" cy="15" r="8" fill="${TONE[i][0]}"/><text x="12" y="19" text-anchor="middle" font-size="11" font-weight="700" fill="${TONE[i][1]}">${i+1}</text></svg>`;
  return s;
}
const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids.filter(k => k !== null && k !== undefined && k !== '')); return e; };
const btn = (cls, text, fn, label) => { const b = el('button', cls, text); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.onclick = fn; return b; };
const shown = n => !n || isBad(n) ? '이름 없는 눈덩이' : n;

// g: { chat 채팅, acc() 계정 | null, me() 로그인한 나 | null, score(), now(), fmt, open(view), back(), at() 지금 화면, note(글), online(), google(), version(), join(방), joinable(), save(), extra() 내 프로필에 덧붙일 글, suggest(), named() }
export function createSocial(g){
  const fmt = g.fmt, pts = n => fmt(n) + '점'; let turn = 0, who = null, armed = 0;
  const net = '연결이 잘 안 돼요. 인터넷을 확인하고 다시 해 주세요.';
  // 누르는 동안 두 번 눌리지 않게 하고, 실패하면 안내한다
  const act = fn => async e => { const b = e && e.currentTarget; if (b) b.disabled = true; try { await fn(); } catch(x) { g.note(net); } if (b) b.disabled = false; };
  const fill = (box, ...kids) => { box.textContent = ''; box.append(...kids.filter(Boolean)); };
  const loading = box => { if (!box.childNodes.length) fill(box, el('p', 'dim', '불러오는 중')); };
  const loginCard = text => el('div', 'gate', el('p', '', text), btn('b', '로그인', login));

  /* ---- 순위 ---- */
  function row(kids, onclick, cls){ const b = onclick ? btn('row', '', onclick) : el('div', 'row'); b.append(...kids.filter(Boolean)); return el('li', cls || '', b); }
  async function rank(){
    g.open('rank'); const box = $('rankL'), t = ++turn, now = g.now(), w = weekId(now), me = g.me();
    $('rankT').textContent = `월요일 0시에 새로 시작해요 · ${leftText(now)}`; loading(box);
    try {
      const [cur, last] = await Promise.all([topOf(w, 50), topOf(w-1, 3)]); if (t !== turn) return;
      if (me && me.name){ const i = cur.findIndex(r => r.uid === me.uid), s = Math.floor(g.score()); if (i >= 0) cur.splice(i, 1); if (s > 0) cur.push({uid:me.uid, n:me.name, s}); cur.sort((a, b) => b.s - a.s); }
      const line = (r, i) => { const mine = me && r.uid === me.uid; return row([i < 3 ? medal(i) : el('b', '', i >= 50 ? '50위 밖' : String(i+1)), el('span', 'nm', shown(r.n) + (mine ? ' (나)' : '')), el('em', '', pts(r.s))], me && (() => person(r.uid, r.n)), mine ? 'mine' : ''); };
      const ol = el('ol', 'list'), mineAt = me ? cur.findIndex(r => r.uid === me.uid) : -1;
      cur.slice(0, 10).forEach((r, i) => ol.append(line(r, i))); if (mineAt >= 10) ol.append(line(cur[mineAt], mineAt));
      const was = last.length ? el('div', 'last', el('h3', '', '지난주'), el('ol', 'list', ...last.map(line))) : null;
      fill(box, cur.length ? ol : el('p', 'dim', '이번 주에는 아직 아무도 없어요. 첫 금메달을 노려 보세요.'), !me ? loginCard('로그인하면 순위에 오르고 메달도 받을 수 있어요.') : null, was);
    } catch(e) { if (t === turn) fill(box, el('p', 'dim', '순위를 불러오지 못했어요.'), btn('s', '다시 불러오기', rank)); }
  }

  /* ---- 친구 ---- */
  const seen = p => p.on ? (p.room ? '같이 굴리는 중' : '지금 접속 중') : p.at ? agoText(p.at, g.now()) + ' 접속' : '';
  function dotLine(p){ const s = el('small', p.on ? 'on' : '', seen(p)); return s; }
  async function friends(){ g.open('friends'); $('findR').textContent = ''; $('findI').value = ''; await drawFriends(); }
  async function drawFriends(){
    const box = $('friendL'), me = g.me(), t = ++turn; $('findF').hidden = !(me && me.name);
    if (!me){ fill(box, loginCard('로그인하면 이름으로 친구를 찾고, 점수와 메달, 마지막 접속 시간을 볼 수 있어요.')); return; }
    if (!me.ready){ loading(box); return; }
    if (!me.name){ fill(box, el('p', '', '친구가 나를 찾을 수 있게 이름을 먼저 정해 주세요.'), btn('b', '이름 정하기', () => nameForm())); return; }
    loading(box); const a = g.acc(), asks = Object.keys(me.asks).filter(k => !me.friends[k]).slice(0, 20), ids = Object.keys(me.friends).slice(0, 60);
    try {
      const [from, all] = await Promise.all([Promise.all(asks.map(a.person)), Promise.all(ids.map(a.person))]); if (t !== turn) return;
      const real = all.filter(p => p.exists), yes = real.filter(p => p.rel === 'friend').sort((x, y) => y.on - x.on || y.at - x.at), wait = real.filter(p => p.rel !== 'friend'), out = [];
      if (from.length) out.push(el('h3', '', '받은 요청'), el('ul', 'list', ...from.filter(p => p.exists).map(p => el('li', 'ask', btn('nm link', shown(p.n), () => person(p.uid, p.n)), btn('s sm', '받기', act(() => a.befriend(p.uid)), shown(p.n) + ' 친구 요청 받기'), btn('t sm', '거절', act(() => a.decline(p.uid)), shown(p.n) + ' 친구 요청 거절')))));
      if (yes.length) out.push(el('h3', '', `친구 ${yes.length}명`), el('ul', 'list', ...yes.map(p => row([el('span', 'nm', shown(p.n), dotLine(p)), el('em', '', pts(p.week), el('small', '', '이번 주'))], () => person(p.uid, p.n)))));
      if (wait.length) out.push(el('h3', '', '수락 기다리는 중'), el('ul', 'list', ...wait.map(p => row([el('span', 'nm', shown(p.n))], () => person(p.uid, p.n)))));
      if (!out.length) out.push(el('p', 'dim', '아직 친구가 없어요. 위에서 이름을 찾아 요청을 보내 보세요.'));
      fill(box, ...out);
    } catch(e) { if (t === turn) fill(box, el('p', 'dim', '친구 목록을 불러오지 못했어요.'), btn('s', '다시 불러오기', drawFriends)); }
  }
  $('findF').onsubmit = async e => {
    e.preventDefault(); const q = $('findI').value.trim(), out = $('findR'), b = $('findB'), me = g.me();
    if (!q){ fill(out, el('p', 'dim', '찾을 이름을 적어 주세요.')); $('findI').focus(); return; }
    b.disabled = true;
    try {
      const l = await g.acc().search(q);
      fill(out, l.length ? el('ul', 'list', ...l.map(p => { const st = me.friends[p.uid] ? '추가함' : '';
        return el('li', 'ask', btn('nm link', shown(p.n), () => person(p.uid, p.n)), st ? el('small', '', st) : btn('s sm', '친구 추가', async ev => { const x = ev.currentTarget; x.disabled = true; try { await g.acc().befriend(p.uid); x.textContent = '보냈어요'; } catch(er) { x.disabled = false; g.note(net); } }, shown(p.n) + ' 친구 추가')); })) : el('p', 'dim', `‘${q}’(으)로 시작하는 이름이 없어요.`));
    } catch(er) { fill(out, el('p', 'dim', net)); }
    b.disabled = false;
  };

  /* ---- 프로필 ---- */
  function person(uid, n){ who = {uid, n}; g.open('person'); $('personN').textContent = shown(n); $('personB').textContent = ''; return drawPerson(); }
  async function drawPerson(){
    const box = $('personB'), a = g.acc(), me = g.me(), t = ++turn, uid = who.uid, rep = () => { g.open('report'); $('reportN').textContent = who.n; const s = g.chat.said(uid); $('reportC').textContent = s ? `최근 채팅 “${s}”도 함께 보내요.` : ''; };
    const hush = () => { const b = btn('t', '', () => { g.chat.quiet(uid, !g.chat.hushed(uid)); name(); }), name = () => { b.textContent = g.chat.hushed(uid) ? '채팅 다시 보기' : '채팅 숨기기'; }; name(); return b; };
    loading(box);
    try {
      // 로그인하지 않은 사람끼리는 프로필이 없고 이름 신고만 할 수 있다
      const p = me ? await a.person(uid) : {exists:false}; if (t !== turn) return;
      if (!p.exists){ fill(box, el('p', 'dim', me ? '로그인하지 않고 놀러 온 사람이에요.' : '로그인하면 프로필을 보고 친구로 추가할 수 있어요.'), who.n ? el('div', '', hush(), btn('t', '신고하기', rep)) : null); return; }
      const mine = p.rel === 'me'; if (p.n) who.n = p.n; $('personN').textContent = p.n ? shown(p.n) : mine ? '이름을 정해 주세요' : shown('');
      const week = mine ? Math.max(0, g.score()) : p.week, total = mine ? g.total() : p.total, best = mine ? g.best() : p.best;
      const stat = (k, v) => el('div', '', el('dt', '', k), el('dd', '', v));
      const medals = el('div', 'medals', ...[0, 1, 2].map(i => el('span', p.medals[i] ? '' : 'none', medal(i), String(p.medals[i])))), kids = [];
      if (!mine && p.rel === 'friend') kids.push(el('p', 'seen', dotLine(p)));
      kids.push(medals, el('dl', 'stats', stat('이번 주', pts(week)), stat('누적', pts(total)), stat('최고 기록', pts(best))));
      if (mine){
        if (me.id) kids.push(el('p', 'dim', `로그인 아이디 ${me.id}`));
        g.extra().forEach(x => kids.push(el('p', 'dim', x)));
        kids.push(btn('b two', p.n ? '이름 바꾸기' : '이름 정하기', () => nameForm()));
        if (me.admin) kids.push(btn('b two', '받은 신고와 문의', inbox));
        kids.push(el('div', '', btn('t', '로그아웃', act(async () => { await a.signOut(); g.home(); })), eraseBtn(a)));
      } else {
        const done = fn => act(async () => { await fn(); await drawPerson(); });
        if (p.room && g.joinable()) kids.push(btn('b', '같이 굴리기', () => g.join(p.room)));
        if (p.rel === 'none' && me.name) kids.push(btn('b', '친구 추가', done(() => a.befriend(uid))));
        if (p.rel === 'asked') kids.push(btn('b', '친구 요청 받기', done(() => a.befriend(uid))));
        if (p.rel === 'sent') kids.push(el('p', 'dim', '친구 요청을 보냈어요. 상대가 받으면 접속 시간도 보여요.'));
        kids.push(el('div', '', p.rel === 'friend' || p.rel === 'sent' ? btn('t', p.rel === 'sent' ? '요청 취소' : '친구 끊기', done(() => a.unfriend(uid))) : null, hush(), p.n ? btn('t', '신고하기', rep) : null));
      }
      fill(box, ...kids);
    } catch(e) { if (t === turn) fill(box, el('p', 'dim', '프로필을 불러오지 못했어요.'), btn('s', '다시 불러오기', drawPerson)); }
  }
  function eraseBtn(a){
    const b = btn('t', '계정 지우기', async () => {
      if (Date.now() - armed > 5000){ armed = Date.now(); b.textContent = '한 번 더 누르면 기록, 메달, 친구가 모두 지워져요'; setTimeout(() => { b.textContent = '계정 지우기'; }, 5000); return; }
      b.disabled = true; try { await a.erase(); g.wipe(); g.home(); } catch(e) { b.disabled = false; g.note(net); }
    }); return b;
  }

  /* ---- 이름 ---- */
  function nameForm(msg){
    const me = g.me(); g.open('nameV'); $('nameH').textContent = me && me.name ? '이름 바꾸기' : '이름 정하기';
    $('nameP').textContent = msg || '순위와 친구에게 보이는 이름이에요. 나중에 바꿀 수 있어요.'; $('nameE').textContent = ''; $('nameI').value = me && me.name || g.suggest(); $('nameI').focus(); $('nameI').select();
  }
  $('nameI').oninput = () => { $('nameE').textContent = ''; };
  $('nameF').onsubmit = async e => {
    e.preventDefault(); const n = $('nameI').value.normalize('NFC').trim(), bad = nameError(n), out = $('nameE');
    if (bad){ out.textContent = bad; $('nameI').focus(); return; }
    $('nameB').disabled = true;
    try {
      const r = await g.acc().rename(n);
      if (r === 'ok'){ g.named(); g.back(); g.note(`이제 ‘${n}’(으)로 보여요.`); }
      else { out.textContent = r === 'taken' ? '이미 다른 사람이 쓰는 이름이에요. 조금 바꿔 볼까요?' : '쓸 수 없는 이름이에요. 다른 이름을 적어 주세요.'; $('nameI').focus(); }
    } catch(x) { out.textContent = net; }
    $('nameB').disabled = false;
  };

  /* ---- 신고 ---- */
  $('reportL').append(...[1, 2, 3, 4].map(r => btn('b two', REASONS[r], act(async () => { await g.acc().report(who.uid, who.n, r, g.chat.said(who.uid)); g.back(); g.note('신고를 보냈어요. 확인하고 조치할게요.'); }))));
  async function inbox(){ g.open('inbox'); await drawInbox(); }
  async function drawInbox(){
    const box = $('inboxL'), a = g.acc(), t = ++turn; loading(box);
    try {
      const [l, m] = await Promise.all([a.reports(), a.letters()]); if (t !== turn) return;
      const mail = el('ul', 'list', ...m.map(r => el('li', 'case', el('b', '', KIND[r.k] || KIND[1]), el('small', '', `${shown(r.n)} · ${agoText(r.t, g.now())} · 버전 ${r.v}`), el('p', 'say', r.m), r.c ? el('p', 'say', '답장: ' + r.c) : null, r.a ? el('small', '', r.a) : null,
        el('div', '', btn('t sm', '지우기', act(async () => { await a.discard(r.uid, r.slot); await drawInbox(); }), '이 문의 지우기')))));
      fill(box, el('h3', '', `문의 ${m.length}건`), m.length ? mail : el('p', 'dim', '받은 문의가 없어요.'), el('h3', '', `신고 ${l.length}건`), l.length ? el('ul', 'list', ...l.map(r => el('li', 'case', el('b', '', r.n), el('small', '', `${r.count}명 신고 · ${r.reasons.map(x => REASONS[x]).join(', ')} · ${agoText(r.t, g.now())}`), ...r.said.map(x => el('p', 'say', '채팅: ' + x)),
        el('div', '', btn('s sm', '이름 지우기', act(async () => { await a.removeName(r.uid, r.n); await drawInbox(); }), r.n + ' 이름 지우기'), btn('s sm', '채팅 막기', act(async () => { await a.mute(r.uid); await drawInbox(); }), r.n + ' 채팅 막기'), btn('t sm', '문제없음', act(async () => { await a.dismiss(r.uid); await drawInbox(); }), r.n + ' 문제없음'))))) : el('p', 'dim', '처리할 신고가 없어요.'));
    } catch(e) { if (t === turn) fill(box, el('p', 'dim', net)); }
  }

  /* ---- 로그인 ---- */
  let making = false;
  function login(){ g.open('loginV'); mode(false); $('pwI').value = ''; $('idI').focus(); }
  function mode(v){
    making = v; const p = $('pwI'); $('loginH').textContent = v ? '계정 만들기' : '로그인'; $('loginB').textContent = v ? '계정 만들기' : '로그인'; $('loginB').disabled = false;
    $('loginP').textContent = v ? '아이디와 비밀번호만 있으면 돼요. 비밀번호를 잊으면 되찾을 수 없으니 꼭 기억해 주세요.' : '기록을 지키고, 순위에 오르고, 친구를 만날 수 있어요.';
    $('modeB').textContent = v ? '이미 계정이 있어요' : '처음이에요. 계정 만들기'; $('loginE').textContent = ''; p.setAttribute('autocomplete', v ? 'new-password' : 'current-password'); peek(false);
  }
  function peek(v){ $('pwI').type = v ? 'text' : 'password'; $('pwB').textContent = v ? '숨기기' : '보기'; $('pwB').setAttribute('aria-pressed', String(v)); $('pwB').setAttribute('aria-label', v ? '비밀번호 숨기기' : '비밀번호 보기'); }
  $('modeB').onclick = () => { mode(!making); $('idI').focus(); }; $('pwB').onclick = () => peek($('pwI').type === 'password'); $('googleB').onclick = g.google;
  $('idI').oninput = $('pwI').oninput = () => { $('loginE').textContent = ''; };
  const WHY = {'auth/email-already-in-use':'이미 있는 아이디예요. 다른 아이디를 적어 주세요.', 'auth/weak-password':'너무 쉬운 비밀번호예요. 다르게 적어 주세요.', 'auth/too-many-requests':'여러 번 틀려서 잠깐 막혔어요. 몇 분 뒤에 다시 해 주세요.', 'auth/operation-not-allowed':'아이디 로그인을 아직 준비하고 있어요.'};
  $('loginF').onsubmit = async e => {
    e.preventDefault(); const id = $('idI').value.trim().toLowerCase(), pw = $('pwI').value, out = $('loginE'), b = $('loginB'), was = b.textContent;
    const badId = idError(id), badPw = !pw ? '비밀번호를 적어 주세요.' : making ? pwError(pw, id) : '';
    if (badId || badPw){ out.textContent = badId || badPw; $(badId ? 'idI' : 'pwI').focus(); return; }
    b.disabled = true; b.textContent = making ? '만드는 중' : '로그인하는 중';
    try { await g.online(); await (making ? g.acc().join(id, pw) : g.acc().enter(id, pw)); $('pwI').value = ''; return; }      // 기록을 읽고 나면 화면이 저절로 넘어간다
    catch(x) { const c = String(x && x.code); out.textContent = WHY[c] || (/credential|wrong-password|user-not-found/.test(c) ? '아이디나 비밀번호가 맞지 않아요.' : net); }
    b.disabled = false; b.textContent = was;
  };

  /* ---- 공지 ---- */
  function news(items){
    fill($('newsL'), ...items.map(n => { const p = n.d.split('-').map(Number), t = el('time', '', `${p[1]}월 ${p[2]}일`); t.setAttribute('datetime', n.d); return el('article', 'new', t, el('h3', '', n.t), el('ul', '', ...n.b.map(x => el('li', '', x)))); }));
  }

  /* ---- 문의 ---- */
  const KIND = ['', '의견', '오류', '질문'], kind = () => +document.querySelector('[name=kind]:checked').value;
  const askNote = () => { $('askN').textContent = '이메일은 답장할 때만 써요.' + (kind() === 2 ? ' 오류를 찾을 수 있게 브라우저 종류도 함께 보내요.' : ''); };
  function ask(){ g.open('askV'); $('askE').textContent = ''; askNote(); }
  document.querySelectorAll('[name=kind]').forEach(r => { r.onchange = askNote; });
  $('askI').oninput = $('askC').oninput = () => { $('askE').textContent = ''; };
  $('askF').noValidate = true;
  $('askF').onsubmit = async e => {
    e.preventDefault(); const text = $('askI').value.trim(), contact = $('askC').value.trim(), out = $('askE'), b = $('askS'), k = kind();
    if (text.length < 2){ out.textContent = '내용을 적어 주세요.'; $('askI').focus(); return; }
    if (contact && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)){ out.textContent = '이메일 주소를 다시 확인해 주세요.'; $('askC').focus(); return; }
    b.disabled = true; b.textContent = '보내는 중';
    try {
      await g.online(); const r = await g.acc().feedback({kind:k, text, contact, version:g.version(), agent:k === 2 ? navigator.userAgent : ''});
      if (r === 'full') out.textContent = '하루에 다섯 번까지 보낼 수 있어요. 내일 다시 보내 주세요.';
      else { $('askI').value = ''; if (g.at() === 'askV') g.back(); g.note('잘 받았어요. 보내 주셔서 고마워요.'); }
    } catch(x) { out.textContent = net; }
    b.disabled = false; b.textContent = '보내기';
  };
  // 되돌아왔을 때와 친구·요청이 바뀌었을 때 지금 화면을 다시 그린다
  function refresh(){ const v = g.at(); if (v === 'friends') drawFriends(); else if (v === 'person' && who) drawPerson(); else if (v === 'rank') { turn++; rank(); } }
  return {rank, friends, person, nameForm, refresh, login, news, ask};
}
