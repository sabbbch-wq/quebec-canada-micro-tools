#!/usr/bin/env node
/**
 * Generates 12 EN/FR Printable Kids Educational Wall Charts (Canadian/Quebec Themes)
 * Usage: node generate-charts.js
 */
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'dist-charts');
fs.mkdirSync(outDir, { recursive: true });

const charts = [
  { id: '01-alphabet', title: 'Alphabet Bilingue (EN / FR)', items: ['A — Apple / Pomme', 'B — Beaver / Castor', 'C — Caribou / Caribou', 'M — Maple / Érable', 'S — Snowy Owl / Harfang'] },
  { id: '02-numbers', title: 'Numbers 1–10 / Les Chiffres', items: ['1 — One / Un', '2 — Two / Deux', '3 — Three / Trois', '4 — Four / Quatre', '5 — Five / Cinq'] },
  { id: '03-seasons', title: 'Quebec Seasons / Les Saisons', items: ['Winter / Hiver ❄️', 'Spring / Printemps 🌱', 'Summer / Été ☀️', 'Autumn / Automne 🍁'] },
  { id: '04-animals', title: 'Canadian Wildlife / Faune du Canada', items: ['Moose / Orignal', 'Loon / Huard', 'Beluga / Béluga', 'Lynx / Lynx', 'Black Bear / Ours noir'] }
];
for (let i = 5; i <= 12; i++) {
  charts.push({ id: `${String(i).padStart(2, '0')}-chart`, title: `Bilingual Kids Chart #${i} (EN / FR)`, items: ['Colors / Couleurs', 'Shapes / Formes', 'Days / Jours', 'Weather / Météo'] });
}

charts.forEach((c) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1600" viewBox="0 0 1200 1600">
    <rect width="1200" height="1600" fill="#fffbeb"/>
    <rect x="45" y="45" width="1110" height="1510" rx="32" fill="#ffffff" stroke="#0f766e" stroke-width="8"/>
    <text x="90" y="150" font-family="Segoe UI, Arial, sans-serif" font-size="48" font-weight="800" fill="#0f766e">${c.title}</text>
    ${c.items.map((item, idx) => `<rect x="90" y="${230 + idx * 140}" width="1020" height="105" rx="18" fill="#f0fdfa" stroke="#99f6e4" stroke-width="3"/><text x="130" y="${298 + idx * 140}" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="700" fill="#0f172a">${item}</text>`).join('')}
    <text x="90" y="1490" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#64748b">Canadian &amp; Quebec Bilingual Kids Series • EN / FR</text>
  </svg>`;
  fs.writeFileSync(path.join(outDir, `${c.id}.svg`), svg, 'utf8');
});
console.log(`Generated ${charts.length} bilingual kids wall charts in ${outDir}`);
