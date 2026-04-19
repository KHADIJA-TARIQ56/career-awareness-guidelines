function toggleChat() {
  let chat = document.getElementById("chatBox");
  chat.style.display = (chat.style.display === "flex") ? "none" : "flex";
}

function sendMessage() {
  let input = document.getElementById("userInput");
  let message = input.value.trim();
  let chatBody = document.getElementById("chatBody");

  if (message === "") return;

  let userMsg = document.createElement("div");
  userMsg.className = "user-msg";
  userMsg.innerText = message;
  chatBody.appendChild(userMsg);

  let botMsg = document.createElement("div");
  botMsg.className = "bot-msg";
  botMsg.innerText = "I'm Lyro AI 🤖 (demo). I'll help you soon!";
  
  setTimeout(() => {
    chatBody.appendChild(botMsg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 500);

  input.value = "";
}
