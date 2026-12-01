/* page.js - phan 1: dinh dang hien thi */
(function () {
  'use strict';
  var C = window.CN;
  var P = C.app;

  var TY = ' t\u1ef7';
  var TRIEU = ' tri\u1ec7u';

  P.txt = function (s) { return C.esc(s); };

  // v tinh bang trieu dong
  P.tien = function (v, coDau) {
    if (v == null || !isFinite(v)) return '<span class="muted">?</span>';
    var s;
    if (v >= 1000) {
      s = (v / 1000).toFixed(v % 1000 ? 1 : 0) + (coDau ? TY : ' ty');
    } else {
      s = Math.round(v) + (coDau ? TRIEU : ' trieu');
    }
    return '<span class="num">' + s + '</span>';
  };

  P.khoa = function (t, ma) {
    if (!t || !t.hp || !isFinite(t.hp[0])) return '<span class="muted">?</span>';
    var r = C.khoangTong(t, ma);
    return '<span class="num">' + Math.round(r[0]) + ' \u2013 ' + Math.round(r[1]) + '</span>';
  };

  P.nam = function (ma) { return C.soNam(ma); };
})();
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
(function () {
  'use strict';
  var C = window.CN;
  var P = C.app;

  P.sapXep = function (ds) {
    var s = P.trangThai.sap;
    var cp = ds.slice();
    if (s === 'tong') cp.sort(function (a, b) { return a.tongThap - b.tongThap; });
    else if (s === 'tong-cao') cp.sort(function (a, b) { return b.tongCao - a.tongCao; });
    else if (s === 'tang') cp.sort(function (a, b) { return a.t.tang - b.t.tang; });
    else if (s === 'ten') cp.sort(function (a, b) { return a.g.ten.localeCompare(b.g.ten, 'vi'); });
    else cp.sort(function (a, b) { return a.hpThap - b.hpThap || a.g.ten.localeCompare(b.g.ten, 'vi'); });
    return cp;
  };

  P.chiPhiCao = function (v) {
    if (!isFinite(v)) return 'var(--mu)';
    if (v < 60) return 'var(--ok)';
    if (v < 120) return 'var(--mid)';
    return 'var(--bad)';
  };
})();
