# Chat between two

**Special here:** it learns that you have READ something. No room with sound can do that.

### The first words

1. as everywhere: **three posts, one wish**
2. You see “typing” while it thinks. It counts for 6 seconds, so it is sent again every 5.  
   *show what the agent is doing → connect to chats and calls* · `messages.setTyping`
3. as everywhere: **one post**
4. It wants to reach you: it posts. Ringing is another room, the call.  
   *ME → hold the answer until it is sent → connect to chats and calls* · `messages.sendMessage`
5. It knows when you have read it.  
   *connect to chats and calls → hold the answer until it is sent* · `updateReadHistoryOutbox`

### You interrupt

1. You change “delete March” into “keep March”, or delete the post.  
   *connect to chats and calls → connect to the room → keep every message until read* · `updateEditMessage · updateDeleteMessages`  
   **gap found:** a changed post was no news at all. Now: changed(43), and it may break in
2. as everywhere: **a change is a “no, wait”**
3. A thumb on its answer: comes along later, wakes nobody.  
   *connect to chats and calls → keep every message until read* · `updateMessageReactions`

### Several people on one line

1. Lea writes from your phone. Same account, same name: nobody can tell.  
   *keep every message until read → ME* · `one account`  
   **gap found:** impossible to solve. The name stands for the account, never for the person

### People on different lines

1. as everywhere: **two rooms at once**

### The net drops, and the end

1. It was offline. Nothing is lost: it fetches what it missed.  
   *connect to chats and calls → connect to the room → keep every message until read* · `updates.getDifference`
2. Its own answer went out just then, without a reply: it sends it again with the same number, and Telegram refuses the double.  
   *connect to chats and calls → hold the answer until it is sent* · `random_id`  
   **gap found:** “perhaps written” is solved in chats: post(our number, words)
3. There is no end. You simply stop.  
   *keep every message until read*

### Several agents

Only one other person here.

### It must cut in

Nobody drowns out anybody: it simply posts.
2. It answers the very post it is about.  
   *hold the answer until it is sent → connect to chats and calls* · `reply_to`

### The agent itself is gone

1. as everywhere: **the agent crashes**
2. The words wait in the room itself; the adapter fetches what it missed.  
   *connect to chats and calls → connect to the room → keep every message until read* · `updates.getDifference`
3. as everywhere: **back, and reading**
