# before the first start

What has to be true of the computer, the accounts and the keys before `participant start` can work. On paper; nothing was run.

**said** = stands already in another folder · **read** = in the maker's pages, 31 December 2026 · **proposed** = ours, nobody has decided it · **hole** = nobody knows yet

## the computer

| what | how much | where from |
|---|---|---|
| processor type | x64 or ARM64 for Claude Code; only x64 for the Meet guest | read: [Claude Code](https://code.claude.com/docs/en/setup.md), [Attendee's Dockerfile](https://github.com/attendee-labs/attendee/blob/main/Dockerfile), linux/amd64 |
| memory for one agent, in writing | 4 GB for each container is our wall, a guess. Claude Code's page asks for a computer with 4 GB or more, so 4 GB for its container alone is the least, not generous | said: sandboxes; read: the same page |
| memory with voices | hole: needs.memory stands on no card yet. One number to hold on to: Whisper “small” on the processor took 1.5 GB in its maker's table | read: [faster-whisper](https://github.com/SYSTRAN/faster-whisper) |
| memory for the Meet guest | hole: a whole Chrome for each meeting, a database, a queue, a file store | |
| processors | 2 for each container is a guess; experiment 19 measures the sound products | said: sandboxes |
| disk | hole: images, models, one copy of home/ for 7 days after each exchange | |
| graphics card | none needed for the first version; some products ask for one | said: connect to speech products |

**Proposed, to try first:** 4 processors and 16 GB for one agent with voices. A guess, to be replaced by what experiment 19 counts.

## the system

| what | why | mark |
|---|---|---|
| Debian 13. Another Linux with systemd may do; nobody has tried one | Starter is a service, each container a unit of its own. Podman and Python come with it | proposed; kept up until 30 June 2030, read: [Debian](https://www.debian.org/releases/trixie/) |
| Podman 5.3 or newer, without root | before 5.3 its net (pasta) didn't let container and computer talk to each other | Debian 13 brings 5.4.2, read: [its package list](https://api.ftp-master.debian.org/madison?package=podman+python3+systemd&s=trixie). The reason read: [rootless tutorial](https://github.com/containers/podman/blob/main/docs/tutorials/rootless_tutorial.md) |
| the packages `passt`, `uidmap` and `dbus-user-session` | the net, the user numbers inside, and a service of an ordinary user | read: [Debian 13’s package list](https://deb.debian.org/debian/dists/trixie/main/binary-amd64/): Podman only recommends all three, so a computer set to “no recommended packages” would lack them |
| Python 3.13, for our own programs outside the containers | participant, Starter, page, waiting line. The same as inside: release | Debian 13 brings 3.13.5, read: the same list; kept up until October 2029, read: [Python](https://devguide.python.org/versions/) |
| a password store that programs can ask | no key lies readable in a file | said; two kinds, see “the power went out” |

## once, as administrator

Everything after this runs as an ordinary user.

| step | why | mark |
|---|---|---|
| install Podman and the three packages it only recommends | | read |
| give the user a range of 65,536 numbers in /etc/subuid and /etc/subgid, shared with nobody | the numbers inside the containers (1001, 1003, 1010 …, 2001) need places outside. Two users with the same range could reach each other's files | read: rootless tutorial |
| `loginctl enable-linger USER` | else the service starts only when somebody signs in, and ends when they leave | read: [loginctl](https://www.freedesktop.org/software/systemd/man/latest/loginctl.html) |
| make /srv/ada and give it to the user | an ordinary user may not write in /srv. Once for each agent: a second one needs the administrator again | proposed |
| perhaps: the wall by address and port | whether it can be put up without root needs to be tested | said: sandboxes |

As lines to type, for one agent called ada. **Proposed, never typed:**

```
sudo apt install podman passt uidmap dbus-user-session python3-venv
sudo apt install libsecret-tools            # only for the password store of a desktop
sudo loginctl enable-linger "$USER"
sudo install -d -o "$USER" -g "$USER" -m 0750 /srv/ada /srv/trial    # trial: a pretended agent, to try the computer without a login
grep "^$USER:" /etc/subuid /etc/subgid      # one line from each file; none: give the numbers by hand
mkdir -p ~/participant ~/.local/bin
```

**Then sign out and in again, once.** Only a new sign-in gives this user the services of its own that the packages just brought, and finds commands in ~/.local/bin. Sign in as this user itself, at the computer or with ssh; after `su` or `sudo -u` there are no services of one’s own. From memory, needs to be tested; `participant check` has a row for it: “services of this user answer”.

## putting `participant` itself on the computer

One line, as the ordinary user. **Proposed, never typed:**

```
python3 -m venv ~/participant/4 && ~/participant/4/bin/pip install 'https://ADDRESS/participant-4-py3-none-any.whl#sha256=CHECKSUM' && ln -sfn ~/participant/4 ~/participant/now && ln -sfn ~/participant/now/bin/participant ~/.local/bin/participant
```

- ADDRESS and CHECKSUM stand in the README of the version, so the line is copied whole. The address itself: hole, until it is decided whether everybody may read it.
- pip compares the checksum and refuses another file. Read: [pip](https://pip.pypa.io/en/stable/topics/secure-installs/).
- `participant` uses only what Python itself brings. So this one checksum covers all of it, and nothing else is fetched.
- Each version lies in a folder of its own, ~/participant/4. `now` is the link for the computer; each agent has its own link beside it: release, “the way back for Starter”.
- “command not found” after it: the new sign-in above was left out.

## the first time, in this order

Proposed. Before, it went in a circle: the start list wanted the number of a chat, and the numbers were shown only after signing in.

| | the person types | what it does | mark |
|---|---|---|---|
| 1 | `participant check` | says what is still missing | proposed |
| 2 | `participant get claude-code 4` | fetches layers and recipe, and puts them together here | proposed |
| 3 | `participant new ada claude-code 4` | makes the folders in /srv/ada, writes down harness and version in package.lock, copies the example of the start list, sets up its service and its daily copy; both stay off until the first start | proposed |
| | `participant check ada` | tries from inside the walls to get out: each time “refused” | proposed |
| | `participant service start page` | once for the computer: the page is there before any agent, at http://127.0.0.1:8137 | proposed |
| 4 | `participant login ada ada-telegram` | asks for which kind of room it is, and for what that room needs; gives the account its user number in room-numbers.toml, because its session needs an owner before any start; puts keys into the password store under this name; signs in; shows the chats with their numbers, and for a group its members with theirs: question two of the start list wants them | said; the first two questions and the members proposed |
| 5 | an editor, on /srv/ada/start-list.toml | the five answers, with the numbers from 4. Then `participant list ada`: ada is off, so it only checks the form and names the line that is wrong | said; the check proposed |
| 6 | `participant login ada` | signs in the harness, at its maker. The mock agent has no maker: “needs no sign-in”, answer 0 | said; the mock proposed |
| 7 | `participant start ada` | starts, or says which answer is missing | said |

**Who wants to try the computer first:** steps 2 to 7 with `trial` and `mock-agent` in place of `ada` and `claude-code`, and a mock room. No login, no money, no account. It answers: the installation works, and what is still wrong lies at the accounts. `participant remove trial` takes it away.

Without step 3 nobody had said which harness ada gets: the start list has five questions, and this isn’t one of them.

## the power went out

**Which one:** `participant new` asks whether a store of a desktop answers. Yes: the first kind. No, as on a bare Debian: it says so and takes the second (proposed). `secret-tool` alone is only the question; the store itself comes with the desktop.

| kind of store | for | after a power cut | mark |
|---|---|---|---|
| the one of the desktop, opened by signing in | a computer somebody sits at | the agent waits, asks each minute, and the page says why | proposed; asked through [secret-tool](https://manpages.debian.org/trixie/libsecret-tools/secret-tool.1.en.html) |
| systemd-creds with `--user`: an encrypted file for each key, opened with a key of the computer itself | a server nobody sits at | the agent starts by itself | proposed; since systemd 256, Debian 13 has 257; read: [systemd-creds](https://www.freedesktop.org/software/systemd/man/latest/systemd-creds.html) |

What the second one costs: whoever is administrator there, or carries off the whole computer and can start it, can open the keys. With a TPM2 chip the disk alone isn’t enough. Whoever runs it chooses; the first one is the start value. Needs to be tested: opening them from a service of an ordinary user, before anybody has signed in.

## ways in and out

| who | out | in from the internet |
|---|---|---|
| the harness | only the names in its names.toml, through ada-net. For Claude Code its page names api.anthropic.com, and platform.claude.com to renew a login; claude.ai and claude.com while signing in | none |
| Telegram, Discord, WhatsApp | the addresses on the card of the room | none: our program opens the connection |
| Google Meet | the guest's browser goes out | none. But the guest connects to OUR program: a door between two containers, see programs beside it |
| phone | to the phone company | hole: depends on the company. Proposed: Asterisk signs in there itself, so no port is opened by hand |
| status page | | none: only 127.0.0.1, port 8137 (proposed; `participant check` says if it is taken) |

A port open to the world is needed by nothing in this table except perhaps the phone.

Read: [the names Claude Code needs](https://code.claude.com/docs/en/network-config.md#network-access-requirements). It names more hosts, for telemetry, plugins and connectors; which of them may stay shut needs to be tested, experiment 27.

## accounts and keys

Costs are a hole wherever none is named: prices change, so they are looked up on the day.

| for | what is needed | who gives it | costs | where it lies |
|---|---|---|---|---|
| Claude Code | an own login for this agent: a Claude subscription, or the Console | a person signs in once, through the sign-in door | yes; how much: hole | home/, see the honest limit there |
| the other harnesses | an own login at each maker | the same | hole | home/ |
| Telegram | an account with a phone number of its own, and an api_id made with it: one number has one | a person, with the code Telegram sends | the number | password store; the session in rooms/ |
| Discord | an application with a bot; “Message Content” switched on by hand in its settings; invited to the server by somebody who may | a person | none found | password store |
| WhatsApp | a number that may be lost | a person scans a code | the number | rooms/ |
| Google Meet | nothing to knock as a guest; an own Google account where guests may not come in | a person | none found | hole |
| phone | a number at a company that offers SIP | a person signs a contract | yes; how much: hole | password store |
| Attendee, our own copy | its own API key, two secrets it makes itself, a database password, keys for a file store | whoever runs it | none for the program | hole |
| images | reading: none if public. Bringing out: a token of the register | whoever brings out | see release | never on the computer of whoever only runs it |

**What Telegram's page warns of:** accounts used by programs other than its own are put under observation. An account that can't be lost doesn't belong here.

Read: [Telegram api_id](https://core.telegram.org/api/obtaining_api_id) · [Discord, privileged intents](https://docs.discord.com/developers/events/gateway): below 10,000 users the switch is enough, no approval · [Attendee, settings](https://github.com/attendee-labs/attendee/blob/main/docs/environment-variables.md)

What costs money, or signs something in a person's name, is done by that person, never by an agent.

## check.py: proposed

`participant check` looks at every row of the first three tables that a program can see, changes nothing, and prints one line for each: fits, missing, or can't tell. `participant start` asks the same before it starts anything.

## Tests: what we do -> what has to come out

```
  check_changes_nothing  the computer before and after `participant check` -> the same
  one_missing_is_named   each row taken away once -> that row says “missing”, nothing starts
  order_without_circle   an empty computer, pretend rooms and a pretend harness, only the lines of this table typed -> it runs; no step asks for what a later one gives
  other_checksum         one letter of the file changed -> pip refuses it, the folder of the old version is untouched
  after_power_cut        the computer off and on, nobody signs in -> first kind: nothing runs, the page says why; second kind: the agent is back
  walls_are_tried        `participant check ada` with one wall left open on purpose -> it names this wall, answer 1; afterwards no container is left
  cant_tell_is_said      a row it may not look at -> “can't tell”, never “fits”
```
