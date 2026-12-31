# tests of the contracts

## every field

### checks/ and recorded/

```
PLUG = a folder with card.toml. Its line start = [command, …] (a sound plug: class = "module:Class"). The check opens a socket in a new, empty folder and hands its path over in PARTICIPANT_SOCKET; the plug connects and says hello within 10 s. The real programs use the same variable.
How late is too late: stands beside each ask in its file ("x-limit", seconds), read by the check and by the adapter alike: want, go_over, done 0.9 · wake, give, end, to_background, running 1 · harness open 30 · room enter 20 (until "waiting" or "ringing") · stop 0.1 · show 0.5 · post, fetch 5 · the rest 1. Those that stand nowhere else in the map are guesses.
Who makes a real harness order a step of 30 s? A pretend model (harness plugs, mock/model.py): a small service that answers the harness from a script, "order this step", "think 20 s". The same every time, no login. All four let the address of their model be changed (their manuals, 31 December); whether they then start without a login: try 33. The question "is a refused step really not done?" also once with the real model: login, and your yes.
What a check says: one line for each rule: NAME ok | wrong: expected …, got … | not measured. End 0 = all right, 1 = something wrong, 2 = couldn't run. "Not measured" only where the card says "not known". NAME = the name in front of the row; it never changes, because plugs/wrong/NAME is called alike; plugs/wrong/NAME breaks exactly this rule, and only this line may go red. The card names a service: the check starts the gate with this product, too, and tests the whole chain.
A rule tested in the adapter against pretend parts says nothing about the real file. So each real file has a check of its own, named here.
A check for each contract that something foreign plugs into: harness plug, room plug, the five of sound. Mailbox, sentence, hearing, voice-orders, sound-parts, part, settings and runner join only our own programs: they have no check here. Each contract folder names its tests, and where they stand.
check_FILE.py PLUG: starts the plug beside a pretend neighbour (a sound plug: loads the class its card names), sends every "ask" once right, once with an unknown field, once with v 9, once twice with the same id, once and then silence -> right answer · the right answer all the same (handed on only in LINE, POST, SETTING) · refused · the same answer · limit kept. Plus the "we do, we look" rows from the map. A plug counts as fitting only if all are green AND its card says nothing that a check found untrue.
In every check:
     NAME            we do                          we look
     right_answer    every ask, once right          the right answer
     unknown_field   once with an unknown field     the right answer all the same
     other_version   once with v 9                  refused
     same_id_twice   the same id twice              the same answer, done once
     within_limit    ask, then silence              an answer within x-limit
     unknown_word    the word "zebra"               taken as the word with *
Room plug: which rows run is decided by the card: no sound: not the ones about sound; no chat: not the ones about posts. A row left out is written as "not on the card", never as "ok".
recorded/ keeps messages as they came, one file for each talk: mhm_or_wait.jsonl, keep_march.jsonl. One line = {"s": 1.25, "from": "room", "to": "adapter", "contract": "room-plug", "msg": { … }}. Read without an error = each msg fits its schema, each "re" has its "id".
examples/right/ and examples/wrong/: one file each, named by the rule; also piece_16000.bin, piece_48000.bin, nothing.bin. Each language (Python, Go, TypeScript) has its own small reader; these examples are their common test. The readers look only at the envelope and the version, with what the language itself brings. Whether each field fits its schema is looked at in the checks alone: that needs a library, and the sound parts have none. A new version of a contract has to read all of them.
VERSIONS.md, one row for each change: day · contract · old -> new · what means something else now · which parts still speak the old one.
```

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **checks/contract_check.py** ContractCheck | **rule** one red line for one mistake, never two | every ask | plugs/wrong/NAME turns another line red | 33 → this check needs a login |
| **checks/check_harness_plug.py, check_room_plug.py, check_echo …** ContractCheck | **rule** a card may not say what a check disproves | every ask, five ways | plugs/wrong/NAME: only this line may go red | 33: no pretend model for this harness / its check needs a login |
| **checks/plugs/right, wrong** | **rule** the checks themselves are checked | – | the wrong plug passes | – |
| **checks/script.py** Script | **rule** a wrong word in a script is refused, never passed over | – | unknown_word_refused, case_changes_one_thing, "same script twice" | – |
| **checks/expect.py** Expect | **rule** what never came is wrong, never "not measured" | reads messages of all contracts, sends none | never_came_is_wrong, unseen_is_listed | 1, 12, 16, 30 → other numbers in the scripts, not in this file |
| **checks/door.py** MockAdapter | **rule** asks a plug what the real adapter would ask | want, done, say, start_list, status, stopping | build step 3 | – |
| **checks/unfriendly.py** Unfriendly | **rule** answers late, twice, never, "wait 30 s" | none: a service below a plug | must_wait, never_twice | 25 → answers as the real service does |
| **checks/clock.py** | **rule** an hour passes in a second | – | "same script twice" | – |
| **checks/script.schema.json** | **rule** an unknown word is refused, with its line | – | build step 1 | – |
| **checks/scripts/cards/** | **rule** the cards the scripts name | card | the card schema | every try that changes a card |
| **checks/scripts/keep_march.yaml** | **gap** deaf from ordering a step to my next thought: words come before my next step | stored, handed, read, out | itself, with five cases | 1 → "before next_step" becomes "with its result", for that harness |
| **checks/scripts/mhm_or_wait.yaml** | **gap** deaf while I speak: “mhm” pauses, “wait” stops | began, held, stopped, goes_on | itself, with its cases | 3 → listener: none becomes the normal case |
| **checks/scripts/written_talk.yaml** | **rule** every post reaches every agent, in time and once | handed, read, told, out | itself, with its cases; same_post_twice | 1, 6 → "before began copy", "while the copy runs" only for harnesses that can. 25 → what a room does with the same post twice |
| **checks/scripts/long_talk.yaml** | **rule** every word reaches every agent it was for, or the agent is told that something is missing | handed, told, stopped, out | itself, with its cases | 1, 6 → "before began copy", "while the copy runs" only for harnesses that can |
| **checks/scripts/in_one_go.yaml** | **gap** my sentence is older than the last words: it never goes out blind | back, out, handed | itself; same_go_two* | 12 → "at most once too often" stands in expect |
| **checks/scripts/net_gone_12s.yaml** | **gap** no feeling for silence and time a dead line is never told as quiet | gone, back | itself | 16: other numbers in expect |
| **checks/scripts/two_begin.yaml** | **gap** deaf while I speak I begin and don't hear the other one | collided | itself | 30: other numbers in expect |
| **checks/scripts/crash_and_out.yaml** | **gap** not there by myself, and I don’t notice I was gone what I missed reaches me, also when the room is over | died | itself | – |
