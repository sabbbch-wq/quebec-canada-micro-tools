(function () {
  const dict = {
    en: {
      title: 'Quebec Freelance Tax & $30k Small-Supplier Tracker',
      subtitle: 'Track your 4-quarter rolling $30,000 CAD threshold and reserve 5% GST + 9.975% QST + income tax.',
      'inputs.title': 'Revenue & Tax Settings',
      'field.rollingRev': '4-Quarter Rolling Gross Revenue ($ CAD)',
      'field.invoiceAmt': 'Current Invoice (Pre-Tax $)',
      'field.expenses': 'Deductible Expenses ($)',
      'field.taxPct': 'Income Tax + QPP/RRQ Reserve (%)',
      'field.isRegistered': 'GST/QST Registered',
      'threshold.label': '$30,000 Small-Supplier Threshold',
      'results.title': 'Invoice & Reserve Breakdown',
      'res.invoiceTotal': 'Total to Bill Client',
      'res.netTakeHome': 'Net Take-Home',
      'res.taxReserve': 'GST/QST to Remit',
      'res.incomeReserve': 'Income Tax Reserve',
      'res.gst': 'GST (5%)',
      'res.qst': 'QST (9.975%)',
      'res.netProfit': 'Taxable Net Profit (Invoice - Expenses)',
      'status.under': 'Under $30,000: Small-supplier status applies (optional registration).',
      'status.over': 'Over $30,000: Mandatory GST/QST registration required with Revenu Québec!'
    },
    fr: {
      title: 'Impôt pigiste QC et suivi du seuil de 30 000 $ (TPS/TVQ)',
      subtitle: 'Suivez votre seuil de 30 000 $ sur 4 trimestres et mettez de côté 5 % TPS + 9,975 % TVQ + impôts.',
      'inputs.title': 'Revenus et paramètres fiscaux',
      'field.rollingRev': 'Revenus bruts sur 4 trimestres ($ CAD)',
      'field.invoiceAmt': 'Facture actuelle (avant taxes $)',
      'field.expenses': 'Dépenses déductibles ($)',
      'field.taxPct': 'Réserve impôt + RRQ (%)',
      'field.isRegistered': 'Inscrit à la TPS/TVQ',
      'threshold.label': 'Seuil de petit fournisseur (30 000 $)',
      'results.title': 'Ventilation de la facture et des réserves',
      'res.invoiceTotal': 'Total à facturer au client',
      'res.netTakeHome': 'Revenu net conservé',
      'res.taxReserve': 'TPS/TVQ à remettre',
      'res.incomeReserve': 'Réserve d’impôt sur le revenu',
      'res.gst': 'TPS (5 %)',
      'res.qst': 'TVQ (9,975 %)',
      'res.netProfit': 'Bénéfice net imposable (Facture - Dépenses)',
      'status.under': 'Sous 30 000 $ : Statut de petit fournisseur applicable (inscription facultative).',
      'status.over': 'Plus de 30 000 $ : Inscription obligatoire à la TPS/TVQ auprès de Revenu Québec !'
    }
  };

  AV_I18N.registerTranslations(dict);
  AV_UI.initShell();

  const ids = ['rollingRev', 'invoiceAmt', 'expenses', 'taxPct', 'isRegistered'];
  function calculate() {
    const rollingRev = Number(document.getElementById('rollingRev').value) || 0;
    const invoice = Number(document.getElementById('invoiceAmt').value) || 0;
    const expenses = Number(document.getElementById('expenses').value) || 0;
    const taxPct = Number(document.getElementById('taxPct').value) || 0;
    const threshold = QUEBEC_RULES.TAX.SMALL_SUPPLIER_THRESHOLD;

    const overThreshold = rollingRev >= threshold;
    const regEl = document.getElementById('isRegistered');
    const chargeTax = regEl.checked || overThreshold;

    const pct = Math.min(100, (rollingRev / threshold) * 100);
    const bar = document.getElementById('thresholdBar');
    bar.style.width = pct.toFixed(1) + '%';
    bar.style.background = overThreshold ? 'var(--danger)' : 'var(--primary)';
    document.getElementById('thresholdPct').textContent = pct.toFixed(1) + '%';
    document.getElementById('thresholdStatus').textContent = AV_I18N.t(overThreshold ? 'status.over' : 'status.under');

    const gst = chargeTax ? invoice * QUEBEC_RULES.TAX.GST_RATE : 0;
    const qst = chargeTax ? invoice * QUEBEC_RULES.TAX.QST_RATE : 0;
    const salesTax = gst + qst;
    const totalBill = invoice + salesTax;
    const netProfit = Math.max(0, invoice - expenses);
    const incomeTax = netProfit * (taxPct / 100);
    const takeHome = netProfit - incomeTax;

    document.getElementById('outInvoiceTotal').textContent = AV_UI.formatCAD(totalBill);
    document.getElementById('outTakeHome').textContent = AV_UI.formatCAD(takeHome);
    document.getElementById('outSalesTax').textContent = AV_UI.formatCAD(salesTax);
    document.getElementById('outIncomeTax').textContent = AV_UI.formatCAD(incomeTax);
    document.getElementById('outGst').textContent = AV_UI.formatCAD(gst);
    document.getElementById('outQst').textContent = AV_UI.formatCAD(qst);
    document.getElementById('outNetProfit').textContent = AV_UI.formatCAD(netProfit);
  }

  ids.forEach((id) => document.getElementById(id).addEventListener('input', calculate));
  document.addEventListener('av:langchange', calculate);
  calculate();
})();
