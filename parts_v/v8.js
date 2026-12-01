const ten = (s) => typeof s === 'string' && s.length > 3 && s.length < 90;
G.forEach((g) => {
  if (!ten(g.ten)) bad(g.ma + ' ten co ky tu la');
});
