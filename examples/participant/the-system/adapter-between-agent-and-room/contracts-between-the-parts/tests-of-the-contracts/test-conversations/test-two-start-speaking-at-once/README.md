# test two start speaking at once

scripts/two_begin.yaml, written out. Thought out from the rules on the page, never played, not even by hand.

In “she_lets_go” no words came in between, so nothing brings the sentence back, and it begins again by itself: collided.

```
name: two_begin                    # the other voice may be a person or an agent: no difference
clock: pretend
seed: 7
rooms:
  tg:call: {card: call_group, line: alive, voices: [dana], echo: none}
agent:
  - if: {start: true}
    do: [{say: "<a sentence of 20 words>"}, {end: finished}]
sounds:
  me_too: {takes: 2, listener: wants something, words: "I'll take Thursday"}
  short: {takes: 0.4, listener: can't tell, words: ""}
play:
  - {after: "began sentence 1", s: 0.15, who: dana, sound: me_too}
expect:
  - {event: "stopped sentence 1", within: 0.9, of: "began me_too"}
  - {event: "handed line 1", words: "I'll take Thursday"}
cases:
  she_lets_go:                     # both stop: the dice lets one begin again
    change: {play: [{after: "began sentence 1", s: 0.15, who: dana, sound: short}]}
    expect: [{count: "began sentence 1", is: 2}]
catches: [together_said]
```
