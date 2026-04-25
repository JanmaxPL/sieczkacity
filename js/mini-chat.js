// === MINI-CHAT: wysyłanie wiadomości ===
  (function setupMiniChat() {
    const input = document.getElementById('mc-input');
    const sendBtn = document.getElementById('mc-send-btn');
    const container = document.getElementById('mc-messages');
    if (!input || !sendBtn || !container) return;
    function send() {
      const text = input.value.trim();
      if (!text) return;
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const u = window.SC_USER || { name: 'Sieczka', handle: '@sieczka', initials: 'SI', color: 'linear-gradient(135deg,#ff7a59,#ff3d7f)' };
      const handle = (u.handle || '@sieczka').replace('@', '');
      const msg = document.createElement('div');
      msg.className = 'mc-msg mc-me';
      msg.innerHTML =
        '<div class="mc-av" style="background:' + u.color + ';">' + u.initials + '</div>' +
        '<div class="mc-body-msg">' +
          '<span class="mc-user">' + handle + '</span>' +
          '<span class="mc-time">' + hh + ':' + mm + '</span>' +
          '<div class="mc-text"></div>' +
        '</div>';
      msg.querySelector('.mc-text').textContent = text;
      container.appendChild(msg);
      input.value = '';
      container.scrollTop = container.scrollHeight;
    }
    sendBtn.addEventListener('click', send);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
    });
    const emojiBtn = document.getElementById('mc-emoji-btn');
    if (emojiBtn) {
      const emojis = ['😀','😎','🔥','👍','😂','🚀','💪','🎉','🤔','👀'];
      emojiBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pick = emojis[Math.floor(Math.random() * emojis.length)];
        input.value += pick;
        input.focus();
      });
    }
  })();
