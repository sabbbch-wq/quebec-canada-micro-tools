(function () {
  const dict = {
    en: {
      title: 'Dog & Cat Daily Calorie (RER/MER) & Portion Calculator',
      subtitle: 'Veterinary RER = 70 × (weight kg)^0.75 formula with activity multiplier and daily cup/gram portions.',
      'inputs.title': 'Pet & Food Details',
      'field.species': 'Species',
      'opt.dog': 'Dog',
      'opt.cat': 'Cat',
      'field.unit': 'Weight Unit',
      'field.weight': 'Pet Weight',
      'field.factor': 'Life Stage / Activity',
      'opt.neuteredDog': 'Neutered Adult Dog (1.6x)',
      'opt.intactDog': 'Intact Adult Dog (1.8x)',
      'opt.activeDog': 'Active / Working / Puppy (2.5x)',
      'opt.weightLoss': 'Weight Loss (1.0x)',
      'opt.neuteredCat': 'Neutered Adult Cat (1.2x)',
      'opt.intactCat': 'Intact Adult Cat (1.4x)',
      'field.kcalPerCup': 'Food Density (kcal / cup)',
      'field.meals': 'Meals / Day',
      'results.title': 'Daily Feeding Plan',
      'res.mer': 'Daily Calories (MER)',
      'res.rer': 'Resting (RER)',
      'res.cupsDay': 'Cups / Day',
      'res.cupsMeal': 'Cups / Meal'
    },
    fr: {
      title: 'Calculatrice de calories et portions (Chien et Chat)',
      subtitle: 'Formule vétérinaire RER = 70 × (poids kg)^0,75 avec facteur d’activité et portions par repas.',
      'inputs.title': 'Profil de l’animal et nourriture',
      'field.species': 'Espèce',
      'opt.dog': 'Chien',
      'opt.cat': 'Chat',
      'field.unit': 'Unité de poids',
      'field.weight': 'Poids de l’animal',
      'field.factor': 'Stade de vie / activité',
      'opt.neuteredDog': 'Chien adulte stérilisé (1,6x)',
      'opt.intactDog': 'Chien adulte non stérilisé (1,8x)',
      'opt.activeDog': 'Actif / Chiot (2,5x)',
      'opt.weightLoss': 'Perte de poids (1,0x)',
      'opt.neuteredCat': 'Chat adulte stérilisé (1,2x)',
      'opt.intactCat': 'Chat adulte non stérilisé (1,4x)',
      'field.kcalPerCup': 'Densité calorique (kcal / tasse)',
      'field.meals': 'Repas / jour',
      'results.title': 'Plan alimentaire quotidien',
      'res.mer': 'Calories / jour (MER)',
      'res.rer': 'Repos (RER)',
      'res.cupsDay': 'Tasses / jour',
      'res.cupsMeal': 'Tasses / repas'
    }
  };

  AV_I18N.registerTranslations(dict);
  AV_UI.initShell();

  const ids = ['species', 'unit', 'weight', 'factor', 'kcalPerCup', 'meals'];
  function calculate() {
    const unit = document.getElementById('unit').value;
    const rawWeight = Number(document.getElementById('weight').value) || 0;
    const kg = unit === 'lbs' ? rawWeight * 0.45359237 : rawWeight;
    const factor = Number(document.getElementById('factor').value) || 1.6;
    const kcalPerCup = Number(document.getElementById('kcalPerCup').value) || 350;
    const meals = Math.max(1, Number(document.getElementById('meals').value) || 2);

    const rer = kg > 0 ? 70 * Math.pow(kg, 0.75) : 0;
    const mer = rer * factor;
    const cupsDay = kcalPerCup > 0 ? mer / kcalPerCup : 0;
    const cupsMeal = cupsDay / meals;

    document.getElementById('outMer').textContent = Math.round(mer) + ' kcal';
    document.getElementById('outRer').textContent = Math.round(rer) + ' kcal';
    document.getElementById('outCupsDay').textContent = cupsDay.toFixed(2);
    document.getElementById('outCupsMeal').textContent = cupsMeal.toFixed(2);
  }

  ids.forEach((id) => document.getElementById(id).addEventListener('input', calculate));
  document.addEventListener('av:langchange', calculate);
  calculate();
})();
