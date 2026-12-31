# connect to speech products: why

## Why each file is there

From left to right: from the idea to the file and its check. From right to left: what an experiment can change, in the file and in the idea. On paper; nothing was run.

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **base.py** EchoPlug, FinderPlug, WriterPlug, VoicePlug, ListenerPlug, BehindGate | **gap** deaf while I speak a slow product never blocks "stop"; the part answers in time | all of sound/; alive {stuck} | stuck, drop_then_make, ten_interruptions | 19 → its card says behind_gate → "every product runs inside the part" falls for this one |
| **service.py** ServiceGate | **gap** deaf while I speak and I don’t notice that I misheard one queue; nobody else's talk makes me deaf | service-gate: take, begun, done, drop, state | gate_in_turn, shared_writer, line_kills_model, service_hangs | 19 → one always stands ready → "at most 10 s without an ear" is kept by a second one, not by a new start |
| **gate_client.py** GateClient | **gap** deaf while I speak and I don’t notice that I misheard a gate that dies loses me no word | service-gate: hello, take, drop; begun, done, state | gate_dies, drop_and_again, line_in_parts | 19 → one model always stands ready → waiting for "here" gets rare, the rule stays |
| **echo-removers/PRODUCT/plug.py** EchoPlug, one each | **gap** deaf while I speak my own voice isn't taken for yours | echo: open, take, drop | row "only my voice comes back"; row "somebody speaks over it"; nothing_of_mine, speaks_alone, echo_taken_out, same_length | 7 → another product, or none → "headphones or writing in such rooms"; "perhaps me" on the line |
| **speech-detectors/PRODUCT/plug.py** FinderPlug, one each | **gap** deaf while I speak notices that somebody speaks | speech detector: open, take, drop | check_finder.py: voice_or_not, finder_streams_apart, short_word | 17 → another product, or an extra speech_over → "a speech is over" gets another way on the shelf. 35 → another product → the line says “voice unclear” more often |
| **speech-to-text-products/PRODUCT/plug.py** WhisperWriter, ZipformerWriter | **gap** I don’t notice that I misheard words with doubt, never invented ones | speech-to-text product: write, drop | words_are_whole; rows "a cough", "10 s of silence" | 18 → another product, or two → "one speech-to-text product for both languages" falls. 17 → pieces of 5 s or not |
| **speech-to-text-products/whisper/behind_gate.py** WhisperBehindGate | **machinery** the product's own form, nothing else | none of its own | product_form, break_off_ends | 18 → another product → another file like this, no rule changes |
| **text-to-speech-products/PRODUCT/plug.py** VoicePlug, one each | **rule** one sound from both languages; can be stopped in between | voice: voices, make, drop | written_down_again, cancel_in_the_middle, first_in_time, language_refused, later_stretch_fails | 19 → one stands ready → the first sound isn't "within 1 s" after a new start. 36 → another product → the rule stays |
| **listener/ (empty at first)** ListenerPlug | **gap** deaf while I speak "mhm" doesn't stop me; "no, wait" does | interruption detector: take, judge, drop, mark | right_how_often, unknown_language, judge_in_time | 3 → stays empty → every sound that counts as a voice stops me, after 0.7 s at most |
| **PRODUCT/card.toml** card | **rule** says if sound leaves, the licence, the memory | card | "nothing on the card that a check found untrue" | 7, 18, 19: values only |
| **PRODUCT/model.lock** | **rule** a model is fetched when built, never at the start | – | model_is_there | – |
| **checks/hebrew_english/** | **machinery** sound and text side by side, to compare products | speech-to-text product: write | none: it measures, it has no red | 17, 18 use it |
| **KIND/mock/plug.py** one mock of each of the five kinds | **rule** read the name of a piece; nobody has to understand sound | sound/ | the five checks of contracts | – |

## Which file each of these checks watches

| file | red if broken |
|---|---|
| gate_client.py | gate_dies · service_late · line_in_parts · begun_at_the_same_moment · drop_and_again · make_fails_with_next_waiting · later_stretch_fails · voice_waits_at_gate · swap_to_loading_service |
| service.py | gate_in_turn · shared_writer · same_line_two_agents · service_hangs · hangs_with_empty_queue · model_restarts_mid_line · line_kills_model · stretch_kills_model |
| behind_gate.py | new: product_form: recorded answers of the product, invented words → our fields, word for word · break_off_ends: a call that never returns → free again within 1 s (a guess) |
