const fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '..');
const okc = (p) => p < 128 || (p >= 0xa0 && p <= 0x24f) || (p >= 0x1e00 && p <= 0x1eff) || p === 0x2014 || p === 0x2013 || p === 0x2026 || p === 0x2022 || p === 0x2192 || p === 0xd7 || p === 0xb0 || (p >= 0x3b1 && p <= 0x3c9);
let n = 0, tot = 0;
function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (/^(node_modules|\.git|\.opencode)$/.test(e.name)) continue;
    const f = path.join(d, e.name);
    if (e.isDirectory()) { walk(f); continue; }
    if (!/\.(js|css|html|md|json|txt|svg)$/.test(e.name)) continue;
    tot++;
    const lines = fs.readFileSync(f, 'utf8').split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
 for (const c of lines[i]) {
        const p = c.codePointAt(0);
        if (!okc(p)) {
          console.log('BAD ' + path.relative(R, f) + ':' + (i + 1) + ' U+' + p.toString(16) + ' ' + JSON.stringify(c));
          n++;
          break;
        }
      }
    }
  }
}
walk(R);
console.log(n ? 'FAIL ' + n : 'CLEAN ' + tot);
process.exit(n ? 1 : 0);
