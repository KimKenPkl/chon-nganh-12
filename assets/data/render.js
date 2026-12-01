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
(function () {
  'use strict';
  var C = window.CN;
  var P = C.app;
  var R = P.R;

  R.boLoc = function (st) {
    var tinh = P.dsTinh().map(function (x) { return { v: x, t: x }; });
    var nhom = P.dsNhom().map(function (x) { return { v: x.id, t: x.ten + ' (' + x.n + ')' }; });
    var loai = [{ v: 'c', t: 'Công lập' }, { v: 't', t: 'Tư thục' }];
    var muc = [{ v: '1', t: 'Tốp cả nước' }, { v: '2', t: 'Mạnh khu vực' }, { v: '3', t: 'Địa phương' }];
    var sap = [
      { v: 'hp', t: 'Học phí năm đầu: thấp đến cao' },
      { v: 'tong', t: 'Tổng cả khoá: thấp đến cao' },
      { v: 'tong-cao', t: 'Tổng cả khoá: cao đến thấp' },
      { v: 'tang', t: 'Mức tăng học phí: thấp đến cao' },
      { v: 'ten', t: 'Tên ngành: A đến Z' }
    ];
    return '<div class="toolbar">'
      + '<div class="field"><label for="f-q">Tìm</label><input id="f-q" type="search" placeholder="Tên trường, ngành, tỉnh" value="' + C.esc(st.q) + '"></div>'
      + '<div class="field"><label for="f-nhom">Nhóm ngành</label><select id="f-nhom"><option value="">Tất cả</option>' + R.opt(nhom, st.nhom) + '</select></div>'
      + '<div class="field"><label for="f-tinh">Tỉnh, thành</label><select id="f-tinh"><option value="">Tất cả</option>' + R.opt(tinh, st.tinh) + '</select></div>'
      + '<div class="field"><label for="f-loai">Loại trường</label><select id="f-loai"><option value="">Tất cả</option>' + R.opt(loai, st.loai) + '</select></div>'
      + '<div class="field"><label for="f-muc">Nhóm trường</label><select id="f-muc"><option value="">Tất cả</option>' + R.opt(muc, st.muc) + '</select></div>'
      + '<div class="field"><label for="f-sap">Sắp xếp</label><select id="f-sap">' + R.opt(sap, st.sap) + '</select></div>'
      + '</div>';
  };
})();
