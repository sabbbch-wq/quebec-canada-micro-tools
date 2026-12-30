#!/usr/bin/env node
/**
 * Generates 3 120-Page 6x9 KDP Print-Ready HTML-to-PDF Interiors:
 * 1) Revenu Québec Mileage Logbook (EN/FR)
 * 2) Gym PR & Progressive Overload Logbook
 * 3) Daily Health & Symptom Tracker
 * Usage: node generate-kdp-interiors.js
 */
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'dist-kdp');
fs.mkdirSync(outDir, { recursive: true });

function buildBook(filename, title, headers, rowsPerPage = 16) {
  const rowHtml = `<tr>${headers.map(() => '<td></td>').join('')}</tr>`.repeat(rowsPerPage);
  const tableHead = `<tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr>`;
  const pages = Array.from({ length: 120 }, (_, i) => `
    <div class="page">
      <div class="hdr"><span>${title}</span><span>Page ${i + 1} / 120</span></div>
      <table><thead>${tableHead}</thead><tbody>${rowHtml}</tbody></table>
    </div>
  `).join('');

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title>
  <style>
    @page { size: 6in 9in; margin: 0.45in; }
    body { font-family: Arial, sans-serif; margin: 0; color: #0f172a; }
    .page { page-break-after: always; }
    .hdr { display: flex; justify-content: space-between; font-size: 10pt; font-weight: 700; margin-bottom: 8px; border-bottom: 1.5px solid #0f172a; padding-bottom: 4px; }
    table { width: 100%; border-collapse: collapse; font-size: 8.5pt; }
    th, td { border: 1px solid #94a3b8; height: 24px; padding: 3px 5px; text-align: left; }
    th { background: #f1f5f9; }
  </style></head><body>${pages}</body></html>`;
  fs.writeFileSync(path.join(outDir, filename), html, 'utf8');
}

buildBook('01-revenu-quebec-mileage-120p.html', 'Revenu Québec Mileage Log / Registre kilométrage', ['Date', 'Destination / Motif', 'Start km', 'End km', 'Business km']);
buildBook('02-gym-pr-logbook-120p.html', 'Strength & PR Workout Logbook', ['Exercise', 'Set 1', 'Set 2', 'Set 3', 'Set 4', 'Notes / PR']);
buildBook('03-health-tracker-120p.html', 'Daily Health, Sleep & Energy Log', ['Date', 'Sleep (h)', 'Water (L)', 'Meals / Notes', 'Energy (1-10)']);

console.log(`Generated 3 120-page 6x9 KDP interiors in ${outDir}`);
