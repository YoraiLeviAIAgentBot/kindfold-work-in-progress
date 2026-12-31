# Telegram

## The room, and what it can

|  |  |
|---|---|
| **sound in** | group call: each participant has an own sound source. A call between two: only the other one |
| **sound out** | one, my own |
| **names** | the account = the owner of a microphone |
| **who speaks** | a sign “is speaking” exists in group calls: a second witness |
| **I mute myself** | yes; I can also mute somebody only for me |
| **somebody mutes me** | I see it, and whether I may unmute myself |
| **my sign** | muted; raised hand in a group call |
| **written lines** | in the chat; in a group call, if it is switched on |
| **who comes and goes** | group call: yes |
| **how a call between two ends** | with a reason: missed, busy, hung up, broken off |
| **breaks off, comes back** | group call: ask every 4 s whether I’m still in |
| **what it can’t, and what then** | How far my sentence was played: not found. I count what I sent. |

read in public pages on 30 December, not tried: Telegram’s own pages.

## Ways to build it, side by side

- **own program over Telegram’s own interface, with an ordinary account** + calls and chats; chosen – Telegram can ban accounts
- **Telethon (Python)** + for the chats; MIT – moved away from GitHub in November
- **TDLib, Telegram’s own library** + made by Telegram, open – says nothing about the sound of calls
- **NTgCalls with PyTgCalls, for the sound** + group calls and calls between two; LGPL – version 4.0 is only a candidate; how soon it is silent: not found
- **tgcalls, Telegram’s own sound library** + the original – hardly any documentation
- **a bot** + official, no account at risk – **can’t get into any call** ; sees other bots only with a special switch

## Inside a written chat, as code would do it

**First draft, on paper, for one path:** a written chat, “no, wait, keep March”, while the agent clears photos. Not run, not tried.

```
# telegram/chat.py; it only tells, the adapter stores
on new message(m):
    tell post(room=m.chat, room_no=m.id, version=0, mine=m is mine,
              who=m.sender, words=m.text, at=m.date)
    # my own, too: it may be the sentence I count as "perhaps"
on changed(m):        tell changed(… version = m.edit_date …)
    # whole seconds only: other words count, too; same words: no news
on deleted(ids):      tell removed(ids)
    # between two people Telegram gives only the number, not the chat:
    # look the number up in the mailbox: it keeps numbers for 7 days;
    # and among my own sentences

# read_mark.py
on stored(up_to):   write it down: /rooms/<account>/read_mark,
                    one line for each room number R in it
    # an account has several chats, each with its own numbers: one
    # number for all, and the chat with the larger ones hid the others
    # the plug only told, never learned that the mailbox had it, and
    # marked it as read all the same
at the start:       fetch everything after that point
```

**What this shows:** how far we have read is stored only after “keep every message until read” has the line. If we crash in between, the line comes twice, and “keep every message until read” keeps it once. The other order would lose it.

What happens between the two, a post on its way into “keep every message until read”, stands in the adapter: “connect to the room”.

## Tests of the written chat

tests/integration/test_chat.py, against telegram/fake.py. Every written room has tests with these names.

| test | we do | it has to be |
|---|---|---|
| post | a post arrives | post(90817, dana, words, mine: no) |
| changed | other words; then only a link picture | news; no news |
| removed | a number without a chat | found in “keep every message until read”; unknown: only the log |
| hole | a post is skipped | fetched; both once, in order |
| own_post_first | our own post is told before the answer to sending | not news |
| mark_after_mail | killed between the two: “keep every message until read” has it, the read mark not yet | comes twice, kept once |
| never_twice | no answer; the same number again | one post |
| must_wait | Telegram says “wait 30 s” | refused with 30 s; nothing sent before |

## Tests of its real files

tests/integration, against its fake.py

| test | file | we do | it has to be |
|---|---|---|---|
| one_owner | telegram/account.py | a second program on the same signed-in session | refused before it speaks to Telegram; the first goes on |
| signs_in_once | telegram/account.py | started ten times after one sign-in | no code is asked again |
| voice_gets_account | telegram/voices.py | a voice with, and one without a known account | who; then no who, never a guess |
| muted_is_alive | telegram/line_alive.py | all muted, the service answers | alive, and no pieces |
| no_answer_is_gone | telegram/line_alive.py | the service stops answering | don't know, then gone |
| outage | telegram/line_alive.py | 6 s down, in a room we must ask | told, since when |
| unmuted | telegram/call.py | muted by the host, then unmuted | the next sentence goes out |
| signed_out_no_retry | telegram/account.py | the account is signed out from another phone, or blocked | over (signed out) once for each of its rooms; no second try; other accounts go on |

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **telegram/account.py** Account | **rule** signs in once; one owner for each session | none; keys of the card | one_owner, signs_in_once; build step 3 | 24 → one call at a time for each account → "two calls, two lines" falls here |
| **telegram/chat.py** ChatRoom | **gap** my sentence is older than the last words and not there by myself, and I don’t notice I was gone changed posts are news; nothing written twice | post, fetch, changed, removed, writing, show | changed, hole, own_post_first, never_twice, must_wait | 25 → looks first, then posts → "the same number again" isn't enough |
| **telegram/read_mark.py** ReadMark | **gap** not there by myself, and I don’t notice I was gone marked as read only after “keep every message until read” has it | stored | mark_after_mail | – |
| **telegram/call.py** CallRoom | **gap** not there by myself, and I don’t notice I was gone goes in; never rings anybody again by itself | enter, exit, over, muted, bring_in | never_rings_by_itself*, unmuted, busy_no_answer* | 24 → another library for a call between two → no rule changes |
| **telegram/voices.py** Voices | **gap** I don’t notice that I misheard whose sound it is; an account, never a person | voice, came, left | row "each word of the card" (names); voice_gets_account | not here: a second voice on one account (26) is noticed in hearing.py |
| **telegram/sound_in.py** (no class named) | **gap** I don’t notice that I misheard the first syllable and every piece arrive | the pieces; voice | one_burst, number_wraps | 4 → another library, or the card says "may miss the first word" |
| **telegram/sound_out.py** (no class named) | **gap** deaf while I speak silent soon after stop | play, stop, "left" | stop_in_the_middle | 5 → fewer pieces ahead, or a larger still_sounds_after_stop → more counts as "perhaps heard" |
| **telegram/line_alive.py** LineAlive | **gap** no feeling for silence and time a dead line is never told as quiet | line {alive, don't know, gone}, back | outage, muted_is_alive, no_answer_is_gone; row "the connection is gone for 12 s" | 16 → another number, notices_outage_after → "gone" is told later |
