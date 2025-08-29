const chatType = document.getElementById("chat-type");
const chatResult = document.getElementById("chat-result");

// send from chat box to main chat area
function sendText() {
  const chatInput = chatType.value;

  if (chatInput.trim() === "") return;

  const chatBubble = document.createElement("div");
  chatBubble.textContent = chatInput;
  chatBubble.classList.add("chat__bubble");

  chatResult.appendChild(chatBubble);

  chatType.value = "";
}

// send by pressing enter
chatType.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendText();
  }
});
