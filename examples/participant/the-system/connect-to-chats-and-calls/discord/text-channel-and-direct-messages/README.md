# text channel and direct messages

**Special here:** a post can be longer than allowed; and it may see THAT you write, but not WHAT.

### The first words

1. The right to read is missing: every post comes with empty words, except those that mention it. So it answers when mentioned and is deaf the rest of the time.  
   *connect to chats and calls → connect and swap parts* · `MESSAGE_CONTENT, a privileged intent`  
   **gap found:** it would have sat there and believed nobody says anything. Now checked at plugging in, with a post that does NOT mention it, and told to whoever runs it
2. as everywhere: **three posts, one wish**
3. “Is typing” runs out after 10 s. Shown only while it really works on an answer.  
   *show what the agent is doing → connect to chats and calls* · `Trigger Typing Indicator`
4. A long answer is cut into posts of 2,000 characters.  
   *connect to the room → connect to chats and calls* · `“went out up to part 2 of 3”`
5. It wants to reach you: it posts.  
   *ME → hold the answer until it is sent* · `Create Message`

### You interrupt

1. You change or delete your post.  
   *connect to chats and calls → connect to the room → keep every message until read* · `Message Update · Message Delete`
2. as everywhere: **a change is a “no, wait”**

### Several people on one line

A shared account: as in the Telegram chat, can’t be known.

### People on different lines

1. It posts too often: “wait”. The sentence stays with it.  
   *connect to chats and calls → hold the answer until it is sent* · `429, retry_after → refused → back`
2. Several channels of one server at once: each is a room of its own.  
   *connect to the room → keep every message until read* · `one account, many rooms`
3. as everywhere: **two rooms at once**

### The net drops, and the end

1. Back again: missed posts come by themselves, if it wasn’t long; else it fetches them.  
   *connect to chats and calls → connect to the room → keep every message until read* · `Resume · Get Channel Messages`
2. The same post twice is refused, but only for a few minutes. Later it looks first.  
   *connect to chats and calls → hold the answer until it is sent* · `nonce with enforce_nonce`

### Several agents

1. as everywhere: **nobody feels addressed**
2. as everywhere: **it answers**
3. It sees other bots’ posts like yours. This room marks official bots: “yes” is sure, no mark means “can’t tell”. An extra; nothing hangs on it.  
   *connect to chats and calls → keep every message until read* · `author.bot`
4. as everywhere: **everybody else silent for long**

### It must cut in

1. It answers the very post it is about.  
   *hold the answer until it is sent → connect to chats and calls* · `message_reference`

### The agent itself is gone

1. as everywhere: **the agent crashes**
2. as everywhere: **back, and reading**
