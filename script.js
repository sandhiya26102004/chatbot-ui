function sendMessage() {
  const input = document.getElementById("user-input");
  const message = input.value.trim();
  if (message === "") return;

  const chatBox = document.getElementById("chat-box");

  // User message
  const userDiv = document.createElement("div");
  userDiv.className = "user-message";
  userDiv.textContent = message;
  chatBox.appendChild(userDiv);

  // Bot reply (demo)
  setTimeout(() => {
    const botDiv = document.createElement("div");
    botDiv.className = "bot-message";
    botDiv.textContent = "Thanks for your message. I'll look into it!";
    chatBox.appendChild(botDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 800);

  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
}
