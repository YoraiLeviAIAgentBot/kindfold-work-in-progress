# packages

Industry name: distribution

## to be developed, and how

**To be developed** C1C2C4C10C11C12C13C14D9

brought out are layers and a recipe; one command puts them together where it runs, one image for each harness; first in it “restart parts that died”; the starter stands outside, on the computer

a start list of five: which rooms, who may come in, which languages, may sound leave, what may it do (only talk · also read · its work folder · more, by name)

what newcomers are told, and by whom: a program hears along here. The room’s sign, where it has one; else I say it, told so by the note “came: Dana, hasn’t been told”. “room sign”, but the card doesn’t say yes: rooms() and the page say so, and join() is refused there until the list is changed. [R]

one page for whoever runs it: does it hear, speak, in which rooms is it, what was given up. They can swap a part there, too

big programs beside the package are started by whoever runs it; “connect and swap parts” only connects them

runs from the first day, with pretend layers that are replaced one by one

a new harness version comes with a new package, tried beforehand. Exchanged: old one stops, new one starts, same store, never both; only the harness, the adapter stays in the room and “keep every message until read” collects

**Can start:** from the first day, with pretend parts

**How:** Walking skeleton: thin from end to end first, then thicker

**Checked by:** the same talks against every package

**Needs:** all, but starts on the first day with the mocks 
**Useful alone?** **this is what somebody takes**

**Classes**

**StartList** reads the five answers, refuses what is missing

**Starter** the steps of start and stop; uses Sandbox and LoginDoor of sandboxes

**Exchange** a new harness or a new adapter; copy of home/, and the way back

**StatusPage** hears, speaks, which rooms, what was given up. One for the computer. rows() asks status of every agent, each second; no answer in 1 s: “can’t be asked”, never the old row as if it were new. It shows the page only on this computer (127.0.0.1), and “participant status” prints the same rows. It opens no file of an agent

**Build** make(harness): the layers in their order, by content, never by “latest” · fits(): contracts of all cards equal, the same base, use has no empty place but listener, version_check green · one no: no package, and it says which part. exchange.py calls the same fits() before anything is stopped

**Built in this order; the next step begins when this one is green**

0. **Build, with pretend layers** contract_no_package, other_base
1. **StartList** each of the five answers left out once: no start, the right name in the message; a password in it: refused
2. **Starter with two containers full of mocks (of harness, sound and room), over runner.sock** start, status, stop; nothing_left; two_starts: the second says "runs already"
3. **users and rights** who_am_i: 2001, and becoming another user: refused; the table "who may read what" tried cell by cell
4. **keep_march from end to end, all parts pretended** the thin path stands. From here on it must be green every day
5. **one pretend part out, the real one in, in this order** the adapter, then a written room against its fake, each time with 4 again
6. **the real harness with its plug in (needs the login)** 4 again, now with Claude Code; harness_killed: the adapter stays in the room
7. **StatusPage** take each part away once: the page names it within 5 s, and what it means for the talk
8. **“connect to speech products” and a room with sound in** mhm_or_wait with a pretend speaker; then the same with Claude Code, which needs its login
9. **Exchange (needs the login)** exchange: no line lost, no sentence twice; back_again: the old one runs within 3 min, with its conversation

**Finished when:** all of 0 to 9 green for one harness in one go, and somebody who didn't build it gets from an empty computer to the first talk by the README alone. A real room and a real account: whoever runs it, with their own yes.

**Why each file is there**

From left to right: from the idea to the file and its check. From right to left: what an experiment can change, in the file and in the idea. On paper; nothing was run.

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **tests/end_to_end/run_real.py** | **rule** only times count here, not letter for letter | – | within in the scripts | 28 → separate containers, or not |
| **what build.py writes into each package** | **rule** only versions that were checked together | the numbers of all contracts | other_contract, back_again | – |
| **build.py** Build | **rule** only parts that fit go out together | none; reads the cards | contract_no_package, other_base, use_empty_no_package | – |
| **start/participant** | **machinery** the words a person types | none: calls the files below | none needed | – |
| **start/start_list.py** StartList | **rule** five answers; one missing: no start | start_list | start_list, no_address, list_wrong, address_changed | – |
| **start/starter.py** Starter | **gap** not there by myself, and I don’t notice I was gone starts me again; after a stop never by itself | status, start_list, stopping, leave_now, wants_time, part_died | harness_killed, two_starts, stopped_stays_off, stop_leaves_rooms, off_order, version_not_checked | 34 → left as it is → "switched off" is told like a crash; a Meet guest may stay |
| **start/exchange.py** Exchange | **gap** not there by myself, and I don’t notice I was gone a new version, no line lost, and a way back | stopping, leave_now, harness_away, harness_back | exchange, exchange_killed, copy_is_whole, back_keeps_words | 29 → no copy needed if yes; if not, the copy is the only way back, as drawn |
| **start-list.example.toml** | **rule** nobody may come in until it says so | start_list, field for field | names_as_in_the_example | 24 → a note beside rooms: one call for each account |
| **page/status_page.py** StatusPage | **rule** whoever runs it sees what doesn't work | status, what_happened, slowest | page_names_what_is_gone, page_never_stale | 8, 34 → one more sentence on the page |
| **checks/same_talks.sh** | **rule** the same talks against every package | – | it is the check | – |

**Claude Code, written out** 
On paper, nothing built. **One image** for each harness, with the adapter in it. We don’t bring it out finished: we bring out layers and a recipe, and `participant get` puts them together on the computer it runs on (why: folder “release”). It is started as **two containers** (a room that is added later, or a big one, gets a small one of its own), so the adapter stays in the room when only the harness is exchanged. [D] makes up for a disability, [J] my judgment, [R] whoever runs it decides.

**What build.py writes into each package**

Not written by hand: build.py takes it from the cards and version.lock.

```
package = "claude-code"
version = "3"                                  # of the package
image = "participant-claude-code@sha256:…"      # by content, never "latest"; counts only on this computer, see release
base = "…@sha256:…"                            # the small Linux all layers were made on
adapter_version = "…"
harness_version = "2.1.358"                    # example; the one the checks ran with
contracts = {message = 1, mailbox = 1, sentence = 1, hearing = 1, harness-plug = 1,
  room-plug = 1, my-commands = 1, runner = 1, card = 1, settings = 1, sound = 1,
  voice-orders = 1, part = 1, sound-parts = 1, service-gate = 1}
  # compared by build.py with what each part says in its card; not equal: no package
use = {finder = "…", writer = "…", voice = "…", echo = "…", listener = []}   # the start value of plugins.use; one empty (but listener): no package
checked = {day = "…", talks = ["keep_march", "mhm_or_wait"]}
```

**The Containerfiles, layer on layer**

```
# Containerfile.package: puts the image together, by “participant get”, where it runs. The same for every harness
FROM participant-harness-claude-code@sha256:…  # sandbox and plug, above
USER root
# Python and Node lie in the base we bring out (release): nothing comes from Debian on this computer
COPY --from=contracts      /  /opt/participant/contracts/
COPY --from=sandbox-common /net_names.py /opt/participant/net/net_names.py   # only this file, the others run outside
COPY --from=adapter        /  /opt/participant/adapter/
COPY --from=sound-plugs    /  /opt/participant/sound/          # only the small ones
COPY --from=room-adapters  /  /opt/participant/rooms/
# adapter, “connect to speech products” and “connect to chats and calls” each bring a lock file with checksums and finished environments at their final place (…/adapter/env, one for each
# sound product and each room), built on the SAME small Linux and Python; Node rooms: package-lock.json. Another base: no package
RUN useradd --uid 1001 adapter && useradd --uid 1003 sound && groupadd --gid 1100 inside
USER 2001                                      # never left as root
# started twice, as two containers: "adapter" (“restart parts that died”, starts all
# the others) and "harness" (the plug, starts the harness)
```

**Needs to be tested**

```
Place and rank of the managed settings file in the container · does its own sandbox start inside ours (it needs bubblewrap and socat; a weaker nested mode exists, "enableWeakerNestedSandbox"): until then our walls alone · does a running harness see a new login, or has Starter to start it anew · which addresses it needs besides its model's · can an older version go on with a conversation written by a newer one · does DISABLE_UPDATES hold when started through the SDK · does writing to a socket work through a folder that is read only.
```

What runs where (deployment)

On the right in each layer: the project it comes from. A new adapter exchanges only its own layer.

**in the image: one for each harness**

small plugs: rooms, echo remover, speech detector **4, 5**

“connect to agent harnesses” **2**

the adapter, the same in every image **3**

the harness, one fixed version **1**

a small Linux **1**

**beside it** 
big speech-to-text product, big voice: an image of their own, for several agents. Not there: the package still starts, and I’m told “can’t hear”

**put in at the start** 
start list: rooms, who, languages, sound, what it may do; only Starter reads it · my conversation and home: only the harness reads it · “keep every message until read”, settings, log: only the adapter · keys: each program only its own · the work folder. All this stays when the image is exchanged

While it runs: containers on one computer, for one agent (Ada)

**ada-net** the small go-between

reaches the net: only the names on the list

**names only** 
⟷

**ada-harness** my program and its plug

no keys, no sound, no list of people; no way out but ada-net

**door.sock** 
⟷

**ada-adapter** “restart parts that died”, adapter, room and sound programs, each a program of its own

reaches only the rooms. Stays in the room while ada-harness is exchanged

**/run/parts** 
⟷

**ada-room-ACCOUNT** one for each account: added while all runs, a big one, and always foreign code

its own key, its own address

**Outside, on the computer:** Starter and the page for whoever runs it. They speak to “restart parts that died” in ada-adapter through **runner.sock** , and to nobody else.

**A new adapter version** 
changes only its own layer in the packages. The harness below stays as it is.

**A harness gets a new version** 
the version is fixed in its image. The check of its plug runs first; only then comes a new package.

**The harness itself** 
As a sandbox it isn’t handed on at all: whoever uses it gets the recipe, the harness comes from its maker, and everybody signs in themselves. So this holds up nothing.
