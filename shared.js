/* ==========================================================
   SieczkaCity 2.0 — wspólny stan i layout
   Persystencja w localStorage.
   ========================================================== */

const SC_KEYS = {
  inv: 'sc-inventory-v1',
  coins: 'sc-coins-v1',
  user: 'sc-user-v2',
  bookmarks: 'sc-bookmarks-v1',
  notifSeen: 'sc-notif-seen-v1',
  msgSeen: 'sc-msg-seen-v1',
  memesVoted: 'sc-memes-voted-v1',
  memeScores: 'sc-meme-scores-v1',
};

const DEFAULT_INVENTORY = {
  food: [
    { id: 'kebab',   icon: '🌯', name: 'Kebab',   desc: 'Klasyk po pracy',    rarity: 'common',    count: 5, price: 15 },
    { id: 'pizza',   icon: '🍕', name: 'Pizza',   desc: 'Pepperoni XL',       rarity: 'common',    count: 3, price: 22 },
    { id: 'burger',  icon: '🍔', name: 'Burger',  desc: 'Z bekonem',          rarity: 'common',    count: 2, price: 18 },
    { id: 'sushi',   icon: '🍣', name: 'Sushi',   desc: 'Premium set',        rarity: 'rare',      count: 1, price: 85 },
    { id: 'pierogi', icon: '🥟', name: 'Pierogi', desc: 'Ruskie, babci',      rarity: 'rare',      count: 1, price: 25 },
    { id: 'lobster', icon: '🦞', name: 'Homar',   desc: 'Legendary feast',    rarity: 'legendary', count: 0, price: 250 },
  ],
  drinks: [
    { id: 'monster', icon: '🥤', name: 'Monster', desc: '+100% energy',       rarity: 'common',    count: 4, price: 12 },
    { id: 'cola',    icon: '🥤', name: 'Cola',    desc: 'Klasyka',            rarity: 'common',    count: 2, price: 8 },
    { id: 'beer',    icon: '🍺', name: 'Piwko',   desc: 'Po robocie',         rarity: 'common',    count: 1, price: 10 },
    { id: 'coffee',  icon: '☕', name: 'Kawa',    desc: 'Espresso',           rarity: 'common',    count: 1, price: 9 },
    { id: 'whisky',  icon: '🥃', name: 'Whisky',  desc: '12 Y.O.',            rarity: 'epic',      count: 0, price: 120 },
  ],
  items: [
    { id: 'trophy',  icon: '🏆', name: 'Puchar',        desc: 'Za dobry post',      rarity: 'common',    count: 3, price: 40 },
    { id: 'medal',   icon: '🥇', name: 'Złoty medal',   desc: 'Pierwsze miejsce',   rarity: 'rare',      count: 2, price: 65 },
    { id: 'gem',     icon: '💎', name: 'Diament',       desc: 'Najcenniejszy',      rarity: 'epic',      count: 1, price: 200 },
    { id: 'crown',   icon: '👑', name: 'Korona',        desc: 'Dla króla forum',    rarity: 'legendary', count: 0, price: 500 },
    { id: 'fire',    icon: '🔥', name: 'Płomień',       desc: 'Gorący post',        rarity: 'common',    count: 2, price: 18 },
    { id: 'star',    icon: '⭐', name: 'Gwiazda',       desc: 'Wyróżnienie',        rarity: 'common',    count: 4, price: 30 },
  ],
};

const SPREAD = 0.02;
const DEFAULT_COINS = 1000;

const DEFAULT_USER = {
  id: 'sieczka',
  name: 'Sieczka',
  handle: '@sieczka',
  email: 'tomix.max123@o2.pl',
  city: 'Łódź',
  bio: 'Dev Python/FastAPI. Budujemy SieczkaCity 2.0. Zawsze po kebsie.',
  avatarColor: 'linear-gradient(135deg,#ff7a59,#ff3d7f)',
  initials: 'SI',
  level: 67,
  rep: 1284,
  tier: 'Trusted',
  joined: '2011-03-18',
};

// Postaci do wszystkich modułów (profile + autorzy wątków)
const USERS = [
  { id: 'sieczka',      name: 'Sieczka',      initials: 'SI', color: 'linear-gradient(135deg,#ff7a59,#ff3d7f)', level: 67, rep: 1284, tier: 'Trusted', bio: 'Dev Py/FastAPI.', city: 'Łódź' },
  { id: 'kryptomaniak', name: 'kryptomaniak', initials: 'KM', color: 'linear-gradient(135deg,#22d3ee,#3b82f6)', level: 42, rep: 3412, tier: 'Legend',  bio: 'BTC/ETH od 2013.', city: 'Warszawa' },
  { id: 'docent_lodz',  name: 'docent_lodz',  initials: 'DL', color: 'linear-gradient(135deg,#10b981,#22d3ee)', level: 55, rep: 2108, tier: 'Veteran', bio: 'Łódzka PŁ, AI lab.', city: 'Łódź' },
  { id: 'pokefan_pl',   name: 'pokefan_pl',   initials: 'PP', color: 'linear-gradient(135deg,#eab308,#f97316)', level: 38, rep: 1456, tier: 'Veteran', bio: 'Charizard enjoyer.', city: 'Kraków' },
  { id: 'aniaKODER',    name: 'aniaKODER',    initials: 'AK', color: 'linear-gradient(135deg,#84cc16,#16a34a)', level: 49, rep: 1980, tier: 'Veteran', bio: 'Full-stack, Nextjs.', city: 'Gdańsk' },
  { id: 'Patryk89',     name: 'Patryk89',     initials: 'P8', color: 'linear-gradient(135deg,#f59e0b,#ef4444)', level: 28, rep: 512,  tier: 'Trusted', bio: 'PG Wrocław.', city: 'Wrocław' },
  { id: 'memelord2137', name: 'memelord2137', initials: 'M2', color: 'linear-gradient(135deg,#a855f7,#ec4899)', level: 73, rep: 1120, tier: 'Veteran', bio: 'Król Wojny na Memy.', city: 'Poznań' },
  { id: 'kawowa',       name: 'kawowa',       initials: 'KA', color: 'linear-gradient(135deg,#f97316,#eab308)', level: 31, rep: 688,  tier: 'Trusted', bio: 'Barista, tester Fintech.', city: 'Łódź' },
  { id: 'xNoob_',       name: 'xNoob_',       initials: 'XN', color: 'linear-gradient(135deg,#64748b,#0ea5e9)', level: 7,  rep: 14,   tier: 'Nowicjusz', bio: 'Ucze się nie klikać phishing.', city: '—' },
];

// --- Zakładki, powiadomienia, wiadomości, artykuły, grupy (statyczne seedy) ---
const ARTICLES = [
  { id: 'art-bitcoin', title: 'Bitcoin przebił 120 000 USD — analiza on-chain', author: 'kryptomaniak', date: '2026-04-22', read: 6, likes: 48, cat: 'Krypto',   excerpt: 'MVRV, realized cap i exchange outflow. Co naprawdę stoi za nową ATH.' },
  { id: 'art-supply',  title: 'Supply chain 2026 — mikroserwisy w logistyce',     author: 'docent_lodz',  date: '2026-04-20', read: 9, likes: 31, cat: 'Tech',     excerpt: 'Dlaczego port w Gdańsku stawia na Kafka + Rust.' },
  { id: 'art-singa',   title: 'Singapur wprowadza congestion pricing 2.0',        author: 'Patryk89',     date: '2026-04-19', read: 5, likes: 22, cat: 'Miasta',   excerpt: 'Algorytm dynamicznej ceny przejazdu w dzielnicach CBD.' },
  { id: 'art-fastapi', title: 'FastAPI + SSE — streaming odpowiedzi z LLM',       author: 'aniaKODER',    date: '2026-04-17', read: 7, likes: 66, cat: 'Dev',      excerpt: 'Kompletny tutorial: streaming tokenów gpt-4o-mini z backpressure.' },
  { id: 'art-nbp',     title: 'NBP obniża stopy do 4,75% — co z kredytami',       author: 'kawowa',       date: '2026-04-16', read: 4, likes: 18, cat: 'Finanse',  excerpt: 'Symulacja rat i wpływ na rynek nieruchomości w Łodzi.' },
  { id: 'art-lodz',    title: 'Łódź półmaraton 2026 — trasa i profil',            author: 'Sieczka',      date: '2026-04-14', read: 3, likes: 41, cat: 'Sport',    excerpt: 'Nowa trasa przez Manufakturę, profil wysokościowy i tipy.' },
  { id: 'art-disco',   title: 'Disco Elysium — wpływ na gry narracyjne',          author: 'memelord2137',  date: '2026-04-12', read: 8, likes: 53, cat: 'Gry',      excerpt: 'Dlaczego 2019 zmieniło pisanie dialogów w całej branży.' },
  { id: 'art-meme',    title: 'Historia mema pepe — od 4chan do NFT',             author: 'memelord2137', date: '2026-04-10', read: 6, likes: 29, cat: 'Kultura',  excerpt: 'Dekonstrukcja kulturowa jednego z najważniejszych memów ery.' },
];

const GROUPS = [
  { id: 'g-lodz',    name: 'Łódź mieszkańcy',    icon: '🏙️', members: 842, desc: 'Wydarzenia, tramwaje, piwo po robocie.' },
  { id: 'g-dev',     name: 'Dev PL',             icon: '💻', members: 1204, desc: 'Python, JS, Rust. Pytania, code review.' },
  { id: 'g-krypto',  name: 'Krypto',             icon: '₿',  members: 617, desc: 'BTC/ETH/alty. DYOR.' },
  { id: 'g-gry',     name: 'Gry i konsole',      icon: '🎮', members: 893, desc: 'Od Disco Elysium do Eldena.' },
  { id: 'g-sport',   name: 'Sport i bieganie',   icon: '🏃', members: 431, desc: 'Maratony, triathlony, wspinaczka.' },
  { id: 'g-meme',    name: 'Memy i absurd',      icon: '😂', members: 1572, desc: 'Najgorętsze memy dnia.' },
];

// Szablony wątków dla grup
const GROUP_THREADS = {
  'g-lodz': [
    { title: 'Remont Piotrkowskiej — czy ktoś wie do kiedy?', author: 'kawowa', replies: 34, time: '2h' },
    { title: 'Nowa linia tramwajowa 12 — opinie', author: 'docent_lodz', replies: 19, time: '5h' },
    { title: 'Polecany warsztat samochodowy Widzew', author: 'Patryk89', replies: 12, time: '1d' },
    { title: 'Kebab ranking 2026 — top 5 w mieście', author: 'Sieczka', replies: 87, time: '3h' },
  ],
  'g-dev': [
    { title: 'FastAPI + SSE czy WebSockets do chatu?', author: 'aniaKODER', replies: 42, time: '1h' },
    { title: 'Rust w prodzie — case study Dropboxa', author: 'docent_lodz', replies: 28, time: '6h' },
    { title: 'Pytanie o TypeScript generics', author: 'xNoob_', replies: 16, time: '4h' },
    { title: 'Deploy Next.js 14 na Hetznera — ile to kosztuje', author: 'Sieczka', replies: 24, time: '2d' },
  ],
  'g-krypto': [
    { title: 'BTC 120k — bierzemy zyski czy hodl?', author: 'kryptomaniak', replies: 156, time: '30m' },
    { title: 'Solana vs ETH L2 — gdzie lepsze fees', author: 'Patryk89', replies: 38, time: '4h' },
    { title: 'Najlepszy hardware wallet 2026', author: 'kawowa', replies: 22, time: '1d' },
  ],
  'g-gry': [
    { title: 'Disco Elysium 2 — leaks?', author: 'memelord2137', replies: 64, time: '2h' },
    { title: 'Steam Deck OLED — warto w 2026?', author: 'memelord2137', replies: 41, time: '8h' },
    { title: 'Polecane indyki pod Polską kawę', author: 'Sieczka', replies: 29, time: '1d' },
  ],
  'g-sport': [
    { title: 'Łódź półmaraton — ostatnie tygodnie planu', author: 'Sieczka', replies: 18, time: '3h' },
    { title: 'Jakie buty do 10k na asfalcie', author: 'kawowa', replies: 25, time: '5h' },
  ],
  'g-meme': [
    { title: 'Wojna na Memy Runda 7 — kto faworytem?', author: 'memelord2137', replies: 203, time: '12m' },
    { title: 'AI-generated czy autorskie — debata', author: 'aniaKODER', replies: 67, time: '2h' },
    { title: 'Najlepsze shitposty stycznia', author: 'pokefan_pl', replies: 44, time: '1d' },
  ],
};

const NOTIFICATIONS = [
  { type: 'reply',    from: 'kryptomaniak', text: 'odpowiedział w wątku: "BTC 120k — bierzemy zyski czy hodl?"', time: '15 min', icon: 'reply',     href: 'zakladki.html', unread: true },
  { type: 'reward',   from: 'aniaKODER',    text: 'dała Ci 🏆 Puchar za post o FastAPI', time: '1 h',  icon: 'trophy',    href: 'index.html',    unread: true },
  { type: 'bookmark', from: 'system',       text: 'Wątek z Twoich zakładek "Kebab ranking 2026" ma 3 nowe odpowiedzi', time: '2 h', icon: 'bookmark', href: 'zakladki.html', unread: true },
  { type: 'mention',  from: 'memelord2137', text: 'wspomniał(-a) o Tobie w "Wojna na Memy Runda 7"', time: '3 h', icon: 'at-sign',  href: 'memy.html',     unread: false },
  { type: 'follow',   from: 'kawowa',       text: 'obserwuje teraz Twój profil', time: '5 h', icon: 'user-plus', href: 'profil.html?u=sieczka', unread: false },
  { type: 'reply',    from: 'docent_lodz',  text: 'skomentował(-a) Twój artykuł "Łódź półmaraton 2026"', time: '8 h', icon: 'message-circle', href: 'artykuly.html', unread: false },
  { type: 'reward',   from: 'Patryk89',     text: 'postawił Ci 🌯 Kebab za odpowiedź w "Remont Piotrkowskiej"', time: '12 h', icon: 'utensils',  href: 'index.html', unread: false },
  { type: 'system',   from: 'system',       text: 'Zdobyłeś poziom 67! +150 SC w portfelu.', time: '1 d', icon: 'star',     href: 'profil.html?u=sieczka', unread: false },
];

const CONVERSATIONS = [
  {
    id: 'c-ania', with: 'aniaKODER',
    messages: [
      { from: 'aniaKODER', text: 'Siemka, widziałam Twój post o FastAPI SSE 🔥', time: '21:44' },
      { from: 'sieczka',   text: 'Dzięki! Szykuję follow-up o backpressure.', time: '21:45' },
      { from: 'aniaKODER', text: 'Wbijaj też do grupy Dev PL, tam chcę odpalić review tygodnia.', time: '21:46' },
    ],
    unread: 2,
  },
  {
    id: 'c-krypto', with: 'kryptomaniak',
    messages: [
      { from: 'kryptomaniak', text: 'BTC hold czy take profit? Co myślisz?', time: '20:12' },
      { from: 'sieczka',      text: 'Trzymam połowę. Reszta na re-entry po korekcie.', time: '20:15' },
      { from: 'kryptomaniak', text: 'Sensowne. Daj znać jak coś kupisz na spadkach.', time: '20:17' },
    ],
    unread: 1,
  },
  {
    id: 'c-docent', with: 'docent_lodz',
    messages: [
      { from: 'docent_lodz', text: 'Można Cię prosić o code review PR #412?', time: 'wczoraj' },
      { from: 'sieczka',     text: 'Jutro z rana, spoko.', time: 'wczoraj' },
    ],
    unread: 0,
  },
  {
    id: 'c-meme', with: 'memelord2137',
    messages: [
      { from: 'memelord2137', text: 'Wrzuciłem nowego mema, oceń 😎', time: '18:30' },
      { from: 'sieczka',      text: 'Bangery lecą 🔥', time: '18:32' },
    ],
    unread: 0,
  },
];

// Memy (20 sztuk) — id, autor, tytuł, paleta (do SVG)
const MEMES = Array.from({ length: 20 }, (_, i) => {
  const authors = ['memelord2137','pokefan_pl','aniaKODER','Patryk89','kawowa','Sieczka','docent_lodz','xNoob_'];
  const titles = [
    'Kiedy kod działa za pierwszym razem','Ja vs deadline w piątek','Stack Overflow down','Mój commit na prod','Poniedziałek 8:00',
    'Lint errors w PR','Kebab po treningu','DevOps w piątek o 17:00','Reviewer merge bez komentarza','Deploy przed weekendem',
    'Tailwind vs CSS','Gdy git push --force działa','Kawa po niewyspanej','CI build 20 min','TypeScript w 2026',
    'Meme o memach','Kawa a mózg','Gdy debugger kłamie','Standup 9:00','5 minut do deadlinu',
  ];
  const palettes = [
    ['#ff7a59','#ff3d7f'],['#22d3ee','#3b82f6'],['#84cc16','#16a34a'],['#eab308','#f97316'],['#a855f7','#ec4899'],
    ['#06b6d4','#0ea5e9'],['#fb923c','#f43f5e'],['#00ff41','#39ff14'],['#ff71ce','#01cdfe'],['#f59e0b','#eab308'],
  ];
  return {
    id: 'm' + (i + 1),
    title: titles[i % titles.length],
    author: authors[i % authors.length],
    palette: palettes[i % palettes.length],
    shape: ['circle','triangle','square','cross','star'][i % 5],
    emoji: ['😂','🔥','💀','🤡','👀','🤔','😎','🥲','🫠','🧠','🌯','🚀','🎯','⚡','🤖','👑','💥','📈','🥶','😤'][i % 20],
  };
});

// --- Load/save ------------------------------------------------------
function loadJson(key, fallback) {
  try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; }
  catch (e) { return fallback; }
}
function saveJson(key, val) { localStorage.setItem(key, JSON.stringify(val)); }

function loadInventory() {
  const raw = loadJson(SC_KEYS.inv, null);
  const merged = structuredClone(DEFAULT_INVENTORY);
  if (raw) {
    for (const cat of Object.keys(merged)) {
      merged[cat] = merged[cat].map(def => {
        const saved = (raw[cat] || []).find(s => s.id === def.id);
        return saved ? { ...def, count: saved.count } : def;
      });
    }
  }
  return merged;
}
function saveInventory() {
  const slim = {};
  for (const cat of Object.keys(window.INVENTORY)) {
    slim[cat] = window.INVENTORY[cat].map(i => ({ id: i.id, count: i.count }));
  }
  saveJson(SC_KEYS.inv, slim);
}
function loadCoins() {
  const raw = localStorage.getItem(SC_KEYS.coins);
  const n = raw === null ? DEFAULT_COINS : parseFloat(raw);
  return Number.isFinite(n) ? n : DEFAULT_COINS;
}
function saveCoins() { localStorage.setItem(SC_KEYS.coins, String(window.SIECZKACOINS)); }

function loadUser() {
  const saved = loadJson(SC_KEYS.user, null);
  return saved ? { ...DEFAULT_USER, ...saved } : { ...DEFAULT_USER };
}
function saveUser() { saveJson(SC_KEYS.user, window.SC_USER); }

// --- Ceny -----------------------------------------------------------
function buyPrice(base)  { return Math.round(base * (1 + SPREAD / 2) * 100) / 100; }
function sellPrice(base) { return Math.round(base * (1 - SPREAD / 2) * 100) / 100; }
function formatSC(v) { return v.toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' SC'; }

function findItem(id) {
  for (const cat of Object.keys(window.INVENTORY)) {
    const it = window.INVENTORY[cat].find(i => i.id === id);
    if (it) return { item: it, cat };
  }
  return null;
}
function buyItem(id, qty = 1) {
  const f = findItem(id); if (!f) return { ok: false, msg: 'Nie znaleziono' };
  const cost = +(buyPrice(f.item.price) * qty).toFixed(2);
  if (window.SIECZKACOINS < cost) return { ok: false, msg: 'Za mało SieczkaCoinów' };
  window.SIECZKACOINS = +(window.SIECZKACOINS - cost).toFixed(2);
  f.item.count += qty; saveCoins(); saveInventory();
  return { ok: true, msg: `Kupiono ${qty}× ${f.item.name}`, cost, item: f.item };
}
function sellItem(id, qty = 1) {
  const f = findItem(id); if (!f) return { ok: false, msg: 'Nie znaleziono' };
  if (f.item.count < qty) return { ok: false, msg: 'Nie masz tego przedmiotu' };
  const gain = +(sellPrice(f.item.price) * qty).toFixed(2);
  f.item.count -= qty; window.SIECZKACOINS = +(window.SIECZKACOINS + gain).toFixed(2);
  saveCoins(); saveInventory();
  return { ok: true, msg: `Sprzedano ${qty}× ${f.item.name}`, gain, item: f.item };
}

// --- Zakładki -------------------------------------------------------
function getBookmarks() { return loadJson(SC_KEYS.bookmarks, []); }
function toggleBookmark(obj) {
  const list = getBookmarks();
  const i = list.findIndex(b => b.id === obj.id);
  if (i >= 0) { list.splice(i, 1); saveJson(SC_KEYS.bookmarks, list); return false; }
  list.unshift({ ...obj, savedAt: new Date().toISOString() });
  saveJson(SC_KEYS.bookmarks, list);
  return true;
}
function isBookmarked(id) { return getBookmarks().some(b => b.id === id); }

// --- Meme voting ----------------------------------------------------
function getMemeScores() {
  const raw = loadJson(SC_KEYS.memeScores, null);
  if (raw) return raw;
  // zainicjuj losowe wyniki
  const init = {};
  for (const m of MEMES) init[m.id] = { wins: Math.floor(Math.random() * 30) + 5, losses: Math.floor(Math.random() * 30) + 5 };
  saveJson(SC_KEYS.memeScores, init);
  return init;
}
function voteMeme(winnerId, loserId) {
  const s = getMemeScores();
  s[winnerId].wins = (s[winnerId].wins || 0) + 1;
  s[loserId].losses = (s[loserId].losses || 0) + 1;
  saveJson(SC_KEYS.memeScores, s);
}

// --- User lookup ----------------------------------------------------
function getUser(id) {
  if (id === window.SC_USER.id) return { ...window.SC_USER, initials: window.SC_USER.initials, color: window.SC_USER.avatarColor };
  return USERS.find(u => u.id === id) || USERS[0];
}

// --- TOAST ----------------------------------------------------------
function showToast(title, sub, tone) {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
  t.className = 'toast' + (tone ? ' ' + tone : '');
  const parts = title.split(' ');
  t.innerHTML = `<span class="toast-icon">${parts[0]}</span><div><div>${parts.slice(1).join(' ')}</div>${sub ? `<div style="font-size:11px;color:var(--text-dim);font-weight:500;">${sub}</div>` : ''}</div>`;
  t.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove('show'), 2200);
}
window.showToast = showToast;

// --- Motyw -----------------------------------------------------------
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('sc-theme', t);
  document.querySelectorAll('.tp-swatch').forEach(s => s.classList.toggle('active', s.dataset.themeSet === t));
}
function initTheme() { document.documentElement.setAttribute('data-theme', localStorage.getItem('sc-theme') || 'forest'); }
initTheme();
window.applyTheme = applyTheme;

// --- Coin chip -------------------------------------------------------
function renderCoinChip() {
  const el = document.getElementById('sc-coin-chip');
  if (!el) return;
  el.innerHTML = `
    <span class="sc-coin-icon">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/>
      </svg>
    </span>
    <span class="sc-coin-amount">${window.SIECZKACOINS.toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
    <span class="sc-coin-unit">SC</span>`;
}

// --- LAYOUT: banner + topbar (wspólny) ------------------------------
const NAV_LINKS = [
  { key: 'start',  label: 'Start',      icon: 'home',          page: 'index.html', root: true },
  { key: 'forum',  label: 'Forum',      icon: 'message-square', page: 'index.html', root: true },
  { key: 'art',    label: 'Artykuły',   icon: 'book-open',      page: 'artykuly.html' },
  { key: 'grupy',  label: 'Grupy',      icon: 'users',          page: 'grupy.html' },
  { key: 'memy',   label: 'Memy',       icon: 'swords',         page: 'memy.html' },
  { key: 'gielda', label: 'Giełda',     icon: 'trending-up',    page: 'gielda.html' },
  { key: 'ranking',label: 'Ranking',    icon: 'bar-chart-3',    page: 'ranking.html' },
];

function isPagesView() {
  return location.pathname.replace(/\\/g, '/').includes('/pages/');
}

function pageHref(page, rootPage = false) {
  if (rootPage) return isPagesView() ? '../' + page : page;
  return isPagesView() ? page : 'pages/' + page;
}

function renderBannerAndNav(activeKey) {
  const host = document.getElementById('sc-layout');
  if (!host) return;
  const unreadNotif = NOTIFICATIONS.filter(n => n.unread).length;
  const unreadMsg = CONVERSATIONS.reduce((s, c) => s + c.unread, 0);
  const profileHref = pageHref('profil.html') + '?u=' + encodeURIComponent(window.SC_USER.id);
  host.innerHTML = `
  <a href="${pageHref('index.html', true)}" class="site-banner" aria-label="SieczkaCity — Razem lepiej">
    <svg viewBox="0 0 1600 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="banner-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--bg)"/><stop offset="100%" stop-color="var(--surface)"/>
        </linearGradient>
        <radialGradient id="banner-glow" cx="50%" cy="60%" r="60%">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.22"/>
          <stop offset="60%" stop-color="var(--accent)" stop-opacity="0.05"/>
          <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
        </radialGradient>
        <filter id="banner-text-glow" x="-5%" y="-20%" width="110%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <rect x="0" y="0" width="1600" height="240" fill="url(#banner-bg)"/>
      <rect x="0" y="0" width="1600" height="240" fill="url(#banner-glow)"/>
      <g>
        <rect class="banner-building-dark" x="0" y="140" width="90" height="100"/>
        <rect class="banner-building" x="70" y="110" width="70" height="130"/>
        <rect class="banner-building-dark" x="130" y="70" width="55" height="170"/>
        <polygon class="banner-building-dark" points="155,70 170,50 185,70"/>
        <rect class="banner-building" x="180" y="130" width="80" height="110"/>
        <rect class="banner-building-dark" x="250" y="100" width="60" height="140"/>
        <rect class="banner-building" x="300" y="150" width="75" height="90"/>
        <rect class="banner-building-dark" x="365" y="120" width="50" height="120"/>
        <rect class="banner-window" x="85" y="125" width="6" height="6"/>
        <rect class="banner-window" x="145" y="95" width="6" height="6"/>
        <rect class="banner-window" x="145" y="125" width="6" height="6"/>
        <rect class="banner-window" x="195" y="150" width="6" height="6"/>
      </g>
      <g>
        <rect class="banner-building" x="1200" y="130" width="70" height="110"/>
        <rect class="banner-building-dark" x="1260" y="95" width="55" height="145"/>
        <rect class="banner-building" x="1310" y="140" width="60" height="100"/>
        <rect class="banner-building-dark" x="1365" y="60" width="70" height="180"/>
        <polygon class="banner-building-dark" points="1365,60 1400,20 1435,60"/>
        <rect class="banner-building" x="1430" y="110" width="60" height="130"/>
        <rect class="banner-building-dark" x="1485" y="150" width="55" height="90"/>
        <rect class="banner-building" x="1535" y="125" width="65" height="115"/>
        <rect class="banner-window" x="1275" y="110" width="6" height="6"/>
        <rect class="banner-window" x="1380" y="85" width="6" height="6"/>
        <rect class="banner-window" x="1445" y="125" width="6" height="6"/>
      </g>
      <text x="800" y="130" text-anchor="middle" filter="url(#banner-text-glow)">
        <tspan class="banner-title-main">SIECZKA</tspan><tspan class="banner-title-sub" dx="2">City</tspan>
      </text>
      <text x="800" y="185" text-anchor="middle" class="banner-tagline">Razem lepiej...</text>
    </svg>
  </a>

  <nav class="topnav">
    <a href="${pageHref('index.html', true)}" class="logo">
      <div class="logo-mark">S</div>
      SieczkaCity<span class="v">2.0</span>
    </a>
    <div class="topnav-links">
      ${NAV_LINKS.map(l => `<a href="${pageHref(l.page, l.root)}" class="topnav-link ${l.key === activeKey ? 'active' : ''}"><i data-lucide="${l.icon}"></i> ${l.label}</a>`).join('')}
    </div>
    <div class="nav-actions">
      <a href="${pageHref('gielda.html')}" class="sc-coin-chip" id="sc-coin-chip" title="SieczkaCoiny"></a>
      <a href="${pageHref('wiadomosci.html')}" class="icon-btn" title="Wiadomości"><i data-lucide="mail"></i>${unreadMsg ? `<span class="badge-dot">${unreadMsg}</span>` : ''}</a>
      <a href="${pageHref('powiadomienia.html')}" class="icon-btn" title="Powiadomienia"><i data-lucide="bell"></i>${unreadNotif ? `<span class="badge-dot">${unreadNotif}</span>` : ''}</a>
      <a href="${pageHref('zakladki.html')}" class="icon-btn" title="Zakładki"><i data-lucide="bookmark"></i></a>
      <a href="${pageHref('ustawienia.html')}" class="icon-btn" title="Ustawienia"><i data-lucide="settings"></i></a>
      <div class="theme-picker-wrap">
        <button class="icon-btn" id="theme-toggle" title="Motyw"><i data-lucide="palette"></i></button>
        <div class="theme-picker" id="theme-picker">
          <div class="tp-header">Motyw kolorystyczny</div>
          <div class="tp-grid">
            <button class="tp-swatch" data-theme-set="forest" style="--sw1:#16a34a;--sw2:#84cc16;--swbg:#07120d;"><span></span><em>Forest</em></button>
            <button class="tp-swatch" data-theme-set="violet" style="--sw1:#7c5cff;--sw2:#22d3ee;--swbg:#0b0d12;"><span></span><em>Violet</em></button>
            <button class="tp-swatch" data-theme-set="matrix" style="--sw1:#00ff41;--sw2:#39ff14;--swbg:#000;"><span></span><em>Matrix</em></button>
            <button class="tp-swatch" data-theme-set="cosmos" style="--sw1:#a855f7;--sw2:#ec4899;--swbg:#050816;"><span></span><em>Cosmos</em></button>
            <button class="tp-swatch" data-theme-set="y2k" style="--sw1:#ff71ce;--sw2:#01cdfe;--swbg:#1a0b2e;"><span></span><em>Y2K</em></button>
            <button class="tp-swatch" data-theme-set="sakura" style="--sw1:#e95464;--sw2:#f2b84b;--swbg:#140d12;"><span></span><em>Sakura</em></button>
            <button class="tp-swatch" data-theme-set="mexico" style="--sw1:#e63946;--sw2:#f4a261;--swbg:#0d1a10;"><span></span><em>Mexico</em></button>
            <button class="tp-swatch" data-theme-set="ocean" style="--sw1:#06b6d4;--sw2:#3b82f6;--swbg:#061326;"><span></span><em>Ocean</em></button>
            <button class="tp-swatch" data-theme-set="cyberpunk" style="--sw1:#ff0080;--sw2:#00fff0;--swbg:#0a0014;"><span></span><em>Cyberpunk</em></button>
            <button class="tp-swatch" data-theme-set="nord" style="--sw1:#88c0d0;--sw2:#81a1c1;--swbg:#2e3440;"><span></span><em>Nord</em></button>
            <button class="tp-swatch" data-theme-set="amber" style="--sw1:#f59e0b;--sw2:#eab308;--swbg:#140d06;"><span></span><em>Amber</em></button>
            <button class="tp-swatch" data-theme-set="slate" style="--sw1:#0ea5e9;--sw2:#14b8a6;--swbg:#0f172a;"><span></span><em>Slate</em></button>
          </div>
        </div>
      </div>
      <a href="${profileHref}" class="avatar" style="background:${window.SC_USER.avatarColor};" title="Mój profil">${window.SC_USER.initials}</a>
    </div>
  </nav>`;

  renderCoinChip();
  if (window.lucide) lucide.createIcons();

  // Theme picker
  const pickerWrap = document.querySelector('.theme-picker-wrap');
  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', (e) => { e.stopPropagation(); pickerWrap.classList.toggle('open'); });
    document.querySelectorAll('.tp-swatch').forEach(sw => sw.addEventListener('click', (e) => {
      e.stopPropagation(); applyTheme(sw.dataset.themeSet);
      setTimeout(() => pickerWrap.classList.remove('open'), 200);
    }));
    document.addEventListener('click', (e) => {
      if (!pickerWrap.contains(e.target)) pickerWrap.classList.remove('open');
    });
  }
  applyTheme(document.documentElement.getAttribute('data-theme'));
}

// --- Init globals ---------------------------------------------------
window.INVENTORY = loadInventory();
window.SIECZKACOINS = loadCoins();
window.SC_USER = loadUser();

window.SC = {
  INVENTORY: window.INVENTORY,
  USERS, ARTICLES, GROUPS, GROUP_THREADS, NOTIFICATIONS, CONVERSATIONS, MEMES,
  SPREAD,
  buyPrice, sellPrice, formatSC, buyItem, sellItem, findItem,
  saveInventory, saveCoins, saveUser,
  renderCoinChip, renderBannerAndNav, showToast,
  getBookmarks, toggleBookmark, isBookmarked,
  getMemeScores, voteMeme, getUser,
};

// ==================== MARKDOWN EDITOR ====================
window.SC = window.SC || {};

const POPULAR_EMOJIS = [
  '😂','🔥','🌯','🍕','🍔','💀','🚀','❤️','👍','👀',
  '🤔','😎','🥲','🧠','⚡','🎯','💥','📈','🥶','😤','🍺','🏆','⭐','💎'
];

function createMarkdownEditor(textareaId, options = {}) {
  const defaults = {
    spellChecker: false,
    placeholder: "Napisz coś ciekawego... Markdown jest w pełni wspierany",
    status: ['lines', 'words', 'cursor'],
    maxLength: options.maxLength || 5000,           // elastyczny limit znaków
    toolbar: [
      "bold", "italic", "heading", "|",
      "quote", "unordered-list", "ordered-list", "|",
      "link", "image", "table", "|",
      {
        name: "youtube",
        action: function(editor) {
          const url = prompt("Wklej link do YouTube lub ID filmu:");
          if (!url) return;
          const videoId = url.includes("youtu") 
            ? url.split("v=")[1]?.split("&")[0] || url.split("/").pop()
            : url;
          editor.codemirror.replaceSelection(`[youtube]${videoId}[/youtube]`);
        },
        className: "fa fa-youtube-play",
        title: "Wstaw film z YouTube"
      },
      {
        name: "emoji",
        action: function(editor) {
          showEmojiPicker(editor);
        },
        className: "fa fa-smile-o",
        title: "Emotikony"
      },
      "|", "preview", "side-by-side", "fullscreen"
    ],
    previewRender: function(plainText) {
      // Wsparcie dla [img]url[/img] i [youtube]id[/youtube]
      let html = marked.parse(plainText);
      html = html.replace(/\[img\](.*?)\[\/img\]/g, '<img src="$1" style="max-width:100%;border-radius:12px;">');
      html = html.replace(/\[youtube\](.*?)\[\/youtube\]/g, 
        '<iframe width="100%" height="420" src="https://www.youtube.com/embed/$1" frameborder="0" allowfullscreen></iframe>');
      return html;
    }
  };

  const editor = new EasyMDE({ ...defaults, ...options, element: document.getElementById(textareaId) });
  return editor;
}

function showEmojiPicker(editor) {
  let picker = document.getElementById('sc-emoji-picker');
  if (!picker) {
    picker = document.createElement('div');
    picker.id = 'sc-emoji-picker';
    picker.style.cssText = 'position:absolute;background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:12px;box-shadow:0 20px 40px rgba(0,0,0,0.4);display:grid;grid-template-columns:repeat(7,1fr);gap:8px;z-index:10000;';
    document.body.appendChild(picker);

    POPULAR_EMOJIS.forEach(emoji => {
      const btn = document.createElement('button');
      btn.textContent = emoji;
      btn.style.cssText = 'font-size:28px;background:none;border:none;cursor:pointer;padding:4px;border-radius:8px;';
      btn.onclick = () => {
        editor.codemirror.replaceSelection(emoji);
        picker.style.display = 'none';
      };
      picker.appendChild(btn);
    });
  }

  // pozycjonowanie pod przyciskiem
  const cm = editor.codemirror;
  const coords = cm.cursorCoords();
  picker.style.top = (coords.bottom + window.scrollY + 10) + 'px';
  picker.style.left = (coords.left + window.scrollX) + 'px';
  picker.style.display = picker.style.display === 'grid' ? 'none' : 'grid';
}

// Eksport do globalnego SC
window.SC.createMarkdownEditor = createMarkdownEditor;
window.SC.showEmojiPicker = showEmojiPicker;