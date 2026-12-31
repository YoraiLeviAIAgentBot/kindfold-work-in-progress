# Gemini CLI

On paper; read in manuals, nothing run.

**Gemini CLI**

**gemini-cli/** card.toml · version.lock · settings.json · src/driver.ts GeminiKeysDriver · shared-by-all-harnesses/screen.ts Screen · test/ The hook isn't asked when it is driven by messages (map: "can't: here the hook isn't asked. So choose keys"). So this is the one plug that types into a window.
- **started** gemini in a window of its own (tmux), size fixed
- **open** new: just gemini; its number comes with each hook (session_id) and is kept. The old one: gemini --resume <number> (its page on sessions, read, not tried). Can't be opened: a new conversation, and I'm told
- **wake** type the text without line ends inside, wait keys.pause (0.3 s), Enter. No receipt: the hook BeforeAgent brings the text back -> that is our "taken" and one "began": `hook began` tells the driver. Not there within 1 s: look at the screen; still in the input line: Enter once more; never type twice
- **give, next gap** the hook BeforeTool: back, with the words. While it only thinks: nothing, words wait
- **end** Esc. Nothing says whether it worked -> no sign for 3 s: "unknown"
- **hook** /etc/gemini-cli/settings.json: 
{"hooks":{"BeforeTool":[{"matcher":"*","hooks":[{"name":"participant","type":"command","command":"/opt/participant/hook want --as gemini","timeout":2000}]}], 
"BeforeAgent":[…"began"…],"AfterTool":[…"done"…],"BeforeModel":[…"go-over"…],"AfterAgent":[…"ended"…]}} # MILLISECONDS here; 2 would mean "at once too late"
- **out** back {"decision":"deny","reason":"…"} · run: no output. NOTHING else may go to its output, not one letter: it reads strict JSON 
never "continue": false: that ends the whole thought 
whether BeforeModel takes words isn't said: words_at_go_over: no
- **step** number of the step: each hook is a new program and can remember nothing. So `hook want` asks the driver over plug.sock: new_step {tool} -> {step: "g17"}; `hook done`: which_step {tool} -> the oldest one of that name that was let through; only if there is none, the oldest one given back (`step_back {step}`, told by the hook after "back"). Those given back are forgotten when the go is over. Two of the same name at once: the names may be mixed up, the count of running steps is right. A late done after the go is therefore not recognised here. No answer within 0.1 s (a guess): want goes to “deliver words to the agent” all the same, with a number out of the time.
- **ended** AfterAgent = finished. Broken off or error: no hook -> "unknown" for 5 s, then the screen decides. The weakest point of this plug
- **can't** background only chosen beforehand · words while it thinks · tell for sure how a thought ended
- **careful** a changed project hook asks "do you trust this?" and waits for ever: so only the system's file
- **mute in an untrusted folder** its page on MCP says: servers started by a command show as connected only if the folder is trusted. Ours is one of those, so without this the agent hears and can’t speak. Proposed: GEMINI_CLI_TRUST_WORKSPACE=true in the recipe (its page on settings; read 31 December 2026, not tried)
- **forgets after 30 days** by itself, with all that belongs to the conversation. Proposed, in the system’s file: "general":{"sessionRetention":{"maxAge":"3650d"}} ([its page on sessions](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/session-management.md), read 31 December 2026)
- **sign-in** its sign-in page says "Unpaid tier and Google One users: Gemini CLI was replaced by Antigravity CLI on June 18th, 2026." (geminicli.com/docs/get-started/authentication). One more reason to leave it for last.

**Needs to be tested**

1. is the system's file read when a project has its own? (the project's ranks higher; do they add up?) 
2. does Enter arrive while a step runs? 
3. how surely do we read the screen?

## how our program reaches it, and what each way can do

| | by keys: our program types into its window and reads the screen; no receipt | by messages, ACP: the same, in a language many harnesses share |
|---|---|---|
| **wake me when I’m free** | typed words | prompt |
| **words between two steps** | “steering”, experimental, off by default; a hook before each question | **a prompt while it works drops the whole thought, and the step** |
| **words at once** | not found | the same: a second prompt |
| **end my thought** | Esc, Ctrl+C | cancel |
| **does that stop the running step, or what is in the background?** | not said; counts as yes | **yes: it stops all of it** |
| **before a step: back with the words** | hook: refuse with a reason | not found whether hooks run here |
| **step goes on in the background** | only chosen before the step starts | only chosen before the step starts |
| **tells how a thought ended** | hook | with the reason |
| **what is still running** | a list on the screen | not found |

- **what it can’t, and what then:** We first wrote “no way in from outside”. That was wrong: ACP is one.
- **all their names; hooks: here the harness calls us:** **hooks:** BeforeAgent, BeforeTool, AfterTool, BeforeModel, AfterAgent · **keys**
- **one question:** asked, answered, gone: -p; no words get in later

read in public pages on 30 December, not tried: hooks, keys, shell, ACP
