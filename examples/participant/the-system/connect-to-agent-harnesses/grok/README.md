# Grok Build

On paper; read in manuals, nothing run.

**Grok Build**

**grok/** card.toml · version.lock · requirements.toml · src/driver.ts GrokDriver · shared-by-all-harnesses/acp.ts AcpClient · test/
- **started** grok agent stdio # ACP: JSON-RPC on input and output
- **open** initialize · session/new {cwd, mcpServers:[our commands]} · session/load for an old conversation
- **wake** {"jsonrpc":"2.0","id":1,"method":"session/prompt","params":{"sessionId":"s1","prompt":[{"type":"text","text":"…"}]}}
- **give, next gap** its extra "x.ai/interject" (seen in its source, not in its manual) -> exact fields ? ; else: unread until the next step's hook
- **end** session/cancel. ended: the answer to session/prompt carries why it stopped; the hooks Stop, StopCancelled, StopFailure say it, too
- **may I?** the harness asks the client -> PermissionAnswers from the start list. NOT started with --always-approve: that answers yes for whoever runs it
- **hook** /etc/grok/requirements.toml: allow_managed_hooks_only = true, and PreToolUse as in Claude Code; no timeout given: 5 s. PostToolUse, PostToolUseFailure -> done · nothing found for go-over: over when no step runs and 1 s has passed since the last answer (a guess). My commands are called participant__say here: let through
- **can't** by messages: put the running step into the background (by keys Ctrl+B) · list what runs
- **careful** it never tells that a go is over, so words put in for the next gap never count as arrived: my next step comes back once with words I had read. One step lost, never a blind one
- **good** a finished background command wakes me by itself: the plug tells "began" then, though nobody woke me. “deliver words to the agent” must not take that for a mistake

**Needs to be tested**

1. do the hooks run under "agent stdio"? (its page says "deny rules and hooks still apply") 
2. what does cancel do to the running step? 
3. interject: its fields, and when it is read

## how our program reaches it, and what each way can do

| | by keys: our program types into its window and reads the screen; no receipt | by messages, ACP: the same, in a language many harnesses share |
|---|---|---|
| **wake me when I’m free** | typed words; its monitor or a finished background step can wake me | session/prompt |
| **words between two steps** | with the setting “steer”: at the next safe gap | a step’s result (hook); a message: not found |
| **words at once** | Ctrl+Enter = break off and say it | cancel, then prompt |
| **end my thought** | Ctrl+C | cancel |
| **does that stop the running step, or what is in the background?** | the background goes on; the step in front: not said | not found |
| **before a step: back with the words** | hook: refuse with a reason | the same hook |
| **step goes on in the background** | Ctrl+B; a new message during a command moves it there, too | not found |
| **tells how a thought ended** | hooks: finished, broken off, error | the prompt’s answer says it |
| **what is still running** | a list on the screen | not found |

- **what it can’t, and what then:** If our hook crashes, the step runs anyway.
- **all their names; hooks: here the harness calls us:** **message:** session/prompt · **hooks:** PreToolUse, PostToolUse, Stop · **background:** monitor, wakes me and can stay for the whole session · **a command may wait** 6,000 s; a message breaks the waiting
- **one question:** asked, answered, gone: grok -p

read in public pages on 30 December, not tried: its manual, 4 chapters
