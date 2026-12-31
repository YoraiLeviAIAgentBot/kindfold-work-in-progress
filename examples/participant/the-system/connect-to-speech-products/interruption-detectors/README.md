# interruption detectors

plugs into “detect an interruption”, in the adapter

## one plug for each product

**The part is the abstraction, each product is one implementation.** The columns are what this part has to ask. From the makers’ own pages, their numbers; nothing tried, none chosen. Setting: **list.marks** , call: **take(stream, sound); tells mark(43, kind, how sure)** · Setting: **list.judge** , call: **judge(sound so far) → goes along, wants something, not yet, can’t tell**

|  | its question | Hebrew | hears along | how late | may we use it? |
|---|---|---|---|---|---|
| **Euphon** | speaks, finished, breaks in or “mhm”, laughs | yes, measured | yes, my voice too | 77 of 100 within 1 s | Apache-2.0 |
| **Pipecat’s** | “mhm”, or wants something? | can’t: English only | yes | 0.3 s in the middle; 83 of 100 “wait” within 0.7 s, 3 of 100 lost as “mhm”. Learned from people among themselves, not from people with a machine | BSD-2 |
| **Trelis** | breaks in, or “mhm”? | can’t: English | yes | not found: it says so | Apache-2.0, one has to agree |
| **Talkover** | breaks in, “mhm”, neither | not found | yes, my voice too | 0.5 s | Apache-2.0; hardly helps when the agent’s voice is a made one |
| **bargein-classifier** | breaks in, or “mhm”? | can’t: English | yes | 0.005 s to work it out | CC-BY-4.0 |
| **SenseVoice** | laugh, cough, sneeze, music; mood | can’t: five languages, not Hebrew | can’t: afterwards | 0.07 s for 10 s | its own |
| **emotion2vec+** | mood: angry, glad … | not found | can’t: afterwards | not found | model: a licence of its own, its text not shown: ask; code: MIT |
| **Paralang** | how somebody sounds | not found | yes, and afterwards, too | not found | MIT |

Coloured: an answer is known. White: it can’t, or its pages say nothing. Read last on 31 December 2026.

For a short sound in Hebrew only Euphon names Hebrew. And one of them says itself that it hardly helps when the agent speaks with a made voice: that is exactly our case, so this is tried first.

## what we want to investigate

| the question | how we’d see it | who could answer |
|---|---|---|
| **1 The short sound** (“notice who is speaking” asks)**:** goes along (“mhm”), or wants something (“no”, “wait”)? | stopped for an “mhm”; talked on over a “no” | Pipecat (English only), Euphon, Trelis, Talkover, an interruption detector of our own |
| **2 Kind of sound** (“keep every message until read” asks)**:** a word, a cough, a laugh, traffic? | coughs that became a line | SenseVoice, laughter-detection, Euphon |
| **3 How it was said** (a mark for me)**:** louder, hesitating, upset? | does the mark ever change what I’d have done? If never: out | emotion2vec+, Paralang |

Nothing of this is running: a plan, for when you say so.
