global.window = global;
require('../assets/data/tohop.js');
require('../assets/data/nhomnganh.js');
require('../assets/data/nganh.js');
require('../assets/data/truong.js');

const G = window.NGANH.map((g) => g.ma);
const S = window.TRUONG;
const cov = {};
G.forEach((k) => { cov[k] = 0; });
S.forEach((t) => t.ng.forEach((m) => { cov[m] = (cov[m] || 0) + 1; }));

const miss = G.filter((k) => !cov[k]);
const one = G.filter((k) => cov[k] === 1);
const cap = S.reduce((a, t) => a + t.ng.length, 0);

console.log('nganh=' + G.length + ' truong=' + S.length + ' cap=' + cap);
console.log('KHONG truong nao: ' + (miss.length ? miss.join(', ') : 'khong'));
console.log('Chi 1 truong: ' + (one.length ? one.join(', ') : 'khong'));

const tinh = {};
S.forEach((t) => { tinh[t.tinh] = (tinh[t.tinh] || 0) + 1; });
console.log('tinh: ' + JSON.stringify(tinh));

const nhom = {};
window.NGANH.forEach((g) => { nhom[g.nhom] = (nhom[g.nhom] || 0) + 1; });
console.log('nhom: ' + JSON.stringify(nhom));
