## inside: what it remembers

| | where |
|---|---|
| a post from my account that is put aside until its sentence is settled | in memory, 5 s |
| since when each line gives no sign of life | in memory |
| which rooms I want to be in, and a link given at join | on the disk, my_rooms |

Three memories, and no function touches two of them. Folders of their own were tried on paper and measured: not worth it here.

## inside: a post comes in

**First draft, on paper, for one path:** a written chat, “no, wait, keep March”, while the agent clears photos. Not run, not tried.


```
def post_came(p):
    # the room tells a post: is it a sentence of mine, or a line for me?
    mine: does it fit a sentence of mine? By out_id or the room's number;
        by the same words only one that is 'speaking' or 'perhaps', if
        the room's time lies between 1 min before my first try and 1 min
        after the last (a guess); and each sentence fits one post, once
        # I wrote "ok" yesterday; today's "ok" from the phone was
        # thrown away
        one is just 'speaking': put the post aside and go on; look again
        when that sentence changes, or at a ring after 5 s
        # to stand and wait here kept its own answer out, and every
        # step of mine was refused for 5 s
        fits → no line; 'perhaps' becomes 'out'
        else → a line like any other, who: "my account, not written by
        me"   # somebody wrote from the phone with the same account,
              # and their words were thrown away without a word
    not mine: mail.add(p)
    it is in: ask plug.stored(up_to = p.room_no), but only if nothing
        before it is missing here; a post of mine that is put aside
        counts as missing until it is settled
        # the disk was full for 90, not for 91: 91 marked both, and
        # after a crash nobody fetched 90
```

## inside: is the line alive?

```
def line_state(state):
    # is the line to the room alive? The room program tells it; the counting is here
    don't know, gone:   away_since = the last sign of life, if it is empty
        room.unsure (2 s) is over → no sentence starts here
        room.gone (10 s) is over → waiting ones back: "room is gone"
    alive:  away for less than room.unsure → nothing
        else one line, once: mail.add(kind "couldn't hear", room,
            room_no = "away:" + away_since, words = )
            room with sound:   "couldn't hear, from … to …"
            written room:      "away from … to …; what was written
                               meanwhile comes now"
            written, its posts can't be fetched:  "away from … to …;
                               whether somebody wrote, nobody can say"
        away_since = empty
        # the missed posts come as posts, like all others: the room
        # program tells them again by itself (contract, "stored")
```

How a room tells its posts, and what it does at “stored”, stands with the room; for example “telegram”.

## inside: the rooms I want to be in, and leaving

```
# class RoomsIWant, in door_into_room.py
# Each change is written to my_rooms BEFORE the act

def join(room):
    # I want to be in there
    yes, then enter
    my own join(): no connection      told at once, no
        # an hour later I'd have been in a meeting, without knowing it

def leave(room):
    # I don't want to be in there any more
    no, then exit

def enter_refused(room, why):
    # the room didn't let me in: do I still want to?
    refused, not let in, key missing, encryption, busy    no
    each "no" and the news of it: ONE write, both tables lie in one file
        # "no" was written, the adapter died before I was told: nobody ever
        # told me

def go_back(room):
    # back in by itself, after a break or a new start
    no connection                   stays yes; again after 1, 2, 5, 10 s,
                                    then every 30 s; never where it rings
    enter: no answer in 20 s          first where(), then once more, then no
      # the computer came on before its net: "refused", and I was out of
      # every room for good
    "busy" or "refused"             the service may still count my old self as
                                    inside: again for 60 s (a guess), then no.
                                    At my own join(): told at once

def over(room, why):
    # the room says that I'm out: do I still want to be in?
    put out, hung up, ended     no
    broken off                  yes if back_without_ringing; else no,
                                      and I'm told
    room taken from the start list    no

def leave_now(why):
    # the adapter is about to be stopped or exchanged: out of every room
    stop                              ALL to no in one write, before the first
                                      exit
    exchange adapter                  stays yes; no only for a room "inside"
                                      where going back would ring
    the adapter dies, the computer goes off     stays as it is
    no new sentence; the one that sounds may end (25 s); waiting
        ones "back"; exit to each room, 5 s; sign off; answer {left, not_left}

def after_stop():
    # the last end was a stop: nothing is wanted any more
    start_list says after_stop        the same, once more, before any where()
                                      or join(); then tell rooms_cleared
        # killed between the second and the third room: after the next
        # start I'd be back in the third, after a stop

def says_where(rooms):
    # a room program has said hello: compare where I am with where I want to be
    after each hello of a room program:  where() for all rooms of its account
        inside, ringing, waiting:  wanted → it goes on; nobody enters
                                   not wanted → exit
            # leave(), "no" was written, the adapter died before exit: I'd
            # have stayed in there for good
        outside, and wanted:  going back would ring → no; told to me once
                              put out, hung up, ended → no; told once, its time
                              broken off, can't tell → back in
                              no why: it died between yes and enter → enter
        outside, not wanted:  nothing, and nothing is told
            # after each new start I heard once more that the call broke off
            # somebody put me out while only the adapter was dead, and I
            # walked back in
```

## its values: set, calculated, measured

| SET | starts with | may be | counts from | who may |
|---|---|---|---|---|
| **room.unsure** | 2 s | 1 to 20 s | at once | whoever runs me |
| **room.same_talk, after a break** | 5 min | 0 to 1 h | next break | me |
| **room.written.quiet: three short posts in a row** | 1 s since the last post, and nobody is writing | 0 to 10 s | next post | me |
| **room.written.sign_counts** | 6 s | 2 to 30 s | next post | whoever runs me |
| **room.ready_ahead** | 0.08 s; Meet brings its own, 0.2 s | 0.02 to 0.5 s | next sentence | whoever runs me |
| **room.allowed: people, rooms** | nobody | a list; each name tied once to its account number, because a name can be copied | at once | whoever runs me |

| CALCULATED, nobody sets it | from | why | today |
|---|---|---|---|
| ****room.keeps** : sound in and out, only in memory** | = the largest “how much old sound I need” of all parts | one store for everybody, and a new part with a larger need changes nothing else | **53 s, from “speech to text”** |
| **room.gone** | = 5 × room.unsure | a short hole isn’t an end | **10 s** |

| BROUGHT ALONG by the room | starts with | who may |
|---|---|---|
| how often it asks whether I’m still in | Telegram 4 s | whoever runs me |
| the longest message | what the room allows | whoever runs me |
| room.key | the name in the password store, never the key | whoever runs me |
| **may sound leave our computer?** | no | whoever runs me |

## its shelves: ways that can be swapped

### Which kind of room?

**room.product**

`join · leave · play · stop · write · sign`

**implementations** : found so far, none chosen

|  |  |
|---|---|
| **the cards in “connect to chats and calls”** | one for each room I’m in; the parts to the left never see which |
| **no card fits** | somebody writes one and plugs it in while everything runs |
| **+** | a new plugin |
