// ts247-link.js - sinh assets/data/ts247link.js tu sitemap diemthi.tuyensinh247.com
// Chi lay URL trang diem chuan theo truong de link-out, KHONG nhan du lieu cua ho.
const fs = require('fs');
const path = require('path');
const R = path.resolve(__dirname, '..');
global.window = global;
require(path.join(R, 'assets/data/truong.js'));
const entries = JSON.parse(fs.readFileSync(process.env.TMP + '/ts247-entries.json', 'utf8'));
function nn(s) {
  return s.toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[-—–]/g, ' ').replace(/\s+/g, ' ').trim();
}
function core(s) {
  return nn(s).replace(/dai hoc |truong |hoc vien /, '').replace(/ co so.*$/, '').replace(/ phia (bac|nam)$/, '').trim();
}
const map = {};
// bo 'vnu','dhtn' - chi match duoc mot khoa/co so rieng le, khong dai dien ca truong
window.TRUONG.forEach((t) => {
  if (['vnu', 'dhtn'].indexOf(t.m) >= 0) return;
  const k = core(t.t);
  const hit = entries.find((e) => e.ten === k)
    || entries.find((e) => e.ten.indexOf(k) === 0 && k.length > 6)
    || entries.find((e) => e.ten.includes(k) && k.length > 6)
    || entries.find((e) => k.includes(e.ten) && e.ten.length > 6);
  if (hit) map[t.m] = hit.u;
});
// alias thu cong theo ma chinh thuc tren trang diem chuan
const alias = {
  bkhhcm: 'QSB', uit: 'QSC', khtnhn: 'QHT', khtnhcm: 'QST', ussh: 'QHX', ulis: 'QHF',
  dhnl: 'NLS', hvct: 'HAH', bkdn: 'DDK', due: 'DDQ', hcmute: 'SPK', 'ou-hcm': 'MBS',
  hiu: 'DHB', mdu: 'EIU', dhh: 'HHA', dds: 'DDS', ddf: 'DDF', ktd: 'KTD', dtt: 'TTD', ddy: 'DDY', dda: 'DDA'
};
Object.keys(alias).forEach((m) => {
  const e = entries.find((x) => x.code === alias[m]);
  if (e) map[m] = e.u;
});
const lines = Object.keys(map).sort().map((m) => '  ' + JSON.stringify(m) + ': ' + JSON.stringify(map[m]));
const out = '/* ts247link.js - lien ket trang diem chuan day du theo truong (diemthi.tuyensinh247.com)\n'
  + '   Sinh tu sitemap_diem_chuan_dh_cd.xml bang scripts/ts247-link.js - dung lam lien ket, KHONG nhan du lieu. */\n'
  + 'window.TS247 = {\n' + lines.join(',\n') + '\n};\n';
fs.writeFileSync(path.join(R, 'assets/data/ts247link.js'), out);
console.log('da sinh ts247link.js voi', Object.keys(map).length, 'truong');
