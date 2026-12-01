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
