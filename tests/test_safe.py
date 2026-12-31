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

    def test_python_m_inside_the_folder_runs_nothing_of_it(self):
        self.put('folder/json.py', 'print("IT RAN")'); self.put('folder/tomllib.py', 'print("IT RAN")')
        o = subprocess.run([sys.executable, '-B', '-m', 'kindfold', 'check', '.'], cwd=self.f, env={**os.environ, 'PYTHONPATH': HERE}, capture_output=True, text=True)
        self.assertNotIn('IT RAN', o.stdout + o.stderr); self.assertIn('no broken promise', o.stdout)


if __name__ == '__main__': unittest.main()
