/* Language switch for the portfolio page.
   English is the default in the HTML, so the page still reads correctly
   with JavaScript turned off. */
(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('langToggle');
  var KEY = 'mar-portfolio-lang';

  function apply(lang) {
    var isAr = lang === 'ar';
    root.setAttribute('data-lang', isAr ? 'ar' : 'en');
    root.setAttribute('lang', isAr ? 'ar' : 'en');
    root.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    if (toggle) {
      toggle.textContent = isAr ? 'EN' : 'العربية';
      toggle.setAttribute('aria-label', isAr ? 'Switch to English' : 'التبديل إلى العربية');
    }
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  apply(saved === 'ar' ? 'ar' : 'en');

  if (toggle) {
    toggle.addEventListener('click', function () {
      apply(root.getAttribute('data-lang') === 'ar' ? 'en' : 'ar');
      try { localStorage.setItem(KEY, root.getAttribute('data-lang')); } catch (e) {}
    });
  }

  var year = document.getElementById('year');
  if (year) { year.textContent = new Date().getFullYear(); }
})();
