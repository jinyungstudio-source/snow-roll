import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRecord, newer, pickRecord } from '../record.js';

test('깨진 값이나 기록이 아닌 값은 버린다', () => {
  for (const v of [null, undefined, '', '{', '[1]', '5', '"a"', '{"total":"많이"}']) assert.equal(parseRecord(v), null, String(v));
  assert.equal(parseRecord('{"total":10}').total, 10);
});
test('누적 점수가 큰 쪽이 새 기록이다', () => {
  assert.equal(newer({total:20}, {total:10}), true);
  assert.equal(newer({total:10}, {total:20}), false);
  assert.equal(newer({total:10}, {total:10}), false);
});
test('나중에 지운 기록이 점수보다 먼저다', () => {
  assert.equal(newer({total:0, wiped:5}, {total:999}), true);
  assert.equal(newer({total:999}, {total:0, wiped:5}), false);
});
const from = (l, c) => pickRecord(l, c, 'a').from;
test('로그인 없이 한 기록은 계정 기록과 점수로만 겨룬다', () => {
  assert.equal(from({total:50}, null), 'local');
  assert.equal(from({total:50}, {total:10}), 'local');
  assert.equal(from({total:10}, {total:50}), 'cloud');
  const r = pickRecord({total:1000}, {total:0, wiped:5}, 'a');
  assert.equal(r.from, 'local'); assert.equal(r.record.wiped, 5); assert.equal(r.record.uid, 'a');
});
test('같은 계정의 기기 기록은 점수로 겨루되, 지운 기록은 되살리지 않는다', () => {
  assert.equal(from({total:70, uid:'a'}, {total:50}), 'local');
  assert.equal(from({total:999, uid:'a'}, {total:0, wiped:5, uid:'a'}), 'cloud');
});
test('다른 계정의 기기 기록은 섞지 않는다', () => {
  assert.equal(from({total:999, uid:'b'}, {total:5}), 'cloud');
  const r = pickRecord({total:999, uid:'b', wiped:9}, null, 'a');
  assert.equal(r.from, 'blank'); assert.deepEqual(r.record, {uid:'a', wiped:0});
});
