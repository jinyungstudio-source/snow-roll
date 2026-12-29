// 주간 순위의 한 주는 한국 시간 월요일 0시에 시작한다
const DAY = 86400e3, SHIFT = 9*3600e3 + 3*DAY;   // 1970-01-01은 목요일
export const weekId = ms => Math.floor((ms + SHIFT)/(7*DAY));
export const weekEnd = ms => (weekId(ms) + 1)*7*DAY - SHIFT;
export const weekScore = (week, ms) => week && week.w === weekId(ms) ? Math.max(0, week.s) : 0;
export function addWeek(week, n, ms){ return {w: weekId(ms), s: Math.max(0, weekScore(week, ms) + n)}; }
export function leftText(ms){
  const h = Math.ceil((weekEnd(ms) - ms)/3600e3);
  return h > 24 ? `${Math.floor(h/24)}일 ${h%24 ? h%24 + '시간 ' : ''}남았어요` : h > 1 ? `${h}시간 남았어요` : '곧 끝나요';
}
export function agoText(t, now){
  const m = Math.floor((now - t)/60e3);
  return m < 2 ? '방금 전' : m < 60 ? `${m}분 전` : m < 1440 ? `${Math.floor(m/60)}시간 전` : m < 43200 ? `${Math.floor(m/1440)}일 전` : '오래전';
}
// 끝난 주의 금·은·동. 규칙(awards)이 받는 모양 그대로
export function podium(rows){
  const o = {}; ['a', 'b', 'c'].forEach((k, i) => { if (rows[i]) o[k] = {u: rows[i].uid, s: rows[i].s}; }); return o;
}
