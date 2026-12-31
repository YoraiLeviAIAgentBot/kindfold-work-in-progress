# piece of sound

## every field

### piece

n counts 10 ms; a piece carries two. All numbers little-endian.

**The head of a piece, 40 bytes** (sound/piece.md; class Piece in readers/python/participant_contracts/piece.py):

| at byte | bytes | field | meaning |
|---|---|---|---|
| 0 | 2 | mark | “PA”; anything else: close the connection, start it anew |
| 2 | 1 | v | 1 |
| 3 | 1 | kind | 1 sound · 2 missing, never arrived · 3 skipped, you were too slow, ask again · 4 left, this piece of mine has gone out · 5 up to here, that is all · 6 end: this sentence has no more pieces; n = its last one, size 0 |
| 4 | 2 | form | 1 = 16,000 a second, one channel: 640 bytes · 2 = 48,000: 1,920 bytes |
| 6 | 2 | marks | mine · clean · perhaps some echo left · not checked · sent again. An unknown mark is handed on |
| 8 | 4 | run | going out: the start number under which this sentence was begun, looked at only in play(); coming in: 0, not looked at |
| 12 | 4 | stream | coming in: which voice; going out: which sentence |
| 16 | 8 | n | number of the first 10 ms in this piece, one count for the whole room; the next piece is n + 2 |
| 24 | 8 | at | the steady clock, never the time of day |
| 32 | 4 | count | missing or skipped: how many |
| 36 | 4 | size | bytes that follow |

```
the number jumps, or "up to here, that is all" → sent nothing: quiet
the number jumps, with "missing" → sound was lost: I couldn't hear
nothing, and the line is dead    → don't know
```

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **contracts-between-the-parts/sound/piece.md** Piece | **rule** each piece has a number; missing is marked | head of 40 bytes | examples/right, wrong; lost_is_missing | 15: the room can't see loss: mark never comes / "can't tell" |
