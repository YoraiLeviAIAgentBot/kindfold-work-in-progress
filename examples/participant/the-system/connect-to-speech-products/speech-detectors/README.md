# speech detectors

plugs into “notice who is speaking”, in the adapter

## one plug for each product

**The part is the abstraction, each product is one implementation.** The columns are what this part has to ask. From the makers’ own pages, their numbers; nothing tried, none chosen. Setting: **hear.product** , call: **take(sound) → voice, 0 to 1**

|  | its question | Hebrew | how fast | several voices at once | phone sound | may we use it? |
|---|---|---|---|---|---|---|
| **Silero** | does a voice speak? | yes: thousands of languages | under 0.001 s | not found | yes | MIT |
| **FireRedVAD** | a voice, singing, music? | over 100 languages; Hebrew by name: not said | not found | not found | has to be converted | Apache-2.0 |
| **Euphon** | speaks, finished, breaks in, “mhm” | yes, measured | 0.003 s | can’t: talking to somebody else | not found | Apache-2.0 |
| **Smart Turn** | finished, or a pause? | not found | 0.01 to 0.1 s | not found | not found | BSD-2 |
| **TEN** | does a voice speak? | not found | writes along | not found | has to be converted | forbids competing |
| **turn-1-mini** | finished, or taking the floor? With several people | can’t: English only | 0.003 s for each 0.16 s, no graphics card | yes, 2 to 5 people, but each on a line of their own | not found | Apache-2.0 |
| **Nemotron 3 Diarization** | who speaks when, up to 8 voices | not named | 0.3 to 1 s late; wants a graphics card | yes, on one mixed line: that is its job | measured on phone calls | OpenMDW, business too |

Coloured: an answer is known. White: it can’t, or its pages say nothing. Read last on 31 December 2026.

Several voices at once, some of them made, on one mixed line: nobody’s page covers our case.

## what we want to investigate

| the question | how we’d see it | who could answer |
|---|---|---|
| Does it start for a voice, and not for traffic or a television? | wrong starts in a minute; how late a right one is | Silero, FireRedVAD, Euphon |
| Is the speech over, or is it a pause for thought? | how often it cuts you off; how long it waits for nothing | their own pause, Smart Turn, Euphon |
| Two voices, both made or one of them, on one mixed phone line | no maker has measured this; it is our case | all of them |

Nothing of this is running: a plan, for when you say so.
