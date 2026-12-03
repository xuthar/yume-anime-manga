/* Verified official profiles and photographs · 3 December 2026. */
(() => {
 'use strict';
 const catalog=window.YumeIdolsDiscovery;if(!catalog)return;
 const rows=[
  {
    "category": "groups",
    "name": "Task have Fun",
    "group": null,
    "image": "assets/jpop/task-have-fun/group.webp",
    "source": "https://taskhavefun.net/profiles",
    "jpopPage": "task-have-fun.html",
    "editorialBio": "Selezione documentata di album; la pagina non dichiara di censire ogni singolo o pubblicazione digitale."
  },
  {
    "category": "music",
    "name": "Fuka Kumazawa",
    "alternate": "熊澤風花",
    "group": "Task have Fun",
    "image": "assets/jpop/task-have-fun/fuka-kumazawa.webp",
    "source": "https://taskhavefun.net/profiles",
    "jpopPage": "task-have-fun.html",
    "editorialBio": "Nata il 2 luglio 2002 · colore rosso."
  },
  {
    "category": "music",
    "name": "Kyoka Shiraoka",
    "alternate": "白岡今日花",
    "group": "Task have Fun",
    "image": "assets/jpop/task-have-fun/kyoka-shiraoka.webp",
    "source": "https://taskhavefun.net/profiles",
    "jpopPage": "task-have-fun.html",
    "editorialBio": "Nata il 25 giugno 2002 · colore blu."
  },
  {
    "category": "music",
    "name": "Natsuki Satonaka",
    "alternate": "里仲菜月",
    "group": "Task have Fun",
    "image": "assets/jpop/task-have-fun/natsuki-satonaka.webp",
    "source": "https://taskhavefun.net/profiles",
    "jpopPage": "task-have-fun.html",
    "editorialBio": "Nata il 10 luglio 2003 · colore verde."
  },
  {
    "category": "groups",
    "name": "Peel the Apple",
    "group": null,
    "image": "assets/jpop/peel-the-apple/group.webp",
    "source": "https://peel-the-apple.com/profile/",
    "jpopPage": "peel-the-apple.html",
    "editorialBio": "Profilo attuale: sette componenti e due membri di supporto. Apple bobbing documenta la formazione e le confezioni del 2023, distinte dalla formazione attuale."
  },
  {
    "category": "music",
    "name": "Rin Asahara",
    "alternate": "浅原 凜",
    "group": "Peel the Apple",
    "image": "assets/jpop/peel-the-apple/rin-asahara.webp",
    "source": "https://peel-the-apple.com/profile/",
    "jpopPage": "peel-the-apple.html",
    "editorialBio": "Componente elencata nel profilo ufficiale verificato il 3 dicembre 2026."
  },
  {
    "category": "music",
    "name": "Kokone Sano",
    "alternate": "佐野 心音",
    "group": "Peel the Apple",
    "image": "assets/jpop/peel-the-apple/kokone-sano.webp",
    "source": "https://peel-the-apple.com/profile/",
    "jpopPage": "peel-the-apple.html",
    "editorialBio": "Componente elencata nel profilo ufficiale verificato il 3 dicembre 2026."
  },
  {
    "category": "music",
    "name": "Reina Yamazaki",
    "alternate": "山崎 玲奈",
    "group": "Peel the Apple",
    "image": "assets/jpop/peel-the-apple/reina-yamazaki.webp",
    "source": "https://peel-the-apple.com/profile/",
    "jpopPage": "peel-the-apple.html",
    "editorialBio": "Componente elencata nel profilo ufficiale verificato il 3 dicembre 2026."
  },
  {
    "category": "music",
    "name": "Kei Amamiya",
    "alternate": "天宮 けい",
    "group": "Peel the Apple",
    "image": "assets/jpop/peel-the-apple/kei-amamiya.webp",
    "source": "https://peel-the-apple.com/profile/",
    "jpopPage": "peel-the-apple.html",
    "editorialBio": "Componente elencata nel profilo ufficiale verificato il 3 dicembre 2026."
  },
  {
    "category": "music",
    "name": "Miyu Iwashita",
    "alternate": "岩下 美友",
    "group": "Peel the Apple",
    "image": "assets/jpop/peel-the-apple/miyu-iwashita.webp",
    "source": "https://peel-the-apple.com/profile/",
    "jpopPage": "peel-the-apple.html",
    "editorialBio": "Componente elencata nel profilo ufficiale verificato il 3 dicembre 2026."
  },
  {
    "category": "music",
    "name": "Io Kishigami",
    "alternate": "岸上 いお",
    "group": "Peel the Apple",
    "image": "assets/jpop/peel-the-apple/io-kishigami.webp",
    "source": "https://peel-the-apple.com/profile/",
    "jpopPage": "peel-the-apple.html",
    "editorialBio": "Componente elencata nel profilo ufficiale verificato il 3 dicembre 2026."
  },
  {
    "category": "music",
    "name": "Rina Takatsuki",
    "alternate": "髙月 りな",
    "group": "Peel the Apple",
    "image": "assets/jpop/peel-the-apple/rina-takatsuki.webp",
    "source": "https://peel-the-apple.com/profile/",
    "jpopPage": "peel-the-apple.html",
    "editorialBio": "Componente elencata nel profilo ufficiale verificato il 3 dicembre 2026."
  },
  {
    "category": "music",
    "name": "Yui Morikawa",
    "alternate": "森川 結衣",
    "group": "Peel the Apple",
    "image": "assets/jpop/peel-the-apple/yui-morikawa.webp",
    "source": "https://peel-the-apple.com/profile/",
    "jpopPage": "peel-the-apple.html",
    "editorialBio": "Componente di supporto elencata nel profilo ufficiale."
  },
  {
    "category": "music",
    "name": "Mion Ichinose",
    "alternate": "一ノ瀬 澪音",
    "group": "Peel the Apple",
    "image": "assets/jpop/peel-the-apple/mion-ichinose.webp",
    "source": "https://peel-the-apple.com/profile/",
    "jpopPage": "peel-the-apple.html",
    "editorialBio": "Componente di supporto elencata nel profilo ufficiale."
  },
  {
    "category": "groups",
    "name": "FES☆TIVE",
    "group": null,
    "image": "assets/jpop/festive/group.webp",
    "source": "https://fstv.rizepro.net/profile",
    "jpopPage": "festive.html",
    "editorialBio": "Otto componenti nel profilo ufficiale verificato il 3 dicembre 2026. Selezione discografica iniziale, con tre confezioni audio distinte."
  },
  {
    "category": "music",
    "name": "Riona Yoda",
    "alternate": "与田理央那",
    "group": "FES☆TIVE",
    "image": "assets/jpop/festive/riona-yoda.webp",
    "source": "https://fstv.rizepro.net/profile",
    "jpopPage": "festive.html",
    "editorialBio": "Componente elencata nel profilo ufficiale verificato il 3 dicembre 2026."
  },
  {
    "category": "music",
    "name": "Maaya Nishina",
    "alternate": "仁科茉彩",
    "group": "FES☆TIVE",
    "image": "assets/jpop/festive/maaya-nishina.webp",
    "source": "https://fstv.rizepro.net/profile",
    "jpopPage": "festive.html",
    "editorialBio": "Componente elencata nel profilo ufficiale verificato il 3 dicembre 2026."
  },
  {
    "category": "music",
    "name": "Nanami Hoshino",
    "alternate": "星乃ななみ",
    "group": "FES☆TIVE",
    "image": "assets/jpop/festive/nanami-hoshino.webp",
    "source": "https://fstv.rizepro.net/profile",
    "jpopPage": "festive.html",
    "editorialBio": "Componente elencata nel profilo ufficiale verificato il 3 dicembre 2026."
  },
  {
    "category": "music",
    "name": "Airi Koshiba",
    "alternate": "小柴あいり",
    "group": "FES☆TIVE",
    "image": "assets/jpop/festive/airi-koshiba.webp",
    "source": "https://fstv.rizepro.net/profile",
    "jpopPage": "festive.html",
    "editorialBio": "Componente elencata nel profilo ufficiale verificato il 3 dicembre 2026."
  },
  {
    "category": "music",
    "name": "Rena Kawai",
    "alternate": "カワイレナ",
    "group": "FES☆TIVE",
    "image": "assets/jpop/festive/rena-kawai.webp",
    "source": "https://fstv.rizepro.net/profile",
    "jpopPage": "festive.html",
    "editorialBio": "Componente elencata nel profilo ufficiale verificato il 3 dicembre 2026."
  },
  {
    "category": "music",
    "name": "Runa Shiromiya",
    "alternate": "白宮瑠夏",
    "group": "FES☆TIVE",
    "image": "assets/jpop/festive/runa-shiromiya.webp",
    "source": "https://fstv.rizepro.net/profile",
    "jpopPage": "festive.html",
    "editorialBio": "Componente elencata nel profilo ufficiale verificato il 3 dicembre 2026."
  },
  {
    "category": "music",
    "name": "Ruri Koto",
    "alternate": "琴るり",
    "group": "FES☆TIVE",
    "image": "assets/jpop/festive/ruri-koto.webp",
    "source": "https://fstv.rizepro.net/profile",
    "jpopPage": "festive.html",
    "editorialBio": "Componente elencata nel profilo ufficiale verificato il 3 dicembre 2026."
  },
  {
    "category": "music",
    "name": "Hina Kato",
    "alternate": "加藤ひな",
    "group": "FES☆TIVE",
    "image": "assets/jpop/festive/hina-kato.webp",
    "source": "https://fstv.rizepro.net/profile",
    "jpopPage": "festive.html",
    "editorialBio": "Componente elencata nel profilo ufficiale verificato il 3 dicembre 2026."
  },
  {
    "category": "groups",
    "name": "Perfume",
    "group": null,
    "image": "assets/jpop/perfume/group.webp",
    "source": "https://www.perfume-web.jp/profile/",
    "jpopPage": "perfume.html",
    "editorialBio": "Selezione iniziale basata sulle fonti ufficiali elencate. Non sono stati assegnati ritratti individuali o copertine senza un collegamento diretto verificato."
  },
  {
    "category": "music",
    "name": "a-chan",
    "alternate": "あ〜ちゃん",
    "group": "Perfume",
    "image": "assets/jpop/perfume/a-chan.webp",
    "source": "https://www.perfume-web.jp/profile/",
    "jpopPage": "perfume.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "KASHIYUKA",
    "alternate": "かしゆか",
    "group": "Perfume",
    "image": "assets/jpop/perfume/kashiyuka.webp",
    "source": "https://www.perfume-web.jp/profile/",
    "jpopPage": "perfume.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "NOCCHi",
    "alternate": "のっち",
    "group": "Perfume",
    "image": "assets/jpop/perfume/nocchi.webp",
    "source": "https://www.perfume-web.jp/profile/",
    "jpopPage": "perfume.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "groups",
    "name": "ME:I",
    "group": null,
    "image": "assets/jpop/mei/group.webp",
    "source": "https://me-i.jp/feature/profile",
    "jpopPage": "mei.html",
    "editorialBio": "Selezione iniziale basata sulle fonti ufficiali elencate. Non sono stati assegnati ritratti individuali o copertine senza un collegamento diretto verificato."
  },
  {
    "category": "music",
    "name": "MIU",
    "alternate": "",
    "group": "ME:I",
    "image": "assets/jpop/mei/miu.webp",
    "source": "https://me-i.jp/feature/profile",
    "jpopPage": "mei.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "MOMONA",
    "alternate": "",
    "group": "ME:I",
    "image": "assets/jpop/mei/momona.webp",
    "source": "https://me-i.jp/feature/profile",
    "jpopPage": "mei.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "AYANE",
    "alternate": "",
    "group": "ME:I",
    "image": "assets/jpop/mei/ayane.webp",
    "source": "https://me-i.jp/feature/profile",
    "jpopPage": "mei.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "KEIKO",
    "alternate": "",
    "group": "ME:I",
    "image": "assets/jpop/mei/keiko.webp",
    "source": "https://me-i.jp/feature/profile",
    "jpopPage": "mei.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "RINON",
    "alternate": "",
    "group": "ME:I",
    "image": "assets/jpop/mei/rinon.webp",
    "source": "https://me-i.jp/feature/profile",
    "jpopPage": "mei.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "SUZU",
    "alternate": "",
    "group": "ME:I",
    "image": "assets/jpop/mei/suzu.webp",
    "source": "https://me-i.jp/feature/profile",
    "jpopPage": "mei.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "TSUZUMI",
    "alternate": "",
    "group": "ME:I",
    "image": "assets/jpop/mei/tsuzumi.webp",
    "source": "https://me-i.jp/feature/profile",
    "jpopPage": "mei.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "groups",
    "name": "ATARASHII GAKKO!",
    "group": null,
    "image": "assets/jpop/atarashii-gakko/group.webp",
    "source": "https://atarashiigakko.com/profile/",
    "jpopPage": "atarashii-gakko.html",
    "editorialBio": "Selezione iniziale basata sulle fonti ufficiali elencate. Non sono stati assegnati ritratti individuali o copertine senza un collegamento diretto verificato."
  },
  {
    "category": "music",
    "name": "MIZYU",
    "alternate": "ミヂュ",
    "group": "ATARASHII GAKKO!",
    "image": "assets/jpop/atarashii-gakko/mizyu.webp",
    "source": "https://atarashiigakko.com/profile/",
    "jpopPage": "atarashii-gakko.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "RIN",
    "alternate": "リン",
    "group": "ATARASHII GAKKO!",
    "image": "assets/jpop/atarashii-gakko/rin.webp",
    "source": "https://atarashiigakko.com/profile/",
    "jpopPage": "atarashii-gakko.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "SUZUKA",
    "alternate": "スズカ",
    "group": "ATARASHII GAKKO!",
    "image": "assets/jpop/atarashii-gakko/suzuka.webp",
    "source": "https://atarashiigakko.com/profile/",
    "jpopPage": "atarashii-gakko.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "KANON",
    "alternate": "カノン",
    "group": "ATARASHII GAKKO!",
    "image": "assets/jpop/atarashii-gakko/kanon.webp",
    "source": "https://atarashiigakko.com/profile/",
    "jpopPage": "atarashii-gakko.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "groups",
    "name": "NiziU",
    "group": null,
    "image": "assets/jpop/niziu/group.webp",
    "source": "https://niziu.jype.com/profile",
    "jpopPage": "niziu.html",
    "editorialBio": "Selezione iniziale basata sulle fonti ufficiali elencate. Non sono stati assegnati ritratti individuali o copertine senza un collegamento diretto verificato."
  },
  {
    "category": "music",
    "name": "MAKO",
    "alternate": "",
    "group": "NiziU",
    "image": "assets/jpop/niziu/mako.webp",
    "source": "https://niziu.jype.com/profile",
    "jpopPage": "niziu.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "RIO",
    "alternate": "",
    "group": "NiziU",
    "image": "assets/jpop/niziu/rio.webp",
    "source": "https://niziu.jype.com/profile",
    "jpopPage": "niziu.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "MAYA",
    "alternate": "",
    "group": "NiziU",
    "image": "assets/jpop/niziu/maya.webp",
    "source": "https://niziu.jype.com/profile",
    "jpopPage": "niziu.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "RIKU",
    "alternate": "",
    "group": "NiziU",
    "image": "assets/jpop/niziu/riku.webp",
    "source": "https://niziu.jype.com/profile",
    "jpopPage": "niziu.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "AYAKA",
    "alternate": "",
    "group": "NiziU",
    "image": "assets/jpop/niziu/ayaka.webp",
    "source": "https://niziu.jype.com/profile",
    "jpopPage": "niziu.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "MAYUKA",
    "alternate": "",
    "group": "NiziU",
    "image": "assets/jpop/niziu/mayuka.webp",
    "source": "https://niziu.jype.com/profile",
    "jpopPage": "niziu.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "RIMA",
    "alternate": "",
    "group": "NiziU",
    "image": "assets/jpop/niziu/rima.webp",
    "source": "https://niziu.jype.com/profile",
    "jpopPage": "niziu.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "MIIHI",
    "alternate": "",
    "group": "NiziU",
    "image": "assets/jpop/niziu/miihi.webp",
    "source": "https://niziu.jype.com/profile",
    "jpopPage": "niziu.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "NINA",
    "alternate": "",
    "group": "NiziU",
    "image": "assets/jpop/niziu/nina.webp",
    "source": "https://niziu.jype.com/profile",
    "jpopPage": "niziu.html",
    "editorialBio": "Componente elencata nel profilo ufficiale del gruppo."
  },
  {
    "category": "music",
    "name": "Reol",
    "alternate": "れをる",
    "group": null,
    "image": "assets/jpop/reol/group.webp",
    "source": "https://reol.jp/",
    "jpopPage": "reol.html",
    "editorialBio": "Artista solista giapponese; profilo e pubblicazioni consultabili sul sito ufficiale."
  },
  {
    "category": "music",
    "name": "Hikaru Utada",
    "alternate": "宇多田ヒカル",
    "group": null,
    "image": "assets/jpop/hikaru-utada/group.webp",
    "source": "https://www.utadahikaru.jp/profile/",
    "jpopPage": "hikaru-utada.html",
    "editorialBio": "Cantautrice e produttrice giapponese; profilo e discografia consultabili sul sito ufficiale."
  }
];
 const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
 const people=catalog.people.slice();let added=0,enhanced=0;
 for(const row of rows){
  const names=new Set([row.name,row.alternate].filter(Boolean).map(norm));
  const matches=people.map((p,i)=>({p,i})).filter(({p})=>p.category===row.category&&
   (!p.group||!row.group||norm(p.group)===norm(row.group))&&
   [p.name,p.alternate].some(n=>n&&names.has(norm(n))));
  if(matches.length>1)continue;
  const previous=matches[0]?.p;
  const record={...previous,...row,editorialPhoto:new URL(row.image,document.baseURI).href,
   editorialPhotoSource:row.source,editorialPhotoSourceLabel:'Sito ufficiale · diritti riservati',
   editorialPhotoAlternates:[],officialProfile:row.source,portraitReviewedAt:'2026-12-03',
   photoReviewedAt:'2026-12-03',sourceLabel:'Profilo ufficiale',sourceKind:'sito ufficiale'};
  delete record.image;
  if(previous){people[matches[0].i]=record;enhanced++}else{people.push(record);added++}
 }
 window.YumeIdolsDiscovery=Object.freeze({...catalog,people,updated:'2026-12-03',stats:{...catalog.stats,entries:people.length}});
 window.YumeMusicRefreshDec03=Object.freeze({added,enhanced,sourceRecords:rows.length});
})();
