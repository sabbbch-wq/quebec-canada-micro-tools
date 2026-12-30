(function () {
  const dict = {
    en: {
      title: 'Side-Hustle Net Hourly Rate & Revenu Québec Break-Even',
      subtitle: 'Discover your true after-tax hourly rate including unpaid admin/prep hours and platform fees.',
      'inputs.title': 'Side-Hustle Inputs',
      'field.grossRev': 'Gross Monthly Revenue ($ CAD)',
      'field.expenses': 'Platform Fees & Supplies ($)',
      'field.billHours': 'Billable / Delivery Hours',
      'field.adminHours': 'Unpaid Admin / Marketing Hours',
      'field.taxRate': 'Marginal Tax + QPP/RRQ (%)',
      'field.targetHr': 'Target Net Hourly ($/hr)',
      'results.title': 'True Hourly Reality',
      'res.netHr': 'True Net Hourly',
      'res.netProfit': 'After-Tax Profit',
      'res.totalHrs': 'Total Hours Worked',
      'res.breakEvenRev': 'Revenue Needed for Target'
    },
    fr: {
      title: 'Taux horaire net réel et seuil de rentabilité (Revenu Québec)',
      subtitle: 'Calculez votre vrai taux horaire après impôts, frais de plateforme et heures d’administration non payées.',
      'inputs.title': 'Paramètres de votre activité',
      'field.grossRev': 'Revenu brut mensuel ($ CAD)',
      'field.expenses': 'Frais de plateforme et fournitures ($)',
      'field.billHours': 'Heures facturables / livraison',
      'field.adminHours': 'Heures non payées (admin / marketing)',
      'field.taxRate': 'Taux marginal d’impôt + RRQ (%)',
      'field.targetHr': 'Taux horaire net visé ($/h)',
      'results.title': 'Réalité horaire nette',
      'res.netHr': 'Taux horaire net réel',
      'res.netProfit': 'Profit net après impôt',
      'res.totalHrs': 'Heures totales travaillées',
      'res.breakEvenRev': 'Revenu requis pour la cible'
    }
  };

  AV_I18N.registerTranslations(dict);
  AV_UI.initShell();

  const ids = ['grossRev', 'expenses', 'billHours', 'adminHours', 'taxRate', 'targetHr'];
  function calculate() {
    const gross = Number(document.getElementById('grossRev').value) || 0;
    const exp = Number(document.getElementById('expenses').value) || 0;
    const billH = Number(document.getElementById('billHours').value) || 0;
    const adminH = Number(document.getElementById('adminHours').value) || 0;
    const taxRate = Number(document.getElementById('taxRate').value) || 0;
    const targetHr = Number(document.getElementById('targetHr').value) || 0;

    const totalH = billH + adminH;
    const preTax = Math.max(0, gross - exp);
    const afterTax = preTax * (1 - taxRate / 100);
    const netHr = totalH > 0 ? afterTax / totalH : 0;

    const taxMult = 1 - taxRate / 100;
    const neededPreTax = taxMult > 0 ? (targetHr * totalH) / taxMult : 0;
    const neededGross = neededPreTax + exp;

    const hrEl = document.getElementById('outNetHr');
    hrEl.textContent = AV_UI.formatCAD(netHr) + (AV_I18N.getLang() === 'fr' ? '/h' : '/hr');
    hrEl.className = 'av-stat-value ' + (netHr >= targetHr ? 'success' : 'danger');

    document.getElementById('outNetProfit').textContent = AV_UI.formatCAD(afterTax);
    document.getElementById('outTotalHrs').textContent = totalH + 'h';
    document.getElementById('outTargetRev').textContent = AV_UI.formatCAD(neededGross);
  }

  ids.forEach((id) => document.getElementById(id).addEventListener('input', calculate));
  document.addEventListener('av:langchange', calculate);
  calculate();
})();
