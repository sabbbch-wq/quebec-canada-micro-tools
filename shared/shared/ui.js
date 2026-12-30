/**
 * Shared UI Shell — Clean Fintech / SaaS Design System
 * Uniformly powers all 19 bilingual web tools with Law 25 compliance,
 * Dark/Light theme, tabular numbers, Quick-Nav, and subtle Pro Resource cards.
 */
(function (global) {
  const CONSENT_KEY = 'law25_consent';
  const THEME_KEY = 'ai_ventures_theme';

  const SHARED_CSS = `
    :root {
      --bg: #f8fafc;
      --bg-grad: radial-gradient(900px circle at 10% -10%, rgba(15, 118, 110, 0.08), transparent 50%), radial-gradient(700px circle at 90% 0%, rgba(2, 132, 199, 0.07), transparent 45%);
      --surface: #ffffff;
      --surface-2: #f1f5f9;
      --text: #0f172a;
      --muted: #64748b;
      --border: #e2e8f0;
      --primary: #0f766e;
      --primary-hover: #0d9488;
      --accent: #0284c7;
      --danger: #dc2626;
      --success: #16a34a;
      --radius: 14px;
      --shadow: 0 1px 3px rgba(15, 23, 42, 0.05), 0 10px 25px -5px rgba(15, 23, 42, 0.05);
    }
    html[data-theme="dark"] {
      --bg: #090d16;
      --bg-grad: radial-gradient(900px circle at 10% -10%, rgba(20, 184, 166, 0.12), transparent 50%), radial-gradient(700px circle at 90% 0%, rgba(56, 189, 248, 0.09), transparent 45%);
      --surface: #111827;
      --surface-2: #1e293b;
      --text: #f8fafc;
      --muted: #94a3b8;
      --border: #263244;
      --primary: #14b8a6;
      --primary-hover: #2dd4bf;
      --shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background-color: var(--bg);
      background-image: var(--bg-grad);
      background-attachment: fixed;
      color: var(--text);
      line-height: 1.55;
      -webkit-font-smoothing: antialiased;
      transition: background-color 0.2s ease, color 0.2s ease;
    }
    .av-header {
      background: rgba(255, 255, 255, 0.82);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--border);
      padding: 12px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: sticky;
      top: 0;
      z-index: 50;
    }
    html[data-theme="dark"] .av-header {
      background: rgba(17, 24, 39, 0.82);
    }
    .av-brand {
      font-weight: 700;
      font-size: 1.02rem;
      color: var(--text);
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      letter-spacing: -0.02em;
    }
    .av-brand-mark {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: linear-gradient(135deg, var(--primary), var(--accent));
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 0.8rem;
    }
    .av-nav-actions { display: flex; gap: 8px; align-items: center; }
    .av-quicknav {
      display: flex;
      gap: 6px;
      overflow-x: auto;
      padding: 9px 24px;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      scrollbar-width: none;
    }
    .av-quicknav::-webkit-scrollbar { display: none; }
    .av-pill {
      white-space: nowrap;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 600;
      text-decoration: none;
      color: var(--muted);
      background: transparent;
      border: 1px solid transparent;
      transition: all 0.15s ease;
    }
    .av-pill:hover { color: var(--text); background: var(--surface-2); }
    .av-pill.active {
      color: var(--primary);
      background: rgba(15, 118, 110, 0.1);
      border-color: rgba(15, 118, 110, 0.25);
    }
    .av-btn {
      background: var(--primary);
      color: #fff;
      border: none;
      padding: 9px 16px;
      border-radius: 9px;
      font-weight: 600;
      cursor: pointer;
      font-size: 0.86rem;
      transition: background 0.15s ease, transform 0.15s ease;
    }
    .av-btn:hover { background: var(--primary-hover); transform: translateY(-1px); }
    .av-btn:active { transform: translateY(0); }
    .av-btn-outline {
      background: var(--surface);
      color: var(--text);
      border: 1px solid var(--border);
    }
    .av-btn-outline:hover { background: var(--surface-2); }
    .av-container {
      max-width: 1080px;
      margin: 28px auto;
      padding: 0 20px 32px;
      animation: avFadeIn 0.28s ease;
    }
    @keyframes avFadeIn {
      from { opacity: 0; transform: translateY(4px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .av-hero {
      margin-bottom: 24px;
      padding: 26px 28px;
      border-radius: var(--radius);
      background: var(--surface);
      border: 1px solid var(--border);
      box-shadow: var(--shadow);
    }
    .av-hero-badge {
      display: inline-block;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--primary);
      background: rgba(15, 118, 110, 0.1);
      padding: 4px 10px;
      border-radius: 999px;
      margin-bottom: 10px;
    }
    .av-hero h1 {
      margin: 0 0 8px;
      font-size: 1.75rem;
      line-height: 1.22;
      letter-spacing: -0.025em;
    }
    .av-hero p { margin: 0; color: var(--muted); font-size: 0.95rem; max-width: 720px; }
    .av-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 20px;
    }
    .av-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 22px;
      box-shadow: var(--shadow);
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .av-card:hover { border-color: rgba(15, 118, 110, 0.35); }
    .av-card h2 {
      margin: 0 0 16px;
      font-size: 1.05rem;
      font-weight: 700;
      letter-spacing: -0.01em;
    }
    .av-field { margin-bottom: 14px; }
    .av-field label {
      display: block;
      font-size: 0.83rem;
      font-weight: 600;
      margin-bottom: 5px;
      color: var(--muted);
    }
    .av-field input, .av-field select, .av-field textarea {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid var(--border);
      border-radius: 9px;
      font-size: 0.94rem;
      background: var(--surface-2);
      color: var(--text);
      transition: border-color 0.15s ease, box-shadow 0.15s ease;
    }
    .av-field input:focus, .av-field select:focus, .av-field textarea:focus {
      outline: none;
      border-color: var(--primary);
      background: var(--surface);
      box-shadow: 0 0 0 3px rgba(15, 118, 110, 0.14);
    }
    .av-row { display: flex; gap: 12px; }
    .av-row > * { flex: 1; }
    .av-stat-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(145px, 1fr));
      gap: 12px;
      margin-bottom: 16px;
    }
    .av-stat {
      background: var(--surface-2);
      padding: 14px 16px;
      border-radius: 12px;
      border: 1px solid var(--border);
      transition: transform 0.18s ease, border-color 0.18s ease;
    }
    .av-stat.av-pulse { transform: scale(1.02); border-color: var(--primary); }
    .av-stat-label { font-size: 0.76rem; color: var(--muted); font-weight: 600; }
    .av-stat-value {
      font-size: 1.32rem;
      font-weight: 800;
      margin-top: 4px;
      color: var(--text);
      font-variant-numeric: tabular-nums;
      letter-spacing: -0.02em;
    }
    .av-stat-value.danger { color: var(--danger); }
    .av-stat-value.success { color: var(--success); }
    .av-resources-strip {
      max-width: 1080px;
      margin: 0 auto 28px;
      padding: 0 20px;
    }
    .av-resources-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 12px;
    }
    .av-resource-link {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 14px 16px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      text-decoration: none;
      color: var(--text);
      transition: border-color 0.15s ease, transform 0.15s ease;
    }
    .av-resource-link:hover { border-color: var(--primary); transform: translateY(-1px); }
    .av-resource-tag { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--primary); margin-bottom: 4px; }
    .av-resource-title { font-size: 0.9rem; font-weight: 700; }
    .av-resource-sub { font-size: 0.8rem; color: var(--muted); margin-top: 4px; }
    .av-ad-slot {
      margin-top: 18px;
      padding: 12px;
      border: 1px dashed var(--border);
      border-radius: 10px;
      text-align: center;
      font-size: 0.78rem;
      color: var(--muted);
      background: var(--surface-2);
    }
    .av-footer {
      border-top: 1px solid var(--border);
      padding: 22px 16px;
      text-align: center;
      font-size: 0.84rem;
      color: var(--muted);
      background: var(--surface);
    }
    .av-footer a { color: var(--primary); text-decoration: none; font-weight: 600; }
    .av-consent-banner {
      position: fixed;
      bottom: 16px;
      left: 16px;
      right: 16px;
      max-width: 680px;
      margin: 0 auto;
      background: #0f172a;
      color: #f8fafc;
      padding: 16px 20px;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
      z-index: 999;
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
      align-items: center;
      justify-content: space-between;
    }
    .av-consent-banner h3 { margin: 0 0 4px; font-size: 0.95rem; }
    .av-consent-banner p { margin: 0; font-size: 0.82rem; color: #cbd5e1; }
    .av-consent-actions { display: flex; gap: 8px; flex-shrink: 0; }
    .av-table { width: 100%; border-collapse: collapse; font-size: 0.88rem; font-variant-numeric: tabular-nums; }
    .av-table th, .av-table td { padding: 10px; border-bottom: 1px solid var(--border); text-align: left; }
    .av-table th { font-weight: 600; color: var(--muted); font-size: 0.76rem; text-transform: uppercase; }
    @media (max-width: 600px) { .av-row { flex-direction: column; gap: 0; } .av-header { padding: 12px 16px; } }
  `;

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  function injectStyles() {
    if (document.getElementById('av-shared-styles')) return;
    const style = document.createElement('style');
    style.id = 'av-shared-styles';
    style.textContent = SHARED_CSS;
    document.head.appendChild(style);
  }

  function hasConsent() {
    return localStorage.getItem(CONSENT_KEY) === 'accepted';
  }

  function renderConsentBanner() {
    if (localStorage.getItem(CONSENT_KEY)) return;
    const banner = document.createElement('div');
    banner.className = 'av-consent-banner';
    banner.id = 'law25-banner';
    banner.innerHTML = `
      <div style="flex:1; min-width:240px;">
        <h3 data-i18n="shared.consent.title">Your Privacy (Quebec Law 25)</h3>
        <p data-i18n="shared.consent.body">This tool runs 100% locally in your browser. We only load optional analytics or affiliate widgets if you explicitly opt in.</p>
      </div>
      <div class="av-consent-actions">
        <button class="av-btn av-btn-outline" style="color:#fff;border-color:#475569;background:transparent;" id="law25-decline" data-i18n="shared.consent.decline">Essential Only</button>
        <button class="av-btn" id="law25-accept" data-i18n="shared.consent.accept">Accept Optional</button>
      </div>
    `;
    document.body.appendChild(banner);

    document.getElementById('law25-accept').addEventListener('click', () => {
      localStorage.setItem(CONSENT_KEY, 'accepted');
      banner.remove();
      loadAdSense();
      document.dispatchEvent(new CustomEvent('av:consentgranted'));
    });

    document.getElementById('law25-decline').addEventListener('click', () => {
      localStorage.setItem(CONSENT_KEY, 'declined');
      banner.remove();
    });
  }

  function loadAdSense() {
    if (!hasConsent() || document.getElementById('av-adsense-script')) return;
    const s = document.createElement('script');
    s.id = 'av-adsense-script';
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7002863100850774';
    document.head.appendChild(s);
    document.querySelectorAll('.av-ad-slot').forEach((slot) => {
      slot.innerHTML = '<ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-7002863100850774" data-ad-format="auto" data-full-width-responsive="true"></ins>';
      try { (global.adsbygoogle = global.adsbygoogle || []).push({}); } catch (_) {}
    });
  }

  function attachDynamicBehaviors() {
    document.querySelectorAll('.av-stat-value').forEach((valEl) => {
      const obs = new MutationObserver(() => {
        const card = valEl.closest('.av-stat');
        if (!card) return;
        card.classList.add('av-pulse');
        setTimeout(() => card.classList.remove('av-pulse'), 200);
      });
      obs.observe(valEl, { childList: true, characterData: true, subtree: true });
    });

    const statGrid = document.querySelector('.av-stat-grid');
    if (statGrid && !document.getElementById('av-copy-summary-btn')) {
      const btn = document.createElement('button');
      btn.id = 'av-copy-summary-btn';
      btn.type = 'button';
      btn.className = 'av-btn av-btn-outline';
      btn.style.cssText = 'font-size:0.78rem;padding:6px 12px;margin-bottom:14px;';
      btn.setAttribute('data-i18n', 'shared.copy');
      btn.textContent = 'Copy Summary';
      btn.addEventListener('click', () => {
        const lines = [document.title, window.location.href, '---'];
        document.querySelectorAll('.av-stat').forEach((s) => {
          const l = s.querySelector('.av-stat-label')?.textContent?.trim() || '';
          const v = s.querySelector('.av-stat-value')?.textContent?.trim() || '';
          if (l && v) lines.push(`${l}: ${v}`);
        });
        navigator.clipboard?.writeText(lines.join('\n')).then(() => {
          const orig = btn.textContent;
          btn.textContent = global.AV_I18N ? global.AV_I18N.t('shared.copied', 'Copied!') : 'Copied!';
          setTimeout(() => (btn.textContent = orig), 1400);
        });
      });
      statGrid.parentNode.insertBefore(btn, statGrid);
    }
  }

  function initShell(options = {}) {
    injectStyles();
    const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
    applyTheme(savedTheme);

    const isRoot = options.sharedPath === 'shared';
    const rootPrefix = isRoot ? '' : '../../';
    const sharedPath = options.sharedPath || '../../shared';

    // Header
    if (!document.querySelector('.av-header')) {
      const header = document.createElement('header');
      header.className = 'av-header';
      header.innerHTML = `
        <a class="av-brand" href="${rootPrefix}index.html">
          <span class="av-brand-mark">QC</span>
          <span data-i18n="shared.brand">QC Micro-Tools</span>
        </a>
        <div class="av-nav-actions">
          <button id="theme-toggle-btn" class="av-btn av-btn-outline" type="button" title="Toggle Theme">${savedTheme === 'dark' ? '☀️' : '🌙'}</button>
          <button id="lang-toggle-btn" class="av-btn av-btn-outline" type="button">Français</button>
        </div>
      `;
      document.body.prepend(header);

      document.getElementById('lang-toggle-btn').addEventListener('click', () => {
        if (global.AV_I18N) global.AV_I18N.toggleLang();
      });
      document.getElementById('theme-toggle-btn').addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
      });

      const quickNav = document.createElement('nav');
      quickNav.className = 'av-quicknav';
      const links = [
        ['Directory', `${rootPrefix}index.html`],
        ['Mortgage & Welcome Tax', `${rootPrefix}batch-a/biz-01-mortgage-calc/index.html`],
        ['Duplex & TAL 2026', `${rootPrefix}batch-a/biz-06-duplex-calc/index.html`],
        ['$30k TPS/TVQ', `${rootPrefix}batch-a/biz-03-freelance-tax/index.html`],
        ['Car Flip & SAAQ', `${rootPrefix}batch-a/biz-02-car-flip-calc/index.html`],
        ['EV & Hydro-QC', `${rootPrefix}batch-a/biz-07-ev-solar-calc/index.html`],
        ['LLM Token Cost', `${rootPrefix}batch-a/biz-04-token-calc/index.html`],
        ['Sub Audit', `${rootPrefix}batch-a/biz-05-sub-audit/index.html`]
      ];
      quickNav.innerHTML = links.map(([label, href]) => {
        const slug = href.replace('../../', '').replace('/index.html', '');
        const isActive = isRoot ? label === 'Directory' : window.location.pathname.includes(slug);
        return `<a class="av-pill ${isActive ? 'active' : ''}" href="${href}">${label}</a>`;
      }).join('');
      header.after(quickNav);
    }

    // Subtle Professional Resources Strip (replaces loud promo banner)
    if (!document.querySelector('.av-resources-strip')) {
      const strip = document.createElement('section');
      strip.className = 'av-resources-strip';
      strip.innerHTML = `
        <div class="av-resources-grid">
          <a class="av-resource-link" href="https://sabbath61.gumroad.com/l/awufmh" target="_blank" rel="noopener">
            <div>
              <div class="av-resource-tag">Spreadsheets &amp; PDFs</div>
              <div class="av-resource-title">2026 Quebec Complete Bundle</div>
            </div>
            <div class="av-resource-sub">All 17+ EN/FR kits ($29) &amp; Free $0+ sheet →</div>
          </a>
          <a class="av-resource-link" href="https://nord-athletic-club.printify.me/" target="_blank" rel="noopener">
            <div>
              <div class="av-resource-tag">Apparel</div>
              <div class="av-resource-title">NORD Athletic Club</div>
            </div>
            <div class="av-resource-sub">Minimalist hoodies, joggers &amp; gym sets →</div>
          </a>
          <a class="av-resource-link" href="https://dev1735385.substack.com" target="_blank" rel="noopener">
            <div>
              <div class="av-resource-tag">Weekly Digest</div>
              <div class="av-resource-title">Nord Money &amp; Ops</div>
            </div>
            <div class="av-resource-sub">Free tax, mortgage &amp; AI tips →</div>
          </a>
          <a class="av-resource-link" href="https://www.fiverr.com/nordstudioqc" target="_blank" rel="noopener">
            <div>
              <div class="av-resource-tag">Done-For-You Services</div>
              <div class="av-resource-title">Nord Studio QC (Fiverr)</div>
            </div>
            <div class="av-resource-sub">SEO, Law 25 &amp; $5 SVG vector tracing →</div>
          </a>
          <a class="av-resource-link" href="https://www.youtube.com/@NordMoneyOps" target="_blank" rel="noopener">
            <div>
              <div class="av-resource-tag">Video &amp; Focus</div>
              <div class="av-resource-title">Nord Money &amp; Ops (YouTube)</div>
            </div>
            <div class="av-resource-sub">Deep focus timers &amp; Quebec finance →</div>
          </a>
        </div>
      `;
      document.body.appendChild(strip);
    }

    // Footer
    if (!document.querySelector('.av-footer')) {
      const footer = document.createElement('footer');
      footer.className = 'av-footer';
      footer.innerHTML = `
        <span data-i18n="shared.footer.note">100% Client-Side • Zero Data Sold • Quebec Law 25 Compliant</span>
        &nbsp;•&nbsp;
        <a href="${sharedPath}/privacy-law25.html" data-i18n="shared.privacy">Privacy Policy (Law 25)</a>
      `;
      document.body.appendChild(footer);
    }

    renderConsentBanner();
    loadAdSense();
    attachDynamicBehaviors();
    if (global.AV_I18N) global.AV_I18N.applyTranslations();
  }

  function formatCAD(num) {
    const val = Number(num) || 0;
    const lang = global.AV_I18N ? global.AV_I18N.getLang() : 'en';
    return new Intl.NumberFormat(lang === 'fr' ? 'fr-CA' : 'en-CA', {
      style: 'currency',
      currency: 'CAD',
      maximumFractionDigits: 2
    }).format(val);
  }

  global.AV_UI = {
    initShell,
    hasConsent,
    formatCAD
  };
})(window);
