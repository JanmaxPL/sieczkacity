// Legacy bundle placeholder.
// The index page now loads smaller scripts directly, in this order:
// ui.js, theme-picker.js, mini-chat.js, sc-test.js, mem-score.js,
// thread-links.js, rewards-inventory.js, bookmarks.js, views.js.
// Keep shared.js loaded before these files because they depend on window.SC,
// window.INVENTORY, window.SIECZKACOINS and window.SC_USER.
