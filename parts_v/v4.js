N.forEach((n) => { if (nid.has(n.id)) bad('nhom trung ' + n.id); nid.add(n.id); });
const seen = new Set();
