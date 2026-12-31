## inside: as code would do it

On paper; nothing was run.

```
# python/room_adapters/mock/plug.py
class MockRoom(script):            # one for the whole talk
    posts = []                     # in the order they came. "After" and
        # "up to" mean the place in this list, never the larger number:
        # Ada's own post gets a number above all of the script's, and
        # Alex's next one would have counted as older, and never come
    seat(NAME) -> a RoomPlug       # one for each adapter; each has its own
        line, its own "not stored" list, its own read mark

at each event of the script, due(event):
    post                posts.append; every seat whose line stands: tell post
    changes, removes    tell changed (version 1, 2 …), removed
    tells_again         the same post once more, same number
    net: gone, for s    this seat (without "agent": all): nothing goes in or
                        out. After notices_outage_after: line {don't know}.
                        Back: line {alive}, then its missed posts
    service             late, twice, never, "wait 30 s": unfriendly.py

post(words, out_id, answers):      # an adapter writes
    this out_id was here before → its room_no, new: no
    the line is gone → no answer
    after answers_after seconds: a new number, above every number in the
        script; mine: yes for this seat, mine: no and who = NAME for the
        others; then the answer
stored, fetch, where, card, enter, exit     as in the contract
```

Every message goes to Expect as well, with the time of the pretend clock. MockRoom judges nothing.

## inside: installed, one room for several agents

Proposed; nothing was run.

```
# python/room_adapters/mock/service.py, started by "participant service start mock-room"
class MockRoomService:             # holds one MockRoom for each talk
    opens /run/services/mock-room.sock
    hello {seat: "ada", talk: "written_talk"} -> its seat; an unknown seat
        or talk: refused, with the names there are
    second 0 = the moment when every agent the talk names is inside;
        not all there after 60 s (a guess): the talk ends, "ben never came"
    the real clock; due(event) waits for it
    every event, one line: {at, event, seat} into its own folder, events.jsonl

# python/room_adapters/mock/plug.py, in the room program of each agent
class Seat(RoomPlug):              # translates nothing, decides nothing
    every ask and tell of the room contract goes on to the service, and back
    the service is gone: line {gone}; tries again as any room does

# signing in, pretended: no account, no money
needs()   -> [{key: "seat", question: "which person are you in the talk?", secret: no},
              {key: "code", question: "any code; the word wrong is refused", secret: yes}]
              # so the way into the password store is tried, too
sign_in() -> {account: "mock:ada", name: "Ada"}; code "wrong": "refused"
chats()   -> one for each talk: {address: "written_talk", name, kind: "chat", members}
```

The address of the room in the start list is the name of the talk.

## Its card for “test group chat in writing”

```
# scripts/cards/chat_group.toml
room_kind = "chat"
sound_in = "none"
sound_out = false
names = "yes"
comes_and_goes = false
signs = []
shows_program = "not known"
takes_out_echo = false
still_sounds_after_stop = "not measured"
tells_how_far = false
left_means = "sent"
loss_seen = false
changes_told = true
writing_told = false
addresses = []
two_ways_in = false
rings_out = false
back_without_ringing = true
brings_in = false
notices_outage_after = 4      # a guess, as in a Telegram group call
keys = []
needs = []
```
