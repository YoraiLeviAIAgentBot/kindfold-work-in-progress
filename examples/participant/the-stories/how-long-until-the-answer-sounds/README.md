# how long until the answer sounds

Alex asks: “Which folder?” The room is quiet afterwards. When does Ada's first sound come? The numbers are the limits of our test talk, with the start values. Nothing is measured.

| what | limit in the test talk | where it stands |
|---|---|---|
| from the last sound until Ada has the words | 3 s | long_talk.yaml |
| Ada wakes and thinks | hers, no limit | none of our parts can shorten it |
| the voice gets the first 2 s of sound ready | 1 s | speak the answer aloud |
| the dice, so that two agents don't begin at once | 0.2 to 1 s | wait for a gap to speak |
| the first piece goes out | 0.1 s | speak the answer aloud |
| **our share, several in the room** | **5.1 s** | 3 + 1 + 1 + 0.1 |
| **our share, only two, and the room says so** | **4.1 s** | 3 + 1 + 0.1; no dice |

**Why it matters:** each limit looks fine in its own folder. Only the sum says what Alex notices, and five seconds is long in a talk. No test asks for the sum yet. Proposed: `answer_sounds_in_time`, with Ada's own time taken out.

**Where time could be saved**

| idea | saves | what speaks against it |
|---|---|---|
| hand the words over at once, not within a second | up to 1 s | it is only a margin in the test; a real run will show whether it is needed |
| no dice where only one other is there | up to 1 s | nothing: whoever has just finished doesn't answer as well. If both do begin, both stop, and from then on the dice are thrown. On a phone they stay: two may share one line. Now in “wait for a gap to speak” |
| throw the dice while the voice gets ready | up to 1 s | turned down: they work only when thrown after the last moment both have in common, and “the voice is ready” is that moment |
| end a line sooner than after 0.8 s of quiet | a part of it | whoever pauses to think gets cut in two |

**It can take longer:** a slow speaker's line counts as over only after up to 2 s; a big voice that several agents share can keep Ada waiting in its queue.
