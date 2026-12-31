# Discord

## The room, and what it can

|  |  |
|---|---|
| **sound in** | one for each account |
| **choose whom I hear** | yes: single voices can be switched off |
| **sound out** | I send it piece by piece; stopping = sending no more |
| **how far was I heard?** | I count what I sent, more nobody knows |
| **names** | the account = the owner of a microphone |
| **who speaks** | a message says it, but not surely when it ends: a second witness beside my own ear |
| **I mute or deafen myself** | yes, both, and everybody sees it |
| **somebody mutes me** | I’m told: my sentence comes back with the reason |
| **my sign** | mute, deaf, “is typing”; a raised hand only in a stage channel |
| **written lines** | yes, a text channel |
| **who comes and goes** | yes |
| **breaks off, comes back** | missed written lines are sent again; sound isn’t |
| **what it can’t, and what then** | A full channel gives no answer at all: that is “no answer”, not “the line is dead”. |

read in public pages on 30 December, not tried: Discord’s developer pages

## Ways to build it, side by side

- **discord.js voice (Node)** + sends and receives; brings the encryption along that Discord demands since March 2026; Apache. **Our proposal to try first** – Discord doesn’t document receiving, so it isn’t promised to stay stable
- **Songbird (Rust)** + sends and receives, encryption since April 2026 – another language than the rest
- **Pycord (Python)** + sends with encryption – receiving with it only in an unreleased version
- **discord.py with voice-recv (Python)** + a stream for each person – **can’t open the encryption when receiving**
- **own program on Discord’s voice interface** + every packet in our hands: how soon silent, how far heard – most work: encryption, packets, coming back
- **for posts only: any of the libraries** + documented by Discord –

## Inside: voice and written

First draft on paper from public sources, nothing run. “?” = needs to be tested.

```
Sources: github.com/discordjs/discord.js, packages/voice/src (joinVoiceChannel, VoiceReceiver, SSRCMap, VoiceConnection, AudioPlayer) · docs.discord.com/developers/topics/voice-connections · …/opcodes-and-status-codes

    discord/                       # Node, a program of its own
    ├─ package.json, package-lock.json
    ├─ src/main.ts                 signs in once, gives RoomProgram its two kinds of room
    ├─ src/voice_room.ts           DiscordVoiceRoom: enter, exit, who is there, mute
    ├─ src/sound_in.ts             DiscordSoundIn: Opus → 16,000, numbers
    ├─ src/sound_out.ts            DiscordSoundOut: one frame every 20 ms
    ├─ src/text_room.ts            DiscordTextRoom: post, fetch, changed, removed
    └─ test/

    enter(room):
        I'm already in another voice channel of the same server → refused "busy", with its name; whether I leave it is mine
            # one account sits in one channel of a server, joining B takes it out of A in mid-sentence (from memory, to be looked up ?)
        c = joinVoiceChannel({channelId, guildId, adapterCreator, selfDeaf: false, selfMute: false})
            # selfDeaf is TRUE if you say nothing: I'd sit there, deaf, and nobody would know
        wait for state "ready", 15 s at most → inside      # less than the 20 s of the ask, or the same question comes a second time
            nothing comes → "no answer, perhaps full"; c.destroy()
    for each person in the channel, and for each who comes:
        s = c.receiver.subscribe(user_id, {end: Manual})     # ends only when we say so
        on data(p):   # p = {payload, sequence, timestamp, ssrc}
            sequence has a hole of k → "missing", k pieces    # here a loss can be SEEN
            pcm = opus.decode(p.payload) → 16,000, one channel
            piece_came(user_id, number(user_id, p.timestamp / 480), pcm)
        on error or close: subscribe again; "couldn't hear Dana from … to …"
            # one packet that can't be opened destroys the whole stream (VoiceReceiver, catch)
    sound out, every 20 ms by the clock:
        piece there → c.playOpusPacket(opus.encode(it, 48,000, two channels)); "left"
        kind 6 (the end), stop(), or no piece for 40 ms (a guess; somebody's "mhm" holds me) → five frames F8 FF FE, once,
            then c.setSpeaking(false); pieces come again → sound again
        # not its AudioPlayer: that one fills holes with silence by itself, and we couldn't say which piece has left
    state of c:
        "disconnected", 4014 → put out, or moved:
            wait 5 s for our own Voice State Update: a channel_id → moved: over(put out) for the old
            room, not wanted any more; the new one is on the list: inside, wanted = yes, I'm told. Not on it: exit. Empty → put out, never back by itself
        4021, 4022 → over(ended), with that reason in the log · 4017 → "can't: encryption"
        sequence (16 bit) and timestamp (32 bit) begin again at 0, by arithmetic after 22 min at most: count differences around the edge, else "missing: 65,535 pieces"
        "signalling"/"connecting" again → the line is gone, not "held" (nobody put me on hold); after 2 s "I don't know"; "ready" → back, and "couldn't hear …"
    Voice State Update of others: channel_id → came, left · self_mute, mute → a note, "Dana is muted"
    … of my own account: mute = true → muted(yes, by: host); false → muted(no)
    show: can't listen → self_deaf on (everybody sees it). "wants to say something": no such thing here

    What is told as "couldn't hear" and what as quiet:
        no packets, the connection "ready"      quiet
        speaking "start" for Dana, but no piece in 0.3 s    couldn't open it: "missing", never quiet
    CARD: call_channel · each voice · names yes · mute told yes · hidden loss: no · takes echo out: the people's own programs do
         written lines: the channel has its own chat: DiscordTextRoom, same room id, way "written"

FIND: the library throws away every packet whose number it can't yet tie to a person (onUdpMessage: `if (!userData) return`). The tie comes with "Speaking". Is Dana's first word lost each time I come in, or she does? ?

--- Discord, written · intents GUILD_MESSAGES, DIRECT_MESSAGES, MESSAGE_CONTENT
    on MESSAGE_CREATE(m): author is me → tell it all the same, mine: yes, out_id = m.nonce, if there; the adapter compares
        content empty, no attachment, no embed, I'm not mentioned → "may not read here", once for each channel
        tell post(room = m.channel_id, room_no = m.id, 0, m.author.id, m.content, m.timestamp, program = m.author.bot ? yes : can't tell)
    on MESSAGE_UPDATE(m): no content in it, or the same words → nothing (often only a link picture was added)
        else changed(m.id, version = edited_timestamp, content)
    on MESSAGE_DELETE(id), MESSAGE_DELETE_BULK(ids) → removed
    connection back: Resume brings what was missed; "invalid session" → GET /channels/{id}/messages?after=<last stored>&limit=100, until empty, oldest first
    post(words, out_id): never cut here; the door into the room cuts, by longest_post on the card (2,000)
        POST /channels/{id}/messages {content, nonce: out_id, enforce_nonce: true, message_reference?, allowed_mentions: {parse: []}}
            # without allowed_mentions a quoted "@everyone" of somebody would call everybody
        429 → refused, wait retry_after · 403 → refused, "not allowed here" · 5xx or nothing → the same nonce again, 3 times; later than 2 min: fetch first and look for it
    show(busy): POST …/typing, again every 8 s (it lasts 10)
```

## Its tests

tests/integration, against discord/fake.ts. The written channel is also tested with the names of the written chat: see Telegram.

| test | file | we do | it has to be |
|---|---|---|---|
| five_silent_frames | node/discord/src/sound_out.ts | stop, and a pause of 0.5 s | five frames, once |
| signed_out_no_retry | node/discord/src/main.ts | the key is taken away in the middle of a talk | over (signed out) once for each of its rooms; no second try; other accounts go on |

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **node/discord/src/main.ts** | **machinery** signs in, names the two kinds of room | – | none needed | – |
| **node/discord/src/voice_room.ts** DiscordVoiceRoom | **gap** not there by myself, and I don’t notice I was gone a full channel is "no answer"; moved is "put out" | enter, came, left, muted, over | busy_no_answer*, left_stays_left* | 22 → uses what it says instead of 15 s → "no answer" becomes "refused" |
| **node/discord/src/sound_in.ts** DiscordSoundIn | **gap** I don’t notice that I misheard a hole is seen and told | the pieces, voice | lost_is_missing, number_wraps | 4 → another library, or the card says so |
| **node/discord/src/sound_out.ts** DiscordSoundOut | **gap** deaf while I speak five silent frames after stop, so nothing is drawn out | play, stop, "left" | five_silent_frames, stop_in_the_middle | 5 → as telegram/sound_out.py |
| **node/discord/src/text_room.ts** DiscordTextRoom | **gap** I don’t notice that I misheard and not there by myself, and I don’t notice I was gone "may not read here" is told, never "nobody writes" | post, fetch, changed, removed, trouble | the names of test_chat.py | 25 → looks first, then posts |
