/* ===== inventory.js ===== */
/* System ekwipunku SieczkaCity 2.0 – modal, zakładki, renderowanie */

const Inventory = (() => {
  'use strict';

  // Stan wewnętrzny
  let currentTab = 'food'; // domyślna kategoria

  // Referencje do elementów DOM (wypełniane przy init)
  let modalBackdrop;
  let modalGrid;
  let openButton;
  let closeButton;
  let tabButtons;

  // Mapping liczebności – aktualizowany przy renderze
  const tabCountElements = {};

  /**
   * Zlicza przedmioty w danej kategorii ekwipunku
   */
  function countCategory(category) {
    if (!window.SC || !SC.getInventory) return 0;
    const inv = SC.getInventory();
    if (!inv[category]) return 0;
    return inv[category].reduce((sum, item) => sum + (item.count || 0), 0);
  }

  /**
   * Odświeża liczniki w przyciskach zakładek (DOM)
   */
  function updateTabCounts() {
    ['food', 'drinks', 'items'].forEach(cat => {
      const el = tabCountElements[cat];
      if (el) {
        el.textContent = countCategory(cat);
      }
    });
  }

  /**
   * Renderuje siatkę przedmiotów dla aktywnej kategorii
   */
  function renderGrid(tab) {
    if (!modalGrid) return;
    currentTab = tab;

    // Podświetlenie aktywnej zakładki
    tabButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.invTab === tab);
    });

    // Bezpieczne pobranie danych
    let items = [];
    if (window.SC && SC.getInventory) {
      const inv = SC.getInventory();
      items = inv[tab] || [];
    }

    if (items.length === 0) {
      modalGrid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--text-dim);padding:30px;">Brak przedmiotów w tej kategorii</div>`;
      return;
    }

    // Budowanie kart
    modalGrid.innerHTML = items.map(item => `
      <div class="inv-card${item.count === 0 ? ' empty' : ''}">
        <div class="inv-card-count">${item.count}</div>
        <div class="inv-card-icon">${item.icon}</div>
        <div class="inv-card-name">${item.name}</div>
        <div class="inv-card-rarity ${item.rarity}">${item.rarity}</div>
      </div>
    `).join('');

    // Odśwież ikony Lucide (jeśli istnieje biblioteka)
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  /**
   * Otwiera modal ekwipunku
   */
  function openModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.add('show');
    updateTabCounts();
    renderGrid(currentTab);
  }

  /**
   * Zamyka modal ekwipunku
   */
  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('show');
  }

  /**
   * Inicjalizacja – znajdź elementy, podłącz zdarzenia
   */
  function init() {
    // Znajdź elementy
    modalBackdrop = document.getElementById('inv-modal');
    if (!modalBackdrop) return;

    modalGrid = document.getElementById('inv-grid');
    openButton = document.getElementById('inv-open');
    closeButton = modalBackdrop.querySelector('.close');
    tabButtons = Array.from(document.querySelectorAll('.inv-tab'));

    // Referencje do elementów liczników
    ['food', 'drinks', 'items'].forEach(cat => {
      const el = document.getElementById(`tc-${cat}`);
      if (el) tabCountElements[cat] = el;
    });

    // Zdarzenie otwierania (przycisk w topbarze)
    if (openButton) {
      openButton.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
      });
    }

    // Zamykanie – przycisk X
    if (closeButton) {
      closeButton.addEventListener('click', closeModal);
    }

    // Kliknięcie w tło modalu
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeModal();
      }
    });

    // Klawisz Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalBackdrop.classList.contains('show')) {
        closeModal();
      }
    });

    // Zakładki
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.invTab;
        if (tab) {
          updateTabCounts();
          renderGrid(tab);
        }
      });
    });

    // Wstępne wypełnienie liczników (bez otwierania modalu)
    updateTabCounts();

    // Nasłuchuj na event storage (gdy zmieni się w innej karcie – opcjonalnie)
    window.addEventListener('storage', (e) => {
      if (e.key === 'sc-inventory-v1') {
        // Przeładuj dane z localStorage do SC (jeśli SC istnieje)
        if (window.SC && SC.loadInventory) {
          SC.loadInventory();
        }
        updateTabCounts();
        // Jeśli modal jest otwarty – przelicz siatkę
        if (modalBackdrop.classList.contains('show')) {
          renderGrid(currentTab);
        }
      }
    });
  }

  // Eksport publicznych metod
  return {
    init,
    openModal,
    closeModal,
    updateTabCounts,
    renderGrid
  };
})();

// Autostart
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', Inventory.init);
} else {
  Inventory.init();
}