#!/usr/bin/env node
/**
 * Generates 15 EN/FR Metric Torque & Automotive Blueprint Posters (SVG)
 * Usage: node generate-posters.js
 */
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'dist-posters');
fs.mkdirSync(outDir, { recursive: true });

const posters = [
  { id: '01-lug-torque', en: 'METRIC WHEEL LUG TORQUE CHART', fr: 'COUPLES DE SERRAGE — ROUES (Nm)', rows: ['M12 x 1.25 | 95–110 Nm (70–81 lb-ft)', 'M12 x 1.50 | 110–130 Nm (81–96 lb-ft)', 'M14 x 1.50 | 135–160 Nm (100–118 lb-ft)'] },
  { id: '02-winter-tires', en: 'QUEBEC WINTER TIRE MANDATE (DEC 1–MAR 15)', fr: 'PNEUS D’HIVER OBLIGATOIRES (1er DÉC.–15 MARS)', rows: ['Min Legal Tread: 1.6 mm | Recommended: 4.8 mm (6/32")', 'Cold Pressure Check: +1 PSI per -5°C drop', 'Re-torque Alloy Wheels after 100 km'] },
  { id: '03-spark-plugs', en: 'METRIC BOLT GRADE & TORQUE REFERENCE', fr: 'GRADES DE BOULONS MÉTRIQUES ET COUPLES', rows: ['Grade 8.8 M8: 25 Nm | M10: 49 Nm | M12: 85 Nm', 'Grade 10.9 M8: 35 Nm | M10: 70 Nm | M12: 120 Nm', 'Anti-Seize: Reduce dry torque by 15–20%'] }
];

for (let i = 4; i <= 15; i++) {
  posters.push({
    id: `${String(i).padStart(2, '0')}-garage-blueprint`,
    en: `GARAGE REFERENCE SHEET #${i} — METRIC FLUIDS & SPECS`,
    fr: `FICHE ATELIER #${i} — SPÉCIFICATIONS MÉTRIQUES`,
    rows: ['Engine Oil Drain Plug: 30–40 Nm', 'Brake Caliper Bracket: 85–110 Nm', 'Coolant Freeze Protection: -37°C (50/50 Mix)']
  });
}

posters.forEach((p) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1600" viewBox="0 0 1200 1600">
    <rect width="1200" height="1600" fill="#0c4a6e"/>
    <rect x="40" y="40" width="1120" height="1520" fill="none" stroke="#bae6fd" stroke-width="4"/>
    <text x="80" y="130" font-family="Consolas, monospace" font-size="34" font-weight="700" fill="#bae6fd">${p.en}</text>
    <text x="80" y="185" font-family="Consolas, monospace" font-size="28" fill="#7dd3fc">${p.fr}</text>
    <line x1="80" y1="220" x2="1120" y2="220" stroke="#38bdf8" stroke-width="2"/>
    ${p.rows.map((r, idx) => `<text x="80" y="${320 + idx * 90}" font-family="Consolas, monospace" font-size="30" fill="#ffffff">• ${r}</text>`).join('')}
    <text x="80" y="1490" font-family="Consolas, monospace" font-size="22" fill="#7dd3fc">GARAGE BLUEPRINT SERIES • METRIC / IMPERIAL • EN/FR</text>
  </svg>`;
  fs.writeFileSync(path.join(outDir, `${p.id}.svg`), svg, 'utf8');
});

console.log(`Generated ${posters.length} EN/FR garage blueprint posters in ${outDir}`);
