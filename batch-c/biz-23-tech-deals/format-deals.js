#!/usr/bin/env node
/**
 * Zero-API Node.js Deal-Formatter Script
 * Usage: node format-deals.js [deals.json]
 */
const fs = require('fs');
const path = require('path');

const inputPath = process.argv[2] || path.join(__dirname, 'deals.json');
const deals = JSON.parse(fs.readFileSync(inputPath, 'utf8'));

const lines = [
  '# Weekly $0-Upfront AI & Tech Deals Roundup',
  '',
  ...deals.map((d, i) => {
    const savings = d.regularPrice > 0 ? Math.round(((d.regularPrice - d.dealPrice) / d.regularPrice) * 100) : 0;
    return `## ${i + 1}. ${d.title} (${savings}% OFF — $${d.dealPrice} ${d.currency || 'CAD'})\n- **Category:** ${d.category}\n- **Why it's worth it:** ${d.note}\n- **Link:** ${d.url}\n`;
  })
];

const outPath = path.join(__dirname, 'formatted-newsletter.md');
fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
console.log(`Generated ${outPath} with ${deals.length} deals.`);
