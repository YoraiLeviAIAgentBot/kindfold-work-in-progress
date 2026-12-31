## inside: as code would do it

```
started anew (I and my finder are ONE program, so I know nothing):
    mailbox.where_was_i(hearing); room.again(from the beginning of the
    open line, else from now - 13 s); 43 goes on, no 44; what lies
    before the "to" of an ended line is skipped
every 20 ms by the clock, not when a piece comes:
    # whoever says one sentence and mutes at once sends nothing more;
    # the line never ended, and I'd never have had the words
  for v in voices:                          # own state for each
    p = finder(v), with every piece of 20 ms
        # a product that wants 32 ms collects them itself
        no piece, but the room said "up to n, that is all": p = 0
        no such word for 0.3 s: I don't know, never quiet (this voice;
            nothing at all from the room: 2 s "I don't know", 10 s gone)
    p >= 0.5: voice;  p < 0.35: none;  between: as before
    a sound begins (0.2 s of voice): began(v), see the next box
    a sound is over (none for 0.2 s): x.over = yes; look(x)
    none for the usual pause (0.8 s):
        mailbox.quiet(v.line, to); writing.over(v.line)
    v disappears: p = 0 until its line is closed, mark "perhaps cut
        off"; "cut off" only when the room says left or gone
        # Telegram takes a silent voice off the list after 1 s: line
        # 43 stayed open for ever, and my sentences waited for it
  one mixed sound: cut a long speech after 5 s, at 10 s at the latest
        # "no, wait, keep March", and Dana talked on at once: no gap,
        # and the words weren't written for 25 s
  the room says "held": open lines end, "cut off by hold"; finder off;
        I don't know. "back": finder on, last_sound = now
  once a second: tell my state, sound or no sound
the mailbox gives no answer: keep the lines, in order, and hand them
    over when it is back; older than room.keeps: one line "couldn't
    hear, from … to …"      # else what you said meanwhile was gone
v.who not known yet: "unclear"; the name comes later

sound fetched later (skipped, or I was dead):
    says neither perhaps nor break_in: its moment is over
    somebody speaks at the edge: v.from goes back into it, one line
        # one sentence had become two lines, the end before the start
    a speech that ended in it: a line of its own, "came late"
```

## inside: is somebody breaking in?

```
def began(v):
    x = {v, from, over: no, answer: none}      # one for each SOUND
        # kept on the voice: "mhm", half a second, "mhm, but wait",
        # and I talked on over the "wait"
    # first my voice, see below; then the line. Nobody waits for its number
    # the key is made once and stays, also under a newer run
    no open line for v: send mailbox.open(room, "run:voice:from",
                                          from - 0.3 s, v.who)
        until the number comes, this key stands for the line; only fill()
        waits for it
        # the adapter hung, and my voice talked on over "wait"
    # I sound: known from the voice, i_sound, over voice-R.sock. d counts
    # from its "began", never from "on again"; "one of MY sounds ended"
    # = every "paused" and "ended"
    # going on after an "mhm" looked like a beginning: a word right
    # after it was "together", and the dice fell in mid-sentence
    if I sound in this room, or in one joined to it, and x began
            after me:             # break_in goes to THAT voice
        # "wait!" on the phone, and I talked on in the group call
        d = x's time - when my sentence began to leave
            # numbers of two rooms were compared; each counts alone
        # "no echo" counts as measured; the way there and back is then
        # 0.5 s, on the phone 1 s (guesses)
        my echo's delay not measured, or fits no more, and d <= 5 s:
            x.measuring = d; voice.perhaps(x, at_most = d + 0.7 s)
            ring_me(x, d + 0.6 s)
            # after d + 0.3 s the ring was always first: 0.08 s still
            # under way, 0.2 s to call it over, 0.15 s for the finder
            # my first sentence in every room stopped at its own echo
        else d < the measured way there and back + 0.25 s:
            x.together = yes
            voice.perhaps(x, at_most = 0.8 s); ring_me(x, 0.7 s)
            # two agents began together, each took the other's half
            # word for "goes along", and both talked on
            # asked before "measured?": my own echo after 0.4 s was a
            # "together", and I began the same sentence for ever
        else:
            voice.perhaps(x, at_most = 0.8 s); ask the listeners(x)
            ring_me(x, 0.7 s)

a listener answers: x.answer = …; look(x)
x rings:            x.rang = yes; look(x)

def look(x):                         # the only place that decides
    if x.done: return
    if x.together:
        x.over or x.rang:            voice.break_in(x, "together"); x.done
    elif x.measuring:
        x.over, it ended d seconds after one of MY sounds ended (± 0.2 s,
        a guess; I know what I sent), and echo.fits(v, from, to, d) = yes:
            # "Okay. March stays.": the echo of "Okay" was over long
            # before I fell silent, and stopped every first sentence
            echo.delay(v, d); mark(v.line, "perhaps me")
            voice.nothing(x); x.done
        elif x.over or x.rang:       x.done; voice.break_in(x,
            "together" if d < 0.5 s, phone 1 s)      # guesses
    elif x.answer == "wants something" or x.rang:
                                     voice.break_in(x); x.done
    elif x.answer == "goes along" and x.over:
                                     voice.nothing(x); x.done
    # else wait. Late, dead, can't tell: the ring decides, I stop
```

“Perhaps my own voice” is only a mark on the line. The sound still counts: else I’d be deaf to whoever speaks while a rest of my echo is left. The price: with a bad echo I stop at myself. After the second time in a row I’m told “I hear my own voice here”; what I do then is mine.

## its values: set, calculated, measured

| SET | starts with | may be | counts from | who may |
|---|---|---|---|---|
| **hear.on, for each room** | on | on, later (kept, told when I’m back), off; off counts until the room is over; with keep: until I change it, and then it is the first thing I’m told at every start | at once | me |
| **hear.voice_opens** | 0.2 s | 0.1 to 0.5 s | next line | me |
| **hear.over.least, .most** | 0.5 s, 2 s | 0.3 to 5 s | next line | me |
| **hear.cut_long_speech** | 15 s; a room with one mixed sound: 5 s | 3 to 50 s | next line | me |

| CALCULATED, nobody sets it | from | why | today |
|---|---|---|---|
| **hear.cut_at_the_latest** | = hear.cut_long_speech + the same again, 10 s at most | time to find a small pause | **25 s; one mixed sound: 10 s** |
| **hear.short_sound.wait** | = list.answer_within + 0.1 s | the way from one program to the other | **0.7 s** |
| **hear.open_within** | = hear.voice_opens + “remove the agent’s own echo” 0.05 + finder 0.1 + 0.05 s | one after the other, each needs its time | **0.4 s** |
| **how much old sound I need** | = check.silent + plugins.start_within | noticing that I was dead, and starting again | **13 s** |

| MEASURED while we talk | until then | known from |
|---|---|---|
| **the usual pause of a voice** | 0.8 s | 10 speeches of this voice |

| BROUGHT ALONG by the product | starts with | who may |
|---|---|---|
| **how sure it must be to say “voice”** | comes with the product | whoever runs me |
| how long its pieces are | comes with the product | whoever runs me |

## its shelves: ways that can be swapped

### Which voice is this?

**hear.voices**

`voice(sound) → voice 2, how sure, or can’t tell`

**implementations** : found so far, none chosen

|  |  |
|---|---|
| **Nemotron** | which voice, when |
| **+** | a new plugin |

### Is a short sound a break-in?

**hear.short_sound**

`is_break_in(sound so far, how surely my echo) → yes, no, wait, can’t tell`

**algorithms** , pattern Strategy; the first in the list is the start way

**answers within 0.7 s** , else: yes

|  |  |  |
|---|---|---|
| **a listener judges** | the listener hears along from the first piece and speaks up as soon as it is sure. Goes along: no. Wants something, over 0.7 s, or can’t tell: yes | 0.7 s; needs: that listener |
| **only when it lasts** | over 0.8 s: yes. Else no | 0.8 s |
| **always** | any voice of 0.2 s: yes | 0.2 s |
| **never** | no |  |
| **+** | a new plugin |  |

### Is the speech over?

**hear.over**

`is_over(quiet since, their usual pause, last words) → yes, not yet`

**algorithms** , pattern Strategy; the first in the list is the start way

**answers within 0.1 s** , else: fixed, 0.8 s

|  |  |  |
|---|---|---|
| **their own pause** | fewer than 10 speeches: 0.8 s. Then twice their usual pause; voices can’t be told apart: twice the room’s | 0.5 to 2 s |
| **fixed** | quiet for 0.8 s: yes | 0.8 s |
| **from the words** | “and then …”: wait up to 2 s. Else after 0.4 s | needs: words while they speak |
| **+** | a new plugin |  |

### Who is it?

**hear.who**

`who(sound, what the room says) → name, voice 2, unclear`

**algorithms** , pattern Strategy; the first in the list is the start way

**answers within 0.5 s** , else: unclear

|  |  |
|---|---|
| **the room, then the voice** | a name from the room is the owner of a microphone, not a person: “Sam’s microphone”. Then compare the voice with those heard at this microphone: one so far and close: that person; far: “Sam’s microphone, another voice”; between: unclear |
| **nobody guesses** | always unclear |
| **+** | a new plugin |
