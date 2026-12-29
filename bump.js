// 부딪혔을 때 점수 뺏기 규칙. a, b는 각자 상대 쪽으로 달려든 속도
export const judge = (a, b) => a - b > 3 ? 1 : b - a > 3 ? -1 : 0;
// 10%, 1등이면 20%. 주간 순위가 한 번에 뒤집히지 않게 위아래를 막아 둔다
export function loot(score, leader){
  return Math.min(Math.floor(score), leader ? 1000 : 500, Math.max(20, Math.round(score*(leader ? .2 : .1))));
}
