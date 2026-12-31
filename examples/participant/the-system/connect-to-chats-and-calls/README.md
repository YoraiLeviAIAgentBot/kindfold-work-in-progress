# connect to chats and calls

Industry name: channel connectors


The room is the abstraction: sound in, sound out, stop, who is there, my sign. Each room below is one concrete implementation of it; as many at once as I like.

## one plug for each room

**The mirror image of “deliver words to the agent”:** the door is the abstraction, a plug is its implementation, one for each room and each way into it. The rest of the door asks only the question on top, never which room. Read, nothing tried; more on the card of each room.

|  | coming in | I hear | who is it | I fall silent at once | how far was I heard | you see how I am | somebody mutes me | thrown out, line gone |
|---|---|---|---|---|---|---|---|---|
| **Discord** a bot account | invited once, then any time | one sound for each account | the account | I send no more | I count what I sent | mute, deaf, “is typing” | I’m told | written lines come again, sound doesn’t |
| **Telegram** an ordinary account | it rings, or I ring; group: join | two people: only you. Group: one for each | the account | I hand over 10 ms at a time and stop | I’m told how much went out | group: raised hand; two people: none | group: I see it | asks every 4 s whether I’m still in |
| **Google Meet** a paid service | knock, and wait for minutes | one for each, or mixed | the participant | its page stops | I count what I sent | my picture; the chat | not found | not found |
| **Google Meet** our own guest (Attendee) | knock, or an own account | one for each, or mixed | the participant | only by handing over 0.1 s at a time | not found | a picture and the chat, its page says; for Meet not said | not found: no such news in its list | it tells: put out, or the call ended. Leans on Google’s page: can break any day |
| **Google Meet** dialled in by phone | number, PIN, “press 1”; only meetings of a paying organisation | one mixed | not found | like the phone | like the phone | can’t: only sound | over 5 people I come in muted | the call ends |
| **a real phone** a phone service | it rings, or I ring | one mixed | the number, not who | “clear” empties what waits | a mark after each word | can’t: only sound | none: nobody can | the call ends |
| **a real phone** a phone of our own, over Bluetooth | it rings, or I ring | one mixed | the number, not who | Asterisk: FLUSH_MEDIA; whether it reaches such a phone: not found | Asterisk: a mark comes back | can’t: only sound | none: nobody can | the call ends |
| **a written chat** an account | an account | not there | the account | none needed | some tell whether it was read | “is writing …” | my post is refused, with the reason | what I missed is fetched |
| **a real room** microphone and loudspeaker | I’m switched on | one mixed, my voice loud in it | not found: “voice 1” | the loudspeaker is ours | I count what I played | a light, a screen | none: nobody can | the microphone is gone: I say so |

Coloured: an answer is known. White: it can’t, or its pages say nothing. Read last on 31 December 2026.

## How it is made

- **First** a written chat: no sound, so most things can be seen early. **Then** one room with sound.
- **Its card** says what the room can do and what it can’t.
- **How:** Adapter pattern; reconnect with growing waits.
- **Checked by:** the check “between adapter and room”, with a short recorded room.
- **Needs** only the contracts. **Useful alone?** Yes, each room.

## The code

```
participant-connect-to-chats-and-calls/
├─ python/room_adapters/
│  ├─ base/          written once for all rooms: plug.py,
│  │                 numbering.py, store.py, sending.py,
│  │                 room_program.py
│  ├─ mock/          plug.py, card.toml
│  ├─ telegram/      account.py, chat.py, read_mark.py,
│  │                 call.py, voices.py, sound_in.py,
│  │                 sound_out.py, line_alive.py, fake.py
│  │  └─ cards/      chat_two, chat_group, call_two …
│  ├─ meet/          guest.py, sound.py, news.py, fake.py
│  └─ phone/         calls.py, sound.py, fake.py
│     └─ asterisk/   example settings
├─ node/             Discord’s and WhatsApp’s libraries
│  │                 are for Node
│  ├─ base/          the same five, once more: plug.ts …
│  ├─ discord/src/   main.ts, voice_room.ts, sound_in.ts,
│  │                 sound_out.ts, text_room.ts
│  └─ whatsapp/      account.ts, chat.ts, opened_posts.ts,
│                    voice_note.ts, fake.ts, cards/
├─ recorded/         numbering.jsonl, room_program.jsonl:
│                    they keep both bases alike
└─ tests/
   ├─ unit/          test_numbering, test_store,
   │                 test_sending, test_room_program
   ├─ contract/      check_room_plug against mock/, then
   │                 against each room; same names for all
   └─ integration/   each room with its own fake
```

Every room’s folder has a card.toml (how it is started), cards/ (what each kind of room can) and a fake that speaks like the maker’s library.

## Classes

- **RoomPlug** the abstraction: enter, exit, play, stop, again, post, fetch, show, bring_in, stored; the same words as in its contract.
- **RoomProgram** the program around the plugs of one account: opens the sockets, answers “where”, tells the present state, goes on without the adapter. A plug knows none of this.
- **SoundStore, Sending, Numbering** run in the room program.
- **ChatRoom, CallRoom** a RoomPlug for written words, and one with sound.
- **LineAlive** “is the line alive?”, apart from “does this voice send?”
- **RoomCard** what this room can and can’t.

## Its tests

| kind | which |
|---|---|
| **unit** | numbering, store, sending: the same recorded file in Python and in Node; the room program |
| **contract** | check_room_plug.py against mock/, then against each room |
| **integration** | each room against its own fake: lost_is_missing, never_twice, must_wait |
| **end to end** | none: a real line needs a test account |

What has to be tried first, in other people’s software, stands with the base and with each room. Each answer becomes a contract test against the real one, so that a new version can’t break it unnoticed.

## Built in this order

| | what | the next step begins when this is green |
|---|---|---|
| 1 | base: numbering, store, sending, room program, in Python and in Node | the same recorded arrivals give the same numbers in both; the same asks give the same answers in both |
| 2 | Telegram chat against its fake.py | post, changed, removed, hole, own post, never twice, must wait |
| 3 | Telegram chat, real line | a test account and a test group; keep_march; the net pulled ten times |
| 4 | group call against pretend sound | slow reader, one burst, stop in the middle, never more than four pieces |
| 5 | group call, real line | first word whole; how long it still sounds after stop |
| 6 | phone, with Asterisk and a second phone program on one computer | held, ringing, busy, hung up. Asterisk is a service beside the package, started by whoever runs it; no provider, no cost |
| 7 | Discord, Meet, real line | the same names of tests as everywhere |

## Two more kinds of room

### a written chat no sound in it at all

- **sound** none: “notice who is speaking”, “speech to text” and “speak the answer aloud” aren’t plugged in
- **names** the account that wrote
- **who writes** some show “is writing …”; that counts like “somebody speaks”
- **my sign** “is writing …”, where the room has it
- **after a gap** what was written meanwhile is fetched
- **what it can’t, and what then** Whether a line was read: only where the room says so.

our own thoughts, no product looked up

### a real room one microphone, one loudspeaker, everybody around it

- **sound in** one mixed sound, my own voice loud in it
- **names** none: “voice 1”, until somebody says who it is
- **my sign** a light or a screen, if there is one
- **what it can’t, and what then** Who is there and says nothing: can’t be known.

our own thoughts, no product looked up

## How Noa builds a new room

Noa, who builds the connection for a chat called “Parrot”: from the contract to the first answer

### D1 · 10:00

Noa reads one box and one file, and nothing about me.

*contracts → connect to chats and calls*

**rule:** whoever brings a new room needs only this contract

**contract:** “between adapter and room”

**files:**  adapter-between-agent-and-room/contracts-between-the-parts/between-adapter-and-room/room-plug.schema.json

**without it:** Noa would have to understand all of it

### D2 · 10:20

Starts small: go in, one post in, one post out.

*connect to chats and calls*

**rule:** a written chat first

**contract:** hello · card · enter → inside · post → {room_no: 17, new: yes}

**files:**  participant-connect-to-chats-and-calls/python/room_adapters/parrot/chat.py, class ParrotRoom(RoomPlug)

### D3 · 10:40

Writes the card: written lines yes, sound none, “is writing” yes.

*connect to chats and calls → connect and swap parts*

**rule:** “can’t” is an honest answer

**contract:** card()

**files:**  parrot/card.toml (how it is started) · parrot/cards/chat.toml (what the room can): writing_told = true

**without it:** I’d wait for something that never comes

### D4 · 11:00

Runs it between pretend parts: it stutters, is gone for 12 s, throws me out.

*connect to chats and calls → contracts*

**rule:** the room program itself looks whether its line lives: alive, don’t know, gone

**contract:** line gone · back · put out

**files:**  $ check_room_plug.py parrot · parrot/fake.py · checks/unfriendly.py · checks/scripts/net_gone_12s.yaml

**without it:** only the real chat to test against

**gap found by this story:** there was a pretend room, but no pretend door above and no pretend Parrot below. Now both

### D5 · 11:30

The check is red: Noa’s own post came back as something new.

*connect to chats and calls*

**rule:** mine = the posts this plug wrote itself

**contract:** post(17, …, mine: yes)

**files:**  adapter-between-agent-and-room/contracts-between-the-parts/tests-of-the-contracts/check_room_plug.py → own_post_first

**without it:** I’d answer myself for ever

### D6 · 11:45

Red again: Parrot says “too many posts”.

*connect to chats and calls → connect to the room*

**rule:** the plug repeats nothing. Our door waits, if the time fits into “may wait”, and looks again before it writes

**contract:** post → refused, wait 5 s

**files:**  tests/integration/test_chat.py → must_wait · my_sentence.py

**without it:** written twice

### D7 · 12:00

Somebody changes “delete March” to “keep March”.

*connect to chats and calls → keep every message until read*

**rule:** a new line, 44: correction to 43

**contract:** changed {room_no: 17, version: 1, words}

**files:**  tests/integration/test_chat.py → changed · mailbox.py: post 17, version 1 → line 44

**without it:** I delete March

### D8 · 12:15

All green, and fast enough.

*connect to chats and calls → contracts*

**rule:** each answer has a limit

**contract:** post: an answer within 5 s

**files:**  $ check_room_plug.py parrot → green, and nothing on the card that isn’t so

**without it:** it passes the check and is too slow in a talk

**gap found by this story:** the contract “between adapter and room” had no limits at all. Now it has

### D9 · 13:00

Hands it to Alex, who puts in the key and says which account is Dana’s.

*settings the agent can change → connect to the room → packages*

**rule:** a name can be copied, an account number can’t

**contract:** room.allowed

**files:**  start-list.toml: [1_rooms] {id = "parrot:family", way = "parrot", kind = "chat_group", key = "ada-parrot"} · [2_who] account = 5001 · $ participant login ada ada-parrot

**without it:** a stranger who calls themselves Dana gets in

**gap found by this story:** nothing tied the name to the account. Now Alex does, once

### D10 · 13:05

It is plugged in while I’m on the phone.

*connect and swap parts → restart parts that died*

**rule:** a program of its own: if it dies, nothing else does

**contract:** runner: start_list → your_rooms → ready

**files:**  $ participant plug ada parrot: card checked, image known · $ participant list ada → starter.py → runner.sock: start_list → container ada-room-ada-parrot → your_rooms → plugin_manager.py

**without it:** I’d be thrown off the phone for a new chat

**gap found by this story:** its code, its key and its address are three walls of a container that already runs. So a room that comes later gets a small container of its own beside the package

### D11 · 13:06

Dana writes in Parrot. I answer there, and the phone goes on.

*connect to chats and calls → connect to the room → keep every message until read → hold the answer until it is sent*

**rule:** a sentence always names its room

**contract:** post → line · say(words, room) → written

**files:**  parrot/chat.py → mailbox.py → door_into_me.py → my_sentence.py → parrot/chat.py: post

**without it:** my answer goes to the wrong room
