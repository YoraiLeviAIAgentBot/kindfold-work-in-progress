# test conversations

A talk is a script: who does what at which second, and what has to come out. The same scripts test the adapter, a package full of mocks, and later the real ones.

## The mocks

- room from a script: rings, stutters, 12 s gone, throws me out
- agent from a script: thinks 20 s, runs steps, dies when told
- writer and voice that act as if
- for somebody who builds a plug: a mock adapter above it that asks (door.py), and below it the room’s own fake

They lie beside the real parts: “mock chat and call”; “mock agent”; and one mock for each kind of speech product.

## Two ways of running, the same scripts

- **quick:** the adapter and all mocks in one program, all with one pretend clock; it jumps to the next event when nobody has any work left. So an hour takes a second, and the same script twice is the same talk, letter for letter. For unit tests and nearly all integration tests.
- **real:** separate programs or containers, short scripts only (step 4 of the packages). It always takes the real clock, also when the script says “clock: pretend”. A limit closer than 0.5 s to what was measured is “can’t tell”, not green. There only “within 0.5 s” counts, not letter for letter: nobody can know when several programs have all finished.

## What a script may say: script.schema.json, in short

```
top     name · clock · seed · rooms: {ROOM: {card, line, voices,
        answers_after, echo: SECONDS | none | not measured}}; I'm
        already inside, unless inside: false · sounds: {NAME: {takes, listener, words}}
agent   a list of  if: {start | woken, has} / do: [ … ]; it follows
        this list and never thinks. start = its first words after
        open(). Words in the middle of a list: the first "if" that
        fits begins its own list, the rest of the old one is dropped;
        none fits: it goes on, and orders a refused step once more.
        Woken, and none fits: it ends at once, "finished"
agents  instead of agent, for several: {NAME: {card, does: the list}}.
        Each has its own adapter. agent: NAME beside an event, net or
        die = only this one; an expectation without it holds for each
        by itself. Lines are then named by who said them: dana 2 =
        her second sound; ada 1 = her first sentence, as others heard it
do      think: s · step: name, takes: s · say: words · listen: s
        go: [ … ]        ordered together, before any answer
        helper: [ … ]    a helper of the agent does it
        join: ROOM · leave: ROOM · end: finished | error · die
play    s | after: EVENT, s      when; "+0.8" = after the line before
        who · post, words · changes: post · removes: post · sound
        sign: rings | came | left | muted | held | back | put out
        tells_again: post = the room tells it twice, same number
        net: gone, for: s · stutter: s, for: s · echo of, late
        service: {answers: late s | twice | never | wait s}
        die: part, back: s · hang: part
event   KIND WHAT; KIND = began over stored handed read out back
        perhaps held goes_on stopped told died hung post
        next_step = the next step the agent can still decide about
expect  event with within + of | before | after | words | says | up_to
        count with is · up_to: a number | all | as sent = the last word
        the mock room really sent out, one more or less
every_line  once · right_name · in_order · nothing_added: for all
        lines of the talk. once: a line marked “perhaps already seen”
        may come again
cases   NAME: {change: { … }, expect: [ … ]}
        change   "play:" instead of the list above, "play+:" added to
                 it; a name (post 90817, dana 1) changes only that line
                 lose: "answer to hook 1" · listener: none · hearing:
                 {behind: s} · echo: …, for every room
echo    only the START value of the delay, for each voice. As long as
        there is no echo remover (step 7 of the adapter) the run stands in
        for it: hands the pieces on, and tells this value; from step 8
        it gives the value to the real one
        expect   replaces the one above; missing: the one above holds
catches names of tests in the boxes that this script plays from end to
        end. A check lists every red line that no script and no test
        of its box names
an unknown word anywhere: refused, with the number of the line
```

## Who reads a script, and who compares

```
script.py, class Script
  read(path)       against script.schema.json; an unknown word, a name nobody defined, "after:" something that can't happen:
                   refused, with the number of the line. Two posts of one room with the same words: refused, else nobody could
                   tell in a handed text which one arrived
  cases()          the script itself, then one whole script for each case: change applied, expect replaced if the case has one
  due(event)       what the room has to do now; run_quick jumps there, run_real waits for it
  loses(message)   yes, once, for what stands behind "lose"

expect.py, class Expect
  note(kind, what, at, words)
  result()         one line for each expectation: NAME ok | wrong: expected …, got … ; the form in checks
                   within: at most so much after "of" · before: earlier than · count: exactly · says, words: is in the text
                   an event that never came is "wrong: never", not "not measured"
  read(files)      only in run_real: the events.jsonl of every mock, put in order by their time, then note() for each;
                   all containers have the clock of the same computer. "stored" and "read" are asked of the adapter,
                   what_happened over runner.sock. A file is missing: "not measured", never "wrong: never"
  unseen(tests)    the red lines that no script and no test of its box names
```

## Which message makes which event, so both ways of running mean the same

| event | written down when |
|---|---|
| post, began, over SOUND or net | the room carries it out |
| began, over STEP; next_step | the pretend agent begins it, ends it; may still decide on it |
| began, over thought N | the pretend agent tells began, ended |
| stored POST | the room is asked stored {up_to} that reaches it |
| stored line N, or "stored" counted | a spoken line has its place in “keep every message until read”: asked at the end of the script with what_happened, over runner.sock |
| handed POST or line N | its words are in a text given to the agent: wake, give, listen, or the answer to want, done, go_over. Only named among "older": not handed |
| read POST | the first got with its number, after it was handed |
| back | answer "back" to a want; sentence N: the news "back" reached the agent |
| began, held, goes_on sentence N | i_sound from the voice: began, paused, on again |
| stopped sentence N | the room is asked stop |
| out ROOM · out sentence N | the room has written the post · its last piece has left; up_to = that word |
| perhaps sentence N | the news "perhaps" reached the agent |
| told WORDS | a text given to the agent contains them |
| died, hung PART | the script's own order is carried out |

line N, sentence N, thought N = the N-th in this script, not the number in “keep every message until read”.

## Tests of the talks, the judge and the mock model

| test | tests/ …, or the file | what it looks at |
|---|---|---|
| unknown_word_refused | test_script.py | with its line |
| case_changes_one_thing | test_script.py |  |
| case_replaces_expect | test_script.py |  |
| lost_once | test_script.py |  |
| two_alike_refused | test_script.py |  |
| never_came_is_wrong | test_expect.py |  |
| too_late_is_wrong | test_expect.py |  |
| count_is_exact | test_expect.py |  |
| unseen_is_listed | test_expect.py |  |
| same_answers_twice | mock/model.py | the same script twice → the same answers, letter for letter |
| form_is_read | mock/model.py | recorded questions of each harness → read, and answered in its form |

## Its files

```
adapter-between-agent-and-room/contracts-between-the-parts/tests-of-the-contracts/        the talks, the judge
├─ script.py  script.schema.json     Script: reads, refuses, applies a
│                                    case, says what is due next
├─ expect.py                         Expect: notes what happened,
│                                    compares; the only one that judges
├─ clock.py                          an hour passes in a second
├─ door.py                           MockAdapter: want, done, say,
│                                    start_list, status, stopping
├─ unfriendly.py                     late, twice, never, “wait 30 s”
└─ scripts/
   ├─ cards/                         chat_two, call_group … each name a
   │                                 script uses
   ├─ keep_march.yaml                the first path
   ├─ written_talk.yaml              stage 1: the same people, in writing
   ├─ long_talk.yaml                 stage 5: three people, two agents
   ├─ mhm_or_wait.yaml               the second path, with sound
   ├─ in_one_go.yaml                 command and sentence; a helper
   └─ net_gone_12s.yaml  two_begin.yaml  crash_and_out.yaml
participant-connect-to-agent-harnesses/mock/      harness plugs
├─ agent.py                          MockAgent: thinks 20 s, steps, dies
├─ model.py                          MockModel: answers a real harness
└─ forms/                            messages.py responses.py gemini.py
                                     compatible.py: one for each way
                                     of asking
participant-connect-to-speech-products/ …/mock/     sound plugs: finder, echo, writer,
                                     voice, listener
participant-connect-to-chats-and-calls/python/room_adapters/mock/
└─ plug.py                           room adapters, MockRoom: plays a script
participant-adapter-between-agent-and-room/tests/integration/run_quick.py    the adapter
participant-packages/tests/end_to_end/run_real.py     packages
```

## Classes

- **Script** who does what at which second. An unknown word: refused, with its line
- **Expect** writes down events, compares them with “expect”, says what is missing. It sees only messages, never the inside of the adapter
- **MockRoom** a RoomPlug that reads a Script
- **MockAgent** a HarnessPlug that reads a Script

## Built in this order

| | what | the next step begins when this is green |
|---|---|---|
| 1 | Script, Expect, pretend clock: contracts | the same script twice: the same talk, letter for letter; a wrong word in a script is refused, with its line; an expectation made wrong on purpose is found |
| 2 | mock room, written: “connect to chats and calls” | keep_march can be read and played |
| 3 | mock agent and mock model: “connect to agent harnesses”; mock adapter, unfriendly.py: contracts | thinks, orders steps, in one go or by a helper, ends, dies when told; answers want, done, say; and a pretend model for a real harness |
| 4 | mock sound, voice finder, echo, writer, voice, listener: “connect to speech products” | mhm_or_wait; each piece carries its name, so nobody has to understand it, and noise of its own, so our comparing really has to find an echo |
| 5 | unfriendly mocks: words of the script, contracts | stutter, answer twice, answer late, never answer |

**Finished when:** we put a mistake into the adapter on purpose, one for each red line in the boxes, and at least one script finds each of them.

- **Can start:** right after the contracts, each mock before the real one
- **How:** Script files; our situations from the table become the scripts
- **Checked by:** the same script twice gives the same talk
- **Useful alone?** yes: they find faults in every project
