# interrupt the agent when urgent

reaches me while I’m deaf, without breaking off every thought

industry name: interrupt control, preemption

what makes it change: nothing: it asks only the door

here a thought of mine is broken off


## states of a thought

![drawing](drawing-1.svg)

## is it urgent enough to break in?

|  |  |  |
|---|---|---|
| 1 | **no thought, no step I wait for, or I’m listening** | nothing |
| 2 | **news that may always end a thought (see “keep every message until read”: it rings)** | urgent, now; once for each |
| 3 | **I asked to finish, time not over** | nothing |
| 4 | **from somebody who may break in: line complete, 1 s since the last sound or the last post, and nobody is writing** | urgent, now |
| 5 | **oldest line that came after the last hand() is over 20 s** | urgent, now |
| 6 | **else** | with my next step |

## it holds

|  |  |  |
|---|---|---|
| **thought** | 12, since 21:46:40 | empty = none is running |
| **who may break in** | you | answered by the way on its shelf |
| **limit** | 20 seconds | when a line is too old, counted from the moment its words are there; “off” is possible |
| **undisturbed until** | empty | only if I asked before the thought began |
| **broken off** | 3 times, 1 min 10 s | so that I can feel what it costs me |

## a voice I choose

A name from the room, or “voice 1”. **The ear was swapped or started again:** “voice 1” is void, because the new ear counts anew. I’m told, and choose again; until then the start way counts. The new ear takes over only when I’m not in a thought, unless the old one is dead. Names from the room stay.

## What others can tell it

|  |  |  |
|---|---|---|
| **began(number) / ended(number)** | deliver words to the agent | a thought starts or is over |
| **setting changed(name, room)** | settings the agent can change | it asks for the value anew |
| **let_me_finish(at most 2 min)** | me, before I think | only the next thought. In the middle of one I can’t say anything |
| **ring(“line too old”)** | clock and reminders | I asked it to ring; it doesn’t know why |
| **line ready** | keep every message until read | looks at the rows again |
| **answered(who, room, when)** | hold the answer until it is sent | so I know whom I talk with |
| **quiet(room, since)** | notice who is speaking | looks at the rows again |

## the door then hands me

|  |  |  |
|---|---|---|
| 1 | **first of all** | “You were broken off by line 43: … Your old work was: checking the photo folder. Whether it still counts, decide from these words.” Without it I don’t notice: tried 29 and 30 December; with such a sentence right in 4 of 4 tries |
| 2 | **who it is from** | the adapter hands it on; it is never by itself a person’s yes |
| 3 | **what I had already said and done** | in this thought, as far as the harness shows it |
| 4 | **the lines** | 43: “keep that folder”, and how many more wait |
| 5 | **why** | somebody who may break in, or: too old |
| 6 | **what I was at** | “checking the photo folder”, if the agent’s program shows it; the thought itself is gone |
| 7 | **what still runs** | one command, since 21:46:52 |

## if it fails

The harness can’t end a thought: the words come before the next step. Doesn’t stop within 3 s, though it can: once more, then tell “restart parts that died”. A tap names its thought, so it never hits the next one.

## where it lives

**participant-adapter-between-agent-and-room** /src/participant_adapter/ 
**tapping_me.py** 
classes: TappingMe · Thought

## tests, written before the code

tests/unit/test_tapping_me.py

| test | we do | it has to be |
|---|---|---|
| gap_near | a line, a step comes 2 s later | nothing ended; the words at that step |
| no_gap | a line, no step in sight | the thought ends exactly once |
| just_ended | it ends by itself in the same moment | no “broken off” |
| cannot_be_ended | a line is urgent, the harness answers end with “can’t” | asked once; the health check hears nothing; the words come before the next step |
| once_each | 43 has tapped; the clock rings | no second tap |
| moved_no_done | a step was moved, no answer comes for it | after 3 s the thought ends once, the copy goes on; where that isn’t known: the next gap |
| old_ring | 43 handed at second 5, a step runs at second 20 | the step isn’t moved |
| give_where_no_hook | a harness without a hook before a step | 43 at the next gap, nothing ended |
| step_after_tap | 43 is urgent, a step comes 2 s later | answered within 0.3 s, nothing ended |
| rings_undisturbed | undisturbed for 2 min; it rings at second 5 | urgent at second 5, once |
| rings_other_person | I talk with Dana, Sam rings | the same |
| rings_apart | two lines wait | two rings |
| quiet_room | 43 in a room “not before a step”, a step of 60 s | nothing is ended |
| urgent_in_step | 43 is urgent during a step; then I think for 5 min and order nothing | the thought ends once, 3 s after the step |
