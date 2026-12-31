## inside: what it remembers, in memory only

```
broken_by     the line that broke off my last thought, until I was told
not_before    after an error: no waking before this time
down          why I can't think at all: login, payment, gone. Empty: I can
is_tidying    the harness is making my memory shorter
listening     my own listen() waits
```

## inside: as code would do it

```
def wake_soon():
    # wakes me, if I’m free and something is waiting: the only place that does
    if a thought runs, or I listen: return    # next step, or listen()
    if my memory is being tidied: return      # "over" calls this again
    if I'm down: return      # the answer to open() calls this again
        # it rang without a pause while I was down
    if steady() < not_before:
        ring_me("wake", not_before - steady()); return
        # after an error it woke me every second. Now 5, 10, 20 s …
    L = ready()
    if L is "not yet": ring_me("wake", 1 s); return
    if not L: return                          # quiet notes never wake
    first = broken_by and "You were broken off by line 43. You were at:
        …; still running: …"
        # two calls came for one broken thought, the plain one first
    if plug.wake(first + mail.hand(none, 'wake')) is taken:
        got(…); broken_by = none
    refused ("not free"): mail.not_taken(…); ring_me("wake", 1 s)
    no answer at all: they may have arrived; after 30 s once more,
        "perhaps already seen"

def ready():
    # which lines are ready for me now, or "not yet"? wake_soon() and listen() both ask this
    L = [l for l in mail.unread() if l.wakes()]
    if L and the oldest waits under door.wait_at_most (5 s), and a line
        is open, or quiet(room) says no for one of these: return "not yet"
    return L

def quiet(room):
    # has everybody there finished?
    aloud:    no open line, and 1 s since the last sound
    written:  1 s since the last post, and nobody "is writing"; or the
              oldest unread one waits for 5 s. How long the sign counts
              comes with the room: Telegram 6 s, Discord 10 s; a post
              by the same person ends it
        # "wait" · "no" · "keep March", 2 s apart: two thoughts broken
    no room (a command of mine has ended): yes

def began(thought, woken_by):
    # a thought has begun: its lines get its number. The plug repeats what woke it
    numbers:    these lines get this thought, and are 'handed' now
        # they had no thought: 43 woke me again every 30 s
    none:       it began by itself, and gets no line; what counted as
                arrived because of its first step is unread again
    can't tell: it gets what was last given to wake it; when it is
        finished: mail.once_more_quietly(these). Broken off, or an error:
        nothing extra, mail.ended() makes them unread, and they wake me
            # quiet after a net error: Dana waited, nobody ever had it
    then, always: line_ready(l) for each line still unread, by its age
        # 43 came a second before a thought began by itself: no ring had
        # been ordered, and 43 waited for 5 min

def ended(thought, how):
    # a thought has ended: what I hadn’t read waits again, and I may be woken
    first listen ends: it answers "over" and takes no line with it
        # it still waited, and 44 went into an answer nobody read
    go_is_over()
    I had ended it, and it was not over by itself: broken_by = l.no
    error login or payment: down = why; sign "away"; the page says what
        helps; waiting sentences come back. Up again: open() is asked
        every 5 min, and at once at runner.harness_back, which Starter
        sends after `participant login`, too; its answer: down = none, wake_soon()
        # nobody ever asked open() again: signed in, and still deaf
    any other error: not_before = now + 5 s, then doubled, 5 min at most
    new words: in 5 s at the latest;  finished: not_before = 0
    mail.ended(thought, how)           # last, because it wakes me
        # in the other order I was woken without "you were broken off",
        # and after an error at once

def tidying(is):
    # the harness makes my memory shorter; minutes. Nothing may disturb it
    begins: sign "away". No waking, no give, no end; lines lie unread
        # "wait" ended the thought, and with it the tidying; my memory
        # was as full as before, it began anew, the next line broke it
        # again (that ending breaks it off: read for Grok only)
    over:   lines handed, but not yet 'read', when it began:
        mail.once_more_quietly(them), for I can't know what the summary
        kept. The unread ones may tap
        again (out of `tapped`), then line_ready() for each, by its age
    never told "over": the next want, done, go_over, began or ended says
        it, too; else after 5 min (a guess)

def harness_gone():
    # my program has died: ends the thought. It says "gone", or the DRIVER's connection closes
    # the hook's closes after every step, and means nothing
    down = "gone"              # first; open()'s answer takes it away
        # else the lines went to a program that wasn't there
    ended(the running thought, 'broken off');  forget_steps()
    broken_by stays empty: nobody broke me off. When it is back, the
    first words say: "you crashed"
        # nobody ended the thought: "a thought runs" stayed true, and
        # nothing ever woke me again

def listen(at_most):
    # I wait for the next words by my own act. Not in the one line of work: it may wait
    listening = yes
    until at_most, or limit_of_a_step less 5 s:
        L = ready();  L is a list, not empty:
            another step of this go still runs, a line in L ends
                thoughts, and the harness can: move that step into the
                background    # else its answer holds up this one, too
            return mail.hand(thought, 'listen')     # arrived: got()
        wait for a line, the end of a line, or 1 s
    return "nothing new since 21:47:03"
    in every case, also when the connection breaks: listening = no
```
