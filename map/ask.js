// A question asked of every concept at once, by the same rules as World.answer in kindfold/read.py: which boxes answer, and with what.
const none = v => v === undefined || v === null || v === '' || Array.isArray(v) && !v.length || typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length;
const listed = v => Array.isArray(v) ? v : none(v) ? [] : [v], table = v => v && typeof v === 'object' && !Array.isArray(v);
const plain = s => String(s).replace(/[_-]/g, ' '), bare = s => s.replace(/\*\*|`/g, '').replace(/^[ |*#-]+|[ |*#-]+$/g, '').replace(/\s*\|\s*/g, ' · ');
const told = v => table(v) ? Object.entries(v).map(([k, x]) => `${plain(k)}: ${told(x)}`).join(' · ') : Array.isArray(v) ? v.map(told).join(' · ') : v === true ? 'yes' : v === false ? 'no' : String(v);

/** [{name, asks, count}]: the questions somebody here can be asked */
export function questions(world) {
  return Object.entries(world.forms.views).filter(([, v]) => v.look || v.words || v.back || v.faces || v.shows).sort((a, b) => (a[1].order ?? 50) - (b[1].order ?? 50) || (a[0] < b[0] ? -1 : 1))
    .map(([name, v]) => ({ name, asks: v.asks || name, on: ask(world, name) })).filter(q => q.on.size);
}

/** Map: node → {yes, text}; text '' = the question only shows the box */
export function ask(world, name) {
  const out = new Map(), asks = !!(world.forms.views[name].look || world.forms.views[name].words || world.forms.views[name].back);
  for (const n of walk(world.root)) {                      // in the order of the folders, not in the order they were read
    if (!n.concept) continue; const F = n.scope.forms, v = F.views[name]; if (!v) continue;
    if (!asks) { if (v.faces ? v.faces.includes(F.kinds[n.kind]?.face) : F.isA(n.kind, v.shows)) out.set(n, { yes: true, text: '' }); continue; }
    if (n.found ? !(v.of || []).includes(n.kind) : !F.isA(n.kind, v.of)) continue;
    const a = answer(world, v, n); if (a && v.missing || !a && v.silent === '') continue;
    out.set(n, a ? { yes: true, text: told(a[0]) + (a[1] === n ? '' : ` (from “${a[1].name}”)`) } : { yes: false, text: v.silent ?? 'says nothing yet' });
  }
  return out;
}

function* walk(n) { yield n; for (const k of n.kids) yield* walk(k); }

function answer(world, v, n) {
  for (let a = n; a; a = v.above ? a.up : null) {
    if (!a.concept) continue;
    for (const f of v.look || []) {
      if (!none(a.data[f])) return [a.data[f], a];
      const L = Object.keys(a.scope.forms.links).flatMap(l => listed(a.data[l])).filter(table).flatMap(x => listed(x[f])); if (L.length) return [L, a];
    }
    if (v.words?.length) { const L = withWords(v.words, a); if (L.length) return [L, a]; }
    if (v.back) { const L = [...new Set([...walk(world.root)].filter(k => k.links.some(l => l.name === v.back && l.to === a)).map(k => k.name))]; if (L.length) return [L, a]; }
  }
  return null;
}

function withWords(words, n) {
  const rx = new RegExp('(?:^|[^\\p{L}\\p{N}_])(?:' + words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\p{L}\\p{N}_])', 'iu')          // no look behind: Safari before 16.4 doesn't know it, and the whole map would stay empty
   , L = [];
  const lines = v => table(v) ? Object.entries(v).flatMap(([a, b]) => lines(b).map(x => `${a}: ${x}`)) : Array.isArray(v) ? v.flatMap(lines) : [String(v)];
  for (const [f, v] of Object.entries(n.data)) if (!['is', 'draw', 'name'].includes(f)) L.push(...lines(v).filter(x => rx.test(x)));
  for (const [f, t] of n.found ? [] : n.texts) if (f.endsWith('.md')) L.push(...t.replace(/([.!?]) /g, '$1\n').split('\n').filter(x => rx.test(x)));
  return L.map(bare);
}
