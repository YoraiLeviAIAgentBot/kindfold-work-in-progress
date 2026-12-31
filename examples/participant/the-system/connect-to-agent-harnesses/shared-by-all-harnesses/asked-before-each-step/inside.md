## inside: as code would do it

**First draft, on paper, for one path:** a written chat, “no, wait, keep March”, while the agent clears photos. Not run, not tried. **Red** = it broke when we played it by hand, and is mended.

```
def hook():
    # started by the harness for each step: asks the adapter, and says nothing or gives the step back
    step = read what the harness gives me
           # half of it, or nothing: say nothing, end with 0
    if it comes from a helper of mine:
        one of my own commands → refuse: "these belong to the agent
            that started you; give it your words as your result"
            # a helper called listen() and had line 43, I didn't
        else: say nothing, end with 0
        # a helper's step was refused with line 43, the line counted
        # as handed over, and I never saw it
    try:    a = ask adapter want(step), wait 0.9 s at most
    except:   # gone or only slow: from here it looks the same
            if I was told so already (a small file): a = RUN
            else: a = BACK("I can't hear: the adapter doesn't answer")
    # it refused every step for minutes. Whether I go on working
    # deaf is my judgment; I only have to know it, once
    if a is RUN:  say nothing, end with 0
    if a is BACK: refuse the step, the lines are the reason;
                  tell the adapter got(lines, step)
```

**Two kinds of trouble, two answers.** The *adapter* doesn’t answer, gone or only slow: the first step comes back once with “I can’t hear”, then the steps run. The *hook itself* dies or gets half an input: the step runs, because nobody is there who could say anything.

**What this shows:** the hook must never crash or be too slow. Its own clock ends it after 0.9 s. The adapter is back: the small file goes, and I’m told since when I couldn’t hear. **Between the look and the step** there stays a gap of about a tenth of a second: words that come just then are too late, on every way.
