#!/usr/bin/env node
/**
 * Zero-API Node CLI URL Auditor: Checks SEO, Speed, Bill 96 French Toggle & Law 25 Cookies
 * Outputs a clean printable HTML report (open in browser -> Save as PDF).
 * Usage: node audit-url.js https://example.com
 */
const fs = require('fs');
const http = require('http');
const https = require('https');
const path = require('path');

const targetUrl = process.argv[2];
if (!targetUrl) {
  console.error('Usage: node audit-url.js https://example.com');
  process.exit(1);
}

const client = targetUrl.startsWith('https') ? https : http;
const start = Date.now();

client.get(targetUrl, (res) => {
  let body = '';
  res.on('data', (chunk) => (body += chunk));
  res.on('end', () => {
    const ttfbMs = Date.now() - start;
    const titleMatch = body.match(/<title[^>]*>([^<]*)<\/title>/i);
    const metaDesc = body.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
    const hasH1 = /<h1[\s>]/i.test(body);
    const hasFrToggle = /(français|french|lang=["']fr["']|\/fr\b)/i.test(body);
    const hasLaw25 = /(loi\s*25|law\s*25|confidentialit|privacy|cookie)/i.test(body);

    const checks = [
      ['HTTP Status', res.statusCode, res.statusCode === 200 ? 'PASS' : 'WARN'],
      ['Response Time (TTFB)', `${ttfbMs} ms`, ttfbMs < 800 ? 'PASS' : 'WARN'],
      ['Title Tag', titleMatch ? titleMatch[1].trim() : 'Missing', titleMatch ? 'PASS' : 'FAIL'],
      ['Meta Description', metaDesc ? metaDesc[1].trim().slice(0, 60) + '...' : 'Missing', metaDesc ? 'PASS' : 'FAIL'],
      ['H1 Heading Present', hasH1 ? 'Yes' : 'No', hasH1 ? 'PASS' : 'FAIL'],
      ['Bill 96 French Signal', hasFrToggle ? 'Detected' : 'Not Detected', hasFrToggle ? 'PASS' : 'WARN'],
      ['Law 25 Privacy/Cookie Signal', hasLaw25 ? 'Detected' : 'Not Detected', hasLaw25 ? 'PASS' : 'WARN']
    ];

    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>SEO & Quebec Compliance Audit</title>
    <style>body{font-family:Arial,sans-serif;max-width:800px;margin:30px auto;padding:20px;}table{width:100%;border-collapse:collapse;}th,td{border:1px solid #cbd5e1;padding:10px;text-align:left;}th{background:#f1f5f9;}.PASS{color:#16a34a;font-weight:700;}.WARN{color:#d97706;font-weight:700;}.FAIL{color:#dc2626;font-weight:700;}</style>
    </head><body><h1>Website Audit Report: ${targetUrl}</h1><p>Generated: ${new Date().toISOString()}</p>
    <table><thead><tr><th>Check</th><th>Observed</th><th>Status</th></tr></thead><tbody>
    ${checks.map(([k, v, s]) => `<tr><td>${k}</td><td>${v}</td><td class="${s}">${s}</td></tr>`).join('')}
    </tbody></table></body></html>`;

    const outPath = path.join(__dirname, 'audit-report.html');
    fs.writeFileSync(outPath, html, 'utf8');
    console.log(`Audit complete -> ${outPath}`);
  });
}).on('error', (err) => {
  console.error('Request failed:', err.message);
  process.exit(1);
});
