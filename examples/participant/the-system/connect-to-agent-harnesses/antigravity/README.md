# Antigravity

On paper; read in manuals, nothing run.

**Antigravity**

**antigravity/** card.toml · version.lock · hooks.json · src/driver.ts AntigravityDriver · shared-by-all-harnesses/acp.ts · test/
- **started** agy acp
- **open** session/new · session/resume for an old conversation: it opens it without playing the history again (session/load would, and that looks like new thoughts). Its number unknown: error -32002 -> a new conversation, and I'm told (its page on ACP, read, not tried)
- **wake** session/prompt. give, next gap: the same session/prompt while a turn runs: its page says it steers the turn instead of starting one
- **end** session/cancel. CAREFUL: "ends open tool calls": my step stops with it. So ending_stops_step = yes, and “deliver words to the agent” never uses it while a step runs
- **hook** ~/.gemini/config/hooks.json (for all projects; ours lies in /opt/participant in the image; Starter lays it, read only, over this place at every start: else the home folder of the agent hides it): 
{"participant":{"PreToolUse":[{"matcher":".*","hooks":[{"type":"command","command":"/opt/participant/hook want --as antigravity","timeout":2}]}], 
"Stop":[{"hooks":[{"type":"command","command":"/opt/participant/hook ended --as antigravity","timeout":2}]}]}} 
the same for: PostToolUse -> done · PreInvocation -> go-over, and it takes words (injectSteps): words_at_go_over: yes
- **in** {"toolCall":{"id":"…","name":"run_command","args":{…}},"stepIdx":4,"conversationId":"…"}
- **out** back {"decision":"deny","reason":"Not run yet. Said since you ordered it: …"} · run {}
- **at go over** the hook PreInvocation, before every question to the model: {"injectSteps":[{"systemMessage":{"systemMessage":"line 43: …"}}]}. Reaches me even when I order no step. “keep every message until read” hands each line once, so steering and this never bring it twice
- **ended** hook Stop, answered with {"decision":""} = it may stop: terminationReason NO_TOOL_CALL -> finished · USER_CANCELED -> broken off · ERROR, MAX_… -> error. fullyIdle: no = something still runs in the background
- **can't** put a running step into the background: only chosen before it starts · its own updating can't be switched off as far as we found

**Needs to be tested**

1. does a prompt really steer, and when is it read? 
2. a wrong word in "decision" counts as a failure, the step runs: check our output against that 
3. may the file in the home folder belong to root?

## how our program reaches it, and what each way can do

Google’s

| | by keys: our program types into its window and reads the screen; no receipt | by messages, its own: our program sends a message and gets an answer | by messages, ACP: the same, in a language many harnesses share |
|---|---|---|---|
| **wake me when I’m free** | typed words | a stream of lines, one whole turn after the other | prompt |
| **words between two steps** | with the setting “send-immediately”: after the current step | a message: not found; hook before every question to the model | a prompt while it runs steers it |
| **words at once** | not found | not found | cancel, then prompt |
| **end my thought** | Ctrl+C, Esc | not found | cancel |
| **does that stop the running step, or what is in the background?** | not found | not found | **yes: it ends the open step, too** |
| **before a step: back with the words** | hook: refuse with a reason | the hook, if it works this way, too | the same hook |
| **step goes on in the background** | only chosen before the step starts | only chosen before the step starts | only chosen before the step starts |
| **tells how a thought ended** | hook, with the reason | a result line | the hook; the prompt’s answer |
| **what is still running** | /tasks; the hook says when nothing runs any more | says when nothing runs any more | says when nothing runs any more |

- **what it can’t, and what then:** If our hook crashes, the step runs anyway.
- **all their names; hooks: here the harness calls us:** **message:** prompt · **hooks:** PreInvocation (before every question to the model), PostInvocation, PreToolUse, Stop with “continue” · **a command may wait** 180 s, can be set
- **one question:** asked, answered, gone: agy -p

read in public pages on 30 December, not tried: hooks, headless, ACP
