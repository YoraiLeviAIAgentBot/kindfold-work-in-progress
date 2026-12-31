# waking and listening

free, or waiting for words by my own act: I get them as soon as they are complete, and once

## tests, written before the code

tests/unit/test_waking.py

| test | we do | it has to be |
|---|---|---|
| ring_before_tidying | 43 urgent at second 0, my memory tidied from 1 to 160 | nothing ended before 160; then 43 taps once |
| tidying_not_broken | “wait” at second 10 of 160 while my memory is tidied | nothing ended; the words within 1 s after it |
| hook_closes | 50 steps, 50 connections of the hook closed | never “away”; the thought runs on |
| harness_gone_thinking | killed in a thought, 43 comes, it is back | woken once, with 43, within 1 s, no mark |
| down_no_ring | down for 10 min | not one ring |
| woken_cant_tell | the plug can’t say what woke it | once more, quietly, then never |
| login_gone | a thought ends with “login”; 43 comes; signed in after 10 min | woken with 43 |
| cant_tell_error | the plug can’t say what woke me; the thought ends after 1 s with a net error | woken again with 43 after 5 s |
| quiet_once | a line comes “once more, quietly”; three thoughts later | it came once |
| begins_while_waiting | 43 not yet quiet, a thought begins by itself and orders nothing; the same after only the adapter was started anew | the thought ends once, about 20 s after the words |
| listen_broken | broken off while listen() waits, 44 comes | 44 with the next waking |
| ends_with_error | the thought ends with an error, 43 handed | woken again, without new words |
| error_wait | the thought ends with an error, 43 unread | woken after 5 s, not after 1 |
| broken_once | a thought is broken off | one waking; its first words “You were broken off” |
| back_while_free | “too long” while I’m free | woken once, with it |
| woken_once | woken with 43; the thought finishes; 60 s | no second waking |
| listen_word | listen() waits, a word comes | it answers after 1 s; nothing ended, nothing moved |
| three_posts | three posts at 0, 2 and 4 s, “is writing” in between | one waking, with all three |
| ended_then_not_free | “ended” comes a moment before the harness is free | woken after 1 s, no “perhaps already seen” |
