import { generateChatResponse } from './services/ibmClient.js';

const chatWindow = document.getElementById('chat-window');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const personaSelect = document.getElementById('persona');

function appendMessage(role, text) {
  const wrap = document.createElement('div');
  wrap.className = `msg ${role}`;
  wrap.innerHTML = `<div class="meta">${role === 'user' ? 'You' : 'Assistant'}</div>${text}`;
  chatWindow.appendChild(wrap);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const input = chatInput.value.trim();
  if (!input) return;
  appendMessage('user', input);
  chatInput.value = '';
  const persona = personaSelect.value;
  appendMessage('bot', 'Thinking…');
  try {
    const reply = await generateChatResponse({ message: input, persona });
    chatWindow.lastChild.innerHTML = `<div class="meta">Assistant</div>${reply}`;
  } catch (err) {
    chatWindow.lastChild.innerHTML = `<div class="meta">Assistant</div>Sorry, something went wrong.`;
    // eslint-disable-next-line no-console
    console.error(err);
  }
});

