## inside: as code would do it

```
two times, never mixed:
    steady()   # only goes forward; for every wait and every ring
    wall()     # 21:47:03; for what I read, and for the disk
    # what waits lies in memory, by steady(). "Before or after a step of
    # mine" needs no clock at all: it is the number of the go
    # with one time only, a corrected computer clock made a line
    # "too old" at once, or never

rings = {}                           # (part, name) → steady time
def ring_me(part, name, seconds):  rings[part, name] = steady() + seconds
def never_mind(part, name):        remove it, if it is there
def loop():
    sleep until the earliest one, or a new one comes
    for each that is due: remove it, then part.rang(name, late_by)

"too old" counts from when a line ARRIVED here, by steady()
    # a post carries the room's time; 25 s apart, and every post
    # would have ended my thought at once
after a new start: rings is empty, each part orders anew; the age
starts again
```
