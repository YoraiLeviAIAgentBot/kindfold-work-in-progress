# Claude Code

On paper; read in manuals, nothing run.

**Claude Code: before a step, word for word**

Read in its manual on 31 December (code.claude.com/docs/en/hooks); not run.

```
# 1  what we write into its settings
"PreToolUse": [{ "matcher": "*", "hooks": [{
    "type": "command", "command": "/opt/participant/hook",
    "args": ["want", "--as", "claude-code"], "timeout": 2 }]}],
# the same for: PostToolUse, PostToolUseFailure → done
#               PostToolBatch → go-over
#               PreCompact, PostCompact → tidying begins, over
    # a failed step tells only the second one: "a step runs" for ever
# no Stop hook: that a thought is over, the plug hears on its connection
    # not "onFailure: block": a missing hook would stop me for good

# 2  what it hands our hook
{ "session_id": "…", "prompt_id": "…",
  "hook_event_name": "PreToolUse", "tool_name": "Bash",
  "tool_input": { "command": "rm -r photos/2024-03" },
  "tool_use_id": "toolu_01…" }

# 3  hook → adapter: the name of the tool, never the command
{ "v": 1, "id": "h1", "to": "door", "call": "want",
  "data": { "step": "toolu_01…", "tool": "Bash" } }

# 4  adapter → hook
{ "v": 1, "re": "h1", "ok": true, "data": {
  "answer": "back", "nos": [43], "text": "Not run yet. …" } }

# 5  hook → harness: refused, and why
{ "hookSpecificOutput": {
    "hookEventName": "PreToolUse",
    "permissionDecision": "deny",
    "permissionDecisionReason": "Not run yet. Said since you
      ordered it: 43, Telegram, Sam, 21:47:03: 'no, wait, keep March'.
      The copying still runs." } }
# the outer hookSpecificOutput is needed: without it the hook runs,
# says no, and the step is done all the same (issue 91574, 2.1.278)
# exit 0. Not exit 2 as well: the reason may then come another way

# run: say nothing, end with 0. Never "allow":
# that would skip the harness's own questions "may I?"

# HOW IT IS STARTED: claude-code/ src/driver.ts, session.ts
# read in the manual of its SDK on 31 December, not run
started  by the SDK: query({ prompt: a stream that stays open,
         options }). Not claude -p by hand
open     options.resume = number of the old conversation, or none
shown    includeHookEvents: true. Each hook shows up on the driver's
         own connection: hook_started, hook_response
never    --bare, nor CLAUDE_CODE_SIMPLE in the environment: with them
         NO hook runs, not even one given to the SDK
    # its manual: --bare will become the default for -p one day.
    # So a new version goes into version.lock only after number 1
    # ran with it against the pretend model
careful  options.env replaces the whole environment: ours are added
         to process.env, CLAUDE_CODE_SIMPLE is taken out
move     q.backgroundTasks(number of the step):
         true -> {} . false, and it still runs -> "can't" (it is no
         command and no helper) . false, and it doesn't -> "is over"
         an error -> "can't"
never    CLAUDE_CODE_DISABLE_BACKGROUND_TASKS: it would always refuse
```

**Needs to be tested, by risk**

1 Is a refused step really not done, fifty times for each of four kinds?

2 How long does our hook take to start?

3 Does backgroundTasks(step) do what Ctrl+B did, and does the counter go on?

4 How long may the reason of a refusal be?

## its image, whole

```
# Containerfile.layer: built by whoever brings out. Our plug and our hook, ready made; nothing of the harness in it
FROM golang:1-trixie@sha256:… AS hook
COPY shared-by-all-harnesses/asked-before-each-step/ /src
RUN cd /src && CGO_ENABLED=0 go build -o /hook .
FROM scratch                                    # = participant-plug-claude-code
COPY --from=hook /hook /hook
COPY dist/plug/ /plug/                          # dist/ is built from src/, never stored
COPY dist/commands/ /commands/
COPY settings/hooks.json /hooks.json

# Containerfile: the recipe. Carried out by “participant get”, on the computer of whoever runs it. First the harness, from its maker
FROM participant-base@sha256:… AS harness       # Debian 13, Python 3.13, Node 24, git, ca-certificates, ripgrep; proposed, why: packages, release
WORKDIR /opt/harness
COPY package.json package-lock.json ./          # the SDK stands only here, and brings the fitting program
                                               # along; a test compares it with version.lock
RUN npm ci --omit=dev                          # exactly what the lock file says. NOT --omit=optional: the program itself is an optional part
ENV DISABLE_UPDATES=1                          # manual: blocks "claude update" too; DISABLE_AUTOUPDATER doesn't
ENV CLAUDE_CONFIG_DIR=/home/harness/.claude
RUN useradd --uid 2001 --create-home harness
USER 2001

# then our layer on top
FROM harness
ENV CLAUDE_CODE_MCP_AUTO_BACKGROUND_MS=0       # else listen() goes to the background after 2 min, and I work on while it says "listening". Needs to be tested
COPY --from=plug --chown=root:root --chmod=0555 /hook /opt/participant/hook      # plug = participant-plug-claude-code@sha256:…
COPY --from=plug --chown=root:root /plug/ /opt/participant/plug/
COPY --from=plug --chown=root:root /commands/ /opt/participant/commands/
COPY --from=plug --chown=root:root /hooks.json /etc/claude-code/managed-settings.json
    # settings of the highest rank, and "allowManagedHooksOnly": true: I can't switch my own ear off by accident.
    # The place of this file on Linux: from memory, needs to be tested
USER 2001
ENTRYPOINT ["node", "/opt/participant/plug/main.js"]
```

## how our program reaches it, and what each way can do

| | by keys: our program types into its window and reads the screen; no receipt | by messages, its own: our program sends a message and gets an answer | by messages, ACP: the same, in a language many harnesses share |
|---|---|---|---|
| **wake me when I’m free** | typed words, Enter; or its channels, a preview | a message starts a thought | session/prompt, through an extra piece |
| **words between two steps** | Enter: when the running step is done | “next”: when the running step is done | _session/steering, an extra of that piece |
| **words at once** | Ctrl+Enter, like “now” | “now”: a step goes to the background and I read at once; a thought is broken off | cancel, then prompt |
| **end my thought** | Esc | interrupt; says which words still waited | session/cancel |
| **does that stop the running step, or what is in the background?** | **yes, Esc stops it, too** | yes, as far as its page goes: the result carries “interrupted”; counts as yes | **yes: it stops all of it** |
| **before a step: back with the words** | hook: refuse with a reason | the same hook | not found whether hooks run here |
| **step goes on in the background** | Ctrl+B | one step or all, by its number: commands and helpers; other steps not named | not found |
| **tells how a thought ended** | finished, error; not when Ctrl+Enter broke it off | finished, error, broken off | with the reason |
| **what is still running** | in the message at the end | a list | asyncTasks, an extra of that piece |

- **what it can’t, and what then:** Added words before a step come too late, with its result: so refuse, with a reason. If our hook itself fails, the step runs. “onFailure: block” would refuse it, but then every step, for good: that would decide for me.
- **all their names; hooks: here the harness calls us:** **message:** now, next, later · **hooks:** UserPromptSubmit, PreToolUse, PostToolUse, PostToolBatch (once for several steps), Stop · **background:** Monitor (5 min, 30 at most), a hook with asyncRewake · **go-between:** its page says pass on unchanged
- **one question:** asked, answered, gone: claude -p; with a stream of lines words can keep coming
- **tried once each, 29 and 30 December, Opus 5.6, a fresh agent:** **Free:** awake in under 2 s. **Between two steps:** read when the running command was done. **I think, “now”:** broken off, answer after 1 to 3 s, the thought is lost. **A command runs, “now”:** answer after about 3 s, the command goes on in the background; with plain Enter about 4 s. **I write:** about 1 s, what was written stays. **First word** at the deepest thinking level: 22 and 30 s; at a middle level, told to speak first: 8 s. **Not known:** Esc while a command runs. All 38 experiments stand further down.

read in public pages on 30 December, not tried: Agent SDK, interactive mode, hooks, tools
