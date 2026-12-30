#!/usr/bin/env node
/**
 * Zero-API Bulk E-Commerce Product Description & Image Alt-Text Generator
 * Usage: node bulk-ecom-copy.js [sample-products.csv]
 */
const fs = require('fs');
const path = require('path');

const csvPath = process.argv[2] || path.join(__dirname, 'sample-products.csv');
const rows = fs.readFileSync(csvPath, 'utf8').trim().split(/\r?\n/).slice(1);

const output = ['SKU,Title,SEO Description,Image Alt-Text'];
rows.forEach((line) => {
  const [sku, title, category, material, benefit] = line.split(',');
  const desc = `Upgrade your ${category} routine with the ${title}. Crafted from durable ${material}, designed to ${benefit}. Ships fast across Canada.`;
  const alt = `${title} made of ${material} for ${category}`;
  output.push(`"${sku}","${title}","${desc}","${alt}"`);
});

const outPath = path.join(__dirname, 'generated-ecom-copy.csv');
fs.writeFileSync(outPath, output.join('\n'), 'utf8');
console.log(`Generated ${rows.length} SEO descriptions + alt-texts -> ${outPath}`);
