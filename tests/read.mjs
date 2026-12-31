// node tests/read.mjs FOLDER FORMS.json → what map/read.js reads there, for tests/test_map.py to hold against read.py
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { read } from '../map/read.js';
import { questions } from '../map/ask.js';
const [, , folder, forms] = process.argv, list = [], left = [], wrong = [];
const walk = async at => { for (const x of await readdir(join(folder, at), { withFileTypes: true })) { const p = at ? at + '/' + x.name : x.name; if (x.isDirectory()) { if (['.git', '__pycache__'].includes(x.name)) left.push(p); else await walk(p); } else if (x.isFile()) list.push({ path: p, size: (await stat(join(folder, p))).size }); } };
await walk(''); list.sort((a, b) => a.path < b.path ? -1 : 1);
const text = async p => { try { return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(await readFile(join(folder, p))); } catch { throw new Error('is not UTF-8 text'); } };
const files = { name: folder.replace(/\/$/, '').split('/').pop(), at: 'folder:x', start: '', list, left, wrong, text }, start = performance.now();
const w = await read(files, { forms: JSON.parse(await readFile(forms, 'utf8')) }), first = performance.now() - start, C = w.nodes.filter(n => n.concept);
const out = { concepts: C.map(c => ({ path: c.path, kind: c.kind, name: c.name, colour: c.colour ?? null, kids: c.kids.filter(k => k.concept).map(k => k.path), links: c.links.filter(l => !l.found).map(l => [l.name, l.to.path, l.written]), lost: (c.lost || []).map(l => [l.name, l.as]) })), wrong: w.wrong };
const seen = new Set(), walkTree = (n, up) => { if (seen.has(n) || n.up !== up) throw new Error('not a tree: ' + n.path); seen.add(n); n.kids.forEach(k => walkTree(k, n)); };
walkTree(w.root, null); if (seen.size !== w.nodes.length) throw new Error(`${w.nodes.length - seen.size} nodes hang nowhere`);
out.asked = Object.fromEntries(questions(w).map(q => [q.name, Object.fromEntries([...q.on].map(([n, a]) => [n.path, [a.yes, a.text]]))]));
for (const n of C) if (n.data.draw?.kids && !['down', 'right', 'bag'].includes(n.lay)) throw new Error('how its inside lies got lost: ' + n.path);
const f = await w.fill(); seen.clear(); walkTree(w.root, null);
if (JSON.stringify(out.asked) !== JSON.stringify(Object.fromEntries(questions(w).map(q => [q.name, Object.fromEntries([...q.on].map(([n, a]) => [n.path, [a.yes, a.text]]))])))) throw new Error('the answers changed when the other files were read');
out.all = { first: Math.round(first), nodes: w.nodes.length, ...f, kinds: Object.fromEntries(Object.entries(Object.groupBy(w.nodes, n => n.concept ? 'concept' : n.kind)).map(([k, v]) => [k, v.length])), found: Object.fromEntries(Object.entries(Object.groupBy(w.nodes.flatMap(n => n.links.filter(l => l.found)), l => l.name)).map(([k, v]) => [k, v.length])), silent: w.nodes.filter(n => !n.says).length, some: w.nodes.filter(n => ['function', 'class', 'file', 'folder'].includes(n.kind) && !n.concept).filter((n, i) => i % 97 === 5).slice(0, 14).map(n => [n.kind, n.path, n.says.slice(0, 90), n.links.filter(l => l.found).map(l => l.to.path)]) };
for (const n of w.nodes) if (n.from === undefined && n.kids.some(k => k.from)) {                       // no line of a code file gets lost in its pieces
  const L = n.texts[0][1].split('\n'), had = new Set(), leaf = k => k.kids.length ? k.kids.forEach(leaf) : [...Array(k.to - k.from + 1).keys()].forEach(i => { if (had.has(k.from + i)) throw new Error(`${n.path}: line ${k.from + i} twice`); had.add(k.from + i); }); n.kids.filter(k => k.from).forEach(leaf);
  L.forEach((l, i) => { if (!had.has(i + 1) && !/^[\s(){}\[\];,]*(end)?[\s;]*$/.test(l)) throw new Error(`${n.path}: line ${i + 1} is in no piece: ${l}`); });
}
console.log(JSON.stringify(out));
