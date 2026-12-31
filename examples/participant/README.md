# participant

**Work in progress, on paper: nothing here is built, and nothing was run.**

An agent that works can’t hear: while it thinks or runs a command, nobody reaches it. This adapter sits between the agent and the chat or call, so that it can listen, speak, be interrupted and interrupt, as a person can. An example: the agent is deleting old photos, and Dana writes “No, wait, keep March!” The words come before its next step, and March stays.

This is a plan somebody could build from, not a program. **Where to begin:** tap the question “What comes first, and what needs a yes?”; it shows the eight stages, and what the owner has to agree to before each. To see what all this is good for, read the story “a person talks with an agent”. In the descriptions of the parts, “I” and “me” are the agent that uses the adapter. A “mock” is a pretended part that takes the place of a real one; a “harness” is the program an agent runs in, such as Claude Code.

Kindfold draws the picture out of these folders: `python3 -m kindfold draw examples/participant OUT`. “Proposed” means: we suggest it. “Hole”: nobody knows yet. “Needs to be tested”: only read about, or a guess. All people and agents in the examples are invented.

## How this folder is organised

The picture is drawn from this folder. Nobody draws by hand: change a folder or a fact, and the picture changes.

| folder | question it answers |
|---|---|
| the-ideas | What would stay true if every program were written anew? |
| around-the-system | Who and what do we meet, but don't build? |
| the-system | What do we build? |
| the-stories | What do people notice of it? |
| the-plan | What do we build first, and what do we try before? |
| the-work | What does somebody open for one job, and how do they see that it is done? |

## Three pieces, one folder

| piece | comes from | what it is | changes when |
|---|---|---|---|
| the folders | our rule “what changes together lies together” | the skeleton: project, part, file. Going deeper = opening a folder | the design changes |
| the layers | the questions of C4, and those C4 leaves open | one question across all folders: what runs, time, failure, borders, tests, what is kept, what is only a guess | never by hand: each is computed from facts in the folders |
| the work | ICM, the Interpretable Context Methodology | one job as a row of steps: what to open, what to do, how to check | the way we work changes |

A fact stands once, in the folder it belongs to. A layer or a job only points to it. So they can't disagree, and where a fact is missing, the picture shows red.

## C4's levels, and where they are here

| in C4 | here |
|---|---|
| context | around-the-system, and the-system as one box |
| containers: what runs | the layer “what runs”, from the-system/programs and `runs_in`. No level of folders: one part can run in several programs |
| components | the parts inside a project, and its contracts |
| code | the files, classes and tests of a part |

A box is a kind, not a copy: two calls at once mean two copies of “notice who is speaking”. Paths and seconds name the copy.

## The facts a folder carries, in about.toml

Which kinds there are, and what each must say, stands in `forms/`. The most important ones:

| fact | why it is needed |
|---|---|
| name | says what the thing does, for somebody who has read nothing |
| is | its kind: project, group, part, class, contract, test, program, outside, story, plan, stage, experiment, job, step |
| promise | one sentence: what others can rely on |
| made_with | the technology; C4 asks for it on every box |
| runs_in | the program it runs in, as named in the-system/programs; a list if it is started in several. Files that only lie there have none |
| talks_to | whom it hands something to: the folder name, with dashes |
| keeps, holds_for | the contract at its border |
| no_contract | the reason, where a border has none |
| files | its code files, and what each is for |
| tests | how we find out that the promise is kept |
| why | the decision and its reason |
| cant | what it can't do, or what nobody has checked |
| status | planned, built, or tested; “tested” says which test and when |

The long description stands in README.md beside it. The lines through the picture stand in the-system/how-a-word-travels/. Every experiment, every step of a job and every program is a file of its own.

## Six rules

- What changes together lies together.
- Everything stands once; elsewhere only its name.
- Whoever builds a part reads only its own folder and its borders, at most about 8,000 tokens for one step.
- Each layer answers one question.
- Every folder says the same facts in the same order.
- What fits nowhere: a part is missing, or it can go.
