// 계정 기록과 이 기기의 기록 가운데 무엇을 쓸지 정한다
export function parseRecord(s){
  try { const o = JSON.parse(s); return o && typeof o === 'object' && !Array.isArray(o) && Number.isFinite(o.total) ? o : null; } catch(e) { return null; }
}
// 나중에 지운 쪽이 먼저고, 그다음은 누적 점수가 큰 쪽
export const newer = (a, b) => (a.wiped||0) !== (b.wiped||0) ? (a.wiped||0) > (b.wiped||0) : a.total > b.total;
// 로그인했을 때 쓸 기록. from: 'local' | 'cloud' | 'blank'
export function pickRecord(local, cloud, uid){
  const other = !!local.uid && local.uid !== uid;   // 다른 계정이 쓰던 기기 기록은 섞지 않는다
  // 로그인한 적 없는 기기 기록은 점수로만 겨룬다
  const useCloud = !!cloud && (other || (local.uid ? newer(cloud, local) : cloud.total > local.total));
  const from = useCloud ? 'cloud' : other ? 'blank' : 'local', base = useCloud ? cloud : other ? {} : local;
  return {from, record: Object.assign({}, base, {uid, wiped: Math.max(base.wiped||0, cloud && cloud.wiped || 0)})};
}
