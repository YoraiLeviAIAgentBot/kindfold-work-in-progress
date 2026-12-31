// fromGitHub against a GitHub that is made up here: nothing is asked for real, and the token is no token
import assert from 'node:assert/strict';
import { fromGitHub } from '../map/files.js';
const C = 'c'.repeat(40), A = 'a'.repeat(40), B = 'b'.repeat(40), TOKEN = 'made_up_1234', api = 'https://api.github.com/repos/one/thing', R = (b, status = 200, headers = {}) => new Response(b, { status, headers });
let asked = [], now = 0, most = 0;
const hub = own => { asked = []; now = most = 0; globalThis.fetch = async (url, o = {}) => { asked.push([url, o]); most = Math.max(most, ++now); await new Promise(f => setTimeout(f, 2)); now--; const x = own(url, o); if (x instanceof Error) throw x; return x; }; };
const tree = n => JSON.stringify({ tree: [{ path: 'a b.md', type: 'blob', mode: '100644', size: 3, sha: A }, { path: 'raw', type: 'blob', mode: '100644', size: 1, sha: B }, ...Array.from({ length: n }, (_, i) => ({ path: 'n' + i, type: 'blob', mode: '100644', size: 3, sha: A }))] });
const good = url => url === `${api}/commits/HEAD` ? R(C) : url === `${api}/git/trees/${C}?recursive=1` ? R(tree(40)) : url === `${api}/git/blobs/${A}` ? R('hé\n') : url === `${api}/git/blobs/${B}` ? R(new Uint8Array([255])) : url.startsWith('https://raw.githubusercontent.com/') ? R('hé\n') : R('', 404);
const fails = async (own, opts) => { hub(own); let e; await fromGitHub('one/thing', opts).catch(x => { e = x; }); assert(e, 'it should have failed'); assert(!e.message.includes(TOKEN) && !JSON.stringify(e).includes(TOKEN)); return e; };

hub(good); let f = await fromGitHub('one/thing', { token: ` ${TOKEN}\n` });
assert.equal(f.at, `github:one/thing@${C}`); assert.equal(await f.text('a b.md'), 'hé\n'); await assert.rejects(f.text('raw'), /not UTF-8/); await assert.rejects(f.text('else'), /is not there/); await Promise.all(f.list.filter(x => x.path[0] === 'n').map(x => f.text(x.path)));
assert(most <= 12, `${most} at once`); assert.equal(asked.length, 44); assert(!JSON.stringify(f).includes(TOKEN));
for (const [url, o] of asked) { assert(url.startsWith('https://api.github.com/') && !url.includes(TOKEN), url); assert.equal(o.headers.Authorization, 'Bearer ' + TOKEN); assert.deepEqual([o.redirect, o.cache, o.credentials], ['error', 'no-store', 'omit']); }

hub(good); f = await fromGitHub('one/thing'); await f.text('a b.md'); assert.match(asked.at(-1)[0], /^https:\/\/raw\./); for (const [, o] of asked) assert(!o.headers?.Authorization);          // without one all is as before

for (const [status, opts, word] of [[404, {}, /or it is private/], [401, { token: TOKEN }, /mistyped, expired/], [403, { token: TOKEN }, /Contents: Read-only/], [404, { token: TOKEN }, /does not reach/]]) { const e = await fails(() => R('', status), opts); assert.match(e.message, word); assert.equal(e.private, true); assert.equal(asked.length, 1); }
for (const token of ['two words', 'a\nb', 'ü']) { assert.equal((await fails(good, { token })).private, true); assert.equal(asked.length, 0); }
let e = await fails(() => R('', 422), { token: TOKEN, branch: 'none' }); assert.match(e.message, /has no none/); assert(!e.private);
for (const status of [403, 429]) { e = await fails(() => R('', status, { 'x-ratelimit-remaining': '0', 'x-ratelimit-reset': '1' }), { token: TOKEN }); assert.match(e.message, /no more questions with this token/); assert(!e.private); assert.equal(asked.length, 1); }          // jsDelivr never hears of it
e = await fails(() => new TypeError('redirect'), { token: TOKEN }); assert.match(e.message, /another name now/);
e = await fails(url => url.includes('jsdelivr') ? R('', 404) : R('', 403, { 'x-ratelimit-remaining': '0' }), {}); assert.match(e.message, /60 questions/); assert(asked.length > 1);
e = await fails(() => R('{"message":"You have exceeded a secondary rate limit"}', 403), { token: TOKEN }); assert.match(e.message, /in a minute/); assert(!e.private);
let bad = 2; hub((url, o) => url.includes('/blobs/') && bad-- > 0 ? R('', 502) : good(url, o)); f = await fromGitHub('one/thing', { token: TOKEN }); assert.equal(await f.text('a b.md'), 'hé\n'); assert.equal(asked.length, 5);          // a short failure is asked again
bad = 9; await assert.rejects(f.text('a b.md'), /answered 502/); assert.equal(asked.length, 8);
console.log('ok');
