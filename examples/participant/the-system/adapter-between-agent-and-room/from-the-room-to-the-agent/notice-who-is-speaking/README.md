# notice who is speaking

knows at once: somebody speaks, who, and when it is over

industry name: voice activity detection, endpointing, barge-in

what makes it change: a product, and the room


**The ear is four parts in a row:** “remove the agent’s own echo”, “notice who is speaking”, “speech to text”, “detect an interruption”. Sound comes in; a line with words, speaker and marks comes out. Each does another kind of work and has products of its own.

## states of a room

![drawing](drawing-1.svg)

## Who opens a line, who fills it

|  |  |  |
|---|---|---|
| **1. “notice who is speaking”** | open(phone, from) → 43 | you begin. My voice hears it too: “somebody begins, after me” |
| **2. “speech to text”** | listens along | it gets the same clean sound, and the number 43 |
| **3. “notice who is speaking”** | quiet(43, to) | you stop |
| **4. “speech to text”** | fill(43, words, who, doubt) | or note_sound(43) |
| **also: “speech to text”** | two_voices(43, from piece) → “notice who is speaking” opens 44 | two voices were in one line |
| **5. “keep every message until read”** | “words missing” | if nobody answers within 5 seconds |

## is it a break-in?

|  |  |  |
|---|---|---|
| 1 | ****asked for every sound, not once for a line**** | a sound is a voice without a gap of 0.2 s; a line can hold several: “mhm”, and half a second later “no, wait” |
| 2 | **was already talking before me** | no |
| 3 | **this sound runs without a gap since before I began, or went on** | no |
| 4 | **a sound begins after me** | perhaps: my voice pauses, and a listener is asked. From here 0.7 s are counted |
| 5 | **the listener says “goes along”, and the sound is over** | nothing: my voice goes on. It counts only for this sound; the mark hangs on the sound, not on the line |
| 6 | **the voice still goes on after the 0.7 s, whatever the listener said: “mhm, but wait”** | yes |
| 7 | **wants something, can’t tell, or no answer** | yes |
| 8 | **the finder can’t tell whether it is a voice** | while I speak: counts as one; while it is quiet: it doesn’t |

## two voices at once

|  |  |  |
|---|---|---|
| 1 | **the room gives each voice apart** | two open lines, each with its name |
| 2 | **one mixed sound, and the voices can be told apart** | one open line; the first voice fills it, the others become lines with the same beginning |
| 3 | **one mixed sound, and they can’t** | one line, who = unclear, mark “several at once”. Whether it was a yes, I judge |

## somebody talks for long

|  |  |  |
|---|---|---|
| 1 | **longer than 15 s, a small pause** | quiet(43, goes on), then open → 44; only “notice who is speaking” opens lines |
| 2 | **no small pause until hear.cut_at_the_latest** | cut there, mark “cut in the middle” |

## what it holds

|  |  |  |
|---|---|---|
| **the last second** | 1 s of clean sound | so that the first syllable isn’t lost: a line begins 0.3 s before the voice was noticed |
| **usual pause, for each voice** | 0.4 s | after ten speeches: a speech ends at twice this, between 0.5 and 2 s |
| **a speech** | line 43, voice 1, from, to, during my own sentence: no | what “notice who is speaking” remembers |

## somebody drops out and comes back, the room goes on

|  |  |  |
|---|---|---|
| 1 | **their sound stops, or the room says “left”; the others go on** | state(room, voice), where the room gives voices apart: “Sam: gone since 21:47:10”. On a phone there is only the room |
| 2 | **no pieces from this one voice for 2 s, and the line itself is alive** | quiet: whoever is muted sends nothing. Its open line ends: “perhaps cut off” |
| 3 | **gone, and their line was open** | ends, mark “cut off”; never as a finished sentence |
| 4 | **I speak meanwhile** | “went out up to word 5, there: Dana, Bob”; only in rooms that say who is there |
| 5 | **the one I wait for is away** | I’m woken as always; beside the name stands “away since 21:47:10”. Whether I go on waiting, I judge |
| 6 | **they are back, with a new stream** | the same name in the room: they may break in as before. Two with one name: both may |
| 7 | **and I’m told once** | “Sam back, away 21:47:10 to 21:48:30; your sentences 8 and 9 fell into it”. It wakes me if a line of theirs was cut off or a sentence of mine fell into the gap; else it comes along later. Whether I say it again, I judge |

## What it must never do

Take a noise for a voice. Say “quiet” when nothing arrives: 2 s = “I don’t know”, 10 s = “gone”. Guess a name. Carry “voice 1” over to a new way of telling voices apart.

## what plugs in here

**“Connect to speech products”**: one plug for each product, its contract, and what we want to find out.

## its contract, written out

**Contract “notice who is speaking”: ours, built once.** One clock for all contracts: the room’s door numbers every piece of sound, in and out, and nobody uses a time of their own.

- **It promises** tells for each room: somebody speaks, quiet, I don’t know, gone. It alone opens and ends lines
- **It needs** clean sound with a number on each piece; from the room’s door, what is leaving now; a voice finder. Better with: short-sound listener, which voice, words so far
- **It is asked** **state** (room) → speaks, quiet, don’t know, gone, since piece …; also told each second, so the voice needs nothing else to notice that “notice who is speaking” is dead
- **It tells by itself**
  - **open** (room, line, from piece …, before me, at the same time, after me, or can’t tell)
  - **perhaps** (room, piece) → my voice pauses; then **break_in** (room, piece): stop, or **nothing** (room): go on. Straight to the voice, never waiting for a line number
  - **quiet** (line, to piece …)
  - **cut** (line, goes on as line …)
- **What do the words mean?** “from”: the piece where the voice begins, not where it was noticed. “Quiet”: the speech is over, not a pause in it
- **At the same time** what reaches us sooner after I began than my voice needs there and back, was said before you could hear me
- **How late** open: 0.4 s after the voice began · break_in: at once, a short sound 0.7 s at most · quiet: 0.5 to 2 s after the last sound
- **If nothing comes** no pieces for 2 s: don’t know; 10 s: gone. “Notice who is speaking” itself silent for 3 s: my voice stops. Never “quiet”
- **The same twice** quiet counts once. A voice after it: a new line
- **If it was dead** it asks the room’s door again from the last piece it heard; that sound goes through “remove the agent’s own echo” too. In the middle of a line: it goes on with 43 and doesn’t open 44
- **What it may not do** write words, guess a name, judge whether I’m meant, end my thought

**The check**

| we do | we look |
|---|---|
| I speak; “mhm”, half a second, “no, wait” | paused, went on, paused, stopped |
| I speak; “mhm, but wait” in one breath | stopped 0.7 s after the pause began |
| two speeches, a pause of 0.6 s between them | one line or two, as it is set? |
| no pieces for 5 s | “don’t know”, never “quiet” |
| all pieces arrive 0.5 s late | “from” is the same as without |
| I begin, somebody else 0.3 s later, my voice needs 0.8 s there and back | “at the same time” |
| a speech of 40 s without a pause | cut at 25 s, nothing missing in between |

## if it fails

It is dead: “I don’t know”, never “quiet”; my voice stops; “restart parts that died” starts it again. It then asks “connect to the room” for the sound since the last piece it heard; what is older than the door keeps becomes one line: “couldn’t hear, from … to …”. No sound comes: open lines end at the last sound, mark “cut off”.

## which failures can be solved

|  |  |  |
|---|---|---|
| solvable | **Another agent says “delete March”, your loudspeaker plays it, and it comes to me under your name** | the same words, just before, by another voice in this room: the line is marked “sounds like line 47, 0.3 s later”. It is never thrown away: you may really repeat it |
| solvable | **Dana’s “yes” comes out of your loudspeaker and back as yours** | compared by sound, where Dana has a voice of their own somewhere: a mark. All voices mixed into one: impossible to know |
| impossible | **Who speaks, on one mixed line, for sure** | “unclear”, never a guess |
| impossible | **What some short sounds mean** | can’t tell: stop |
| solvable | **“Notice who is speaking” was dead for ten seconds** | it listens to the kept sound afterwards |

## where it lives

**participant-adapter-between-agent-and-room** /src/participant_adapter/ 
**hearing.py** 
classes: Hearing · OpenLine

## tests, written before the code

tests/unit/test_hearing.py

| test | we do | it has to be |
|---|---|---|
| says_and_mutes | “no, wait”, then muted at once | the line ends after the usual pause, with words |
| all_muted | all mute themselves, I speak for 20 s | I’m not cut off |
| mhm_then_no | “mhm”, half a second, “no, wait” | held, on, held, stopped |
| unknown_voice | a voice before its name is known | a line, who unclear |
| pause_in_sentence | a pause of 0.6 s in the middle of a sentence | still one line |
| two_voices | two voices on an account with a name | the name is not carried over to the second |
| wait_next_door | “wait” on the phone, I sound in the group call | stopped there |
| no_gap_two | one mixed sound: “wait, keep March”, and Dana at once, for 40 s | the words are with me within 10 s and the writing |
| two_echoes | my voice comes back after 0.4 and after 0.9 s | my sentence to its end |
| loud_in_middle | the loudspeaker goes on in mid-sentence | I stop once at most |
| together_talks_on | both begin, the other one goes on | mine back, with all their words |
| i_sound_missing | the voice doesn’t tell that it sounds | red |
| joined_room | I sound on the phone, “wait” in the group call | stopped |
| second_mhm | “mhm”, half a second, “mhm, but wait” | held, on, held, stopped |
| hearing_back | killed at second 3 of 43, back after 6 s | one line, whole |
| hearing_given_up | killed three times | 43 “missing, hearing died”; my waiting sentence comes back, “no hearing there” |
| adapter_away | the adapter is dead for 5 s, Dana says a sentence | one line, all words |
| first_echo_with_gap | “Okay.”, 0.3 s, “March stays.”; its echo after 1.2 s; then Dana’s “wait” instead of the echo | one pause, then to its end; stopped |
| adapter_hangs_wait | the adapter hangs, I speak, Dana: “wait” | quiet as fast as always; one line later, with its words |
| first_echo | my first sentence, its echo after 0.4 s; after 1.2 s | both times a pause of about 1 s, then to its end |
| voice_gone | the voice disappears in the middle of a word | over within 2 s, “perhaps cut off” |
| not_yet_then_along | a listener says “not yet” twice, then “goes along”; Dana’s “mhm” is over | asked again each time, my voice goes on |
| along_then_wants | “goes along”, then “wants something” in the same sound | my voice stops |

## my own echo isn’t measured yet (once for each voice)

|  |  |  |
|---|---|---|
| 1 | **a sound begins d seconds after me** | my voice pauses just as long: d + 0.3 s, 5 s at most |
| 2 | **it ends about d seconds after I paused** | my echo: the delay is d, I go on from the word where I stopped; the line stays “perhaps me” |
| 3 | **no echo, and it began within 0.5 s of me (phone: 1 s)** | two of us began together: both stop and throw dice; no listener is asked |
| 4 | **it goes on longer** | a person: stop; mark “mixed with my own voice” |
| 5 | **it ends earlier, or can’t tell** | stop |
