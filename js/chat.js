const chatWindow = document.getElementById('chat-window');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');

function appendMessage(text, cls = '') {
  const el = document.createElement('div');
  el.className = `chat-message ${cls}`.trim();
  el.textContent = text;
  chatWindow.appendChild(el);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;
  appendMessage(text, 'user');
  chatInput.value = '';
  // call backend
  appendMessage('...', 'assistant');
  try {
    const res = await apiChat(text);
    // replace last placeholder
    const placeholders = chatWindow.querySelectorAll('.chat-message.assistant');
    const last = placeholders[placeholders.length - 1];
    last.textContent = res?.reply?.reply || res?.reply || 'Aucune réponse';
    // save to local history
    saveMessage({ role: 'user', text });
    saveMessage({ role: 'assistant', text: last.textContent });
  } catch (err) {
    console.error(err);
    appendMessage('Erreur de connexion au serveur', 'assistant');
  }
});
