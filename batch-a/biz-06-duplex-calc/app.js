(function () {
  const dict = {
    en: {
      title: 'Quebec Plex Cash-Flow, Cap-Rate & TAL Estimator',
      subtitle: 'Analyze Duplex/Triplex deals with Canadian semi-annual mortgage compounding & 2026 TAL rent guidelines.',
      'inputs.title': 'Property & Financing',
      'field.price': 'Purchase Price ($ CAD)',
      'field.downPct': 'Down Payment (%)',
      'field.rate': 'Mortgage Rate (% Fixed)',
      'field.amort': 'Amortization (Years)',
      'field.grossRent': 'Total Monthly Rent ($)',
      'field.vacancyPct': 'Vacancy Allowance (%)',
      'field.taxesYr': 'Municipal & School Taxes ($/yr)',
      'field.opsYr': 'Insurance + Maint. + Snow ($/yr)',
      'results.title': 'Deal Analysis & 2026 TAL',
      'res.cashFlow': 'Monthly Cash-Flow',
      'res.capRate': 'Cap Rate',
      'res.coc': 'Cash-on-Cash',
      'res.mortgage': 'Mortgage / Mo',
      'res.noi': 'Annual Net Operating Income (NOI)',
      'res.downAmt': 'Cash Required (Down Payment)',
      'res.talBase': '2026 TAL Base Guideline Increase (5.9%)'
    },
    fr: {
      title: 'Calculatrice de Plex QC (Liquidité, TGA et TAL 2026)',
      subtitle: 'Analysez vos duplex/triplex avec composition hypothécaire canadienne et indice de base TAL 2026.',
      'inputs.title': 'Immeuble et financement',
      'field.price': 'Prix d’achat ($ CAD)',
      'field.downPct': 'Mise de fonds (%)',
      'field.rate': 'Taux hypothécaire (% fixe)',
      'field.amort': 'Amortissement (années)',
      'field.grossRent': 'Revenus bruts mensuels ($)',
      'field.vacancyPct': 'Taux d’inoccupation (%)',
      'field.taxesYr': 'Taxes municipales et scolaires ($/an)',
      'field.opsYr': 'Assurance + entretien + déneigement ($/an)',
      'results.title': 'Analyse et indice TAL 2026',
      'res.cashFlow': 'Liquidité mensuelle',
      'res.capRate': 'Taux global (TGA)',
      'res.coc': 'Rendement sur mise',
      'res.mortgage': 'Hypothèque / mois',
      'res.noi': 'Revenu net d’exploitation annuel (RNE)',
      'res.downAmt': 'Mise de fonds requise',
      'res.talBase': 'Hausse de base TAL 2026 (5,9 %)'
    }
  };

  AV_I18N.registerTranslations(dict);
  AV_UI.initShell();

  const ids = ['price', 'downPct', 'rate', 'amort', 'grossRent', 'vacancyPct', 'taxesYr', 'opsYr'];
  function calculate() {
    const price = Number(document.getElementById('price').value) || 0;
    const downPct = Number(document.getElementById('downPct').value) || 0;
    const rate = Number(document.getElementById('rate').value) || 0;
    const amort = Number(document.getElementById('amort').value) || 25;
    const grossRent = Number(document.getElementById('grossRent').value) || 0;
    const vacancyPct = Number(document.getElementById('vacancyPct').value) || 0;
    const taxesYr = Number(document.getElementById('taxesYr').value) || 0;
    const opsYr = Number(document.getElementById('opsYr').value) || 0;

    const downAmt = price * (downPct / 100);
    const loan = Math.max(0, price - downAmt);
    const monthlyMtg = QUEBEC_RULES.MORTGAGE.monthlyPayment(loan, rate, amort, true);

    const effGrossYr = grossRent * 12 * (1 - vacancyPct / 100);
    const noi = effGrossYr - taxesYr - opsYr;
    const capRate = price > 0 ? (noi / price) * 100 : 0;
    const annualCashFlow = noi - monthlyMtg * 12;
    const monthlyCashFlow = annualCashFlow / 12;
    const coc = downAmt > 0 ? (annualCashFlow / downAmt) * 100 : 0;
    const talIncrease = grossRent * (QUEBEC_RULES.TAL_2026.BASE_GUIDELINE_PCT / 100);

    const cfEl = document.getElementById('outCashFlow');
    cfEl.textContent = AV_UI.formatCAD(monthlyCashFlow);
    cfEl.className = 'av-stat-value ' + (monthlyCashFlow >= 0 ? 'success' : 'danger');

    document.getElementById('outCapRate').textContent = capRate.toFixed(2) + '%';
    document.getElementById('outCoc').textContent = coc.toFixed(2) + '%';
    document.getElementById('outMortgage').textContent = AV_UI.formatCAD(monthlyMtg);
    document.getElementById('outNoi').textContent = AV_UI.formatCAD(noi);
    document.getElementById('outDownAmt').textContent = AV_UI.formatCAD(downAmt);
    document.getElementById('outTalRent').textContent = '+' + AV_UI.formatCAD(talIncrease) + '/mo';
  }

  ids.forEach((id) => document.getElementById(id).addEventListener('input', calculate));
  document.addEventListener('av:langchange', calculate);
  calculate();
})();
