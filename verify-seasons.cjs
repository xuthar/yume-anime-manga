const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const data=JSON.parse(fs.readFileSync('seasons.json'));
assert.equal(data.region,'IT');assert(Object.keys(data.items).length>=587);
const expected=new Set(['summer-2026','autumn-2026','winter-2026','winter-2027','spring-2027','summer-2027']);
assert.deepEqual(new Set(data.seasons.map(s=>s.key)),expected);
for(const s of data.seasons){assert.equal(s.year,Number(s.key.split('-')[1]));assert(s.entries.length>0);assert.equal(new Set(s.entries.map(e=>e.id)).size,s.entries.length);for(const e of s.entries){assert(data.items[e.id]);assert.equal(typeof e.continuing,'boolean')}}
let offers=0,plots=0;
for(const [id,x] of Object.entries(data.items)){
 assert.equal(id,`anime-${x.malId}`);assert(x.detailsChecked,`Unverified metadata: ${id}`);assert(x.title);assert(x.japanese||x.originalTitleNote);assert(x.url.startsWith(`https://myanimelist.net/anime/${x.malId}/`));assert(Array.isArray(x.genres));assert(x.checkedAt);assert(!('synopsisOriginal' in x));
 if(x.adult)assert.equal(x.image,'');
 for(const s of x.streaming){assert.equal(s.country,'IT');assert.equal(new URL(s.url).protocol,'https:');assert(s.name);offers++}
 if(x.synopsisIt)plots++;else assert(x.synopsisNote.includes('non ha ancora'),'Unexpected missing synopsis: '+id);
}
const stub={addEventListener(){},querySelector(){return stub}};
const storage=new Map();
const context={localStorage:{getItem:key=>storage.get(key)||null,setItem:(key,value)=>storage.set(key,value)},URL,Date,document:{querySelector:()=>stub,querySelectorAll:()=>[]},window:{addEventListener(){}},fetch:()=>new Promise(()=>{})};vm.createContext(context);function loadLists(){vm.runInContext(fs.readFileSync('visitor-lists.js','utf8'),context);context.YumeLists=context.window.YumeLists}loadLists();vm.runInContext(fs.readFileSync('seasons.js','utf8'),context);
assert.equal(vm.runInContext("safeUrl('javascript:alert(1)')",context),'');assert(!context.link('https://example.com','<script>').includes('<script>'));assert(!context.cover({image:'https://example.com/a.png',title:'Test',adult:true}).includes('<img'));
assert(!context.titleField('INGLESE','<img onerror=x>').includes('<img'));
assert(context.titleField('INGLESE','').includes('Non indicato'));
const parsed=fs.readFileSync('index.html','utf8');assert(parsed.includes('href="seasons.html"'));
console.log(`PASS: 6 seasons including Winter, Spring and Summer 2027, verified seasonal IDs, ${plots} synopses/project notes, ${offers} Italian streaming offers; original titles, adult cover handling and safe rendering.`);
context.localStorage={getItem:key=>storage.get(key)||null,setItem:(key,value)=>storage.set(key,value)};
assert.equal(vm.runInContext('Object.keys(readChoices()).length',context),0);
storage.set('yume-season-choices','{"anime-1":"watch","anime-2":"skip","anime-3":"invalid","bad":"watch"}');
loadLists();assert.equal(vm.runInContext('JSON.stringify(readChoices())',context),'{"anime-1":"watch","anime-2":"skip"}');
storage.set('yume-season-choices','broken');loadLists();assert.equal(vm.runInContext('Object.keys(readChoices()).length',context),0);
function element(){return {dataset:{},children:[],attributes:{},append(x){this.children.push(x)},setAttribute(k,v){this.attributes[k]=v},querySelectorAll(){return this.children}}}
context.document.createElement=element;
context.renderSeasons=()=>{};
const choice=context.choiceControls({id:'anime-1',title:'Test'});
choice.children[0].onclick();assert.equal(JSON.parse(storage.get('yume-season-choices'))['anime-1'],'watch');
choice.children[1].onclick();assert.equal(JSON.parse(storage.get('yume-season-choices'))['anime-1'],'skip');
choice.children[1].onclick();assert.equal(JSON.parse(storage.get('yume-season-choices'))['anime-1'],undefined);
choice.children[0].onclick();assert.equal(vm.runInContext('readChoices()["anime-1"]',context),'watch');
context.localStorage.setItem=()=>{throw Error('Storage blocked')};choice.children[1].onclick();assert.equal(vm.runInContext('seasonChoices["anime-1"]',context),'skip');
console.log('PASS: choice validation, watch/skip exclusivity, undo, persistence and blocked-storage fallback.');

assert.equal(context.releaseLabel({releaseDate:'2027-04'}),'aprile 2027 · giorno da annunciare');assert(!context.releaseLabel({releaseDate:'',releaseWindow:'Aprile – Giugno 2027'}).includes('Invalid'));for(const e of data.seasons.find(s=>s.key==='spring-2027').entries){const x=data.items[e.id];assert.equal(x.releaseStatus,'Annunciato');if(x.streaming.length)assert(x.streamingOfficialSource);assert(!('progress' in x));assert(!('rating' in x));}

assert(context.matchesCategory({genres:['Hentai']},'hentai'));assert(!context.matchesCategory({genres:['Ecchi']},'hentai'));assert(!context.matchesCategory({genres:['Hentai']},'anime'));assert(context.matchesCategory({genres:['Hentai']},'all'));

assert(!context.matchesCategory({id:'anime-32587',genres:['Hentai']},'hentai'));

assert.equal(vm.runInContext("durationLabel('0 min')",context),'Non indicata');assert.equal(vm.runInContext("scoreLabel('0')",context),'Non disponibile');assert.equal(vm.runInContext("scoreLabel('8.25')",context),'8.25 / 10');
