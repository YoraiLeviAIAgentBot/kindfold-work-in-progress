# commands a person types

Every word of `participant` in one place, and how it reaches a Starter that is already running. Until now they stood in seven folders. On paper; nothing was run.

**said** = in another folder · **proposed**

## the words

| word | what it does | asks at the keyboard before | mark |
|---|---|---|---|
| `check` | reads the computer, changes nothing; one line for each row of “before the first start” | – | proposed |
| `check ada` | tries the walls: a short container with the walls of ada, and in it breakout.sh: a file outside, a foreign address, the keys, another user. One line for each: “refused” is good. No login needed; ada may run meanwhile. The container goes at the end | – | proposed |
| `get claude-code 5` | fetches our layers and the recipe, gets the harness from its maker, puts the image together. What runs is not touched. `--from FOLDER`: out of a folder instead of the net, with the same checksums (proposed) | – | said |
| `get participant 5` | puts a new `participant` beside the old one; no agent uses it yet | – | proposed |
| `new ada claude-code 4` | makes the folders in /srv/ada, writes package.lock, copies the example of the start list, sets up the service of Starter and the daily copy; both stay off until the first start | /srv/ada/package.lock is there: refused, ada exists already. An empty /srv/ada, made by the administrator, is what it expects | proposed |
| `login ada ada-telegram` | signs in a room account; shows its chats with their numbers, and for a group its members with theirs. At the keyboard only, never in a log | which kind of room, the first time; what that room needs; “signed in already: anew?” | said; the members proposed |
| `login ada` | signs in the harness at its maker | the same | said |
| `start ada` | `check`, then the start; ends when the agent is ready or says what is missing | two agents too big together: go on? | said |
| `stop ada` | the agent is told, says goodbye, leaves each room; 60 s at most until it closes | says first what is running and will stop with it | said |
| `status`, `status ada` | the rows of the page, in the window; with a number, `status ada 43`: what became of line 43, without its words; `status ada sentence 12` the same for something the agent said. No number, because the word never came: `status ada "family group" 21:45 21:50` shows each stop that something reached in these minutes, and the last one (proposed). All three ask the inside, runner.sock, what_happened | – | said; “sentence” proposed |
| `list ada` | reads the start list again; says what counts now and what only at the next start | – | said |
| `plug ada parrot` | checks the card of a new kind of room and makes its image known | – | said |
| `exchange ada 5` · `… 5 adapter` | the harness of version 5, or the adapter | a call would end: now, or when it is over? | said |
| `exchange ada 4` | back by hand, the same way. Can the old harness open what the new one wrote? Experiment 29; if not, the copy of home/ is taken, and what the agent did since is told to it as missing | says that before | proposed |
| `switch ada 5` | gives this one agent the Starter of version 5; `switch computer 5` the page and the word itself | – | proposed |
| `swap ada OLD NEW` | another voice, another writer; the same as on the page. A big one has to run already | – | proposed |
| `status --open` · `status --address` | opens the page in a browser · prints its address with a secret that is good once: for a browser that can’t open our file, or on another computer. How: “status page” | – | proposed |
| `save ada` · `put-back ada DAY` | upkeep | put-back: shows what it sets aside | proposed |
| `remove ada` | upkeep | shows each thing by name | proposed |
| `service start NAME` · `stop` · `state` · `exchange NAME N` | page, waiting line, and the programs beside it | stop: names the agents that will lose something | said; state and exchange proposed |

## when the agent is off

Then no Starter runs and nobody answers at its socket. Nobody should have to start ada in order to remove it. Proposed:

| ada is off | words | how |
|---|---|---|
| the word does it by itself | `save`, `put-back`, `remove`, `switch`, `exchange`, `list`, `plug`, `login` | it takes run.lock first, as Starter would; so no start can come in between. The lock is held, and nobody answers: “busy, or its Starter hangs”, answer 1 |
| it answers from what lies there | `status`, `status ada` | package.lock, and what the computer says about the service |
| nothing to do | `stop` | “is off already”, answer 0 |
| the same as when it runs | `check ada` | a container of its own, beside ada’s |
| start first | `swap`, `status ada 43`, `status ada ROOM FROM TO` | only the running inside can do it: neither the word nor the page opens the agent’s files |

- `list` only checks the form then; it counts from the next start.
- `exchange` while off: home/ is copied (not for the adapter alone), then package.lock says at = "started". The next start starts the new version and waits: it answers within 2 minutes, done; else back to the old one. Not at = "copied": that means “the new one never ran”, and the start would quietly take the old one.
- `start`, and ada runs already: “runs already”, answer 0.

## signing in while the agent runs

- **The harness:** the page says “signed out: participant login ada”, and ada runs. The word sends `login_begins`; the person signs in through the sign-in door; the word sends `login_done`. Then Starter tells the adapter harness_back, and the agent is woken with what waited. The window is closed before: the door is shut, and nothing has changed.
- **An account of a room, not in the start list yet:** nothing runs it, so signing in is free; then `list ada`.
- **An account of a room that runs:** refused, “stop ada first”. Else two programs would hold one session, and some services then throw out both.

**Three answers, the same for every word** (proposed): 0 = done; 1 = refused or failed, the last line says why and what a person can do; 2 = can’t tell whether it was done. Another program can go by the number, a person by the line.

**Who asks “are you sure”:** the word, never Starter. Starter answers 1 with needs = what the person has to know, for instance the call that would end; the word shows it, asks, and sends the order again with the choice in it. Nobody sits at the keyboard: the choice stands on the line, `--now`, `--after-the-call` or `--yes`; missing: answer 1, and nothing was done.

**What `login ada NAME` does itself, and what the room does** (contract “between adapter and room”, proposed): the word starts the room’s own code alone, never while that account runs, in the container that room will have, with nothing but the addresses on its card. It asks the person what `needs()` lists, puts what is secret into the password store, calls `sign_in`, passes on what the room asks only later (a code, a picture to scan), and prints `chats()`. It knows no service by name, so a new chat app needs no change here. Refused: nothing is kept.

## one number for everything that comes out

Proposed: layers, recipes and `participant` come out together, under one number: 4, then 5. The number of the harness itself stays its maker’s own; package.toml says which one lies in 5. So nobody has to look up what fits what.

## how a word reaches the Starter that runs

There was a hole: nothing said how `stop` reaches a Starter that has been running for days. Proposed:

- Each Starter opens one socket, `/run/user/NUMBER/participant/ada.sock`, 0600: only the same user of the computer.
- One line of JSON goes in; lines come back until one has `done`. The connection closes earlier: answer 2, “can’t tell”, and `status` says how it stands.
- The word may be newer than this Starter, because each agent has its own link. So each line carries `v`; a word the Starter doesn’t know is refused with “Starter first: participant switch ada 5”.
- The order is carried out by the Starter, not by the window: the window may be closed.
- One order at a time. A second one gets “busy with: exchange, since 21:47”, but `status` is always answered.

```
-> {"v": 1, "do": "stop", "agent": "ada"}
<- {"done": true, "answer": 1, "why": "this ends with it", "needs": {"rooms": ["tg:call"], "doing": "copies photos"}}
                                         # the person says yes
-> {"v": 1, "do": "stop", "agent": "ada", "sure": "yes"}
<- {"at": "told, 60 s at most"}
<- {"at": "left tg:family, tg:call"}
<- {"done": true, "answer": 0}

do = stop | status | list | plug | swap | exchange | save | login_begins | login_done
     put-back, remove, switch: the word stops ada first, then does them itself, as when ada is off
     stop also has: sure = "yes"; missing: answer 1, needs = {rooms, doing}
     login_begins, login_done also have: account = "ada-telegram"; missing: the harness
     exchange also has: to = "5", what = "harness" | "adapter" | "both", when? = "now" | "after the call"; missing, and a call would end: answer 1, needs = {rooms}
answer of status = {state: off | waits | starting | runs | stopping | exchanging | given up,
     why?: "the password store is locked", since, versions: {harness, adapter, starter},
     exchange?: {from, to, at}, last_copy?, starts: [{at, why}]}      # the last three
answer 1 also has: why = "…", then = "what a person can do"
```

`start` can’t go this way, because nothing runs yet: it switches the service on (`systemctl --user start participant@ada`), then asks here until the agent is ready.

What Starter and the adapter say to each other is another contract: “between adapter and whoever starts it”.

## Tests: what we do -> what has to come out

```
  every_word_is_here     the words the program knows, against this table -> the same
  window_closed          `stop ada` typed, its window closed at once -> the stop goes on to its end
  second_order           `exchange`, and in the middle of it `stop` -> “busy with: exchange”; `status` is answered
  older_starter          the word is version 5, this Starter 4, a word it doesn't know -> refused, and it says what to type first
  connection_breaks      Starter killed after “told” -> answer 2, never 0
  new_in_empty_folder    /srv/ada is there and empty -> `new` works; a second time -> refused, nothing is changed
  every_word_while_off   ada is off, each word typed once -> as in the table; none of them starts ada
  start_in_between       `remove ada` works on an agent that is off, and `start ada` is typed -> start is refused
  login_wakes            signed out while two lines wait; signed in -> the agent has both within seconds, without a stop
  login_room_runs        `login ada ada-telegram` while its room runs -> refused, the talk goes on
  no_keyboard            `exchange` during a call, typed by another program, without a choice -> answer 1, the call goes on
  other_user             another user of the computer opens the socket -> refused
  members_not_logged     `login` shows a chat with an invented name -> the name is in no log
```
