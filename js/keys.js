// Site-wide keyboard shortcuts, like hledger-web's where they apply (installed via book.toml's additional-js):
// s toggles the sidebar, f or / finds (focuses the search field), t opens the theme menu, h or ? toggles the help,
// and the data-key links of theme/index.hbs follow their keys: 1 home, 2 site changes, r repo, e edit this page.
// mdbook's own keys still work: left and right arrows step through pages, Escape closes things.
// The keys do nothing while typing in a field, in an asciinema player, or with Ctrl, Alt or Cmd; while the help is open, only h, ? and Escape work.
// This listens before mdbook's handlers (which use s for search), and stops them seeing the keys it uses.
(function () {
  function click(id) {
    const el = document.getElementById(id);
    if (el) el.click();
    return !!el;
  }

  // Show the search field if needed, and select its text, as mdbook's search button and / key do.
  function find() {
    const wrapper = document.getElementById('mdbook-search-wrapper');
    const bar = document.getElementById('mdbook-searchbar');
    if (!wrapper || !bar) return false;
    if (wrapper.classList.contains('hidden')) return click('mdbook-search-toggle');
    window.scrollTo(0, 0);
    bar.select();
    return true;
  }

  // mdbook's help opens with ? and closes with Escape (both handled on document); these send it those keys.
  // Dispatched from body, not document, because mdbook's book.js reads the event target's classList.
  function helpSend(key) {
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: key, bubbles: true, cancelable: true }));
    return true;
  }

  // Keys that follow the menu bar's links with a matching data-key.
  const LINK_KEYS = ['1', '2', 'r', 'e'];

  window.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable], .ap-wrapper')) return;
    const help = document.getElementById('mdbook-help-container');
    const helpOpen = !!help && getComputedStyle(help).display !== 'none';
    let done = false;
    if (e.key === 'h' || e.key === '?') {
      if (helpOpen) done = helpSend('Escape');
      else if (e.key === 'h') done = helpSend('?');
      else return;  // mdbook opens it
    } else if (helpOpen) {
      return;
    } else if (e.key === 's') {
      done = click('mdbook-sidebar-toggle');
    } else if (e.key === 't') {
      done = click('mdbook-theme-toggle');
    } else if (e.key === 'f' || e.key === '/') {
      done = find();
    } else if (LINK_KEYS.includes(e.key)) {
      const link = document.querySelector('a[data-key="' + e.key + '"]');
      if (link) { link.click(); done = true; }
    }
    if (done) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);
})();
