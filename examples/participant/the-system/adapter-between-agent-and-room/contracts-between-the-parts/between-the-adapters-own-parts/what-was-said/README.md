# what was said

## every field

### mailbox

```
ask open   {room, key: "run:voice:from", from: n, who?: text, sure?: yes/no}                      -> {no: line}
           the same key again -> the same number
ask quiet  {no, to: n, goes_on: yes/no}                                                           -> {}
ask words_missing {no, why: too slow | error | hearing died | can't tell*}                          -> {}      a later fill still counts, and makes it unread again
ask fill   {no, words: text, who?, sure: sure | heard badly | can't tell*}                        -> {}
ask note_sound {no}                 stays as a quiet note, no words                               -> {}
ask add    {kind: said | wrote | changed | removed | reacted | rings | came | left | couldn't hear | step ended | silence | my sentence | my sentence is out | stopping | room added or taken away | about me*, room?, room_no?: text, version?: number, who?, account?: text, words: text, answers?: {line?: no, sentence?: no}, without_words?: text, note?: {stream: n, to: n}, by?: text, sign?: text, from?: time, to?: time} -> {no, new: yes/no}
           answers: door_into_room.py turns the room's post number into mine before add: my own post -> its sentence (table parts, room_no), another's -> its line (table news, room_no). Neither: I'm told "answers a post I don't have", never nothing
           changed, removed, reacted: answers = the line or the sentence it is about, found the same way. Check two_thumbs: Dana and Lea put the same sign on one post -> two lines, and each says which sentence it stands on; Dana's told twice -> one
           a sign: room_no = "sign:" + post + ":" + account, version = at. So each person's sign is its own line, and a repeat is still a repeat
ask mark   {no, kind: text, sure?: text, measured?: text, by: text}                               -> {}       why: "too late"
ask unread {room?}                                                                                -> {nos: [line], open: [line], oldest?: time}
ask hand   {way: hook | wake | listen | result | gap | back, thought?: number}                           -> {head?: text, lines: [LINE], older?: [line, line], older_nos?: [line]}
           older = named: I know of them, they hold nothing up. No head: nothing new, so nothing is shown
ask got    {nos: [line], thought?}                                                                -> {}
ask read   {nos: [line]}                                                                          -> {}
ask not_taken {nos: [line]}         waking or giving was refused: unread again, no mark           -> {}
ask ended  {thought: number, how: finished | broken off | error*}                                 -> {}
ask lines  {nos: [line]} -> {lines: [LINE]}                       why: "words are gone, only the log has them"
ask what_happened {line | sentence | room + from: time + to: time} -> {steps: [{at, part, what, line?, sentence?, took?, by?}]}       answered by the log
ask last   {room, how_many: number}                                                               -> {lines: [LINE]}
ask where_was_i {part: hearing | writing down} -> {lines: [{no, room, stream, from: n, to?: n, words: yes | none yet | missing, tries: number}]}
           asked after hello by a new ear, a new writer; only lines whose sound the room still keeps. tries = how many writer programs have begun this line; a second go in the same program after an error doesn't count. A part that only warms up doesn't ask
ask writing {no} -> {}     a writer program begins this line: tries + 1
tell line_opened {no, room, note?: {stream: n, to: n}} · line_ready {no, room} · cannot_store {since: time}
LINE = {no, room, kind, who?, sure?, from: time, to?: time, words: text, sentence?: {no, how: back | perhaps | out, reason?, up_to_word?}, answers?: {line?: no, sentence?: no}, without_words?: text, by?: text, sign?: text, marks: {text: {…}}, state: open | new | perhaps already seen}
why: "no such line" · "no such room"
```

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **contracts-between-the-parts/mailbox.schema.json** | **rule** every line has a number and ends as words, sound or "missing" | open, fill, hand, got, read | all_calls_in_contracts, same_post_twice | – |
