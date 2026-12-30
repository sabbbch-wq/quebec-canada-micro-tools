(function () {
  const dict = {
    en: {
      title: 'Subscription Audit & 14.975% Tax-Adjusted Savings',
      subtitle: 'Check off subscriptions you can cancel and see real Quebec GST+QST savings & 5-year TFSA/CELI growth.',
      'inputs.title': 'Add Subscription',
      'field.name': 'Service Name',
      'field.price': 'Pre-Tax Price ($ CAD)',
      'field.cycle': 'Billing Cycle',
      'opt.monthly': 'Monthly',
      'opt.annual': 'Annual',
      'field.taxable': 'Apply 14.975% QC Tax (GST + QST)',
      'btn.add': '+ Add Subscription',
      'col.cancel': 'Cancel?',
      'col.service': 'Service',
      'col.moCost': '/ Mo (Tax Inc.)',
      'results.title': 'Tax-Adjusted Savings',
      'res.totalMo': 'Total Monthly',
      'res.totalYr': 'Total Annual',
      'res.saveYr': 'Annual Savings',
      'res.celi5yr': '5-Yr CELI (5%)'
    },
    fr: {
      title: 'Audit d’abonnements et économies (taxes 14,975 %)',
      subtitle: 'Cochez les abonnements à annuler et voyez l’économie réelle avec TPS+TVQ et croissance CELI sur 5 ans.',
      'inputs.title': 'Ajouter un abonnement',
      'field.name': 'Nom du service',
      'field.price': 'Prix avant taxes ($ CAD)',
      'field.cycle': 'Fréquence',
      'opt.monthly': 'Mensuel',
      'opt.annual': 'Annuel',
      'field.taxable': 'Appliquer taxes QC 14,975 % (TPS + TVQ)',
      'btn.add': '+ Ajouter l’abonnement',
      'col.cancel': 'Annuler ?',
      'col.service': 'Service',
      'col.moCost': '/ mois (taxes inc.)',
      'results.title': 'Économies après taxes',
      'res.totalMo': 'Total mensuel',
      'res.totalYr': 'Total annuel',
      'res.saveYr': 'Économie annuelle',
      'res.celi5yr': 'CELI 5 ans (5 %)'
    }
  };

  AV_I18N.registerTranslations(dict);
  AV_UI.initShell();

  let subs = [
    { id: 1, name: 'Streaming HD', price: 16.49, cycle: 'monthly', taxable: true, cancel: true },
    { id: 2, name: 'Gym Membership', price: 45.0, cycle: 'monthly', taxable: true, cancel: false },
    { id: 3, name: 'Cloud Storage 2TB', price: 129.99, cycle: 'annual', taxable: true, cancel: true }
  ];

  function monthlyCost(sub) {
    const base = sub.cycle === 'annual' ? sub.price / 12 : sub.price;
    return sub.taxable ? base * (1 + QUEBEC_RULES.TAX.COMBINED_RATE) : base;
  }

  function render() {
    const tbody = document.getElementById('subListBody');
    tbody.innerHTML = subs
      .map(
        (s) => `<tr>
          <td><input type="checkbox" data-toggle="${s.id}" ${s.cancel ? 'checked' : ''} /></td>
          <td>${s.name}</td>
          <td style="text-align:right;font-weight:600;">${AV_UI.formatCAD(monthlyCost(s))}</td>
          <td style="text-align:right;"><button type="button" data-del="${s.id}" style="background:none;border:none;color:var(--danger);cursor:pointer;font-weight:700;">✕</button></td>
        </tr>`
      )
      .join('');

    let totalMo = 0;
    let saveMo = 0;
    subs.forEach((s) => {
      const mc = monthlyCost(s);
      totalMo += mc;
      if (s.cancel) saveMo += mc;
    });

    const totalYr = totalMo * 12;
    const saveYr = saveMo * 12;
    // Future value of monthly savings compounded at 5% annual over 5 years
    const r = 0.05 / 12;
    const celi5 = saveMo > 0 ? saveMo * ((Math.pow(1 + r, 60) - 1) / r) : 0;

    document.getElementById('outTotalMo').textContent = AV_UI.formatCAD(totalMo);
    document.getElementById('outTotalYr').textContent = AV_UI.formatCAD(totalYr);
    document.getElementById('outSaveYr').textContent = AV_UI.formatCAD(saveYr);
    document.getElementById('outCeli5Yr').textContent = AV_UI.formatCAD(celi5);

    tbody.querySelectorAll('[data-toggle]').forEach((el) => {
      el.addEventListener('change', (e) => {
        const id = Number(e.target.getAttribute('data-toggle'));
        const item = subs.find((x) => x.id === id);
        if (item) item.cancel = e.target.checked;
        render();
      });
    });

    tbody.querySelectorAll('[data-del]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const id = Number(e.target.getAttribute('data-del'));
        subs = subs.filter((x) => x.id !== id);
        render();
      });
    });
  }

  document.getElementById('addSubBtn').addEventListener('click', () => {
    const name = document.getElementById('subName').value.trim() || 'Subscription';
    const price = Number(document.getElementById('subPrice').value) || 0;
    const cycle = document.getElementById('subCycle').value;
    const taxable = document.getElementById('subTaxable').checked;
    subs.push({ id: Date.now(), name, price, cycle, taxable, cancel: false });
    document.getElementById('subName').value = '';
    render();
  });

  document.addEventListener('av:langchange', render);
  render();
})();
