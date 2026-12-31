# detect an interruption

hear what words alone don’t say

industry name: content enricher

what makes it change: a product


## What they do

- Each gets the same clean sound and the number of the line. Each adds one mark: **mark(43, “hesitant”, how sure)** .
- **A mark names what was measured:** “louder than usual”, “long pause before it”. A feeling never stands alone; “angry, 60 %” says how sure the model is, not how often it is right. Hebrew: no test for feelings found, needs to be tested. None changes a word. Too late: the mark is dropped. “Louder than usual” only after ten speeches of a voice.

## At a short sound while my voice speaks

One of them answers “notice who is speaking” within 0.6 s, from the sound alone: goes along · wants something · can’t tell.

## what plugs in here

**“Connect to speech products”**: one plug for each product, its contract, and what we want to find out.

## others can ask

**judge(43)** , only by “notice who is speaking”, with each piece of sound from the first one on. Also: sound and number of each line.

## its contract, written out

**Contract “detect an interruption”: ours, built once.** Nobody waits for them; that is why they may be many.

- **It promises** each listener gets the same sound, and gives its answer in time or none. A line never waits for a listener
- **It needs** clean sound, line numbers. No listener at all is allowed
- **It is asked** **judge** (line, from piece, to piece) → goes along, wants something, not yet, can’t tell; only by “notice who is speaking”
- **It tells by itself** **mark** (line, kind, how sure) to “keep every message until read”; the whole answer to the log
- **Two disagree** “wants something” wins: stopping once too often costs less than talking over a “no”
- **How late** list.answer_within; then “can’t tell”, and my voice stops. A late mark is dropped
- **What it may not do** change words, open lines, end a thought, answer

**The check**

| we do | we look |
|---|---|
| a listener hangs | judge still answers in time |
| two disagree | “wants something” |
| the mark comes after I was handed the line | dropped, in the log |

## if it fails

None there, or no answer: “notice who is speaking” takes it as “wants something”, and my voice stops. A lost mark loses no words.

## which failures can be solved

|  |  |  |
|---|---|---|
| impossible | **Irony, in some voices** | “can’t tell”, no mark |

## where it lives

**participant-adapter-between-agent-and-room** /src/participant_adapter/ 
**little_listeners.py** 
classes: LittleListeners · Mark

## tests, written before the code

tests/unit/test_little_listeners.py

| test | we do | it has to be |
|---|---|---|
| nobody_there | no listener plugged in | “can’t tell”, my voice stops |
| one_hangs | one never answers | an answer after 0.6 s |
