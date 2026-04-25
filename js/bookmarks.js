// === BOOKMARKS: aktywacja ikonek zakładek w wątkach ===
  document.querySelectorAll('article.thread').forEach((art, idx) => {
    const bookmarkBtn = Array.from(art.querySelectorAll('.thread-actions .action')).find(a => a.querySelector('[data-lucide="bookmark"]'));
    if (!bookmarkBtn) return;
    const titleEl = art.querySelector('.thread-title');
    const metaEl = art.querySelector('.thread-meta strong');
    const title = titleEl ? titleEl.textContent.trim() : 'Wątek #' + idx;
    const author = metaEl ? metaEl.textContent.trim() : 'użytkownik';
    const bmId = 'thread-' + idx;

    function syncIcon() {
      const active = SC.isBookmarked(bmId);
      bookmarkBtn.classList.toggle('liked', active);
      bookmarkBtn.style.color = active ? 'var(--accent)' : '';
      bookmarkBtn.style.cursor = 'pointer';
      bookmarkBtn.title = active ? 'Usuń z zakładek' : 'Dodaj do zakładek';
    }
    syncIcon();
    bookmarkBtn.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      const added = SC.toggleBookmark({ id: bmId, kind: 'thread', title, meta: 'autor: ' + author, href: 'index.html' });
      syncIcon();
      window.showToast(added ? '🔖 Dodano do zakładek' : '✖ Usunięto z zakładek', title.slice(0, 60), 'good');
    });
  });
