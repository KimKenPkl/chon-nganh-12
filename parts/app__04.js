(function () {
  'use strict';
  var C = window.CN;
  var P = C.app;
  var $ = C.$;

  // ---- loc du lieu ----
  P.loc = function (ds, dieuKien) {
    return ds.filter(function (x) {
      if (dieuKien.tinh && x.t.tinh !== dieuKien.tinh) return false;
      if (dieuKien.loai && x.t.loai !== dieuKien.loai) return false;
      if (dieuKien.nhom && x.g.nhom !== dieuKien.nhom) return false;
      if (dieuKien.muc && x.t.muc !== Number(dieuKien.muc)) return false;
      if (dieuKien.hpMax && x.t.hp[0] > Number(dieuKien.hpMax)) return false;
      if (dieuKien.q) {
        var q = dieuKien.q.toLowerCase();
        var s = (x.t.t + ' ' + x.t.t2 + ' ' + x.g.ten + ' ' + x.t.tinh).toLowerCase();
        if (s.indexOf(q) < 0) return false;
      }
      return true;
    });
  };

  P.locCoDau = function (s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  };

  P.trangThai = { tinh: '', loai: '', nhom: '', muc: '', hpMax: '', q: '', sap: 'hp' };

  P.docTrangThai = function () {
    var t = P.doc('loc', null);
    if (t && typeof t === 'object') {
      Object.keys(P.trangThai).forEach(function (k) {
        if (t[k] !== undefined && t[k] !== null) P.trangThai[k] = t[k];
      });
    }
  };

  P.luuTrangThai = function () { P.ghi('loc', P.trangThai); };
})();
