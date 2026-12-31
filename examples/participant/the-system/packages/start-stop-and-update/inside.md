# start stop and update: inside, step by step

## Start

```
 1 read start-list.toml; something missing or unknown -> stop, say which line
 2 take the lock on /srv/ada/run.lock; it is held: ada runs already -> stop. Then look for containers of this agent: they run (Starter itself had died) -> take them over (runner.status), start only what is missing, nothing twice. Starter is a service of the computer: `start` switches it on. `stop` first says only "don't start it again", then does the steps below, and Starter ends itself last. The containers don't belong to Starter's own group of processes, or they would die with it: each is a unit of its own (see 6, THE COMPUTER IS SWITCHED OFF). It is started again only if it died, or the computer was off ([R], start value yes), never after a stop. Needs to be tested: a service of an ordinary user starts with the computer only if that is allowed for this user
 3 walls from [5_may_do] and limits.toml; a wall that can't be put up -> stop, never "without it"
   the folders get their right owners, by a short container without a net (Sandbox.own); ada-net starts
 4 start ada-adapter: “restart parts that died” -> run 118 -> Starter gives it the start list (runner.start_list; without it no room and no harness) -> adapter says hello, opens files, then sockets -> room and sound programs -> "ready", 10 s at most. A part is missing: go on, note it. Only while the adapter itself says "starting: opens its files" does Starter wait longer: a new form of a big “keep every message until read” takes its time, and the page says so
 4b each ACCOUNT with "own container": ada-room-ACCOUNT, all its rooms in it, as soon as runner.sock answers; it says hello by itself; not there after 10 s: noted, go on
   the whole order, who after whom: adapter, “connect and swap parts”, "the order at the start"
 5 is the harness the checked version (status: harness.version against harness_version in package.toml)? If not: say so once, go on [R]
 6 start ada-harness: main.js connects to door.sock, waits up to 30 s; then the adapter calls open(conversation, rules): my last conversation, or a new one. The rules come from the start list, through the adapter
 7 the harness ends without a stop: Starter starts it again, harness_again = 3 times in 5 min [R]. The same for a room in a container of its own, room_again: “restart parts that died” sees its connection close, or it is silent or stuck: part_died; Starter ends that container first, if it still runs, then starts it; then as after every outage: in again, fetch, one line about the hole
 8 first words to me: which rooms I may enter, what doesn't work ("no ear yet"), what I missed ("away from … to …, 12 lines"; or "You crashed at 00:10 and were out of the room from 00:15. These four lines came in between"). Facts, no orders
 9 join() is mine [J]. The rooms that stand as "wanted" in my_rooms are entered again by themselves, unless that would ring somebody; a call that still stands simply goes on [D]. After a crash, or with the computer off and on, they are still wanted; a stop has set them all to no. Box "the rooms I want to be in", adapter
While it runs, `participant list ada`: Starter reads start-list.toml again and sends runner.start_list once more [R]. At once, from the next line on: who, languages, a name taken out of sound.to, one more room of an account that is in already. Only at the next start, and it says so: level, work folder, more, asked_may_i (my harness has them from open()), another key for an account that runs, a new name in sound.to (it needs a hole in the wall of a running container). One line wrong: the old list stays whole. A room taken away: I leave it, and am told why. A room program gets its new list by your_rooms.
A ROOM TAKEN AWAY, the way back: start_list without it · the room program leaves it, 5 s, then closes its socket · the adapter: not wanted, waiting sentences "back", I'm told why · its sound parts stop · the last room of an account: its program stops, by “restart parts that died”; in a container of its own: status shows no room of this account any more -> Starter ends it, and an account that isn't in the list is never started anew, nor told as part_died    #! the socket was closed first, exit found nobody, the guest stayed
   taken away while nothing ran: after start_list, before where(), every row of my_rooms that isn't in the list goes to "not wanted", and I'm told, if it was wanted
   the same name for another chat (another address, way, kind or account): refused, "tg:family was another chat until now: give this one a new name". While it runs the old list stays; at the start: no start, it says which line    #! I'd have walked in and talked to strangers as if they were the family; and a number of its own wasn't enough: posts, sentences and the read mark go by the name
A ROOM ADDED WHILE A CALL RUNS, the one way for every room:
   whoever runs it writes it into start-list.toml, with its people · a new account: participant login first · participant list ada
   Starter checks all, gives R, and the account its number, sends start_list · “restart parts that died” keeps it, hands it to the adapter, sends your_rooms
   the account runs already: one more NAME.sock · a new account: only now Starter starts ada-room-ACCOUNT, with its own key at once    #! started before the list, its hello was refused: number not known
   ready -> the adapter starts the sound parts of that room, tell rooms to all echo removers -> I'm told "you may enter parrot:family now". Joining is mine [J]
   `participant plug ada parrot` only checks the card of a new kind of room and makes its image known; it brings no room
 DOES IT FIT? Before a part starts (a new room, a swap, the start) “connect and swap parts”, which knows what is wanted and has the cards, adds up needs.memory of all parts that are WANTED in ada-adapter, “restart parts that died”, adapter and room programs inside too, and of the new one. More than the limit of the container: it isn't ordered at all; that is no death. join() works all the same; I'm told "you won't hear there: needs 1,500 MB, 600 are free"; looked at again when a part or a room goes, and at each join(): then the sound parts of rooms I'm NOT in stop, the last in the start list first, until it fits, never one of a room I'm in; I'm told "you hear there in about 10 s". The same when it rings there    #! I sat deaf in the call, while a room I wasn't in held the only ear. A card without needs.memory: "not known", started, and the page says so    #! the new room took the memory, and Linux ended the ear of the running call
   a part that died keeps its share until it is given up or its room goes    #! in the second in which the ear of my call was dead, the added room took its place, and the ear was refused
   at a start: first the parts of the rooms that are wanted in my_rooms, then the others, in the order of the start list
   a swap needs old and new together; it doesn't fit: the old one stays, and I'm told. Measured use goes into the log
TWO AGENTS ON ONE COMPUTER: each has all of this for itself, /srv/NAME, sockets, keys, Starter, and nothing between them; both in one room hear each other through the room.
   names of agents: a to z, 0 to 9, at most 20 signs, no "-" (accounts may have one: ada-telegram); containers are found by a label, participant.agent = "ada", never by the beginning of the name    #! an agent called "ada-net" would have been ada's go-between
   the net between harness and go-between is one for each agent (ada-inside)    #! with one for all, bob's steps reached the names of ada's list
   honest limit: the user numbers inside are the same, so outside, too. What keeps the two apart is only what each container gets to see
   page/: one for the computer, a row for each agent, each asked at its own runner.sock
   both together too big for the computer: before `participant start bob` Starter adds up the limits of all containers with the label, and bob's; more than there is: it says the numbers, go on or not [R]. Asked only at the keyboard; started by the system: it starts, and the numbers stand on the page    #! each within its own limit, and Linux ended ada's ear because bob was started
   what several use, model, gate and page, belongs to no agent: a service of the computer, `participant service start NAME`; no Starter starts or stops it    #! "stop ada" would have made bob deaf
A BIG MODEL BESIDE THEM, for several agents: /run/services/NAME.sock, a folder of the computer, there before the first agent starts; every ada-adapter has it from the start, READ ONLY; so one that is started in the middle of a call needs no new wall. The card says needs.service = "NAME"; not there: the part starts all the same, says "no ear yet: NAME", and asks again each second (“connect to speech products”, service.py). READ ONLY, or a plug of ada's could put its own socket there and get bob's sound. In front of the model stands a small gate of ours, “connect to speech products”, service.py: box 6 there
First time only, in this order (each line to type: before the first start): `participant new ada claude-code 4` makes the folders and writes harness and version into package.lock; the accounts of the rooms sign in, before there is a start list, and their chats are shown with their numbers; then the start list is written; then the harness signs in, before step 6, through the login door: open_once.py opens the maker's sign-in page address for the person, waits, shuts. The login lies in home/, nowhere else. A room that wants a person to sign in once (Telegram): participant login ada ada-telegram; account.py asks for the code, the session lies in rooms/.
```

## Stop

```
 1 Starter: runner.stopping {in: 60, why: stop}. I'm told at once, also when I sit idle: "you will be stopped in 60 s, by whoever runs you". Whether I say goodbye: [J]. From here on a harness that is gone is no death: nothing starts it again
 2 the adapter calls close() as soon as ALL of this is true, so nobody waits 60 s for nothing:
     that line was handed to me, and the thought I had with it is over · no sentence of mine waits or sounds · no line is open or unread · no step of mine runs, in the background either (my own waiting listen() isn't one) · no more_time of mine is unanswered
   else at the time named: end(), then close() [R: the 60 s]. From close() on it wakes me no more; lines are collected
     #! "my thought is over" alone was too early: "I have to go, bye" still waited for a gap, and Dana heard nothing
   more_time(): wants_time to Starter; whoever runs it says yes: stopping once more, with the new "in" [R]. The old time passes without it: no
 3 Starter sees harness.state = closed, or the time named + 10 s is over (a guess: the adapter died meanwhile, or a thought won't end): the harness container ends (30 s, then hard). What it was doing in a step stops with it: the page for whoever runs it says so BEFORE they press stop
 4 Starter: runner.leave_now {why: stop}. The adapter sets every room in my_rooms to "not wanted", in ONE write, before the first exit; the sentence that sounds may end; waiting ones are stored as "back with you"; it leaves the rooms, signs off, answers which it left
     no answer in 40 s, or the adapter is dead: “restart parts that died” tells the room programs leave_all, 5 s. Rooms not left stand on the page, by name
     before this step Starter writes last_end = "stop" into package.lock; the next start_list then says after_stop, the adapter empties my_rooms, tells rooms_cleared, and last_end goes. The same way when the adapter is dead, when it hangs, and when its whole container is dead
       #! the adapter was dead at the stop: every room stayed "wanted", and the next start took me back into all of them
 5 “restart parts that died” stops the sound parts and rooms, the adapter, itself. Only then Starter stops each ada-room-ACCOUNT, ada-adapter, ada-net
 6 files closed, lock gone. Nothing is deleted
THE COMPUTER IS SWITCHED OFF, properly: Linux gives a service 90 s to end, if nobody set anything else (manual of systemd-system.conf, DefaultTimeoutStopSec; read, not tried). So Starter does only this, and ends: stopping {in: 5, why: computer goes off}, leave_now with the same why, 10 s, the sentence is cut, leave_all 5 s if needed: 20 s. The containers are ended after it by the system, 10 s, then hard (StopTimeout).
   Starter doesn't stop them itself here, and waits for none: their end stands in the system's queue BEHIND its own, so each would wait for the other (thought out from the manual, not tried)
   it must get its sign BEFORE the containers: units without an order between them are ended at the same moment, units with one in the reverse order of the start (manual systemd.unit). So each container is a unit of its own: run.py writes ada-adapter.container and so on into $XDG_RUNTIME_DIR/containers/systemd/, with Before=participant@ada.service under [Unit]; Podman makes a service of it and hands [Unit] on untouched (manual podman-systemd.unit; both read on this computer, nothing run). No [Install]: only Starter starts them. An order towards their group alone wouldn't be enough
   needs to be tested, as a service of an ordinary user: experiment 34. If it doesn't hold, switching off is worth no more than a crash: that is covered, only a Meet guest may stay until it gives up. my_rooms stays as it is: this is no stop, Starter comes back with the computer, and I'm back in the rooms.
```

## A new harness version

```
BEFOREHAND, away from any talk; the contracts are compared as in step 1 of A NEW ADAPTER
 1 new number in package.json and its lock file, version.lock follows; the layers and the recipe are built anew, package.toml gets version 4; the image itself is put together on each computer, by `participant get`
 2 checks with a login for tests: smoke.sh, breakout.sh, check_harness_plug.py, keep_march and mhm_or_wait [needs money and a yes: R]
 3 one is red: package 4 isn't made; 3 goes on
EXCHANGE, while I'm in a room
 4 whoever runs it says when [R]. I'm told, and may ask for up to 5 min [J]
 5 runner.stopping {in: 60, why: exchange harness}, then as steps 1 to 3 of the stop; no leave_now. The adapter STAYS in the room: sign "away", lines are collected, my voice is still
 6 copy home/ beside itself (Sandbox.copy: its files belong to a number that isn't the person's): a new version may write my conversation in a new form, and the old one can't read it then (needs to be tested). After the stop, or the copy is torn in the middle; the page says how long it took
 7 new harness container from the new image, same home/, same conversation; "you run on version … now", then the lines. The adapter's container goes on from the old one until its own turn: whoever runs it says when, participant exchange ada 4 adapter [R]; until then the page shows both numbers
 8 status doesn't say harness.conversation_open = yes within 2 min: stop it, put the copy of home/ back, but the login files as they are NOW (names.toml: login_files; a renewed login may have killed the older one: needs to be tested), start the old one; whoever runs it is told. What I said in between stands in “keep every message until read”, not in the copy: it is handed to me again
 9 the copy goes after 7 days, by name [R]
Starter dies, or the computer goes off, in between: it comes back and finds the line in package.lock. stopped: the copy may be torn, remove it, start 3; home/ is untouched · copied: the copy is whole and 4 never ran: start 3, remove the copy · started: does 4 answer within 2 min? Yes: finish. No: step 8. Whoever runs it is told each time

A NEW ADAPTER (participant exchange ada 4 adapter; exchange.py)
 1 compare "contracts" in both package.toml, before anything is stopped; the same comparison comes first when only the harness is new:
     message, harness-plug or my-commands has another version -> BOTH halves are exchanged    #! the old plug met a new adapter: "other version" for ever; I ran, and was deaf
     room-plug or part is another one than a room in a container of its own fills -> the page names that room: it will be out until it is new, too
     runner is one that Starter itself doesn't know -> refused, "Starter first"
 2 the page says what it ends: rooms with where = inside AND back_without_ringing = no. "This ends the call on the phone; when it is over?" Which: whoever runs it [R]. A phone in a container of its own keeps its call
 3 runner.stopping {in: 60, why: exchange adapter, ends: [room]}. I'm told, and think on: no end(), no close(). It goes on as soon as I was told and no sentence of mine waits or sounds, at the latest at the time named
 4 write at = "stopped"; runner.leave_now {why: exchange adapter}: exit only for the rooms "inside". They stay wanted, but for those where going back would ring. Then ada-adapter stops
 5 write at = "started"; the new ada-adapter, the same files. My plug finds it again by itself; meanwhile it is as when the adapter dies: a step is told "I can't hear" once, then runs
 6 the wanted rooms are entered again; "couldn't hear, from … to …"
 7 “restart parts that died” has given up, or the adapter hasn't said hello and "ready" for its rooms within 2 min after its files are open (a guess) -> stop it, start the old one, tell whoever runs it. After these 2 min only whoever runs it sends it back [R]
BOTH: harness stopped, home/ copied, adapter as 4 and 5 (at = "adapter started"), harness last ("started"). The first thing is asked once for both. One doesn't come up: both go back.
Starter dies in between: stopped -> the old one again · adapter started -> the harness of 4 never ran: both old ones, remove the copy · started -> does it answer within 2 min? as above.

A NEW FORM OF THE FILES may only ADD: tables, columns with a start value. So the way back needs no old file, and loses no line heard meanwhile.
  003_….sql is carried out in place, wholly or not at all. The old program reads columns by name, passes over what it doesn't know, and goes on when it finds a higher number of the form
  a kind of news it doesn't know: a quiet note, handed on
  the same for my-settings.yaml (form) and log.sqlite: they lie in the same folder
  what can't be done by adding takes two packages: the first adds, a later one takes away
  #! the new adapter had heard for a minute, then failed; the old file came back, without that minute
```
