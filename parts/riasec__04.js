(function () {
  'use strict';
  var C = (window.CN = window.CN || {});
  var K = ['R', 'I', 'A', 'S', 'E', 'C'];

  // answers: mang 12 so 0..4 (0 = khong dung, 4 = rat dung).
  // Tra ve diem tung kieu Holland, thang 0..100.
  C.chamRiasec = function (answers) {
    var raw = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    var dem = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    var ds = C.RIASEC_CAU || [];
    for (var i = 0; i < ds.length; i++) {
      var k = ds[i].k;
      var v = Number(answers[i]);
      if (!isFinite(v)) v = 0;
      if (v < 0) v = 0;
      if (v > 4) v = 4;
      raw[k] += v;
      dem[k] += 1;
    }
    var out = {};
    for (var j = 0; j < K.length; j++) {
      var kk = K[j];
      out[kk] = dem[kk] ? Math.round((raw[kk] / (dem[kk] * 4)) * 100) : 0;
    }
    return out;
  };

  // Ba kieu manh nhat, dang "RIA".
  C.maHolland = function (diem) {
    var ds = K.map(function (k) { return { k: k, v: Number(diem[k]) || 0 }; });
    ds.sort(function (a, b) { return b.v - a.v; });
    return ds.slice(0, 3).map(function (o) { return o.k; }).join('');
  };
})();
