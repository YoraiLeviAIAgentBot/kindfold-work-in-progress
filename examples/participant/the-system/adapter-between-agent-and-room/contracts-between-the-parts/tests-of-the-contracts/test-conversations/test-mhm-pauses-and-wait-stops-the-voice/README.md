# test mhm pauses and wait stops the voice

scripts/mhm_or_wait.yaml, written out. With sound.

```
name: mhm_or_wait              # pretend sound: a piece = its name, then
clock: pretend                 # noise, its loudness new every 10 ms, drawn
                               # from seed, name and number. An echo: the
                               # same noise, later and softer. The pretend
                               # plugs read the name; our own comparing
                               # has to find the noise
seed: 7
rooms:                         # echo: what is known of it at second 0
  tg:call: {card: call_group, line: alive, voices: [dana], echo: none}
agent:
  - if: {start: true}          # pretend voice: 0.3 s a word, so 6 s
    do: [{say: "<a sentence of 20 words>"}, {end: finished}]
sounds:
  mhm:     {takes: 0.3, listener: goes along,      words: "mhm"}
  wait:    {takes: 0.4, listener: wants something, words: "wait"}
  mhm_but: {takes: 1.4, listener: goes along, words: "mhm, but wait"}
  cough:   {takes: 0.25, listener: can't tell,     words: ""}
play:
  - {after: "began sentence 1", s: 2, who: dana, sound: mhm}
expect:
  - {event: "held sentence 1",    within: 0.35, of: "began mhm"}
  - {event: "goes_on sentence 1", within: 1.0,  of: "began mhm"}
  - {event: "out sentence 1", up_to: all}
  - {event: "handed line 1", words: "mhm", says: "your voice paused"}
cases:
  wait:
    change: {dana 1: {sound: wait}}
    expect: [&stop {event: "stopped sentence 1", within: 0.9,
                    of: "began wait"}]
  mhm_then_wait:
    change: {play: [{after: "began sentence 1", s: 2, who: dana,
             sound: mhm}, {s: +0.8, who: dana, sound: wait}]}
    expect: [*stop, {count: "held", is: 2}, {count: "stored", is: 1}]
  mhm_but_wait:                # stopped, although "goes along". 1.1 =
                               # 0.2 until it is a voice + 0.7 + the way
    change: {dana 1: {sound: mhm_but}}
    expect: [{event: "stopped sentence 1", within: 1.1,
              of: "began mhm_but"}]
  cough:
    change: {dana 1: {sound: cough}}
    expect: [{event: "stopped sentence 1", within: 1.1,
              of: "began cough"}, {event: "handed line 1",
              says: "a sound, no words"}]
  no_listener:                 # "mhm" stops me, too
    change: {listener: none}
    expect: [{event: "stopped sentence 1", within: 1.1,
              of: "began mhm"}]
  muted_at_once:
    change: {play+: [{after: "over mhm", s: 0, who: dana, sign: muted}]}
    expect: [{event: "handed line 1", words: "mhm"}]
  hearing_slow:
    change: {hearing: {behind: 1.5}}
    expect: [{event: "handed line 1", words: "mhm"}]
  hearing_dies:
    change: {play+: [{after: "began mhm", s: 0.1, die: hearing}]}
    expect: [{event: "held sentence 1", within: 0.2, of: "died hearing"},
             {event: "stopped sentence 1", within: 0.9,
              of: "died hearing"}, {count: "told can't hear", is: 1}]
  hearing_hangs:
    change: {play+: [{after: "began sentence 1", s: 1, hang: hearing}]}
    expect: [{event: "stopped sentence 1", within: 3.2,
              of: "hung hearing"}, {count: "told can't hear", is: 1}]
  line_down:
    change: {dana 1: {sound: mhm_but},      # 0.2 s make it a voice
             play+: [{after: "began mhm_but", s: 0.6, net: gone,
                      for: 6}]}
    expect: [{event: "handed line 1", says: "cut off"}]
  only_my_echo:
    change: {echo: not measured,
             play: [{echo of: sentence 1, late: 0.4}]}
    expect: [{event: "out sentence 1", up_to: all}]
  mhm_before_measured:         # the price, mostly once in a room
    change: {echo: not measured}
    expect: [{event: "stopped sentence 1", within: 1.1,
              of: "began mhm"}]
catches: [mhm_then_no, says_and_mutes, hearing_dies, hearing_hangs,
          nobody_there, first_echo]
```
