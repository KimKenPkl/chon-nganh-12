G.forEach((g) => {
  if (!g.ten || g.ten.length < 4) bad(g.ma + ' ten loi');
  if (!nid.has(g.nhom)) bad(g.ma + ' nhom la ' + g.nhom);
  if (!Array.isArray(g.toHop) || !g.toHop.length) bad(g.ma + ' thieu toHop');
  else g.toHop.forEach((c) => { if (!codes.has(c)) bad(g.ma + ' toHop la ' + c); });
});
