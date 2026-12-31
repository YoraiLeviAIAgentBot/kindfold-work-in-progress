// The nesting map: one poster, boxes in boxes, drawn on one canvas. Zooming is distance and nothing else: at every distance the same things are drawn in the same places.
// Every box is as big as what is in it. The name of a box stands in a strip of its own, the larger the box, the larger its name, so the big regions can be read from afar; nothing lies over what is inside.
// How the inside of a box lies is said by the box itself: n.lay = "down", "right" or "bag".
import { readable } from './code.js';
const FONT = 'system-ui,-apple-system,"Segoe UI",sans-serif', MONO = 'ui-monospace,Menlo,Consolas,monospace', INK = '#16161a';
const HUES = ['#1f5fbf', '#0b6b3a', '#a63a00', '#6b2fa0', '#8a5a10', '#0a6f86', '#a3195b', '#4a5a12', '#55555f', '#b3261e'];
const MARK = { add: '#0b6b3a', edit: '#c77700', remove: '#b3261e', move: '#6b2fa0', note: '#1f5fbf' };
const T = 13, ROW = 1.32, WIDE = 82, COL = WIDE * T * .602 + 18;      // a text on the poster: the size of its signs, its rows, how many signs side by side, a column

export class NestingMap {
  constructor(canvas, on = {}) {
    this.c = canvas; this.g = canvas.getContext('2d'); this.ruler = document.createElement('canvas').getContext('2d'); this.on = on; this.world = null; this.here = null; this.names = null; this.told = null; this.list = [];
    this.wide = new Map(); this.cut = new Map(); this.pins = new Map(); this.asked = false; this.fly = null;
    new ResizeObserver(() => this.size()).observe(canvas); this.hands(); this.size();
  }

  // ---- where things lie: each box has its place (X, Y, w, h) and the scale of what is in it (z) on the poster, once and for all
  show(world) { this.world = world; this.sizes = null; this.here = null; this.pairs = null; this.names = null; this.pins = new Map(); this.told = null; this.ghosts = []; this.hue(world.root, null, 0); this.lay(); this.whole(false); }
  // the same folder read anew: one stays where one was, on the same box at the same size, as long as that box is still there
  swap(world) {
    if (!this.world || this.untouched) { const h = this.here; this.show(world); this.here = h && world.nodes.find(n => n.path === h.path) || null; return; }
    let n = this.around(); const cam = this.fly ? this.fly.b : this.cam, by = new Map(world.nodes.map(x => [x.path, x])), here = this.here, names = this.names; while (n.up && !by.has(n.path)) n = n.up;
    const a = this.box(n, cam); this.show(world); this.fly = null; this.fly = null; const b = this.box(by.get(n.path) || world.root, { x: 0, y: 0, s: 1 }), s = Math.sqrt(a.w * a.h / (b.w * b.h));
    this.cam = { s, x: a.x + a.w / 2 - (b.x + b.w / 2) * s, y: a.y + a.h / 2 - (b.y + b.h / 2) * s }; this.untouched = false; this.here = here && by.get(here.path) || null; this.names = names; this.hold(); this.draw();
  }
  size() {
    const r = this.c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 3), old = this.W;
    this.W = r.width; this.H = r.height; this.d = d; this.c.width = Math.round(r.width * d); this.c.height = Math.round(r.height * d);
    if (!this.world) return;
    if (!old || this.untouched) { this.lay(); this.whole(false); } else this.draw();
  }
  *each(n = this.world.root) { yield n; for (const k of n.kids) yield* this.each(k); }
  hue(n, c, i) {
    n.ink = n.colour || c || HUES[i % HUES.length]; n.deep = n.up ? n.up.deep + 1 : 0;
    this.inks(n);
  }
  inks(n) { n.kids.forEach((k, j) => this.hue(k, k.colour ? null : n === this.world.root ? HUES[j % HUES.length] : n.ink, j)); }     // each region of the map has a colour of its own, and what lies in it inherits it
  lay() { const r = this.world.root; this.big(r, this.W && this.H ? this.W / this.H : 1.4); this.put(r, 0, 0, 1); }
  text(n) {                                               // how many rows its text takes; a file is measured by its size, so that nothing moves when it is read
    if (n.file && n.dir === undefined && !n.concept || n.ghost && !n.texts?.length) return n.closed || n.file && !readable(n.file) ? 0 : Math.ceil((n.size || 0) / 30);
    if (n.rowsOf !== undefined) return n.rowsOf; let R = this.lines_of(n).length;           // counted once: what is read later is made to fit into the room kept for it
    if (n.concept && !n.got) { this.sizes ??= new Map(this.world.files.list.map(f => [f.path, f.size])); for (const f of new Set([n.file, ...(n.md || [])])) if (f && !/\.toml$/.test(f) && !n.kids.some(k => k.file === f) && !(n.texts || []).some(([t]) => f.endsWith(t))) R += Math.ceil((this.sizes.get(f) || 0) / 45); }
    return n.ghost ? R : n.rowsOf = R;
  }
  col(n) { const L = n.file && n.file === n.path && !n.concept ? null : this.lines_of(n); return (L?.length ? Math.min(WIDE, Math.max(26, L.wide)) : WIDE) * T * .602 + 18; }      // how wide a column of its text is: as its longest row
  // the size of a box: its strip, its text in columns, and the boxes inside it as they lie
  big(n, like = 1.3) {
    let R = this.text(n), z = 1; const col = this.col(n); const code = n.dir === undefined && !n.concept && n.kids.length; if (R > 1600) { z = Math.sqrt(1600 / R); }        // a very long text stands there whole, in smaller signs
    const own = code ? 0 : R, c = Math.max(1, Math.round(Math.sqrt(own * T * ROW * 1.25 / col)));
    const block = c => ({ w: (own < 7 && !n.kids.length ? Math.max(300, col * .62) : c * col) * z, h: Math.ceil(own / c) * T * ROW * z + 10, z, c, rx: 0, ry: 0 });
    n.own = own ? block(c) : { w: 0, h: 0, rx: 0, ry: 0 }; n.inner = 1; let iw = n.own.w, ih = n.own.h;
    if (n.kids.length) {
      for (const k of n.kids) this.big(k);
      const L = n.kids.filter(k => !k.ghost), G = n.kids.filter(k => k.ghost), flow = n.lay === 'down' || n.lay === 'right';
      if (flow || code) {
        const [kw, kh] = flow ? this.row(n, [...L, ...G]) : this.pack(n, [...L, ...G], like);
        if (code) { const a = Math.max(1, Math.round(Math.sqrt(R * T * ROW * 1.25 / col))), area = a * col * z * (Math.ceil(R / a) * T * ROW * z + 40) * 1.25; n.inner = Math.sqrt(area / (kw * kh)); }
        const top = own ? n.own.h + 14 : 0; for (const k of n.kids) k.ry += top; iw = Math.max(iw, kw * n.inner); ih = top + kh * n.inner;
      } else {                                              // a bag: the largest first, its own text at the top left, and of several widths the one that leaves the least empty
        const S = L.map((k, i) => [k, i]).sort((a, b) => b[0].h - a[0].h || a[1] - b[1]).map(x => x[0]); let best = null;
        for (const o of own ? [...new Set([1, c, c + 1, Math.ceil(c / 2)])].map(block) : [null]) { const r = this.pack(n, [...(o ? [o] : []), ...S, ...G], like); if (!best || r[2] < best[0][2]) best = [r, o]; }
        if (best[1]) { n.own = best[1]; } [iw, ih] = this.pack(n, [...(best[1] ? [n.own] : []), ...S, ...G], like);
      }
    }
    let w = Math.max(iw, n.kids.length ? 200 : 170), h = Math.max(ih, 6); const m = Math.max(9, Math.sqrt(w * h) * .012), says = n.says ? String(n.says).slice(0, 400) : '';
    // the name: as large as the box can bear, and never wider than it
    const px = Math.max(15, Math.min(Math.sqrt(w * h) * (n.kids.length ? .068 : .05), (w - 2 * m) * .94 / Math.max(1, this.long(n.name, 1, true)))), q = Math.max(T, px * .36), rows = n.rows ??= says ? Math.min(3, Math.ceil(this.long(says, q) / (w - 2 * m) * 1.08)) : n.concept || n.got || n.ghost ? 0 : 1;      // a file or folder that isn't read yet keeps a row free for its sentence
    n.head = { px, q, rows, h: px * 1.25 + rows * q * 1.3 + px * .22, m }; n.w = w + 2 * m; n.h = h + n.head.h + 2 * m;
    // a file keeps the size it had first: whatever is found in it later is made to fit, so no other box moves
    if (n.file && n.file === n.path && !n.concept) { if (!n.first) n.first = [n.w, n.h]; else if (n.kids.length) this.fit(n, ...n.first); else [n.w, n.h] = n.first; }
  }
  // one under the other, or one beside the other
  row(n, L) {
    const g = n.gap = this.gaps(L) * 2.4, d = n.lay === 'down'; let W = 0, H = 0;
    for (const k of L) if (d) { k.rx = 0; k.ry = H; H += k.h + g; W = Math.max(W, k.w); } else { k.ry = 0; k.rx = W; W += k.w + g; H = Math.max(H, k.h); }
    return d ? [W, H - g] : [W - g, H];
  }
  gaps(L) { return Math.max(12, Math.sqrt(L.reduce((s, k) => s + k.w * k.h, 0) / L.length) * .03); }
  // a bag: each where there is room, highest up and furthest left. Gives [width, height, how bad]
  pack(n, L, like) {
    const gap = n.gap = this.gaps(L), most = Math.max(...L.map(k => k.w)), area = L.reduce((s, k) => s + (k.w + gap) * (k.h + gap), 0), mid = Math.sqrt(area * like), tries = L.length > 700 ? [1.05] : L.length > 150 ? [.95, 1.1, 1.25] : [.6, .7, .8, .9, 1, 1.1, 1.2, 1.35, 1.5, 1.75]; let best = null; const seen = new Set();
    for (const f of tries) { const goal = Math.max(most, mid * f); if (seen.has(goal)) continue; seen.add(goal); const [w, h] = this.fill(L, goal, gap), r = w / h / like, bad = w * h * Math.max(r, 1 / r) ** .4; if (!best || bad < best[2]) best = [w, h, bad, goal]; }
    this.fill(L, best[3], gap); return best;
  }
  fill(L, goal, gap) {
    let W = 0, H = 0, S = [[0, 0, goal + gap]];            // the skyline: [from, how low, how wide]
    if (L.length > 700) { let x = 0, y = 0, row = 0; for (const k of L) { if (x && x + k.w > goal) { x = 0; y += row + gap; row = 0; } k.rx = x; k.ry = y; x += k.w + gap; row = Math.max(row, k.h); W = Math.max(W, x - gap); } return [W, y + row]; }
    for (const k of L) {
      const w = k.w + gap; let best = null;
      for (let i = 0; i < S.length; i++) { const x = S[i][0]; if (x + w > goal + gap + .01) break; let y = 0, left = w; for (let j = i; j < S.length && left > .01; j++) { y = Math.max(y, S[j][1]); left -= S[j][2]; } if (!best || y < best[1] - .01) best = [x, y]; }
      const [x, y] = best; k.rx = x; k.ry = y; W = Math.max(W, x + k.w); H = Math.max(H, y + k.h); const N = [];
      for (const [a, b, c] of S) { const e = a + c; if (e <= x + .01 || a >= x + w - .01) { N.push([a, b, c]); continue; } if (a < x) N.push([a, b, x - a]); if (e > x + w) N.push([x + w, b, e - x - w]); }
      N.push([x, y + k.h + gap, w]); N.sort((a, b) => a[0] - b[0]); S = []; for (const s of N) { const p = S[S.length - 1]; if (p && Math.abs(p[1] - s[1]) < .01) p[2] += s[2]; else S.push(s); }
    }
    return [W, H];
  }
  put(n, X, Y, z) {                                       // from sizes to places on the poster
    n.X = X; n.Y = Y; n.z = z; n.bw = n.w * z; n.bh = n.h * z; const { m, h } = n.head, x = X + m * z, y = Y + (h + m) * z;
    for (const k of n.kids) this.put(k, x + k.rx * n.inner * z, y + k.ry * n.inner * z, z * n.inner);
  }
  box(n, cam = this.cam) { return { x: cam.x + n.X * cam.s, y: cam.y + n.Y * cam.s, w: n.bw * cam.s, h: n.bh * cam.s }; }     // where a box is on the screen, whether it is in sight or not
  rootBox(cam = this.cam) { return this.box(this.world.root, cam); }
  all() { const r = this.world.root, s = Math.min((this.W - 16) / r.bw, (this.H - 16) / r.bh); return { s, x: (this.W - r.bw * s) / 2, y: Math.max(8, Math.min((this.H - r.bh * s) / 2, 60)) }; }

  // ---- going somewhere
  whole(soft = true) { if (!this.world) return; this.untouched = true; this.to(this.all(), soft); }
  go(n, soft = true) {
    const b = this.box(n, { x: 0, y: 0, s: 1 }), low = this.on.covered?.() || 0, up = 44, H = this.H - low - up, m = 12, s = Math.min((this.W - 2 * m) / b.w, (H - m) / b.h, 2.4 / n.z);
    this.untouched = !n.up; this.to(n.up ? { s, x: this.W / 2 - (b.x + b.w / 2) * s, y: up + (H - m) / 2 - (b.y + b.h / 2) * s } : this.all(), soft);
  }
  to(cam, soft) {
    if (!soft || !this.cam || matchMedia('(prefers-reduced-motion:reduce)').matches) { this.fly = null; this.cam = cam; this.draw(); return; }
    this.fly = { a: { ...this.cam }, b: cam, t: performance.now() }; this.draw();
  }
  step(now) {
    const f = this.fly; if (!f) return; const t = Math.min(1, (now - f.t) / 420), e = t < .5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2, s = f.a.s * (f.b.s / f.a.s) ** e, k = Math.abs(f.b.s - f.a.s) < 1e-9 * f.a.s ? e : (s - f.a.s) / (f.b.s - f.a.s);
    // the point under the middle moves evenly while the scale grows evenly in steps of times, so nothing jumps
    const w = q => ({ x: (this.W / 2 - q.x) / q.s, y: (this.H / 2 - q.y) / q.s }), p = w(f.a), q = w(f.b), u = f.b.s > f.a.s ? 1 - (1 - e) * f.a.s / s : e * f.b.s / s, X = p.x + (q.x - p.x) * u, Y = p.y + (q.y - p.y) * u;
    this.cam = t >= 1 ? f.b : { s, x: this.W / 2 - X * s, y: this.H / 2 - Y * s }; if (t >= 1) this.fly = null; else this.draw();
  }
  zoom(f, x = this.W / 2, y = this.H / 2) { if (!this.world) return; const s = Math.max(this.all().s * .5, Math.min(60, this.cam.s * f)); f = s / this.cam.s; this.untouched = false; this.fly = null; this.cam = { s, x: x - (x - this.cam.x) * f, y: y - (y - this.cam.y) * f }; this.draw(); }
  pan(dx, dy) { if (!this.world) return; this.untouched = false; this.fly = null; this.cam.x += dx; this.cam.y += dy; this.hold(); this.draw(); }
  hold() { const r = this.rootBox(), k = 60; this.cam.x = Math.min(this.W - k, Math.max(k - r.w, this.cam.x)); this.cam.y = Math.min(this.H - k, Math.max(k - r.h, this.cam.y)); }

  // the poster is laid out anew: what stood in the middle stays in the middle, at the same size
  stay(change) {
    if (!this.cam || this.untouched) { change(); this.whole(false); return; }
    const n = this.around(), a = this.box(n), s = this.cam.s; this.fly = null; change(); this.cam = { s, x: a.x - n.X * s, y: a.y - n.Y * s }; this.hold(); this.draw();
  }

  // ---- what the page asks for
  select(n) { this.here = n; this.pairs = null; this.draw(); }
  lines(names) { this.names = names && new Set(names); this.pairs = null; this.draw(); }
  // the answers to a question: Map node → {yes, text}. What lies around an answer stays bright, too, or one wouldn't see where it is
  answers(on) { this.told = on; this.path = on && new Set(); for (let n of on ? on.keys() : []) for (; n; n = n.up) this.path.add(n); this.draw(); }
  changed(n) { this.pairs = null; if (n) { n.cut = null; this.inks(n); if (n.kids.length && n.dir === undefined && !n.concept && n.w) { const { w, h } = n; this.big(n); if (!n.first) this.fit(n, w, h); this.put(n, n.X, n.Y, n.z); } } this.draw(); }
  // a file that was read keeps its place and size; what was found in it is made to fit there
  fit(n, w, h) { const { m, h: top } = n.head, W = w - 2 * m, H = h - top - 2 * m, kw = Math.max(...n.kids.map(k => k.rx + k.w)), kh = Math.max(...n.kids.map(k => k.ry + k.h)); n.inner = Math.min(W / kw, H / kh); n.w = w; n.h = h; }
  // proposed changes: what is new or moved gets a box of its own where it would lie; nothing else moves away from its place except its neighbours
  marks(list) {
    for (const g of this.ghosts || []) g.up.kids = g.up.kids.filter(k => k !== g);
    this.ghosts = []; this.pairs = null; this.list = list; this.pins = new Map(); const at = new Map(); for (const n of this.each()) at.set(n.path, n);
    for (const p of list) {
      let q = p.path; while (q && !at.has(q)) q = q.split('/').slice(0, -1).join('/');        // a change in a file that is no box of its own shows on the box around it
      const n = at.get(q) || this.world.root; if (p.do !== 'add') this.pins.set(n, this.pins.get(n) === 'edit' ? 'edit' : p.do === 'edit' || q === p.path ? p.do : 'edit');
      const to = p.do === 'add' ? p.path : p.do === 'move' ? p.to : null; if (!to) continue;
      let dir = to.split('/').slice(0, -1).join('/'); while (dir && !at.has(dir)) dir = dir.split('/').slice(0, -1).join('/');
      const up = at.get(dir) || this.world.root, g = { path: to, name: to.split('/').pop(), kind: p.do === 'add' ? 'proposed' : 'moved here', says: '', data: {}, texts: p.after ? [[to, p.after]] : [], size: p.after?.length || 0, dir: undefined, kids: [], up, links: [], ink: MARK[p.do], deep: up.deep + 1, ghost: true, from: p.do === 'move' ? n : null };
      up.kids = [...up.kids, g]; this.ghosts.push(g); this.pins.set(g, p.do); at.set(to, g);
    }
    this.stay(() => this.lay());
  }

  // ---- drawing
  draw() { if (this.asked) return; this.asked = true; requestAnimationFrame(t => { this.asked = false; if (this.world && this.W) { this.step(t); this.paint(); } }); }
  paint() {
    const g = this.g; g.setTransform(this.d, 0, 0, this.d, 0, 0); g.fillStyle = '#dfe3ea'; g.fillRect(0, 0, this.W, this.H);
    this.seen = []; this.want = []; this.one(this.world.root, this.rootBox(), 1); this.strings(); this.rings();
    this.on.moved?.(this.around());
    if (this.want.length) { const L = this.want.slice(0, 6); clearTimeout(this.later); this.later = setTimeout(() => { for (const n of L) if (!n.sent) { n.sent = true; Promise.resolve(n.load()).then(() => { n.got = true; this.changed(n); }, () => { n.failed = true; this.draw(); }); } }, 120); }
  }
  tint(c, k) { const n = parseInt(c.slice(1), 16), m = v => Math.round(v + (255 - v) * k); return `rgb(${m(n >> 16)},${m(n >> 8 & 255)},${m(n & 255)})`; }
  colour(c) { return /^#[0-9a-f]{6}$/i.test(c) ? c : '#55555f'; }
  one(n, r, veil) {
    if (r.x > this.W || r.y > this.H || r.x + r.w < 0 || r.y + r.h < 0) return;
    const g = this.g, ink = this.colour(n.ink), least = Math.min(r.w, r.h), pin = this.pins.get(n), said = this.told?.get(n), s = this.cam.s * n.z; if (this.told && !this.path.has(n) && !this.under_answer(n)) veil = Math.min(veil, .16);
    g.globalAlpha = veil; this.seen.push([n, r]);
    if (least < 2.5) { g.fillStyle = pin ? MARK[pin] : this.tint(ink, .55); g.fillRect(r.x, r.y, r.w, r.h); return; }                  // smaller than a grain: only its colour is left of it
    const x = Math.max(r.x, -20), y = Math.max(r.y, -20), w = Math.min(r.x + r.w, this.W + 20) - x, h = Math.min(r.y + r.h, this.H + 20) - y, R = Math.min(9, least * .05), line = Math.max(.4, Math.min(2.2, least * .012));
    g.beginPath(); if (R > 1.5 && g.roundRect) g.roundRect(x, y, w, h, R); else g.rect(x, y, w, h);
    g.fillStyle = this.tint(ink, n.kids.length ? (n.deep % 2 ? .84 : .91) : .965); g.fill(); g.lineWidth = pin ? Math.max(3, line) : line; g.strokeStyle = pin ? MARK[pin] : this.tint(ink, .2); if (n.ghost || pin === 'remove') g.setLineDash([7, 5]); g.stroke(); g.setLineDash([]);
    this.name(n, r, s, ink); if (n.own.h || n.dir === undefined && !n.kids.length) this.words(n, r, s, ink);
    if (n.kids.length > 1 && (n.lay === 'down' || n.lay === 'right')) this.way(n, s, ink);
    for (const k of n.kids) { this.one(k, this.box(k), veil); g.globalAlpha = veil; }
    if (said) this.answer(said, r);
  }
  // the strip with the name, the kind and the sentence: part of the poster like everything else
  name(n, r, s, ink) {
    const g = this.g, { px, q, rows, m } = n.head, p = px * s, l = r.x + m * s, w = r.w - 2 * m * s; if (p < 1.2 || r.y + n.head.h * s < 0) return; let y = r.y + (m * .7 + px * .62) * s, a = this.long(n.name, p, true);
    if (p < 3) { g.fillStyle = this.tint(ink, .25); g.fillRect(l, y - p * .25, Math.min(a, w), p * .5); return; }
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = ink; g.font = this.font(p, true); g.fillText(a > w * 1.01 ? this.short(n.name, p, w, true) : n.name, l, y);
    const k = Math.max(9, px * .4) * s, kind = String(n.kind || '').replace(/[_-]/g, ' '); if (k > 3 && kind && kind !== 'folder' && kind !== 'file' && a + this.long(kind, k) + k * 1.4 < w) { g.font = this.font(k); g.fillStyle = '#4a4a55'; g.fillText(kind, l + a + k, y + p * .12); }
    if (rows) { const f = q * s; y += (px * .55 + q * .75) * s; if (f < 3) { g.fillStyle = this.tint(ink, .5); for (let i = 0; i < rows; i++) g.fillRect(l, y - f * .25 + i * f * 1.3, w * (i === rows - 1 ? .7 : .97), f * .5); return; } g.font = this.font(f); g.fillStyle = INK; const L = n.said?.k === n.says + rows ? n.said.L : (n.said = { k: n.says + rows, L: this.wrap(String(n.says).slice(0, 400), q, n.w - 2 * m, rows) }).L; L.forEach((x, i) => g.fillText(x, l, y + i * f * 1.3)); }
  }
  // its text, whole, in columns; from afar the rows are only strokes, as on a real poster
  words(n, r, s, ink) {
    const g = this.g, { m, h: top } = n.head, x = r.x + (m + n.own.rx) * s, y = r.y + (top + m + n.own.ry) * s, W = (n.kids.length ? n.own.w : n.w - 2 * m) * s, H = (n.kids.length ? n.own.h : n.h - top - 2 * m) * s; if (y > this.H || y + H < 0 || x > this.W || x + W < 0 || H < 2) return;
    const L = this.lines_of(n); if (!L.length) { if (n.load && !n.got && !n.sent && r.w > 60) this.want.push(n); if (n.own.h) { g.fillStyle = this.tint(ink, .9); g.fillRect(x, y, W, H); } return; }
    if (H < 14) { g.fillStyle = this.tint(ink, .78); g.fillRect(x, y, W, H); return; }
    const per = Math.max(26, Math.min(WIDE, L.wide)) * .602 + 18 / T; let f = 0, c = 1; for (let k = 1; k < 90; k++) { const a = Math.min(W / k / per, H / Math.ceil(L.length / k) / ROW); if (k === 1 || a > f * 1.12 && Math.ceil(L.length / k) > 5) { f = a; c = k; } else if (a < f * .7) break; }
    f = Math.min(f, T * s * 1.5); const rows = Math.max(1, Math.floor(H / (f * ROW) + .01)), cw = f * per; c = Math.ceil(L.length / rows);
    if (f * ROW < .9) { g.fillStyle = this.tint(ink, .72); for (let j = 0; j < c; j++) g.fillRect(x + j * cw, y, cw * .72, Math.min(rows, L.length - j * rows) * f * ROW); return; }
    g.font = this.font(f, false, true); g.textAlign = 'left'; g.textBaseline = 'top'; g.fillStyle = f < 3.2 ? this.tint(ink, .5) : INK;
    for (let j = 0; j < c; j++) { const X = x + j * cw; if (X > this.W || X + cw < 0) continue; const from = Math.max(0, Math.floor(-y / (f * ROW))), to = Math.min(rows, Math.ceil((this.H - y) / (f * ROW))); for (let i = from; i < to; i++) { const t = L[j * rows + i]; if (!t) continue; const Y = y + i * f * ROW; if (f < 3.2) { const a = t.length - t.trimStart().length; g.fillRect(X + a * f * .6, Y + f * .3, (t.length - a) * f * .6, Math.max(.45, f * .5)); } else g.fillText(t, X, Y); } }
  }
  // small arrows between the boxes of a row or a column: it is read in this direction
  way(n, s, ink) {
    const g = this.g, d = n.lay === 'down', K = [...n.kids].sort((a, b) => d ? a.Y - b.Y : a.X - b.X), a = n.gap * n.inner * s * .3; if (a < 1) return; g.fillStyle = this.tint(ink, .1);
    for (let i = 1; i < K.length; i++) { const p = this.box(K[i - 1]), q = this.box(K[i]), x = d ? p.x + Math.min(p.w, q.w) / 2 : (p.x + p.w + q.x) / 2, y = d ? (p.y + p.h + q.y) / 2 : p.y + Math.min(p.h, q.h) / 2; g.beginPath(); if (d) { g.moveTo(x - a, y - a * .7); g.lineTo(x + a, y - a * .7); g.lineTo(x, y + a * .8); } else { g.moveTo(x - a * .7, y - a); g.lineTo(x - a * .7, y + a); g.lineTo(x + a * .8, y); } g.fill(); }
  }
  under_answer(n) { for (; n; n = n.up) if (this.told.has(n)) return true; return false; }
  // the answer as a stripe at the lower edge of its box
  answer(a, r) {
    const g = this.g, px = Math.max(9, Math.min(15, r.h * .1)), w = r.w - 8, c = a.yes ? '#0b6b3a' : '#b3261e', L = a.text && r.w > 60 && r.h > 34 ? this.wrap(a.text, px, w - 10, Math.max(1, Math.min(6, Math.floor(r.h * .42 / (px * 1.25)))), true) : [], h = L.length ? L.length * px * 1.25 + 7 : Math.max(3, Math.min(8, r.h * .12));
    g.fillStyle = c; g.fillRect(r.x + 2, r.y + r.h - h - 2, r.w - 4, h); g.fillStyle = '#fff'; g.font = this.font(px, true); g.textAlign = 'left'; g.textBaseline = 'middle'; L.forEach((l, i) => g.fillText(l, r.x + 9, r.y + r.h - h + 2 + px * (.62 + i * 1.25)));
  }
  font(px, bold, mono) { return `${bold ? '700 ' : ''}${px}px ${mono ? MONO : FONT}`; }
  long(s, px, bold) { const k = (bold ? 'b' : 'n') + s; let v = this.wide.get(k); if (v === undefined) { this.ruler.font = this.font(20, bold); v = this.ruler.measureText(s).width / 20; if (this.wide.size > 40000) this.wide.clear(); this.wide.set(k, v); } return v * px; }
  short(s, px, w, bold) { if (this.long(s, px, bold) <= w) return s; let a = 0, b = s.length; while (a < b) { const m = a + b + 1 >> 1; if (this.long(s.slice(0, m) + '…', px, bold) <= w) a = m; else b = m - 1; } return a > 1 ? s.slice(0, a).trimEnd() + '…' : ''; }
  wrap(s, px, w, most, bold) {
    const out = []; let line = '';
    for (const word of s.split(/\s+/)) { const t = line ? line + ' ' + word : word; if (this.long(t, px, bold) <= w || !line) { line = t; continue; } out.push(line); line = word; if (out.length === most) break; }
    if (out.length < most) out.push(line); else out[most - 1] = this.short(out[most - 1] + ' ' + line + ' …', px, w, bold);
    return out.map(l => this.short(l, px, w, bold));
  }
  said_by(n) {                                            // everything a box says beyond its name and its sentence: what its fields hold, and its texts
    if (!n.concept) return n.dir !== undefined ? [] : n.texts || [];
    const tell = (v, d = '') => Array.isArray(v) ? v.every(x => typeof x !== 'object') ? v.join(' · ') : v.map(x => '\n' + d + '  – ' + tell(x, d + '  ')).join('') : v && typeof v === 'object' ? Object.entries(v).map(([k, x]) => `${k.replace(/_/g, ' ')}: ${tell(x, d + '  ')}`).join(', ') : String(v);
    const F = Object.entries(n.data || {}).filter(([k, v]) => !['is', 'name', 'promise', 'order', 'draw', '_body'].includes(k) && v !== '' && v !== null).map(([k, v]) => `${k.replace(/_/g, ' ')}: ${tell(v)}`).join('\n');
    return [...(F ? [['', F]] : []), ...(n.texts || []).filter(([f]) => !/\.toml$/.test(f) && !n.kids.some(k => k.file && k.dir === undefined && k.name === f))];
  }
  lines_of(n) {                                           // its text, cut into lines of eighty signs
    const all = this.said_by(n), k = all.length + ':' + all.reduce((s, x) => s + x[1].length, 0); if (n.cut?.k === k) return n.cut.L; const L = [];
    for (const [f, t] of all) { if (all.length > 1 && f) L.push('── ' + f); for (let s of t.replace(/\t/g, '  ').split('\n')) { do { let c = s.length > WIDE ? s.lastIndexOf(' ', WIDE) : s.length; if (c < 40) c = Math.min(WIDE, s.length); L.push(s.slice(0, c)); s = s.slice(c).trimStart(); } while (s && L.length < 20000); if (L.length >= 20000) break; } }
    while (L.length && !L[L.length - 1].trim()) L.pop(); L.wide = L.reduce((m, l) => Math.max(m, l.length), 0); n.cut = { k, L }; return L;
  }

  // ---- what hangs together
  // each line runs to the very box, at every distance; lines that go the same way are drawn together along the boxes they leave and enter, so many of them stay readable
  strings() {
    const g = this.g, here = this.here, mine = n => { while (n) { if (n === here) return true; n = n.up; } return false; }; g.globalAlpha = 1;
    if (!here && !this.names && !(this.ghosts || []).length) return;
    if (!this.pairs) { this.pairs = []; for (const n of this.each()) for (const l of n.links) { const a = !!here && mine(n), b = !!here && mine(l.to), own = a !== b; if (own || this.names?.has(l.name)) this.pairs.push([n, l, own]); } }     // found once, placed anew in each frame
    const many = this.pairs.filter(p => !p[2]), own = this.pairs.filter(p => p[2]);
    if (many.length) { g.globalAlpha = Math.max(.25, Math.min(.8, 14 / Math.sqrt(many.length))); g.lineWidth = many.length > 400 ? 1 : 1.6; for (const [n, l] of many) this.along(n, l.to, this.colour(l.colour || '#16161a'), l.dashed); g.globalAlpha = 1; }
    for (const [n, l] of own.slice(0, 600)) this.string(this.box(n), this.box(l.to), this.colour(l.colour || '#16161a'), l.dashed, true, 1);
    for (const x of this.ghosts || []) if (x.from) this.string(this.box(x.from), this.box(x), MARK.move, true, true, 1);
  }
  along(a, b, c, dashed) {                                // bundled as Holten did it in 2006: through the middles of the boxes around them, pulled a little straight
    const g = this.g, U = [], D = []; let p = a, q = b; while (p.deep > q.deep) { U.push(p); p = p.up; } while (q.deep > p.deep) { D.push(q); q = q.up; } while (p !== q) { U.push(p); D.push(q); p = p.up; q = q.up; } if (!U.length || !D.length) return;
    const P = [...U, ...D.reverse()].map(n => { const r = this.box(n); return { x: r.x + r.w / 2, y: r.y + r.h / 2 }; }), A = P[0], Z = P[P.length - 1], N = P.length - 1, B = P.map((p, i) => ({ x: .82 * p.x + .18 * (A.x + (Z.x - A.x) * i / N), y: .82 * p.y + .18 * (A.y + (Z.y - A.y) * i / N) }));
    g.strokeStyle = c; g.setLineDash(dashed ? [6, 5] : []); g.beginPath(); g.moveTo(A.x, A.y); for (let i = 1; i < N; i++) { const e = i === N - 1 ? Z : { x: (B[i].x + B[i + 1].x) / 2, y: (B[i].y + B[i + 1].y) / 2 }; g.quadraticCurveTo(B[i].x, B[i].y, e.x, e.y); } if (N === 1) g.lineTo(Z.x, Z.y); g.stroke(); g.setLineDash([]); g.fillStyle = c; g.beginPath(); g.arc(Z.x, Z.y, 2.2, 0, 7); g.fill();
  }
  holds(a, b) { for (b = b.up; b; b = b.up) if (a === b) return true; return false; }
  string(a, b, c, dashed, own, n) {
    const g = this.g, A = { x: a.x + a.w / 2, y: a.y + a.h / 2 }, B = { x: b.x + b.w / 2, y: b.y + b.h / 2 }, edge = (r, m, o) => { const dx = o.x - m.x, dy = o.y - m.y, t = Math.min(dx ? r.w / 2 / Math.abs(dx) : 9, dy ? r.h / 2 / Math.abs(dy) : 9, 1); return { x: m.x + dx * t, y: m.y + dy * t }; };
    const p = edge(a, A, B), q = edge(b, B, A); if (Math.max(p.x, q.x) < 0 || Math.min(p.x, q.x) > this.W || Math.max(p.y, q.y) < 0 || Math.min(p.y, q.y) > this.H) return;
    const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, bend = Math.min(60, d * .16), mx = (p.x + q.x) / 2 - dy / d * bend, my = (p.y + q.y) / 2 + dx / d * bend, w = (own ? 2.6 : 1.4) + Math.min(6, Math.log2(n)), t = Math.atan2(q.y - my, q.x - mx), s = 6 + w * 1.6;
    g.globalAlpha = own ? 1 : .85; g.setLineDash([]); for (const [col, wide] of [['#fff', w + 3], [c, w]]) { if (col === c && dashed) g.setLineDash([9, 6]); g.beginPath(); g.moveTo(p.x, p.y); g.quadraticCurveTo(mx, my, q.x - Math.cos(t) * s * .7, q.y - Math.sin(t) * s * .7); g.strokeStyle = col; g.lineWidth = wide; g.stroke(); }
    g.setLineDash([]); g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(q.x - Math.cos(t - .42) * s * 1.5, q.y - Math.sin(t - .42) * s * 1.5); g.lineTo(q.x - Math.cos(t + .42) * s * 1.5, q.y - Math.sin(t + .42) * s * 1.5); g.closePath(); g.fillStyle = c; g.fill(); g.globalAlpha = 1;
    if (n > 1 && !own) { const x = (p.x + 2 * mx + q.x) / 4, y = (p.y + 2 * my + q.y) / 4, W = this.long(String(n), 13, true) + 12; g.beginPath(); if (g.roundRect) g.roundRect(x - W / 2, y - 10, W, 20, 10); else g.rect(x - W / 2, y - 10, W, 20); g.fillStyle = c; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke(); g.fillStyle = '#fff'; g.font = this.font(13, true); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, x, y + .5); g.textAlign = 'left'; }
  }
  rings() { if (!this.here) return; const r = this.box(this.here), g = this.g; g.globalAlpha = 1; for (const [c, w] of [['#16161a', 7], ['#ffc83d', 4]]) { g.strokeStyle = c; g.lineWidth = w; g.strokeRect(r.x - 2, r.y - 2, r.w + 4, r.h + 4); } }
  around() { let n = this.world.root; for (; ;) { const k = n.kids.find(k => { const r = this.box(k); return r.x <= this.W * .3 && r.y <= this.H * .3 && r.x + r.w >= this.W * .7 && r.y + r.h >= this.H * .7; }); if (!k) return n; n = k; } }
  under(x, y) { for (let i = this.seen.length - 1; i >= 0; i--) { const [n, r] = this.seen[i]; if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h && (Math.min(r.w, r.h) >= 24 || !n.up)) return n; } return null; }

  // ---- hands: one finger moves, two enlarge, a tap chooses, a second tap on the same box goes to it
  hands() {
    const c = this.c, F = new Map(), at = e => { const r = c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }; let way = 0, last = null, v = null; c.style.touchAction = 'none';
    c.addEventListener('pointerdown', e => { if (e.button) return; try { c.setPointerCapture(e.pointerId); } catch { /* that finger is gone already */ } F.set(e.pointerId, at(e)); this.glide = 0; if (F.size === 1) { way = 0; v = { x: 0, y: 0, t: e.timeStamp }; } else way = 99; });
    c.addEventListener('pointermove', e => {
      const a = F.get(e.pointerId); if (!a || !this.world) return; const b = at(e), dx = b.x - a.x, dy = b.y - a.y;
      if (F.size === 1) { way += Math.hypot(dx, dy); if (way < 6) return; F.set(e.pointerId, b); const dt = Math.max(1, e.timeStamp - v.t); v = { x: .7 * dx / dt + .3 * v.x, y: .7 * dy / dt + .3 * v.y, t: e.timeStamp }; this.pan(dx, dy); return; }
      const o = [...F].find(([i]) => i !== e.pointerId)[1], d = Math.hypot(a.x - o.x, a.y - o.y), n = Math.hypot(b.x - o.x, b.y - o.y); F.set(e.pointerId, b); if (d > 5) this.zoom(n / d, (b.x + o.x) / 2, (b.y + o.y) / 2); this.pan(dx / 2, dy / 2);
    });
    const up = e => {
      const a = F.get(e.pointerId); F.delete(e.pointerId); if (!a || F.size || !this.world) return;
      if (way >= 6) { if (way < 99 && e.type === 'pointerup' && e.timeStamp - v.t < 60 && Math.hypot(v.x, v.y) > .25) this.slide(v.x, v.y); return; }
      if (e.type !== 'pointerup') return; const n = this.under(a.x, a.y); if (!n) { this.select(null); this.on.onSelect?.(null); return; }
      // what the page shows for a box waits a moment: it could move or cover the box before the second tap of a double tap
      const again = last && last.n === n && e.timeStamp - last.t < 450; last = { n, t: e.timeStamp }; clearTimeout(this.telling); this.select(n); if (again) { last = null; this.go(n); this.on.onOpen?.(n); return; } this.telling = setTimeout(() => { if (this.here === n) this.on.onSelect?.(n); }, 280);
    };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    c.addEventListener('wheel', e => { if (!this.world) return; e.preventDefault(); const a = at(e), k = e.deltaMode === 1 ? 30 : e.deltaMode ? 400 : 1; if (e.shiftKey) { this.pan(-(e.deltaX || e.deltaY) * k, 0); return; } this.zoom(Math.exp(-Math.max(-240, Math.min(240, e.deltaY * k)) * (e.ctrlKey ? .01 : .0022)), a.x, a.y); }, { passive: false });
    let pinch = 1;                                          // two fingers on the trackpad of a Mac: Safari tells it in events of its own
    c.addEventListener('gesturestart', e => { e.preventDefault(); pinch = e.scale; }); c.addEventListener('gesturechange', e => { e.preventDefault(); if (this.world && !F.size && e.scale > 0) { const a = at(e); this.zoom(e.scale / pinch, a.x, a.y); } pinch = e.scale; });
    c.tabIndex = 0; c.addEventListener('keydown', e => { const k = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.key]; if (k) this.pan(...k); else if (e.key === '+' || e.key === '=') this.zoom(1.4); else if (e.key === '-') this.zoom(1 / 1.4); else if (e.key === '0') this.whole(); else if (e.key === 'Enter' && this.here) this.go(this.here); else if (e.key === 'Escape' || e.key === 'Backspace') { const u = (this.here || this.around()).up || this.world.root; this.select(u); this.on.onSelect?.(u); this.go(u); } else return; e.preventDefault(); });
  }
  slide(vx, vy) { const id = this.glide = Math.random(); let t = performance.now(); const f = n => { if (this.glide !== id) return; const dt = Math.min(40, n - t); t = n; vx *= .95 ** (dt / 16); vy *= .95 ** (dt / 16); this.pan(vx * dt, vy * dt); if (Math.hypot(vx, vy) > .02) requestAnimationFrame(f); }; requestAnimationFrame(f); }
}
