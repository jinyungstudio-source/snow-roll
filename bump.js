// 부딪힘 판정.
// 닿은 걸 본 사람이 그 순간 자기의 진짜 위치와 속도를 상대에게 보내면, 상대가 같은 시각 자기 기록과 맞춰 본다.
// 두 사람의 진짜 위치가 정말 닿아 있을 때만 결과가 나오고, 결과는 한 사람이 한 번만 정해 둘이 똑같이 쓴다.
import { glide } from './motion.js';

export const GAP = 700;     // 같은 두 사람은 이 시간(ms) 안에 한 번만 부딪힌다
export const TOL = .35;     // 시계 오차만큼 봐주는 거리(m)
export const SOFT = 10000;  // 이만큼까지는 점수에 비례해 뺏고, 그 위로는 완만하게 늘어난다
export const MOST = .6;     // 한 번에 뺏는 최대 비율
export const CAP = 100000;  // 말이 안 되는 값을 막는 마지막 선. 보통 플레이로는 닿지 않는다
const OLD_CAP = 10000;      // 13판까지의 상한. 아직 새로고침하지 않은 사람과 부딪히면 양쪽 점수가 어긋나지 않게 이 상한을 쓴다
// 비율을 곱할 바탕 점수. 큰 점수를 한 번에 다 잃지 않으면서도 부딪힐 때마다 값이 달라진다
export const pot = had => had <= SOFT ? had : Math.sqrt(had*SOFT);
export const most = had => Math.min(had, CAP, Math.max(10, Math.round(pot(had)*MOST)));
export const LEADER = 1, REVENGE = 2, STREAK = 4, SMALL = 8, SHIELD = 16;
export const KINDS = ['draw', 'head', 'side', 'rear', 'slam'];
const KIND_X = {head:1.25, side:1.1, rear:1, slam:1.6};
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const speed = s => Math.hypot(s.vx, s.vz, s.air ? s.vy : 0);

// a의 기록(그 순간의 상태)과 b가 지나온 길 get(t)를 비교해 정말 닿았는지 본다
export function contact(a, get){
  let gap = 1e9, first = null;
  for (let d=-60; d<=60; d+=10){
    const A = glide(a, a.t + d), B = get(a.t + d); if (!B) continue;
    const g = Math.hypot(A.x-B.x, A.y-B.y, A.z-B.z) - A.r - B.r; if (g < gap) gap = g;
    if (!first && g <= TOL) first = {A, B};
  }
  return first ? {A:first.A, B:first.B, gap} : null;
}
// 이긴 쪽은 그 순간 더 빠른 쪽. 오가는 점수는 속도 차이, 부딪힌 세기, 어떻게 부딪혔는지에 따라 달라진다
// a, b: 상태 + {score, guard, grudge 상대에게 뺏긴 적 있음, streak 연속으로 뺏은 횟수, top 1등}
export function outcome(a, b){
  const dx = a.x-b.x, dy = a.y-b.y, dz = a.z-b.z, d = Math.hypot(dx, dy, dz) || .01, ny = a.air || b.air ? dy/d*((a.air ? a.vy : 0) - (b.air ? b.vy : 0)) : 0;
  const close = -((a.vx-b.vx)*dx/d + (a.vz-b.vz)*dz/d + ny), va = speed(a), vb = speed(b), diff = Math.abs(va-vb);
  const res = {win:0, n:0, kind:'draw', bits:0, va, vb, close, power:clamp(close/30, 0, 1)};
  if (close < 2){ res.power = 0; return res; }        // 스친 정도
  if (diff < 1) return res;                           // 시속 3.6 km도 차이 나지 않으면 무승부
  const w = va > vb ? a : b, l = w === a ? b : a, h = Math.hypot(l.x-w.x, l.z-w.z) || .01, vl = Math.hypot(l.vx, l.vz), toward = vl > 4 ? ((l.x-w.x)*l.vx + (l.z-w.z)*l.vz)/h/vl : 0;
  res.win = w === a ? 1 : -1;
  res.kind = w.air && w.vy < -3 && w.y - l.y > .35*(w.r + l.r) ? 'slam' : toward < -.6 ? 'head' : toward > .6 ? 'rear' : 'side';
  res.power = clamp(.6*diff/18 + .4*close/30, 0, 1);
  if (l.guard){ res.bits = SHIELD; return res; }
  let x = KIND_X[res.kind];
  if (l.top){ x *= 1.5; res.bits |= LEADER; }
  if (w.grudge){ x *= 1.5; res.bits |= REVENGE; }
  if (w.streak > 0){ x *= 1 + .15*Math.min(3, w.streak); res.bits |= STREAK; }
  if (l.r > w.r*1.35){ x *= 1.4; res.bits |= SMALL; }
  const had = Math.max(0, Math.floor(l.score));
  res.n = Math.min(had, a.old || b.old ? OLD_CAP : CAP, Math.max(10, Math.round(pot(had)*Math.min(MOST, (.04 + .26*Math.pow(res.power, 1.3))*x))));
  return res;
}

// 점수 끝의 .5는 새 판이라는 표시다. 옛 판은 소수점을 버리므로 그대로 알아듣는다
const N = 14, r2 = v => Math.round(v*100)/100;
const pack = s => ['c', Math.round(s.t), r2(s.x), r2(s.y), r2(s.z), r2(s.vx), r2(s.vy), r2(s.vz), r2(s.r), s.air ? 1 : 0, s.guard ? 1 : 0, s.grudge ? 1 : 0, s.streak|0, s.top ? 1 : 0, Math.floor(s.score) + .5].join(',');
function unpack(l){
  if (l.length !== N || !l.every(v => isFinite(v))) return null;
  const s = {t:l[0], x:l[1], y:l[2], z:l[3], vx:l[4], vy:l[5], vz:l[6], r:clamp(l[7], .8, 6), air:l[8], guard:l[9], grudge:l[10], streak:clamp(l[11], 0, 3), top:l[12], score:Math.max(0, Math.floor(l[13])), old:l[13] % 1 ? 0 : 1};
  return speed(s) < 60 ? s : null;
}
// io: slot() 내 자리, now(), send(자리, 글) → Promise, at(t) 그 시각 내 상태, info(자리) → {score, guard, grudge, streak, top, away}, bounce(자리, 나, 상대), result(자리, 결과)
export function createDuel(io){
  const last = new Map(), mine = new Map(), wait = new Map();
  const near = (m, k, t) => m.has(k) && Math.abs(m.get(k) - t) < GAP;
  const tell = (k, s) => Promise.resolve().then(() => io.send(k, s));
  return {
    // 내 화면에서 닿았다. me와 other는 그 순간의 상태
    touch(k, me, other){
      if (near(last, k, me.t)) return false;
      const s = Object.assign({}, me, io.info(k)); if (s.away) return false;
      last.set(k, s.t); mine.set(k, s); wait.set(k, Math.round(s.t));
      tell(k, pack(s)).catch(() => wait.delete(k)); io.bounce(k, s, other); return true;
    },
    receive(k, msg){
      const p = String(msg).split(','), l = p.slice(1).map(Number);
      if (p[0] === 'c') return claim(k, unpack(l));
      if (p[0] === 'v' && l.length === 8 && l.every(v => isFinite(v)) && wait.get(k) === l[0]){
        wait.delete(k); if (l[1] === 2){ last.delete(k); mine.delete(k); return; }   // 상대 기록으로는 닿지 않았다. 바로 다시 부딪힐 수 있다
        // 내가 잃을 때는 내 점수로 잃을 수 있는 만큼까지만 믿는다. 옛 판이 정한 결과는 옛 계산(비율 그대로, 1만까지)까지 받아들인다
        const own = mine.get(k), had = own ? Math.max(0, Math.floor(own.score)) : 0, top = l[1] < 0 && own ? Math.max(most(had), Math.min(OLD_CAP, Math.round(had*MOST))) : CAP;
        io.result(k, {win:l[1], n:Math.max(0, Math.min(top, l[2])), kind:KINDS[l[3]] || 'side', bits:l[4], power:l[5]/100, me:l[6], them:l[7]});
      }
    },
    forget(k){ last.delete(k); mine.delete(k); wait.delete(k); }
  };
  function claim(k, a){
    if (!a || Math.abs(io.now() - a.t) > 4000) return;
    if (wait.has(k) && near(wait, k, a.t) && io.slot() < k) return;      // 둘 다 알렸으면 자리 번호가 작은 쪽 것 하나만 쓴다
    if (near(last, k, a.t) && !wait.has(k)) return;                      // 이미 결과가 난 충돌
    const own = mine.get(k), seen = own && Math.abs(own.t - a.t) < GAP, info = io.info(k);
    // 나도 닿은 걸 보고 이미 튕겼다면, 튕기기 전 움직임으로 견준다
    const hit = info.away ? null : contact(a, t => seen && t >= own.t ? glide(own, t) : io.at(t)), id = Math.round(a.t);
    wait.delete(k);
    if (!hit){ if (seen){ last.delete(k); mine.delete(k); } tell(k, ['v', id, 2, 0, 0, 0, 0, 0, 0].join(',')).catch(() => {}); return; }
    last.set(k, Math.max(a.t, seen ? own.t : 0));
    const b = Object.assign(hit.B, {score:info.score, grudge:info.grudge, streak:info.streak, top:info.top, guard:info.guard || hit.B.guard}), r = outcome(Object.assign(hit.A, {guard:a.guard, old:a.old}), b);
    if (!seen){ mine.set(k, b); io.bounce(k, b, hit.A); }
    // 상대에게 전해진 뒤에만 내 점수도 바꾼다
    tell(k, ['v', id, r.win, r.n, KINDS.indexOf(r.kind), r.bits, Math.round(r.power*100), r2(r.va), r2(r.vb)].join(','))
      .then(() => io.result(k, {win:r.win ? -r.win : 0, n:r.n, kind:r.kind, bits:r.bits, power:r.power, me:r.vb, them:r.va}), () => {});
  }
}
