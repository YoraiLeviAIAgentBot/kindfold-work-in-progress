# restart parts that died

notices when a part has died, for example my hearing, and tells “connect and swap parts”, which decides; “restart parts that died” then starts it. It never judges me. Runs by itself: it is the first program in the adapter’s container, so it lives on when the adapter dies

industry name: supervisor, watchdog

what makes it change: nothing outside: our own software


## it does

|  |  |  |
|---|---|---|
| 1 | **my program doesn’t exist any more** | “down”, at once |
| 2 | **a part is silent for 3 s** | tell “connect and swap parts”: “hearing died”. The manager decides; I start and end programs on its word |
| 3 | **our own program (“keep every message until read”, “hold the answer until it is sent”, doors, “connect and swap parts” together) is silent for 3 s** | start the whole program anew: the only thing it decides itself. “Keep every message until read”, sentences and settings are read from the disk |
| 4 | **something gets worse slowly: “speech to text” takes 1 s, then 2, then 4; each time only a line in the log** | every part says in alive() how long its last piece of work took; one limit for each part: “writing down has become slow, 4 s”. Told once, and again only when it is well |
| 5 | **asked twice to end my thought, and it doesn’t stop** | sign “can’t answer now”; a room without signs, a phone: the one automatic sentence, once. After 60 s the page says so. Nobody ends my program for it |
| 6 | **I think for long** | nothing |
| 7 | **woken twice, 1 min no sign** | the same |
| 8 | **down, and my seat gone** | ear off |

## never twice in the same room

|  |  |  |
|---|---|---|
| 1 | **the adapter starts** | it takes the next start number from the disk |
| 2 | **each order it gives, each line it writes** | carries that number; whoever receives it, the voice, the room program or “keep every message until read”’s file, refuses an older one |
| 3 | **it is refused** | a newer one runs: it says nothing more and leaves |
| 4 | **what lives on when only the adapter dies** | voice, ear, writer and rooms carry no number of their own: they learn the newest one when they say hello again. A sentence that already sounds goes to its end |

## How it knows

Every part, each second: “alive, last did something real at 21:47:05”. Stuck = work is waiting and nothing gets done. Nothing waiting = just quiet. The limit is that of the way in use + 1 s; for the writer 3 × write.limit, because late words still count. It is counted from when the plug took the work.

## After a new start

Lines handed over are unread again. Open lines of an ear that died stay open, and the new ear goes on with them. Only if “notice who is speaking” is given up, or the line began longer ago than room.keeps: “words missing, hearing died”; “keep every message until read” does it, or that line would stay open for ever. A sentence I was speaking ends as the voice tells it; if the voice died, too: “perhaps heard”. First each room program is asked where it still is: it lives on when only the adapter dies. Inside: we go on there, nobody goes in anew; the room tells who is there, whether it is on hold, whether I’m muted, and until then I say nothing; “couldn’t hear, from … to …” only for what was really missed. Not inside any more, because the line broke or nobody can tell: I go back into the rooms I want to be in. Not into those I had left, not where I was put out or the other hung up, and never into one where going in means ringing somebody (a phone, a call between two): there I’m told “the call broke off, 21:47:10”, the talk stays open for 5 min, and ringing again is mine.

## others tell it

**alive(part, last did something real at …, how long it took, oldest work waiting since …, stuck in the plug: yes or no, start number)** , every part, each second.

## if it fails

“Restart parts that died” itself is dead: its container ends with it, and Starter, outside, starts both anew; that is an outage, and it is told. My own program has ended: Starter starts it again, 3 times in 5 minutes at most, a number that belongs to whoever runs it.

## which failures can be solved

|  |  |  |
|---|---|---|
| solvable | **I hang inside a thought and will never answer** | asked twice to end: the sign says “can’t answer now”, on a phone the one automatic sentence; after 60 s the page, too |
| impossible | **My voice and the sign are dead too** | nobody can tell you |
| impossible | **The whole computer is off** | after the start: “away from … to …” |

## where it lives

- **participant-adapter-between-agent-and-room** /src/participant_adapter/ · **health_check.py** classes: HealthCheck · Alive · RunnerDoor
- **HealthCheck** looks each second who is silent, starts and ends programs
- **Alive** the last sign of one program: when, how long its work took, stuck or not
- **RunnerDoor** opens runner.sock, answers “status” itself, hands on all else

## tests, written before the code

tests/integration/test_two_adapters.py

| test | we do | it has to be |
|---|---|---|
| slow_start | the start takes 10 s | ended 0 times |
| slow_part | the writer loads its model for 8 s | ended 0 times |
| part_dies_while_adapter_dead | both killed, the ear 1 s after the adapter | both run again, the ear started once |
| hung_room_outside | a room in a container of its own hangs, wakes up after 5 s | never two in the call |
| old_one_wakes | 117 hangs, 118 runs, 117 wakes up | refused by the room and by the file |
| still_sounding | new start while a sentence sounds | one voice |
| held_while_dead | the adapter is dead, the room says “held” | the voice stops; no line out of the hold music |
| killed_on_hold | the call is on hold, only the adapter is killed, a sentence waits | no sound before “back”; never “out” |
| killed_with_two_there | Dana and Alex are in, only the adapter is killed | rooms() names both; no note “Dana came”; the next sentence goes out |
| parts_live_on | only the adapter is killed while I speak and Dana speaks | my sentence to its end, her line once with all its words, no other part started anew |
| only_the_adapter | the adapter is started anew, my harness goes on | the next step is answered; Dana’s next line still counts |
| status_when_dead | the adapter is dead, somebody asks “status” | an answer: the last that was known, “dead since …” |
