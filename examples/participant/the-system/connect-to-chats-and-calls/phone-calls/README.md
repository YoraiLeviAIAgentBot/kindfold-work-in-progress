# phone calls

## The room, and what it can

|  |  |
|---|---|
| **sound in** | one mixed sound, only the other side, telephone quality |
| **sound out** | in pieces that wait at Asterisk and are played one after the other |
| **stop my voice** | FLUSH_MEDIA empties what is waiting |
| **how far was I heard?** | I send a mark with each piece; it comes back when the piece has reached the front of the queue, never: “heard”. Whether marks of emptied pieces still come: not said, so only what came back before counts |
| **my own voice back** | not from Asterisk; but from the other’s loudspeaker |
| **names** | the number. It can be hidden, and it says which phone, not who speaks |
| **who speaks** | not told: “notice who is speaking” finds out |
| **my sign** | none: only my voice can say “I’m thinking” |
| **written lines** | none; keys that are pressed come through |
| **how it ends** | the call is over, or only no sound any more |
| **what it can’t, and what then** | **Put on hold:** the phone network has a way to say it, but it needn’t reach me. Then I hear music or nothing: “no speech since …”, never “quiet, your turn”. **Two people, one phone:** “unclear who”. |
| **options inside** | **a phone service** over the net (Twilio, read) **a phone of our own** on a cable **our own number** over the net (SIP, how phone companies pass calls on), without such a service: written out below, with Asterisk |

read in public pages on 30 December, not tried: Asterisk’s pages on its WebSocket channel; RFC 3264, RFC 3325

## Ways to build it, side by side

- **Asterisk with its WebSocket channel (open, GPL)** + a number of our own, no phone service between. Two of its commands fit our contract nearly one to one: FLUSH_MEDIA, MARK_MEDIA. **Our proposal to try first** – its mark says “left Asterisk”, not “heard”; its queue takes 20 s, so we never fill it ahead; a provider for the number costs
- **Asterisk with AudioSocket** + very simple: sound and pressed keys – no marks, no emptying
- **PJSIP, a library (GPL)** + everything in our own hands – we time and mark everything ourselves
- **baresip (BSD)** + a small phone program – how our code gets the sound: not found
- **LiveKit SIP (Apache)** + several callers become several voices apart – a second system to run
- **a phone service (Twilio)** + nothing to run; “clear”, and a mark after each word – costs for each minute, the sound goes through them
- **a phone of our own on a cable** + an ordinary number – how soon it is silent: not measured

## Needs to be tested here

- **FLUSH_MEDIA while 1 s of sound waits: how long until the other phone is quiet?** if not: else keep less ready
- **send nothing for 0.7 s, ten times: a click, a lost syllable?** if not: else less sound ready ahead
- **a mark after each word, compared with what is heard at the far phone** if not: else “about word 5”
- **hold from three kinds of phones: does any sign arrive?** if not: else the music listener
- **pull the plug in a call: when do the pieces stop?** if not: our 2 s and 10 s
- **loudspeaker on in mid-call: how far does the delay jump?** if not: else measure each time it begins

## Tests we’d write here

- **unit** held stops the clock; the same number within the limit is the same talk; early sound opens no line
- **contract** the check “between adapter and room” with held, ringing, busy
- **integration** the plug, Asterisk and a second phone program on one computer: no provider, no cost
- **end to end** the seven stories as scripts; at the end one real call, with a yes from the owner

## Its stories

**Special here:** one sound at telephone quality, a number instead of a name, no sign at all.

### The first words

1. It rings while the agent is in a thought. Only numbers on the list wake it.  
   *connect to chats and calls → connect to the room → keep every message until read → interrupt the agent when urgent* · `INVITE → 180 Ringing`  
   **gap found:** a number can be hidden or false, so it proves nobody. For phones “what may it do” starts with: only talk
2. It picks up.  
   *deliver words to the agent → connect to the room → connect to chats and calls* · `200 OK`
3. as everywhere: **I’m asked**
4. You see nothing while it thinks; a short word before a long thought.  
   *ME → hold the answer until it is sent* · `no sign here`
5. as everywhere: **I answer**

### You interrupt

1. “Mhm”: the voice stops for a moment and goes on.  
   *notice who is speaking → detect an interruption → speak the answer aloud → connect to chats and calls* · `nothing is sent for a moment; 0.08 s still sound`
2. “No, wait”: silent, and the last mark that came back is the last word.  
   *notice who is speaking → speak the answer aloud → connect to chats and calls* · `FLUSH_MEDIA · MARK_MEDIA`
3. as everywhere: **the step comes back**

### Several people on one line

1. The phone lies on the table, loudspeaker on; Dana sits there, too.  
   *notice who is speaking → speech to text* · `nothing tells it: one mixed sound`
2. The agent’s own voice comes back loudly now.  
   *remove the agent’s own echo → notice who is speaking* · `the delay jumps when the loudspeaker goes on`  
   **gap found:** nothing tells of the change. If its voice still comes back for 2 s, the delay is measured again
3. Dana says: “Yes, delete it.” It had asked Sam.  
   *speech to text → notice who is speaking → keep every message until read → ME* · `voice 2 isn’t voice 1; the line says “another voice”`
4. as everywhere: **“was that you?”**

### People on different lines

1. On the phone with you, while Dana writes in the Telegram group.  
   *keep every message until read → deliver words to the agent → ME* · `both lines in one mailbox, by room`
2. A second call comes in. The caller hears ringing until the agent joins, or “busy”, if it chooses so.  
   *connect to chats and calls → connect to the room → keep every message until read → ME* · `486 Busy Here`  
   **gap found:** one voice for each room, one sentence at a time
3. as everywhere: **two rooms at once**

### The net drops, and the end

1. You drive into a tunnel. Nobody says goodbye.  
   *connect to chats and calls → connect to the room → notice who is speaking* · `no RTP pieces for 2 s: unsure; 10 s: gone. A phone that sends nothing in a silence: “I don’t know”, until the call ends. SIP’s own timer takes far longer`
2. as everywhere: **cut off**
3. You ring again after two minutes. For SIP that is a new call, for the agent the same talk, “perhaps the same person”.  
   *connect to chats and calls → connect to the room → keep every message until read* · `same number, new INVITE`  
   **gap found:** a new room, and all of the old one was gone. Now the talk stays open after a break
4. as everywhere: **back again**
5. You hang up in the middle of its sentence.  
   *connect to chats and calls → connect to the room → hold the answer until it is sent* · `BYE → back: “out up to word 5”`

### Several agents

1. Several people and several agents on one line: somebody in between mixes them into one sound. For the agent it is a room like any other.  
   *connect to chats and calls → connect to the room → notice who is speaking* · `one mixed sound; the mixer belongs to the room, never to the adapter`
2. as everywhere: **nobody feels addressed**
3. as everywhere: **it answers**
4. as everywhere: **two begin at once**
5. as everywhere: **already said**
6. Two voices at once lie on top of each other: words may be missing, and it says so.  
   *speech to text → keep every message until read* · `“heard badly”`

### It must cut in

1. as everywhere: **may cut in**
2. as everywhere: **two seconds, then look**

### The agent itself is gone

1. as everywhere: **the agent crashes**
2. You see nothing: the one agreed sentence, then silence.  
   *restart parts that died → speak the answer aloud* · `“can’t answer right now, but will hear later”`
3. as everywhere: **back, and reading**
4. as everywhere: **the room is over**

### Put on hold

1. You get another call and put the agent on hold.  
   *connect to chats and calls → connect to the room* · `sendonly, inactive`  
   **gap found:** the contract knew no “held”. Now: held, and back
2. Music plays. No line opens, no sentence starts, silence wakes nobody.  
   *notice who is speaking → detect an interruption → clock and reminders → show what the agent is doing* · `hearing says “I don’t know”`
3. No sign comes, only music: a listener notices it.  
   *detect an interruption → notice who is speaking* · `“kind of sound: music”`
4. You’re back: “So?” Waiting sentences ask first whether they still fit.  
   *connect to the room → hold the answer until it is sent → ME* · `back → something new?`

### The agent rings you

1. as everywhere: **the agent begins**
2. It rings you, by its own act, and only who may be rung.  
   *ME → deliver words to the agent → connect to the room → connect to chats and calls* · `INVITE`  
   **gap found:** there was no way to call out. Now enter() can also ring, and answers: ringing, busy, refused, no answer, inside
3. A ringing tone, or a recorded voice, before anybody picks up.  
   *connect to chats and calls → notice who is speaking* · `early media`  
   **gap found:** sound before “inside” opens no line; else it talks with a recording
4. A voicemail box picks up, just like a person would.  
   *detect an interruption → speech to text → ME* · `200 OK`  
   **gap found:** can’t be told surely: a listener guesses, else the words say it
5. A stranger picks up: “voice unknown”. Nothing private before it knows who that is.  
   *ME* · `judgment`

## Inside: SIP, with Asterisk

First draft on paper from public sources, nothing run. “?” = needs to be tested.

```
Sources: docs.asterisk.org/Configuration/Channel-Drivers/WebSocket · github.com/asterisk/asterisk, rest-api/api-docs/channels.json and events.json

    phone/
    ├─ calls.py        PhoneCalls: Asterisk's order interface (ARI): ring, answer, hang up, hold
    ├─ sound.py        PhoneSound: the media WebSocket, format slin16, control in JSON
    ├─ asterisk/       pjsip.conf.example, extensions.conf, chan_websocket.conf (json), ari.conf.example
    └─ tests/

    it rings: StasisStart {channel} → POST /channels/{id}/ring; rings(who = caller number, sure: no)
        ChannelHangupRequest before I join → rings(stopped: yes)
    join: POST /channels/{id}/answer, 412 → "too late, it stopped ringing"
        POST /channels/externalMedia {transport: websocket, format: slin16}; both into one bridge → MEDIA_START → inside
        MEDIA_START names optimal_frame_size (640 at 16,000): exactly our piece
    I ring: POST /channels {endpoint, callerId, timeout: 40}; Dial: RINGING → ringing · BUSY → over(busy) ·
        NOANSWER → over(no answer) · CONGESTION, CHANUNAVAIL → over(refused) · ANSWER → inside
        sound before ANSWER: no line opens
    sound in: 640 bytes every 20 ms, but some phones send nothing while it is quiet, and Asterisk throws
        their comfort noise away (channels/chan_websocket.c). So, for each call:  sends_always = unknown
            10 s inside without a gap                     → yes
            a gap over 0.3 s, then pieces, the same call   → no
        pieces missing:  yes → "don't know" after 2 s, "gone" after 10 s
                         no → every 0.1 s "up to n, that is all" = quiet; the card: outage noticed late
                         unknown → "don't know"
        "gone" only when the call has ended, or yes and 10 s without pieces. Else told once:
            "no sound since 21:47:10, the call still stands; quiet or dead, I can't tell"
    sound out: piece, then MARK_MEDIA {correlation_id: "7:212"}; 4 pieces under way
        MEDIA_MARK_PROCESSED "7:212" → left(212). It means: reached the front of the queue, not: heard
    paused (a short sound of somebody): we simply send nothing; only 0.08 s are still waiting there
    stop:             FLUSH_MEDIA; are the marks of thrown-out pieces still told? not said ? → what came back BEFORE the flush counts
    MEDIA_XOFF ever comes → our own mistake (we never have 18 s waiting): log, stop, tell
    ChannelHold / ChannelUnhold → held / back · DTMF_END {digit} → post(room_no "key:<call>:<count>", "pressed 5")
    end: ChannelDestroyed {cause}: 16 → over(hung up) · others → over(broken off): the talk stays open 5 min for the same number; never rung again by itself
    leave: HANGUP
    our program started anew: does the call still stand in Asterisk, and can it be taken over? ?  Until that is known: look for our own calls first,
        hang them up, tell "the call broke off"
    second call while I'm in one: rings like any other; both are rooms, one bridge each
    never written: a message above 65,500 bytes ends the call → we send 640
    CARD: call · mixed · number only · no signs · takes echo out: no · tells how far: yes, up to our queue
```

## Its tests

tests/integration, against phone/fake.py

| test | file | we do | it has to be |
|---|---|---|---|
| held_is_told | phone/calls.py | on hold, back | held, back, each once, with n |
| phone_quiet | phone/sound.py | the phone sends nothing, the call stands | line alive, or "don't know" if the card says so; never gone |
| asterisk_dies | phone/calls.py | Asterisk is ended in the middle of a call | “I don’t know” after 2 s, “gone” after 10 s; whoever runs it is told; nobody is rung again |

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **phone/calls.py** PhoneCalls | **gap** not there by myself, and I don’t notice I was gone rings, answers, on hold; never rings again by itself | rings, enter, held, back, over | held_is_told, busy_no_answer*, never_rings_by_itself* | 23 → no sign of hold → a listener for music |
| **phone/sound.py** PhoneSound | **gap** deaf while I speak and no feeling for silence and time empties at stop; a silent phone isn't a dead one | play, stop, "left", line | stop_in_the_middle, phone_quiet | 16 → "a dead line may look like quiet". 23 → less sound ready; "about word 5" |
| **phone/asterisk/** | **machinery** example settings | – | none needed | – |
