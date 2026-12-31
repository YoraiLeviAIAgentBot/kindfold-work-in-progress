# speak the answer aloud

makes my sentence heard, and stops at once

industry name: speech synthesis, playback

what makes it change: a product, and the language

here my voice stops


## its states

![drawing](drawing-1.svg)

## what no way may change

|  |  |  |
|---|---|---|
| 1 | **“notice who is speaking” silent for 3 s** | stop, tell me |
| 2 | **“not to be interrupted”** | go on, to its end; the line says “spoken while you spoke” |
| 3 | **“notice who is speaking” isn’t sure yet: a short sound** | pause, 0.7 s at most; while my echo is being measured: as long as “notice who is speaking” says |
| 4 | **“notice who is speaking” says: somebody breaks in** | ask the shelf in inside.md |

## what plugs in here

**“Connect to speech products”**: one plug for each product, its contract, and what we want to find out.

## others can ask

|  |  |  |
|---|---|---|
| **prepare(7, words) → ready** | hold the answer until it is sent | makes the first 2 s |
| **start(7, from word 1, cut in or not, may be interrupted)** | hold the answer until it is sent | begins at once; after a pause it goes on from the word where it stopped |
| **stop(7) → went out up to word 5** | hold the answer until it is sent | silent within 0.1 s |
| **perhaps · break_in · nothing (room, piece)** | notice who is speaking | straight, without a line number |

## it announces

|  |  |  |
|---|---|---|
| 1 | **went out (7, up to word 5 of 5)** | my sentence; I hear of it through the door |
| 2 | **what I am saying now (sound)** | “remove the agent’s own echo”: takes it out of what I hear |
| 3 | **back with you (7, reason)** | me |

## its contract, written out

**Contract “speak the answer aloud”: ours, built once.** The first version had both in one box, and nobody could have built from it. The same cut fits every part with products: our part once, a small plug for each product.

- **It promises** one sentence of mine is heard in one room, and I stop handing on sound within 0.1 s of “stop”, whether the maker below has stopped or not. When to begin, “wait for a gap to speak” decides
- **It needs** **from the room’s door:** it takes sound, and says how much of it has left.
- **From “notice who is speaking”:** its state each second, perhaps, break_in, nothing; each with the room. Without hearing it doesn’t start
- **It is asked**
  - **prepare** (number, room, pieces of text) → ready, or can’t (reason); it finds the language by the letters, unless I say
  - **start** (number, from word, cut in or not, may be interrupted or not) → began (time) pausing, going on, quieter: by itself, on “notice who is speaking”’s perhaps and nothing
  - **stop** (number) → went out up to word …
- **It tells by itself**
  - began
  - went out up to word …, or “about word …” of all the words
  - broken off (reason, up to word …)
- **What is a word?** what stands between two spaces in my text, counted from 1. 0 = nothing went out
- **How late** ready: first 2 s of sound within 1 s · began: 0.1 s · stop, hold: 0.1 s · no new sound for 0.5 s in the middle: the maker is asked once more, from the next word; nothing in 1 s: broken off
- **Kept, thrown away** after hold the rest is kept, so it goes on at once. After stop it is thrown away and made anew. Stop while it prepares: “up to word 0”
- **If nothing comes** whoever asked says “perhaps heard”. Never “heard”, never said again by itself
- **The same twice** start(7) twice: one voice. stop(7) after the end: the last answer once more. An unknown number: refused
- **A break-in while it is on hold** it stays quiet, the rest comes back to me. The shelf decides only when it wasn’t paused: both began at once, or I had cut in on purpose. The 0.5 s without sound don’t count during a hold
- **What it may not do** change words, answer, keep sound or words
- **Form of the sound** whatever the maker gives, it turns into what the room’s door wants, in this one place
- **Version** a new field may come, none may change its meaning. What doesn’t fit is refused at plugging in, not in the middle of a talk

**The check**

| we do | we look |
|---|---|
| perhaps, 0.5 s, break_in | not one piece of sound after the hold |
| with a pretend room that writes down what arrives and when, and a pretend maker | so it can be built before a real one is there |
| stop at ten different moments | no sound after 0.1 s, measured where it leaves us? The right word, if the maker tells word times; else “about” |
| start twice, stop twice, stop before start | one voice, the answers above |
| the maker’s service is killed in the middle | it goes on from the next word; nothing in 1 s: “broken off” reaches whoever asked |
| our voice program itself is killed | “perhaps heard”, no number of a word |
| the room takes no sound for 1 s | it says so, and doesn’t pile up sound |
| hold, then go_on | on from the same word at once |

## if it fails

The voice’s program dies while it speaks: “perhaps heard”, never said again by itself. Only the adapter dies: it speaks to the end and tells it afterwards. “Went out” comes from the room’s door, and never means “heard”. No word times: “about word 5”.

## which failures can be solved

|  |  |  |
|---|---|---|
| impossible | **Did you really hear me?** | “went out”, never “heard”. Only your reaction shows it |
| solvable | **The new way of making sound breaks off** | the one before it goes on |

## where it lives

**participant-adapter-between-agent-and-room** /src/participant_adapter/ 
**voice.py** 
classes: Voice 
Piece comes from the contracts, readers/python.

## tests, written before the code

tests/unit/test_voice.py

| test | we do | it has to be |
|---|---|---|
| mhm_and_no | Dana “mhm”, Alex “no, wait”, both orders | stopped |
| swapped | the maker’s service dies at word 4 | goes on, no word twice, none missing; or back within 1 s |
| voice_killed | our voice program is killed while it speaks | “perhaps”, once; the next sentence is heard |
| stuck_finder | the finder never answers again while I speak | my voice stops, “notice who is speaking” is started anew, the adapter lives on |
| hearing_dies | killed while I speak | held within 0.2 s, stopped within 0.9 s, back |
| hearing_hangs | it gives no sign, its connection stays | stopped within 3.2 s, back |
| hearing_returns | killed during “mhm” | the sentence comes back, the next one is heard |
| maker_hangs | no piece after word 4, its connection stays | it goes on, or back within 1.5 s; the next sentence can begin |
| odd_end | 103 pieces, a room that takes 5 at a time | 103 times “left”, then “out” |
| pieces_to_words | stopped at ten different pieces | each time the right word |
| held_in_discord | held for 0.5 s by a “mhm” | five frames of silence once, then on |
| big_chunks | a pretend room that takes only 5 pieces at a time | the sentence to its end |
| maker_slow | the next piece isn’t ready | quiet; after 0.5 s I’m told; it goes on within 1 s, or back |
| cut_in_look | I cut in, Dana runs on | out for 2 s, then back |
| together_said | another agent begins 0.2 s after me | “ended”, how: together |
| nothing_for_one | two sounds; “nothing” for the one | still held |
| on_hold | held while I speak; music with singing for 60 s | back, “on hold”; no line, no waking |
| protected | “not to be interrupted”, Dana: “wait” | to its end; the line is there |
