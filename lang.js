// Sprache: ?lang=de / ?lang=en, sonst gespeicherte Wahl, sonst Browsersprache (Deutsch oder Englisch).
(function () {
  var param = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('tt-lang'); } catch (e) {}
  var lang = param || saved || ((navigator.language || 'en').toLowerCase().indexOf('de') === 0 ? 'de' : 'en');
  if (lang !== 'de') lang = 'en';
  function apply(l) {
    document.documentElement.lang = l;
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.set === l));
    });
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
  }
  apply(lang);
  document.addEventListener('DOMContentLoaded', function () {
    apply(lang);
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () {
        lang = b.dataset.set;
        try { localStorage.setItem('tt-lang', lang); } catch (e) {}
        apply(lang);
      });
    });
  });
})();
