# orders to the voice

## every field

### voice-orders: from my sentence to my voice

```
ask prepare {sentence, room, words: text, language?: text, voice?: text, speed?: number, run} -> {of: number of words}      why: "older run" · "language not known" · "no hearing there"
tell ready  {sentence}                       the first 2 s of sound are made; until then the sentence waits
tell not_ready {sentence, why: language not known | no sound came}      it was taken, then the maker failed: back to me at once, with this reason
     a new hello of the voice that RUNS: every sentence that still waits is prepared once more; one that only warms up isn't asked anything yet
ask start   {sentence, from_word: number, cut_in: yes/no, may_be_interrupted: yes/no, run} -> {began: time}      0.1 s      why: "older run" · "not ready" · "no hearing there" · "muted" · "not inside" · "another one sounds"
     "not ready": waiting again, prepared once more · "another one sounds": waiting until that one's ended · neither goes back to me
ask stop    {sentence, run} -> {}             0.1 s; how far it got comes with ended
ask forget  {sentence, run} -> {}             was prepared, isn't wanted any more
tell ended  {sentence, how: whole | broken in | together | they talk on | on hold | muted | stopped | no more sound | no hearing | can't tell*, up_to_word: number, of: number, about: yes/no, spoken_over_from?: word}      exactly once for each start
ask where   {} -> {sentences: [{sentence, state: sounds | ended, and then all fields of ended}]}      asked by a new adapter after hello; the last 10
Pausing, going on, quieter are no orders: the voice does them by itself, on hearing's perhaps and nothing.
```

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **contracts-between-the-parts/voice-orders.schema.json** | **rule** every start ends exactly once, with the last word | start, stop, ended | voice_killed, odd_end | – |
