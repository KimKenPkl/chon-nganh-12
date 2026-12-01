// fix-names.js - sua scripts/them-toan-canh.js: regex mat dau thoat + cum tu con thieu
const fs = require('fs');
const path = require('path');
const R = path.resolve(__dirname, '..');
let s = fs.readFileSync(path.join(R, 'scripts/them-toan-canh.js'), 'utf8');
const lines = s.split('\n');
const out = [];
for (let i = 0; i < lines.length; i++) {
  const L = lines[i];
  if (L.indexOf('Hệ (Quan Su|Quân sự') >= 0) {
    out.push("    .replace(/\\s*Hệ (Quan Su|Quân sự|Quân Su).*$/, '').replace(/\\s+$/, '');");
    continue;
  }
  if (L.indexOf('replace(/s*Hệ Quân Sự') >= 0 || L.indexOf('replace(/Hệ quan Su') >= 0 || L.indexOf(".replace(/s+$/'") >= 0) continue;
  out.push(L);
}
s = out.join('\n');
if (s.indexOf("'quan su','Quân sự'") < 0) {
  s = s.replace("['vien','Viện']", "['vien','Viện'],['quan su','Quân sự'],['dan su','Dân sự'],['ki thuat','Kỹ thuật'],['khoa hoc quan su','Khoa học Quân sự']");
}
fs.writeFileSync(path.join(R, 'scripts/them-toan-canh.js'), s);
console.log('fixed');
