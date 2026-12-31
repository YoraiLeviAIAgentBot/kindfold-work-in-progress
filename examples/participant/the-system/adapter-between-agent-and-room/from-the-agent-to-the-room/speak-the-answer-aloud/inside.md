## inside: how it falls silent

```
open = {}                          # sounds that began while I speak
perhaps(x, at_most):  open += x
    this sentence may not be interrupted: go on, to its end
        # I had said so beforehand, and it stopped
    else held: sends nothing, i stays
nothing(x):  open -= x;  empty → speaking again
    # one for the whole room: Dana's "mhm" let me talk on over
    # Alex's "no, wait"
break_in(x): what = ask the shelf voice.broken_in (go on, quieter,
        first second still out, stop); its start: stop
    stop → back: "went out up to word …": the word of last_left, from the
        room's answer to stop(), not of what we had only given it
    may not be interrupted → go on; the line says "began while I
    spoke", and "out" says from which word it was spoken over
break_in(x, "together"): stop, and tell my sentence so
the room says "held": stop; back, "on hold", up to word k
held longer than the largest at_most → stopped, 0.1 s after hearing's
    own ring, so the two never race
I had cut in: after 2 s look once: does the sound that ran before me
    still run without a gap? → stop, back: "they talk on"
    # only sounds that begin after me were looked at. I'd have gone
    # on talking over Dana to the end
open is empty at the start of each sentence; one for each room
hearing's connection closes: held at once; not back in 0.7 s: stopped
    # 3 s only when it hangs. And a hearing that came back knew
    # nothing of x, so I stayed held for good
hearing comes back: every old x counts as a break-in

every 20 ms by the clock, never catching up:
    if speaking and piece[i] is ready and fewer than may_send under way:
        # may_send = the room's answer to play(): 4; Meet 10, because it
        # takes only whole 0.1 s
        # it waited for the fifth piece, the voice for its first "left":
        # silent for ever
        give it to the room;  i += 1
    the room says "left": one place is free again
    the last piece is handed over, and the maker said "end": send kind 6
        # nobody told the room that it was the last: in Meet up to 4
        # pieces lay there for ever, and I never heard "out"
    not ready: send nothing; longer than 0.5 s, and not held: I'm told,
        and the maker counts as dead, see below
        # it hung without dying: no other sentence could ever begin

another voice is chosen: from the next sentence on
    # piece 50 of the new one is another word than piece 50 of the old
the maker is dead = an error, or its service beside us is gone, while
    this program lives: asked once more, from the next word on; no sound
    in 1 s: back, "up to word k"; fails again: the plug-in manager starts
    this program anew with the maker before it, for the next sentence
the maker is a service behind a gate: as long as the gate has the call,
    waiting or begun, that is no death. Neither 0.5 s nor 1 s count, only
    3 s of waiting, and 3 s since "begun" (guesses): then back, "up to
    word k"; this program is never started anew for it
    "service failed", no sound of this stretch had come: back at once,
    "up to word k", not asked again (the gate has tried twice); sound had
    come: asked ONCE from the next word on, then back
    a sentence goes back for any reason: drop {no}
        # else the gate makes it later, for nobody
    # bob's sentence was being made, mine waited in the same queue: my
    # healthy voice was "dead" three times, and given up
the adapter's connection closes: this sentence to its end (a break-in
    still stops it), no new one, and what was only prepared is thrown
    away; connect again, every 0.2 s; then tell
    once how 7 ended: "went out up to word k"
this program is dead: "perhaps", without a number of a word; nothing goes
    on by itself      # whoever knew the word is dead, too
```

What is already under way still sounds; nothing else has to be emptied, as far as the source shows.

## its values: set, calculated, measured

| SET | starts with | may be | counts from | who may |
|---|---|---|---|---|
| **voice.on, for each room** | on | on, off | at once | me |
| **voice.speed** | 1 = the product’s normal | what its card says | next sentence | me |
| **voice.ahead** | first 2 s | 0.5 to 10 s | next sentence | whoever runs me |
| **voice.stuck_after** | 0.5 s | 0.2 to 3 s | next sentence | whoever runs me |

| CALCULATED, nobody sets it | from | why | today |
|---|---|---|---|
| **voice.stop_within** | = room.ready_ahead + 0.02 s | what lies ready at the room still sounds | **0.1 s** |
| **stops without hearing after** | = check.silent | one value, not two | **3 s** |

| BROUGHT ALONG by the product | starts with | who may |
|---|---|---|
| which voice | comes with the product | me |
| its own knobs | comes with the product | whoever runs me |

## its shelves: ways that can be swapped

### Somebody begins while I speak

**voice.broken_in**

`somebody_began(since, before or after me, had I cut in) → go on, quieter, stop`

**algorithms** , pattern Strategy; the first in the list is the start way

**answers within 0.1 s** , else: stop

|  |  |  |
|---|---|---|
| **finish a second** | I began less than 0.5 s ago: stop, dice again. Else first second out, then stop. I had cut in: 2 s out, then stop | 0.5, 1, 2 s |
| **stop at once** | stop; the rest back to me |  |
| **quieter, then stop** | half as loud; they go on for 0.8 s: stop; they stop: loud again | half, 0.8 s |
| **go on** | go on |  |
| **+** | a new plugin |  |
