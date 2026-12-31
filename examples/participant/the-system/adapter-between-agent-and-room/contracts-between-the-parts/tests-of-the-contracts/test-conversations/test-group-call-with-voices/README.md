# test group call with voices

scripts/long_talk.yaml, written out. **Stage 5 of the plan;** stage 1 is the test group chat in writing. The whole system at once: three people, two agents, one call with a chat beside it.

Thought out from the rules, never played, not even by hand. The limits are our proposals.

- **What it asks:** did every word reach every agent it was for, how late, and was a gap told?
- **What it doesn't ask:** what an agent makes of the words. Both agents follow a list.
- **Ada and Ben each have an adapter of their own:** the same program, started twice. To Ben's adapter, Ada is one more voice in the room.

```
name: long_talk                # invented people, invented photos
clock: pretend
seed: 7
rooms:
  tg:spring: {card: call_with_chat, line: alive,
              voices: [dana, alex, noa], echo: none}
agents:                        # NEW: several, each with its own adapter
  ada:
    card: deaf_thinker         # NEW: what this harness can do
    does:
      - if: {has: "copy the March photos"}
        do: [{think: 20}, {step: copy, takes: 30}, {end: finished}]
      - if: {has: "with the dog"}
        do: [{think: 5}, {step: copy, takes: 30}, {end: finished}]
      - if: {has: "leave out the one from"}
        do: [{think: 5}, {step: copy, takes: 30}, {end: finished}]
      - if: {has: "which folder"}
        do: [{think: 5}, {say: "<a sentence of 20 words>"},
             {end: finished}]
  ben:
    card: deaf_thinker
    does:
      - if: {woken: true}
        do: [{think: 8}, {end: finished}]
sounds:
  march:     {takes: 2, listener: wants something,
              words: "Ada, please copy the March photos."}
  dog:       {takes: 2, listener: wants something,
              words: "Only the ones with the dog."}
  blurry:    {takes: 1.5, listener: wants something,
              words: "And not the blurry ones."}
  leave_out: {takes: 2, listener: wants something,
              words: "Please leave out the one from"}
  which:     {takes: 1, listener: wants something,
              words: "Wait, which folder?"}
  big:       {takes: 1.5, listener: wants something,
              words: "Sorry, I meant the big folder."}
  tell_me:   {takes: 2, listener: wants something,
              words: "And tell me when it's done."}
play:
  - {s: 0,  who: dana, sound: march}                  # dana 1
  - {s: 6,  who: alex, sound: dog}                    # alex 1
  - {s: 7,  who: noa,  sound: blurry}                 # noa 1, over Alex
  - {s: 12, who: dana, post: 90820,
     words: "The album is called Spring."}
  - {s: 24, who: noa,  sound: leave_out}              # noa 2
  - {after: "began leave_out", s: 1.5, who: noa, sign: left}
  - {s: 40, who: alex, sound: which}                  # alex 2
  - {after: "began sentence 1", agent: ada, s: 2,
     who: dana, sound: big}                           # dana 2, over Ada
  - {s: 55, who: noa,  sign: came}
  - {s: 57, net: gone, for: 6, agent: ben}            # NEW: only his
  - {s: 58, who: alex, sound: tell_me}                # alex 3
every_line: [once, right_name, in_order, nothing_added]   # NEW
expect:                        # no "agent": for each of the two by itself
  - {event: "handed dana 1", within: 3, of: "over march"}
                               # Ada: words said while she thinks
  - {event: "handed alex 1", agent: ada, before: "began copy"}
  - {event: "handed noa 1",  agent: ada, before: "began copy"}
  - {event: "handed 90820",  agent: ada, before: "began copy",
     says: "wrote"}
  - {event: "handed noa 2",  agent: ada, before: "began copy",
     says: "cut off"}
                               # Ada: while the copy runs, and it runs on
  - {event: "handed alex 2", agent: ada, within: 3, of: "over which"}
  - {event: "handed alex 2", agent: ada, before: "over copy"}
  - {count: "began copy", agent: ada, is: 1}
  - {event: "over copy", agent: ada, within: 30.5, of: "began copy"}
                               # Ada: while she speaks
  - {event: "stopped sentence 1", agent: ada, within: 0.9,
     of: "began big"}
  - {event: "out sentence 1", agent: ada, up_to: as sent}      # NEW
  - {event: "handed dana 2", agent: ada, within: 3, of: "over big"}
  - {event: "handed alex 3", agent: ada, within: 3, of: "over tell_me"}
                               # Ben: 11 = 2 until the words are there
                               # + 8, one thought + 1
  - {event: "handed alex 1", agent: ben, within: 11, of: "over dog"}
  - {event: "handed noa 1",  agent: ben, within: 11, of: "over blurry"}
  - {event: "handed 90820",  agent: ben, within: 9.5,
     of: "post 90820", says: "wrote"}
  - {event: "handed noa 2",  agent: ben, within: 11,
     of: "over leave_out", says: "cut off"}
  - {event: "handed alex 2", agent: ben, within: 11, of: "over which"}
  - {event: "handed ada 1",  agent: ben, up_to: as sent}
  - {event: "handed dana 2", agent: ben, within: 11, of: "over big"}
  - {count: "handed alex 3", agent: ben, is: 0}
  - {event: "told couldn't hear", agent: ben, within: 14,
     of: "over net"}           # 14 = 5, a guess as in net_gone_12s
                               # + 8, one thought + 1
  - {count: "told couldn't hear", agent: ben, is: 1}
  - {count: "told couldn't hear", agent: ada, is: 0}
                               # both: Noa
  - {count: "told Noa: gone since", is: 1}
  - {count: "told Noa back, away", is: 1}
cases:
  adapter_dies:                # Ada's, while she thinks
    change: {play+: [{s: 26, die: adapter, agent: ada, back: 3}]}
    expect:                    # whether the copy waited isn't asked:
                               # nobody was there to give it back
      - {count: "told can't hear", agent: ada, is: 1}
      - {count: "handed noa 2", is: 1}
      - {event: "handed alex 2", agent: ada, within: 3,
         of: "over which"}
  ada_dies:
    change: {dana 2: {s: 49},  # she has no sentence to speak over now
             play+: [{s: 44, die: agent, agent: ada, back: 15}]}
    expect:
      - {event: "handed dana 2", agent: ada, after: "died agent"}
      - {count: "handed dana 2", is: 1}
      - {event: "handed dana 2", agent: ben, within: 11,
         of: "over big"}       # Ben notices nothing of it
catches: [words_waiting, outage]
```

## Second by second, if everything works

| second | in the room | Ada | Ben |
|---|---|---|---|
| 0–2 | Dana: “Ada, please copy the March photos.” | has it at 3, thinks until 23 | has it at 3, thinks until 11 |
| 6–8 | Alex: “Only the ones with the dog.” | waits | waits |
| 7–8.5 | Noa, over Alex: “And not the blurry ones.” | waits | both at 11, thinks until 19 |
| 12 | Dana writes: “The album is called Spring.” | waits | at 19, thinks until 27 |
| 23 | | orders the copy; it comes back with these three; thinks until 28 | |
| 24–25.5 | Noa: “Please leave out the one from”, and she is gone | waits | at 27, “cut off”; thinks until 35 |
| 28 | | orders the copy; it comes back with Noa’s words, “cut off” | |
| 33 | | the copy begins, until 63 | |
| 40–41 | Alex: “Wait, which folder?” | at 42; the copy goes on in the background; thinks until 47 | at 42, thinks until 50 |
| about 48 | | speaks: up to 1 s after 47, by the dice | hears her |
| about 50 | Dana, over Ada: “Sorry, I meant the big folder.” | quiet within 0.9 s; is told up to which word | has Ada’s words, up to there, and Dana’s |
| 55 | Noa is back | told once | told once, after his thought |
| 57–63 | Ben’s net is gone | | hears nothing |
| 58–60 | Alex: “And tell me when it’s done.” | at 61 | never; told once that he couldn’t hear |

The clock times are only what comes out. The judge uses the rule in `expect`.

## New words this script needs

They stand in “What a script may say”, too. A script with one agent stays as it is.

| word | what it means | why the old ones don’t do |
|---|---|---|
| agents: {NAME: {card, does}} | several agents, each with its own adapter; card = what its harness can do; does = the list of rules | “agent” is one, and nothing said whether its thought can be broken off |
| agent: NAME | beside an event, net or die: only this one. An expectation without it holds for each by itself | “net: gone” meant everybody |
| dana 2 | Dana’s second sound. ada 1, for Ben: Ada’s first sentence, as he heard it | each adapter counts its lines for itself, so “line 7” isn’t the same in both |
| up_to: as sent | the last word the mock room really sent out, one word more or less | the word depends on the dice, so no number can stand here |
| every_line | for all lines of the talk: once, except a line marked “perhaps already seen”; under the right name; each person’s in their order; nothing that nobody said | else one expectation for each line and each agent |

## Is the judge awake?

Take the recording of a right talk, change ONE thing in it, and give it to the judge. No broken adapter is needed. Until there is a recording, it is written by hand.

| test, in test_expect.py | what we change in the recording | must turn red |
|---|---|---|
| word_dropped_is_red | Alex’s first line is taken out, for Ben | handed alex 1, Ben |
| second_voice_missing_is_red | Noa’s first line is taken out, for both | handed noa 1, both |
| untold_gap_is_red | “couldn’t hear” is taken out, for Ben | both lines about it, Ben |
| twice_is_red | Dana’s second line comes once more | every_line: once |
| too_late_is_red | Alex’s first line reaches Ada after the copy has begun | handed alex 1, Ada |

Red, and nothing else red. If one stays green, we mend the judge first.

## What it doesn't show

- Real sound, real recognition, a real room, a real agent. For that the real ones take the mocks’ places, one at a time.
- Whether people find it pleasant.
- Two who begin at the same moment: two_begin asks that.

## Least sure

- “within: 14”: the 5 s in it are a guess.
- Ben’s 6 s: writing this down showed that no rule said a hole shorter than 10 s is told. Now it stands in “connect to the room”, test `short_hole_told`.
- Noa goes and comes back: “notice who is speaking” tells it (“Noa: gone since”, “Noa back, away …”), and the room’s own “left” and “came” become notes, too. I must be told each once, not twice; both counts look at that.
- Ada’s sentence and Dana’s words over it may reach Ben in one handover or in two. Both are right.
