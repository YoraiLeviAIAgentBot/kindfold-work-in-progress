## inside: as code would do it

```
def wanted(room):    # the first that fits; shown, too, for each room
    down, or my memory is being tidied → "away";  a thought that won't
    end, or three errors in a row → "can't answer now";  ear dead → "can't hear now";  ear off → "not
    listening";  a sentence waits, or raise_hand → "wants to say
    something";
    thinking, or in a step → "busy";  free, ear alive → "listening";
    else nothing

every 2 s; when something changes: at once if the last change is 2 s old,
else at the end of these 2 s, with what is true then:
    for each room: w = wanted(room)
    if w != shown or sign.renew (4 s) since the last time:
        a = room.show(w, good_for = 3 × sign.renew)    # 12 s
        # renewed after 10 s, one lost message took it off
        if a == "no such thing": never ask this room again
        shown = w
```

Two renewals may get lost. The adapter is dead: after 12 s the room program takes the sign off by itself.

## its values: set, calculated, measured

| SET | starts with | may be | counts from | who may |
|---|---|---|---|---|
| **sign.renew** | 4 s | 2 to 10 s | at once | whoever runs me |

| CALCULATED, nobody sets it | from | why | today |
|---|---|---|---|
| **sign.dies** | = 3 × sign.renew | two may get lost on the way | **12 s** |

## its shelves: ways that can be swapped

### What do I show?

**sign.what**

`show(how I am, what the room can show) → one sign, or nothing`

**algorithms** , pattern Strategy; the first in the list is the start way

**answers within 0.1 s** , else: nothing

|  |  |
|---|---|
| **what the room can** | the first row above that fits and that the room has |
| **only when I can’t hear** | the first four rows, else nothing |
| **nothing** | nothing |
| **+** | a new plugin |
