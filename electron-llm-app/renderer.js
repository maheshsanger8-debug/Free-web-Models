// Reference the exposed API from preload.js
const api = window.api;

// State
let currentModel = 'deepseek-coder';

// UI elements
const modelSelect = document.getElementById('modelSelect');
const setKeyBtn = document.getElementById('setKeyBtn');
const messagesList = document.getElementById('messages');
const msgInput = document.getElementById('msgInput');
const sendBtn = document.getElementById('sendBtn');

// Update model selector
modelSelect.addEventListener('change', (e) => {
  currentModel = e.target.value;
});

// Set API key dialog
setKeyBtn.addEventListener('click', async () => {
  const key = prompt(`Enter API key for ${currentModel}:`);
  if (!key) return;
  await api.setApiKey({ model: currentModel, key });
  alert('API key saved.');
});

// Send message
async function sendMessage() {
  const text = msgInput.value.trim();
  if (!text) return;
  // Append user message
  addMessage('user', text);
  msgInput.value = '';

  // Call chat API
  const result = await api.chat({ model: currentModel, message: text });
  if (result.success) {
    addMessage('bot', result.reply);
  } else {
    addMessage('bot', `Error: ${result.error}`);
  }
}

sendBtn.addEventListener('click', sendMessage);

// Allow Enter to send
msgInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});

function addMessage(role, content) {
  const li = document.createElement('li');
  li.className = role;
  li.textContent = content;
  messagesList.appendChild(li);
  messagesList.scrollTop = messagesList.scrollHeight;
}