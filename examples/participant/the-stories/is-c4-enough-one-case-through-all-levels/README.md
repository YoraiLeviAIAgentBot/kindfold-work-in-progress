# is C4 enough: one case through all levels

**The case:** Ada, an agent, is speaking in a call. Alex says: “Wait.” On paper; nothing of it has run.

## Level 1, who is around

Alex → the call → **our system** → Ada.

**Answers:** who takes part, and where our border is.

## Level 2, the programs that run

| | program | what it does here |
|---|---|---|
| 1 | room-program | brings Alex's sound out of the call, straight to 2; and Ada's voice from 5 into it. Sound never passes the adapter |
| 2 | remove-the-agents-own-echo | takes Ada's own voice out of the sound |
| 3 | notice-who-is-speaking | a voice began: tells Ada's voice to pause, at once |
| 4 | detect-an-interruption | says “wants something”, not just “mhm”; then 3 says stop |
| 5 | speak-the-answer-aloud | pauses, then stops, and notes up to which word Ada's sentence went out |
| 6 | speech-to-text | writes “Wait” |
| 7 | adapter | keeps the line until Ada has read it |
| 8 | driver-of-the-harness | wakes Ada with it, if she is free |

**Answers:** what can crash alone, and what goes over between two programs.

## Level 3, the parts inside the adapter

“hold the answer until it is sent” learns: it went out up to word 5 (an example). “keep every message until read” stores Alex's line. “deliver words to the agent” brings Ada both.

**Answers:** which part has which duty.

## Level 4, the files

hearing.py tells voice.py “perhaps”: it pauses → little_listeners.py answers “wants something” → hearing.py tells voice.py break_in: it stops → voice.py tells my_sentence.py: sentence 7 ended, broken in, up to word 5. Meanwhile writing_down.py fills the line in mailbox.py → door_into_me.py hands Ada both.

**Answers:** where a builder begins to type.

## What falls through all four levels

| question | the answer in this case | where it stands with us |
|---|---|---|
| What happens when? | the voice pauses within 0.35 s after “wait” began and stops within 0.9 s; our own limits, not measured | test-conversations, as seconds in a script; as a line of time in seconds.toml, beside this page |
| What if a part dies? | notice-who-is-speaking dies: the voice pauses within 0.2 s, stops within 0.9 s, and Ada is told once that she can't hear | the same script, and “what if” in each folder |
| What exactly does a message say? | break_in carries the room, the voice, the number of the piece of sound, and whether both began together | contracts-between-the-parts |
| How do we know that it holds? | mhm_or_wait.yaml: “mhm” pauses, “wait” stops | tests in every folder |
| Whose folder changes? | a new speech detector changes connect-to-speech-products only | the folders themselves |
| Why like this? | an “mhm” must not cut Ada off | “why” in each folder |

## Result

C4 is good enough as the skeleton: at each level the case found its box. It isn't enough alone: six questions that a builder asks have no place in its four levels. Five of them have a place in our folders. The first one, what happens when, stood only in the scripts; now it has a drawing of its own, a line of seconds.
