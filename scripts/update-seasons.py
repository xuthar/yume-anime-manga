"""Refresh seasonal listings while preserving reviewed Italian and official metadata.

Each season is validated independently. Historical seasons, personal choices and
the personal library are never rewritten. New items require a verified MAL detail
page; a failed refresh leaves that season unchanged. No dates are extrapolated.
"""
import concurrent.futures
import datetime
import importlib.util
import json
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('season_import', ROOT / 'import-seasons.py')
source = importlib.util.module_from_spec(spec)
spec.loader.exec_module(source)


def release_date(raw):
    parts = raw.split('-') if raw else []
    if len(parts) != 3:
        return ''
    year, month, day = map(int, parts)
    if not month:
        return str(year)
    if not day:
        datetime.date(year, month, 1)
        return f'{year:04}-{month:02}'
    return datetime.date(year, month, day).isoformat()


def main():
    path = ROOT / 'seasons.json'
    data = json.loads(path.read_text())
    now = datetime.datetime.now(ZoneInfo("Europe/Rome"))
    checked = now.isoformat()
    today = now.date().isoformat()
    report = {'checkedAt': checked, 'source': 'MyAnimeList seasonal listings',
              'seasons': [], 'added': [], 'officialDateConflicts': [], 'errors': []}
    summaries = json.loads((ROOT / 'data/season-summaries-it.json').read_text())
    successes = 0
    # Refresh the running season and future seasons already exposed by the UI.
    for season in data['seasons']:
        year = season['year']
        quarter = {'winter': 1, 'spring': 2, 'summer': 3, 'autumn': 4}[season['key'].split('-')[0]]
        if (year, quarter) < (now.year, (now.month - 1) // 3 + 1):
            continue
        slug = 'fall' if quarter == 4 else ('winter', 'spring', 'summer')[quarter - 1]
        try:
            # Always retrieve a fresh season page; detail-page cache is reusable.
            fresh_html = source.get(season['sourceUrl'])
            (source.CACHE / (season['key'] + '.html')).write_text(fresh_html)
            fresh, items = source.parse_season(season['key'], season['label'], slug,
                                               season['period'], year)
            ids = [e['id'] for e in fresh['entries']]
            if len(ids) != len(set(ids)) or len(ids) < max(5, len(season['entries']) * .6):
                raise ValueError('Unexpected incomplete or duplicate seasonal listings')
            # New adult catalog entries need a separate editorial review.
            candidates = [x for k, x in items.items() if k not in data['items'] and not x['adult']]
            with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
                for item in pool.map(source.detail, candidates):
                    items[item['id']] = item
            accepted = []
            staged = {}
            for entry in fresh['entries']:
                ident = entry['id']
                incoming = items[ident]
                old = data['items'].get(ident)
                if not old and (incoming['adult'] or not incoming.get('detailsChecked')):
                    report['errors'].append({'id': ident, 'reason': 'New detail unavailable or editorial review required'})
                    continue
                item = dict(old or incoming)
                # These fields were read from this fresh seasonal page.
                for key in ('title', 'url', 'format', 'genres', 'studio', 'source',
                            'episodes', 'duration', 'score'):
                    item[key] = incoming[key]
                date = release_date(incoming['releaseDate'])
                official_date = old and old.get('scheduleSource') and 'myanimelist.net' not in old['scheduleSource']
                if official_date and date != old.get('releaseDate'):
                    report['officialDateConflicts'].append({'id': ident, 'official': old.get('releaseDate'),
                                                           'mal': date, 'source': old['scheduleSource']})
                else:
                    item['releaseDate'] = date
                    item['scheduleSource'] = fresh['sourceUrl']
                    item['scheduleCheckedAt'] = checked
                item['seasonListingCheckedAt'] = checked
                item['seasonListingSource'] = fresh['sourceUrl']
                # Official region-specific confirmations take precedence over a
                # third-party service aggregator; never transfer offers by name.
                item['streaming'] = incoming['streaming']
                if old and old.get('streamingOfficialSource'):
                    for offer in old['streaming']:
                        if offer not in item['streaming']:
                            item['streaming'].append(offer)
                item['streamingSource'] = incoming['streamingSource']
                if incoming['image'] and not item['adult'] and not str(item.get('image', '')).startswith('assets/'):
                    item['image'] = incoming['image']
                if not old:
                    item['synopsisIt'] = summaries.get(str(item['malId']), '')
                    item['synopsisSource'] = item['url']
                    item['synopsisNote'] = ('Sintesi editoriale dalla fonte MAL.' if item['synopsisIt']
                                            else 'Trama italiana in attesa di verifica.')
                    if not item['japanese']:
                        item['originalTitleNote'] = 'Titolo originale non indicato nella fonte verificata.'
                    if year > now.year:
                        item['releaseStatus'] = 'Annunciato'
                        item['releaseWindow'] = season['period']
                        item['scheduleNote'] = 'Collocazione MAL soggetta a variazioni; streaming italiano solo se documentato separatamente.'
                    report['added'].append({'id': ident, 'title': item['title']})
                for key in ('synopsisOriginal', 'otherStreaming', 'detailsError'):
                    item.pop(key, None)
                if item['adult']:
                    item['image'] = ''
                staged[ident] = item
                accepted.append(entry)
            if len(accepted) < len(season['entries']) * .6:
                raise ValueError('Too many unverified seasonal items')
            before = len(season['entries'])
            season['entries'] = accepted
            data['items'].update(staged)
            report['seasons'].append({'key': season['key'], 'before': before, 'after': len(accepted),
                                      'sourceUrl': fresh['sourceUrl']})
            successes += 1
            print(season['key'], before, '->', len(accepted), flush=True)
        except Exception as exc:
            report['errors'].append({'season': season['key'], 'reason': str(exc)})
            print('Preserved', season['key'], str(exc), flush=True)
    if not successes:
        raise RuntimeError('No fresh seasonal source could be verified')
    data['updatedAt'] = checked
    data['refreshNote'] = ('Palinsesti MAL aggiornati il ' + today +
                           '. Date ufficiali già documentate conservate; periodi senza giorno e disponibilità italiane restano distinti.')
    temp = path.with_suffix('.tmp')
    temp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
    temp.replace(path)
    report_path = ROOT / 'data' / ('season-refresh-' + today + '.json')
    report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    print('Added', len(report['added']), 'titles;', len(report['officialDateConflicts']), 'official dates preserved')


if __name__ == '__main__':
    main()
