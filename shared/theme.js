/* Site-wide light/dark theme.
   Load in <head>, after the stylesheets, so the saved theme is applied before the
   page paints. It shares the Lesion Atlas's storage key ('mla-theme'), so one choice
   covers the hub, every block, Live Session, the OMM explorer and the atlas. Light is
   the default, as in the atlas. Once the page has loaded it adds a ◐ button to the
   right end of the top bar, and a change made in one tab reaches any other open tab. */
(function () {
  var KEY = 'mla-theme';
  var root = document.documentElement;

  function saved() {
    try { return localStorage.getItem(KEY) === 'dark' ? 'dark' : 'light'; }
    catch (e) { return 'light'; }
  }
  function label(btn) {
    var dark = root.getAttribute('data-theme') === 'dark';
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.title = dark ? 'Light mode' : 'Dark mode';
  }
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var btn = document.getElementById('themeToggle');
    if (btn) label(btn);
  }

  apply(saved());

  // Pages that use shared/style.css need IBM Plex. Loading it from theme.js, instead of
  // an @import inside style.css, lets it start with the other files and does not block
  // the first paint: the preload becomes a stylesheet when it arrives (display=swap).
  // The hub and the atlas already load these faces themselves.
  if (document.querySelector('link[rel="stylesheet"][href$="style.css"]') &&
      !document.querySelector('link[href*="fonts.googleapis.com/css2"]')) {
    function preconnect(href, cross) {
      if (document.querySelector('link[rel="preconnect"][href="' + href + '"]')) return;
      var p = document.createElement('link');
      p.rel = 'preconnect';
      p.href = href;
      if (cross) p.crossOrigin = 'anonymous';
      document.head.appendChild(p);
    }
    preconnect('https://fonts.googleapis.com', false);
    preconnect('https://fonts.gstatic.com', true);
    var fl = document.createElement('link');
    fl.rel = 'preload';
    fl.as = 'style';
    // optional: if the faces are not already cached they are not swapped in on this
    // view, so a slow first load stays on the system font instead of jumping when
    // Plex arrives. A later visit uses the cached faces with no shift.
    fl.href = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@600&display=optional';
    fl.onload = function () { this.onload = null; this.rel = 'stylesheet'; };
    document.head.appendChild(fl);
  }

  window.addEventListener('storage', function (e) {
    if (e.key === KEY) apply(saved());
  });

  function addButton() {
    var bar = document.querySelector('.topbar-inner');
    if (!bar || document.getElementById('themeToggle')) return;
    var actions = document.createElement('span');
    actions.className = 'topbar-actions';
    // Keep the block pages' Home button beside the toggle, on the right.
    var home = document.getElementById('homeBtn');
    if (home && home.parentNode === bar) actions.appendChild(home);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'themeToggle';
    btn.className = 'theme-btn';
    btn.textContent = '◐';
    label(btn);
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem(KEY, next); } catch (e) { /* non-fatal */ }
    });
    actions.appendChild(btn);
    bar.appendChild(actions);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton);
  else addButton();

  // Offline support: every page that loads this file registers the site-wide
  // service worker (sw.js, at the site root next to index.html). It keeps a
  // copy of each page you open so the hub, the atlas and any block you have
  // opened before still work without signal. On a block page it waits for the
  // block's questions first (shared/app.js sets window.QBANK_SW_AFTER, m66), so
  // on a first visit its install does not compete with them for a slow signal.
  var me = document.currentScript && document.currentScript.src;
  if (me && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () {
      Promise.resolve(window.QBANK_SW_AFTER).then(function () {
        return navigator.serviceWorker.register(new URL('../sw.js', me).href, { scope: new URL('../', me).href });
      }).catch(function () { /* offline support is optional */ });
    });
  }
})();
