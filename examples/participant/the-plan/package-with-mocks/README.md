# package with mocks

Stage 2. The question: can somebody install, start, stop, update and take back the whole thing, before anything real joins in? On paper; nothing was run. Everything here is **proposed** unless another folder says it.

## the empty computer

A virtual machine with a fresh Debian 13, on our own computer. Why not the computer itself: it isn’t empty; the steps need an administrator; and a power cut has to be tried. The machine is set back to “fresh” after each run, so the first install is really a first one each time. Size, a guess: 4 processors, 8 GB. The mock agent’s package asks for walls of 512 MB, or two agents wouldn’t fit.

## holes to close before it

| hole | the proposal | whose folder |
|---|---|---|
| **Two installed agents have no room in common.** In stage 1 one mock room serves both, in one program. Installed, each agent has a room program of its own, and nothing goes between two agents but the room. So Ben would never hear Ada | the mock chat also runs as a service, `mock-room`, in /run/services/, which every adapter already has. The room programs of ada and ben both connect to it, as they would to Telegram. It alone plays the script | mock chat and call |
| **The judge can’t see into the containers** | each mock writes what happened, with its time, one line each, into its own folder; the judge fetches these files at the end and asks the adapter `what_happened` through runner.sock | test conversations, `run_real.py` |
| **The talk says “clock: pretend”** | `run_real.py` always takes the real clock; the talk takes 75 seconds. Where the limits are 0.5 s apart it says “can’t tell”, not “green” | the same |
| **`get` knows no other place than an address on the net, and that address isn’t decided** | `participant get mock-agent 1 --from FOLDER`: the same layers and checksums, out of a folder. The line that installs `participant` takes the file from the same folder. So nobody has to decide the address yet | commands a person types |
| **How the mock agent learns its script** | a file in its work folder, `mock-talk.toml`: `talk = "written_talk"`, `i_am = "ada"`. Missing: it answers every line with one line. The room gets the talk as its address in the start list | mock agent |
| **No desktop, no password store.** Our first kind is opened by a person who signs in at a desktop; a bare Debian has none | `participant new` looks: no such store answers, then it says so and takes the second kind, systemd-creds. Both kinds are tried here, with an invented key | before the first start |

## which commands it needs

| | commands |
|---|---|
| **now** | `check`, `check ada` · `get mock-agent 1`, later `2` · `new` · `login ada ada-mock` (a pretended sign-in; shows the invented chats and people) · `list` · `start` · `stop` · `status` · `status --address` · `exchange`, both halves, and back · `save` · `put-back` · `remove` · `service start page` and `mock-room` |
| **can wait** | `login ada` for a harness: 3 · `status ada 43`: 4, it needs the log · `switch`, `get participant 5`: 4 · `swap`: 6 · `plug`: 8 · every other `service`: 6 to 8 |

## “install and run it”, with mocks

| step of the job | here | not seen here, comes in |
|---|---|---|
| know what will run | the same | |
| make the computer ready | all lines typed by somebody who didn’t write them | – |
| get the layers, make the agent | out of a folder; two agents, ada and ben | the harness from its maker: 3 |
| see what gets out | an empty Linux behind the walls; by name and by address | the names of a real harness: 3 |
| start the page and what is needed | the page; the mock room | speech model 6, phone and Meet 8 |
| sign in the rooms | pretended | 4 |
| the five questions | the same | |
| start, and talk | the judge plays the people | a real harness 3, a real person 4 |
| save, put back | the same | the maker’s own conversation files: 3 |
| update, go back | mock agent 1 to 2, and back; then a version 3 that never answers | can an older harness open the newer one’s talk: 4 |

## its order

1. The walls with an empty Linux.
2. One agent, “test correction arrives before the next step”.
3. Two agents, “test group chat in writing”.
4. The faults: Starter killed, adapter killed, the machine switched off properly and hard, the store locked.
5. Exchange and back. 6. Save, remove, and nothing is left.
7. The machine is set back, and somebody else does it all with the README alone.

## which holes can wait

| until | hole |
|---|---|
| 3 real Claude Code | cost of the login · which names it needs, and whether its own sandbox starts inside ours · what its maker’s terms allow |
| 4 real Telegram chat | the number for the account · who brings a version out · the address, as soon as a second computer or another person fetches it · how a foreign version is noticed · the way back for Starter |
| 6 real speech products | memory and disk with voices · do the products run on Python 3.13? |
| 7 real Telegram call | does the sound come from addresses nobody knows beforehand? |
| 8 second of each kind | the licences of WebRTC’s echo remover and of Piper, if they come second, as proposed · phone company and its cost · everything about Asterisk and Attendee |

## what stays useful

The mocks stay in the package. So on every computer `participant new trial mock-agent 1` shows without a login, and without money, whether the installation itself works.
