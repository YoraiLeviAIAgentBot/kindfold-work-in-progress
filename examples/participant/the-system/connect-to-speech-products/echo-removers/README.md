# echo removers

plugs into “remove the agents own echo”, in the adapter

## one plug for each product

**The part is the abstraction, each product is one implementation.** The columns are what this part has to ask. From the makers’ own pages, their numbers; nothing tried, none chosen. Setting: **clean.product** , call: **take(sound, mine) → sound, what is left over**

|  | takes out only the echo | how late may the echo be? | can be told the delay | how fast | may we use it? |
|---|---|---|---|---|---|
| **LocalVQE** | yes, leaves voices and room | not found | not found | 0.0008 s | Apache-2.0 |
| **WebRTC** | yes; noise only if I want | not found | yes, while it runs | 0.0001 s | careful: WebRTC itself BSD-3, read; the package that brings it to Python isn’t chosen, and has a licence of its own |
| **Sonora** | the same method, written anew | not found | it guesses it itself | 0.00001 s | BSD-3 |
| **DTLN-aec** | not found | not found | not found | not found | MIT; unchanged since 2022 |
| **Speex** | yes, older and simpler; the only one with a call for several loudspeakers | 0.1 s is advised; later than its window: “no echo can be cancelled” | not found | not found | free, like BSD-3 |

Coloured: an answer is known. White: it can’t, or its pages say nothing. Read last on 31 December 2026.

How late an echo may come is the question for a phone, and no page answers it.

## what we want to investigate

| the question | how we’d see it | who could answer |
|---|---|---|
| Does it work when my voice comes back late, over a phone and its loudspeaker? | I speak, nobody else: how many of my words are written down as somebody’s? | LocalVQE, WebRTC, DTLN-aec, Sonora, Speex; or the room does it |
| Does it swallow somebody who speaks at the same time? | you speak over me: how many of your words are missing? | the same |

Nothing of this is running: a plan, for when you say so.
