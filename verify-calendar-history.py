"""Refresh simulations: old years survive, future cancellations don't stay live, revisions survive."""
import importlib.util,json,tempfile
from pathlib import Path
from datetime import datetime
class Clock(datetime):
 @classmethod
 def now(cls,tz=None):return cls(2026,10,22,12,tzinfo=tz)
def module(name,path):
 spec=importlib.util.spec_from_file_location(name,path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
def dump(path,data):path.write_text(json.dumps(data))
b=module('books_history_test','scripts/update-book-calendar.py')
star_fixture=b.html.fromstring('''<main>
<div class="fumetto-card"><a href="/fumetto/solo-leveling-romanzo-3"><h4>SOLO LEVELING n. 3</h4></a><p class="card-text"><small>ROMANZO</small><span class="text-secondary">02/02/2027</span></p></div>
<div class="fumetto-card"><a href="/fumetto/data-sconosciuta"><h4>Undated</h4></a><p class="card-text"><span class="text-secondary">Data da confermare</span></p></div>
<div class="fumetto-card"><a href="/fumetto/data-errata"><h4>Invalid</h4></a><p class="card-text"><span class="text-secondary">31/02/2027</span></p></div>
</main>''')
star_rows=b.parse_star_novel(star_fixture)
assert len(star_rows)==1 and star_rows[0]['date']=='2027-02-02' and star_rows[0]['kind']=='novel'
assert star_rows[0]['url']=='https://www.starcomics.com/fumetto/solo-leveling-romanzo-3'
with tempfile.TemporaryDirectory()as tmp:
 root=Path(tmp);(root/'data').mkdir();b.ROOT=root;b.datetime=Clock
 old=[]
 for key in b.SOURCES:
  for day in ['2020-01-02','2026-11-02']:old.append({'sourceId':key,'date':day,'title':key+day,'url':'https://example.com/'+key+'/'+day,'language':'EN','kind':'novel','publisher':key})
 dump(root/'data/book-calendar.json',{'updatedAt':'2026-10-01T12:00:00+02:00','sources':[],'releases':old})
 def fetch(key):
  if key=='seven-seas':raise ValueError('fixture outage')
  return [{'sourceId':key,'date':'2026-11-03','title':'Updated','url':'https://example.com/'+key+'/new','language':'EN','kind':'novel','publisher':key}]
 b.fetch=fetch;b.main();d=json.loads((root/'data/book-calendar.json').read_text());assert sum(x['date']=='2020-01-02'for x in d['releases'])==len(b.SOURCES);assert sum(x['date']=='2026-11-02'for x in d['releases'])==1
 h=json.loads((root/'data/book-calendar-history.json').read_text());assert len(h['observations'])==3*len(b.SOURCES)-1;b.main();assert len(json.loads((root/'data/book-calendar-history.json').read_text())['observations'])==3*len(b.SOURCES)-1
m=module('episodes_history_test','scripts/update-episode-calendar.py')
with tempfile.TemporaryDirectory()as tmp:
 root=Path(tmp);(root/'data').mkdir();m.ROOT=root;m.datetime=Clock
 def event(day,title):return {'date':day,'time':'12:00','start':day+'T12:00:00+02:00','title':title,'episode':'1','platform':'Test','sourceUrl':'https://www.animeclick.it/episodio/'+title,'itemId':None}
 dump(root/'library.json',{'items':[]});dump(root/'data/episode-calendar.json',{'updatedAt':'2026-10-01T12:00:00+02:00','events':[event('2020-01-02','past'),event('2026-11-02','cancelled')]})
 class Response:
  def __enter__(self):return self
  def __exit__(self,*args):pass
  def read(self):return b'fixture'
 m.urllib.request.urlopen=lambda *a,**kw:Response();m.parse=lambda *a:[event('2026-10-23','fresh')];m.main();d=json.loads((root/'data/episode-calendar.json').read_text());assert [x['title']for x in d['events']]==['past','fresh'];assert d['coverageStart']=='2020-01-02';assert len(json.loads((root/'data/episode-calendar-history.json').read_text())['observations'])==3
 # Regression: a blocked website must result in a warning/success, not stale data rewritten.
 original=(root/'data/episode-calendar.json').read_bytes()
 history=(root/'data/episode-calendar-history.json').read_bytes()
 def offline(_today):raise m.CalendarSourceUnavailable('fixture HTTP 429 and changed markup')
 m.read_current_calendar=offline
 assert m.main() is False
 assert (root/'data/episode-calendar.json').read_bytes()==original
 assert (root/'data/episode-calendar-history.json').read_bytes()==history
print('PASS: multi-year history retained, cancelled future listings removed from live calendar but archived, source outages preserved, repeated observations deduplicated.')
