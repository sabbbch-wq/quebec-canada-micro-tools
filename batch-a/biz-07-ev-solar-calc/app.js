(function () {
  const dict = {
    en: {
      title: 'Hydro-Québec Tarif D vs. Gas & EV/Solar Payback',
      subtitle: 'Compare gas vs. Hydro-Québec Tarif D ($0.069–$0.1065/kWh) EV charging and solar payback.',
      'inputs.title': 'Driving & Energy Parameters',
      'field.annualKm': 'Annual Driving (km)',
      'field.gasPrice': 'Gas Price ($/L)',
      'field.gasL100': 'Gas Car (L / 100 km)',
      'field.evKwh100': 'EV Efficiency (kWh / 100 km)',
      'field.hydroTier': 'Hydro-Québec Tarif D Rate',
      'opt.tier1': 'Tier 1 (~$0.069/kWh, <=40 kWh/day)',
      'opt.tier2': 'Tier 2 (~$0.1065/kWh, >40 kWh/day)',
      'field.installCost': 'EV Charger / Solar Net Cost ($)',
      'field.solarKwh': 'Annual Solar Output (kWh/yr)',
      'results.title': 'Annual Savings & Payback',
      'res.gasCost': 'Annual Gas Cost',
      'res.evCost': 'Annual Hydro EV Cost',
      'res.totalSave': 'Total Annual Savings',
      'res.payback': 'Payback Period',
      'res.evKwhYr': 'EV Electricity Used / Year',
      'res.solarSave': 'Solar Hydro Bill Offset / Year'
    },
    fr: {
      title: 'Hydro-Québec Tarif D vs Essence et retour VÉ/Solaire',
      subtitle: 'Comparez l’essence au Tarif D d’Hydro-Québec (0,069–0,1065 $/kWh) pour VÉ et panneaux solaires.',
      'inputs.title': 'Paramètres de conduite et d’énergie',
      'field.annualKm': 'Kilométrage annuel (km)',
      'field.gasPrice': 'Prix de l’essence ($/L)',
      'field.gasL100': 'Voiture à essence (L / 100 km)',
      'field.evKwh100': 'Consommation VÉ (kWh / 100 km)',
      'field.hydroTier': 'Tarif D Hydro-Québec',
      'opt.tier1': '1re tranche (~0,069 $/kWh, <=40 kWh/jour)',
      'opt.tier2': '2e tranche (~0,1065 $/kWh, >40 kWh/jour)',
      'field.installCost': 'Coût net borne VÉ / solaire ($)',
      'field.solarKwh': 'Production solaire annuelle (kWh/an)',
      'results.title': 'Économies annuelles et retour',
      'res.gasCost': 'Coût annuel essence',
      'res.evCost': 'Coût annuel Hydro VÉ',
      'res.totalSave': 'Économie annuelle totale',
      'res.payback': 'Période de retour',
      'res.evKwhYr': 'Électricité VÉ / an',
      'res.solarSave': 'Économie solaire Hydro / an'
    }
  };

  AV_I18N.registerTranslations(dict);
  AV_UI.initShell();

  const ids = ['annualKm', 'gasPrice', 'gasL100', 'evKwh100', 'hydroTier', 'installCost', 'solarKwh'];
  function calculate() {
    const km = Number(document.getElementById('annualKm').value) || 0;
    const gasPrice = Number(document.getElementById('gasPrice').value) || 0;
    const gasL100 = Number(document.getElementById('gasL100').value) || 0;
    const evKwh100 = Number(document.getElementById('evKwh100').value) || 0;
    const tier = document.getElementById('hydroTier').value;
    const installCost = Number(document.getElementById('installCost').value) || 0;
    const solarKwh = Number(document.getElementById('solarKwh').value) || 0;

    const rate = tier === 'tier2'
      ? QUEBEC_RULES.HYDRO_QUEBEC_TARIF_D_2026.TIER2_RATE
      : QUEBEC_RULES.HYDRO_QUEBEC_TARIF_D_2026.TIER1_RATE;

    const gasCost = (km / 100) * gasL100 * gasPrice;
    const evKwh = (km / 100) * evKwh100;
    const evCost = evKwh * rate;
    const solarSave = solarKwh * rate;
    const totalSave = Math.max(0, gasCost - evCost + solarSave);
    const payback = totalSave > 0 ? installCost / totalSave : 0;

    document.getElementById('outGasCost').textContent = AV_UI.formatCAD(gasCost);
    document.getElementById('outEvCost').textContent = AV_UI.formatCAD(evCost);
    document.getElementById('outTotalSave').textContent = AV_UI.formatCAD(totalSave);
    document.getElementById('outPayback').textContent = payback.toFixed(1) + (AV_I18N.getLang() === 'fr' ? ' ans' : ' yrs');
    document.getElementById('outEvKwh').textContent = Math.round(evKwh).toLocaleString() + ' kWh';
    document.getElementById('outSolarSave').textContent = AV_UI.formatCAD(solarSave);
  }

  ids.forEach((id) => document.getElementById(id).addEventListener('input', calculate));
  document.addEventListener('av:langchange', calculate);
  calculate();
})();
