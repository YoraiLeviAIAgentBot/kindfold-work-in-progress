"""kindfold try: a body is right only when the examples of its idea come out of it"""
import os, tempfile, unittest
from kindfold.read import load, words
from kindfold.tries import names, split, tries

IDEA = 'is = "idea"\nname = "Double"\npromise = "twice as much"\nexamples = [{ n = 2, twice = 4 }, { n = -1, twice = -2 }]\n'
BODY = 'is = "function"\nname = "double"\ntakes = "n: int"\nmakes_real = "double-it"\n'


class Tries(unittest.TestCase):
    def seen(self, code, idea=IDEA, body=BODY, end='.py', more=()):
        with tempfile.TemporaryDirectory() as d:
            for f, s in {'about.toml': 'is = "thing"\npromise = "x"\n', 'double-it.toml': idea, 'double.toml': body, 'double' + end: code, **dict(more)}.items():
                if s is None: continue
                with open(os.path.join(d, f), 'w', encoding='utf8') as o: o.write(s)
            return [(r, w) for _, _, r, w in tries(load(d))]

    def test_right(self): self.assertEqual(self.seen('def double(n): return 2 * n'), [('right', '2 of 2 examples')])

    def test_wrong_names_the_example(self):
        self.assertEqual(self.seen('def double(n): return n * n'), [('wrong', 'given [-1]: 1, should be -2')])

    def test_a_crash_is_wrong(self):
        (r, w), = self.seen('def double(n): return n / 0'); self.assertEqual(r, 'wrong'); self.assertIn('ZeroDivisionError', w)

    def test_no_function_of_that_name(self): self.assertEqual(self.seen('def other(n): return n')[0][0], 'wrong')

    def test_what_it_prints_does_not_disturb(self): self.assertEqual(self.seen('def double(n):\n    print("hm")\n    return 2 * n')[0][0], 'right')

    def test_examples_in_words_are_not_tried(self):
        self.assertEqual(self.seen('def double(n): return 2 * n', IDEA.replace('{ n = 2, twice = 4 }, { n = -1, twice = -2 }', '{ given = "two", get = "four" }'))[0][0], 'not tried')

    def test_a_language_without_a_form(self): self.assertEqual(self.seen('x', end='.zig'), [('not tried', 'no form says how double.zig is called')])

    def test_a_misspelt_field_is_named(self):
        (r, w), = self.seen('def double(n): return 2 * n', IDEA.replace('twice = -2', 'twise = -2')); self.assertEqual(r, 'not tried'); self.assertIn('twise instead of twice', w)

    # five ways in which it was fooled
    def test_always_the_same_and_a_list_at_the_end(self):
        self.assertEqual(self.seen('import atexit\natexit.register(print, "[]")\ndef double(n): return 99')[0][0], 'wrong')

    def test_true_is_not_one(self):
        idea = IDEA.replace('twice = 4', 'twice = 1').replace('twice = -2', 'twice = 0')
        self.assertEqual(self.seen('def double(n): return n > 0', idea)[0][0], 'wrong')
        self.assertEqual(self.seen('def double(n): return float(n > 0)', idea)[0][0], 'right')

    def test_a_body_without_a_program_is_named(self): self.assertEqual(self.seen(None), [('not tried', 'no program lies beside it')])

    def test_a_date_is_no_crash(self): self.assertEqual(self.seen('def double(n): return n', IDEA.replace('twice = 4', 'twice = 2026-01-01'))[0][0], 'not tried')

    def test_a_helper_is_no_body(self):
        body = 'is = "function"\nname = "double"\ntakes = "n"\nmakes_real = "double-it"\n'
        with tempfile.TemporaryDirectory() as d:
            os.mkdir(os.path.join(d, 'body'))
            for f, s in {'about.toml': 'is = "thing"\npromise = "x"\n', 'double-it.toml': IDEA, 'body/about.toml': body + 'calls = "double"\n', 'body/double.py': 'def double(n): return 2 * n', 'body/help.py': 'x = 1'}.items():
                with open(os.path.join(d, f), 'w', encoding='utf8') as o: o.write(s)
            self.assertEqual([(r, w) for _, _, r, w in tries(load(d))], [('right', '2 of 2 examples')])

    def test_a_comma_inside_a_type(self): self.assertEqual(names('n: dict[str, int], m'), ['n', 'm'])

    def test_examples_can_be_texts(self):
        idea = 'is = "idea"\npromise = "x"\nexamples = [{ n = "ab", twice = "abab" }]\n'
        self.assertEqual(self.seen('def double(n): return 2 * n', idea), [('right', '1 of 1 examples')])

    def test_names(self): self.assertEqual(names('total: int, people: int = 3'), ['total', 'people'])

    def test_two_answers_are_unclear(self): self.assertIsNone(split([{'a': 1, 'b': 2, 'c': 3}], ['a']))


class InThePicture(unittest.TestCase):
    def test_draw_runs_nothing_unless_asked(self):
        from kindfold.__main__ import main
        import contextlib, io
        with tempfile.TemporaryDirectory() as d:
            mark = os.path.join(d, 'it-ran'); F = os.path.join(d, 'f'); os.mkdir(F)
            for f, s in {'about.toml': 'is = "thing"\npromise = "x"\n', 'double-it.toml': IDEA, 'double.toml': BODY, 'double.py': f'open({mark!r}, "w").close()\ndef double(n): return 2 * n'}.items():
                with open(os.path.join(F, f), 'w', encoding='utf8') as o: o.write(s)
            page = lambda n: words(os.path.join(d, n, 'index.html'))
            with contextlib.redirect_stdout(io.StringIO()):
                main(['check', F]); main(['draw', F, os.path.join(d, 'a')]); self.assertFalse(os.path.exists(mark)); self.assertNotIn('2 of 2 examples', page('a'))
                main(['draw', F, os.path.join(d, 'b'), '--try']); self.assertTrue(os.path.exists(mark)); self.assertEqual(page('b').count('2 of 2 examples'), 2)


if __name__ == '__main__': unittest.main()
