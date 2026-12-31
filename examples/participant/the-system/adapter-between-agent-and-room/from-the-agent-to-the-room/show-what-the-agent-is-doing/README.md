# show what the agent is doing

what you see of me in the room without a word: listening, thinking, can’t hear now

industry name: presence

what makes it change: the room


## its states

![drawing](drawing-1.svg)

## it shows

- **if** **it shows** I am down “away” a thought of mine won’t end “can’t answer now” the ear is gone “can’t hear now” I turned my ear off “not listening” a sentence of mine waits “wants to say something” I’m thinking, or in a step “busy, your words arrive” I’m free, and the ear is alive “listening” nobody knows nothing; never “listening”

It changes every 2 seconds at most, so that it doesn’t flicker. It is renewed every 4 seconds; without that the room door takes it away after 12, so that a dead adapter doesn’t “listen” for ever. It is no word and no message.

## and also

|  |  |  |
|---|---|---|
| 1 | **my memory is about to be tidied, and the harness says so** | “away”, set before it begins |
| 2 | **the room has a place for it** | “has read up to your last words”; a room with sound only has none |

## if it fails

The room refuses: it stays as it was and isn’t asked twice. The adapter is dead: the sign goes out by itself after 12 s.

## where it lives

**participant-adapter-between-agent-and-room** /src/participant_adapter/ 
**my_status.py** 
classes: MyStatus

## tests, written before the code

tests/unit/test_my_status.py

| test | we do | it has to be |
|---|---|---|
| first_that_fits | ear dead, thinking and a sentence waiting at once | “can’t hear now” |
| ear_dies | the ear’s program ends while “listening” is shown; or it hangs | “can’t hear now” within 2 s; within 6 s |
| ten_changes | the state changes ten times in a second | the first at once, one more after 2 s, with the last state |
| one_lost | one renewal gets lost | the sign stays |
| adapter_killed | the adapter is killed | gone after 12 s |
| no_such_sign | the room has no signs | asked once, never again |
| hand_goes_up | the agent raises its hand in a room that has one | the hand is up; without its word it never goes up |
| tidying | my memory is being tidied for 160 s | “away” from beginning to end |
