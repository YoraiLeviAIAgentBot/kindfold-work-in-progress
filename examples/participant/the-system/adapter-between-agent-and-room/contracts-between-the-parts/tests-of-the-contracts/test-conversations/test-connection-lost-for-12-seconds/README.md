# test connection lost for 12 seconds

scripts/net_gone_12s.yaml, written out. Thought out from the rules on the page, never played, not even by hand. Least sure: “within: 5”.

```
name: net_gone_12s                 # half a yes, then nothing
clock: pretend
seed: 7
rooms:
  tg:call: {card: call_group, line: alive, voices: [dana], echo: none}
agent:
  - if: {has: "couldn't hear"}
    do: [{say: "The last I heard was: yes, but only."}, {end: finished}]
sounds:
  half: {takes: 1.2, listener: wants something, words: "yes, but only"}
play:
  - {s: 1, who: dana, sound: half}
  - {after: "began half", s: 0.9, net: gone, for: 12}
expect:
  - {event: "handed line 1", says: "cut off"}
  - {event: "told couldn't hear", within: 5, of: "over net"}      # a guess: the room asks every 4 s
  - {count: "told couldn't hear", is: 1}
  - {event: "out sentence 1", up_to: all}
cases:
  gone_twice:
    change: {play+: [{after: "over net", s: 8, net: gone, for: 12}]}
    expect: [{count: "told couldn't hear", is: 2}]
  adapter_dies_meanwhile:
    change: {play+: [{after: "began net", s: 4, die: adapter, back: 3}]}
    expect: [{count: "told couldn't hear", is: 1}]
catches: [outage]
```
