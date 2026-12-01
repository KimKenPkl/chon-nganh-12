const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
global.window = global;
global.document = {
  querySelector: () => null, querySelectorAll: () => [],
  createElement: () => ({}), addEventListener: () => {}
};
['data/tohop.js', 'data/nhomnganh.js', 'data/nganh.js', 'data/truong.js',
 'core.js', 'data/riasec.js', 'ui.js', 'app.js', 'page.js'].forEach(function (f) {
  require(path.join(R, 'assets', f));
});

let n = 0;
function eq(name, got, want) {
  const ok = String(got) === String(want);
  if (!ok) { console.log('FAIL ' + name + ' got=' + got + ' want=' + want); n++; }
  else console.log('ok   ' + name);
}

const C = window.CN;
const P = C.app;


eq('tien 28', P.tien(28, true).indexOf('28') >= 0, true);
eq('tien 1400 co ty', P.tien(1400, true).indexOf('\u1ef7') >= 0, true);
eq('khoa cntt', P.khoa({ hp: [28, 45], tang: 9 }, 'cntt').indexOf('&ndash;') >= 0, true);
eq('nam yk', P.nam('yk'), 6);
eq('nam cntt', P.nam('cntt'), 4);
eq('so nganh', (window.NGANH || []).length, 54);
eq('so truong', (window.TRUONG || []).length, 33);
eq('so tohop', (window.TO_HOP || []).length, 67);

// Moi truong phai co it nhat 1 nganh hop le va moi nganh co toHop hop le
const codes = new Set((window.TO_HOP || []).map((x) => x.ma));
let bad1 = 0, bad2 = 0;
(window.TRUONG || []).forEach(function (t) {
  if (!t.ng || !t.ng.length) bad1++;
  t.ng.forEach(function (m) { if (!window.NGANH.some((g) => g.ma === m)) bad1++; });
});
(window.NGANH || []).forEach(function (g) {
  g.toHop.forEach(function (hk) { if (!codes.has(hk)) bad2++; });
});
eq('truong tro nham nganh (phan hien thi)', bad1, 0);
eq('toHop la trong du lieu hien thi', bad2, 0);

console.log('--- ' + (n ? 'FAIL ' + n : 'ALL OK') + ' ---');
process.exit(n ? 1 : 0);
