# OpenCode

On paper; read in manuals, nothing run.

**OpenCode**

opencode/ card.toml · version.lock (its form 2; form 1 has other names, a plug for one doesn't run in the other) · opencode.jsonc · src/driver.ts starts "opencode serve", and says gone {can't start} if that fails; nothing else · plugin/index.ts ParticipantPlugin: IS the driver, says hello "as: driver", holds the one connection, for want and done as well · test/ Read on 31 December, nothing run: opencode.ai/docs/build/plugins/server · /docs/tools · /docs/permissions · /docs/build/api. MIT; newest seen 2.7.0
- **started** opencode serve: a server on this machine; only reachable inside the container, with a password. Our plugin runs inside it: Plugin.define({ id: "participant", setup(ctx) })
- **open** new: ctx.session.create({ title }) -> its id; the old one: ctx.session.get({ sessionID }). start words: ctx.session.instructions.entry.put({ sessionID, key: "participant", value }): part of its instructions, no message 
my own commands: "mcp": { "servers": { "participant": { "type": "local", "command": […], "codemode": false } } }; without that "false" they'd be hidden inside its Code Mode, not commands of their own. Its "timeout" is ours to set
- **wake** ctx.session.synthetic({ sessionID, text }): not said by a person; "starts the agent unless resume is false"
- **give** next gap: ctx.session.prompt({ sessionID, text, delivery: "steer" }): "steer delivers before the agent's next model call, even mid-work". "queue" would wait for the end. The thought ended a moment before: steer may begin a new one -> began { woken_by: these numbers }, never "none", or 43 wakes me twice
- **end** ctx.session.interrupt({ sessionID, resume: false }) -> { interrupted: yes/no }. What becomes of a command that runs: not said
- **want** ctx.permission.hook("evaluate", event): { sessionID, action, resources, source?: { type: "tool", messageID, id }, effect, message }. step = source.id, tool = action 
"back" is written: event.effect = "deny"; event.message = our lines. "run": touch nothing. Its page: message "becomes the denial reason"; of a deny RULE it says "carries the reason, so the model sees it and continues". That it is the same here is our conclusion 
one step may ask for several things: the first answer for a source.id counts for all of them. No source: we count ourselves, as for Gemini
- **comes by** every step for which it checks a permission, also when the rule says allow. So leave its rules on allow: on "ask" I'd stand before a question at each step
- **can't** never by here: a step without such a check (the list of worktrees; the browser's steps: not said), and one its own settings deny; that one doesn't run. On the card: before a step: yes, where a permission is checked 
a second way, not used: an error thrown in ctx.tool.hook("execute.before"). Its own example does that; whether the model reads the text isn't said
- **done** ctx.tool.hook("execute.after", event): event.status "completed" | "error", so failed steps come, too. Whether text added there reaches the model isn't said: so what done() answers (our lines) goes by prompt, delivery "steer", at the same moment; got(…) only when prompt() was accepted. So words come after a step that is checked for no permission, too
- **go over** ctx.session.hook("context"), before every question to the model: tells only "the go is over". Words put in there would be gone afterwards ("affect only the outgoing model call"): words come by "steer". words_at_go_over: no
- **helper** ctx.session.get({ sessionID }): it has a parentID -> a helper asks, not I
- **thought** ctx.event.subscribe({ types: […] }): session.execution.started -> began · succeeded, failed, interrupted -> ended, how. What was missed while away isn't sent again: then can't tell
- **tidying** session.compaction.started -> begins · ended, failed -> over
- **to_background** while it runs: not in today's manual; the older one had it. Ordered with "background: true" a command returns at once and tells when it ends. Default limit in the foreground: 2 min questions "may I?": permission.asked, answered with ctx.permission.reply({ sessionID, requestID, decision: "once" | "always" | "reject" }). Only "once" is used, by the start list. A no is given in the evaluate hook, as deny with a message: "a plain rejection ends the current step"

**Needs to be tested**

1. is a denied step really not done, and do I read our lines? Tests: steer_too_late (once, with 43) · words_after_free_step (43 during a step without a check -> 43 before the next question to the model) 
2. which steps are checked for no permission, my own commands among them? 
3. when is steer read? 
4. does interrupt stop the running step? 
5. how long may listen() wait? 
6. what happens after a bare reject?

## how our program reaches it, and what each way can do

| | by keys: our program types into its window and reads the screen; no receipt | by messages, its own: our program sends a message and gets an answer | by messages, ACP: the same, in a language many harnesses share |
|---|---|---|---|
| **wake me when I’m free** | typed words | prompt, or “synthetic”: not said by a person | session/prompt |
| **words between two steps** | Enter: before the next question to the model | “steer”: the same | **no: a second prompt while it works is an error** |
| **words at once** | not found | “interrupt”, and it goes on with the words | cancel, then prompt |
| **end my thought** | Esc | interrupt | session/cancel |
| **does that stop the running step, or what is in the background?** | not said; counts as yes | not said; counts as yes | **looks like yes: open steps are told as “failed”** |
| **before a step: back with the words** | its permission hook: “deny” with a message, the reason of the denial (manual, 31 December); only for steps it checks a permission for, also allowed ones | the same | perhaps the same: needs to be tested |
| **step goes on in the background** | Ctrl+B | background | not found |
| **tells how a thought ended** | on the screen | started, finished, failed, broken off | with the reason |
| **what is still running** | on the screen | a list, still experimental | not found |

- **what it can’t, and what then:** Only a step it checks a permission for can be given back. For the others the words come after it, by “steer”.
- **all their names; hooks: here the harness calls us:** **message:** prompt, synthetic, steer · **hooks:** permission “evaluate” (gives a step back), prompt, execute.after, context (before every question to the model)
- **one question:** asked, answered, gone: opencode run: one order, then it ends

read in public pages on 30 December, not tried: its server page, plugins, permissions, ACP page (31 December)
