# upkeep

What has to happen so that it still runs in a year: saving, updating, cleaning, taking it off again. On paper; nothing was run.

**said** = in another folder · **read** = in the maker's pages, 31 December 2026 · **proposed** · **hole**

## saving a copy

| what | save it? | why | mark |
|---|---|---|---|
| start-list.toml, package.lock, room-numbers.toml | yes | without the numbers the rooms get other owners | proposed |
| adapter/ | yes, but WITHOUT THE WORDS of lines and sentences: only their rows, with number, room, time and state. By the database's own way of copying into memory; the words are emptied there, and only then it is written to the disk | we promise that the words of a read line go after 10 minutes; seven daily copies would keep them 7 days longer | proposed; the way read: [SQLite](https://sqlite.org/backup.html) |
| home/ | yes, but it holds the login: a copy is as good as a key | the conversation and the notes of the agent. It holds what people said, see below | proposed |
| watch/run, the start number | yes | the rooms and the mailbox refuse an adapter with a smaller number than they know: without it the agent would be awake and deaf for good on a new computer | proposed; the refusing is said, test old_one_wakes |
| rooms/: read_mark | yes | without it nobody knows from where to fetch | proposed |
| rooms/: WhatsApp's opened posts | no | they are words; after putting back they are told as missing | proposed |
| rooms/: the signed-in session | no | a signed-in session on two computers can get the account signed out; signing in again is the way | proposed; “one owner for each session” is said |
| work/ | whoever owns the work decides | | proposed |
| keys | no | they lie in the password store, which has its own copy | proposed |
| images | no | they are fetched again by content, or built | proposed |

Proposed: `participant save ada`, once a day, seven copies, on this computer, in ~/participant/copies/ada/DAY, 0700. A timer of the computer does it; `participant new` sets it up. It copies only if ada ran since the last copy: else, after a week off, all seven would be the same day. They help against a mistake or a bad update, not when the computer itself is lost: then only what a person carried elsewhere is left. Where to: hole. The page says how old the last copy elsewhere is. **A copy counts only when it was once put back:** the check `save_and_put_back`.

**In this order, while it runs:** read_mark, adapter/, watch/run, home/. Each can only be newer than the one before. So a line comes twice at worst, and the mailbox keeps it once; the other way round it would count as fetched, or as read, and nobody would have it.

**Putting back, `participant put-back ada DAY`:**

What a person decided since then stays decided: start-list.toml, package.lock and room-numbers.toml of today stay, and the copy’s are used only where none lies. Else somebody who was taken off the list would be let in again. And the version stays today’s: a newer one opens what an older one wrote, the other way round nobody knows (experiment 29). The login files in home/ stay today’s, too, as in an exchange.

1. the agent is stopped; what lies there now is set aside by name, not overwritten
2. read_mark, adapter/ and home/ are put back, always all of one copy, never one alone. The start number becomes the larger of the two, the one in the copy and the one that lay there; the next start counts on from it
3. every sentence that was still open in the copy comes back as “perhaps said”, never as “not said”: it may have gone out after the copy was made
4. the rooms fetch: everything after the old read mark, and by its number each unread line that has no words now. What a room can't fetch (every call, WhatsApp) is told as one line: “saw nothing, from … to …”
5. the agent is told once: “You were put back to Monday, 03:00. Lines 41 to 43 are without words, 41 was fetched again. What you did after that you don't remember; others may.”

**On another computer** (the first one is lost, or never starts again; two with the same accounts throw each other out). Proposed:

| | the person types | why in this order |
|---|---|---|
| 1 | everything in “before the first start” up to `participant check` | |
| 2 | the copy into ~/participant/copies/ada/DAY | a person carried it elsewhere |
| 3 | `participant put-back ada DAY` | /srv/ada is empty, so the three files come from the copy; it does what `new` would do, and says which package is missing |
| 4 | `participant get claude-code 4` | the number from 3 |
| 5 | `participant login ada ada-telegram`, for each account | sessions and keys are in no copy; after 3, or the account would get another number |
| 6 | `participant login ada`, only if the page says “signed out” | the copy holds the login; whether it still counts: needs to be tested |
| 7 | `participant start ada` | it hears the next line, because its start number is larger |

## what people said, and how long it really lies here

| where | how long |
|---|---|
| mailbox | read: 10 minutes |
| daily copies of the mailbox | no words |
| the conversation of the agent, in home/ | as long as the agent has this conversation: every line it read stands in it |
| copies of home/, daily and before each exchange | 7 days longer |

So “the words go after 10 minutes” is true of the mailbox, not of the agent's memory. Whoever installs it reads this before the start, and the person beside the agent can be told the same. The words can't be taken out of the conversation: it is the maker's own file, and it is what the agent remembers.

## something forgets by itself

**Claude Code deletes conversations nobody has gone on with for 30 days, at the next start, without a message.** An agent that slept for five weeks would wake up without its memory of the talk. Proposed: cleanupPeriodDays = 3650 in our settings of the highest rank; its page itself names this number for keeping long. Then home/ grows; how fast: hole.
Read: [cleanupPeriodDays](https://code.claude.com/docs/en/settings-reference#cleanupperioddays). 
**The other five**, read on 31 December 2026, not tried:

| harness | deletes by itself? |
|---|---|
| Gemini CLI | yes, after 30 days, with all that belongs to it: [its page](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/session-management.md). Proposed: maxAge = “3650d” |
| Grok Build | its [page on sessions](https://docs.x.ai/build/features/sessions) says it saves every one, and names no time |
| Codex | nothing found in the list of its settings |
| OpenCode, Antigravity | hole |

So the test slept_five_weeks runs with each harness, not only with Claude Code.

**One trap more:** Gemini CLI and Grok Build look for the last conversation by the folder they are started in. So the work folder has the same name inside for ever, /work; after a new name the agent would wake up without its talk.

## updating

| what | how | who | mark |
|---|---|---|---|
| harness, adapter | a new package, then start stop and update | a person says when | said |
| the small Linux in the images | security repairs come only with a new package. Proposed: once a month, and at once when a hole concerns a part that reads foreign words or sound | whoever brings out | proposed |
| Linux and Podman on the computer | its own updates; a restart of the computer is told in the room like any outage | whoever runs it | proposed |
| programs beside it | programs beside it | a person | proposed |
| Starter and the page | release, “the way back for Starter” | a person | proposed |
| logins, keys, certificates | the page names what runs out within 14 days, where it can know | a person renews | proposed |

## cleaning

- old packages: the one that runs and the one before stay, others go by name after 7 days · proposed; 7 days as for the copy of home/
- the log: by its own time, log.keeps · said
- disk nearly full: the page says it below 2 GB; the number is a guess · proposed. When it is full: the mailbox says so, test disk_full · said

## taking it off again

Proposed, `participant remove ada`: shows everything by name first, and asks at the keyboard.
1. stop, as always: out of every room, goodbye said
2. a last copy, if wanted
3. sign out: each room account and the harness, so no session stays valid. By a person at the maker where our program can't
4. containers, nets and units with the label ada, its service and its daily copy; its keys in the password store; its link to a version of `participant`; then the folders, each by name. work/ stays unless it is named, and so does the empty /srv/ada, which an administrator made
5. the copies in ~/participant/copies/ada: asked separately, because they hold what people said, and the login. “No”: it says where they lie, and that nothing deletes them any more
6. images that no other agent uses; the programs beside it only if no agent is left
7. what an administrator set up (numbers, linger, /srv/ada) stays; it is listed, with the command that takes it back. Was it the last agent: also the command that takes away `participant` itself

Never in bulk, and nothing without its name shown before.

## Tests: what we do -> what has to come out

```
  save_and_put_back     a copy; then Dana writes a line, and a sentence that waited goes out; then put back -> her line comes; the sentence is “perhaps said” and isn't said again by itself
  save_while_it_runs    20 copies while lines come and are read -> each can be opened; put back, no line is missing without being told
  put_back_elsewhere    the copy put back on a computer that has nothing -> the number is larger than the mailbox knows, and the agent hears the next line
  copy_has_no_words     a word nobody else uses is said, then a copy is made -> the word is in no file of adapter/ in the copy
  put_back_keeps_no     Noa was taken off the start list, then a copy from before is put back -> her line is not heard; the version is today’s
  put_back_one_alone    only home/ asked for -> refused, and it says why
  slept_five_weeks      a conversation made to look 35 days old, then a start -> the agent still knows the talk
  remove_leaves_nothing remove ada, copies too -> no container, net, unit, timer, key or copy, and no folder but work/ and what an administrator made; each was shown by name first
  remove_leaves_bob     remove ada while bob talks -> bob's next line has its words
```
