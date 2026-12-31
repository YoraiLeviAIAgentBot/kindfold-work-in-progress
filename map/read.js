// From files to a tree: any repository. A folder is a node, a file a node, each class and function in a code file a node.
// Where Kindfold files lie, they are read by the same rules as in kindfold/read.py, with the forms of that folder.
import { toml, table, isTable } from './toml.js';
import { around, firstOf, headOf, imports, isMarkdown, language, mentions, names, pieces, readable, tested } from './code.js';
export { fromGitHub, fromPicker, fromInput, fromDrop, fromLive, address } from './files.js';
export { readable };

const BIG = 400000, AT_ONCE = 32, FILL = { files: 700, bytes: 8e6 }, FOUND = { imports: '#1f5fbf', mentions: '#7a5c00', names: '#55555f', tests: '#0b6b3a', extends: '#6b2fa0' };
const listed = v => Array.isArray(v) ? v : v === undefined || v === null || v === '' || isTable(v) && !Object.keys(v).length ? [] : [v];
const base = p => p.slice(p.lastIndexOf('/') + 1), dirOf = p => p.includes('/') ? p.slice(0, p.lastIndexOf('/')) : '', plain = n => n.replace(/[-_]/g, ' ');
const LAY = { down: 'down', right: 'right', bag: 'bag', list: 'down', flow: 'right', grid: 'bag' };                     // how the inside lies; the last three are the older words
const lf = s => s.replace(/\r\n?/g, '\n');
async function pool(L, n, f) { let i = 0; await Promise.all(Array.from({ length: Math.min(n, L.length) }, async () => { while (i < L.length) await f(L[i++]); })); }

// ---- the shape of a form, as in read.py ----
const TEXT = ['text', x => typeof x === 'string'], NUMBER = ['a number', x => typeof x === 'number'], YES = ['true or false', x => typeof x === 'boolean'], NAMES = ['a list of names', x => Array.isArray(x) && x.every(y => typeof y === 'string')], LIST = ['a list', Array.isArray];
const all = (s, w) => Object.fromEntries(w.split(' ').map(n => [n, s])), DRAW = { ...all(NUMBER, 'columns kid_width'), ...all(TEXT, 'as kids line colour') }, SHAPE = { ...all(TEXT, 'is name'), order: NUMBER, draw: DRAW }, FIELD = { ...all(TEXT, 'says show label unit'), one_of: LIST };
const FORM = { ...SHAPE, ...all(TEXT, 'like says asks face back silent starts'), ...all(YES, 'above missing brief'), ...all(NAMES, 'must drop holds to of look words shows faces lines'), fields: FIELD, found: { in: NAMES, of: NAMES, pattern: TEXT } };
function shaped(d, shape, p, wrong, at = '') {
  for (const [n, s] of Object.entries(shape)) {
    if (!(n in d)) continue;
    if (s === NAMES && typeof d[n] === 'string') d[n] = [d[n]];
    if (!Array.isArray(s)) {
      if (!isTable(d[n])) { wrong.push([p, `${at}${n} has to be a table`]); delete d[n]; }
      else if (s === FIELD) { for (const f of Object.keys(d[n])) if (!isTable(d[n][f])) { wrong.push([p, `${at}fields.${f} has to be a table`]); delete d[n][f]; } else shaped(d[n][f], FIELD, p, wrong, `fields.${f}.`); }
      else shaped(d[n], s, p, wrong, n + '.');
    } else if (!s[1](d[n])) { wrong.push([p, `${at}${n} has to be ${s[0]}`]); delete d[n]; }
  }
  return d;
}

/** the forms of one Kindfold folder over the ones packed along */
class Forms {
  constructor(sets) {
    this.all = table(); for (const s of [...sets].reverse()) Object.assign(this.all, s);
    const of = w => table(Object.fromEntries(Object.entries(this.all).filter(([, d]) => d.is === w)));
    this.kinds = of('kind'); for (const n in this.kinds) this.kinds[n] = this.like(n, []);
    this.links = of('link'); this.views = of('view');
  }
  like(n, seen) {
    const d = this.all[n], up = d.like; if (!up || seen.includes(up) || !(up in this.all)) return d;
    const a = this.like(up, [...seen, n]), o = Object.assign(table(), a, d), drop = d.drop || [];
    for (const t of ['fields', 'draw']) o[t] = Object.assign(table(), a[t], d[t]);
    o.must = [...new Set([...(a.must || []), ...(d.must || [])])].filter(m => !drop.includes(m)); return o;
  }
  isA(kind, others) { if (!others) return true; const seen = new Set(); while (kind && !seen.has(kind)) { if (others.includes(kind)) return true; seen.add(kind); kind = this.all[kind]?.like; } return false; }
}

class Node {
  constructor(world, path, name, kind, up) { this.world = world; this.i = world.nodes.length; world.nodes.push(this); this.path = path; this.name = name; this.kind = kind; this.up = up; this.colour = undefined; this.says = ''; this.data = table(); this.texts = []; this.size = 0; this.kids = []; this.links = []; this.file = null; this.concept = false; this.got = false; }
  load() { return this.loading ??= this.world.reader.load(this); }
}

export async function read(files, { say = () => { }, changed = () => { }, forms } = {}) { return new Reader(files, say, changed).run(forms); }

class Reader {
  constructor(files, say, changed) {
    this.files = files; this.say = say; this.changed = changed; this.texts = new Map(); this.at = new Map();                 // path → node, folders and files alike
    this.world = { name: files.name, at: files.at, files, nodes: [], wrong: [...files.wrong || []], forms: null, root: null };
    Object.defineProperty(this.world, 'reader', { value: this });
  }
  text(p) { if (!this.texts.has(p)) this.texts.set(p, this.files.text(p)); return this.texts.get(p); }
  async words(p) { try { return lf(await this.text(p)); } catch (e) { this.world.wrong.push([p, e.message]); return ''; } }
  async toml(p) { let t; try { t = await this.text(p); } catch (e) { this.world.wrong.push([p, e.message]); return null; } try { return toml(t); } catch (e) { this.world.wrong.push([p, 'cannot be read: ' + e.message]); return null; } }

  async run(forms) {
    const w = this.world, L = this.files.list; this.sizes = new Map(L.map(f => [f.path, f.size]));
    this.dirs = new Map([['', { files: [], dirs: new Set() }]]);
    const dir = d => { let x = this.dirs.get(d); if (!x) { this.dirs.set(d, x = { files: [], dirs: new Set() }); dir(dirOf(d)).dirs.add(d); } return x; };
    for (const f of L) dir(dirOf(f.path)).files.push(f.path);
    for (const p of this.files.left) dir(dirOf(p));

    // which folders speak Kindfold: the opened one, and every topmost folder with an about.toml; each with its own forms
    const about = d => this.sizes.has((d ? d + '/' : '') + 'about.toml'), tomls = [], tops = [];
    const mark = (d, scope) => { const x = this.dirs.get(d); if (!scope && about(d)) { scope = { at: d }; tops.push(scope); } x.scope = scope; for (const k of x.dirs) mark(k, scope && about(k) ? scope : null); if (scope) tomls.push(...x.files.filter(f => f.endsWith('.toml'))); };
    const top = { at: '' }; tops.push(top); mark('', top);
    const own = d => { const f = (d ? d + '/' : '') + 'forms'; return (this.dirs.get(f)?.files || []).filter(p => p.endsWith('.toml')); };
    const need = [...new Set([...tomls, ...tops.flatMap(s => own(s.at))])]; let n = 0;
    const T = new Map(); await pool(need, AT_ONCE, async p => { T.set(p, await this.toml(p)); if (++n % 25 === 0) this.say(`${n} of ${need.length} Kindfold files …`); });
    const packed = shape(forms || await fetch(new URL('forms.json', import.meta.url)).then(r => r.json()), w.wrong);
    for (const s of tops) s.forms = new Forms([Object.fromEntries(own(s.at).filter(p => T.get(p)).map(p => [base(p).slice(0, -5), shaped(T.get(p), FORM, p, w.wrong)])), packed]);
    this.T = T; this.tops = tops;
    w.root = this.folder('', null);
    for (const s of tops) { s.by = new Map(); }
    const F = table(), md = []; for (const s of [...tops].reverse()) for (const k of ['kinds', 'links', 'views']) F[k] = Object.assign(F[k] || table(), s.forms[k]); w.forms = F;

    // the texts a concept is made of come at once: sentences and functions are found in them
    for (const x of w.nodes) if (x.concept && x.dir !== undefined) md.push(...x.md);
    n = 0; await pool(md, AT_ONCE, async p => { await this.words(p); if (++n % 25 === 0) this.say(`${n} of ${md.length} texts …`); });
    for (const x of [...w.nodes]) if (x.concept && x.dir !== undefined) { for (const p of x.md) x.texts.push([base(p), await this.words(p)]); this.find(x); this.order(x); if (!x.says) x.says = firstOf(x.texts[0]?.[1] || ''); }
    for (const x of w.nodes) if (x.concept) { const s = x.scope, k = s.by.get(x.key); if (k) k.push(x); else s.by.set(x.key, [x]); }
    for (const x of w.nodes) if (x.concept) this.ends(x);
    // the opened folder says its sentence at once
    if (!w.root.says) { const r = w.root.readme; if (r) w.root.says = firstOf(await this.words(r)); }
    w.lost = w.nodes.flatMap(x => (x.lost || []).map(l => [x, l])); w.fill = () => this.fill();
    this.say(''); return w;
  }

  folder(d, up) {
    const x = this.dirs.get(d), s = x.scope, w = this.world, name = d ? base(d) : this.files.name, n = new Node(w, d, name, 'folder', up); this.at.set(d, n); n.dir = d;
    n.md = x.files.filter(f => f.endsWith('.md')).sort((a, b) => (base(b) === 'README.md') - (base(a) === 'README.md')); const readme = x.files.find(f => /^readme(\.|$)/i.test(base(f)));
    if (readme) n.readme = readme;
    if (!readme) { n.got = true; n.loading = Promise.resolve(n); }                          // nothing to fetch: its boxes are the whole of it
    const mine = new Map(), folders = [], rest = [];
    if (s) {
      const a = (d ? d + '/' : '') + 'about.toml', data = this.T.get(a);
      if (this.sizes.has(a) || d === '' && x.files.some(f => f.endsWith('.toml') && this.T.get(f) && 'is' in this.T.get(f))) this.concept(n, s, shaped(data || table(), SHAPE, a, w.wrong), name);
      if (this.sizes.has(a)) { n.file = a; n.got = false; n.loading = null; }
    }
    const names = [...[...x.dirs].map(p => [p, true]), ...x.files.map(p => [p, false])].sort((a, b) => a[0] < b[0] ? -1 : 1);
    for (const [p, isDir] of names) {
      if (isDir) { const k = this.folder(p, n); (this.dirs.get(p).scope === s && s ? n.kids : folders).push(k); continue; }
      if (n.concept && p.endsWith('.toml') && p !== n.file) {
        const k = this.T.get(p);
        if (k && 'is' in shaped(k, SHAPE, p, w.wrong)) { const key = base(p).slice(0, -5), c = new Node(w, p, key, '', n); c.file = p; c.size = this.sizes.get(p); this.concept(c, s, k, key); this.at.set(p, c); n.kids.push(c); mine.set(key, c); continue; }
      }
      if (p !== n.file) rest.push(p);
    }
    for (const p of this.files.left) if (dirOf(p) === d) { const k = new Node(w, p, base(p), 'folder', n); k.says = 'Made by programs: not opened here.'; k.closed = k.got = true; k.loading = Promise.resolve(k); folders.push(k); this.at.set(p, k); }
    const F = [];
    for (const p of rest) {
      const f = base(p), body = !f.startsWith('.') && !/\.(md|toml|svg)$/.test(f) && mine.get(f.split('.')[0]), up = body || n, k = new Node(w, p, f, 'file', up);
      k.file = p; k.size = this.sizes.get(p); this.at.set(p, k); if (body) body.kids.push(k); else F.push(k);
    }
    n.after = [...folders, ...F]; if (!n.concept) { n.kids = [...n.kids, ...n.after]; }
    n.size = n.kids.concat(n.concept ? n.after : []).reduce((a, k) => a + k.size, n.file ? this.sizes.get(n.file) : 0); return n;
  }

  concept(n, scope, data, key) {
    n.concept = true; n.scope = scope; n.key = key; n.data = data; n.kind = data.is ?? 'thing'; n.name = data.name ?? plain(key);
    const k = scope.forms.kinds[n.kind]; n.colour = k?.draw?.colour; n.lay = LAY[data.draw?.kids ?? k?.draw?.kids]; n.says = typeof data.promise === 'string' ? data.promise : typeof data.says === 'string' ? data.says : '';
  }
  find(c) {
    for (const [n, k] of Object.entries(c.scope.forms.kinds)) {
      const w = k.found; if (!w || !c.scope.forms.isA(c.kind, w.of)) continue;
      let rx; try { rx = new RegExp((w.pattern || '').replace(/\(\?P</g, '(?<').replace(/\(\?P=(\w+)\)/g, '\\k<$1>'), 'gm'); } catch { this.world.wrong.push([`forms/${n}.toml`, 'its pattern can’t be read here']); continue; }
      if (!/\(\?<name>/.test(rx.source)) continue;
      for (const [f, t] of c.texts) {
        if (w.in && !w.in.includes(f)) continue; const M = [...t.matchAll(rx)];
        M.forEach((m, i) => {
          const g = table(); for (const [a, b] of Object.entries(m.groups || {})) if (b) g[a] = b.trim(); if (!('name' in g)) return;
          const body = t.slice(m.index + m[0].length, M[i + 1]?.index), x = new Node(this.world, `${c.path}/${f}#${g.name}`, g.name, n, c);
          this.concept(x, c.scope, Object.assign(table({ is: n }), g, { _body: body, order: 500 }), g.name); x.name = g.name; x.found = true; x.file = c.md.find(p => base(p) === f); x.size = m[0].length + body.length; x.texts = [[f, m[0] + body]]; x.got = true; x.loading = Promise.resolve(x); c.kids.push(x);
        });
      }
    }
  }
  order(n) {
    const o = k => k.data.order ?? 999, l = k => k.found ? '' : k.name.toLowerCase();
    n.kids.sort((a, b) => o(a) - o(b) || (l(a) < l(b) ? -1 : l(a) > l(b) ? 1 : 0)); n.kids.push(...n.after);
  }

  // ---- links ----
  above(c) { const L = []; for (let u = c.up; u; u = u.up) L.push(u); return L; }
  whom(name, c) {
    const up = name.split('/'), key = up.pop(), L = (c.scope.by.get(key) || []).filter(k => { if (k === c) return false; for (const n of [...up].reverse()) { k = k.up; if (!k?.concept || k.key !== n) return false; } return true; });
    if (L.length < 2) return L[0] || null;
    const A = [c, ...this.above(c)], far = k => { const U = this.above(k), i = A.findIndex(a => a === k || U.includes(a)); return i < 0 ? 999 : i; }, S = L.map(k => [far(k), k]).sort((a, b) => a[0] - b[0]);
    return S[0][0] < S[1][0] ? S[0][1] : null;
  }
  ends(c) {
    const links = c.scope.forms.links, out = (n, name, says) => { const l = links[n], to = this.whom(name, c); if (to) c.links.push({ name: n, to, says, colour: l.draw?.colour || '#16161a', dashed: l.draw?.line === 'dashed', written: name }); else (c.lost ??= []).push({ name: n, as: name }); };
    for (const n in links) for (const x of listed(c.data[n])) {
      const d = isTable(x) ? x : table({ to: x }), to = String(d.to ?? ''); out(n, to, Object.entries(d).filter(([k]) => k !== 'to').map(([k, v]) => `${plain(k)}: ${listed(v).map(y => isTable(y) ? JSON.stringify(y) : y).join(', ')}`).join('; '));
      for (const m in d) if (m in links && m !== 'to') for (const y of listed(d[m])) out(m, String(y), 'with: ' + to);
    }
  }
  link(from, name, p) { const to = this.at.get(p), f = to?.file && to.kind === 'folder' ? to : to; if (f && f !== from && !from.links.some(l => l.to === f && l.name === name)) from.links.push({ name, to: f, says: '', colour: FOUND[name], dashed: true, found: true }); }
  ending(x) {
    if (!this.names) { this.names = new Map(); for (const p of this.sizes.keys()) { const b = base(p); if (!this.names.has(b)) this.names.set(b, []); this.names.get(b).push(p); } }
    return (this.names.get(base(x)) || []).filter(p => p === x || p.endsWith('/' + x));
  }

  // ---- what comes later ----
  async load(n) {
    if (n.dir !== undefined) {
      const p = n.readme; if (n.concept || !p) { if (n.file) n.texts.push([base(n.file), await this.words(n.file)]); n.got = true; for (const q of n.concept ? n.md : []) this.told(n, q, await this.words(q)); return n; }
      const t = await this.words(p); n.texts = [[base(p), t]]; n.says ||= firstOf(t); this.told(n, p, t); n.got = true; return n;
    }
    const p = n.file;
    if (!readable(p)) { n.says ||= 'A file that is no text.'; n.got = true; return n; }
    if (n.size > BIG && !n.asked) { n.says ||= 'A big file: open it to read it.'; n.loading = null; n.asked = true; return n; }
    let t; try { t = lf(await this.text(p)); } catch (e) { n.says ||= e.message === 'is not UTF-8 text' ? 'A file that is no text.' : ''; n.got = true; if (!n.says) { n.loading = null; n.got = false; throw e; } return n; }
    n.texts = [[base(p), t]]; if (n.concept) { n.got = true; return n; }
    if (isMarkdown(p)) { n.says ||= firstOf(t); this.told(n, p, t); }
    else {
      const lang = language(p), L = t.split('\n'); n.says ||= lang || /\.(ya?ml|toml|cfg|ini|conf|css|sql|proto|tf|nix|make|mk)$|(^|\/)(Makefile|Dockerfile|Containerfile)$/i.test(p) ? headOf(L, lang) : '';
      if (lang) {
        const twice = new Map(), add = (x, up, at) => { const id = at + x.name, c = (twice.get(id) || 0) + 1; twice.set(id, c); const k = new Node(this.world, `${p}#${id}${c > 1 ? '~' + c : ''}`, x.name, x.kind, up); k.file = p; k.says = x.says; k.bases = x.bases; k.from = x.from + 1; k.to = x.to + 1; const b = L.slice(x.from, x.to + 1).join('\n'); k.size = b.length; k.texts = [[`${base(p)}, line ${k.from}`, b]]; k.got = true; k.loading = Promise.resolve(k); up.kids.push(k); for (const y of around(x.kids, L, x.from, x.to)) add(y, k, id + '.'); };
        for (const x of around(pieces(t, p), L, 0, L.length - 1)) add(x, n, '');
        n.uses = imports(t, p, q => this.sizes.has(q), x => this.ending(x)); for (const q of n.uses) this.link(n, 'imports', q);
      }
    }
    if (!isMarkdown(p)) for (const q of names(t, p, q => this.at.has(q))) if (!n.links.some(l => l.to === this.at.get(q))) this.link(n, 'names', q);
    n.got = true; if (this.filled) this.bases([n]); return n;
  }
  /** what can be said only when the files around are read, too. extends: a class and the one it is made from, only where that one can be seen from there: in the
      same file, or at the top of a file this one imports, or one step further for a package that passes it on. tests: see tested() */
  bases(L) {
    const within = function* (n) { for (const k of n.kids) { yield k; yield* within(k); } }, top = (p, b) => this.at.get(p)?.kids.find(k => k.kind === 'class' && !k.concept && k.name === b), only = P => [...new Set(P.filter(Boolean))];
    for (const n of L) if (n.kind === 'file' && n.uses) {
      const one = n.uses, two = only(one.flatMap(p => this.at.get(p)?.uses || [])), about = tested(n.file, x => this.ending(x), new Set(one)); if (about) this.link(n, 'tests', about);
      for (const k of within(n)) for (const w of k.bases || []) {
        const b = w.split(/\.|::/).pop(), near = () => { for (let u = k.up; u; u = u.up) { const x = u.kids.find(x => x !== k && x.kind === 'class' && x.name === b); if (x) return [x]; if (u === n) return []; } return []; };
        const F = [w === b ? near() : [], only(one.map(p => top(p, b))), only(two.map(p => top(p, b)))].find(x => x.length);
        if (F?.length === 1 && F[0] !== k && !k.links.some(l => l.to === F[0])) k.links.push({ name: 'extends', to: F[0], says: '', colour: FOUND.extends, dashed: true, found: true });
      }
    }
  }
  told(n, p, t) { for (const q of mentions(t, p, q => this.at.has(q))) this.link(n, 'mentions', q); }

  /** fetches what is not here yet, the texts first that say what a folder is; a big repository stays partly unread until one comes near */
  async fill() {
    const w = this.world, deep = n => n.path.split('/').length, F = w.nodes.filter(n => !n.got && n.dir !== undefined).sort((a, b) => deep(a) - deep(b)), C = w.nodes.filter(n => !n.got && n.dir === undefined && readable(n.file) && n.size <= BIG).sort((a, b) => (!!language(b.file)) - (!!language(a.file)) || deep(a) - deep(b));
    let bytes = 0, left = 0; const L = [...F.slice(0, FILL.files)]; for (const n of C) if (L.length < FILL.files && bytes + n.size < FILL.bytes) { L.push(n); bytes += n.size; } else left++;
    let n = 0; await pool(L, AT_ONCE, async x => { try { await x.load(); this.changed(x); } catch (e) { w.wrong.push([x.path, e.message]); } if (++n % 25 === 0) this.say(`${n} of ${L.length} files read …`); });
    this.filled = true; this.bases(w.nodes); this.changed(null);
    this.say(left ? `${left} files are read when you come near them` : ''); return { read: L.length, left };
  }
}
function shape(texts, wrong) { return Object.fromEntries(Object.entries(texts).map(([n, t]) => [n, shaped(toml(t), FORM, `forms/${n}.toml`, wrong)])); }
