/* ui.js - phan 1: tien ich hien thi */
(function () {
  'use strict';
  var C = (window.CN = window.CN || {});

  C.tien = function (v) {
    if (!isFinite(v)) return '?';
    if (v >= 1000) return (v / 1000).toFixed(v % 1000 ? 1 : 0) + ' ty';
    return Math.round(v) + ' trieu';
  };

  C.so = function (v, d) {
    if (!isFinite(v)) return '?';
    return Number(v).toFixed(d === undefined ? 2 : d);
  };

  C.pt = function (v) {
    return Math.round(v * 100) + '%';
  };
})();
(function () {
  'use strict';
  var C = window.CN;
  var P = C.app;

  // ---- dinh dang ----
  C.fTien = function (v) {
    if (!isFinite(v)) return '?';
    if (v >= 1000) return (v / 1000).toFixed(v % 1000 ? 1 : 0) + ' tỷ';
    return Math.round(v) + ' tr';
  };

  C.fSo = function (v, d) {
    if (!isFinite(v)) return '?';
    return Number(v).toFixed(d === undefined ? 2 : d);
  };

  C.nhom = function (v) {
    return v === 'an-toan' ? 'safe' : v === 'vua-suc' ? 'fit' : v === 'mo-uoc' ? 'dream' : '';
  };

  C.tenLoai = function (l) {
    return l === 'c' ? 'Công lập' : l === 't' ? 'Tư thục' : l;
  };

  C.tenMuc = function (m) {
    return m === 1 ? 'Top cả nước' : m === 2 ? 'Mạnh khu vực' : 'Địa phương';
  };

  // ---- nhan trang thai du lieu ----
  C.badgeSt = function (st) {
    var map = {
      v: ['v', 'Đã kiểm chứng'],
      u: ['u', 'Ước lượng'],
      x: ['x', 'Chưa có dữ liệu']
    };
    var o = map[st] || map.x;
    return '<span class="badge ' + o[0] + '">' + o[1] + '</span>';
  };

  C.badgeTier = function (t) {
    var nh = { 'an-toan': 'safe', 'vua-suc': 'fit', 'mo-uoc': 'dream' };
    var ten = { 'an-toan': 'An toàn', 'vua-suc': 'Vừa sức', 'mo-uoc': 'Mơ ước' };
    if (!nh[t]) return '<span class="badge n">?</span>';
    return '<span class="tier ' + nh[t] + '">' + ten[t] + '</span>';
  };
})();
(function () {
  'use strict';
  var C = window.CN;
  var P = C.app;

  C.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };

  C.tien = function (v) {
    if (v == null || !isFinite(v)) return '?';
    if (v >= 1000) return (v / 1000).toFixed(v % 1000 ? 1 : 0) + ' tỷ';
    return Math.round(v) + ' tr';
  };

  C.so = function (v, d) {
    if (!isFinite(v)) return '?';
    return Number(v).toFixed(d === undefined ? 2 : d);
  };
})();
