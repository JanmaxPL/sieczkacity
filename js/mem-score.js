// === MEM SCORE: wypełnianie z SC.getMemeScores() ===
  (function setupMemScore() {
    const btn = document.getElementById('ms-info-btn');
    const box = document.getElementById('ms-info-box');
    const vEl = document.getElementById('ms-value');
    const wEl = document.getElementById('ms-wins');
    const lEl = document.getElementById('ms-losses');
    const wrEl = document.getElementById('ms-wr');
    if (btn && box) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        box.style.display = (box.style.display === 'none' || !box.style.display) ? 'block' : 'none';
      });
    }
    function render() {
      if (!SC || !SC.getMemeScores) return;
      const all = SC.getMemeScores();
      const me = (window.SC_USER && window.SC_USER.id) || 'sieczka';
      let data = all[me];
      if (!data) {
        data = { wins: 34, losses: 11 };
        all[me] = data;
        try { localStorage.setItem('sc-meme-scores-v1', JSON.stringify(all)); } catch (_) {}
      }
      const W = data.wins || 0, L = data.losses || 0;
      const score = W * 10 - L * 2;
      const total = W + L;
      const wr = total > 0 ? Math.round((W / total) * 100) : 0;
      if (vEl) vEl.textContent = score.toLocaleString('pl-PL');
      if (wEl) wEl.innerHTML = '<i data-lucide="trending-up" style="width:12px;height:12px;color:var(--success);vertical-align:-1px;"></i> ' + W + ' W';
      if (lEl) lEl.innerHTML = '<i data-lucide="trending-down" style="width:12px;height:12px;color:var(--danger);vertical-align:-1px;"></i> ' + L + ' L';
      if (wrEl) { wrEl.style.marginLeft = 'auto'; wrEl.textContent = 'WR: ' + wr + '%'; }
      lucide.createIcons();
    }
    render();
  })();
