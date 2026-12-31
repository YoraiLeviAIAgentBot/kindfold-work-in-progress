"""One website for a whole repository: README.md as first page, every example, and the forms."""
import os, re
from . import text
from .draw import CSS, draw, e, only, q
from .read import HERE

CARD = '<a class="card" href="{0}/index.html"><b>{1}</b><span>{2}</span><small>{3}</small></a>'
MORE = ('.piece{background:#fff;border:1px solid #c4c4cc;border-radius:12px;padding:10px 18px 14px;margin:0 0 14px;max-width:900px}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:12px;max-width:900px;margin:0 0 18px}'
        '.card{display:block;background:#1f5fbf;color:#fff;border-radius:12px;padding:14px 18px;text-decoration:none}.card b{display:block;font-size:21px}.card span{display:block;margin:4px 0}')


def site(out, folder=HERE):
    os.makedirs(out, exist_ok=True); cards = []; at = os.environ.get('FOLDERS_AT', '').rstrip('/')
    ex = os.path.join(folder, 'examples')
    for n in [f'examples/{x}' for x in sorted(os.listdir(ex)) if os.path.isfile(os.path.join(ex, x, 'about.toml'))] + [x for x in ('kindfold', 'forms') if os.path.isdir(os.path.join(folder, x))]:
        w = draw(os.path.join(folder, n), os.path.join(out, n), at and f'{at}/{n}', run=True)
        name, says = (w.root.name, w.root.data.get('promise', '')) if n != 'forms' else ('The vocabulary', 'all forms, drawn by the same program')
        k = sum(1 for _ in w.all()); st = str(w.root.data.get('status', ''))
        cards.append((n == 'forms', n == 'kindfold', k, CARD.format(q(n), e(name), e(says), f'{k} concepts' + (f' · {e(st)}' if st else ''))))
    cards = ''.join(c[3] for c in sorted(cards))          # the small one first, the vocabulary last

    def where(m):                                          # a link in the README, as it has to be on the website
        t, to = m[1], m[2]
        if re.match(r'https?://', to): return m[0]
        if to == 'LANGUAGE.md': return f'[{t}](language.html)'
        if os.path.isdir(os.path.join(folder, to)): return f'[{t}]({to}/index.html)'
        return f'[{t}]({at.replace("/tree/", "/blob/")}/{to})' if at else t
    B = text.md(re.sub(r'\[([^\]]+)\]\(([^)\s]+)\)', where, open(os.path.join(folder, 'README.md'), encoding='utf8').read()), folder)
    page = lambda t, body: f'<!doctype html><html lang="en"><meta charset="utf-8">{only()}<meta name="viewport" content="width=device-width,initial-scale=1"><title>{t}</title><style>{CSS}{MORE}</style>{body}</html>'
    piece = lambda t, x: f'<div class="piece"><h2>{e(t)}</h2>{x}</div>'
    with open(os.path.join(out, 'index.html'), 'w', encoding='utf8') as f:
        f.write(page(B[0][0], f'<h1>{e(B[0][0])}</h1><div class="piece">{B[0][1]}</div><h2>Look at it</h2><div class="cards">{cards}</div>' + ''.join(piece(t, x) for t, x in B[1:])))
    with open(os.path.join(out, 'language.html'), 'w', encoding='utf8') as f:
        L = text.md(open(os.path.join(folder, 'LANGUAGE.md'), encoding='utf8').read(), folder)
        f.write(page(L[0][0], '<p><a href="index.html">← back</a></p>' + ''.join(piece(t, x) for t, x in L)))
