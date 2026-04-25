// === KLIKALNE WĄTKI → watek.html?id=N ===
  (function setupThreadLinks() {
    document.querySelectorAll('article.thread').forEach((art, idx) => {
      art.style.cursor = 'pointer';
      art.addEventListener('click', (e) => {
        // Nie nawigować jeśli kliknięto reward/bookmark/share/action
        const closestAction = e.target.closest('.action, .btn-primary, button, a, .reward-btn');
        if (closestAction) return;
        window.location.href = 'watek.html?id=' + (idx + 1);
      });
      // Tytuł jako dodatkowy link
      const title = art.querySelector('.thread-title');
      if (title) title.style.cursor = 'pointer';
    });
  })();
