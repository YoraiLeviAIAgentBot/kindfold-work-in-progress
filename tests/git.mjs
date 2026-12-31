// node tests/git.mjs FOLDER → what map/git.js sees there, for tests/test_live.py to hold against git itself
import { openAsBlob } from 'node:fs';
import { readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fromGit } from '../map/git.js';
const Dir = at => ({ async entries() { const o = new Map(); for (const x of await readdir(at, { withFileTypes: true })) { const p = join(at, x.name); if (x.isDirectory()) o.set(x.name, { dir: Dir(p) }); else if (x.isFile()) o.set(x.name, { async file() { const s = await stat(p); return Object.assign(await openAsBlob(p), { lastModified: Math.floor(s.mtimeMs) }); } }); } return o; } });
let held = 0, beat = performance.now(); const pulse = setInterval(() => { const t = performance.now(); held = Math.max(held, t - beat); beat = t; }, 1);          // the longest time nothing else could run
const was = performance.now(), f = await fromGit(Dir(process.argv[2]), { name: 'x' });
clearInterval(pulse); if (!f) console.log('null'); else {
  const ms = Math.round(performance.now() - was), texts = {}, now = {}, get = async (t, p) => { try { return await t.call(f, p); } catch (x) { return { no: x.message }; } };
  if (!process.argv[3]) { for (const x of f.list) texts[x.path] = await get(f.text, x.path); for (const c of f.changed) if (c.how !== 'remove') now[c.to ?? c.path] = await get(f.now, c.to ?? c.path); }
  console.log(JSON.stringify({ ms, held: Math.round(held), commit: f.commit, list: f.list.map(x => x.path), left: f.left, wrong: f.wrong, changed: f.changed.map(c => [c.path, c.how, c.to ?? null]), texts, now }));
}
