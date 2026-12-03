"""Keep small, attributed copies of the already verified Commons portraits.

No new identities are inferred. Missing/ambiguous credits and identity reviews
are skipped. The remote URL, file provenance and license remain in the index.
"""
import concurrent.futures
from datetime import datetime, timezone
import hashlib
import io
import json
from pathlib import Path
import urllib.request
import urllib.error
import threading

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / 'data/yume-photo-index.json'
DEST = ROOT / 'assets/idols/portraits'
RATE_LIMITED = threading.Event()


def cache(row):
    scope, key, record = row
    result = {'scope': scope, 'key': key, 'name': record['name']}
    identity = record.get('identityCheck') or {}
    if not (record.get('verified') and record.get('license') and record.get('author') and record.get('file')):
        return {**result, 'status': 'skipped', 'reason': 'Incomplete attribution or file identity'}
    if identity and not (identity.get('female') and (identity.get('nameMatch') or identity.get('portraitClaimMatches'))):
        return {**result, 'status': 'skipped', 'reason': 'Identity review required'}
    filename = hashlib.sha256(record['file'].encode()).hexdigest()[:20] + '.webp'
    output = DEST / filename
    if output.exists():
        return {**result, 'status': 'cached', 'localPhoto': str(output.relative_to(ROOT))}
    urls = list(dict.fromkeys([record['photo'], *record.get('alternates', [])]))
    error = ''
    for url in urls[:2]:
        if RATE_LIMITED.is_set():
            return {**result, 'status': 'unavailable', 'reason': 'Host rate limit; existing remote reference preserved'}
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Yume attributed portrait archive)'})
            with urllib.request.urlopen(req, timeout=9) as response:
                if not response.headers.get('Content-Type', '').startswith('image/'):
                    raise ValueError('Response is not an image')
                content = response.read(12_000_001)
            if len(content) > 12_000_000:
                raise ValueError('Image too large')
            image = ImageOps.exif_transpose(Image.open(io.BytesIO(content)))
            if min(image.size) < 160:
                raise ValueError('Image too small')
            image.thumbnail((560, 840))
            image.convert('RGB').save(output, 'WEBP', quality=84, method=5)
            return {**result, 'status': 'cached', 'localPhoto': str(output.relative_to(ROOT)),
                    'sourceImageUrl': url, 'bytes': output.stat().st_size}
        except urllib.error.HTTPError as exc:
            if exc.code == 429:
                RATE_LIMITED.set()
            error = str(exc)
        except Exception as exc:
            error = str(exc)
    return {**result, 'status': 'unavailable', 'reason': error}


def main():
    data = json.loads(INDEX.read_text())
    DEST.mkdir(parents=True, exist_ok=True)
    rows = [(scope, key, item) for scope in ('japan', 'asia', 'sport', 'global')
            for key, item in data[scope].items()]
    results = []
    checked = datetime.now(timezone.utc).isoformat()
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        for result in pool.map(cache, rows):
            results.append(result)
            if result['status'] == 'cached':
                data[result['scope']][result['key']].update(localPhoto=result['localPhoto'], localPhotoCheckedAt=checked)
            if len(results) % 40 == 0:
                print('Portraits', len(results), '/', len(rows), 'cached',
                      sum(r['status'] == 'cached' for r in results), flush=True)
    data['updated'] = checked
    INDEX.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
    summary = {status: sum(r['status'] == status for r in results)
               for status in ('cached', 'unavailable', 'skipped')}
    report = {'checkedAt': checked, 'summary': summary,
              'note': 'Small copies of the same already documented files. Original author, license and Commons file links remain in the shared index.',
              'results': results}
    (ROOT / 'data' / ('portrait-cache-' + checked[:10] + '.json')).write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    print(summary, flush=True)


if __name__ == '__main__':
    main()
