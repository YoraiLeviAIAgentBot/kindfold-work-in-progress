"""kindfold open: the committed state and what lies differently, from a real throwaway repository; nothing of it runs, nothing in it changes, and nobody else gets an answer"""
import hashlib, http.client, json, os, shutil, signal, socket, subprocess, sys, tempfile, threading, time, unittest, urllib.parse, urllib.request, zlib
from kindfold import live
from kindfold.read import HERE, words

GIT = shutil.which('git'); NODE = os.environ.get('NODE') or shutil.which('node')


class Repo(unittest.TestCase):
    def setUp(self):
        t = tempfile.TemporaryDirectory(); self.addCleanup(t.cleanup); self.t = os.path.realpath(t.name); self.f = os.path.join(self.t, "it's a $(folder)"); os.makedirs(self.f)
        self.git('init', '-q', '-b', 'main'); self.git('config', 'user.name', 'x'); self.git('config', 'user.email', 'x@example.org'); self.git('config', 'commit.gpgsign', 'false')

    def git(self, *a, f=None): return subprocess.run([GIT, *a], cwd=f or self.f, check=True, capture_output=True, text=True, env={**os.environ, 'GIT_CONFIG_GLOBAL': '/dev/null', 'GIT_CONFIG_SYSTEM': '/dev/null'}).stdout.strip()
    def put(self, p, s, f=None):
        p = os.path.join(f or self.f, p); os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, 'wb') as o: o.write(s if isinstance(s, bytes) else s.encode())
    def commit(self): self.git('add', '-A'); self.git('commit', '-qm', 'x'); return self.git('rev-parse', 'HEAD')
    def at(self, where): return live.place(where)

    def open(self, where=None):
        at = self.at(where or self.f); self.addCleanup(at.close); v = live.Live(at); self.addCleanup(v.texts.close); return v

    def how(self, w): return {c['path']: c['how'] + (':' + c['from'] if 'from' in c else '') for c in w['changed']}


@unittest.skipUnless(GIT and os.name != 'nt', 'no git here')
class Live(Repo):
    def test_the_folder_against_its_last_commit(self):
        for p in ('same', 'edit', 'gone', 'old/moved', 'ü "q" $x\n.md', 'staged', 'untracked-now'): self.put(p, p + '\n')
        self.put('.gitignore', '.env\n'); os.symlink('/etc/passwd', self.f + '/link'); c = self.commit()
        self.put('edit', 'other\n'); os.remove(self.f + '/gone'); os.makedirs(self.f + '/new'); os.rename(self.f + '/old/moved', self.f + '/new/moved'); self.put('ü "q" $x\n.md', 'z'); self.put('.env', 'SECRET')
        self.put('staged', 'a'); self.git('add', 'staged'); self.git('rm', '-q', '--cached', 'untracked-now'); self.put('fresh', 'f'); os.symlink('/etc', self.f + '/etc')
        v = self.open(); w = v.fresh()
        self.assertEqual(self.how(w), {'edit': 'changed', 'gone': 'gone', 'new/moved': 'moved:old/moved', 'ü "q" $x\n.md': 'changed', 'staged': 'changed', 'fresh': 'new'})
        self.assertEqual((w['commit'], w['at'], w['start']), (c, 'folder:' + os.path.basename(self.f), '')); self.assertNotIn('.env', json.dumps(w)); self.assertNotIn(self.t, json.dumps(w))
        self.assertEqual({x['path'] for x in w['list']}, {'same', 'edit', 'gone', 'old/moved', 'ü "q" $x\n.md', 'staged', 'untracked-now', '.gitignore'}); self.assertIn('link', dict(w['wrong'])); self.assertIn('etc', dict(w['wrong']))
        T = lambda p, side='now': v.text(p, side, c, str(w['rev']))
        self.assertEqual(T('edit'), (200, b'other\n')); self.assertEqual(T('edit', 'committed'), (200, b'edit\n')); self.assertEqual(T('new/moved'), (200, b'old/moved\n')); self.assertEqual(T('ü "q" $x\n.md', 'committed'), (200, 'ü "q" $x\n.md\n'.encode()))
        for p in ('.env', 'link', 'etc', 'etc/passwd', '../x', '/etc/passwd', '.git/config', 'gone', 'old/moved', ''): self.assertEqual(T(p)[0], 404, p)
        self.assertEqual(v.text('edit', 'now', c, '0')[0], 409); self.assertEqual(v.text('edit', 'committed', 'HEAD', '')[0], 409)

    def test_it_follows(self):
        self.put('a', '1'); one = self.commit(); v = self.open(); r = v.fresh()['rev']; self.assertEqual(v.fresh()['rev'], r)
        for s in ('22', '33'):
            threading.Timer(.3, self.put, ('a', s)).start(); was = time.monotonic(); n = v.wait(r); self.assertGreater(n, r); self.assertLess(time.monotonic() - was, 10); r = n
            self.assertEqual(v.text('a', 'now', one, str(r)), (200, s.encode()))
        two = self.commit(); self.assertGreater(v.wait(r), r); w = v.world; self.assertEqual((w['commit'], w['changed']), (two, []))
        self.assertEqual(v.text('a', 'committed', one, ''), (200, b'1')); self.assertEqual(v.text('a', 'committed', two, ''), (200, b'33'))

    def test_nothing_runs_and_nothing_changes(self):
        ran = os.path.join(self.t, 'ran'); evil = os.path.join(self.t, 'evil'); self.put('evil', f'#!/bin/sh\necho "$0 $*" >> {ran}\ncat\n', self.t); os.chmod(evil, 0o755)
        self.put('a.x', 'a'); self.put('b.y', 'b'); self.put('c', 'c\n'); self.commit(); os.makedirs(self.f + '/.git/hooks', exist_ok=True)
        for h in ('post-index-change', 'fsmonitor-watchman', 'post-checkout', 'reference-transaction'): shutil.copy(evil, f'{self.f}/.git/hooks/{h}')
        with open(self.f + '/.git/config', 'a') as o: o.write(f'[core]\n fsmonitor = {evil}\n pager = {evil}\n sshCommand = {evil}\n worktree = /etc\n[diff]\n external = {evil}\n[diff "d"]\n textconv = {evil}\n command = {evil}\n[filter "f"]\n clean = {evil}\n smudge = {evil}\n required = true\n[filter "a=b"]\n clean = {evil}\n process = {evil}\n required = true\n[alias]\n status = !{evil}\n')
        self.put('.git/info/attributes', '*.x filter=f diff=d\n*.y filter=a=b diff=d\n')
        time.sleep(.02); self.put('a.x', 'A'); self.put('b.y', 'B'); self.put('c', 'c\n'); self.put('n.x', 'n\r\n'); self.put('m.y', 'm\r\n')
        w_at = live.Here(self.f)
        def all_of_it(): return {os.path.join(d, x): live.Here.bytes(w_at, os.path.relpath(os.path.join(d, x), self.f)).hex() + str(os.lstat(os.path.join(d, x)).st_mtime_ns) for d, _, L in os.walk(self.f) for x in L}
        was = all_of_it(); v = self.open(); w = v.fresh(); self.assertEqual(self.how(w), {'a.x': 'changed', 'b.y': 'changed', 'n.x': 'new', 'm.y': 'new'})
        for p in ('a.x', 'b.y', 'n.x', 'm.y'): self.assertEqual(v.text(p, 'now', '', str(w['rev']))[0], 200)
        self.assertEqual(v.text('a.x', 'committed', w['commit'], ''), (200, b'a')); self.assertFalse(os.path.exists(ran), 'something of the repository was run'); self.assertEqual(all_of_it(), was)

    def test_line_endings_as_git_sees_them(self):
        self.put('.gitattributes', '*.txt text\n'); self.put('a.txt', 'one\ntwo\n'); self.put('b.bin', 'one\ntwo\n'); self.commit(); self.put('a.txt', 'one\r\n2\r\n'); self.put('b.bin', 'one\r\n2\r\n')
        v = self.open(); r = str(v.fresh()['rev']); self.assertEqual(v.text('a.txt', 'now', '', r)[1], b'one\n2\n'); self.assertEqual(v.text('b.bin', 'now', '', r)[1], b'one\r\n2\r\n')

    def test_other_states(self):
        self.put('sub/a', 'a'); w = self.open(self.f + '/sub').fresh(); self.assertEqual((w['commit'], w['start'], self.how(w)), ('', 'sub', {'sub/a': 'new'}))      # no commit yet; inside a repository
        self.commit(); self.git('checkout', '-qb', 'b'); self.put('sub/a', 'b'); self.commit(); self.git('checkout', '-q', 'main'); self.put('sub/a', 'c'); self.commit()
        with self.assertRaises(subprocess.CalledProcessError): self.git('merge', 'b')
        self.assertEqual(self.how(self.open().fresh()), {'sub/a': 'changed'})
        self.git('merge', '--abort'); os.chmod(self.f + '/sub/a', 0o755); w = self.open().fresh(); self.assertEqual((self.how(w), w['wrong']), ({}, [['sub/a', 'may now be run as a program; that is not committed']])); os.chmod(self.f + '/sub/a', 0o644)
        self.git('worktree', 'add', '-q', self.t + '/tree', 'b'); self.put('n', 'n', self.t + '/tree'); self.assertEqual(self.how(self.open(self.t + '/tree').fresh()), {'n': 'new'})
        self.git('clone', '-q', '--bare', self.f, self.t + '/bare', f=self.t); v = self.open(self.t + '/bare'); w = v.fresh(); self.assertEqual((len(w['list']), w['changed']), (1, [])); self.assertEqual(v.text('sub/a', 'committed', w['commit'], ''), (200, b'c'))
        p = self.t + '/plain'; self.put('x/y', 'y', p); self.put('node_modules/z', 'z', p); os.symlink('/etc/passwd', p + '/l'); self.put('in/.git/config', 'x', p); v = self.open(p); w = v.fresh()
        self.assertEqual(([(x['path'], x['size']) for x in w['list']], w['changed']), ([('x/y', 1)], [])); self.assertEqual(v.text('x/y', 'committed', '', ''), (200, b'y')); self.assertEqual(v.text('l', 'committed', '', '')[0], 404)
        self.put('x/y', 'yy', p); self.assertGreater(v.wait(w['rev']), w['rev'])


    @unittest.skipUnless(NODE, 'no Node here')
    def test_what_the_page_gets(self):
        self.put('a', 'a'); self.put('b', 'bb'); self.put('c', 'c'); self.commit(); self.put('a', 'A'); os.rename(self.f + '/b', self.f + '/d'); os.remove(self.f + '/c'); self.put('e', '\ufeffe'); self.put('node_modules/x', 'x')
        s = live.Server(self.open()); threading.Thread(target=s.serve_forever, args=(.05,), daemon=True).start()
        try:
            p = subprocess.Popen([NODE, 'tests/live.mjs', s.host, s.word], cwd=HERE, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True); one = json.loads(p.stdout.readline())
            self.assertEqual(one, {'live': True, 'list': ['a', 'b', 'c'], 'left': ['node_modules'], 'changed': [['a', 'edit', None], ['b', 'move', 'd'], ['c', 'remove', None], ['e', 'add', None]], 'was': 'a', 'now': 'A', 'e': '\ufeffe'})
            self.commit(); two = json.loads(p.stdout.readline()); self.assertEqual(two, {'moved': True, 'list': ['a', 'd', 'e'], 'changed': [], 'old': True}); o, e = p.communicate(timeout=10); self.assertEqual((p.returncode, o, e), (0, '', ''))
        finally: s.shutdown(); s.server_close()


SSHD = os.environ.get('SSHD')                         # SSHD=/usr/sbin/sshd: also over ssh, against a server of its own that lives as long as the test


@unittest.skipUnless(GIT and SSHD, 'only when SSHD names the program')
class Ssh(Live):
    """all of the above once more, over ssh"""
    @classmethod
    def setUpClass(cls):
        t = tempfile.TemporaryDirectory(); cls.addClassCleanup(t.cleanup); d = cls.d = os.path.realpath(t.name); s = socket.socket(); s.bind(('127.0.0.1', 0)); cls.port = s.getsockname()[1]; s.close()
        for k in ('host', 'me'): subprocess.run(['ssh-keygen', '-q', '-t', 'ed25519', '-N', '', '-f', f'{d}/{k}'], check=True)
        def put(n, x):
            with open(f'{d}/{n}', 'w') as o: o.write(x)
        put('sshd', f'Port {cls.port}\nListenAddress 127.0.0.1\nHostKey {d}/host\nAuthorizedKeysFile {d}/me.pub\nStrictModes no\nUsePAM no\nPasswordAuthentication no\nPidFile none\n')
        put('known', f'[127.0.0.1]:{cls.port} ' + words(f'{d}/host.pub'))
        put('config', f'Host *\n IdentityFile {d}/me\n IdentitiesOnly yes\n UserKnownHostsFile {d}/known\n GlobalKnownHostsFile /dev/null\nHost short\n HostName 127.0.0.1\n HostKeyAlias [127.0.0.1]:{cls.port}\n Port {cls.port}\n')
        os.mkdir(d + '/bin'); put('bin/ssh', f'#!/bin/sh\nexec {shutil.which("ssh")} -F {d}/config "$@"\n'); os.chmod(d + '/bin/ssh', 0o755)       # nothing of one's own ~/.ssh is used or written
        p = subprocess.Popen([SSHD, '-D', '-e', '-f', d + '/sshd'], stderr=subprocess.DEVNULL); cls.addClassCleanup(p.wait); cls.addClassCleanup(p.terminate)
        was = os.environ['PATH']; os.environ['PATH'] = d + '/bin:' + was; cls.addClassCleanup(os.environ.__setitem__, 'PATH', was)
        for _ in range(100):
            with socket.socket() as c:
                if not c.connect_ex(('127.0.0.1', cls.port)): break
            time.sleep(.05)

    def at(self, where): return live.place('short:' + where)

    def test_ways_to_write_it(self):
        self.put('a', 'a'); self.commit()
        for w in (f'ssh://127.0.0.1:{self.port}' + urllib.parse.quote(self.f), 'short:' + os.path.relpath(self.f, os.path.expanduser('~')), 'short:~/' + os.path.relpath(self.f, os.path.expanduser('~'))):
            with self.subTest(w): at = live.place(w); self.addCleanup(at.close); self.assertEqual((at.top, at.name), (self.f, os.path.basename(self.f)))
        with self.assertRaisesRegex(live.Trouble, 'there is no folder'): live.place('short:/not/there')
        with self.assertRaisesRegex(live.Trouble, 'could not reach'): live.place('ssh://127.0.0.1:1/x')

    def test_the_connection_breaks_and_comes_back(self):
        self.put('a', 'a'); c = self.commit(); v = self.open(); r = v.fresh()['rev']; v.at.held.terminate(); v.at.held.wait(); self.put('a', 'b'); v.wait(r)
        self.assertEqual(self.how(v.world), {'a': 'changed'}); self.assertEqual(v.text('a', 'committed', c, ''), (200, b'a'))


@unittest.skipUnless(GIT and NODE and os.name != 'nt', 'no git or no Node here')
class InThePage(Repo):
    """map/git.js reads .git without git; here git itself says whether it is right"""
    def same(self):
        o = subprocess.run([NODE, 'tests/git.mjs', self.f], cwd=HERE, capture_output=True, text=True, timeout=60); self.assertEqual(o.returncode, 0, o.stderr); there = json.loads(o.stdout); v = live.Live(live.place(self.f)); self.addCleanup(v.texts.close); w = v.fresh()
        self.assertEqual({tuple(c) for c in there['changed']}, {(c['from'], 'move', c['path']) if c['how'] == 'moved' else (c['path'], {'changed': 'edit', 'new': 'add', 'gone': 'remove'}[c['how']], None) for c in w['changed']})
        self.assertEqual((there['commit'], there['list']), (w['commit'], sorted(x['path'] for x in w['list'])))
        for side, L in (('committed', there['texts']), ('now', there['now'])):
            for p, t in L.items(): self.assertEqual((200, t.encode()), v.text(p, side, w['commit'], str(w['rev'])), p)
        return there

    def test_it_sees_what_git_sees(self):
        long = ''.join(f'line {n} of a long text\n' for n in range(3000)); self.assertEqual(self.same()['commit'], '')                      # no commit yet
        for p in ('same', 'edit', 'gone', 'old/moved', 'a b/ü.md', 'in/kept.log', 'deep/er/x'): self.put(p, p + '\n')
        self.put('.gitattributes', '*.txt text\n'); self.put('a.txt', 'one\ntwo\n'); self.put('long', long); self.commit(); self.put('long', long + 'end\n'); self.commit(); self.assertEqual(self.same()['changed'], [])
        self.put('.gitignore', '.env\n*.log\n/build/\n!keep.log\ndoc/**/*.tmp\n[xy]?\n'); self.put('deep/.gitignore', '!z.log\n/er/only\n'); self.put('in/.gitignore', '*\n')
        for p in ('.env', 'deep/.env', 'a.log', 'keep.log', 'deep/z.log', 'deep/er/only', 'deep/er/er/only', 'build/a', 'deep/build/a', 'doc/a.tmp', 'doc/b/c/a.tmp', 'x1', 'x12', 'in/new'): self.put(p, p)
        self.put('edit', 'other'); os.remove(self.f + '/gone'); os.rename(self.f + '/old/moved', self.f + '/deep/moved'); self.put('a.txt', 'one\r\n2\r\n'); self.put('in/kept.log', 'more')
        for how in ((), ('gc', '-q'), ('update-index', '--index-version', '4'), ('pack-refs', '--all'), ('checkout', '-q', '--detach')):
            with self.subTest(how):
                if how: self.git(*how)
                now = self.same()['now']; self.assertIn('keep.log', now); self.assertIn('deep/er/er/only', now); self.assertFalse({'.env', 'deep/.env', 'a.log', 'build/a', 'in/new', 'deep/er/only'} & set(now))

    def sees(self):
        o = subprocess.run([NODE, 'tests/git.mjs', self.f], cwd=HERE, capture_output=True, text=True, timeout=60); return o.returncode, o.stdout + o.stderr

    def raw(self, kind, b):
        """an object as somebody who means harm would write it; its name need not be true"""
        i = hashlib.sha1(kind + b).hexdigest(); return self.lay(i, kind, b)

    def lay(self, i, kind, b):
        d = f'{self.f}/.git/objects/{i[:2]}'; os.makedirs(d, exist_ok=True)
        with open(f'{d}/{i[2:]}', 'wb') as f: f.write(zlib.compress(kind + b' %d\0' % len(b) + b, 9))
        return i

    def test_files_of_git_that_mean_harm(self):
        """each ends with a word about it, and soon"""
        self.put('a', 'a'); self.commit(); me = 'ab' * 20; blob = self.raw(b'blob', b'x'); E = lambda mode, name, i: mode + b' ' + name + b'\0' + bytes.fromhex(i)
        evil = {'contains itself': E(b'40000', b'd', me), 'grows twofold': E(b'40000', b'd', me) + E(b'40000', b'e', me), 'up': E(b'100644', b'..', blob), 'way': E(b'100644', b'../../x', blob), 'git': E(b'40000', b'.GIT', blob), 'empty': E(b'100644', b'', blob), 'bomb': bytes(3 * 10 ** 8)}
        for what, b in evil.items():
            with self.subTest(what):
                self.lay(me, b'tree', b); c = self.raw(b'commit', f'tree {me}\n\n{what}\n'.encode()); self.put('.git/HEAD', c + '\n'); was = time.monotonic(); code, o = self.sees()
                self.assertEqual(code, 1, o[:300]); self.assertRegex(o, 'Error: (its folders lie too deep|it has too many files|git’s files are damaged|is too big)'); self.assertLess(time.monotonic() - was, 20)

    def test_a_long_ignore_list_does_not_hold_the_page(self):
        self.put('a', 'a'); self.commit(); self.put('.gitignore', ('**/' * 40 + '*a' * 40 + '\n') * 20 + ''.join(f'*.x{n}y*z\n' for n in range(300)) + '*.no\n')
        for n in range(4000): self.put(f'd{n % 40}/{"a" * 40}{n}', '')
        self.put('b.no', ''); code, o = self.sees(); w = json.loads(o); self.assertEqual(len(w['changed']), 4001); self.assertEqual(len(w['wrong']), 1); self.assertIn('more than 20 stars', w['wrong'][0][1]); self.assertLess(w['held'], 250)

    def test_bases_that_need_each_other(self):
        """two things in a pack, each only the difference to the other: no waiting for ever"""
        self.put('a', 'a'); c = self.commit(); ids = sorted(['11' * 20, c]); one = lambda other: bytes([0x74]) + bytes.fromhex(other) + zlib.compress(b'\x01\x01\x01x'); head = b'PACK' + bytes([0, 0, 0, 2, 0, 0, 0, 2]); body = [one(ids[1]), one(ids[0])]
        pack = head + b''.join(body); pack += hashlib.sha1(pack).digest(); fan = b''.join(sum(int(i[:2], 16) <= n for i in ids).to_bytes(4, 'big') for n in range(256))
        idx = b'\xfftOc' + bytes([0, 0, 0, 2]) + fan + b''.join(map(bytes.fromhex, ids)) + bytes(8) + len(head).to_bytes(4, 'big') + (len(head) + len(body[0])).to_bytes(4, 'big') + pack[-20:]; idx += hashlib.sha1(idx).digest()
        d = self.f + '/.git/objects/pack/pack-x.'; os.makedirs(os.path.dirname(d), exist_ok=True)
        for e, b in (('pack', pack), ('idx', idx)):
            with open(d + e, 'wb') as f: f.write(b)
        code, o = self.sees(); self.assertEqual(code, 1, o[:300]); self.assertIn('git’s files are damaged', o)

    def test_a_new_env_is_not_opened(self):
        """the list that ignores it can lie outside the folder, where the page can't look"""
        self.put('a', 'a'); self.put('.env.old', 'known'); self.commit(); self.put('.env', 'SECRET'); self.put('b/.env.local', 'SECRET'); self.put('.env.example', 'x'); self.put('.envrc.md', 'x')
        code, o = self.sees(); w = json.loads(o); self.assertNotIn('SECRET', o); self.assertEqual(sorted(c[0] for c in w['changed']), ['.env.example', '.envrc.md']); self.assertEqual(sorted(x[0] for x in w['wrong']), ['.env', 'b/.env.local']); self.assertIn('.env.old', w['list'])


@unittest.skipUnless(GIT and os.name != 'nt', 'no git here')
class Program(Repo):
    def test_a_repository_on_github_and_nothing_stays_behind(self):
        """git is told that the address of GitHub is a folder here: the real one is not asked"""
        self.put('a', 'a'); c = self.commit(); d = self.t + '/tmp'; os.mkdir(d); self.put('gitconfig', f'[url "file://{self.t}/hub/"]\n insteadOf = https://github.com/\n', self.t); self.git('clone', '-q', '--bare', self.f, self.t + '/hub/one/thing.git', f=self.t)
        for how in (signal.SIGINT, signal.SIGTERM, signal.SIGHUP):
            with subprocess.Popen([sys.executable, '-B', '-m', 'kindfold', 'open', 'one/thing', '--no-browser'], cwd=HERE, stdout=subprocess.PIPE, text=True, env={**os.environ, 'TMPDIR': d, 'GIT_CONFIG_GLOBAL': self.t + '/gitconfig'}) as p:
                self.assertEqual(p.stdout.readline(), 'thing: 1 files, 0 not committed\n'); a, word = p.stdout.readline().strip().split('/#live='); self.assertEqual(len(os.listdir(d)), 1)
                w = json.load(urllib.request.urlopen(urllib.request.Request(a + '/live/world', headers={'X-Kindfold': word}))); self.assertEqual((w['at'], w['list'][0]['path']), (f'github:one/thing@{c}', 'a'))
                p.send_signal(how); p.communicate(timeout=10); self.assertEqual((p.returncode, os.listdir(d)), (0, []), how)

    def test_a_port_of_ones_own(self):
        self.put('a', 'a')
        with socket.socket() as x: x.bind(('127.0.0.1', 0)); n = str(x.getsockname()[1])
        run = lambda *a: subprocess.Popen([sys.executable, '-B', '-m', 'kindfold', 'open', self.f, *a], cwd=HERE, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
        for again in (1, 2):
            with run('--port', n, '--no-browser') as p:
                p.stdout.readline(); a, word = p.stdout.readline().strip().split('/#live='); self.assertEqual(a, 'http://127.0.0.1:' + n)
                urllib.request.urlopen(urllib.request.Request(a + '/live/world', headers={'X-Kindfold': word})).read()
                with run('--no-browser', '--port', n) as q: self.assertIn(f"port {n} can't be used", q.communicate(timeout=20)[1]); self.assertEqual(q.returncode, 1)
                p.send_signal(signal.SIGINT); p.communicate(timeout=10); self.assertEqual(p.returncode, 0)
        for bad in (['--port'], ['--port', '80'], ['--port', 'x'], ['--port', n, '--port', n], ['--else']):
            with run('--no-browser', *bad) as p: p.communicate(timeout=10); self.assertEqual(p.returncode, 2, bad)


class Doors(unittest.TestCase):
    def test_where(self):
        for bad in ('-oProxyCommand=x', '-oProxyCommand=x:y', 'ssh://-oProxyCommand=x/y', 'x@-y z:/p', 'nothing', '../nothing/here', 'ssh://a:b@c/d', 'http://x/y'):
            with self.subTest(bad), self.assertRaises(live.Trouble): live.place(bad)

    def test_only_who_knows_the_word(self):
        with tempfile.TemporaryDirectory() as t:
            with open(t + '/a.html', 'w') as f: f.write('<script>alert(1)</script>')
            v = live.Live(live.place(t)); v.fresh(); s = live.Server(v); threading.Thread(target=s.serve_forever, args=(.05,), daemon=True).start()
            try:
                def ask(path, method='GET', **h):
                    c = http.client.HTTPConnection('127.0.0.1', s.server_address[1], timeout=5); c.putrequest(method, path, skip_host=True)
                    for k, x in {'Host': s.host, **{k.replace('_', '-'): x for k, x in h.items()}}.items(): c.putheader(k, x)
                    c.endheaders(); r = c.getresponse(); b = r.read(); c.close(); return r, b
                ok = {'X_Kindfold': s.word}; self.assertEqual(s.server_address[0], '127.0.0.1')
                r, b = ask('/live/text?path=a.html&side=committed', **ok); self.assertEqual((r.status, b), (200, b'<script>alert(1)</script>')); self.assertIn('text/plain', r.headers['Content-Type']); self.assertEqual(r.headers['X-Content-Type-Options'], 'nosniff'); self.assertIn('sandbox', r.headers['Content-Security-Policy']); self.assertIsNone(r.headers['Access-Control-Allow-Origin'])
                for h in ({}, {'X_Kindfold': 'x'}, {**ok, 'Host': 'evil.example'}, {**ok, 'Host': f'localhost:{s.server_address[1]}'}, {**ok, 'Origin': 'http://evil.example'}, {**ok, 'Origin': 'null'}, {**ok, 'Sec_Fetch_Site': 'same-site'}):
                    for p in ('/live/world', '/live/text?path=a.html', '/live/changes?rev=0'): self.assertEqual(ask(p, **h)[0].status, 403, (p, h))
                self.assertEqual(ask('/', Host='evil.example')[0].status, 403)
                for m in ('OPTIONS', 'POST', 'PUT', 'DELETE'): self.assertEqual(ask('/live/world', m, **ok)[0].status, 501)
                self.assertEqual(ask('/')[0].status, 200); self.assertEqual(ask('/live.js')[0].headers['Content-Type'], 'text/javascript; charset=utf-8')
                for p in ('/../kindfold/live.py', '/%2e%2e/README.md', '/a.html', '/CONTRACT.md', '//etc/passwd'): self.assertEqual(ask(p)[0].status, 404, p)
                r, _ = ask('/go/' + s.once); self.assertEqual((r.status, r.headers['Location']), (302, f'/#live={s.word}')); self.assertEqual(ask(f'/go/{None}')[0].status, 404)
            finally: s.shutdown(); s.server_close()


if __name__ == '__main__': unittest.main()
