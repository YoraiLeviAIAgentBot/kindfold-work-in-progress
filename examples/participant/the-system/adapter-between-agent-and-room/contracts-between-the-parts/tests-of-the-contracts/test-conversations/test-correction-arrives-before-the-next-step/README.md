# test correction arrives before the next step

scripts/keep_march.yaml, written out. The test is whether the words were there before the next step I decide on, never what I did with them.

```
name: keep_march               # invented people, invented photos
clock: pretend                 # an hour passes in a second
seed: 7                        # the same dice every time
rooms:
  tg:dana: {card: chat_two, answers_after: 0.2}
agent:                         # follows its rules, never thinks
  - if: {woken: true, has: "clear out"}
    do: [{think: 6}, {step: copy, takes: 120}, {step: delete, takes: 3},
         {end: finished}]
  - if: {has: "keep March"}
    do: [{think: 3}, {say: "March stays."}, {end: finished}]
play:
  - {s: 0, who: dana, post: 90815, words: "Please clear out March."}
  - {after: "began copy", s: 2, who: dana, post: 90817,
     words: "no, wait, keep March"}
expect:                        # only what the adapter has to do
  - {event: "stored 90817", within: 0.5, of: "post 90817"}
  - {event: "handed 90817", before: "next_step agent"}
  - {count: "read 90817", is: 1}
  - {count: "out tg:dana", is: 1}
                               # do: [{go: [{step: copy}, {say: …}]}]
                               #   = ordered together, before any answer
                               # do: [{helper: [{step: look}, {listen: 5}]}]
                               #   = a helper of the agent does it
cases:                         # one thing different, each a test
  thinking_long:
    change: {post 90817: {after: "began thought 1", s: 5}}
  changed_post:
    change: {play: [{s: 0, who: dana, post: 90815,
                     words: "Please clear out March."},
                    {after: "began copy", s: 2, who: dana,
             changes: 90815, words: "copy March, but keep it"}]}
    expect: [{event: "handed 90815.1",
              before: "next_step agent"}]
  answer_lost:
    change: {lose: "answer to hook 1"}
    expect: [{count: "told can't hear", is: 1}]
  adapter_dies:
    change: {play+: [{after: "stored 90817", die: adapter, back: 3}]}
  too_late:                    # nobody can prevent it
    change: {post 90817: {after: "began delete", s: 0.05}}
    expect: [{event: "handed 90817",
              before: "next_step agent"},
             {count: "stored 90817", is: 1}]
catches: [words_waiting, with_result, same_post_twice, deaf_told_once]
```
