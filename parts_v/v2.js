for (const f of D) {
  const p = path.join(R, 'assets', 'data', f);
  if (fs.existsSync(p)) require(p);
  else bad('thieu ' + f);
}
const T = window.TO_HOP || [];
const N = window.NHOM_NGANH || [];
const G = window.NGANH || [];
if (!T.length || !N.length || !G.length) bad('du lieu rong');
