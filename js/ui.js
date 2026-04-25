lucide.createIcons();
  // autoscroll do ostatniej wiadomości
  const mcMsgs = document.getElementById('mc-messages');
  if (mcMsgs) mcMsgs.scrollTop = mcMsgs.scrollHeight;

  function toggleChat() {
    document.getElementById('minichat').classList.toggle('collapsed');
    lucide.createIcons();
  }

  function toggleSwitcher() {
    document.querySelector('.profile-switcher').classList.toggle('open');
  }
