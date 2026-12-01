(function () {
  'use strict';
  var C = window.CN;
  var P = C.app;

  P.html = P.html || {};

  P.html.dong = function (c, i) {
    var t = c.t;
    var g = c.g;
    var loai = t.loai === 'c' ? 'C\u00f4ng l\u1eadp' : 'T\u01b0 th\u1ee5c';
    return '<tr>'
      + '<td data-l="Truong"><b>' + P.txt(t.t) + '</b>'
      + '<div class="tiny muted">' + P.txt(t.tinh) + ' \u00b7 ' + loai + '</div></td>'
      + '<td data-l="Nganh">' + P.txt(g.ten) + '</td>'
      + '</tr>';
  };
})();
