(()=>{'use strict';
const $=id=>document.getElementById(id);
const series={anteprima:'Anteprima',direct:'Direct'};
const publishers={anteprima:'Panini Comics',direct:'J-POP / Edizioni BD'};
const hosts=new Set(['catalogodirect.com','www.catalogodirect.com','www.papersera.net','papersera.net','www.mangacomicsmarket.it','mangacomicsmarket.it','engine.mangacomicsmarket.it','webmail.mangacomicsmarket.it']);
const search=$('yc-search'),s=$('yc-series'),order=$('yc-order'),pdf=$('yc-pdf'),list=$('yc-list'),status=$('yc-status'),more=$('yc-more');
let entries=[],limit=20;
const norm=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const make=(tag,cls,label)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(label!==undefined)n.textContent=label;return n};
function safe(input){
 try{const u=new URL(input);return u.protocol==='https:'&&hosts.has(u.hostname)&&!u.username&&!u.password&&!u.search&&!u.hash?u.href:null}catch{return null}
}
function displayDate(value){
 if(!/^\d{4}-\d{2}(-\d{2})?$/.test(value||''))return '';
 const month=value.length===7, date=new Date(value+(month?'-15':'')+'T12:00:00Z');
 if(Number.isNaN(date.valueOf()))return '';
 return new Intl.DateTimeFormat('it-IT',{timeZone:'Europe/Rome',year:'numeric',month:'long',...(month?{}:{day:'numeric'})}).format(date);
}
const orderDate=e=>e.released||e.firstSeen||'';
function byDate(a,b){return orderDate(b).localeCompare(orderDate(a))||b.number-a.number||a.series.localeCompare(b.series)}
function link(to,name,primary){
 const href=safe(to);if(!href)return null;
 const a=make('a',primary?'yc-primary':null,name);
 a.href=href;a.target='_blank';a.rel='noopener noreferrer';
 return a;
}
function row(e,latest=false){
 const box=make('article','nl-card yc-row');
 if(!latest)box.id=e.series+'-'+e.number;
 const text=make('div'), head=make('h3',null,series[e.series]+' '+e.number);
 const d=displayDate(e.released)||('Segnalato il '+displayDate(e.firstSeen));
 text.append(head,make('p','yc-date',publishers[e.series]+' · '+d));
 const actions=make('div','yc-actions');
 for(const item of [link(e.pdf,'Apri PDF ↗',true),link(e.view,'Sfoglia online ↗',!e.pdf),link(e.alternatePdf,'PDF con link ↗',false)]){
   if(!item)continue;item.setAttribute('aria-label',item.textContent+' '+series[e.series]+' '+e.number);actions.append(item);
 }
 const source=link(e.source,e.provider+' ↗',false);if(source&&!latest)actions.append(source);
 box.append(text,actions);return box;
}
function render(){
 const terms=norm(search.value.trim()).split(/\s+/).filter(Boolean);
 const result=entries.filter(e=>(s.value==='all'||e.series===s.value)&&(!pdf.checked||e.pdf)&&terms.every(t=>norm([series[e.series],e.number,publishers[e.series],displayDate(e.released),e.released||'',e.firstSeen||''].join(' ')).includes(t)));
 if(order.value==='oldest')result.sort((a,b)=>-byDate(a,b));
 else if(order.value==='number')result.sort((a,b)=>b.number-a.number||byDate(a,b));
 else result.sort(byDate);
 list.replaceChildren(...result.slice(0,limit).map(e=>row(e)));
 status.textContent=result.length ? `${result.length} numeri · ${Math.min(result.length,limit)} visualizzati` : 'Nessun numero trovato. Prova a cambiare ricerca o filtri.';
 more.hidden=result.length<=limit;
}
$('yc-controls').addEventListener('submit',e=>e.preventDefault());
for(const [el,event] of [[search,'input'],[s,'change'],[order,'change'],[pdf,'change']])el.addEventListener(event,()=>{limit=20;render()});
more.addEventListener('click',()=>{limit+=20;render()});
fetch('data/yume-cataloghi.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('catalogo');return r.json()}).then(data=>{
 const ids=new Set();
 entries=(data.entries||[]).filter(e=>{
  const id=e.series+'-'+e.number;
  if(!Object.hasOwn(series,e.series)||!Number.isInteger(e.number)||ids.has(id)||(!safe(e.pdf)&&!safe(e.view)))return false;
  e.pdf=safe(e.pdf);e.view=safe(e.view);ids.add(id);return true;
 });
 const latest=Object.keys(series).map(name=>entries.filter(e=>e.series===name).sort((a,b)=>b.number-a.number||byDate(a,b))[0]).filter(Boolean);
 $('yc-latest').replaceChildren(...latest.map(e=>row(e,true)));
 if(displayDate(data.updatedOn))$('yc-updated').textContent='Ultima aggiunta o modifica: '+displayDate(data.updatedOn);
 const hit=(location.hash.match(/^#((?:anteprima|direct)-[0-9]+)$/)||[])[1];
 if(entries.some(e=>e.series+'-'+e.number===hit)){
  const issue=entries.find(e=>e.series+'-'+e.number===hit);
  s.value=issue.series;search.value=String(issue.number);
 }
 render();
 if(hit)$(hit)?.scrollIntoView();
}).catch(()=>{status.textContent='L’archivio non è disponibile. Puoi usare i collegamenti alle fonti qui sotto.'});
})();
