## inside: one program, one line of work

On paper; nothing was run.

**Proposed: asyncio, which Python brings along.** “One line of work” = its one loop. A function without `await` runs to its end before anything else begins, so a change in a table and the news of it are never torn apart.

| what | where it runs |
|---|---|
| every rule of ours, every write into SQLite | in the loop, without `await` in the middle |
| asking somebody outside: room.write, plug.wake, plug.end, listen() | in the loop, with `await`; meanwhile the others go on. **After each `await` look again:** the thought may be over, the sentence taken back |
| the sign of life, the log, each way on a shelf | a thread of its own: they must neither hang the loop nor hang with it |

```
# main.py
class Adapter(folder, run, clock, connect):
    # folder: news.sqlite, my-settings.yaml. connect: how the two ends
    # are reached: sockets, or in run_quick a pair of lists in memory
    begin(start_list):
        open the files, a new schema first
        clock, settings, mailbox, door into the room, tapping,
            door into me, my sentence      # each gets the ones before it
        open control.sock, then door.sock
    stop():     as after leave_now
    die():      only for tests: every task ends at once, nothing is
                written any more, the folder stays as it is

# wire.py
class Server(path), Client(path):   one line = one message
    ask(to, call, data) -> data     # waits for the x-limit of this ask;
        again with the same id, 3 times (a post: never); then "can't tell"
    tell(to, what, data)            # waits for nobody
    on(call, function)              # who answers it here
    the last 100 ids and their answers, for each connection
class Pair                          the same four words, without a socket
```

## inside: run_quick.py, stage 1

There is no health check and no Starter yet (build step 5). What they would do, run_quick does:

```
run_quick(script, case):
    room  = MockRoom(script)             # one, for all agents
    for each agent of the script:        # ada, ben
        folder  = a new, empty one
        adapter = Adapter(folder, run = 1, clock, Pair)
        adapter.begin(start_list = the rooms of the script; everybody is
            heard; "may I run this?": yes)
        MockAgent(script, NAME) says hello; the adapter calls open
        inside, unless the script says "inside: false"
    die: adapter, back: s   adapter.die(); after s a new Adapter on the
                            SAME folder, run + 1, the same start list
    die: agent, back: s     its connection closes = "gone"; after s it says
                            hello, and the adapter calls open again
    the last event is over, and nobody has any work left: Expect.result()
```

**The pretend clock:** the loop gets a selector of ours. Python’s loop asks it “sleep for so long, or until something comes”; ours never sleeps, it moves the clock on by that much and says “nothing came”. Asked to sleep without an end: nobody has work and nothing is due; the script is over, or something waits for ever, and then its name is said. Needs to be tested, in build step 1, with “the same script twice”.

- **No threads in run_quick:** a way is called directly, the log is a list in memory, nobody gives a sign of life. A thread would make each run a little different.
- **Every random number** comes from one source that begins with the script’s seed.
- **SQLite is the real one**, in the folder: it is what “adapter_dies” tests.

## inside: how a file finds the contracts

Proposed. Nothing is copied by hand, and no path stands in the code.

- **On a builder’s own computer:** pyproject.toml names three folders for pytest (its setting “pythonpath”): `src`, `contracts-between-the-parts/readers/python`, `contracts-between-the-parts/checks`. In the package the same folders stand in PYTHONPATH.
- **The mocks** lie in the other projects. The lock file names each at one fixed state of its repository, with a checksum; `run_quick.py` imports `room_adapters.mock.plug` and the mock agent from there.
- **To change a mock and the adapter together:** the lock file is not touched; the builder puts the folder of the other project in front, for this one run.

## inside: the texts I read

The adapter writes facts, never orders. The scripts look for the words in **bold**, so they stay as they are.

| when | text |
|---|---|
| woken, listen(), at a gap, with a result | 2 lines, 1 room |
| before my step | **Not run yet.** Said since you ordered it: |
| after a thought was broken off, in front | **You were broken off** by line 43. You were at: … |
| the hook gets no answer | I **can’t hear**: the adapter doesn’t answer |
| a written room was gone | **away from** 00:57:00 to 01:09:00; what was written meanwhile comes now |
| a room with sound was gone | **couldn’t hear**, from 00:57:00 to 01:03:00 |
| say() | sentence 7 is waiting |
| later | sentence 7 is out · sentence 7 came **back**: something new · sentence 7 **perhaps** went out |
| a line that may have come before | … (perhaps already seen) |

One whole text, as Ada gets it at second 21:

```
Not run yet. Said since you ordered it:
3 lines, 1 room
tg:spring
  2, Alex, 00:00:06: "Only the ones with the dog."
  3, Noa, 00:00:06: "And not the blurry ones."
  4, Dana, 00:00:14: "April is already done."
```

## inside: settings.default.toml, for stage 1

A name with a dot in it stands in quotation marks: “door.gap” is a shelf and has a value itself, so it can’t be a table too. A shelf’s value is the name of its way. Range, and who may change it, stand on the card of the part (`cards/`); the start value stands only here. The numbers are first guesses.

```
form = 1
"plugins.start_within" = 10
"hand.max_lines" = 1000
"mail.store" = "SQLite"                      # proposed
"mail.no_sign_after" = 30
"mail.forget_read" = 600
"mail.same_within" = 3
"door.gap" = "a short while"
"door.gap.wait" = 3
"door.long_command" = "moved when you speak"
"door.order" = "by room, then time"
"door.silence" = "clearly longer than usual here"   # only rooms with sound
"door.answer_step" = 0.3
"door.wake.at_most" = 5
"door.wait_at_most" = 5
"door.tidying_at_most" = 300
"door.after_error" = 5
"tap.whose_words" = "everybody"
"tap.too_old" = "after a while"
"tap.too_old.limit" = 20
"tap.again" = "told, no more"
"tap.quiet_before" = 1
"tap.undisturbed_max" = 120
"tap.no_stop_after" = 3
"room.unsure" = 2
"room.same_talk" = 300
"room.written.quiet" = 1
"room.written.sign_counts" = 6
"say.something_new" = "see it first"
"say.may_wait" = 20
"say.forget" = 600
```
