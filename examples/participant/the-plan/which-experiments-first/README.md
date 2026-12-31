# which experiments first

Our order. Nothing is running; nothing starts without a yes from the owner.

**First the whole system, not its pieces. A proposal.** One long conversation, “test group call with voices”, goes through everything, from the room to the place where I’d sit. Nothing of it is running.

the talk

Several people and agents, one evening

They talk over each other. Somebody drops out and comes back. One writes while others speak. Hebrew and English. What was said is known beforehand, word for word and to the second.

↓ through the room, “notice who is speaking”, “speech to text”, “keep every message until read”

where I’d sit

A recorder, as deaf as I am

Twenty seconds of thinking, then a long step, then a sentence of its own. It decides nothing. It only notes what reached it, and when.

↓ compared with what was really said

What we look at

| question | what the system shows |
|---|---|
| Did every word arrive? | which were lost, and in which part |
| How late? | seconds from the mouth to the recorder: during a thought, during a step, in a silence |
| From whom? | the right name, or “unclear”; never a wrong one |
| Did it learn that something was missing? | a word lost without a sign is the worst result |
| Did the work go on? | no step stopped because somebody spoke |
| Was its own voice heard, and quiet in time? | what the others in the room heard, and when |

**What doesn’t count:** whether an agent goes on, stops, or answers well. That is judgment.

**To compare:** the same talk through a call system that exists today. So we see what gets better and what doesn’t.

**What it needs first:** a first whole version of the adapter. The small experiments below come in only where the whole talk shows a gap, or where the first version can’t be built without the answer.

The small experiments, sorted by what they test

| what is tested | in which part | numbers |
|---|---|---|
| Do words reach me while I think or work? **(13)** | the program I run in: Claude Code, Codex and the others | 1, 2, 6, 8, 9, 10, 11, 12, 13, 14, 31, 32, 33 |
| Does it hear rightly: every word, from whom, and when somebody is done? **(8)** | “notice who is speaking”: speech-to-text products, echo remover, telling voices apart | 4, 7, 17, 18, 20, 26, 35, 40 |
| Speaking and being interrupted: does it notice, and is it quiet in time? **(6)** | the voice, the interruption detector, the room’s line | 3, 5, 21, 23, 30, 36 |
| Does every post arrive, once, and do I learn that something was lost? **(8)** | the lines of the rooms, and switching off | 15, 16, 22, 25, 34, 37, 38, 39 |
| Does it start, hold together and stay apart? **(6)** | containers, rights, versions | 19, 24, 27, 28, 29, 41 |

**What this shows:** none of them tests the whole. Most only ask whether other people’s software does what its manual says. Each group belongs to one question of “test group call with voices” above.

The small experiments, in our order

**When each one is done, the stages say:** 28 and 34 with the package with mocks; 33, 6, 2, 1, 8, 11, 12, 13, 10 and 27 with the real Claude Code; 29, 16 and 25 with the real Telegram chat; 7, 19, 35, 36, 3, 18, 17 and 20 with the real speech products; 15, 4, 5 and 24 with the real call. The row below says something else: which answer matters most, and why.

Each one stands in full in the folder of what it tests. Until now there were only 38 small experiments, with Claude Code, on 29 and 30 December. The border is written down before an experiment. The numbers are names, not the order.

**green** our own computer, no login, no money 
**orange** a login, and part of the subscription 
**purple** a test account in a real room 
**blue** people who said yes to it

### 1. number 33, second half: Does Claude Code start without a login, against a pretend model?

By its manual very likely. One yes, and the mechanical part of about a dozen others needs no login either. It also tries out the notebook, and a ready-made pretend model (aimock, free licence), so that we may not have to write most of it. 
**It decides:** how nearly all the others are done

### 2. number 6: Do I hear you while I work, and does the work go on?

An example: I copy photos for ten minutes, and you say something. How long until I’ve read it, while the copying goes on? Being deaf while I work is the gap this adapter is for. **What we know already,** from our own report: about 4 seconds during a command of 20 seconds, and the command went on in the background (Claude Code by keys, Opus 5.6, five runs). While it thinks, letting it finish took 8 to 24 seconds. **Still open:** does it work every time, and when a program drives it instead of keys? First pretended, then with the login. Claude Code has an official way for commands and helpers; if it works, it needs no small shell for this. 
**It decides:** words at once, or only when the step is over

### 3. number 2 and 1, pretended: Is our hook asked before each step, and is a refused step really not done?

One of several ways your words reach me; speaking doesn’t mean stop. If it fails, they come later, with the step’s result. Until now it’s only a sentence in a manual. Three people report that a refused step was done anyway. Two of these cases have an explanation, one with a gap in it. To the third nobody from the maker answered, and there a program drives Claude Code, as we would. So we try four kinds of step, each by itself. 
**It decides:** the box “before my step”, or the promise falls

### 4. number 1, once for real: Does the real Claude get on with being told “first read this”?

The pretend model shows what the harness does. Only the real one shows whether an agent can work like that. 20 steps, five of each kind. 
**It decides:** the same line on Claude Code’s card

### 5. number 8, 11, 12, 13, 10: How long, how much text, when is a go over, who asked, what does “end” do?

The same container, the same hook: done in one go, they fill the rest of a harness’s card. What only the real model can show needs the login. 
**It decides:** one card, line by line

### 6. number 28, and half of 15: Can the harness and the adapter talk across two containers, and nobody else? Do we see that a word was lost?

Every package rests on the first. The second guards “no word is missing without a sign”. 
**It decides:** how a package is put together

### 7. number 7: Does my own voice, coming back twice out of loudspeakers, become somebody’s words?

Otherwise I can’t speak in a room with loudspeakers. 
**It decides:** which echo remover, or “headphones only” on the card

### 8. number 4, 5, 16: Is the first syllable whole, how long do I sound after “stop”, how soon is a dead line noticed?

A swallowed “no” breaks a promise. In one real room, with a test account and a test group. 
**It decides:** that room’s card; and the other half of 15, on a real line

### 9. number 19: How long do a speech-to-text product and a voice take to start?

It chooses, it breaks no promise. 
**It decides:** whether one always stands ready

### 10. number 35, 36: Three voices on one line: who said what? And which Hebrew voice?

A first look with free recordings the product did not learn from. The makers ask for a graphics card for some of them; not every computer has one. 
**It decides:** who stands beside a line; which voice speaks

### 11. number 3, then 18, 17, 20: “Mhm”, or “no, wait”? Hebrew and English in one sentence? When is a speech over?

The riskiest guesses are about people, not machines. 
**It decides:** the interruption detector, or every sound stops me

**Not in this row:** 9, 14, 21, 22, 23, 26, 31 and 32 wait until somebody wants that harness or that room. So do 37 to 41, all for WhatsApp; they also need a number that may be lost, a group of our own, and a yes from the owner. And 30 only tests our own dice, whenever they are built. Two people worked that one out on paper and got 2.4 and 0.4 of 100; the first forgot one of our own rules. So we test our own sums, too.

What we need from the owner

**One yes** for experiments on our own computer: containers and downloads, no login, no money.

**A second yes** for number 1 with the real Claude. How much of the subscription it uses: not known; the experiment writes it down.

Rooms, people and WhatsApp come later, and each asks for its own.

If we may do only one

Numbers 33 and 6, in this order, for Claude Code: do I hear you while I work? Then 2 and 1.
