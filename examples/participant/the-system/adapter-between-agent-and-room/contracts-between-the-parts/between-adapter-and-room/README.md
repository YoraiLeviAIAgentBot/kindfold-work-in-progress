# between adapter and room

## every field

### room-plug

```
ask enter {room, key: name of the key, ring?: text, address?: text (only with "given at join")} -> {state: inside | ringing | waiting}      why: "busy" · "no answer" · "refused" · "not let in" · "encryption" · "key missing" · "no connection" (the net or the service isn't there: may be tried again)      only what is known at once; what comes after "ringing" or "waiting": tell over
     enter while one is under way here: the same answer, never a second try
     a plug's own waiting always ends before the limit of the ask, or the same question comes a second time
ask bring_in {who} -> {state: asked | inside}                  why: "can't" · "refused" · "not allowed"
ask exit  {} -> {}      also ends an enter that is under way, and the tries to come back. In a written chat: stop reading and writing here; the account STAYS a member. No plug ever gives up a membership: only a person could bring it back
ask play  {sentence, run} -> {may_send: number}         why: "muted" · "not inside" · "older run"
     run is looked at once, here, when the sentence begins; its pieces are then taken to the end, or until stop, whatever number runs meanwhile
ask stop  {sentence} -> {last_left: n}
ask post  {words, out_id: number, answers?: text} -> {room_no: text, new: yes/no}         why: "wait" + {wait: seconds} · "too long" + {longest: number} · "refused"
ask fetch {after?: room_no, at_most: number} -> {posts: [POST], more: yes/no}             why: "can't"
     one old post by its number: after = the number just before it, at_most 1; another number comes back: it is gone. Where numbers aren't counted up (WhatsApp): "can't"
ask stored {up_to: room_no} -> {}      the mailbox has everything up to here: only now is it marked as read
     what isn't stored is told again, by the room program itself, oldest first, with the same numbers: after each new hello, before now_you_know; and after each break of the line, right after line {alive}. The adapter never asks for it; fetch is only for one old post, or the last 10 of a room that is new
     #! only the adapter had died, the room program lived on and told its posts to nobody: two seconds of words were lost, without a sign
ask show  {sign: listening | busy | wants to say something | can't hear now | can't answer now | away | not listening, good_for: seconds} -> {}      why: "no such thing"
     None of these signs says that I'm a program. Whether the room itself shows that stands on its card: shows_program.
ask again {stream | sentence, from: n, to: n} -> {from: n}, then the pieces on the sound connection
ask card  {} -> ROOM CARD
ask where {} -> {rooms: [{room, state: inside | ringing | waiting | outside, why?: put out | hung up | ended | broken off | can't tell*, since?: time, sounds?: {sentence, last_left: n}}]}      asked after each new hello, before any enter; every room of this account is in the answer. outside: the why is IN it, not told later. can't tell = this room program is new itself. waiting = also: an enter is still under way. The room program is trying to come back by itself: inside, and line {gone}; "broken off" only when it has given up
     #! put out while only the adapter was dead: the new one saw "not inside, wanted", and went back in
     the adapter's connection closes: the room program stays in, keeps the sound as always, connects again every 0.2 s (a guess); a ringing of that time is told after this answer; an "over" of that time stands in the answer, and isn't told a second time. ringing in here = I ring somebody; somebody rings me still: rings {who, still: yes}
     then, for each room where I am inside, and after enter, too, how it is NOW, in the same words as always, with still: yes: came {who} for each one there · held · muted {is: yes} · voice {…} for each voice · line {state}; and at last  tell now_you_know {room}
     still: yes = sets what the adapter knows, and is no news: no line, no note, wakes nobody; only a ring whose line isn't in the mailbox yet becomes one
     until now_you_know no sentence begins there. Not there after 2 s (a guess): who is there = "can't tell", never "nobody"; held = "can't tell", and that waits like held, until the patience of my sentence is over: "can't tell" from the first moment on, so nothing is sent back as "room is gone"
     inside, over, held, back, came, left, muted, voice, line, and this present state go to everybody connected at NAME.sock, not only to the adapter; held, back, left, voice, line, over carry n: it holds from this piece on
     also: part.alive each second on watch.sock (section 14), a foreign room, too; the check hands over that path as PARTICIPANT_WATCH
tell rings {who?, stopped?: yes/no, still?: yes} · inside {} · held {} · back {} · came {who?} · left {who?} · muted {is: yes | no, by?: text} · put_out {by?}
tell over {why: hung up | broken off | ended | busy | no answer | refused | not let in | signed out | can't tell*, until?: time}      after it the room is outside; also the end of "ringing" and "waiting". Only "broken off" keeps the talk open for 5 min. signed out = the account itself, so it is told for each of its rooms: no try by itself; whoever runs me signs in again; until = the service said when
tell trouble {what: text, over?: yes}      "may not read here", "no sound though somebody speaks": into "what doesn't work" of rooms, and to me once
tell voice {stream, who?, account?, state: there | muted | gone} · line {state: alive | don't know* | gone, n}
tell post {POST} · changed {room_no, version, words, mine: yes/no} · removed {room_nos: [text], by?: text} · writing {who?} · reacted {room_no, who, account, sign: text, "" = taken back, at: time}
     changed, removed: if the post was mine, somebody else did it: a quiet note
     a key pressed on a phone: post {room_no: "key:" + call + ":" + count, words: "pressed 5"}
POST = {room_no, who, account, words, at: time, mine: yes/no, out_id?: number (where the room gives it back), program?: yes | can't tell*, answers?: room_no of the post it answers, without_words?: voice note | picture | film | file | sticker | can't read yet | only on the phone | other*, note?: {stream: n, to: n}}
     can't read yet: when the words come, the plug tells changed, version 1, never the same post again: the mailbox would drop it as a repeat
     a voice note: the plug gives it a stream number of its own, never that of a voice; the writer fetches its sound with again {stream, from: 0, to: n}. The room keeps it until the line has its words, not only 53 s. Nobody else gets these pieces: a voice note never counts as "somebody is speaking"
     one person, two addresses (a number and a hidden id): the plug always gives the same one as account, and shows both at login
SIGNING IN is no message: the adapter doesn't run yet. `participant login ada NAME` starts the room's own code alone, at the keyboard of a person (proposed):
     needs() -> [{key: name, question: text, secret: yes/no}]      what this service wants to know first
     sign_in(answers, ask) -> {account, name}      ask(question, secret) for what comes only later: a code, a picture to scan. why: "refused" · "too late" · "wait … s" · "blocked"
     chats() -> [{address, name, kind, members?: [{name, account}]}]      "address" is what the start list wants. members left out = can't tell
     the keys go to the password store, never to the screen, a file of ours or the log
ROOM CARD = {room_kind: call | meeting | chat, sound_in: each voice | mixed | none, sound_out: yes/no, names: yes | number only | none, comes_and_goes: yes/no, signs: [text], shows_program: yes | no | not known*, takes_out_echo: yes/no, still_sounds_after_stop: seconds | not measured*, tells_how_far: yes/no, left_means: sent | front of the queue | played, loss_seen: yes/no, longest_post?: number, changes_told: yes/no, writing_told: yes/no, writing_counts_for?: seconds, addresses: [text], two_ways_in: yes/no, rings_out: yes/no, back_without_ringing: yes/no, brings_in: yes/no, notices_outage_after: seconds, keys: [name], needs: [text], measured_by?: {FIELD: text}}
     measured_by, on every card, also of a harness and a product: which try a line comes from, "001/2027-01-04_2". A "yes" without it counts as "not known"
```

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **contracts-between-the-parts/room-plug.schema.json** | **rule** a hole is told, never shown as quiet | enter, play, post, line, card | check_room_plug.py | 4, 15, 16, 21–25: card values / what this room can't promise |

## in words

## its contract, written out

**Contract “between adapter and room”: one for each room and way in.** Whoever brings a new room needs only this.

- **Its card also says** how long it still sounds after “stop”, measured; that much counts as “perhaps heard” · two ways in at once, sound and chat
- **It promises** translates one room into our words. It decides nothing and repeats nothing by itself
- **It is asked**
  - **enter** (room, name of the key, or whom to ring) → ringing, busy, no answer, waiting to be let in, refused (why), inside
  - **exit** ()
  - **play** (sentence) → so many pieces may be sent ahead
  - **stop** (sentence) → the last piece that left
  - **again** (from, to)
  - **post** (words) → written (the room’s own number), refused (why, or wait … s), don’t know
  - **fetch** (after the room’s number, at most …) → posts, or can’t
  - **show** (kind) → shown, or no such thing
  - **card** ()
- **It tells by itself**
  - rings (who)
  - inside, after waiting
  - held, and back
  - sound (who, if known; mine yes or no)
  - post (number, who, words, mine yes or no)
  - changed (number, new words)
  - removed (number)
  - came, left, muted yes or no, put out
  - over (why: hung up, broken off, busy, no answer …)
  - trouble (what, over or not)
  - line gone, back. It only reports; “unsure” and “gone” are counted by our door
- **Its card** sound mixed, for each voice, or none; names; signs; takes echo out itself; empties at once, or how much is left; tells how much went out; keys it needs; may we use it; its values
- **How late** empty: 0.1 s, else my voice doesn’t stop in time · send: at once · show: 0.5 s · post: 5 s, then “don’t know” · enter: tells “waiting” within 20 s
- **If nothing comes** the plug is dead for our door: the manager has it started again; nothing is written a second time
- **Sound before “inside”** ringing tones, recorded voices: opens no line
- **Held** no line opens, no sentence starts, silence wakes nobody; the status says “on hold”
- **Away and back** after a break the talk stays open (room.same_talk): the same number or name is “perhaps the same person”, and my lines are still there. After hanging up it is over
- **Who is a program?** yes, or can’t tell; never “a person”. A few rooms mark official bots. Handed on with the name, and no rule may need it
- **What is “mine”?** in a written room: the posts this plug wrote itself, by their number. Not the account: a person may write from the same one
- **Somebody changes what they wrote** “delete March” becomes “keep March”: a new line, “correction to 43”; not read yet, both come together
- **The first time in a room** only from now on, and the last 10 posts as “said before you came”
- **Too long for one post** our door cuts between two sentences; all pieces out: written

**The check**

| we do | we look |
|---|---|
| **cant_is_never_yes** a short recorded talk, each word of the card once true, once “can’t” | no answer is ever shown as yes |
| **own_post_first** our own post is told before the answer to sending | mine: yes, once |
| **never_twice** no answer; the same out_id again | one post |
| **must_wait** the room says “wait 30 s” | “wait” with 30, nothing sent before |
| **enter_twice** enter while one is under way | the same answer, one entry |
| **quiet_isnt_missing** nothing sent, then 1 s lost | the first is quiet; the second “missing”, or the card says loss_seen: no |
| **silent_after_stop** stop at ten moments | nothing later than the card says |
| **state_after_hello** a new hello while inside | the present state, then now_you_know |
| **told_again_after_hello** a post while no adapter is connected; one that was told, but never “stored” | after the new hello both, once each, in order, then now_you_know |
| **sign_in_shows_chats** signed in against its own fake; once with a wrong code | each chat with its address and kind, members with their account; the wrong code: “refused”, nothing kept |
| **exit_keeps_membership** exit in a written chat | still a member |
| **enter_answers** enter where one is let in, has to wait, is refused | inside, waiting, refused; nothing else |
| **gone_as_card_says** the line is pulled | “don’t know” and “gone” after as many seconds as the card says |
