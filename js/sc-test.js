// === TEST: przyciski ±100 SC ===
  (function setupSCTest() {
    const plus = document.getElementById('sc-plus-100');
    const minus = document.getElementById('sc-minus-100');
    const balance = document.getElementById('sc-test-balance');
    if (!plus || !minus || !balance) return;
    const MIN_SC = 0, MAX_SC = 1000000;
    function fmt(n) { return Math.round(n).toLocaleString('pl-PL') + ' SC'; }
    function refresh() {
      const v = Math.max(MIN_SC, Math.min(MAX_SC, Math.round(window.SIECZKACOINS || 0)));
      window.SIECZKACOINS = v;
      balance.textContent = fmt(v);
      if (SC && SC.saveCoins) SC.saveCoins();
      if (SC && SC.renderCoinChip) SC.renderCoinChip();
    }
    function change(delta) {
      const prev = Math.round(window.SIECZKACOINS || 0);
      let next = prev + delta;
      if (next < MIN_SC) next = MIN_SC;
      if (next > MAX_SC) next = MAX_SC;
      window.SIECZKACOINS = next;
      refresh();
      if (next === prev && delta > 0) {
        SC.showToast && SC.showToast('Limit osiągnięty', 'Maksymalnie 1 000 000 SC', 'bad');
      } else if (next === 0 && delta < 0 && prev > 0) {
        SC.showToast && SC.showToast('Saldo wyzerowane', 'Skorygowano do 0 SC (brak ujemnych)', 'bad');
      } else if (next === 0 && delta < 0) {
        SC.showToast && SC.showToast('Saldo = 0', 'Nie możesz zejść poniżej zera', 'bad');
      } else {
        SC.showToast && SC.showToast(delta > 0 ? '+100 SC' : '-100 SC', 'Saldo: ' + fmt(next), delta > 0 ? 'good' : '');
      }
    }
    plus.addEventListener('click', () => change(100));
    minus.addEventListener('click', () => change(-100));
    refresh();
  })();
