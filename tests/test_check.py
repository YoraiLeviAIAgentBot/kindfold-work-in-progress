"""Each rule once kept and once broken. A folder is written as {file: text}; the forms beside the program hold, too."""
import contextlib, io, os, re, tempfile, unittest
from kindfold.__main__ import main
from kindfold.check import check
from kindfold.read import load, words

ROOT = {'about.toml': 'is = "idea"\nname = "bread"\npromise = "warm bread"'}
OVEN = {'oven.toml': 'is = "part"\npromise = "gets hot"'}
RECIPE = 'is = "kind"\nlike = "thing"\nsays = "how to make it"\n'


def put(f, x):
    with open(f, 'w', encoding='utf8') as o: o.write(x)


class Folder(unittest.TestCase):
    def look(self, files):
        with tempfile.TemporaryDirectory() as t:
            for f, x in {**ROOT, **files}.items():
                p = os.path.join(t, f); os.makedirs(os.path.dirname(p), exist_ok=True)
                with open(p, 'w', encoding='utf8') as o: o.write(x)
            return check(load(t))

    def rule(self, good, bad, file, field, remark=False):
        """good says nothing; bad says exactly one thing, at this file and field"""
        self.assertEqual(self.look(good), ([], []))
        broken, remarks = self.look(bad)
        self.assertEqual([x[:2] for x in (remarks if remark else broken)], [(file, field)], broken + remarks)
        self.assertEqual(broken if remark else remarks, [])

    def link(self, value, **more): return {**OVEN, 'dough.toml': 'is = "part"\npromise = "rises"\ntalks_to = ' + value, **more}


class Rules(Folder):
    def test_readable(self): self.rule(OVEN, {'oven.toml': 'is = '}, 'oven.toml', '')
    def test_kind_is_known(self): self.rule(OVEN, {'oven.toml': 'is = "prat"\npromise = "gets hot"'}, 'oven.toml', 'is')
    def test_must(self): self.rule(OVEN, {'oven.toml': 'is = "part"\npromise = ""'}, 'oven.toml', 'promise')
    def test_field_is_known(self): self.rule(OVEN, {'oven.toml': 'is = "part"\npromise = "gets hot"\npromize = "x"'}, 'oven.toml', 'promize', True)

    def test_misspelt_in_a_table(self):
        x = 'is = "idea"\npromise = "x"\nexamples = [{ n = 2, twice = 4 }, { n = 3, %s = 6 }]'
        self.rule({'double.toml': x % 'twice'}, {'double.toml': x % 'twise'}, 'double.toml', 'examples.twise', True)

    def test_must_alone_makes_a_field_known(self):
        f = {'forms/plant.toml': RECIPE + 'must = ["water"]'}; x = 'is = "plant"\npromise = "x"\n'
        self.rule({**f, 'fern.toml': x + 'water = "daily"'}, {**f, 'fern.toml': x}, 'fern.toml', 'water')

    def test_drop(self):
        egg = {'egg.toml': 'is = "recipe"'}
        self.rule({'forms/recipe.toml': RECIPE + 'drop = ["promise"]', **egg}, {'forms/recipe.toml': RECIPE, **egg}, 'egg.toml', 'promise')

    def test_one_of(self):
        f = {'forms/recipe.toml': RECIPE + '[fields.state]\none_of = ["raw", "done"]'}; x = 'is = "recipe"\npromise = "x"\nstate = '
        self.rule({**f, 'egg.toml': x + '"raw"'}, {**f, 'egg.toml': x + '"burnt"'}, 'egg.toml', 'state')

    def test_shape(self):
        f = {'forms/recipe.toml': RECIPE + '[fields.why]\nshow = "pairs"'}; x = 'is = "recipe"\npromise = "x"\nwhy = '
        self.rule({**f, 'egg.toml': x + '{soft = "six minutes"}'}, {**f, 'egg.toml': x + '"soft"'}, 'egg.toml', 'why')

    def test_holds_counts_what_is_like_it(self):
        f = {'forms/shelf.toml': RECIPE + 'holds = ["part"]', 'forms/tool.toml': 'is = "kind"\nlike = "part"\nsays = "a tool"', 'shelf/about.toml': 'is = "shelf"\npromise = "x"'}
        self.rule({**f, 'shelf/a.toml': 'is = "tool"\npromise = "x"'}, {**f, 'shelf/a.toml': 'is = "idea"\npromise = "x"'}, 'shelf/a.toml', 'is')

    def test_link_finds(self): self.rule(self.link('"oven"'), self.link('["owen"]'), 'dough.toml', 'talks_to')
    def test_link_speaks(self): self.rule(self.link('[{to = "oven", says = "too wet"}]'), self.link('[{two = "oven"}]'), 'dough.toml', 'talks_to')

    def test_link_name_twice(self):
        two = {f'{r}/{f}': x for r in ('home', 'shop') for f, x in {'about.toml': 'is = "idea"\npromise = "x"', 'shelf.toml': OVEN['oven.toml']}.items()}
        self.rule(self.link('"shop/shelf"', **two), self.link('"shelf"', **two), 'dough.toml', 'talks_to')

    def test_link_to(self):
        f = {'forms/talks_to.toml': 'is = "link"\nsays = "x"\nto = ["part"]', 'tea.toml': 'is = "idea"\npromise = "x"'}
        self.rule(self.link('"oven"', **f), self.link('"tea"', **f), 'dough.toml', 'talks_to')

    def test_forms_name_only_what_is_there(self):
        for good, bad, field in (('like = "part"', 'like = "prat"', 'like'), ('holds = ["part"]', 'holds = ["prat"]', 'holds'), ('face = "code"', 'face = "cod"', 'face'),
                                 ('[draw]\nas = "row"', '[draw]\nas = "raw"', 'draw.as'), ('[fields.x]\nshow = "list"', '[fields.x]\nshow = "lots"', 'fields.x.show'),
                                 ("[found]\npattern = '(?P<name>a)'", "[found]\npattern = '(a)'", 'found.pattern')):
            k = 'is = "kind"\nsays = "x"\n'
            with self.subTest(field): self.rule({'forms/x.toml': k + good}, {'forms/x.toml': k + bad}, 'forms/x.toml', field)

    def test_view(self):
        v = 'is = "view"\nasks = "Hot?"\n'
        self.rule({'forms/hot.toml': v + 'of = ["part"]\nlines = ["talks_to"]'}, {'forms/hot.toml': v + 'back = "talks_too"'}, 'forms/hot.toml', 'back')

    def test_template(self):
        f = {'forms/recipe.toml': RECIPE}
        self.rule({**f, 'forms/recipe.html': '<b>{name}</b>{promise}'}, {**f, 'forms/recipe.html': '{promize}'}, 'forms/recipe.html', 'promize')

    def test_nothing_is_lost(self):
        a = {'cellar/wine.toml': 'is = "part"\npromise = "x"'}
        self.rule({**a, 'cellar/about.toml': 'is = "idea"\npromise = "x"'}, a, 'cellar/wine.toml', '')

    def test_kind_forgotten(self): self.rule(OVEN, {'oven.toml': 'promise = "gets hot"'}, 'oven.toml', 'is', True)
    def test_links_in_texts(self): self.rule({**OVEN, 'README.md': 'the [oven](oven.toml)'}, {'README.md': 'the [oven](oven.toml)'}, 'README.md', 'oven.toml')


class Commands(unittest.TestCase):
    def run_(self, *a):
        with contextlib.redirect_stdout(io.StringIO()) as o, contextlib.redirect_stderr(o): return main(list(a)), o.getvalue()

    def test_new_check_draw(self):
        with tempfile.TemporaryDirectory() as t:
            p = os.path.join(t, 'the-oven')
            self.assertEqual(self.run_('new', 'part', p)[0], 0)
            code, says = self.run_('check', p)                 # new writes the empty promise, check asks for it
            self.assertEqual(code, 1); self.assertIn('about.toml: promise', says)
            f = os.path.join(p, 'about.toml')
            put(f, re.sub(r'(?m)^(promise +=) ""', r'\1 "gets hot"', words(f)))
            self.assertEqual(self.run_('check', p)[0], 0)
            self.assertEqual(self.run_('new', 'part', p)[0], 1)  # never writes over something
            self.assertEqual(self.run_('draw', p, os.path.join(t, 'out'))[0], 0)
            self.assertIn('gets hot', words(os.path.join(t, 'out', 'index.html')))

    def test_new_says_which_kinds_there_are(self):
        self.assertEqual(self.run_('new', 'prat', os.path.join(tempfile.gettempdir(), 'never-written'))[0], 1)
        code, says = self.run_('new'); self.assertEqual(code, 0)
        for x in ('part', 'talks_to', 'What is there?'): self.assertIn(x, says)

    def test_new_says_what_may_be_meant(self):
        from kindfold.__main__ import new
        self.assertIn('is "idea" meant?', new('ida', 'x.toml'))

    def test_new_leaves_strange_forms_alone(self):
        with tempfile.TemporaryDirectory() as t:
            os.mkdir(os.path.join(t, 'forms'))
            with open(os.path.join(t, 'forms', 'login.html'), 'wb') as o: o.write(b'\xff')
            self.assertEqual(self.run_('new', 'idea', os.path.join(t, 'a.toml'))[0], 0)
            self.assertIn('[{given = "", get = ""}]', words(os.path.join(t, 'a.toml')))

    def test_new_form(self):
        with tempfile.TemporaryDirectory() as t:
            put(os.path.join(t, 'about.toml'), ROOT['about.toml'])
            for kind, field in (('kind', 'says'), ('link', 'says'), ('view', 'asks')):
                f = os.path.join(t, 'forms', 'my-' + kind + '.toml'); self.assertEqual(self.run_('new', kind, f)[0], 0)
                put(f, words(f).replace(field + ' = ""', field + ' = "x"'))
            self.assertEqual(check(load(t)), ([], []))

    def test_no_such_folder(self):
        for a in (('check', '/not-here'), ('draw', '/not-here', '/out')):
            code, says = self.run_(*a); self.assertEqual(code, 2); self.assertIn('/not-here', says)

    def test_help(self): self.assertEqual(self.run_()[0], 2)


if __name__ == '__main__': unittest.main()
