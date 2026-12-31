## inside: four memories, one front

| the front: DoorIntoMe | |
|---|---|
| **it remembers** | only which thought runs: none · “running, number to follow” · its number. The others read it, so it belongs to none of the four |
| **to “before a step”** | want, done, go_over; and say(), which asks this_go() |
| **to “steps given back”** | got, for every text that has arrived |
| **to “waking and listening”** | began, ended, tidying, gone, listen; and every wish to wake me |
| **to “silence in a room”** | a line gets its end, a sentence went out, the ring “silence:ROOM” |

**Where one reaches into another.** All of it runs in the one line of work, and nothing waits in between:

- “waking and listening” → “before a step”: ended() calls go_is_over(); began() gives its number to the step that came first; listen() lets a running step be moved.
- “waking and listening” → “steps given back”: harness_gone() calls forget_steps(); wake_soon() tells got().
- “before a step” → “steps given back”: step_done() asks refused_but_done() first.
- “before a step” → “waking and listening”: only if nobody has said that the tidying is over: then the next want, done or go_over says it.
- “silence in a room” → nobody: it writes a line into “keep every message until read”, and that wakes me like any other.

## its values: set, calculated, measured

| SET | starts with | may be | counts from | who may |
|---|---|---|---|---|
| **door.long_command.wait** | 5 s in a talk, else the harness’s own | 1 to 30 s | next step | me |
| **door.gap.wait** | 3 s; the start value stands with the model | 0 to 20 s | next line | me |
| **door.answer_step** | 0.3 s | 0.1 to 1 s | next start | whoever runs me |
| **door.wake.at_most** | 5 s | 2 to 60 s | next line | me |
| **door.wait_at_most: words wait until it is quiet** | 5 s from the oldest | 1 to 60 s | next line | me |
| **door.silence.first** | 20 s | 8 s to 5 min | next silence | me |
| **door.silence.times** | 1.5 × the usual time | 1 to 5 | next silence | me |
| **door.silence.most** | 5 min | 8 s to 1 h | next silence | me |
| **door.tidying_at_most** | 5 min: a guess | 1 to 30 min | next time | whoever runs me |
| **door.after_error** | 5 s, doubled, 5 min at most | 1 s to 30 min | next error | whoever runs me |

| CALCULATED, nobody sets it | from | why | today |
|---|---|---|---|
| **door.give_up_step** | = 3 × door.answer_step | asking again once has to fit in | **0.9 s** |
| **door.unknown_after** | = 5 × the sign of life (1 s) | one or two lost signs mean nothing | **5 s** |

| MEASURED while we talk | until then | known from |
|---|---|---|
| **how long a thought of mine takes here** | the table beside the model | 10 thoughts |
| **the usual time until an answer in this room** | 20 s | 10 answers |

| BROUGHT ALONG by the harness | starts with | who may |
|---|---|---|
| how long a command may run before it goes to the background | what its manual says | whoever runs me |
| its own limit for a hook | what its manual says | whoever runs me |
| by keys: pause after typing | comes with the plug | whoever runs me |

## what the small shell gives me

|  |  |  |
|---|---|---|
| **run(command) → done, or: still running, job 7, and the lines** | me | whichever comes first: the end, or urgent news. It says “ran 14:00 to 14:03”, and which lines were said while it ran |
| **wait(7) · output(7)** | me | the rest of the result later. When it ends, that is news: “command 7 ended, and how” |
| **stop_job(7)** | me | only ever my own act |

- **Patterns:** Decorator (around every command), Future (a result that comes later).
- **How it gets around my command:** a hook before the step changes the command; found in the manuals of Claude Code, Codex, Grok, Antigravity.
- **Open, to be tried:** rules that look at a command now see ours; does the job survive the end of my thought?

## its shelves: ways that can be swapped

### Wait for a gap first?

**door.gap**

`gap(line, harness) → so long`

**algorithms** , pattern Strategy; the first in the list is the start way

**answers within 0.1 s** , else: at once

|  |  |  |
|---|---|---|
| **a short while** | 3 s for the next gap between two steps, then the thought ends | 3 s; 0 to 20 s; needs: a harness that takes words there |
| **at once** | the thought ends straight away; what I had thought is gone |  |
| **until a gap comes** | never breaks off; one long thought can last minutes |  |
| **+** | a new plugin |  |

### A long command runs. When do I get your words?

**door.long_command**

`long_command(command) → so long I wait`

**algorithms** , pattern Strategy; the first in the list is the start way

|  |  |  |
|---|---|---|
| **moved when you speak** | the harness moves the running command the moment urgent words come. Costs nothing | needs: Claude Code, OpenCode, perhaps Grok |
| **the harness’s own time limit** | a hook writes in “wait 5 s, then to the background”. Nothing of ours to build; every longer command wakes me once more, also when nobody spoke. So: short in a live talk, long when I work alone | 5 s; 5 s; Codex, Gemini CLI, Antigravity, and the others |
| **our small shell** | only where neither exists. It comes back the moment somebody speaks; the harness itself runs the command in the background, so it keeps my limits | needs: a hook that may change a command |
| **with its result** | as today |  |
| **+** | a new plugin |  |

### In what order do I get lines?

**door.order**

`order(lines) → groups`

**algorithms** , pattern Strategy; the first in the list is the start way

**answers within 0.1 s** , else: by time

|  |  |
|---|---|
| **by room, then time** | on top of each room the last thing I said there |
| **by time** | all rooms mixed |
| **+** | a new plugin |

### Does silence wake me?

**door.silence**

`silence(room, last line, quiet since, usual answer time) → wake me, no`

**algorithms** , pattern Strategy; the first in the list is the start way

**answers within 0.1 s** , else: no

|  |  |  |
|---|---|---|
| **clearly longer than usual here** | with it stands “you last spoke 21:31”. One and a half times as long as answers usually take in this room, and a dice throw of up to 4 s. The first ten answers: 20 s. Once for each line, not after my own. With it stands how often I’ve already spoken into this silence; when I want to be woken next, I say | 20 s, 1.5, 4 s, 5 min, never under 8 s; needs: a room with sound |
| **fixed** | after 8 s and dice | 8 s, 4 s |
| **never** | no |  |
| **+** | a new plugin |  |
