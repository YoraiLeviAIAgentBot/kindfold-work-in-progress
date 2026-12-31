# test group chat in writing

scripts/written_talk.yaml, written out. **Stage 1 of the plan:** the people and agents of the test group call with voices, all in writing. Stage 5 is the test group call with voices, with voices.

Thought out from the rules, never played, not even by hand. The limits are our proposals.

- **It needs:** build steps 1 to 4 of the adapter, the mock room, the mock agent, the talks and the judge. No sound part and no mock of one.
- **It asks:** did every post reach every agent, how late, and only once? What an agent makes of it isn't asked.

```
name: written_talk             # invented people, invented photos
clock: pretend
seed: 7
rooms:
  tg:spring: {card: chat_group, answers_after: 0.2}
agents:                        # two adapters; neither knows the other
  ada:
    card: deaf_thinker
    does:
      - if: {has: "copy the March and April photos"}
        do: [{think: 20}, {step: copy, takes: 30}, {end: finished}]
      - if: {has: "with the dog"}
        do: [{think: 5}, {step: copy, takes: 30}, {end: finished}]
      - if: {has: "leave out the one from the lake"}
        do: [{think: 5}, {step: copy, takes: 30}, {end: finished}]
      - if: {has: "which folder"}
        do: [{think: 5}, {say: "The one called Spring."},
             {end: finished}]
  ben:
    card: deaf_thinker
    does:
      - if: {woken: true}
        do: [{think: 8}, {end: finished}]
play:
  - {s: 0,   who: dana, post: 90831,
     words: "Ada, please copy the March and April photos."}
  - {s: 6,   who: alex, post: 90832,
     words: "Only the ones with the dog."}
  - {s: 6.4, who: noa,  post: 90833, words: "And not the blurry ones."}
  - {s: 14,  who: dana, post: 90834, words: "April is already done."}
  - {s: 24,  who: noa,  post: 90835,
     words: "Please leave out the one from the lake."}
  - {s: 40,  who: alex, post: 90836, words: "Wait, which folder?"}
  - {s: 50,  tells_again: 90835}                      # NEW
  - {s: 57,  net: gone, for: 12, agent: ben}
  - {s: 60,  who: alex, post: 90837,
     words: "And tell me when it's done."}
every_line: [once, right_name, in_order, nothing_added]
expect:                        # no "agent": for each of the two by itself
  - {event: "handed 90831", within: 1.5, of: "post 90831"}
                               # Ada: written while she thinks
  - {event: "handed 90832", agent: ada, before: "began copy"}
  - {event: "handed 90833", agent: ada, before: "began copy"}
  - {event: "handed 90834", agent: ada, before: "began copy"}
  - {event: "handed 90835", agent: ada, before: "began copy"}
                               # Ada: while the copy runs, and it runs on
  - {event: "handed 90836", agent: ada, within: 2, of: "post 90836"}
  - {event: "handed 90836", agent: ada, before: "over copy"}
  - {count: "began copy", agent: ada, is: 1}
  - {event: "over copy", agent: ada, within: 30.5, of: "began copy"}
  - {event: "handed 90837", agent: ada, within: 1.5, of: "post 90837"}
                               # Ada's own post, once; Ben has it, too
  - {count: "out tg:spring", agent: ada, is: 1}
  - {event: "handed ada 1", agent: ben, within: 9.5,
     of: "out tg:spring"}
                               # Ben: 9.5 = 1.5 + 8, one thought
  - {event: "handed 90832", agent: ben, within: 9.5, of: "post 90832"}
  - {event: "handed 90833", agent: ben, within: 9.5, of: "post 90833"}
  - {event: "handed 90834", agent: ben, within: 9.5, of: "post 90834"}
  - {event: "handed 90835", agent: ben, within: 9.5, of: "post 90835"}
  - {event: "handed 90836", agent: ben, within: 9.5, of: "post 90836"}
                               # the post that came twice
  - {count: "read 90835", is: 1}
                               # Ben's net: told once, and the post of
                               # that time is fetched. 14 = 5, a guess,
                               # + 8, one thought + 1
  - {count: "told away from", agent: ben, is: 1}
  - {count: "told away from", agent: ada, is: 0}
  - {event: "handed 90837", agent: ben, after: "over net"}
  - {event: "handed 90837", agent: ben, within: 14, of: "over net"}
cases:
  adapter_dies:                # Ada's; Noa writes meanwhile. All of the
                               # above still holds
    change: {play+: [{s: 23, die: adapter, agent: ada, back: 2}]}
  ada_dies:                    # one post waits for her
    change: {play+: [{s: 44, die: agent, agent: ada, back: 18}]}
    expect:
      - {event: "handed 90837", agent: ada, after: "died agent"}
      - {count: "read 90837", is: 1}
      - {event: "handed 90836", agent: ben, within: 9.5,
         of: "post 90836"}     # Ben notices nothing of it
catches: [words_waiting, same_post_twice]
```

## The card of both agents

```
# scripts/cards/deaf_thinker.toml
harness = "mock"
version_checked = ["1"]
way = "in one program"
ending_stops_step = "no"
go_over = true
words_at_go_over = true        # so Ada has second 40 at 41, not at 44
tells_done = "yes"
tells_background_end = "no"
refusal_is_silent = "no"
tells_helpers = true
tells_tidying = "no"
longest_text = 9000
needs = []
[moments]
free              = {can = "yes", how = "wake", late = 0}
thinking          = {can = "no",  how = "end answers can't", late = 0}
"command runs"    = {can = "yes", how = "to the background", late = 0}
"other step runs" = {can = "yes", how = "to the background", late = 0}
"before a step"   = {can = "yes", how = "want", late = 0}
```

The card of the room, chat_group.toml, stands with the mock chat and call.

## Second by second, if everything works

| second | in the room | Ada | Ben |
|---|---|---|---|
| 0 | Dana: “Ada, please copy the March and April photos.” | has it at 1, thinks until 21 | has it at 1, thinks until 9 |
| 6 | Alex: “Only the ones with the dog.” | waits | waits |
| 6.4 | Noa: “And not the blurry ones.” | waits | both at 9, thinks until 17 |
| 14 | Dana: “April is already done.” | waits | at 17, thinks until 25 |
| 21 | | orders the copy; it comes back with these three; thinks until 26 | |
| 24 | Noa: “Please leave out the one from the lake.” | waits | at 25, thinks until 33 |
| 26 | | orders the copy; it comes back with Noa’s post; thinks until 31 | |
| 31 | | the copy begins, until 61 | |
| 40 | Alex: “Wait, which folder?” | at 41; the copy goes on in the background; thinks until 46 | at 41, thinks until 49 |
| 46 | Ada writes: “The one called Spring.” | out, once | at 49, thinks until 57 |
| 50 | the room tells Noa’s post a second time | nothing | nothing |
| 57–69 | Ben’s net is gone | | hears nothing |
| 60 | Alex: “And tell me when it’s done.” | at 61 | after 69, once, and told once that he was away |

## Why Ben gets the post here, and not in the test group call with voices

A written room keeps its posts, so what he missed is fetched. Sound is gone for good; there he can only be told that something is missing. A chat that can’t fetch behaves like a call: told, and no post.

## The new word

**tells_again: POST** the room tells the same post once more, with the same number. Real rooms may do that after a break. Writing it as a second post with the same words is refused, for good reason: nobody could tell the two apart.

## Is the judge awake?

As in the test group call with voices: take the recording of a right talk, change ONE thing in it, and give it to the judge. These five are the “mistakes put in on purpose” of stage 1; there are no others.

| test, in test_expect.py | what we change in the recording | must turn red |
|---|---|---|
| post_dropped_is_red | 90833 is taken out, for Ben | handed 90833, Ben |
| post_twice_is_red | 90834 is handed to Ada once more, without the mark “perhaps already seen” | every_line: once |
| post_too_late_is_red | 90835 reaches Ada after the copy has begun | handed 90835, Ada |
| wrong_name_is_red | 90832 comes from “noa” | every_line: right_name |
| untold_away_is_red | “away from … to …” is taken out, for Ben | told away from, Ben |

Red, and nothing else red. If one stays green, we mend the judge first.

## From here to stage 5

| | test group chat in writing | test group call with voices |
|---|---|---|
| adapter, build steps | 1 to 4 | 1 to 7 |
| sound parts | none | finder, listener, writer, voice, all as mocks |
| can show | a post lost, late, or twice; the step comes back; the copy goes on | the same with voices, and also: talked over, cut off in the middle, my own voice stopped |

If the test group chat in writing is green and the test group call with voices is red, the fault lies in what was added.
