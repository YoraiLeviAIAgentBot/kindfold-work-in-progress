# shared by all harnesses

On paper; read in manuals, nothing run.

**The other five harnesses, written out** 
Read in their manuals on 30 December, OpenCode on 31 December, nothing run; the links stand on the cards in the map. “?” = not in the pages we read: to be looked up or tested.

| harness | number of the step | name of the tool | my turn | “back” is written |
|---|---|---|---|---|
| Claude Code | tool_use_id | tool_name | prompt_id | hookSpecificOutput: permissionDecision “deny”, permissionDecisionReason |
| Codex | tool_use_id | tool_name | turn_id | the same words as Claude Code |
| Grok Build | toolUseId | toolName | promptId | {"decision":"deny","reason":…}; Claude’s words work, too |
| Antigravity | toolCall.id | toolCall.name | conversationId | {"decision":"deny","reason":…} |
| Gemini CLI | none: the driver counts | tool_name | session_id | {"decision":"deny","reason":…} |
| OpenCode | source.id | action | sessionID | event.effect = “deny”, event.message; inside its server, not by our hook program |

| harness | a helper asks, not I, if | the go is over, told by |
|---|---|---|
| Claude Code | agent_id is there (not agent_type) | PostToolBatch |
| Codex | the turn isn’t mine: a guess, to be tested | PreModelRequest |
| Grok Build | subagentType is there: to be tested | nothing found |
| Antigravity | conversationId is not rootConversationId | PreInvocation |
| Gemini CLI | its page says nothing | BeforeModel |
| OpenCode | the session has a parentID | ctx.session.hook “context” |

**The same in all, so it is built once**

1. ONE hook program for all but OpenCode (there our plugin speaks to “deliver words to the agent” itself, with the same words and the same limit of 0.9 s; no answer: the first time back, "I can't hear", told once, as everywhere; from then on it touches nothing, and the step runs): shared-by-all-harnesses/asked-before-each-step/, called with the name of the harness: `hook want | done | go-over | tidying --as codex`, and `began` (Gemini), `ended` (Gemini, Antigravity). These two speak to the driver, over /tmp/participant/plug.sock in the harness's own memory. The driver opens it before it starts the harness (shared-by-all-harnesses/driver_line.ts, DriverLine). Only the driver knows the number of the thought, gives it, and tells “deliver words to the agent”. All others speak to “deliver words to the agent”. Only two small tables differ, see above: where the fields lie coming in, and how "back" is written going out. Classes: Hook · FieldsIn · AnswerOut, one file each: as_claude_code.go, as_codex.go, as_antigravity.go, as_grok.go, as_gemini.go.
2. A hook that dies or is too slow: the step runs in all of them (Codex: said for a wrong answer of the hook; for a slow or a missing one by a report of 28 November, version 0.170.0). That is what we want: told once, then run. Nowhere a second net.
3. "run" = no output, exit 0. Except Antigravity: it wants valid JSON, so `{}`. Never "allow", never "auto_approve": that would answer the harness's own question for it.
4. My own commands (say, listen …): one small MCP server for all, shared-by-all-harnesses/run-the-commands-of-the-agent/, class CommandServer. MCP = the way a harness is given extra tools; every one of these five has it. It speaks to “deliver words to the agent”, and nothing else.
5. listen() waits as long as the harness lets a tool wait, less 5 s, then says "nothing new since …": Codex 60 s unless set (tool_timeout_sec), Grok 6,000 s (tool_timeout_sec), Antigravity 180 s for a command, Gemini ?, OpenCode 120 s for a command, for my own commands ?. This number stands on the card: limit_of_a_step.
6. What the hook writes, so that words arrive (class AnswerOut): 
Claude Code done: {"hookSpecificOutput":{"hookEventName":"PostToolUse","additionalContext":"…"}}; not needed while words_at_go_over is yes · go-over: the same with "PostToolBatch" 
Codex done: the same as Claude Code, "PostToolUse" · go-over: nothing 
Grok done: additionalContext, "delivered with the tool result" · go-over: no hook 
Gemini done: "AfterTool", hookSpecificOutput.additionalContext · go-over: nothing 
Antigravity go-over: injectSteps · done: {} 
A step that failed has a hook of its own in Claude Code and Grok: PostToolUseFailure -> done, "failed". In Claude Code it is silent for a refused step (its manual). Whether the others report a refused step as "failed": needs to be tested, number 12; until then "failed" after "back" proves nothing there: the words come once more, one line goes to the log, and I'm told no fact. At go-over Claude Code gives a list, tool_calls[].tool_use_id: it also ends steps nobody reported. NEVER "decision":"block" or "continue":false there: that ends the whole thought
- **7** My memory is made shorter (tidying): `hook tidying begins | over`. It asks nothing, answers nothing, exit 0; never "block", never "continue":false. 
Claude Code: PreCompact, PostCompact, also while no thought runs · Codex: the same two, or item/started and item/completed with contextCompaction · Grok: the same two; its cancel breaks a running one off (read in its source, not tried) · Gemini: PreCompress, only before · Antigravity: nothing on its hooks page · OpenCode: events session.compaction.started, ended, failed
- **8** Our settings lie where the agent can't write them (root's folder in the image). Codex, Grok have a switch "only these hooks" of their own.
- **9** START WORDS (which rooms I may enter, what say() is for): a harness with no place of its own for them gets them in front of the text of the first wake after open(), and once more in the first wake after "tidying: over": they may have been shortened away. OpenCode has a place of its own. Class StartWords, shared-by-all-harnesses/start_words.ts, used by every driver but OpenCode's: before(text) -> text. Armed by open() and by tidying {over}; after one wake that was TAKEN it is empty again.

**The real files, each with a check of its own**

| check | file | we do | it has to be |
|---|---|---|---|
| right_step | fields_in.go | each recorded input | step and tool as in the file beside it |
| helper_told_apart | fields_in.go, main.go | a helper's step, for each harness that shows it | nothing asked at “deliver words to the agent”, no output, end 0 |
| own_step_is_mine | fields_in.go | my own step, same harness | want is asked; never taken for a helper's |
| helper_own_command | main.go | a helper calls listen(), say() | refused: "these belong to the agent that started you" |
| back_is_whole | answer_out.go, as_*.go | quotes, Hebrew, 9,000 letters | valid, and read back it is the same text, or cut at longest_text with the numbers of the rest |
| back_never_empty | answer_out.go | "back" with an empty text, or only spaces | refused all the same, with "Not run. New lines: lines()"; an empty reason lets the step run in Codex |
| run_is_silent | answer_out.go | the answer "run" | no output, end 0; Antigravity {}; nowhere "allow" |
| half_input_runs | main.go | half an input | end 0, the step runs |
| hook_deaf_once | told_already.go | no adapter, three steps; it comes back; it goes again | refused, run, run; then refused once more; each under 0.9 s |
| answers_from_the_list | questions.ts | a step on the list, one that isn't, an empty list | yes, no, no; “deliver words to the agent” is never asked |
| line_comes_back | adapter_line.ts | the pretend adapter started anew in a thought | hello, then at once began {1, can't tell}, before all else |
| taken_when_taken | session.ts, acp.ts | the harness doesn't confirm a wake | never "taken: yes" |
| typed_once | screen.ts | the words still stand in the input line | Enter once more; never typed twice |
| cant_start_is_told | opencode/src/driver.ts | the server doesn't come up | gone {can't start} |
| start_words_first_wake | start_words.ts | two wakes after open() | first wake: words in front; second: not |
| start_words_after_tidying | start_words.ts | tidying {over}, then a wake | words in front once more |
| start_words_not_lost | start_words.ts | the first wake isn’t taken | they stand in front of the next |
| plug_sock_first | driver_line.ts | the driver starts | the socket is there before the harness runs; left over from a crash: replaced |
| gemini_steps_counted | driver_line.ts | three steps, two of them alike and at once | three wants, three dones, none left open |

All against recorded inputs and PretendAdapter, no login. A field that nobody has recorded yet is taken from the manual, and the test says so in its line. Harnesses that show no helper (Gemini), or where it is a guess (Codex): helper_told_apart says “not on the card”, never “ok”; the card says tells_helpers: no.
