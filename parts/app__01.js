/* app.js - phan 1: tien ich va luu tru */
(function () {
  'use strict';
  var C = (window.CN = window.CN || {});
  var P = (C.app = C.app || {});

  P.KHOA = 'cn12.v1';

  P.doc = function (k, macDinh) {
    try {
      var s = window.localStorage.getItem(P.KHOA + '.' + k);
 if (s === null) return macDinh;
      return JSON.parse(s);
    } catch (e) {
      return macDinh;
    }
  };

  P.ghi = function (k, v) {
    try {
      window.localStorage.setItem(P.KHOA + '.' + k, JSON.stringify(v));
      return true;
    } catch (e) {
      return false;
    }
  };
})();
