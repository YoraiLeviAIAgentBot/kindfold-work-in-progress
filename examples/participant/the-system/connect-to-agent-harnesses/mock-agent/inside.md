## inside: as code would do it

On paper; nothing was run. Checked against “between adapter and harness”.

```
class MockAgent(script, NAME):    # a HarnessPlug; one for each agent
  connects to door.sock, says hello as driver; its card = the one the script names

  open        -> {conversation: "mock"}; nothing starts by itself, unless the list has "if: {start}"
  wake        a thought runs -> no, "not free". Else taken; tell began {thought + 1, woken_by: nos};
              its text is the input
  give, end, to_background     first the card: this moment says "no" -> "can't"
  to_background   the step runs on by itself, tell done when it is over; this go is over (below)
  running     the steps that run, in the background too

  go: [steps], or one step alone:
      1 ask want for each of them, also for say and listen, as a real hook does
      2 run  -> it begins
        back -> it isn't done: tell got {nos, step}, tell done {step, "refused by the harness"}
      3 all have an answer, or were moved into the background: ask go_over, once
      4 what came with want, done and go_over is ONE input; only now is the list asked

  an input    the first "if" that fits (woken, has) begins its list; the rest of the old one is dropped
              none fits: the list goes on; steps that came back are ordered again, as new steps
              woken, and none fits: tell ended {finished}
  got         for a text that came with want: with the step. With done or go_over: without one.
              Never for wake and give: their answer says it already

  think: s    waits by the pretend clock; no words come in
  say, listen, join, leave     go the same way as from a real harness: the agent's own commands
  helper: []  asks no want; an own command in it is refused
  the list is over: tell ended {finished}

  want gets no answer in 0.9 s   once: as "back", with "I can't hear"; after that: run
  the adapter is there again     hello anew; the count of thoughts begins at 1. A thought runs:
              tell began {1, woken_by: can't tell} first, before anything else
  die         closes the connection and says nothing; its thought and all its steps are gone,
              those in the background too. "back: s": starts anew, hello, waits for open
```

Every message goes to Expect as well, with the time of the pretend clock. MockAgent judges nothing.

**Why step 4 is one input:** the three posts come with want, a fourth with go_over. Asked twice, the list would begin twice, and the second beginning would drop the first.

Its card for “test group chat in writing”, deaf_thinker.toml, stands written out in that folder.
