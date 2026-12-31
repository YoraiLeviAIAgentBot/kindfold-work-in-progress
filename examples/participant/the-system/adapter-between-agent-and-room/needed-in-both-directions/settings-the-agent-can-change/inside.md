## inside: as code would do it

```
layers, narrow to wide:
    this sentence > this room > this kind of room > all rooms
    > the plugin's own start > the adapter's start

def what_counts(name, room): the first layer that has it, and which
def choose(name, value, where, who):
    s = the setting's own card        # range, who may change it
    if who not in s.who_may:  return refused("only whoever runs me")
    if value outside s.range: return refused(range)
    new = everything calculated from it, worked out anew
    if one of them is impossible: return refused(formula, reason)
    is my-settings.yaml still the file I read? No: read it again, tell
        what is different, then go on
        # somebody had corrected it by hand, my next choice wiped it
        # looked at here, in what_counts() and at the start; no watching
    write my-settings.yaml beside the old one, force it onto the disk,
        then swap the files
    the disk refuses: it counts for now, and I'm told "not saved"
    tell each part that uses it: from its own moment on
    return the old value, and what all my choices now mean
def forget(name or all):   what came along counts again
    a value the product now plugged in can't do: the nearest it can;
    mine stays in the file; told once, only if I chose it
the room is over: its "now:" goes. At the start, too, unless the room is
    still wanted in my_rooms, or its talk is still open (5 min)
    # at the start I'm in no room yet: each crash wiped what I had
    # chosen for this room
```

File cut off by a crash: the old one is still whole, because the new one takes its place in a single step.

## Four kinds of values

| SET | hangs on nothing | has a start value and a range; only these stand in the file | CALCULATED | follows from others | formula and reason beside it. Wanted different? Change what it follows from | MEASURED | nobody can know it before | a start value until enough was heard. Belongs to this voice, this room; never a start value for others | BROUGHT ALONG | by a product, a room, a harness | stands under its name: voice.bluetts.steps. “70 % sure” means something else in every product |
|---|---|---|---|---|---|---|---|---|---|---|---|

## its shelves: ways that can be swapped

### Where is it kept?

**set.store**

`read · write`

**implementations** : found so far, none chosen

|  |  |
|---|---|
| **a readable text file** | a person can open it too |
| **SQLite** | one file, for programs |
| **+** | a new plugin |
