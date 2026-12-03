(function () {
  var root = document.documentElement;
  var btn = document.getElementById('lang');
  var texts = document.querySelectorAll('[data-en]');
  var imgs = document.querySelectorAll('[data-en-alt]');

  texts.forEach(function (el) { el.dataset.fr = el.textContent; });
  imgs.forEach(function (el) { el.dataset.frAlt = el.alt; });

  function setLang(lang) {
    var en = lang === 'en';
    texts.forEach(function (el) { el.textContent = en ? el.dataset.en : el.dataset.fr; });
    imgs.forEach(function (el) { el.alt = en ? el.dataset.enAlt : el.dataset.frAlt; });
    root.lang = en ? 'en' : 'fr';
    btn.textContent = en ? 'FR' : 'EN';
    var label = en ? 'Passer en français' : 'Switch to English';
    btn.setAttribute('aria-label', label);
    btn.title = label;
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  btn.addEventListener('click', function () {
    setLang(root.lang === 'fr' ? 'en' : 'fr');
  });

  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  if (saved === 'en') setLang('en');
})();
