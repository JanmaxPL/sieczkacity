/* ===== chat.js ===== */
/* Mini‑chat SieczkaCity 2.0 – moduł autonomiczny */

const MiniChat = (() => {
  'use strict';

  // Elementy DOM – znajdowane przy inicjalizacji
  let container;      // .minichat
  let body;           // .mc-body
  let messages;       // .mc-messages
  let input;          // .mc-input
  let sendBtn;        // .mc-send-btn
  let emojiBtn;       // .mc-emoji-btn

  // Dane bieżącego użytkownika (wypełniane z SC_USER, jeśli istnieje)
  const user = {
    name: 'Sieczka',
    handle: 'sieczka',
    initials: 'SI',
    color: 'linear-gradient(135deg, #ff7a59, #ff3d7f)'
  };

  // Podstawowe emoji do szybkiego wstawiania
  const emojiList = ['😀', '😎', '🔥', '👍', '😂', '🚀', '💪', '🎉', '🤔', '👀'];

  /**
   * Pobiera aktualny czas w formacie GG:MM
   */
  function getTime() {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  }

  /**
   * Dodaje nową wiadomość do kontenera
   * @param {string} text - treść wiadomości
   * @param {boolean} isMine - czy wiadomość należy do bieżącego użytkownika
   */
  function addMessage(text, isMine = true) {
    if (!text.trim()) return;

    const msgDiv = document.createElement('div');
    msgDiv.className = `mc-msg${isMine ? ' mc-me' : ''}`;

    // Awatar
    const avatar = document.createElement('div');
    avatar.className = 'mc-av';
    avatar.style.background = user.color;
    avatar.textContent = user.initials;

    // Treść
    const bodyDiv = document.createElement('div');
    bodyDiv.className = 'mc-body-msg';

    const userSpan = document.createElement('span');
    userSpan.className = 'mc-user';
    userSpan.textContent = isMine ? user.handle : 'bot';  // fallback

    const timeSpan = document.createElement('span');
    timeSpan.className = 'mc-time';
    timeSpan.textContent = getTime();

    const textDiv = document.createElement('div');
    textDiv.className = 'mc-text';
    textDiv.textContent = text;   // 🔒 XSS-safe

    bodyDiv.append(userSpan, timeSpan, textDiv);
    msgDiv.append(avatar, bodyDiv);
    messages.appendChild(msgDiv);

    // Automatyczne przewinięcie na dół
    messages.scrollTop = messages.scrollHeight;
  }

  /**
   * Obsługuje kliknięcie przycisku wysyłania lub Enter
   */
  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, true);
    input.value = '';
    input.focus();
  }

  /**
   * Wstawia losowe emoji do pola tekstowego
   */
  function insertRandomEmoji() {
    const pick = emojiList[Math.floor(Math.random() * emojiList.length)];
    input.value += pick;
    input.focus();
  }

  /**
   * Przełącza stan zwinięcia / rozwinięcia czatu
   */
  function toggleChat() {
    if (!container) return;
    container.classList.toggle('collapsed');
  }

  /**
   * Inicjalizuje moduł – wiąże zdarzenia, znajduje elementy
   */
  function init() {
    container = document.getElementById('minichat');
    if (!container) return;

    body = container.querySelector('.mc-body');
    messages = container.querySelector('.mc-messages');
    input = container.querySelector('.mc-input');
    sendBtn = container.querySelector('.mc-send-btn');
    emojiBtn = container.querySelector('.mc-emoji-btn');

    // Header – rozwinięcie / zwinięcie
    const header = container.querySelector('.mc-header');
    if (header) {
      header.addEventListener('click', toggleChat);
    }

    // Przycisk "wyślij"
    if (sendBtn) {
      sendBtn.addEventListener('click', sendMessage);
    }

    // Klawisz Enter w polu tekstowym
    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          sendMessage();
        }
      });
    }

    // Przycisk emoji
    if (emojiBtn) {
      emojiBtn.addEventListener('click', insertRandomEmoji);
    }

    // Automatyczne przewinięcie do ostatniej wiadomości po załadowaniu
    if (messages) {
      messages.scrollTop = messages.scrollHeight;
    }

    // Jeśli w globalnym scope istnieje SC_USER – nadpisujemy domyślnego usera
    if (window.SC_USER) {
      Object.assign(user, {
        name: SC_USER.name || user.name,
        handle: (SC_USER.handle || '@sieczka').replace('@', ''),
        initials: SC_USER.initials || user.initials,
        color: SC_USER.color || user.color
      });
    }
  }

  // Eksport publicznych metod (jeśli potrzebne)
  return {
    init,
    addMessage,
    toggleChat
  };
})();

// Autostart po załadowaniu DOM (jeśli nie korzystamy z głównego init)
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', MiniChat.init);
} else {
  MiniChat.init();
}