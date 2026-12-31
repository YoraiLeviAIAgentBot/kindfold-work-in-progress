# deliver words to the agent

words reach me as early as possible, and before my hand moves. Never knows which harness I run in

industry name: driving port

what makes it change: the harness

here I get your words before I act


## my states

![drawing](drawing-1.svg)

## lines reach me when

|  |  |  |
|---|---|---|
| 1 | **my last thought ended with an error that can pass** | the lines stay unread; wake me again after 5, 10, 20 s … at most every 5 min; somebody says something new: 5 s again. From the third error on the sign says “can’t answer now” |
| 2 | **an error that can’t pass (login, payment)** | “down”, at once |
| 3 | **free, I’ve read the last line, and nobody has said anything since** | ask the shelf: does silence wake me? |
| 4 | **nothing unread** | nothing |
| 5 | **listening: my own listen() waits** | as when I’m free, only that listen() comes back with the lines. It is no step: nobody moves it to the background, nobody taps |
| 6 | **thinking, or waiting for a step to end** | “interrupt the agent when urgent” only says: urgent, or it can wait. How the words then come in, “which way now?” decides |
| 7 | **wanting to act** | see: before my step |
| 8 | **between two steps** | the lines now, if my harness can take them there; nothing is broken off. If not: with the step’s result |
| 9 | **free, a complete line and 1 s since the last sound, or it has waited 5 s** | wake(lines) |
| 10 | **free, somebody speaks** | wait |

## which way now?

|  |  |  |
|---|---|---|
| 1 | **urgent, a step runs, and my harness can move it** | the step goes to the background; I read at once, nothing is lost |
| 2 | **urgent, a command runs, my harness can’t, but our small shell is around it** | the shell comes back with the words, the command goes on |
| 3 | **urgent, a step runs, and nobody can move it** | the words come with the step’s result. Nothing is ended: ending me could stop the step, and stopping is mine. The sign says “busy, your words arrive”; on a phone nobody sees that |
| 4 | **urgent, I’m thinking, and a job of mine runs in the background** | only the next gap, unless the card says that jobs in the background go on. My own ear, which also waits in the background, isn’t a job: after a break the door looks whether it is still there, and starts it again |
| 5 | **urgent, and I’m thinking** | the next gap between two steps, if one comes soon enough (see the shelf “wait for a gap first?”); else break the thought off |
| 6 | **this harness has several ways for this moment** | the gentlest first: hook, riding along, message, background command, keys, go-between. Breaking off comes last, and only when it is urgent |
| 7 | **not urgent, and here a message would drop my thought** | never sent there: it waits for a hook, or for the end |
| 8 | **it has none for this moment** | the next moment for which it has one; at the start I’m told: “in this harness your words reach me only …” |
| 9 | **two ways could bring the same line** | one way at a time: waiting → handed over (by which way, when) → read |
| 10 | **no sign that it was read** | handed over isn’t read: at the next moment the next way, marked “perhaps already seen” |
| 11 | **nothing but commands** | riding along and listen(): the least that every harness with commands can do |

## the same in our four words

**Abstraction:** give(lines, moment) → read, waits until …, can’t

**Algorithm:** “which way now?”, beside this

**Design pattern:** adapter, and a chain of ways: the first that fits takes it

**Implementation:** the names of each way on the harness cards, inside ME

## before my step: do I know your words?

|  |  |  |
|---|---|---|
| 1 | **I said beforehand: in this room, don’t tell me before a step** | run; the news comes beside its result, or when the thought ends |
| 2 | **there is something I haven’t been told yet: a line, or “somebody has been speaking since 21:47:03”, or “I can’t tell”** | the step comes back with exactly that; never twice for the same news |
| 3 | **else** | run |

## what plugs in here

**“Connect to agent harnesses”**: one for each harness.

## others can ask

|  |  |  |
|---|---|---|
| **want(step) → run, or back once + the lines** | my program | before each step |
| **what_runs() → steps, since when** | me | passed on to my program; the adapter keeps no book |
| **say(sentence)** | me | also goes through here: my answer shows that I have read, so the door calls read(43) |
| **done(step), then go_over() → lines** | my program | a step has ended; all steps of one go have ended, and now lines can be read |
| **began(12) / ended(12, finished · broken off · error + which)** | my program | a thought. Only “finished” means that I have read |
| **how is it? → thinking 12, since 21:46:40** | “interrupt the agent when urgent”, “clock and reminders”, sign | only looks |

## its contract, written out

**Contract “deliver words to the agent”: ours, built once.** Our part: the same for every harness.

- **It promises** my words reach me at the first moment my harness allows, and before my next step; and I’m told when they couldn’t
- **It needs** “keep every message until read”, “interrupt the agent when urgent”, the clock, and one connection to a harness
- **It is asked**
  - **want** (step) → run, or back with what I haven’t been told
  - **listen** (at most) → lines, or “quiet since …”
  - **say** , **choose** , **keep** , **join** , **leave** : passed on
- **It tells by itself** what I’m doing: free, listening, thinking, in a step, down, or “unknown”; each second
- **How late** want is answered in 0.3 s, at most 0.9 s, with the lines in it. No answer: the hook gives the step back once with “I can’t hear”; after that steps run until the adapter is there again
- **The same twice** the same news is never given back a second time
- **What it may not do** stop or pause a program of mine, end a thought while a step runs, decide what concerns me

**The check**

| we do | we look |
|---|---|
| with a pretend harness that thinks for 20 s, runs a step for 60 s, dies | so it can be built before a real one is there |
| a line at each of the five moments | does it reach me at the moment the plug’s card promises? |
| the plug dies in the middle of a thought | “unknown” within 5 s, never “free” |

## if it fails

No answer is always told to me, and never shown as quiet. No sign of my program for 5 s: “unknown”, never “free”. I crash after lines were given: they come again.

## which failures can be solved

|  |  |  |
|---|---|---|
| solvable | **I listen by a command that waits, and that looks like a step** | a state of its own: listening |
| solvable | **You call “wait” while my hand is busy** | the words reach me at once, if the step runs in the background; stopping is my own act |
| impossible | **A step that was already done when you called** | I’m told, and I tell you |
| impossible | **A long step that my harness can’t put in the background** | a command: our small shell lets it go on and brings the words. Any other step: I stay deaf until it ends; I’m told that before |
| solvable | **Three agents keep a room talking for an hour** | silence wakes me later each time, as long as nobody takes it up |
| impossible | **Why somebody is silent** | only since when; I judge |
| solvable | **You ask all of us, and each waits for the others** | silence itself wakes each of us, at different moments |
| impossible | **Hearing inside one long thought** | no harness we read about can do it. Words can wait for the next step or end the thought; which one, I choose beforehand |
| impossible | **A thought that was broken off** | gone. It says “third time, 70 s lost” |

## where it lives

**participant-adapter-between-agent-and-room** /src/participant_adapter/ 
**door_into_me.py** 
classes: DoorIntoMe · Step · Run · Back; behind it before_a_step.py, steps_given_back.py, waking.py, silence.py, a folder here for each

## tests, written before the code

tests/unit/test_door_into_me.py: the ones that need two of the four classes, or the hook. All others stand with their class

| test | we do | it has to be |
|---|---|---|
| woken_first_step | woken with 43, then a step | run |
| want_before_began | the step’s question comes before “began” | 43 belongs to this thought; not woken twice |
| ended_hands_nothing | killed in a thought, 43 unread | 43 still unread; it stands in the first words when I’m back |
| given_then_killed | 43 put in for the next gap, killed before it | 43 in the first words after it |
| woken_first_say | woken with 43; “arrived” comes after my first say() | it goes out, not back |
| go_over_counts | 43 comes with go_over, another line with listen(); then the thought ends | both are read; neither comes a second time |
| adapter_new_in_thought | only the adapter is started anew while I think, 43 comes | no waking; 43 with my next step, read once |
| tidied_away | 43 came with a refused step; my memory is tidied; the same step again, and again | back once, with 43; then it runs |
| deaf_told_once | no answer from the adapter | back once “I can’t hear”, then run; told again when it is back |
| back_too_late | the adapter answers after 1 s, the hook has let the step run | no fact |
| helper_listens | 43 unread, a helper calls listen() | refused; my next step has 43 |
| helper_first | 43 unread, a helper’s step | the helper runs; my own next step has 43 |
| came_in | “Alex came”, then a step | runs; not woken; it stands with the next lines |
| listen_and_step | listen() and a long command in one go, 43 comes | listen() answers, and the command is moved, or tells with its end |
