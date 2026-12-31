"""kindfold open WHERE: the map of a folder of your own, in your browser. What is not committed yet stands on it as proposed, and it follows every change.

WHERE is a folder, host:path or ssh://host/path, or owner/repository on GitHub. Git and ssh are the ones of the person who calls it,
so what they may read, the map can show, and no key ever comes near the page. It only looks: nothing of the folder is run, nothing in it is changed.
The page talks to this program alone, on 127.0.0.1, and only who knows the word in the address gets an answer."""
import collections, hashlib, hmac, json, os, re, secrets, shlex, shutil, signal, socketserver, stat, subprocess, sys, tempfile, threading, time
from http.server import BaseHTTPRequestHandler
from urllib.parse import parse_qs, unquote, urlsplit
from .read import HERE

MAP = next((p for p in (os.path.join(os.path.dirname(os.path.abspath(__file__)), 'map'), os.path.join(HERE, 'map')) if os.path.isdir(p)), '')
MOST, BIGGEST, WAIT = 60000, 8 << 20, 25            # files in a list; bytes of one text; seconds a question for changes may wait
CLOSED = 'node_modules __pycache__ .venv venv .next .nuxt .cache .tox .mypy_cache .pytest_cache .gradle .terraform'.split()   # as in map/files.js
MARK = b'kindfold-from-here\n'                      # a far shell may greet first; what counts comes after this
# git is told to start nothing: a repository can name programs of its own in its settings
CALM = {'GIT_OPTIONAL_LOCKS': '0', 'GIT_NO_LAZY_FETCH': '1', 'GIT_ALLOW_PROTOCOL': 'none', 'GIT_TERMINAL_PROMPT': '0', 'LC_ALL': 'C'}
SET = [('core.fsmonitor', 'false'), ('core.hooksPath', '/dev/null')]


class Trouble(Exception): pass


def settings(more=()):
    """as variables, not as -c: there a name with = in it would slip through"""
    L = [*SET, *more]; return {'GIT_CONFIG_COUNT': str(len(L)), **{f'GIT_CONFIG_KEY_{i}': k for i, (k, _) in enumerate(L)}, **{f'GIT_CONFIG_VALUE_{i}': v for i, (_, v) in enumerate(L)}}


def utf8(b):
    try: return b.decode('utf8')
    except UnicodeDecodeError: return None


class Here:
    """a folder of this computer"""
    def __init__(self, where):
        self.where = os.path.realpath(where); self.top, self.gitdir = self.where, None; p = self.where
        while True:
            if os.path.lexists(os.path.join(p, '.git')): self.top, self.gitdir = p, os.path.join(p, '.git'); break
            if p == os.path.dirname(p): break
            p = os.path.dirname(p)
        self.bare = not self.gitdir and all(os.path.exists(os.path.join(self.where, x)) for x in ('HEAD', 'objects', 'refs'))
        if self.bare: self.gitdir = self.where
        self.start = os.path.relpath(self.where, self.top).replace(os.sep, '/'); self.start = '' if self.start == '.' else self.start
        self.name = os.path.basename(self.top) or 'folder'

    def close(self): pass
    def env(self, more): return {**{k: v for k, v in os.environ.items() if not k.startswith('GIT_')}, **CALM, **settings(more)}
    def line(self, args): return ['git', '--no-pager', '--git-dir', self.gitdir, *(() if self.bare else ('--work-tree', self.top)), *args]
    def begin(self, args, more=()): return subprocess.Popen(self.line(args), cwd=self.top, env=self.env(more), stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
    def git(self, *args, more=(), give=b'', may=(0,)):
        try: o = subprocess.run(self.line(args), cwd=self.top, env=self.env(more), input=give, capture_output=True, timeout=120)
        except FileNotFoundError: raise Trouble('git is not installed here')
        except subprocess.TimeoutExpired: raise Trouble('git did not answer within two minutes')
        if o.returncode not in may: raise Trouble(o.stderr.decode('utf8', 'replace').strip()[:600] or f'git ended with {o.returncode}')
        return o.stdout

    def plain(self, path):
        """no part of the way is a link"""
        at = self.top
        for x in path.split('/')[:-1]:
            at = os.path.join(at, x)
            if os.path.islink(at): return False
        return True

    def look(self, paths):
        """path → None: not there; 'link'; or (size, stamp): a file"""
        out, ways = {}, {}
        for p in paths:
            d = p.rpartition('/')[0]
            if d not in ways: ways[d] = self.plain(p)
            try: s = os.lstat(os.path.join(self.top, p)) if ways[d] else None
            except OSError: s = None
            out[p] = None if s is None else 'link' if stat.S_ISLNK(s.st_mode) else (s.st_size, f'{s.st_mtime_ns} {s.st_ino}') if stat.S_ISREG(s.st_mode) else None
        return out

    def bytes(self, path):
        parts = path.split('/')
        if os.open not in os.supports_dir_fd:
            if not self.plain(path) or os.path.islink(os.path.join(self.top, path)): raise OSError
            with open(os.path.join(self.top, path), 'rb') as f: return f.read(BIGGEST + 1)
        at = os.open(self.top, os.O_RDONLY | os.O_DIRECTORY)
        try:
            for x in parts[:-1]: n = os.open(x, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW, dir_fd=at); os.close(at); at = n
            f = os.open(parts[-1], os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=at)
        finally: os.close(at)
        with os.fdopen(f, 'rb') as o:
            if not stat.S_ISREG(os.fstat(f).st_mode): raise OSError
            return o.read(BIGGEST + 1)

    def walk(self):
        """without git: [(path as bytes, size, stamp)], and the closed folders"""
        files, shut, todo = [], [], collections.deque([''])          # broad first: if the list is cut, the far ends are missing
        while todo and len(files) < MOST:
            d = todo.popleft()
            try: L = sorted(os.scandir(os.path.join(self.top, d)), key=lambda e: e.name)
            except OSError: continue
            for e in L:
                p = d + e.name
                try:
                    if e.is_symlink(): continue
                    if e.is_dir(): shut.append(p) if e.name in ('.git', *CLOSED) else todo.append(p + '/')
                    elif e.is_file(): s = e.stat(); files.append((os.fsencode(p), s.st_size, f'{s.st_mtime_ns} {s.st_ino}'))
                except OSError: pass
        return files, shut


class Far(Here):
    """a folder on another computer: over the person's own ssh, one connection kept open. There it needs git, sh, find and stat; nothing is put there"""
    def __init__(self, host, path, port=None):
        if host.startswith('-') or not re.fullmatch(r'(?:[\w.+-]+@)?(?:[\w.-]+|\[[0-9A-Fa-f:.]+\]|[0-9A-Fa-f:]+)', host): raise Trouble(f'"{host}" is no name of a computer')
        self.host, self.dir = host, tempfile.mkdtemp(prefix='kf-'); self.held = None
        self.ssh = ['ssh', '-T', '-x', '-a', '-o', 'PermitLocalCommand=no', '-o', 'ClearAllForwardings=yes', '-o', 'RemoteCommand=none', '-o', 'ConnectTimeout=20', '-o', 'ServerAliveInterval=15', *(('-p', str(port)) if port else ())]
        try:
            if os.name != 'nt':
                way = os.path.join(self.dir, 's')
                # the first one is not hidden: if ssh asks for a password or about an unknown computer, it asks in the terminal
                try: self.held = subprocess.Popen([*self.ssh, '-M', '-S', way, '-o', 'ControlPersist=no', '-N', '--', host], stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL)
                except FileNotFoundError: raise Trouble('ssh is not installed here')
                while not os.path.exists(way):
                    if self.held.poll() is not None: raise Trouble(f'ssh could not reach {host}')
                    time.sleep(.05)
                self.ssh += ['-S', way]
            self.ssh += ['-o', 'BatchMode=yes']
            home = path[2:] if path.startswith('~/') else '' if path == '~' else path      # ~ is where ssh arrives
            o = self.sh(f'''cd {shlex.quote("./" + home if not home.startswith("/") else home)} || exit 7
w=$(pwd -P; echo x); w=${{w%?x}}; p=$w
while [ ! -e "$p/.git" ] && [ -n "$p" ]; do p=${{p%/*}}; done
if [ -e "$p/.git" ]; then printf 'git\\0%s\\0%s\\0' "$p" "$w"; elif [ -e HEAD ] && [ -d objects ] && [ -d refs ]; then printf 'bare\\0%s\\0%s\\0' "$w" "$w"; else printf 'none\\0%s\\0%s\\0' "$w" "$w"; fi''', {7: f'there is no folder {path} on {host}'}).split(b'\0')
            kind, top, where = [utf8(x) for x in o[:3]]
            if top is None or where is None: raise Trouble('the way to this folder is not written in UTF-8')
            self.top, self.where = top or '/', where; self.bare = kind == 'bare'; self.gitdir = None if kind == 'none' else self.top if self.bare else top + '/.git'
            self.start = where[len(top):].strip('/'); self.name = os.path.basename(self.top) or 'folder'
        except BaseException: self.close(); raise

    def close(self):
        if self.held: self.held.terminate(); self.held.wait()
        shutil.rmtree(self.dir, ignore_errors=True)

    def sh(self, script, says={}, may=(0,)):
        """the script goes in as text, so the far login shell never sees a path"""
        try: o = subprocess.run([*self.ssh, '--', self.host, 'exec sh -s'], input=('printf ' + shlex.quote(MARK.decode()[:-1] + '\\n') + '\n' + script + '\n').encode(), capture_output=True, timeout=120)
        except subprocess.TimeoutExpired: raise Trouble(f'{self.host} did not answer within two minutes')
        if o.returncode not in may: raise Trouble(says.get(o.returncode) or (f'the connection to {self.host} is lost' if o.returncode == 255 else o.stderr.decode('utf8', 'replace').strip()[:600] or f'ended with {o.returncode}'))
        return o.stdout.partition(MARK)[2]

    def call(self, args, more): return ' '.join(['unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_OBJECT_DIRECTORY GIT_COMMON_DIR GIT_CONFIG_PARAMETERS;', 'cd', shlex.quote(self.top), '&&', 'exec env', *(shlex.quote(f'{k}={v}') for k, v in {**CALM, **settings(more)}.items()), *map(shlex.quote, self.line(args))])
    def begin(self, args, more=()):
        p = subprocess.Popen([*self.ssh, '--', self.host, 'exec sh -c ' + shlex.quote(f'echo {MARK.decode().strip()}; ' + self.call(args, more))], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
        for line in p.stdout:
            if line == MARK: break
        return p
    def git(self, *args, more=(), give=b'', may=(0,)):
        s = self.call(args, more)
        if give: s = f'printf %s {shlex.quote(give.decode())} | ({s})'
        return self.sh(s, {127: f'git is not installed on {self.host}'}, may)

    WAY = 'k() { d=$1; while :; do case $d in */*) d=${d%/*};; *) return 0;; esac; [ -h "./$d" ] && return 1; done; }\n'
    STAT = '''s() { stat -c '%s %y %i' "$@" 2>/dev/null || stat -f '%z %Fm %i' "$@"; }\n'''
    def look(self, paths):
        out, paths = {}, list(paths)
        for i in range(0, len(paths), 400):
            L = paths[i:i + 400]
            o = self.sh(f'cd {shlex.quote(self.top)} || exit 1\n{self.WAY}{self.STAT}set -- {" ".join(map(shlex.quote, L))}\n'
                        'for p do shift; if ! k "$p"; then printf -; elif [ -h "./$p" ]; then printf l; elif [ -f "./$p" ]; then printf f; set -- "$@" "./$p"; else printf -; fi; done; echo\n'
                        '[ $# -eq 0 ] || s "$@"\nexit 0').decode('utf8', 'replace').split('\n')
            rows = iter(o[1:] if len(o) - 2 == o[0].count('f') else ())            # a file went away in between: the next look tells
            for p, c in zip(L, o[0]):
                n = (next(rows, None) or '0 ?').split(' ', 1) if c == 'f' else None
                out[p] = 'link' if c == 'l' else (int(n[0]), n[1]) if n else None
        return out

    def bytes(self, path):
        q = shlex.quote(path); return self.sh(f'cd {shlex.quote(self.top)} && {{ {self.WAY}k {q} && [ ! -h ./{q} ] && [ -f ./{q} ] || exit 7; }} && head -c {BIGGEST + 1} ./{q}', {7: 'is not there'})

    def walk(self):
        shut = ' -o '.join(f'-name {x}' for x in ['.git', *CLOSED])
        o = self.sh(f"cd {shlex.quote(self.top)} || exit 1\nfind . -type d \\( {shut} \\) -prune -o -type f -print0 2>/dev/null; printf '\\0'\n"
                    f"find . -type d \\( {shut} \\) -prune -o -type f -exec sh -c {shlex.quote(self.STAT + 's \"$@\"')} _ {{}} + 2>/dev/null; exit 0")
        names, _, rows = o.partition(b'\0\0'); names = [x[2:] for x in names.split(b'\0') if x]; rows = rows.decode('utf8', 'replace').splitlines()
        rows = [r.split(' ', 1) for r in rows] if len(rows) == len(names) else [('0', '?')] * len(names)
        return [(n, int(a), b) for n, (a, b) in zip(names, rows)][:MOST], []


class Hub(Here):
    """a repository on GitHub, also a private one: fetched with the person's own git into a folder that goes away at the end"""
    def __init__(self, repo):
        self.dir = tempfile.mkdtemp(prefix='kf-'); to = os.path.join(self.dir, repo.split('/')[1])
        try:
            for a in (f'https://github.com/{repo}.git', f'git@github.com:{repo}.git'):
                try: o = subprocess.run(['git', '-c', 'core.hooksPath=/dev/null', 'clone', '--quiet', '--bare', '--depth', '1', '--', a, to], stdin=subprocess.DEVNULL)
                except FileNotFoundError: raise Trouble('git is not installed here')
                if o.returncode == 0: break
            else: raise Trouble(f'git could not fetch {repo}')
            super().__init__(to); self.repo = repo
        except BaseException: self.close(); raise
    def close(self): shutil.rmtree(self.dir, ignore_errors=True)


def place(where):
    if os.path.isdir(where): return Here(where)            # a folder that is there wins
    if where.startswith('-'): raise Trouble(f'"{where}" is no place')
    if where.startswith('ssh://'):
        u = urlsplit(where)
        try: port = u.port
        except ValueError: raise Trouble('the port is no number')
        if not u.hostname or u.password: raise Trouble('write ssh://host/path; a password is asked for by ssh itself')
        p = unquote(u.path) or '~'; host = u.netloc.rpartition('@')[2]; host = host[1:].partition(']')[0] if host.startswith('[') else host.partition(':')[0]
        return Far((unquote(u.username) + '@' if u.username else '') + host, p[1:] if p.startswith('/~') else p, port)
    m = re.fullmatch(r'(?:(?:https?://)?(?:www\.)?github\.com/)?([\w-]+/[\w.-]+?)(?:\.git)?/?', where)
    if m and not m[1].startswith('-') and m[1].split('/')[1].strip('.'): return Hub(m[1])
    m = re.fullmatch(r'((?:[^@:/\s]+@)?(?:[^:/@\s]{2,}|\[[^\]]+\])):(.*)', where, re.S)
    if m and '://' not in where: return Far(m[1], m[2] or '~')
    raise Trouble(f'there is no folder {where}')


class Texts:
    """committed texts, through one git that stays open; many can ask at once, the answers come in the same order"""
    def __init__(self, at): self.at, self.p, self.lock, self.line = at, None, threading.Lock(), []

    def get(self, oid):
        box = {'done': threading.Event()}
        with self.lock:
            if not self.p or self.p.poll() is not None or not self.p.alive:
                self.p = self.at.begin(['cat-file', '--batch']); self.p.alive = True; self.line = []; threading.Thread(target=self.read, args=(self.p, self.line), daemon=True).start()
            self.line.append(box)
            try: self.p.stdin.write(oid.encode() + b'\n'); self.p.stdin.flush()
            except OSError: raise Trouble('git ended')
        if not box['done'].wait(60) or box.get('bytes') is None: raise Trouble('git did not give this text')
        return box['bytes']

    def read(self, p, line):
        try:
            while head := p.stdout.readline():
                w = head.split(); b = p.stdout.read(int(w[2]) + 1)[:-1] if len(w) == 3 and w[1] == b'blob' else None
                x = line.pop(0); x['bytes'] = b; x['done'].set()
        except (OSError, ValueError, IndexError): pass
        p.alive = False; p.stdout.close()
        with self.lock:
            for x in line: x['done'].set()

    def close(self):
        if self.p: self.p.kill(); self.p.wait(); self.p.stdin.close()


class Live:
    """what the page sees: the committed state, and what lies differently in the folder. rev goes up with every change"""
    def __init__(self, at): self.at, self.texts, self.lock, self.rev, self.key, self.kept, self.sums, self.world, self.seen, self.took = at, Texts(at), threading.Lock(), 0, None, {}, {}, None, 0, 0

    def tree(self, commit):
        if commit not in self.kept:
            files, links, wrong = {}, set(), []
            for row in self.at.git('ls-tree', '-r', '-z', '-l', '--full-tree', commit).split(b'\0') if commit else ():
                if not row: continue
                head, _, b = row.partition(b'\t'); mode, kind, oid, size = head.decode().split(); p = utf8(b)
                if p is None: wrong.append([b.decode('utf8', 'replace'), 'has a name that is not UTF-8'])
                elif kind == 'commit': links.add(p); wrong.append([p, 'is another repository inside this one; it is not opened'])
                elif mode == '120000': links.add(p); wrong.append([p, 'is a symbolic link; links are not followed'])
                elif len(files) < MOST: files[p] = (oid, int(size) if size.isdigit() else 0, mode)
                else: links.add(p)
            while len(self.kept) > 3: del self.kept[next(iter(self.kept))]
            self.kept[commit] = files, links, wrong
        return self.kept[commit]

    def touched(self):
        """every path where the folder may differ from the last commit. A repository can name programs for its files (filters): each gets an empty one"""
        names = {n.decode('utf8', 'surrogateescape').rpartition('.')[0] for n in self.at.git('config', '-z', '--name-only', '--get-regexp', r'^filter\.', may=(0, 1)).split(b'\0') if n}
        self.calm = [(f'{n}.{k}', v) for n in sorted(names) for k, v in (('clean', ''), ('smudge', ''), ('process', ''), ('required', 'false'))]
        rows, out = iter(self.at.git('status', '--porcelain=v2', '-z', '--no-renames', '--untracked-files=all', '--ignore-submodules=all', more=self.calm).split(b'\0')), []; self.bits = {}
        for r in rows:
            if r[:1] == b'1' and (m := r.split(b' ', 6))[3] != m[5] and {m[3], m[5]} == {b'100644', b'100755'}: self.bits[utf8(r.split(b' ', 8)[8])] = m[5] == b'100755'
            if r[:1] in b'12u?' and r: out.append(r.split(b' ', {b'1': 8, b'2': 9, b'u': 10, b'?': 1}[r[:1]])[-1])
            if r[:1] == b'2': next(rows)
        return dict.fromkeys(out)

    def sum(self, path, seen, oid):
        k = path, seen, len(oid)
        if k not in self.sums:
            try: b = self.at.bytes(path)
            except (OSError, Trouble): return None
            if len(self.sums) > 5000: self.sums.clear()
            self.sums[k] = (hashlib.sha1 if len(oid) == 40 else hashlib.sha256)(b'blob %d\0' % len(b) + b).hexdigest()
        return self.sums[k]

    def scan(self):
        a, wrong, was = self.at, [], time.monotonic()
        if not a.gitdir:
            L, shut = a.walk(); key = tuple(L); commit, changed = '', []
            files = {utf8(p): ('', n, '') for p, n, _ in L if utf8(p) is not None}; wrong += [[p.decode('utf8', 'replace'), 'has a name that is not UTF-8'] for p, _, _ in L if utf8(p) is None]; cut = len(L) >= MOST
        else:
            shut = []; commit = a.git('rev-parse', '--verify', '--quiet', 'HEAD^{commit}', may=(0, 1)).decode().strip(); files, links, w = self.tree(commit); wrong += w; cut = len(files) >= MOST; paths = []
            for b in () if a.bare else self.touched():
                p = utf8(b)
                if p is None: wrong.append([b.decode('utf8', 'replace'), 'has a name that is not UTF-8'])
                elif p.endswith('/'): wrong.append([p[:-1], 'is another repository inside this one; it is not opened'])
                elif p not in links: paths.append(p)
            if len(paths) > MOST: paths = paths[:MOST]; cut = True
            now = a.look(paths); wrong += [[p, 'is a symbolic link; links are not followed'] for p in paths if now[p] == 'link']
            there = {p: s for p, s in now.items() if s and s != 'link'}; gone = [p for p in paths if p in files and p not in there]; by = {}
            for p in gone: by.setdefault(files[p][1], []).append(p)
            changed = []
            for p, s in there.items():
                if p in files:
                    if s[0] != files[p][1] or self.sum(p, s, files[p][0]) != files[p][0]: changed.append({'path': p, 'how': 'changed', 'size': s[0]})
                    if p in self.bits: wrong.append([p, f'may {"now" if self.bits[p] else "no longer"} be run as a program; that is not committed'])
                else:
                    same = by.get(s[0]) if s[0] else None; h = same and self.sum(p, s, files[same[0]][0]); f = next((g for g in sorted(same or (), key=lambda g: g.rpartition('/')[2] != p.rpartition('/')[2]) if files[g][0] == h), None)
                    if f: same.remove(f); gone.remove(f)
                    changed.append({'path': p, 'how': 'moved', 'from': f, 'size': s[0]} if f else {'path': p, 'how': 'new', 'size': s[0]})
            changed += [{'path': p, 'how': 'gone'} for p in gone]; changed.sort(key=lambda c: c['path']); key = commit, tuple(now.items()), json.dumps([changed, wrong])
        if key != self.key:
            self.key = key; self.rev += 1; self.known = {*files, *(c['path'] for c in changed)} - {c['path'] for c in changed if c['how'] == 'gone'} - {c.get('from') for c in changed}
            self.world = {'name': a.name, 'at': f'github:{a.repo}@{commit}' if isinstance(a, Hub) and commit else 'folder:' + a.name, 'start': a.start, 'commit': commit, 'cut': cut, 'rev': self.rev, 'changed': changed, 'wrong': wrong, 'left': shut,
                          'list': [{'path': p, 'size': n, **({'mode': m, 'id': o} if m else {})} for p, (o, n, m) in files.items()]}
        self.seen = time.monotonic(); self.took = self.seen - was

    def fresh(self, age=0.):
        with self.lock:
            if not self.world or time.monotonic() - self.seen >= max(age, 3 * self.took): self.scan()
            return self.world

    def wait(self, rev):
        end = time.monotonic() + WAIT
        while (w := self.fresh(.9))['rev'] == rev and time.monotonic() < end: time.sleep(max(.3, min(3 * self.took, 10)))
        return w['rev']

    def text(self, path, side, commit, rev):
        """(200, bytes) or (what is wrong, why)"""
        w = self.world
        if side == 'committed' and self.at.gitdir:
            if commit not in self.kept: return 409, 'the folder has moved on to another commit'
            f = self.kept[commit][0].get(path)
            if not f: return 404, 'is not there'
            return (413, 'is too big to be shown') if f[1] > BIGGEST else (200, self.texts.get(f[0]))
        if side not in ('committed', 'now'): return 400, 'side is committed or now'
        if side == 'now' and rev != str(w['rev']): return 409, 'the folder has changed meanwhile'
        files = self.kept[w['commit']][0] if self.at.gitdir else None
        if self.at.bare or path not in self.known: return 404, 'is not there'
        try: b = self.at.bytes(path)
        except (OSError, Trouble): return 404, 'is not there'
        if len(b) > BIGGEST: return 413, 'is too big to be shown'
        if files is not None and b'\r\n' in b:                 # git may keep other line endings than the folder: then they are no change
            n = b.replace(b'\r\n', b'\n'); kind = hashlib.sha256 if len(w['commit']) == 64 else hashlib.sha1
            if self.at.gitdir and type(self.at) is Here and self.at.git('hash-object', '--stdin', '--path', path, more=self.calm, give=b).decode().strip() == kind(b'blob %d\0' % len(n) + n).hexdigest(): b = n
            elif isinstance(self.at, Far) and self.at.git('hash-object', '--path', path, '--', path, more=self.calm).decode().strip() == kind(b'blob %d\0' % len(n) + n).hexdigest(): b = n
        return 200, b


TYPES = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json'}


class Server(socketserver.ThreadingTCPServer):
    daemon_threads, allow_reuse_address = True, os.name != 'nt'    # else the same --port is refused for a minute after the end; on Windows it would let two programs share it
    def __init__(self, live, port=0):
        self.live, self.word, self.once = live, secrets.token_urlsafe(24), secrets.token_urlsafe(24); super().__init__(('127.0.0.1', port), Answer)
        self.host = f'127.0.0.1:{self.server_address[1]}'; self.address = f'http://{self.host}/#live={self.word}'
    def handle_error(self, *a): pass                           # a page that went away while we answered


class Answer(BaseHTTPRequestHandler):
    protocol_version, server_version, sys_version, timeout, disable_nagle_algorithm, wbufsize = 'HTTP/1.1', 'kindfold', '', 60, True, -1        # else each small answer waits 40 ms
    def log_message(self, *a): pass

    def give(self, code, body, kind='text/plain', **more):
        body = body.encode() if isinstance(body, str) else body
        self.send_response(code)
        page = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; form-action 'none'; base-uri 'none'; frame-ancestors 'none'"     # nothing of a private folder can go anywhere else
        for k, v in {'Content-Type': kind + '; charset=utf-8', 'Content-Length': str(len(body)), 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'Cross-Origin-Resource-Policy': 'same-origin',
                     'Content-Security-Policy': page if kind != 'text/plain' else "default-src 'none'; sandbox; frame-ancestors 'none'", **{k.replace('_', '-'): v for k, v in more.items()}}.items(): self.send_header(k, v)
        self.end_headers(); self.wfile.write(body)

    def do_GET(self):
        s, h = self.server, self.headers; u = urlsplit(self.path); q = {k: v[0] for k, v in parse_qs(u.query, keep_blank_values=True).items()}
        # another website can send the browser here, also under a name of its own that points to 127.0.0.1
        if h.get_all('Host') != [s.host] or h.get('Origin', f'http://{s.host}') != f'http://{s.host}': return self.give(403, 'not for you')
        if s.once and hmac.compare_digest(u.path.encode(), f'/go/{s.once}'.encode()): s.once = None; return self.give(302, '', Location=f'/#live={s.word}')
        if not u.path.startswith('/live/'):
            f = u.path[1:] or 'index.html'
            if f not in os.listdir(MAP) or os.path.splitext(f)[1] not in TYPES: return self.give(404, 'is not there')
            with open(os.path.join(MAP, f), 'rb') as o: return self.give(200, o.read(), TYPES[os.path.splitext(f)[1]])
        if h.get('Sec-Fetch-Site', 'same-origin') != 'same-origin' or not hmac.compare_digest(h.get('X-Kindfold', '').encode('utf8', 'replace'), s.word.encode()): return self.give(403, 'not for you')
        try:
            if u.path == '/live/world': return self.give(200, json.dumps(s.live.fresh(), ensure_ascii=False), 'application/json')
            if u.path == '/live/changes': return self.give(200, json.dumps({'rev': s.live.wait(int(q['rev']) if q.get('rev', '').isdecimal() else -1)}), 'application/json')
            if u.path == '/live/text':
                if not s.live.world: s.live.fresh()
                return self.give(*s.live.text(q.get('path', ''), q.get('side', 'committed'), q.get('commit', ''), q.get('rev', '')))
            self.give(404, 'is not there')
        except Trouble as x: self.give(502, str(x))


def go(where, browser=True, port=0):
    """until Ctrl+C"""
    def end(*_): raise KeyboardInterrupt
    for s in ("SIGTERM", "SIGHUP"):                            # closing the window ends it like Ctrl+C: no copy and no connection stays behind
        if hasattr(signal, s): signal.signal(getattr(signal, s), end)
    at = place(where); live = Live(at)
    try:
        w = live.fresh()
        try: s = Server(live, port)
        except OSError as x: raise Trouble(f'port {port} can\'t be used: {x.strerror}') from None
        with s:
            print(f'{w["name"]}: {len(w["list"])} files, {len(w["changed"])} not committed\n{s.address}\nThis address is only for you, on this computer. Ctrl+C ends it.', flush=True)
            if browser:                                        # with a word that works once: other people on this computer can read how a program was called
                import webbrowser
                threading.Thread(target=webbrowser.open, args=(f'http://{s.host}/go/{s.once}',), daemon=True).start()
            try: s.serve_forever(.2)
            except KeyboardInterrupt: print()
    finally:
        for x in ('SIGINT', 'SIGTERM', 'SIGHUP'):               # a second one must not stop the tidying
            if hasattr(signal, x): signal.signal(getattr(signal, x), signal.SIG_IGN)
        live.texts.close(); at.close()
