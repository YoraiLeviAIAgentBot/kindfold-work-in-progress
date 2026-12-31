# The map: who gives what to whom

The website opens any repository or folder in the browser and shows it as one nesting map. No server, no login, nothing to install. Plain JavaScript modules, no libraries. What was opened never leaves the browser.

## read.js: from files to a tree
- `fromGitHub("owner/repo", {branch, token, say})` → `Files`. With a `token` (typed in by the person, fine-grained, "Contents: Read-only") a private repository opens too: list and texts then come from `api.github.com` alone, no redirect is followed, nothing is cached, jsDelivr is never asked, and the token stands in no error, no address and no `Files`. An error with `private: true` means a (better) token could help. Without a token: The list comes from `api.github.com/repos/O/R/git/trees/BRANCH?recursive=1`, texts from `raw.githubusercontent.com`. `say(text)` reports progress.
- `fromPicker(handle)`, `fromInput(fileList)`, `fromDrop(dataTransfer)` → `Files`: a folder of one's own computer.
  With a `.git` in it (git.js reads it in the page, nothing is run) or through `kindfold open` (live.js), `Files` has more: `live` (the word of `kindfold open`, else true), `commit`, `changed: [{path, how: 'edit' | 'add' | 'remove' | 'move', to?, size?}]` against the last commit, `now(path)` → the text as it lies in the folder, and, if the browser can follow, `watch(fn)` → `stop()`: fn gets fresh `Files` after each change. What .gitignore names never appears; only a list of ignored files that lies outside the folder can't be seen by the page.
- `Files = {name, at, list: [{path, size}], cut, text(path) → Promise<string>}`; `at` = "github:owner/repo@COMMIT" (the full commit, and texts come from it, so a link shows the same tomorrow) or "folder:name". `text` gives the file exactly (bytes read as strict UTF-8, a BOM kept) and rejects what is no text. `cut` = true when GitHub sent only a part of the list; the page says so, and also that GitHub answers about 60 questions an hour without a login. Left out: `.git`, `node_modules`, build output, whatever is no plain file.
- `read(files, {say})` → `World`:
  `World = {name, at, files, root, nodes: [Node], forms: {kinds, links, views}, wrong: [[path, what]]}`
  `Node = {i, path, name, kind, colour, says, data, texts: [[file, text]], size, kids: [Node], up, links: [{name, to: Node, says, colour, dashed}]}`
- EVERY repository works: a folder is a node (kind "folder"), a file a node (kind "file"), and in a code file each class and function a node (kind "class", "function"). `says` = `promise` from about.toml, else the first plain sentence of the README, else of the docstring or head comment.
- With Kindfold files (`about.toml`, `NAME.toml` with `is`) the same rules hold as in read.py, forms and colours too.
- `links`: those written in TOML; and found ones: "imports" (between files of this repository), "mentions" (a Markdown link to a file here).
- `node.load()` → Promise: texts and code pieces that were not fetched yet. A big repository is first shown from the list alone.

## draw.js: from the tree to the map
- `new NestingMap(canvas, {onSelect(node), onOpen(node)})`; `.show(world)`, `.go(node)`, `.changed(node)`, `.lines(namesOrNull)`, `.marks(proposal)`, `.dim(set | null)`.
- The whole at once in the beginning; wheel, two fingers and double tap zoom, dragging moves. Zooming is distance only: at every distance the same things are drawn in the same places, each box as big as what is in it, its name in a strip of its own. How the inside lies comes from `n.lay` = down, right or bag.

## propose.js: changes that are proposed, not made
- `new Proposal(world)`; `.edit(path, newText)`, `.add(path, text)`, `.remove(path)`, `.move(path, newPath)`, `.note(path, text)`, `.undo()`, `.list` = `[{do, path, to, before, after, note}]`.
- `.patch()` → text for `git apply`; `.link()` → an address that opens the same map with the proposal on it (packed into the part behind `#`, no server); `.fromLink(hash)`; `.issue()` → address of a new GitHub issue with the proposal filled in, which the person sends themselves.
- `Proposal.where(hash)` → the `at` of a link, or null: what has to be opened first. A link looks like `#at=...&p=...`.
- Everything that needs a text returns a Promise: edit, add, remove, move, patch, link, fromLink, issue.
- Nothing is ever written into the opened folder.

## index.html and app.js: the page around it
- Every foreign text goes in by textContent or onto the canvas, never as HTML. The page may talk only to itself, api.github.com, raw.githubusercontent.com and, only when GitHub's limit is reached, jsDelivr (data.jsdelivr.com, cdn.jsdelivr.net).
- `own.json` beside the page holds this repository, so the first map needs no question to GitHub.
