# connect to speech products

Industry name: AEC, VAD, ASR and TTS providers: one plug for each product

## to be developed, and how

**To be developed** C8

one echo remover, one speech detector, one speech-to-text product, one voice to begin with

our own small check with Hebrew, English and both in one sentence

then a second one of each: only that shows whether the contract is any good

**Can start:** after the contracts

**How:** Provider pattern; big models as a service beside it

**Checked by:** the check of its kind; and does the card tell the truth?

**Needs:** the contracts 
**Useful alone?** yes, each

**Classes**

**WriterPlug** the abstraction: write(sound, over) → words, how sure

**WhisperWriter, ZipformerWriter** one implementation each

**GateClient** used by a plug whose card names a service: keeps the sound of a line until its last answer, sends it again after a break

**BehindGate** the abstraction: open, write, make, drop, close; **WhisperBehindGate** the first one

**ServiceGate** one queue, fair between its callers; knows no product

**how it runs** a plug is a class inside the sound program; its methods are the questions of the contract, sound is bytes in memory. A big model runs beside it as a service, and the class speaks to it

**model.lock** a model is fetched when the image is put together (participant get), or by whoever runs it, never at the start

**Built in this order; the next step begins when this one is green**

1. **the form of the check set, with ten sentences from a machine’s voice** sound at 16,000, a text file beside it, how wrong words are counted; own computer. The same sentences spoken by people who agree to it: later, but before “which one is best” is decided
2. **one speech-to-text product; with it gate, gate client and its behind_gate.py, first against its mock, with tests-of-the-contracts/unfriendly.py** its check; the set through it: wrong words, seconds, words invented in silence
3. **one voice** its check; both languages; how long until the first sound
4. **one speech detector, one echo remover** their checks; a loudspeaker played on this computer
5. **a second one of each** the contract stays as it is; if not, it was made for the first product
6. **an interruption detector, last** only when experiment 3 is good enough; until then every sound that counts as a voice stops me

**Finished when:** each card says only what the check found; and any two of a kind can be exchanged in the middle of mhm_or_wait.

**One real one for each contract, so the path is concrete; none chosen**

**What each one does**

```
    echo      LocalVQE: 320 come in, 256 at a time go through it, the rest waits; reference = what LEFT, at n - delay; error → raw, "not checked"      (in the map)
    finder    Silero: collect 512 at 16,000; state kept for each voice (open, drop); reset when the voice jumps more than 1 s
    writer    whisper.cpp server, behind service.py. plug.py, WhisperWriter: hands on to GateClient; empty or only marks like [music] → empty: yes. behind_gate.py, WhisperBehindGate: collects the pieces of a line until over; POST /inference, wav, language, prompt = names and the last lines
              one at a time inside: a second line waits; longer than write.limit → "words missing", then late
    voice     BlueTTS: Hebrew, English and both in one sentence, foreign words marked; it wants its whole text at once, so made stretch by stretch, joined in the order given; text → pieces of 20 ms at 48,000; no word times → "about word k": k = share of the letters
    listener  none at the start is allowed: every sound that counts as a voice stops me; I hold for 0.7 s at most. First real one: chosen by the test "mhm or no, wait"
```

## where the rest lies

- [why.md](why.md): why each file is there, and which check watches it
- [inside.md](inside.md): base.py, what every plug inherits
