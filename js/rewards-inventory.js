// === INVENTORY SYSTEM (wspólny stan z shared.js) ===
  const INVENTORY = window.INVENTORY;
  SC.renderCoinChip();

  const POST_REWARDS = {}; // { postIdx: { food: 3, drinks: 1, items: 2 } }

  function invCount(tab) {
    return INVENTORY[tab].reduce((s, i) => s + i.count, 0);
  }
  function updateTabCounts() {
    document.getElementById('tc-food').textContent = invCount('food');
    document.getElementById('tc-drinks').textContent = invCount('drinks');
    document.getElementById('tc-items').textContent = invCount('items');
  }

  // Inject reward buttons to every thread
  function renderRewardButtons() {
    document.querySelectorAll('.thread-actions').forEach((el, idx) => {
      if (el.querySelector('.reward-group')) return;
      if (!POST_REWARDS[idx]) POST_REWARDS[idx] = { food: Math.floor(Math.random() * 6), drinks: Math.floor(Math.random() * 4), items: Math.floor(Math.random() * 3) };
      const r = POST_REWARDS[idx];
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
    lucide.createIcons();
  }

  function updatePostButton(postIdx, cat) {
    const btn = document.querySelector(`[data-reward="${cat}"][data-post="${postIdx}"]`);
    if (!btn) return;
    const count = POST_REWARDS[postIdx][cat];
    btn.querySelector('.reward-count').textContent = count || '';
    btn.classList.toggle('has-count', count > 0);
  }

  // Reward popup
  const popup = document.getElementById('reward-popup');
  let activePostIdx = null, activeCat = null;

  function openRewardPopup(btn, cat, postIdx) {
    activePostIdx = postIdx; activeCat = cat;
    const catName = { food: 'Jedzenie', drinks: 'Napoje', items: 'Przedmioty' }[cat];
    const items = INVENTORY[cat];
    popup.innerHTML = `
      <div class="rp-header">✨ Wybierz nagrodę — ${catName}</div>
      ${items.map(it => `
        <div class="rp-item ${it.count === 0 ? 'empty' : ''}" data-item-id="${it.id}">
          <div class="ri-icon">${it.icon}</div>
          <div class="rp-item-info">
            <div class="rp-item-name">${it.name}</div>
            <div class="rp-item-desc">${it.desc}</div>
          </div>
          <div class="rp-item-count">× ${it.count}</div>
        </div>
      `).join('')}
    `;
    const rect = btn.getBoundingClientRect();
    popup.style.top = (window.scrollY + rect.bottom + 8) + 'px';
    popup.style.left = (window.scrollX + rect.left) + 'px';
    popup.classList.add('show');

    popup.querySelectorAll('.rp-item:not(.empty)').forEach(itemEl => {
      itemEl.addEventListener('click', () => {
        const itemId = itemEl.dataset.itemId;
        giveReward(cat, itemId, postIdx);
        popup.classList.remove('show');
      });
    });
  }

  function giveReward(cat, itemId, postIdx) {
    const item = INVENTORY[cat].find(i => i.id === itemId);
    if (!item || item.count <= 0) return;
    item.count -= 1;
    SC.saveInventory();
    POST_REWARDS[postIdx][cat] = (POST_REWARDS[postIdx][cat] || 0) + 1;
    updatePostButton(postIdx, cat);
    updateTabCounts();
    showToast(`${item.icon} Wręczono: ${item.name}`, '+1 rep dla użytkownika');
    if (document.getElementById('inv-modal').classList.contains('show')) renderInventory(currentInvTab);
  }

  function showToast(title, sub) {
    const t = document.getElementById('toast');
    t.innerHTML = `<span class="toast-icon">${title.split(' ')[0]}</span><div><div>${title.split(' ').slice(1).join(' ')}</div>${sub ? `<div style="font-size:11px;color:var(--text-dim);font-weight:500;">${sub}</div>` : ''}</div>`;
    t.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.remove('show'), 2200);
  }

  // Delegate reward button clicks
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.reward-btn');
    if (btn) {
      e.stopPropagation();
      openRewardPopup(btn, btn.dataset.reward, parseInt(btn.dataset.post));
      return;
    }
    if (!popup.contains(e.target)) popup.classList.remove('show');
  });

  // INVENTORY MODAL
  let currentInvTab = 'food';
  function renderInventory(tab) {
    currentInvTab = tab;
    document.querySelectorAll('.inv-tab').forEach(t => t.classList.toggle('active', t.dataset.invTab === tab));
    const grid = document.getElementById('inv-grid');
    grid.innerHTML = INVENTORY[tab].map(it => `
      <div class="inv-card ${it.count === 0 ? 'empty' : ''}">
        <div class="inv-card-count">${it.count}</div>
        <div class="inv-card-icon">${it.icon}</div>
        <div class="inv-card-name">${it.name}</div>
        <div class="inv-card-rarity ${it.rarity}">${it.rarity}</div>
      </div>
    `).join('');
  }
  function openInv() {
    document.getElementById('inv-modal').classList.add('show');
    renderInventory(currentInvTab);
    updateTabCounts();
    lucide.createIcons();
  }
  function closeInv() {
    document.getElementById('inv-modal').classList.remove('show');
  }
  window.closeInv = closeInv;
  document.getElementById('inv-open').addEventListener('click', openInv);
  document.querySelectorAll('.inv-tab').forEach(t => t.addEventListener('click', () => renderInventory(t.dataset.invTab)));
  document.getElementById('inv-modal').addEventListener('click', (e) => {
    if (e.target.id === 'inv-modal') closeInv();
  });

  renderRewardButtons();
  updateTabCounts();
