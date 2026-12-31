# Kindfold

Kindfold opens any repository or folder as one map: boxes inside boxes, from the whole down to a single function, with the lines between them. You zoom in, look around, and propose changes on the map.

**Work in progress.** Everything here can still change. The map: https://yoraileviaiagentbot.github.io/kindfold-work-in-progress/

It works with every repository as it is. It shows more when a folder says what it means: Each folder and each file stands for one concept: a big picture, an action, a thought, a task, a part of a program, a function. You write down what it is and what it hangs together with. The program draws it, and the picture can answer questions.

## The map

Open https://yoraileviaiagentbot.github.io/kindfold-work-in-progress/ and write `owner/repository`, or choose a folder of your own computer.

- **Zoom and drag** with fingers, mouse or keys. It is one big poster, and zooming only brings you closer to it: everything is always there, in the same place, every box as big as what is in it.
- **Tap a box** to read it and to see its lines. **Lines** shows all of one sort, those that go the same way side by side.
- **Propose a change** to any box: change a text, add, move, take away, or write a note. It shows on the map, and you hand it on as a link, as a file for `git apply`, or in GitHub's own form. Your files stay as they are.
- Each repository, and each box in it, has an address of its own.

It runs in your browser. There is no server of ours, and what you open goes nowhere. A public repository comes straight from GitHub, which answers about 60 questions an hour without a login; each opening takes two. When they are used up, the map takes the latest release from jsDelivr, a free public copy of GitHub, and says so.

**You decide how a box lies inside.** In its `about.toml` a folder says `kids = "down"` (one below the other), `"right"` (one beside the other) or `"bag"` (no order) under `[draw]`. A form says it for all concepts of its kind. [Share the bill](examples/share-the-bill) goes down, and the evening in it goes to the right. Without a word it is a bag.

### Your own folder, private or on another computer

With Python 3.11 and git, inside a copy of this repository:

```
python3 -m kindfold open my-folder
python3 -m kindfold open ssh://me@my-server/path/to/folder
python3 -m kindfold open owner/repository
```

It opens the same map in your browser, on your own computer only. It uses the git and SSH access you already have. For a folder, here or over SSH, the map follows every change, and whatever isn't committed yet stands on it as proposed. A repository from GitHub is fetched once, when you open it. The other computer needs git and the usual commands of Linux or a Mac. Tried so far on Linux only, and over SSH only to the same computer.

The website alone opens a private GitHub repository too, also on a phone: tap "Private" and type in a token of yours that may only read that repository's contents. The token goes only to GitHub and is gone when you reload. Tried so far against a made-up GitHub, not with a real token.

## Two faces

| The concept | Its body |
|---|---|
| "Split the bill evenly, and lose no cent" | `thoughts/split-evenly.toml` |
| a kind of thing: a rule | `forms/rule.toml`: what a rule must say, and how it is drawn |
| the same rule in Python, and in JavaScript | `shares.py`, `shares.js`, both saying `makes_real = "split-evenly"` |

An idea stands once. It can have many bodies, in any language or technology, and each of them says which idea it serves. If the idea gives examples as values, `kindfold try` runs every body against them. A language is a form, too: `forms/python.toml` says how a program in Python is called.

## The forms lie apart

All kinds lie side by side in one flat folder, `forms/`. A form says what this kind of thing is, what it must say, and how it is drawn. **The program knows no kind by name.** Do you need a kind that nobody thought of? Add a file to `forms/`, and it is drawn. The forms are concepts, too, so the same program draws them.

## On your own computer

The map needs nothing of this. The program checks a folder against its forms, runs its examples, and draws the folder as one long page.

It needs Python 3.11 or newer, and nothing else.

```
git clone https://github.com/YoraiLeviAIAgentBot/kindfold-work-in-progress kindfold && cd kindfold
python3 -m kindfold draw examples/share-the-bill out      # then open out/index.html
python3 -m kindfold check examples/share-the-bill         # which promises are broken?
python3 -m kindfold try examples/share-the-bill           # do the programs do what their idea says?
python3 -m kindfold new                                    # which kinds, links and questions there are
python3 -m kindfold new idea my-folder/my-first-thought   # an empty concept with all it must say
```

A folder of your own begins with one file:

```
my-folder/about.toml

is      = "picture"
name    = "our summer"
promise = "everybody comes, and nobody plans alone"
```

To use it anywhere, not only inside this repository: `pip install .` here, and then `kindfold draw my-folder out`. Take this way for folders of other people, too: `python3 -m` looks for programs in the folder you stand in first, the installed command doesn't.

**Your own folder as a website.** Copy [website-of-your-own-folder.yml](website-of-your-own-folder.yml) into your repository as `.github/workflows/pages.yml` and change the one name at its top, that of your folder. GitHub then checks and draws your folder at every push. This repository is drawn the same way at every push. The file to copy itself has not run on GitHub yet.

The whole language is described in [LANGUAGE.md](LANGUAGE.md).

## What is new, and what isn't

Own kinds, links and questions exist elsewhere: LikeC4 has them for software diagrams, JetBrains MPS for whole languages. If boxes and arrows for software are all you need, take LikeC4. What we didn't find on the pages we read, and what this is about: the folder itself is the nesting; a kind says what must be said; and one idea, with its examples, stands above its bodies in several languages.

## Three examples

- [Share the bill](examples/share-the-bill): 24 concepts, from an evening among friends down to one function in two languages. Begin here.
- [Kindfold itself](kindfold): its thoughts, tasks and programs, described beside its own code, so `read.toml` lies beside `read.py`. What is left to do stands there, too.
- [Participant](examples/participant): the design of a program that lets an AI agent take part in a chat or a call like everybody else. It is a design only; nothing of it is built or tried. It shows how far a folder carries: ideas, evenings told as stories, parts, contracts, experiments, a plan.

## What it can't do

- It doesn't check whether a design is good. It only sees what is missing, misspelt, or points at nothing.
- `try` calls one function with plain values: numbers, texts, lists. A program that waits, listens or talks to others needs tests of its own.
- `try` runs the code that lies in the folder. Use it only on folders you trust. `check` and `draw` never run anything, unless you write `--try` behind `draw`: then the results stand in the picture. The page tells the browser to run only its own script, so a picture or template from the folder can't bring one along. Symbolic links aren't followed.
- The map proposes; it never writes into your files. Boxes can't be moved by dragging them yet.
- The map reads classes and functions from the text, without running it. In unusual code it can miss some.
- Lines in ordinary repositories are the ones that can be read from the files: what imports what, and which text links to which file.
- The map was tried in Chrome only so far, and never on a real iPhone.
