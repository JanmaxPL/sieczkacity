/* ===== rewards.js ===== */
/* System nagród (kebaby, napoje, przedmioty) pod postami */

const Rewards = (() => {
  'use strict';

  // Stan nagród per post (indeks posta -> liczniki)
  let postRewards = {};

  // Elementy DOM
  let popup;
  let activePostIdx = null;
  let activeCategory = null;

  /**
   * Inicjalizuje liczniki nagród dla danego posta, jeśli jeszcze nie istnieją
   */
  function ensurePostRewards(postIdx) {
    if (!postRewards[postIdx]) {
      postRewards[postIdx] = {
        food: Math.floor(Math.random() * 6),
        drinks: Math.floor(Math.random() * 4),
        items: Math.floor(Math.random() * 3)
      };
    }
  }

  /**
   * Wstrzykuje przyciski nagród do wszystkich wątków na stronie
   */
  function renderRewardButtons() {
    document.querySelectorAll('.thread-actions').forEach((el, idx) => {
      if (el.querySelector('.reward-group')) return;
      ensurePostRewards(idx);
      const r = postRewards[idx];

      const group = document.createElement('span');
      group.className = 'reward-group';
      group.style.cssText = 'display:inline-flex;gap:6px;margin-left:auto;';

      group.innerHTML = `
        <span class="reward-separator"></span>
        <button class="reward-btn kebab ${r.food ? 'has-count' : ''}" data-reward="food" data-post="${idx}" title="Postaw kebaba">
          <svg><use href="#icon-kebab"/></svg>
          <span class="reward-count">${r.food || ''}</span>
        </button>
        <button class="reward-btn drink ${r.drinks ? 'has-count' : ''}" data-reward="drinks" data-post="${idx}" title="Postaw napoja">
          <svg><use href="#icon-drink"/></svg>
          <span class="reward-count">${r.drinks || ''}</span>
        </button>
        <button class="reward-btn trophy ${r.items ? 'has-count' : ''}" data-reward="items" data-post="${idx}" title="Daj przedmiot">
          <i data-lucide="trophy" style="width:15px;height:15px;"></i>
          <span class="reward-count">${r.items || ''}</span>
        </button>
      `;
      el.appendChild(group);
    });
    if (window.lucide) window.lucide.createIcons();
  }

  /**
   * Odświeża wygląd pojedynczego przycisku nagrody
   */
  function updatePostButton(postIdx, category) {
    const btn = document.querySelector(`[data-reward="${category}"][data-post="${postIdx}"]`);
    if (!btn) return;
    const count = postRewards[postIdx][category];
    const countEl = btn.querySelector('.reward-count');
    if (countEl) countEl.textContent = count || '';
    btn.classList.toggle('has-count', count > 0);
  }

  /**
   * Otwiera popup z listą przedmiotów do podarowania
   */
  function openRewardPopup(btn, category, postIdx) {
    if (!popup) return;
    activePostIdx = postIdx;
    activeCategory = category;

    const catNames = { food: 'Jedzenie', drinks: 'Napoje', items: 'Przedmioty' };
    const catName = catNames[category] || category;

    let items = [];
    if (window.SC && SC.getInventory) {
      const inv = SC.getInventory();
      items = inv[category] || [];
    }

    popup.innerHTML = `
      <div class="rp-header">✨ Wybierz nagrodę — ${catName}</div>
      ${items.map(item => `
        <div class="rp-item ${item.count === 0 ? 'empty' : ''}" data-item-id="${item.id}">
          <div class="ri-icon">${item.icon}</div>
          <div class="rp-item-info">
            <div class="rp-item-name">${item.name}</div>
            <div class="rp-item-desc">${item.desc}</div>
          </div>
          <div class="rp-item-count">× ${item.count}</div>
        </div>
      `).join('')}
    `;

    const rect = btn.getBoundingClientRect();
    popup.style.top = (window.scrollY + rect.bottom + 8) + 'px';
    popup.style.left = (window.scrollX + rect.left) + 'px';
    popup.classList.add('show');

    // Kliknięcie w przedmiot (tylko dostępny)
    popup.querySelectorAll('.rp-item:not(.empty)').forEach(itemEl => {
      itemEl.addEventListener('click', () => {
        const itemId = itemEl.dataset.itemId;
        giveReward(category, itemId, postIdx);
        popup.classList.remove('show');
      });
    });
  }

  /**
   * Przekazuje nagrodę – odejmuje z ekwipunku i dodaje do posta
   */
  function giveReward(category, itemId, postIdx) {
    if (!window.SC || !SC.getInventory) return;

    const inv = SC.getInventory();
    const item = inv[category].find(i => i.id === itemId);
    if (!item || item.count <= 0) return;

    // Zmniejsz w ekwipunku
    item.count -= 1;
    SC.saveInventory();

    // Zwiększ licznik przy poście
    ensurePostRewards(postIdx);
    postRewards[postIdx][category] = (postRewards[postIdx][category] || 0) + 1;
    updatePostButton(postIdx, category);

    // Aktualizuj liczniki w ekwipunku (jeśli otwarty)
    if (typeof Inventory !== 'undefined' && Inventory.updateTabCounts) {
      Inventory.updateTabCounts();
      // Jeśli modal otwarty – odśwież siatkę
      const modal = document.getElementById('inv-modal');
      if (modal && modal.classList.contains('show') && Inventory.renderGrid) {
        Inventory.renderGrid(Inventory._currentTab || 'food');
      }
    }

    // Komunikat
    if (SC.showToast) {
      SC.showToast(`${item.icon} Wręczono: ${item.name}`, '+1 rep dla użytkownika');
    }
  }

  /**
   * Zamyka popup (automatycznie przy kliknięciu poza)
   */
  function closePopup() {
    if (popup) popup.classList.remove('show');
  }

  /**
   * Inicjalizacja – znajdź popup i podepnij zdarzenia globalne
   */
  function init() {
    popup = document.getElementById('reward-popup');
    if (!popup) return;

    // Delegacja zdarzeń na przyciski nagród
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.reward-btn');
      if (btn) {
        e.stopPropagation();
        const category = btn.dataset.reward;
        const postIdx = parseInt(btn.dataset.post, 10);
        openRewardPopup(btn, category, postIdx);
        return;
      }
      // Kliknięcie poza popupem – zamknij
      if (popup && !popup.contains(e.target)) {
        closePopup();
      }
    });

    // Wstrzyknij przyciski do istniejących wątków
    renderRewardButtons();

    // Nasłuchuj na nowe wątki (opcjonalnie – jeśli ładowane dynamicznie)
    const observer = new MutationObserver(() => {
      renderRewardButtons();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  // Publiczne API
  return {
    init,
    renderRewardButtons
  };
})();

// Autostart (po DOM)
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', Rewards.init);
} else {
  Rewards.init();
}