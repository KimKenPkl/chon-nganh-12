G.forEach((g) => {
  if (!g.ma) bad('nganh thieu ma');
  if (seen.has(g.ma)) bad('nganh trung ma ' + g.ma);
  seen.add(g.ma);
});
