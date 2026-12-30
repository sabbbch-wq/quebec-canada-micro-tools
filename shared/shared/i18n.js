/**
 * Shared Bilingual i18n Engine (EN / FR) for AI Ventures
 * Zero dependencies, 100% client-side.
 */
(function (global) {
  const STORAGE_KEY = 'ai_ventures_lang';
  let currentDict = {};
  let currentLang = localStorage.getItem(STORAGE_KEY) || (navigator.language && navigator.language.startsWith('fr') ? 'fr' : 'en');

  const SHARED_DICT = {
    en: {
      'shared.brand': 'QC Micro-Tools',
      'shared.privacy': 'Privacy Policy (Law 25)',
      'shared.consent.title': 'Your Privacy (Quebec Law 25)',
      'shared.consent.body': 'This tool runs 100% locally in your browser. We only load optional analytics or affiliate widgets if you explicitly opt in.',
      'shared.consent.accept': 'Accept Optional',
      'shared.consent.decline': 'Essential Only',
      'shared.ad.placeholder': 'Sponsored / Affiliate Slot (Active only with consent)',
      'shared.footer.note': '100% Client-Side • Zero Data Sold • Quebec Law 25 Compliant',
      'shared.lang.toggle': 'FR',
      'shared.reset': 'Reset',
      'shared.copy': 'Copy Summary',
      'shared.copied': 'Copied!'
    },
    fr: {
      'shared.brand': 'Micro-Outils QC',
      'shared.privacy': 'Politique de confidentialité (Loi 25)',
      'shared.consent.title': 'Votre vie privée (Loi 25 du Québec)',
      'shared.consent.body': 'Cet outil fonctionne 100 % localement dans votre navigateur. Les scripts analytiques ou d’affiliation ne sont chargés qu’avec votre consentement explicite.',
      'shared.consent.accept': 'Accepter (optionnel)',
      'shared.consent.decline': 'Essentiel seulement',
      'shared.ad.placeholder': 'Espace commanditaire / affilié (actif uniquement avec consentement)',
      'shared.footer.note': '100 % côté client • Aucune donnée vendue • Conforme Loi 25',
      'shared.lang.toggle': 'EN',
      'shared.reset': 'Réinitialiser',
      'shared.copy': 'Copier le résumé',
      'shared.copied': 'Copié !'
    }
  };

  function getLang() {
    return currentLang;
  }

  function registerTranslations(dict) {
    currentDict = {
      en: Object.assign({}, SHARED_DICT.en, dict.en || {}),
      fr: Object.assign({}, SHARED_DICT.fr, dict.fr || {})
    };
    applyTranslations();
  }

  function t(key, fallback) {
    const langDict = currentDict[currentLang] || SHARED_DICT[currentLang] || {};
    if (key in langDict) return langDict[key];
    const shared = SHARED_DICT[currentLang] || {};
    if (key in shared) return shared[key];
    return fallback !== undefined ? fallback : key;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key, el.textContent);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      el.innerHTML = t(key, el.innerHTML);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', t(key, el.getAttribute('placeholder') || ''));
    });
    const toggleBtn = document.getElementById('lang-toggle-btn');
    if (toggleBtn) {
      toggleBtn.textContent = currentLang === 'en' ? 'Français' : 'English';
    }
    document.dispatchEvent(new CustomEvent('av:langchange', { detail: { lang: currentLang } }));
  }

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'fr') return;
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    applyTranslations();
  }

  function toggleLang() {
    setLang(currentLang === 'en' ? 'fr' : 'en');
  }

  global.AV_I18N = {
    getLang,
    setLang,
    toggleLang,
    registerTranslations,
    t,
    applyTranslations
  };
})(window);
