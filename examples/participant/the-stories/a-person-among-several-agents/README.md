# a person among several agents

Dana sits between: an agent that should speak up, and one that shouldn’t

## B1 · 21:52:00

Dana comes in, and sees that an agent is there and is listening.

*connect to chats and calls → connect to the room → keep every message until read → show what the agent is doing*

**rule:** allowed? Then a note that wakes nobody

**contract:** came(Dana) · show(listening)

**files:**  telegram/call.py → door_into_room.py → mailbox.py → my_status.py

**gap found by this story:** on a phone nothing shows that a program hears along. Now the start list says what newcomers are told and by whom

## B2 · 21:53:00

Sam and Dana talk with each other. The agent says nothing.

*notice who is speaking → speech to text → keep every message until read → deliver words to the agent → ME*

**rule:** whether it is meant, it judges

**contract:** wake(lines)

**files:**  hearing.py → writing_down.py → mailbox.py → door_into_me.py

**without it:** it answers everything

## B3 · 21:53:20

The agent knows something that matters, but they leave no gap. Dana sees its raised hand.

*hold the answer until it is sent → wait for a gap to speak → show what the agent is doing → connect to chats and calls*

**rule:** no gap for 20 s: back to it

**contract:** say(10) → back · show(wants to say something)

**files:**  my_sentence.py → my_place.py → my_status.py → telegram/call.py

**without it:** its silence looks like nothing to say

## B4 · 21:53:45

It cuts in, short: “One thing: the April copy still exists.”

*hold the answer until it is sent → wait for a gap to speak → speak the answer aloud*

**rule:** said beforehand “may cut in”; the short form first

**contract:** may_start(11) → cut in

**files:**  my_sentence.py → my_place.py → voice.py

**without it:** its worry stays unsaid

## B5 · 21:53:47

Dana begins at the same moment. The agent stops, and Dana talks to the end.

*notice who is speaking → speak the answer aloud → wait for a gap to speak*

**rule:** began less than 0.5 s ago: stop. The agent throws dice, Dana doesn’t

**contract:** collided(11)

**files:**  hearing.py → voice.py → my_place.py

**without it:** both stop, or both go on

## B6 · 21:55:00

“Bye.” Dana leaves. A sentence that waited for Dana doesn’t go into the empty air.

*connect to the room → keep every message until read → hold the answer until it is sent*

**rule:** whoever it answers is gone: back to it, once

**contract:** left(Dana) → back

**files:**  door_into_room.py → mailbox.py → my_sentence.py

**without it:** it talks to somebody who isn’t there

**gap found by this story:** the rule knew only “nobody else left”. Now also “the one it answers has left”
