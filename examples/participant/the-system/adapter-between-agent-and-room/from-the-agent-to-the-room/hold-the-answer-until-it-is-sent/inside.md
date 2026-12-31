## inside: what lies on the disk

**First draft, on paper, for one path:** a written chat, “no, wait, keep March”, while the agent clears photos. Not run, not tried. **Red** = it broke when we played it by hand, and is mended.

```
CREATE TABLE sentences(
  no INTEGER PRIMARY KEY, room TEXT NOT NULL,
  words TEXT NOT NULL, short TEXT,
  answers INTEGER,
  came_at REAL NOT NULL,        # when say() came in, wall(). Patience
        # counts from waits_from, by steady(), in memory; after a new
        # start the waiting ones come back to me
  first_try REAL, last_try REAL,   # wall(); a post that turns up later is
        # compared with them, also after a new start
  how TEXT, pair_of INTEGER,    # aloud or written; both = two rows
  may_be_interrupted INTEGER DEFAULT 1, if_new TEXT,
  go INTEGER NOT NULL,          # in which go I ordered it
  again_of INTEGER,             # this is number 7, said again
  group_no INTEGER,                              # 7, 8, 9 belong together
  may_wait REAL DEFAULT 20, may_cut INTEGER DEFAULT 0,
  shown INTEGER DEFAULT 0,                       # came back once already
  out_id INTEGER NOT NULL,                       # drawn before sending
  room_no TEXT, up_to_word INTEGER,
  done_since REAL,      # out: when it went out; back or perhaps: when I had
        # read the line about it. 10 min from here the words go, the row
        # stays for 7 days. Counted from "back" itself, a sentence would
        # have come back without its words after a crash of 20 min
  words_print TEXT NOT NULL,   # as in the mailbox: a "perhaps" can still be
        # found by its words when they are gone
  state TEXT NOT NULL)   # waiting speaking out back perhaps
CREATE TABLE parts(        # a long post is cut by OUR door, by the card's
  sentence_no INTEGER, part INTEGER, out_id INTEGER, room_no TEXT,
  state TEXT)              # longest_post. Each part fits one post, once
  # the plug cut it; parts 2 and 3 came back to me as somebody's words
```

## inside: any sentence, as code would do it

```
def say(words, room, again_of):
    s.go = door.this_go();  s.waits_from = steady()     # in memory only
    ring_me("sentence:" + s.no, s.may_wait)
        # Dana talked on, a line was open, and nobody looked at the clock
        # a command and say() in one go: the command came back with
        # 43, then say() went out: "43 was handed over before". But I
        # had made the sentence before I saw 43
    if again_of: s.shown = shown of that one, at least 1
        # nobody could say "this is number 7 again": in a lively chat
        # every new try came back, and I never got a word in

def new_for(s) = in s.room, not from me, l.takes_sentence_back():
    open, unread or offered, or handed_go >= s.go
    not: broken off together with mine, and over within 1 s

def back(s, why, how = 'back'):       # or 'perhaps'
    mail.add(kind "my sentence", s.room, "sentence:7:" + how, why + words)
    s.state = how; s.shown = 1; store(s)
        # first the news, then the state: killed in between, it comes
        # back again after the start, and the same number counts once
    door.wake_soon()
    # "too long" came while I was free: no line, so nobody woke me. I
    # believed I had answered, and the room heard nothing
at the start: 'speaking' aloud: the voice, or the room's answer to
    where(), still knows it → wait for its real end, out or back;
    neither within 2 s after both said hello (a guess) → 'perhaps'
    # only the adapter had died, the sentence was heard to its end, and
    # I was told "perhaps heard"
at the start: 'speaking' in a chat: ask once more with the same
    out_id; only then 'perhaps'
my own post turns up in the room later:
    how it is compared stands in the door into the room. It fits → no line;
    was 'perhaps' → 'out',
    news "my sentence is out": 7 did go out
    # I wrote it again, and Dana had it twice

def in_the_way(s):                    # both ways of sending begin here
    steady() > s.waits_from + s.may_wait → "no gap", written "room says
        wait"    # compared with came_at, the time of day: never over
        # counted from when Dana had asked: after ten seconds every
        # answer came back, in a silent room, for ever
    I'm down → "you were down";  room gone, nobody left → "room is gone"
        # who is there = can't tell, until now_you_know: not "nobody"
    it is 7 again, and 7 turned up, and I wasn't told → "7 did go out"
    who said line s.answers has left; that line is from another room:
        told once
    s.may_cut, or if_new "say anyway" → nothing
    if_new "always back", or not s.shown: new_for(s) → "something new"

# one row for each room: 8 waits until 7 is out, back or perhaps; only
# the two halves of "both" never wait for each other
    # 7 hung for 5 s, 8 went past it, and Dana read 8 before 7
# 7 back or perhaps → what belongs to 7 comes back with it
```

Two rooms never wait for each other.

## inside: a written sentence

```
def go(s):
    why = in_the_way(s)                        # new words: once
    if why: return back(s, why)
    s.state = 'speaking'; store(s)        # before it leaves us
    try:
        s.room_no = room.write(s.words, s.answers, s.out_id)  # 5 s
        # outside the one line of work: else no hook gets an answer
        # for 15 s, and every step of mine is refused
        s.state = 'out'                   # cut into parts: when all are out;
              # else back: "went out up to part 1 of 3"
    except no_answer:                     # did it arrive or not?
        again with the SAME out_id, 3 times
        room says "had that already" → 'out'
        still nothing                → back(s, "no answer", 'perhaps')
    except "wait 5 s":  it fits into what is left of may_wait?
        state 'waiting', ring in 5 s, then go(s) from the top, with a
        new look; parts that are 'out' are not sent again.  It doesn't: back(s, "room says wait")
    except refused(why):  back(s, why)    # "too long" …
```

**What this shows:** the look and the sending are two moments. Somebody may write in between; in a chat that can’t be closed, only kept short.

## inside: a sentence said aloud

```
def go_aloud(s):    # at say(), at each change in the room, at its ring
    if no hearing here: return back(s, "no hearing there")
    if a line is open that isn't "perhaps me", and not s.may_cut,
        and patience isn't over: return    # its words come, or "missing"
        # only lines that began after my order: Dana spoke already, it
        # came back "no words yet", and my one free return was gone
    why = in_the_way(s);  if why: return back(s, why)
    if voice hasn't told ready(s): voice.prepare(s), once for each hello
        of the voice; return      # its "ready" calls me again
        # it died before "ready": the new one was never asked, and I
        # was told "no gap" in a silent room
    voice says not_ready → back(s, why)
    a = place.may_start(s)             # orders its own ring to wait
    if a == WAIT: return
    s.state = 'speaking'; store(s)
    if not voice.start(s):
        "not ready": s.state = 'waiting', stored; its ready is forgotten,
            prepared once more
        "another one sounds": 'waiting', stored; looked at again when that
            one's "ended" comes;   else back(s, why)
            # still 'speaking' on the disk: a crash said "perhaps"
    room.sounding = s

whatever ENDS it (together, out up to k, no answer, the voice died; not
"began", held or quieter), first:
    room.sounding = none; the next waiting sentence of this room looks
        # it was set and never emptied: after my first spoken sentence
        # I'd have waited for ever
the voice says "together", out up to word k:
    k <= 3 → place.collided(s): it waits again; only the log knows
    more   → back, as always
    # nobody ever called collided(): both got their sentence back,
    # said it again, and began together again
the voice says "out up to word k of m":
    k == m → place.went_out(s); out, and from which word somebody spoke over it
    k < m → back; the lines that broke in come with it
    no answer → back(s, "no answer", 'perhaps')
7, 8, 9 belong together: 8 starts only when 7 is out; 7 back → 8 and 9
    back with it, told once
```

## its values: set, calculated, measured

| SET | starts with | may be | counts from | who may |
|---|---|---|---|---|
| **say.may_wait: patience, counted from say()** | 20 s | 0 s to 10 min | next sentence | me |
| **say.forget: the words of a sentence that is done** | 10 min | 1 min to 1 day | next sentence | me |

## its shelves: ways that can be swapped

### Something new was said while it waited

**say.something_new**

`now_what(sentence, new lines, how I am) → say, back, keep`

**algorithms** , pattern Strategy; the first in the list is the start way

**answers within 0.1 s** , else: back to me

|  |  |
|---|---|
| **see it first** | back to me once, whoever said it; after that it goes out, also when they talk on. In a thought: it comes with my next step, or at its end |
| **always back** | for a promise: “I’m clearing March now” |
| **say it anyway** | for a warning. The log counts how often: in Cumora the agents got used to it, and nobody noticed |
| **+** | a new plugin |
