window.RIASEC = {
  R: {
    ten: 'Realistic - Ky thuat',
    mo: 'Thich lam viec cu the, dung tay chan, may moc, thiet bi. Thich ket qua nhin thay duoc hon la trao doi tren giay.',
    manh: ['Sua chua do dac', 'Lap rap may', 'Lam viec ngoai troi', 'Van hanh thiet bi'],
    yeu: ['Hop nhieu gio', 'Noi nhieu truoc dam dong'],
    nghe: ['Ky su co khi', 'Ky thuat vien dien', 'Ky su xay dung', 'Nong nghiep ky thuat']
  },
  I: {
    ten: 'Investigative - Nghien cuu',
    mo: 'Thich tim hieu vi sao, thich du lieu va bang chung hon la cam tinh. Thay vui khi giai duoc mot cau hoi kho.',
    manh: ['Phan tich so lieu', 'Doc tai lieu chuyen sau', 'Lam thi nghiem', 'Giai bai toan kho'],
    yeu: ['Ban hang thuyet phuc', 'Cong viec lap lai', 'Moi truong on ao, gap gap'],
    nghe: ['Nha nghien cuu', 'Chuyen vien phan tich du lieu', 'Bac si', 'Ky su R&D', 'Giao vien']
  },
  A: {
    ten: 'Artistic - Nghe thuat',
    mo: 'Thich sang tao, thich tu do trong cach lam. Khong thich bi ap mot quy trinh cung nhac.',
    manh: ['Viet, ve, thiet ke', 'Tuong tuong y tuong moi', 'Cam thu cai dep', 'Lam mot minh'],
    yeu: ['Cong viec giay to', 'Moi truong quan lieu', 'Chi tieu cung nhac'],
    nghe: ['Thiet ke do hoa', 'Kien truc su', 'Bien tap vien', 'Chuyen vien noi dung', 'Nhac si']
  },
  S: {
    ten: 'Social - Xa hoi',
    mo: 'Thich giup do, giang giai, lang nghe. Thay co y nghia khi cong viec co ich cho nguoi khac.',
    manh: ['Giang giai cho ban', 'Lang nghe nguoi khac', 'To chuc hoat dong nhom', 'Cham soc nguoi benh'],
    yeu: ['Lam viec don doc', 'May moc thiet bi', 'Canh tranh gay gat'],
    nghe: ['Giao vien', 'Dieu duong', 'Nhan vien cong tac xa hoi', 'Tu van tam ly', 'Nhan su']
  },
  E: {
    ten: 'Enterprising - Kinh doanh',
    mo: 'Thich thuyet phuc, dan dat, chiu trach nhiem ket qua. Thich co anh huong hon la lam theo.',
    manh: ['Thuyet trinh ban hang', 'Thuong luong', 'Lanh dao nhom', 'Khoi nghiep'],
    yeu: ['Cong viec nghien cuu don gian', 'Theo quy trinh cung nhac', 'Khong co co hoi thang tien'],
    nghe: ['Kinh doanh', 'Marketing', 'Quan ly du an', 'Luat su', 'Chuyen vien tu van']
  },
  C: {
    ten: 'Conventional - Nghiep vu',
    mo: 'Thich su ro rang, so lieu chinh xac, quy trinh on dinh. Lam gi cung co checklist va kiem tra lai.',
    manh: ['Soan so, kiem soat so lieu', 'Lam theo quy trinh', 'Tinh toan chinh xac', 'Luu ho so, chung tu'],
    yeu: ['Moi truong thay doi lien tuc', 'Cang thang bat ngo', 'Ra quyet dinh khi thieu du lieu'],
    nghe: ['Ke toan', 'Kiem toan', 'Hanh chinh', 'Thu thu', 'Chuyen vien phan tich tai chinh']
  }
};

window.RIASEC_CAU = [
  'Toi thich sua chua do dac trong nha khi no hong.',
  'Toi thich doc lau mot tai lieu de hieu ro ban chat van de.',
  'Toi thich ve, viet hoac sang tao mot thu gi do moi.',
  'Toi thich giang giai bai cho ban cung lop.',
  'Toi thich thuyet phuc nguoi khac theo y minh.',
  'Toi thich lam viec co so lieu ro rang va quy trinh cu the.',
  'Toi thich lam viec voi may moc, thiet bi hon la voi giay to.',
  'Toi thich tim ra nguyen nhan goc re cua mot van de.',
  'Toi thich thiet ke, lam dep cho mot thu gi do.',
  'Toi thich lang nghe va giup nguoi khac.',
  'Toi thich lam nhom truong, chiu trach nhiem truoc ca nhom.',
  'Toi thich tong hop, kiem soat so lieu chi tiet.'
];
(function () {
  'use strict';
  var C = (window.CN = window.CN || {});
  var K = ['R', 'I', 'A', 'S', 'E', 'C'];

  C.RIASEC_CAU = [
    { k: 'R', t: 'Toi thich sua chua do dac trong nha khi no hong.' },
    { k: 'I', t: 'Toi thich doc lau mot tai lieu de hieu ro ban chat van de.' },
    { k: 'A', t: 'Toi thich ve, viet hoac sang tao mot thu gi do moi.' },
    { k: 'S', t: 'Toi thich giang giai bai cho ban cung lop.' },
    { k: 'E', t: 'Toi thich thuyet phuc nguoi khac theo y minh.' },
    { k: 'C', t: 'Toi thich lam viec co so lieu ro rang va quy trinh cu the.' },
    { k: 'R', t: 'Toi thich lam viec voi may moc, thiet bi hon la voi giay to.' },
    { k: 'I', t: 'Toi thich tim ra nguyen nhan goc re cua mot van de.' },
    { k: 'A', t: 'Toi thich thiet ke, lam dep cho mot thu gi do.' },
    { k: 'S', t: 'Toi thich lang nghe va giup nguoi khac.' },
    { k: 'E', t: 'Toi thich lam nhom truong, chiu trach nhiem truoc ca nhom.' },
    { k: 'C', t: 'Toi thich tong hop, kiem soat so lieu chi tiet.' }
  ];

  C.CHUAN_RIASEC = {
    R: 'Ky thuat', I: 'Nghien cuu', A: 'Nghe thuat',
    S: 'Xa hoi', E: 'Kinh doanh', C: 'Nghiep vu'
  };
})();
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
(function () {
  'use strict';
  var C = (window.CN = window.CN || {});
  var K = ['R', 'I', 'A', 'S', 'E', 'C'];

  // answers: mang 12 so 0..4 (0 = khong dung, 4 = rat dung).
  // Tra ve diem tung kieu Holland, thang 0..100.
  C.chamRiasec = function (answers) {
    var raw = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    var dem = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    var ds = C.RIASEC_CAU || [];
    for (var i = 0; i < ds.length; i++) {
      var k = ds[i].k;
      var v = Number(answers[i]);
      if (!isFinite(v)) v = 0;
      if (v < 0) v = 0;
      if (v > 4) v = 4;
      raw[k] += v;
      dem[k] += 1;
    }
    var out = {};
    for (var j = 0; j < K.length; j++) {
      var kk = K[j];
      out[kk] = dem[kk] ? Math.round((raw[kk] / (dem[kk] * 4)) * 100) : 0;
    }
    return out;
  };

  // Ba kieu manh nhat, dang "RIA".
  C.maHolland = function (diem) {
    var ds = K.map(function (k) { return { k: k, v: Number(diem[k]) || 0 }; });
    ds.sort(function (a, b) { return b.v - a.v; });
    return ds.slice(0, 3).map(function (o) { return o.k; }).join('');
  };
})();
