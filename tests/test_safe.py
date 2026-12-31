"""Looking is safe: a stranger's folder can be checked and drawn, and nothing of it runs, and nothing from outside gets in"""
import base64, contextlib, hashlib, io, os, re, subprocess, sys, tempfile, unittest
from kindfold.draw import draw
from kindfold.read import HERE, load, words


class Safe(unittest.TestCase):
    def setUp(self):
        t = tempfile.TemporaryDirectory(); self.addCleanup(t.cleanup); self.t = t.name; self.f = os.path.join(self.t, 'folder'); os.makedirs(self.f + '/forms')
        self.put('folder/about.toml', 'is = "recipe"\npromise = "x"\n')
        self.put('folder/forms/recipe.toml', 'is = "kind"\nlike = "thing"\nsays = "x"\n')

    def put(self, f, s):
        with open(os.path.join(self.t, f), 'w', encoding='utf8') as o: o.write(s)

    def page(self):
        out = os.path.join(self.t, 'out'); w = draw(self.f, out); return w, words(os.path.join(out, 'index.html'))

    def test_the_browser_is_told_to_run_only_our_script(self):
        self.put('folder/README.md', '![p](p.svg)'); self.put('folder/p.svg', '<svg onload="alert(1)"><script>alert(2)</script></svg>'); self.put('folder/forms/recipe.html', '<script>alert(3)</script>{text}')
        s = self.page()[1]; rule = s.index('Content-Security-Policy'); self.assertLess(rule, s.index('alert('))
        ours = s[s.rindex('<script>') + 8:s.rindex('</script>')]
        self.assertEqual(re.search(r"script-src ([^\"]*)\"", s)[1], "'sha256-" + base64.b64encode(hashlib.sha256(ours.encode()).digest()).decode() + "'")

    def test_no_picture_from_outside(self):
        self.put('secret.svg', '<svg>SECRET</svg>'); self.put('folder/README.md', '![p](../secret.svg)\n'); self.assertNotIn('SECRET', self.page()[1])

    def test_no_symbolic_link_is_followed(self):
        self.put('secret.txt', 'SECRET'); self.put('secret.toml', 'is = "thing"\npromise = "SECRET"\n'); os.symlink(self.t + '/secret.txt', self.f + '/a.txt'); os.symlink(self.t + '/secret.toml', self.f + '/b.toml'); os.symlink(self.f, self.f + '/again')
        w, s = self.page(); self.assertNotIn('SECRET', s); self.assertEqual({f for f, _ in w.wrong}, {'a.txt', 'b.toml', 'again'})

    def test_a_pipe_is_never_opened(self):
        os.mkfifo(self.t + '/outside.svg')
        for f in ('note.md', 'forms/odd.toml', 'thing.toml', 'body.py', 'p.svg'): os.mkfifo(self.f + '/' + f)
        self.put('folder/README.md', '![p](../outside.svg)\n![q](p.svg)\n')
        o = subprocess.run([sys.executable, '-B', '-m', 'kindfold', 'draw', self.f, self.t + '/out'], env={**os.environ, 'PYTHONPATH': HERE}, cwd=HERE, capture_output=True, text=True, timeout=10)
        self.assertEqual(o.returncode, 0); self.assertIn('note.md: is neither a file nor a folder', o.stderr)

    def test_check_opens_no_pipe_and_no_link(self):
        self.put('secret.toml', 'is = "thing"\n'); os.makedirs(self.f + '/sub'); os.makedirs(self.f + '/more')
        os.mkfifo(self.f + '/pipe.toml'); os.symlink(self.t + '/secret.toml', self.f + '/link.toml'); os.mkfifo(self.f + '/sub/about.toml'); os.symlink(self.t + '/secret.toml', self.f + '/more/x.toml')
        o = subprocess.run([sys.executable, '-B', '-m', 'kindfold', 'check', self.f], cwd=HERE, capture_output=True, text=True, timeout=10)
        self.assertEqual(o.returncode, 1)
        for f in ('pipe.toml', 'link.toml', 'sub/about.toml', 'more/x.toml'): self.assertEqual(o.stdout.count(f + ': '), 1, f)

    def test_nothing_is_written_through_a_link(self):
        self.put('mine.txt', 'MINE'); os.makedirs(self.f + '/out'); os.symlink(self.t + '/mine.txt', self.f + '/out/index.html')
        with self.assertRaises(SystemExit): draw(self.f, self.f + '/out')
        self.assertEqual(words(self.t + '/mine.txt'), 'MINE')
        os.makedirs(self.t + '/site'); self.put('site/index.html', 'MINE'); os.symlink(self.t + '/site', self.f + '/linked')
        with self.assertRaises(SystemExit): draw(self.f, self.f + '/linked')
        with self.assertRaises(SystemExit): draw(self.f, self.f + '/linked/')
        self.assertEqual(words(self.t + '/site/index.html'), 'MINE')
        os.makedirs(self.t + '/piped'); os.mkfifo(self.t + '/piped/index.html')
        with self.assertRaises(SystemExit): draw(self.f, self.t + '/piped')

    def test_python_m_inside_the_folder_runs_nothing_of_it(self):
        self.put('folder/json.py', 'print("IT RAN")'); self.put('folder/tomllib.py', 'print("IT RAN")')
        o = subprocess.run([sys.executable, '-B', '-m', 'kindfold', 'check', '.'], cwd=self.f, env={**os.environ, 'PYTHONPATH': HERE}, capture_output=True, text=True)
        self.assertNotIn('IT RAN', o.stdout + o.stderr); self.assertIn('no broken promise', o.stdout)


class Broken(unittest.TestCase):
    def test_what_cannot_be_read_is_named_and_the_rest_drawn(self):
        from kindfold.__main__ import main
        with tempfile.TemporaryDirectory() as t:
            F = {'about.toml': b'is = "thing"\npromise = "x"\n', 'note.md': 'café'.encode('latin-1'), 'old.toml': 'is = "thing"\npromise = "café"'.encode('latin-1'), 'oops.toml': b'is = ', 'pic.md': b'![p](p.svg)\n![q](q.svg)', 'p.svg': 'é<svg>'.encode('latin-1'), 'q.svg': b'no picture', 'good.toml': b'is = "thing"\npromise = "still here"\n'}
            for f, b in F.items():
                with open(os.path.join(t, f), 'wb') as o: o.write(b)
            for what in (['check', t], ['draw', t, os.path.join(t, '.out')]):
                with contextlib.redirect_stdout(io.StringIO()) as o, contextlib.redirect_stderr(o): main(what)
                for f in ('note.md: ', 'old.toml: ', 'oops.toml: '): self.assertIn(f, o.getvalue())
            self.assertIn('still here', words(os.path.join(t, '.out', 'index.html')))


if __name__ == '__main__': unittest.main()
