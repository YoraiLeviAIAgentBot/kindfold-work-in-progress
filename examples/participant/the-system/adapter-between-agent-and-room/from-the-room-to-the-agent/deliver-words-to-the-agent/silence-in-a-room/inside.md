## inside: what it remembers, in memory only

```
for each room aloud:  usual_answer   how long an answer takes here; 20 s until 10 answers
                      times          how often I was woken into this silence
```

## inside: as code would do it

```
def last_line_ended(room):
    # a room aloud has fallen quiet: orders the ring for its silence
    # asked when its last open line gets its end (words, "missing", or
    # only a sound); its last line with words is mine: nothing
    # one event, once; not "it is quiet", each second anew
    # at the moment of quiet the words are still being written: the
    # last line with words was mine, and nobody rang. A cough called
    # the ring off for good
    ring_me("silence:" + room, the shelf "Does silence wake me?")

def spoken_again(room):
    # a new line there, or a sentence of mine that WENT OUT: calls the ring off
    never_mind("silence:" + room);  times[room] = 0
    the line before it was somebody else's: the time between the two
        goes into usual_answer[room], the middle one of the last 10
        # the shelf asked for "the usual time", and nobody measured it

def rang("silence:" + room):
    # the silence has lasted long: makes it news, once for each last line
    somebody speaks there, the room is gone, or I'm on hold: return
        # "back" after a hold orders the ring anew, if the last line
        # with words isn't mine
        # on every hold I was woken: "quiet or broken, I can't tell".
        # The room had said why
    I think, or a sentence of mine waits or sounds there: ring again
        in 5 s    # I had just answered, and was woken for silence
    hearing says "don't know": the call stands and pieces came before →
        add it, and say so: "nothing heard since 21:47:10; quiet or
        broken, I can't tell"
        # a phone that sends nothing in a silence never woke me
    times[room] += 1        # the shelf waits longer each time
    mail.add(kind "silence", room, room_no = "silence:" + last line's no,
        words = "quiet since 21:47:03; last: Dana, 43; you last spoke
                 21:31")
    # the same number counts once: one waking for each last line
    # this stood in four places as a promise, and in no line of code:
    # everybody waits for everybody, and I'd have stayed silent
```
