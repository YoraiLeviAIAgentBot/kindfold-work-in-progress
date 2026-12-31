## inside: as code would do it

```
run = next start number, from /watch/run      # 118
start_list comes from Starter, over runner.sock; kept in memory, and
given to every new adapter before anything else. None: no room, no
harness    # only the adapter was started anew, and knew nobody
tell the rooms and voices that live on "118 runs now"; start the
adapter, and by itself nothing else: which writer I chose, only the
adapter knows. The whole order: box "the order at the start".
    # voice, ear and writer had been started under 117: the room refused
    # the next piece in mid-word, and the new mailbox refused my own ear.
    # the adapter's first sign: 30 s, not 3:
    # it was ended again and again while it was still starting
3 starts in 5 min: give up, and say so on the page

my program runs in the other container: seen only through its plug
    connection closed, or the plug says "gone" → sign "away", lines are
    collected. Starter, outside, starts it again: harness_again, 3 times
    in 5 min; then the page says so. Not after "stopping": that was asked
leave_now came: from here on nothing is started any more; box "the rooms I
    want to be in". The adapter is dead or silent then: tell the rooms
    leave_all, 5 s, then stop them
    # what was being stopped fell silent, and was started again: 119
    my memory is being tidied: that is neither "no sign" nor "won't end"
    it runs, but a thought won't end: asked twice, 3 s apart → sign
    "can't answer now", or in a room without signs the one sentence
    made beforehand, once; after 60 s the page says so. Nobody kills it by
    themselves; if it ends after all: free again

every second:
    for part in parts:
        silent = steady() - part.last_alive
        limit = 3 s; until its FIRST alive plugins.start_within (10 s),
            the adapter 30 s; alive comes from a thread of its own, also
            while a model loads
            # a writer that loads for 4 s was ended three times: given up
        if silent > limit:
            the adapter itself → end it, run += 1, start it
            another part       → end it, then tell the plug-in manager.
                It decides: again, the old one, or given up. Starting is
                done here, on its word: start {part, version}; only this program may become another user
            a room in a container of its own → tell whoever runs me,
                part_died {part, prog, why}; Starter ENDS that container first, if
                it still runs, then starts it, 3 times in 5 min
                # it hung and woke up beside the new one: twice in the call
        if work waits and the oldest waits > 2 × its limit: "slow"
        alive(…, stuck: yes) → the manager, as if it were silent

at each hello of an adapter it is told first which parts run, and which
have ended while no adapter was there: tell running {…}
    # the ear died together with the adapter: nobody was told, and it
    # stayed away for good
at each new hello the room is asked: where are you still, and what still
sounds? Only then does anybody go in anywhere
    # only the adapter died, the call still stood, and I was told it
    # had broken off
    # else the new one spoke while the old sentence still ran
whoever runs me asks at runner.sock:  "status" is answered right here
    (the adapter is dead: the last known); all else goes on unchanged to
    the adapter, "to": "runner"
every order of the ADAPTER to a room or the voice, and every change in
the mailbox's file, carries its run:
    room.write(run=117, …) → refused, a newer one runs: 118
    # the old one looked at its number itself, hung, woke up, and
    # spoke after all. So whoever RECEIVES has to look, not it
my harness and its hook carry no run: they learn it from the answer
    # only the adapter was started anew: 119. My harness went on with
    # 118 and would have been refused: awake, and deaf for good
```

## its values: set, calculated, measured

| SET | starts with | may be | counts from | who may |
|---|---|---|---|---|
| **sign of life** | 1 s | 0.5 to 5 s | at once | whoever runs me |

| CALCULATED, nobody sets it | from | why | today |
|---|---|---|---|
| **check.silent** | = 3 × sign of life | one or two lost signs mean nothing | **3 s** |
| **check.slow, for each part** | = 2 × the limit in its contract | late once is no illness | **each its own** |
