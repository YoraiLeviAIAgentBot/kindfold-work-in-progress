## inside: what it remembers, in memory only

```
in_a_go         yes from the first step of a go until all of it is over
go              the number of the go; only rises
running         which steps run, and which were moved into the background
```

## inside: as code would do it

**First draft, on paper, for one path:** a written chat, “no, wait, keep March”, while the agent clears photos. Not run, not tried. **Red** = it broke when we played it by hand, and is mended.

```
def want(step):
    # may this step run, or does it come back with the words I don’t know yet? step: its name, its number
    no thought known yet: this one is "running, number to follow";
        began gives its number, to it and to its lines. What was on
        its way by 'wake' has arrived: only a thought orders steps
        # step and "began" travel on two connections; the step came
        # first, its lines belonged to nobody, and woke me again
    this_go()
    if step is one of my own (say, listen, choose …): return RUN
        # else I couldn't answer while a line is unread
    L = mail.unread() + mail.offered()
      + [l for l in mail.open_lines() if not l.back_open]
    L = [l for l in L if l.gives_step_back()]
    L = without rooms where I said "don't tell me before a step"
    if not L: return RUN
    return BACK("Not run yet. Said since you ordered it:",
                mail.hand(step.thought, 'hook'))    # once for each news

def this_go():
    # which go am I in? One go = all I order from one thought. want() and say() ask this
    if not in_a_go:   # the first step of this go
        in_a_go = yes;  go += 1
        mail.read(lines of this thought with handed_go < go)
            # and what was named before it → 'known'
        # everything in this go was thought before that moment
    return go         # after a new start: the largest on the disk + 1

def go_over(thought):
    # all steps of this go have ended: hands out new words, if the harness takes them here. Only the plug asks this; empty: the running one
    go_is_over()
    what plug.give() put in for this gap: handed_go = go, got(…)
        # here only: a thought that ended may never have read it
    if the card says words_at_go_over: return mail.hand(thought, 'gap')
        # Claude Code, Antigravity: they stand beside all results at once

def go_is_over():
    # closes the go and hands out nothing
    in_a_go = no
        # it did, also when my thought had ended or I had crashed:
        # 43 was given to nobody, and I was deaf for 30 s
    every step of this go counts as over, whatever was told; not one
        that was moved into the background
        # a refused or failed step never said "done": "a step runs"
        # stayed true, and urgent words waited for its end for ever
    no sign from this harness (Grok): no step runs, and 1 s since the
        last answer: a guess, to be tested
    # only from go_over(), ended() and harness_gone(). Not when
    # one began: its first step may have asked before "began" came
    # "no step runs" was enough: a command, then say(). The command
    # was back, say() hadn't asked yet, and went out blind after all
    # a harness that never tells: my sentence may come back once too
    # often, never go out blind

def step_done(step, how):
    # one step has ended: new words go with its result. Also when it FAILED: a hook of its own
    refused_but_done(step, how)   # first: its lines are in this result
    it was moved into the background: moved_step_ended(step, how); return
    nobody had asked want for it, and it isn't a moved one: this_go()
        # a harness without a hook before a step: the command's result
        # brought 43, say() came after it in the same go, opened a new
        # one, and went out blind
    if not words_at_go_over: result += mail.hand(thought, 'result')
    an urgent line is still unread: ring_me("gap", it, 3 s)
        # it had tapped during the step; then I thought for minutes,
        # ordered nothing more, and nobody tapped again

def moved_step_ended(step, how):
    # a step in the background has ended: makes it news for me
    the card says tells_background_end: yes → return
        # the harness wakes me with it itself; else I'd hear it twice
    mail.add(kind "step ended", no room,
        room_no = "step:" + number of this connection + ":" + step,
        words = "copy, in the background since 00:00:41: finished")
        # it stood in the table of news, and no code ever made it
```

**Aid:** I can’t hear between ordering a step and my next thought, so the words come before the step, once. **Judgment, never in here:** what I order together, whether I order it again, go on, stop or delete.
