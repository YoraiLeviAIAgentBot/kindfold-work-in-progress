# between adapter and whoever starts it

## every field

### runner: whoever runs me

```
Its own socket: /run/runner/runner.sock, in a folder only Starter's side has. Never in ada-harness, not for room programs. Rights 0600, its owner is root inside; with Podman without root that is the person who started it, and nobody else on the computer (needs to be tested).
The health check listens there. It answers "status" itself, so an answer comes also when the adapter is dead; all else it hands on unchanged to the adapter, "to": "runner".
Names of rooms and parts, never words. Only start_list carries names and accounts of people; it is never logged.
why: "adapter is down" · "not known" · "out of range"
ask status {} -> {run, package, hears: yes/no, speaks: yes/no, doing: text, parts: [{part, name, version, state: starting | running | slow | dead | given up*, since}], rooms: [{room, state, where: inside | own container, back_without_ringing: yes/no, what_doesnt_work: [text]}], harness: {state: here | closed | gone | won't end | can't start, version?, conversation_open: yes/no, why?: the why of open, since: time}, rooms_cleared: yes/no, told: [{at, what}]}
     harness: only the adapter has the plug; without this field Starter could not see that I answer, or that I am closed
ask start_list {rooms: [{room, R: number, way, kind, key: name, address?: text, account: number, where: inside | own container}], who: {ROOM: [{name, account?}], others: heard | not heard, newcomers_are_told_by: text}, languages: {expect: [text], ROOM?: …}, sound: {may_leave_this_computer: yes/no, to?: [text]}, asked_may_i: {default: yes | no, yes: [text]}, after_stop?: yes} -> {in_use: yes/no}      why: "wrong form" + which line
     all but R, account, where: as in start-list.toml, field for field. No adapter runs yet: the health check looks at the form, answers "no" = kept, and gives it to the adapter at its hello. While an adapter is starting it never answers "adapter is down"
     how Starter learns that all is ready: it asks status each second, 10 s at most, and reads parts
ask plug_in {card} · unplug {name, room?} · instead {old, new} -> {state}           as in the plug-in manager; only for sound parts. A room always comes through start_list: a card says no address, no R, no account, and nobody who may be heard, and the next adapter wouldn't know the room
ask choose {name, value, room?} -> as in my-commands, but who = whoever runs me
ask stopping {in: seconds, why: stop | exchange harness | exchange adapter | exchange both | computer goes off, ends?: [room]} -> {}   I get it as news "stopping", a kind of its own: it wakes me. ends: rooms this will end, a call that can't be entered again without ringing. Sent once more with a new "in" = yes to my wants_time; the old time passes without it = no
     the health check keeps the last one, with its end as a time, and gives it to a new adapter after start_list; the same end is the same news, not told twice; at harness_back it forgets it
ask leave_now {why: stop | exchange adapter | computer goes off} -> {left: [room], not_left: [room]}      limit 40 s = the longest sentence (25) + leaving (5) + room to spare (10); "computer goes off": 10 s, the sentence is cut
     the adapter takes no new sentence, lets the one that sounds end, gives the waiting ones back, exits, signs off, answers. exchange adapter: exit only for rooms "inside"; one in a container of its own stays in, and connects again
     why = stop: Starter has written last_end = "stop" into package.lock BEFORE this ask. The adapter may be dead or hang, and only the adapter writes my_rooms: the next start puts it right, see after_stop
     from here on the health check starts nothing any more. After the answer: stop to all sound parts and room programs, then to the adapter, then it ends itself. The adapter is dead, or doesn't answer in time: leave_all (section 14) first
ask harness_away {since} -> {} · harness_back {version} -> {}                       the sign, and my first words
ask what_happened {line | sentence | room + from: time + to: time} · slowest {} -> {steps: [{at, part, what, line?, sentence?, took?, by?}]}
tell part_died {part, prog, why: gone | silent | stuck}      a room in a container of its own: Starter ends that container first, if it still runs, then starts it anew; never a second one before the first is gone
tell wants_time {seconds}      my "up to 5 min"; whoever runs me decides, and answers with stopping, see above
```

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **contracts-between-the-parts/runner.schema.json** | **rule** whoever runs me sees state, never words | status, start_list, stopping | runner_only, status_when_dead | 34: leave_now may come too late / switching off counts as a crash |
