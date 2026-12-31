# a person talks with an agent

One evening: what Sam notices, and below it, after “Me”, what the agent notices

## A1 · 21:46:20

Sam says: “Please clear out the photos of March.”

**Me:** I’m free, and then I’m woken with these words.

*connect to chats and calls → remove the agent’s own echo → notice who is speaking → speech to text → keep every message until read → deliver words to the agent*

**rule:** free, the line is complete, 1 s quiet: wake

**contract:** open · quiet · fill · wake(lines)

**files:**  telegram/call.py → echo_remover.py → hearing.py → writing_down.py → mailbox.py → door_into_me.py

## A2 · 21:46:24

Sam sees that the agent is thinking, and so knows: it has heard me.

**Me:** I think. From now on I’m deaf.

*deliver words to the agent → show what the agent is doing → connect to chats and calls*

**rule:** the door says each second what I’m doing

**contract:** show(busy)

**files:**  door_into_me.py → my_status.py → telegram/call.py

**without it:** Sam asks “are you there?”

## A3 · 21:46:40

The agent says: “I’m copying March first, then I’ll delete it there.” The copy already runs.

**Me:** Before my hand moves I’m asked: is there anything new? No: it runs.

*connect to agent harnesses → deliver words to the agent → hold the answer until it is sent → wait for a gap to speak → speak the answer aloud → text to speech products → connect to the room → connect to chats and calls*

**rule:** a gap: speak

**contract:** say(…) → 7 · may_start(7) → now · play

**files:**  hook/main.go → door_into_me.py → my_sentence.py → my_place.py → voice.py → text-to-speech-products/bluetts/plug.py → door_into_room.py → telegram/sound_out.py

## A4 · 21:46:42

Sam cuts in: “No, wait.” The agent’s voice pauses at the first sound and doesn’t begin again.

**Me:** My voice is stopped for me; I couldn’t have done it.

*notice who is speaking → detect an interruption → speak the answer aloud*

**rule:** paused for somebody: stays quiet

**contract:** perhaps · judge → wants something · break_in

**files:**  hearing.py → little_listeners.py → voice.py

**without it:** it talks on over Sam

## A5 · 21:46:44

Sam goes on: “Keep March. April can go.”

**Me:** The rest of my sentence is with me again: five words went out.

*notice who is speaking → speech to text → keep every message until read → hold the answer until it is sent*

**rule:** the rest of its sentence goes back to it

**contract:** fill(43) · back with you (7, up to word 5)

**files:**  hearing.py → writing_down.py → mailbox.py → my_sentence.py

**without it:** half a sentence counts as said

## A6 · 21:46:48

The copy takes minutes, and the agent answers Sam all the same.

**Me:** I get the words while the copying goes on.

*interrupt the agent when urgent → deliver words to the agent → connect to agent harnesses*

**rule:** first the step to the background, then the words

**contract:** to_background(copy) · done → 43

**files:**  tapping_me.py → door_into_me.py → hook/main.go, driver.ts

**without it:** Sam waits until the copy is done

## A7 · 21:46:54

The agent: “Okay, March stays. Shall I delete April?”

**Me:** The deleting is back with me, not done. **I decide** ; no part does that for me.

*deliver words to the agent → hold the answer until it is sent → wait for a gap to speak → speak the answer aloud*

**rule:** the deletion came back to it, not done

**contract:** want(delete) → back · say(8)

**files:**  door_into_me.py → my_sentence.py → my_place.py → voice.py

**without it:** March is gone

## A8 · 21:46:58

Sam says: “Yes, but only”, and the phone loses the net.

**Me:** I see: “cut off”. Half a yes is no yes.

*connect to chats and calls → connect to the room → notice who is speaking → speech to text → keep every message until read*

**rule:** no pieces from one voice while its line is open: the line ends, “perhaps cut off”; the room says gone: “cut off”

**contract:** voice {state: gone} · fill(44, words) · mark(44, “perhaps cut off”)

**files:**  telegram/call.py → door_into_room.py → hearing.py → writing_down.py → mailbox.py

**without it:** half a yes counts as a yes

**gap found by this story:** “no sound” was asked only for the whole room; one silent net looked like a finished sentence. Now asked for each voice

## A9 · 21:47:05

Sam talks on, and nobody hears it.

**Me:** Nothing yet; it is noted. Nobody knows when the gap will end.

*connect to the room → keep every message until read*

**rule:** impossible: the sound never arrived. The gap is known, its content isn’t

**contract:** add(couldn’t hear, from …)

**files:**  door_into_room.py → mailbox.py

## A10 · 21:48:10

Sam is in again. The agent says: “You were gone for a minute. The last I heard was: yes, but only.”

**Me:** I’m woken: they’re back, and something fell into the gap.

*connect to chats and calls → connect to the room → keep every message until read → deliver words to the agent → hold the answer until it is sent*

**rule:** coming back wakes, if something fell into the gap

**contract:** news “couldn’t hear”: Sam, from … to … → wake

**files:**  telegram/call.py → door_into_room.py → mailbox.py → door_into_me.py → my_sentence.py

**without it:** silence, and Sam thinks it is broken

**gap found by this story:** coming back woke nobody. Now it does when a line was cut off or a sentence of the agent’s went out meanwhile

## A11 · 21:48:20

Sam: “Only the blurred ones.” The agent does it, says so, and Sam hangs up.

**Me:** The copy is done, that wakes me; I look whether March is really there. The unread lines still reach me.

*connect to agent harnesses → keep every message until read → deliver words to the agent → connect to the room*

**rule:** the room is over: unread lines still reach it

**contract:** done(copy) → add(step ended) → wake · left(Sam) · leave()

**files:**  hook/main.go, driver.ts: done(copy) → mailbox.py: step ended → door_into_me.py · door_into_room.py
