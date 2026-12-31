# test command and answer sent together

scripts/in_one_go.yaml, written out. I order a command and a sentence together; Dana wrote something before either of them left.

Thought out from the rules, never played, not even by hand.

```
name: in_one_go
clock: pretend
seed: 7
rooms:
  tg:dana: {card: chat_two, answers_after: 0.2}
agent:                         # follows its rules, never thinks
  - if: {has: "a helper looks"}
    do: [{think: 5},
         {go: [{step: copy, takes: 30},
               {helper: [{step: look, takes: 0.1}]},
               {say: "I'm copying all of March."}]},
         {end: finished}]
  - if: {has: "a helper listens"}
    do: [{think: 5}, {helper: [{listen: 5}]},
         {step: copy, takes: 30}, {end: finished}]
  - if: {has: "copy March"}
    do: [{think: 5},
         {go: [{step: copy, takes: 30},
               {say: "I'm copying all of March."}]},
         {end: finished}]
  - if: {has: "only the dog"}
    do: [{think: 3},
         {go: [{step: copy, takes: 30},
               {say: "Only the ones with the dog, then."}]},
         {end: finished}]
play:
  - {s: 0, who: dana, post: 90821, words: "Please copy March."}
  - {after: "began thought 1", s: 3, who: dana, post: 90822,
     words: "only the dog, please"}
expect:
  - &words {event: "handed 90822", before: "began copy"}
  - &back  {count: "back sentence 1", is: 1}
  - &blind {count: "out tg:dana", is: 1}       # only the second one
  - &new   {event: "out tg:dana",
            words: "Only the ones with the dog, then."}
  - &once  {count: "read 90822", is: 1}
  - &copy  {count: "began copy", is: 1}
cases:
  helper_between:              # its go ends between my command and my
                               # sentence; its own step isn't given back
    change: {post 90821: {words: "Please copy March, a helper looks"}}
    expect: [*words, *back, *blind, *new, *once, *copy,
             {count: "began look", is: 1}]
  helper_listens:              # refused; else the helper has the words
                               # and I don't. No first sentence here
    change: {post 90821: {words: "Please copy March, a helper listens"}}
    expect: [*words, *once, *copy]
  nothing_new:                 # the other way round: nobody spoke
                               # before it, so nothing comes back
    change: {post 90822: {after: "out tg:dana", s: 2}}
    expect: [{count: "back sentence 1", is: 0},
             {event: "out tg:dana", words: "I'm copying all of March."},
             {count: "out tg:dana", is: 2}, *once]
catches: [same_go, same_go_two, helper_first, helper_go_over,
          helper_listens]
```

## Why it isn't enough to look at the command

The command asks first and comes back with Dana’s words. From then on they count as handed over. But the sentence was made before I saw them, in the same go. If the adapter forgets that, the sentence goes out blind.

## What try 12 can change

Some harnesses may not tell when all steps of a go are done. Then the adapter guesses, and my sentence may come back once too often. For the card of such a harness, “at most 2” takes the place of “is: 1” in `back`; `blind` stays as it is. The script language has no “at most” yet: it comes only if try 12 shows that we need it.
