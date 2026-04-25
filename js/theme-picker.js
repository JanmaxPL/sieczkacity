// === Theme picker (11 motywów) ===
  const saved = localStorage.getItem('sc-theme') || 'forest';
  document.documentElement.setAttribute('data-theme', saved);
  const pickerWrap = document.querySelector('.theme-picker-wrap');
  const toggleBtn = document.getElementById('theme-toggle');
  const swatches = document.querySelectorAll('.tp-swatch');
  function markActive(theme) {
    swatches.forEach(s => s.classList.toggle('active', s.dataset.themeSet === theme));
  }
  markActive(saved);
  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    pickerWrap.classList.toggle('open');
  });
  swatches.forEach(sw => sw.addEventListener('click', (e) => {
    e.stopPropagation();
    const t = sw.dataset.themeSet;
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('sc-theme', t);
    markActive(t);
    setTimeout(() => pickerWrap.classList.remove('open'), 250);
  }));
  document.addEventListener('click', (e) => {
    if (!pickerWrap.contains(e.target)) pickerWrap.classList.remove('open');
  });
