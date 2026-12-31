# shared by all chats and calls

Written once for all rooms.

## What all share, written once

```
base/numbering (piece_came, number, "up to n, that is all") · base/store (53 s, in and out) · base/sending (may_send pieces under way at most: 4, Meet 10) · base/room_program. This code runs in the room program; the check is check_room_plug.py, in contracts; the adapter keeps only door_into_room.py: join, leave, which plug, what goes into the mailbox. Each room folder has its own fake.py, which speaks the words of that room's library; answering late, twice or never comes from contracts (checks/unfriendly.py). The Discord library is for Node, the others for Python: so base/ exists twice, and the SAME recorded test (recorded/numbering.jsonl: arrivals in, numbers out) keeps both alike.
    number(voice, room_time?) :
        the room gives a time for its sound (Discord, Meet)?  want = n0 + (room_time - t0), in 10 ms
            more than 50 ms away from our clock for 1 s → new n0, t0 (only the log hears of it)
        else: want as in the group call, by our clock
        n = the larger of: want · last[voice] + 2 · the last "up to" told for this voice + 1
            late sound moves forward; it is never thrown away and overwrites nothing. After a pause want is the larger one again
            # the net stalled for 0.4 s, then all came at once with old times: counted as quiet before, and Dana's words were lost
        a hole is still seen by the room's time: want jumps by more than one piece, and nothing came in between

base/room_program.py, class RoomProgram        # started by the health check; a foreign one by Starter
  its start line stands in ROOM/card.toml:  start = ["…/env/bin/python", "-m", "room_adapters.base.room_program"]
  which class for which kind of room: ROOM/cards/KIND.toml, class = "module:Class"
  which class signs in: ROOM/card.toml, sign_in = "module:Class", for Telegram telegram/account.py; started by `participant login`, never together with run()
  run()              watch.sock: hello first, before anything is loaded; then alive each second, from a thread of its own
                     your_rooms comes -> rooms_are(list); control.sock: ready
                     # doesn't wait for the net: no net is an answer of enter ("no connection"), not a reason to be missing
  rooms_are(list)    a new room: open NAME.sock · a missing one: exit, 5 s, and only then close NAME.sock
  somebody_connects  who is it? Asked of the system (user number), before hello: 1001 or 1003, else closed, one line in the log
                     then the present state with still: yes, then now_you_know
  ask(room, call)    hands it to the RoomPlug of that room. enter while one is under way: the same answer, never a second try
                     play with an older run: "older run". The plug doesn't answer in time: the no of that ask, never silence
  where()            one row for each room of the account; the last "over" stands in it, with why and since
  tell(room, what)   to everybody at NAME.sock, with n
  written(what)      a post, changed, removed, reacted: put it on the list "not stored", then tell it
  stored(up_to)      take the posts up to there off that list, and what was changed or removed before them; then the plug's own read mark
  hello of an adapter, line back   everything on "not stored" once more, oldest first; what the plug can fetch from the service is put on it first
                     the list is only in memory: this program dies too, and the plug fetches from its read mark
  adapter gone       stay in; keep the sound; connect again every 0.2 s; keep one ring for each room and the last over
                     after good_for without a new show: take the sign off
  leave_all()        exit in all rooms at once, 5 s; what isn't out by then is written into the log, by name
  SIGTERM            ends the program, leaves no room
The plug says what happened in the room. RoomProgram says who gets to hear it, and what is still true after a break.
```

## Inside: when somebody is slow

```
def piece_came(voice, sound):        # only copy and return
    n = number(voice); store[voice].put(n, sound)     # 53 s
    for r in readers: r.waiting.put(n)     # the number, not the sound

def send_to(r):                      # one line of work for each reader
    if r is more than 0.5 s behind:
        tell it "skipped, from …, so many"; r.waiting = the newest 5
        # it hears NOW again; the old part it fetches from the store
    send head + store[n]

going out: may_send pieces under way at most (4 = 0.08 s; Meet 10); each "left" gives one
place back, and tells the echo remover when it left
```

A slow reader never holds up the room, nor another reader. What came too late to be written is told: “words missing”.

## Tests of the sound, one part alone

tests/unit/test_numbering.py; the same recorded file in Python and in Node

| test | we do | it has to be |
|---|---|---|
| muted_is_a_jump | nothing for 5 s, line alive | the number is 500 further, nothing “missing” |
| lost_is_missing | the line was down for 1 s, in a room that tells | “missing”, with the right count |
| one_burst | ten pieces at once after 40 ms | ten numbers in a row |
| stall_with_room_time | 0.4 s nothing, then twenty pieces at once with their old times | twenty rising numbers, nothing “missing”, all words |
| burst_after_stall | 0.2 s nothing, then ten pieces at once | each number once, rising |
| number_wraps | the room’s own counter begins again at 0 | nothing “missing” |

tests/unit/test_store.py

| test | we do | it has to be |
|---|---|---|
| slow_reader | one reader stops for 2 s | the other gets every piece in time |
| again_from_store | ask for 52 s back | the same bytes; older: it says where it begins |

tests/unit/test_sending.py

| test | we do | it has to be |
|---|---|---|
| never_more_than_4 | the room takes nothing | four pieces sent, no more |
| stop_in_the_middle | stop at ten moments | nothing leaves later than 0.1 s |

## Tests of the room program

tests/unit/test_room_program.py, in Python and in Node

| test | we do | it has to be |
|---|---|---|
| adapter_killed_in_a_call | a phone call; only the adapter is killed; Dana goes on talking | the same call, nobody is rung, her line arrives, no word of “broke off” |
| where_during_enter | the adapter is killed 1 s after enter | one guest |
| over_while_adapter_dead | only the adapter is gone; put out | where: outside, “put out”, since when; no second “over” |
| rings_while_adapter_dead | only the adapter is gone; somebody rings and goes on ringing | after the new hello once: rings, still: yes |
| posts_while_adapter_dead | only the adapter is gone for 2 s; Noa writes, Dana changes a post | after the new hello both, once, in order |
| sign_goes_by_itself | show(busy, good_for 12), the adapter dies | the sign is off after 12 s |
| room_taken_away | your_rooms without one room, while inside | first exit, then the socket closes |
| leave_all_in_time | three rooms, one hangs in exit; leave_all | two are out, the third stands in the log, all within 5 s |
| stranger_at_the_socket | another user number connects | closed before hello |
| sigterm_leaves_nobody | SIGTERM while inside | the program ends, no exit was asked |

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **python/room_adapters/base/plug.py** RoomPlug, RoomCard | **rule** every room looks the same; "can't" is an honest answer | all of room-plug; card | row "each word of the card once true, once can't" | 4, 5, 15, 16, 21: one field of a card each |
| **base/numbering.py** Numbering | **gap** I don’t notice that I misheard a hole is called missing, never quiet | piece numbers, "up to n, that is all" | lost_is_missing, muted_is_a_jump, burst_after_stall, stall_with_room_time | 15 → loss_seen: no → "can't tell a lost word from silence" |
| **base/store.py** SoundStore | **gap** I don’t notice that I misheard 53 s are kept, so a dead part loses nothing | again | again_from_store, slow_reader | – |
| **base/sending.py** Sending | **gap** deaf while I speak little lies ready, so stop is quick | play → may_send, stop → last_left | never_more_than_4, stop_in_the_middle | 5, 23 → less ready ahead → if it stutters: that much counts as "perhaps heard" |
| **base/room_program.py (and node)** RoomProgram | **gap** not there by myself, and I don’t notice I was gone I stay in the room when only the adapter dies; I'm never entered twice | hello, your_rooms, where, now_you_know, leave_all, alive; all asks of room-plug pass through | adapter_killed_in_a_call, where_during_enter, over_while_adapter_dead, room_taken_away | 28 → one container for each user → who may connect is asked in another way, the rule stays |
| **ROOM/cards/** RoomCard | **rule** what this room can and can't | card | row "each word of the card" | 4, 5, 15, 16, 21, 23 |
| **ROOM/fake.py** | **machinery** speaks the words of the room's library, for tests | – | none needed | what a try finds is written in here, too |
| **node/base/ (the same five)** as base/ | **rule** as base/; the same rules once more | as base/ | recorded/numbering.jsonl: the same numbers in both; recorded/room_program.jsonl: the same answers in both | as base/ |
| **recorded/numbering.jsonl** | **rule** both languages number alike | – | it is the check | 15 → more recorded arrivals |
