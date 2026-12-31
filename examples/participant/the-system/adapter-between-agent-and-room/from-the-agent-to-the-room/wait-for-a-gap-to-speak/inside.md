## inside: what it holds, in memory only

```
for each room: last_sound   {voice: steady time}
               usual_pause  {voice: 0.8 s until 10 speeches}
               collisions   0        # back to 0 when one got through
               sounding     none, or the sentence that sounds now
```

## inside: as code would do it

```
def may_start(s, room, waited):
    if room is written:            return NOW
    every WAIT below orders a ring: end of the usual pause, or of
    s.may_wait, and for "may cut in" also s.cut_from
               # Dana talked for 40 s, nobody looked at second 3, and
               # at second 20 my warning came back: "no gap"
               # "again at every change": in a quiet room nothing
               # changes, and I'd never have answered anybody
    if room hasn't told now_you_know: return WAIT      # after 2 s: go on,
               # with "can't tell" for who is there and for held
               # only the adapter had died, the call was on hold, nobody
               # told the new one: I spoke into the hold music
    if room.sounding:              return WAIT
    if I sound in a room joined to this one: return WAIT
    if the room is held, or can't tell: return WAIT
    if hearing says "I don't know":
        less than 3 s so far: s.dice_at = none     # throw anew after it
            # Dana began inside a hole of 0.6 s, my dice was due, and I
            # began on top of her
        hearing itself is alive, the call stands, pieces came before,
        and it has said so for 3 s without a break: return thrown(s)
                                       # told: "no sound since 21:47:10"
            # counted from my sentence, one hole of 0.4 s was enough,
            # and I began while Dana was talking
            # I rang, "Hello?", and both of us waited: that this phone
            # sends nothing in a silence is known only later
        return WAIT
        # some phones send nothing in a silence: I never spoke again
    quiet = steady() - newest(last_sound), or since I came in,
        after a new start since now_you_know
        # nobody had spoken yet: no newest, and I never began
    if quiet >= longest(usual_pause of who spoke last; nobody yet: 0.8 s): return thrown(s)
    s.dice_at = none                   # somebody speaks: throw anew later
    if s.may_cut and steady() >= s.cut_from: return CUT_IN
        # empty: s.waits_from + place.cut_in.wait (3 s)
    return WAIT

def thrown(s):    # one throw for one sentence, then look once more
    collisions = 0, and the room itself says who is there, and it is
        exactly one besides me: return NOW
        # whoever has just finished isn't about to answer, too. Up to
        # 1 s saved in every talk between two. Begin together all the
        # same: collided(), and from then on the dice
        # a phone doesn't say who is there: two may share one line. Dice
    s.dice_at is none: s.dice_at = steady() + dice(collisions)
    before s.dice_at:  ring then; return WAIT
    else:              return NOW
    # each look threw the dice again, for ever
def collided(s):  room.collisions += 1;  s.dice_at = none;  s waits
                  again, not "back"
    s.cut_from = steady() + place.cut_in.wait + dice(collisions)
        # "may cut in" began again at once, two words each time, until
        # its 20 s were over. A gap in between is still taken at once
def dice(n):      # w = the way there + 0.25 s until one is heard
    # no echo, or not measured yet: the way there = 0.25 s, phone 0.5 s
    # (half of the guesses in hearing). Not more: "together" would reach
    # so far that Dana's "mhm" after one second would stop me
    n = 0: 0.2 … 1 s;  1: 0 … 8 × w;  2 and more: 0 … 16 × w
    # doubled from 1 s: on a phone two of us began together again in
    # 5 of 10 cases, by arithmetic. Now at most 1 in 4, then 1 in 8
two rooms joined: found again each time I speak; not found in three
    sentences in a row → no longer joined
def went_out(s):  room.collisions = 0
```

Two adapters never talk to each other here: each throws its own dice, and hears the other one only through the room.

## its values: set, calculated, measured

| SET | starts with | may be | counts from | who may |
|---|---|---|---|---|
| **place.cut_in.wait** | 3 s | 0 to 30 s | next sentence | me |
| **place.breath** | 0.3 s | 0.1 to 1 s | next sentence | me |

| MEASURED while we talk | until then | known from |
|---|---|---|
| **place.dice, when somebody begins at the same moment** | 0.2 to 1 s; then 0 to 8 × w, then 0 to 16 × w | w = the way there + 0.25 s until a voice is noticed; the way is measured from my own sound; without an echo, or before that: 0.25 s, phone 0.5 s. On a slower line nobody measured, two of us don’t collide for ever, but the first one takes the other for a person who broke in, and its sentence comes back |

## its shelves: ways that can be swapped

### When is my place?

**place.when**

`start(sentence, room, quiet since, usual pause) → now, wait, cut in, back`

**algorithms** , pattern Strategy; the first in the list is the start way

**answers within 0.1 s** , else: back to me

|  |  |  |
|---|---|---|
| **a gap; or cut in, if I said so** | quiet longer than usual: dice, listen again, now. “May cut in”, and 3 s without a gap: cut in, the short one first. Else wait for a gap | 3 s |
| **only in a gap** | as before, but never cut in; time over: back to me | 20 s |
| **at the next breath** | first pause over 0.3 s: now | 0.3 s |
| **written** | now | needs: a written room |
| **+** | a new plugin |  |

### Two of us began at once

**place.collided**

`again_in(how often already) → seconds`

**algorithms** , pattern Strategy; the first in the list is the start way

**answers within 0.1 s** , else: dice

|  |  |
|---|---|
| **dice** | 0.2 to 1 s; next time 0 to 8 × w, then 0 to 16 × w; w = the way there + 0.25 s |
| **+** | a new plugin |
