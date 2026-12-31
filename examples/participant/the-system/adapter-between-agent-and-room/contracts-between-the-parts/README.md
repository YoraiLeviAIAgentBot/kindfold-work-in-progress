# contracts between the parts

Industry name: interface definitions, conformance suite


This folder is all you need to connect a room, a harness or a speech product. It lies in the adapter, is given out alone, and needs nothing out of src/.

## The folders

```
contracts-between-the-parts/
├─ message/ harness-plug/ my-commands/ room-plug/
├─ runner/ card/ settings/ part/     one schema each
├─ sound/                    piece.md, echo, finder, writer,
│                            voice, listener
├─ readers/                  small, the same in each language
│  ├─ python/participant_contracts/  message.py  piece.py
│  │                         and five empty classes: EchoPlug,
│  │                         FinderPlug, WriterPlug, VoicePlug,
│  │                         ListenerPlug
│  ├─ go/                    message.go
│  └─ typescript/            message.ts  piece.ts
├─ examples/right/ wrong/    one file each; three sound pieces
├─ recorded/                 rehearsed talks, invented words only
├─ checks/                   one check for each contract, the
│                            talks, the clock and the judge
├─ inside/                   mailbox, sentence, hearing,
│                            voice-orders, sound-parts:
│                            not given out
├─ tests/
│  ├─ unit/                  test_message, test_piece, test_script,
│  │                         test_expect
│  └─ contract/              test_checks: every plug in
│                            plugs/wrong turns ITS line red
└─ VERSIONS.md               what changed its meaning, and when
```

**Two names for each contract:** the box says what it is for (“between adapter and harness”); its file has the short name (harness-plug.schema.json), and that is the name in this tree and in every list of contracts. Each box names its file.

## Every border between two projects

**Why the contracts lie in the adapter:** a contract lives with the one who asks. There is one adapter, but many harnesses, rooms and speech products.

**What that costs:** the adapter could change a contract together with its own code, and nobody would notice. Against that: each contract has its own version, old recorded talks must stay readable, and a package isn’t built when two versions don’t fit.

| between | what holds there | what never crosses |
|---|---|---|
| adapter and agent harnesses | “between adapter and harness”, “commands the agent can use”; messages over a socket | the harness’s own names; a decision that is the agent’s |
| adapter and chats and calls | “between adapter and room”; messages over a socket | the objects of the room’s library; a hole shown as quiet |
| the same two, for sound | “piece of sound”, over the same socket of the room: straight to and from the adapter’s own sound programs, never through its main program | – |
| adapter and speech products | “between adapter and speech products”; a Python class inside the adapter’s sound programs, no socket | the product’s own format; a verdict on who should speak |
| adapter and packages | “between adapter and whoever starts it”; messages over a socket | the words that were said |
| sandboxes and agent harnesses | no contract, one file: names.toml, the addresses its model and login need | – |
| sandboxes and packages | no contract: packages calls start, stop and state, ordinary functions of a fixed version | – |
| packages and what it packs | only the card: which version of a contract it speaks, what it needs | – |

**These never speak with each other:**
- **adapter and sandboxes:** the adapter doesn’t know whether a wall is around it. They share one folder with a socket in it.
- **chats and calls with speech products:** the adapter’s sound programs stand between them. A room can be exchanged without a speech product noticing, and the other way round.
- **agent harnesses with rooms or speech products:** everything goes through the adapter.
- **sandboxes with rooms or speech products:** packages tells the wall which addresses a room needs.

**Borders to what isn’t ours:**
- **Claude Code, Codex and the others:** they set the words. We fix the version and test against the real one.
- **Telegram, Discord and the others:** the same, and a fake of ours that speaks like their library.
- **A speech product:** the same; its model file is fixed by its checksum.
- **Another agent’s adapter:** none at all. They only meet in the room, like people.

## How it is made

- **What there is:** every contract in one file a program can read, with a version: names of the fields, errors, how two programs talk. One check for each contract, which anybody can run on their own part. Recorded talks: a rehearsed ringing, breaking in, dropping out.
- **How:** interface first, consumer-driven contract tests. Only additions; a changed meaning is a new version beside the old one.
- **Checked by:** the pretend parts pass all checks.
- **Useful alone?** Yes: anybody can build a part with it.
- **Two rules:** nothing in here imports anything from src/. The adapter’s own integration tests use mocks pinned at the last contracts given out, so a broken contract goes red there.

## Classes

- **Message** (message.py, .go, .ts) reads and writes one envelope, refuses a wrong version.
- **Piece** (piece.py, .ts) reads and writes the 40 bytes in front of a piece of sound.
- **ContractCheck** (contract_check.py) runs one list of “we do, we look” against any plug.

## Its tests

| kind | which |
|---|---|
| **unit** | test_message, test_piece in each language: right read, wrong refused. test_script, test_expect: a wrong word is refused, with its line |
| **contract** | the shared checks themselves: check_harness_plug.py, check_room_plug.py, check_echo, finder, writer, voice, listener. Their own test: each plug in plugs/wrong/ turns its line red |
| **integration** | none: it has no parts that work together |
| **end to end** | none |

## Built in this order

| | what | the next step begins when |
|---|---|---|
| 1 | the files for one written chat: message, mailbox, sentence, harness-plug, room-plug, my-commands, runner, part, card, settings | every example in them is accepted, every wrong one refused; each reader reads all of examples/right and refuses all of examples/wrong |
| 2 | ContractCheck | a pretend plug that does everything right is green; in one with a mistake for each rule every mistake is found |
| 3 | recorded talks | keep_march.jsonl, first written by hand from the script, later from a pretended run, is read without an error |
| 4 | hearing, voice-orders, sound-parts, and the files under sound/ | checked the same way, before the first sound |
| 5 | a second version of one contract | the old recorded talks are still read; VERSIONS.md says what means something else |

**Finished when** somebody builds a small plug from these files alone, has to ask nothing, and the check says green.

## How to read the fields

| sign | meaning |
|---|---|
| ? | may be missing |
| a \| b | one of these words |
| * | what an unknown word counts as |
| ask | a question with its answer |
| tell | nobody answers |
| why | the only reasons for a no |
| {…} | its fields |
| […] | a list |
| time | 2027-03-01T10:15:03.120+00:00 |
| n | counts 10 ms |
| room | “tg:call” |
| line | 43 |

An unknown field is kept and handed on, never an error. A new field may come any time; a changed meaning is a new number v, and the old one stays beside it until no part on the list uses it. Written as JSON Schema, draft 2020-12.

## Which part speaks which contract with something foreign

| part | with |
|---|---|
| deliver words to the agent | the connection to a harness |
| notice who is speaking | the voice finder |
| remove the agent’s own echo | the echo canceller |
| speech to text | the writer |
| detect an interruption | the listener |
| speak the answer aloud | the sound maker |
| connect to the room | the connection to a chat or call |
| keep every message until read, hold the answer until it is sent, connect and swap parts | nobody: nothing foreign plugs in |

## Why each file is there

| file | why it is there | goes red if that breaks |
|---|---|---|
| examples/ | Python, Go and TypeScript read the same | a wrong example is accepted |
| recorded/ | an old talk stays readable | a line doesn’t fit its schema |
| VERSIONS.md | a list for people | – |

On paper; nothing was run.
