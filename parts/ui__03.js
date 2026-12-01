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
