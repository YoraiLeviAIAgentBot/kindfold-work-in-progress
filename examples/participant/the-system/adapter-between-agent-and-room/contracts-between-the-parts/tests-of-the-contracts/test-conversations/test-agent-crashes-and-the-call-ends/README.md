# test agent crashes and the call ends

scripts/crash_and_out.yaml, written out. Thought out from the rules on the page, never played, not even by hand.

```
name: crash_and_out                # I'm gone, and when I'm back the room is over
clock: pretend
seed: 7
rooms:
  tg:call: {card: call_group, line: alive, voices: [dana], echo: none}
agent:
  - if: {has: "The key is under the mat"}
    do: [{say: "Thanks, I have it."}, {end: finished}]
  - if: {has: "Ada?"}
    do: [{think: 20}, {end: finished}]
sounds:
  call_me: {takes: 0.5, listener: wants something, words: "Ada?"}
  key: {takes: 1.5, listener: wants something, words: "The key is under the mat"}
play:
  - {s: 0, who: dana, sound: call_me}
  - {after: "began thought 1", s: 2, die: agent, back: 15}
  - {after: "died agent", s: 3, who: dana, sound: key}
  - {after: "over key", s: 4, sign: put out}
expect:
  - {event: "told put out", after: "died agent"}
  - {count: "told put out", is: 1}
  - {event: "handed line 2", words: "The key is under the mat"}
  - {count: "out tg:call", is: 0}                                  # "the room is over": the answer comes back
cases:
  adapter_dies_too:
    change: {play+: [{after: "over key", s: 2, die: adapter, back: 3}]}
catches: [put_out_while_adapter_dead, told_once]
```
