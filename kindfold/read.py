"""Reads a folder of concepts, and the forms that say what each kind of concept is."""
import os, re, tomllib

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FORMS = next(p for p in (os.path.join(HERE, 'kindfold', 'forms'), os.path.join(HERE, 'forms')) if os.path.isdir(p))     # packed along, or beside the program


class Concept:
    def __init__(self, path, key, data, text=(), up=None, found=False):
        self.path, self.key, self.data, self.text = path, key, data, list(text)
        self.kind, self.name = data.get('is', 'thing'), data.get('name', key.replace('-', ' ').replace('_', ' '))
        self.up, self.kids, self.found = up, [], found   # found: read out of a text, has no file of its own
        self.files = []                                  # [(name, text)]: its body in a technology, such as add.py

    def __repr__(self): return f'<{self.kind} {self.path}>'

    def above(self):
        c = self.up
        while c: yield c; c = c.up

    def all(self):
        yield self
        for k in self.kids: yield from k.all()


class World:
    def __init__(self, folder, forms):
        self.folder, self.forms_at, self.wrong = folder, forms, []      # wrong: (file, what)
        F = {}
        for at in reversed(forms):                                       # the first place wins
            for f in self._own(at, 'forms/'):
                if f.endswith('.toml'):
                    d = toml(os.path.join(at, f), self.wrong)
                    if d is not None: F[f[:-5]] = shaped(d, FORM, os.path.join(at, f), self.wrong)
        self.kinds = {n: self._like(F, n, ()) for n, d in F.items() if d.get('is') == 'kind'}
        self.links = {n: d for n, d in F.items() if d.get('is') == 'link'}
        self.views = {n: d for n, d in F.items() if d.get('is') == 'view'}
        self.forms = F
        self.templates = {}                              # forms/part.html: how a kind is drawn, when a shape isn't enough
        for at in reversed(forms):
            for f in self._own(at):
                if f.endswith('.html'): self.templates[f[:-5]] = self._text(os.path.join(at, f))
        self.root = self._read(folder, '', None)
        self.by = {}
        for c in self.all(): self.by.setdefault(c.key, []).append(c)

    def _like(self, F, n, seen):
        d = F[n]; up = d.get('like')
        if not up or up in seen or up not in F: return d
        a = self._like(F, up, seen + (n,)); o = {**a, **d}
        for t in ('fields', 'draw'): o[t] = {**a.get(t, {}), **d.get(t, {})}
        o['must'] = [m for m in dict.fromkeys(a.get('must', []) + d.get('must', [])) if m not in d.get('drop', [])]
        return o

    def _own(self, p, say=None):
        """what lies in this folder itself. A symbolic link isn't followed: it could bring a file from anywhere into the page"""
        L = sorted(os.listdir(p)); away = {f for f in L if os.path.islink(os.path.join(p, f))}
        if say is not None: self.wrong += [(say + f, 'is a symbolic link; links are not followed') for f in sorted(away)]
        odd = {f for f in L if f not in away and not os.path.isfile(os.path.join(p, f)) and not os.path.isdir(os.path.join(p, f))}
        if say is not None: self.wrong += [(say + f, 'is neither a file nor a folder') for f in sorted(odd)]      # a pipe, a device: reading it might never end
        return [f for f in L if f not in away | odd]

    def _text(self, p):
        try: return words(p)
        except UnicodeDecodeError: self.wrong.append((p, 'is not UTF-8 text')); return ''

    def _read(self, p, rel, up):
        names = self._own(p, rel + '/' if rel else '')
        d = toml(os.path.join(p, 'about.toml'), self.wrong) or {} if 'about.toml' in names else {}
        md = sorted((f for f in names if f.endswith('.md')), key=lambda f: (f != 'README.md', f))
        shaped(d, SHAPE, os.path.join(p, 'about.toml'), self.wrong)
        c = Concept(rel, os.path.basename(os.path.abspath(p)), d, [(f, self._text(os.path.join(p, f))) for f in md], up)
        own = set()
        for f in names:
            q, r = os.path.join(p, f), (rel + '/' if rel else '') + f
            if os.path.isdir(q) and plain_file(os.path.join(q, 'about.toml')): c.kids.append(self._read(q, r, c))
            elif f.endswith('.toml') and f != 'about.toml':
                k = toml(q, self.wrong)
                if k and 'is' in shaped(k, SHAPE, q, self.wrong):
                    c.kids.append(Concept(r, f[:-5], k, (), c)); own.add(f[:-5])
        for f in names:                                  # add.py beside add.toml belongs to add, every other file to the folder
            q = os.path.join(p, f); stem = f.split('.')[0]
            if f.startswith('.') or f.endswith(('.md', '.toml', '.svg')) or not os.path.isfile(q): continue
            who = next((k for k in c.kids if k.key == stem and stem in own), c)
            try: who.files.append((f, words(q)))
            except UnicodeDecodeError: pass
        self._find(c)
        c.kids.sort(key=lambda k: (k.data.get('order', 999), k.name.lower() if not k.found else ''))
        return c

    def _find(self, c):
        """a kind may say how it is found inside a text: [found] of, in, pattern"""
        for n, k in self.kinds.items():
            w = k.get('found')
            if not w or not self.is_a(c.kind, w.get('of')): continue
            for f, t in c.text:
                if f not in w.get('in', [f]): continue
                try: rx = re.compile(w.get('pattern', ''), re.M)
                except re.error: continue                # check says what is wrong with it
                if 'name' not in rx.groupindex: continue
                for m in rx.finditer(t):
                    g = {a: b.strip() for a, b in m.groupdict().items() if b}
                    if 'name' not in g: continue
                    end = rx.search(t[m.end():])
                    g['_body'] = t[m.end():m.end() + end.start()] if end else t[m.end():]
                    c.kids.append(Concept(c.path + '/' + f + '#' + g['name'], g['name'], {'is': n, **g, 'order': 500}, (), c, True))

    def all(self): return self.root.all()

    def is_a(self, kind, others):
        """is this kind one of these, or like one of them? None = any"""
        if others is None: return True
        seen = set()
        while kind and kind not in seen:
            if kind in others: return True
            seen.add(kind); kind = self.forms.get(kind, {}).get('like')
        return False

    def find(self, name, c):
        """whom a link means: the nearest one of that name; parent/name when there are several"""
        *up, key = name.split('/')
        L = [k for k in self.by.get(key, []) if k is not c and self._under(k, up)]
        if len(L) < 2: return L[0] if L else None
        A = [c, *c.above()]
        def far(k):
            for i, a in enumerate(A):
                if a is k or a in k.above(): return i
            return 999
        L.sort(key=far)
        return L[0] if far(L[0]) < far(L[1]) else None

    def _under(self, k, up):
        for n in reversed(up):
            k = k.up
            if not k or k.key != n: return False
        return True

    def twice(self, name, c): return len([k for k in self.by.get(name.split('/')[-1], []) if k is not c]) > 1

    def ends(self, c):
        """(link name, its form, name as written, the concept or None, what the link says) for each link of c.
        What it says is a table: {} for a bare name. A link inside a link counts, too: {to = "oven", keeps = "the-agreement"}"""
        for n, l in self.links.items():
            for x in listed(c.data.get(n)):
                d = x if isinstance(x, dict) else {'to': x}; to = str(d.get('to', ''))
                yield n, l, to, self.find(to, c), {k: v for k, v in d.items() if k != 'to'}
                for m in d:
                    if m in self.links and m != 'to':
                        for y in map(str, listed(d[m])): yield m, self.links[m], y, self.find(y, c), {'with': to}

    def face(self, c): return self.kinds.get(c.kind, {}).get('face', '')

    def answer(self, view, c):
        """what c, or for above = true a folder above it, says to a view: (field, value, who) or None"""
        for a in [c, *(c.above() if view.get('above') else ())]:
            for f in view.get('look', []):
                if a.data.get(f) not in (None, '', [], {}): return f, a.data[f], a
                L = [v for n in self.links for x in listed(a.data.get(n)) if isinstance(x, dict) for v in listed(x.get(f))]
                if L: return f, L, a
            L = list(self._with_words(view['words'], a)) if view.get('words') else []
            if L: return 'words', L, a
            if view.get('back'):                   # answered by others that point here with that link
                L = [k.name for k in self.all() for n, _, _, z, _ in self.ends(k) if n == view['back'] and z is a]
                if L: return view['back'], list(dict.fromkeys(L)), a

    def _with_words(self, words, c):
        """the sentences of c, in its fields or its texts, that hold one of these words"""
        rx = re.compile(r'(?<!\w)(' + '|'.join(re.escape(w) for w in words) + r')(?!\w)', re.I)
        def lines(v):
            if isinstance(v, dict):
                for a, b in v.items(): yield from (f'{a}: {x}' for x in lines(b))
            elif isinstance(v, list):
                for x in v: yield from lines(x)
            else: yield str(v)
        for f, v in c.data.items():
            if f not in ('is', 'draw', 'name'): yield from (bare(x) for x in lines(v) if rx.search(x))
        for _, t in c.text:
            for x in re.split(r'\n|(?<=[.!?]) ', t):
                if rx.search(x): yield bare(x)


def bare(s):
    """a sentence without the signs of Markdown"""
    return re.sub(r'\s*\|\s*', ' · ', re.sub(r'\*\*|`', '', s).strip(' |-*#'))


def listed(v): return v if isinstance(v, list) else [] if v in (None, '', {}) else [v]


def words(p):
    with open(p, encoding='utf8') as f: return f.read()


def plain_file(p):
    """may this be opened? Not a link, which could lead anywhere, and not a pipe or device, which might never end"""
    return os.path.isfile(p) and not os.path.islink(p)


def toml(p, wrong):
    if not plain_file(p): return None
    try:
        with open(p, 'rb') as f: return tomllib.load(f)
    except tomllib.TOMLDecodeError as e: wrong.append((p, f'cannot be read: {e}'))
    except UnicodeDecodeError: wrong.append((p, 'is not UTF-8 text'))
    except FileNotFoundError: pass


TEXT, NUMBER, YES, NAMES, LIST = 'text', 'a number', 'true or false', 'a list of names', 'a list'
IS = {TEXT: str, NUMBER: (int, float), YES: bool, NAMES: list, LIST: list}
DRAW = {'columns': NUMBER, 'kid_width': NUMBER, 'as': TEXT, 'kids': TEXT, 'line': TEXT, 'colour': TEXT}
SHAPE = {'is': TEXT, 'name': TEXT, 'order': NUMBER, 'draw': DRAW}                       # the words every concept shares
FIELD = {**dict.fromkeys(('says', 'show', 'label', 'unit'), TEXT), 'one_of': LIST}
FORM = {**SHAPE, **dict.fromkeys(('like', 'says', 'asks', 'face', 'back', 'silent', 'starts'), TEXT), **dict.fromkeys(('above', 'missing', 'brief'), YES),
        **dict.fromkeys(('must', 'drop', 'holds', 'to', 'of', 'look', 'words', 'shows', 'faces', 'lines'), NAMES),
        'fields': FIELD, 'found': {'in': NAMES, 'of': NAMES, 'pattern': TEXT}}


def shaped(d, shape, p, wrong, at=''):
    """d without the words whose value has another shape than the program needs; each is named, and the rest is drawn"""
    for n, s in shape.items():
        if n not in d: continue
        if s is NAMES and isinstance(d[n], str): d[n] = [d[n]]                           # one name needs no list
        if isinstance(s, dict):
            if not isinstance(d[n], dict): wrong.append((p, f'{at}{n} has to be a table')); del d[n]
            elif s is FIELD: shaped(d[n], dict.fromkeys(d[n], {}), p, wrong, 'fields.'); [shaped(x, FIELD, p, wrong, f'fields.{f}.') for f, x in d[n].items()]
            else: shaped(d[n], s, p, wrong, f'{n}.')
        elif not isinstance(d[n], IS[s]) or s is not YES and isinstance(d[n], bool) or s is NAMES and not all(isinstance(x, str) for x in d[n]): wrong.append((p, f'{at}{n} has to be {s}')); del d[n]
    return d


def load(folder):
    own = os.path.join(folder, 'forms')
    return World(folder, ([own] if os.path.isdir(own) and not os.path.islink(own) else []) + [FORMS])
