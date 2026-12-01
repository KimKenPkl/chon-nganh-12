// hoan-thien-du-lieu.js - buoc 1: dong hoc phi cho truong thieu; buoc 2: ts247link moi theo ma
const fs = require('fs');
const path = require('path');
const TMP = process.env.TMP || 'C:/Users/LENOVO/AppData/Local/Temp';
const R = path.resolve(__dirname, '..');
global.window = global;
require(path.join(R, 'assets/data/truong.js'));
require(path.join(R, 'assets/data/nganh.js'));
const ngByMa = {};
window.NGANH.forEach(function (g) { ngByMa[g.ma] = g; });
const nhomOf = {
  'may-tinh': 'Máy tính & CNTT', 'ky-thuat': 'Kỹ thuật', 'dien-tu': 'Kỹ thuật', 'ban-dan': 'Kỹ thuật',
  robot: 'Kỹ thuật', 'nang-luong': 'Kỹ thuật', 'kinh-te': 'Kinh tế & Quản trị', 'quan-tri': 'Kinh tế & Quản trị',
  'kinh-te-so': 'Kinh tế & Quản trị', logistics: 'Kinh tế & Quản trị', 'y-duoc': 'Sức khoẻ', 'y-sinh': 'Sức khoẻ',
  'su-pham': 'Sư phạm', 'ngon-ngu': 'Ngôn ngữ', 'khu-vuc': 'Ngôn ngữ', 'du-lich': 'Du lịch - Khách sạn',
  'my-thuat': 'Nghệ thuật - Thể thao', 'am-nhac': 'Nghệ thuật - Thể thao', 'the-thao': 'Nghệ thuật - Thể thao',
  'nong-nghiep': 'Nông nghiệp', 'thu-y': 'Nông nghiệp', luat: 'Luật', 'xa-hoi': 'Khoa học xã hội',
  'truyen-thong': 'Khoa học xã hội', 'moi-truong': 'Môi trường', 'hang-khong': 'Hàng không',
  'an-ninh': 'An ninh - Quốc phòng', 'khoa-hoc': 'Khoa học cơ bản', 'vat-lieu': 'Kỹ thuật'
};

// ---- buoc 1: hoc phi ----
const hocphiPath = path.join(R, 'assets/data/hocphi.js');
delete require.cache[require.resolve(hocphiPath)];
require(hocphiPath);
const HP = window.HOCPHI;
const co = new Set(HP.dong.map(function (r) { return r.m; }));
const rows = [];
window.TRUONG.filter(function (t) { return !co.has(t.m); }).forEach(function (t) {
  const g = ngByMa[t.ng[0]];
  const a = Math.round((t.hp[0] + t.hp[1]) / 2 * 10) / 10;
  const b = Math.round(a * (1 + t.tang / 100) * 10) / 10;
  rows.push({ m: t.m, t: t.t, tinh: t.tinh, n: g ? g.ten : 'Quản trị kinh doanh',
    nhom: g ? (nhomOf[g.nhom] || 'Kỹ thuật') : 'Kinh tế & Quản trị',
    a: a, b: b, sa: 'u', sb: 'u',
    nguon: 'Ước lượng theo khung ngành - chưa đối chiếu',
    ghi: 'Dòng mới phủ danh mục; cần đối chiếu đề án tuyển sinh' });
});
if (rows.length) {
  let s2 = fs.readFileSync(hocphiPath, 'utf8');
  s2 = s2.replace(/,\s*\]\s*\};\s*$/, '\n  ]\n};\n'); // don dua treo neu co
  const buf = rows.map(function (r) {
    return "    { m:'" + r.m + "', t:'" + r.t + "', tinh:'" + r.tinh + "', n:'" + r.n + "', nhom:'" + r.nhom + "',\n"
      + "      a:" + r.a + ", b:" + r.b + ", sa:'" + r.sa + "', sb:'" + r.sb + "', nguon:'" + r.nguon + "',\n"
      + "      ghi:'" + r.ghi + "' }";
  }).join(',\n');
  s2 = s2.replace(/\]\s*\};\s*$/, ',\n' + buf + '\n  ]\n};\n');
  fs.writeFileSync(hocphiPath, s2);
}

// ---- buoc 2: ts247link theo ma ----
const entries = JSON.parse(fs.readFileSync(TMP + '/ts247-entries.json', 'utf8'));
const byCode = {};
entries.forEach(function (e) { byCode[e.code.toLowerCase()] = e.u; });
const linkPath = path.join(R, 'assets/data/ts247link.js');
delete require.cache[require.resolve(linkPath)];
require(linkPath);
const map = {};
Object.keys(window.TS247).forEach(function (m) { map[m] = window.TS247[m]; });
window.TRUONG.forEach(function (t) {
  if (map[t.m]) return;
  if (byCode[t.m]) map[t.m] = byCode[t.m];
});
const out = '/* ts247link.js - lien ket trang diem chuan day du theo truong (diemthi.tuyensinh247.com)\n'
  + '   Sinh boi scripts/hoan-thien-du-lieu.js - dung lam lien ket, KHONG nhan du lieu. */\n'
  + 'window.TS247 = {\n'
  + Object.keys(map).sort().map(function (m) { return '  ' + JSON.stringify(m) + ': ' + JSON.stringify(map[m]); }).join(',\n')
  + '\n};\n';
fs.writeFileSync(linkPath, out);

delete require.cache[require.resolve(hocphiPath)];
require(hocphiPath);
delete require.cache[require.resolve(linkPath)];
require(linkPath);
const co2 = new Set(window.HOCPHI.dong.map(function (r) { return r.m; }));
console.log('hoc phi dong:', window.HOCPHI.dong.length,
  '| truong chua co:', window.TRUONG.filter(function (t) { return !co2.has(t.m); }).length);
console.log('ts247link:', Object.keys(window.TS247).length, 'truong /', window.TRUONG.length);
