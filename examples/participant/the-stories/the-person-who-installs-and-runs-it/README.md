# the person who installs and runs it

Alex, who runs it from taking the package to the first talk, a new voice, a new harness version

## C1 · 18:00

Alex types one command. It fetches our layers, gets Codex from its maker, and puts them together on this computer.

*packages → sandboxes*

**rule:** we never hand on the harness ourselves

**files:**  the one line that puts “participant” on the computer · $ participant get codex 4 → codex/package.toml · Containerfile.package · $ participant new ada codex 4 → /srv/ada, package.lock

## C2 · 18:05

Alex signs in the agent’s Telegram account first, and sees its chats with their numbers. Then Alex answers five things: which rooms, who may come in, which languages, may sound leave, and what may it do.

*packages → settings the agent can change → connect to the room*

**rule:** all else has a start value; at the start nobody may come in

**contract:** runner: start_list

**files:**  $ participant login ada ada-telegram → telegram/account.py · /srv/ada/start-list.toml, there since “new” as a copy of start-list.example.toml → start_list.py → runner.schema.json: start_list

**without it:** any stranger could ring and be let in

**gap found by this story:** “what may it do” was missing: I could have talked but done nothing, and Alex wouldn’t know why. Now the fifth question. And the list wants the number of a chat, which nobody knows before the account is signed in: so that comes first

## C3 · 18:07

Alex signs the agent in at the maker of the harness.

*sandboxes*

**rule:** one login for each agent, never in the image

**files:**  $ participant login ada → common/open_once.py, LoginDoor

**without it:** the first start ends here

**gap found by this story:** the walls let nobody reach the login page. Now one door opens once, only for that, then shuts

## C4 · 18:10

Alex starts it.

*packages → restart parts that died → connect and swap parts → connect to agent harnesses*

**rule:** “restart parts that died” first; is it the tested version?

**contract:** plug_in(card) · open(new) → ready

**files:**  $ participant start ada → start/starter.py, Starter · /srv/ada/run.lock · health_check.py · plugin_manager.py

## C5 · 18:11

Alex wants to know whether it works.

*restart parts that died → log without anyone’s words*

**contract:** runner: status, what_happened

**files:**  $ participant status ada → page/, StatusPage → runner.sock → health_check.py, log.py: what_happened(43)

**without it:** a wrong key looks just like a quiet evening

**gap found by this story:** only I was ever told. Now there is one page for whoever runs it: hears, speaks, in which rooms, what was given up

## C6 · 18:15

Dana rings. The agent picks up, they talk.

*connect to chats and calls → connect to the room → keep every message until read → deliver words to the agent → notice who is speaking → speak the answer aloud*

**rule:** Dana is on the list; picking up is my choice

**contract:** rings(Dana) → wake → join(room)

**files:**  phone/calls.py, PhoneCalls · mailbox.py · door_into_me.py

## C7 · 18:20

Dana: “look up the train”. The agent may do that.

*connect to agent harnesses → settings the agent can change*

**rule:** the harness asks: answered from the start list

**contract:** open{rules}; a no is told to me by the harness itself

**files:**  start-list.toml [5_may_do] asked_may_i, and for a page on the net also more = ["net:…"] → common/questions.ts, PermissionAnswers

**without it:** it waits for ever for somebody at the window

## C8 · 18:40

Alex finds the voice ugly and takes another one, a big one.

*connect and swap parts → connect to speech products*

**rule:** big ones run beside the package: Alex starts them, the manager only connects

**contract:** runner: instead(old, new)

**files:**  the status page → runner.sock → plugin_manager.py · sound_plugs/voice/bluetts/plug.py, card.toml

**without it:** the package could start anything on the computer

**gap found by this story:** nothing said who starts a program beside the package, or that Alex may swap at all. Now both do

## C9 · 18:43

The next sentence has the new voice. None is missing.

*connect and swap parts → speak the answer aloud → text to speech products*

**rule:** the old one ends its sentence first; if the new one dies, the old one is back

**contract:** instead → ok

**files:**  voice.py · my_sentence.py

**without it:** two voices at once

## C10 · two weeks on

There is a new Codex. The package brings it, tried beforehand.

*packages → sandboxes → connect to agent harnesses*

**rule:** the plug’s check first, in a sandbox beside, with a login of its own

**contract:** check “between adapter and harness”

**files:**  codex/version.lock → package.toml, version 5 · check_harness_plug.py · checks/same_talks.sh

**without it:** it gets old until the maker refuses it

**gap found by this story:** nobody was named who notices it. Now: whoever makes the package, never the agent itself

## C11 · 03:00

Alex exchanges it. The sign says “away”; only the harness stops, the adapter goes on hearing.

*packages → show what the agent is doing → keep every message until read → connect to agent harnesses*

**rule:** the old one stops, then the new one starts; same store, never both

**contract:** runner: stopping, harness_away, harness_back · close() · open(conversation)

**files:**  $ participant exchange ada 5 → start/exchange.py, Exchange → runner.sock · a copy of home/ beside it

**without it:** words of that minute would be lost

## C12 · next day

Alex adds Noa to the start list, in the middle of a call. Her next line is heard; nobody drops out.

*packages → restart parts that died → settings the agent can change → connect to the room*

**rule:** who may be heard counts at once; walls and keys only at the next start, and it says so

**contract:** runner: start_list → in_use

**files:**  $ participant list ada → start_list.py, StartList → runner.sock → health_check.py → door_into_room.py

**without it:** a restart, and out of the call

**gap found by this story:** the list was read only at the start

## C13 · in the evening

Alex stops it, in the middle of a meeting. It says “I have to go, bye”, and leaves. No empty seat stays behind.

*packages → restart parts that died → deliver words to the agent → hold the answer until it is sent → connect to the room*

**rule:** I’m told, also when I sit idle; it goes on as soon as I have nothing left to say, 60 s at most

**contract:** runner: stopping → close() → leave_now → {left}

**files:**  $ participant stop ada → starter.py → runner.sock → health_check.py → door_into_me.py · my_sentence.py · door_into_room.py: RoomsIWant

**without it:** our guest sits in the meeting, and nobody is behind it

**gap found by this story:** nothing said “now leave”; and the next start would have taken me back into every room

## C14 · a week on

Alex starts a second agent, Bob, on the same computer. Both come into the same call.

*packages → sandboxes → restart parts that died → connect to chats and calls → connect to the room*

**rule:** each has all of it for itself; they hear each other only through the room

**contract:** service-gate: take → waiting → begun → done

**files:**  $ participant start bob → starter.py · /srv/bob · sound_plugs/service.py: ServiceGate, /run/services/NAME.sock

**without it:** Bob’s long talk makes Ada deaf, or stopping Ada stops Bob

**gap found by this story:** both use one big writer: whoever waits in its queue was taken for dead
