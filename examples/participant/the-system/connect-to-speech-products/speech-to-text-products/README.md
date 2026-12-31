# speech to text products

plugs into “speech to text”, in the adapter

## one plug for each product

**The part is the abstraction, each product is one implementation.** The columns are what this part has to ask. From the makers’ own pages, their numbers; nothing tried, none chosen. Setting: **write.product** , call: **write(43, sound, over) → words, how sure**

|  | Hebrew | English | both in one sentence | writes along | how late | phone sound | leaves our computer | may we use it? |
|---|---|---|---|---|---|---|---|---|
| **Whisper, tuned by ivrit** | yes, made for it | a little | not found; “mostly Hebrew” | can’t: afterwards | not found | not found | no | Apache-2.0 |
| **zipformer2, by ivrit** | yes | weak: letter by letter | not found | yes | writes in steps of 1.28 s | not found; made for 16,000 | no | CC-BY-4.0 |
| **Nemotron 3.5, tuned for Hebrew** | yes; 17 of 100 words wrong, their number | can’t | can’t | yes | 0.08 s | trained for it | no | Apache-2.0 |
| **Nemotron 3.5, as it comes** | only after more training | yes | not found | yes | 0.08 s | not found | no | OpenMDW |
| **Sabich** | yes | yes | yes, by its name | yes, by its name | not found | not found | no | one has to ask; not for business |
| **Soniox** | yes | yes | yes, says its page | yes | not found | yes | yes: USA, EU, Japan, India | paid |
| **Deepgram** | yes | yes | yes, says its page | yes | 0.26 s to the end of a turn | yes | yes, or here with a contract | paid |
| **KolStream, on EmbeddingGemma 2** | yes: 6.5 of 100 words wrong in podcasts, 11.7 in voice notes, their numbers | yes: 4.5 of 100, their number | one model for both; a sentence with both: not found | yes | 0.24 to 0.5 s | not found | no; wants a graphics card | Apache-2.0 |

Coloured: an answer is known. White: it can’t, or its pages say nothing. Read last on 31 December 2026.

No open product whose page we could read promises Hebrew and English in one sentence. KolStream comes closest: both languages in one model, live; found again on 31 December, not tried. The two that promise it are paid, and hear everything. So two plugs side by side may be needed: something private, an open one; a mixed talk where it’s all right, a service. Which room may leave the computer is a setting, never a guess.

## what we want to investigate

| the question | how we’d see it | who could answer |
|---|---|---|
| The right words, in Hebrew, English, and both in one sentence? | wrong words in a hundred; names counted apart | Whisper (ivrit), Soniox, Deepgram, zipformer, Sabich |
| Does it invent words out of noise? | coughs and silence: every written word is a mistake | the same |
| How long after the last word? | seconds, the usual and the worst | the same |
| Does the sound leave our computer? | a question to its page, no test | Soniox, Deepgram: yes |

Nothing of this is running: a plan, for when you say so.
