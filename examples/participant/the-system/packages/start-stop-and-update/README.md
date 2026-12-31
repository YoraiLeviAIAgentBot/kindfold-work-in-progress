# start stop and update

On paper, nothing built. Runs on the computer, outside the containers.

## start-list.example.toml

```
# Five answers. One is missing: nothing starts, and it says which. Never a password in here, only its NAME.
v = 1
agent = "ada"                                  # invented

[1_rooms]                                      # [R]
rooms = [
  {id = "tg:family", way = "telegram", kind = "chat_group", key = "ada-telegram", address = "-1001"},
  {id = "tg:call",   way = "telegram", kind = "call_group", key = "ada-telegram", address = "-1001"},
]
# address = WHICH one it is, written as the way needs it: Telegram the chat's number · Discord "server/channel" · Meet the link ·
# phone the number or the extension. Missing where the way needs one: no start, it says which. `participant login` shows the chats
# of this account with their numbers. A link that comes only later: address = "given at join". Never logged
                                               # rooms = which I MAY enter. Whether and when I go in: [J], join() is mine

[2_who]                                        # [R]
"tg:family" = [{name = "Dana", account = 5001}, {name = "Noa", account = 5002}]
"tg:call"   = "as tg:family"
# nobody by default. Anybody else who comes in is heard only if this says: others = "heard"
others = "not heard"
newcomers_are_told_by = "agent"                # "room sign" (only where the room's card says shows_program = yes), "agent" or a name

[3_languages]                                  # [R] a start value, I may change it for a room [J]
expect = ["he", "en"]                          # empty: guessed

[4_sound]                                      # [R]
may_leave_this_computer = false                # true only with: to = ["name of the service"]

[5_may_do]                                     # [R]; the walls come from here
level = "work folder"                          # only talk · also read · work folder · more
work_folder = "/srv/ada/work"
more = []                                      # by name: ["net:example.org", "tool:git push"]
asked_may_i = {default = "no", yes = []}       # the harness asks "may I?": answered from here, never by the adapter

# as walls: only talk = no /work · also read = /work, read only · work folder = /work, writable ·
#   more = that, and each name: "net:…" goes to the go-between, "tool:…" to the rules for "may I?"

# Everything else has a start value and stands in settings.default.toml.
```

## What lies where while it runs

```
ON THE COMPUTER (folder of this agent; survives every exchange)
/srv/ada/
├─ start-list.toml          read only by Starter, which tells the adapter (runner.start_list) and the plug (open{rules}); so ada-harness never sees who is on my list
├─ run.lock                 held while it runs: never two adapters for one agent
├─ package.lock             which package each half runs: runs = {harness = "4", adapter = "3"}, before = {harness = "3", adapter = "2"}; two numbers, because the halves are exchanged one at a time; last_end = "stop", from a stop until the next start has emptied my_rooms
│                           while an exchange is under way one line more, written BEFORE each step:
│                           exchange = {what = "harness" | "adapter" | "both", from = "3", to = "4", at = "stopped" | "copied" | "adapter started" | "started"}
├─ room-numbers.toml        accounts: "ada-telegram" = 1010 …; rooms: "tg:family" = 1, "tg:call" = 2 …, each one R, and beside it its way, kind, account and address as they were; written by Starter, and the number of an account already by `participant login`, before the first start (proposed); one of these four is different in the start list ("given at join" isn't compared): refused, see A ROOM TAKEN AWAY; new: the largest + 1, never given twice, whatever the order in the start list
├─ adapter/   (1001, 0700)  news.sqlite (in it my_rooms: where I want to be), sentences.sqlite, my-settings.yaml, log.sqlite, conversation (which one is mine: written at the answer to open())
├─ watch/     (0, 0700)     run (118): only “restart parts that died”; with its three rights it couldn't open a folder of 1001
├─ rooms/     one folder for each room account, each with a user number of its own (1010, 1011 …), 0700: read_mark, the signed-in session
├─ home/      (2001, 0700)  .claude/ : my conversation, my login, my notes
└─ work/      (2001, group 0, 2770)   my work folder; group 0 inside is the person's own group outside, so they can open it (needs to be tested)
Keys: in the computer's password store; put in at the start as a file for ONE program, in memory only. The store is still locked (the computer came on by itself, nobody has signed in): Starter waits, asks again every minute, and the page says why nothing runs. It never keeps a copy to get around that. For a server a second kind of store, which opens with the computer: before the first start, “the power went out” (proposed).

CONTAINER ada-adapter                          CONTAINER ada-harness      (the same image)
/opt/participant/   read only                  /opt/harness/  /opt/participant/   read only
/data/       = /srv/ada/adapter; /watch/       /home/harness/ = /srv/ada/home
/rooms/      = /srv/ada/rooms, each folder only for its own number
/keys/ada-telegram   only for 1010, 0400        /work/        = /srv/ada/work
/run/parts/  3770, group inside: control.sock,     (no keys, no sound, no “keep every message until read”: they aren't there)
             watch.sock (for “restart parts that died”),
             one NAME.sock for each room, and for      /tmp    in memory, with a limit
             each room R (its number) echo-R.sock,
             hearing-R.sock, voice-R.sock,
             listener-NAME-R.sock
             sockets 0660; 1001, 1003 and each room number are in the group
/run/runner/ runner.sock, for whoever runs it
/run/door/   = the one shared folder           /run/door/    the same folder, READ ONLY
   door.sock  1001, 0666                          door.sock
Net: only the rooms' addresses, and the        Net: only its model, by name, plus what "more" names
     services named in the start list
CONTAINER ada-net: the small go-between of sandboxes; my harness reaches the net only through it. The same image as the others, started with net_names.py, as an ordinary user. The short container that copies and gives folders their owner: the same image, too, without a net.
/run/parts, /run/runner, /run/door are folders of the computer, in memory, one set for each agent: that is how a second container gets the same one. Before a socket is opened, an old file of that name is removed (left by a crash; the lock makes sure nobody uses it).
CONTAINER ada-room-ACCOUNT, one for each account, never two with the same signed-in session; for an account that is added while all runs, for a big one, and ALWAYS for foreign code (not from participant-connect-to-chats-and-calls), also when it stands in the start list: else it could read the sessions of the others: its image, its own key, the addresses on its card, /run/parts/. Its code, its key and its address are three walls of a running container; none can be opened from outside without starting it anew, and that would throw me out of a call. With the next package it moves in. Needs to be tested: the same steady clock and the same user numbers in all containers.
WHO MAY OPEN WHICH SOCKET in /run/parts: whoever opens one asks the system for the user number at the other end (SO_PEERCRED), before hello. NAME.sock, echo-R, hearing-R, voice-R, listener-NAME-R: opened by or for 1003 only. control.sock and watch.sock: all, but orders to start and stop only from 1001, and the account number must own the rooms it names in hello. Anybody else: closed, one line in the log. Else room A could hear the raw sound of room B. Needs to be tested: is the number right across two containers?
WHY the same folder may be 0666: only these two containers have it, and the plug learns the start number from the answer to its hello.
Deaf note of the hook ("told already"): /tmp/participant-deaf in the harness's own memory, not in the shared folder: it has to work when the adapter is gone.

WHO RUNS AS WHOM
 ada-harness   user 2001, no new rights ever, all special rights taken away, root folder read only
 ada-adapter   “restart parts that died” stays root inside, with three rights only (become another user, twice; end a program): it starts dead parts again as 1001, 1003, 1010 … It reads no words and opens no net. All others are never root

WHO MAY READ WHAT            “keep every message until read”, log   my conversation   keys of a room   raw sound   work folder
 the agent and its steps     only by asking yes               no               no          yes
 the plug, the hook          no             as the agent      no               no          as the agent
 adapter                     yes            no                no               no          no
 room program                no             no                its own          its room    no
 sound programs              no             no                no               yes         no
 whoever runs it             yes            yes               yes              no: never on the disk   yes
   (with the rights of the computer's owner; page and commands never open the files, they ask runner.sock)
rooms/: read and written only by the room program, read by whoever runs it. A signed-in session is as good as a key: never in a log, never in a copy that is handed on.
My login lies in home/: a step of mine CAN read it. What leaves is held only by the net wall.
Honest limit: plug and agent are the same user. The agent can't change the plug (read only), but could end it. Then “restart parts that died” sees it, and the sign says "away". [D]
A step could speak to door.sock itself, as if it were the plug. It gains nothing: say() and listen() are its own anyway; "read(43)" it could claim, and would only fool itself.
```

## It works: what a person looks at, room by room

Proposed. The status page shows that the programs live; only a talk shows that it works.

| room | the person does | it works when |
|---|---|---|
| every written chat | writes one line from their own account | an answer that fits comes, and it stands there once |
| every written chat | writes “stop, one more thing” while the agent works | the agent takes it up before its next step |
| every room with sound | says one sentence | the answer fits the words |
| every room with sound | speaks into the agent's sentence | the voice stops, and the agent answers the new words |
| phone | rings the number, then hangs up | it is answered; afterwards nobody is rung |
| Google Meet | lets the guest in, later puts it out | it says it is a program; it stays out |
| all | `participant stop`, then `start` | out of every room; afterwards the agent still knows the talk |
| after each update | goes back once, `back_again` | the old version runs within 3 minutes, with the conversation, and no line is missing |

## Tests: what we do -> what has to come out

```
  no_address, no_product  no start, the right name in the message
  slow_first_start   the adapter needs 20 s -> start_list is "kept" at once, status never says "down"
  start_from_nothing an empty /srv/ada, one list with a chat and a call of the same account and one foreign room, all pretended -> this order in the log, each program once, no socket twice
  who_am_i           a step asks who it is -> 2001; it tries to become another user -> refused
  hook_heard         after each start one harmless step: was the adapter asked? If not, I'm told "words reach me only after a step"
  start_list         each of the five answers left out once -> no start, the right name in the message; a password in it instead of a name -> refused
  other_rooms_sound  a room program connects to another room's socket, and says hello under its name -> refused both times
  order_changed      the rooms in the start list swapped -> each opens its own folder
  starter_dies       Starter killed during a talk -> back by itself, the talk goes on, one ada-adapter
  stopped_stays_off  stop, then the computer off and on -> nothing runs
  store_locked       the computer comes on, the password store is locked -> nothing runs, the page says why; opened: it starts by itself
  two_starts         start ada twice -> the second says "runs already"
  harness_killed     in the middle of a step -> the adapter stays in the room; Starter starts it again; the same conversation; the lines again
  harness_dies_often 4 times in 5 min -> after the third new start it stays off, the page says so, the sign says "away"
  other_rooms_key    the room program of one account opens the key and the folder of another -> refused
  room_container_killed   ada-room-ACCOUNT killed during a chat -> in it again by itself, the missed posts once each
  runner_only        a step, and a room program, look for runner.sock -> it isn't there
  exchange           package 3 -> 4 during a pretend talk -> no line lost, no sentence twice
  exchange_killed    Starter killed once after each of steps 5, 6, 7 -> one harness runs, its conversation opens, no line lost
  copy_is_whole      exchange in the middle of a long thought, then back -> the conversation opens, its last entry is the one before the stop
  back_with_login    the login renewed under package 4, then back to 3 -> no new sign-in
  stop_says_goodbye  stop during a talk -> "you will be stopped in 60 s" arrives, waiting sentences are "back", then nothing runs
  stop_wakes_me      idle, then stop -> told within 1 s
  nothing_to_do      idle, no sentence, stop -> woken once, closed after that thought, long before the 60 s
  goodbye_is_heard   say() as my last act before the stop -> heard, then closed
  more_time          "5 min" and a yes -> 5 min; no answer -> stopped at the old time
  stop_leaves_rooms  stop during a pretend meeting -> out of each room, then the programs end, nothing started again, no guest left
  stop_without_adapter   the adapter killed, then stop -> each room left all the same; then start -> in no room
  stop_killed_between    Starter and adapter killed after the first of three exits, then start -> in no room
  off_in_a_call      the computer off and on -> back in the chat and the meeting, no phone rung
  off_between_turns  harness 4, adapter 3, off and on -> the same two run
  exchange_while_off     ada is off, exchange to 4, then start -> 4 runs with the conversation; the same with a 4 that never answers -> 3 runs again
  exchange_adapter   a pretend chat and a pretend phone -> chat: in again, the hole told; phone: warned before, nobody rung
  own_container_stays    the adapter exchanged, the phone in a container of its own -> the call goes on
  other_contract     harness-plug 1 against 2, once with a new adapter, once with a new harness -> both exchanged; I hear the next line
  back_keeps_words   the new adapter hears 3 lines, fails, the old one starts -> it hands me these 3 lines
  slow_schema        003_….sql takes 60 s -> the adapter ended 0 times, the harness starts after it
  off_order          the system tells Starter to end -> leave_now answered before any container is gone
  stop_adapter_dies  killed 10 s after "stopping" -> told once, closed at the time named + 10 s at the latest
  stop_wont_end      a thought that won't end -> the harness container ended at the time named + 10 s
  exchange_silent    the adapter hangs, exchange adapter, the phone in a container of its own -> the call goes on
  link_again         joined with a link, computer off and on -> in again, the link in no log
  room_added_in_call a new room of a running account, then one of a new account, during a call -> both ready, no hole in the call; still there after a new adapter
  removed_while_off  a room taken from the list while nothing runs, put back later -> not in it
  removed_while_inside   taken from the list during a meeting -> no guest left, I'm told
  address_changed    the same id, another address, while it runs, and while it is off -> refused, with the name of the room
  join_without_net   join() with the net down -> told at once; the net comes back -> not in
  ear_follows_me     memory for one ear, two rooms with sound, I join the second -> I hear there within 10 s
  one_account_two_rooms   foreign -> one container
  stop_all_dead      ada-adapter killed whole, then stop, then start -> in no room; I join one, the adapter is killed -> back in that one
  ear_keeps_its_place    memory nearly full, the ear killed, a room added in the same second -> the ear is back, the room refused
  memory_free_again  a room refused, then another one goes -> its ear starts by itself, told once
  names_as_in_the_example    start-list.example.toml as it stands -> accepted
  added_while_idle   idle, a room is added -> woken once, told once
  last_room_gone     the only room of a foreign account taken away -> its container ends, not started again
  sound_to_added     a new name in sound.to while it runs -> "at the next start"
  stop_one_of_two    stop ada -> bob's next line has its words, the page still shows bob
  services_read_only a part of ada's tries to make a file in /run/services -> refused
  both_too_big_at_boot   the same, started by the system -> both start, the numbers on the page
  two_chats_one_account  marks 90817 and 312, off, a post in each -> both fetched
  too_big_together   two agents, their limits over what the computer has -> the numbers, before the start
  no_memory_left     the added room doesn't fit -> refused, with the numbers; the call goes on
  two_agents         both run; one is stopped, exchanged, its adapter killed -> nothing changes for the other
  two_agents_apart   bob's step looks for ada's folders, sockets, go-between -> nothing there
  other_base         a layer made with another Python -> no package, and it says which
  contract_no_package    one card with another number -> no package, and it says which part
  use_empty_no_package   use has an empty place that isn't listener -> no package
  version_not_checked    the harness says another version than package.toml -> told once on the page and in my first words; it runs all the same
  list_adds_noa      Noa added during a call -> her next line is heard, the call goes on
  list_wrong         one line wrong -> the old list counts, the message names the line
  back_again         package 4 never answers -> 3 runs again within 3 min, with my conversation
  nothing_left       stop -> no program, no container (ada-net and each ada-room-ACCOUNT too), no socket, no lock is left
```

## where the rest lies

- [inside.md](inside.md): the steps of start, stop, a new harness version and a new adapter
