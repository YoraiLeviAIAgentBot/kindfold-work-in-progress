"""The map in the browser reads a folder as read.py does: the same concepts, order, colours and links"""
import json, os, shutil, subprocess, unittest
from kindfold.read import HERE, load, words

AT, PACKED = os.path.join(HERE, 'forms'), os.path.join(HERE, 'map', 'forms.json')
NODE = os.environ.get('NODE') or shutil.which('node')
PLACES = [f'examples/{x}' for x in sorted(os.listdir(os.path.join(HERE, 'examples')))] + ['kindfold']


class Map(unittest.TestCase):
    def there(self, p):
        o = subprocess.run([NODE, 'tests/read.mjs', p, 'map/forms.json'], cwd=HERE, capture_output=True, text=True, timeout=60); self.assertEqual(o.returncode, 0, o.stderr)
        return json.loads(o.stdout)

    def test_the_forms_packed_along_are_the_forms(self):
        self.assertEqual(json.loads(words(PACKED)), forms(), 'forms/ was changed: python3 -m tests.test_map packs it again')

    @unittest.skipUnless(NODE, 'no Node here')
    def test_same_concepts_and_links(self):
        for p in PLACES:
            with self.subTest(p):
                w = load(os.path.join(HERE, p))
                there = {c['path']: c for c in self.there(p)['concepts']}
                here = {c.path: dict(path=c.path, kind=c.kind, name=c.name, colour=w.kinds.get(c.kind, {}).get('draw', {}).get('colour'), kids=[k.path for k in c.kids],
                                     links=[[n, z.path, x] for n, _, x, z, _ in w.ends(c) if z], lost=[[n, x] for n, _, x, z, _ in w.ends(c) if not z]) for c in w.all()}
                self.assertEqual(set(here), set(there))
                for k in here: self.assertEqual({**here[k], 'links': sorted(here[k]['links']), 'lost': sorted(here[k]['lost'])}, {**there[k], 'links': sorted(there[k]['links']), 'lost': sorted(there[k]['lost'])})

    @unittest.skipUnless(NODE, 'no Node here')
    def test_same_answers(self):
        """a question asked on the map gets from every concept what World.answer gives"""
        def told(v): return ' · '.join(f'{k.replace("_", " ").replace("-", " ")}: {told(x)}' for k, x in v.items()) if isinstance(v, dict) else ' · '.join(map(told, v)) if isinstance(v, list) else 'yes' if v is True else 'no' if v is False else str(v)
        for p in PLACES:
            w, there = load(os.path.join(HERE, p)), self.there(p)['asked']; here = {}
            for n, v in w.views.items():
                if not (v.get('look') or v.get('words') or v.get('back')): continue
                L = here[n] = {}
                for c in w.all():
                    if not (c.kind in v.get('of', []) if c.found else w.is_a(c.kind, v.get('of'))): continue
                    a = w.answer(v, c)
                    if a and v.get('missing') or not a and v.get('silent') == '': continue
                    L[c.path] = [True, told(a[1]) + ('' if a[2] is c else f' (from “{a[2].name}”)')] if a else [False, v.get('silent', 'says nothing yet')]
            for n in here:
                with self.subTest(p, asks=n): self.assertEqual(here[n], there.get(n, {}))

    @unittest.skipUnless(NODE, 'no Node here')
    def test_a_token_goes_to_github_alone(self):
        o = subprocess.run([NODE, 'tests/github.mjs'], cwd=HERE, capture_output=True, text=True, timeout=60); self.assertEqual(o.returncode, 0, o.stderr)

    @unittest.skipUnless(NODE, 'no Node here')
    def test_no_line_can_stop_the_page(self):
        o = subprocess.run([NODE, 'tests/slow.mjs'], cwd=HERE, capture_output=True, text=True, timeout=60); self.assertEqual(o.returncode, 0, o.stderr)


def forms(): return {f[:-5]: words(os.path.join(AT, f)) for f in sorted(os.listdir(AT)) if f.endswith('.toml')}


if __name__ == '__main__':
    with open(PACKED, 'w', encoding='utf8') as o: o.write(json.dumps(forms(), ensure_ascii=False, indent=0) + '\n')
