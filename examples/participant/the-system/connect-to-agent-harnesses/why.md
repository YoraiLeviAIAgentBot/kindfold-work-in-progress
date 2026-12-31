# connect to agent harnesses: why

## Why each file is there

From left to right: from the idea to the file and its check. From right to left: what an experiment can change, in the file and in the idea. On paper; nothing was run.

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **shared-by-all-harnesses/asked-before-each-step/main.go** Hook | **gap** deaf from ordering a step to my next thought words come before the step; no answer: the step runs | want, done, go_over, got, tidying | deaf_told_once*; row "about to do a step, answer back" | 1 → card says "before a step: can't" → "words come with the step's result". 8 → a program that stays, instead of one start for each step → the rule stays |
| **shared-by-all-harnesses/asked-before-each-step/fields_in.go** FieldsIn | **gap** deaf from ordering a step to my next thought the right step; a helper is never taken for me | want {step, tool}, done, go_over | right_step, helper_told_apart, own_step_is_mine | 13 → tells_helpers: no on the card → I'm told that words may land with a helper |
| **shared-by-all-harnesses/asked-before-each-step/answer_out.go** AnswerOut | **gap** deaf from ordering a step to my next thought "back" really refuses; "run" never says "allow" | answer of want, done, go_over | row "about to do a step, answer back"; build step 2 (quotes, Hebrew, 9,000 letters); back_is_whole, run_is_silent | 1 → as above. 11 → a smaller longest_text → fewer lines whole, the rest by number |
| **shared-by-all-harnesses/asked-before-each-step/as_claude_code.go, as_codex.go, as_grok.go, as_gemini.go** the two small tables | **machinery** where the fields lie, how "back" is written | none of its own | recorded inputs, test/recorded/ | 12 → which hook tells the end of a go or a failed step → "a go is over" becomes a guess (1 s) |
| **shared-by-all-harnesses/asked-before-each-step/as_antigravity.go** the same small table | **machinery** where the fields lie, how "back" is written | none of its own | recorded inputs, test/recorded/ | 31 → as_antigravity.go: other words → no rule changes. |
| **shared-by-all-harnesses/asked-before-each-step/told_already.go** (no class named) | **gap** deaf from ordering a step to my next thought "I can't hear" is said once, then steps run | none: a small file, /tmp/participant-deaf | hook_deaf_once | – |
| **shared-by-all-harnesses/run-the-commands-of-the-agent/server.ts** CommandServer | **gap** deaf while I think and not there by myself, and I don’t notice I was gone say and listen reach “deliver words to the agent”; without it I'm mute | “commands the agent can use”: all; tell command | row "I say something, by my own command" | 33 → a shorter limit_of_a_step → listen() answers "nothing new since …" earlier |
| **shared-by-all-harnesses/acp.ts** AcpClient | **machinery** the shared language of Grok and Antigravity | wake, give, end | rows "too late", "end() while a counter runs" | 2, 9 → fewer ways on the card → only the hook counts |
| **shared-by-all-harnesses/screen.ts** Screen | **gap** not there by myself, and I don’t notice I was gone wakes a harness that has no messages; types once, never twice | wake | row "what the card promises", for "free"; typed_once | 32 → left out, with gemini-cli/ → Gemini isn't offered at first |
| **shared-by-all-harnesses/questions.ts** PermissionAnswers | **rule** answers "may I?" from the start list, never itself | open {rules} | answers_from_the_list | 27 → the harness asks other questions → no rule changes |
| **shared-by-all-harnesses/adapter_line.ts** AdapterLine | **gap** not there by myself, and I don’t notice I was gone the connection to “deliver words to the agent”; it comes back by itself | hello; carries all | build step 4: "the line breaks and comes back"; line_comes_back | 28 → the shared folder becomes writable, but the adapter's → "read only" falls, the socket stays |
| **shared-by-all-harnesses/start_words.ts** StartWords | **gap** not there by myself, and I don’t notice I was gone after a new start or a shortened memory I know which rooms there are | open {start_words}; wake | start_words_first_wake, start_words_after_tidying, start_words_not_lost | – |
| **shared-by-all-harnesses/driver_line.ts** DriverLine | **gap** deaf while I think only the driver knows the number of a thought | none: inside the harness's container | plug_sock_first, gemini_steps_counted | 32 → without Gemini only Antigravity uses it |
| **shared-by-all-harnesses/main.ts** | **machinery** starts the driver that the card names | – | none needed | – |
| **HARNESS/card.toml** HARNESS CARD | **rule** promises only what a check has measured | card | row "what the card promises, moment by moment" | 1, 6, 9, 10, 12, 13, 14, 33: one field each → “deliver words to the agent” takes the next way of its list |
| **HARNESS/version.lock** | **rule** only the version that was checked | open: "other harness version" | version_check.sh (sandboxes) | 1, by kind of step, against the pretend model, before a new number is written in here. Claude Code: a coming version runs no hooks unless told to (--bare) |
| **claude-code/Containerfile** | **rule** nothing of ours, never a login in the image | – | step 5: built twice, same version | 27 |
| **claude-code/package.json, package-lock.json** | **rule** the one place where the version is fixed | – | step 5: version.lock = package-lock.json | – |
| **claude-code/version.lock** | **machinery** the number for a person to read | – | the same comparison | – |
| **claude-code/names.toml** | **rule** which names the model and the login need | – | breakout.sh; smoke.sh fails if one is missing | 27: more names in it / the rule stays |
| **HARNESS/test/version_check.sh** | **rule** the image holds exactly the version that is written down | – | it is the check | – |
| **HARNESS/Containerfile** | **rule** fixed layers, nobody is root; harness and adapter apart | – | who_am_i, other_base, other_rooms_key | 27 → our walls alone. 28 → one container for each user |
| **claude-code/src/driver.ts** ClaudeCodeDriver | **gap** deaf while I think and a program runs beside me wakes me, breaks off, moves a step into the background | open, close, wake, give, end, to_background, running | rows "too late", "a word at second 5", "end() while a counter runs" | 2 → driven by keys, with Screen → the box "Claude Code" gets the row "by keys". 6 → to_background: can't → words wait for the step's end, or the small shell |
| **claude-code/src/session.ts** Session | **gap** not there by myself, and I don’t notice I was gone "taken" only when the harness has taken it | wake → taken, got | taken_when_taken | 9 → "next gap" goes from the card → words come by the hook |
| **claude-code/src/message.ts** RoomMessage | **rule** "/" stays text; never marked as said by whoever runs me | wake {text}, give {text} | slash_is_text | – |
| **claude-code/src/states.ts** ThoughtWatcher | **gap** deaf while I think tells when a thought began, and ended how | began, ended, tidying | ended_how; broken_once* | 10 → "unknown" for 5 s, then another sign → "ended" isn't told at once |
| **claude-code/settings/hooks.json** | **gap** deaf from ordering a step to my next thought the hook is asked at every step; I can't switch it off | none: it starts Hook | hook_heard (packages) | 27 → another place or rank → "I can't switch my own ear off" falls, unless the walls hold it |
| **codex/src/driver.ts** CodexDriver | **gap** deaf while I think as Claude Code; steers with the number of the turn | wake, give, end, running | row "too late, the thought is over" | 2 → by keys. 9 → give goes from the card → only the hook counts |
| **codex/src/wire.ts** AppServer | **machinery** the JSON lines of the app-server | none of its own | recorded inputs | – |
| **codex/requirements.toml, grok/requirements.toml** | **gap** deaf from ordering a step to my next thought only our hooks, at every step | none: start Hook | hook_heard | 2 → as "driven by keys" above |
| **codex/config.toml** | **machinery** makes “commands the agent can use” known, how long they may wait | – | row "I say something" | 33 only for Gemini and OpenCode; here nothing |
| **grok/src/driver.ts** GrokDriver | **gap** deaf while I think as Claude Code; "began" also when nobody woke me | wake, give, end, began {none} | row "what the card promises" | 9, 10, 12 → give, end and "a go is over" become can't, or a guess |
| **antigravity/src/driver.ts** AntigravityDriver | **gap** deaf while I think never ends me while a step runs | wake, give, end | row "end() while a counter runs" | 9 → give goes from the card. 10 → perhaps ending_stops_step: no → then “deliver words to the agent” may end a thought here, too |
| **antigravity/hooks.json** | **gap** deaf from ordering a step to my next thought the hook at every step | none: starts Hook | hook_heard | 31 → the file lies elsewhere, or belongs to me → I could switch my ear off; whoever runs it is told |
| **gemini-cli/src/driver.ts** GeminiKeysDriver | **gap** not there by myself, and I don’t notice I was gone wakes by typed keys, "taken" from the hook's echo | wake, end, began, ended | build step 5: taken_by_hook | 32 → the folder is left out at first → Gemini isn't offered |
| **gemini-cli/settings.json** | **gap** deaf from ordering a step to my next thought the hook at every step | none: starts Hook | hook_heard | 32 → as above |
| **opencode/src/driver.ts** | **machinery** starts the server, says gone if it can't | gone {can't start} | cant_start_is_told | – |
| **opencode/plugin/index.ts** ParticipantPlugin | **gap** deaf from ordering a step to my next thought and deaf while I think is hook and driver in one | want, done, go_over, wake, give, end | steer_too_late, words_after_free_step | 14 → card "before a step: can't" → words come by "steer", after the step |
| **any-harness-that-speaks-acp/card.toml** | **rule** nothing is taken for granted; words wait for the end | card | row "what the card promises" | 9 → one more "yes", for one harness only |
| **mock/agent.py** MockAgent | **rule** follows its list, never thinks; so it can't hide a fault | all of “between adapter and harness” | check_harness_plug.py | 6, 10, 12 → behaves as the real one did → its card changes |
| **mock/model.py, mock/forms/** MockModel | **rule** gives a real harness its orders, without a login | none: the maker's own form | same_answers_twice, form_is_read | 33 → that harness wants a login → its form is left out, its check needs a login. And: 33 runs first with aimock (MIT) in place of forms/. Both checks green: forms/ is never written, model.py only translates our script for it. Red: we write that one form ourselves |

* this check stands in the adapter’s project and runs against pretend parts: it guards the rule, not yet this very file.

## Who else solves a part of this

Read on 31 December, nothing tried. We found nobody who joins several people in a room with a running coding agent.

|  | what it does | what we can learn | what it leaves open |
|---|---|---|---|
| AmphionLive | A voice in front of Claude Code, Codex and Pi. New words are put beside the result of the running step; “stop” ends the turn and gives a new order. | Nearest to our “connect to agent harnesses”. Built as an add-on inside Claude Code. What it does when the turn ends before the words arrive. | One person. The words come AFTER the step, not before the next one. |
| Claude Code’s own inbox | One session writes to another. The manual: read between tool calls; a sleeping session is woken. | One more way for “wake” and “give”, made by the maker. | A session that skips the permission questions holds each message until somebody approves it. |
| hcom | Messages between fifteen kinds of coding agents in different terminals. | Which harness takes words in which way. | Agents among themselves; no sound, no rooms with people. |
| OpenClaw, ambient rooms | The agent reads along in a group, quietly. It speaks only by an own command. | The same choice as ours: silence, unless I say something by my own act. | Written groups only. |
| AgentCall | Brings a coding agent into Meet, Zoom and Teams, through a paid service. | What a meeting has to hand over. | The sound goes through their service. |
| Duplex-MPE | A test for talks with several people: answer, stay silent, or stop? | Six measures, ready to look at. A pretend model that always stays silent shows that the test itself works. | Which languages: not found. Its recordings have a licence of their own, not read yet. |
