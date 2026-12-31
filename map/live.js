// The folder that "kindfold open" shows: the committed state as the map, what lies differently in the folder beside it, and word when something changes.
//   Files, and: live: word, commit, rev, changed: [{path, how: 'edit' | 'add' | 'remove' | 'move', to?, size?}], now(path) → Promise<string>, watch(fn) → stop()
import { exact, tidy, shutAt } from './files.js';

const HOW = { changed: 'edit', new: 'add', gone: 'remove' };

/** word: from the address, behind #live=. now() fails with x.old = true if the folder has changed since; then watch() brings fresh files at once */
export async function fromLive(word, { say = () => { } } = {}) {
  const ask = async (what, q = {}, signal) => {
    const r = await fetch(`live/${what}?${new URLSearchParams(q)}`, { headers: { 'X-Kindfold': word }, cache: 'no-store', credentials: 'omit', signal }).catch(x => { throw signal?.aborted ? x : Object.assign(new Error('kindfold open has ended, or can’t be reached'), { away: true }); });
    if (!r.ok) throw Object.assign(new Error(r.status === 403 ? 'this address belongs to an earlier kindfold open; take the new one' : (await r.text()).slice(0, 600)), { old: r.status === 409, status: r.status });
    return r;
  };
  const kept = new Map();                                   // the texts by what git calls them: after a commit only the new ones are asked for
  const files = async () => {
    const w = await (await ask('world')).json(), left = new Set(w.left), open = p => { const s = shutAt(p); if (s) left.add(s); return !s; };
    const list = tidy(w.list.filter(f => open(f.path))), wrong = w.wrong.filter(x => open(x[0])), changed = [];
    for (const c of w.changed) {
      const here = open(c.path);
      if (c.how !== 'moved') { if (here) changed.push({ path: c.path, how: HOW[c.how], size: c.size }); }
      else if (here && open(c.from)) changed.push({ path: c.from, how: 'move', to: c.path, size: c.size });
      else if (here) changed.push({ path: c.path, how: 'add', size: c.size });
      else if (open(c.from)) changed.push({ path: c.from, how: 'remove' });
    }
    const ids = new Map(list.map(f => [f.path, f.id])), used = new Set(ids.values()); for (const k of kept.keys()) if (!used.has(k)) kept.delete(k);
    if (w.cut) wrong.push(['', `only the first ${list.length} files are shown`]);
    const text = async q => exact(await (await ask('text', q)).arrayBuffer());
    return {
      name: w.name, at: w.at, start: w.start, list, left: [...left], wrong, cut: w.cut, live: word, commit: w.commit, rev: w.rev, changed: tidy(changed),
      text(path) { const id = ids.get(path), get = () => text({ path, side: 'committed', commit: w.commit }); if (!id) return get(); if (!kept.has(id)) { const t = get(); kept.set(id, t); t.catch(() => kept.delete(id)); } return kept.get(id); }, now: path => text({ path, side: 'now', rev: w.rev }),
      watch(fn) {
        const end = new AbortController(); let rev = w.rev, lost = 0;
        (async () => {
          while (!end.signal.aborted) {
            try {
              const r = (await (await ask('changes', { rev }, end.signal)).json()).rev; if (lost) { lost = 0; say(''); }
              if (r === rev) continue;
              const f = await files(); if (end.signal.aborted) return; rev = f.rev; await fn(f);
            } catch (x) {
              if (end.signal.aborted) return; if (!lost++) say(x.message, true); if (x.status === 403) return;
              await new Promise(f => setTimeout(f, Math.min(1000 * lost, 10000)));
            }
          }
        })();
        return () => end.abort();
      }
    };
  };
  say('looking at the folder …'); return files();
}
