# what happens in every chat and call

Told once here; the rooms say “as everywhere” and mean these. Each test has a name and one place; here stands only what it is for.

## The first words

### My disability:

I’m not there by myself, somebody has to wake me. I see nobody. I’m deaf while I think. From outside I look dead.

### Solved, the same in every room:

Only people on the list wake me; whether I go in is my choice. The name is that of the microphone or account, never of a face. A line opens before its words exist; “keep every message until read” keeps it; I’m woken when it is complete. My status says it without a word.
- *connect to chats and calls → connect to the room → keep every message until read → deliver words to the agent → connect to agent harnesses → show what the agent is doing → notice who is speaking → remove the agent’s own echo → speech to text*

### The steps, told once:

- **I’m asked:** Sam asks for something. The line is kept, and the agent is woken when it is complete. open → quiet → fill → wake  
  *notice who is speaking → speech to text → keep every message until read → deliver words to the agent → connect to agent harnesses*
- **I answer:** The agent answers when nobody speaks. say → may_start → play  
  *hold the answer until it is sent → wait for a gap to speak → speak the answer aloud → connect to the room*
- **three posts, one wish:** Three short posts are one wish. Then the agent is woken. add · 1 s of quiet, and nobody is writing; 5 s at most → wake  
  *connect to the room → keep every message until read → deliver words to the agent → connect to agent harnesses*
- **one post:** The agent answers with one post. say → post → written (number)  
  *deliver words to the agent → hold the answer until it is sent → connect to the room*
- **the agent begins:** The agent itself wants to reach somebody, by its own act, and only who may be rung. join(room, ring: who) → ringing · busy · no answer · inside  
  *ME → deliver words to the agent → connect to the room → connect to chats and calls*
- **it brings somebody in:** It brings somebody into the room it is in: another person or another agent, it makes no difference. Who may be brought in is set by whoever runs it. bring_in(room, who) → asked · inside · can’t  
  *ME → deliver words to the agent → connect to the room → connect to chats and calls*

### Its tests, and where they lie

- a stranger rings: nobody is woken · `stranger_rings`, connect to the room
- enter gives inside, waiting or refused, for each room · `enter_answers`, check “between adapter and room”
- it rings, I’m awake, I’m inside · `ring_to_inside`, adapter, integration
- no name given: “voice 1”, never a guess · `unknown_voice`, notice who is speaking
- each room says honestly what its names are · `cant_is_never_yes`, check “between adapter and room”
- a pause of 0.6 s in a sentence: still one line · `pause_in_sentence`, notice who is speaking
- the writer says “words”, “only a sound” or “missing”, never nothing · `never_nothing`, check “speech to text products”
- killed after “stored”, started again: the line is there · `adapter_started_anew`, keep every message until read
- “keep March” reaches me before my next step · `keep_march`, test conversations
- the adapter dies: the room takes the sign off after 12 s · `sign_goes_by_itself`, connect to chats and calls, base
- a room without signs says “no such thing” · `no_such_sign`, show what the agent is doing

### To be tried first, others’ software:

Try 22 (Discord), 17 (finder), 18 (writer).

## You interrupt

### My disability:

I can’t hear while I speak. My hand moves although I don’t know the words. I believe I said all of it.

### Solved, the same in every room:

“Notice who is speaking” stands beside me: pause, ask a listener, go on. Quiet at once and staying quiet; the copy goes to the background; the deleting comes back to me with the words. “Went out up to word 5”; the rest comes back to me.
- *hold the answer until it is sent → wait for a gap to speak → speak the answer aloud → notice who is speaking → detect an interruption → keep every message until read → interrupt the agent when urgent → deliver words to the agent → connect to agent harnesses → ME → connect to the room*

### The steps, told once:

- **“mhm”:** “Mhm”: the voice stops for a moment and goes on. perhaps → judge → nothing  
  *notice who is speaking → detect an interruption → speak the answer aloud*
- **“no, wait”:** “No, wait.” The voice stays quiet; the running copy goes to the background. break_in · to_background  
  *notice who is speaking → speak the answer aloud → interrupt the agent when urgent → deliver words to the agent → connect to agent harnesses*
- **the step comes back:** The ordered deleting comes back to the agent, together with the words. want(delete) → back  
  *deliver words to the agent → connect to agent harnesses → ME*
- **a change is a “no, wait”:** That is a “no, wait” like any other: the deleting comes back, a finished answer too. changed(43) · want(delete) → back  
  *keep every message until read → deliver words to the agent → connect to agent harnesses → hold the answer until it is sent*
- **broken off three times:** Sam talks on, and the agent’s thought is broken off for the third time. It reads: “third time, 70 s lost”, and says before the next one: “Let me finish, 80 seconds.” let_me_finish(80 s), asked by itself  
  *interrupt the agent when urgent → deliver words to the agent → ME → settings the agent can change*

### Its tests, and where they lie

- “mhm”, half a second, “no, wait”: paused, on, paused, stopped · `mhm_then_no`, notice who is speaking
- a listener that hangs: an answer after 0.6 s all the same · `one_hangs`, detect an interruption
- a talk with twenty “mhm”: how often did I stop for nothing? · try 3, listener
- new words, then a step: it comes back once, with them; ordered again it runs · `words_waiting`, deliver words to the agent
- “back” means really not done · `back_not_done`, check “between adapter and harness”; the real one: try 1
- “keep every message until read” hangs: my voice stops all the same · `direct_ways`, connect and swap parts
- pieces turned into words, at ten different places · `pieces_to_words`, speak the answer aloud
- stop, up to piece n, within 0.1 s · `stop_in_the_middle`, “shared by all chats and calls”; for each real room `silent_after_stop`, check “between adapter and room”

### To be tried first, others’ software:

**The riskiest guess:** “mhm” or “no”, several voices on one mixed phone line: try 3 (listener). Then 7 (echo), 6 and 1 (“shared by all harnesses”), 5 (“shared by all chats and calls”), 23 (phone).

## Several people on one line

### My disability:

I’d take Lea for Sam.

### Solved, the same in every room:

The line is cut where the voice changes; the second voice loses the name.
- *speech to text → notice who is speaking → keep every message until read → ME*

### The steps, told once:

- **the line is cut:** The line is cut where the voice changes. The second voice gets no name. two_voices → open(44, voice 2)  
  *speech to text → notice who is speaking → keep every message until read*
- **“was that you?”:** Before something that can’t be undone the agent asks: “Was that you, Sam?” “who: unclear” stays on the line  
  *ME → hold the answer until it is sent*
- **a name for a voice:** Lea says: “Lea here.” The agent ties the name to the voice; from then on the line says “Lea, by her own word”. The ear is swapped: the tie is gone, and it is told. name(voice 2, “Lea”)  
  *ME → notice who is speaking → keep every message until read*

### Its tests, and where they lie

- two voices on an account with a name: the name is not carried over · `two_voices`, notice who is speaking
- before something that can’t be undone I see “who: unclear” · `unclear_before_step`, adapter, integration

### To be tried first, others’ software:

Try 26 (“shared by all chats and calls”).

## People on different lines

### My disability:

One pile of words, and I answer in the wrong room. I don’t feel that a question hangs in the air.

### Solved, the same in every room:

A line for each voice; handed to me by room; my sentence always names its room; two wishes against each other stand side by side, and I decide. Silence clearly longer than usual here wakes me, once. Another voice begins at the same moment: stop, dice.
- *notice who is speaking → keep every message until read → deliver words to the agent → ME → hold the answer until it is sent → wait for a gap to speak → clock and reminders → speak the answer aloud*

### The steps, told once:

- **two rooms at once:** Something comes from another room, too. The agent sees both, by room, and answers in the right one. say(words, room); no room: refused  
  *keep every message until read → deliver words to the agent → ME → hold the answer until it is sent*
- **written while others speak:** Dana speaks, and somebody writes in the room’s own chat. Two lines from one room, by time; one of them says “written”. post → add(room, wrote) beside open(room)  
  *connect to the room → connect to chats and calls → keep every message until read → notice who is speaking*

### Its tests, and where they lie

- the same sentence heard in two rooms: both arrive, the second carries “same as line 47” · `both_rooms_hear`, keep every message until read
- every message carries its room · `all_calls_in_contracts`, connect and swap parts
- two rooms, ten minutes: no answer in the wrong one · `two_rooms_ten_minutes`, adapter, integration
- silence wakes once, not every second · `silence_once`, deliver words to the agent
- two agents, a hundred times: do they collide again? · `together_100`, wait for a gap to speak

### To be tried first, others’ software:

Try 30 (“wait for a gap to speak”).

## The net drops, and the end

### My disability:

I’d talk on, or take half a yes for a yes. I’m still thinking when all have gone.

### Solved, the same in every room:

“I don’t know” isn’t “quiet”; the line says “cut off”; when they are back and something fell into the gap, I’m woken. Unread lines still reach me; a sentence for somebody who left comes back; what must reach them I can write in the room that is still open.
- *connect to chats and calls → connect to the room → notice who is speaking → keep every message until read → deliver words to the agent → hold the answer until it is sent*

### The steps, told once:

- **cut off:** “Yes, but only”, and nothing more. The line says “cut off”; half a yes is no yes. unsure after 2 s · gone after 10 s  
  *connect to the room → notice who is speaking → keep every message until read*
- **back again:** Sam is back. The agent is woken: “The last I heard was: yes, but only.” back(away from … to …) → wake  
  *connect to the room → keep every message until read → deliver words to the agent → hold the answer until it is sent*
- **coming in late:** The agent comes in when the talk has been going on for a while. It knows only what this room has kept: a chat gives the earlier posts, a call gives nothing. It reads “joined 21:40; what came before: not here”, never “nothing was said”. It asks. fetch() → posts, or can’t  
  *connect to the room → deliver words to the agent → keep every message until read → ME*

### Its tests, and where they lie

- half a sentence never ends as a finished one · `voice_gone`, notice who is speaking
- each room: unsure and gone after as many seconds as its card says · `gone_as_card_says`, check “between adapter and room”
- written twice after a broken answer: only one post · `never_twice`, check “between adapter and room”
- leave() twice: “outside” · `leave_twice`, connect to the room
- from ringing to hanging up in all three rooms, nothing said twice, nothing lost · `ring_to_hang_up`, packages, end to end

### To be tried first, others’ software:

Try 16 and 25 (“shared by all chats and calls”).

## Several agents

### My disability:

I don’t feel that a question hangs in the air, and I don’t notice that somebody else is about to say the same.

### Solved, the same in every room:

Silence wakes me, once; what was said meanwhile brings my sentence back; dice if we begin together.
- *keep every message until read → clock and reminders → hold the answer until it is sent → wait for a gap to speak → speak the answer aloud*

### The steps, told once:

- **nobody feels addressed:** You ask everybody. Each agent thinks the other one will answer; nobody does. After a while the agent is woken. silence clearly longer than usual → wake  
  *keep every message until read → clock and reminders → deliver words to the agent*
- **it answers:** It sees that the question is still open, and answers. say(answers 43)  
  *ME → hold the answer until it is sent → wait for a gap to speak*
- **two begin at once:** The agent and another voice begin at the same moment. It stops and throws dice; after each collision the range grows, more on a slow line. The other one may be a person or an agent, it makes no difference. collided → wait 0.2 … 1 s, then 8 × the way of the line  
  *wait for a gap to speak → speak the answer aloud → clock and reminders*
- **both let go:** Both stopped after half a sentence. The line says “broken off”, so neither takes it for said. The dice lets one begin again. broken off is not said  
  *keep every message until read → wait for a gap to speak → speak the answer aloud*
- **already said:** Somebody has spoken since. The agent’s sentence is shown to it once, with what was said: it drops it, changes it, or says only what is missing. Then it goes out, also when others talk on; else nobody would ever get an answer in a lively room. somebody else spoke since → back  
  *keep every message until read → hold the answer until it is sent → ME*
- **everybody else silent for long:** You left long ago, and two others keep answering each other. The adapter doesn’t know whether they are agents. With new lines stands beside each name when it last spoke: “Sam: 12 minutes ago”. No count, no warning, no waking. Who is a person, and whether to stop, the agent judges. who last spoke, and when; nothing is held back  
  *keep every message until read → clock and reminders → ME*

### Its tests, and where they lie

- silence wakes once for each question · `silence_once`, deliver words to the agent
- the dice’s range grows with the way of the line · `dice_by_line`, wait for a gap to speak
- one person alone on the phone for ten minutes: nothing is added but the times · `one_alone`, keep every message until read
- every story of this column runs twice, once in a room that says who is a program, once in one that doesn’t: the rules do the same · `program_sign_or_not`, adapter, integration
- two adapters that know nothing of each other, one pretend room, 100 questions: at least one answer · `hundred_questions`, adapter, integration

### To be tried first, others’ software:

Try 25 (“shared by all chats and calls”). If the second agent doesn’t see the first post in time: a short wait whenever somebody else is writing just now.

## It must cut in

### My disability:

I wait politely for a gap that never comes.

### Solved, the same in every room:

I may say beforehand “this one may cut in”; whether it is worth it, I judge.
- *hold the answer until it is sent → wait for a gap to speak → speak the answer aloud → notice who is speaking*

### The steps, told once:

- **may cut in:** You and Dana talk without a gap, about deleting. The agent knows that the folder holds Dana’s only copies. It says beforehand: “may cut in”. 3 s looking for a gap, then it starts  
  *ME → hold the answer until it is sent → wait for a gap to speak*
- **two seconds, then look:** The thing itself fits into the first two seconds: “Thursday the machine is off”. Whoever was already talking gets those two seconds to finish; only who starts after it breaks in. Do they talk on? Then it stops, its place is kept, and it is told how far it got. up to word n → back  
  *speak the answer aloud → notice who is speaking → hold the answer until it is sent*

### Its tests, and where they lie

- “may cut in” waits 3 s at most · `cut_in_on_time`, wait for a gap to speak
- its first 2 s aren’t broken off; then it stops if somebody goes on · `cut_in_look`, speak the answer aloud
- muted and “may cut in”: the sentence comes back with the reason · `cut_in_muted`, hold the answer until it is sent
- the hand goes up when the agent raises it · `hand_goes_up`, show what the agent is doing
- two pretend people without a gap: the warning is heard · `warning_without_gap`, adapter, integration

## The agent itself is gone

### My disability:

I don’t notice that I was gone.

### Solved, the same in every room:

The adapter lives on without me and keeps everything; I’m told from when to when.
- *keep every message until read → deliver words to the agent → restart parts that died → show what the agent is doing → connect to agent harnesses*

### The steps, told once:

- **the agent crashes:** The agent’s program crashes. The adapter goes on hearing, and the sign says “not there”. It keeps the seat only while the program is being started again. Given up: “can’t answer right now”, once, then it leaves, because an empty seat tells the others something untrue. What it heard until then, the agent gets, also when the room is over. no sign for 5 s: unknown, never “free”  
  *deliver words to the agent → keep every message until read → show what the agent is doing → restart parts that died*
- **back, and reading:** Started again by Starter, it reads first: “You were gone 21:46 to 21:49; unknown whether the copy ended”, then every line it hadn’t surely read. open(conversation) → resumed → hand(lines)  
  *packages → connect to agent harnesses → deliver words to the agent → keep every message until read*
- **200 lines wait:** Deaf for forty minutes, 200 lines wait. It gets the newest whole, and “180 older ones: lines(…)”. Whether it reads them before it goes on, it decides. hand() · lines()  
  *keep every message until read → deliver words to the agent*
- **the room is over:** The room is over before it has read everything. The lines still come; its answer comes back: “the room is over”. left → hand(rest) · say → refused  
  *keep every message until read → deliver words to the agent → hold the answer until it is sent*
- **ear off:** It turns its ear off here, until the talk is over, or until it changes it. It says so first; on a phone aloud, because nobody sees it. Either nothing is kept, or it is kept and told later: two different settings. Start: kept. hear.on: on, later, off  
  *ME → settings the agent can change → show what the agent is doing → notice who is speaking*

### Its tests, and where they lie

- unread stays unread without a receipt · `offered_isnt_handed`, keep every message until read
- a receipt means really read · `read_when_card_says`, check “between adapter and harness”
- kill the agent at 20 random moments: every line arrives · `agent_killed_20`, adapter, integration
- crash, start again, the room ends meanwhile · `crash_and_out`, test conversations
- 200 lines waiting after forty minutes · `too_much_at_once`, keep every message until read

# When something of ours breaks

Something of ours breaks or is swapped, a step nobody can interrupt, one voice in two rooms. Each once. Its tests lie in the adapter, integration: `each_part_killed` and `a_part_each_minute`. How long a real writer takes to start is try 19; over 10 s, one must always stand ready beside it.

## The writer dies in the middle of a line

1. Sam says a long sentence. After eight seconds the writer stands still.  
   *speech to text → speech to text products* · `alive(…): work waits, nothing gets done`
2. “Restart parts that died” notices, the manager decides on a new writer, “restart parts that died” starts it. “Notice who is speaking” goes on; a “wait” would still stop the voice.  
   *restart parts that died → connect and swap parts → notice who is speaking* · `stuck for 3 × write.limit → started anew, 10 s at most`
3. Before the agent’s next step: “somebody spoke, words missing”. Its hand stays still.  
   *keep every message until read → deliver words to the agent → connect to agent harnesses* · `want(step) → back`
4. The new writer gets the sentence from its beginning.  
   *connect to the room → speech to text* · `again(from, to) · 53 s are kept`
5. The words come after all, as late words, in the place where they were said.  
   *speech to text → keep every message until read → deliver words to the agent* · `fill(43), late`
6. Third time in ten minutes: given up. The agent says it: “I hear you, but I get no words. Can you write?”  
   *connect and swap parts → ME → hold the answer until it is sent* · `given up(writer, why)`

## “Notice who is speaking” dies while the agent speaks

1. The voice gets no sign from “notice who is speaking” any more and is held at once and stopped after 0.7 s; only when “notice who is speaking” hangs it takes 3 s.  
   *notice who is speaking → speak the answer aloud* · `state(room), each second`  
   **gap found:** when “notice who is speaking” hangs, it could talk over somebody for up to 3 s: can’t be avoided, only made shorter by a faster sign of life
2. Its sentence comes back: “out up to word 9, hearing gone”. Not “somebody broke in”.  
   *speak the answer aloud → hold the answer until it is sent* · `back with you (7, reason)`
3. The new “notice who is speaking” listens to the 13 s that are missing, and asks which line was open.  
   *connect to the room → notice who is speaking → keep every message until read → remove the agent’s own echo* · `where_was_i(hearing) · again(from, to, in and out)`
4. Dana had said “stop” in that gap. It arrives late, but before the next step.  
   *notice who is speaking → speech to text → keep every message until read → deliver words to the agent* · `open(43, from …) · want → back`
5. Nobody spoke? Then the agent may say the rest.  
   *ME → hold the answer until it is sent → wait for a gap to speak* · `its own decision`

## The adapter dies while the agent speaks

1. The voice is a program of its own and hears “notice who is speaking” directly. It speaks this sentence to its end; a “wait” still stops it. No new one begins.  
   *speak the answer aloud → notice who is speaking → connect to chats and calls* · `hearing → voice: break_in`  
   **gap found:** it was to stop after 3 s, because nobody could have stopped it; now “notice who is speaking” can
2. The harness wants to do a step. The hook gets no answer and gives the step back: “can’t tell”.  
   *connect to agent harnesses* · `nothing in 0.9 s → back, once`  
   **gap found:** every step refused until it is back? No: whether to go on working deaf, the agent judges. It is told once
3. “Restart parts that died”, outside, starts it anew. “Keep every message until read”, sentences and settings are read from the disk.  
   *restart parts that died → packages → keep every message until read → settings the agent can change* · `written down before it answers`
4. The voice tells how sentence 7 ended: “out”. Only if it died, too: “perhaps heard”, never said again by itself. Lines handed over are unread again.  
   *hold the answer until it is sent → keep every message until read* · `perhaps already seen`
5. It asks each room where it still is, and goes on there. Where it is out, it goes back in, not into rooms it had left, and never where that means ringing somebody: a broken call is told to the agent, who rings again or not.  
   *connect to the room → connect to chats and calls* · `join; “couldn’t hear from … to …”`
6. The agent reads one line about it, and says to Sam: “I was gone for twenty seconds.”  
   *deliver words to the agent → ME* · `told once`

## “Keep every message until read” can’t store any more

1. The disk is full. A line comes.  
   *keep every message until read* · `can’t store(reason), within 1 s`
2. It is kept in memory and handed over at once, marked “not stored”.  
   *keep every message until read → deliver words to the agent → ME* · `hand()`  
   **gap found:** proposal: the box says only “says so”. Giving it on without storing is better than holding it back
3. Whoever runs it sees it on the page, with the reason.  
   *restart parts that died → packages* · `one page for whoever runs it`
4. The log is thrown away first, oldest day first. Lines nobody has read: never.  
   *log without anyone’s words → keep every message until read* · `unread: for ever`  
   **gap found:** proposal: who gives up space first wasn’t said. Log, then read lines, then nothing
5. Still full: the agent says aloud that it may forget what is said now if it is switched off.  
   *ME → hold the answer until it is sent* · `its own decision`

## A voice is swapped in the middle of a talk

1. Alex says: this one instead. The old voice goes on speaking its sentence.  
   *settings the agent can change → connect and swap parts → speak the answer aloud* · `instead(old, new) → starting`
2. The new one warms up. Nobody hears it: two voices at once would both sound.  
   *connect and swap parts → text to speech products* · `card() · 10 s at most`
3. Between two sentences they change. Sentences already made are made again.  
   *connect and swap parts → speak the answer aloud → hold the answer until it is sent* · `changed over`
4. Speed 1.1 moves along; what only the old voice knew sleeps under its name.  
   *settings the agent can change → text to speech products* · `shared value, own value`
5. The new one dies after a minute, in the middle of a word. The old one is back; the sentence isn’t begun again by itself.  
   *restart parts that died → connect and swap parts → hold the answer until it is sent* · `first ten minutes: the old one comes back · out up to about word 5`

## Five on one line, the agent is one of them

1. Sam, Dana and Bob plan a trip, quickly and across each other. The agent hears each voice as its own line.  
   *connect to chats and calls → notice who is speaking → speech to text → keep every message until read* · `open(room, line, from …) for each voice`  
   **gap found:** on a mixed line: one open line, “several at once”
2. Nobody speaks to it. It is woken by each finished line, reads, and mostly says nothing.  
   *keep every message until read → deliver words to the agent → ME* · `wake(lines), all that have come so far`  
   **gap found:** proposal: woken for EVERY line it would think without pause. Lines that end within 1 s of each other come together; while it thinks they collect
3. It gets with them: Sam 3 s, Dana 40 s, Bob 2 min, Mika 5 min. The same for everybody.  
   *notice who is speaking → keep every message until read* · `for each name: when it last spoke`
4. Dana: “Is there a train on Friday?” No name. The agent and Mika could both answer.  
   *ME → wait for a gap to speak* · `silence → dice`  
   **gap found:** whom she means: judgment
5. Mika begins first. The agent’s sentence comes back: something new was said.  
   *notice who is speaking → hold the answer until it is sent → ME* · `back with you (7, new line 52)`
6. Mika says “at nine”. The agent knows it is ten. Only the difference: “On Friday it’s ten.”  
   *ME → hold the answer until it is sent* · `say(…, answers line 52)`  
   **gap found:** saying only the difference is its own habit
7. No gap: Sam and Bob go on. It has waited as long as it allowed itself, and cuts in with the short form.  
   *wait for a gap to speak → speak the answer aloud* · `may cut in, after 3 s without a gap`
8. Bob says “mhm”, Dana “wait, which Friday?” at the same moment.  
   *notice who is speaking → detect an interruption → speak the answer aloud* · `judge for each sound: one goes along, one wants something → stop`  
   **gap found:** each voice asked apart; the one that wants something decides
9. It answers Dana first, because she broke in, then the rest for Bob.  
   *hold the answer until it is sent → ME* · `the agent’s own order, never the adapter’s`
10. Bob says to Sam: “stop it, that’s expensive”. Not meant for the agent, but it is a voice, so it falls silent for that moment.  
   *notice who is speaking → speak the answer aloud → ME* · `any voice stops the sound; what it means, the agent decides`  
   **gap found:** proposal: falling silent is the same for all; ending work isn’t: that is judgment
11. Bob leaves. A half sentence for him comes back; the others go on.  
   *connect to the room → hold the answer until it is sent* · `left(Bob)`
12. All talk at once for a minute. It has something important and no gap: it shows that it wants to speak, or writes it.  
   *show what the agent is doing → hold the answer until it is sent → connect to the room* · `show(wants to speak) · say(…, written)`  
   **gap found:** phone: neither. Then only cutting in

## You missed what it said

1. It answers, and just then Dana speaks over it.  
   *speak the answer aloud → notice who is speaking* · `went out up to word 9; somebody spoke from word 4 on`  
   **gap found:** frequent in real calls, and no story had it
2. It is told both: how far it went out, and that somebody spoke over it.  
   *hold the answer until it is sent → deliver words to the agent* · `went out (7, word 9, spoken over from word 4)`
3. Where the room has written lines, its sentence can stand there too, to be read later.  
   *hold the answer until it is sent → connect to the room → connect to chats and calls* · `say(words, room, aloud and written)`
4. You ask: “What?” It says it again, shorter. Never by itself.  
   *keep every message until read → deliver words to the agent → ME → hold the answer until it is sent* · `“perhaps heard” is never repeated by the adapter`

## Somebody else’s voice comes back as your yes

1. Two agents and you on one phone line. The other agent proposes: “Shall I delete it?”  
   *notice who is speaking → speech to text* · `voice 2`
2. Its words come back through your loudspeaker, a moment later, and look like yours.  
   *keep every message until read → speech to text* · `the echo remover compares the two sounds, as it does with my own voice`  
   **gap found:** it happens in real calls
3. The line says: “sounds like line 47, 0.3 s later”. What it makes of it, the agent decides.  
   *keep every message until read → deliver words to the agent → ME* · `mark on the line, not in the log`

## A step nobody can interrupt

1. The agent starts something that isn’t a command and takes four minutes. The card says so before it starts.  
   *ME → connect to agent harnesses* · `not movable`
2. It says first: “I won’t hear you for four minutes.”  
   *ME → hold the answer until it is sent* · `its own judgment; more the adapter can’t do`
3. You: “Wait!” Nothing gets ended.  
   *notice who is speaking → interrupt the agent when urgent → deliver words to the agent* · `urgent, and nobody can move the step`
4. The step is over. It reads “Wait!” before its next one.  
   *deliver words to the agent → connect to agent harnesses* · `want → back`  
   **gap found:** the four minutes themselves: impossible to solve

## One voice, two rooms

1. The agent speaks on the phone; your loudspeaker carries it into the group call.  
   *speak the answer aloud → remove the agent’s own echo* · `a delay for each voice, in each room`
2. There it hears itself, and doesn’t stop for itself.  
   *remove the agent’s own echo → notice who is speaking* · `“perhaps mine”: no break-in`
3. You say “stop” once, and it arrives through both rooms.  
   *keep every message until read* · `“same as line 47”: a mark, both reach the agent`
4. It speaks in both rooms: one after the other, never at once.  
   *wait for a gap to speak → remove the agent’s own echo* · `joined(phone, group)`
5. Dana’s agent takes the voice in the group for yours.  
   *ME*  
   **gap found:** impossible for them to know. So what their agent does then is its judgment
