// 이름 신고와 문의를 메일로 받는 구글 앱스 스크립트. 게임 페이지에는 들어가지 않는다.
// 파이어베이스 프로젝트 주인 계정으로 만들어야 신고를 읽을 수 있다. 설치 방법은 README의 "신고 메일" 참고
const TO = '여기에 신고를 받을 메일 주소';
const DB = 'https://snow-roll-default-rtdb.asia-southeast1.firebasedatabase.app';
const SITE = 'https://jinyungstudio-source.github.io/snow-roll/';
const KIND = ['', '의견', '오류', '질문'];
const REASON = ['', '욕설이나 혐오', '성적인 말', '다른 사람 사칭', '그 밖의 문제'];

// 처음 한 번만 실행한다. 10분마다 새 신고와 문의를 확인하게 하고 확인 메일을 보낸다
function setup() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('check').timeBased().everyMinutes(10).create();
  read('reports'); read('feedback');
  MailApp.sendEmail(TO, '[눈 굴리기] 신고 메일 연결됨', '이제 이름 신고나 문의가 들어오면 이 주소로 알려 드려요.');
}

function read(path) {
  const r = UrlFetchApp.fetch(DB + '/' + path + '.json', {headers: {Authorization: 'Bearer ' + ScriptApp.getOAuthToken()}, muteHttpExceptions: true});
  if (r.getResponseCode() !== 200) throw new Error('자료를 읽지 못했어요: ' + r.getContentText());
  return JSON.parse(r.getContentText()) || {};
}

function check() {
  const box = PropertiesService.getScriptProperties(), last = Number(box.getProperty('last') || 0), all = read('reports'), box2 = read('feedback'), lines = [], mail = [];
  let newest = last;
  Object.keys(all).forEach(uid => {
    const list = Object.values(all[uid]), fresh = list.filter(v => v.t > last);
    if (!fresh.length) return;
    fresh.forEach(v => { newest = Math.max(newest, v.t); });
    const why = fresh.map(v => REASON[v.r]).filter((v, i, a) => a.indexOf(v) === i).join(', ');
    lines.push('· ' + fresh[0].n + ' (' + why + ', 모두 ' + list.length + '명 신고)');
  });
  Object.keys(box2).forEach(uid => Object.values(box2[uid]).filter(v => v && v.t > last).forEach(v => {
    newest = Math.max(newest, v.t);
    mail.push('[' + KIND[v.k] + '] ' + (v.n || '이름 없음') + ' (버전 ' + v.v + ')\n' + v.m + (v.c ? '\n답장: ' + v.c : '') + (v.a ? '\n' + v.a : ''));
  }));
  if (!lines.length && !mail.length) return;
  const title = [lines.length && '이름 신고 ' + lines.length + '건', mail.length && '문의 ' + mail.length + '건'].filter(Boolean).join(', ');
  MailApp.sendEmail(TO, '[눈 굴리기] ' + title, lines.slice(0, 50).concat(mail.slice(0, 50)).join('\n\n') + '\n\n게임에 로그인해 내 정보 > 받은 신고와 문의에서 처리할 수 있어요.\n' + SITE);
  box.setProperty('last', String(newest));
}
