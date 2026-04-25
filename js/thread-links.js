// === KLIKALNE WATKI -> pages/watek.html?id=N ===
(function setupThreadLinks() {
  document.querySelectorAll('article.thread').forEach((art, idx) => {
    art.style.cursor = 'pointer';
    art.addEventListener('click', (e) => {
      const closestAction = e.target.closest('.action, .btn-primary, button, a, .reward-btn');
      if (closestAction) return;
      window.location.href = 'pages/watek.html?id=' + (idx + 1);
    });

    const title = art.querySelector('.thread-title');
    if (title) title.style.cursor = 'pointer';
  });
})();
