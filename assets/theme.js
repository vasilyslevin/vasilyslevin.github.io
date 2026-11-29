/* Wires the one header appearance control. The inline script in each page head
   has already resolved site_theme and painted the first frame, so this file
   never re-derives the theme from the operating system and never flashes. */
(function () {
  var root = document.documentElement;
  var KEY = 'site_theme';
  var META = { light: '#ffffff', amoled: '#000000' };

  function paint(theme) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', META[theme] || META.light);
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].setAttribute('aria-pressed', theme === 'amoled' ? 'true' : 'false');
      buttons[i].setAttribute('aria-label', theme === 'amoled' ? 'Switch to Light' : 'Switch to AMOLED Dark');
      buttons[i].setAttribute('title', 'Light / AMOLED Dark');
    }
  }

  var current = root.getAttribute('data-theme') === 'amoled' ? 'amoled' : 'light';
  paint(current);

  var buttons = document.querySelectorAll('[data-theme-toggle]');
  for (var i = 0; i < buttons.length; i += 1) {
    buttons[i].addEventListener('click', function () {
      current = current === 'amoled' ? 'light' : 'amoled';
      try {
        localStorage.setItem(KEY, current);
      } catch (error) {
        // A locked-down browser keeps the choice for this page only.
      }
      paint(current);
    });
  }
})();
