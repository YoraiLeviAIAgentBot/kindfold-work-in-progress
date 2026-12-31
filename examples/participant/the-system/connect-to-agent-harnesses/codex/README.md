# Codex

On paper; read in manuals, nothing run.

**Codex**

**codex/** card.toml · version.lock · requirements.toml · config.toml · src/driver.ts CodexDriver · src/wire.ts AppServer · test/
- **started** codex app-server # JSON lines on its input and output handshake {"method":"initialize","id":0,"params":{"clientInfo":{"name":"participant","title":"participant","version":"3"},"capabilities":{"experimentalApi":true}}} then {"method":"initialized","params":{}}
- **open** thread/start {cwd, approvalPolicy:"never", sandbox:"workspace-write"} or thread/resume {threadId} 
"never" = it doesn't ask "may I?"; what isn't allowed fails and I'm told. Fits "no rule: no"
- **wake** {"method":"turn/start","id":2,"params":{"threadId":"thr_1","input":[{"type":"text","text":"2 lines, 1 room …"}]}}
- **give, next gap** {"method":"turn/steer","id":32,"params":{"threadId":"thr_1","input":[…],"expectedTurnId":"turn_4"}} -> {"turnId":"turn_4"} 
error when no turn runs, or another one -> "too late, the thought is over" -> “deliver words to the agent” wakes me. expectedTurnId does exactly what our contract wants
- **end** {"method":"turn/interrupt","id":31,"params":{"threadId":"thr_1","turnId":"turn_4"}} -> {} ; then turn/completed, status "interrupted"
- **ended** turn/completed: completed -> finished · interrupted -> broken off · failed -> error
- **running** thread/backgroundTerminals/list (experimental) quiet note thread/inject_items: lies in the history without waking me: "Dana came in"
- **hook** /etc/codex/requirements.toml: 
allow_managed_hooks_only = true 
[features] 
hooks = true 
[[hooks.PreToolUse]] 
[[hooks.PreToolUse.hooks]] 
type = "command" 
command = "/opt/participant/hook want --as codex" 
timeout = 2 # seconds; without it: 600 
the same for: PostToolUse -> done · PreModelRequest -> go-over (a sign only: what it prints is for diagnosis, so words_at_go_over: no)
- **“commands the agent can use”** [mcp_servers.participant] command = "node", args = ["/opt/participant/commands/server.js"], tool_timeout_sec = 600. In hooks they are called mcp__participant__say: let through
- **can't** web search doesn't ask the hook: words then come with the next step · more input into a running command doesn't ask again · to_background: can't, a command goes there by itself after 10 s
- **careful** more than about 2,500 tokens from a hook are cut to head and tail -> longest_text on the card: 7,000 letters. Several hooks run at once: ours must be the only one

**Needs to be tested**

1. do hooks run under app-server? Its page speaks for it: it tells "hook/started" and "hook/completed" with the threadId. First, because all else hangs on it 
2. is a steered text read before the next step or only at the next question to the model? 
3. does interrupt stop the running command?

## how our program reaches it, and what each way can do

| | by keys: our program types into its window and reads the screen; no receipt | by messages, its own: our program sends a message and gets an answer | by messages, ACP: the same, in a language many harnesses share |
|---|---|---|---|
| **wake me when I’m free** | typed words; from outside: “codex queue” | turn/start | session/prompt, through an extra piece |
| **words between two steps** | Enter: into the current turn. Tab: next turn | turn/steer; only while a turn runs | _session/steering, as with Claude Code; its page |
| **words at once** | not found | not found: interrupt, then start | cancel, then prompt |
| **end my thought** | not found | turn/interrupt | session/cancel |
| **does that stop the running step, or what is in the background?** | not said | not said | **yes: “stops foreground commands”** ; those in the background go on |
| **before a step: back with the words** | hook: refuse with a reason | the hook, if it works this way, too | it knows hooks (lists them, trusts them); whether ours is asked: needs to be tested |
| **step goes on in the background** | a command: by itself after 10 s, 30 s at most (its source) | the same | the same: what survives its call is listed |
| **tells how a thought ended** | hooks: finished, broken off | completed, interrupted, failed | with the reason |
| **what is still running** | /ps, on the screen | a list, still experimental; single ones can be stopped | a list; single ones can be stopped |

- **what it can’t, and what then:** During a long step that isn’t a command, the words come with its result.
- **all their names; hooks: here the harness calls us:** **message:** turn/start, turn/steer · **hooks:** PreToolUse, PostToolUse, Stop · **background:** a hook’s output comes before the next question to the model, doesn’t wake · **quietly:** thread/inject_items · **a command may wait** 60 s, can be set
- **one question:** asked, answered, gone: codex exec; no words get in while it runs

read in public pages on 30 December, not tried: app server, hooks
