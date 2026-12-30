(function () {
  const dict = {
    en: {
      title: 'AI Prompt Token Counter & Multi-LLM Cost Estimator',
      subtitle: '100% client-side token estimator and monthly API cost comparison across 8 major LLMs (USD).',
      'inputs.title': 'Prompt & Volume',
      'field.prompt': 'Paste Your System / User Prompt',
      'field.outTokens': 'Expected Output Tokens',
      'field.reqPerDay': 'Requests / Day',
      'res.chars': 'Characters',
      'res.words': 'Words',
      'res.tokens': 'Est. Input Tokens',
      'results.title': '30-Day Cost Comparison (USD)',
      'col.model': 'Model',
      'col.per1k': '1K Calls',
      'col.monthly': 'Monthly'
    },
    fr: {
      title: 'Compteur de jetons (Tokens) et coût multi-LLM',
      subtitle: 'Estimateur 100 % local et comparatif de coût API mensuel sur 8 modèles (USD).',
      'inputs.title': 'Requête (Prompt) et volume',
      'field.prompt': 'Collez votre requête système / utilisateur',
      'field.outTokens': 'Jetons de sortie attendus',
      'field.reqPerDay': 'Requêtes / jour',
      'res.chars': 'Caractères',
      'res.words': 'Mots',
      'res.tokens': 'Jetons d’entrée est.',
      'results.title': 'Comparatif sur 30 jours (USD)',
      'col.model': 'Modèle',
      'col.per1k': '1 000 appels',
      'col.monthly': 'Mensuel'
    }
  };

  const FALLBACK_PRICES = [
    { model: 'GPT-4o', provider: 'OpenAI', inputPer1M: 2.5, outputPer1M: 10.0 },
    { model: 'GPT-4o-mini', provider: 'OpenAI', inputPer1M: 0.15, outputPer1M: 0.6 },
    { model: 'Claude 3.5 Sonnet', provider: 'Anthropic', inputPer1M: 3.0, outputPer1M: 15.0 },
    { model: 'Claude 3.5 Haiku', provider: 'Anthropic', inputPer1M: 0.8, outputPer1M: 4.0 },
    { model: 'Gemini 2.5 Pro', provider: 'Google', inputPer1M: 1.25, outputPer1M: 10.0 },
    { model: 'Gemini 2.5 Flash', provider: 'Google', inputPer1M: 0.15, outputPer1M: 0.6 },
    { model: 'DeepSeek V3', provider: 'DeepSeek', inputPer1M: 0.27, outputPer1M: 1.1 },
    { model: 'Llama 3.3 70B (Groq)', provider: 'Meta / Groq', inputPer1M: 0.59, outputPer1M: 0.79 }
  ];

  let prices = FALLBACK_PRICES;
  AV_I18N.registerTranslations(dict);
  AV_UI.initShell();

  function estimateTokens(text) {
    if (!text) return 0;
    const chars = text.length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    return Math.max(1, Math.round((chars / 4 + words * 1.33) / 2));
  }

  function render() {
    const text = document.getElementById('promptText').value || '';
    const outTokens = Number(document.getElementById('outTokens').value) || 0;
    const reqPerDay = Number(document.getElementById('reqPerDay').value) || 0;

    const chars = text.length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const inTokens = estimateTokens(text);

    document.getElementById('outChars').textContent = chars;
    document.getElementById('outWords').textContent = words;
    document.getElementById('outInTokens').textContent = inTokens;

    const monthlyCalls = reqPerDay * 30;
    const tbody = document.getElementById('priceTableBody');
    tbody.innerHTML = prices
      .map((p) => {
        const costPerCall = (inTokens / 1e6) * p.inputPer1M + (outTokens / 1e6) * p.outputPer1M;
        const per1k = costPerCall * 1000;
        const monthly = costPerCall * monthlyCalls;
        return `<tr>
          <td><strong>${p.model}</strong><br><span style="font-size:0.78rem;color:var(--muted);">${p.provider}</span></td>
          <td style="text-align:right;">$${per1k.toFixed(3)}</td>
          <td style="text-align:right;font-weight:700;color:var(--primary);">$${monthly.toFixed(2)}</td>
        </tr>`;
      })
      .join('');
  }

  fetch('prices.json')
    .then((r) => (r.ok ? r.json() : FALLBACK_PRICES))
    .then((data) => {
      if (Array.isArray(data) && data.length) prices = data;
      render();
    })
    .catch(() => render());

  ['promptText', 'outTokens', 'reqPerDay'].forEach((id) =>
    document.getElementById(id).addEventListener('input', render)
  );
  render();
})();
