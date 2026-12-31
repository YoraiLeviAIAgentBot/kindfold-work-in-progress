// The nesting map: boxes in boxes, drawn on one canvas. Each box knows its place only relative to the box around it, so one can go as deep as one likes.
// A name stands large over a region as long as what lies in it is too small to read, and gives way to it when one comes closer.
const FONT = 'system-ui,-apple-system,"Segoe UI",sans-serif', MONO = 'ui-monospace,Menlo,Consolas,monospace', INK = '#16161a';
const HUES = ['#1f5fbf', '#0b6b3a', '#a63a00', '#6b2fa0', '#8a5a10', '#0a6f86', '#a3195b', '#4a5a12', '#55555f', '#b3261e'];
const MARK = { add: '#0b6b3a', edit: '#c77700', remove: '#b3261e', move: '#6b2fa0', note: '#1f5fbf' };
const LEAST = 34;                                         // so many pixels a box inside needs before it is shown with its name

export class NestingMap {
  constructor(canvas, on = {}) {
    this.c = canvas; this.g = canvas.getContext('2d'); this.ruler = document.createElement('canvas').getContext('2d'); this.on = on; this.world = null; this.here = null; this.names = null; this.told = null; this.list = [];
    this.wide = new Map(); this.cut = new Map(); this.pins = new Map(); this.asked = false; this.fly = null;
    new ResizeObserver(() => this.size()).observe(canvas); this.hands(); this.size();
  }

  // ---- where things lie
  show(world) { this.world = world; this.here = null; this.pairs = null; this.names = null; this.pins = new Map(); this.told = null; this.ghosts = []; this.hue(world.root, null, 0); this.shape(); this.whole(false); }
  size() {
    const r = this.c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 3), old = this.W;
    this.W = r.width; this.H = r.height; this.d = d; this.c.width = Math.round(r.width * d); this.c.height = Math.round(r.height * d);
    if (!this.world) return;
    if (!old || this.untouched) { this.shape(); this.whole(false); } else this.draw();
  }
  shape() { this.base = { w: this.W - 16, h: this.H - 16 }; for (const n of this.each()) n.at = null; }
  *each(n = this.world.root) { yield n; for (const k of n.kids) yield* this.each(k); }
  hue(n, c, i) {
    n.ink = n.colour || c || HUES[i % HUES.length]; n.deep = n.up ? n.up.deep + 1 : 0;
    this.inks(n);
  }
  inks(n) { n.kids.forEach((k, j) => this.hue(k, k.colour ? null : n === this.world.root ? HUES[j % HUES.length] : n.ink, j)); }     // each region of the map has a colour of its own, and what lies in it inherits it
  weight(n) {
    if (n.heft) return n.heft;
    n.heft = n.kids.length ? Math.max(1.2, n.kids.reduce((s, k) => s + this.weight(k), 0) ** .82) : 1 + Math.log2(1 + (n.size || 0) / 400) / 3;
    return n.heft;
  }
  strip(w, h, n) { if (n && !n.up) return (n.says ? 62 : 34) * h / this.base.h; return Math.min(.13 * Math.min(w, h) + .02 * h, .3 * h); }
  // the boxes inside, as even as they can be: rows and columns filled from the largest on (a squarified treemap), in parts of the box around them
  place(n, w, h) {
    const top = this.strip(w, h, n), gap = Math.min(w, h) * .018, X = gap, Y = top, IW = w - 2 * gap, IH = h - top - gap;
    const L = n.kids.map(k => ({ k, v: this.weight(k) })).sort((a, b) => (a.k.data?.order ?? 999) - (b.k.data?.order ?? 999) || b.v - a.v), all = L.reduce((s, x) => s + x.v, 0), f = IW * IH / all;
    let x = X, y = Y, rw = IW, rh = IH, row = [];
    const worst = (R, side) => { const s = R.reduce((a, r) => a + r.v * f, 0); return Math.max(...R.map(r => { const a = r.v * f, t = s / side, l = a / t; return Math.max(t / l, l / t); })); };
    const lay = () => {
      const s = row.reduce((a, r) => a + r.v * f, 0), flat = rw >= rh; let p = flat ? y : x; const t = s / (flat ? rh : rw);
      for (const r of row) { const l = r.v * f / t, b = flat ? [x, p, t, l] : [p, y, l, t]; p += l; const g = Math.min(gap, b[2] * .1, b[3] * .1) / 2; r.k.at = { x: (b[0] + g) / w, y: (b[1] + g) / h, w: (b[2] - 2 * g) / w, h: (b[3] - 2 * g) / h }; }
      if (flat) { x += t; rw -= t; } else { y += t; rh -= t; } row = [];
    };
    for (const r of L) { const side = Math.min(rw, rh); if (row.length && worst([...row, r], side) > worst(row, side)) lay(); row.push(r); }
    if (row.length) lay();
  }
  inside(r, k) { return { x: r.x + k.at.x * r.w, y: r.y + k.at.y * r.h, w: k.at.w * r.w, h: k.at.h * r.h }; }
  rootBox(cam = this.cam) { return { x: cam.x, y: cam.y, w: this.base.w * cam.s, h: this.base.h * cam.s }; }
  box(n, cam) {                                           // where a box is on the screen, whether it is drawn or not
    if (!n.up) return this.rootBox(cam);
    const r = this.box(n.up, cam); if (!n.at) this.place(n.up, r.w, r.h); return this.inside(r, n);
  }

  // ---- going somewhere
  whole(soft = true) { if (!this.world) return; this.untouched = true; this.to({ x: 8, y: 8, s: 1 }, soft); }
  go(n, soft = true) {
    const b = this.box(n, { x: 0, y: 0, s: 1 }), low = this.on.covered?.() || 0, up = 44, H = this.H - low - up, m = 12, s = Math.min((this.W - 2 * m) / b.w, (H - m) / b.h);
    this.untouched = !n.up; this.to(n.up ? { s, x: this.W / 2 - (b.x + b.w / 2) * s, y: up + (H - m) / 2 - (b.y + b.h / 2) * s } : { x: 8, y: 8, s: 1 }, soft);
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
  zoom(f, x = this.W / 2, y = this.H / 2) { if (!this.world) return; const s = Math.max(.5, Math.min(1e9, this.cam.s * f)); f = s / this.cam.s; this.untouched = false; this.fly = null; this.cam = { s, x: x - (x - this.cam.x) * f, y: y - (y - this.cam.y) * f }; this.draw(); }
  pan(dx, dy) { if (!this.world) return; this.untouched = false; this.fly = null; this.cam.x += dx; this.cam.y += dy; this.hold(); this.draw(); }
  hold() { const r = this.rootBox(), k = 60; this.cam.x = Math.min(this.W - k, Math.max(k - r.w, this.cam.x)); this.cam.y = Math.min(this.H - k, Math.max(k - r.h, this.cam.y)); }

  // ---- what the page asks for
  select(n) { this.here = n; this.pairs = null; this.draw(); }
  lines(names) { this.names = names && new Set(names); this.pairs = null; this.draw(); }
  // the answers to a question: Map node → {yes, text}. What lies around an answer stays bright, too, or one wouldn't see where it is
  answers(on) { this.told = on; this.path = on && new Set(); for (let n of on ? on.keys() : []) for (; n; n = n.up) this.path.add(n); this.draw(); }
  changed(n) { this.pairs = null; if (n) { n.heft = 0; for (const k of n.kids) k.at = null; this.inks(n); } this.draw(); }
  // proposed changes: what is new or moved gets a box of its own where it would lie; nothing else moves away from its place except its neighbours
  marks(list) {
    for (const g of this.ghosts || []) { g.up.kids = g.up.kids.filter(k => k !== g); for (const k of g.up.kids) k.at = null; }
    this.ghosts = []; this.pairs = null; this.list = list; this.pins = new Map(); const at = new Map(); for (const n of this.each()) at.set(n.path, n);
    for (const p of list) {
      let q = p.path; while (q && !at.has(q)) q = q.split('/').slice(0, -1).join('/');        // a change in a file that is no box of its own shows on the box around it
      const n = at.get(q) || this.world.root; if (p.do !== 'add') this.pins.set(n, this.pins.get(n) === 'edit' ? 'edit' : p.do === 'edit' || q === p.path ? p.do : 'edit');
      const to = p.do === 'add' ? p.path : p.do === 'move' ? p.to : null; if (!to) continue;
      let dir = to.split('/').slice(0, -1).join('/'); while (dir && !at.has(dir)) dir = dir.split('/').slice(0, -1).join('/');
      const up = at.get(dir) || this.world.root, g = { path: to, name: to.split('/').pop(), kind: p.do === 'add' ? 'proposed' : 'moved here', says: '', data: {}, texts: p.after ? [[to, p.after]] : [], size: 400, kids: [], up, links: [], ink: MARK[p.do], deep: up.deep + 1, ghost: true, from: p.do === 'move' ? n : null };
      up.kids = [...up.kids, g]; for (const k of up.kids) k.at = null; this.ghosts.push(g); this.pins.set(g, p.do); at.set(to, g);
    }
    this.draw();
  }

  // ---- drawing
  draw() { if (this.asked) return; this.asked = true; requestAnimationFrame(t => { this.asked = false; if (this.world && this.W) { this.step(t); this.paint(); } }); }
  paint() {
    const g = this.g; g.setTransform(this.d, 0, 0, this.d, 0, 0); g.fillStyle = '#dfe3ea'; g.fillRect(0, 0, this.W, this.H);
    this.seen = []; this.want = []; this.one(this.world.root, this.rootBox(), 1, false); this.strings(); this.rings();
    this.on.moved?.(this.around());
    if (this.want.length) { const L = this.want.slice(0, 6); clearTimeout(this.later); this.later = setTimeout(() => { for (const n of L) if (!n.sent) { n.sent = true; Promise.resolve(n.load()).then(() => { n.got = true; this.changed(n); }, () => { n.failed = true; this.draw(); }); } }, 120); }
  }
  tint(c, k) { const n = parseInt(c.slice(1), 16), m = v => Math.round(v + (255 - v) * k); return `rgb(${m(n >> 16)},${m(n >> 8 & 255)},${m(n & 255)})`; }
  colour(c) { return /^#[0-9a-f]{6}$/i.test(c) ? c : '#55555f'; }
  one(n, r, veil, mute) {
    if (r.x > this.W || r.y > this.H || r.x + r.w < 0 || r.y + r.h < 0) return;
    const g = this.g, ink = this.colour(n.ink), least = Math.min(r.w, r.h), pin = this.pins.get(n); const said = this.told?.get(n); if (this.told && !this.path.has(n) && !this.under_answer(n)) veil = Math.min(veil, .16);
    g.globalAlpha = veil; if (!mute) this.seen.push([n, r]);
    if (least < 3 || mute && least < 12 && !pin) { g.fillStyle = this.tint(ink, .6); g.fillRect(r.x, r.y, r.w, r.h); return; }
    const x = Math.max(r.x, -20), y = Math.max(r.y, -20), w = Math.min(r.x + r.w, this.W + 20) - x, h = Math.min(r.y + r.h, this.H + 20) - y, R = least < 14 ? 1 : Math.min(9, least * .06);
    g.beginPath(); if (R > 2 && g.roundRect) g.roundRect(x, y, w, h, R); else g.rect(x, y, w, h);
    g.fillStyle = this.tint(ink, n.kids.length ? (n.deep % 2 ? .86 : .92) : .96); g.fill(); g.lineWidth = pin ? 3 : least < 40 ? 1 : 1.6; g.strokeStyle = pin ? MARK[pin] : this.tint(ink, least < 40 ? .45 : .15); if (n.ghost || pin === 'remove') g.setLineDash([7, 5]); g.stroke(); g.setLineDash([]);
    if (least < 9) return;
    const near = n.kids.length ? Math.sqrt(r.w * r.h / n.kids.length) : 0, open = n.kids.length && near > LEAST && least > 70;
    if (n.kids.length && near > 7) { if (!n.kids[0].at || n.kids.some(k => !k.at)) this.place(n, r.w, r.h); for (const k of n.kids) this.one(k, this.inside(r, k), open ? veil : veil * .4, mute || !open); g.globalAlpha = veil; }
    if (mute) return;
    if (open) this.head(n, r, ink); else if (!n.kids.length && least > 90 && r.w > 130) this.leaf(n, r, ink); else this.over(n, r, ink);
    if (said) this.answer(said, r);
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
  // the name in the strip above the boxes inside; it stays in sight while the box is only partly on the screen
  head(n, r, ink) {
    const g = this.g, t = this.strip(r.w, r.h, n), px = Math.max(9, Math.min(24, t * .58)), l = Math.max(r.x, 0) + Math.min(10, r.w * .03), w = Math.min(r.x + r.w, this.W) - l - 6; if (r.y + t < 0 || w < 24) return;
    g.fillStyle = this.tint(ink, -.0); g.font = this.font(px, true); g.textBaseline = 'middle'; g.textAlign = 'left';
    const more = n.says && t > 46, y = r.y + (more ? Math.min(t * .32, 26) : t / 2), s = this.short(n.name, px, w, true); g.fillText(s, l, y);
    const e = l + this.long(s, px, true) + 9, k = Math.max(9, px * .58); g.font = this.font(k); g.fillStyle = '#4a4a55'; if (s && n.kind && n.kind !== 'folder' && l + w - e > 50) g.fillText(this.short(n.kind.replace(/[_-]/g, ' '), k, l + w - e), e, y + px * .1);
    if (more) { const q = Math.max(11, Math.min(16, t * .2)), top = y + px * .7, lines = Math.max(1, Math.floor((r.y + t - top) / (q * 1.3))); g.font = this.font(q); g.fillStyle = INK; this.wrap(n.says, q, w, lines).forEach((x, i) => g.fillText(x, l, top + q * (.65 + i * 1.3))); }
  }
  // the name across the whole region
  over(n, r, ink) {
    const g = this.g, w = r.w * .92, h = r.h * .9; if (w < 22 || h < 9) return;
    let best = null, first = '';
    for (const px of [30, 25, 21, 18, 15, 13, 11, 9]) { const most = Math.floor(h / (px * 1.15)); if (!most) continue; const L = this.wrap(n.name, px, w, Math.min(most, 4), true); if (!L.some(l => !l || l.endsWith('…'))) { best = [px, L]; break; } const some = L.filter(Boolean); if (some.length && L[0] && px <= 13) first = [px, some]; }
    best ||= first; if (!best) return; const [px, L] = best, y = r.y + r.h / 2 - (L.length - 1) * px * .575;
    g.font = this.font(px, true); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    L.forEach((l, i) => { if (n.kids.length) { g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = px * .28; g.strokeText(l, r.x + r.w / 2, y + i * px * 1.15); } g.fillStyle = ink; g.fillText(l, r.x + r.w / 2, y + i * px * 1.15); }); g.textAlign = 'left';
  }
  // the innermost box: name, sentence, and its text, in as many columns as let the whole of it fit; so it is seen at once and read when one comes closer
  leaf(n, r, ink) {
    const g = this.g, m = r.w * .025, px = Math.max(10, Math.min(24, r.h * .1)), l = Math.max(r.x + m, 6), w = Math.min(r.x + r.w - m, this.W) - l; let y = r.y + m + px * .6;
    if (w > 30) {
      g.textBaseline = 'middle'; g.font = this.font(px, true); g.fillStyle = ink; const s = this.short(n.name, px, w, true); g.fillText(s, l, y);
      const e = l + this.long(s, px, true) + 9, k = Math.max(9, px * .58); if (l + w - e > 50) { g.font = this.font(k); g.fillStyle = '#4a4a55'; g.fillText(this.short((n.kind || '').replace(/[_-]/g, ' '), k, l + w - e), e, y + px * .1); }
      y += px * .8; const q = Math.max(11, Math.min(16, r.h * .055)); if (n.says) { g.font = this.font(q); g.fillStyle = INK; for (const x of this.wrap(n.says, q, w, Math.max(1, Math.floor(r.h * .34 / (q * 1.3))))) { g.fillText(x, l, y + q * .65); y += q * 1.3; } }
    }
    const T = this.lines_of(n); if (!T.length) { if (n.load && !n.got && !n.sent && r.w > 200) this.want.push(n); else if (n.load && !n.failed && n.sent && !n.got) { g.fillStyle = '#4a4a55'; g.font = this.font(12); g.fillText('loading …', l, y + 12); } return; }
    const top = Math.max(y, r.y + r.h * .02) + r.h * .02, H = r.y + r.h - m - top, W = r.w - 2 * m; if (H < 12) return;
    let f = 0, c = 1; for (c = 1; c < 60; c++) { const a = Math.min(W / c / 50, H / Math.ceil(T.length / c) / 1.32); if (a > f) f = a; else if (a < f * .8) break; }
    f = Math.min(f, Math.max(15, r.w * .02)); const rows = Math.max(1, Math.floor(H / (f * 1.32))); c = Math.ceil(T.length / rows); const cw = Math.max(W / c, f * 50);
    if (f < .7) return; g.save(); g.beginPath(); g.rect(Math.max(r.x + m, 0), Math.max(top, 0), Math.min(W, this.W), Math.min(H, this.H)); g.clip();
    g.font = this.font(f, false, true); g.fillStyle = f < 4 ? this.tint(ink, .55) : INK; g.textBaseline = 'top';
    for (let j = 0; j < c; j++) { const X = r.x + m + j * cw; if (X > this.W || X + cw < 0) continue; const from = Math.max(0, Math.floor(-top / (f * 1.32))), to = Math.min(rows, Math.ceil((this.H - top) / (f * 1.32))); for (let i = from; i < to; i++) { const s = T[j * rows + i]; if (!s) continue; const Y = top + i * f * 1.32; if (f < 4) { const a = s.length - s.trimStart().length; g.fillRect(X + a * f * .6, Y + f * .3, Math.max(0, s.length - a) * f * .6, Math.max(.5, f * .55)); } else g.fillText(s, X, Y); } }
    g.restore();
  }
  lines_of(n) {                                           // its text, cut into lines of eighty signs
    const all = n.texts || [], k = all.length + ':' + (all[0]?.[1]?.length || 0); if (n.cut?.k === k) return n.cut.L; const L = [];
    for (const [f, t] of all) { if (all.length > 1) L.push('── ' + f); for (let s of t.replace(/\t/g, '  ').split('\n')) { do { let c = s.length > 80 ? s.lastIndexOf(' ', 80) : s.length; if (c < 40) c = Math.min(80, s.length); L.push(s.slice(0, c)); s = s.slice(c).trimStart(); } while (s && L.length < 4000); if (L.length >= 4000) break; } }
    while (L.length && !L[L.length - 1].trim()) L.pop(); n.cut = { k, L }; return L;
  }

  // ---- what hangs together
  // seen from afar the lines run from region to region, as one with their number; closer by they part. The lines of the chosen box always go to the very box
  end(n, other, least) { while (n.up && !this.holds(n.up, other)) { const b = this.box(n); if (Math.min(b.w, b.h) >= least) break; n = n.up; } return n; }
  strings() {
    const g = this.g, here = this.here, mine = n => { while (n) { if (n === here) return true; n = n.up; } return false; }, D = new Map(); g.globalAlpha = 1;
    if (!here && !this.names) return;
    if (!this.pairs) { this.pairs = []; for (const n of this.each()) for (const l of n.links) { const a = !!here && mine(n), b = !!here && mine(l.to), own = a !== b; if (own || this.names?.has(l.name)) this.pairs.push([n, l, own]); } }     // found once, placed anew in each frame
    for (const [n, l, own] of this.pairs) {
      const p = this.end(n, l.to, own ? 16 : 100), q = this.end(l.to, n, own ? 16 : 100); if (p === q || this.holds(p, q) || this.holds(q, p)) continue;
      const k = p.i + '>' + q.i + l.name + (p.path + q.path), o = D.get(k); if (o) { o.n++; o.own ||= own; } else D.set(k, { p, q, l, n: 1, own });
    }
    for (const e of [...D.values()].sort((a, b) => a.own - b.own).slice(-600)) this.string(this.box(e.p), this.box(e.q), this.colour(e.l.colour || '#16161a'), e.l.dashed, e.own, e.n);
    for (const x of this.ghosts || []) if (x.from) this.string(this.box(x.from), this.box(x), MARK.move, true, true, 1);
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
  around() { let n = this.world.root; for (; ;) { const k = n.kids.find(k => { if (!k.at) return false; const r = this.box(k); return r.x <= this.W * .3 && r.y <= this.H * .3 && r.x + r.w >= this.W * .7 && r.y + r.h >= this.H * .7; }); if (!k) return n; n = k; } }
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
