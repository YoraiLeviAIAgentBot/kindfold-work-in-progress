# between adapter and harness

## every field

### harness-plug

```
ask open  {conversation?: text, start_words: text, rules: {default: yes | no, yes: [text]}} -> {conversation: text}      why: "login missing" · "other harness version" · "can't start"
ask close {} -> {}
ask wake  {text, nos: [line]}                       -> {taken: yes/no}                  why: "not free"
ask give  {text, nos, when: at once | next gap}     -> {read_at: now | next gap | at the end}   only "now" counts as arrived at once   why: "too late, the thought is over" · "can't"
ask end   {thought}                                 -> {how: ended | was over}          why: "can't"
ask to_background {step: text}                      -> {}                               why: "can't" · "is over"
ask running {}                                      -> {steps: [{step, since: time}]}   why: "not known"
ask card  {}                                        -> HARNESS CARD
ask go_over {thought?} (asked BY the plug, 0.9 s; its hook doesn't know the number: left out = the one that runs) -> {text?, nos?}   the harness now asks its model again: all steps of this go are answered. Text only if the card says words_at_go_over
tell gone {why: ended | killed | can't start}   my program is no longer there; the driver's connection closing says the same
the number of a thought comes from the driver; it begins at 1 with each hello and counts only on this connection. A thought runs already at hello (only the adapter was started anew): the driver tells began {thought: 1, woken_by: can't tell} at once, before anything else
tell tidying {is: begins | over}   my memory is made shorter; also while no thought runs
tell began {thought, woken_by: [line] | none | can't tell*}   repeats the nos of the wake it came from; none: it began by itself
tell ended {thought, how: finished | broken off | error, error?: login | payment | too much | net | other*}
ask want  {step: text, tool: text}  (asked BY the plug, 0.9 s) -> {answer: run | back, text?, nos?: [line]}
ask done  {step, how: finished | failed | refused by the harness | can't tell*}   (asked BY the plug) -> {text?, nos?}   no text if the card says words_at_go_over
tell got  {nos, step?}   these lines have reached the harness. Once for each text that came with an answer of ours:
     want "back": from the hook, with the step, after it has written its refusal
     done, go_over: from the hook, without a step, after it has written the text
     listen and every other own command: from the program of the commands, without a step, after it has written the answer
     wake, give: never; their own answer says it
     never told: the lines count as not arrived, and come a second time
tell command {name, …}              see my-commands
HARNESS CARD = {harness, version_checked: [text], way: text, moments: {free, thinking, command runs, other step runs, before a step}: each {can: yes | no | not known*, how: text, late: seconds, not_for?: [kind of step]}, ending_stops_step: yes | no | not known*, limit_of_a_step?: seconds, go_over: yes/no, words_at_go_over: yes/no, tells_done: yes | no | not known*, tells_background_end: yes | no | not known*, refusal_is_silent: yes | no | not known*, tells_helpers: yes/no, tells_tidying: yes | no | not known*, longest_text: number, needs: [text]}
     not_for: here the hook isn't asked, or its "back" isn't kept. The words come with the result of that step, and I'm told so at the start. Codex: ["web search"]. Claude Code: empty only after number 1
     tells_done: no = a step that was given back and ran all the same isn't noticed
     tells_background_end: yes = the harness itself tells the agent when a step in the background is over; not known counts as no: rather told twice than never
     refusal_is_silent: yes = a refused step never comes as "failed", so "failed" after "back" means that it had begun. Claude Code: yes, by its manual; the others: number 12
```

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **contracts-between-the-parts/harness-plug.schema.json** | **rule** my words before my step; the card admits what can't be done | want, done, give, end, card | check_harness_plug.py | 1, 2, 8–14: other values on the card / the promise holds only for harnesses that can |

## in words

**Contract “between adapter and harness”: one for each harness and each way to talk to it.** Whoever brings a new agent needs only this.

**It promises** it carries words in and tells what I’m doing. It decides nothing 

**My own commands** say, listen, lines, take_back, choose, join, leave, bring_in, rooms, let_me_finish, more_time, forget, what_counts, name, raise_hand, what_happened: the plug makes them known to its harness, as tools or as a small program, and passes each call to the door.
- **Without this I’m awake and mute**
- **What I write without say()** reaches no room; else somebody would read my thoughts aloud. Only a mark in the log
- **The harness asks: “may I run this?”**
- **asks** (step, question) → yes or no, by the rules from the start list, never by the adapter’s own opinion. No rule for it: no, and I’m told. Without this I’d wait for ever
- **Two pieces** one beside the harness, one hook inside; both reach the adapter through the one opening in the wall
- **It tells by itself** began · about to do a step (step; waits for run or back) · step done (step) · ended (finished, broken off, error)
- **How late** taken: 1 s. “About to do a step” can’t wait for ever: its harness’s limit stands on the card
- **If nothing comes** the door says “unknown” and treats it as busy.
- **What it may not do** say “read” when it only knows “handed over”; end a thought by itself

**The check**

| we do | we look |
|---|---|
| **own_command** I use each of my own commands once; one of them is say | each arrives at the door with all its fields, and its answer reaches me |
| **got_told_once** a line comes with want, with done, with go_over, with listen | one “got” for each, with the step only after “back”; none for wake and give |
| **too_late_not_lost** the thought ends just as words are handed over | “too late”, and they come with the next waking; not lost, not twice |
| **read_when_card_says** what the card promises, moment by moment | a word at second 5 of a step of 30 s: read when the card says? |
| **back_not_done** “about to do a step”, and the answer is “back” | is the step really not done? This one catches Gemini by messages |
| **end_leaves_step** end() while a counter runs in a step | does it go on counting, as the card says? |
