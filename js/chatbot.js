document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('chatbotToggle');
  const panel = document.getElementById('chatbotPanel');
  const closeBtn = document.getElementById('chatbotClose');
  const inputEl = document.getElementById('chatbotInput');
  const sendBtn = document.getElementById('chatbotSend');
  const messagesEl = document.getElementById('chatbotMessages');

  if (!toggleBtn || !panel) return;

  function addMessage(text, fromUser) {
    const div = document.createElement('div');
    div.className = 'chatbot-message' + (fromUser ? ' user' : '');
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function botReply(question) {
    const q = question.toLowerCase();
    if (q.includes('order')) {
      return 'Add dishes from any cuisine page to your cart, then pay on the payment page.';
    }
    if (q.includes('wallet')) {
      return 'Your wallet is a demo balance; each order reduces it. You can see it on Cart and Payment.';
    }
    if (q.includes('chef')) {
      return 'Chefs can sign up via the Chef button and manage their profile from the dashboard.';
    }
    return 'This is a simple on‑site assistant. Ask me about orders, wallet or chefs.';
  }

  toggleBtn.addEventListener('click', () => {
    panel.style.display = panel.style.display === 'flex' ? 'none' : 'flex';
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      panel.style.display = 'none';
    });
  }

  function handleSend() {
    const text = inputEl.value.trim();
    if (!text) return;
    addMessage(text, true);
    inputEl.value = '';
    setTimeout(() => addMessage(botReply(text), false), 400);
  }

  sendBtn.addEventListener('click', handleSend);
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSend();
  });
});