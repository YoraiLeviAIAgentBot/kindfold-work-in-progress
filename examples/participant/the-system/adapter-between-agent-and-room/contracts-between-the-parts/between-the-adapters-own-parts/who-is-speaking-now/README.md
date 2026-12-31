# who is speaking now

## every field

### hearing

```
tell state    {room, is: speaks | quiet | don't know* | gone}                        each second
tell perhaps  {room, stream, n, at_most: seconds} · nothing {room, stream, n, why: text} · break_in {room, stream, n, how: alone | together}   straight to the voice; stream, because "nothing" takes away only this one sound
tell line_open {no, room, stream, from: n, begins: before me | together | after me | can't tell*}
tell line_cut {no, goes_on_as: line, at: n} · line_over {no, to: n} · line_dropped {no}   ends without wanting words
     line_…: over hearing-R.sock, to writing down, the listeners and the echo remover: their marks need the number of the line
ask two_voices {no, from: n} -> {no: line}                                           asked by writing down
ask words_so_far {no} -> {words?: text}                                              0.1 s; none yet = left out. Asked by hearing
tell delay    {room, stream, is: number of seconds | no echo | not known*}   to the echo remover, and back from it; not known = never measured, or doesn't fit any more
```

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **contracts-between-the-parts/hearing.schema.json** | **rule** "don't know" is a word of its own, never "quiet" | state, perhaps, nothing, break_in | all_calls_in_contracts, silent_phone | – |
