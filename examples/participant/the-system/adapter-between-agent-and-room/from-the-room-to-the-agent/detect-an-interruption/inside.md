## inside: as code would do it

```
# two halves. LittleListeners (judge) lives in hearing's program, one for
# each room; Mark lives in the adapter, only it may write the mailbox
def judge(line, sounds):             # while my voice is held
    ask every listener at once, each in a program of its own, over
        listener-NAME-R.sock
    "not yet" = still out: asked again 0.1 s after its answer has come,
        never two asks to one at the same time
        # asked once, at the first piece, it could only say "not yet",
        # and every "mhm" stopped my voice
    the sound goes on after "goes along": asked again the same way, until
        hearing is done with it; a later "wants something" beats it
    until 0.6 s after the first piece:
        one says "wants something", sure enough → return it at once
        at least one answered, none is out, and all say
        "goes along"                            → return it
    return "can't tell"              # late, dead, or none there
    # "all say so" was true with nobody there: I'd have talked on

def mark(line, kind, how_sure, measured):     # "tell mark", from the
                                     # listener's program, over control.sock
    if mailbox says the line was handed over: only into the log
    else: news.marks[kind] = {measured, how_sure, by}
```

A listener that hangs is one program that hangs; the answer comes after 0.6 s all the same.

## its values: set, calculated, measured

| SET | starts with | may be | counts from | who may |
|---|---|---|---|---|
| **list.answer_within** | 0.6 s | 0.2 to 1 s | next line | whoever runs me |

| MEASURED while we talk | until then | known from |
|---|---|---|
| **louder than usual** | no mark | 10 speeches of this voice |

| BROUGHT ALONG by the product | starts with | who may |
|---|---|---|
| **how sure it must be to say “goes along”** | comes with the product | whoever runs me |

## its shelves: ways that can be swapped
