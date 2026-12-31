# Call between two

**Special here:** no sign of any kind: you never see that it thinks.

### The first words

1. You ring. Only somebody on the list wakes it. It picks up.  
   *connect to chats and calls → connect to the room → keep every message until read → deliver words to the agent* · `phone.acceptCall`
2. as everywhere: **I’m asked**
3. You see nothing while it thinks. Before a long thought it says a short word, by its own judgment.  
   *show what the agent is doing → ME → hold the answer until it is sent* · `show() → no such thing`  
   **gap found:** silence of 20 s looks like a dead line. The card says “no sign here”, so it knows
4. as everywhere: **I answer**
5. as everywhere: **the agent begins**
6. It rings.  
   *connect to chats and calls → connect to the room* · `phone.requestCall`

### You interrupt

1. as everywhere: **“mhm”**
2. as everywhere: **“no, wait”**
3. It hands over only a little sound at a time, so it is quiet at once.  
   *speak the answer aloud → connect to chats and calls* · `room.ready_ahead; how little is enough: ours, to be measured`
4. as everywhere: **the step comes back**

### Several people on one line

1. Lea beside you says: “Yes, delete it.” One sound, one account.  
   *notice who is speaking → speech to text* · `“Sam’s microphone”`
2. as everywhere: **the line is cut**
3. as everywhere: **“was that you?”**

### People on different lines

1. Meanwhile the group call goes on. Two calls, two lines, each on its own.  
   *connect to the room → keep every message until read* · `one account in two calls at once: not found, needs to be tested`
2. Somebody writes meanwhile: the chat beside the call is another room, and told as such.  
   *keep every message until read* · `two rooms, one person`
3. as everywhere: **two rooms at once**

### The net drops, and the end

1. as everywhere: **cut off**
2. The call itself is over, with a reason. You ring again: for the adapter it is the same talk, if you are back within 5 minutes.  
   *connect to chats and calls → connect to the room* · `reason “disconnect”, not “hang up”`  
   **gap found:** a new call began as a stranger’s. Now “broken off” keeps the talk open, “hung up” doesn’t
3. as everywhere: **back again**

### Several agents

One account at the other end; but several people can sit there, see “several people on one line”.

### It must cut in

1. as everywhere: **may cut in**
2. as everywhere: **two seconds, then look**

### The agent itself is gone

1. as everywhere: **the agent crashes**
2. You hear nothing and see nothing. It could be a dead line.  
   *speak the answer aloud → restart parts that died* · `the one agreed sentence: “it can’t answer right now, but will hear later”`
3. as everywhere: **back, and reading**
4. as everywhere: **the room is over**

## Inside: the call between two

First draft on paper from public sources, nothing run. “?” = needs to be tested.

```
    as the group call, with: phone.requestCall / acceptCall / discardCall by the library's play() on a person instead of a group ?
    one voice, stream 1 · reason of the end: "disconnect" → over(broken off), else over(hung up); never rung again by itself · line alive: only pieces and the library's state ?
```
