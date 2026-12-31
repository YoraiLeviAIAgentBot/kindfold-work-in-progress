# commands the agent can use

## every field

### my-commands: what the agent itself sees

```
Name · fields · answer in words. The descriptions are what a fresh agent reads; so they carry facts, no orders.
say     {room, words, short?, how?, may_cut?, may_wait?, may_be_interrupted?, answers?, belongs_to?, if_new?, again_of?} -> "sentence 7 is waiting" · then later as news: out, back, perhaps
        "Says or writes this in the room. It comes back to you once if somebody said something new first. again_of: number 7, said again; then it goes out.
         how: aloud or written, where the room has both."
listen  {at_most?: seconds} -> lines, or "nothing new since 21:47:03"
        "Waits for the next words. You also get words without it, before your next step."
lines   {nos} or {room, last: number} -> the lines
take_back {sentence} -> "back" or "out up to word 5"
choose  {name, value, room?, keep?: yes/no} -> "from now on: …", or refused with the range
forget  {name | all} -> what came along counts again
what_counts {name, room?} -> the value, and from which layer
join    {room, ring?: who, address?: text (only where the list says "given at join")} · leave {room} -> inside, ringing, waiting, refused (why; also "nobody would be told that a program hears along")
bring_in {room, who} -> asked, inside, refused (why)
rooms   {} -> which rooms, who is there, how I am in each, what doesn't work
what_happened {line | sentence | room, from: time, to: time} -> the log for this one, or for these minutes
let_me_finish {at_most: seconds} -> "your next thought is undisturbed, 2 min at most"
more_time {at_most: seconds} -> "asked"      I'm about to be stopped; 300 s at most, whoever runs me decides
name    {room, voice, name} -> "voice 2 is Lea, by her own word", until the ear is swapped
raise_hand {room, down?: yes/no} -> shown, or "no such thing here"
Every answer ends with the lines that came meanwhile, if there are any.
```

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **contracts-between-the-parts/my-commands.schema.json** | **rule** I speak, listen, leave by my own act | say, listen, join, take_back | own_say_passes | 33: smaller at_most / I'm answered earlier |
