# between adapter and speech products

## every field

### sound/

```
A piece of sound: see the contract “piece of sound”. A sound plug is a class in the sound program: each "ask" is a method, "sound" is bytes in memory, never JSON.
echo      ask open {rate: 16000, size: 320}   -> {handle}        size = numbers in one of OUR pieces, 20 ms
          ask drop {handle} -> {}        a voice that has left keeps no canceller
          ask take {handle, sound, mine: sound | none} -> {sound, left_over: none | perhaps | can't tell*}      each piece, 5 ms
          as much sound comes out as went in. A plug with another step holds the rest back and fills only the very start with silence, 20 ms at most
          tell delay {seconds, sure}
finder    ask open {stream} -> {handle} · ask drop {handle} -> {}
          ask take {handle, sound: one piece, 20 ms} -> {voice: 0…1}                     each piece, 5 ms
          the plug collects what its product needs; not enough yet: its last answer, 0 at the start
          extras: speech_over 0…1, which_voice number
writer    sound = only what is new since the last call for this no
          words = ALL words of this line so far, never only the new ones; parts, too. Each answer replaces the one before
          #! the last answer, "keep March", would have taken the place of "no, wait"
          ask write {no, sound, over: yes/no, languages: [text], before?: [text], names?: [text]} -> {words, sure: sure | heard badly | can't tell*, language?, parts?: [{words, from, to, voice?}], empty: yes/no}
          ask drop {no} -> {}      forget all sound of this line; nothing comes late under this number
          why: "too much to do" (the sound of this call was NOT taken: send it again) · "language not known". Limit: write.limit
voice     ask voices {} -> {voices: [{name, languages: [text]}]}
          ask make {sentence, words: [{text, language}], voice, speed} -> {rate: the product's own}, then sound in order, then {end: yes, words_at?: [seconds]}
          our voice cuts the words by language (its letters, unless I say; "43", "10:30", a picture sign go with the stretch before, else with the one after; no letters at all: the language of my last sentence in this room, else the first in the start list); the plug makes ONE sound out of all of them; words_at counts over all
          a language it doesn't have: "language not known", before any sound
          ask drop {sentence} -> {}                                                       0.1 s
          base.py turns its rate into 48,000 and cuts pieces of 20 ms
          why: "language not known" · "too much to do"
listener  ask take {stream, n, sound} -> {}        each clean piece, as it comes · ask drop {stream} -> {}        forget it
           ask judge {stream, from: n} -> {is: goes along | wants something | not yet | can't tell*, sure?}       0.6 s
          tell mark {no, kind, sure, measured}      over control.sock, to the adapter: the mailbox writes it, or drops it when it is too late
What a product measures itself with (its own numbers) goes only into the log.
```

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **contracts-between-the-parts/between-adapter-and-speech-products/ echo, finder, writer, voice, listener** | **rule** a product fills a small question, knows no people | take, write, make, judge | check_echo … check_listener | 3, 7, 17, 18, 20: another product or start value / the rule stays |

## in words

### echo canceller

One plug for each product. Whoever plugs in LocalVQE, WebRTC or another one needs only this.

**It promises** takes one known sound out of another. Our part has already moved the two to fit 

**How late** 5 ms for one piece
- **A hole we found** few products say how much echo is left. So our part compares what comes out with what I said

**The check**

| we do | we look |
|---|---|
| **nothing_of_mine** nothing of mine in it | the sound comes out unchanged |
| **speaks_alone** somebody speaks alone | not a word less |
| **echo_taken_out** my voice comes back 0.2 s late | quieter, or left_over: perhaps; never “none” with an echo in it |
| **same_length** a sound goes through | as much sound comes out as went in |
| **model_is_there** started without a net | the file fits sha256 in model.lock → starts; missing or changed → “can’t start”, nothing is fetched |

### voice finder

One plug for each product. Whoever plugs in Silero, Euphon or another one needs only this.

**It promises** is there a human voice in this piece of sound? It knows no rooms, no lines, no echo 

**How late** 5 ms for one piece; nothing for 1 s: “notice who is speaking” is started anew, and if the new one fails too, with the finder before it
- **What it may not do** change or keep sound, leave out a piece without saying so

**The check**

| we do | we look |
|---|---|
| **voice_or_not** coughs, traffic, a television; “yes” and “no” in Hebrew; a made voice on a phone | voice where there is one, none where there isn’t? |
| **finder_streams_apart** two streams at once | the answers don’t mix |
| **through_a_phone** the same talk once more through telephone sound: down to 8,000 and up again | the same answer in 9 of 10; a plug that takes the sound for faster than it is shows here |
| **short_word** “no”, 0.25 s | a voice |
| **model_is_there** started without a net | the file fits sha256 in model.lock → starts; missing or changed → “can’t start”, nothing is fetched |

### writer

One plug for each product. Whoever plugs in Soniox, a Whisper model or another one needs only this.

**It promises** sound in, words out. It knows no rooms, lines or people 

**Two kinds, one form** a product that can only write afterwards collects the pieces itself until over: yes
- **Its card** languages, both in one sentence, writes along, phone sound, longest speech, leaves the computer, may we use it; better with; also gives; its values
- **How late** write.limit, 5 s, after over: yes; 3 s for 25 s of speech is what a talk wants

**The check**

| we do | we look |
|---|---|
| **card_tells_truth** the same ten sentences for each product: Hebrew, English, mixed | does the card tell the truth? |
| **noise_no_words** only noise | “no words” |
| **writer_streams_apart** two streams at once | they don’t mix |
| **never_nothing** a line with words, one that is only a cough, one whose sound is lost | “words”, “only a sound”, “missing”; never no answer |
| **drop_nothing_late** drop() | nothing comes late |
| **all_words_each_time** a line in three parts | each answer has ALL words so far |
| **model_is_there** started without a net | the file fits sha256 in model.lock → starts; missing or changed → “can’t start”, nothing is fetched |

### sound maker

One plug for each product. Whoever plugs in BlueTTS, Piper or another product needs only this.

**It promises** words in, sound out. It never knows rooms, people or interruptions: that is why any product fits here 

**card.toml** : languages, both in one sentence, word times yes or no, text piece by piece yes or no, leaves the computer yes or no, may we use it
- **How late** the first piece within 0.4 s, then faster than it is spoken
- **If nothing comes** the sentence comes back; if it fails again, the next one is made by the maker before it, and I’m told

**The check**

| we do | we look |
|---|---|
| **written_down_again** what the card promises | “Hebrew: yes”? A Hebrew sentence is made, and written down again: the same words? A card that promises too much is caught here |
| **cancel_in_the_middle** cancel in the middle | nothing more under this number, not even late |
| **first_in_time** the same three sentences with each product | first piece in time? |
| **language_refused** a language it doesn’t have | “language not known”, before any sound |
| **model_is_there** started without a net | the file fits sha256 in model.lock → starts; missing or changed → “can’t start”, nothing is fetched |

### listener

One plug for each product. Whoever plugs in Euphon, emotion2vec or another one needs only this.

**It promises** one question, one answer, from the sound alone 

**Its card** its question, its possible answers, languages, hears along or afterwards, how late, may my voice be in it, may we use it; its values

**The check**

| we do | we look |
|---|---|
| **right_how_often** “mhm”, “ken”, “lo”, “rega”, “no”, “wait”, several voices, over a made voice | right how often? |
| **unknown_language** a language it doesn’t name | “can’t tell”, never a guess |
| **through_a_phone** the same talk once more through telephone sound: down to 8,000 and up again | the same answer in 9 of 10; a plug that takes the sound for faster than it is shows here |
| **judge_in_time** judge() | an answer within 0.6 s, or “can’t tell” |
| **model_is_there** started without a net | the file fits sha256 in model.lock → starts; missing or changed → “can’t start”, nothing is fetched |
