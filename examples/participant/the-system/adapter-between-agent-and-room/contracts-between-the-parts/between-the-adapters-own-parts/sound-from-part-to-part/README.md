# sound from part to part

## every field

### sound-parts: straight from one to another

```
voice -> hearing, over voice-R.sock, to every hearing connected there (a joined room's, too):
tell i_sound {room, sentence, state: began | paused | on again | ended, n: first or last piece, at: steady time, cut_in: yes/no}
     at a hello of a hearing: the present state, and what sounded in the last 5 s (clean.longest). "at" compares two rooms; n counts only in its own
room -> echo remover -> hearing, writing down, listeners, over echo-R.sock:
     what the room tells (inside, over, held, back, came, left, muted, voice, line; first the present state with still: yes, then now_you_know) is handed on word for word, but only what its OWN room tells; from the other rooms it takes what leaves there, and their sound, not what they tell: Dana's voice from another room has to be compared with your line here. Each of these carries n, "from this piece on": orders and sound are two connections, and a "held" could overtake the last words. Hearing takes it up when it has reached n, at once if no piece comes; the voice doesn't wait for n. So the ear knows it also while the adapter is dead. Echo remover dead: straight from the room
hearing, writing down -> echo remover, over echo-R.sock:
ask again   {stream, from: n, to: n} -> {from: n}, then the cleaned pieces, marked "sent again"; it fetches them, and what I sent then, with room-plug's again. Echo remover dead: straight from the room, "not checked"
ask fits    {stream, from: n, to: n, late: seconds} -> {fits: yes | no | can't tell*}      0.1 s; no answer = can't tell = a person
echo remover -> my place, over control.sock:
tell heard_elsewhere {sentence, spoken_in: room, heard_in: room, found: yes/no, late?: seconds}      my place makes "joined" of it; three sentences without: no longer
tell delay  as in section 4, to my place, too: its dice need the way there and back
```

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **contracts-between-the-parts/sound-parts.schema.json** | **rule** the ear knows when I sound, without the adapter | i_sound, again, fits | direct_ways, i_sound_missing | 28: no common clock in three containers: at can't compare rooms / joined rooms only guessed |
