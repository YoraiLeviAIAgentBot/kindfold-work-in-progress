# settings the agent can change

collects the values of all parts and products, in one file, and calculates what follows from others. Has none of its own; what I correct is there after a shutdown

industry name: layered configuration

what makes it change: nothing outside: our own software


## What happens when I change something

![drawing](drawing-1.svg)

## Which value counts? The narrowest one that is there

came with the adapter sensible with strangers; never overwritten

came with a plugin its own start value, for its own ways

**my own start value, for all rooms or for this kind of room** I found the other one wrong; **saved, so it is there after a shutdown**

for this room until I leave it

for this one sentence or thought then it is over

## The file, whole

```
# lead: only what differs from what came along
form: 2

all rooms:
  hearing:
    hear.short_sound:
      is: always
      because: 5 of 6 stops were right
      since: 30 Dec 22:40

phone calls:
  hearing:
    hear.product: euphon
  writing down:
    write.product:
      is: soniox
      key: “key-for-soniox”
  voice:
    voice.product: blue
    voice.speed: 1.1
  tapping:
    tap.too_old: after a while
    tap.too_old.after_a_while.limit: 10 s

written chats:
  plug-ins:
    parts: no hearing, no voice

# goes when the room is over
now:
  phone:
    tapping:
      tap.whose_words: one I choose
```

## Where the settings come from

**Each part brings its own list:** name, start value, what it may be, from when it counts, may it be kept, and **who may change it: me, or only whoever runs me** (which people, which rooms, whether sound may leave the machine). A way brings its own numbers along: place.cut_in.wait 3 s. What follows from another value comes with its formula and its reason, never as something to set. It stands inside that part on this map. This card knows none of them beforehand; it only collects, checks, keeps and hands out.

**So a new part or plugin** hands in its list when it is plugged in, and its settings are there at once, under its own name in the file.

**Only this card may change a value.** Each part keeps the last one it was given and has its start values inside, so it goes on when this card is dead.

## reading and writing

|  |  |  |
|---|---|---|
| 1 | **I start** | read it, check it. The first thing I’m given: a step whose end is unknown; then “3 are your own, namely …; together they mean …”; then the lines. Nothing changed since last time: one short line |
| 2 | **it belongs only to whoever runs me** | refused: I can’t give myself more rights |
| 3 | **unknown name, or a number out of range** | this one line doesn’t count, all others do; I’m told |
| 4 | **I keep something** | write a new file beside it, then change over; the one before stays |
| 5 | **somebody changed the file by hand** | read it again, tell me what is different |
| 6 | **the adapter got a newer form** | the old file is carried over, my values stay |
| 7 | **a crash in the middle of a room** | what I chose for this room is there again; when the room is over it goes |

## What never stands in it

A key or a password: only the name under which it lies in the password store. What somebody said. Names of people.

**Ear off** may be kept. But then it is the first thing I’m told at every start: “your ear is off in phone calls, since Monday, your choice”.

## others can ask

|  |  |  |
|---|---|---|
| **choose(question, way or number, this one · this room) → the old value, and what all my choices together now mean** | me, through the door | “from now on words reach you only when you’re free”: told, not refused |
| **choose(…, keep: yes)** | me | the same, for good: saved with who, when and why; for this kind of room or for all |
| **forget(question, or all) → what came along counts again** | me | my own value was no good |
| **what_counts(question, room) → value, and from which layer** | any part, me | only this card may change it; a part keeps the last answer |

## A product is swapped: what becomes of the values?

|  |  |  |
|---|---|---|
| 1 | **a word of ours, say speed, and the new one can do it** | my value moves along |
| 2 | **the new one can’t go that far** | the nearest it can; mine stays written down. Told only if I chose it |
| 3 | **a value of the old product** | sleeps under its name, and counts again when the product comes back |
| 4 | **I never set it** | the new one’s own start value, else an old one would look like a wish of mine |
| 5 | **something calculated follows from its limits** | calculated anew before it takes over. Impossible: refused, with the reason |
| 6 | **a newer version renamed a value** | its card says “was called …” |
| 7 | **a card without a start value for something** | refused at plugging in |

## if it fails

The file can’t be read: the one before; that neither: what came with the adapter. In every case I start, and I’m told. A change that can’t be saved counts for now, and I’m told “not saved”.

## where it lives

**participant-adapter-between-agent-and-room** /src/participant_adapter/ 
**my_settings.py** 
classes: MySettings · Setting

## tests, written before the code

tests/unit/test_my_settings.py

| test | we do | it has to be |
|---|---|---|
| out_of_range | a value out of its range; two values that don’t fit together | refused, with the reason; the old one counts |
| narrowest_counts | one value at all levels; then I leave the room | the narrowest; then the next one |
| product_cant | a value I chose; a product that can’t go that far, then the old one back | the nearest value, and I’m told; then mine again |
| cut_off_file | killed in the middle of writing | the one before, whole; started all the same |
| corrected_by_hand | somebody changes the file, then I choose something else | both are in it, and I’m told what was different |
| disk_refuses | the disk is full | counts for now, “not saved” |
| now_goes | “now:” for a room: the room is over; a start after a stop; a start after a crash in that room | gone; gone; still there |
| formula_holds | any allowed value is set | each calculated value still follows its formula |
