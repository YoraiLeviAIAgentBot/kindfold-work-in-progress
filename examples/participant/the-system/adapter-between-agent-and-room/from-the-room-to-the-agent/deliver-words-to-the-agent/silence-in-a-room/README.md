# silence in a room

a silence much longer than usual there wakes me, once for each last line

## tests, written before the code

tests/unit/test_silence.py

| test | we do | it has to be |
|---|---|---|
| silence_while_thinking | I answer after 60 s | silence doesn’t wake me |
| silence_phone | a phone sends nothing in a silence | woken once: “I can’t tell” |
| silence_on_hold | a question, then on hold for 60 s; back, nobody speaks | not woken on hold; then once, after the usual time |
| silence_after_cough | a question, a cough, 60 s | woken once |
| silence_late_words | the words come 4 s after the quiet | woken once |
| silence_once | a question, 60 s of silence | woken once |
| silence_room_gone | the room is over meanwhile | not woken by silence |
