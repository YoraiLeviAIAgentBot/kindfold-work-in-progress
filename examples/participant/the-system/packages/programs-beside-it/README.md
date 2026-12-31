# programs beside it

Three programs made by others run beside the containers of the agents, and several agents share them. This folder says who installs, starts, updates and stops them. What we send them stands in the folder of the room or product. On paper; nothing was run.

**said** = in another folder · **read** = in the maker's pages, 31 December 2026 · **proposed** · **hole**

## the same for all three

| question | answer | mark |
|---|---|---|
| who starts it | a person: `participant service start NAME`. No Starter starts or stops it, or “stop ada” would make bob deaf | said for the big model; proposed for the other two |
| where it runs | containers of their own on the same computer, no root, started again by the computer | proposed |
| which version | one fixed version, by content (sha256), in a file beside its settings | proposed |
| when it is updated | by a person, never by itself, after its own check is green | proposed |
| the way back | the old version stays on the computer until the new one has carried a real talk | proposed |
| not there | the agent starts all the same and is told what doesn't work | said |

**One of our own: `mock-room`.** Only for trying it out: `participant service start mock-room` before the first agent, `stop` afterwards. It has no image of others, no key and no net. Its socket lies in /run/services/, which every adapter container sees, but can’t write into. Two agents can’t take the same seat: the second is refused. So whoever could open it could at worst play a pretended person (proposed). How it works: mock chat and call, inside.

All that a person can type to them: “commands a person types”.

## each one

| | big speech model | phone exchange: Asterisk | Meet guest: Attendee |
|---|---|---|---|
| needed only if | its card says needs.service | somebody rings by phone | there is a Google Meet |
| what runs | the model, and our waiting line in front | one program | its web program, a worker, a scheduler, Postgres, Redis, a file store; and a Chrome for each meeting |
| image from | hole: one for each product | its maker offers none (read). Proposed: we build it from Debian’s own package, 24.0.0, see inside | built from its source with its own Dockerfile, on this computer; about 5 minutes, says its page |
| version | model.lock | proposed: 24 or 22. Both are kept for years: 24 with all repairs until October 2030, 22 until October 2028. JSON over the WebSocket needs 22.8.0 or newer | one fixed state of the source. It brought out three versions in the last three days of December 2026 |
| settings | in the folder of the product | phone/asterisk/, example settings | a list with our values: inside |
| keys | none | its order interface, the phone company | see before the first start |
| dies | the waiting line notices | the room program notices: both connections close (phone calls) | the sound connection closes |

Read: [Asterisk versions](https://docs.asterisk.org/About-the-Project/Asterisk-Versions/) · [its WebSocket](https://docs.asterisk.org/Configuration/Channel-Drivers/WebSocket/) · [Attendee](https://github.com/attendee-labs/attendee)

## what we found out about Attendee

- **It wants wss://, always.** Its code refuses any other address for sound (bots/serializers.py). For its messages there is a switch, REQUIRE_HTTPS_WEBHOOKS = false; for sound there is none. So the way between the two containers needs a certificate of our own that the guest trusts: inside, proposed.
- **It wants a file store like Amazon's, or Azure.** Its settings call the keys required; an own store that speaks the same way can be named (AWS_ENDPOINT_URL). Its README says only Postgres and Redis are needed; its list of settings calls the store’s keys required. We order `recording_settings: {format: "none"}`, which its code knows. Whether it runs then without a store needs to be tested, first of all.
- **Its free directions are for developing.** Directions for running it in earnest belong to its paid plan, says its README.
- **Its licence** (Elastic 2.0) forbids offering it to others as a service. For one's own agents that isn't touched, as we read it; nobody with legal knowledge has looked.

So the Meet guest is by far the heaviest of the three. Proposed: last in the order, after a written chat, a Telegram call and the phone.

## the door between the guest and our room program

The guest is the one that connects; our room program listens. No other room needs a way INTO its container. Proposed: a net of its own that only these two containers are in, `beside-meet`; no port on the computer, none in the router. Then the room for Meet always lies in a container of its own. The same for the phone, `beside-phone`: there our program is the one that connects. Needs to be tested: a net shared by a container of an agent and one of the computer, without root.

- **A broken line comes back slowly.** Its page says it tries again every 2 seconds, 30 times. Its code waits 10 seconds, since July 2025. So after our room program is started anew, up to 10 seconds pass without sound; after 5 minutes the guest gives up for good. What is said meanwhile is thrown away, not kept. Read: [the code](https://github.com/attendee-labs/attendee/blob/main/bots/bot_controller/bot_websocket_client.py).

Every setting, and what a person types: [inside.md](inside.md).

## Tests: what we do -> what has to come out

```
  service_missing_is_told  the agent starts, the big model doesn't run -> it runs, and is told what doesn't work
  stop_ada_leaves_it       stop ada while bob uses the same model -> bob's next line has its words
  guest_without_store    Attendee without any file store, format “none”, a pretend meeting -> it comes in, sound both ways, nothing is stored
  guest_trusts_us        our own certificate -> the sound connects; another certificate -> refused, and the page says why
  mock_room_dies         mock-room killed during a talk -> both agents are told that the room is gone; back: in again
  phone_keys_apart       bob’s sign-in at Asterisk, ada’s call -> bob can’t hang it up
  service_back_again       the new version fails its check -> the old one runs again, from this computer, without the net
```
