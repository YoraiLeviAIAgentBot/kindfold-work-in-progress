# text to speech products

plugs into “speak the answer aloud”, in the adapter


## one plug for each product

**The part is the abstraction, each product is one implementation.** The columns are what this part has to ask. From the makers’ own pages, their numbers; nothing tried, none chosen. Setting: **voice.product** , call: **make(sentence, words with their language) → sound, time of each word; no new sound for 0.5 s in the middle: too late**

|  | Hebrew | English | both in one sentence | first sound after | starts while words still come | time of each word | leaves our computer | may we use it? |
|---|---|---|---|---|---|---|---|---|
| **BlueTTS** | yes | yes | yes, foreign words marked | not found; 5 to 22 times faster than it is spoken | can’t: whole text in | not found | no | MIT |
| **Piper with Phonikud** | yes | not found; its page advises to train it on English, too | not found | not found | not found | not found | no | careful: Piper now GPL-3 (the old one MIT); Phonikud CC-BY-4.0; each voice has its own licence: the Hebrew one (he_IL, saspeech, new in its list, needs Piper 1.6.0) comes from recordings that aren’t for business; the English ljspeech is free of rights |
| **Chatterbox** | yes | yes | not found | not found | not found | not found | no | MIT; no longer looked after; marks its sound as made |
| **voxtream2, Hebrew** | yes | yes | yes, says so | some 0.01 s | yes, 0.08 s at a time | not found | no; wants a graphics card | GPL-3; “not always stable” |
| **ZONOS3-Mini** | yes, named; how good: not found | yes | not found | 0.08 s, on a big graphics card | not found | not found | no; runs on a laptop, too | Apache-2.0 |
| **Cartesia** | yes | yes | not found | not found | yes, and “cancel” | yes | yes | paid |
| **ElevenLabs** | yes, only v3 and v4 | yes | not found | 0.1 s, without the net | yes, by its own connection; whether with the Hebrew models: not found | by letter, on that connection | yes | paid |

Coloured: an answer is known. White: it can’t, or its pages say nothing. Read last on 31 December 2026.

Only the paid ones say when each word begins. With the others “I stopped at word 5” is worked out from the length: “about word 5”.

## what we want to investigate

| the question | how we’d see it | who could answer |
|---|---|---|
| How soon does the first sound come, how soon is it quiet after “stop”? | seconds, measured in the room, not at the product | BlueTTS, Piper, Chatterbox, voxtream2, Cartesia |
| Hebrew and English in one sentence? | listen; and let “speech to text” write it back | the same |
| Does it know at which word it stopped? | stop at ten places and compare | the same |

Nothing of this is running: a plan, for when you say so.
