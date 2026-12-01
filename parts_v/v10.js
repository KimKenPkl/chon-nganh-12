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
