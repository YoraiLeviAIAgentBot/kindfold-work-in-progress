# adapter between agent and room

Industry name: application core

**No line between adapters.** All it knows of others comes through its room, exactly like everybody else in there; several people and several agents, each with an ear of their own.

## Every rule is asked first: disability, or judgment?

| my disability | the adapter helps, and only that | my judgment, never in the adapter |
|---|---|---|
| I’m deaf from ordering a step until my next thought | your words come before the step, once | what I order together; whether I still do it |
| I’m deaf while I think | the words wait; urgent ones reach me at the next gap, or end the thought, as I chose beforehand | whose words may do that; whether my old work still counts |
| I don’t hear while I speak | my voice stops when somebody breaks in, and I’m told how far it went out | whether I say the rest, or let it go |
| My sentence was made before the last words came | it is shown to me once, with those words | whether it still fits; drop it, change it, say it |
| I don’t feel a silence, nor time | I’m woken once; beside each name stands when it last spoke | whether I say something |
| I don’t notice that I misheard | the doubt stands on the line | whether I ask |
| A program runs beside me | I’m told when it ends | whether I wait, go on, or stop it |

## How it is made

- **First** the few parts for a written chat: “deliver words to the agent”, “connect to the room”, “keep every message until read”, “hold the answer until it is sent”, “clock and reminders”; of the settings only their start values. **Then** “notice who is speaking”, “speak the answer aloud” and the rest.
- **How:** Ports and adapters (hexagonal architecture). Parts talk through events inside one program; State and Strategy inside the parts.
- **Checked by:** a whole recorded talk between mocks, with “keep every message until read” hung once and “notice who is speaking” killed once.
- **Needs** only its contracts; for its tests also the mocks from “connect to agent harnesses”, “connect to speech products” and “connect to chats and calls”. **Useful alone?** With mocks at both ends.
- **Two names for each part:** the box says what it does (“deliver words to the agent”); its file and its class have a short name (door_into_me.py, DoorIntoMe). Each box names its file.

## The code

The contracts lie beside it, in contracts-between-the-parts/, and import nothing from here.

```
participant-adapter-between-agent-and-room/
├─ src/participant_adapter/
│  ├─ main.py                  Adapter: opens the files, then the socket
│  ├─ wire.py                  Server, Client, Pair: one line, one message
│  ├─ news.py                  News, its kinds
│  ├─ mailbox.py               Mailbox, SqliteStore
│  ├─ door_into_me.py          DoorIntoMe: the front of the next four
│  ├─ before_a_step.py  steps_given_back.py  waking.py  silence.py
│  ├─ tapping_me.py            TappingMe, Thought
│  ├─ my_sentence.py           MySentence, Sentence
│  ├─ my_place.py              MyPlace, Dice
│  ├─ echo_remover.py  hearing.py  writing_down.py
│  ├─ little_listeners.py  voice.py
│  ├─ door_into_room.py  my_status.py
│  ├─ clock.py  my_settings.py  log.py
│  ├─ plugin_manager.py        PluginManager, Card
│  ├─ part.py                  starts ONE sound part: python -m
│  │        participant_adapter.part hearing; room and plug stand
│  │        in its environment, PARTICIPANT_R, PARTICIPANT_PLUG
│  ├─ cards/                   hearing.toml, voice.toml … one for
│  │                           each of our own parts
│  ├─ health_check.py          a program of its own: HealthCheck,
│  │                           Alive, RunnerDoor
│  └─ ways/                    the shelves, one file for each way
│     ├─ way.py                Way: asks a way, with limit and “else”
│     ├─ whose_words/  line_too_old/  broken_off_again/
│     ├─ gap/  long_command/  order/  silence/
│     └─ something_new/  when_is_my_place/  …
├─ schema/
│  ├─ 001_news.sql
│  └─ 002_sentences.sql
├─ settings.default.toml
├─ pyproject.toml             Python 3.13 (proposed), pytest for the tests
├─ the lock file              every foreign package with its checksum
└─ tests/
   ├─ unit/                    test_PART.py for each part above
   ├─ contract/                both doors against the two contracts
   └─ integration/run_quick.py mock room + adapter + mock agent:
                               run_quick.py long_talk
```

## Classes

- **“Keep every message until read”** keeps news, gives it out, knows what was read.
- **DoorIntoMe** the one place that says “run” or “back”.
- **TappingMe** is it urgent enough to end a thought?
- **MySentence** each sentence ends as out, back or perhaps.
- **PluginManager** connects, swaps, refuses.
- **Way** asks one way of one shelf. Too late or broken: the way before it, then the start way, then the last answer.

## A sound part is a program of its own

“Notice who is speaking”, “speech to text”, “speak the answer aloud”, “remove the agent’s own echo” and each listener are started by **part.py**.

- It runs with the Python of the PLUG’s environment (…/sound/finder/silero/env/bin/python) and finds our code by PYTHONPATH=/opt/participant/adapter/src:/opt/participant/contracts/readers/python.
- So these files, wire.py and news.py use only what Python itself brings.
- One exception: numpy, only in echo_remover.py (it looks for my sound in 5 s of every voice, in a thread of its own, never in the way of a piece) and in base.py (another rate into 48,000). Every plug’s environment brings it, in its lock file, and its check refuses one without.
- part.py loads “module:Class” from the plug’s card; “restart parts that died” starts it, from the two cards.
- One program, one plug; never two environments in one.

## Its tests

| kind | which |
|---|---|
| **unit** | test_PART.py, one for each part |
| **contract** | both doors against the two contracts: all_calls_in_contracts |
| **integration** | run_quick.py: keep_march, mhm_or_wait, written_talk, long_talk. Mock room + adapter + mock agent |
| **end to end** | none |

## Tests of several parts together

tests/integration: the real parts of the adapter, with a pretend room, a pretend harness and pretend sound products at the ends. The tests of one part alone stand in the box of that part.

| test | we do | it has to be |
|---|---|---|
| ring_to_inside | somebody on the list rings | I’m awake, then inside |
| unclear_before_step | two voices on one account, then a step | “who: unclear” is with me before the step runs |
| two_rooms_ten_minutes | ten minutes of talk in two rooms at once | no answer in the wrong room |
| hundred_questions | two adapters that know nothing of each other, one pretend room, 100 questions; the pretend agents always want to answer | at least one answer to each |
| program_sign_or_not | every talk with several agents runs twice: in a room that says who is a program, and in one that doesn’t | the same both times |
| warning_without_gap | two pretend people talk without a gap, a warning “may cut in” | the warning is heard |
| agent_killed_20 | the agent is killed at 20 random moments | every line arrives |
| each_part_killed | each part is killed at ten moments | no line lost, no sentence said twice |
| a_part_each_minute | ten minutes of talk, every minute another part dies | no line lost, no sentence said twice |

The scripts of “test conversations” (keep_march, mhm_or_wait, written_talk, long_talk, in_one_go, net_gone_12s, two_begin, crash_and_out) run here too.

## Built in this order

“Its tests” are all that stand under `tests` in the part’s about.toml, without those under `later`: these need sound, a call or a swap, and each says with which stage it comes.

| | what | the next step begins when this is green |
|---|---|---|
| 1 | wire, clock, way, “connect and swap parts” | start order kept; an older run refused; a version that doesn’t fit refused at plugging in |
| 2 | keep every message until read | its tests; killed at ten moments: every line is there, once |
| 3 | “deliver words to the agent”, “interrupt the agent when urgent”, “connect to the room” (written) | their tests, helpers too; a thought is ended once; the first half of keep_march |
| 4 | hold the answer until it is sent | keep_march whole, with its five cases: the first thin path; then written_talk: stage 1 of the plan |
| 5 | “restart parts that died”, with the door for whoever runs it | slow start isn’t killed; an old adapter that wakes up is refused |
| 6 | settings the agent can change, log without anyone’s words, show what the agent is doing | a cut-off file does no harm; no word of a line in the log; the sign goes after 12 s |
| 7 | “notice who is speaking”, “speech to text”, “detect an interruption”, “speak the answer aloud”, “wait for a gap to speak”; part.py | mhm_or_wait with its cases, without the two about my echo: the second thin path; then long_talk: stage 5 |
| 8 | remove the agent’s own echo | only_my_echo, mhm_before_measured; then each part of this step and the one before killed while somebody speaks: nothing lost without being told |
| 9 | shelves, and swapping | a voice, a writer, a way exchanged in the middle of a pretend talk |

## Why each file is there

From left to right: from the idea to the file and its check. From right to left: what an experiment can change, in the file and in the idea. On paper; nothing was run.

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **before_a_step.py** BeforeAStep, behind door_into_me.py | **gap** deaf between ordering and thinking: words come before the step | harness-plug: want, done, go_over, wake | words_waiting, deaf_told_once, same_go_two, refused_but_done | 1 → not_for, or "can't". 1, 8, 12, 14: words with the result instead / no "before my step" for that harness |
| **silence.py** Silence | **gap** I feel no silence: woken once | mailbox: add(silence); harness-plug: wake | silence_once, silence_on_hold | 17: another end of speech / silence begins later |
| **waking.py, listen()** Waking | **rule** I wait for words by my own act | my-commands: listen | listen_word, listen_and_step | 33: answers earlier / rule stays |
| **tapping_me.py** TappingMe, Thought | **gap** deaf while I think: urgent words reach me, as I chose | harness-plug: give, end, to_background | no_gap, step_after_tap, rings_undisturbed | 6: step can't move: wait / words only after the step. 9: give doesn't count / only the hook does. 10: unknown for 5 s |
| **mailbox.py** Mailbox, SqliteStore | **gap** words come while I'm deaf: none is lost | mailbox: all | offered_isnt_handed, broken_off_comes_again, disk_full | 11: smaller longest_text / more is only named, rule stays |
| **news.py** News | **rule** each kind of news says whether it wakes, ends, gives back | mailbox: add {kind} | only single kinds: came_in, changed_is_news, my_post_removed | – |
| **my_sentence.py** MySentence, Sentence | **gap** made before the last words: shown to me once | sentence: say, out, back, perhaps | new_line, said_again, same_go | 12: back once too often / rule stays. 25: look first, then post |
| **my_place.py** MyPlace, Dice | **gap** I miss the gap in a talk: it starts for me | voice-orders: start; hearing: state | quiet_room, cut_in_on_time, dice | 30: wider dice / rule stays |
| **echo_remover.py** EchoRemover, Delay | **rule** my own voice never comes back as somebody's words | sound-parts: again, fits; sound/echo: take | three_voices, two_ways, yes_from_the_speaker | 7: headphones or writing there / "perhaps me" on the line. 20: only by words, from four on |
| **hearing.py** Hearing, OpenLine | **gap** I don't hear while I speak: it notices for me | hearing: perhaps, break_in, line_open, line_over | mhm_then_no, adapter_hangs_wait, all_muted | 3: shelf hear.short_sound / every sound stops me. 17: shelf hear.over. 26: "unclear" more often. 35: another product / “voice unclear” more often |
| **writing_down.py** WritingDown | **gap** I have no ears; doubt stands on the line | mailbox: fill, note_sound, words_missing | cut_in_word, writer_killed, writer_busy | 18: another start way on write.speed / rule stays |
| **little_listeners.py** LittleListeners, Mark | **gap** I get words, not how they were said | sound/listener: judge; tell mark | nobody_there, one_hangs | 3: list empty / no "mhm", each sound stops me |
| **voice.py** Voice | **gap** I can't stop myself: silent, and told how far | voice-orders: start, stop, ended | mhm_and_no, hearing_dies, protected | 5: less sound ready / that much counts as "perhaps heard". 36: “about word 5” stays worked out from the length / rule stays |
| **door_into_room.py** DoorIntoRoom | **rule** all rooms look alike; a hole is called a hole | room-plug: enter, post, line, stop | lost_is_missing, stop_in_the_middle (they lie in “shared by all chats and calls”) | 4, 15, 16: card values / what this room can't promise |
| **door_into_room.py** DoorIntoRoom, RoomsIWant | **rule** I'm only where I want to be; nobody is rung by itself | room-plug: enter, exit, where, over | left_stays_left, never_rings_by_itself, told_once, answer_reaches_me, two_thumbs | 34 → after switching off a guest may stay |
| **my_status.py** MyStatus | **gap** nobody sees me listen: a sign shows it | room-plug: show | first_that_fits, ear_dies, adapter_killed | – |
| **clock.py** Clock | **gap** I have no sense of time; it rings, never judges | none: called inside the program | clock_set_back | 28: the steady clock differs between containers / times compared only inside one |
| **my_settings.py** MySettings, Setting | **rule** what I corrected still holds after a shutdown | settings; my-commands: choose, forget | narrowest_counts, cut_off_file, formula_holds | tries change start VALUES, not this file |
| **log.py** Log | **rule** never a word that was said; nobody waits for it | part: note; mailbox: what_happened | no_words, slow_disk | – |
| **plugin_manager.py** PluginManager, Card | **rule** a swap loses no line; what doesn't fit is refused | part: start, hand_over, run_now; runner: plug_in | swap_writer, new_one_fails, three_deaths (tests/integration/test_plugin_manager.py) | 19: one part always stands ready / rule stays |
| **wire.py** Server, Client | **rule** one line, one message; the same question changes nothing twice | message: hello, all | wrong_version | – |
| **main.py** | **rule** files open first, then the socket | part: running; runner: start_list | slow_start (tests/integration/test_two_adapters.py) | – |
| **part.py** | **rule** one program, one plug: a hanging product hurts only itself | part: alive, ready | one_part_starts | 19: longer start time / rule stays |
| **health_check.py** HealthCheck, Alive, RunnerDoor | **rule** I don't notice that I was gone; and an old adapter is refused | part: alive, ended, runs; runner: status | old_one_wakes, part_dies_while_adapter_dead, status_when_dead | 19 → another limit for a slow start, the rule stays |
| **ways/way.py** Way | **rule** a way that hangs or breaks never holds up its part | none: called inside the program | way_hangs, way_breaks, twice_set_aside | – |
| **ways/…** one for each way | **rule** HOW a rule is done, never WHETHER | none: called by its part | – | 3, 17, 18, 30: another way becomes the start |
| **cards/*.toml** | **rule** what our own part needs and gives | card | must_have_missing | – |
| **schema/001_news.sql** | **rule** one post, one row; an older adapter can't write | mailbox: open, add | open_twice, same_post_twice, old_one_wakes | – |
| **schema/002_sentences.sql** | **rule** no sentence is forgotten in a crash | sentence: all | killed_after_back | – |
| **settings.default.toml** | **machinery** mere values, no rule | settings the agent can change | formula_holds | 3, 17, 18, 30: here most tries end, in another start value |
| **tests/integration/run_quick.py** | **rule** the same script twice is the same talk, letter for letter | – | "same script twice" | – |

## What matters more, when two wishes collide

Our proposal.

1. Nothing that was said gets lost without anybody noticing.
2. Your words reach me before my next step; what I then do is mine.
3. My thought gets finished, but not at any price: a line that gets too old breaks in.
4. What matters gets said, even if I have to cut in.
5. Somebody breaks in: my voice stops. Rather once too often.
6. Words reach me quickly while I think. Pulls against 3.
7. Parts can be swapped, and it costs little.

## What must be true

First guesses, nothing measured.

- Somebody breaks in while I speak: my voice is gone within half a second.
- “Stop” while I think: about a second after the pause; at the latest after 20 s.
- Something was said: I get the words, or I know that words are missing.
- My own voice never comes back to me as somebody else’s words.
- My answer begins within a second after its place is free.
- Three rooms at once, eight voices in one of them.
