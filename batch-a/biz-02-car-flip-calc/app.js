(function () {
  const dict = {
    en: {
      title: 'Used Car Flip Profit & SAAQ QST Estimator',
      subtitle: 'Calculates Quebec SAAQ 9.975% QST (including Red Book rule for vehicles <10 yrs), parts, labor & ROI.',
      'inputs.title': 'Vehicle & Rehab Costs',
      'field.buyPrice': 'Purchase Price ($ CAD)',
      'field.bookValue': 'SAAQ / Red Book Value ($)',
      'field.ageYears': 'Vehicle Age (Years)',
      'field.sellerType': 'Seller Type',
      'opt.private': 'Private Seller (QST only)',
      'opt.dealer': 'Dealer (GST + QST)',
      'field.partsCost': 'Parts & Tires ($)',
      'field.laborCost': 'Labor / Inspection ($)',
      'field.feesCost': 'SAAQ Plate / Ads ($)',
      'field.sellPrice': 'Expected Resale Price ($)',
      'results.title': 'Flip Profit Breakdown',
      'res.netProfit': 'Net Profit',
      'res.roi': 'ROI (%)',
      'res.allIn': 'All-In Cost',
      'res.breakEven': 'Break-Even Price',
      'res.taxableVal': 'SAAQ Taxable Value',
      'res.gst': 'GST Paid (5% Dealer only)',
      'res.qst': 'SAAQ QST Paid (9.975%)',
      'res.rehab': 'Parts + Labor + Fees'
    },
    fr: {
      title: 'Calculatrice de revente auto et TVQ SAAQ (Québec)',
      subtitle: 'Calcule la TVQ SAAQ de 9,975 % (règle du Livre rouge < 10 ans), pièces, main-d’œuvre et RCI.',
      'inputs.title': 'Coûts du véhicule et remise en état',
      'field.buyPrice': 'Prix d’achat ($ CAD)',
      'field.bookValue': 'Valeur SAAQ / Livre rouge ($)',
      'field.ageYears': 'Âge du véhicule (années)',
      'field.sellerType': 'Type de vendeur',
      'opt.private': 'Particulier (TVQ seulement)',
      'opt.dealer': 'Concessionnaire (TPS + TVQ)',
      'field.partsCost': 'Pièces et pneus ($)',
      'field.laborCost': 'Main-d’œuvre / inspection ($)',
      'field.feesCost': 'Immatriculation / annonces ($)',
      'field.sellPrice': 'Prix de revente prévu ($)',
      'results.title': 'Ventilation du profit',
      'res.netProfit': 'Profit net',
      'res.roi': 'Rendement (RCI %)',
      'res.allIn': 'Coût total investi',
      'res.breakEven': 'Seuil de rentabilité',
      'res.taxableVal': 'Valeur imposable SAAQ',
      'res.gst': 'TPS payée (5 % commerçant)',
      'res.qst': 'TVQ SAAQ payée (9,975 %)',
      'res.rehab': 'Pièces + main-d’œuvre + frais'
    }
  };

  AV_I18N.registerTranslations(dict);
  AV_UI.initShell();

  const ids = ['buyPrice', 'bookValue', 'ageYears', 'sellerType', 'partsCost', 'laborCost', 'feesCost', 'sellPrice'];
  function calculate() {
    const buyPrice = Number(document.getElementById('buyPrice').value) || 0;
    const bookValue = Number(document.getElementById('bookValue').value) || 0;
    const ageYears = Number(document.getElementById('ageYears').value) || 0;
    const isDealer = document.getElementById('sellerType').value === 'dealer';
    const parts = Number(document.getElementById('partsCost').value) || 0;
    const labor = Number(document.getElementById('laborCost').value) || 0;
    const fees = Number(document.getElementById('feesCost').value) || 0;
    const sellPrice = Number(document.getElementById('sellPrice').value) || 0;

    const taxes = QUEBEC_RULES.SAAQ_USED_CAR.calculateTaxes(buyPrice, bookValue, isDealer, ageYears);
    const rehab = parts + labor + fees;
    const allIn = buyPrice + taxes.totalTax + rehab;
    const netProfit = sellPrice - allIn;
    const roi = allIn > 0 ? (netProfit / allIn) * 100 : 0;

    const profitEl = document.getElementById('outNetProfit');
    profitEl.textContent = AV_UI.formatCAD(netProfit);
    profitEl.className = 'av-stat-value ' + (netProfit >= 0 ? 'success' : 'danger');

    document.getElementById('outRoi').textContent = roi.toFixed(1) + '%';
    document.getElementById('outAllIn').textContent = AV_UI.formatCAD(allIn);
    document.getElementById('outBreakEven').textContent = AV_UI.formatCAD(allIn);
    document.getElementById('outTaxableVal').textContent = AV_UI.formatCAD(taxes.taxableValue);
    document.getElementById('outGst').textContent = AV_UI.formatCAD(taxes.gst);
    document.getElementById('outQst').textContent = AV_UI.formatCAD(taxes.qst);
    document.getElementById('outRehab').textContent = AV_UI.formatCAD(rehab);
  }

  ids.forEach((id) => document.getElementById(id).addEventListener('input', calculate));
  document.addEventListener('av:langchange', calculate);
  calculate();
})();
