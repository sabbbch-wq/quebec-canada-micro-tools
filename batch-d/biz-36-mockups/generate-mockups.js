#!/usr/bin/env node
/**
 * Generates 30 Studio Gradient & Device-Frame Mockup SVGs (1600x1200)
 * Usage: node generate-mockups.js
 */
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'dist-mockups');
fs.mkdirSync(outDir, { recursive: true });

const gradients = [
  ['#0f766e', '#0f172a'], ['#0284c7', '#1e1b4b'], ['#7c2d12', '#18181b'],
  ['#065f46', '#022c22'], ['#4c1d95', '#0f172a'], ['#be123c', '#1e1b4b']
];
const frames = ['browser', 'tablet', 'mobile', 'card', 'spread'];

let count = 0;
gradients.forEach(([c1, c2], gi) => {
  frames.forEach((frame) => {
    count++;
    const name = `mockup-${String(count).padStart(2, '0')}-${frame}.svg`;
    const inner = frame === 'mobile'
      ? '<rect x="610" y="140" width="380" height="920" rx="44" fill="#ffffff" stroke="#1e293b" stroke-width="18"/>'
      : '<rect x="220" y="180" width="1160" height="840" rx="22" fill="#ffffff" stroke="#e2e8f0" stroke-width="6"/><rect x="220" y="180" width="1160" height="44" rx="12" fill="#f1f5f9"/>';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1200" viewBox="0 0 1600 1200">
      <defs><linearGradient id="g${count}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
      <rect width="1600" height="1200" fill="url(#g${count})"/>
      ${inner}
      <text x="800" y="610" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="34" fill="#94a3b8">DROP YOUR DESIGN HERE (${frame.toUpperCase()})</text>
    </svg>`;
    fs.writeFileSync(path.join(outDir, name), svg, 'utf8');
  });
});
console.log(`Generated ${count} studio mockups in ${outDir}`);
