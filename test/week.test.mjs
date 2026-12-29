import test from 'node:test';
import assert from 'node:assert/strict';
import { weekId, weekEnd, weekScore, addWeek, leftText, agoText, podium } from '../week.js';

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
test('점수는 0 아래로 내려가지 않고, 지난주 점수는 이번 주에 보이지 않는다', () => {
  const t = kst('2026-12-29T10:00:00'), a = addWeek(undefined, 10, t);
  assert.equal(addWeek(a, -50, t).s, 0);
  assert.equal(weekScore(a, t), 10);
  assert.equal(weekScore(a, kst('2027-01-04T00:00:00')), 0);
  assert.equal(weekEnd(t), kst('2027-01-04T00:00:00'));
});
test('남은 시간과 마지막 접속 글', () => {
  assert.equal(leftText(kst('2027-01-01T22:00:00')), '2일 2시간 남았어요');
  assert.equal(leftText(kst('2027-01-03T23:30:00')), '곧 끝나요');
  const n = kst('2026-12-29T10:00:00');
  assert.equal(agoText(n - 30e3, n), '방금 전'); assert.equal(agoText(n - 5*60e3, n), '5분 전');
  assert.equal(agoText(n - 3*3600e3, n), '3시간 전'); assert.equal(agoText(n - 50*3600e3, n), '2일 전');
});
test('금은동은 참가한 사람 수만큼만', () => {
  assert.deepEqual(podium([{uid:'x', s:5}]), {a:{u:'x', s:5}});
  assert.deepEqual(Object.keys(podium([{uid:'x', s:5}, {uid:'y', s:4}, {uid:'z', s:3}, {uid:'q', s:2}])), ['a', 'b', 'c']);
});
