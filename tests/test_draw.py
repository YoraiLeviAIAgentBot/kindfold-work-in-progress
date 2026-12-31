"""What the picture and the questions make of a folder."""
import json, os, re, tempfile, unittest
from kindfold.check import check
from kindfold.draw import bars, page
from kindfold.read import load
from tests.test_check import ROOT, Folder

FORMS = {'forms/hot.toml': 'is = "view"\nasks = "Hot?"\nwords = ["guess"]\nof = ["part"]\nsilent = ""\n',
         'forms/way.toml': 'is = "link"\nsays = "x"\n[draw]\nline = "way"\n',
         'forms/agrees.toml': 'is = "link"\nsays = "x"\n',
         'forms/talks_to.toml': 'is = "link"\nsays = "x"\n[fields.over]\nlabel = "by"\n'}
PARTS = {f'{n}.toml': 'is = "part"\npromise = "x"\n' for n in 'abc'}


class Picture(unittest.TestCase):
    def world(self, files):
        with tempfile.TemporaryDirectory() as t:
            for f, x in {**ROOT, **FORMS, **PARTS, **files}.items():
                p = os.path.join(t, f); os.makedirs(os.path.dirname(p), exist_ok=True)
                with open(p, 'w', encoding='utf8') as o: o.write(x)
            w = load(t); h = page(w)
            return w, h, json.loads(re.search(r'var DATA=(.*);\n', h)[1])

    def test_bars(self):
        h = bars([{'who': 'Ada', 'from': 0, 'to': 1, 'what': 'listens'}, {'who': 'Ada', 'from': 3, 'to': 4, 'what': 'speaks'}], 's')
        self.assertEqual(h.count('class="who">Ada'), 1); self.assertIn('0.00% 25.00% 1fr', h); self.assertIn('75.00% 25.00% 1fr', h); self.assertIn('3–4 s', h)

    def test_a_question_draws_whom_it_asks(self):
        w, h, d = self.world({'a.toml': PARTS['a.toml'] + 'why = "**x** | a guess"\nsure = false'})
        v = next(v for v in d['views'] if v['asks'] == 'Hot?')
        self.assertTrue(v['only']); self.assertEqual(list(v['says'].values()), [[1, 'x · a guess']]); self.assertNotIn('False', h)
        w, h, d = self.world({})
        self.assertEqual(next(v for v in d['views'] if v['asks'] == 'Hot?')['says'], {'0': [1, 'nothing found']})

    def test_opens_with(self):
        about = ROOT['about.toml']
        w, h, d = self.world({'about.toml': about + '\n[draw]\nopens = "hot"\n'})
        self.assertEqual(d['views'][0]['asks'], 'Hot?'); self.assertLess(h.index('>Hot?</button>'), h.index('data-v="1"')); self.assertEqual(check(w)[0], [])
        w, h, d = self.world({'about.toml': about + '\n[draw]\nopens = "hott"\n'})
        self.assertNotEqual(d['views'][0]['asks'], 'Hot?'); self.assertEqual([(f, x) for _, f, x in check(w)[0]], [('draw.opens', 'no view is called "hott"; is "hot" meant?')])
        for x in ('["hot"]', '5', 'true'):
            w, h, d = self.world({'about.toml': about + f'\n[draw]\nopens = {x}\n'})
            self.assertEqual([f for _, f, _ in check(w)[0]], ['draw.opens'])

    def test_code(self):
        w, h, d = self.world({'a.py': 'x = 1\n' * 60, 'b.py': 'y = 2\n', 'c.py': ''})
        self.assertIn('a.py, 41–60', h); self.assertIn('<b>b.py</b>', h); self.assertNotIn('c.py', h)

    def test_words(self):
        w, h, d = self.world({'a.toml': PARTS['a.toml'] + 'why = "ten, but that is a guess"', 'b.toml': PARTS['b.toml'] + 'why = "guessing isn’t it"'})
        v = next(v for v in d['views'] if v['asks'] == 'Hot?')
        self.assertEqual([x for x in v['says'].values()], [[1, 'ten, but that is a guess']])       # b holds no such word, and silent = "" makes no hole of it

    def test_link_with_fields(self):
        w, h, d = self.world({'a.toml': PARTS['a.toml'] + 'talks_to = [{to = "b", says = "hello", over = "a wire", agrees = "c"}]'})
        a = next(c for c in w.all() if c.key == 'a')
        self.assertEqual([(n, z.key) for n, _, _, z, _ in w.ends(a)], [('talks_to', 'b'), ('agrees', 'c')])
        self.assertIn('hello · by: a wire', h)
        self.assertEqual(w.answer({'look': ['agrees']}, a)[1], ['c'])

    def test_way(self):
        w, h, d = self.world({'a.toml': PARTS['a.toml'] + 'way = ["b", "c", "b"]'})
        n = {c.key: i for i, c in enumerate(w.all())}
        self.assertEqual([x[:2] + x[5:] for x in d['edges']], [[n['b'], n['c'], 1], [n['c'], n['b'], 2]])


class LinkFields(Folder):
    def test_link_field_is_known(self):
        f = {'forms/talks_to.toml': FORMS['forms/talks_to.toml']}
        self.rule(self.link('[{to = "oven", over = "a wire"}]', **f), self.link('[{to = "oven", ower = "a wire"}]', **f), 'dough.toml', 'talks_to.ower', True)

    def test_bars_need_numbers(self):
        f = {'forms/recipe.toml': 'is = "kind"\nlike = "thing"\nsays = "x"\n[fields.when]\nshow = "bars"'}; x = 'is = "recipe"\npromise = "x"\nwhen = '
        self.rule({**f, 'egg.toml': x + '[{who = "egg", from = 0, to = 6}]'}, {**f, 'egg.toml': x + '[{who = "egg", from = "now"}]'}, 'egg.toml', 'when')


if __name__ == '__main__': unittest.main()
