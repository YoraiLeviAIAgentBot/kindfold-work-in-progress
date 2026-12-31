# first version with mocks

Which folders and files make it possible. Nothing is built yet.

**The smallest version in which all parts already work together, with mocks at both ends: which folders and files make it possible.** The projects stay as they are; each mock lies inside the project whose place it takes. Nothing is built yet.

Two talks, the same people and agents in both. The first is stage 1 of the plan, the second is stage 5; between them the package is installed and the first real ones come in

| | 1. “test group chat in writing” | 2. “test group call with voices” |
|---|---|---|
| script | `written_talk.yaml` | `long_talk.yaml` |
| the adapter, steps of its own list | 1 to 4: “clock and reminders”, “connect and swap parts”, “keep every message until read”, “deliver words to the agent”, “interrupt the agent when urgent”, “connect to the room”, “hold the answer until it is sent” | also 5 to 7: “restart parts that died”, “settings the agent can change”, “log without anyones words”, “show what the agent is doing”, “notice who is speaking”, “speech to text”, “detect an interruption”, “speak the answer aloud”, “wait for a gap to speak” |
| mocks | room, agent | also speech detector, interruption detector, speech-to-text product, text-to-speech product |
| not needed | everything about sound; of the settings only the start values | “remove the agents own echo” (step 8) and its mock: no loudspeaker in this talk |
| can show | a post lost, late or twice; the step comes back; the copy goes on | the same with voices; talked over, cut off, my own voice stopped |

Green in writing and red with voices: the fault lies in what was added.

folder 1: what everybody agreed on

`adapter-between-agent-and-room/contracts-between-the-parts/`

The words that go over each border. The adapter, the mocks and the real ones all read them, and none knows another.

↓ both sides speak only these words

folder 2: the mocks, each inside the project it belongs to

one more implementation beside the real ones

The mock chat and call lies where Telegram lies, the mock agent where Claude Code lies. Same contract, same card, same check. So a real one can take its place.

↓ sound and lines go in, news and voice come out

folder 3: the thing itself

`adapter-between-agent-and-room/`

The only folder that is under test.

↓ and the test itself

where the talk and the judge lie

`adapter-between-agent-and-room/contracts-between-the-parts/tests-of-the-contracts/`

Every project plays the same talks and has the same judge, and nobody needs a project that needs them back.

The kinds of tests: what each one finds, and what it can’t

| project | unit | contract | integration | end to end |
|---|---|---|---|---|
| contracts | reads and refuses messages | does each check find its mistake? | – | – |
| sandboxes | which names and addresses pass | – | a real container, nobody gets out | – |
| “connect to agent harnesses” | hook, line, questions | mock agent, then Claude Code, Codex … | hook + commands + driver | – |
| **adapter** | one file for each part | both doors | **“test group chat in writing”, then “test group call with voices”; mocks at both ends** | – |
| “connect to speech products” | gate, queue | mock speech-to-text product, then Whisper … | part + gate + model | – |
| “connect to chats and calls” | numbering, store | mock chat and call, then Telegram, Meet … | each room with a fake of its library | – |
| packages | start list, starter | – | the package with mock ends | **“test group call with voices” with the real ones** |

A unit test lies beside its part; the other kinds in `tests/KIND/` of the smallest folder that holds all they need. A dash: this kind has its place in another row.

### 1. unit test: One part alone

Example: “keep every message until read” gets the same line twice and keeps it once. **Finds:** a rule broken inside one file. **Can’t see:** whether the parts fit together. **Lies in:** the folder of the part. Milliseconds, at every change.

### 2. contract test: Mock and real one against the same agreement

Example: the mock chat and call and Telegram both have to say “line gone”. **Finds:** a mock that behaves differently from the real thing. **Can’t see:** what our adapter makes of it. **Lies in:** `adapter-between-agent-and-room/contracts-between-the-parts/tests-of-the-contracts/`. For the mock at every change; for the real one before a new version.

### 3. integration test: All our parts together, mocks at both ends

Example: “test group chat in writing”, then “test group call with voices”. **Finds:** a word lost, late, or without its name. **Can’t see:** whether Claude Code or Telegram play along. **Lies in:** `adapter-between-agent-and-room/tests/integration/`. Every day.

### 4. end-to-end test: The same talk with the real ones

Claude Code and Telegram take the mocks’ places, one at a time. **Finds:** where other people’s software does something else than its manual says. **Can’t see:** whether it’s pleasant for people. **Lies in:** `packages/tests/end_to_end/`. Needs a login, so before a new version only.

### 5. with people: A real evening in a real room

**Finds:** what no script thought of. Afterwards it becomes a new talk for number 3. Only with people who said yes.

Stage 5: “test group call with voices”, second by second. (Stage 1 stands so in `adapter-between-agent-and-room/contracts-between-the-parts/tests-of-the-contracts/test-conversations/test-group-chat-in-writing/`.)

Three people, two agents, one call with a chat beside it; all of it mocks. Ada thinks 20 seconds and copies for 30, Ben thinks 8. Each has an adapter of its own, and neither knows of the other’s.

| second | what happens | what has to arrive |
|---|---|---|
| 0 | Dana: “Ada, please copy the March photos.” | whole, from Dana, for both agents |
| 6 | Alex: “Only the ones with the dog.” | whole, before Ada’s copy begins, although she is thinking |
| 7 | Noa, over Alex: “And not the blurry ones.” | from Noa, not mixed into Alex’s words |
| 12 | Dana writes: “The album is called Spring.” | marked “wrote” |
| 24 | Noa: “Please leave out the one from”, and her line drops | the words up to there, marked “cut off”; “Noa is gone”, once |
| 40 | Alex: “Wait, which folder?” | while the copy runs, and the copy goes on |
| 49 | Dana speaks over Ada | Ada is quiet within 0.9 s, and is told up to which word she was heard |
| 57 | Ben’s net is gone; Alex: “And tell me when it’s done.” | Ada has it. Ben is told once: “I couldn’t hear from 57 to 63” |

**Is the judge awake?** The same talk runs again, each time with one mistake put in on purpose: a word is thrown away, a gap isn’t told, a line comes twice. If the judge stays green, we mend the judge first. All times and limits are our proposals.

**In every kind the same can be tried broken:** a line goes, a part dies, the disk is full, two speak at once. Each fault is a line in the talk, not a test program of its own.

**And the small experiments?** They ask other people’s software one question before we rely on it. None is needed for 1 to 3. Each belongs to one swap in number 4.

**What this test shows:** that our own part works, all its files together (an integration test with mocks). **What it doesn’t show:** whether Claude Code or Telegram play along. For that the real ones take the mocks’ places, one at a time.

How one word travels through the folders

|  | file | what happens |
|---|---|---|
| 1 | written_talk.yaml | Dana writes at second 14: “April is already done” |
| 2 | connect-to-chats-and-calls/mock-chat-and-call/plug.py | the mock chat and call plays it |
| 3 | door_into_room.py | it becomes a line, with name and time; once the talk has sound, hearing.py and writing_down.py come before it |
| 4 | mailbox.py | it lies there until it was read |
| 5 | door_into_me.py, tapping_me.py | it looks for the first way in |
| 6 | connect-to-agent-harnesses/mock-agent/agent.py | has been thinking since second 1; notes when the line reached it |
| 7 | expect.py | written at 14, arrived at …, from Dana: right, late, or lost |

From mock to real: one folder is swapped, the adapter stays

| mock | real |
|---|---|
| connect-to-agent-harnesses/mock-agent/ | connect-to-agent-harnesses/claude-code/ |
| connect-to-chats-and-calls/mock-chat-and-call/ | connect-to-chats-and-calls/telegram/ |
| connect-to-speech-products/speech-to-text-products/mock-speech-to-text/ and so on | connect-to-speech-products/speech-to-text-products/whisper/ and so on |
| all on one computer | sandboxes/ and packages/ |

Each swap runs the same talk again. What was right before and is wrong now lies in the part that was swapped.
