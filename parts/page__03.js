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
