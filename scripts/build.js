const fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '..');
const P = path.join(R, 'parts');
const PH = path.join(R, 'parts_h');
const META = require(path.join(R, 'parts_s', 'meta.js'));

const SHARED = { core: 'core.js', ui: 'ui.js', app: 'app.js', page: 'page.js', style: 'style.css' };
const report = [];

function read(dir, f) { return fs.readFileSync(path.join(dir, f), 'utf8'); }
function glue(list, dir) {
  let buf = '';
  for (const f of list) {
    buf += read(dir, f);
    if (!buf.endsWith('\n')) buf += '\n';
  }
  return buf;
}

const buckets = {};
for (const f of fs.readdirSync(P)) {
  if (!/__\d+\.(js|css)$/.test(f)) continue;
  const stem = f.slice(0, f.indexOf('__'));
  const ext = path.extname(f);
  (buckets[stem + ext] = buckets[stem + ext] || []).push(f);
}

for (const key of Object.keys(buckets).sort()) {
  const stem = key.slice(0, key.lastIndexOf('.'));
  buckets[key].sort();
  const body = glue(buckets[key], P);
  const out = SHARED[stem]
    ? path.join(R, 'assets', SHARED[stem])
    : path.join(R, 'assets', 'data', stem + '.js');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, body, 'utf8');
  report.push(path.relative(R, out) + '  ' + buckets[key].length + ' manh  ' + body.length);
}

const headTpl = read(PH, '_head.html');
const foot = read(PH, '_foot.html');
const pages = {};
for (const f of fs.readdirSync(PH)) {
  if (f.startsWith('_') || !f.endsWith('.html')) continue;
  const name = f.slice(0, f.indexOf('__'));
  (pages[name] = pages[name] || []).push(f);
}

const names = Object.keys(pages).sort();
for (const name of names) {
  pages[name].sort();
  const body = glue(pages[name], PH);
  const m = META[name];
  const html = headTpl.split('{{TITLE}}').join(m ? m[0] : name)
    .split('{{DESC}}').join(m ? m[1] : '')
    .split('{{PAGE}}').join(name);
  if (html.indexOf('{{') >= 0) console.log('WARN placeholder ' + name);
  const full = html + body + foot;
  fs.writeFileSync(path.join(R, name + '.html'), full, 'utf8');
  report.push(name + '.html  ' + pages[name].length + ' manh  ' + full.length);
}
