# connect to speech products: inside

## base.py: what they all inherit

```
    A part (“notice who is speaking”, “speech to text”, “speak the answer aloud”, “remove the agents own echo”, one interruption detector) is one program with ONE plug in it, a class.

    ask(plug, call, limit):
        way "quick": call it directly                    # one pretend clock; a thread would change the talk
        else: into the queue of the plug's own thread, one call after the other
        the part's own loop goes on: sign of life each second, stop and over are heard
            #! write() may take 5 s, and ran in the loop: no sign of life, killed after 3 s, no words ever
        make() gives its sound piece by piece; between two pieces the thread looks: has a drop come? Then it ends
            #! drop waited behind make: the next sentence began only when the old one was made to its end
            a product that makes the whole text in one go: its card says "can't be stopped". It gets one stretch at a
            time, up to the next mark of punctuation or 12 words (a guess), so the drop comes in between
            still at it after 1 s: the program is started anew, on our own order: that doesn't count for plugins.give_up
                #! three interruptions in ten minutes were "died three times": given up, and I was mute for good
        limit over → the part says so itself: words missing · raw piece · can't tell
            a late answer: the writer's still counts, every other is dropped
        no answer long after: alive(…, stuck: yes)
            counted from when the plug TOOK the call, not from when it was put in the queue
                #! four voices, 4 s each: the fourth waited 16 s, and a healthy writer was ended
            finder, echo canceller, listener, voice maker: limit + 1 s · writer: 3 × write.limit, because late words still count
            → “connect and swap parts” has this program started anew; if that fails too: the plug before it
    A model that runs BESIDE us as a service, for several rooms or several agents: service.py, class ServiceGate, a small program of ours; its messages: contracts, section 16
        in front of it; one for each service, opens /run/services/NAME.sock; the plug calls it, never the product itself
        it tells its callers apart by their connection: the user number is 1003 for every agent
        it passes on the asks of the contract it stands for, write and drop, make and drop. For a voice one turn = one stretch (12 words
            at most), its sound comes back piece by piece; drop never waits in the queue
            #! bob's long sentence held ada's voice, and ada's "stop" waited behind it
        take(call) → at once "waiting", then "begun", then the words. The gate HAS the call: nobody asks again
        one waiting call for each line, no more; new sound of a line that is written along is added to it. The programs
            in turn; within one program a finished line before one still open
            #! "too much to do" and ask again: whoever asked more often came first, and ada could wait for ever
        for a call that lies with a gate the part itself never says "stuck", and is never started anew for it, also not after a drop:
            only the gate judges. write.limit goes on counting from the end of the line: then I'm told "words missing", and late words still fill it
            #! bob's room talked for a minute, ada's line waited in the same model, "stuck": her healthy writer was ended three
            #! times, given up, and she was deaf because of somebody else's room
        the writer program keeps the sound of a line until its last answer is there: the room keeps only 53 s; the gate dies: sent again
        one call runs too long since "begun" (a line: 3 × write.limit; a stretch of a voice: 3 s, a guess): the gate says "hangs" to
            ALL, gives it nothing more until that call comes back or its connection breaks; then it tries ONE call
        hangs, or the gate silent for 3 s = gone: that way doesn't work, I'm told once; the own rule of “connect and swap parts”: the way before
            it, then the start one. The same product, or none: it waits, and goes on by itself when the service is back. Back to the
            other way only by somebody's choice. The service is started anew by whoever runs it, or by its own unit
        the service isn't there yet: no "can't start". The part starts, says "no ear yet", asks again each second, and
            says ready only when the gate says "here": in a swap the old one stays till then. The gate opens its
            socket first and says "starting" while the model loads
            #! computer on: ada asked before the model was loaded, "can't start", and she stayed deaf for good
        it keeps sound only in memory, of open lines, until the last done, drop or a break; it logs no sound and no words

    gate_client.py, class GateClient(name, stands_for)       # one for each program
      connect()        hello, then the second connection with its pass; not there: again each second
                       until "here": alive carries starting: "service NAME", and the part says no "ready"
      write(no, sound, over, …)   take; the answer comes later, by itself. So base.py puts nothing for the gate into the plug's queue
                       keeps ALL sound of the line until done with over: yes
      make(no, words from word k on, …)   take; the pieces go to the voice as they come
      drop(no)         at once, and forgets the line; the same no may begin anew
      a no from take:  "starting", "hangs": kept, sent when the state is "here"
      the connection breaks:  hello, then each line without its last done, from its FIRST piece; make: from the next word on
      "service failed":  handed up as it is, never sent again
      silent for 3 s, or gone:  tells base.py once "that way doesn't work"; goes on asking each second

    base.py, class BehindGate                                # what the gate calls; one call at a time
      open()           connects to the product, or loads it; until it returns the gate says "starting"
      write(own_no, sound, over, languages, before, names) -> the fields of the writer's answer
      make(own_no, words, voice, speed) -> pieces, in the product's own rate; then end
      drop(own_no)     forgets the line
      break_off()      ends the call that runs, at the latest by cutting the connection to the product
      own_no is the gate's number, never the caller's
    card.toml of the product:  behind_gate = "behind_gate:WhisperBehindGate"
    started:  participant service start NAME  -> service.py with this card; the model itself is the maker's program beside it

    A product that never lets the other threads run (it holds Python's lock): the sign of life stops, 3 s, the same way.
        Which products do that: experiment 19. Such a one runs behind the gate, in a program of its own

    tests stuck: a pretend plug that never returns → the part still answers, "stuck" at the time above
          four_at_once: four lines of 4 s each → all have their words, no new start
          drop_then_make: a long sentence, dropped at second 1 → the next one's first sound within 1 s
          shared_writer: two agents, one service, bob talks for 60 s → ada's lines late, none missing, no program started anew
          gate_in_turn: bob asks ten times a second, ada once → ada is second in line at the latest
          gate_dies: killed while ada's line waits → the line ends with its words
          service_hangs: it stops in bob's line → ada told once, no program started anew, bob's neither
          service_late: ada first, the model 40 s later → she hears by itself, told once
          same_line_two_agents: both have a line 43, written along, at once → each only its own words
          line_in_parts: 43 in three parts, bob's line in between; over comes while a part waits, and just as one begins → all words, in order
          begun_at_the_same_moment: new sound comes in the same instant as "begun" → all words
          drop_and_again: 43 is dropped while it is being written, all its pieces come again at once → the words once, none from the old call
          line_kills_model: → the model goes twice at most; this line "words missing", ada's and bob's others have their words; then the writer program is started anew → it doesn't ask for this line
          hangs_with_empty_queue: the only call hangs, then comes back → she hears again by herself
          model_restarts_mid_line: → one line, whole
          make_fails_with_next_waiting: → the words in order, none twice, none missing
          later_stretch_fails: stretch 1 still sounds, stretch 2 fails without any sound → stretch 1 to its end, then back, "up to" its last word
          stretch_kills_model: → back once, the next sentence is heard
          stretch_waits_long: a prepared sentence that hasn't begun waits 10 s at the gate → no "back"; the 3 s count only while it sounds
          swap_to_loading_service: the small writer runs, the new one's service needs 40 s → the small one stays, no word missing, told once
          same_key_two_agents: bob's list names the key of an account that ada uses → the start says so, before anything opens
          voice_waits_at_gate: bob's stretch takes 2.5 s in the middle of my sentence → silence, then on; no program started anew
          ten_interruptions: in ten minutes, a product that can't be stopped → the voice still runs
```
