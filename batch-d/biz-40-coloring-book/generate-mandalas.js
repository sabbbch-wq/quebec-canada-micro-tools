#!/usr/bin/env node
/**
 * Generates 40 Symmetric Mandala/Geometric Printable Coloring Pages (SVG + 40-Page Print HTML)
 * Usage: node generate-mandalas.js
 */
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'dist-mandalas');
fs.mkdirSync(outDir, { recursive: true });

const pageSvgs = [];
for (let m = 1; m <= 40; m++) {
  const petals = 8 + (m % 5) * 2;
  const rings = 4 + (m % 3);
  const elements = [];

  for (let r = 1; r <= rings; r++) {
    const radius = r * 75;
    elements.push(`<circle cx="400" cy="400" r="${radius}" fill="none" stroke="#000" stroke-width="2.5"/>`);
    for (let p = 0; p < petals; p++) {
      const angle = (p * 360) / petals;
      const rx = 18 + r * 6;
      const ry = 35 + r * 12;
      elements.push(`<ellipse cx="400" cy="${400 - radius + 20}" rx="${rx}" ry="${ry}" fill="none" stroke="#000" stroke-width="2.2" transform="rotate(${angle} 400 400)"/>`);
    }
  }
  elements.push('<circle cx="400" cy="400" r="24" fill="none" stroke="#000" stroke-width="3"/>');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800"><rect width="800" height="800" fill="#ffffff"/>${elements.join('')}</svg>`;
  fs.writeFileSync(path.join(outDir, `mandala-${String(m).padStart(2, '0')}.svg`), svg, 'utf8');
  pageSvgs.push(`<div class="page">${svg}</div>`);
}

const bookHtml = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>40 Geometric Mandalas Coloring Book</title>
<style>@page{size:8.5in 11in;margin:0.5in;}body{margin:0;}.page{page-break-after:always;display:flex;justify-content:center;align-items:center;height:9.8in;}svg{max-width:100%;max-height:100%;}</style>
</head><body>${pageSvgs.join('')}</body></html>`;
fs.writeFileSync(path.join(outDir, 'coloring-book-40-pages.html'), bookHtml, 'utf8');

console.log(`Generated 40 mandala SVGs + coloring-book-40-pages.html in ${outDir}`);
