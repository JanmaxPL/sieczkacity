/* ===== core.js ===== */
/* Wspólny stan i narzędzia SieczkaCity 2.0 */

(function (global) {
  'use strict';

  // --------------------------------------------------------------------------
  // KLUCZE STORAGE
  // --------------------------------------------------------------------------
  const STORAGE_KEYS = {
    BOOKMARKS: 'sc-bookmarks-v1',
    COINS: 'sc-coins-v1',
    INVENTORY: 'sc-inventory-v1',
    MEME_SCORES: 'sc-meme-scores-v1',
    THEME: 'sc-theme'
  };

  // --------------------------------------------------------------------------
  // DOMYŚLNY STAN
  // --------------------------------------------------------------------------
  const DEFAULT_BOOKMARKS = [];
  const DEFAULT_COINS = 0;
  const DEFAULT_THEME = 'forest';

  // Domyślny ekwipunek – jeśli nie zdefiniowany globalnie
  const DEFAULT_INVENTORY = {
    food: [
      { id: 'kebab', name: 'Kebab', desc: 'Klasyczny baran', icon: '🥙', rarity: 'common', count: 0 },
      { id: 'pizza', name: 'Pizza', desc: 'Margherita', icon: '🍕', rarity: 'common', count: 0 },
      { id: 'sushi', name: 'Sushi', desc: 'Zestaw 6 szt.', icon: '🍣', rarity: 'rare', count: 0 },
      { id: 'burger', name: 'Burger', desc: 'Wołowina premium', icon: '🍔', rarity: 'rare', count: 0 }
    ],
    drinks: [
      { id: 'cola', name: 'Cola', desc: 'Orzeźwienie', icon: '🥤', rarity: 'common', count: 0 },
      { id: 'energy', name: 'Energy', desc: 'Zastrzyk energii', icon: '⚡', rarity: 'common', count: 0 },
      { id: 'tea', name: 'Herbata', desc: 'Zielona, liściasta', icon: '🍵', rarity: 'common', count: 0 },
      { id: 'coffee', name: 'Kawa', desc: 'Espresso doppio', icon: '☕', rarity: 'rare', count: 0 }
    ],
    items: [
      { id: 'trophy', name: 'Trofeum', desc: 'Za wygraną memową', icon: '🏆', rarity: 'legendary', count: 0 },
      { id: 'card', name: 'Karta', desc: 'Limitowana Pokémon', icon: '🃏', rarity: 'epic', count: 0 },
      { id: 'badge', name: 'Odznaka', desc: 'Weterana forum', icon: '🎖️', rarity: 'rare', count: 0 }
    ]
  };

  // --------------------------------------------------------------------------
  // PRYWATNE POLA
  // --------------------------------------------------------------------------
  let _coins = DEFAULT_COINS;
  let _bookmarks = [...DEFAULT_BOOKMARKS];
  let _inventory = JSON.parse(JSON.stringify(DEFAULT_INVENTORY));
  let _memeScores = {};

  // --------------------------------------------------------------------------
  // POMOCNICZE – STORAGE
  // --------------------------------------------------------------------------
  function loadFromStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.warn(`SC: błąd odczytu klucza ${key}`, e);
      return fallback;
    }
  }

  function saveToStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn(`SC: błąd zapisu klucza ${key}`, e);
    }
  }

  // --------------------------------------------------------------------------
  // MONETY (SieczkaCoiny)
  // --------------------------------------------------------------------------
  function loadCoins() {
    _coins = loadFromStorage(STORAGE_KEYS.COINS, DEFAULT_COINS);
    _coins = Math.max(0, Math.min(1000000, Math.round(_coins))); // clamp 0–1M
  }

  function saveCoins() {
    saveToStorage(STORAGE_KEYS.COINS, _coins);
  }

  function getBalance() {
    return _coins;
  }

  function addCoins(amount, reason) {
    const prev = _coins;
    _coins = Math.min(1000000, Math.round(_coins + amount));
    saveCoins();
    renderCoinChip();
    if (reason) {
      showToast(`+${amount} SC`, reason, 'good');
    }
    return _coins;
  }

  function subtractCoins(amount, reason) {
    const prev = _coins;
    _coins = Math.max(0, Math.round(_coins - amount));
    saveCoins();
    renderCoinChip();
    if (reason) {
      showToast(`-${amount} SC`, reason, 'bad');
    }
    return _coins;
  }

  // Render chipa monet w topbarze
  function renderCoinChip() {
    const chip = document.getElementById('sc-coin-chip');
    if (!chip) return;
    const balance = getBalance();
    chip.innerHTML = `
      <span class="sc-coin-icon"><i data-lucide="coins" style="width:15px;height:15px;"></i></span>
      <span>${balance.toLocaleString('pl-PL')}</span>
      <span class="sc-coin-unit">SC</span>
    `;
    // Odśwież ikony Lucide, jeśli istnieją
    if (window.lucide) {
      window.lucide.createIcons({ attrs: { width: 15, height: 15 } });
    }
  }

  // --------------------------------------------------------------------------
  // ZAKŁADKI
  // --------------------------------------------------------------------------
  function loadBookmarks() {
    _bookmarks = loadFromStorage(STORAGE_KEYS.BOOKMARKS, DEFAULT_BOOKMARKS);
  }

  function saveBookmarks() {
    saveToStorage(STORAGE_KEYS.BOOKMARKS, _bookmarks);
  }

  function isBookmarked(id) {
    return _bookmarks.some(b => b.id === id);
  }

  function toggleBookmark(item) {
    const index = _bookmarks.findIndex(b => b.id === item.id);
    let added = false;
    if (index === -1) {
      _bookmarks.push({
        id: item.id,
        kind: item.kind || 'thread',
        title: item.title,
        meta: item.meta || '',
        href: item.href || '#',
        addedAt: Date.now()
      });
      added = true;
    } else {
      _bookmarks.splice(index, 1);
    }
    saveBookmarks();
    return added;
  }

  function getBookmarks() {
    return [..._bookmarks];
  }

  // --------------------------------------------------------------------------
  // EKWIPUNEK
  // --------------------------------------------------------------------------
  function loadInventory() {
    const stored = loadFromStorage(STORAGE_KEYS.INVENTORY, null);
    if (stored) {
      _inventory = stored;
    } else {
      _inventory = JSON.parse(JSON.stringify(DEFAULT_INVENTORY));
    }
  }

  function saveInventory() {
    saveToStorage(STORAGE_KEYS.INVENTORY, _inventory);
  }

  function getInventory() {
    return _inventory;
  }

  // --------------------------------------------------------------------------
  // MEM SCORES
  // --------------------------------------------------------------------------
  function loadMemeScores() {
    _memeScores = loadFromStorage(STORAGE_KEYS.MEME_SCORES, {});
  }

  function getMemeScores() {
    return { ..._memeScores };
  }

  function setMemeScores(scores) {
    _memeScores = scores || {};
    saveToStorage(STORAGE_KEYS.MEME_SCORES, _memeScores);
  }

  // --------------------------------------------------------------------------
  // TOAST
  // --------------------------------------------------------------------------
  function showToast(title, sub, type = '') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.innerHTML = `
      <span class="toast-icon">${title.split(' ')[0]}</span>
      <div>
        <div>${title}</div>
        ${sub ? `<div style="font-size:11px;color:var(--text-dim);font-weight:500;">${sub}</div>` : ''}
      </div>
    `;
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  // --------------------------------------------------------------------------
  // MOTYW
  // --------------------------------------------------------------------------
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    saveToStorage(STORAGE_KEYS.THEME, theme);
    // Aktualizuj aktywny przycisk w pickerze, jeśli istnieje
    document.querySelectorAll('.tp-swatch').forEach(sw => {
      sw.classList.toggle('active', sw.dataset.themeSet === theme);
    });
    // Odśwież ikony lucide (zmiana kolorów)
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') || DEFAULT_THEME;
  }

  // --------------------------------------------------------------------------
  // INICJALIZACJA GŁÓWNA
  // --------------------------------------------------------------------------
  function initCore() {
    // 1. Wczytaj motyw
    const savedTheme = loadFromStorage(STORAGE_KEYS.THEME, DEFAULT_THEME);
    applyTheme(savedTheme);

    // 2. Wczytaj dane
    loadCoins();
    loadBookmarks();
    loadInventory();
    loadMemeScores();

    // 3. Renderuj chip monet
    renderCoinChip();
  }

  // --------------------------------------------------------------------------
  // PUBLICZNE API (globalny obiekt SC)
  // --------------------------------------------------------------------------
  const SC = {
    // Monety
    getBalance,
    addCoins,
    subtractCoins,
    saveCoins,
    renderCoinChip,

    // Zakładki
    isBookmarked,
    toggleBookmark,
    getBookmarks,
    loadBookmarks,
    saveBookmarks,

    // Ekwipunek
    getInventory,
    loadInventory,
    saveInventory,

    // Mem scores
    getMemeScores,
    setMemeScores,

    // Toast
    showToast,

    // Motyw
    applyTheme,
    getCurrentTheme,

    // Inicjalizacja
    init: initCore
  };

  // Umieść w globalnym scope
  global.SC = SC;

  // Jeśli okno już załadowane – start (opcjonalnie, może być wywołane manualnie)
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(initCore, 1);
  } else {
    document.addEventListener('DOMContentLoaded', initCore);
  }

})(window);