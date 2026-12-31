"""Draws a world as one page. It knows shapes (box, row, steps, chip), never a kind."""
import base64, hashlib, json, os, re
from html import escape
from . import text
from .read import plain_file
from .tries import IN_WORDS, tries

CSS = open(os.path.join(os.path.dirname(__file__), 'page.css'), encoding='utf8').read()
JS = open(os.path.join(os.path.dirname(__file__), 'page.js'), encoding='utf8').read()
e = lambda x: escape(str(x), quote=False).replace('"', '&quot;')
q = lambda x: escape(str(x), quote=True)
plain = lambda n: n.replace('_', ' ').replace('-', ' ')


def bars(rows, unit=''):
    """rows with who, from, to, what, why: one line for each who, all on one scale"""
    end = max([r['to'] for r in rows] + [0]) or 1
    step = next(s for p in range(-6, 12) for s in (10 ** p, 2 * 10 ** p, 5 * 10 ** p) if end / s <= 8)
    num = lambda x: f'{x:g}'
    who = {}
    for r in rows: who.setdefault(r.get('who', ''), []).append(r)
    ticks = ''.join(f'<i style="left:{100 * i * step / end:.2f}%">{num(round(i * step, 9))}</i>' for i in range(int(end / step + 1e-9) + 1))
    h = f'<div class="bars" style="--step:{100 * step / end:.3f}%"><div class="who">{e(unit)}</div><div class="track ticks">{ticks}</div>'
    for w, L in who.items():
        h += f'<div class="who">{e(plain(str(w)))}</div><div class="track">'
        for r in L:
            a, b = 100 * r['from'] / end, 100 * r['to'] / end
            words = f'<span><b>{said(r.get("what", ""))}</b> {num(r["from"])}–{num(r["to"])}{e(unit and " " + unit)}' + (f'<small>{said(r["why"])}</small>' if r.get('why') else '') + '</span>'
            left = a > 100 - b                           # the words stand where there is more room
            h += f'<div class="step{" left" if left else ""}" style="grid-template-columns:{a:.2f}% {max(b - a, .6):.2f}% 1fr">' + (f'{words}<u></u>' if left else f'<u></u>{words}') + '</div>'
        h += '</div>'
    return h + '</div>'


def said(v, show='text', unit=''):
    """a value of a field, as html"""
    if show == 'count' and isinstance(v, (list, dict)): return str(sum(len(x) if isinstance(x, list) else 1 for x in v.values()) if isinstance(v, dict) else len(v))
    if show == 'code': return f'<code>{e(v if isinstance(v, str) else ", ".join(map(str, v)))}</code>'
    if show == 'pairs' and isinstance(v, dict): return ''.join(f'<div class="pair"><b>{e(plain(a))}</b> {said(w)}</div>' for a, w in v.items())
    if show == 'files' and isinstance(v, dict): return ''.join(f'<div class="pair"><code>{e(a)}</code> {said(w)}</div>' for a, w in v.items())
    if show == 'table' and isinstance(v, list): return ''.join('<div class="line">' + ' · '.join(f'<b>{e(plain(a))}:</b> {said(w)}' for a, w in r.items()) + '</div>' if isinstance(r, dict) else f'<div class="line">{said(r)}</div>' for r in v)
    if show == 'bars' and isinstance(v, list): return bars(v, unit)
    if show == 'list' and isinstance(v, list): return ''.join(f'<div class="line">{said(x)}</div>' for x in v)
    if isinstance(v, dict) and isinstance(v.get('says'), str): return text.inl(v['says'])
    if isinstance(v, dict): return ' · '.join(f'<b>{e(plain(a))}</b> {said(w)}' for a, w in v.items())
    if isinstance(v, list): return ' · '.join(said(x) for x in v)
    if isinstance(v, bool): return 'yes' if v else 'no'
    return text.inl(str(v))


def only(script=''):
    """tells the browser to run this script and no other: pictures and templates come out of the folder, and it may be a stranger's"""
    own = "'sha256-" + base64.b64encode(hashlib.sha256(script.encode()).digest()).decode() + "'" if script else "'none'"
    return f'<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; base-uri \'none\'; form-action \'none\'; script-src {own}">'


def page(world, folders_at='', tried=()):
    seen = {}                                            # what kindfold try saw, at the body and at its idea
    for c, idea, r, what in tried:
        if what == IN_WORDS: continue
        for at, other in ((c, idea), (idea, c)): seen.setdefault(id(at), []).append(f'<div class="tried {r.replace(" ", "-")}"><b>{e(r)}</b> {e(other.name)}: {e(what)}</div>')
    N = {id(c): i for i, c in enumerate(world.all())}; E = []
    for c in world.all():
        for n, l, x, z, s in world.ends(c):
            if z: E.append((c, n, l, z, s))
    back = {}
    def tells(l, s):                                    # what a link says: its words, then the fields of its form
        F = l.get('fields', {}); L = [text.inl(s['says'])] if s.get('says') else []
        L += [f'{e(F.get(f, {}).get("label", plain(f)))}: {said(v, F.get(f, {}).get("show", "text"))}' for f, v in s.items() if f != 'says' and f not in world.links]
        return f' <i>{" · ".join(L)}</i>' if L else ''
    for c, n, l, z, s in E: back.setdefault(id(z), {}).setdefault(l.get('back', n), []).append((c, l, s))

    def box(c, deep):
        k = world.kinds.get(c.kind, world.kinds.get('thing', {})); d = {**k.get('draw', {}), **c.data.get('draw', {})}; fields = k.get('fields', {}); D = c.data
        own = {'is', 'name', 'order', 'draw', '_body', *world.links}
        go = f' <a class="go" href="{q(folders_at + "/" + c.path.split("#")[0])}" target="_blank" rel="noopener">↗</a>' if folders_at else ''
        h = f'<div class="h">{go}<span>{e(c.name)}</span> <small>{e(plain(c.kind))}</small></div><div class="b">'
        top = len(h)
        for f in [*[f for f in fields if f in D], *[f for f in D if f not in fields]]:
            s = fields.get(f, {'label': plain(f)})
            if f in own or s.get('show') == 'hidden' or D[f] in ('', [], {}): continue
            label = s.get('label', plain(f))
            h += f'<div class="f f-{q(f)}">' + (f'<b class="l">{e(label)}:</b> ' if label else '') + said(D[f], s.get('show', 'text'), s.get('unit', '')) + '</div>'
        ls = ''
        for n, l in world.links.items():
            L = [(x, z, s) for m, _, x, z, s in world.ends(c) if m == n]
            if L: ls += f'<div class="to" style="--l:{q(l.get("draw", {}).get("colour", "#16161a"))}"><b>{e(plain(n))} →</b> ' + ', '.join((f'<a data-go="{N[id(z)]}">{e(z.name)}</a>' if z else f'<s>{e(x)}</s>') + tells(l, s) for x, z, s in L) + '</div>'
        for b, L in back.get(id(c), {}).items(): ls += f'<div class="to from"><b>{e(b)} ←</b> ' + ', '.join(f'<a data-go="{N[id(z)]}">{e(z.name)}</a>' + tells(l, s) for z, l, s in L) + '</div>'
        ls += ''.join(seen.get(id(c), []))
        fs = h[top:]; h = h[:top]; tx = ''
        if D.get('_body', '').strip(): tx += f'<div class="fine"><pre>{e(D["_body"].rstrip().removesuffix("```").rstrip())}</pre></div>'
        if c.text:
            tx += '<div class="fine">' + ''.join(f'<div class="piece">' + (f'<h4>{e(t)}</h4>' if t else '') + x + '</div>' for f, m in c.text for t, x in text.md(m, os.path.join(world.folder, c.path), world.folder)) + '</div>'
        for f, t in c.files:
            L = t.rstrip().split('\n')
            if not t.strip(): continue
            if len(L) <= 25 and len(t) <= 2000: tx += f'<div class="code"><b>{e(f)}</b><pre>{e(t.rstrip())}</pre></div>'
            else: tx += '<div class="fine">' + ''.join(f'<div class="piece"><h4>{e(f)}, {i + 1}–{min(i + 40, len(L))}</h4><pre>{e(chr(10).join(L[i:i + 40]))}</pre></div>' for i in range(0, len(L), 40)) + '</div>'     # long code as small print, in pieces one can tap
        ins = ''
        if c.kids:
            col = d.get('columns'); w = d.get('kid_width', 230 if deep == 0 else 180)
            st = f' style="grid-template-columns:repeat(auto-fit,minmax(min(100%,max(150px,calc((100% - {9 * (col - 1)}px) / {col}))),1fr))"' if col else f' style="grid-template-columns:repeat(auto-fit,minmax(min(100%,{w}px),1fr))"'
            ins = f'<div class="kids {q({"down": "list", "right": "flow", "bag": "grid"}.get(d.get("kids", "bag"), d.get("kids")))}"{st}>' + ''.join(box(x, deep + 1) for x in c.kids) + '</div>'
        T = world.templates.get(c.kind)
        if T:                                            # the form brings its own piece of page
            P = {'name': e(c.name), 'kind': e(plain(c.kind)), 'fields': fs, 'links': ls, 'text': tx, 'inside': ins}
            h += re.sub(r'\{(\w+)\}', lambda m: P[m[1]] if m[1] in P else said(D[m[1]], fields.get(m[1], {}).get('show', 'text'), fields.get(m[1], {}).get('unit', '')) if m[1] in D else '', T)
        else: h += fs + ls + tx + ins
        return f'<div class="c {q(d.get("as", "box"))}{" wide" if d.get("wide") else ""}" data-i="{N[id(c)]}" data-k="{q(c.kind)}" style="--c:{q(d.get("colour", "#55555f"))}">{h}</div></div>'

    V = []; opens = world.root.data.get('draw', {}).get('opens')      # the question a folder opens with stands first; a big one is no wall of boxes then
    for n, v in sorted(world.views.items(), key=lambda x: (x[0] != opens, x[1].get('order', 50), x[0])):
        A = {}
        if v.get('look') or v.get('back') or v.get('words'):
            for c in world.all():
                if c.kind not in v.get('of', []) if c.found else not world.is_a(c.kind, v.get('of')): continue     # what was found in a text is asked only by its name
                a = world.answer(v, c)
                if a and v.get('missing'): continue      # only the holes are asked for
                if not a and v.get('silent') == '': continue     # to say nothing is no hole here
                A[N[id(c)]] = [1, short(a[1]) + (f' (from “{a[2].name}”)' if a[2] is not c else '')] if a else [0, v.get('silent', 'says nothing yet')]
            if not A: A[0] = [1, 'none of them: each has an answer' if v.get('missing') else 'nothing found']
        kinds = sorted({c.kind for c in world.all()})
        if 'faces' in v: kinds = [k for k in kinds if world.kinds.get(k, {}).get('face') in v['faces']]
        if 'shows' in v: kinds = [k for k in kinds if world.is_a(k, v['shows'])]
        if 'faces' in v and not kinds: continue          # nobody of that depth here: no button
        V.append({'asks': v.get('asks', n), 'shows': kinds if 'shows' in v or 'faces' in v else None, 'says': A, 'only': bool(A) and 'faces' not in v, 'lines': v.get('lines', []), 'brief': v.get('brief', any(k in v for k in ('look', 'back', 'words')))})
    W = [[N[id(a)], N[id(b)], n, N[id(a)]] for a, n, l, b, _ in E if l.get('draw', {}).get('line') != 'way']
    for c in world.all():                                # a way: from stop to stop, in the order written, in the colour of the concept
        for i, n in enumerate(n for n, l in world.links.items() if l.get('draw', {}).get('line') == 'way'):
            S = [N[id(z)] for m, _, _, z, _ in world.ends(c) if m == n and z]
            col = c.data.get('draw', {}).get('colour', world.links[n].get('draw', {}).get('colour', '#16161a'))
            W += [[a, b, n, N[id(c)], col, i + 1] for i, (a, b) in enumerate(zip(S, S[1:]))]
    data = {'views': V, 'edges': W, 'links': {n: l.get('draw', {}) for n, l in world.links.items()}}
    used = sorted({c.kind for c in world.all()})
    lkey = ''.join(f'<span class="key" style="--c:{q(l.get("draw", {}).get("colour", "#16161a"))}"><b>{e(plain(n))} →</b> {e(l.get("says", ""))}</span>' for n, l in {n: l for _, n, l, _, _ in E}.items())
    key = ''.join(f'<span class="key" style="--c:{q(world.kinds[k].get("draw", {}).get("colour", "#55555f"))}"><b>{e(plain(k))}</b> {e(world.kinds[k].get("says", ""))}</span>' for k in used if k in world.kinds)
    r = world.root
    buttons = ''.join(f'<button data-v="{i}">{e(v["asks"])}</button>' for i, v in enumerate(V)) 
    lines = ''.join(f'<button class="ln" data-l="{q(n)}" style="--c:{q(l.get("draw", {}).get("colour", "#16161a"))}">{e(plain(n))}</button>' for n, l in world.links.items() if any(m == n for _, m, _, _, _ in E))
    script = f'var DATA={json.dumps(data, ensure_ascii=False).replace("</", "<\\/")};\n{JS}'
    return (f'<!doctype html><html lang="en"><meta charset="utf-8">{only(script)}<meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(r.name)}</title><style>{CSS}</style>'
            f'<h1>{e(r.name)}</h1><p class="say">{said(r.data.get("promise", ""))}</p><div class="bar"><b>Ask the picture:</b> {buttons}</div>'
            + (f'<div class="bar"><b>Show lines:</b> {lines}</div>' if lines else '') +
            '<div class="bar"><button data-z="1.3">+ bigger</button><button data-z="0.77">− smaller</button><button data-z="0">all of it</button><button data-z="-1">readable</button> <span>Tap a box to stand in front of it and see its lines. Tap small print to read it.</span></div>'
            f'<div id="view"><div id="page"><svg id="over"></svg>{box(r, 0)}</div></div><h2>The kinds in this picture</h2><div class="keys">{key}</div>'
            + (f'<h2>The lines in this picture</h2><div class="keys">{lkey}</div>' if lkey else '') +
            f'<script>{script}</script></html>')


def short(v, n=200):
    s = ' · '.join(f'{plain(str(a))}: {short(w, 9999)}' for a, w in v.items()) if isinstance(v, dict) else ' · '.join(short(x, 9999) for x in v) if isinstance(v, list) else ('yes' if v else 'no') if isinstance(v, bool) else str(v)
    return s if len(s) <= n else s[:n].rsplit(' ', 1)[0] + ' …'


def put(p, s):
    """writes a page; never through a symbolic link, which could lie there to have another file overwritten"""
    at = os.path.dirname(p)
    if os.path.islink(at): raise SystemExit(f'{at} is a symbolic link; nothing was written. If you mean where it leads, name that folder: {os.path.realpath(at)}')
    if os.path.lexists(p) and not plain_file(p): raise SystemExit(f'{p} is no ordinary file (a link, a pipe, a folder); nothing was written')
    with open(p, 'w', encoding='utf8') as f: f.write(s)


def draw(folder, out, at=None, run=False):
    """run = True runs the programs that lie in folder, and shows what came out"""
    from .read import load
    w = load(folder); os.makedirs(out, exist_ok=True)
    put(os.path.join(out, 'index.html'), page(w, os.environ.get('FOLDERS_AT', '').rstrip('/') if at is None else at, list(tries(w)) if run else ()))
    return w
