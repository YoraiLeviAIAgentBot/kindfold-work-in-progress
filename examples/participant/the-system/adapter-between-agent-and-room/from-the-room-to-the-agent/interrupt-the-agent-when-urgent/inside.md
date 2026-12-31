## how words get into me: all the ways

One thought, from left to right. A coloured field: here this way can bring me words. In one single long thought nothing can come in; there is only breaking it off.

|  | free | I begin | thinking, long | before a step | the step runs | its result | between two steps | the end |
|---|---|---|---|---|---|---|---|---|
| **a message** the program that drives me hands it over; some harnesses keep a waiting line for it needs: a door for messages | wakes me |  |  |  | step goes to the background, I read at once |  | yes |  |
| **a hook** a small piece of ours that my harness calls at fixed moments needs: a harness with hooks |  | yes |  | step comes back with the words |  | yes | some: before every question to the model |  |
| **riding along** the answer of each of our own commands carries what was said meanwhile needs: only that I run commands |  |  |  |  |  | yes |  |  |
| **a small shell of ours** every command of mine runs through it. Somebody speaks: the command goes on by itself, and the shell comes back at once with the words. Stopping it stays mine needs: that I may choose the shell; only for commands, not for other steps |  |  |  |  | yes: the command goes on | yes |  |  |
| **listen()** a command I call myself; it waits, and its answer is your words. It comes back before the harness’s limit: “nothing new since 21:47” needs: only that I run commands |  |  |  |  | yes, but only when I call it |  |  |  |
| **a background command** it runs beside me; each line it writes comes to me. It can run out after a while: then the door starts it again, or I’m told needs: a harness that passes such lines on | wakes me |  |  |  |  |  | yes |  |
| **quietly into the history** the words lie there and I read them next time; nobody is woken. Good for “Dana came in” needs: a harness that allows it | no waking |  |  |  |  |  | yes |  |
| **typed keys** words typed into my window, then Enter. No receipt, and it can land in a half-typed line needs: a terminal | wakes me |  |  |  |  |  | yes |  |
| **breaking off** the roughest: the thought is gone, and I start again with the words needs: a harness where a thought can be ended |  |  | breaks it off |  |  |  |  |  |
| **a go-between** stands between my harness and the model and adds the words to each request. The last choice: it sees everything, and can make my earlier thinking invalid needs: the model’s address can be changed |  | yes |  |  |  | yes | yes |  |

## inside: as code would do it

**First draft, on paper, for one path:** a written chat, “no, wait, keep March”, while the agent clears photos. Not run, not tried. **Red** = it broke when we played it by hand, and is mended.

```
def line_ready(l):     # also when the clock rings, and at quiet()
    # without "old" it rang for ever and nobody was tapped
    if my memory is being tidied:  return         # "over" asks again
    if no thought runs:            return door.wake_soon()
    if l is neither unread nor offered: return     # I have it
        # its ring came at second 20, I had it since second 5, and my
        # step went into the background for nothing
    if listening: wake listen();   return
        # listen() is a step inside a thought, and I tapped myself
    if not l.ends_thought():       return         # by its kind
    if l.no in tapped:             return         # once for each
    if l.kind == "it rings": tapped.add(l.no); return door.urgent(l)
        # at once, undisturbed or not. Whether I pick up is mine
        # I had asked for 2 min undisturbed; the ringing was long over
    if undisturbed_until > now:    return ring_me(undisturbed_until)
    old = steady() >= l.arrived + 20 s
    if old or (may_end(thought, l) and quiet(l.room)):
        tapped.add(l.no);          return door.urgent(l)
    if written and may_end(thought, l): ring_me(l.no, 1 s)
        # a post isn't quiet in its first second; the next look came
        # after 20 s
    else: ring_me(l.no, what is left of 20 s)   # one ring for each line

def urgent(l):      # in the door; "a step" never means listen()
    # "a step runs", here and everywhere: asked for, not over, and not in
    # the background
    if steps run and the harness can move them:
        move every one of this go; ring_me("gap", l.no, 3 s); return
        # nothing is ended. "Can't": as if it couldn't
        # moved, no "done" came for it, no ring was left: the words
        # lay there
    if a step runs:   return   # step_done() rings again
    the card says "before a step: can't" and "while I think: can":
        plug.give(mail.hand(thought, 'gap'), "next gap")
        read "now" → got(…)
        read "at the next gap", "at the end" → they stay 'offered';
            go_over() makes them arrived
            # "taken" counted as known: the sentence I was just
            # making went out blind
            the thought ends first → not_taken, "perhaps already seen"
        refused, "too late" → mail.not_taken(…)
        # one way at a time: where the hook brings the words, not this
        # it stood on every card, and no line of code used it
    ring_me("gap", l.no, 3 s)     # and return: never stand and wait
    # it waited here for my next step, and so couldn't answer that
    # very step: I was told "I can't hear", your words lying ready

def rang("gap", l):    # and rang("end"): while my memory is tidied, return
    # 43 had ordered its ring before the tidying began, and broke it off
    if not l.ends_thought(): return    # say, the ringing is over
    if a step runs: return             # step_done() rings again
        # a room I had set to "not before a step" ended my thought in
        # the middle of a running step
    a step of mine is in the background, and the card doesn't say that
        ending a thought leaves it alone: return; the next gap has it
    if l is still not handed over: end(thought); ring_me("end", 3 s)
        "can't": never_mind("end"); not asked again for this thought. The
            words come before the next step, or when the thought is over
        # it counted as "won't end": the health check was told, and the
        # sign said "can't answer now", with everything in order

def rang("end", thought):
    still the same thought: end it once more; then tell the health check
```

## its values: set, calculated, measured

| SET | starts with | may be | counts from | who may |
|---|---|---|---|---|
| **tap.quiet_before** | 1 s | 0 to 5 s | next line | me |
| **tap.undisturbed_max** | 2 min, which is also the most | 0 to 2 min | next thought | me |
| **tap.too_old.limit** | 20 s | 5 s to 10 min | next line | me |
| **tap.window: who talked with me lately** | 5 min | 0 to 1 h | next line | me |
| **tap.no_stop_after** | 3 s | 1 to 10 s | next thought | whoever runs me |

## its shelves: ways that can be swapped

### Whose words may end my thought?

**tap.whose_words**

`may_end(thought or waiting, line, whom I answered here) → yes, no`

**algorithms** , pattern Strategy; the first in the list is the start way

**answers within 0.1 s** , else: everybody

|  |  |  |
|---|---|---|
| **everybody** | yes |  |
| **whoever I talk with** | nobody answered here yet: yes. Unclear who: yes. I answered them in the last 5 min: yes. Else no | window 5 min |
| **one I choose** | it is surely this voice: yes. Else no | needs: voices told apart |
| **a question I wrote beforehand: judgment I lend out** | “are they planning something for Thursday?” A small model answers yes or no for each finished line. Not sure: no; the words come with my next step, with a note: “the small model said no”. Never the start way | needs: a small model; to be tested: Hebrew, and how fast |
| **nobody** | no |  |
| **+** | a new plugin |  |

### When is a line too old?

**tap.too_old**

`due(line, thought) → time, or never`

**algorithms** , pattern Strategy; the first in the list is the start way

**answers within 0.1 s** , else: after 20 s

|  |  |  |
|---|---|---|
| **after a while** | when its words were there + 20 s | 20 s; 5 s to 10 min |
| **by kind of room** | spoken + 20 s, written + 60 s | 20 s, 60 s |
| **at the end of my thought** | never |  |
| **+** | a new plugin |  |

### Broken off again and again?

**tap.again**

`next(how often in a row) → what now`

**algorithms** , pattern Strategy; the first in the list is the start way

**answers within 0.1 s** , else: told, no more

|  |  |
|---|---|
| **told, no more** | “third time, 70 s lost” stands with the words. Whether the next thought stays undisturbed, I say beforehand: let_me_finish() |
| **+** | a new plugin |
