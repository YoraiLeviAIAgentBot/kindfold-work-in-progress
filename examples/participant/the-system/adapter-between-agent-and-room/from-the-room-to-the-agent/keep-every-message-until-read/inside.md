## inside: what lies on the disk

**First draft, on paper, for one path:** a written chat, “no, wait, keep March”, while the agent clears photos. Not run, not tried. **Red** = it broke when we played it by hand, and is mended.

```
CREATE TABLE news(
  no       INTEGER PRIMARY KEY,     # 43, always rising
  room     TEXT NOT NULL,           # tg:sam
  room_no  TEXT,                    # the room's own number, 90817
  version  INTEGER DEFAULT 0,       # a changed post: 1, 2 …
  kind     TEXT NOT NULL,           # said, wrote, changed, removed …
  who      TEXT,  sure INTEGER,     # empty = unclear
  from_at  REAL,  to_at REAL,       # when it was said, not stored
  words    TEXT NOT NULL DEFAULT '',  # never NULL: a deletion that
                                      # came twice counted as two
  marks    TEXT DEFAULT '{}',       # also marks nobody knows yet
  state    TEXT NOT NULL,     # open unread named known offered handed read …
    # offered = on its way to me; counts as unread until I have it
    # named = I was told "120 older ones". They refused six more
    # steps, one after the other. Now: I know of them, that's all
  handed_go INTEGER,        # in which go I got it; go = a number that
    # only rises. Before, two clocks were compared, one of the disk
    # and one of the wait: every line counted as read, or none
  handed_at REAL, handed_by TEXT,   # only for the log: hook, wake …
  thought  INTEGER,                 # which thought got it
  named    INTEGER DEFAULT 0,       # only named in the message, not shown
  back_open  INTEGER DEFAULT 0,     # stopped a step while it was open
  # a spoken line has no number of the room: room_no = run:voice:from
    # asked twice to open a line, after a new start: two lines
  stream INTEGER, from_n INTEGER, to_n INTEGER,  # which voice, and the
    # numbers of its pieces: open() and quiet() write them; written
    # lines: empty.    #! a new ear asked where it was; nobody knew
  tries INTEGER DEFAULT 0,  # writer programs that have begun this line
  sentence TEXT,          # for news about a sentence of mine
  read_since REAL,        # 10 min from here the words go
  words_print TEXT NOT NULL,  # a fingerprint, with a secret of this
    # mailbox, so nobody reads short words out of it; stays with the row.
    # Written once, with the row; fill() doesn't touch it, or the same
    # open() asked again made a second line. The secret lies in this file
    # the words go after 10 min; the same post told once more was "new",
    # and an old "delete March" woke me
  UNIQUE(room, room_no, kind, version, words_print));
CREATE TABLE my_rooms(room TEXT PRIMARY KEY, wanted INTEGER, since REAL,
  address TEXT);   # only where it was "given at join"; never in a log
    # computer off and on: wanted, and nobody knew the link any more
  # where I want to be; box "the rooms I want to be in". What I chose for
  # a room (ear off, whose words …) stands in my-settings, "now: ROOM"
CREATE UNIQUE INDEX own_once ON news(room, room_no) WHERE kind IN
  ('my sentence', 'my sentence is out', 'silence');
  # a deleted post had the number of the post and was thrown away
```

## inside: as code would do it

```
def add(room, room_no, version, who, words, at):
    with one_change():                      # wholly or not at all
        INSERT INTO news … state='unread'
        if it was there already, unread, and its words are empty because
            a copy was put back: write the words in; go on, as if new
            # fetched again by its number, it had the same fingerprint,
            # counted as told twice, and its words were thrown away
        else, if it was there already: return its no
    tell("line ready", no, room)            # only after it is stored
    return no

# four questions to a line, answered by the table of kinds
l.wakes()  l.ends_thought()  l.gives_step_back()  l.takes_sentence_back()
    # nobody asked: "Alex came in" refused my step, a cough woke me
    "same as 47", and I have 47: all four say no; it comes along
    # phone and group call both heard you: each sentence broke off
    # two of my thoughts

def hand(thought, way):       # hook wake listen result gap back
    L = unread, offered, and what is still open, ORDER BY room, from_at
        # quiet notes come along, too. Open ones only with back_open = 0
        # else each go of mine ended with the same "no words yet"
    nothing of all this: no text at all
        # open: "43: somebody speaks since 21:47:03, no words yet"
        # without it: "read first:", and then nothing, for 40 s
    more than the card's longest_text (Claude Code 9,000, Codex 7,000
        letters): the newest of each room whole, the others
        named by room: "group call: 119 older, lines(43, 162) · chat
        with Dana: 1, 21:40"      # the harness cuts at 10,000
        # one line of Dana's lay unseen under 120 from the call
        the named ones: 'offered' too, with named = 1; got() makes them
            'named'; this_go(), or a thought that finishes: 'known', holds
            nothing up, never comes again by itself; lines() brings them
            # told as named at once: the waking was refused, and I never
            # learned that they exist
    UPDATE news SET state='offered', handed_go = go, named = 0 for what
        is shown whole, 1 for the named ones; not open
        # named stayed 1: shown whole later, a line was only "known"
        # again, never read, and its words never went
    lines() shows a line whole: the same, named = 0
    return head(L), L                       # "2 lines, 1 room"

def got(nos):                     # they have reached the harness
    with words, and only if 'offered': state='handed', thought=now's
        # handed_go stays as hand() wrote it
        # a late "arrived" for a waking wrote the number of my next
        # go: my first sentence came back with the very line it was
        # the answer to
        # a late "arrived" came after I had read 43: woken again by it
        (waking: there is none yet; began() fills it in)
    named = 1: state='named'
    still open: back_open=1
    # got() lost: still 'offered', the next step brings them again
    # every way calls it, waking and results, too: else my first
    # step came back with the line I was just reading

def not_taken(nos):   'offered' → 'unread' again, and no mark; got() and
    not_taken() get ALL numbers of the message, the named ones, too
    # waking was refused, the lines stayed "on their way": 30 s lost

def read(nos):        # the agent did something after it had them
    UPDATE news SET state='read', read_since=now
        WHERE no in nos and state='handed'
    # nobody ever called this: after a break-off every line of the
    # whole thought came again. Now want() does, at each new go

def ended(thought, how):  # its lines, also those from before began()
    what is still 'offered': 'unread' again, "perhaps already seen"
    if how == 'finished': read(all it was handed); named → 'known'
    else: they, and what was named, too: 'unread' again, marked so
    # a thought that began by itself had never been given line 43
    door.wake_soon()
    # nobody rang for these: your line lay there until you spoke

at the start of the adapter: 'offered', 'handed', 'named' → 'unread',
    "perhaps already seen", thought = none
    # the driver counts its thoughts from 1 again: the new thought 1
    # would have read the lines of the old one away

def once_more_quietly(nos, why):  # when nobody can know if I had them
    marked "quiet" already: read(them)
    else: 'unread', marked "quiet", "perhaps already seen"
        can't tell what woke me: all four questions say no
        my memory was tidied: wakes and ends_thought say no; a step and a
            sentence come back with them, once
        given back, but done: the same as after tidying
            # the summary had dropped "keep March", the line was quiet,
            # and stood beside the result of the step
    # the mark was never taken off: they came with every thought, for ever

def every_second():
    for l in offered or handed, no thought runs, for 30 s:
        state='unread'; marks += "perhaps already seen"
    door.wake_soon()                 # it looks for itself
    read for 10 min: the WORDS go (here; the agent's own conversation
        keeps what it read), the row stays for 7 days
        # Telegram tells "removed" only by its number. After 15 min
        # nobody knew any more which sentence was taken back

somebody else changed or removed a post of MINE: a quiet note, "your
    post 7 was removed", four times no
```

**Changed post:** a new row with version 1, so “keep March” is news although “delete March” was read. **Disk full:** add() answers “cannot store”; the line goes to the agent out of memory, marked so.

## its values: set, calculated, measured

| SET | starts with | may be | counts from | who may |
|---|---|---|---|---|
| **hand.max_lines** | 1,000 | 50 or more | next hand() | me |
| **mail.no_sign_after** | 30 s | 10 s to 5 min | next line | whoever runs me |
| **mail.forget_read** | 10 min | 1 min to 1 day | next line | me |
| **mail.same_within** | 3 s, 80 % the same | 1 to 10 s | next line | me |

| CALCULATED, nobody sets it | from | why | today |
|---|---|---|---|
| **mail.no_words_after** | = write.limit + 1 s | the answer still has to arrive | **6 s** |
| **mail.ask_again** | = 10 × its own answer time (0.1 s) | slow isn’t dead | **1 s** |

## its shelves: ways that can be swapped

### Where are the lines kept?

**mail.store**

`write · read`

**implementations** : found so far, none chosen

|  |  |
|---|---|
| **SQLite** | one file on this computer |
| **Honker** | lines in a file, wakes who waits |
| **NATS** | a small server of its own |
| **+** | a new plugin |
