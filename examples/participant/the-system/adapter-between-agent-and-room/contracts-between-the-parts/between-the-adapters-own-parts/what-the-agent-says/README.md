# what the agent says

## every field

### sentence

```
ask say       {room, words: text, answers?: line, short?: text, may_cut?: yes/no, may_wait?: seconds, belongs_to?: sentence, again_of?: sentence,
               how?: aloud | written | both (= two sentences, pair_of each other), may_be_interrupted?: yes/no, if_new?: see first | always back | say anyway} -> {no: sentence}   why: "which room?" · "not in this room" · "ear is off there" (only if I set it so)
ask take_back {no} -> {how: back | out | about, up_to_word: number}      waiting: back; sounding: it stops
tell out      {no, room, up_to_word, of: number, there?: [text], spoken_over_from?: word}
tell back     {no, reason: something new | no gap | broken in | they talk on | on hold | room is gone | no hearing there |
               the line you answer is in another room | whoever you answer has left | you were down | you are being stopped | the room was taken away | room says wait | too long | refused by the room | muted | language not known | no sound came | can't tell*, up_to_word, lines?: [LINE]}
tell perhaps  {no, up_to_word?}
Each sentence ends in exactly one of out, back, perhaps; only perhaps may later become out, once.
```

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **contracts-between-the-parts/sentence.schema.json** | **rule** each sentence ends as out, back or perhaps | say, out, back, perhaps | all_calls_in_contracts, perhaps_found | – |
