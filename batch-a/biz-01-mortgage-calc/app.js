(function () {
  const dict = {
    en: {
      title: 'Quebec Mortgage, Penalty & 2026 Welcome Tax Calculator',
      subtitle: 'Uses Canadian semi-annual fixed compounding & 2026 Quebec Droits de Mutation brackets.',
      'inputs.mortgage': 'Mortgage & Penalty Inputs',
      'field.balance': 'Mortgage Balance ($ CAD)',
      'field.currentRate': 'Current Rate (%)',
      'field.newRate': 'New / Comparison Rate (%)',
      'field.monthsLeft': 'Months Left in Term',
      'field.amort': 'Amortization (Years)',
      'field.rateType': 'Rate Type (Compounding)',
      'opt.fixed': 'Fixed (Semi-Annual Canadian)',
      'opt.variable': 'Variable (Monthly)',
      'inputs.welcome': '2026 Quebec Welcome Tax (Droits de Mutation)',
      'field.propPrice': 'Property Purchase Price ($ CAD)',
      'field.city': 'Municipality',
      'opt.standard': 'Standard Quebec',
      'opt.montreal': 'Montreal (2026 Brackets)',
      'field.firstTime': 'First-Time Buyer ($5,875 credit)',
      'results.title': 'Results Summary',
      'res.currPay': 'Current Monthly',
      'res.newPay': 'New Monthly',
      'res.threeMo': '3-Month Penalty',
      'res.ird': 'Est. IRD Penalty',
      'res.estPenalty': 'Estimated Break Penalty (Greater of 3-Mo / IRD for Fixed)',
      'res.monthlySave': 'Monthly Payment Savings',
      'res.welcomeGross': '2026 Welcome Tax (Gross)',
      'res.welcomeCredit': 'First-Time Buyer Credit',
      'res.welcomeNet': 'Net Welcome Tax Payable'
    },
    fr: {
      title: 'Calculatrice hypothécaire, pénalité et taxe de bienvenue 2026 (QC)',
      subtitle: 'Composition semi-annuelle canadienne (taux fixe) et tranches 2026 des droits de mutation.',
      'inputs.mortgage': 'Paramètres hypothécaires et pénalité',
      'field.balance': 'Solde hypothécaire ($ CAD)',
      'field.currentRate': 'Taux actuel (%)',
      'field.newRate': 'Nouveau taux / taux comparé (%)',
      'field.monthsLeft': 'Mois restants au terme',
      'field.amort': 'Amortissement (années)',
      'field.rateType': 'Type de taux (composition)',
      'opt.fixed': 'Fixe (semi-annuelle canadienne)',
      'opt.variable': 'Variable (mensuelle)',
      'inputs.welcome': 'Droits de mutation 2026 (Taxe de bienvenue)',
      'field.propPrice': 'Prix d’achat de la propriété ($ CAD)',
      'field.city': 'Municipalité',
      'opt.standard': 'Québec (barème standard)',
      'opt.montreal': 'Montréal (barème 2026)',
      'field.firstTime': 'Premier acheteur (crédit de 5 875 $)',
      'results.title': 'Sommaire des résultats',
      'res.currPay': 'Paiement actuel / mois',
      'res.newPay': 'Nouveau paiement / mois',
      'res.threeMo': 'Pénalité 3 mois',
      'res.ird': 'Pénalité IRD est.',
      'res.estPenalty': 'Pénalité estimée (plus élevé de 3 mois ou IRD si fixe)',
      'res.monthlySave': 'Économie mensuelle',
      'res.welcomeGross': 'Taxe de bienvenue 2026 (brute)',
      'res.welcomeCredit': 'Crédit premier acheteur',
      'res.welcomeNet': 'Taxe de bienvenue nette à payer'
    }
  };

  AV_I18N.registerTranslations(dict);
  AV_UI.initShell();

  const ids = ['balance', 'currentRate', 'newRate', 'monthsLeft', 'amort', 'rateType', 'propPrice', 'city', 'firstTime'];
  function calculate() {
    const balance = Number(document.getElementById('balance').value) || 0;
    const currentRate = Number(document.getElementById('currentRate').value) || 0;
    const newRate = Number(document.getElementById('newRate').value) || 0;
    const monthsLeft = Number(document.getElementById('monthsLeft').value) || 0;
    const amort = Number(document.getElementById('amort').value) || 25;
    const isFixed = document.getElementById('rateType').value === 'fixed';

    const currPay = QUEBEC_RULES.MORTGAGE.monthlyPayment(balance, currentRate, amort, isFixed);
    const newPay = QUEBEC_RULES.MORTGAGE.monthlyPayment(balance, newRate, amort, isFixed);

    const threeMonth = balance * (currentRate / 100) * (3 / 12);
    const rateDiff = Math.max(0, (currentRate - newRate) / 100);
    const ird = isFixed ? balance * rateDiff * (monthsLeft / 12) : 0;
    const breakPenalty = isFixed ? Math.max(threeMonth, ird) : threeMonth;

    const propPrice = Number(document.getElementById('propPrice').value) || 0;
    const city = document.getElementById('city').value;
    const firstTime = document.getElementById('firstTime').checked;
    const wt = QUEBEC_RULES.WELCOME_TAX_2026.calculate(propPrice, city, firstTime);

    document.getElementById('outCurrPay').textContent = AV_UI.formatCAD(currPay);
    document.getElementById('outNewPay').textContent = AV_UI.formatCAD(newPay);
    document.getElementById('outThreeMo').textContent = AV_UI.formatCAD(threeMonth);
    document.getElementById('outIrd').textContent = AV_UI.formatCAD(ird);
    document.getElementById('outPenalty').textContent = AV_UI.formatCAD(breakPenalty);
    document.getElementById('outMonthlySave').textContent = AV_UI.formatCAD(currPay - newPay);
    document.getElementById('outWelcomeGross').textContent = AV_UI.formatCAD(wt.grossTax);
    document.getElementById('outWelcomeCredit').textContent = '-' + AV_UI.formatCAD(wt.firstTimeCredit);
    document.getElementById('outWelcomeNet').textContent = AV_UI.formatCAD(wt.netTax);
  }

  ids.forEach((id) => document.getElementById(id).addEventListener('input', calculate));
  document.addEventListener('av:langchange', calculate);
  calculate();
})();
