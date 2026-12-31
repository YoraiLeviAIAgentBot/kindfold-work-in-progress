## inside: what lies on the disk

```
CREATE TABLE notes(at REAL, run INTEGER, part TEXT, what TEXT,
  room TEXT, key TEXT,      # where, and the room's own number for it: a
    # word that got lost on the way never had a number of ours
  news_no INTEGER, sentence_no INTEGER, took REAL, by TEXT, n REAL)
  # no column for words: so nobody can write them in by mistake
```

## inside: as code would do it

```
def note(…):   "what" only from a fixed list of names
    # an error message quoted the line, and the words were in here
    put into a list of 10,000; full: drop it, count "lost". An error
        wakes the log's own thread at once; no part ever waits for the
        disk
own thread:    every second write the list down, in one go
every hour:    remove what is older than log.keeps
what_happened(43) = all rows with news_no 43, or with its room and key,
    by time, one per line
what_happened(room, from, to) = the same for all that came or went there
    in this time. For whoever only knows: "at 21:47 I wrote something in
    the group, and nothing came back"
```

## inside: the fixed list of names, one for each stop

Proposed. A word leaves one row at each stop. **The first name that is missing shows the part where it was lost;** the longest “took” shows where it became late.

| who writes it | the names, in the order of the way |
|---|---|
| **the room’s program** | came · told_again · line_gone · line_back · trouble |
| **remove the agent’s own echo** | taken_out (n = how much was left) |
| **notice who is speaking** | voice_open · voice_over · not_a_voice |
| **detect an interruption** | judged (by, n = how sure) · judged_too_late |
| **speech to text** | words_begun · words_there (by, n = how sure) · words_missing |
| **keep every message until read** | line_new · seen_before · handed (by = hook, wake, listen …) · arrived · read · once_more · cannot_store |
| **deliver words to the agent** | given_back · refused_but_done · woke · woke_refused · thought_began · thought_over (by = how) |
| **interrupt the agent when urgent** | urgent · tapped · broken_off |
| **hold the answer until it is sent** | say · came_back · said_anyway · written_without_say |
| **wait for a gap to speak** | place_found · collided · no_gap |
| **speak the answer aloud** | sound_ready (by) · began · held · stopped |
| **the room’s program, on the way out** | out · refused_by_room · perhaps |
| **every part** | started · died · swapped · too_slow · way_failed · refused_connection · not_left |

- **seen_before** matters most for a lost word: the line was taken for a repeat, and nothing else would show it.
- Another name than these is an error of ours: refused, and counted as “unknown name”.
- The adapter was dead: these rows are missing, and “lost” says how many. Then died and started stand around the hole.

## its values: set, calculated, measured

| SET | starts with | may be | counts from | who may |
|---|---|---|---|---|
| **log.keeps** | 7 days | 1 h to 1 year | next start | whoever runs me |
