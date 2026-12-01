(function () {
  'use strict';
  var C = window.CN;

  // Muc diem uu tien (thang 30) theo khu vuc va doi tuong.
  C.UT_KV = { KV1: 0.75, 'KV2-NT': 0.5, KV2: 0.25, KV3: 0 };
  C.UT_DT = { 1: 2, 2: 2, 3: 1, 4: 1, 5: 0.5, 6: 0.5, 7: 0.25 };

  // Neu tong >= 22.5 thi muc uu tien giam theo cong thuc cua Bo GDDT:
  // UT_giam = muc * (30 - tong) / 7.5
  C.uuTien = function (kv, dt, tong) {
    var muc = (C.UT_KV[kv] || 0) + (C.UT_DT[dt] || 0);
    if (!isFinite(tong) || tong < 22.5) return muc;
    var g = muc * (30 - tong) / 7.5;
    return g < 0 ? 0 : g;
  };

  // Diem xet tuyen tu diem 3 mon + uu tien. Thang 30 hoac 40 (HA01..).
  C.diemXet = function (mon, kv, dt) {
    var t = 0;
    for (var i = 0; i < mon.length; i++) t += Number(mon[i]) || 0;
    return t + C.uuTien(kv, dt, t);
  };
})();
