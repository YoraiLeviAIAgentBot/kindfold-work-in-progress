# status page

One page for the computer, a row for each agent. It says what doesn’t work, what that means for the talk, and what a person can do. Never what was said. `participant status` prints the same rows. On paper, nothing built.

**said** = in another folder · **proposed**

## where it gets its rows

It asks two, each second, because each knows what the other can’t:

| who is asked | through | it alone knows | mark |
|---|---|---|---|
| “restart parts that died”, inside | runner.sock, `status` | parts, rooms, harness | said |
| Starter, outside | ada.sock, `status`, see “commands a person types” | why nothing runs at all: the store is locked, an answer is missing, an exchange is under way, given up after three starts | proposed |

**Nobody answers at ada.sock:** then the page looks at two things itself: last_end in package.lock, and what the computer says about the service of ada. Only if these say “should run” is it “can’t be asked”. Proposed.

A page that asked only the first one would show “can’t be asked” exactly when somebody needs to know why. No answer within 1 s: “can’t be asked, since …”; the old row is never shown as if it were new.

## what stands there

First one line for each agent, in this order; the first that is true counts. **All sentences are proposed.**

| the line | it is true when | what the person can do |
|---|---|---|
| **ada has never been started** | package.lock is there, the service was never switched on | `participant start ada` |
| **ada is off, since 18:20** | nobody answers, and last_end = stop | `participant start ada` |
| **ada is still talking, but nobody watches over it** | Starter is gone, the inside still answers | nothing: the computer starts Starter again. Longer than a minute: `participant service state` |
| **ada waits: the password store is locked** | Starter gets no key | sign in on the computer |
| **ada doesn’t start: which languages?** | an answer of the start list is missing, or a line is wrong; it names it | mend the start list, start again |
| **ada is being exchanged, 4 to 5, step “copied”** | package.lock has an exchange under way | wait |
| **ada was given up at 03:12** | three starts in 5 minutes | read the last reasons below, then `start` |
| **ada is awake but can’t think: signed out** | harness: can’t start, or gone, with its why | `participant login ada`, or pay, or wait: the why says which |
| **ada can’t hear in “family call”** | hears = no, or no speech to text there | the part named below |
| **ada can’t speak in “family call”** | speaks = no | the part named below |
| **ada is well: thinks, since 21:47** | none of these | – |

Below it, only what isn’t well, each with “since”: parts that are slow, dead or given up · rooms it wants to be in and isn’t · other version than the tested one · two agents too big together · a room not left at the stop.

At the end, for the computer: programs beside it · disk below 2 GB · logins and keys that run out within 14 days · the last copy and how old the last one elsewhere is · which version each agent runs.

## what a person can do there

Swap a part, `instead` (said). All else is typed. The page never stops, removes or signs in anything: a click is too easy for that (proposed).

## who may open it

It listens only on this computer, 127.0.0.1, port 8137. **That alone isn’t enough:** every other user of the computer reaches it, and so does every web page open in a browser here. It shows names of rooms, and it can swap a part. Proposed:

- **A secret, good once.** `participant status --open` writes a small file, 0600, in /run/user/NUMBER/participant/, and opens that. The file sends the browser on to the page with the secret; the page takes it, sets a cookie and removes it from the address. Without cookie or secret: nothing, not even the names of the agents.
- Why not simply open the address: it would be an argument of the browser, and other users of the computer can usually read the arguments of a running program. From general knowledge, not looked up.
- Needs to be tested: a browser that is itself in a sandbox may not open that file. Then `participant status --address` prints the address, to be copied; its secret is good once, and for 5 minutes.
- The cookie ends with the page's program. Honest limit: a browser sends a cookie of 127.0.0.1 to every port there, so also to a program of another user, if the person opens it.
- It answers only if it is called by its own name, 127.0.0.1:8137, and takes a swap only from its own page.
- Far away from the computer: through the way the person signs in there anyway, `ssh -L 8137:127.0.0.1:8137`, with the same number on both sides because of the line above, and `status --address` typed there. Never by opening the port.

## Tests: what we do -> what has to come out

```
  page_names_what_is_gone    each part taken away once -> named within 5 s
  page_never_stale   runner.sock gone -> "can't be asked" within 2 s
  page_says_why_off  the store locked; an answer missing; given up; an exchange -> each time its own line, never only "can't be asked"
  page_off_says_why  ada stopped by a person; ada never started; Starter ended by force -> three different lines
  secret_only_once   the address with its secret opened a second time -> nothing shown
  secret_not_in_list `--open`, and meanwhile another user lists all running programs -> the secret isn't in it
  page_without_secret    opened without the secret, or by another name for this computer -> nothing shown
  page_swap_from_outside a swap sent from another web page -> refused
  page_no_words      a word nobody else uses is said -> it is nowhere on the page
```
