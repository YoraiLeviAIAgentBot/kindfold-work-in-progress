# form of every message

## every field

### message

```
{"$schema":"https://json-schema.org/draft/2020-12/schema","$id":"participant/message/1","type":"object",
 "required":["v"],"properties":{
  "v":{"const":1},
  "id":{"type":"string","maxLength":40},"re":{"type":"string","maxLength":40},
  "to":{"type":"string"},"call":{"type":"string"},"tell":{"type":"string"},
  "run":{"type":"integer","minimum":1},"at":{"type":"string","format":"date-time"},
  "ok":{"type":"boolean"},"why":{"type":"string"},"again":{"type":"boolean"},"data":{"type":"object"}},
 "oneOf":[{"required":["id","call"]},{"required":["re","ok"]},{"required":["tell"]}],
 "additionalProperties":true}
The room, where there is one, always stands in data.
One line, at most 1,000,000 bytes, UTF-8. ok = no: "why" must be there; "again": would asking once more help?
why, for every contract: "unknown call" · "wrong form" · "other version" · "older run" · "too late" · "cannot store" · "not ready". Each contract adds its own.
First message on every connection:  ask hello {part: text, as: adapter | driver | hook | commands | room | sound | runner | health check, version: text, contracts: {name: number}, run?: number, prog?: number, room?: text (sound part), rooms?: [text] (room program)} -> {run: number}   why: "other version", "older run"
run: only the ADAPTER gives it, to a room, to the voice, to the mailbox's file. It keeps out an old adapter that wakes up, nothing else. Harness plug, hook, sound parts and room programs leave it out and learn the newest from the answer, at each new hello: they live on when only the adapter dies.
Which fields belong to which call: each file has "$defs" named {"open.ask", "open.answer", "line_ready.tell"}. "open" exists several times: the connection knows its contracts from hello, and "to" is one of door, mailbox, sentence, hearing, harness, room, sound, runner, voice, writer, echo, listener, manager, health check.
A word with * can't be a fixed list in the schema: "x-words": […], "x-unknown": "can't tell". The check sends the word "zebra" once and expects the word with *.
The same id twice: the first answer again; the last 100 of this connection are remembered. After a new connection out_id, the key and room_no do that work.
What a closing connection means: driver = "gone", and only its numbers of thoughts count; two drivers at once: the newer one counts, the older is closed · hook: nothing, it is a new program at each step · commands: a waiting listen() ends · room, sound: that part is gone.
hello and the first question may go together, without waiting; a wrong version refuses both.
```

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **contracts-between-the-parts/message.schema.json** Message | **rule** a wrong version is refused; the same question twice does nothing twice | hello, every envelope | wrong_version; check: same id twice, v 9 | – |
