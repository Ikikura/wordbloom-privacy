// Picks the language of the page: the link's #en or #es, otherwise the browser's. Nothing is stored or sent.
(function () {
  var root = document.documentElement;
  function pick() {
    var hash = location.hash.replace('#', '');
    if (hash === 'en' || hash === 'es') return hash;
    var browser = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return browser === 'es' ? 'es' : 'en';
  }
  function apply() {
    var lang = pick();
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    document.title = lang === 'es'
      ? 'Política de privacidad de WordBloom · Novaro Games'
      : 'WordBloom privacy policy · Novaro Games';
  }
  window.addEventListener('hashchange', apply);
  apply();
})();
