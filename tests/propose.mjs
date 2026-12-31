// run by test_propose.py: node propose.mjs PROPOSE.JS FOLDER. Every proposal goes through the real `git apply`.
import {pathToFileURL} from 'node:url'; import {execFileSync, spawnSync} from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import assert from 'node:assert';
const {Proposal, seen} = await import(pathToFileURL(process.argv[2]));
const AT = 'github:some/thing@' + 'a'.repeat(40);
const world = (tree, at = AT, modes = {}) => ({files: {at, name: 'x', list: Object.keys(tree).map(p => ({path: p, size: tree[p].length, mode: modes[p]})), text: async p => { if (!(p in tree)) throw new Error('no ' + p); return tree[p]; }}});
const env = {...process.env, GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_SYSTEM: '/dev/null'};

function applied(tree, patch, modes = {}) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'propose-'));
  try {
    execFileSync('git', ['init', '-q', d], {env});
    for (const [p, t] of Object.entries(tree)) { fs.mkdirSync(path.dirname(path.join(d, p)), {recursive: true}); fs.writeFileSync(path.join(d, p), t, {mode: modes[p] === '100755' ? 0o755 : 0o644}); }
    if (patch) for (const way of [[], ['-R'], []]) {                // there, back, and there again; git looks around for a line that isn't where the patch says, we don't accept that
      const r = spawnSync('git', ['apply', '-v', '--whitespace=nowarn', ...way, '-'], {cwd: d, input: patch, env, encoding: 'utf8'});
      if (r.status || /offset|fuzz/.test(r.stderr)) throw new Error('git apply ' + way + ': ' + r.stderr);
    }
    const out = {}, walk = r => { for (const f of fs.readdirSync(path.join(d, r), {withFileTypes: true})) { const q = r ? r + '/' + f.name : f.name; if (q === '.git') continue; if (f.isDirectory()) walk(q); else out[q] = fs.readFileSync(path.join(d, q), 'utf8'); } };
    walk(''); return out;
  } finally { fs.rmSync(d, {recursive: true, force: true}); }
}
const after = async p => { const o = {}; for (const f of p.now().keys()) o[f] = await p.text(f); return o; };
const sorted = o => Object.fromEntries(Object.entries(o).sort());
async function holds(tree, make, modes) {
  const w = world(tree, AT, modes), p = new Proposal(w); await make(p);
  const want = sorted(await after(p));
  assert.deepEqual(sorted(applied(tree, await p.patch(), modes)), want);
  const l = await p.link('https://x.invalid/'), q = await new Proposal(w).fromLink(l);
  assert.deepEqual(sorted(await after(q)), want); assert.equal(await q.patch(), await p.patch());
  while (p.list.length) p.undo();
  assert.equal(await p.patch(), '');
  return want;
}
const LONG = Array.from({length: 100}, (_, i) => `l${i}\n`).join('');
const T = {long: LONG, 'a.txt': 'one\ntwo\nthree\n', 'no end': 'x\ny', 'src/a b.py': 'print(1)\n', 'src/deep/c.py': 'c\n', 'עברית/שלום.md': 'שלום\nעולם\n', 'crlf.txt': 'a\r\nb\r\n', 'bom.txt': '\ufeffa\nb\n', 'empty': '', 'q"uote.txt': 'q\n', 'back\\slash': 's\n', 'tab\there': 't\n', 'run.sh': '#!/bin/sh\n'};
const cases = {
  edit: p => p.edit('a.txt', 'one\n2\nthree\n'), 'edit to empty': p => p.edit('a.txt', ''), 'empty gets text': p => p.edit('empty', 'now\n'),
  'no last newline': p => p.edit('no end', 'x\nz'), 'newline comes': p => p.edit('no end', 'x\ny\n'), 'newline goes': p => p.edit('a.txt', 'one\ntwo\nthree'),
  hebrew: p => p.edit('עברית/שלום.md', 'שלום\nלכם\n'), 'hebrew moves': p => p.move('עברית', 'שפה חדשה'), 'space edit': p => p.edit('src/a b.py', 'print(2)\n'),
  crlf: p => p.edit('crlf.txt', 'a\r\nc\r\n'), bom: p => p.edit('bom.txt', '\ufeffa\nc\n'), add: p => p.add('new dir/new file.txt', 'hi\n'), 'add empty': p => p.add('leer hier', ''), 'add no end': p => p.add('n', 'hi'),
  remove: p => p.remove('a.txt'), 'remove empty': p => p.remove('empty'), 'remove folder': p => p.remove('src'), move: p => p.move('a.txt', 'b c.txt'), 'move folder': p => p.move('src', 'lib/src'), 'folder into itself': p => p.move('src', 'src/inner'),
  'move and edit': async p => { await p.move('a.txt', 'z/a.txt'); await p.edit('z/a.txt', 'one\nTWO\nthree\n'); }, 'edit and move': async p => { await p.edit('a.txt', 'X\n'); await p.move('a.txt', 'b.txt'); },
  swap: async p => { await p.move('a.txt', 't'); await p.move('no end', 'a.txt'); await p.move('t', 'no end'); }, 'new in the old place': async p => { await p.move('a.txt', 'b.txt'); await p.add('a.txt', 'fresh\n'); },
  'remove and add': async p => { await p.remove('a.txt'); await p.add('a.txt', 'fresh\n'); }, 'file becomes folder': async p => { await p.remove('a.txt'); await p.add('a.txt/b', 'x\n'); }, 'moves into its own name': p => p.move('a.txt', 'a.txt/b'),
  'folder becomes file': async p => { await p.remove('src'); await p.add('src', 'x\n'); }, 'there and back': async p => { await p.move('a.txt', 'b'); await p.move('b', 'a.txt'); }, 'add and remove': async p => { await p.add('n', 'x'); await p.remove('n'); },
  quote: p => p.edit('q"uote.txt', 'r\n'), backslash: p => p.edit('back\\slash', 'r\n'), tab: p => p.move('tab\there', 'no tab'), program: p => p.edit('run.sh', '#!/bin/sh\nls\n'), 'program goes': p => p.remove('run.sh'),
  'two places far apart': p => p.edit('long', 'new\nnew\n' + LONG.replace('l90\n', 'x\n')),
  note: async p => { p.note('a.txt', 'why?\ndiff --git a/x b/x\r--- a/x\n+++ b/x\n@@ -0,0 +1 @@\n+evil'); await p.edit('a.txt', 'one\n'); },
};
let n = 0;
for (const [name, make] of Object.entries(cases)) { try { await holds(T, make, {'run.sh': '100755'}); n++; } catch (e) { console.log('WRONG', name, e.stderr?.toString() || e.message); process.exitCode = 1; } }

// anything after anything, from a fixed seed
let seed = 7; const rnd = k => (seed = (seed * 1103515245 + 12345) % 2147483648) % k;
const text = () => Array.from({length: rnd(30)}, () => 'abc'[rnd(3)]).join('\n') + (rnd(2) ? '\n' : ''), name = () => ['a', 'b c', 'ד', 'e/f', 'e/g h', 'i/j/k', 'l'][rnd(7)];
for (let i = 0; i < 60; i++) {
  const tree = {}; for (const x of ['a', 'b c', 'e/f', 'i/j/k']) if (rnd(4)) tree[x] = text();
  const log = [];
  try { await holds(tree, async p => { for (let j = rnd(7); j >= 0; j--) { const a = name(), b = name(), t = text(), k = rnd(4); log.push([k, a, b]); try { await [() => p.edit(a, t), () => p.add(a, t), () => p.remove(a), () => p.move(a, b)][k](); } catch (e) { if (!/there is|can't/.test(e.message)) throw e; } } }); n++; }
  catch (e) { console.log('WRONG chance', i, JSON.stringify(log), Object.keys(tree), e.stderr?.toString() || e.message); process.exitCode = 1; }
}

// what a stranger may send: refused, and what was there before stays
const w = world(T), good = await (await new Proposal(w).edit('a.txt', 'x\n')).link('');
const zip = async t => Buffer.from(await new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()).toString('base64url');
const of = async (steps, at = AT) => `#at=${encodeURIComponent(at)}&p=${await zip(typeof steps === 'string' ? steps : JSON.stringify(steps))}`;
const bad = {empty: '', half: good.slice(0, -8), 'other commit': good.replace('aaaa', 'bbbb'), 'other host': await of([], 'https://evil.invalid/x@' + 'a'.repeat(40)), 'dots': await of([], 'github:some/..@' + 'a'.repeat(40)),
  bomb: await of('[' + ' '.repeat(3e7) + ']'), many: await of(Array(501).fill({do: 'note', path: 'a', note: 'x'})), 'not a list': await of({}), nothing: await of([null]), unknown: await of([{do: 'run', path: 'a.txt'}]), proto: await of('[{"do":"__proto__","path":"a.txt"}]'),
  up: await of([{do: 'add', path: '../x', after: ''}]), root: await of([{do: 'add', path: '/etc/x', after: ''}]), git: await of([{do: 'add', path: 'a/.GIT/hooks/x', after: ''}]), back: await of([{do: 'add', path: '..\\x', after: ''}]), 'turned letters': await of([{do: 'add', path: 'x\u202etxt.exe', after: ''}]),
  line: await of([{do: 'add', path: 'x\n+++ b/y', after: ''}]), 'path a number': await of([{do: 'add', path: 5, after: ''}]), 'text a number': await of([{do: 'add', path: 'x', after: 5}]), 'move up': await of([{do: 'move', path: 'a.txt', to: '../a'}]), 'other text': await of([{do: 'edit', path: 'a.txt', was: 'x', lines: []}]), 'lines wrong': await of([{do: 'edit', path: 'empty', was: JSON.parse('0'), lines: [[-1, 9, 'x']]}])};
for (const [name, l] of Object.entries(bad)) { const p = new Proposal(w); await p.add('mine', 'x'); let e; try { await p.fromLink(l); } catch (x) { e = x; } if (e && p.list.length === 1 && p.list[0].path === 'mine') n++; else { console.log('WRONG taken:', name); process.exitCode = 1; } }

for (const [name, make] of Object.entries({'add what is there': p => p.add('a.txt', 'x'), 'add over a folder': p => p.add('src', 'x'), 'add below a file': p => p.add('a.txt/x', 'x'), 'move onto a file': p => p.move('a.txt', 'empty'), 'edit nothing': p => p.edit('none', 'x'), 'remove nothing': p => p.remove('none')}))
  { const p = new Proposal(w); await assert.rejects(async () => make(p), name); assert.equal(p.list.length, 0, name); assert.equal(await p.patch(), '', name); n++; }

const p = new Proposal(w); await p.edit('a.txt', 'x\n'); p.note('a.txt', '@everyone ``` look'); const a = await p.issue('https://x.invalid/');
assert.match(a, /^https:\/\/github\.com\/some\/thing\/issues\/new\?/); assert.match(new URL(a).searchParams.get('body'), /````diff/); n++;
await p.add('longer', Array.from({length: 3000}, (_, i) => 'line ' + i * 7919).join('\n')); assert((await p.issue('https://x.invalid/')).length < 8000); n++;
assert.equal(await new Proposal(world(T, 'folder:mine')).issue(), null); n++;
assert.equal(seen({before: 'a\nb\n', after: 'a\nb\u202e\n'}), '@@ -1,2 +1,2 @@\n a\n-b\n+b⟨202E⟩\n'); assert.equal(Proposal.where('#at=github:some_firm/x@' + 'a'.repeat(40)), 'github:some_firm/x@' + 'a'.repeat(40)); n++;
const pic = world(T); pic.files.list.push({path: 'p.png', size: 9}); pic.files.text = async p => { if (p === 'p.png') throw new Error('is not UTF-8 text'); return T[p]; };
{ // a picture is taken away: said in the patch, and the rest still applies; a link carries it
  const p = new Proposal(pic); await p.remove('p.png'); await p.edit('a.txt', 'one\n'); const d = await p.patch(); assert.match(d, /^# NOT IN THIS PATCH: remove p\.png \(.*UTF-8 text\)\n/); assert.equal(applied(T, d)['a.txt'], 'one\n');
  const l = await p.link('https://x.invalid/'), q = await new Proposal(pic).fromLink(l); assert(!q.now().has('p.png')); assert.equal(await q.patch(), d);
  await assert.rejects(new Proposal(world({...T, 'p.png': 'text here'})).fromLink(l), /not the same here/); n++;
  const s = new Proposal(pic); await s.move('p.png', 'q.png'); await s.move('a.txt', 'p.png'); assert.match(await s.patch(), /NOT IN THIS PATCH: edit p\.png/); n++; }
{ // a folder that is alive: what lies changed in it (here) is left out, unless something proposed builds on it
  const p = new Proposal(world(T)); await p.edit('a.txt', 'secret\n'); await p.add('key.env', 'secret\n'); for (const s of p.steps) s.here = true; await p.edit('no end', 'mine\n'); p.note('empty', 'why?');
  const o = await p.alone(), d = await o.patch(); assert.doesNotMatch(d + JSON.stringify(o.list), /secret|here/); assert.equal(applied(T, d)['no end'], 'mine\n'); assert.deepEqual(o.list.map(s => s.do), ['edit', 'note']); assert.equal(p.list.length, 4); n++;
  await p.edit('a.txt', 'secret\nand mine\n'); await assert.rejects(p.alone(), /"a\.txt" builds on/); n++; }
assert.match(await (await new Proposal(pic).move('p.png', 'q.png')).patch(), /rename to q.png/); n++;
const big = Array.from({length: 40000}, (_, i) => 'l' + i + '\n'), t0 = Date.now(), r = new Proposal(world({big: big.join('')})); await r.edit('big', big.map((l, i) => i % 3 ? l : 'x' + l).join('')); await r.patch(); assert(Date.now() - t0 < 5000, 'slow'); n++;
console.log(n + ' right');
