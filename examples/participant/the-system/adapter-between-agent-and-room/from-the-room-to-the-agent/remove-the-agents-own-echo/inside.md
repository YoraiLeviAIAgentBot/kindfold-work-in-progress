## inside: one for each voice

```
a way = my voice into v: (the room I spoke in, place 1 to 3) with its
    delay; a mixed sound can have several. No way: the piece goes on as it
    is; "not checked" while nothing was measured, "clean" after "no echo"
mine[way] = what I sent at piece n - delay[way]; nothing sent: none
    from another room: the piece sent there whose "at" (steady clock) =
    this piece's "at" - delay[way]
        # each room counts its pieces for itself
    # as much sound comes out as went in. Another step size (LocalVQE
    # wants 256 numbers) is the plug's: it holds back the rest
for each way, one after the other:                 # the plug
    sound = echo.take(handle[voice, way], sound, mine[way])
        # one canceller learns ONE way; two through it spoil each other
    a way keeps its place while it lives, also when its delay shifts a
    little; it jumps: drop this handle, open a new one
        # with the delay as key each measuring began with an empty one
error, or nothing for 0.1 s: raw piece goes on, "not checked"

I keep the last 5 s (clean.longest) of every stream, of the other rooms, too
a line opens in v while another voice sounds that I also hear, in
another room, another channel or this very stream, or up to 5 s after:
    compare the two sounds, the last delay of this pair first; in v's
    own past only from 0.1 s back (a guess): it always fits itself at 0
        # two agents and you on one phone line are ONE stream
    they fit → mailbox.mark(line, "sounds like line 47, 0.3 s later")
    # Dana's "yes" out of your loudspeaker came in as YOUR yes, and
    # only the story said that anybody would notice
    the same with my own voice from another room: "perhaps mine"
    never: take it out, close a line, or answer "goes along"

the delay jumps (another loudspeaker): for 2 s my sound still comes back →
    "perhaps some echo left", the delay unknown, measured anew; hearing
    takes that as "not measured"
v is not muted, its line is alive, I have sounded for 3 s in all (a
guess), 5 s (clean.longest) have passed since, nothing in v fitted:
    delay[v] = "no echo"; tell hearing
    # headphones: nothing ever came back, so nothing was ever measured,
    # and "mhm" stopped me in every sentence, for ever
    something in v fits my sound later: unknown again, as when it jumps
again(from, to): fetched sound goes through here, too, with what I
sent at that time
    # hearing was dead while I spoke, fetched the raw sound, and I
    # read my own sentence as if somebody else had said it
I am dead: hearing and writing connect to the room themselves, from
their last n on, "not checked"          # else I'd have been deaf
```

## its values: set, calculated, measured

| SET | starts with | may be | counts from | who may |
|---|---|---|---|---|
| **clean.longest: the longest delay it looks for** | 5 s | 0.5 to 10 s; a phone needs more | next start | whoever runs me |

| CALCULATED, nobody sets it | from | why | today |
|---|---|---|---|
| **how long it remembers my voice** | = clean.longest | older sound lies at the room’s door; it asks there again | **5 s** |

| MEASURED while we talk | until then | known from |
|---|---|---|
| **the delay of my voice, for each pair of rooms** | “not checked” | my own sound coming back |

| BROUGHT ALONG by the product | starts with | who may |
|---|---|---|
| how strongly it takes away | comes with the product | whoever runs me |

## its shelves: ways that can be swapped
