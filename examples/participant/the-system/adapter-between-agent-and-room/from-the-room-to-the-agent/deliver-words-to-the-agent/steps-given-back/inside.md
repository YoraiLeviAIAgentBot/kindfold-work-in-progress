## inside: what it remembers, in memory only

```
given_back      step -> its tool, the lines it came back with; the last 100
early_done      steps whose "done" overtook their "got"; the last 100
before_a_step   does "back" really hold a step in this harness? yes, or "not known"
```

## inside: as code would do it

**First draft, on paper, for one path:** a written chat, “no, wait, keep March”, while the agent clears photos. Not run, not tried. **Red** = it broke when we played it by hand, and is mended.

```
def got(nos, step):
    # the hook has written these lines out: they count as arrived. step: only
    # after "back". From go_over, done or listen: none
    mail.got(nos)
    no step: return
        # nobody told it for the text of go_over: 43 stayed "offered",
        # and came again after the thought, though I had answered it
    step is there: given_back[step] = tool, nos     # the last 100
        step is in early_done: refused_but_done(step, its how)

def refused_but_done(step, how):
    # given back, and done all the same: tells me so as a fact
    step isn't in given_back: early_done[step] = how; return
        # the last 100; got() looks here: done may overtake it
    tool, nos = take it out of given_back
    how is "refused by the harness": return     # as it should be
    mail.once_more_quietly(nos, "given back, but done")
        # got() had counted them: at the next go 43 was 'read', and
        # perhaps nobody had ever seen "keep March"
    how isn't "finished", and the card doesn't say
        refusal_is_silent: yes:  log.note(...); return
        # there "failed" may be the refusal itself: no fact, the card
        # stays. Claude Code: yes, so "failed" means that it had begun
    mail.add(kind "about me",
        room_no = "refused_but_done:" + harness version + ":" + step,
        words = "Write, 14:02:07: given back to you because of 43,
                 and done all the same")
        # failed: "... and it failed; a part may have run"
        # can't tell: "... perhaps done all the same"
    log.note(refused_but_done, tool, step, nos, harness version)
    before_a_step = "not known"       # want() goes on giving back:
        # it costs nothing, and protects where it works

def forget_steps():
    # the harness is gone: nothing of its steps counts any more. harness_gone() asks this
    given_back, early_done are emptied, step numbers begin anew
    # After a new start: such a line for THIS harness version lies in the
    # mailbox -> the card begins with "not known"
```

**Given back, and done all the same:** I’m told it as a fact, never “stop” or “undo”: that is my judgment. Whoever runs me reads on the status page: “Before a step: not known since 14:02. Claude Code 2.1.358 did ‘Write’ although it was given back.” A harness that tells no “done” can’t show us this; its card says so.
