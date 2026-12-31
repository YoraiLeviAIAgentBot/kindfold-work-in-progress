# code that reads the messages

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **readers/…/message** Message | **rule** a wrong version is refused, in every language alike | the envelope of all | a wrong example is accepted; other_version | – |
| **readers/…/piece** Piece | **rule** each piece keeps its number; an unknown kind of mark is handed on | the head of 40 bytes | piece_16000.bin, piece_48000.bin, nothing.bin read differently | 15 → the mark "missing" never comes from a room that can't see loss |
