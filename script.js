function addMessage(text, sender) {
  const chatbox = document.getElementById("chatbox");

  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.innerText = text;

  chatbox.appendChild(msg);
  chatbox.scrollTop = chatbox.scrollHeight;
}

function sendMessage() {
  const input = document.getElementById("userInput");
  const text = input.value;

  if (text.trim() === "") return;

  addMessage(text, "user");

  const response = getResponse(text);
  setTimeout(() => addMessage(response, "bot"), 500);

  input.value = "";
}

function quickAsk(type) {
  let query = "";

  if (type === "beginner") query = "how to vote";
  if (type === "timeline") query = "timeline";
  if (type === "evm") query = "evm";

  addMessage(query, "user");

  const response = getResponse(query);
  setTimeout(() => addMessage(response, "bot"), 500);
}

function getResponse(input) {
  input = input.toLowerCase();

  if (input.includes("vote") || input.includes("beginner")) {
    return `🗳️ How to Vote:
1. Register as a voter
2. Get your Voter ID
3. Visit your polling booth
4. Use the EVM to cast your vote`;
  } 
  else if (input.includes("evm")) {
    return `📟 EVM (Electronic Voting Machine):
- Used to record votes
- Simple buttons for each candidate
- Ensures fast and accurate counting`;
  } 
  else if (input.includes("timeline")) {
    return `📅 Election Timeline:
1. Announcement of elections
2. Campaign period
3. Voting day
4. Counting of votes
5. Results declared`;
  } 
  else {
    return "🤖 I can help with voting, EVM, or election timeline. Try asking!";
  }
}
