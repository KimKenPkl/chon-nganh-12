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
