#!/usr/bin/env node
// Build one self-contained HTML file from the project (handy for sharing the site as a single file).
// Usage: node tools/build-single.js [output path]   (default: dist/mizu-japanese.html)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const out = path.resolve(process.argv[2] || path.join(root, 'dist', 'mizu-japanese.html'));
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const read = f => fs.readFileSync(path.join(root, f.split('?')[0]), 'utf8');
const dataUri = f => 'data:image/png;base64,' + fs.readFileSync(path.join(root, f)).toString('base64');
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (m, f) => /^https?:/.test(f) ? m : '<style>\n' + read(f) + '</style>');
html = html.replace(/<script src="([^"]+)"><\/script>/g, (m, f) => /^https?:/.test(f) ? m : '<script>\n' + read(f).replace(/<\/script/gi, '<\\/script') + '</script>');
html = html.replace('<link rel="icon" href="favicon.ico" sizes="any">\n', '');
html = html.replace(/href="(assets\/icons\/[^"]+\.png)"/g, (m, f) => 'href="' + dataUri(f) + '"');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log('Wrote', path.relative(process.cwd(), out), (fs.statSync(out).size / 1048576).toFixed(1) + ' MB');
