/* render.js - phan 1: tien ich dung chung */
(function () {
  'use strict';
  var C = window.CN;
  var P = C.app;

  P.R = {};

  P.R.opt = function (ds, chon) {
    return ds.map(function (x) {
      var v = typeof x === 'string' ? x : x.v;
      var t = typeof x === 'string' ? x : x.t;
      return '<option value="' + C.esc(v) + '"' + (String(chon) === String(v) ? ' selected' : '') + '>' + C.esc(t) + '</option>';
    }).join('');
  };

  P.R.sec = function (tieuDe, phu, noiDung) {
    return '<section class="stack">'
      + '<div><p class="sec-title">' + phu + '</p><h2>' + tieuDe + '</h2></div>'
      + noiDung
      + '</section>';
  };

  P.R.trong = function (t1, t2) {
    return '<div class="empty"><b>' + t1 + '</b>' + t2 + '</div>';
  };
})();
