const hk = new Set(T.filter((x) => x.nangKhieu).map((x) => x.ma));
let e9 = 0;
G.forEach((g) => {
  const co = g.toHop.some((c) => hk.has(c));
  if (g.nangKhieu && !co) { console.log('ERR ' + g.ma + ' thieu to hop nang khieu'); e9++; }
  if (!g.nangKhieu && g.toHop.every((c) => hk.has(c))) { console.log('ERR ' + g.ma + ' chi co to hop nang khieu'); e9++; }
});
if (e9) e += e9;
console.log(e9 ? 'FAIL nang khieu ' + e9 : 'OK nang khieu: ' + hk.size + ' to hop');
