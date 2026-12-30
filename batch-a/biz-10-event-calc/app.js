(function () {
  const dict = {
    en: {
      title: 'Wedding & Event Drink / Catering Quantity Calculator',
      subtitle: 'Estimate SAQ wine bottles, beer cans, non-alcoholic drinks, ice, and catering portions with 14.975% QC tax.',
      'inputs.title': 'Event Parameters',
      'field.guests': 'Total Guests',
      'field.hours': 'Event Duration (Hours)',
      'field.drinkersPct': 'Alcohol Drinkers (%)',
      'field.wineSharePct': 'Wine vs. Beer/Cocktails (% Wine)',
      'field.cateringPerHead': 'Catering Cost / Guest ($ Pre-Tax)',
      'field.appsPerHr': 'Cocktail Appetizer Pieces / Guest / Hr',
      'results.title': 'Shopping & Catering Quantities',
      'res.wineBottles': 'Wine Bottles (750ml)',
      'res.beerCans': 'Beer / Cider Cans',
      'res.nonAlc': 'Non-Alc Drinks (355ml)',
      'res.iceKg': 'Ice Needed (kg)',
      'res.appPieces': 'Appetizer Pieces (1st Hour + 10% buffer)',
      'res.mainPortions': 'Main Course Portions (+5% buffer)',
      'res.cateringTotal': 'Est. Catering Total (incl. 14.975% QC Tax)'
    },
    fr: {
      title: 'Calculatrice de boissons et traiteur (Mariage / Événement)',
      subtitle: 'Estimez vos bouteilles de vin SAQ, canettes, boissons sans alcool, glace et portions avec taxes QC 14,975 %.',
      'inputs.title': 'Paramètres de l’événement',
      'field.guests': 'Nombre d’invités',
      'field.hours': 'Durée (heures)',
      'field.drinkersPct': 'Buveurs d’alcool (%)',
      'field.wineSharePct': 'Part du vin vs bière/cocktails (% vin)',
      'field.cateringPerHead': 'Coût traiteur / invité ($ avant taxes)',
      'field.appsPerHr': 'Bouchées cocktail / invité / heure',
      'results.title': 'Quantités et budget traiteur',
      'res.wineBottles': 'Bouteilles de vin (750 ml)',
      'res.beerCans': 'Canettes bière / cidre',
      'res.nonAlc': 'Sans alcool (355 ml)',
      'res.iceKg': 'Glace requise (kg)',
      'res.appPieces': 'Bouchées (1re heure + 10 % marge)',
      'res.mainPortions': 'Plats principaux (+ 5 % marge)',
      'res.cateringTotal': 'Total traiteur est. (avec taxes 14,975 %)'
    }
  };

  AV_I18N.registerTranslations(dict);
  AV_UI.initShell();

  const ids = ['guests', 'hours', 'drinkersPct', 'wineSharePct', 'cateringPerHead', 'appsPerHr'];
  function calculate() {
    const guests = Math.max(0, Number(document.getElementById('guests').value) || 0);
    const hours = Math.max(1, Number(document.getElementById('hours').value) || 1);
    const drinkersPct = (Number(document.getElementById('drinkersPct').value) || 0) / 100;
    const wineShare = (Number(document.getElementById('wineSharePct').value) || 0) / 100;
    const cateringPerHead = Number(document.getElementById('cateringPerHead').value) || 0;
    const appsPerHr = Number(document.getElementById('appsPerHr').value) || 0;

    // Standard rule: 2 drinks in hour 1 + 1 drink per additional hour per drinker
    const drinkers = guests * drinkersPct;
    const drinksPerDrinker = 1 + hours;
    const totalAlcDrinks = drinkers * drinksPerDrinker;

    const wineBottles = Math.ceil((totalAlcDrinks * wineShare) / 5);
    const beerCans = Math.ceil(totalAlcDrinks * (1 - wineShare));
    const nonAlc = Math.ceil(guests * (hours * 0.8));
    const iceKg = Math.ceil(guests * 0.7);
    const apps = Math.ceil(guests * appsPerHr * 1.1);
    const mains = Math.ceil(guests * 1.05);
    const cateringTotal = guests * cateringPerHead * (1 + QUEBEC_RULES.TAX.COMBINED_RATE);

    document.getElementById('outWine').textContent = wineBottles;
    document.getElementById('outBeer').textContent = beerCans;
    document.getElementById('outNonAlc').textContent = nonAlc;
    document.getElementById('outIce').textContent = iceKg + ' kg';
    document.getElementById('outApps').textContent = apps;
    document.getElementById('outMains').textContent = mains;
    document.getElementById('outCatering').textContent = AV_UI.formatCAD(cateringTotal);
  }

  ids.forEach((id) => document.getElementById(id).addEventListener('input', calculate));
  document.addEventListener('av:langchange', calculate);
  calculate();
})();
