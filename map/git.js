// A folder with a .git in it, read in the page itself: the last commit, and what lies differently in the folder. Nothing is run and nothing is written.
//   Dir = { entries() → Promise<Map(name → {dir: Dir} or {file() → Promise<File>})> }, from a chosen folder; see files.js
import { exact, tidy, CLOSED } from './files.js';

const hex = b => { let s = ''; for (const x of b) s += (x < 16 ? '0' : '') + x.toString(16); return s; }, raw = new TextDecoder('utf-8', { ignoreBOM: true }), bytes = async f => new Uint8Array(await f.arrayBuffer());
const nul = (b, i) => { const e = b.indexOf(0, i); if (e < 0) throw new Error('git’s files are damaged'); return e; };
const MOST = 1e8, DEEP = 200, NAMES = 4e5;                  // more than that is no folder to look at: a few bytes can unpack to more than the memory, and a damaged tree can contain itself
async function inflate(b) {
  const L = []; let n = 0; const r = new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate')).getReader();
  for (;;) { const { done, value } = await r.read(); if (done) break; n += value.length; if (n > MOST) { r.cancel().catch(() => { }); throw new Error('is too big to be shown'); } L.push(value); }
  if (L.length === 1) return L[0]; const o = new Uint8Array(n); n = 0; for (const x of L) { o.set(x, n); n += x.length; } return o;
}
async function pool(L, n, f) { let i = 0; await Promise.all(Array.from({ length: Math.min(n, L.length) }, async () => { while (i < L.length) await f(L[i++]); })); }

/** lets the page breathe when we have held it for a while; not setTimeout, which waits a second in a page that isn't seen */
let since = 0; const breath = () => performance.now() - since < 12 ? null : new Promise(f => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); since = performance.now(); f(); }; c.port2.postMessage(0); });

/** what lies in .git/objects: get(id) → {kind, data} */
class Store {
  constructor(dir, H) { this.dir = dir; this.H = H; this.near = new Map(); this.run = new Map(); this.weight = 0; }
  async sub(...way) { let d = this.dir; for (const w of way) { d = (await d.entries()).get(w)?.dir; if (!d) return null; } return d; }
  packs(again) { if (again || !this.known) this.known = this.look(); return this.known; }
  async look() {
    const d = await this.sub('pack'), L = [], E = d ? await d.entries() : new Map();
    for (const [n, x] of E) if (n.endsWith('.idx') && E.has(n.slice(0, -4) + '.pack')) L.push(this.old?.get(n) || await this.idx(await bytes(await x.file()), await E.get(n.slice(0, -4) + '.pack').file(), n));
    this.old = new Map(L.map(p => [p.name, p])); return L;
  }
  idx(b, pack, name) {
    const v = new DataView(b.buffer, b.byteOffset, b.length), H = this.H; if (v.getUint32(0) !== 0xff744f63 || v.getUint32(4) !== 2) throw new Error('a pack of an old kind');
    const n = v.getUint32(8 + 255 * 4), ids = 1032, small = ids + n * H + n * 4, big = small + n * 4, at = i => { const o = v.getUint32(small + i * 4); return o < 0x80000000 ? o : Number(v.getBigUint64(big + (o - 0x80000000) * 8)); };
    const ends = Float64Array.from({ length: n + 1 }, (_, i) => i < n ? at(i) : pack.size - H).sort();
    const find = id => {
      const f = parseInt(id.slice(0, 2), 16); let a = f ? v.getUint32(8 + (f - 1) * 4) : 0, z = v.getUint32(8 + f * 4);
      while (a < z) { const m = (a + z) >> 1, x = hex(b.subarray(ids + m * H, ids + m * H + H)); if (x === id) return at(m); if (x < id) a = m + 1; else z = m; } return -1;
    };
    const end = o => { let a = 0, z = n; while (a < z) { const m = (a + z) >> 1; if (ends[m] <= o) a = m + 1; else z = m; } return ends[a]; };
    return { name, pack, find, end };
  }
  async get(id, deep = 0) {
    for (const again of [false, true]) {                      // git may have packed anew since the last look
      for (const p of await this.packs(again)) { const o = p.find(id); if (o >= 0) return this.packed(p, o, deep, !deep); }
      const f = (await (await this.sub(id.slice(0, 2)))?.entries())?.get(id.slice(2));
      if (f) { const b = await inflate(await bytes(await f.file())), e = nul(b, 0); return { kind: raw.decode(b.subarray(0, e)).split(' ')[0], data: b.subarray(e + 1) }; }
    }
    throw new Error('is not in this copy of the repository');
  }
  /** many wait for the same base: it is unpacked once. Not below a base named by its id (alone = false): only those can go in a circle, and there two would wait for each other */
  async packed(p, o, deep, alone) {
    const key = p.name + o; if (this.near.has(key)) return this.near.get(key); if (!alone) return this.unpack(p, o, deep, key, false);
    if (!this.run.has(key)) this.run.set(key, this.unpack(p, o, deep, key, true).finally(() => this.run.delete(key))); return this.run.get(key);
  }
  async unpack(p, o, deep, key, alone) {
    if (deep > 5000) throw new Error('git’s files are damaged');
    const b = await bytes(p.pack.slice(o, p.end(o))); let i = 0, c = b[i++]; const kind = (c >> 4) & 7; while (c & 128) c = b[i++];
    let out;
    if (kind === 6 || kind === 7) {
      let base;
      if (kind === 6) { c = b[i++]; let d = c & 127; while (c & 128) { c = b[i++]; d = (d + 1) * 128 + (c & 127); } if (d <= 0 || d > o) throw new Error('git’s files are damaged'); base = await this.packed(p, o - d, deep + 1, alone); }
      else { const id = hex(b.subarray(i, i + this.H)), q = p.find(id); i += this.H; base = q >= 0 ? await this.packed(p, q, deep + 1, false) : await this.get(id, deep + 1); }
      out = { kind: base.kind, data: patched(base.data, await inflate(b.subarray(i))) };
    } else out = { kind: { 1: 'commit', 2: 'tree', 3: 'blob', 4: 'tag' }[kind], data: await inflate(b.subarray(i)) };
    if (out.data.length < 1e6 && !this.near.has(key)) { this.near.set(key, out); this.weight += out.data.length; while (this.weight > 3e7) { const [k, x] = this.near.entries().next().value; this.near.delete(k); this.weight -= x.data.length; } }
    return out;
  }
}
function patched(base, d) {                                 // git keeps many things as "the same as that one, but"
  let i = 0; const size = () => { let n = 0, m = 1, c; do { c = d[i++]; n += (c & 127) * m; m *= 128; } while (c & 128); return n; };
  const bad = () => { throw new Error('git’s files are damaged'); }; if (size() !== base.length) bad(); const n = size(); if (n > MOST) throw new Error('is too big to be shown'); const o = new Uint8Array(n); let at = 0;
  while (i < d.length) {
    const c = d[i++];
    if (c & 128) { let from = 0, len = 0; for (let k = 0; k < 4; k++) if (c & (1 << k)) from += d[i++] * 256 ** k; for (let k = 0; k < 3; k++) if (c & (16 << k)) len += d[i++] * 256 ** k; len ||= 65536; if (from + len > base.length || at + len > n) bad(); o.set(base.subarray(from, from + len), at); at += len; }
    else { if (!c || i + c > d.length || at + c > n) bad(); o.set(d.subarray(i, i + c), at); i += c; at += c; }
  }
  if (at !== n) bad(); return o;
}

/** .git/index: path → {id, size, time in ms, whole: is it exact?, away: left out of the folder on purpose} */
function index(b, H) {
  const v = new DataView(b.buffer, b.byteOffset, b.length), o = new Map(), ver = v.getUint32(4), n = v.getUint32(8); if (raw.decode(b.subarray(0, 4)) !== 'DIRC' || ver < 2 || ver > 4) return o;
  let i = 12, last = new Uint8Array(0);
  for (let k = 0; k < n; k++) {
    const at = i, sec = v.getUint32(i + 8), nano = v.getUint32(i + 12), mode = v.getUint32(i + 24), size = v.getUint32(i + 36), id = hex(b.subarray(i + 40, i + 40 + H)); i += 40 + H; const flags = v.getUint16(i); i += 2; let more = 0; if (flags & 0x4000) { more = v.getUint16(i); i += 2; }
    let p;
    if (ver === 4) { let c = b[i++], cut = c & 127; while (c & 128) { c = b[i++]; cut = (cut + 1) * 128 + (c & 127); } const e = nul(b, i), a = last.subarray(0, last.length - cut); p = new Uint8Array(a.length + e - i); p.set(a); p.set(b.subarray(i, e), a.length); last = p; i = e + 1; }
    else { const e = nul(b, i); p = b.subarray(i, e); i = at + ((e - at + 8) & ~7); }
    if (!((flags >> 12) & 3)) o.set(raw.decode(p), { id, size, time: sec * 1000 + Math.floor(nano / 1e6), whole: nano !== 0, away: !!(more & 0x4000) || mode === 0o40000 });
  }
  return o;
}

// ---- .gitignore ----
/** one line → a rule, or null. Read sign by sign, without a regular expression, and with STARS at most: a strange line can't freeze the page */
const STARS = 20;
function rule(l) {
  l = l.replace(/\r$/, ''); while (l.endsWith(' ') && !l.endsWith('\\ ')) l = l.slice(0, -1); if (!l || l[0] === '#') return null;
  const no = l[0] === '!'; if (no) l = l.slice(1); const dir = l.endsWith('/'); if (dir) l = l.slice(0, -1); const whole = l.includes('/'); if (l[0] === '/') l = l.slice(1); if (!l) return null;
  const T = []; let i = 0, stars = 0;
  while (i < l.length) {
    const c = l[i]; if (c === '*' && ++stars > STARS) return 'odd';
    let e = i; while (l[e] === '*') e++; const own = e - i > 1 && (i === 0 || l[i - 1] === '/');                      // two stars or more, alone between the /
    if (own && l[e] === '/') { T.push('dirs'); i = e + 1; } else if (own && e === l.length) { T.push('rest'); i = e; }
    else if (c === '*') { if (T[T.length - 1] !== 'some') T.push('some'); i++; } else if (c === '?') { T.push('one'); i++; }
    else if (c === '[') {
      let j = i + 1; const not = l[j] === '!' || l[j] === '^'; if (not) j++; const S = [], start = j;
      while (j < l.length && (l[j] !== ']' || j === start)) { if (l.startsWith('[:', j)) { const e = l.indexOf(':]', j); if (e > 0) { S.push(l.slice(j + 2, e)); j = e + 2; continue; } } if (l[j] === '\\') j++; const a = l[j]; if (l[j + 1] === '-' && j + 2 < l.length && l[j + 2] !== ']') { S.push([a, l[j + 2]]); j += 3; } else { S.push([a, a]); j++; } }
      if (j >= l.length) return null; T.push({ S, not }); i = j + 1;
    } else { if (c === '\\') { i++; if (i >= l.length) return null; } T.push({ c: l[i] }); i++; }
  }
  return { no, dir, whole, T, plain: T.every(t => t.c) ? T.map(t => t.c).join('') : null, tail: T[0] === 'some' && T.slice(1).every(t => t.c) ? T.slice(1).map(t => t.c).join('') : null };
}
const KIND = { alpha: /[a-z]/i, digit: /\d/, alnum: /[a-z\d]/i, upper: /[A-Z]/, lower: /[a-z]/, space: /\s/, punct: /[!-/:-@[-`{-~]/, xdigit: /[\da-f]/i };
const inSet = (t, c) => c !== '/' && t.not !== t.S.some(s => typeof s === 'string' ? KIND[s]?.test(c) : c >= s[0] && c <= s[1]);
function fits(r, s) {
  if (r.plain !== null) return r.plain === s; if (r.tail !== null) return s.endsWith(r.tail) && !s.slice(0, s.length - r.tail.length).includes('/');
  const T = r.T, open = S => { for (const k of S) if (T[k] === 'some' || T[k] === 'dirs') S.add(k + 1); return S; }; let now = open(new Set([0]));       // every place in the rule where one can be; k + .5: inside a folder of **/
  for (const c of s) {
    const nx = new Set();
    for (const k of now) {
      const t = T[k]; if (k % 1) { nx.add(c === '/' ? k - .5 : k); continue; } if (t === undefined) continue;
      if (t === 'rest') { nx.add(k); nx.add(k + 1); } else if (t === 'dirs') { if (c !== '/') nx.add(k + .5); } else if (t === 'some') { if (c !== '/') nx.add(k); } else if (t === 'one' ? c !== '/' : t.c ? t.c === c : inSet(t, c)) nx.add(k + 1);
    }
    now = open(nx); if (!now.size) return false;
  }
  return now.has(T.length);
}
/** books: [{at, rules}], the nearest first */
function ignored(books, path, isDir) {
  const b = path.slice(path.lastIndexOf('/') + 1);
  for (const { at, rules } of books) for (let i = rules.length - 1; i >= 0; i--) { const r = rules[i]; if ((!r.dir || isDir) && fits(r, r.whole ? path.slice(at.length) : b)) return !r.no; }
  return false;
}
// a list of ignored files outside the folder can't be seen from here, and there people name these; a proposal must not carry them on
const SECRET = /^\.env(?!.*\.(example|sample|template|dist)$)(\..*)?$/i;
const rules = (t, odd) => t.replace(/^\ufeff/, '').split('\n').map(rule).filter(r => { if (r === 'odd') odd(); return r && r !== 'odd'; });

// ---- the folder ----
/** null when there is no .git that can be read here; then the folder is shown as it lies */
export async function fromGit(dir, { name, say = () => { }, observe } = {}) {
  const G = (await dir.entries()).get('.git')?.dir; if (!G || typeof DecompressionStream === 'undefined' || !globalThis.crypto?.subtle) return null;
  const file = async (...way) => { let d = G; const f = way.pop(); for (const w of way) { d = (await d.entries()).get(w)?.dir; if (!d) return null; } const x = (await d.entries()).get(f); return x?.file ? x.file() : null; }, words = async (...way) => { const f = await file(...way); return f ? raw.decode(await bytes(f)) : ''; };
  const set = await words('config'), H = /^\s*objectformat\s*=\s*sha256/im.test(set) ? 32 : 20, objects = (await G.entries()).get('objects')?.dir; if (!objects || /^\s*refstorage\s*=\s*reftable/im.test(set)) return null;
  const store = new Store(objects, H), trees = new Map(), sums = new Map(), files = new Map();
  const sum = async b => { const h = new TextEncoder().encode(`blob ${b.length}\0`), x = new Uint8Array(h.length + b.length); x.set(h); x.set(b, h.length); return hex(new Uint8Array(await crypto.subtle.digest(H === 20 ? 'SHA-1' : 'SHA-256', x))); };
  const noCR = b => { if (!b.includes(13)) return b; const o = new Uint8Array(b.length); let n = 0; for (let i = 0; i < b.length; i++) if (b[i] !== 13 || b[i + 1] !== 10) o[n++] = b[i]; return o.subarray(0, n); };

  async function head() {
    let r = (await words('HEAD')).trim();
    for (let n = 0; n < 6 && r.startsWith('ref: '); n++) { const ref = r.slice(5).trim(), way = ref.split('/'); if (way.some(w => !w || w === '..')) return ''; r = (await words(...way)).trim() || (await words('packed-refs')).split('\n').find(l => l.endsWith(' ' + ref))?.split(' ')[0] || ''; }
    return new RegExp(`^[0-9a-f]{${H * 2}}$`).test(r) ? r : '';
  }
  async function tree(commit) {                             // path → {id, mode}
    if (trees.has(commit)) return trees.get(commit); const o = new Map(); if (!commit) return o;
    const top = /^tree ([0-9a-f]+)/.exec(raw.decode((await store.get(commit)).data)); let L = [[top[1], '']], deep = 0, many = 0; const got = new Map(), read = id => { if (!got.has(id)) got.set(id, store.get(id)); return got.get(id); };
    while (L.length) { if (++deep > DEEP) throw new Error('its folders lie too deep in each other'); const nx = []; await pool(L, 16, async ([id, at]) => { const b = (await read(id)).data; for (let i = 0; i < b.length;) { const s = b.indexOf(32, i), e = nul(b, s), mode = raw.decode(b.subarray(i, s)), n = raw.decode(b.subarray(s + 1, e)), p = at + n, x = hex(b.subarray(e + 1, e + 1 + H)); i = e + 1 + H; if (!n || n === '.' || n === '..' || n.includes('/') || n.toLowerCase() === '.git') throw new Error('git’s files are damaged'); if (++many > NAMES) throw new Error('it has too many files'); if (mode === '40000') nx.push([x, p + '/']); else o.set(p, { id: x, mode }); } }); L = nx; }
    trees.set(commit, o); if (trees.size > 3) trees.delete(trees.keys().next().value); return o;
  }

  async function scan() {
    const commit = await head(), was = await tree(commit), ix = await file('index'), I = ix ? index(await bytes(ix), H) : new Map(), here = new Map(), left = new Set(), wrong = [], inside = new Set(), other = new Set(), same = new Set(), ODD = /filter|ident|working-tree-encoding/; let cut = false, odd = ODD.test(await words('info', 'attributes'));
    for (const [p, x] of was) { for (let i = p.lastIndexOf('/'); i > 0; i = p.lastIndexOf('/', i - 1)) { const d = p.slice(0, i); if (inside.has(d)) break; inside.add(d); } if (x.mode === '160000' || x.mode === '120000') { other.add(p); wrong.push([p, x.mode === '160000' ? 'is another repository inside this one; it is not opened' : 'is a symbolic link; links are not followed']); } }
    const book = (at, t, file = at + '.gitignore') => ({ at, rules: rules(t, () => { if (wrong.at(-1)?.[0] !== file) wrong.push([file, `has a line with more than ${STARS} stars; that line is not followed`]); }) });
    const walk = async (d, at, books, out) => {
      const E = await d.entries(), g = E.get('.gitignore'); if (g?.file) try { books = [book(at, raw.decode(await bytes(await g.file()))), ...books]; } catch { }
      if (at && E.has('.git')) { other.add(at.slice(0, -1)); wrong.push([at.slice(0, -1), 'is another repository inside this one; it is not opened']); return; }
      const A = E.get('.gitattributes'); if (A?.file && !odd) try { odd = ODD.test(raw.decode(await bytes(await A.file()))); } catch { }
      const subs = [];
      for (const [n, x] of E) {
        const p = at + n; if (other.has(p) || n === '.git') continue; const w = breath(); if (w) await w;
        if (x.dir) { const no = out || ignored(books, p, true); if (CLOSED.has(n)) { if (inside.has(p) || !no) left.add(p); } else if (!no || inside.has(p)) subs.push([x.dir, p + '/', no]); }
        else if (was.has(p) || !(out || ignored(books, p, false))) {
          if (!was.has(p) && SECRET.test(n)) { wrong.push([p, 'is new and by its name holds passwords, so it is not opened']); continue; }
          if (here.size < 60000) here.set(p, x); else cut = true; }
      }
      await pool(subs, 8, ([d, p, no]) => walk(d, p, books, no));
    };
    await walk(dir, '', [book('', await words('info', 'exclude'), '.git/info/exclude')], false);
    const now = new Map(); let n = 0; await pool([...here], 32, async ([p, x]) => { try { const f = await x.file(); now.set(p, f); if (++n % 2000 === 0) say(`${n} files …`); } catch { } });
    // the same bytes as in the commit? git's own index says it for nearly all of them by size and time; the others are read
    const id = async (p, f) => { const k = `${p}\n${f.size}\n${f.lastModified}`; if (!sums.has(k)) sums.set(k, bytes(f).then(async b => { const c = noCR(b); return [await sum(b), c === b || c.length === b.length ? '' : await sum(c)]; })); return sums.get(k); };
    const changed = [], isNew = []; if (sums.size > 20000) sums.clear();
    await pool([...now], 16, async ([p, f]) => {
      const w = was.get(p), i = I.get(p); if (!w) { isNew.push([p, f]); return; }
      if (i && i.id === w.id && i.size === f.size && (i.whole ? Math.abs(i.time - f.lastModified) <= 1 : Math.floor(i.time / 1000) === Math.floor(f.lastModified / 1000)) && i.time < ix.lastModified - 5) { same.add(p); return; }
      try { if ((await id(p, f)).includes(w.id)) same.add(p); else changed.push({ path: p, how: 'edit', size: f.size, seen: f.lastModified }); } catch { wrong.push([p, 'could not be read']); }
    });
    const shut = p => p.split('/').some(x => CLOSED.has(x)), list = [], gone = new Map();
    for (const [p, w] of was) { if (other.has(p) || shut(p)) continue; const i = I.get(p); list.push({ path: p, size: i?.id === w.id && i.size || now.get(p)?.size || 0, mode: w.mode }); if (!now.has(p) && !i?.away && ![...parents(p)].some(d => I.get(d + '/')?.away)) { if (!gone.has(w.id)) gone.set(w.id, []); gone.get(w.id).push(p); } }
    for (const [p, f] of isNew.sort((a, b) => a[0] < b[0] ? -1 : 1)) {
      const G = gone.size && f.size && f.size < 8e6 ? gone.get(await id(p, f).then(x => x[0], () => '')) : null, b = p.slice(p.lastIndexOf('/') + 1), g = G?.length ? G.splice(Math.max(0, G.findIndex(x => x.slice(x.lastIndexOf('/') + 1) === b)), 1)[0] : null;
      changed.push(g ? { path: g, how: 'move', to: p, size: f.size, seen: f.lastModified } : { path: p, how: 'add', size: f.size, seen: f.lastModified });
    }
    for (const G of gone.values()) for (const p of G) changed.push({ path: p, how: 'remove' });
    wrong.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);                      // folders are read side by side: else the same folder could look changed
    if (cut) wrong.push(['', 'only a part of the folder is shown: it has too many files']);
    return { commit, was, list: tidy(list), changed: tidy(changed), left: [...left], wrong, cut, here, now, same: odd ? new Set() : same, key: JSON.stringify([commit, tidy(changed), wrong]) };
  }
  // an unchanged file is quicker to read than to unpack; not where git rewrites files on their way into the folder, and not after it changed (then the browser refuses this File)
  const kept = async (s, path) => { if (!s.same.has(path)) return null; try { const b = await bytes(s.now.get(path)); return b.length && b.includes(13) ? null : b; } catch { return null; } };
  function* parents(p) { for (let i = p.lastIndexOf('/'); i > 0; i = p.lastIndexOf('/', i - 1)) yield p.slice(0, i); }

  const as = s => { const text = path => { const w = s.was.get(path); if (!w) return Promise.reject(new Error('is not there')); if (!files.has(w.id)) { const t = kept(s, path).then(b => b || store.get(w.id).then(o => o.data)).then(exact); files.set(w.id, t); t.catch(() => files.delete(w.id)); } return files.get(w.id); }; return ({
    name, at: 'folder:' + name, start: '', list: s.list, left: s.left, wrong: s.wrong, cut: s.cut, live: true, commit: s.commit, changed: s.changed,
    text,
    async now(path) {
      let b; try { const f = await s.here.get(path).file(); if (f.size > 8e6) throw new Error('is too big to be shown'); b = await bytes(f); } catch (x) { throw x.message === 'is too big to be shown' ? x : Object.assign(new Error('has changed meanwhile'), { old: true }); }
      const t = exact(b); if (!t.includes('\r\n') || !s.was.has(path)) return t;
      return (await text(path).catch(() => '\r\n')).includes('\r\n') ? t : t.replace(/\r\n/g, '\n');             // git kept it without: then these line endings are of this computer, not a change
    },
    ...(observe && {
      /** the browser tells when something changes (Chrome since 133); where it can't, we look again every few seconds while the page is seen */
      watch(fn) {
        let end = false, busy = false, again = false, timer = 0, stop = null, seen = s, took = 0;
        const look = async () => {
          if (end) return; if (busy) { again = true; return; } busy = true; const t = Date.now();
          try { const x = await scan(); if (!end && x.key !== seen.key) { seen = x; const used = new Set([...x.was.values()].map(w => w.id)); for (const k of files.keys()) if (!used.has(k)) files.delete(k); await fn(as(x)); } } catch (x) { if (!end && !['NotFoundError', 'NotReadableError', 'InvalidStateError'].includes(x.name)) say(x.message, true); }
          busy = false; took = Date.now() - t; if (again) { again = false; soon(); } else if (!stop) timer = setTimeout(tick, Math.max(2500, took * 5));
        };
        const soon = () => { clearTimeout(timer); timer = setTimeout(look, 250); }, tick = () => { if (globalThis.document?.hidden) timer = setTimeout(tick, 1000); else look(); };
        observe(soon).then(f => { if (end) f?.(); else { stop = f; if (!f) tick(); } }, tick);
        return () => { end = true; clearTimeout(timer); stop?.(); };
      }
    })
  }); };
  say('reading what git knows about this folder …'); const s = await scan(); say(''); return as(s);
}
