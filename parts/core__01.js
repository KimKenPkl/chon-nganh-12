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
