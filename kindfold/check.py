"""Says every broken promise: what a form asks for and a concept does not keep, with the file and the field."""
import difflib, os, re
from .read import listed, toml, plain_file

SHOWS = ('text', 'list', 'count', 'pairs', 'files', 'table', 'bars', 'code', 'hidden')
AS, LINES, KIDS, FACES = ('box', 'row', 'steps', 'chip', 'hidden'), ('arrow', 'line', 'dashed', 'way', 'none'), ('down', 'right', 'bag', 'list', 'flow', 'grid'), ('idea', 'design', 'code')
EVERYWHERE = {'is', 'name', 'order', 'draw'}            # what every concept may say
EMPTY = (None, '', [], {})
REMARK = 'remark'                                       # worth a look, but no broken promise
HOLES = {'name', 'kind', 'fields', 'links', 'text', 'inside'}


def file_of(c): return c.path if c.path.endswith('.toml') or c.found else os.path.join(c.path, 'about.toml')


def near(word, words):
    m = difflib.get_close_matches(word, list(words), 1, 0.7)
    return f'; is "{m[0]}" meant?' if m else ''


def a(kind): return f'{"an" if kind[:1] in "aeiou" else "a"} {kind}'


def several(w, name, c):
    *up, key = name.split('/')
    return len([k for k in w.by.get(key, []) if k is not c and w._under(k, up)]) > 1


def fits(value, show):
    """what is wrong with the shape of a value, or None"""
    if show == 'pairs' and not isinstance(value, dict): return 'is drawn as pairs, so it has to be a table: name = "text"'
    if show == 'files' and not isinstance(value, dict): return 'is drawn as files, so it has to be a table: file = "text"'
    if show in ('list', 'table') and not isinstance(value, list): return f'is drawn as a {show}, so it has to be a list'
    if show == 'bars' and not (isinstance(value, list) and all(isinstance(r, dict) and all(isinstance(r.get(x), (int, float)) for x in ('from', 'to')) and r['from'] <= r['to'] for r in value)): return 'is drawn as bars, so each row needs numbers: from, to'
    if show == 'count' and not isinstance(value, (list, dict)): return 'is counted, so it has to be a list'


def misspelt(rows):
    """(row, its field, the field meant) where one row says twise and lacks the twice that every other row has"""
    for i, row in enumerate(rows, 1):
        others = [r for r in rows if r is not row]
        if not others or not all(isinstance(r, dict) for r in rows): return
        for x in row:
            m = difflib.get_close_matches(x, [y for y in others[0] if y not in row and all(y in r for r in others)], 1, 0.7)
            if m and not any(x in r for r in others) and (len(rows) > 2 or i == 2): yield i, x, m[0]


def concepts(w):
    for c in w.all():
        f, k = file_of(c), w.kinds.get(c.kind)
        if k is None:
            yield f, 'is', f'no form is called "{c.kind}"{near(c.kind, w.kinds)}'; continue
        if c.up is not None:
            holds = w.kinds.get(c.up.kind, {}).get('holds')
            if holds is not None and not c.found and not w.is_a(c.kind, holds): yield f, 'is', f'{a(c.up.kind)} holds only {", ".join(holds) or "nothing"}, and this {c.kind} lies in one ({c.up.path or "the first folder"})'
        if c.found: continue
        opens = c.data.get('draw', {}).get('opens')
        if opens is not None and not (isinstance(opens, str) and opens in w.views): yield f, 'draw.opens', f'no view is called "{opens}"{near(str(opens), w.views)}'
        if c.up is None and not c.data: yield 'about.toml', '', 'is missing: the first folder doesn’t say what the whole is', REMARK; continue
        fields = k.get('fields', {})
        for m in k.get('must', []):
            if c.data.get(m) in EMPTY: yield f, m, f'{a(c.kind)} must say it: {fields.get(m, {}).get("says", "")}'.rstrip(': ')
        for n, v in c.data.items():
            if n in EVERYWHERE or n in w.links: continue
            if n not in fields and n in k.get('must', []): continue
            if n not in fields: yield f, n, f'the form {c.kind} knows no such field{near(n, [*fields, *w.links])}', REMARK; continue
            bad = fits(v, fields[n].get('show', 'text'))
            if bad: yield f, n, bad
            for i, x, y in misspelt(v) if fields[n].get('show') == 'table' and not bad else (): yield f, f'{n}.{x}', f'stands only in row {i}; is "{y}" meant, as in the others?', REMARK
            may = fields[n].get('one_of')
            if may and v not in may: yield f, n, f'"{v}" is none of: {", ".join(map(str, may))}'
        crooked = set()
        for n in w.links:
            v = c.data.get(n, [])
            if any(not isinstance(x, str) and not (isinstance(x, dict) and isinstance(x.get('to'), str)) for x in (v if isinstance(v, list) else [v])):
                crooked.add(n); yield f, n, 'is a link: a name, {to = "name", says = "..."}, or a list of these'
        if crooked: continue
        for n, l in w.links.items():
            for x in listed(c.data.get(n)):
                for y in x if isinstance(x, dict) else ():
                    if y not in ('to', 'says', *l.get('fields', {}), *w.links): yield f, f'{n}.{y}', f'the form {n} knows no such field{near(y, [*l.get("fields", {}), *w.links])}', REMARK
        for n, l, x, z, _ in w.ends(c):
            if z is None: yield f, n, f'"{x}" stands more than once; write parent/{x}' if several(w, x, c) else f'nothing is called "{x}"{near(x, w.by)}'
            elif not w.is_a(z.kind, l.get('to')): yield f, n, f'"{x}" is {a(z.kind)}; {n} may point only at {", ".join(l["to"])}'


def forms(w):
    def known(names, among, f, field, what):
        for x in names if isinstance(names, list) else [names]:
            if x not in among: yield f, field, f'no {what} is called "{x}"{near(x, among)}'
    def drawn(d, f, **may):
        for n, words in may.items():
            if n in d and d[n] not in words: yield f, 'draw.' + n, f'"{d[n]}" is none of: {", ".join(words)}'
    for n, d in w.forms.items():
        f = f'forms/{n}.toml'; i = d.get('is')
        if i not in ('kind', 'link', 'view', 'technology'): yield f, 'is', 'a form is a kind, a link, a view or a technology'; continue
        if i == 'view':
            if not d.get('asks'): yield f, 'asks', 'a view must ask something'
            if not isinstance(d.get('words', []), list): yield f, 'words', 'is a list of words'
            for x in ('of', 'shows'): yield from known(d.get(x, []), w.kinds, f, x, 'kind')
            for x in ('back', 'lines'): yield from known(d.get(x, []), w.links, f, x, 'link')
            continue
        if not d.get('says'): yield f, 'says', f'a {i} must say what it means'
        if i == 'link':
            yield from known(d.get('to', []), w.kinds, f, 'to', 'kind'); yield from drawn(d.get('draw', {}), f, line=LINES); continue
        if 'like' in d: yield from known(d['like'], w.kinds, f, 'like', 'kind')
        yield from known(d.get('holds', []), w.kinds, f, 'holds', 'kind')
        if 'face' in d and d['face'] not in FACES: yield f, 'face', f'"{d["face"]}" is none of: {", ".join(FACES)}'
        yield from drawn(d.get('draw', {}), f, **{'as': AS, 'kids': KIDS})
        for x, s in d.get('fields', {}).items():
            if s.get('show', 'text') not in SHOWS: yield f, f'fields.{x}.show', f'"{s["show"]}" is none of: {", ".join(SHOWS)}'
        if 'found' in d:
            yield from known(d['found'].get('of', []), w.kinds, f, 'found.of', 'kind')
            try:
                if 'name' not in re.compile(d['found'].get('pattern', '')).groupindex: yield f, 'found.pattern', 'needs a group (?P<name>...)'
            except re.error as x: yield f, 'found.pattern', f'cannot be read: {x}'


def templates(w):
    for n, t in w.templates.items():
        f = f'forms/{n}.html'
        if n not in w.kinds: yield f, '', f'no kind is called "{n}"{near(n, w.kinds)}'; continue
        fields = w.kinds[n].get('fields', {})
        for x in dict.fromkeys(re.findall(r'\{(\w+)\}', t)):
            if x not in HOLES and x not in fields and x not in w.links: yield f, x, f'the form {n} knows no such field{near(x, [*HOLES, *fields, *w.links])}'


def lost(w):
    """what lies in the folder but is not in the picture, and links in texts that lead nowhere"""
    here = {c.path for c in w.all() if not c.found}
    for p, dirs, files in os.walk(w.folder):
        rel = os.path.relpath(p, w.folder); rel = '' if rel == '.' else rel
        dirs[:] = sorted(d for d in dirs if not d.startswith('.') and not (rel == '' and d == 'forms'))
        for f in sorted(files):
            r = os.path.join(rel, f)
            if not f.endswith('.toml') or r in here or (f == 'about.toml' and rel in here): continue
            if not plain_file(os.path.join(p, f)):
                if rel not in here: yield r, '', 'is a symbolic link, a pipe or a device, and is never opened'      # in a drawn folder it is named already
                continue
            d = toml(os.path.join(p, f), [])
            if d is None: continue                          # cannot be read: said already
            if 'is' not in d and 'promise' in d: yield r, 'is', 'has a promise but no kind, so it is not in the picture', REMARK
            elif isinstance(d.get('is'), str) and d['is'] in w.kinds: yield r, '', f'is not in the picture: {rel or "the folder"} or a folder above it has no about.toml'
    for c in w.all():
        for f, t in c.text:
            for x in re.findall(r'\]\((?!\w+:|#)([^)\s#]+)', re.sub(r'```.*?```', '', t, flags=re.S)):
                if not os.path.exists(os.path.join(w.folder, c.path, x)): yield os.path.join(c.path, f), x, 'this link leads to nothing'


def check(w):
    """([broken promises], [remarks]), each (file, field, what is wrong)"""
    bad, remarks = [], []
    for p, x in w.wrong: bad.append((os.path.relpath(p, w.folder) if os.path.abspath(p).startswith(os.path.abspath(w.folder) + os.sep) else p, '', x))
    for part in (forms, templates, concepts, lost):
        for f, field, what, *soft in part(w): (remarks if soft else bad).append((f, field, what))
    return bad, remarks
