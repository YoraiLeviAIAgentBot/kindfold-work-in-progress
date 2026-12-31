# mock chat and call

People out of a script: they speak, stutter, drop out.

For the two talks of the first version with mocks it also has to: serve two adapters at once, each with its own line · lose the net for one of them alone · tell a post twice with the same number · in a written room, hand over later what was posted while the net was gone.

**Installed** (stage 2) each agent has a room program of its own, and two of them would share no room. So the mock room also runs as a service, `mock-room`, and each room program is only a seat in it, as it would be with Telegram. Proposed.

## Its tests, beside the check that every room has to pass

| test | we do | it has to be |
|---|---|---|
| same_through_service | the written talk, once in one program, once through the service | the same events in the same order; only the times differ |
| waits_for_all_seats | ben comes 20 s after ada | second 0 of the talk is when both are inside |
| seat_never_comes | ben never comes | after 60 s the talk ends, “ben never came”; not green |
| wrong_code | signing in with the code “wrong” | refused, and nothing is kept |
| service_dies | the service is ended in the middle | each adapter is told that the line is gone, as in a real room |

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **python/room_adapters/mock/plug.py** MockRoom | **rule** fills the room contract like a real room | all of room-plug | check_room_plug.py | 15, 16, 22, 25 → a new behaviour in the script words → no rule changes |
