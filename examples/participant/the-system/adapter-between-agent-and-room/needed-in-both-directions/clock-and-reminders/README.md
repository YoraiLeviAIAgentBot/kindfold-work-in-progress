# clock and reminders

a sense of time: knows when, never why

industry name: timer, scheduler

what makes it change: nothing outside: our own software

## its states

![drawing](drawing-1.svg)

## others can ask

| call → answer | who calls | meaning |
|---|---|---|
| ring_me(“line 43”, in 20 s) | “interrupt the agent when urgent”, “hold the answer until it is sent”, the door | the same name again replaces the old one |
| never_mind(“line 43”) | the same part |  |
| now() → time | any part | the same for everybody; it never jumps back |

It rings once, and only the part that asked. Too late or twice does no harm: whoever is rung looks at its own rows again. After it was started again it is empty, and every part asks anew. So there is one truth, not two.

## if it fails

Started again: it is empty, every part asks anew. The computer was busy: it rings late and says by how much.

## where it lives

**participant-adapter-between-agent-and-room** /src/participant_adapter/ 
**clock.py** 
classes: Clock

## tests, written before the code

tests/unit/test_clock.py

| test | we do | it has to be |
|---|---|---|
| clock_set_back | the computer’s clock jumps by 25 s | no thought ends early, no ring is lost |
