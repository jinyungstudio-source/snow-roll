// 부딪혔을 때 점수 뺏기 규칙. a, b는 각자 상대 쪽으로 달려든 속도
export const judge = (a, b) => a - b > 3 ? 1 : b - a > 3 ? -1 : 0;
export function loot(score, leader){
  return Math.min(Math.floor(score), Math.max(20, Math.round(score*(leader ? .2 : .1))));
}
