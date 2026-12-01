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
