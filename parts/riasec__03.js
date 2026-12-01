(function () {
  'use strict';
  var C = window.CN;
  var K = ['R', 'I', 'A', 'S', 'E', 'C'];

  // So khop giua diem cua hoc sinh (0..100) va ho so nganh (0..3).
  // Dung cosine tren vector da chuan hoa: khong phu thuoc vao do "manh" cua ho so.
  C.diemPhuHop = function (diemHS, hoSo) {
    var a = [], b = [], i, k;
    for (i = 0; i < K.length; i++) {
      k = K[i];
      a.push((Number(diemHS[k]) || 0) / 100);
      b.push((Number(hoSo[k]) || 0) / 3);
    }
    var tu = 0, na = 0, nb = 0;
    for (i = 0; i < 6; i++) {
      tu += a[i] * b[i];
      na += a[i] * a[i];
      nb += b[i] * b[i];
    }
    if (!na || !nb) return 0;
    return tu / (Math.sqrt(na) * Math.sqrt(nb));
  };

  // Xep hang toan bo nganh theo do phu hop.
  C.xepHangNganh = function (diemHS, danhSachNganh) {
    var ds = (danhSachNganh || window.NGANH || []).filter(function (g) {
      return g && g.riasec;
    });
    var kq = ds.map(function (g) {
      return {
        nganh: g,
        phuHop: C.diemPhuHop(diemHS, g.riasec),
        kieu: C.kieuNoiBat(g.riasec)
      };
    });
    kq.sort(function (x, y) { return y.phuHop - x.phuHop; });
    return kq;
  };

  C.kieuNoiBat = function (hoSo) {
    var best = 'R', bv = -1, i, k, v;
    for (i = 0; i < K.length; i++) {
      k = K[i];
      v = Number(hoSo[k]) || 0;
      if (v > bv) { bv = v; best = k; }
    }
    return best;
  };

  C.tenKieu = function (k) {
    return (C.CHUAN_RIASEC && C.CHUAN_RIASEC[k]) || k;
  };
})();
