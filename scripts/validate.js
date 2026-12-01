const fs = require('fs');
const path = require('path');
const R = path.resolve(__dirname, '..');
global.window = global;
const D = ['tohop.js', 'nhomnganh.js', 'nganh.js'];
let e = 0;
const bad = (m) => { console.log('ERR ' + m); e++; };

for (const f of D) {
  const p = path.join(R, 'assets', 'data', f);
  if (fs.existsSync(p)) require(p);
  else bad('thieu ' + f);
}
const T = window.TO_HOP || [];
const N = window.NHOM_NGANH || [];
const G = window.NGANH || [];
if (!T.length || !N.length || !G.length) bad('du lieu rong');

const codes = new Set();
const nid = new Set();
T.forEach((x) => codes.add(x.ma));

N.forEach((n) => { if (nid.has(n.id)) bad('nhom trung ' + n.id); nid.add(n.id); });
const seen = new Set();

G.forEach((g) => {
  if (!g.ma) bad('nganh thieu ma');
  if (seen.has(g.ma)) bad('nganh trung ma ' + g.ma);
  seen.add(g.ma);
});

G.forEach((g) => {
  if (!g.ten || g.ten.length < 4) bad(g.ma + ' ten loi');
  if (!nid.has(g.nhom)) bad(g.ma + ' nhom la ' + g.nhom);
  if (!Array.isArray(g.toHop) || !g.toHop.length) bad(g.ma + ' thieu toHop');
  else g.toHop.forEach((c) => { if (!codes.has(c)) bad(g.ma + ' toHop la ' + c); });
});

G.forEach((g) => {
  const r = g.riasec || {};
  const ks = Object.keys(r);
  if (ks.length !== 6) bad(g.ma + ' riasec thieu kieu');
  ks.forEach((k) => {
    if ('RIASEC'.indexOf(k) < 0) bad(g.ma + ' riasec khoa la ' + k);
    if (!Number.isInteger(r[k]) || r[k] < 0 || r[k] > 3) bad(g.ma + ' riasec ' + k + '=' + r[k]);
  });
  if (!Array.isArray(g.hp) || g.hp.length !== 2) bad(g.ma + ' hp loi');
  if (!Array.isArray(g.nghe) || g.nghe.length < 1) bad(g.ma + ' nghe loi');
});

const ten = (s) => typeof s === 'string' && s.length > 3 && s.length < 90;
G.forEach((g) => {
  if (!ten(g.ten)) bad(g.ma + ' ten co ky tu la');
});

const hk = new Set(T.filter((x) => x.nangKhieu).map((x) => x.ma));
let e9 = 0;
G.forEach((g) => {
  const co = g.toHop.some((c) => hk.has(c));
  if (g.nangKhieu && !co) { console.log('ERR ' + g.ma + ' thieu to hop nang khieu'); e9++; }
  if (!g.nangKhieu && g.toHop.every((c) => hk.has(c))) { console.log('ERR ' + g.ma + ' chi co to hop nang khieu'); e9++; }
});
if (e9) e += e9;
console.log(e9 ? 'FAIL nang khieu ' + e9 : 'OK nang khieu: ' + hk.size + ' to hop');

const P = path.join(R, 'assets', 'data', 'truong.js');
if (!fs.existsSync(P)) bad('thieu truong.js');
else require(P);
const S = window.TRUONG || [];
if (!S.length) bad('TRUONG rong');
const sm = new Set();
let eS = 0;
const sbad = (m) => { console.log('ERR truong ' + m); eS++; };
S.forEach((s) => {
  if (!s.m || sm.has(s.m)) sbad('ma thieu/trung ' + s.m);
  sm.add(s.m);
  if (!s.t || s.t.length < 8) sbad(s.m + ' ten loi');
  if (['c', 't'].indexOf(s.loai) < 0) sbad(s.m + ' loai la ' + s.loai);
  if (['v', 'u', 'x'].indexOf(s.st) < 0) sbad(s.m + ' st la ' + s.st);
  if (![1, 2, 3].includes(s.muc)) sbad(s.m + ' muc la ' + s.muc);
  if (!Array.isArray(s.hp) || s.hp.length !== 2) sbad(s.m + ' hp loi');
  else {
    const [lo, hi] = s.hp;
    if (!Number.isFinite(lo) || !Number.isFinite(hi) || lo <= 0 || hi < lo || hi > 200) {
      sbad(s.m + ' hp ngoai le ' + JSON.stringify(s.hp));
    }
  }
  if (!Number.isFinite(s.tang) || s.tang < 0 || s.tang > 20) sbad(s.m + ' tang la ' + s.tang);
  if (!Array.isArray(s.ng) || !s.ng.length) sbad(s.m + ' khong co nganh');
  else {
    s.ng.forEach((x) => { if (seen.has(x) === false) sbad(s.m + ' nganh la ' + x); });
    if (new Set(s.ng).size !== s.ng.length) sbad(s.m + ' nganh trung');
  }
});
const tong = {};
S.forEach((s) => s.ng.forEach((x) => { tong[x] = (tong[x] || 0) + 1; }));
const mo = Object.keys(tong).filter((k) => tong[k] === 1);
console.log('truong=' + S.length + ' cap truong-nganh=' + Object.values(tong).reduce((a, b) => a + b, 0));
if (mo.length) console.log('chi 1 truong: ' + mo.join(', '));
e += eS;

console.log(e ? 'FAIL ' + e : 'OK');
console.log(G.length + ' nganh, ' + N.length + ' nhom, ' + T.length + ' to hop');
process.exit(e ? 1 : 0);

