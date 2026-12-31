## inside: the programs and what goes between them

**First draft, on paper, for one path:** a written chat, “no, wait, keep March”, while the agent clears photos. Not run, not tried. **Red** = it broke when we played it by hand, and is mended.

**Three programs.** **adapter** : “keep every message until read”, door, “interrupt the agent when urgent”, “hold the answer until it is sent”, “wait for a gap to speak”, “clock and reminders”, “settings the agent can change”, in one program with one line of work, so two things never change “keep every message until read” at once. **room-telegram** : a program of its own, so it may crash alone. **hook** : a tiny program the harness starts before each step; it lives for a tenth of a second.

```
# one local socket, one message per line, both ways
{"v":1, "id":"r-118", "to":"mailbox", "call":"add",
 "at":"2027-03-01T10:15:03.120+00:00",
 "data":{"room":"tg:sam", ...}}
{"v":1, "re":"r-118", "ok":true,  "data":{"no":43}}
{"v":1, "re":"r-118", "ok":false, "why":"cannot store", "again":true}

# rules for every message
no answer within the limit beside the ask (most 1 s, post 5 s, open 30 s)
                  → send the same id again, 3 times, then "can't tell".
                    Not for a post: there my sentence does it, else it
                    were twelve tries
same id twice     → the first answer once more, nothing is done twice
unknown field     → never an error; handed on inside a line, a post,
                    a setting; else left out
other "v"         → refused at plugging in, not in the middle of a talk
```

## inside: how sound travels

**Two connections.** **control:** orders, states, lines, words, as above. **sound:** only pieces of a fiftieth of a second, in bytes. So “stop” never waits behind sound. Turned down: memory that programs share; we’d have to find out ourselves who has died.

**The head of a piece, 40 bytes,** and what a jump in the numbers means: contract “piece of sound”.

**Who connects to whom.** Each sound part is a program for one room and opens one socket there. A room program is one for each ACCOUNT, with any number of rooms in it. Two numbers, both given by Starter and never twice: the account’s (1010: its user, folder, key) and R, one for each room:

```
echo-R.sock           opened by the echo remover. hearing, writing down,
                      each listener connect: clean sound; hearing: delay
voice-R.sock          opened by the voice. hearing connects: state,
                      perhaps, nothing, break_in
hearing-R.sock        opened by hearing. writing down, listeners, echo
                      remover connect: line_open, line_cut, line_over,
                      line_dropped; back: two_voices
listener-NAME-R.sock  opened by the listener. hearing connects: judge
NAME.sock             one for each room, opened by the room program of
                      its account. The voice of this room; the echo
                      remover of EVERY room (its own: all sound; the
                      others: what leaves there and their sound, not what
                      they tell); hearing and writing
                      down only if the echo remover is dead
watch.sock            opened by the health check: every program says
                      each second that it is alive; the adapter orders
                      starts and stops there, and gets from there what
                      comes in at runner.sock, start_list first
    # nobody had said where "alive" goes; over control.sock it would
    # end with the adapter, and all parts would look dead
control.sock          opened by the adapter: all else, to and from
                      mailbox, my sentence, my place, plug-in manager
    # "stop" went over control.sock: with the adapter it was gone, too
what the room tells goes the same way as its sound: over echo-R.sock
two joined rooms: hearing of the one also connects to the voice of the
other. Which are joined comes over control.sock; the adapter hangs: the
last known counts
nobody there yet: again every 0.2 s (a guess)
a swap while both run: the new part warms up on PART-R.new.sock; it reads
clean sound, tells nobody anything, does not ask where_was_i
    hand_over: the old one gives its values, closes its connections, does
    nothing more. run_now: the new one renames its socket to PART-R.sock,
    if it has one; the neighbours connect again; only then where_was_i;
    it says "runs"; then the old one is stopped
    # the old one was to notice that its socket was gone. Nobody tells a
    # program that; and a writer has no socket: both wrote every line
    # it took the old one's address while that one still worked, and wrote
    # the same line a second time
the voice listens only to the hearing that runs
```

## inside: the order at the start

```
Starter       reads the list, takes the lock, puts up the walls; starts
              ada-net, then ada-adapter, then each room that has a
              container of its own
health check  run 118; opens runner.sock and watch.sock; takes start_list,
              looks only at its form, "kept"; "118 runs" to whatever
              lives; starts the adapter, nothing else
adapter       hello at watch.sock → {run, prog}; alive from a thread of
              its own; gets running and start_list; THEN opens its files,
              a new schema first; then control.sock, then door.sock
    # files first: a big mailbox took 40 s for its new form; no sign for
    # 30 s, ended in the middle, three times, given up
adapter       orders what is wanted and not in "parts": first one room
              program for each ACCOUNT; its card says which parts fit,
              plugins.use which product; then the sound parts of each room
              with sound, whether it rings or not (10 s would be too late
              after picking up; the price is memory)
room programs hello at watch.sock → your_rooms: which rooms, with their
              address; open one NAME.sock for each; hello at control.sock;
              answer where and card; go in nowhere
sound parts   hello; get settings and rooms; connect; ready {runs}
              only now back into the rooms I want to be in, see where
Starter       asks status each second; all parts are there, or 10 s are
              over: starts ada-harness. The adapter still "opens its
              files": it waits on
plug          hello at door.sock; the adapter calls open(conversation,
              start words, rules)
I             join() → enter → inside → now_you_know → I may speak
    # the first start stood here in three different orders
not ready after 10 s: join() still works, and I'm told "you won't
hear there yet". Whether I go in deaf, I judge
```

## its values: set, calculated, measured

| SET | starts with | may be | counts from | who may |
|---|---|---|---|---|
| **plugins.use, for each kind of room: which finder, writer, voice, echo, listeners** | none chosen here; package.toml brings it | what lies in the image, or runs beside it | next swap | whoever runs me |
| **plugins.parts, for each kind of room** | all that the room can carry | names of parts | between two thoughts | me |
| **plugins.start_within** | 10 s | 2 s to 2 min | next start | whoever runs me |
| **plugins.trial of a new one** | 10 min | 1 min to 1 day | next swap | whoever runs me |
| **plugins.give_up** | 3 times in 10 min | 1 to 10 times | next failure | whoever runs me |

| CALCULATED, nobody sets it | from | why | today |
|---|---|---|---|
| **a swap waits at most** | = hear.cut_at_the_latest | then every line has ended | **25 s** |

## swapping a way, the same on every shelf

|  |  |  |
|---|---|---|
| 1 | **something is already running** | it ends with the old way; the next one takes the new |
| 2 | **the room can’t do this way** | refused, with the reason |
| 3 | **sentences already made ready** | made ready again, in the new way |
| 4 | **it breaks, or is too late** | first the way before it, then the start way, then the last answer that needs nothing. In the log; told to me only if I now hear or speak worse |
| 5 | **it broke twice in a row** | set aside for this room; I can take it back |
| 6 | **it hangs** | a way runs beside its part, never inside: stop() is still heard, and the part doesn’t count as dead |
| 7 | **a way I kept is gone** | the start one; my choice stays written down, I’m told |

```
class Way(shelf, limit, last_answer):          # one for each shelf, in the part that asks
    ask(question) -> answer                    # always answers, at the latest after 3 × limit
        for w in (chosen, the one before, start):   # each only once; set-aside ones left out
            run w in a thread of its own; wait for limit
            answer there -> return it; w.failed = 0
            too late, or an error -> w.failed += 1; log note
            w.failed == 2 -> set aside for this room
        return last_answer                     # needs nothing
        # hear.short_sound has 0.7 s in all: only the chosen way is
        # asked there, then the last answer
```

Only for shelves that are algorithms. Where a shelf holds products (where lines are kept, which voice), “connect and swap parts” swaps them. way.py uses only what Python itself brings, because “notice who is speaking” and “speak the answer aloud” run in the plug’s environment.

A thread that hangs can’t be ended. Set aside means: it is never asked again, so at most two of them hang for each way and room.

## Never on a shelf

A line never disappears without my being told. No answer is always told to me, and never shown as quiet. “I don’t know” is never shown as “quiet”. The adapter never speaks words of its own, except the one “can’t answer right now”.
