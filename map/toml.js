// TOML 1.0, as Python's tomllib reads it: a table is an object without a prototype, so no word in a file can touch the program.
// Dates stay text in a When; numbers are numbers.

export class When { constructor(text) { this.text = text; } toString() { return this.text; } toJSON() { return this.text; } }
export const table = o => Object.assign(Object.create(null), o);
export const isTable = x => x !== null && typeof x === 'object' && !Array.isArray(x) && !(x instanceof When);

const BARE = /[A-Za-z0-9_-]+/y, DATE = /\d{4}-\d\d-\d\d(?:[Tt ]\d\d:\d\d:\d\d(?:\.\d+)?(?:[Zz]|[+-]\d\d:\d\d)?)?|\d\d:\d\d:\d\d(?:\.\d+)?/y,
  FLOAT = /[+-]?(?:0|[1-9](?:_?\d)*)(?:\.\d(?:_?\d)*(?:[eE][+-]?\d(?:_?\d)*)?|[eE][+-]?\d(?:_?\d)*)|[+-]?(?:inf|nan)/y,
  INT = /0x[\da-fA-F](?:_?[\da-fA-F])*|0o[0-7](?:_?[0-7])*|0b[01](?:_?[01])*|[+-]?(?:0|[1-9](?:_?\d)*)/y,
  ESC = { b: '\b', t: '\t', n: '\n', f: '\f', r: '\r', '"': '"', '\\': '\\' };

export function toml(src) {
  const s = src.replace(/\r\n/g, '\n'), root = table(), named = new Set(), shut = new Set(), dotted = new Set();     // named by a [header]; shut: written inline; dotted: made by a.b = …
  let i = 0, at = root;
  const no = w => { const L = s.slice(0, i).split('\n'); throw new SyntaxError(`${w} (line ${L.length}, column ${L[L.length - 1].length + 1})`); };
  const take = rx => { rx.lastIndex = i; const m = rx.exec(s); if (m) i += m[0].length; return m && m[0]; };
  const blank = () => { while (s[i] === ' ' || s[i] === '\t') i++; };
  const note = () => { if (s[i] === '#') while (i < s.length && s[i] !== '\n') { if (/[\x00-\x08\x0b-\x1f\x7f]/.test(s[i])) no('a control character in a comment'); i++; } };
  const gap = () => { for (; ;) { blank(); note(); if (s[i] === '\n') i++; else return; } };
  const end = () => { blank(); note(); if (i < s.length && s[i] !== '\n') no('expected the end of the line'); i++; };

  function word() { const q = s[i]; if (q === '"' || q === "'") return text(q, false); return take(BARE) ?? no('expected a name'); }
  function name() { const L = [word()]; for (blank(); s[i] === '.'; blank()) { i++; blank(); L.push(word()); } return L; }
  function text(q, many) {
    const long = many && s.startsWith(q.repeat(3), i); let o = ''; i += long ? 3 : 1;
    if (long && s[i] === '\n') i++;
    for (; ;) {
      const c = s[i];
      if (c === undefined || c === '\n' && !long) no('a text that does not end');
      if (long ? s.startsWith(q.repeat(3), i) : c === q) { i += long ? 3 : 1; for (let n = 0; long && n < 2 && s[i] === q; n++) { o += q; i++; } return o; }
      if (/[\x00-\x08\x0b-\x1f\x7f]/.test(c)) no('a control character in a text');
      if (c !== '\\' || q === "'") { o += c; i++; continue; }
      const e = s[++i];
      if (e in ESC) { o += ESC[e]; i++; }
      else if (e === 'u' || e === 'U') { const h = s.slice(i + 1, i += e === 'u' ? 5 : 9), n = /^[\da-fA-F]+$/.test(h) ? parseInt(h, 16) : NaN; if (!(n <= 0x10ffff) || n >= 0xd800 && n < 0xe000 || h.length !== (e === 'u' ? 4 : 8)) no('not a character'); o += String.fromCodePoint(n); }
      else if (long && /^[ \t]*\n/.test(s.slice(i, s.indexOf('\n', i) + 1))) { while (' \t\n'.includes(s[i]) && i < s.length) i++; }
      else no('an unknown \\ sign');
    }
  }
  function value() {
    const c = s[i]; let m;
    if (c === '"' || c === "'") return text(c, true);
    if (c === '[') {
      const L = []; i++;
      for (gap(); s[i] !== ']'; gap()) { L.push(value()); gap(); if (s[i] === ',') i++; else if (s[i] !== ']') no('expected , or ]'); }
      i++; shut.add(L); return L;
    }
    if (c === '{') {
      const t = table(), mine = new Set(); i++; blank();
      if (s[i] !== '}') for (; ;) { blank(); pair(t, mine); blank(); if (s[i] === ',') { i++; continue; } if (s[i] === '}') break; no('expected , or }'); }
      i++; shut.add(t); for (const x of mine) shut.add(x); return t;
    }
    if (s.startsWith('true', i)) { i += 4; return true; }
    if (s.startsWith('false', i)) { i += 5; return false; }
    if (m = take(DATE)) return new When(m);
    if (m = take(FLOAT)) { m = m.replace(/_/g, ''); return /inf$/.test(m) ? (m[0] === '-' ? -Infinity : Infinity) : Number(m.replace(/^\+/, '')); }
    if (m = take(INT)) return Number(m.replace(/_/g, '').replace(/^\+/, ''));
    no('not a value');
  }
  function pair(t, mine) {
    const L = name(), last = L.pop(); let o = t;
    for (const n of L) {
      if (!(n in o)) { o[n] = table(); mine.add(o[n]); }
      else if (!isTable(o[n]) || !mine.has(o[n]) || shut.has(o[n])) no(`${n} is there already`);
      o = o[n];
    }
    if (s[i] !== '=') no('expected ='); i++; blank();
    const v = value(); if (last in o) no(`${last} is there twice`); o[last] = v;
  }
  function header() {
    const many = s.startsWith('[[', i); i += many ? 2 : 1; blank();
    const L = name(); if (!s.startsWith(many ? ']]' : ']', i)) no('expected ]'); i += many ? 2 : 1;
    const last = L.pop(); let o = root;
    for (const n of L) { if (!(n in o)) o[n] = table(); o = o[n]; if (shut.has(o)) no(`${n} is closed`); if (Array.isArray(o)) o = o[o.length - 1]; if (!isTable(o)) no(`${n} is no table`); }
    if (many) { if (!(last in o)) o[last] = []; else if (!Array.isArray(o[last]) || shut.has(o[last])) no(`${last} is there already`); o[last].push(at = table()); }
    else { if (!(last in o)) o[last] = table(); at = o[last]; if (!isTable(at) || shut.has(at) || named.has(at) || dotted.has(at)) no(`${last} is there twice`); named.add(at); }
  }
  let mine = new Set();
  for (gap(); i < s.length; gap()) { if (s[i] === '[') { for (const x of mine) dotted.add(x); mine = new Set(); header(); } else pair(at, mine); end(); }
  return root;
}
