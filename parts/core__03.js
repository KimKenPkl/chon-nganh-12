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
