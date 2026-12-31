// 다른 사람의 눈덩이가 "지금" 어디 있는지 계산한다. 보내는 쪽도 같은 식을 써서, 예측이 어긋날 때만 새로 보낸다
// 상태 {t 서버 시각(ms), x,y,z, vx,vy,vz, ax,az 속도가 변하는 정도, r, air 공중인지}
export const EXTRAP = 1;      // 예측하는 최대 시간(초)
const TURN = .25, G = 24;     // 방향을 트는 힘은 잠깐만 이어진다고 본다
// 최근 0.1초 동안 속도가 어떻게 변했는지. 부딪혀 확 바뀐 것은 이어지지 않으므로 뺀다
export function turning(hist){
  const n = hist.length; if (n < 3) return [0, 0];
  const b = hist[n-1]; let i = n-2; while (i > 0 && b.t - hist[i].t < 90) i--;
  const a = hist[i], dt = (b.t - a.t)/1000; if (dt < .03 || dt > .4) return [0, 0];
  const ax = (b.vx-a.vx)/dt, az = (b.vz-a.vz)/dt; return ax*ax + az*az < 1300 ? [ax, az] : [0, 0];
}
export function predict(s, t){
  const a = Math.max(0, Math.min(EXTRAP, (t - s.t)/1000)), h = Math.min(a, TURN), k = h*a - h*h/2, ax = s.ax || 0, az = s.az || 0;
  return {t, x:s.x + s.vx*a + ax*k, z:s.z + s.vz*a + az*k, y:s.y + s.vy*a - (s.air ? G/2*a*a : 0), vx:s.vx + ax*h, vz:s.vz + az*h, vy:s.vy - (s.air ? G*a : 0), r:s.r, air:s.air};
}
// 내가 지나온 자리 가운데 시각 t의 것. 기록보다 뒤면 마지막 속도로 잇는다
export const glide = (s, t) => { const d = (t - s.t)/1000; return Object.assign({}, s, {t, x:s.x + s.vx*d, y:s.y + s.vy*d, z:s.z + s.vz*d}); };
export function sample(hist, t){
  const n = hist.length; if (!n || t < hist[0].t - 40) return null;
  if (n < 2 || t >= hist[n-1].t) return glide(hist[n-1], Math.min(t, hist[n-1].t + 250));
  let i = n-1; while (i > 0 && hist[i].t > t) i--;
  const a = hist[i], b = hist[i+1], u = Math.max(0, (t - a.t)/((b.t - a.t) || 1));
  return Object.assign({}, a, {t, x:a.x + (b.x-a.x)*u, y:a.y + (b.y-a.y)*u, z:a.z + (b.z-a.z)*u, r:a.r + (b.r-a.r)*u});
}
// 두 공이 한 프레임 사이에 움직인 길에서 처음 닿은 때(0~1). 안 닿았으면 -1
export function sweep(p, q, R){
  const dx = q.x-p.x, dy = q.y-p.y, dz = q.z-p.z, a = dx*dx + dy*dy + dz*dz, b = p.x*dx + p.y*dy + p.z*dz, c = p.x*p.x + p.y*p.y + p.z*p.z - R*R;
  if (c <= 0) return 0; if (a < 1e-9 || b >= 0) return -1;
  const D = b*b - a*c; if (D < 0) return -1; const u = (-b - Math.sqrt(D))/a; return u <= 1 ? u : -1;
}
