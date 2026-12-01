/* app.js - phan 1: tien ich va luu tru */
(function () {
  'use strict';
  var C = (window.CN = window.CN || {});
  var P = (C.app = C.app || {});

  P.KHOA = 'cn12.v1';

  P.doc = function (k, macDinh) {
    try {
      var s = window.localStorage.getItem(P.KHOA + '.' + k);
 if (s === null) return macDinh;
      return JSON.parse(s);
    } catch (e) {
      return macDinh;
    }
  };

  P.ghi = function (k, v) {
    try {
      window.localStorage.setItem(P.KHOA + '.' + k, JSON.stringify(v));
      return true;
    } catch (e) {
      return false;
    }
  };
})();
(function () {
  'use strict';
  var C = window.CN;
  var P = C.app;

  // Danh sach dang so sanh: [{m, ma}] toi da 4.
  P.laySoSanh = function () {
    var ds = P.doc('soSanh', []);
    return Array.isArray(ds) ? ds.filter(function (x) {
      return x && typeof x.m === 'string' && typeof x.ma === 'string';
    }).slice(0, 4) : [];
  };

  P.datSoSanh = function (ds) {
    P.ghi('soSanh', ds.slice(0, 4));
    window.dispatchEvent(new CustomEvent('cn:soSanh'));
  };

  P.coTrongSoSanh = function (m, ma) {
    return P.laySoSanh().some(function (x) { return x.m === m && x.ma === ma; });
  };

  P.doiSoSanh = function (m, ma) {
    var ds = P.laySoSanh();
    var i = -1;
    ds.forEach(function (x, k) { if (x.m === m && x.ma === ma) i = k; });
    if (i >= 0) ds.splice(i, 1);
    else if (ds.length >= 4) return { ok: false, loi: 'Chi so sanh toi da 4 lua chon.' };
    else ds.push({ m: m, ma: ma });
    P.datSoSanh(ds);
    return { ok: true };
  };
})();
(function () {
  'use strict';
  var C = window.CN;
  var P = C.app;

  P.timTruong = function (m) {
    var ds = window.TRUONG || [];
    for (var i = 0; i < ds.length; i++) if (ds[i].m === m) return ds[i];
    return null;
  };

  P.timNganh = function (ma) {
    var ds = window.NGANH || [];
    for (var i = 0; i < ds.length; i++) if (ds[i].ma === ma) return ds[i];
    return null;
  };

  P.tenNhom = function (id) {
    var ds = window.NHOM_NGANH || [];
    for (var i = 0; i < ds.length; i++) if (ds[i].id === id) return ds[i].ten;
    return id;
  };

  // Cac cap truong-nganh hop le.
  P.caps = function () {
    var ra = [];
    (window.TRUONG || []).forEach(function (t) {
      (t.ng || []).forEach(function (ma) {
        var g = P.timNganh(ma);
        if (g) ra.push({ t: t, g: g });
      });
    });
    return ra;
  };
})();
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
