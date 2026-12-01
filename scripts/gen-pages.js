// gen-pages.js - sinh cac trang cong cu tu index.html
// Moi trang chi la vo rong; noi dung do assets/p-<ten>.js dung ra.
const fs = require('fs');
const path = require('path');
const R = path.resolve(__dirname, '..');
const META = require(path.join(R, 'parts_s', 'meta.js'));

const src = fs.readFileSync(path.join(R, 'index.html'), 'utf8');

const iMain = src.indexOf('<main id="main">');
const iEnd = src.indexOf('</main>');
if (iMain < 0 || iEnd < 0) {
  console.error('Khong tim thay <main> trong index.html');
  process.exit(1);
}

// phan truoc <main> (head + header), va phan sau </main> (footer + script)
let top = src.slice(0, iMain);
const bottom = src.slice(iEnd + '</main>'.length);

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Trang co noi dung tinh trong parts_h/<ten>__*.html thi khong sinh vo rong.
const tinh = {};
for (const f of fs.readdirSync(path.join(R, 'parts_h'))) {
  if (!f.startsWith('_') && f.indexOf('__') > 0) tinh[f.slice(0, f.indexOf('__'))] = 1;
}

const only = process.argv.slice(2);
const names = Object.keys(META).filter(function (n) {
  return n !== 'index' && !tinh[n] && (only.length === 0 || only.indexOf(n) >= 0);
});

const don = [];
for (const name of names) {
  const title = META[name][0];
  const desc = META[name][1];

  let head = top
    .replace(/<title>[^<]*<\/title>/, '<title>' + esc(title) + '</title>')
    .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(desc) + '">')
    .replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(title) + '">')
    .replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(desc) + '">')
    .replace(/data-page="[^"]*"/, 'data-page="' + name + '"');

  // them script cua trang truoc </body>
  const page = head + '<main id="main">\n<div id="noi-dung"></div>\n' + bottom
    .replace('</body>', '<script src="assets/p-' + name + '.js"></script>\n</body>');

  fs.writeFileSync(path.join(R, name + '.html'), page, 'utf8');
  don.push(name + '.html  ' + page.length);
}

console.log(don.join('\n'));
