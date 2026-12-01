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
