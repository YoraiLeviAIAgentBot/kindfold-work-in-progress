# between adapter and its sound parts

## every field

### part: started, watched, swapped

```
prog = number of the running program. The health check gives it at the start; whoever has none (a room in a container of its own) gets it in the answer to hello on watch.sock: {run, prog}. That hello comes FIRST, before a program opens or loads anything. hello and all below carry it: during a swap two run for the same part and room.
Over watch.sock, opened by the health check:
tell alive  {prog, part, room?, last_work: time, took: seconds, oldest_waiting?: time, stuck: yes/no, starting?: text, "opens its files"}      each second, from every program, the adapter and every room, too
ask start   {part, room? | account?: number, plug?: name, version?: text, warming: yes/no, run} -> {prog}      only from the adapter (plug-in manager)      why: "older run" · "not known" · "can't start"
     the manager orders only what fits into the memory: packages, DOES IT FIT
ask stop    {prog, run} -> {}                  asked nicely (SIGTERM): it may finish its line or its sentence; after 25 s ended by force (SIGKILL)
     a room program: {part: "room", account: 1010, plug: way}; its user and key stand in the start_list the health check keeps. No start for a room in a container of its own: that one says hello by itself; not there after 10 s: noted, go on
     what each program is told when it starts stands in its environment, the same names for all: PARTICIPANT_PARTS (the folder /run/parts) · PARTICIPANT_SOCKET (control.sock) · PARTICIPANT_WATCH (watch.sock) · PARTICIPANT_PROG · PARTICIPANT_RUN (adapter only) · PARTICIPANT_R (sound part) or PARTICIPANT_ACCOUNT (room program) · PARTICIPANT_PLUG (folder of the plug) · PARTICIPANT_WARMING = yes | no (yes: PART-R.new.sock). A room in a container of its own gets all but PROG, from Starter
tell ended  {prog, part, room?, why: asked | silent | stuck | by itself}      to the adapter. asked is never a death, and doesn't count for plugins.give_up. silent, stuck: the health check has ENDED it first, then tells; the manager decides only what is started next
tell running {parts: [{prog, part, room?, plug?, version, warming: yes/no}], ended: [{prog, part, room?, why}]}      at each hello of an adapter, before anything else; ended = those no adapter has been told of yet; it only counts the deaths and tells me. What is started is found in parts: wanted, and not in it
tell rooms_cleared {}      from the adapter, when start_list said after_stop: its files are open, all rooms are "not wanted", in one write. Before it: no where(), no join(). The health check then takes after_stop out of the list it keeps, status says rooms_cleared: yes, Starter takes last_end away. Killed anywhere in between: done once more, before I could join anything
     #! first a file in /watch was meant for this: the adapter may neither read nor delete there
     then start_list, the last stopping, if one runs, and from then on everything from runner.sock that is for the adapter, unchanged (section 12)
tell slow   {prog, part, room?, took: seconds, limit: seconds, over?: yes}      to the adapter; told to me once
tell runs   {run}                             to rooms and voices: this adapter counts from now on; also the answer to their hello
tell your_rooms {rooms: [{room, R: number, kind, address?: text}]}      from the health check to a room program, right after its hello, and at each change; a foreign one, too. Only its own account's rooms. A room that is missing in the new list: it leaves it by itself, 5 s, and only THEN closes that socket. After it, not before, it opens one NAME.sock for each, and says ready
tell leave_all {}      from the health check to every room program, only if the adapter is dead or didn't answer leave_now: each leaves its rooms by itself, 5 s at most (a guess), then comes stop. why = exchange adapter: leave_all and stop go only to the room programs "inside"; the others are nobody's to end
     #! our Meet guest is a service of its own: it stayed in the meeting, with nobody behind it. Not tied to SIGTERM: a room program is stopped in a swap, too, and must not leave the room then
tell i_am   {the fields of status, section 12, harness, too}      from the adapter, at each change: so "status" is answered when it is dead
Over control.sock, between the plug-in manager and a part:
tell ready  {prog, state: warming | runs | relieved}      not within 10 s: the old one stays. A part whose service isn't there says ready only when the gate says "here"; until then alive carries starting: "service NAME". So a swap never ends with a part that can't work; at the start there is no old one: noted, go on, ready comes later. Told again after each hello; relieved = I have answered hand_over
     a new adapter finds two: one runs -> it stays, the other is stopped, told once · none runs -> run_now to the relieved one (it is loaded and has its own values), stop to the warming one. Never can two say "runs"
tell note   {what: a name from the fixed list (“log without anyone’s words”, inside.md), at: time, room?, key?: the number the room itself gave it, or run:voice:from, no?: line, sentence?, took?: seconds, by?: text, n?: number}      from every program, the room’s too, for the log; the adapter is dead: thrown away and counted, "lost"
ask hand_over {} -> {values: {NAME: value}}   to the old one; with this answer it closes its connections to its neighbours, does nothing more, and is relieved; control.sock and watch.sock stay. values: delay, usual pauses … what its card names under hands_over
ask run_now {handed?: {NAME: value}} -> {}    to one that warms up: rename the socket, if it has one, connect, where_was_i, ready {runs}. The old one is dead: start values
     the order of a swap: ready (new) -> hand_over (old) -> run_now (new) -> stop {prog of the old}. The old one waits for stop; it never ends without an order
     the new one doesn't say "runs" within 1 s (a guess), or dies: run_now to the OLD one, with its own values: it opens its socket anew at PART-R.new.sock and renames it, like everybody (how renamed sockets behave: from memory, needs to be tested); then stop the new one
     the voice: the sentence that sounds ends first; from there on none begins in this room until stop; then every waiting sentence is prepared with the new one
tell settings {NAME: value, …}                right after hello, and at each change; counts from when its card says
tell rooms  {rooms: [{room, R: number, socket: text, card: ROOM CARD}]}      to every sound part, after hello and at each change; a new list replaces the old one. So the echo remover knows of a room that is added
tell joined {rooms: [room]}                   to hearing, from my place: these rooms hear each other; a new list replaces the old one
```

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **contracts-between-the-parts/part.schema.json** | **rule** swapped or dead, never two at work, never none | alive, hand_over, run_now | adapter_dies_in_swap, swap_each_part | 28: whether a renamed socket works should be added to this try |
