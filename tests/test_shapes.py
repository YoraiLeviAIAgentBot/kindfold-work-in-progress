"""Every word of the language with every wrong shape: nothing may crash, and what is wrong is named with its file."""
import os, tempfile, unittest
from kindfold.check import check
from kindfold.draw import page
from kindfold.read import load

VALUES = ('5', 'true', '"x"', '["part"]', '[1, 2]', '{a = 1}', '[{a = 1}]', '[]', '2026-12-31')
BASE = {'about.toml': {'is': '"picture"', 'name': '"all"', 'promise': '"x"'},
        'a.toml': {'is': '"part"', 'promise': '"x"', 'why': '"a guess"', 'goes': '["b"]'},
        'b.toml': {'is': '"part"', 'promise': '"x"'},
        'forms/part.toml': {'is': '"kind"', 'says': '"x"'},
        'forms/hot.toml': {'is': '"view"', 'asks': '"Hot?"'},
        'forms/goes.toml': {'is': '"link"', 'says': '"x"'}}
CONCEPT = 'is name promise order draw goes why needs examples status draw.opens draw.columns draw.kid_width draw.kids draw.colour draw.wide draw.as'
WORDS = {'about.toml': CONCEPT, 'a.toml': CONCEPT,
         'forms/part.toml': 'is like says face must drop holds fields found starts draw order fields.why fields.why.says fields.why.show fields.why.label fields.why.unit fields.why.one_of found.in found.of found.pattern draw.as draw.colour draw.columns draw.kids',
         'forms/hot.toml': 'is asks of look words above shows faces back missing silent lines order brief',
         'forms/goes.toml': 'is says to back tries fields draw order fields.why draw.line draw.colour'}


class Shapes(unittest.TestCase):
    def tried(self, file, word, value):
        with tempfile.TemporaryDirectory() as t:
            os.mkdir(os.path.join(t, 'forms'))
            for f, d in {**BASE, 'README.md': None}.items():
                if f == file:
                    d = {**d, word: value}
                    if word.startswith('found.'): d = {'found.of': '["part"]', 'found.pattern': "'^(?P<name>x)'", **d}
                with open(os.path.join(t, f), 'w', encoding='utf8') as o: o.write('x\n' if d is None else ''.join(f'{k} = {v}\n' for k, v in d.items()))
            w = load(t); page(w)
            return check(w)[0]

    def test_nothing_crashes(self):
        for file, words in WORDS.items():
            for word in words.split():
                for value in VALUES:
                    with self.subTest(file=file, word=word, value=value): self.tried(file, word, value)

    def test_it_is_named(self):
        for file, word, value, says in (('about.toml', 'draw', '"wide"', 'draw has to be a table'), ('a.toml', 'order', '"first"', 'order has to be a number'),
                                        ('forms/part.toml', 'must', '5', 'must has to be a list of names'), ('forms/part.toml', 'fields.why', '"x"', 'fields.why has to be a table'),
                                        ('forms/part.toml', 'fields.why.label', '5', 'fields.why.label has to be text'), ('forms/hot.toml', 'brief', '"yes"', 'brief has to be true or false')):
            with self.subTest(word=word): self.assertIn((file, '', says), self.tried(file, word, value))

    def test_one_name_needs_no_list(self):
        self.assertEqual(self.tried('forms/hot.toml', 'of', '"part"'), [])


if __name__ == '__main__': unittest.main()
