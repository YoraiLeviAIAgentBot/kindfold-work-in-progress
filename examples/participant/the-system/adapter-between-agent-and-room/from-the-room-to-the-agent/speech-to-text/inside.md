## inside: as code would do it

```
over(43):  writer.write(43, clean pieces of line 43, over: yes)
           # how the product wants it (a wav, a POST) is the plug's
text                 → mailbox.fill(43, text, who, doubt)
empty                → mailbox.note_sound(43)
44 goes on after a cut: half a second is in both. Wait for 43 (or its
    "missing"). Out of 44 goes only what fits into that half second: with
    times from the writer the words that lie in it, else one word at
    most. And 44 says so: "cut here; 'five' stood in both, taken out once"
        # "… five five | five five two": two real digits were gone, and
        # the line looked whole
5 s                  → mailbox.words_missing(43, "too slow")
an error, the program lives → words_missing(43, "error") after 5 s, as
    above; at once writer.drop(43), then all pieces of 43 once
    more (the room keeps 53 s) → fill(43). A second
    error: it stays missing
    # a writer that still held the first pieces wrote them twice
    why = "service failed" (a gate has tried twice): words_missing(43,
    "error") at once, no drop, no second try; mailbox.writing(43) once
    more, so tries = 2, and no later program takes it up again
        # a line that kills the model would have ended it four times
the writer dies, or is stuck: this whole program ends with it. The new
    one asks mailbox.where_was_i(writing down): the lines without words
    and tries < 2, ONE AT A TIME, fewest tries first, then by number: all
    its pieces, "over" too if there is a "to"
    tries = 2: it stays missing
    before this program gives the first piece of a line to the plug for
    the first time, once for each line:
        mailbox.writing(no)      # tries + 1; no answer: go on all the same
    # counted when it was given: one bad line killed three writers, that
    # was "given up", and good lines were thrown out with it
    "words missing" said meanwhile by the mailbox itself, after 6 s
    # nobody knew any more which line was open, and up to where
"too much to do"     → this sound was not taken: the same call again,
    every 0.5 s (a guess), also after "missing", as long as the room
    keeps the sound    # the writer lived, and late words never came
43 ends without wanting words (held, thrown away) → writer.drop(43)
    # the contract promised the words; the code never asked again
mailbox gives no answer → keep it, in order; hand it over when it is back
comes late after all → fill(): the same line, unread again, "words
    came late"    # else they went into a line I had already read
```

## its values: set, calculated, measured

| SET | starts with | may be | counts from | who may |
|---|---|---|---|---|
| **write.languages** | none: guessed, with how sure | what the product can | next line | me |
| **write.limit** | 5 s | 1 to 30 s | next line | me |

| CALCULATED, nobody sets it | from | why | today |
|---|---|---|---|
| **how much old sound I need** | = hear.cut_at_the_latest + hear.over.most + 3 × write.limit + sign of life + plugins.start_within | the whole line from its beginning, plus noticing that the writer is stuck, plus starting | **25 + 2 + 15 + 1 + 10 = 53 s** |

| BROUGHT ALONG by the product | starts with | who may |
|---|---|---|
| **how sure is “sure”, how sure is “heard badly”** | comes with the product | whoever runs me |
| its own words for more or less care | comes with the product | whoever runs me |

## its shelves: ways that can be swapped

### Quick or careful?

**write.speed**

`write(sound, 43, is it over) → words, only a sound, nothing yet`

**algorithms** , pattern Strategy; the first in the list is the start way

**answers within 5 s** , else: “words missing”

|  |  |  |
|---|---|---|
| **careful** | wait for “over”, write once |  |
| **quick** | write along, hand it over the moment it is over | needs: one that writes along |
| **quick, then careful** | as quick; the careful one differs in more than spelling: new line, “correction to 43” | needs: both |
| **+** | a new plugin |  |
