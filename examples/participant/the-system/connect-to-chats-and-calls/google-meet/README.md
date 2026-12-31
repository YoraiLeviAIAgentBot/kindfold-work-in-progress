# google meet

## The room, and what it can

|  |  |
|---|---|
| **sound in** | one for each participant; whether together with my own sound: to be tested |
| **sound out** | pieces of 0.1 s; it hands them on almost at once, so we keep the clock, never more than 0.2 s ahead |
| **how far was I heard?** | I count what I sent |
| **names** | the participant = the owner of a microphone |
| **who speaks** | tells when somebody begins and ends: a second witness |
| **somebody mutes me** | the host can; its page notices, telling us needs a small change in our copy |
| **my sign** | not found |
| **written lines** | yes, if the chat is open to guests |
| **who comes and goes** | yes; somebody who comes back may look like somebody new |
| **coming in** | knock, and wait until somebody opens. That can take minutes |
| **what it can’t, and what then** | It leans on Google’s page, which can change any day. The paid service instead: the sound goes through somebody else’s computers. Google’s own page about its sound interface didn’t open today. |
| **options inside** | **our own guest** , with Attendee: written out below **a meeting service** sends a guest in (Recall.ai, read) **Google’s own sound interface** : its page didn’t open today |

read in public pages on 30 December, not tried: Attendee’s source and pages, Google’s help

## Ways to build it, side by side

- **a meeting service sends a guest in (Recall.ai)** + a sound for each participant, who speaks, who comes and goes, the chat – costs money; the sound goes through their computers. Whether it is told when the host mutes it: not found
- **our own guest, run by us (Attendee, in a whole Chrome)** + sound both ways, mixed or for each participant, 8, 16 or 24 kHz; the chat; nothing leaves us but to Google – licence Elastic 2.0, not fully open; a command to empty waiting sound: not found; breaks when Google changes the page. Proposed to try first
- **Vexa (a browser of its own)** + sound of each person; sees on the tiles who speaks – breaks when Google changes the page; Apache-2.0; can speak, “not yet heard in a live meeting with this release”; sound of each person apart: its page doesn’t promise it
- **dialled in by phone** + needs no adapter of its own: the SIP phone rings the number and presses the PIN – one mixed sound, no names; only meetings of paying organisations; muted when more than 5 are there
- **Google’s own sound interface (Meet Media API)** + not found – four of its pages gave no answer on 30 and 31 December

## Its stories

**Special here:** you have to be let in, and nobody may see you knock.

### The first words

1. It knocks and waits until somebody opens.  
   *connect to chats and calls → connect to the room → keep every message until read* · `in_waiting_room`  
   **gap found:** “waiting” is a state of its own now, not an error
2. Nobody sees the knock. After a minute the agent knows it still stands outside, and may write to you in another room.  
   *connect to chats and calls → connect to the room → keep every message until read → ME* · `after 10 min Meet ends it: waiting_room_timeout`  
   **gap found:** it would have been thrown out without a word to anybody
3. as everywhere: **I’m asked**
4. “Did you read what I wrote before?” It says: “I see the chat only from now on.”  
   *connect to chats and calls → ME → hold the answer until it is sent* · `“Messages sent before you join the meeting won’t be visible to you”`  
   **gap found:** fetch() → can’t; never shown as “nothing was written”
5. as everywhere: **I answer**
6. as everywhere: **the agent begins**
7. Here it can only knock; ringing somebody isn’t possible.  
   *connect to chats and calls → connect to the room* · `ring: can’t`

### You interrupt

1. as everywhere: **“mhm”**
2. as everywhere: **“no, wait”**
3. A little of its voice still sounds: what lies between us and the meeting can’t be called back.  
   *speak the answer aloud → connect to chats and calls* · `room.ready_ahead 0.2 s`  
   **gap found:** the card now says how long it still sounds after stop, measured; that much is “perhaps heard”
4. The host mutes it instead of speaking.  
   *connect to chats and calls → connect to the room → hold the answer until it is sent* · `host may mute; its page notices, reaching us needs a small change in our copy`  
   **gap found:** it would talk into nothing. Sends sound, yet isn’t shown as speaking: “perhaps muted”, the sentence comes back; it never unmutes itself
5. as everywhere: **the step comes back**

### Several people on one line

1. A meeting room with one microphone: three people, one name, “Room 4”.  
   *notice who is speaking → speech to text* · `the participant = the owner of a microphone`
2. as everywhere: **the line is cut**
3. Two at the table and one outside speak at once: the one outside stays clear.  
   *connect to chats and calls → notice who is speaking → speech to text* · `one sound for each participant, 16 loudest`
4. as everywhere: **“was that you?”**

### People on different lines

1. You write “don’t” in the chat while Dana speaks. Both come from one room, by time.  
   *connect to chats and calls → connect to the room → keep every message until read* · `chat_message`  
   **gap found:** a room can have two ways in at once: one card, two channels, the line says “written”
2. It answers aloud, or in the chat when it is a link.  
   *ME → hold the answer until it is sent → connect to the room* · `4,000 characters at most, always to everyone`  
   **gap found:** say() lacked: aloud or written
3. as everywhere: **two rooms at once**

### The net drops, and the end

1. as everywhere: **cut off**
2. You come back and look like somebody new.  
   *connect to chats and calls → connect to the room → ME* · `participant_events.leave · join`  
   **gap found:** same name within 5 minutes: the line says “probably Sam again”; the rest the agent decides
3. as everywhere: **back again**
4. Its own net drops: it has to knock again, and what was written meanwhile is lost.  
   *connect to chats and calls → connect to the room → keep every message until read* · `in_waiting_room, once more`  
   **gap found:** told as “saw nothing from … to …”
5. The host puts it out: it stays out. All others leave: it is told that nobody is left. Leaving is its own act.  
   *connect to chats and calls → connect to the room → deliver words to the agent* · `bot_kicked_from_call · leave()`

### Several agents

1. as everywhere: **nobody feels addressed**
2. as everywhere: **it answers**
3. as everywhere: **two begin at once**
4. as everywhere: **already said**

### It must cut in

1. as everywhere: **may cut in**
2. as everywhere: **two seconds, then look**

### The agent itself is gone

1. as everywhere: **the agent crashes**
2. as everywhere: **back, and reading**
3. as everywhere: **the room is over**
4. as everywhere: **ear off**

## Inside: our own guest, with Attendee

First draft on paper from public sources, nothing run. “?” = needs to be tested.

```
Sources: github.com/attendee-labs/attendee: docs/realtime_audio.md, webhooks.md; bots/bot_controller, realtime_audio_output_manager.py, google_meet_chromedriver_payload.js, shared.js

    meet/
    ├─ guest.py        MeetGuest: orders the guest, its states
    ├─ sound.py        MeetSoundIn, MeetSoundOut: two WebSockets, we are the server
    ├─ news.py         MeetNews: receives its web messages (come, left, chat, state)
    └─ tests/

    enter(room):
        /rooms/<account>/guests/<meeting> holds an id (one file for each meeting, removed at exit) → GET /api/v1/bots/<id>: waiting or inside → take that one, no POST; ended → on
            taken over, and its sound doesn't call us within 12 s (its page says it tries every 2 s; its code waits 10 s, 30 times, then no more: bots/bot_controller/bot_websocket_client.py, read on 31 December): POST …/leave; order a new one only when GET says ended, or after 10 s (a guess),
            one line "couldn't hear, from … to …"
            # our program was started anew, and ordered a second guest: two Adas, and every line of Dana's twice
        POST /api/v1/bots {meeting_url, bot_name: "Ada (AI)", websocket_settings:
            {per_participant_audio: {url: …/in, sample_rate: 16000}, audio: {url: …/out, sample_rate: 16000}},
            recording_settings: {format: "none"},   # left out, it makes an mp4 of the whole meeting (bots/serializers.py)
            webhooks: [{url: https…/news, triggers: [bot.state_change, chat_messages.update,
                        participant_events.join_leave, participant_events.speech_start_stop]}]}
            # both sound settings at once: ?   sound: only wss://, its code refuses anything else (bots/serializers.py, read on 31 December), so a certificate of our own that the guest trusts, or a change in our copy. Messages: REQUIRE_HTTPS_WEBHOOKS=false switches it off
        its id goes to disk at once. A sound message with a bot_id that stands in none of these files (killed between POST and disk): refused, and that guest is sent out: POST /api/v1/bots/<id>/leave (its docs/openapi.yml; 400 or 404: it is out already)
        state: joining → waiting room → "waiting" · joined → inside · denied → over(refused) · not let in → over(not let in)
    sound in: {"trigger":"realtime_audio.per_participant","data":{participant_uuid, chunk (base64), sample_rate, timestamp_ms}}
        number by timestamp_ms; cut into pieces of 20 ms; the rest waits for the next chunk
    sound out: {"trigger":"realtime_audio.bot_output","data":{chunk, sample_rate}}
        its program plays only whole 0.1 s; a rest is thrown away after 0.15 s
            → we send exactly 3,200 bytes each time; at kind 6 the rest is filled up with silence, sent, and "left" told for the real pieces
        its queue passes everything on almost at once (0.01 s for each 0.1 s), and nothing empties it
            → WE keep the clock: 0.1 s every 0.1 s, never more than 0.2 s ahead
    stop: send no more. Up to 0.2 s of ours, and what the page has planned, still sounds
        → card: still_sounds_after_stop "not measured", counted as "perhaps heard"
    muted by the host: the page DOES notice (audioMuteRequest → "BotMediaDeviceStateChangedByOtherParticipant");
        but the program hands it on only to its LiveKit link, not to its web messages
        → to reach us: a small change in our copy
        and: does the next sound switch the microphone on again by itself? Then I'd speak although the host muted me ?
             If so: after "muted" we send nothing until I say so and the host allows it
    chat out: goes to everyone; the page needs its chat window open; no receipt → "perhaps", then look whether it comes back
    people: join, leave with uuid; I myself never appear there · speech_stop comes 2 s late: only a second witness
    room over: state "ended" / meeting_ended → over(ended) · put out: told, not by whom
    socket lost: it calls us again, 30 times, 10 s apart, so for 5 minutes. Until then it throws the sound away, both ways: a real hole, never fetched, told as "couldn't hear, from … to …"; wrong messages get no answer at all
        → after connecting: no chunk within 5 s though somebody "speaks" → "I don't know", and trouble("no sound though somebody speaks")
    show: raised hand, picture: not found. wants to speak → chat line? No: that is a word of mine, so I decide → "no such thing"
    CARD: meeting · each voice (perhaps mixed) · names yes · fetch can't · longest_post not known · two_ways_in yes
```

## Its tests

tests/integration, against meet/fake.py. “unmuted” stands with Telegram and holds here too.

| test | we do | it has to be |
|---|---|---|
| plug_dies_in_meeting | Meet: our room program is killed and started anew, once also between ordering the guest and the disk | one Ada in the meeting, each line once |
| two_meetings | one account in two meetings; into the second one | both guests stay, both are heard |
| guest_gave_up | Meet: our program is away for 6 minutes (pretend clock); once also for 8 s | after 6 minutes a new guest, after 8 s the same one; one line “couldn’t hear, from … to …”; never two guests |
| page_changed | Meet: somebody “speaks”, but no sound comes any more; then the guest itself doesn’t answer | “I don’t know” after 5 s, then “gone”; whoever runs it is told; never shown as quiet |

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **meet/guest.py** MeetGuest | **gap** not there by myself, and I don’t notice I was gone waits to be let in; one guest, never two | enter → waiting, exit, over | plug_dies_in_meeting, two_meetings, guest_gave_up | none (two "?" stand in the box) |
| **meet/sound.py** MeetSoundIn, MeetSoundOut | **gap** deaf while I speak never more than 0.2 s ahead; silent when muted | the pieces, play, stop, muted | never_more_than_4 with Meet's 10; unmuted | 21 → one mixed sound → "each voice apart" falls; nothing is sent after "muted" |
| **meet/news.py** MeetNews | **gap** not there by myself, and I don’t notice I was gone who came, who left, the chat, put out | came, left, post, put_out, muted | row "put out by the host" | 21 → a small change in our copy of Attendee, or "muted" isn't told |
