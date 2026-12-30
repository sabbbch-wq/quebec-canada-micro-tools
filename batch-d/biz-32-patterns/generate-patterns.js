#!/usr/bin/env node
/**
 * Generates 30 Seamless Tileable SVG Wallpaper Patterns + preview.html
 * Usage: node generate-patterns.js
 */
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'dist-patterns');
fs.mkdirSync(outDir, { recursive: true });

const palettes = [
  ['#0f172a', '#14b8a6'], ['#1e1b4b', '#818cf8'], ['#18181b', '#f59e0b'],
  ['#064e3b', '#34d399'], ['#31102f', '#f472b6'], ['#0c4a6e', '#38bdf8']
];
const motifs = [
  (fg) => `<circle cx="30" cy="30" r="6" fill="${fg}" fill-opacity="0.25"/>`,
  (fg) => `<path d="M0 30h60M30 0v60" stroke="${fg}" stroke-opacity="0.2" stroke-width="1.5"/>`,
  (fg) => `<polygon points="30,6 54,30 30,54 6,30" fill="none" stroke="${fg}" stroke-opacity="0.28" stroke-width="1.5"/>`,
  (fg) => `<path d="M0 60L60 0M-15 15L15 -15M45 75L75 45" stroke="${fg}" stroke-opacity="0.22" stroke-width="2"/>`,
  (fg) => `<rect x="14" y="14" width="32" height="32" rx="6" fill="none" stroke="${fg}" stroke-opacity="0.25" stroke-width="1.5"/>`
];

let count = 0;
const cards = [];
for (let p = 0; p < palettes.length; p++) {
  for (let m = 0; m < motifs.length; m++) {
    count++;
    const [bg, fg] = palettes[p];
    const name = `pattern-${String(count).padStart(2, '0')}.svg`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240"><defs><pattern id="pat" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="${bg}"/>${motifs[m](fg)}</pattern></defs><rect width="240" height="240" fill="url(#pat)"/></svg>`;
    fs.writeFileSync(path.join(outDir, name), svg, 'utf8');
    cards.push(`<div style="border-radius:10px;overflow:hidden;border:1px solid #cbd5e1;">${svg}<div style="padding:8px;font-size:12px;background:#fff;">${name}</div></div>`);
  }
}

fs.writeFileSync(path.join(__dirname, 'preview.html'), `<!DOCTYPE html><html><body style="font-family:sans-serif;padding:24px;background:#f1f5f9;"><h1>30 Seamless Tileable SVG Patterns</h1><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;">${cards.join('')}</div></body></html>`, 'utf8');
console.log(`Generated ${count} seamless patterns in ${outDir}`);
