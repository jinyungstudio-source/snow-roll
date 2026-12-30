// 공지와 새 버전 알림. 둘 다 news.json 하나로 한다. v는 index.html의 ?v= 숫자와 같아야 한다
import NEWS from './news.json';

const EVERY = 300000, SEEN = 'snowroll.news';
const valid = o => !!o && typeof o.v === 'number' && Array.isArray(o.items) && o.items.every(i => i && typeof i.t === 'string' && typeof i.d === 'string' && Array.isArray(i.b));
const idOf = o => o.items.length ? o.items[0].d + ' ' + o.items[0].t : '';

// h: { fresh 처음 온 사람인지, live 새 버전을 확인할지, changed() }
export function createNews(h){
  let data = NEWS, seen = null, last = 0;
  try { seen = localStorage.getItem(SEEN); } catch(e) {}
  const mark = () => { seen = idOf(data); try { localStorage.setItem(SEEN, seen); } catch(e) {} };
  const news = {
    get items(){ return data.items; },
    get unread(){ return seen !== idOf(data); },
    get update(){ return data.v > NEWS.v; },
    version: NEWS.v,
    read(){ mark(); h.changed(); }
  };
  async function check(){
    if (document.hidden || Date.now() - last < 60000) return; last = Date.now();
    try {
      const r = await fetch('news.json?t=' + last, {cache:'no-store'}), o = r.ok ? await r.json() : null;
      if (valid(o) && o.v >= NEWS.v){ data = o; h.changed(); }      // 배포 직후 옛 파일이 오면 무시한다
    } catch(e) {}
  }
  if (h.fresh && seen === null) mark();      // 처음 온 사람에게 지난 공지를 새 소식처럼 알리지 않는다
  if (h.live){ check(); setInterval(check, EVERY); document.addEventListener('visibilitychange', check); }
  return news;
}
