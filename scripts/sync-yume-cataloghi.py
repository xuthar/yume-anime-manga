#!/usr/bin/env python3
"""Index public catalog links only; do not mirror PDFs or inspect private accounts."""
import argparse
import concurrent.futures
import datetime as dt
import json
import re
import sys
import unicodedata
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import quote, urljoin, urlsplit, urlunsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener
from zoneinfo import ZoneInfo

DIRECT='https://catalogodirect.com/'
DIRECT_POSTS=DIRECT+'wp-json/wp/v2/posts?per_page=100&_fields=date,slug,title'
PAPERS='https://www.papersera.net/wp/anteprima-panini/'
MARKET='https://www.mangacomicsmarket.it/page/cataloghi'
HOSTS={'catalogodirect.com','www.catalogodirect.com','www.papersera.net','papersera.net',
       'www.mangacomicsmarket.it','mangacomicsmarket.it','engine.mangacomicsmarket.it',
       'webmail.mangacomicsmarket.it'}
MONTHS='gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre'.split()

def allowed(url):
    try:
        p=urlsplit(url)
        return p.scheme=='https' and p.hostname in HOSTS and not p.username and not p.password and p.port in (None,443)
    except ValueError:
        return False

class Redirect(HTTPRedirectHandler):
    def redirect_request(self,req,fp,code,msg,headers,newurl):
        if not allowed(newurl):
            raise ValueError('Redirect esterno non previsto')
        return super().redirect_request(req,fp,code,msg,headers,newurl)

OPENER=build_opener(Redirect())

def request(url, prefix=False):
    if not allowed(url):
        raise ValueError('Dominio non consentito')
    headers={'User-Agent':'YumeCatalogIndex/1.0 (public catalog links)'}
    if prefix:headers['Range']='bytes=0-63'
    with OPENER.open(Request(url,headers=headers),timeout=14) as res:
        if prefix:return res.read(64).startswith(b'%PDF-')
        raw=res.read(3500001)
        if len(raw)>3500000:raise ValueError('Indice troppo grande')
        return raw.decode(res.headers.get_content_charset() or 'utf-8',errors='replace')

def clean(base,href,kind=''):
    p=urlsplit(urljoin(base,href))
    if not allowed(p.geturl()):return None
    if kind=='pdf' and not p.path.lower().endswith('.pdf'):return None
    return urlunsplit(('https',p.hostname,quote(p.path,safe='/%-_.~'),'', ''))

class Links(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links=[]; self.href=None; self.label=[]; self.summary=None; self.year=None
    def handle_starttag(self,tag,attrs):
        if tag=='summary':self.summary=[]
        if tag=='a':self.href=dict(attrs).get('href');self.label=[]
    def handle_data(self,data):
        if self.summary is not None:self.summary.append(data)
        if self.href is not None:self.label.append(data)
    def handle_endtag(self,tag):
        if tag=='summary' and self.summary is not None:
            label=' '.join(''.join(self.summary).split())
            if re.fullmatch(r'20[0-9]{2}',label):self.year=int(label)
            self.summary=None
        if tag=='a' and self.href is not None:
            label=' '.join(''.join(self.label).split())
            self.links.append((label,self.href,self.year))
            self.href=None

def parse(body):
    p=Links();p.feed(body);p.close();return p.links

def pdf_label(s):
    return ''.join(c for c in unicodedata.normalize('NFKD',s.lower()) if not unicodedata.combining(c))

def parse_papers(payload):
    rows={}
    for title,href,year in parse(payload):
        m=re.fullmatch(r'('+'|'.join(MONTHS)+r')\s*[-–—]\s*(\d{3})',pdf_label(title))
        url=clean(PAPERS,href,'pdf')
        if not m or not year or not url:continue
        n=int(m[2])
        rows[n]={'series':'anteprima','number':n,'released':f'{year}-{MONTHS.index(m[1])+1:02d}',
                 'pdf':url,'source':PAPERS,'format':'pdf','provider':'Papersera'}
    return rows

def parse_market(payload):
    pdfs={};views={}
    for title,href,_ in parse(payload):
        m=re.fullmatch(r'anteprima\s+(\d{3})\s+catalogo completo',title.casefold())
        if m and (u:=clean(MARKET,href,'pdf')):pdfs[int(m[1])]=u
        m=re.fullmatch(r'/catalogo/anteprima/anteprima-(\d{3})/?',urlsplit(href).path)
        if m and (u:=clean(MARKET,href)):views[int(m[1])]=u
    return pdfs,views

def parse_direct(page):
    found={}
    for _,href,_ in parse(page):
        url=clean(DIRECT,href,'pdf')
        if not url:continue
        m=re.search(r'/direct[-_ ]?(\d{2,3})(?:[-_][\w -]+)?\.pdf$',url,re.I)
        if m:found[int(m[1])]=url
    return found

def direct_rows(request_fn, old):
    posts=json.loads(request_fn(DIRECT_POSTS))
    if not isinstance(posts,list):raise ValueError('Forma indice Direct inattesa')
    date_by={}
    for p in posts:
        m=re.fullmatch(r'DIRECT\s+(\d{2,3})',p.get('title',{}).get('rendered','').strip(),re.I)
        date=str(p.get('date',''))[:10]
        if m and re.fullmatch(r'20\d\d-\d\d-\d\d',date):date_by[int(m[1])]=date
    pages=[DIRECT] if old else [DIRECT,DIRECT+'page/2/',DIRECT+'page/3/']
    pdfs={}
    for p in pages:
        pdfs.update(parse_direct(request_fn(p)))
    if not pdfs or not date_by:raise ValueError('Nessuna uscita Direct riconosciuta')
    rows={}
    for n,u in pdfs.items():
        existing=old.get(('direct',n),{})
        date=date_by.get(n) or existing.get('released')
        if date:rows[n]={'series':'direct','number':n,'released':date,
                         'pdf':u,'source':DIRECT,'format':'pdf','provider':'Edizioni BD'}
    return rows

def verify_new(more,old,fn,strict):
    pending={k:v for k,v in more.items() if v.get('pdf') and (
        (k in old and v['pdf']!=old[k].get('pdf')) or (k not in old and strict))}
    # Only request a PDF prefix on changed/new links, capped for routine checks.
    def check(url):
        try:return bool(fn(url,True))
        except (OSError,ValueError):return False
    if not pending:return set()
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        return {key for key,ok in zip(pending,pool.map(check,(e['pdf'] for e in pending.values()))) if not ok}

def synchronize(path, verify_initial=False, request_fn=request, today=None):
    today=today or dt.datetime.now(ZoneInfo('Europe/Rome')).date().isoformat()
    raw=json.loads(path.read_text(encoding='utf-8')) if path.exists() else {'version':1,'entries':[]}
    old={(e['series'],e['number']):e for e in raw['entries']}
    if len(old)!=len(raw['entries']):raise ValueError('Duplicati nell’archivio corrente')
    fresh={}; errors=[]
    try:
        for n,e in direct_rows(request_fn,old).items():fresh['direct',n]=e
    except (OSError,ValueError) as err:errors.append(f'Direct: {err}')
    try:
        papers=parse_papers(request_fn(PAPERS))
        if not papers:raise ValueError('Nessun numero riconosciuto')
    except (OSError,ValueError) as err:
        errors.append(f'Papersera: {err}');papers={}
    try:extra,views=parse_market(request_fn(MARKET))
    except (OSError,ValueError) as err:
        errors.append(f'MangaComicsMarket: {err}');extra,views={},{}
    for n in set(papers) | set(extra) | set(views):
        before=old.get(('anteprima',n),{})
        e=papers.get(n,dict(before))
        if not e:
            e={'series':'anteprima','number':n,'firstSeen':today,'source':MARKET,'provider':'MangaComicsMarket'}
        if n in extra:
            if not e.get('pdf'):
                e.update(pdf=extra[n],format='pdf')
            elif extra[n]!=e['pdf']:
                e['alternatePdf']=extra[n]
        if n in views:e['view']=views[n]
        if not e.get('format') and e.get('view'):e['format']='online'
        if e.get('format'):fresh['anteprima',n]=e
    for key in verify_new(fresh,old,request_fn,bool(old) or verify_initial):
        entry=fresh[key]
        if key in old:
            fresh[key]=old[key]
        elif entry.get('view'):
            entry.pop('pdf',None);entry.pop('alternatePdf',None);entry['format']='online'
        else:
            del fresh[key]
        errors.append(f'PDF non verificabile: {key[0]} {key[1]}')
    if not fresh:raise RuntimeError('Nessuna fonte utile; archivio lasciato intatto: '+'; '.join(errors))
    merged={**old,**fresh}
    for key, entry in merged.items():
        if key!=(entry['series'],entry['number']) or entry['series'] not in ('direct','anteprima'):raise ValueError('Voce non valida')
        for field in ('pdf','alternatePdf','source','view'):
            if field in entry and not allowed(entry[field]):raise ValueError('URL non valido')
    entries=sorted(merged.values(),key=lambda e:(e.get('released',e.get('firstSeen','')),e['number'],e['series']),reverse=True)
    for problem in errors:print('Avviso:', problem,file=sys.stderr)
    if not old or merged!=old:
        path.parent.mkdir(parents=True,exist_ok=True)
        path.write_text(json.dumps({'version':1,'updatedOn':today,'entries':entries},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(f'{len(entries)} numeri · {len(set(merged)-set(old))} nuovi · {len(errors)} avvisi')
    return entries

if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('--output',type=Path,default=Path('data/yume-cataloghi.json'))
    cli.add_argument('--verify-initial',action='store_true')
    args=cli.parse_args()
    synchronize(args.output,args.verify_initial)
