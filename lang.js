// Shows the page in Portuguese or English. Elements carry lang="pt" / lang="en"; the choice is remembered.
(function () {
  var asked = new URLSearchParams(location.search).get('lang'); // the app opens pages in its own language
  if (asked === 'pt' || asked === 'en') localStorage.setItem('zanvo-lang', asked);
  var saved = localStorage.getItem('zanvo-lang');
  var lang = saved || ((navigator.language || 'pt').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en');
  window.zanvoLang = function () { return lang; };
  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('main [lang], footer [lang], header [lang]').forEach(function (el) { el.hidden = el.getAttribute('lang') !== lang; });
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    var t = document.querySelector('meta[name="title-' + lang + '"]');
    if (t) document.title = t.content;
    document.dispatchEvent(new Event('zanvo-lang'));
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { lang = b.dataset.lang; localStorage.setItem('zanvo-lang', lang); apply(); });
    });
    apply();
  });
})();
