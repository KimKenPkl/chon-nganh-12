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
