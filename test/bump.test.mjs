import test from 'node:test';
import assert from 'node:assert/strict';
import { outcome, createDuel, speed, LEADER, REVENGE, SHIELD, SMALL, CAP, most } from '../bump.js';
import { turning, predict, sample, sweep } from '../motion.js';

const S = o => Object.assign({t:0, x:0, y:1, z:0, vx:0, vy:0, vz:0, r:1, air:0, guard:0, grudge:0, streak:0, top:0, score:1000}, o);

test('언제나 더 빠른 쪽이 이긴다', () => {
  for (let i=0; i<5000; i++){
    const q = () => (Math.random()-.5)*50, a = S({vx:q(), vz:q()}), b = S({x:1.9, vx:q(), vz:q()}), r = outcome(a, b);
    if (r.win) assert.equal(r.win, speed(a) > speed(b) ? 1 : -1);
  }
  assert.equal(outcome(S({vx:19}), S({x:2, vx:10})).kind, 'rear');       // 달아나는 상대를 뒤에서
  assert.equal(outcome(S({vx:19}), S({x:2, vx:-10})).kind, 'head');
  assert.equal(outcome(S({vx:19}), S({x:2, vz:10})).kind, 'side');
  assert.equal(outcome(S({y:3, vx:10, vy:-9, air:1}), S({x:.6, vx:8})).kind, 'slam');
});
test('비슷하거나 스치면 점수가 오가지 않는다', () => {
  assert.equal(outcome(S({vx:12}), S({x:2, vx:-11.5})).n, 0);
  assert.equal(outcome(S({vz:18}), S({x:2, vz:12})).win, 0);
});
test('세게 부딪힐수록 많이 뺏고, 상황에 따라 더 커진다', () => {
  const n = (v, a, b) => outcome(S(Object.assign({vx:v}, a)), S(Object.assign({x:2}, b))).n, l = [4, 8, 12, 16, 20, 26].map(v => n(v));
  for (let i=1; i<l.length; i++) assert.ok(l[i] > l[i-1], l.join());
  assert.ok(l[0] < 90 && l[5] > 230, l.join());
  assert.ok(n(16, {}, {top:1}) > n(16)*1.4); assert.ok(n(16, {grudge:1}) > n(16)*1.4); assert.ok(n(16, {streak:2}) > n(16)*1.2); assert.ok(n(16, {}, {r:2}) > n(16)*1.3);
  assert.ok(outcome(S({vx:16, grudge:1}), S({x:2, r:2, top:1})).bits === (LEADER | REVENGE | SMALL));
  assert.equal(n(26, {}, {score:5}), 5); assert.equal(n(26, {}, {score:0}), 0);
  assert.ok(n(30, {grudge:1, streak:3}, {top:1, r:2}) <= 600);
  const g = outcome(S({vx:20}), S({x:2, guard:1})); assert.equal(g.n, 0); assert.equal(g.bits, SHIELD);
});
test('점수가 아무리 커도 부딪힐 때마다 값이 다르다', () => {
  const n = (v, had, a, b) => outcome(S(Object.assign({vx:v}, a)), S(Object.assign({x:2, score:had}, b))).n; let before = 0;
  for (const had of [1e3, 1e4, 1e5, 5e5, 1e6]){
    const l = [4, 8, 12, 16, 20, 26].map(v => n(v, had)), big = n(30, had, {grudge:1, streak:3}, {top:1, r:2});
    console.log(`  상대 ${had.toLocaleString()}점: 약하게 ${l[0].toLocaleString()} / 보통 ${l[3].toLocaleString()} / 세게 ${l[5].toLocaleString()} / 보너스 모두 ${big.toLocaleString()}`);
    for (let i=1; i<l.length; i++) assert.ok(l[i] > l[i-1]*1.05, l.join());
    assert.ok(n(16, had, {}, {top:1}) > l[3]*1.4 && n(16, had, {grudge:1}) > l[3]*1.4 && n(16, had, {streak:2}) > l[3]*1.2);      // 보너스 차이도 남는다
    assert.ok(big <= most(had) && big <= had*.6 && big < CAP); assert.ok(l[3] > before); before = l[3];
  }
  for (let h=1; h<3e6; h=Math.ceil(h*1.07)) assert.ok(most(h+1) >= most(h) && most(h) <= Math.max(10, h*.6 + 1) && n(30, h) <= h);
});
// 한 번 부딪힌 결과를 두 사람이 어떻게 받는지. old: 13판처럼 점수에 표시가 없는 사람, forge: 답을 고쳐 보내는 사람
async function once(sa, sb, {old, forge} = {}){
  const got = [], D = [], at = i => S({t:1000, x:i*2, vx:i ? -4 : 22, score:0});
  for (const i of [0, 1]) D[i] = createDuel({slot:() => i, now:() => 1000, at:() => at(i), info:() => ({score:[sa, sb][i], guard:0, grudge:0, streak:0, top:0, away:0}), bounce(){}, result:(k, r) => { got[i] = r; },
    send:(k, m) => { const p = m.split(','); if (old && m[0] === 'c') p[14] = Math.floor(p[14]); if (forge && m[0] === 'v') p[3] = forge; D[k].receive(i, p.join(',')); return Promise.resolve(); }});
  D[old === 'b' || forge ? 1 : 0].touch(old === 'b' || forge ? 0 : 1, at(old === 'b' || forge ? 1 : 0), at(old === 'b' || forge ? 0 : 1));
  for (let i=0; i<9; i++) await null; return got;
}
test('준 점수와 받은 점수가 같고, 옛 판이나 고친 답에도 안전하다', async () => {
  for (const had of [5, 1e3, 1e5, 1e6]){ const [w, l] = await once(300, had); assert.equal(w.n, l.n); assert.ok(w.win === 1 && l.win === -1 && l.n <= had); if (had >= 1e5) assert.ok(w.n > 10000 || had === 1e5 && w.n > 5000, String(w.n)); }
  for (const old of ['a', 'b']){ const [w, l] = await once(300, 1e6, {old}); assert.equal(w.n, 10000); assert.equal(l.n, 10000); }
  const [, l] = await once(300, 1e5, {forge:'99999'}); assert.equal(l.n, most(1e5));
  for (const had of [9000, 12000, 20000, 27000, 40000]){ const n = Math.min(10000, Math.round(had*.6)), [, o] = await once(300, had, {forge:String(n)}); assert.equal(o.n, n, had + '점'); }      // 옛 판이 정한 가장 큰 결과도 그대로 받는다
});
test('한 프레임에 지나쳐도 닿은 순간을 찾는다', () => {
  assert.ok(Math.abs(sweep({x:-5, y:0, z:0}, {x:5, y:0, z:0}, 2) - .3) < 1e-9);
  assert.equal(sweep({x:-5, y:0, z:3}, {x:5, y:0, z:3}, 2), -1);
});

// 두 사람을 지연과 시계 오차가 있는 인터넷 위에서 굴린다. 실제 게임과 같은 순서로 계산한다
function match(seed, opt){
  let z = seed*7919 + 1; const rnd = () => (z = (z*16807) % 2147483647)/2147483647;
  const lat = () => opt.lat*(.7 + .6*rnd()), mail = []; let clock = 0;
  const mk = i => {
    const a = i*Math.PI + (rnd()-.5)*2, v = 5 + rnd()*17, d = 14 + rnd()*10, p = {i, skew:(rnd()-.5)*2*opt.skew, x:Math.cos(a)*d, y:1, z:Math.sin(a)*d, r:1 + rnd()*1.5, hist:[], seen:null, prev:null, ex:0, ez:0, sent:null, sentPrev:null, sentT:-1e9, score:5000, out:[], hits:[], bounced:0};
    const b = a + Math.PI + (rnd()-.5)*.24; p.vx = Math.cos(b)*v; p.vz = Math.sin(b)*v; p.turn = (rnd()-.5)*.3; p.top = 6 + rnd()*16; return p;
  };
  const P = [mk(0), mk(1)], now = p => clock + p.skew, box = [0, 0];
  const post = (to, m) => { const t = Math.max(box[to], clock + lat()); box[to] = t; mail.push({t, to, m}); };      // 순서는 지켜진다
  const snap = p => ({t:now(p), x:p.x, y:p.y, z:p.z, vx:p.vx, vy:0, vz:p.vz, r:p.r, air:0, guard:0});
  P.forEach((p, i) => { p.duel = createDuel({slot:() => i, now:() => now(p), at:t => sample(p.hist, t), send:(k, m) => { post(k, {d:m}); return Promise.resolve(); },
    info:() => ({score:p.score, guard:0, grudge:0, streak:0, top:0, away:0}), result:(k, r) => { p.out.push(r); p.score += r.win*r.n; },
    bounce(k, me, o){ const dx = me.x-o.x, dz = me.z-o.z, d = Math.hypot(dx, dz) || .01, c = Math.max(0, -((me.vx-o.vx)*dx + (me.vz-o.vz)*dz)/d); p.vx += dx/d*(c + 3); p.vz += dz/d*(c + 3); p.bounced++; p.hits.push({t:clock, me, o}); p.sentT = -1e9; if (p.seen) p.seen = Object.assign({}, p.seen, {t:me.t, x:o.x, z:o.z, vx:o.vx - dx/d*(c + 3), vz:o.vz - dz/d*(c + 3), ax:0, az:0}); }}); });
  const track = [[], []]; let truth = 1e9, lag = 0, lagN = 0;
  return {P, async run(){
    for (clock = 0; clock < 5200; clock += 1000/60){
      for (let j=0; j<mail.length; j++) if (mail[j].t <= clock){ const {to, m} = mail.splice(j--, 1)[0], p = P[to];
        if (m.d){ p.duel.receive(1-to, m.d); await null; await null; await null; }
        else if (!p.seen || m.s.t >= p.seen.t){ const s = m.s, n = predict(s, now(p)); if (p.ox !== undefined){ p.ex = p.ox - n.x; p.ez = p.oz - n.z; } p.seen = s; } }
      const dt = 1/60; if (clock > 4200) continue;      // 남은 소식은 마저 받는다
      P.forEach((p, i) => {
        const c = Math.cos(p.turn*dt), s = Math.sin(p.turn*dt), vx = p.vx*c - p.vz*s; p.vz = p.vx*s + p.vz*c; p.vx = vx;
        const sp = Math.hypot(p.vx, p.vz), k = 1 + Math.max(-9, Math.min(9, p.top - sp))*dt/Math.max(sp, 1); p.vx *= k; p.vz *= k;
        if (rnd() < .02) p.turn = (rnd()-.5)*36/Math.max(9, sp);
        const q = {x:p.x, z:p.z}; p.x += p.vx*dt; p.z += p.vz*dt; track[i].push({t:clock, x:p.x, z:p.z, vx:p.vx, vz:p.vz});
        if (p.seen){
          const n = predict(p.seen, now(p)), e = Math.exp(-dt*12), lx = p.ox, lz = p.oz; p.ex *= e; p.ez *= e; p.ox = n.x + p.ex; p.oz = n.z + p.ez;
          const o = P[1-i]; if (clock > 500 && !p.bounced && !o.bounced){ lag = Math.max(lag, Math.hypot(p.ox - o.x, p.oz - o.z)); lagN++; }
          if (lx !== undefined){ const u = sweep({x:q.x-lx, y:0, z:q.z-lz}, {x:p.x-p.ox, y:0, z:p.z-p.oz}, p.r + p.seen.r);
            if (u >= 0 && -((p.vx-n.vx)*(p.x-p.ox) + (p.vz-n.vz)*(p.z-p.oz)) > 0){ const me = snap(p); me.t -= (1-u)*dt*1000; me.x = q.x + (p.x-q.x)*u; me.z = q.z + (p.z-q.z)*u; p.duel.touch(1-i, me, Object.assign({}, n, {x:lx + (p.ox-lx)*u, z:lz + (p.oz-lz)*u})); } }
        }
        p.hist.push(snap(p)); if (p.hist.length > 90) p.hist.shift();
        if (clock - p.sentT >= 50){ const s = snap(p), [ax, az] = turning(p.hist); s.ax = ax; s.az = az; s.x = Math.round(s.x*100)/100; s.z = Math.round(s.z*100)/100; if (p.sent){ const g = predict(p.sent, s.t); if (Math.hypot(g.x-s.x, g.z-s.z) < .08 && clock - p.sentT < 1000) return; } p.sent = s; p.sentT = clock; post(1-i, {s}); }
      });
      truth = Math.min(truth, Math.hypot(P[0].x-P[1].x, P[0].z-P[1].z) - P[0].r - P[1].r);
      await null; await null; await null;
    }
    return {truth, lag, track};
  }};
}

for (const opt of [{lat:40, skew:8}, {lat:90, skew:15}, {lat:160, skew:25}])
  test(`가상 충돌 600판, 한쪽 지연 ${opt.lat}ms`, async () => {
    let hits = 0, miss = 0, lag = 0, draws = 0;
    for (let i=1; i<=600; i++){
      const m = match(i, opt), {truth, lag:g} = await m.run(), [a, b] = m.P; lag += g;
      assert.equal(a.out.length, b.out.length, `판 ${i}: 두 사람이 받은 결과 수가 다름`);
      a.out.forEach((r, j) => { const s = b.out[j]; assert.equal(r.win, s.win ? -s.win : 0); assert.equal(r.n, s.n); assert.equal(r.kind, s.kind);
        if (r.win){ hits++; assert.equal(r.win > 0, r.me > r.them, `판 ${i}: 느린 쪽이 이김`); } else draws++; });
      assert.equal(a.score + b.score, 10000, '점수가 새거나 생기면 안 된다');
      if (a.out.length) assert.ok(truth < .8, `판 ${i}: 실제로는 ${truth.toFixed(2)}m 떨어져 있었음`);
      if (truth < -.3 && !a.out.length) miss++;
    }
    console.log(`  지연 ${opt.lat}ms: 점수가 오간 충돌 ${hits}, 무승부 ${draws}, 놓침 ${miss}, 상대 위치 오차(최대) 평균 ${(lag/600).toFixed(2)}m`);
    assert.ok(hits > 150); assert.equal(miss, 0, `놓친 충돌 ${miss}`);
  });
test('막 도착해 기록이 하나뿐이어도 그 직전 시각을 찾는다', () => {
  const h = [S({t:1000, x:5, vx:10})]; assert.ok(Math.abs(sample(h, 980).x - 4.8) < 1e-9); assert.ok(Math.abs(sample(h, 1010).x - 5.1) < 1e-9); assert.equal(sample(h, 900), null); assert.equal(sample([], 1000), null);
});
