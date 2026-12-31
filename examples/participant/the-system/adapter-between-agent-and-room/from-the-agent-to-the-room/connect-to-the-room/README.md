# connect to the room

every room looks the same from the inside. Never knows which room it is

industry name: driven port

what makes it change: the room


## What state it can be in

![drawing](drawing-1.svg)

## What a room offers

| field | example | meaning |
|---|---|---|
| kind | call, meeting, or written chat | for “keep it for this kind of room” |
| sound comes | one mixed, one for each voice, or none |  |
| sound goes | yes |  |
| my sound is on | yes, no, or not known | the host can mute me: then a sentence comes back to me, instead of “went out” |
| written lines | no |  |
| names, who comes and goes | no |  |
| signs | none | or which |
| sign of life | sound pieces, 10 s | a written chat has no sound: there it is the connection |
| takes echo out itself | no |  |

“Connect and swap parts” reads this card and plugs in what fits.

## What it passes on

**Sound goes straight:** from the room program to “remove the agent’s own echo”, and from “speak the answer aloud” to the room program. It never passes the adapter, so a call goes on hearing when the adapter dies. What stands here about pieces of sound, play, stop and again is the same for every room, but it is done by the room program (“shared by all chats and calls”). This part itself passes on what is written, who comes and goes, and the orders to go in and out.

| what | to whom |
|---|---|
| a piece of sound, 50 each second, with the time. A hole is sent as “missing”, never as silence | remove the agent’s own echo |
| add(room, who, words) | “keep every message until read”: a written line needs no ear |
| it rings (who, which room), and: it stopped ringing | “keep every message until read”, as a line. Picking up is mine: join(), or let it ring |
| somebody came, somebody left (who, if the room says it) | “keep every message until read”, only as a note: it comes along with the next lines, gives no step back, ends no thought and doesn’t count as something new. Only when the last one leaves: my sentence comes back to me |
| unsure (2 s without a sign of life) | “notice who is speaking” says “I don’t know”; no sentence starts, except after 3 s in a call that still stands |
| a hole of 2 s or more, over before “gone” | in a room with sound: “keep every message until read” gets one line, “couldn’t hear, from … to …”. Only where the room says that the line was away, or piece numbers are missing; a phone that sends nothing in a silence makes no such line |
| gone (since) / back (since) | everybody who asked; “keep every message until read” gets one line about it. A written room fetches what it missed, a room with sound says “couldn’t hear, from … to …” |

It compares posts from my account with my sentences: what fits is no line, what doesn’t was written by somebody else. My own sound track it throws away, so that I don’t answer myself.

## what plugs in here

**“Connect to chats and calls”**, in the box on the right: one for each room.

## others can ask

| call → answer | who calls | meaning |
|---|---|---|
| join(room) / leave() | me | only ever my wish. Leaving does to the rest what “gone” does, but never comes back by itself: a sentence that sounds is spoken to its end, waiting ones come back to me, unread lines still reach me |
| play(sound, sentence 7) → went out up to … | speak the answer aloud | a stream; never more than 0.1 s lies ready, or stopping comes too late |
| stop() → silent | speak the answer aloud | within a tenth of a second; what still waits is thrown away |
| write(words, 8) → written, or: perhaps | hold the answer until it is sent | never twice by itself |
| show(busy) → shown, or: no such thing | sign |  |

## its contract, written out

**Contract “connect to the room”: ours, built once.** The one store of sound is in the room program, in both directions; every part that was dead asks here again.

- **It promises** every room looks the same from inside. Every piece of sound, in and out, has a number and our time; a hole is called a hole
- **It needs** one connection to a chat or call; the clock
- **It is asked**
  - **join** (room) → inside, waiting, refused (why)
  - **leave** ()
  - **play** (sentence, piece, sound) → taken, or full
  - **stop** (sentence) → went out up to piece …
  - **write** (number, words) → written, or perhaps
  - **sign** (kind) → shown, or no such thing
  - **again** (from piece, to piece, in or out) → the sound once more, as far back as room.keeps
- **It tells by itself**
  - sound (room, who or voice n, piece, time) · missing (from, to)
  - **what is leaving now** (piece, sound), to “remove the agent’s own echo” · went out (sentence, up to piece) · line (who, words) · rings, came, left · unsure, gone, back · muted by the host
- **Pieces, not words** the door knows no words; the voice turns pieces into words
- **Two rooms** numbers count for each room alone; between rooms only the time beside them compares
- **How late** stop: 0.1 s, so never more than that lies ready in the plug
- **The same twice** join when inside: “inside”. stop twice: the same answer. The same number is never written twice
- **What it may not do** pick up a call, join again after leave() or after I was put out, pass on my own lines or sound as somebody else’s

**The check**

| we do | we look |
|---|---|
| 1 s of pieces left out | “missing”, never silence |
| stop in the middle | nothing leaves later than 0.1 s; the pieces are counted right |
| the connection is gone for 12 s | unsure, gone, back, and one line about the hole |
| put out by the host | stays out |
| no answer to write() | “perhaps”, not a second time |

## if it fails

The room doesn’t answer to a written line: look whether it is there before writing it again; can’t tell: back to me, “perhaps written”. Two doors into the same room: the second is refused. A piece of sound that comes late moves forward; it is never thrown away.

## which failures can be solved

|  |  |  |
|---|---|---|
| solvable | **The host has muted me** | my sentence comes back with the reason, where the room says so |
| impossible | **Sound that is already on its way through the net** | can’t be taken back |
| solvable | **You ring me while I think** | the ringing is a line and ends the thought; picking up stays mine |
| solvable | **You left, and I talk to an empty room** | “somebody left” reaches my sentence too |
| impossible | **Who left, on a phone line that only hangs** | only “no sound since …” |
| solvable | **A part behind me was dead for a moment** | The room’s door keeps the last 53 s of sound |
| impossible | **Sound that never arrived** | a hole is sent as “missing”, never as quiet |

## where it lives

**participant-adapter-between-agent-and-room** /src/participant_adapter/ 
**door_into_room.py** 
classes: DoorIntoRoom · RoomsIWant; behind it one RoomPlug from “connect to chats and calls”

## tests, written before the code

tests/unit/test_door_into_room.py

| test | we do | it has to be |
|---|---|---|
| never_rings_by_itself | a phone call, and a call between two: the line gone; the room program killed | nobody is rung; I’m told once, “the call broke off” |
| put_out_while_adapter_dead | only the adapter is killed; meanwhile I’m put out of the meeting | not back in; told once, with the time |
| left_stays_left | leave(), then everything is killed and started anew | not back in |
| left_half | leave(), only the adapter is killed before exit | out within 1 s after the new hello |
| net_comes_late | computer on, the net only after 90 s | in all rooms I want to be in |
| told_or_not_written | killed at ten moments between being put out and the news of it | told exactly once |
| told_once | put out, or a phone call broken off, while the adapter is dead; then two more new starts | told once |
| busy_no_answer | I ring: busy; nobody answers; not let in | I’m told each, once; the door is outside, not waiting |
| old_self_inside | “busy” for 20 s after a crash | in |
| away_told_once | a written room is gone for 12 s, one post meanwhile | “away from … to …” once, and the post once |
| short_hole_told | a room with sound: the line gone for 6 s; then 6 s in which nobody speaks and the phone sends nothing | the first told once; the second not at all |
| stranger_rings | somebody rings who is not in room.allowed | nobody is woken |
| leave_twice | leave(), and leave() again | “outside”, both times |
| room_sign_unshown | the list says “room sign”, the card says “no”, then “not known” | join() refused both times, with the reason; “agent” in the list → inside |
| answer_reaches_me | Dana answers one of my posts; then one of Lea’s; then a post I don’t have | the line says which sentence of mine it answers; which line; “answers a post I don’t have”, never nothing |
| two_thumbs | Dana and Lea put the same sign on one post; Dana’s is told twice | two lines, each says which sentence it stands on; Dana’s only once |
