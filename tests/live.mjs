// what fromLive() hands to the map; called by test_live.py with the address and the word
import { fromLive } from '../map/files.js';
const [, , host, word] = process.argv, real = fetch; globalThis.fetch = (u, o) => real(`http://${host}/${u}`, o);
const tell = x => process.stdout.write(JSON.stringify(x) + '\n'), short = f => ({ list: f.list.map(x => x.path) , changed: f.changed.map(c => [c.path, c.how, c.to ?? null]) });
const f = await fromLive(word);
tell({ live: f.live === word, left: f.left, ...short(f), was: await f.text('a'), now: await f.now('a'), e: await f.now('e') });
const stop = f.watch(async g => { if (g.commit === f.commit) return; stop(); tell({ moved: g.commit !== f.commit, ...short(g), old: await f.now('a').then(() => false, x => x.old) }); });
