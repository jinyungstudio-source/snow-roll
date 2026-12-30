import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
globalThis.location = {hostname:'', search:''};
const { idError, pwError } = await import('../shared.js');
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8'), news = JSON.parse(readFileSync(new URL('../news.json', import.meta.url), 'utf8'));

test('공지의 버전과 index.html의 ?v= 숫자가 같다', () => assert.equal(+/game\.bundle\.js\?v=(\d+)/.exec(html)[1], news.v));
test('공지는 최신 글이 먼저고 빈 글이 없다', () => {
  assert.ok(news.items.length); let last = '9999-99-99';
  for (const i of news.items){ assert.match(i.d, /^\d{4}-\d{2}-\d{2}$/); assert.ok(i.d <= last); last = i.d; assert.ok(i.t && i.b.length && i.b.every(x => typeof x === 'string' && x)); }
});
test('아이디와 비밀번호 확인', () => {
  for (const s of ['snow', 'abc123', '1234']) assert.equal(idError(s), '');
  for (const s of ['', 'abc', 'Snow', '눈토끼', 'a b c d', 'a@b.com', 'a'.repeat(17)]) assert.notEqual(idError(s), '');
  assert.equal(pwError('snowball99', 'snow'), '');
  for (const p of ['1234567', '12345678', 'aaaaaaaa', 'PASSWORD', 'snowroll1']) assert.notEqual(pwError(p, 'snowroll1'), '');
});
