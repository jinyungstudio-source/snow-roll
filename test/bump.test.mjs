import test from 'node:test';
import assert from 'node:assert/strict';
import { judge, loot } from '../bump.js';

test('상대에게 더 빠르게 달려든 쪽이 이긴다', () => {
  assert.equal(judge(10, 2), 1);
  assert.equal(judge(2, 10), -1);
  assert.equal(judge(8, 6), 0);      // 비슷하면 무승부
  assert.equal(judge(1, -9), 1);     // 달아나는 상대를 뒤에서 받음
});
test('10%, 1등은 20%, 최소 20점, 가진 만큼까지, 한 번에 500점(1등 1000점)까지', () => {
  assert.equal(loot(1000, false), 100);
  assert.equal(loot(1000, true), 200);
  assert.equal(loot(50, false), 20);
  assert.equal(loot(7.9, false), 7);
  assert.equal(loot(0, true), 0);
  assert.equal(loot(90000, false), 500);
  assert.equal(loot(90000, true), 1000);
});
