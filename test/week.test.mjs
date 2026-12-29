import test from 'node:test';
import assert from 'node:assert/strict';
import { weekId, addWeek } from '../week.js';

const kst = s => Date.parse(s + '+09:00');
test('한 주는 한국 시간 월요일 0시에 바뀐다', () => {
  const sun = weekId(kst('2027-01-03T23:59:59')), mon = weekId(kst('2027-01-04T00:00:00'));
  assert.equal(mon, sun + 1);
  assert.equal(weekId(kst('2027-01-10T23:59:59')), mon);
  assert.equal(weekId(kst('2026-12-29T10:00:00')), sun);
});
test('이번 주 점수는 쌓이고, 주가 바뀌면 0부터', () => {
  const a = addWeek(undefined, 10, kst('2026-12-29T10:00:00'));
  const b = addWeek(a, 5, kst('2027-01-03T10:00:00'));
  assert.equal(b.s, 15);
  assert.equal(addWeek(b, 7, kst('2027-01-04T01:00:00')).s, 7);
});
