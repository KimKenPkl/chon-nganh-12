(function () {
  'use strict';
  var C = (window.CN = window.CN || {});
  C.NAM = 2026;
  C.namHoc = ['2026-2027', '2027-2028', '2028-2029', '2029-2030', '2030-2031'];
  C.$ = function (s, r) { return (r || document).querySelector(s); };
  C.$$ = function (s, r) {
    return Array.prototype.slice.call((r || document).querySelectorAll(s));
  };
  C.el = function (t, c, h) {
    var e = document.createElement(t);
    if (c) e.className = c;
    if (h != null) e.innerHTML = h;
    return e;
  };
  C.trieu = function (v) {
    if (!isFinite(v)) return '?';
    if (v >= 1000) return (v / 1000).toFixed(v % 1000 ? 1 : 0) + ' ty';
    return Math.round(v) + ' trieu';
  };
})();
(function () {
  'use strict';
  var C = window.CN;

  // Tong hoc phi n nam, tu hoc phi nam dau (trieu dong) va % tang moi nam.
  C.tongKhoa = function (namDau, tang, soNam) {
    var n = soNam || 4;
    var t = 0;
    for (var i = 0; i < n; i++) t += namDau * Math.pow(1 + tang / 100, i);
    return t;
  };

  // Hoc phi nam thu k (1..n declared).
  C.hpNam = function (namDau, tang, k) {
    return namDau * Math.pow(1 + tang / 100, k - 1);
  };

  // So nam hoc cua nganh: y khoa/rhm/duoc dai hon.
  C.soNam = function (ma) {
    if (['yk', 'rhm'].indexOf(ma) >= 0) return 6;
    if (['duoc', 'dh', 'kientruc'].indexOf(ma) >= 0) return 5;
    return 4;
  };

  // Khoang tong chi phi khoa hoc (thap - cao), trieu dong.
  C.khoangTong = function (truong, maNganh) {
    var n = (C.soNam(maNganh));
    var lo = C.tongKhoa(truong.hp[0], truong.tang, n);
    var hi = C.tongKhoa(truong.hp[1], truong.tang, n);
    return [lo, hi];
  };
})();
(function () {
  'use strict';
  var C = window.CN;

  // Xep mot lua chon vao nhom an toan / vua suc / mo uoc.
  // diff = diem cua ban - diem chuan (dung thang diem cua ban).
  // Nguong lay tu kinh nghiem: lech >= +2.0 la an toan, -1.0..+2.0 la vua suc,
  // duoi -1.0 la mo uoc (can no luc / co the truot).
  C.phanLoai = function (diffOfficial) {
    var d = Number(diffOfficial);
    if (!isFinite(d)) return 'x';
    if (d >= 2) return 'an-toan';
    if (d >= -1) return 'vua-suc';
    return 'mo-uoc';
  };

  C.nhanNhom = {
    'an-toan': 'An toan',
    'vua-suc': 'Vua suc',
    'mo-uoc': 'Mo uoc',
    x: 'Thieu du lieu'
  };
})();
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
