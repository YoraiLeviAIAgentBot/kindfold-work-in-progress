# keep every message until read

nothing said to me is lost without anybody noticing

industry name: inbox, durable queue

what makes it change: nothing outside: our own software


## states of a line

![drawing](drawing-1.svg)

## one thing, many kinds: news

- **The abstraction is “news”:** news(kind, room, who, when, words if there are any). Everything that happens comes in as news. Each kind only fills in the same four answers; no part has exceptions of its own. A new kind is one new row.
- **These are only the start values:** if I’m waiting for Dana, “Dana came in” may wake me; for each room I set it as I like.

|  | wakes me when I’m free | may end my thought | gives my step back | my waiting sentence comes back |
|---|---|---|---|---|
| **somebody said something** spoken; its words are there | yes | if this person may break in | yes | yes, unless it may cut in |
| **somebody wrote something** a written line | yes | if this person may break in | yes | yes, unless it may cut in |
| **somebody changed or removed a post** the new words, or its number; if it was my post: a quiet note | yes | if this person may break in | yes | yes, unless it may cut in |
| **somebody put a sign on a post, a thumbs-up** the sign, never turned into a “yes”; on somebody else’s post: a quiet note | on a post of mine: yes | no | no | no |
| **a sentence of mine came back, or “perhaps”** why, and up to which word | yes | no | no | no |
| **“perhaps”, and it did go out** the post turned up later | no: comes along | no | no | no |
| **it has been quiet for long** since when, who spoke last, when I last spoke; only aloud | yes, once for each last line | no | no | no |
| **somebody is speaking** no words yet | no: wait for the end | a long talk: its first piece | yes: “speaking since 21:47:03” | it waits |
| **it rings** who, which room, from … to …; once it is over it wakes nobody: “rang 1:30 to 1:55” | yes | yes, once for each ringing | yes | no |
| **somebody came or left** who, if the room says it | no: comes along later | no | no | only if nobody is left |
| **I couldn’t hear** from … to …; also when one person was cut off and is back | yes | no | yes | no |
| **a command of mine ended** it went on after the shell came back; how it ended, its last lines | yes | no | no | no |
| **something about me changed** a part is dead or back, a way was swapped | yes, if I hear or speak worse | no | no | no |
| **a room was added for me, or taken away** which one; whether I go in is mine | yes | no | no | no |
| **I’m about to be stopped, or exchanged** in how many seconds, why, and which call it ends | yes | no | no | no |

## a line is

|  |  |  |
|---|---|---|
| **number** | 43 | given by “keep every message until read” when the line opens, always rising |
| **room** | phone | which door it came through |
| **kind** | spoken | spoken, written, missing, “it rings”, “the room is gone”; or only a note: “somebody came”, “somebody left” |
| **its four answers** | see the table | wakes me, ends a thought, gives a step back, takes my sentence back: they come from its kind, and everybody asks only for them |
| **who** | you, sure | a name or “voice 1”; empty = unclear |
| **from, to** | 21:47:03 to 21:47:05 | when it was said, not when it was written down |
| **words** | “keep that folder” | empty only while it is open, or when words are missing |
| **marks** | louder than usual | from “detect an interruption”; from “notice who is speaking”: “broken off”, “began together with me”, “several at once” |
| **echo** | no | or: perhaps mine, and how surely; only the sound decides that, never the words: “delete March” after my “shall I delete March?” is an answer. Perhaps mine: ends no thought, and is never deleted. What it means, I judge |
| **same as** | line 47, phone | the same sentence came through another room: begun within 3 s, four words or more, nearly the same, no “not” more or less. Only a mark: both reach me and go their usual way. Whether it is one person, I judge |
| **opened by** | “notice who is speaking” for the phone, number 3 | if that one dies, they stay open and the new one goes on; given up: “missing, hearing died” |
| **state** | unread | one of the states above |

## Several at once

One call after the other, each wholly or not at all. First store, then answer, then announce. No answer in 1 s: ask again, the same twice counts once.

## others can ask

|  |  |  |
|---|---|---|
| **open(room, from) → number** | notice who is speaking | a new line; before my next step I’m told of it |
| **quiet(number, to, how surely my echo, over or goes on)** | notice who is speaking | the speaking is over; the writer’s time begins |
| **fill(number, words, who, doubt) → ok** | speech to text | the same words twice: counts once |
| **note_sound(number)** | speech to text | a quiet note, “a sound at 21:47:03, no words”: wakes nobody, comes along with the next lines. Whether it matters, I judge |
| **add(room, who, words) → number** | connect to the room | a written line: ready at once |
| **not_taken(43)** | deliver words to the agent | waking was refused: unread again, at once |
| **mark(number, mark) → ok, or too late** | detect an interruption | too late: I already have the line, the mark is dropped |
| **where_was_i(“notice who is speaking”, or “speech to text”) → lines with their piece numbers** | notice who is speaking, speech to text | after a new start; only lines whose sound the room still keeps |
| **unread() → numbers, age of the oldest** | deliver words to the agent, clock and reminders | only looks, changes nothing |
| **hand(way) → a head, then all waiting lines** | deliver words to the agent | the head: “away from 21:30 to 22:10, 200 lines, the call ended at 22:02”. Then the lines by room, in the order they were said, each with its time; on top of each room the last thing I said there. More than 9,000 letters: the newest whole, the older ones only named; I know of them then, they hold nothing up, and **lines()** brings them |
| **got(43)** | deliver words to the agent | it has reached my harness, by whatever way. Until then it is only “offered” and counts as unread |
| **read(43)** | deliver words to the agent | single numbers, never “up to”: Dana’s 42 may still be open while your 43 is read. Comes with my next step, my sentence, or when a thought is finished; never after an error or when it was broken off |
| **lines(43, 162) · last(10, room) → lines** | me | “what did you say just before?” |

## it announces

|  |  |  |
|---|---|---|
| 1 | **line opened (number, room)** | deliver words to the agent |
| 2 | **line ready (number, room)** | deliver words to the agent, interrupt the agent when urgent, hold the answer until it is sent |
| 3 | **can’t store (reason)** | restart parts that died, me |

## its contract, written out

**Contract “keep every message until read”: ours, built once.** It has no plug for products except the place where it writes: write and read, nothing else.

- **It promises** every piece of news gets a number, is kept until I’ve read it, and is handed to me once. If something is missing, it says so
- **It needs** a place to write that survives a restart; the clock
- **It is asked**
  - **open** (room, from) → number
  - **quiet** (number, to)
  - **fill** (number, words, who, how sure)
  - **note_sound** (number)
  - **add** (kind, room, who, words) → number, for everything that comes whole
  - **unread** (room, only what somebody said) → numbers, age of the oldest
  - **hand** () → a head, then all lines
  - **read** (number)
  - **last** (how many, room)
- **It tells by itself**
  - line opened
  - line ready
  - can’t store (reason)
- **How late** each answer 0.1 s, written down before it answers; hand() with 1,000 lines: 1 s
- **Kept, thrown away** unread: for ever. Read: 10 min, in the mailbox; what the agent has read also stands in its own conversation, and that belongs to its harness. Words never go into a log
- **If nothing comes** whoever asked says “I can’t tell”, never “nothing there”
- **What is new?** a line not handed to me yet. Handed, but my thought broke off before I read it: new again. My own command that ended is news, and no reason to bring my sentence back
- **Sentence numbers** it gives those too, always rising, also after a restart: else a new sentence 7 is taken for the old 7 and never said
- **The same twice** the same fill, close or add with the same number from the room: counts once. hand() twice without read(): the same lines once more, marked “perhaps already seen”
- **Order** by the time it was said, not by when it was written down. A line without words doesn’t hold up the ones after it
- **What it may not do** change words, sort out, decide what is important
- **Whose clock?** one for all contracts: the number of the piece of sound, given by the room’s door. When you really spoke, nobody can know; the way through the net lies before our door
- **Extras** a mark it doesn’t know stays on the line and is handed on
- **Version** as with the voice

**The check**

| we do | we look |
|---|---|
| 1,000 lines in, killed in the middle, started again | every number it had answered is still there? |
| the same line twice | one line |
| the disk is full | says so within 1 s, and goes on reading out what it has |
| 43 is open, 44 is ready | 44 is handed over, 43 follows with its number |
| hand(), then killed before read() | the same lines again, marked |

## if it fails

The disk is full or damaged: say so at once, to me and to “restart parts that died”, and the next step comes back, once for each outage, with: “can’t store, you may be missing words”. Never go on as if nothing had been said.

## which failures can be solved

|  |  |  |
|---|---|---|
| solvable | **One sentence of yours through two rooms** | “same as line 47” |
| impossible | **Said while the line was dead** | “from 21:30 to 21:32 I heard nothing” |

## where it lives

**participant-adapter-between-agent-and-room** /src/participant_adapter/ 
**mailbox.py · schema/001_news.sql** 
classes: Mailbox · SqliteStore · News

## tests, written before the code

tests/unit/test_mailbox.py

| test | we do | it has to be |
|---|---|---|
| same_post_twice | the same post told twice | one row, one “line ready” |
| changed_is_news | then its words change | a new number, unread; the old row stays |
| removed_twice | “removed” told twice | one row |
| offered_isnt_handed | hand(), and no got() | the next step brings the line again |
| no_old_line_again | 43 handed, thought still runs, 44 comes | only 44 |
| adapter_started_anew | 43 handed, only the adapter is started anew | 43 once more, “perhaps already seen”; never lost |
| forgotten_not_new | a post read; 11 min; the same post told again | its old number, nothing unread |
| words_come_back | a copy is put back: 41 is unread and has no words; its post is fetched again | the same number 41, now with its words, one “line ready”; a line that was read stays without |
| late_got | “arrived” for 43 comes after I read it | no second waking |
| clock_jumps_in_a_go | the clock is set back an hour between handing and my next step | 43 read once, no sentence back by mistake |
| same_account | a post from my account, no sentence of mine | a line, it wakes me |
| own_whole_second | tried at 21:47:03.4, the post says 21:47:03, no out_id | no line, “out” |
| own_clock_off | the room’s clock is 25 s behind | no line, “out” |
| old_perhaps | yesterday’s “ok” is still “perhaps”; today somebody writes “ok” from my account | a line, “my account, not written by me” |
| aside_then_crash | my post put aside, Dana’s next one stored, killed | both fetched again |
| same_ok | an old “ok” of mine is out, a new “ok” comes from my account | a line |
| own_post_early | my own post is told 2 s before the answer to sending | no line; every step is answered within 0.3 s |
| my_post_removed | somebody deletes post 7 of mine | a quiet note, nothing ended |
| broken_off_comes_again | 43 handed, thought broken off | 43 again, “perhaps already seen” |
| too_much_at_once | 140 lines, 30,000 letters | 9,000 at most, the newest whole, “the older …” |
| one_alone | one person alone on the phone for ten minutes | nothing is added to their lines but the times |
| disk_full | the store refuses | “cannot store” within 1 s; the line reaches me, marked |
| both_rooms_hear | one sentence through two rooms | one thought ended, one step back, both lines handed |
| quiet_room_seen | 120 lines from a call, one from a chat | the one from the chat is there whole |
| taken_back_late | removed 15 minutes after it was read | told, with the number of the sentence |
| named_refused | 140 lines; the first waking is refused, the second taken | its words name the 120 |
| named_then_both_die | 140 lines, 120 only named; adapter and harness killed before the thought is over | named once more |
| where_was_i_after_restart | 43 ended, 44 open, the adapter started anew | both, with the same numbers as before |
| older_named | 140 lines wait, then a step, then a step | back once; the next one runs; lines() brings the rest |
| open_twice | the same open() before and after a new start | one number |
| removed_before_step | “delete March” is removed, then I want to do it | step back once, “removed” |
| began_by_itself | a thought begins by itself while 43 is offered, and finishes | 43 still comes |
