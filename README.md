# Yume — La libreria anime e manga di Xuthar

Sito personale in italiano, con grafica originale e catalogo navigabile.

## Contenuti
- 752 anime e 275 manga/novel.
- 1.341 volumi posseduti, con dettagli delle edizioni.
- 928 copertine ottimizzate salvate localmente.
- Ricerca, filtri e voti di Xuthar; liste personali del visitatore in `mie-liste.html`.

## Pubblicazione
Sito statico senza dipendenze di compilazione. GitHub Pages pubblica dal ramo `main`, cartella radice `/`.
I percorsi delle risorse sono relativi e compatibili con `/yume-anime-manga/`.

## Aggiornamento dei dati
`library.json` contiene l’importazione della lista del 15 ottobre 2026. La sincronizzazione automatica con Google Sheets non è attiva. I dati originali nel foglio non vengono modificati dal sito.
I volumi posseduti e il totale dell’opera sono distinti: alcune edizioni raccolgono più volumi originali.

## Crediti
Copertine e generi associati tramite AniList e identificativi MyAnimeList. Le immagini appartengono ai rispettivi autori ed editori. Le opere classificate per adulti e quelle senza copertina disponibile usano un riquadro neutro.
Illustrazione principale originale generata con AI. Non viene concessa alcuna licenza sulle immagini di terzi.

## Cast, sigle e cronologia
Le schede dei 752 anime includono i crediti disponibili: personaggi e doppiatori, opening/ending, artisti ed episodi di utilizzo. `anime-details.json` raccoglie 7.076 associazioni di cast e 2.392 sigle, con fonte MAL e data di verifica. I 624 collegamenti YouTube diretti forniti dalla fonte sono distinti dalle ricerche del brano. Le informazioni mancanti sono segnalate nelle schede.

Registro delle modifiche: `CHANGELOG.md`. Contesto per riprendere il progetto: `PROGETTO_ANIME_E_MANGA.md`.

Importazione riprendibile: `python import-anime-details.py` (richiede `lxml`). Verifiche: `python test-anime-import.py`, `node verify-anime-credits.cjs`, `node --check app.js`, `node --check anime-credits.js`.

## Seasons 2026
La pagina `seasons.html` raccoglie Summer 2026 (265 presenze), Autumn 2026 (199), Winter 2026 (230), Winter 2027 (81) e Spring 2027 (35): 703 schede conservate. Aggiornamento del 5 dicembre: aggiunta Senren*Banka e ricontrollate le tre stagioni più recenti, date complete distinte dai periodi indicativi e conferme ufficiali conservate in caso di differenze con MAL. TV, ONA, OVA, film e special sono ricercabili e filtrabili per formato e streaming italiano.

`seasons.json` conserva il catalogo; `data/season-summaries-it.json` le sintesi editoriali e `data/season-italian-metadata.json` le denominazioni italiane documentate. Le informazioni assenti sono esplicite. Acquisti e noleggi sono distinti dagli abbonamenti. Le copertine aggiuntive sono caricate direttamente da MAL senza referrer; quelle per adulti non vengono mostrate.

Aggiornamento manuale: `python import-seasons.py`, `python enrich-seasons-it.py`, `python finalize-seasons.py`, `node verify-seasons.cjs`. Gli importatori usano pagine pubbliche e cache temporanee; i testi editoriali rimangono versionati. Il calendario segue MAL, distinto dalle date italiane di disponibilità.


### Calendario episodi e atmosfera stagionale

Il calendario nella pagina `calendario-anime.html`, accessibile dalla home e dal menu, usa `data/episode-calendar.json`, aggiornato ogni giorno alle 04:17 UTC dal workflow **Aggiorna calendario episodi** (avviabile anche manualmente). Il workflow interroga le uscite italiane datate di AnimeClick, associa al catalogo solo titoli univoci, conserva lo storico recente e pubblica esplicitamente il sito con Pages. Non genera ricorrenze, non cambia stati personali e non scrive nei fogli Google. Se AnimeClick blocca le richieste (es. HTTP 429) o modifica la struttura, il workflow registra un warning ma termina correttamente conservando l’ultimo calendario verificato, senza cambiare `updatedAt` e senza ripubblicare il sito. In assenza di una cache valida l'esecuzione fallisce realmente. Il sito segnala dati più vecchi di 48 ore. Le esecuzioni programmate GitHub possono subire ritardi; controllare Actions in caso di aggiornamento in ritardo.

`seasonal.js` usa la data Europe/Rome: Halloween dal 1 al 31 ottobre, Natale dall’8 dicembre al 6 gennaio. Il cambio avviene automaticamente anche nelle schede aperte; il pulsante decorazioni memorizza solo una preferenza locale.

Verifica: `node verify-calendar-seasonal.cjs` e `node verify-tonight.cjs`. Lo script Python richiede `lxml`; gli altri componenti funzionano senza dipendenze aggiuntive.


### Uscite manga e novel IT / EN

`uscite-manga.html` legge `data/book-calendar.json`: filtri per lingua, formato, editore e titolo, navigazione per settimana, passaggio automatico alla settimana attuale e rilettura dei dati nelle schede aperte. Il workflow **Aggiorna calendario manga e novel** aggiorna ogni lunedì alle 05:37 UTC e pubblica esplicitamente Pages. Condivide il gruppo di concorrenza del calendario anime per evitare aggiornamenti simultanei.

Fonti: AnimeClick manga e novel per l’Italia; Seven Seas (cartaceo), Yen Press (edizioni EN del calendario, compresa distribuzione) e J-Novel Club (ebook completi) per l’inglese. Il parser JNC legge il JSON pubblico renderizzato dal server senza eseguire script esterni e scarta le prepubblicazioni. La finestra JNC dipende dagli eventi forniti dalla pagina. Non viene dichiarata una copertura completa di tutti gli editori inglesi. Le date EN non indicano l’arrivo nei negozi italiani.

Ogni fonte mantiene il suo ultimo controllo; un errore conserva i dati precedenti segnalando il problema. Se falliscono tutte, lo script non sovrascrive il calendario valido. Le pagine esplicitamente vuote sono accettate, quelle non riconosciute sono errori. Non si ricavano date per ricorrenza. Gli ISBN identificano le edizioni, altrimenti viene usata la scheda di origine. Il catalogo personale e i fogli restano separati.

Verifiche: `python verify-book-calendar.py`, `node verify-book-calendar.cjs`, `node verify-calendar-seasonal.cjs`, `node verify-tonight.cjs`.

Le schede dei titoli del calendario anime aprono la stagione corrispondente nella libreria tramite `index.html?anime=ID#catalogo`. I dati e il workflow di aggiornamento restano condivisi con il calendario precedente.


### Sezione J-pop · BiSH

`jpop.html` è l’indice degli artisti; `bish.html` contiene un archivio musicale indipendente dal catalogo anime/manga e dai suoi dati personali. La prima artista/gruppo è BiSH, con introduzione, sei componenti della formazione finale, quattro video ufficiali e la discografia audio in `data/jpop-bish.json`. Sono presenti i sette album in studio, i tre EP/mini-album, tre raccolte (incluso il vinile commemorativo 2026) e sette pubblicazioni con edizioni audio live. Le differenti scalette delle confezioni sono selezionabili e non vengono mescolate. Per REBOOT BiSH e FROM DUSK TiLL DAWN il CD è documentato ma la fonte non dettaglia separatamente le tracce: le lacune sono esplicite.

Titoli, date, fotografie e copertine provengono dall’archivio ufficiale BiSH/avex; profili e fonti sono collegati in pagina. I video diretti sono stati verificati tramite gli embed dell’archivio ufficiale e i relativi metadati YouTube. I link di ricerca sono etichettati come tali; i collegamenti Spotify dei singoli brani sono ricerche, mentre il profilo artista è quello collegato dal sito ufficiale. Nessun URL di traccia Spotify viene inventato. Progetti individuali e pubblicazioni collettive non sono classificati come album in studio BiSH. Aggiornamento editoriale verificato il 21 ottobre 2026.


### Niji no Conquistador

`niji-no-conquistador.html` usa lo stesso lettore discografico di BiSH ma carica `data/jpop-niji.json` tramite un attributo della pagina, senza dipendere da parametri dell’URL. Dieci componenti e due yokasei sono separate come nel profilo ufficiale verificato il 21 ottobre 2026; le foto delle formazioni storiche non vengono attribuite alla formazione attuale. I nomi sono trascritti dalle letture giapponesi ufficiali, comprese Yuika Obayashi e Ano Maejima.

Sono presenti 14 pubblicazioni audio con 167 tracce: 13 edizioni digitali del catalogo Apple Music (esclusi i singoli) e il cofanetto fisico Over the RAINBOW con 47 brani in tre CD, come nella fonte ufficiale. Le differenze di data/scaletta fra digitale e fisico sono esplicite. I sette brani di Rainbow Pulse e RAINBOW SUMMER SHOWER sono raccolti fra i mini-album per la navigazione. I video diretti provengono dall’archivio ufficiale, dal blog del gruppo o da JPU Records; Spotify offre ricerche per artista e brano, chiaramente etichettate. La scheda non dichiara di includere ogni confezione speciale o ogni pubblicazione video.

Verifiche: `node verify-niji.cjs` e `node verify-jpop.cjs`.

## Liste personali dei visitatori

- `visitor-lists.js` conserva le scelte anime nella chiave preesistente `yume-season-choices` (watch/skip), le informazioni di riserva in `yume-watch-snapshots` e gli acquisti in `yume-shopping-list`. Nessun account, invio al server o modifica ai dati della collezione.
- Seasons permette di scegliere gli anime; il calendario libri aggiunge singoli volumi/edizioni. Le selezioni restano disponibili dopo il cambio di settimana. ISBN e lingua, oppure URL della scheda e lingua, distinguono i volumi senza usare la data come identità.
- `mie-liste.html` raccoglie tutti gli anime selezionati e i volumi da comprare, con stato acquistato, filtri e stampa. Il cambio di browser/dispositivo e la cancellazione dei dati locali non preservano le liste.
- L’interfaccia Preferiti è rimossa; la vecchia chiave `yume-favorites` viene lasciata intatta e non è convertita automaticamente in una lista da vedere.
- Verifica: `node verify-visitor-lists.cjs`, `node verify-seasons.cjs`, `node verify-book-calendar.cjs`.

## Archivio permanente dei calendari

Gli aggiornamenti conservano tutte le date passate già presenti nei calendari, senza la precedente scadenza di 14/21 giorni. I calendari pubblici permettono di scegliere una data e navigare la relativa settimana. Il recupero iniziale usa le versioni JSON disponibili nella cronologia Git; non ricostruisce date assenti dalle fonti.

`data/book-calendar-history.json` e `data/episode-calendar-history.json` conservano le osservazioni degli annunci, comprese rettifiche e cancellazioni, con prima e ultima osservazione. Gli annunci passati non certificano un acquisto, una pubblicazione o una trasmissione effettiva. Le vecchie uscite future rimosse dalla fonte non vengono lasciate nel calendario corrente. Le copie storiche non scadono. I workflow committano anche gli archivi; la loro integrità è verificata da `python verify-calendar-history.py` prima degli aggiornamenti.

Le liste personali conservano i dati dei volumi scelti e informazioni di riserva degli anime, indipendentemente dalla settimana mostrata. Restano nel browser del visitatore, con i limiti descritti nella pagina delle liste.

### Revisione 7 novembre 2026
Confermati otto titoli Autumn 2026 tramite il palinsesto Crunchyroll Italia. Corrette due date di debutto e un link di Black Clover. Il calendario anime tenta due domini pubblici verificando le date prima di sostituire i dati precedenti. Calendario manga e light novel IT/EN controllato quotidianamente. Nessuna variazione agli acquisti, agli episodi visti o ai voti personali.

### Aggiornamento 3 dicembre 2026

`python scripts/update-seasons.py` aggiorna la stagione corrente e quelle future già esposte, preservando sintesi italiane, fonti ufficiali e dati personali. I nuovi titoli richiedono una scheda MAL valida; gli inserimenti adulti richiedono una revisione editoriale distinta. Il rapporto datato documenta variazioni e conflitti.

Tre nuove pagine musicali: Task have Fun, Peel the Apple e FES☆TIVE. Le fotografie promozionali del 3 dicembre sono documentate in `data/music-photo-sources-2026-12-03.json`. `scripts/cache-idol-portraits.py` produce copie leggere degli stessi file Commons già verificati, conservando autore, licenza e fonte nell’indice. In caso di rate limit interrompe nuove richieste e conserva i riferimenti remoti.

Aggiornamento del 5 dicembre: aggiunte Sakurazaka46 e Hinatazaka46 con 56 profili ufficiali fotografati, cinque edizioni CD per ciascun singolo 2026 e annuncio separato del singolo Hinatazaka46 di gennaio 2027. Fonti e crediti delle 68 immagini in `data/music-photo-sources-2026-12-05.json`. L’indice Commons dispone ora di copie locali per 307 voci, 32 in più rispetto al 3 dicembre. Calendario manga/novel con 1.400 registrazioni e archivio newsletter con 40 comunicazioni.
