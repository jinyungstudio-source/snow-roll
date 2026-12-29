// 주간 순위의 한 주는 한국 시간 월요일 0시에 시작한다
export const weekId = ms => Math.floor((Math.floor((ms + 9*3600e3)/86400e3) + 3)/7);   // 1970-01-01은 목요일
export function addWeek(week, n, ms){
  const w = weekId(ms);
  return {w, s: (week && week.w === w ? week.s : 0) + n};
}
