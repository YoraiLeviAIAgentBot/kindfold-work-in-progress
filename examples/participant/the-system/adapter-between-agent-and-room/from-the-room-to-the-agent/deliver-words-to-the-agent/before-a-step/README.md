# before a step

no step of mine runs while there are words I haven’t been told; each word holds a step back once

## tests, written before the code

tests/unit/test_before_a_step.py

| test | we do | it has to be |
|---|---|---|
| nothing_new | a step, nobody spoke | run |
| words_waiting | 43 unread, a step | back once, with 43; ordered again: run, whatever it is |
| own_say_passes | 43 unread, say() | run |
| open_then_words | 43 still being spoken, a step; then its words | back “speaking since …”; later back with the words; then run |
| given_isnt_read | 43 is put in while I think, then a step with say() | the sentence comes back with 43 |
| moved_step_ends | a step was moved, I’m free, it ends; once with tells_background_end: yes, once not | yes: nothing from us. Else woken once, with how it ended |
| step_fails | a step fails, 43 is urgent | 43 comes with its result |
| step_refused_by_harness | no “done” ever comes | the next go starts clean |
| go_over_empty | a go ends, nothing new | no text |
| result_same_go | a harness without a hook before a step: a command and say() in one go, 43 with the result | the sentence comes back with 43 |
| same_go_two | a command and say() in one go; the command’s answer is complete before say() asks | both come back |
| helper_go_over | a helper’s go ends between my command and my say() | my sentence still comes back |
| with_result | a harness without words at go over; 43 comes during a step | 43 stands beside its result; nothing refused, nothing ended |
