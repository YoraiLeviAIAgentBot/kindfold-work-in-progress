# hold the answer until it is sent

keeps it until it is out

industry name: outbox

what makes it change: nothing outside: our own software


## states of a sentence

![drawing](drawing-1.svg)

## a sentence is

|  |  |  |
|---|---|---|
| **number** | 7 | the same number twice: spoken once |
| **room** | phone | where it goes |
| **words** | “Okay, it stays.” | the thing itself comes first |
| **short one before it** | sentence 7: “The folder holds her only copies.” | a sentence of its own: 7 may cut in, 8 (“belongs to 7”) waits for quiet |
| **answers** | line 43, or “something new” | I had read up to here when I wrote it. All my last lines came from one room and the sentence goes there: the adapter fills it in |
| **may wait** | 20 seconds | counted from say(); then it comes back |
| **made at** | 21:47:09 | every line of this room that I hadn’t been handed by then is “something new”. In software: compare and swap |
| **several at once** | 7, 8, 9 | each has its number; before each one the same look. Something new: all of them come back together, once |
| **if something new is said** | see it first | back to me once, whoever said it, with the new words. Whether mine still fits, or is still needed, I judge. Chosen by me for one sentence: “always back”, or “say it anyway” |
| **may cut in** | no | yes = for something that can’t wait. Then it isn’t held up by new words and may break into a talk |
| **may be interrupted** | yes | no = I speak it to its end |
| **belongs to** | sentence 7 | several sentences of one thought: if 7 comes back, 8 and 9 come with it |
| **has cut in** | no | yes = it starts only in quiet; no quiet for 20 seconds: back to me |
| **went out up to** | word 0 | only the voice changes this |

## it starts when

|  |  |  |
|---|---|---|
| 1 | **it is the one automatic sentence, asked for by “restart parts that died”** | out, once; its sound was made beforehand and lies ready |
| 2 | **I am down** | not spoken; back to me later |
| 3 | **several rooms open, unclear which line it answers** | refused at once, in the same step |
| 4 | **answers line 50, but goes to another room** | back to me once, with exactly that; I say it again: out |
| 5 | **room gone, nobody else left in it, or no hearing in a room with sound** | back to me |
| 6 | **its patience is over, 20 s after say(), whatever it waits for** | back to me: “no gap, they still talk”. I judge anew: let it go, or this time cut in |
| 7 | **it may not cut in, and a newer line has no words yet (not “perhaps mine”)** | wait until they are written, or “missing” |
| 8 | **whoever said the line it answers has left the room** | back to me, once, with exactly that |
| 9 | **it may not cut in, and something new was said since 43 (not: broken off together with mine, or “perhaps mine”)** | ask the shelf in inside.md |
| 10 | **a written chat** | out |
| 11 | **sound not ready yet** | prepare(7), wait |
| 12 | **else** | ask “wait for a gap to speak” |

## others can ask

|  |  |  |
|---|---|---|
| **say(the whole sentence, all fields above) → 7** | me, through the door | into the waiting line; the door has given the number |
| **take_back(number) → ok, or: already speaking** | me | ok only while it waits |
| **take_back(7), while it sounds → out up to word 5** | me | I see in the middle of it that it is wrong: it stops |
| **gone(room), or I left it** | connect and swap parts | waiting sentences come back to me |

## its contract, written out

**Contract “hold the answer until it is sent”, with “wait for a gap to speak” inside: ours, built once.** This is where my biggest gap lies: I can’t feel that the moment has passed.

- **It promises** each sentence I give it ends in exactly one of three ways: it went out, it came back to me, or “perhaps heard”. None is ever lost, none is said twice by itself
- **It needs** “keep every message until read” (was something new said?), the clock, the voice or a written room; from “notice who is speaking”: speaks, quiet
- **It is asked** **say** (words, room, aloud or written, answers line …, short form, may cut in, may wait … s) → its number, or refused (which room? unclear) · **take_back** (number) → back, or out up to word …
- **It tells by itself**
  - went out (number, up to word …, who was there, if the room tells)
  - back with you (number, why)
  - perhaps heard (number)
- **What do the words mean?** “something new”: a line whose words I haven’t been handed yet. “Out”: it left us; never “heard”
- **How late** taken: 0.1 s. Back with me at the latest when its patience is over, 20 s after say()
- **If nothing comes** no answer from the voice: “perhaps heard”. No answer from “keep every message until read”: back to me, “can’t tell whether something new was said”
- **The same twice** the same number twice: one sentence
- **Order** for one room as I gave them. Another order: I take 7 back and say it again
- **What it may not do** change my words, choose a room, answer by itself. The only words of its own: “can’t answer right now, but will hear later”

**The check**

| we do | we look |
|---|---|
| a pretend room, two pretend speakers who never stop | it comes back after its time, and says why |
| something is said while it waits | back to me first, unless it may cut in |
| the voice program killed while it speaks | “perhaps heard”, not said again |
| only the adapter killed while the voice speaks | the sentence is heard to its end; “out”, once |
| take_back in the middle of the third word | “out up to word 2”, or “about” |
| two of us begin at the same moment, a hundred times | both stop; how often do they collide again? |

## if it fails

I was started again: a sentence that was speaking ends as the voice tells it, else “perhaps heard”; waiting ones come back to me. No word from the voice for longer than the sentence can last: “perhaps heard”.

## which failures can be solved

|  |  |  |
|---|---|---|
| solvable | **I answer something you never heard, because the other one was cut off** | the line carries “broken off”, and my answer comes back to me first |
| impossible | **The same thing said in other words** | only I can judge that; the adapter makes sure I see it before my sentence goes out |
| solvable | **Two of us give you the same answer** | the second waits for the words of the first; the price: a few seconds of quiet |
| solvable | **Something new is said while my sentence waits** | back to me, once |

## where it lives

**participant-adapter-between-agent-and-room** /src/participant_adapter/ 
**my_sentence.py · schema/002_sentences.sql** 
classes: MySentence · Sentence

## tests, written before the code

tests/unit/test_my_sentence.py

| test | we do | it has to be |
|---|---|---|
| new_line | 44 comes after I made it | back with 44; said again: out |
| no_new_line | 43 handed before I made it | out |
| no_answer | the room is silent three times | “perhaps”; three tries, the same number |
| three_parts | 5,000 characters, the room takes 2,000 | three posts, no line, one “out” |
| room_wait | “wait 5 s”; “wait 60 s” | out after 5 s; back at once |
| again_but_out | 7 is found while 8 says it again | 8 back: “7 did go out” |
| others_live | sending hangs for 15 s | every step is still answered within 0.3 s |
| voice_killed_before_ready | the voice dies while it prepares | said after its new start, not “no gap” |
| maker_fails | prepared, then the maker fails | back at once, “no sound came” |
| written_muted | muted by the host; how: written | out, in the room’s chat |
| cut_in_muted | muted by the host, “may cut in” | back, with the reason |
| said_again | 44, 45, 46 come while I try | back once; said again: out |
| same_go | a command and say() in one go, 43 unread | the command back, the sentence back, both with 43, once |
| in_order | 7 hangs for 5 s, 8 is ready | 8 after 7 |
| killed_after_back | killed before I was told | told after the start |
| aloud_wait | Dana begins 0.1 s before me, for 3 s | back with her words, once |
| already_speaking | she began before I ordered it | back once, with her words |
| slow_answer | I think for 60 s, the room is silent | out |
| perhaps_found | “perhaps”, then my post turns up | out, told; never written twice |
| gone_before_go | written, the room is gone | back at once, never “perhaps” |
| both_ways | how: both, the voice is broken off | the written one stays out |
| words_go_when_read | 7 comes back while I am down for 20 min; then I read it; 11 min pass | it comes with its words; after that they are gone, the row is still there |

## from a rule to its file, and back

One rule, followed all the way. Friends write in a group. While I’m still making my answer, Dana writes “wait”.

| | step | here | in words |
|---|---|---|---|
| 1 | **the gap** | my answer was made before her last word came | I can’t read while I write |
| 2 | **the rule** | it comes back to me once, with the new words | then I decide: change it, drop it, or say it again |
| 3 | **the message** | sentence: back | both sides know this contract |
| 4 | **the file** | my_sentence.py | class MySentence, the one place that keeps this rule. new_for() finds her line, back() returns my answer |
| 5 | **the check** | same_go | I order a step and my answer together, her line is unread: both come back, with her line, once. If not: red |
| 6 | **played on paper** | I said it again, and it came back again | in a lively group somebody always writes. The rule said “once”, but no file could tell that it was the same answer |
| 7 | **the files changed** | again_of | a new field: “this is number 7, said again”. In the contract, in my commands and in the table of sentences |
| 8 | **the check** | said_again | said again, it goes out |
| 9 | **still to be tried** | try 12 | does the harness tell us when all my steps are done? If not, we guess, and the rule itself gets weaker: my answer may come back once too often. It never goes out unseen |

Every project has a table “Why each file is there”: one line for each file, with its gap or rule, its message, its check, and what a try can change. A try can change a number, a way of doing it or, at worst, the promise itself. These promises can fall:

| tries | the promise |
|---|---|
| 1, 2, 14 | your words before my next step |
| 6 | your words while a step runs |
| 3 | “mhm” doesn’t stop me |
| 4, 15 | no word is missing without a sign |
