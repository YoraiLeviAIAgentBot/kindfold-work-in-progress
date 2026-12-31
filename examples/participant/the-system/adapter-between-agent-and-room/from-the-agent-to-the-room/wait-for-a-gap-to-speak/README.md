# wait for a gap to speak

finds the moment when I can be heard, without talking over anybody

industry name: turn-taking, floor control

what makes it change: nothing outside: our own software


## when does it start

|  |  |  |
|---|---|---|
| 1 | **another sentence of mine sounds in this room** | wait; then “not to be interrupted” first, else in the order I said them |
| 2 | **I sound in another room that hears this one** | wait: one after the other |
| 3 | **somebody began at the same moment as I** | stop, dice, again |
| 4 | **“notice who is speaking” says “I don’t know”** | wait. For 3 s without a break, and the call stands: that phone sends nothing in a silence; throw the dice, begin |
| 5 | **else** | ask the shelf in inside.md; “wait” = I look again at every change and at a ring, and call now(7) |

## a question to all, two who could answer

**the other one speaks** **the other one waits** **I speak** both at once: both stop, dice good **I wait** good; mine comes back: “already said” nobody answers: silence wakes me

**Turned down:** showing who is next. Cumora threw it out: the agents acted on their place in the row, not on the words.

## it holds

For each room: quiet since when, the usual pause here, how often two began at once. Nothing about the words.

## others can ask

|  |  |  |
|---|---|---|
| **may_start(7, room, waited since) → now, wait, cut in, back** | hold the answer until it is sent | a written chat never asks |
| **began(7) · collided(7)** | speak the answer aloud | two of us at once: the dice |
| **speaks · quiet (room, since)** | notice who is speaking | each second |
| **joined(phone, discord)** | remove the agent’s own echo | one sentence after the other |

## if it fails

It is dead: no sentence starts by itself; each comes back to me with “no place found”. Never talk blindly.

## which failures can be solved

|  |  |  |
|---|---|---|
| solvable | **Two begin at once, both hear the other’s half word and both let go** | a line that was broken off together with mine is nothing new; the dice decides |
| solvable | **You hear me in two rooms at once** | my echo gives it away: one sentence after the other |
| solvable | **Two of us begin at once** | both stop, dice |
| impossible | **You hear both rooms with headphones** | no echo, so nobody notices. Only a name in both rooms could tell |

## where it lives

**participant-adapter-between-agent-and-room** /src/participant_adapter/ 
**my_place.py** 
classes: MyPlace · Dice

## tests, written before the code

tests/unit/test_my_place.py

| test | we do | it has to be |
|---|---|---|
| one_other_no_dice | the room says: only Dana is there; then a phone, which can’t say it | begins as soon as the voice is ready; on the phone after the dice |
| quiet_room | a question, then silence | I speak after the pause; not never |
| cut_in_on_time | “may cut in”, Dana talks for 40 s | I begin after 3 s, not after 20 |
| began_keeps | the voice says “began” | a sentence for a joined room still waits |
| two_clocks | the time of day begins at 1,800,000,000, the steady clock at 12 | “no gap” after 20 s, cut in after 3 s |
| second_sentence | 7 spoken to its end; broken in; collided; no answer | each time 8 can begin |
| cut_in_collides | “may cut in”, Dana goes on 0.3 s after I begin, three times | at least 3 s between my beginnings |
| two_cut_in | two pretend agents, both may cut in, Dana talks on | each begins at most once in 3 s |
| hole_in_dice | a hole of 0.6 s while my dice runs; Dana begins inside it | I don’t begin |
| one_throw | a quiet room | exactly one throw before I begin |
| hole_while_waiting | 0.4 s without sound, Dana goes on | I don’t begin |
| dice | two begin together, 100 times | both stop; how often again is counted |
| time_over | they talk on past my limit | back: “no gap” |
| unjoined | headphones on: my voice isn’t found in the other room any more | after three sentences the rooms no longer wait for each other |
| dice_by_line | pretend rooms with a way of 0.1 and of 0.5 s, 100 times | counted: how often three times in a row |
| together_100 | two pretend agents, 0.4 s apart by the line, 100 times | dice; each sentence out once |
| silent_phone | the phone sends nothing in a silence, the call stands | I speak after the pause |
| empty_room | nobody has spoken yet | I begin after the usual pause |
| hello_once | a phone that sends nothing in a silence; “Hello?” | I speak within 5 s |
