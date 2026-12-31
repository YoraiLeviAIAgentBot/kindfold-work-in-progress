# speech to text

sound becomes words

industry name: speech recognition

what makes it change: a product, and the language


## states of a line being written

![drawing](drawing-1.svg)

## what it does

|  |  |  |
|---|---|---|
| 1 | **a line opens** | listen along, with its number |
| 2 | **the speech is over** | fill(43, words, who, doubt) |
| 3 | **no words in it** | note_sound(43) |
| 4 | **two voices in one line** | two_voices(43, from piece …) to “notice who is speaking”, which cuts and opens 44 |
| 5 | **“notice who is speaking” cuts a long speech** | fill(43), and 44 goes on at once; half a second of sound is in both |

## what plugs in here

**“Connect to speech products”**: one plug for each product, its contract, and what we want to find out.

## others can ask

|  |  |  |
|---|---|---|
| **listen(43, clean sound)** | notice who is speaking | from the first sound |
| **over(43)** | notice who is speaking | now the words |
| **words so far(43) → words, or none** | notice who is speaking | only if the writer writes along |

## its contract, written out

**Contract “speech to text”: ours, built once.** Only “notice who is speaking” cuts lines; this part only says that it heard two voices.

- **It promises** every line that “notice who is speaking” opens ends in exactly one of three: words, “only a sound”, or “words missing”. No invented words without a mark of doubt
- **It needs** clean sound with numbers on the pieces; “notice who is speaking” (open, cut, quiet); a writer. Better with: names, the last lines
- **It is asked** **words_so_far** (line) → words, or none. All else it does by itself when “notice who is speaking” opens a line
- **It tells by itself** to “keep every message until read”: **fill** (line, words, who, how sure), or **note_sound** (line), only a sound to “notice who is speaking”: **two_voices** (line, from piece …). Only “notice who is speaking” cuts
- **How sure** sure, “heard badly”, can’t tell. The plug translates the product’s own number into these; the number itself goes into the log
- **How late** write.limit after quiet: “words missing”. Later words still fill the line, as “late words”
- **A line that was cut** half a second is in both; this part takes the double words out of the second one
- **The same twice** a second fill only as “correction to 43”, never silently
- **If it dies** “notice who is speaking” goes on, my voice still stops. A new writer asks “keep every message until read”: where was I? Then the room’s door for the sound of each line without words
- **What it may not do** open, cut or end a line, guess a name, change words after they were handed over, keep sound longer than until a line’s last answer

**The check**

| we do | we look |
|---|---|
| a cough, 10 s of silence, music | “only a sound”, no word |
| a speech cut at 30 s in the middle of a word | no word missing, none twice |
| the writer is killed in the middle of a line | this line ends, with its words |
| the writer answers after 9 s | “words missing”, then late words: one line, not two |
| two lines at once, the second is ready first | the order in which they were said |

## if it fails

Lines become “words missing”. My voice still stops when you break in, that needs no words. It never invents: too unsure = “heard badly”, with the best guess beside it.

## which failures can be solved

|  |  |  |
|---|---|---|
| impossible | **Two people at the very same moment, or softly under my echo** | “heard badly”. I ask |

## where it lives

**participant-adapter-between-agent-and-room** /src/participant_adapter/ 
**writing_down.py** 
classes: WritingDown

## tests, written before the code

tests/unit/test_writing_down.py

| test | we do | it has to be |
|---|---|---|
| words_are_whole | 43 in three parts, for every writer plug (check_writer.py) | each answer holds the words of the ones before |
| digits_over_the_cut | “five five \| five five two”, a writer with and without times | the mark is there; with times no digit is lost |
| cut_in_word | a long speech, cut in the middle of a word | no word missing, none twice |
| writer_killed | killed at second 3 of a line; once more after its end | its words, late, once |
| writer_killed_twice | killed twice on the same line | “missing”; the next line has its words; the writer isn’t given up |
| writer_busy | “too much to do” for 8 s | “missing”, then the words |
| late_sound | “notice who is speaking” was slow in the middle of a sentence | one line, all words |
| nine_seconds | the writer answers after 9 s | “missing”, then the words, the same number; no new start |
| error_then_again | an error in the middle of “keep March”, the writer lives on | “keep March” once, not twice |
| slow_writer | 4 s for one line, another voice speaks meanwhile | words; no new start; 44 is heard |
