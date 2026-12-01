/* page.js - phan 2: du lieu tong hop */
(function () {
  'use strict';
  var C = window.CN;
  var P = C.app;

  // Tat ca cap truong - nganh, kem so lieu da tinh san
  P.dsCap = function () {
    if (P._cap) return P._cap;
    var ra = [];
    (window.TRUONG || []).forEach(function (t) {
      (t.ng || []).forEach(function (ma) {
        var g = P.timNganh(ma);
        if (!g) return;
        var nam = P.nam(ma);
        var tong = C.khoangTong(t, ma);
        ra.push({
          t: t,
          g: g,
          nam: nam,
          hpThap: t.hp[0],
          hpCao: t.hp[1],
          tongThap: tong[0],
          tongCao: tong[1]
        });
      });
    });
    P._cap = ra;
    return ra;
  };

  P.dsTinh = function () {
    var s = {};
    (window.TRUONG || []).forEach(function (t) { s[t.tinh] = 1; });
    return Object.keys(s).sort();
  };

  P.dsNhom = function () {
    var d = {};
    P.dsCap().forEach(function (c) { if (!d[c.g.nhom]) d[c.g.nhom] = { id: c.g.nhom, ten: P.tenNhom(c.g.nhom), n: 0 }; d[c.g.nhom].n++; });
    return Object.keys(d).map(function (k) { return d[k]; }).sort(function (a, b) { return b.n - a.n; });
  };
})();
