# Voice channel

**Special here:** a stream for each account; and you see when it has deafened itself.

### The first words

1. You click the channel. Nothing rings; it is there, or comes when it is told to.  
   *connect to chats and calls → connect to the room* · `Voice State Update`
2. The channel is full: no answer at all.  
   *connect to chats and calls → connect to the room* · `no message`  
   **gap found:** “waiting” had no end. Now: after a limit “no answer, perhaps full”
3. as everywhere: **I’m asked**
4. as everywhere: **I answer**
5. as everywhere: **the agent begins**
6. A bot can’t ring anybody here (as far as we read). So it posts in the written channel: “I’m in the voice channel.”  
   *ME → hold the answer until it is sent → connect to chats and calls* · `no such thing → the agent chooses another way`

### You interrupt

1. as everywhere: **“mhm”**
2. as everywhere: **“no, wait”**
3. After stopping, five frames of silence go out; else the last sound is drawn out.  
   *connect to chats and calls → speak the answer aloud* · `five silence frames; only this adapter knows of them`
4. The host mutes it: its sentence comes back with the reason.  
   *connect to chats and calls → connect to the room → hold the answer until it is sent* · `Voice State Update: mute → back`
5. as everywhere: **the step comes back**

### Several people on one line

1. Two at one computer: one account, two voices.  
   *notice who is speaking → speech to text* · `one ssrc`
2. as everywhere: **the line is cut**
3. as everywhere: **“was that you?”**

### People on different lines

1. You and Dana at once: two lines, each with its name. The easiest room for this.  
   *connect to chats and calls → notice who is speaking → keep every message until read* · `“Speaking” ties ssrc to the account`
2. as everywhere: **written while others speak**
3. as everywhere: **two rooms at once**

### The net drops, and the end

1. as everywhere: **cut off**
2. You left, you joined: both are told.  
   *connect to chats and calls → connect to the room → keep every message until read* · `Voice State Update`
3. The host moves it to another channel: that is another room. The old one is over; the new one counts only if it is on the list. No channel at all: put out, and it stays out.  
   *connect to chats and calls → connect to the room → keep every message until read* · `Voice State Update: another channel_id, or none`
4. Its own net drops: missed messages come again, sound doesn’t. That becomes “couldn’t hear, from … to …”.  
   *connect to chats and calls → connect to the room → keep every message until read* · `Resume, seq_ack`
5. as everywhere: **back again**

### Several agents

1. as everywhere: **nobody feels addressed**
2. as everywhere: **it answers**
3. as everywhere: **two begin at once**
4. Each has its own stream: it knows which voice began first.  
   *connect to chats and calls → notice who is speaking* · `ssrc → account`
5. as everywhere: **already said**

### It must cut in

1. as everywhere: **may cut in**
2. as everywhere: **two seconds, then look**

### The agent itself is gone

1. as everywhere: **the agent crashes**
2. as everywhere: **back, and reading**
3. as everywhere: **the room is over**
4. as everywhere: **ear off**
5. Everybody sees that it isn’t listening.  
   *show what the agent is doing → connect to chats and calls* · `self_deaf`
