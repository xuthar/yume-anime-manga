import importlib.util
import json
from pathlib import Path
import tempfile
import unittest

spec=importlib.util.spec_from_file_location('catalog',Path(__file__).with_name('sync-yume-cataloghi.py'))
catalog=importlib.util.module_from_spec(spec);spec.loader.exec_module(catalog)

class SyncTests(unittest.TestCase):
    def test_selects_complete_only(self):
        pdfs,views=catalog.parse_market('<a href="/catalogo/anteprima/anteprima-424">Anteprima 424</a><a href="https://engine.mangacomicsmarket.it/test file.pdf?user=abc">ANTEPRIMA 424 CATALOGO COMPLETO</a><a href="https://engine.mangacomicsmarket.it/wrong.pdf">Anteprima 424 Disney</a><a href="https://unknown.example/test.pdf">ANTEPRIMA 425 CATALOGO COMPLETO</a>')
        self.assertEqual(pdfs,{424:'https://engine.mangacomicsmarket.it/test%20file.pdf'})
        self.assertIn(424,views)
    def test_date_precision(self):
        a=catalog.parse_papers('<summary><strong>2026</strong></summary><a href="https://www.papersera.net/wp/novembre.pdf">NOVEMBRE &#8211; 423</a><summary><strong>2025</strong></summary><a href="https://www.papersera.net/wp/dicembre.pdf">DICEMBRE – 412</a>')
        self.assertEqual((a[423]['released'],a[412]['released']),('2026-11','2025-12'))
    def test_append_pdf_when_available_and_preserve_missing(self):
        issue=149
        def fake(url,prefix=False):
            if prefix:return not url.endswith('pending.pdf')
            if url==catalog.DIRECT_POSTS:return json.dumps([{'title':{'rendered':f'DIRECT {issue}'},'date':'2026-12-17T10:00:00'}])
            if url==catalog.DIRECT:return f'<a href="/wp-content/uploads/DIRECT-{issue}.pdf">Scarica</a>'
            if url.startswith(catalog.DIRECT):return ''
            if url==catalog.PAPERS:return '<summary>2026</summary><a href="/wp/423.pdf">NOVEMBRE – 423</a>'
            if url==catalog.MARKET:return '<a href="/catalogo/anteprima/anteprima-424">Anteprima 424</a><a href="https://engine.mangacomicsmarket.it/pending.pdf">ANTEPRIMA 424 CATALOGO COMPLETO</a>'
            raise ValueError(url)
        with tempfile.TemporaryDirectory() as q:
            path=Path(q)/'index.json'
            seed={'version':1,'entries':[{'series':'direct','number':148,'released':'2026-11-18','pdf':'https://catalogodirect.com/wp-content/DIRECT-148.pdf','source':catalog.DIRECT,'format':'pdf','provider':'Edizioni BD'}]}
            path.write_text(json.dumps(seed))
            entries=catalog.synchronize(path,request_fn=fake,today='2026-12-17')
            self.assertEqual(len(entries),4)
            self.assertEqual(next(e for e in entries if e['number']==424)['format'],'online')
            self.assertTrue(any(e['number']==148 for e in entries))
            prev=path.read_bytes()
            catalog.synchronize(path,request_fn=fake,today='2026-12-18')
            self.assertEqual(prev,path.read_bytes())

if __name__=='__main__':unittest.main()
