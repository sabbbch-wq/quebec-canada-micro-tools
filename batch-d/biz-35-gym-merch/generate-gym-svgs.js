#!/usr/bin/env node
/**
 * Generates 25 Transparent Minimalist Gym/Lifting Typography SVGs (4500x5400 Printify Ready)
 * Usage: node generate-gym-svgs.js
 */
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'dist-merch');
fs.mkdirSync(outDir, { recursive: true });

const slogans = [
  ['HEAVY', 'SETS ONLY'], ['TRUST THE', 'PROGRESSIVE OVERLOAD'], ['WARMUP IS', 'MY CARDIO'],
  ['NO EGO', 'JUST REPS'], ['SLEEP. EAT.', 'DEADLIFT. REPEAT.'], ['BUILT IN', 'THE WINTER'],
  ['ONE MORE', 'REP'], ['BARBELL', 'THERAPY'], ['PR OR', 'ER'], ['CHALK UP', 'SHUT UP'],
  ['STRENGTH', 'OVER HYPE'], ['CONSISTENCY', 'BEATS INTENSITY'], ['EARN YOUR', 'REST DAY'],
  ['SQUAT', 'BENCH', 'DEADLIFT'], ['SILENT', 'GRIND'], ['5AM', 'IRON CLUB'],
  ['DISCIPLINE', 'EQUALS FREEDOM'], ['LIGHT', 'WEIGHT'], ['BUILT', 'NOT BOUGHT'],
  ['GRAVITY', 'CHECK'], ['ZERO', 'EXCUSES'], ['TRAIN', 'INSANE'],
  ['FOCUS', 'MODE'], ['PURE', 'EFFORT'], ['STRONG', 'TODAY']
];

slogans.forEach((lines, idx) => {
  const name = `gym-${String(idx + 1).padStart(2, '0')}.svg`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="4500" height="5400" viewBox="0 0 4500 5400">
    <g fill="#ffffff" font-family="Impact, Arial Black, sans-serif" text-anchor="middle">
      ${lines.map((l, i) => `<text x="2250" y="${1900 + i * 480}" font-size="380" letter-spacing="14">${l}</text>`).join('')}
      <rect x="1450" y="${1900 + lines.length * 480 - 200}" width="1600" height="24" fill="#14b8a6"/>
    </g>
  </svg>`;
  fs.writeFileSync(path.join(outDir, name), svg, 'utf8');
});

console.log(`Generated ${slogans.length} transparent Printify-ready SVGs in ${outDir}`);
