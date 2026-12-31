# Group call

**Special here:** a sound for each account, and a raised hand: “I want to say something”.

## Inside, both directions

**Drafted from the sources of PyTgCalls 3.0.0 and NTgCalls 3.0.5; nothing run.** Taken so the path is concrete, not chosen.

```
call.play(chat, MediaStream(ExternalMedia.AUDIO,
                            AudioParameters(48000, 1)))    # my voice
call.record(chat, RecordStream(True, AudioParameters(16000, 1)))
    # play first, auto_start off: we join calls, never open one

on frames(list):            # 10 ms for each voice that sounds
    for f in list:          # 320 bytes each; two make one piece
        voice = f.ssrc & 0xFFFFFFFF;  who = user_of.get(voice)
        piece_came(voice, both halves)         # see below
    # only copy and return: the same loop carries Telegram's messages

def number(voice):                  # the library gives no time
    clock = steady() / 10 ms         # n counts 10 ms, everywhere;
    # a piece carries 20 ms and names its first number
    want = last[voice]+2; more than 50 ms BEHIND the clock: the clock
    n = the larger of: want, last[voice]+2, the last "up to" told + 1
        # the same rule for every room, in base/numbering
        # two pieces in one breath got the same number. And after ten at
        # once the numbers went BACK: sound was overwritten. Being ahead
        # goes away at the next pause
        # a number for each piece: three voices counted three times,
        # and my echo was looked for in the wrong place

every 0.1 s to every reader: "up to n, that is all"; only for what is
more than 50 ms old, else a piece still arrives below it
    # a slow way to hearing looked like somebody falling silent

every 4 s: is the LINE alive?   phone.checkGroupCall
    # whoever is muted sends nothing at all. "No pieces" counted as
    # a dead line: all of you muted, and I could never speak again
    line alive, no pieces → quiet
    no answer             → I don't know, then gone; all since the last
        good answer: "perhaps not heard". The card says so: this room
        notices an outage after 4 s at the earliest
```

## Its stories

### The first words

1. You join the group’s call; it joins with its own account.  
   *connect to chats and calls → connect to the room* · `phone.joinGroupCall`
2. It sees who is there and who is muted.  
   *connect to chats and calls → keep every message until read* · `updateGroupCallParticipants`
3. as everywhere: **I’m asked**
4. as everywhere: **I answer**
5. as everywhere: **the agent begins**
6. as everywhere: **it brings somebody in**
7. It joins the call and invites; ringing one person belongs to the call between two.  
   *connect to chats and calls → connect to the room* · `phone.inviteToGroupCall`

### You interrupt

1. as everywhere: **“mhm”**
2. as everywhere: **“no, wait”**
3. The host has muted it: its sentence comes back with the reason, and it raises its hand.  
   *connect to chats and calls → hold the answer until it is sent → show what the agent is doing* · `muted, and can_self_unmute is missing`

### Several people on one line

1. Two people at one laptop: one account, two voices.  
   *notice who is speaking → speech to text* · `one “source”`
2. as everywhere: **the line is cut**
3. as everywhere: **“was that you?”**

### People on different lines

1. Dana and Bob at once: two lines, each with its name.  
   *connect to chats and calls → notice who is speaking → keep every message until read* · `a “source” for each account`
2. While its sentence waits for a gap, its hand is up. No gap for 20 s: the sentence comes back; whether the hand stays up, the agent decides.  
   *wait for a gap to speak → hold the answer until it is sent → show what the agent is doing* · `raise_hand`
3. as everywhere: **written while others speak**
4. as everywhere: **two rooms at once**

### The net drops, and the end

1. as everywhere: **cut off**
2. It was thrown out without a word. So it asks regularly whether it is still in.  
   *connect to chats and calls → connect to the room → restart parts that died* · `phone.checkGroupCall; GROUPCALL_JOIN_MISSING`  
   **gap found:** “still in” doesn’t mean “I can hear”: never counted as that
3. as everywhere: **back again**

### Several agents

1. as everywhere: **nobody feels addressed**
2. as everywhere: **it answers**
3. as everywhere: **two begin at once**
4. The one that waits raises its hand, so you can pick who goes on.  
   *show what the agent is doing → connect to chats and calls* · `raise_hand`
5. as everywhere: **already said**

### It must cut in

1. as everywhere: **may cut in**
2. as everywhere: **two seconds, then look**
3. Muted by the host it can’t cut in: it raises its hand itself, and the warning goes in writing into the group’s chat, if it is in there.  
   *hold the answer until it is sent → show what the agent is doing → connect to the room* · `raise_hand · say(words, room, how: written)`  
   **gap found:** a warning that can’t be spoken had no second way

### The agent itself is gone

1. as everywhere: **the agent crashes**
2. If the adapter itself died, its place in the call is lost: it joins again.  
   *connect to chats and calls → connect to the room → restart parts that died* · `phone.joinGroupCall`
3. as everywhere: **back, and reading**
4. as everywhere: **ear off**
