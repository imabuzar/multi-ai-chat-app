const messages = [];

function renderMessage(container, text, isUser) {
  if (text.length === 0) return;

  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message");
  if (isUser) {
    messageDiv.classList.add("user-message");
  }

  const textDiv = document.createElement("div");
  textDiv.classList.add("message-text");
  textDiv.textContent = text;

  messageDiv.append(textDiv);
  container.append(messageDiv);
}

async function handleMessageSubmit(e) {
  e.preventDefault();

  const modelSelect = document.querySelector("select#model");
  const messageInput = document.querySelector("input#message");
  const sendMsgBtn = document.querySelector("button#send-msg-btn");

  const model = modelSelect.value.trim();
  const message = messageInput.value.trim();

  if (message.length === 0) return;

  const messagesContainer = document.querySelector("#messages");
  renderMessage(messagesContainer, message, true);
  messageInput.value = "";

  messages.push({ role: "user", content: message });

  sendMsgBtn.disabled = true;
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ model, messages }),
    });

    const data = await response.json();
    messages.push(data);
    renderMessage(messagesContainer, data?.content, false);
  } catch (error) {
    console.error("Error:", error);
  }

  sendMsgBtn.disabled = false;
}

document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelector("#chat-form")
    .addEventListener("submit", handleMessageSubmit);
});
