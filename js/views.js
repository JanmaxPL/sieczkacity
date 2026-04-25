// === View switching (feed / ranking) ===
  function switchView(name) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const target = document.getElementById('view-' + name);
    if (target) target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('[data-view]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      switchView(el.dataset.view);
      document.querySelectorAll('.nav-list a').forEach(a => a.classList.remove('active'));
      el.classList.add('active');
    });
  });
  document.addEventListener('click', (e) => {
    const sw = document.querySelector('.profile-switcher');
    if (sw && !sw.contains(e.target)) sw.classList.remove('open');
  });
