# connect to agent harnesses

driver: a small piece for each harness; carries words in, tells what I’m doing, decides nothing


## to be developed, and how

**To be developed**

by keys, by messages or by its hooks: what the harness’s card says

“about to do a step” → run or back

can it: for each of the five moments, measured, not read

**Can start:** as soon as its sandbox is there

**How:** Adapter pattern. As thin as possible: it decides nothing

**Checked by:** the check “between adapter and harness”, at all five moments

**Needs:** the contracts; the sandbox from step 5 on. Node in each image, also where the harness doesn’t bring it 
**Useful alone?** no

**Classes**

**ClaudeCodeDriver, CodexDriver …** one for each harness: open, close, wake, give, end, to_background, running

**Hook** starts at each step, asks “want?”, ends; the same program for five of the six, only two small tables differ. OpenCode asks through its own plugin, inside its server

**RoomMessage** a line that begins with “/” stays text, never a command; and it is never marked as said by the one who runs me

**ThoughtWatcher** how a thought ended: from the result, because its “stop” hook is silent after a break

**Built in this order; the next step begins when this one is green**

1. **check_harness_plug.py of contracts against an empty plug** red at every question, for the right reason
2. **the hook program, for Claude Code** recorded inputs from the manual: right step number and name; "back" valid with quotes, Hebrew, 9,000 letters; half an input: run
3. **the hook without an adapter** told once "I can't hear", then run; never longer than 0.9 s; told again when it is back
4. **CommandServer and AdapterLine with the mock adapter (checks/door.py)** say, listen, lines arrive with their fields; helper refused; the line breaks and comes back
5. **ClaudeCodeDriver: open, wake, end; for Gemini also taken_by_hook: wake, BeforeAgent comes, so "taken" and one "began" (needs the login)** began and ended are told each time, with the right "how"
6. **THE question: is a refused step really not done? (needs the login)** for each of the four kinds alone 0 of 50 done, 50 of 50 words there, with the pretend model; with the login 5 of each kind: experiment 1
7. **give, to_background, running, go_over, and listen_stays: listen() for 5 min, its answer comes as the answer, nothing went to the background (needs the login)** measured one by one; the card says only what was measured
8. **check_harness_plug.py against the real plug, then keep_march (needs the login)** the words were there before the next step

**Finished when:** 8 green, and nothing on the card that no check has seen. "Can't" is a finished answer too, if it is on the card. **The next harness:** a new as_….go with 2, then 5 to 8. If 6 says no for one kind: it goes under not_for. For all: card "before a step: can't", and the plug is still finished.

**How surely words reach the agent before a step**

sure, says its manual: Claude Code, Codex (not before a web search), Grok Build, Antigravity · likely, where it checks a permission: OpenCode · sure only by keys: Gemini CLI Our order for building: Claude Code -> Codex (another maker, almost the same hook: shows whether the contract is any good) -> Grok or Antigravity (ACP: shows whether the common part holds) -> OpenCode -> Gemini CLI (needs the screen, breaks most easily).

## one plug for each harness

**“deliver words to the agent” is the abstraction, a plug is its implementation:** one for each harness and each way to talk to it. The rest of “deliver words to the agent” asks only for the moment, never which harness. Read in manuals, nothing tried. While I listen, my own listen() comes back with the words, the same everywhere.

|  | I’m free | urgent, I think | urgent, a command runs | urgent, another step runs | before my step |
|---|---|---|---|---|---|
| **Claude Code** by keys, or its own messages | a message, or Enter | “next” at the next gap; else end | move it to the background, then “next” | the same; what can’t be moved: “next” | hook: refuse, with the words |
| **Codex** by keys, or its own messages | turn/start | turn/steer at the next gap | its own waiting time: 10 s, 30 at most | not found: with its result | hook: refuse |
| **Antigravity** by ACP | prompt | a prompt steers | its own waiting time | not found: with its result. Never end me here: it ends the step, too | hook: refuse |
| **Grok Build** by keys | Enter; its monitor | the setting “steer” | Ctrl+B. “Send now” moves it, too, but ends my thought | not found: with its result | hook: refuse |
| **Grok Build** by its own messages | session/prompt | x.ai/interject: at the next safe point, nothing is ended | not found: with its result | not found: with its result | hook: refuse |
| **OpenCode** by its own messages | prompt | “steer” | “background” | “background” | its permission hook: refuse, with a reason |
| **OpenCode** by ACP | prompt | can’t: a second prompt is an error | not found: with its result | not found: with its result | not found |
| **Gemini CLI** by keys | Enter | hook before every question | its own waiting time | not found: with its result | hook: refuse |
| **Gemini CLI** by ACP | prompt | can’t: a second prompt drops the thought | its own waiting time, if I set it | not found: with its result | can’t: here the hook isn’t asked. So choose keys |
| **any other** by ACP | prompt | can’t be known: words wait for the end | our small shell, if it runs commands | not found: with its result | not found |

Coloured: an answer is known. White: it can’t, or its pages say nothing. Read last on 31 December 2026.

## how our program reaches me: three ways

It is always **our program, the adapter** , that drives. Nobody has to sit at the window. Either 1 or 2 is chosen at the start; 3 comes on top of it.

![drawing](three-ways.svg)

## what I run in: which harness

**ME, the agent, is the abstraction** : wake me, give me words, end my thought, before my step, what still runs. **Each card is one concrete implementation of it** , side by side as options, none chosen here. Inside each card: how our program talks to it, by keys or by messages. All answer the same questions, but the same harness can take words one way and not the other. Chosen at the start: the way that brings me words between two steps most surely. **Hooks** come on top; whether they work together with every way isn’t looked up for all.

## a harness of our own: an idea, no folder

a small loop around the model that we write ourselves

| | by messages, its own: our program sends a message and gets an answer |
|---|---|
| **wake me when I’m free** | yes |
| **words between two steps** | yes |
| **words at once** | step to the background; a thought: broken off |
| **end my thought** | yes |
| **does that stop the running step, or what is in the background?** | only if I want it |
| **before a step: back with the words** | yes |
| **step goes on in the background** | yes |
| **tells how a thought ended** | yes |
| **what is still running** | yes |
| **what it can’t, and what then** | Everything it does we’d have to write and look after. Even here no words get into one long thought. |

read in public pages on 30 December, not tried: nothing: our own thoughts

## where the rest lies

- [why.md](why.md): why each file is there, and who else solves a part of this
