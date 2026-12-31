# how an experiment is written down

**What helps us to understand a result, to repeat it, and to use it later.** On paper; the results in the example are invented.

### 1. before: The question and the border are fixed first

A checksum holds them. Also what we had already seen before. Whoever wants another border afterwards gets a new number, 1b, which says what was changed and why; both stay visible.

↓ one command: experiment.py run 001

### 2. while it runs: The program notes what really ran

Version of the harness, name of the model, image, settings, seed, the computer and its limits, the day. Asked of the thing itself, never copied from what we wanted.

↓ one line for each repetition

### 3. kept: Everything raw stays, also what failed

Fewer repetitions than we had fixed: the answer is “not known”, never “yes”. A start that broke off stays, too, and the page counts it. Otherwise we’d only see the times it worked.

↓ judged by a program we fixed before

### 4. the answer: One page: yes, no, or not known

Its first line is enough. Below: the numbers, what it does NOT say, and which file and which rule hang on it.

↓ and it grows old

### 5. later: The page knows when it’s too old

A new Claude Code comes: the build of the package notices, and the “yes” on the card falls back to “not known” until it is tried again.

↓ the same command

### 6. if we ever reconsider: Again, with one thing changed

experiment.py again 007 --with echo=B 
What we turned down names the number that decided it. So the question in a year is: is that number still true?

↓ and if somebody finds something new

### 7. if we stumble on something: A new model or product turns up

One line in watch.md : the day, the link, and the number of the experiment it belongs to. experiment.py due shows it from then on. It gets the same border as the ones before it and, where they may be kept, the same recordings. So old and new can be compared.

An example: a new Hebrew writer appears in March

|  | what we do | why it is quick |
|---|---|---|
| 1 | one line in watch.md: “18” | the number says which question it could answer |
| 2 | a card and a plug for it | the check of its kind says whether it fits at all, before anybody listens |
| 3 | experiment.py again 018 --with writer=NEW | the border and the judge lie there already; free recordings, too. Recordings of people are gone after their day: then new ones, and the old product runs once more beside the new one |
| 4 | experiment.py compare 018 OLD NEW | same, different, or too few to tell |
| 5 | better: it moves to the first place on the shelf: that is the start way | the old one stays beside it, with its number, for the way back |

One page, as it would look

1 Is a refused step really not done? *** INVENTED EXAMPLE *** ANSWER Yes. Claude Code doesn't do it, and the words arrive. NUMBER command 0 of 50 done · new file 0 of 50 change 0 of 50 · by MCP 0 of 50 words there 200 of 200 let through: 40 of 40 done 0 of 50 still allows up to 7 of 100, for each kind: it isn't "never" WITH Claude Code 2.1.358, Opus 5.6, 4 January 2027 STATE counts now (else: old, or replaced by 001b) IT DOESN'T SAY that the agent then does the right thing: that is its judgment. Nothing about other harnesses HANGS ON IT "words before my next step" → main.go, answer_out.go → claude-code/card.toml FOUND AFTERWARDS what we noticed without having asked: a new question, never the answer LOOK AGAIN WHEN another version of Claude Code · our hook changes · 4 April 2027 STARTS 2: one broken off at step 23, one finished REPEAT python3 experiment.py again 001

What is fixed before the first run

| question.md | what stands there |
|---|---|
| Question | one sentence, to be answered with yes or no |
| Why | the rule or the gap that hangs on it |
| We do | what one repetition is, how often, in which groups |
| Against what | the group where nothing should happen; without it “0 done” could mean “never ordered” |
| Good enough | the border, a number |
| Is left out | which repetitions don’t count, and why |
| We stop early | when, and what counts then |
| If yes, if no | which file, which line on a card, which rule |
| We expect | our guess or our sum |
| Seen already | what we knew before we fixed this |

Where it lies

The tool lies here. An experiment lies in `experiments/NUMBER-NAME/` of the smallest folder that holds what it tests; its answer has to outlive a product that is thrown away.

How a start ended, and whether it counts

| end.toml says | it means | counts |
|---|---|---|
| finished | all repetitions done | yes |
| stopped by its rule | “we stop early” came true | yes |
| broken off | a limit, or the computer went off | no; its rows can be read |
| kit failed | our own program was wrong; the mistake is named and shown by a test | no |
| setup differs | what ran isn’t what setup/ asked for | no |

Two runs side by side

First what was different. More than one thing: “can’t tell which of them it was”. Then the numbers: **same** · **different** · **can’t tell, too few** · **not comparable** . A run beyond the border is a no, also where the difference can’t be proved.

**The line on a card names its experiment:** measured_by , for example **001/2027-01-04_2** . A “yes” without it counts as “not known”. That closes the circle: rule → file → card → experiment, and back.

How much a small number may say

| we saw | the truth can be | so we say |
|---|---|---|
| 0 of 50 | 0 to 7 of 100 | not seen; up to 7 in 100 is still possible |
| 10 of 10 | 69 to 100 of 100 | it works; how often it fails we don’t know |
| 20 of 20 | 83 to 100 of 100 | one failure in six is still possible |
| 49 of 50 | 89 to nearly 100 | mostly |

To say “fewer than 5 in 100 fail” takes 59 times without one failure; “fewer than 1 in 100” takes 299. Where an experiment costs nothing, we do it 10,000 times. (Calculated: 95 of 100 such statements are right. The table looks both ways, the 59 and 299 only one way.)

What can’t be held still

A model at its maker can change without a new name. So such an answer also grows old by time: 90 days, a guess. A product can vanish: we keep its checksum and, where its licence allows it, a copy.

The computer itself moves the numbers, too. So an experiment that measures seconds, or asks a model at its maker, runs on two days, at two hours.

Words and voices of real people never go in, except free recordings, with their licence beside them. Of people who helped us: only numbers, “person 1”, and the day the sound was deleted.

Where others say the same

Changing a plan: keep the old one, link to it, say what changed and why. 
Noise of the computer: the same benchmark, 6 points of 100 apart, only by the size of the computer. 
Decisions: a reversed one is kept and marked as replaced.
