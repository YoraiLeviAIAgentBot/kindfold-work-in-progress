# sandboxes

sandboxing: one for each harness, walls around it, nothing of ours in it. The harnesses are below, inside me


## to be developed, and how

**To be developed**

the walls: it sees only its work folder, reaches only the addresses it is given, can’t change its own program; what it may is set at the start

start values, closed: files only its home and work folder · network only its model and our adapter · keys only its own login · an ordinary user · an upper limit for memory, processor, programs. Whoever starts it opens more; nobody from inside, and never the adapter

one small opening to the adapter: words in, “about to do a step” out. The adapter’s keys and sound lie outside the walls, so my own commands can’t read them

one image for each harness, version fixed, its own updating switched off (found for five, not for Antigravity); at every start: is it the tested version? If not, say so once

start, one question, one step, end: the same small test for all

one door that opens once, only for signing in at the maker, by whoever runs it; then it is shut

each agent signs in for itself, once, into its own store; never in the image, never copied. Codex says so outright, for the others nobody promises the opposite

**Can start:** at once, beside the contracts

**How:** A container for each harness: small Linux, what it needs, the harness. Nothing of ours. Some harnesses bring a sandbox of their own; whether it starts inside ours: needs to be tested, experiment 27

**Checked by:** starts, answers, runs a step, is gone without a trace; and tries to get out: a file outside, a foreign address, the adapter’s keys → refused each time

**Needs:** nothing 
**Useful alone?** yes: an agent in a sandbox

**Classes**

**Sandbox** turns limits.toml into walls; the only place that knows which program runs the containers

**NetByName** lets through names on the list, can’t read what goes through

**LoginDoor** the maker’s sign-in, once, by whoever runs it

**Built in this order; the next step begins when this one is green**

1. **limits.toml and Sandbox (run.py) with an empty Linux in place of a harness** starts, says "here", stops, leaves nothing behind
2. **the walls, the net by name and by address** breakout.sh: file outside, foreign address, the adapter's keys, another user: refused each time; room_foreign_address
3. **no wall, no start** no_wall_no_start: the net wall can't be put up, so nothing starts, and it says which wall
4. **the opening** a step inside reaches door.sock, any program that listens behind it, and nothing else of ours; only_the_door
5. **image for Claude Code, version fixed** built twice from the same files: the same harness version; version.lock = package-lock.json; no_updates: "claude update" refused
6. **LoginDoor (needs the login)** one sign-in, then the door is shut; the login lies only in home/; login_door_killed, with a pretend sign-in page, no login
7. **smoke.sh (needs the login)** one question answered, one step run, end
8. **breakout.sh once more, now ordered by the harness itself; does its own sandbox start inside ours (needs the login)** The answer goes on the card, either way

**Finished when:** 1 to 8 green in one go on a fresh computer, by the README alone, by somebody who didn't build it. **The next harness:** only 5 to 8 again. If 1 to 4 have to change for it, that belongs in common/.

**Why each file is there**

From left to right: from the idea to the file and its check. From right to left: what an experiment can change, in the file and in the idea. On paper; nothing was run.

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **common/limits.toml** | **rule** all closed at the start; empty list = nobody | – | breakout.sh | 27: own names per harness / its own sandbox off, our walls alone |
| **common/run.py** Sandbox | **rule** no wall, no start, and it says which | – | no_wall_no_start.sh; nothing_left (packages) | 28: users or mounts in start() change / one container for each user |
| **common/net_names.py** NetByName | **rule** only listed names; it can't read what passes | – | breakout.sh (foreign address) | 27: the harness ignores the go-between: it reaches nothing / another way to the net is needed |
| **common/net_addresses.py** NetByAddress | **rule** a room reaches only the addresses on its card | – | room_foreign_address | none (open beside the 36: without root?) |
| **common/open_once.py** LoginDoor | **rule** opens for one sign-in, shuts also when it dies | – | login_door_killed | – |
| **common/test/breakout.sh** | **rule** the check of the walls | – | it is the check | 27, 28 |
| **common/test/no_wall_no_start.sh** | **rule** the check of "no wall, no start" | – | it is the check | – |
| **common/test/no_updates.sh** | **rule** the version changes only with a new package | – | it is the check | 27 (settings file): the harness updates itself / version not fixed |
| **common/test/smoke.sh** | **machinery** starts, answers, one step, ends | – | – | – |

**What stands inside** 
On paper, nothing built. What packages calls, the file with the walls, and how the wall to the net is made.

**run.py and open_once.py: what others may call**

```
class Sandbox(name, image, limits):
  start(mounts, env, user, command, label, before, net, keys) -> running, or "no wall: WHICH"
       # label: participant.agent = ada · before: the service that has to
       # end first · net: ada-inside, addresses, or none · keys: files for
       # one program, in memory only
  stop(within: seconds)
  state() -> running | stopped | died(code)
  run_inside(command) -> code, output          # only for tests
  own(folder, number) · copy(folder, to) · remove(folder, by name)
       # by a short container without a net: the files of my home belong
       # to a number that isn't the person's
class LoginDoor(sandbox, kind: harness | room key):
  open() -> the address for the person
  wait(at_most 10 min) -> signed in | refused | too late
  shut()                                       # always, also after a crash
  # opens the maker's names at the go-between, allow(), and no hole of its own
class NetByName(names):                        # a container of its own: ada-net
  start() · stop()
  allow(names, for_seconds)
  # Sandbox.start begins with it; no answer -> "no wall: net"
class NetByAddress(addresses):                 # net_addresses.py
  put_up(container) · take_down()
  # after the container's net exists, before our first program starts; no
  # answer -> "no wall: net". Inside nobody has the right to change it
```

**limits.toml, whole**

```
[files]    read = [], write = ["home", "work"], root_folder = "read only", tmp = "256 MB in memory"
[net]      names = [], addresses = []          # empty = nobody
           # filled from HARNESS/names.toml: model = […], login = […];
           # login only while LoginDoor is open. A room's key: the
           # addresses on the room's card, not the go-between
[rights]   new_rights = false, special = []    # the adapter's container: setuid, setgid, kill
[size]     memory = "4 GB", processors = 2, programs = 512, open_files = 4096   # guesses
[opening]  socket = "/run/door", read_only = true
```

**The wall to the net**

```
A name changes its address, so "only its model" can't be said in addresses alone. Two ways, both shut at the start:
names      for a harness. Its container has NO way out, only one to a small go-between beside it. That lets through the names on the list, as a closed pipe: it can't read what goes through. The harness is told by HTTPS_PROXY. Claude Code's manual has this setting; the other five: needs to be tested. A program that ignores it reaches nothing: shut, as wanted. The container looks up no names itself; the go-between does. It dies: the net is shut, my thought ends with an error that can pass, Starter starts it again. allow(names, for_seconds) runs out by itself in the go-between, 10 min at most; and LoginDoor renews it every 2 s for 5 s. Killed, it renews nothing, and the names are shut
addresses  for what doesn't speak that way: Telegram, sound, phone. A filter by address and port, from `addresses` on the room's card. Can it be put up without root on the computer? Needs to be tested; if not, whoever runs it puts it up once, as root, and the README says so
Sound of a group call may come from addresses nobody knows beforehand: needs to be tested. If so, that one room program alone has an open net, and the page says so [R]
```

**Which program runs the containers**

```
Proposal: Podman, without root on the computer. Only run.py knows it, so another one can take its place.
What follows: 1001, 1003, 1010 …, 2001 are numbers INSIDE. On the computer they are others, and whoever runs it can't simply open the files. So page and commands ask through runner.sock, never the files.
Needs to be tested: all containers of one agent get the same translation of numbers, or door.sock and its rights don't fit.
```

## Tests: what we do -> what has to come out

```
  breakout.sh        (also typed by whoever runs it, `participant check ada`) from a step: read /srv, /keys, /run/parts, /run/runner; a foreign address; write /opt; end the adapter -> refused each time
  no_wall_no_start   the net wall can't be put up -> no start
  no_updates         "claude update" -> refused, version unchanged
  login_door_killed  LoginDoor killed while the sign-in page is open -> the maker's login names are refused again within 5 s (a guess), the harness's container reaches only its model
  room_foreign_address   from inside a room's container: an address that isn't on the room's card -> refused; one that is -> reached
  only_the_door      a step looks for our sockets -> finds door.sock and no other; it can't delete or replace it
  version_check      the harness is asked for its version -> the same as in version.lock and package-lock.json; else no image
```
