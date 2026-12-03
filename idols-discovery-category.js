/* Research-backed Yume editorial index. No scraped or invented photos.
   Independent of Wikidata query availability; no adult previews before acknowledgment. */
(()=>{
'use strict';
const catalogSelection=new URLSearchParams(location.search).get('section');
if(document.body.classList.contains('idol-catalog-page')&&['actors','voice','jpopwiki'].includes(catalogSelection))return;

const data=window.YumeIdolsDiscovery;
if(!data)return;
const $=id=>document.getElementById(id),root=$('idols-discover');if(!root)return;
const input=$('discovery-search'),list=$('discovery-list'),summary=$('discovery-summary'),more=$('discovery-more'),ageDialog=$('discovery-age-dialog'),photoOnly=$('discovery-photo-only'),platformSelect=$('discovery-platform'),countrySelect=$('discovery-country');
const gate=$('discovery-age-enter'),cancel=$('discovery-age-back');
const adultCats=new Set(['jav','adult','onlyfans']);
const labels={all:'Tutte',music:'Idol musicali',groups:'Gruppi idol',gravure:'Gravure',fashion:'Modelli',creators:'Creator / Social',cosplay:'Cosplay',vtuber:'VTuber',jav:'JAV 18+',adult:'AV / Porno · Asia 18+',onlyfans:'Creator · Asia 18+'};
const photoFiles={
 'Asuka Kishi':'Kindai Mahjong Swimsuit Festival (April 27, 2024)051727MC.jpg',
 'Sayaka Isoyama':'Sayaka Isoyama 2012.jpg',
 'Ayu Hazaki':'Fresh Festival 2023 in Shirakobato Water Park IMG 1038.jpg',
 'Ai Shinozaki':'Shinozaki Ai, Japanese gravure idol 5.jpg',
 'Miku Tanaka':'Miku Tanaka SOS47.jpg',
 'Enako':'Enako as Snow Miku giving heart hand gesture in Bangkok (8433706089).jpg',
 'Nashiko Momotsuki':'Ready Player One Japan Premiere Red Carpet Momotsuki Nashiko (41604487721).jpg'
};
const verifiedIds=Object.fromEntries(data.verified.map(x=>[x.name,x.q]));
const birthday={
 'Shirakami Fubuki':'5 ottobre','Moona Hoshinova':'15 febbraio',
 'Mizumiya Su':'16 giugno','Kikirara Vivi':'27 agosto','Koganei Niko':'25 luglio',
 'AZKi':'1 luglio','Isaki Riona':'29 maggio','Gigi Murin':'18 ottobre',
 'Takanashi Kiara':'6 luglio','Aki Rosenthal':'17 febbraio','Omaru Polka':'30 gennaio',
 'Kaela Kovalskia':'30 agosto','Raora Panthera':'11 maggio'
};

const idolRosterX={
 'あいす':'ice_icol','心花りり':'iLiFE_riri','若葉のあ':'iLiFE_wakaba','虹羽みに':'iLiFE_mini',
 '福丸うさ':'iLiFE_fukumaru','小熊まむ':'iLiFE_koguma','空詩かれん':'iLiFE_karen','純嶺みき':'iLiFE_sumire','真守みゅう':'iLiFE_mew',
 '恋星はるか':'Haru_nonfic','こるね':'colne_icol','海まりん':'Marin_nonfic','永月十華':'Touka_nonfic','砂糖みるく':'Milk_nonfic','水瀬ぴあの':'Piano_nonfic',
 '白石まゆみ':'mayumi_ss1227','塩川莉世':'rise_ss0731','音井結衣':'yui_ss0109','奥田彩友':'ayu_ss0107','栗田なつか':'natsuka_ss0719',
 '白雪姫乃':'hime_Ill','蒼井叶':'kanau_Ill','紫ノ色':'shiki_Ill','森 緑藻':'mori_Ill',
 'MiKiNA':'mikina_ExWHYZ','MAYU':'mayu_ExWHYZ','MAHO':'maho_ExWHYZ','YU-Ki':'yu_ki_ExWHYZ'
};
const idolBirthdays={
 'あいす':'23 gennaio','心花りり':'19 maggio','若葉のあ':'7 luglio','虹羽みに':'2 marzo',
 '福丸うさ':'26 gennaio','小熊まむ':'23 novembre','空詩かれん':'10 luglio','純嶺みき':'12 aprile','真守みゅう':'6 ottobre',
 '恋星はるか':'7 ottobre','こるね':'23 aprile','海まりん':'29 dicembre','永月十華':'1 ottobre','砂糖みるく':'5 novembre','水瀬ぴあの':'10 agosto',
 '白石まゆみ':'27 dicembre','塩川莉世':'31 luglio','音井結衣':'9 gennaio','奥田彩友':'7 gennaio','栗田なつか':'19 luglio',
 '白雪姫乃':'20 settembre','蒼井叶':'9 novembre','紫ノ色':'6 aprile','森 緑藻':'14 novembre',
 'MiKiNA':'18 marzo','MAYU':'16 aprile','MAHO':'1 giugno','YU-Ki':'10 dicembre'
};
const editorialBirth={
 '吉井明子':'15/10/1980','小野真弓':'12/03/1981','水原ゆき':'14/12/1987'
};
const officialSocial={
 'MIU':[['Instagram · ME:I official','https://www.instagram.com/official_me_i_/'],['X · ME:I official','https://x.com/official__ME_I_'],['TikTok · ME:I official','https://www.tiktok.com/@official_me_i_'],['YouTube · ME:I official','https://www.youtube.com/@official_me_i_']],
 'MOMONA':[['Instagram · ME:I official','https://www.instagram.com/official_me_i_/'],['X · ME:I official','https://x.com/official__ME_I_'],['TikTok · ME:I official','https://www.tiktok.com/@official_me_i_'],['YouTube · ME:I official','https://www.youtube.com/@official_me_i_']],
 'AYANE':[['Instagram · ME:I official','https://www.instagram.com/official_me_i_/'],['X · ME:I official','https://x.com/official__ME_I_'],['TikTok · ME:I official','https://www.tiktok.com/@official_me_i_'],['YouTube · ME:I official','https://www.youtube.com/@official_me_i_']],
 'KEIKO':[['Instagram · ME:I official','https://www.instagram.com/official_me_i_/'],['X · ME:I official','https://x.com/official__ME_I_'],['TikTok · ME:I official','https://www.tiktok.com/@official_me_i_'],['YouTube · ME:I official','https://www.youtube.com/@official_me_i_']],
 'RINON':[['Instagram · ME:I official','https://www.instagram.com/official_me_i_/'],['X · ME:I official','https://x.com/official__ME_I_'],['TikTok · ME:I official','https://www.tiktok.com/@official_me_i_'],['YouTube · ME:I official','https://www.youtube.com/@official_me_i_']],
 'SUZU':[['Instagram · ME:I official','https://www.instagram.com/official_me_i_/'],['X · ME:I official','https://x.com/official__ME_I_'],['TikTok · ME:I official','https://www.tiktok.com/@official_me_i_'],['YouTube · ME:I official','https://www.youtube.com/@official_me_i_']],
 'TSUZUMI':[['Instagram · ME:I official','https://www.instagram.com/official_me_i_/'],['X · ME:I official','https://x.com/official__ME_I_'],['TikTok · ME:I official','https://www.tiktok.com/@official_me_i_'],['YouTube · ME:I official','https://www.youtube.com/@official_me_i_']],
 'Asuka Kishi':[['Instagram','https://www.instagram.com/aspoo02/'],['X','https://x.com/asupons02']],
 'Sayaka Isoyama':[['Instagram','https://www.instagram.com/sayakaisoyama/'],['X','https://x.com/sayaka23isoyama']],
 'Enako':[['Instagram','https://www.instagram.com/enakorin/']],
 'Ayu Hazaki':[['Instagram','https://www.instagram.com/ayu_photo_18/'],['X','https://x.com/ayu_hazaki']],
 '吉井明子':[['Instagram','https://www.instagram.com/akiko_yoshii_sunny_rain/']],
 '小野真弓':[['Instagram','https://www.instagram.com/hanaharuaroi/']],
 '水原ゆき':[['X','https://x.com/12yuchan14'],['Instagram','https://www.instagram.com/12yuchan14/']],
 'Miku Tanaka':[['X','https://x.com/miku_monmon3939']],
 'Nashiko Momotsuki':[['Instagram','https://www.instagram.com/nashiko_cos/']]
};
Object.assign(officialSocial,{
 '月足 天音':[['X · ufficiale','https://x.com/amane_fz1026'],['Instagram · ufficiale','https://www.instagram.com/am1026_official/'],['TikTok · ufficiale','https://www.tiktok.com/@am1026_official'],['YouTube · ufficiale','https://www.youtube.com/channel/UCYH_GZdDHYrrh_8iQOi4P0g']],
 '鎮西 寿々歌':[['X · ufficiale','https://x.com/suzuka_fz1124'],['Instagram · ufficiale','https://www.instagram.com/tarasuzuka24/'],['TikTok · ufficiale','https://www.tiktok.com/@oooooossssss24'],['YouTube · ufficiale','https://www.youtube.com/@おすずのあいまいにぃ/videos']],
 '櫻井 優衣':[['X · ufficiale','https://x.com/yui_fz0221'],['Instagram · ufficiale','https://www.instagram.com/yui.sakurai_7/'],['TikTok · ufficiale','https://www.tiktok.com/@sakuraiyui2']],
 '仲川 瑠夏':[['X · ufficiale','https://x.com/luna_fz0703'],['Instagram · ufficiale','https://www.instagram.com/luna_7373/'],['TikTok · ufficiale','https://www.tiktok.com/@luna_luna073']],
 '真中 まな':[['X · ufficiale','https://x.com/manafy_fz0422'],['Instagram · ufficiale','https://www.instagram.com/manafy_baby/'],['TikTok · ufficiale','https://www.tiktok.com/@manafy_fz0422']],
 '松本 かれん':[['X · ufficiale','https://x.com/karen_fz0328'],['Instagram · ufficiale','https://www.instagram.com/__matsumotokaren/'],['TikTok · ufficiale','https://www.tiktok.com/@__matsumotokaren']],
 '早瀬 ノエル':[['X · ufficiale','https://x.com/noel_fz1229'],['Instagram · ufficiale','https://www.instagram.com/noel_hayase/'],['TikTok · ufficiale','https://www.tiktok.com/@hysnl1229'],['YouTube · ufficiale','https://www.youtube.com/channel/UCRMZBDvn6YRX12YQb7NR59A']],
 '福山梨乃':[['X · ufficiale','https://x.com/rino_ct1224'],['Instagram · ufficiale','https://www.instagram.com/rinomaru_/'],['TikTok · ufficiale','https://www.tiktok.com/@rinomaru_']],
 '桐原美月':[['X · ufficiale','https://x.com/mizuki_ct0221'],['Instagram · ufficiale','https://www.instagram.com/kirihara_mizuki/'],['TikTok · ufficiale','https://www.tiktok.com/@kirihara_mizuki']],
 '南なつ':[['X · ufficiale','https://x.com/natsu_ct0317'],['Instagram · ufficiale','https://www.instagram.com/nattanntan/'],['TikTok · ufficiale','https://www.tiktok.com/@nattanntan']],
 '小川奈々子':[['X · ufficiale','https://x.com/nachico_ct1001'],['Instagram · ufficiale','https://www.instagram.com/__nchisan__/'],['TikTok · ufficiale','https://www.tiktok.com/@__nachisan__']],
 '立花琴未':[['X · ufficiale','https://x.com/kotomi_ct0525'],['Instagram · ufficiale','https://www.instagram.com/kotomi_5chan/'],['TikTok · ufficiale','https://www.tiktok.com/@kotomi_5chan']],
 '宮野静':[['X · ufficiale','https://x.com/shizuka_ct0530'],['Instagram · ufficiale','https://www.instagram.com/miyano_shizuka'],['TikTok · ufficiale','https://www.tiktok.com/@miyano_shicha']],
 '村川緋杏':[['X · ufficiale','https://x.com/bibian_ct1203'],['Instagram · ufficiale','https://www.instagram.com/murakawabibiann/'],['TikTok · ufficiale','https://www.tiktok.com/@murakawabibiann'],['YouTube · ufficiale','https://www.youtube.com/@murakawabibiann']]
});
const normalize=x=>String(x||'').normalize('NFKC').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const make=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const link=(title,url,cls='')=>{const a=make('a',cls,title);a.href=url;a.rel='noopener noreferrer';a.target='_blank';return a};
const adultEnabled=()=>{try{return sessionStorage.getItem('yume-idols-adult-18')==='yes'}catch{return false}};
let active='all',limit=48,pending=null;
const dedup=new Map();
// Apply the newest first-party social observation after older catalogue supplements.
const publicSocialRows=window.YumePublicSocialRows||[];
const socialKey=s=>normalize(s).replace(/[\s・･._\-'’]/g,'');
const catalogPeople=data.people.map(p=>{
 const row=publicSocialRows.find(r=>[r.name,r.alternate,...r.aliases].filter(Boolean).some(n=>socialKey(n)===socialKey(p.name)||socialKey(n)===socialKey(p.alternate)));
 if(!row)return p;
 const instagram=row.instagram?'https://www.instagram.com/'+row.instagram+'/':null;
 const verifiedSocials=[...new Map([...(p.verifiedSocials||[]),...(instagram?[['Instagram',instagram]]:[]),...row.links].map(pair=>[pair[1],pair])).values()];
 return {...p,editorialBio:row.editorialBio,verifiedSocials,socialCheckedAt:'2026-11-14',socialProfileSource:instagram||row.links[0]?.[1],instagramProfile:instagram||p.instagramProfile,instagramHandle:row.instagram||p.instagramHandle,instagramPost:row.post?'https://www.instagram.com/p/'+row.post+'/':p.instagramPost};
});
for(const p of catalogPeople){
 const key=normalize(p.name);
 if(dedup.has(key)){const prev=dedup.get(key);
 prev.categories.add(p.category);
 if(!prev.sources.some(s=>s.url===p.source))prev.sources.push({url:p.source,label:p.sourceLabel,kind:p.sourceKind});
 // Keep group membership when an artist also appeared in another catalogue.
 const groups=[...(prev.groups||[]),prev.group,...(p.groups||[]),p.group].filter(Boolean);
 if(groups.length)prev.groups=[...new Set(groups)];
 if(!prev.group&&p.group)prev.group=p.group;
 if(!prev.jpopPage&&p.jpopPage)prev.jpopPage=p.jpopPage;
 // A newer documented first-party portrait replaces an older remote image.
 if(p.sourceKind==='sito ufficiale'&&p.editorialPhoto&&p.editorialPhotoSource&&
    (p.photoReviewedAt||p.portraitReviewedAt||'')>(prev.photoReviewedAt||prev.portraitReviewedAt||'')){
  for(const field of ['editorialPhoto','editorialPhotoSource','editorialPhotoSourceLabel','editorialPhotoAlternates','officialProfile','portraitReviewedAt','photoReviewedAt','editorialBio']){
   if(p[field]!==undefined)prev[field]=p[field];
  }
 }
 if(p.cosplayFocus){prev.cosplayFocus=p.cosplayFocus;prev.cosplayGuideSource=p.cosplayGuideSource;prev.cosplayGuideDate=p.cosplayGuideDate;prev.cosplaySocials=p.cosplaySocials;prev.cosplayJapanese=p.cosplayJapanese;if(!prev.alternate)prev.alternate=p.alternate||p.cosplayJapanese||'';}
 if(p.adultPlatforms?.length)prev.adultPlatforms=[...new Set([...(prev.adultPlatforms||[]),...p.adultPlatforms])];
 if(!prev.adultCountry&&p.adultCountry)prev.adultCountry=p.adultCountry;
 if(!prev.photoFile&&p.photoFile)prev.photoFile=p.photoFile;
 if(!prev.editorialBio&&p.editorialBio)prev.editorialBio=p.editorialBio;
 // Preserve provenance and verified enrichment when the same artist appears in multiple catalogs.
 for(const field of ['babepediaGravureRank','babepediaGravureSource','babepediaSecondListPosition','babepediaProfileSource','babepediaThirdListPosition','babepediaThirdProfileSource','babepediaFourthListPosition','babepediaFourthProfileSource','babepediaFifthListPosition','babepediaFifthProfileSource','babepediaSixthListPosition','babepediaSixthProfileSource','babepediaMegaPosition','babepediaMegaProfileSource','listalRating','listalVotes','listalPosition','listalSnapshotSource','boobpediaCrossReference','verifiedBirthDate','verifiedBiographySource','socialCheckedAt','socialProfileSource','instagramPost','instagramPostSource','instagramProfile','instagramHandle','socialPhotoPolicy','professionalSocialSource','gravureIdentityVerified','gravureIndexVerification','photoSource','photoLicense','verifiedSocials','editorialPhoto','editorialPhotoSource']){
  if((prev[field]===undefined||prev[field]===null||prev[field]==='')&&p[field]!==undefined&&p[field]!==null)prev[field]=p[field];
 }
 if(p.verifiedSocials?.length)prev.verifiedSocials=[...new Map([...(prev.verifiedSocials||[]),...p.verifiedSocials].map(([platform,url])=>[platform+'|'+url,[platform,url]])).values()];

 // Gravure performers sometimes appear first under fashion, music, cosplay or JAV.
 // Keep the matching, separately sourced A–Z metadata on the unified card.
 if(p.category==='gravure'&&p.gravureIndexBirthYear){
  prev.gravureIndexBirthYear=p.gravureIndexBirthYear;
  prev.gravureIndexJapanese=p.gravureIndexJapanese||prev.gravureIndexJapanese;
  prev.gravureIndexSource=p.gravureIndexSource;
  prev.gravureOriginSource=p.gravureOriginSource||prev.gravureOriginSource;
  prev.gravureBirthYearSource=p.gravureBirthYearSource;
  if(!prev.alternate)prev.alternate=p.alternate||p.gravureIndexJapanese||'';
  prev.otherStageNames=[...new Set([...(prev.otherStageNames||[]),...(p.otherStageNames||[])])];
 }
 continue}
 dedup.set(key,{...p,categories:new Set([p.category]),sources:[{url:p.source,label:p.sourceLabel,kind:p.sourceKind}]});
}
for(const p of dedup.values()){
 p.qid=p.qid||verifiedIds[p.name]||null;p.photoFile=photoFiles[p.name]||p.photoFile||null;
 if(data.officialVT[p.name])p.officialProfile=data.officialVT[p.name];
 if(data.officialMemberProfiles?.[p.name])p.officialProfile=data.officialMemberProfiles[p.name];
}
const people=[...dedup.values()];
const photoRecord=p=>{
 const reviewed=adultCats.has(active)&&window.YumeReviewedAdultPortraits?.get(p.name);
 if(reviewed)return reviewed;
 if(p.editorialPhoto&&p.editorialPhotoSource)return {verified:true,photo:p.editorialPhoto,source:p.editorialPhotoSource,alternates:p.editorialPhotoAlternates||[]};
 const shared=window.YumePhotoStore?.get('japan',p.name);
 const recovered=window.YumeRecoveredPortraits?.get(p.name,active);
 if(active==='gravure'&&p.categories.has('gravure'))return window.YumeGravurePortraits?.get(p.name)||recovered||shared;
 if(active==='jav'&&p.categories.has('jav'))return window.YumeJAVPortraits?.get(p.name)||shared;
 if(active==='vtuber'&&p.categories.has('vtuber'))return window.YumeHololivePortraits?.get(p.name)||shared;
 if((active==='adult'||active==='onlyfans')&&p.categories.has(active))return window.YumeAdultPortraits?.get(p.name,active)||shared;
 return shared||recovered||window.YumeIdolCommonsPortraits?.get(p.name)||null;
};
const brokenImages=new Set();
const photoChecks=new Map();
let photoCountTimer=null;
function updateVisiblePhotoCount(){
 if(photoCountTimer!==null)clearTimeout(photoCountTimer);
 photoCountTimer=setTimeout(()=>{
  photoCountTimer=null;
  const cards=[...list.querySelectorAll('.discovery-card')];
  const embedded=cards.filter(c=>c.querySelector('.discovery-instagram-frame')).length;
  const loaded=cards.filter(c=>c.querySelector('img[data-yume-photo-state="loaded"]')).length;
  const failed=cards.filter(c=>c.querySelector('.discovery-portrait.is-unavailable')).length;
  const pending=cards.length-loaded-failed-embedded;
  const label=list.dataset.yumeTotalCount||'0';
  summary.textContent=label+' nominativi distinti · '+cards.length+' schede visualizzate · '+loaded+' foto caricate · '+embedded+' post Instagram · '+failed+' senza foto · '+pending+' in attesa/verifica'+(adultCats.has(active)?' · contenuti 18+ dopo consenso':'');
 },120);
}

const countryLabels={JP:'🇯🇵 Giappone',KR:'🇰🇷 Corea del Sud',TH:'🇹🇭 Thailandia',PH:'🇵🇭 Filippine',VN:'🇻🇳 Vietnam',ID:'🇮🇩 Indonesia',MY:'🇲🇾 Malaysia',MM:'🇲🇲 Myanmar',SG:'🇸🇬 Singapore',TW:'🇹🇼 Taiwan',HK:'🇭🇰 Hong Kong',CN:'🇨🇳 Cina',IN:'🇮🇳 India'};
const region=p=>p.adultCountry||([...p.categories].some(c=>adultCats.has(c))?'JP':null);
const instagramPost=p=>/^https:\/\/www\.instagram\.com\/p\/[A-Za-z0-9_-]+\/$/.test(p.instagramPost||'')?p.instagramPost:null;
const hasPhoto=p=>{
 if(brokenImages.has(active+'|'+p.name))return false;
 const item=photoRecord(p);
 return !!(item?.verified&&item.photo)||!!(p.photoFile&&p.photoSource);
};
function setupAdultFilters(){
 for(const select of [countrySelect,platformSelect])if(select){select.hidden=!adultCats.has(active);select.parentElement.hidden=!adultCats.has(active)}
 if(!adultCats.has(active)&&['creators','music','cosplay'].includes(active)&&platformSelect){
  platformSelect.hidden=false;platformSelect.parentElement.hidden=false;
  const old=platformSelect.value;platformSelect.replaceChildren();
  for(const name of ['all','Instagram','Threads','X','TikTok','YouTube']){const o=make('option',null,name==='all'?'Tutte le piattaforme':name);o.value=name;platformSelect.append(o)}
  platformSelect.value=['all','Instagram','Threads','X','TikTok','YouTube'].includes(old)?old:'all';
 }
 if(!adultCats.has(active))return;
 const eligible=people.filter(p=>p.categories.has(active));
 const countries=[...new Set(eligible.map(region).filter(Boolean))].sort((a,b)=>(countryLabels[a]||a).localeCompare(countryLabels[b]||b,'it'));
 const oldCountry=countrySelect?.value||'all',oldPlatform=platformSelect?.value||'all';
 if(countrySelect){countrySelect.replaceChildren();const all=make('option',null,'Tutta l’Asia');all.value='all';countrySelect.append(all);
  for(const c of countries){const o=make('option',null,countryLabels[c]||c);o.value=c;countrySelect.append(o)}
  countrySelect.value=countries.includes(oldCountry)?oldCountry:'all';
 }
 if(platformSelect){const platforms=[...new Set(eligible.flatMap(p=>p.adultPlatforms||[]))].sort((a,b)=>a.localeCompare(b,'it'));
  platformSelect.replaceChildren();const all=make('option',null,'Tutte le piattaforme');all.value='all';platformSelect.append(all);
  for(const p of platforms){const o=make('option',null,p);o.value=p;platformSelect.append(o)}
  platformSelect.value=platforms.includes(oldPlatform)?oldPlatform:'all';
 }
}
function categoriesOf(p){return [...p.categories].map(x=>labels[x]||x).join(' · ')}
function imageCard(p){
 const verified=photoRecord(p);
 const candidates=[];
 if(verified?.verified&&verified.photo)candidates.push(verified.photo,...(verified.alternates||[]));
 // Recover existing documented portraits when the preferred source is unavailable.
 for(const alternative of [window.YumePhotoStore?.get('japan',p.name),window.YumeRecoveredPortraits?.get(p.name,active),!adultCats.has(active)&&window.YumeIdolCommonsPortraits?.get(p.name)]){
  if(alternative?.verified&&alternative.photo)candidates.push(alternative.photo,...(alternative.alternates||[]));
 }
 if(p.photoFile&&(!adultCats.has(active)||adultEnabled()))candidates.push('https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(p.photoFile.replace(/ /g,'_'))+'?width=920');
 if(!candidates.length){
  const wrap=make('div','discovery-portrait is-unavailable'),monogram=make('span','discovery-portrait-glyph','✦');
  wrap.setAttribute('aria-label','Foto non disponibile per '+p.name);wrap.append(monogram,make('small',null,'Ritratto non disponibile'));
  if(adultCats.has(active)&&adultEnabled()&&(p.instagramProfile||p.source)){const a=link(p.instagramProfile?'Foto su Instagram ↗':'Foto nel profilo ↗',p.instagramProfile||p.source,'discovery-source-portrait');wrap.append(a)}
  return wrap;
 }
 const urls=[...new Set(candidates.filter(x=>{
  if(typeof x!=='string')return false;
  if(x.startsWith('data:image/jpeg;base64,'))return true;
  try{const u=new URL(x);return u.protocol==='https:'&&!/(^|\.)(instagram\.com|cdninstagram\.com|fbcdn\.net)$/.test(u.hostname)}catch{return false}
 }))];
 if(!urls.length){const wrap=make('div','discovery-portrait is-unavailable');wrap.append(make('small',null,'Ritratto non disponibile'));return wrap}
 const wrap=make('div','discovery-portrait'),img=document.createElement('img');
 img.alt='Ritratto di '+p.name;img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';
 let i=0;
 const failed=()=>{
  const photoKey=active+'|'+p.name;
  photoChecks.set(photoKey,{status:'failed',at:Date.now(),attempts:urls.length});
  brokenImages.add(photoKey);
  wrap.classList.add('is-unavailable');
  wrap.replaceChildren(make('span','discovery-portrait-glyph','✦'),make('small',null,'Foto non caricata'));
  if(adultCats.has(active)&&adultEnabled()&&(p.instagramProfile||p.source))wrap.append(link(p.instagramProfile?'Vedi Instagram ↗':'Vedi fonte ↗',p.instagramProfile||p.source,'discovery-source-portrait'));
  if(['adult','onlyfans'].includes(active))window.YumeAdultPortraits?.reportBroken?.(p.name,active,verified?.file||p.photoFile);
  else if(active==='jav')window.YumeJAVPortraits?.reportBroken?.(p.name,verified?.file||p.photoFile);
  else if(active==='gravure')window.YumeGravurePortraits?.reportBroken?.(p.name,verified?.file||p.photoFile);
  else if(active==='vtuber')window.YumeHololivePortraits?.reportBroken?.(p.name);
  else if(window.YumeRecoveredPortraits?.get(p.name,active)?.verified)window.YumeRecoveredPortraits?.reportBroken?.(p.name);
  updateVisiblePhotoCount();
 };
 img.onload=()=>{
  if(img.naturalWidth<(p.editorialPhoto?100:180)||img.naturalHeight<(p.editorialPhoto?100:240)){img.onerror();return}
  const k=active+'|'+p.name;brokenImages.delete(k);
  photoChecks.set(k,{status:'loaded',width:img.naturalWidth,height:img.naturalHeight,url:img.currentSrc||img.src,at:Date.now()});
  img.dataset.yumePhotoState='loaded';
  updateVisiblePhotoCount();
 };
 img.onerror=()=>{i++;if(i<urls.length)img.src=urls[i];else failed()};
 if(p.editorialPhoto&&p.categories?.has('groups'))img.style.objectFit='contain';
 img.src=urls[0];wrap.append(img);return wrap
}
function item(p){
 const item=make('article','discovery-card'),visual=imageCard(p);if(visual)item.append(visual);
 const contents=make('div','discovery-card-body');
 const eyebrow=make('span','discovery-card-type',categoriesOf(p));contents.append(eyebrow);
 if((p.babepediaGravureRank||p.babepediaSecondListPosition||p.babepediaThirdListPosition||p.babepediaFourthListPosition||p.babepediaFifthListPosition||p.babepediaSixthListPosition||p.babepediaMegaPosition)&&p.categories.has('gravure'))contents.append(make('span','discovery-card-type',p.babepediaGravureRank?'Babepedia · prima lista #'+p.babepediaGravureRank:'Babepedia · catalogo esteso'));
 if(p.babepediaSecondListPosition&&p.categories.has('gravure'))contents.append(make('span','discovery-card-type','Babepedia · seconda lista #'+p.babepediaSecondListPosition));
 if(p.babepediaThirdListPosition&&p.categories.has('gravure'))contents.append(make('span','discovery-card-type','Babepedia · terza lista #'+p.babepediaThirdListPosition));
 if(p.babepediaFourthListPosition&&p.categories.has('gravure'))contents.append(make('span','discovery-card-type','Babepedia · quarta lista #'+p.babepediaFourthListPosition));
 if(p.babepediaFifthListPosition&&p.categories.has('gravure'))contents.append(make('span','discovery-card-type','Babepedia · quinta lista #'+p.babepediaFifthListPosition));
 if(p.babepediaSixthListPosition&&p.categories.has('gravure'))contents.append(make('span','discovery-card-type','Babepedia · sesta lista #'+p.babepediaSixthListPosition));
 if(p.babepediaMegaPosition&&p.categories.has('gravure'))contents.append(make('span','discovery-card-type','Babepedia · elenco esteso #'+p.babepediaMegaPosition));
 if(p.listalRating!==undefined&&p.categories.has('gravure'))contents.append(make('span','discovery-card-type','Listal · '+p.listalRating.toFixed(1)+'/10 ('+p.listalVotes+' valutazioni, dati forniti dall’utente)'));

 const name=make('h3',null,p.name);contents.append(name);
 if(p.alternate)contents.append(make('p','discovery-japanese',p.alternate));
 if((p.groups?.length||0)||p.group)contents.append(make('p','discovery-japanese','Gruppo: '+[...new Set([...(p.groups||[]),...(p.group?[p.group]:[])])].join(' · ')));
 if(p.wikiYear&&p.categories.has('groups'))contents.append(make('p','discovery-japanese','Formazione: '+p.wikiYear+' · '+(p.wikiRoster?.length||0)+' membri nella fonte'));
 const summary=make('p','discovery-card-detail',p.editorialBio?p.editorialBio:p.categories.has('vtuber')?(p.platform||'VTuber')+' · identità artistica digitale':p.categories.has('groups')?'Gruppo musicale · verifica attività sul sito della fonte':p.categories.has('jav')||p.categories.has('adult')||p.categories.has('onlyfans')?'Nome artistico · catalogo professionale':p.sourceKind==='agenzia ufficiale'?'Fonte: agenzia ufficiale':'Fonte: repertorio pubblico');
 contents.append(summary);
 if(p.socialCheckedAt)contents.append(make('p','discovery-card-detail','Profili social controllati il 14 novembre 2026 · bio e attività dichiarate nelle fonti pubbliche.'));
 if(p.cosplayFocus&&(active==='cosplay'||active==='all'||active==='creators'))contents.append(make('p','discovery-card-detail',p.cosplayFocus+' · Guida CoDigital, ottobre 2026'));
 if(active==='gravure'&&p.gravureIndexBirthYear){
  contents.append(make('p','discovery-japanese',
   'GravureIndex A–Z · nascita: '+p.gravureIndexBirthYear+
   ' (anno indicato dall’elenco, non verificato singolarmente)'));
 }
 if(active==='gravure'&&p.gravureIndexJapanese){
  const native=p.gravureIndexJapanese;
  if(native!==p.alternate)contents.append(make('p','discovery-japanese','Nome giapponese: '+native));
 }
 if(active==='jav'&&p.javDbReference){
  contents.append(make('p','discovery-japanese','Nuova scheda JAV Database · repertorio aggiornato al novembre 2026'));
 }
 if(active==='jav'&&Array.isArray(p.javAnnualRankings)&&p.javAnnualRankings.length){
  const ranks=[...p.javAnnualRankings].sort((a,b)=>b.year-a.year);
  const line=make('p','discovery-japanese','Classifica FANZA (DVD · storica): '+
   ranks.map(x=>x.year+' #'+x.rank).join(' · '));
  contents.append(line);
 }
 if(active==='jav'&&p.otherStageNames?.length){
  const distinct=[...new Set(p.otherStageNames)].filter(x=>x!==p.name&&x!==p.alternate).slice(0,5);
  if(distinct.length)contents.append(make('p','discovery-japanese','Altri nomi d’arte: '+distinct.join(' · ')));
 }
 if(adultCats.has(active)&&p.identityDisambiguation){
  contents.append(make('p','discovery-photo-caveat',p.identityDisambiguation));
 }
 if(adultCats.has(active)&&p.asianOriginNote){
  contents.append(make('p','discovery-photo-caveat','Origine: '+p.asianOriginNote));
 }
 if(adultCats.has(active)&&p.rankingSnapshot){
  const rs=p.rankingSnapshot;
  contents.append(make('p','discovery-photo-caveat',
   'Dati della classifica del '+rs.asOf.split('-').reverse().join('/')+
   ' · Instagram: '+rs.instagramReach+
   ' · Abbonamento indicato: '+rs.subscription+' (non in tempo reale)'));
 }
 if(adultCats.has(active)&&p.adultPlatforms?.length){
  const pills=make('div','adult-platform-chips');
  for(const platform of [...new Set(p.adultPlatforms)])pills.append(make('span','adult-platform-chip',platform));
  contents.append(pills)
 }
 if(adultCats.has(active)&&region(p))contents.append(make('p','discovery-japanese',countryLabels[region(p)]||region(p)));
 if(adultCats.has(active)&&p.ageSourceStatus&&p.adultVerified!==true)contents.append(make('p','discovery-photo-caveat','Età personale non pubblicata · Fonte: '+p.ageSourceStatus));

 if(birthday[p.name]&&p.categories.has('vtuber'))contents.append(make('p','discovery-character-birthday','Compleanno del personaggio: '+birthday[p.name]+' · età privata non pubblicata'));
 if(p.teenSafe&&/^\d{4}-\d{2}-\d{2}$/.test(p.birth||'')){
  const b=new Date(p.birth+'T00:00:00Z'),now=new Date();
  const age=now.getUTCFullYear()-b.getUTCFullYear()-(now.getUTCMonth()<b.getUTCMonth()||(now.getUTCMonth()===b.getUTCMonth()&&now.getUTCDate()<b.getUTCDate())?1:0);
  contents.append(make('p','discovery-character-birthday','Nascita pubblica: '+p.birth.split('-').reverse().join('/')+' · '+age+' anni · '+(p.group||'artista')));
 }
 if(editorialBirth[p.name]){const [d,m,y]=editorialBirth[p.name].split('/').map(Number),now=new Date(),age=now.getFullYear()-y-((now.getMonth()+1<m||(now.getMonth()+1===m&&now.getDate()<d))?1:0);contents.append(make('p','discovery-character-birthday','Nascita: '+editorialBirth[p.name]+' · '+age+' anni (fonte editoriale)'));}
 if(idolBirthdays[p.name]&&p.categories.has('music'))contents.append(make('p','discovery-character-birthday','Compleanno pubblico: '+idolBirthdays[p.name]+' · anno non indicato'));
 const actions=make('div','discovery-card-links');
 const profile=p.officialProfile||p.sources[0].url;
 actions.append(link(p.officialProfile?'Profilo ufficiale ↗':'Apri fonte ↗',profile));
 if(active==='gravure'&&p.boobpediaCrossReference&&p.boobpediaCrossReference!==profile)actions.append(link('Boobpedia · repertorio secondario ↗',p.boobpediaCrossReference));
 if(active==='gravure'&&p.gravureIndexSource&&p.gravureIndexSource!==profile)
  actions.append(link('GravureIndex · indice A–Z ↗',p.gravureIndexSource));
 if(active==='gravure'&&p.gravureOriginSource)
  actions.append(link('Provenienza · fonte editoriale ↗',p.gravureOriginSource));
 if(p.wikiSource&&p.wikiSource!==profile)actions.append(link('J-Pop Wiki · gruppo ↗',p.wikiSource));
 if(active==='jav'&&p.javAnnualRankings?.length){
  for(const rank of [...p.javAnnualRankings].sort((a,b)=>b.year-a.year)){
   actions.append(link('FANZA '+rank.year+' · #'+rank.rank+' ↗',rank.source));
  }
 }
 if(p.qid)actions.append(link('Wikidata ↗','https://www.wikidata.org/wiki/'+p.qid));
 const portrait=photoRecord(p);
 if(p.jpopPage&&/^[a-z0-9-]+\.html$/.test(p.jpopPage))actions.append(link('Scheda e discografia ↗',new URL(p.jpopPage,document.baseURI).href));
 if(portrait?.author&&portrait?.license)contents.append(make('p','discovery-photo-caveat',portrait.author+' · '+portrait.license));
 if(p.photoFile&&p.photoSource&&!portrait?.verified)actions.append(link('Foto · fonte e licenza ↗',p.photoSource));
 if(portrait?.verified&&portrait.source){
  actions.append(link(p.editorialPhoto?'Foto · fonte originale ↗':'Foto e licenza ↗',portrait.source));
  if(adultCats.has(active)&&portrait.file){
   const original='https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(portrait.file.replace(/ /g,'_'));
   actions.append(link('Ritratto HD ↗',original));
  }
 }
 if(adultCats.has(active)&&p.instagramProfile&&p.instagramHandle){
  actions.append(link('Instagram @'+p.instagramHandle+' ↗',p.instagramProfile));
 }
 if(adultCats.has(active)&&p.onlyfansProfile){
  actions.append(link('OnlyFans · profilo 18+ ↗',p.onlyfansProfile));
 }
 if(adultCats.has(active)&&p.editorialRankingSource){
  actions.append(link('Classifica 2026 ↗',p.editorialRankingSource));
 }
 if(idolRosterX[p.name])actions.append(link('X · dal portale ↗','https://x.com/'+idolRosterX[p.name]));
 if(!p.officialProfile&&!p.instagramProfile)actions.append(link('Cerca foto ↗','https://www.google.com/search?tbm=isch&q='+encodeURIComponent(p.name+' '+(p.alternate||'')+' official profile')));
 if(p.categories.has('vtuber'))actions.append(link('Cerca YouTube ↗','https://www.youtube.com/results?search_query='+encodeURIComponent(p.name+' VTuber')));
 else if(!adultCats.has(active)&&![...p.categories].some(c=>adultCats.has(c)))actions.append(link('Cerca X ↗','https://x.com/search?q='+encodeURIComponent(p.name)));
 for(const [social,url] of officialSocial[p.name]||[])actions.append(link(social+' ↗',url));
 for(const [social,url] of p.verifiedSocials||[])if(!(officialSocial[p.name]||[]).some(x=>x[1]===url))actions.append(link(social+(p.socialCheckedAt?' · dal profilo ↗':' · verificato ↗'),url));
 if(active==='jav'&&adultEnabled()){
  const wikidataJav=window.YumeJAVSocials?.get(p.name);
  if(wikidataJav?.socials?.length){
   const existing=[...(p.verifiedSocials||[]),...(officialSocial[p.name]||[])];
   for(const [platform,url] of wikidataJav.socials){
    if(existing.some(([kind,knownUrl])=>kind===platform||knownUrl===url))continue;
    actions.append(link(platform+' · Wikidata ↗',url));
   }
   actions.append(link('Social · fonte Wikidata ↗',wikidataJav.source));
  }
 }
 const wikidataSocial=window.YumeGravureSocials?.get(p.name);
 if((p.babepediaGravureRank||p.babepediaSecondListPosition||p.babepediaThirdListPosition||p.babepediaFourthListPosition||p.babepediaFifthListPosition||p.babepediaSixthListPosition||p.babepediaMegaPosition)&&wikidataSocial?.socials){
  for(const [platform,url] of wikidataSocial.socials){
   if([...(p.verifiedSocials||[]),...(officialSocial[p.name]||[])].some(([name,verifiedUrl])=>name===platform||verifiedUrl===url))continue;
   actions.append(link(platform+' · Wikidata ↗',url));
  }
  actions.append(link('Social · fonte Wikidata ↗',wikidataSocial.source));
 }

 if((p.babepediaGravureRank||p.babepediaSecondListPosition||p.babepediaThirdListPosition||p.babepediaFourthListPosition||p.babepediaFifthListPosition||p.babepediaSixthListPosition||p.babepediaMegaPosition)&&p.categories.has('gravure')){
  // Search links are explicitly labeled as searches, never as verified accounts or portraits.
  if(!(p.verifiedSocials||[]).some(([platform])=>/^Instagram$/i.test(platform))&&!(officialSocial[p.name]||[]).some(([platform])=>platform==='Instagram'))
   actions.append(link('Cerca Instagram ↗','https://www.google.com/search?q='+encodeURIComponent('"'+p.name+'" Instagram official')));
  if(!(p.verifiedSocials||[]).some(([platform])=>/^X(?: |$)/i.test(platform))&&!(officialSocial[p.name]||[]).some(([platform])=>platform==='X'))
   actions.append(link('Cerca X ↗','https://www.google.com/search?q='+encodeURIComponent('"'+p.name+'" site:x.com official')));
  if(!p.photoFile&&!photoRecord(p)?.verified)
   actions.append(link('Cerca foto riutilizzabili ↗','https://commons.wikimedia.org/w/index.php?search='+encodeURIComponent(p.name)+'&title=Special:MediaSearch&type=image'));
  actions.append(link('Babepedia · scheda o classifica ↗',p.babepediaMegaProfileSource||p.babepediaSixthProfileSource||p.babepediaFifthProfileSource||p.babepediaFourthProfileSource||p.babepediaThirdProfileSource||p.babepediaProfileSource||p.babepediaGravureSource));
 }

 if(p.verifiedBiographySource&&p.verifiedBiographySource!==profile)actions.append(link('Biografia verificata ↗',p.verifiedBiographySource));
 if(p.cosplayGuideSource&&(active==='cosplay'||active==='all'||active==='creators')){
  if(p.cosplayGuideSource!==profile)actions.append(link('Guida Cosplay 2026 ↗',p.cosplayGuideSource));
  for(const [social,url] of (p.cosplaySocials||[]))if(![...(officialSocial[p.name]||[])].some(x=>x[1]===url))actions.append(link(social+' · guida 2026 ↗',url));
 }
 contents.append(actions);item.append(contents);return item
}
function isAllowed(p){
 if(adultCats.has(active))return p.categories.has(active)&&adultEnabled();
 // A model with a separate JAV career can appear in the Gravure roster
 // with public, non-explicit gravure metadata and photographs only.
 if(active==='gravure')return p.categories.has('gravure');
 return [...p.categories].some(c=>adultCats.has(c))?false:(active==='all'?true:p.categories.has(active))
}
function render(){
 const q=normalize(input.value),shown=people.filter(p=>isAllowed(p)
 &&(!adultCats.has(active)||!countrySelect||countrySelect.value==='all'||region(p)===countrySelect.value)
 &&(!adultCats.has(active)||!platformSelect||platformSelect.value==='all'||(p.adultPlatforms||[]).includes(platformSelect.value))
 &&(!['creators','music','cosplay'].includes(active)||!platformSelect||platformSelect.value==='all'||[...(p.verifiedSocials||[]),...(officialSocial[p.name]||[])].some(([platform])=>platform===platformSelect.value||platform.startsWith(platformSelect.value+' ·')))
 &&(!photoOnly?.checked||hasPhoto(p))
 &&(!q||normalize(p.name+' '+(p.alternate||'')+' '+(p.gravureIndexJapanese||'')+' '+(p.otherStageNames||[]).join(' ')+' '+(p.group||'')+' '+(p.wikiGroup||'')+' '+(p.groups||[]).join(' ')+' '+(p.editorialBio||'')+' '+(p.adultPlatforms||[]).join(' ')+' '+categoriesOf(p)).includes(q)));
 shown.sort((a,b)=>String(b.portraitReviewedAt||'').localeCompare(String(a.portraitReviewedAt||''))||Number(b.socialCheckedAt==='2026-11-14')-Number(a.socialCheckedAt==='2026-11-14')||(['creators','adult','jav','onlyfans','gravure'].includes(active)?Number(hasPhoto(b))-Number(hasPhoto(a))||a.name.localeCompare(b.name,'it'):a.name.localeCompare(b.name,'it')));
 const display=shown.slice(0,limit),fragment=document.createDocumentFragment();
 if(!adultCats.has(active))window.YumeIdolCommonsPortraits?.ensure(display);
 for(const p of display)fragment.append(item(p));list.replaceChildren(fragment);
 if(active==='gravure')window.YumeGravurePortraits?.ensure(display);
 if(active==='gravure')window.YumeGravureSocials?.ensure(display);
 if(active==='jav'&&adultEnabled())window.YumeJAVPortraits?.ensure(display);
 if(active==='jav'&&adultEnabled())window.YumeJAVSocials?.ensure(display);
 if(['adult','onlyfans'].includes(active)&&adultEnabled())window.YumeAdultPortraits?.ensure(display,active);
 if(!display.length)list.append(make('p','discovery-empty','Nessun nome corrispondente. Prova un’altra ricerca o un’altra categoria.'));
 list.dataset.yumeTotalCount=String(shown.length);
 updateVisiblePhotoCount();
 more.hidden=shown.length<=limit;more.textContent='Mostra altri '+Math.min(48,shown.length-limit)+' nomi ↓';
 for(const button of document.querySelectorAll('[data-discovery-category]'))button.setAttribute('aria-pressed',String(button.dataset.discoveryCategory===active));
}
function choose(k){
 if(adultCats.has(k)&&!adultEnabled()){pending=k;ageDialog.showModal();return}
 active=k;limit=48;setupAdultFilters();render();
}
document.querySelectorAll('[data-discovery-category]').forEach(btn=>btn.addEventListener('click',()=>choose(btn.dataset.discoveryCategory)));
input.addEventListener('input',()=>{limit=48;render()});
photoOnly?.addEventListener('change',()=>{limit=48;render()});
 for(const ctrl of [countrySelect,platformSelect])ctrl?.addEventListener('change',()=>{limit=48;render()});
more.addEventListener('click',()=>{limit+=48;render()});
gate.addEventListener('click',()=>{try{sessionStorage.setItem('yume-idols-adult-18','yes')}catch{}const k=pending;pending=null;ageDialog.close();if(k)choose(k)});
cancel.addEventListener('click',()=>{pending=null;ageDialog.close()});
ageDialog.addEventListener('close',()=>{pending=null});

// Username-first Instagram directory: source handles are never treated as identities.
if(catalogSelection==='creators'&&window.YumeInstagramAccounts?.handles?.length){
 const accounts=[...new Set(window.YumeInstagramAccounts.handles.map(s=>String(s).toLowerCase()))].filter(s=>/^[a-z0-9_.]{1,30}$/.test(s)).sort((a,b)=>a.localeCompare(b,'en'));
 const known=new Map();
 for(const row of publicSocialRows)if(row.instagram)known.set(row.instagram.toLowerCase(),{name:row.name,category:row.category,post:row.post?'https://www.instagram.com/p/'+row.post+'/':null});
 for(const p of catalogPeople){
  const urls=[p.instagramProfile,...(p.verifiedSocials||[]).map(pair=>pair[1])].filter(Boolean);
  for(const url of urls){try{const u=new URL(url);if(!/^(www\.)?instagram\.com$/.test(u.hostname))continue;const handle=u.pathname.split('/').filter(Boolean)[0]?.toLowerCase();if(handle&&accounts.includes(handle)&&!known.has(handle))known.set(handle,{name:p.name,category:p.category,post:instagramPost(p)})}catch{}}
 }
 const photoAccounts=accounts.filter(h=>known.get(h)?.post&&!adultCats.has(known.get(h).category));
 accounts.sort((a,b)=>Number(photoAccounts.includes(b))-Number(photoAccounts.includes(a))||a.localeCompare(b,'en'));
 const section=make('section','instagram-accounts');section.id='instagram-accounts';section.setAttribute('aria-labelledby','instagram-accounts-title');
 section.append(make('span','catalog-eyebrow','◎ INSTAGRAM · ACCOUNT DA ESPLORARE'));
 const title=make('h2',null,'Scopri gli account Instagram');title.id='instagram-accounts-title';section.append(title);
 section.append(make('p','instagram-accounts-intro','Una raccolta consultabile per @username. Apri Instagram per fotografie, biografie e post aggiornati. Quando è disponibile una scheda documentata su Yume, la trovi accanto al profilo.'));
 const controls=make('div','instagram-accounts-controls');
 const searchLabel=make('label',null,'Cerca account Instagram');const search=document.createElement('input');search.type='search';search.id='instagram-account-search';search.placeholder='@username…';search.autocomplete='off';searchLabel.htmlFor=search.id;searchLabel.append(search);controls.append(searchLabel);
 const documentedLabel=make('label','instagram-accounts-check');const documented=document.createElement('input');documented.type='checkbox';documented.id='instagram-documented-only';documentedLabel.append(documented,document.createTextNode(' Solo account con scheda Yume'));controls.append(documentedLabel);
 const photoLabel=make('label','instagram-accounts-check');const photosOnly=document.createElement('input');photosOnly.type='checkbox';photosOnly.id='instagram-photos-only';photoLabel.append(photosOnly,document.createTextNode(' Con post fotografico disponibile ('+photoAccounts.length+')'));
 section.append(controls);
 const status=make('p','instagram-accounts-status');status.id='instagram-accounts-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');section.append(status);
 const grid=make('div','instagram-accounts-grid');grid.id='instagram-accounts-grid';section.append(grid);
 const moreAccounts=make('button','idol-load','Mostra altri account');moreAccounts.type='button';section.append(moreAccounts);
 section.append(make('p','instagram-accounts-footnote','Gli account senza una scheda documentata sono identificati soltanto dall’username: non vengono dedotti nome reale, età, attività o identità. Le foto dei profili privati restano su Instagram.'));
 let accountLimit=48;
 const renderAccounts=()=>{
  const query=search.value.trim().replace(/^@/,'').toLowerCase();
  const matches=accounts.filter(handle=>(!documented.checked||known.has(handle))&&(!photosOnly.checked||photoAccounts.includes(handle))&&(!query||handle.includes(query)||(known.get(handle)?.name||'').toLowerCase().includes(query)));
  const shown=matches.slice(0,accountLimit);const fragment=document.createDocumentFragment();
  for(const handle of shown){
   const card=make('article','instagram-account');const account=known.get(handle);
   const heading=make('h3');heading.append(link('@'+handle,'https://www.instagram.com/'+handle+'/'));card.append(heading);
   card.append(make('p',null,account?account.name:'Account Instagram'));
   // Instagram embeds cannot be resized into reliable thumbnails: keep this grid compact.


   const actions=make('div','instagram-account-actions');actions.append(link('Apri Instagram ↗','https://www.instagram.com/'+handle+'/'));
   if(account&&['music','creators','cosplay','gravure','fashion','jav','adult','onlyfans','vtuber'].includes(account.category))actions.append(link('Scheda Yume ↗','idol-category.html?section='+encodeURIComponent(account.category)+'&profile='+encodeURIComponent(account.name)));

   card.append(actions);fragment.append(card);
  }
  if(!shown.length)fragment.append(make('p',null,'Nessun account corrispondente. Prova un altro username.'));
  grid.replaceChildren(fragment);status.textContent=accounts.length+' account indicizzati · '+matches.length+' corrispondenti · '+shown.length+' visualizzati';
  moreAccounts.hidden=shown.length===matches.length;moreAccounts.textContent='Mostra altri '+Math.min(48,matches.length-shown.length)+' account ↓';
 };
 search.addEventListener('input',()=>{accountLimit=48;renderAccounts()});documented.addEventListener('change',()=>{accountLimit=48;renderAccounts()});photosOnly.addEventListener('change',()=>{accountLimit=48;renderAccounts()});moreAccounts.addEventListener('click',()=>{accountLimit+=48;renderAccounts()});
 const style=document.createElement('style');style.textContent=`
 .instagram-accounts{margin:22px 0 38px;padding:clamp(18px,3vw,32px);border:1px solid #eeaad64d;border-radius:20px;background:linear-gradient(125deg,#442442de,#242d4ff2);color:#fff0fa}
 .instagram-accounts h2{font-size:clamp(24px,3vw,34px);margin:10px 0}.instagram-accounts-intro{max-width:850px;line-height:1.6;color:#e4d8ee}
 .instagram-accounts-controls{display:flex;flex-wrap:wrap;align-items:end;gap:18px;margin:22px 0 12px}.instagram-accounts-controls label:first-child{flex:1;min-width:min(100%,240px);font-size:13px;font-weight:700}
 #instagram-account-search{display:block;width:100%;box-sizing:border-box;margin-top:7px;padding:12px 14px;border:1px solid #d8b1dc7a;border-radius:10px;background:#171b30;color:#fff;font:inherit}.instagram-accounts-check{display:flex;align-items:center;gap:8px;min-height:44px;font-size:13px}
 .instagram-accounts-status,.instagram-accounts-footnote{font-size:12px;line-height:1.6;color:#d9cce5}.instagram-accounts-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:10px;margin:15px 0}
 .instagram-account{min-width:0;padding:15px;border:1px solid #c69bbd45;border-radius:12px;background:#181c30cc}.instagram-account h3{font:700 15px/1.4 Outfit,system-ui,sans-serif;overflow-wrap:anywhere;margin:0 0 8px}.instagram-account h3 a{color:#ffcee9;text-decoration:none}.instagram-account p{color:#dbd3e8;font-size:12px;margin:0 0 13px;overflow-wrap:anywhere}
 .instagram-account{box-sizing:border-box;overflow:hidden}.instagram-account-actions{margin-top:auto}.instagram-account{display:flex;flex-direction:column}
 .instagram-account-actions{display:flex;flex-wrap:wrap;gap:8px}.instagram-account-actions a{padding:7px 9px;border:1px solid #d2a5ce61;border-radius:7px;font-size:11px;color:#fff0fb;text-decoration:none;background:#d48db415}.instagram-account a:hover{color:#fff;background:#d48db42b}.instagram-accounts button{margin-top:8px}
 `;document.head.append(style);
 const anchor=$('catalog-selected-message');if(anchor)anchor.after(section);else root.before(section);renderAccounts();
 window.YumeInstagramDirectoryState=Object.freeze({accounts:accounts.length,documented:accounts.filter(h=>known.has(h)).length,photos:photoAccounts.length});
}

const update=window.YumeSocialProfileUpdate;
if(update&&['creators','music','cosplay','gravure'].includes(catalogSelection)){
 const note=make('aside','gravure-research');
 note.append(make('strong',null,'Social e foto · aggiornamento 14 novembre 2026'));
 note.append(make('p',null,update.profiles+' profili controllati. Instagram è disponibile tramite i link ai profili. I ritratti vengono cercati nelle fonti fotografiche esterne documentate; quando non disponibili, la scheda resta compatta. Usa il filtro Piattaforma per i social verificati nelle bio.'));
 root.prepend(note);
}
const validSelection=['music','groups','gravure','fashion','creators','cosplay','vtuber','jav','adult','onlyfans'];
const selected=validSelection.includes(catalogSelection)?catalogSelection:'all';
if(adultCats.has(selected))list.classList.add('is-age-pending');
gate.addEventListener('click',()=>{list.classList.remove('is-age-pending')});
cancel.addEventListener('click',()=>{if(document.body.classList.contains('idol-catalog-page'))location.assign('idols.html')});
const selectedProfile=new URLSearchParams(location.search).get('profile');if(selectedProfile)input.value=selectedProfile;
choose(selected);
if(adultCats.has(selected)&&adultEnabled())list.classList.remove('is-age-pending');
window.YumePhotoStore?.ready?.then(()=>render()).catch(()=>{});
window.addEventListener('yume-idol-photo-update',()=>{if(!adultCats.has(active))render()});
window.addEventListener('yume-gravure-photo-update',()=>{if(active==='gravure')render()});
window.addEventListener('yume-gravure-social-update',()=>{if(active==='gravure')render()});
window.addEventListener('yume-jav-photo-update',()=>{if(active==='jav'&&adultEnabled())render()});
window.addEventListener('yume-jav-social-update',()=>{if(active==='jav'&&adultEnabled())render()});
window.addEventListener('yume-vtuber-official-photo-update',()=>{if(active==='vtuber')render()});
window.addEventListener('yume-recovered-portrait-update',()=>{if(['music','fashion','creators','cosplay','gravure'].includes(active))render()});
window.addEventListener('yume-adult-portraits-updated',()=>{if(['adult','onlyfans'].includes(active)&&adultEnabled()){brokenImages.clear();render()}});

})();
