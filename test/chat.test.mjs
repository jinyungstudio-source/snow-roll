import test from 'node:test'; import assert from 'node:assert/strict'; import { cleanChat, CHAT_MAX } from '../chat.js';
test('평범한 말은 그대로 둔다', () => {
  for (const s of ['안녕하세요!', '보지 못했어요', '이제 자지 마', '다시 발견했다', '동시발사', '솜씨발휘 중', '미니미 귀여워', '고양이 새끼 봤어', '새끼손가락', '변신!', '점수 1,000,000점', '3.5m야', '오 ㅋㅋㅋㅋ', 'nice class', 'Essex', '👍 굿', '시발점', '<b>굵게</b>', '010', '12:30에 만나']) assert.equal(cleanChat(s), s);
});
test('욕설, 링크, 연락처를 가린다', () => {
  for (const s of ['시발', '씨1발아', '병신아', 'ㅅㅂ 뭐야', '개새끼', '이 새끼야', 'FUCK you', '존나 빨라']) assert.match(cleanChat(s), /\*\*\*/, s);
  for (const s of ['https://a.b/c', 'www.x.y', 'naver.com 와', 'open.kakao.com/o/abc', 'discord.gg/abc', 'a.b@c.com', '010-1234-5678', '010 1234 5678', '01012345678']){ const r = cleanChat(s); assert.match(r, /\(가림\)/, s); assert.doesNotMatch(r, /1234|kakao|naver|discord|@/); }
  assert.match(cleanChat('시\u200b발'), /\*\*\*/); assert.match(cleanChat('시\u0336발'), /\*\*\*/);
});
test('길이와 이상한 글자를 다듬고, 두 번 거쳐도 같다', () => {
  assert.equal(cleanChat('  가\n나\t 다  '), '가 나 다'); assert.equal(cleanChat('\u3164\u200b '), ''); assert.equal(cleanChat(null), '');
  assert.equal(cleanChat('가'.repeat(99)).length, CHAT_MAX); assert.doesNotMatch(cleanChat('가'.repeat(39) + '👍'), /[\ud800-\udbff]$/);
  for (const s of ['시발 naver.com 010-1234-5678', 'ㅅㅂ'.repeat(20), 'a.kr '.repeat(9), '안녕']){ const c = cleanChat(s); assert.equal(cleanChat(c, 80), c); assert.ok(c.length <= 80, c); assert.match(c, /^\S(.*\S)?$/); }
});
