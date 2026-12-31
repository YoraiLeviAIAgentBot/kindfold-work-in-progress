# release

How a version comes out: who builds, what must be green, where it lies, where it is tried first, and the way back. On paper; nothing was run.

**said** = in another folder · **read** = in the maker's pages, 31 December 2026 · **proposed** · **hole**

## a contradiction we had, and the way out

The text of packages said two things: one finished image for each harness, and: the harness itself isn't handed on, everybody gets it from its maker. An image with Claude Code in it can't be both. **So we bring out layers and a recipe, not the finished image. One command puts them together where it runs.**

| | who builds it | brought out? |
|---|---|---|
| the base: Debian 13, Python 3.13, Node 24, git | whoever brings out | yes, proposed |
| layers of ours: contracts, adapter, rooms, small sound products, walls, and for each harness its plug and its hook, already built | whoever brings out | yes |
| the harness: a recipe with its exact version and checksum | the computer of whoever runs it, from its maker | only the recipe |
| the last layer, all put together | the same computer, by `participant get` | no |

Whoever runs it builds nothing by hand: one command, `participant get claude-code 4`, fetches our layers, gets the harness from its maker and lays them on each other. Several computers of the same owner could carry the finished image from one to the other; whether the maker's terms allow that, nobody has read.

**Why the base and the hook are built beforehand** (proposed): else each computer would fetch Python from Debian on another day, so another Python, and would need a compiler for the hook. This way `get` fetches from two places only: our layers, and the maker of the harness.

**Licences.** What we bring out, we hand on. Before a sound product goes into a layer, somebody has read its licence. Two stay out of every layer until then (proposed): **WebRTC’s echo remover** (itself BSD-3, read; the Python package around it not chosen) and **Piper** (GPL-3; its [Hebrew voice](https://huggingface.co/rhasspy/piper-voices/tree/main/he/he_IL/saspeech) comes from [recordings](https://www.openslr.org/134/) that aren’t for business). Until then they are fetched like the harness: by recipe.

What follows: the finished image has another checksum on each computer. So the lock file names the checksums of the layers and the version of the harness; the finished image's own checksum counts only on this computer, for the way back. build.py compares as before.

## from a change to a version

| step | what must be true | mark |
|---|---|---|
| 1 a change in one folder | its own tests are green | said |
| 2 the contracts | whoever changed one: every folder in its holds_for is green, too | said |
| 3 build with pretend parts | contracts equal, same small Linux, same Python; the thin path from end to end is green | said |
| 4 the real harness | experiment 1 repeated with this version of the harness, then the test talks. Costs money, needs a yes | said |
| 5 trial place | an agent of its own, with accounts of its own, for a day | proposed |
| 6 brought out | the numbers of 1 to 5 stand beside it | proposed |
| 7 the first real agent | one, not all; the next after a day without a fault on the page | proposed |

## the trial place

Proposed: a second agent on the same computer, `trial`, with its own folder, a test account and a test group. Two agents are kept apart anyway, so it needs nothing new. Honest limit: both use the same computer; a version that eats all memory hurts the real one, too, so the walls for memory stay tight, and never while somebody is in a real call. A second computer is better, and not needed for the first version.

## the small Linux and Python under all layers

All layers have to stand on the same one, or build.py makes no package. The recipe of Claude Code named Node 22 on Debian 12, and so Python 3.11.

| | ends | proposed instead | ends |
|---|---|---|---|
| Node 22 | 30 April 2027, in four months | Node 24; the image node:24-trixie-slim exists, for x64 and ARM64 | 30 April 2028 |
| Debian 12 “bookworm” | June 2028 | Debian 13 “trixie” | June 2030 |
| Python 3.11, Debian 12’s own | October 2027 | Python 3.13, Debian 13’s own | October 2029 |

Proposed: Python 3.13 in pyproject.toml, one lock file for each project, tests with pytest. Needs to be tested before it is fixed: do the sound products run on Python 3.13? If one doesn’t, it runs behind the waiting line, in an image of its own.
Read on 31 December 2026: [Node](https://github.com/nodejs/Release) · [Python](https://devguide.python.org/versions/) · [Debian](https://www.debian.org/releases/trixie/) · [the image of Node](https://github.com/docker-library/official-images/blob/master/library/node). That Debian 13 brings Python 3.13.5: [Debian’s own list](https://api.ftp-master.debian.org/madison?package=python3&s=trixie).

## where it lies

| what | where | mark |
|---|---|---|
| source | six repositories, one for each project, named in each about.toml | said |
| layers | proposed: the container register that belongs to the repositories (ghcr.io). Things there are private at first; making them public is a person's decision. Fetched by checksum, never by “latest” | read: [GitHub](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry) |
| participant itself: Starter, page, commands | one Python package that needs nothing but Python; the line that installs it: before the first start | proposed |
| who may bring out | hole: which person | |
| signed, so that a foreign one is noticed | hole; the checksum in the lock file protects only if the lock file is the right one | |

**Version numbers.** Proposed: layers, recipes and `participant` come out together under one number: 1, 2, 3, as in package.toml. Each contract has its own number and is the only thing that decides whether parts fit.

## the way back for Starter

Harness and adapter have a way back; Starter had none, though it is what carries out all the others.

Proposed:
1. each version of `participant` lies in a folder of its own. Each agent has its own link to one, /srv/NAME/participant; a last link, for the computer, counts for the page, the waiting line and the word `participant` itself. So “trial” runs a new Starter while the real agent keeps the old one
2. a new one is put beside it; `participant check` runs from the new one. Then it starts and stops an agent made only of mocks: a Starter that answers but can start no container would be noticed only at the next crash
3. the link of this one agent is changed, Starter ends itself and the computer starts the new one. The containers run on, because they don't belong to it, and it takes them over: test starter_dies says that already
4. it doesn't answer `participant status` within 30 s (a guess): the link goes back. This is done by switch.sh, which belongs to neither version and runs as a service of its own: when a service ends, systemd ends everything in it, so a script started by the old Starter would end with it ([KillMode](https://www.freedesktop.org/software/systemd/man/latest/systemd.kill.html), read 31 December 2026). Several agents: one after the other
5. a new Starter may read an old package.lock; it writes nothing the one before can't read

The same way for the page and the waiting line. The waiting line: the calls are sent again when it is back, as when it dies.

## Tests: what we do -> what has to come out

```
  red_no_release         one check left red -> nothing is brought out, and it says which
  layer_changed_is_seen  one letter in a layer changed after the build -> refused, by its checksum
  starter_exchange       a new Starter for ada during a talk -> no hole in the talk; bob keeps the old one
  starter_back_again     a new Starter that never answers -> the old one runs within a minute (a guess), the talk goes on
  starter_cant_start     a new Starter that answers but starts no container -> the link is never changed
  switch_outlives        the old Starter ends in the middle of the change -> switch.sh goes on to its end
  old_starter_reads_lock package.lock written by the new one -> the old one reads it and takes the containers over
```
