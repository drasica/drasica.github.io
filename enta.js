(() => {
  let language = 'en';
  language = window.portfolioStartLanguage?.() || 'en';
  function translate(next, persist = true) {
    language = next;
    document.documentElement.lang = next;
    document.querySelectorAll('[data-en]').forEach(el => el.textContent = el.dataset[next]);
    document.querySelectorAll('[data-emphasis-ru]').forEach(el => {
      // several phrases can be marked at once, separated by "|"
      const phrases = (next === 'ru' ? el.dataset.emphasisRu : el.dataset.emphasisEn).split('|');
      const value = el.textContent;
      const parts = [];
      let from = 0;
      phrases.forEach(phrase => {
        const start = value.indexOf(phrase, from);
        if (!phrase || start < 0) return;
        const emphasis = document.createElement('span');
        emphasis.className = 'case-' + el.dataset.emphasisTone;
        emphasis.textContent = phrase;
        parts.push(document.createTextNode(value.slice(from, start)), emphasis);
        from = start + phrase.length;
      });
      if (!parts.length) return;
      el.replaceChildren(...parts, document.createTextNode(value.slice(from)));
    });
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const value = window.portfolioTranslations?.[el.dataset.i18n]?.[next];
      if (value) el.textContent = value;
    });
    document.querySelectorAll('.language').forEach(el => {
      el.textContent = next === 'ru' ? 'ru' : 'en';
      el.setAttribute('aria-label', next === 'ru' ? 'Switch to English' : 'Переключить на русский');
      el.setAttribute('aria-pressed', String(next === 'ru'));
    });
    window.applyRussianTypography?.();
    if (persist) { try { localStorage.setItem('portfolio-language', next); } catch {} }
  }
  document.querySelectorAll('.language').forEach(el => el.addEventListener('click', () => translate(language === 'ru' ? 'en' : 'ru')));
  document.querySelectorAll('[data-link]').forEach(el => {
    const href = window.portfolioLinks?.[el.dataset.link];
    if (href) { el.href = href; el.removeAttribute('aria-disabled'); }
  });
  translate(language, false);
})();
