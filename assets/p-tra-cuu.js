/* p-tra-cuu.js - bảng học phí hai năm, lọc và sắp xếp */
(function () {
  'use strict';
  var C = window.CN;
  var H = C.hp;
  var P = C.app;
  var el = document.getElementById('noi-dung');
  if (!el) return;

  var qs = new URLSearchParams(window.location.search);
  var loc = {
    q: qs.get('q') || '',
    truong: '',
    nhom: '',
    max: '',
    diemMax: '',
    khoi: qs.get('khoi') || '',
    pt: qs.get('pt') || '',
    hb: false,
    ganSH: false,
    nganSach: '',
    chiV: false,
    sort: 'ten'
  };

  /* ---- chi phi sinh hoac theo tinh (sinhhoi.js) ---- */
  var SH = (window.SINHHOI && window.SINHHOI.dong) || {};
  function shTb(tinh) {
    var v = SH[tinh];
    return v ? (v[0] + v[1]) / 2 : null;
  }
  function ckCo(r, n) {
    var ck = H.tong(r.b, n);
    if (!isFinite(ck)) return null;
    if (loc.ganSH) {
      var sh = shTb(r.tinh);
      if (sh) ck = ck + Math.round(sh * 12 * n);
    }
    return ck;
  }
  function dangTien(r) {
    var d = H.dc(r);
    var n = H.nam(r);
    var ck = ckCo(r, n);
    if (!d || !ck || ck <= 0) return null;
    return d.d / ck * 100; /* diem tren moi 100 trieu chi phi */
  }

  /* ---- phuong thuc xet tuyen + diem danh gia + hoc bong (xettuyen.js) ---- */
  var XT = (window.XETTUYEN && window.XETTUYEN.dong) || {};
  var PTN = (window.XETTUYEN && window.XETTUYEN.pt) || {};
  function xt(r) { return XT[r.m] || null; }
  function ptCua(r) { var x = xt(r); return (x && x.pt) ? x.pt : []; }
  function ptTen(k) { return PTN[k] || k; }
  function ptShort(k) { return k === 'tn' ? 'TN' : k === 'hba' ? 'Học bạ' : k === 'dgnl-hn' ? 'ĐGNL HN' : k === 'dgnl-hcm' ? 'ĐGNL HCM' : k === 'dgtd' ? 'ĐGTD' : k === 'qte' ? 'Quốc tế' : k === 'nkn' ? 'Năng khiếu' : k; }
  function dgText(x) {
    if (!x || !x.dg) return '';
    return Object.keys(x.dg).map(function (k) {
      var v = x.dg[k];
      return ptTen(k) + ': ~' + v[0] + '–' + v[1] + ' (ước lượng)';
    }).join(' · ');
  }
  function dsPt() {
    var dung = {};
    H.ds().forEach(function (r) { ptCua(r).forEach(function (k) { dung[k] = 1; }); });
    return Object.keys(PTN).filter(function (k) { return dung[k]; });
  }

  /* ---- khoi thi / to hop: gan dong hoc phi voi nganh de loc theo to hop ---- */
  var TO = window.TO_HOP || [];
  var NG = window.NGANH || [];
  function nn(s) {
    return (s || '').toLowerCase().replace(/đ/g, 'd').normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' va ')
      .replace(/[-—–]/g, ' ').replace(/\(.*?\)/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  var ngByTen = {};
  NG.forEach(function (g) { ngByTen[nn(g.ten)] = g; });
  function tuTrong(s) { return nn(s).split(' ').sort().join(' '); }
  var ngByTu = {};
  NG.forEach(function (g) { ngByTu[tuTrong(g.ten)] = g; });
  function ngCua(r) {
    if (r.__ng !== undefined) return r.__ng;
    var k = nn(r.n);
    var g = ngByTen[k];
    if (!g) for (var m in ngByTen) { if (k.indexOf(m) === 0) { g = ngByTen[m]; break; } }
    if (!g) for (var m2 in ngByTen) { if (m2.indexOf(k) === 0) { g = ngByTen[m2]; break; } }
    if (!g) g = ngByTu[tuTrong(r.n)] || null;
    r.__ng = g || null;
    return r.__ng;
  }
  function khoiCua(r) {
    var g = ngCua(r);
    return (g && g.toHop) ? g.toHop : [];
  }
  function dsKhoi() {
    var dung = {};
    H.ds().forEach(function (r) { khoiCua(r).forEach(function (k) { dung[k] = 1; }); });
    return TO.filter(function (t) { return dung[t.ma]; })
      .sort(function (a, b) { return a.ma < b.ma ? -1 : 1; });
  }
  function nhanKhoi(t) { return t.ma + ' — ' + t.ten; }

  function dsTruong() {
    var s = {};
    H.ds().forEach(function (r) { s[r.t] = 1; });
    return Object.keys(s).sort();
  }
  function dsNhom() {
    var s = {};
    H.ds().forEach(function (r) { s[r.nhom] = 1; });
    return Object.keys(s).sort();
  }
  function opt(ds, chon, nhan) {
    return ds.map(function (x) {
      return '<option value="' + C.esc(x) + '"' + (x === chon ? ' selected' : '') + '>' + C.esc(nhan ? nhan(x) : x) + '</option>';
    }).join('');
  }
  function soTien(v) {
    return v == null || !isFinite(v) ? '—' : H.tien(v) + ' tr';
  }

  function diem(r) {
    var d = H.dc(r);
    if (!d) return '<span class="muted" title="Chưa đọc được từ trang trường">—</span>';
    return '<b title="' + C.esc(d.ng + ' — ' + d.ghi) + '">' + H.tien(d.d) + '</b>';
  }

  function khop(r) {
    if (loc.truong && r.t !== loc.truong) return false;
    if (loc.nhom && r.nhom !== loc.nhom) return false;
    if (loc.khoi && khoiCua(r).indexOf(loc.khoi) < 0) return false;
    if (loc.pt && ptCua(r).indexOf(loc.pt) < 0) return false;
    if (loc.hb) {
      var x = xt(r);
      if (!x || !x.hb) return false;
    }
    if (loc.nganSach && isFinite(Number(loc.nganSach))) {
      var ns = Number(loc.nganSach);
      var n = H.nam(r);
      var tienNam = isFinite(r.b) ? r.b : r.a;
      if (!isFinite(tienNam)) return false;
      if (loc.ganSH) {
        var sh2 = shTb(r.tinh);
        if (sh2) tienNam += sh2 * 12;
      }
      if (!(tienNam <= ns)) return false;
    }
    if (loc.chiV && !(r.sa === 'v' && r.sb === 'v')) return false;
    if (loc.max === 'free') {
      if (!(r.b === 0 || r.a === 0)) return false;
    } else if (loc.max && isFinite(Number(loc.max))) {
      var tien = isFinite(r.b) ? r.b : r.a;
      if (!(tien <= Number(loc.max))) return false;
    }
    if (loc.diemMax === 'co') {
      if (!H.dc(r)) return false;
    } else if (loc.diemMax && isFinite(Number(loc.diemMax))) {
      var md = H.dc(r);
      if (!md || !(md.d <= Number(loc.diemMax))) return false;
    }
    if (loc.q) {
      var q = P.locCoDau(loc.q);
      var s = P.locCoDau([r.t, r.n, r.tinh, r.nhom, r.ghi].join(' '));
      if (s.indexOf(q) < 0) return false;
    }
    return true;
  }

  function sapXep(ds) {
    var d = ds.slice();
    if (loc.sort === 'hp-asc' || loc.sort === 'hp-desc') {
      d.sort(function (x, y) {
        var a = isFinite(x.b) ? x.b : (isFinite(x.a) ? x.a : Infinity);
        var b = isFinite(y.b) ? y.b : (isFinite(y.a) ? y.a : Infinity);
        return loc.sort === 'hp-asc' ? a - b : b - a;
      });
    } else if (loc.sort === 'tang-desc') {
      d.sort(function (x, y) {
        var a = isFinite(x.a) && isFinite(x.b) && x.a > 0 ? (x.b - x.a) / x.a : -1;
        var b = isFinite(y.a) && isFinite(y.b) && y.a > 0 ? (y.b - y.a) / y.a : -1;
        return b - a;
      });
    } else if (loc.sort === 'dm-desc') {
      d.sort(function (x, y) { return (dangTien(y) || -1) - (dangTien(x) || -1); });
    } else if (loc.sort === 'dc-desc' || loc.sort === 'dc-asc') {
      var thap = loc.sort === 'dc-asc';
      d.sort(function (x, y) {
        var x1 = H.dc(x), y1 = H.dc(y);
        var a = x1 ? x1.d : (thap ? Infinity : -Infinity);
        var b = y1 ? y1.d : (thap ? Infinity : -Infinity);
        return thap ? a - b : b - a;
      });
    } else {
      d.sort(function (x, y) {
        return x.t.localeCompare(y.t, 'vi') || x.n.localeCompare(y.n, 'vi');
      });
    }
    return d;
  }

  function dong(r, i) {
    var n = H.nam(r);
    var tong = ckCo(r, n);
    var on = H.co(i);
    var linkDc = window.TS247 ? window.TS247[r.m] : '';
    var dm = dangTien(r);
    var dmHtml = dm == null ? ''
      : '<span class="dm d' + (dm >= 1.5 ? '3' : dm >= 1 ? '2' : '1') + '" title="Điểm chuẩn trên mỗi 100 triệu tổng chi phí (' + (loc.ganSH ? 'gồm sinh hoạt' : 'chỉ học phí') + ')">đáng tiền ' + dm.toFixed(1) + '</span>';
    var shHtml = loc.ganSH ? (function () {
      var sh = shTb(r.tinh);
      return sh ? '<small>sinh hoạt ≈ ' + H.tien(Math.round(sh * 12)) + ' tr/năm tại ' + C.esc(r.tinh) + '</small>' : '';
    })() : '';
    var ten = r.n.indexOf(r.t) >= 0 ? r.n : r.n;
    var khoiTxt = khoiCua(r).join(' · ');
    var x = xt(r);
    var ptTxt = ptCua(r).map(ptShort).join(' · ');
    var dgT = dgText(x);
    var hbT = (x && x.hb) ? 'Học bổng/ưu đãi: ' + x.hb + ' (cần kiểm tra đề án tuyển sinh)' : '';
    var tip = [dgT, hbT].filter(Boolean).join('\n');
    return '<tr>'
      + '<td class="nm">' + C.esc(ten)
      + '<small>' + C.esc(r.t) + ' · ' + C.esc(r.tinh) + '</small>'
      + (khoiTxt ? '<small class="khoi">Khối: ' + C.esc(khoiTxt) + '</small>' : '')
      + (ptTxt ? '<small class="pt"' + (tip ? ' title="' + C.esc(tip) + '"' : '') + '>PT: ' + C.esc(ptTxt)
        + (dgT ? ' ↗' : '') + '</small>' : '')
      + '</td>'
      + '<td class="num" data-l="2025–26">' + soTien(r.a) + '</td>'
      + '<td class="num" data-l="2026–27">' + soTien(r.b) + '</td>'
      + '<td class="num" data-l="Chênh">' + H.chenh(r) + '</td>'
      + '<td class="num" data-l="Cả khoá">' + (isFinite(tong) ? '≈' + H.tien(Math.round(tong)) + ' tr' + (shHtml ? '' : '') : '—') + shHtml + '</td>'
      + '<td class="num" data-l="Điểm 2025">' + diem(r) + dmHtml + '</td>'
      + '<td data-l="Nguồn">' + H.badge(r.sb) + '<span class="src">' + C.esc(r.nguon) + '</span>'
      + (linkDc ? '<a class="dc-link" href="' + C.esc(linkDc) + '" target="_blank" rel="noopener" '
        + 'title="Bảng điểm chuẩn đầy đủ các năm của trường (mở tab mới)">Điểm chuẩn ↗</a>' : '')
      + '</td>'
      + '<td data-l="">'
      + '<button class="rowbtn ' + (on ? 'on' : '') + '" data-add="' + i + '" '
      + 'aria-label="' + (on ? 'Bỏ khỏi phiếu' : 'Thêm vào phiếu') + '" '
      + 'title="' + (on ? 'Bỏ khỏi phiếu' : 'Thêm vào phiếu') + '">' + (on ? '−' : '+') + '</button>'
      + '</td></tr>';
  }

  function veThan() {
    var rows = H.ds().map(function (r, i) { r.i = i; return r; }).filter(khop);
    var ds = sapXep(rows);
    var tb = document.getElementById('tb');
    var dem = document.getElementById('dem');
    if (!tb) return;

    tb.innerHTML = ds.length
      ? ds.map(function (r) { return dong(r, r.i); }).join('')
      : '<tr><td colspan="8"><div class="empty"><b>Không có dòng nào khớp</b>Bỏ bớt bộ lọc hoặc xoá ô tìm kiếm.</div></td></tr>';
    if (dem) dem.textContent = ds.length + '/' + H.ds().length;

    var chon = H.chon();
    var bar = document.getElementById('chon-bar');
    if (!bar) return;
    if (!chon.length) {
      bar.innerHTML = '';
      bar.className = '';
      return;
    }
    bar.className = 'cmpbar no-print';
    bar.innerHTML = '<div class="wrap cmpbar-in">'
      + '<span class="tiny muted">Đã chọn</span>'
      + chon.map(function (x) {
          var r = H.ds()[x.i];
          return r ? '<span class="cmpitem">' + C.esc(r.n) + ' <button data-bo="' + x.i + '" aria-label="Bỏ">×</button></span>' : '';
        }).join('')
      + '<a class="btn btn-primary btn-sm" href="tu-van.html" style="margin-left:auto">Lập phiếu tư vấn</a>'
      + '</div>';
  }

  function ve() {
    var soV = H.ds().filter(function (r) { return r.sa === 'v' && r.sb === 'v'; }).length;
    var soDiem = H.soCoDiem();
    var soTruong = dsTruong().length;

    el.innerHTML = ''
      + '<section class="page-hero"><div class="wrap">'
      + '<p class="eyebrow"><span class="dot"></span> Học phí · 2025–2026 &amp; 2026–2027</p>'
      + '<h1>Học phí hai năm, lấy từ chính trang của trường.</h1>'
      + '<p class="lede">Mỗi con số mang theo nguồn và trạng thái. Số chưa đối chiếu được ghi rõ là '
      + 'ước lượng — thà để trống còn hơn đoán.</p>'
      + '</div></section>'
      + '<div class="wrap page-body">'
      + '<div class="kpis">'
      + '<div class="kpi"><b>' + soTruong + '</b><span>trường</span></div>'
      + '<div class="kpi"><b>' + H.ds().length + '</b><span>dòng ngành · trường</span></div>'
      + '<div class="kpi"><b>' + soV + '</b><span>đối chiếu cả 2 năm</span></div>'
      + '<div class="kpi"><b>' + soDiem + '</b><span>dòng có điểm chuẩn 2025</span></div>'
      + '<div class="kpi"><b id="dem">—</b><span>dòng đang hiện</span></div>'
      + '</div>'

      + '<div class="toolbar">'
      + '<div class="field grow"><label for="q">Tìm</label>'
      + '<input id="q" type="search" placeholder="ngành, trường, tỉnh…" value="' + C.esc(loc.q) + '"></div>'
      + '<div class="field"><label for="ft">Trường</label><select id="ft"><option value="">tất cả</option>'
      + opt(dsTruong(), loc.truong) + '</select></div>'
      + '<div class="field"><label for="fn">Nhóm</label><select id="fn"><option value="">tất cả</option>'
      + opt(dsNhom(), loc.nhom) + '</select></div>'
      + '<div class="field"><label for="fk">Khối xét tuyển</label><select id="fk"><option value="">tất cả khối</option>'
      + dsKhoi().map(function (t) {
          return '<option value="' + C.esc(t.ma) + '"' + (t.ma === loc.khoi ? ' selected' : '') + '>' + C.esc(nhanKhoi(t)) + '</option>';
        }).join('') + '</select></div>'
      + '<div class="field"><label for="fp" title="Dùng khối/phương thức + học bổng, xem chi tiết khi rê chuột vào dòng PT">Phương thức</label><select id="fp"><option value="">tất cả phương thức</option>'
      + dsPt().map(function (k) {
          return '<option value="' + C.esc(k) + '"' + (k === loc.pt ? ' selected' : '') + '>' + C.esc(ptTen(k)) + '</option>';
        }).join('') + '</select></div>'
      + '<div class="field"><label for="fm">Học phí</label><select id="fm">'
      + '<option value="">mọi mức</option>'
      + '<option value="20">≤ 20 tr</option>'
      + '<option value="30">≤ 30 tr</option>'
      + '<option value="40">≤ 40 tr</option>'
      + '<option value="50">≤ 50 tr</option>'
      + '<option value="60">≤ 60 tr</option>'
      + '<option value="free">miễn học phí</option>'
      + '</select></div>'
      + '<div class="field"><label for="fd">Điểm 2025</label><select id="fd">'
      + '<option value="">mọi mức</option>'
      + '<option value="22">≤ 22</option>'
      + '<option value="24">≤ 24</option>'
      + '<option value="26">≤ 26</option>'
      + '<option value="28">≤ 28</option>'
      + '<option value="co">chỉ dòng có điểm</option>'
      + '</select></div>'
      + '<div class="field"><label for="fs">Xếp</label><select id="fs">'
      + '<option value="ten">tên A–Z</option>'
      + '<option value="hp-asc">học phí thấp → cao</option>'
      + '<option value="hp-desc">học phí cao → thấp</option>'
      + '<option value="tang-desc">mức tăng cao nhất</option>'
      + '<option value="dc-desc">điểm 2025 cao → thấp</option>'
      + '<option value="dc-asc">điểm 2025 thấp → cao</option>'
      + '<option value="dm-desc">đáng tiền nhất</option>'
      + '</select></div>'
      + '<div class="field"><label for="fb" title="Học phí + sinh hoạt (nếu bật) trên mỗi năm">Ngân sách/năm</label>'
      + '<input id="fb" type="number" min="0" step="5" placeholder="vd: 60" value="' + C.esc(loc.nganSach) + '" style="width:110px"></div>'
      + '<label class="check"><input id="csh" type="checkbox"' + (loc.ganSH ? ' checked' : '') + '> tính thêm sinh hoạt theo tỉnh</label>'
      + '<label class="check"><input id="chb" type="checkbox"' + (loc.hb ? ' checked' : '') + '> có học bổng</label>'
      + '<label class="check"><input id="cv" type="checkbox"' + (loc.chiV ? ' checked' : '') + '> chỉ số đã đối chiếu</label>'
      + '<button class="btn btn-ghost btn-sm" id="xoa-loc" type="button">Xoá lọc</button>'
      + '</div>'

      + '<div class="tablewrap"><table><thead><tr>'
      + '<th class="l">Trường · Ngành</th>'
      + '<th>2025–26</th><th>2026–27</th><th>Chênh</th><th>Cả khoá</th><th>Điểm 2025</th>'
      + '<th class="l">Nguồn</th><th><span class="sr">Chọn</span></th>'
      + '</tr></thead><tbody id="tb"></tbody></table></div>'

      + '<p class="hint mt16">Đơn vị: triệu đồng/năm. “Cả khoá” = học phí 2026–2027 nhân số năm, '
      + 'giả định tăng 5%/năm — là ước tính, không phải cam kết của trường. Cột “Điểm 2025” là điểm chuẩn '
      + 'phương thức xét điểm thi tốt nghiệp THPT, thang 30, đọc từ bảng công bố của trường; dấu — nghĩa là '
      + 'chưa đọc được từ trang trường, không phải trường không lấy điểm. Link “Điểm chuẩn ↗” mở bảng '
      + 'điểm chuẩn đầy đủ các năm của trường. Bấm dấu + để đưa một dòng vào '
      + 'phiếu tư vấn. Bộ lọc “Khối xét tuyển” dựa trên tổ hợp công bố của ngành; mỗi trường có thể '
      + 'công bố tổ hợp riêng — luôn đối chiếu đề án tuyển sinh trước khi chọn. Dòng “PT” liệt kê phương thức '
      + 'xét tuyển; dấu ↗ nghĩa là trường có thêm điểm thi đánh giá năng lực/tư duy (rê chuột để xem khoảng điểm) '
      + 'và chính sách học bổng — đều là ước lượng, cần kiểm tra đề án tuyển sinh.</p>'
      + '</div>'
      + '<div id="chon-bar"></div>';

    document.getElementById('q').addEventListener('input', function (e) { loc.q = e.target.value; veThan(); });
    document.getElementById('ft').addEventListener('change', function (e) { loc.truong = e.target.value; veThan(); });
    document.getElementById('fn').addEventListener('change', function (e) { loc.nhom = e.target.value; veThan(); });
    document.getElementById('fk').addEventListener('change', function (e) {
      loc.khoi = e.target.value;
      if (loc.khoi) { var u = new URLSearchParams(window.location.search); u.set('khoi', loc.khoi); history.replaceState(null, '', '?' + u.toString()); }
      veThan();
    });
    document.getElementById('fp').addEventListener('change', function (e) {
      loc.pt = e.target.value;
      if (loc.pt) { var u2 = new URLSearchParams(window.location.search); u2.set('pt', loc.pt); history.replaceState(null, '', '?' + u2.toString()); }
      veThan();
    });
    document.getElementById('fm').addEventListener('change', function (e) { loc.max = e.target.value; veThan(); });
    document.getElementById('fd').addEventListener('change', function (e) { loc.diemMax = e.target.value; veThan(); });
    document.getElementById('fs').addEventListener('change', function (e) { loc.sort = e.target.value; veThan(); });
    document.getElementById('cv').addEventListener('change', function (e) { loc.chiV = e.target.checked; veThan(); });
    document.getElementById('csh').addEventListener('change', function (e) { loc.ganSH = e.target.checked; veThan(); });
    document.getElementById('chb').addEventListener('change', function (e) { loc.hb = e.target.checked; veThan(); });
    document.getElementById('fb').addEventListener('input', function (e) { loc.nganSach = e.target.value; veThan(); });
    document.getElementById('xoa-loc').addEventListener('click', function () {
      loc = { q: '', truong: '', nhom: '', max: '', diemMax: '', khoi: '', pt: '', hb: false, ganSH: false, nganSach: '', chiV: false, sort: 'ten' };
      history.replaceState(null, '', location.pathname);
      ve();
    });

    document.getElementById('tb').addEventListener('click', function (e) {
      var b = e.target.closest('[data-add]');
      if (b) H.doi(Number(b.getAttribute('data-add')));
    });
    document.getElementById('chon-bar').addEventListener('click', function (e) {
      var b = e.target.closest('[data-bo]');
      if (b) H.doi(Number(b.getAttribute('data-bo')));
    });

    veThan();
  }

  window.addEventListener('cn:hpChon', veThan);
  ve();
})();
