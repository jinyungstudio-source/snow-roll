import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.location = {hostname:'x', search:''};
const { nameError, nameKey, cleanName } = await import('../shared.js');

test('쓸 수 있는 이름', () => { for (const n of ['민수', '눈토끼7', '포근한 고드름', 'Snow Ball']) assert.equal(nameError(n), '', n); });
test('쓸 수 없는 이름', () => { for (const n of ['', '가', 'a.b', '<b>x', 'ㅋㅋ', '가  나', '운영자', '눈 덩이', '시 발', 'F u c k', '열글자가넘는아주긴이름']) assert.notEqual(nameError(n), '', n); });
test('띄어쓰기와 대소문자만 다르면 같은 이름', () => { assert.equal(nameKey('Snow Ball x'), nameKey('snowballX')); });
test('방에서 받은 이름은 안전한 글자만 남긴다', () => { assert.equal(cleanName('<i>가.나'), 'i가나'); assert.equal(cleanName('...'), '눈덩이'); assert.equal(cleanName(null), '눈덩이'); });
