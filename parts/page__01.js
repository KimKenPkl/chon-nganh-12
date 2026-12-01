/* page.js - phan 1: dinh dang hien thi */
(function () {
  'use strict';
  var C = window.CN;
  var P = C.app;

  var TY = ' t\u1ef7';
  var TRIEU = ' tri\u1ec7u';

  P.txt = function (s) { return C.esc(s); };

  // v tinh bang trieu dong
  P.tien = function (v, coDau) {
    if (v == null || !isFinite(v)) return '<span class="muted">?</span>';
    var s;
    if (v >= 1000) {
      s = (v / 1000).toFixed(v % 1000 ? 1 : 0) + (coDau ? TY : ' ty');
    } else {
      s = Math.round(v) + (coDau ? TRIEU : ' trieu');
    }
    return '<span class="num">' + s + '</span>';
  };

  P.khoa = function (t, ma) {
    if (!t || !t.hp || !isFinite(t.hp[0])) return '<span class="muted">?</span>';
    var r = C.khoangTong(t, ma);
    return '<span class="num">' + Math.round(r[0]) + ' \u2013 ' + Math.round(r[1]) + '</span>';
  };

  P.nam = function (ma) { return C.soNam(ma); };
})();
