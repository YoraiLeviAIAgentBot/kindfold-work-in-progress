// Where the files come from: GitHub, or a folder of one's own computer. A folder with a .git in it shows its last commit, and what isn't committed beside it (git.js). Only reading; nothing is sent but the questions to GitHub.
//   Files = {name, at, start, list: [{path, size, mode?}], left: [path], wrong: [[path, what]], cut: was the list cut?, text(path) → Promise<string>}

export const CLOSED = new Set(['node_modules', '__pycache__', '.venv', 'venv', '.next', '.nuxt', '.cache', '.tox', '.mypy_cache', '.pytest_cache', '.gradle', '.terraform']);   // made by programs: one closed box each
import { fromGit } from './git.js';
export { fromLive } from './live.js';
const MOST = 60000, QUIET = () => { };

/** the exact text of a file, or an error: nothing is replaced and no first sign swallowed, or a patch would not fit */
export const exact = b => { try { return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(b); } catch { throw new Error('is not UTF-8 text'); } };
export const tidy = L => L.sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
export const shutAt = p => { const L = p.split('/'), i = L.findIndex(x => x === '.git' || CLOSED.has(x)); return i < 0 ? null : L.slice(0, i + 1).join('/'); };

/** owner/repo, or any address of a repository, branch or folder on github.com */
export function address(s) {
  const m = /^(?:(?:https?:\/\/)?(?:www\.)?github\.com\/)?([\w-]+)\/([\w.-]+?)(?:\.git)?(?:\/(?:tree|blob)\/([^/?#]+)(?:\/([^?#]*))?)?\/?(?:[?#].*)?$/.exec(String(s).trim());
  if (!m || /^\.+$/.test(m[2])) throw new Error('write owner/repository, or paste an address from github.com');
  const part = x => { try { return x && decodeURIComponent(x); } catch { return x; } };
  return { owner: m[1], repo: m[2], branch: part(m[3]), start: part((m[4] || '').replace(/\/$/, '')) };
}

/** token: a person's own, for a private repository. It lives in this call alone, goes to api.github.com and nowhere else, and stands in no error and no address. An error with private: true means that a (better) token could help */
export async function fromGitHub(where, { branch, token = '', say = QUIET } = {}) {
  const { owner, repo, branch: b, start } = address(where), O = `${owner}/${repo}`, ref = branch || b || 'HEAD';
  const locked = m => Object.assign(new Error(m), { private: true });
  token = String(token).trim(); if (token && !/^[\w.~+/=-]{1,1000}$/.test(token)) throw locked('This is no token of GitHub: it holds signs that no token has');
  const ask = async (url, accept) => {
    if (token && !url.startsWith('https://api.github.com/')) throw new Error('a token goes to GitHub alone');
    // with a token no answer may send us on to another address, and the browser keeps nothing of a private repository
    const r = await fetch(url, { headers: { ...(accept && { Accept: accept }), ...(token && { Authorization: 'Bearer ' + token }) }, credentials: 'omit', referrerPolicy: 'no-referrer', ...(token && { redirect: 'error', cache: 'no-store' }) }).catch(() => { throw new Error('GitHub could not be reached' + (token ? ', or the repository has another name now' : '')); });
    if (r.ok) return r;
    if (token && r.status === 401) throw locked('GitHub does not take this token: it is mistyped, expired or withdrawn');
    if ((r.status === 403 || r.status === 429) && (r.headers.get('x-ratelimit-remaining') === '0' || r.status === 429)) {
      const t = Number(r.headers.get('x-ratelimit-reset')) * 1000;
      throw Object.assign(new Error((token ? 'GitHub answers no more questions with this token for now' : 'GitHub answers about 60 questions an hour without a login, and they are used up') + (t ? `; again from ${new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : '') + '. A folder of your own computer opens at any time'), { used: true });
    }
    if (r.status === 422) throw new Error(`${O} has no ${ref}`);
    if (token && r.status === 403 && /rate limit/i.test(await r.text().catch(() => ''))) throw new Error('GitHub was asked too much at once; try again in a minute');
    if (token && r.status === 403) throw locked(`This token may not read the files of ${O}: it needs "Contents: Read-only" for it, and an organization may have to allow the token first`);
    if (r.status === 404) throw locked(token ? `This token does not reach ${O}: it was made for other repositories, an organization has not allowed it yet, or the name is wrong` : `${O}${ref === 'HEAD' ? '' : ' at ' + ref} is not there, or it is private`);
    if (r.status === 409) throw new Error(`${O} is empty`);
    throw Object.assign(new Error(`GitHub answered ${r.status}`), { again: r.status >= 500 });
  };
  const api = `https://api.github.com/repos/${owner}/${encodeURIComponent(repo)}`;
  try { return await direct(); } catch (x) { if (!x.used || token) throw x; return copy(O, ref, start, say).catch(() => { throw x; }); }

  async function direct() {
  const queue = []; let busy = 0;
  say(`asking GitHub for ${O} …`);
  const id = (await (await ask(`${api}/commits/${encodeURIComponent(ref)}`, 'application/vnd.github.sha')).text()).trim();
  if (!/^[0-9a-f]{40}$/.test(id)) throw new Error('GitHub gave no commit');
  say('fetching the list of files …');
  const t = await (await ask(`${api}/git/trees/${id}?recursive=1`)).json(), list = [], left = new Set(), wrong = [], ids = new Map();
  for (const x of t.tree) {
    const shut = shutAt(x.path);
    if (shut) { left.add(shut); continue; }
    if (x.type === 'commit') wrong.push([x.path, 'is another repository inside this one; it is not opened']);
    else if (x.mode === '120000') wrong.push([x.path, 'is a symbolic link; links are not followed']);
    else if (x.type === 'blob') { list.push({ path: x.path, size: x.size || 0, mode: x.mode }); ids.set(x.path, x.sha); }
  }
  if (t.truncated) { wrong.push(['', 'GitHub gave only a part of the list: the repository is too big for one answer']); say('only a part of the files: the repository is too big for one answer'); }
  return {
    name: repo, at: `github:${O}@${id}`, start: start || '', list: tidy(list), left: [...left], wrong, cut: !!t.truncated,
    async text(path) {
      if (token) {                                         // the other address for texts takes no token from a page
        const id = ids.get(path); if (!/^[0-9a-f]{40}$/.test(id)) throw new Error('is not there');
        while (busy >= 12) await new Promise(f => queue.push(f)); busy++;
        try {
          for (let n = 0; ; n++) {
            let r; try { r = await ask(`${api}/git/blobs/${id}`, 'application/vnd.github.raw+json'); } catch (x) { if (!x.again || n === 2) throw x; await new Promise(f => setTimeout(f, 400 * 2 ** n)); continue; }
            return exact(await r.arrayBuffer());
          }
        } finally { busy--; queue.shift()?.(); }
      }
      const u = `https://raw.githubusercontent.com/${owner}/${encodeURIComponent(repo)}/${id}/${path.split('/').map(encodeURIComponent).join('/')}`;
      for (let n = 0; ; n++) {
        const r = await fetch(u, { credentials: 'omit', referrerPolicy: 'no-referrer' }).catch(() => null);
        if (r?.ok) return exact(await r.arrayBuffer());
        if (n === 2 || r && r.status < 500 && r.status !== 429) throw new Error(r ? `GitHub answered ${r.status}` : 'could not be fetched');
        await new Promise(f => setTimeout(f, 400 * 2 ** n));
      }
    }
  };
  }
}

/** GitHub's questions are used up: the same public repository from jsDelivr, a free copy of what lies on GitHub. A commit or a release is exact there; its list of a branch can be old, so without a branch asked for it gives the latest release. */
async function copy(O, ref, start, say) {
  say(`GitHub's limit is reached; asking jsDelivr for its copy of ${O} …`);
  const id = /^[0-9a-f]{40}$/.test(ref), no = { credentials: 'omit', referrerPolicy: 'no-referrer' }, all = 'https://data.jsdelivr.com/v1/packages/gh/';
  const last = ref === 'HEAD' ? (await fetch(`${all}${O}/resolved`, no).then(r => r.json())).version : null, at = `${O}@${encodeURIComponent(last || ref)}`;
  const r = await fetch(`${all}${at}?structure=flat`, no); if (!r.ok) throw new Error(`jsDelivr answered ${r.status}`);
  const list = [], left = new Set(), wrong = id ? [] : [['', `GitHub's limit for this hour is used up. ` + (last ? `This is the latest release, ${last}, from jsDelivr` : 'This is the copy at jsDelivr; it can be older, so a change proposed on it may not fit')]];
  for (const { name, size } of (await r.json()).files) { const path = String(name).slice(1), shut = shutAt(path); if (shut) left.add(shut); else list.push({ path, size: Number(size) || 0 }); }
  return {
    name: O.split('/')[1], at: `github:${O}${id ? '@' + ref : ref === 'HEAD' ? '' : '/tree/' + encodeURIComponent(ref)}`, start: start || '', list: tidy(list), left: [...left], wrong, cut: false,
    async text(path) { const f = await fetch(`https://cdn.jsdelivr.net/gh/${at}/${path.split('/').map(encodeURIComponent).join('/')}`, no).catch(() => null); if (!f?.ok) throw new Error(f ? `jsDelivr answered ${f.status}` : 'could not be fetched'); return exact(await f.arrayBuffer()); }
  };
}

function own(name, found, left, wrong) {
  const by = new Map(found.map(f => [f.path, f.file]));
  return { name, at: 'folder:' + name, start: '', list: tidy(found.map(f => ({ path: f.path, size: f.file.size }))), left: [...left], wrong, async text(p) { const f = by.get(p); if (!f) throw new Error('is not there'); return exact(await f.arrayBuffer()); } };
}
const full = (found, wrong) => { if (found.length < MOST) return false; if (!wrong.length || wrong[wrong.length - 1][0] !== '') wrong.push(['', `only the first ${MOST} files are shown`]); return true; };

/** with git's eyes if there is a .git in it, else as it lies */
async function seen(dir, opts, plain) {
  let why; try { const f = await fromGit(dir, opts); if (f) return f; } catch (x) { why = x.message; }
  const f = await plain(); if (why) f.wrong.push(['.git', `can't be read here, so the folder is shown as it lies: ${why}`]); return f;
}

/** a folder chosen with showDirectoryPicker */
export function fromPicker(handle, { say = QUIET } = {}) {
  const dir = h => ({ async entries() { const o = new Map(); for await (const [n, k] of h.entries()) o.set(n, k.kind === 'directory' ? { dir: dir(k) } : { file: () => k.getFile() }); return o; } });
  const observe = async soon => { if (typeof FileSystemObserver === 'undefined') return null; const o = new FileSystemObserver(soon); await o.observe(handle, { recursive: true }); return () => o.disconnect(); };
  return seen(dir(handle), { name: handle.name, say, observe }, () => picked(handle, say));
}
async function picked(handle, say) {
  const found = [], left = new Set(), wrong = [];
  const walk = async (h, at) => {
    const jobs = [];
    for await (const [n, k] of h.entries()) {
      const p = at + n;
      if (full(found, wrong)) return;
      if (k.kind === 'directory') { if (n === '.git' || CLOSED.has(n)) left.add(p); else await walk(k, p + '/'); }
      else jobs.push(k.getFile().then(file => { found.push({ path: p, file }); if (found.length % 500 === 0) say(`${found.length} files …`); }, () => wrong.push([p, 'could not be opened'])));
    }
    await Promise.all(jobs);
  };
  await walk(handle, ''); return own(handle.name, found, left, wrong);
}

/** a folder chosen with <input type=file webkitdirectory> */
export async function fromInput(files, { say = QUIET } = {}) {
  const top = { E: new Map() }, dir = d => ({ async entries() { return d.E; } }); let git = false, name = 'folder';                 // a picture of one moment: the browser hands over the files as they are now
  for (const file of files) {
    const L = (file.webkitRelativePath || file.name).split('/'); if (L.length > 1) name = L.shift(); if (L[0] === '.git') git = true; const f = L.pop(); let d = top;
    for (const x of L) { let k = d.E.get(x); if (!k?.d) { const n = { E: new Map() }; k = { d: n, dir: dir(n) }; d.E.set(x, k); } d = k.d; } d.E.set(f, { file: async () => file });
  }
  return git ? seen(dir(top), { name, say }, () => handed(files)) : handed(files);
}
function handed(files) {
  const found = [], left = new Set(), wrong = []; let name = 'folder';
  for (const file of files) {
    const L = (file.webkitRelativePath || file.name).split('/'); if (L.length > 1) name = L.shift();
    const path = L.join('/'), shut = shutAt(path);
    if (shut) left.add(shut); else if (!full(found, wrong)) found.push({ path, file });
  }
  if (found.length && ![...files].some(f => f.webkitRelativePath)) wrong.push(['', 'this browser hands over single files, not a folder (Safari on an iPhone does since 18.4)']);
  return own(name, found, left, wrong);
}

/** a folder dropped on the page; to be called at once in the drop event, before anything is awaited */
export function fromDrop(data, { say = QUIET } = {}) {
  if (data.items.length === 1 && data.items[0].getAsFileSystemHandle) {                                 // Chrome: then it is as good as a chosen folder
    const h = data.items[0].getAsFileSystemHandle(), again = dropped(data, say); again.catch(() => { }); return h.then(h => h?.kind === 'directory' ? fromPicker(h, { say }) : again, () => again);
  }
  return dropped(data, say);
}
function dropped(data, say) {
  const tops = [...data.items].map(i => i.webkitGetAsEntry?.()).filter(Boolean), found = [], left = new Set(), wrong = [];
  const file = e => new Promise((y, n) => e.file(y, n)), some = r => new Promise((y, n) => r.readEntries(y, n));
  const walk = async (e, p) => {
    if (full(found, wrong)) return;
    if (e.isFile) { try { found.push({ path: p, file: await file(e) }); } catch { wrong.push([p, 'could not be opened']); } if (found.length % 500 === 0) say(`${found.length} files …`); return; }
    if (p && (e.name === '.git' || CLOSED.has(e.name))) { left.add(p); return; }
    const r = e.createReader(); for (let L; (L = await some(r)).length;) for (const k of L) await walk(k, p ? p + '/' + k.name : k.name);
  };
  return (async () => {
    if (!tops.length) throw new Error('that was no folder');
    if (tops.length === 1 && tops[0].isDirectory) { await walk(tops[0], ''); return own(tops[0].name, found, left, wrong); }
    for (const e of tops) await walk(e, e.name); return own('dropped', found, left, wrong);
  })();
}
