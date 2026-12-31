# log without anyones words

what happened, for whoever wants to look. I don’t have to read along; when something seems odd, I ask

industry name: structured logging, tracing

what makes it change: nothing outside: our own software


## what still comes to me by itself: only what changes what I do or say next

|  |  |  |
|---|---|---|
| 1 | **I can’t hear, can’t speak, or a part was given up** | at once |
| 2 | **words are missing, or I couldn’t hear from … to …** | as news in “keep every message until read” |
| 3 | **a choice of mine can’t be kept, or my ear is off since Monday** | at once, or first thing at the start |
| 4 | **something new I could use, “hears a smile”** | once |
| 5 | **the writer wasn’t sure: “delete March”** | **on the line itself:** “heard badly”. Doubt is no logging; without it I’d delete March |
| 6 | **everything else: who wrote it, its number for how sure, how late, how often, what it cost me** | only in the log |

## what is in it

Numbers, times, names of parts and products, versions. **Never the words that were said:** for them it holds the number of the line. Kept for 7 days, a setting.

## what is counted, a few examples

12 marks, 2 too late · 2 of 5 cut in · 200 lines, one read · 3 collisions · 3 corrections · 3 in a row, 70 s lost · 3 lines without words · 4 came back, 1 never said · 4 unclear · 5 broken off; after 4 I answered nothing · 6 stops; 5 times nobody went on · 7 of 9 came through a gap, nothing lost · echo left over: 2 % · first sound after 0.4 s · late words: 3, at most 140 s · stopped 6 times · the oldest waited 48 s · went on right after “over”: 2 · woken 5 times; I spoke after 2

## others can ask

|  |  |  |
|---|---|---|
| **what_happened(43)** | me, whoever looks after me | one line or one sentence, through all the parts: heard 21:47:03, words after 0.8 s, by which writer and version, how sure, handed to me 21:47:06 |
| **how_often(what, since)** | me | broken off 5 times; the extra “smile” used 0 of 40 times; 3 lines without words |
| **what_happened(room, from, to)** | me, whoever looks after me | the same when nobody knows a number: all that came or went there in these minutes |
| **slowest(today)** | me, whoever looks after me | where the time went |
| **note(what, when, room, its number there; line or sentence, how long, by whom)** | every part | nobody waits for it |

## if it fails

It is full or dead: everything goes on without it. No part ever waits for the log.

## where it lives

**participant-adapter-between-agent-and-room** /src/participant_adapter/ 
**log.py** 
classes: Log

## tests, written before the code

tests/unit/test_log.py

| test | we do | it has to be |
|---|---|---|
| no_words | an error message quotes a line | no word of it in the log |
| slow_disk | the disk takes 5 s for each write, and then none at all | the talk runs exactly as without the log; “lost” is counted |
| every_stop_leaves_a_row | one word along each line of “how a word travels” | one row from each stop, in this order |
| asked_by_time | a post is lost between the room and the mailbox; asked by room and time | “came” is there, “line_new” isn’t |
| unknown_name | a part writes a name that isn’t in the list | refused and counted, never written |
| too_old | older than log.keeps | gone within the hour |
