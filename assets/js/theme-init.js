/* Runs in <head>, before first paint.
   Same storage keys as portfolio, so choices carry over. */

/* Language switch: enabled */
window.LANG_SWITCH_ENABLED = true;

(function () {
  try {
    var t = localStorage.getItem('acscicomp-theme');
    if (t) document.documentElement.setAttribute('data-theme', t);
    if (window.LANG_SWITCH_ENABLED) {
      var l = localStorage.getItem('acscicomp-lang');
      if (l) document.documentElement.setAttribute('lang', l);
      /* The HTML ships in English: if another language is saved, keep the page
         hidden until main.js swaps the texts, so it never paints English first
         and then jumps. Safety net: show it anyway after 3 s. */
      if (l && l !== 'en') {
        document.documentElement.classList.add('i18n-pending');
        setTimeout(function () { document.documentElement.classList.remove('i18n-pending'); }, 3000);
      }
    }
  } catch (e) {}
  /* No saved theme: follow the system setting right away (same rule main.js applies),
     so a light-mode visitor does not see the dark default first and then a colour flash. */
  try {
    var cur = document.documentElement.getAttribute('data-theme');
    if (!cur || cur === 'auto') {
      document.documentElement.setAttribute('data-theme',
        window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    }
  } catch (e) {}
})();
