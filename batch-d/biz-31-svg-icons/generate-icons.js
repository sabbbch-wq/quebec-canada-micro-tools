#!/usr/bin/env node
/**
 * Generates 120 Minimalist 24x24 SaaS/Notion SVG Icons + preview.html
 * Usage: node generate-icons.js
 */
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'dist-icons');
fs.mkdirSync(outDir, { recursive: true });

const baseShapes = [
  '<rect x="3" y="3" width="18" height="18" rx="3"/>',
  '<circle cx="12" cy="12" r="9"/>',
  '<polygon points="12 3 21 19 3 19"/>',
  '<path d="M4 7h16M4 12h16M4 17h10"/>',
  '<path d="M12 3v18M3 12h18"/>',
  '<path d="M5 12l5 5L19 7"/>',
  '<rect x="4" y="6" width="16" height="12" rx="2"/><path d="M4 10h16"/>',
  '<path d="M12 2l3 7h7l-5.5 4.2L18.5 21 12 16.8 5.5 21l2-7.8L2 9h7z"/>',
  '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/>',
  '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/>',
  '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  '<path d="M12 20V10M18 20V4M6 20v-4"/>'
];

const accents = [
  '', '<circle cx="19" cy="5" r="2"/>', '<path d="M8 12h8"/>', '<path d="M12 8v8"/>',
  '<circle cx="12" cy="12" r="2"/>', '<path d="M7 7l10 10"/>', '<path d="M17 7L7 17"/>',
  '<rect x="9" y="9" width="6" height="6" rx="1"/>', '<path d="M9 12h6M12 9v6"/>', '<path d="M6 18L18 6"/>'
];

const gridItems = [];
let count = 0;
for (let s = 0; s < baseShapes.length; s++) {
  for (let a = 0; a < accents.length; a++) {
    count++;
    const name = `icon-${String(count).padStart(3, '0')}.svg`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${baseShapes[s]}${accents[a]}</svg>`;
    fs.writeFileSync(path.join(outDir, name), svg, 'utf8');
    gridItems.push(`<div style="border:1px solid #e2e8f0;padding:12px;border-radius:8px;text-align:center;">${svg}<div style="font-size:10px;margin-top:6px;color:#64748b;">${name}</div></div>`);
  }
}

const previewHtml = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>120 SaaS/Notion SVG Icons</title></head><body style="font-family:sans-serif;padding:24px;"><h1>120 Minimalist 24x24 SaaS/Notion SVG Icons</h1><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(90px,1fr));gap:10px;">${gridItems.join('')}</div></body></html>`;
fs.writeFileSync(path.join(__dirname, 'preview.html'), previewHtml, 'utf8');
console.log(`Generated ${count} SVG icons in ${outDir} + preview.html`);
