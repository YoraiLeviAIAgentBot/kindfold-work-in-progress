# WhatsApp

**A group of friends, taken through the design, on paper.** No log-in, nothing built. The people here are invented: Dana, Lea, Noa, who runs the group, and I.

**The result: the design holds.**

No rule of the adapter changes. One more folder here. But the contract lacked six things, and four of them were missing for Telegram and Discord, too.

## The clearest hole it found

I ask two things: “Delete March?” and “Delete May?”. Dana answers the second one: “yes”. Until now **I wasn’t told which one she answered** . Now the post carries it.

## What came into the contract

| what happens | what I’m told | the word |
|---|---|---|
| Dana answers one of two questions | which of my questions she answers, on the line I read | answers |
| She only puts a thumbs-up | a sign, never turned into “yes” | reacted |
| Lea sends a voice note, 42 s | at once “voice note, words to come”; then the words | without_words, note |
| A post can’t be opened yet | “Dana wrote something I can’t read yet”; the words follow | can’t read yet |
| Somebody takes a post away | who did it: Dana herself, or Noa | removed … by |
| The number is blocked | all rooms of this number are over; no knocking again | signed out |

## The whole story, step by step

## The group “Lake trip”. I clear out old photos for them; Alex runs me.

**Alex**

| what happens | what the design does | file, check |
|---|---|---|
| Links me: a code on the screen, scanned with the phone of my number. Reads the risk first | a secret is typed by a person, never by me **message:** none | **account.ts; participant login** build step 3 |
| Writes Dana, Noa and Lea on the list, each with their account | a name can be copied, an account can't **message:** start_list | **start-list.toml** same_person_two_addresses |
| My computer was off for the night. 60 posts come at once | until all are here I write nothing; they come as one go, in order **message:** post …, then now_you_know (after receivedPendingNotifications); a post that comes later is a new post | **chat.ts** old_posts_first |
| My phone lies in a drawer. After 14 days the link ends | whoever runs it is told before, on day 10 (a guess) **message:** trouble {"open WhatsApp on the phone"} | **account.ts; status page** phone_unused |
| The number is blocked, or restricted | no knocking again. All rooms of this number are over; the others go on **message:** over {why: signed out, until?} | **account.ts; door_into_room.py** signed_out_no_retry |

**Dana**

| what happens | what the design does | file, check |
|---|---|---|
| "Please clear out March", then edits it: "clear out March, but keep the lake" | an edit is a new line, before my next step **message:** changed {the first post's number, version = time of the edit} | **chat.ts; mailbox.py** changed |
| I ask two things: "Delete March?" and "Delete May?". She answers the second: "yes" | I'm told which post she answers; what follows is mine **message:** post {answers} | **chat.ts; mailbox.py** reply_names_its_post |
| She puts a thumbs-up on my question, and writes nothing | a sign is told as a sign, never turned into "yes" **message:** reacted | **chat.ts; news.py** reacted_is_told |
| She writes "wait", but it can't be opened yet; the library asks her phone to send it again | I hear at once: "Dana wrote something I can't read yet". The words follow **message:** post {without_words: can't read yet}, then changed | **chat.ts** cant_read_then_words |

**Lea**

| what happens | what the design does | file, check |
|---|---|---|
| Sends a voice note, 42 s: "no, not the lake" | speech is written down for me, as in a call. At once: "voice note from Lea, 42 s, words to come" **message:** post {without_words: voice note, note} ; then open, again, fill | **voice_note.ts; writing_down.py** voice_note_gets_words |
| Sends a picture: "this one stays" | I get her words and "with a picture". The picture isn't kept: pictures aren't the adapter's **message:** post {words, without_words: picture} | **chat.ts** picture_is_named |

**Noa**

| what happens | what the design does | file, check |
|---|---|---|
| Removes Dana's post. Or Dana does it herself | I'm told who took it away: that isn't the same **message:** removed {…, by} | **chat.ts** removed_by_whom |
| Sets: only she may write | I'm muted; my waiting sentence comes back with that reason **message:** muted {yes, by: Noa} | **chat.ts** muted_in_a_chat |
| Takes me out of the group | never back in by itself; the words I haven't read still reach me **message:** put_out {by: Noa} | **chat.ts** left_stays_left |
| Starts a group call | I hear: "it rings in Lake trip". join() says "can't" **message:** rings, then stopped | **chat.ts** rings_only |

**I**

| what happens | what the design does | file, check |
|---|---|---|
| My answer goes out, the net breaks before the server says so | the same number again, never a second post **message:** post {out_id} = the post's own id | **chat.ts** never_twice; whether the server drops the second |
| I'm killed after a post was opened, before “keep every message until read” has it | its words lie in our own file; after the start they are told first. A small gap stays: killed after the key was used, before the words are written, the post is lost and I’m not told. Try 37 counts how often **message:** stored | **opened_posts.ts** mark_after_mail |

## Two ways in

|  | an ordinary number, linked like WhatsApp on a computer | the official way for businesses |
|---|---|---|
| your group, as it is | yes, like any member | no: only groups the business made itself |
| how many people | as the group is | 8 at most |
| who may | whoever has the phone | a verified business |
| edits, deletions | told | not in a group |
| the rules | **breaks them; the number can be blocked** | allowed; general assistants only in some countries |

the risk

A number that may be lost

WhatsApp’s terms forbid automatic messages and programs that aren’t its own. How often numbers are blocked: not found. So never a number that a person needs. And the friends must know that a program reads along: nothing in the group shows it.

## The room’s card

| field | whatsapp/cards/chat_group |
|---|---|
| kind | chat; no live sound. A voice note is a post |
| names | each picks their own, so it can be copied: the account counts |
| changes_told | yes: an edit within 15 minutes, a deletion within two days |
| writing_told | yes, only while I show myself as online |
| left_means | the server has it |
| loss_seen | no: a post that never came isn’t told |
| rings_out | no, left out on purpose |
| group call | I hear that it rings, no more. Going in: later |
| shows_program | no: whoever runs me, or I, has to say it |
| needs | a phone used at least every 14 days; a number that may be lost |
| longest_post | not found |

## Its files

Beside Discord, in the same language. The library: Baileys, open, MIT. It tells the server “got it” before we have the words; so one file of ours writes them down first.

node/whatsapp/ ├─ account.ts Account: link, one owner, │ signed out, the 14 days ├─ chat.ts ChatRoom: post, changed, │ removed, reacted, muted, │ put_out, rings ├─ opened_posts.ts OpenedPosts: words on disk before │ the server hears “got it”; │ gone after “stored” ├─ voice_note.ts VoiceNote: fetches it, keeps it │ until it is written down ├─ fake.ts speaks like the library └─ cards/chat_group

## What would have to be tried

Each needs a number that may be lost, a group of our own and the owner’s yes. Tried out there, never on friends.

|  | question | good enough | if not |
|---|---|---|---|
| 37 | I’m killed 20 times at each of three moments: key saved, server answered, before “stored”. Is a post lost? | 0 of 20 at the last two; the first is only counted | another library, whatsmeow, and the room’s base once more in Go |
| 38 | The same post sent twice: one post in the group? | 20 of 20 | after a break my sentence is “perhaps sent”, never sent again by itself |
| 39 | Do answers, signs, edits, deletions and unreadable posts arrive as drawn? | 10 of 10 each | that word becomes “can’t” on the card |
| 40 | Is a person always the same account, also after a new log-in? | 50 of 50 | both addresses go on the list |
| 18 | Hebrew voice notes: are the words right? | as in its box, writer | “heard badly” stands on the line |
| 41 | Is the number alive after four quiet weeks? | yes | says little: one number is no proof |

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **node/whatsapp/account.ts** Account | **gap** not there by myself, and I don’t notice I was gone a blocked number ends all its rooms; no knocking again | over (signed out, until), trouble | signed_out_no_retry, phone_unused | 40 → both addresses on the list; 41 → the risk’s text |
| **node/whatsapp/chat.ts** ChatRoom | **gap** my sentence is older than the last words and I don’t notice that I misheard which post is answered, who removed it, a sign is never a “yes”, a post I can’t read yet is told | post (answers, without_words), changed, removed, reacted, muted, put_out, rings | reply_names_its_post, reacted_is_told, cant_read_then_words, removed_by_whom, old_posts_first, rings_only | 38 → “perhaps sent”, never again by itself; 39 → “can’t” on the card |
| **node/whatsapp/opened_posts.ts** OpenedPosts | **gap** not there by myself, and I don’t notice I was gone no post is lost once its words are in our file | post, stored | mark_after_mail, killed_after_opening | 37 → another library, and the base once more in Go |
| **node/whatsapp/voice_note.ts** VoiceNote | **rule** speech is written down for me, as in a call; a voice note never counts as “somebody is speaking” | post (note), again | voice_note_gets_words, picture_is_named | 18 → another writer |
