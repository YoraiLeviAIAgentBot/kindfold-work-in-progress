# waiting line for big speech models

## the words between a plug and the gate

```
Over /run/services/NAME.sock, opened by the gate, rights 0666: only the adapter containers get to see the folder. Two connections from each program. The seconds are guesses.
hello as everywhere, plus {service: NAME, stands_for: writer | voice} -> plus {pass: text, state}
tell state {state: starting | here | hangs}      at each change, and each second. Silent for 3 s, or the connection closes = gone
ask take   {no: number, call: write | make, data: the fields of that ask in adapter-between-agent-and-room/contracts-between-the-parts/between-adapter-and-speech-products, up_to?: n} -> {waiting: yes}      0.1 s      why: "starting" · "hangs" · "wrong form": NOT taken; the caller keeps it, and sends it when state = here
     no = write: the number of the LINE, as in the writer's contract; make: the number of the SENTENCE. It counts only in this connection: the gate gives the model a number of its own for each (connection, no), until done with over: yes, drop or a break, and puts the caller's back into the answer
     #! ada's line 43 and bob's line 43 went to one model under one number: his words stood in her line
     write: begins only when the sound up to piece n is here. The gate keeps the sound of a line, only in memory, until done with over: yes, drop, or its connection breaks
     the same no again, write: it still waits: up_to grows, and over may turn from no to yes · it has begun, or is done: the next part of the same line, waits for its turn
     the same no again, make: the next stretch of the sentence; it may wait while the one before is made
     each no waits at most once; the connections take turns; within one, a line with over: yes goes before an open one
tell begun {no}
tell done  {no, up_to?: n, up_to_word?: number, data: the answer of that ask | why: its why, or "service failed", pieces?: how many pieces of sound came}      up_to for write, up_to_word for make. Once for each part that has begun, in their order, unless dropped
ask drop   {no} -> {}      0.1 s, never waits in the queue; the model forgets the whole line or sentence, also between two parts; nothing comes under this no any more
     the same no may come again at once, while the old call still runs in the model: every take after a drop gets a new own number, and a late answer is thrown away by that, never by the caller's
hangs: a call runs too long since "begun". It comes back, or the model's connection was broken and stands again: state = here at once, but only ONE call goes in until its done has come
     #! nobody could ask while it hung, and "here" waited for somebody who asks: with an empty queue it hung for ever
the model was started anew, so it knows no line any more: the gate gives it the open lines again, each from its first piece, as one part; that answer counts for the whole line. The callers do nothing
the call that was running when the model hung or went away: given once more, after all the others; the second time done {why: "service failed"}: the line is over for the gate, it forgets the sound, the caller doesn't send it again: "words missing". The other open lines are handed over without being counted
     #! one line whose sound kills the model was given again for ever, and everybody was deaf
     a make of which sound has come already is not given again: done {why: "service failed", pieces}; the voice asks from the next word on, or gives back "up to word k"
     "service failed" for a make: the gate throws away the waiting stretch of this sentence, too, no done for it; the voice asks for everything from the next word on
     #! the next stretch already waited: words 13 to 24 would have sounded before the rest of 1 to 12
the sound: the second connection to the same socket, first line {pass}. Then pieces with the 40-byte head; "stream" = no. To a writer: the cleaned pieces, 16,000. From a voice: 48,000, pieces of 20 ms, turned by the gate
a caller's connection breaks, or the gate dies: the gate throws away all its calls. The caller comes back, says hello, then
     write: each line without its last done, from its FIRST piece; it keeps the sound that long
     make: from the next word on, never what has sounded already, the same no
another version: hello says "other version"; that way doesn't work, I'm told with the NAME
```

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **service-gate.schema.json** | **rule** two agents share one model, their lines never mix | take, begun, done, drop | same_line_two_agents, gate_dies, service_hangs  | 19: slow start / one stands ready |
