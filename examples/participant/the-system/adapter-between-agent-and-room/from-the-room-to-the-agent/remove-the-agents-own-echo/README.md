# remove the agents own echo

takes my own voice out of what I hear: your loudspeaker plays it, your microphone brings it back, and I’d stop for myself or answer myself

industry name: acoustic echo cancelling

what makes it change: a product, and the room


## its states

![drawing](drawing-1.svg)

## What goes through it

|  |  |  |
|---|---|---|
| **sound piece** | phone, mixed, 21:47:03.02, number 151 | 20 ms; 16,000 whole numbers of 16 bit a second, one channel. The room door converts, nobody else |
| **clean piece** | the same, own voice: taken out | or: “perhaps some left”, or: “not checked” |
| **what I am saying now** | time, sound | from my voice, so that it can be taken out |
| **delay of my own voice** | 0.42 s | it measures it again and again, 0 to clean.longest (5 s), by matching the two sounds; until then “not checked” |

## my own voice comes back

|  |  |  |
|---|---|---|
| 1 | **from this room** | take it out; each voice has a loudspeaker of its own, so a delay of its own. One mixed sound: up to 3 delays in it (a guess), each found by comparing; the product runs once for each. More than that: “perhaps some left” |
| 2 | **from another room** | take it out too, with the delay of that way, again for each voice |
| 3 | **not measured yet** | say so to “notice who is speaking”; it tests by being quiet for a moment |
| 4 | **my voice from another room is found here** | tell “wait for a gap to speak”: somebody hears both rooms |
| 5 | **something is left over after taking out** | that is you: a break-in as always |
| 6 | **a line opens while another voice sounds that I hear elsewhere too, or up to 5 s after it** | compare the two sounds. They fit: mark “sounds like line 47, 0.3 s later”. Nothing is taken out, nothing thrown away |

## what plugs in here

**“Connect to speech products”**: one plug for each product, its contract, and what we want to find out.

## others can ask

|  |  |  |
|---|---|---|
| **sound piece(room, number)** | connect to the room | 50 each second |
| **what is leaving now(sound, piece, room)** | connect to the room | from every room, not only this one; the last place we know |

## its contract, written out

**Contract “remove the agent’s own echo”: ours, built once.** Our part finds the delay and keeps it; the product only subtracts.

- **It promises** gives on every piece of sound, and says what became of my voice in it: taken out, perhaps some left, not checked, none of mine
- **It needs** must have both: the sound that comes in, and, from each room’s door, what is leaving now
- **It is asked** **delay** (from room, to room) → so long, measured when; or unknown
- **It tells by itself**
  - **clean** (room, piece, sound, what became of it)
  - delay changed
  - my voice heard from another room
- **How late** 0.05 s. Nothing for 0.1 s: “notice who is speaking” takes the raw piece, “not checked”
- **Kept** my voice for as long as the longest delay; older sound it asks from the room’s door. The last 5 s of every other voice it hears, of the other rooms, too. One delay for each way my voice takes: up to three in a mixed sound
- **What it may not do** leave out a piece, call a hole silence, decide whether it was a break-in

**The check**

| we do | we look |
|---|---|
| only my voice comes back, 0.1 to 3 s late | no line opens, or “perhaps some left” |
| somebody speaks over it | their words are still there |
| the delay jumps | “perhaps some left” within 2 s, never “taken out” |
| 6 s late, longer than we look | “no echo”: it counts as a person, my voice stops; never “taken out”. The remedy: a larger clean.longest |

## if it fails

The raw sound goes on, marked “not checked”; every line during my own voice is marked “perhaps echo”.

## which failures can be solved

|  |  |  |
|---|---|---|
| solvable | **My voice comes back from two rooms** | I know what I said and when. One delay for each pair: where I speak, where it is heard |
| impossible | **You break in before the echo is measured** | stop: until I have sounded for 3 s and 5 s more are over; mostly once in a room, also with headphones |

## where it lives

**participant-adapter-between-agent-and-room** /src/participant_adapter/ 
**echo_remover.py** 
classes: EchoRemover · Delay

## tests, written before the code

tests/unit/test_echo_remover.py

| test | we do | it has to be |
|---|---|---|
| three_voices | three talk for 10 s, then silence | my echo is still found |
| fetched_later | “notice who is speaking” was dead while I spoke | no line with my own words |
| killed | “remove the agent’s own echo” dies, “wait” | my voice stops all the same |
| one_phone_line | two agents and Dana on one line; Bob’s sentence comes back in the same stream, out of Dana’s loudspeaker | marked “sounds like line 47”; found from 0.1 s back, never at 0 |
| two_ways | my voice comes back in one mixed sound after 0.3 s and after 1.1 s | both taken out; a small shift drops no handle; “notice who is speaking” gets the longer one as “the way there and back” |
| headphones | nothing of mine comes back: a sentence of 6 s, “mhm” at second 4; 6 s of silence; two more, “mhm” in each | the first stops, the other two go on |
| speaker_on_later | “no echo”, then the loudspeaker is switched on | one stop at most, then to the end |
| other_room_held | Discord on hold, Dana speaks on the phone | her line, whole |
| other_room_other_numbers | the phone at piece 9,000, the group call at 200; my phone sentence comes back in the call after 0.4 s | taken out; the voice in the call doesn’t stop |
| yes_from_the_speaker | Dana’s “yes” inside your sound; then your own | marked; not marked |
