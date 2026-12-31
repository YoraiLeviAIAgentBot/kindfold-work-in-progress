"""The map in the browser reads a folder as read.py does: the same concepts, order, colours and links"""
import json, os, shutil, subprocess, unittest
from kindfold.read import HERE, load, words

AT, PACKED = os.path.join(HERE, 'forms'), os.path.join(HERE, 'map', 'forms.json')
NODE = os.environ.get('NODE') or shutil.which('node')
PLACES = [f'examples/{x}' for x in sorted(os.listdir(os.path.join(HERE, 'examples')))] + ['kindfold']


class Map(unittest.TestCase):
    def test_the_forms_packed_along_are_the_forms(self):
        self.assertEqual(json.loads(words(PACKED)), forms(), 'forms/ was changed: python3 -m tests.test_map packs it again')

    @unittest.skipUnless(NODE, 'no Node here')
    def test_same_concepts_and_links(self):
        for p in PLACES:
            with self.subTest(p):
                w = load(os.path.join(HERE, p))
                o = subprocess.run([NODE, 'tests/read.mjs', p, 'map/forms.json'], cwd=HERE, capture_output=True, text=True, timeout=60); self.assertEqual(o.returncode, 0, o.stderr)
                there = {c['path']: c for c in json.loads(o.stdout)['concepts']}
                here = {c.path: dict(path=c.path, kind=c.kind, name=c.name, colour=w.kinds.get(c.kind, {}).get('draw', {}).get('colour'), kids=[k.path for k in c.kids],
                                     links=[[n, z.path, x] for n, _, x, z, _ in w.ends(c) if z], lost=[[n, x] for n, _, x, z, _ in w.ends(c) if not z]) for c in w.all()}
                self.assertEqual(set(here), set(there))
                for k in here: self.assertEqual({**here[k], 'links': sorted(here[k]['links']), 'lost': sorted(here[k]['lost'])}, {**there[k], 'links': sorted(there[k]['links']), 'lost': sorted(there[k]['lost'])})


def forms(): return {f[:-5]: words(os.path.join(AT, f)) for f in sorted(os.listdir(AT)) if f.endswith('.toml')}


if __name__ == '__main__':
    with open(PACKED, 'w', encoding='utf8') as o: o.write(json.dumps(forms(), ensure_ascii=False, indent=0) + '\n')
