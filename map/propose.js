// Changes that are proposed, not made. Nothing here writes into the opened folder or sends anything anywhere:
// a proposal leaves only as a patch, a link or a GitHub form that the person hands on themselves.
// A link comes from a stranger: it can fill a proposal, or be refused with a sentence, and nothing else.

const MOST = {packed: 60000, open: 4e6, steps: 500, path: 1000, address: 7500, tries: 1500};

export class Proposal {
  constructor(world) { this.world = world; this.steps = []; }

  get list() { return this.steps.map(s => ({...s})); }

  async edit(path, text, note = '') {
    text = whole(text);
    const before = await this.text(path);
    if (before !== text) this.put({do: 'edit', path, before, after: text, note});
    return this;
  }
  async add(path, text = '', note = '') { this.put({do: 'add', path, after: whole(text), note}); return this; }
  async remove(path, note = '') {
    const s = {do: 'remove', path, note};
    if (this.now().has(path)) s.before = await this.text(path).catch(() => undefined);       // a picture can be taken away, too
    this.put(s); return this;
  }
  async move(path, to, note = '') { this.put({do: 'move', path, to, note}); return this; }
  note(path, text) { this.put({do: 'note', path, note: whole(text)}); return this; }
  undo() { this.files = null; return this.steps.pop(); }

  /** the text of a file as it would be after the proposal */
  async text(path) {
    const f = this.now().get(path);
    if (!f) throw new Error(`there is no file "${path}"`);
    return f.text ?? this.old(f.from);
  }
  old(path) { return this.world.files.text(path).catch(x => { throw new Error(`"${path}" ${x.message}`); }); }

  /** every file as it would be: path → {from: where it lies today or null, text: only when it was changed} */
  now() {
    if (!this.files) {
      this.files = new Map(this.world.files.list.map(f => [f.path, {from: f.path}]));
      for (const s of this.steps) step(this.files, s);
    }
    return this.files;
  }
  put(s) {
    try { step(this.now(), s); } catch (e) { this.files = null; throw e; }      // half a step may be done: begin again from the list
    if (!s.note) delete s.note;
    this.steps.push(s);
  }

  /** what is left when all steps are taken together: [{do, path, from, before, after}], before and after only where the text matters; no: why it can't stand in a patch */
  async changes() {
    const now = this.now(), there = new Set(this.world.files.list.map(f => f.path)), old = p => this.old(p), all = [], as = async (c, more) => { try { all.push({...c, ...await more()}); } catch (x) { all.push({...c, no: x.message}); } }, moved = new Set();
    for (const [path, f] of now) {
      if (f.from === path && f.text === undefined) continue;
      if (there.has(path)) {                                       // the same place holds another text
        await as({do: 'edit', path}, async () => ({before: await old(path), after: f.text ?? await old(f.from)}));
      } else if (f.from !== null && !now.has(f.from) && !moved.has(f.from)) {
        moved.add(f.from);
        await as({do: 'move', path, from: f.from}, async () => { const before = f.text === undefined ? undefined : await old(f.from); return before === f.text ? {} : {before, after: f.text}; });
      } else await as({do: 'add', path}, async () => ({after: f.text ?? await old(f.from)}));
    }
    for (const p of there) if (!now.has(p) && !moved.has(p)) await as({do: 'remove', path: p}, async () => ({before: await old(p)}));
    return all.filter(c => c.do !== 'edit' || c.no || c.before !== c.after).sort((a, b) => a.path < b.path ? -1 : 1);
  }

  /** text for `git apply`; save it as a file, copying it by hand can lose line ends */
  async patch() {
    const mode = new Map(this.world.files.list.map(f => [f.path, f.mode === '100755' ? '100755' : '100644'])), out = [];
    for (const s of this.steps) if (s.note) out.push(...`${s.path}: ${s.note}`.split(/\r\n|[\r\n]/).map(l => `# ${l}\n`));
    const all = await this.changes();
    for (const c of all) if (c.no) out.push(...`NOT IN THIS PATCH: ${c.do} ${c.from ? c.from + ' to ' : ''}${c.path} (${c.no})`.split(/\r\n|[\r\n]/).map(l => `# ${l}\n`));
    for (const c of all) if (!c.no) {
      const a = quoted('a/' + (c.from ?? c.path)), b = quoted('b/' + c.path);
      out.push(`diff --git ${a} ${b}\n`);
      if (c.do === 'add') out.push('new file mode 100644\n');
      if (c.do === 'remove') out.push(`deleted file mode ${mode.get(c.path)}\n`);
      if (c.do === 'move') out.push(`rename from ${quoted(c.from)}\nrename to ${quoted(c.path)}\n`);
      const h = hunks(c.before ?? '', c.after ?? '');
      if (h) out.push(`--- ${c.do === 'add' ? '/dev/null' : tabbed(a)}\n+++ ${c.do === 'remove' ? '/dev/null' : tabbed(b)}\n`, h);
    }
    return out.join('');
  }

  /** the same without what already lies changed in the folder (here: true): only what was proposed on the map. An error names what can't stand alone */
  async alone() {
    const p = new Proposal(this.world);
    for (const {here, ...s} of this.steps) if (!here) {
      try { if (s.before !== undefined && await p.text(s.path) !== s.before) throw 0; p.put(s); } catch { throw new Error(`the change to "${s.path}" builds on something in the folder that is not committed yet`); }
    }
    return p;
  }

  /** the address of this page with the proposal behind the #, which browsers send to no server */
  async link(page = globalThis.location ? location.href.split('#')[0] : '') {
    const steps = [];
    for (const s of this.steps) {
      const t = {do: s.do, path: s.path};
      for (const k of ['to', 'note']) if (s[k] !== undefined) t[k] = s[k];
      if (s.do === 'add') t.after = s.after;
      if (s.do === 'edit') { t.was = mark(s.before); t.lines = pieces(lines(s.before), lines(s.after)).map(([i, n, x]) => [i, n, x.join('')]); }
      if (s.do === 'remove' && s.before !== undefined) t.was = mark(s.before);
      steps.push(t);
    }
    const p = await pack(JSON.stringify(steps));
    if (p.length > MOST.packed || steps.length > MOST.steps) throw new Error('this proposal is too big for a link; hand on the patch instead');
    return `${page}#at=${encodeURIComponent(this.world.files.at)}&p=${p}`;
  }

  /** which repository or folder a link speaks of, or null */
  static where(hash) {
    const at = new URLSearchParams(String(hash).replace(/^[^#]*#/, '')).get('at') ?? '';
    return /^github:[\w-]{1,60}\/(?!\.\.?@)[\w.-]{1,100}@[0-9a-f]{40}$/.test(at) || /^folder:[^\/\\\p{C}]{1,255}$/u.test(at) ? at : null;
  }

  /** puts the proposal of a link here, all of it or nothing */
  async fromLink(hash) {
    const at = Proposal.where(hash), p = new URLSearchParams(String(hash).replace(/^[^#]*#/, '')).get('p') ?? '';
    if (!at || !/^[\w-]+$/.test(p) || p.length > MOST.packed) throw new Error('this link holds no proposal that can be read');
    if (at !== this.world.files.at) throw new Error(`this proposal is for ${at}, and ${this.world.files.at} is open`);
    let steps;
    try { steps = JSON.parse(await unpack(p)); } catch { throw new Error('this link is damaged or was cut off'); }
    if (!Array.isArray(steps) || steps.length > MOST.steps) throw new Error('this link holds no proposal that can be read');
    const fresh = new Proposal(this.world);
    for (const s of steps) {
      if (!s || typeof s !== 'object') throw new Error('this link holds a change that nobody can read');
      const {path, to, after, was, lines: l} = s, note = s.note ?? '';
      if (s.do === 'note') fresh.note(path, note);
      else if (s.do === 'add') await fresh.add(path, after, whole(note));
      else if (s.do === 'move') await fresh.move(path, to, whole(note));
      else if (s.do === 'edit' || s.do === 'remove') {
        const file = fresh.now().has(path), before = file ? await (s.do === 'remove' && was === undefined ? fresh.text(path).catch(() => undefined) : fresh.text(path)) : undefined;
        if (file && (before === undefined ? was : mark(before)) !== was) throw new Error(`"${path}" is not the same here as where the proposal was made`);
        if (s.do === 'edit') await fresh.edit(path, mended(before, l), whole(note)); else await fresh.remove(path, whole(note));
      } else throw new Error('this link holds a change that nobody can read');
    }
    this.steps = fresh.steps;
    return this;
  }

  /** the address of GitHub's form for a new issue, filled in; null when the folder is not from GitHub. The person reads and sends it. */
  async issue(page) {
    const m = /^github:([^@]+)@(.+)$/.exec(this.world.files.at);
    if (!m) return null;
    const c = await this.changes(), word = {edit: 'change', add: 'add', remove: 'remove', move: 'move'}, patch = await this.patch();
    const fence = '`'.repeat(Math.max(3, ...(patch.match(/`+/g) ?? []).map(x => x.length + 1)));
    const what = c.length === 1 ? `${word[c[0].do]} ${c[0].path}` : c.length ? `${c.length} files` : 'a note';
    const at = body => `https://github.com/${m[1]}/issues/new?${new URLSearchParams({title: `Proposal: ${what}`.slice(0, 200), body})}`;
    const top = `A proposal for commit ${m[2]}.\n\n`, tries = [() => `${top}${fence}diff\n${patch}${fence}\n`, async () => `${top}See it on the map:\n${await this.link(page)}\n`];
    for (const t of tries) { let a; try { a = at(await t()); } catch { continue; } if (a.length <= MOST.address) return a; }
    return at(`${top}The patch is too long for this form. Please attach it here as a file.\n`);
  }
}

// ---- one step on the files as they would be; whoever calls it finds out here that a step can't be taken

function step(now, s) {
  if (s.do === 'note') return void good(s.path);
  if (s.do === 'add') { free(now, s.path); now.set(s.path, {from: null, text: s.after}); return; }
  const mine = now.has(s.path) ? [s.path] : [...now.keys()].filter(p => p.startsWith(s.path + '/'));    // a folder is all that lies in it
  if (!mine.length) throw new Error(`there is no file or folder "${s.path}"`);
  if (s.do === 'edit') now.get(s.path).text = s.after;
  if (s.do === 'remove') for (const p of mine) now.delete(p);
  if (s.do === 'move') {
    const files = mine.map(p => [s.to + p.slice(s.path.length), now.get(p)]);
    for (const p of mine) now.delete(p);
    free(now, s.to);
    for (const [p, f] of files) { good(p); now.set(p, f); }
  }
}

function good(p) {
  if (typeof p !== 'string' || !p || p.length > MOST.path || /\p{Cs}/u.test(p) || /[\p{Cc}\u2028\u2029\u200e\u200f\u202a-\u202e\u2066-\u2069\\]/u.test(p)
      || p.split('/').some(x => !x || x === '.' || x === '..' || /^\.git$/i.test(x))) throw new Error(`"${String(p).slice(0, 80)}" can't be the path of a file here`);
}
function free(now, p) {
  good(p);
  if (now.has(p)) throw new Error(`there is a file "${p}" already`);
  for (let i = p.indexOf('/'); i > 0; i = p.indexOf('/', i + 1)) if (now.has(p.slice(0, i))) throw new Error(`"${p}" can't lie there: "${p.slice(0, i)}" is a file`);
  for (const q of now.keys()) if (q.startsWith(p + '/')) throw new Error(`there is a folder "${p}" already`);
}
function whole(t) { if (typeof t !== 'string') throw new Error('a text is missing'); return t.replace(/\p{Cs}/gu, '\ufffd'); }       // half a sign; Safari has toWellFormed only since 16.4

// ---- lines and patches

const lines = t => t.match(/[^\n]*\n|[^\n]+$/g) ?? [];

/** what turns the lines a into the lines b: [[from line, how many go, [lines that come]]] */
export function pieces(a, b) {
  let s = 0, ea = a.length, eb = b.length;
  while (s < ea && s < eb && a[s] === b[s]) s++;
  while (ea > s && eb > s && a[ea - 1] === b[eb - 1]) { ea--; eb--; }
  if (s === ea && s === eb) return [];
  const n = ea - s, m = eb - s, out = [], rows = [];
  let V = new Map([[1, 0]]), D = -1;                              // Myers 1986: the shortest way from a to b
  search: for (let d = 0; n && m && d <= Math.min(n + m, MOST.tries); d++) {
    rows.push(new Map(V));
    for (let k = -d; k <= d; k += 2) {
      let x = k === -d || (k !== d && V.get(k - 1) < V.get(k + 1)) ? V.get(k + 1) : V.get(k - 1) + 1, y = x - k;
      while (x < n && y < m && a[s + x] === b[s + y]) { x++; y++; }
      V.set(k, x);
      if (x >= n && y >= m) { D = d; break search; }
    }
  }
  if (D < 0) return [[s, n, b.slice(s, eb)]];                     // nothing in common, or too much changed: the middle as a whole
  const same = [];
  for (let d = D, x = n, y = m; d >= 0; d--) {
    const v = rows[d], k = x - y, pk = k === -d || (k !== d && v.get(k - 1) < v.get(k + 1)) ? k + 1 : k - 1, px = d ? v.get(pk) : 0, py = d ? px - pk : 0;
    while (x > px && y > py && a[s + x - 1] === b[s + y - 1]) same.push([--x, --y]);
    x = px; y = py;
  }
  let x = 0, y = 0;
  for (const [i, j] of [...same.reverse(), [n, m]]) {
    if (i > x || j > y) out.push([s + x, i - x, b.slice(s + y, s + j)]);
    x = i + 1; y = j + 1;
  }
  return out;
}

/** what a step changes, to be read: the lines that go (-), come (+) and stand around them; signs that can't be seen are written out, a stranger may have put them there */
export const seen = s => hunks(s.before ?? '', s.after ?? '').replace(/(?![\n\t])[\p{Cc}\p{Cf}]/gu, c => `⟨${c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}⟩`);

function hunks(before, after) {
  const a = lines(before), P = pieces(a, lines(after)), groups = [], C = 3;
  for (const p of P) { const g = groups.at(-1), l = g?.at(-1); if (l && p[0] - (l[0] + l[1]) <= 2 * C) g.push(p); else groups.push([p]); }
  const line = (c, l) => c + (l.endsWith('\n') ? l : l + '\n\\ No newline at end of file\n'), at = (i, n) => `${n ? i + 1 : i},${n}`;
  let shift = 0, out = '';
  for (const g of groups) {
    const l = g.at(-1), from = Math.max(0, g[0][0] - C), end = Math.min(a.length, l[0] + l[1] + C);
    let body = '', i = from, more = 0;
    for (const [x, n, add] of g) {
      for (; i < x; i++) body += line(' ', a[i]);
      for (; i < x + n; i++) body += line('-', a[i]);
      for (const t of add) body += line('+', t);
      more += add.length - n;
    }
    for (; i < end; i++) body += line(' ', a[i]);
    out += `@@ -${at(from, end - from)} +${at(from + shift, end - from + more)} @@\n${body}`;
    shift += more;
  }
  return out;
}

function mended(text, l) {
  const a = lines(text), out = [];
  let i = 0;
  if (!Array.isArray(l)) throw new Error('this link holds a change that nobody can read');
  for (const p of l) {
    const [x, n, t] = Array.isArray(p) ? p : [];
    if (!Number.isInteger(x) || !Number.isInteger(n) || x < i || n < 0 || x + n > a.length || typeof t !== 'string') throw new Error('this link holds a change that nobody can read');
    out.push(...a.slice(i, x), t); i = x + n;
  }
  return out.concat(a.slice(i)).join('');
}

const quoted = p => /[\p{Cc}"\\]/u.test(p) ? `"${p.replace(/[\p{Cc}"\\]/gu, c => '\\' + (/["\\]/.test(c) ? c : c.charCodeAt(0).toString(8).padStart(3, '0')))}"` : p;
const tabbed = p => p.includes(' ') && !p.startsWith('"') ? p + '\t' : p;      // as git does: a path with a space ends at the tab

/** a short mark to see that a text is the same; it protects against mistakes, not against malice */
function mark(t) {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  return (a >>> 0).toString(36) + '.' + (b >>> 0).toString(36) + '.' + t.length.toString(36);
}

// ---- small enough for a link

const OLD = 'this browser is too old for proposals in a link (it takes Safari 16.4, Firefox 113 or Chrome 103). A proposal can still be saved as a file';
async function pack(t) {
  if (typeof CompressionStream === 'undefined') throw new Error(OLD);
  const b = new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
  let s = '';
  for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192));
  return btoa(s).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}
async function unpack(p) {
  const b = Uint8Array.from(atob(p.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));
  const r = new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), d = new TextDecoder('utf-8', {fatal: true, ignoreBOM: true});
  let t = '', n = 0;
  for (;;) {
    const {done, value} = await r.read();
    if (done) return t + d.decode();
    if ((n += value.length) > MOST.open) { await r.cancel(); throw new Error('too big'); }       // a small link can unfold into gigabytes
    t += d.decode(value, {stream: true});
  }
}
