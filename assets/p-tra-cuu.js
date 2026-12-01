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
    chiV: false,
    sort: 'ten'
  };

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
    var tong = H.tong(r.b, n);
    var on = H.co(i);
    var ten = r.n.indexOf(r.t) >= 0 ? r.n : r.n;
    return '<tr>'
      + '<td class="nm">' + C.esc(ten) + '<small>' + C.esc(r.t) + ' · ' + C.esc(r.tinh) + '</small></td>'
      + '<td class="num" data-l="2025–26">' + soTien(r.a) + '</td>'
      + '<td class="num" data-l="2026–27">' + soTien(r.b) + '</td>'
      + '<td class="num" data-l="Chênh">' + H.chenh(r) + '</td>'
      + '<td class="num" data-l="Cả khoá">' + (isFinite(tong) ? '≈' + H.tien(Math.round(tong)) + ' tr' : '—') + '</td>'
      + '<td class="num" data-l="Điểm 2025">' + diem(r) + '</td>'
      + '<td data-l="Nguồn">' + H.badge(r.sb) + '<span class="src">' + C.esc(r.nguon) + '</span></td>'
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
      + '</select></div>'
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
      + 'chưa đọc được từ trang trường, không phải trường không lấy điểm. Bấm dấu + để đưa một dòng vào '
      + 'phiếu tư vấn.</p>'
      + '</div>'
      + '<div id="chon-bar"></div>';

    document.getElementById('q').addEventListener('input', function (e) { loc.q = e.target.value; veThan(); });
    document.getElementById('ft').addEventListener('change', function (e) { loc.truong = e.target.value; veThan(); });
    document.getElementById('fn').addEventListener('change', function (e) { loc.nhom = e.target.value; veThan(); });
    document.getElementById('fm').addEventListener('change', function (e) { loc.max = e.target.value; veThan(); });
    document.getElementById('fd').addEventListener('change', function (e) { loc.diemMax = e.target.value; veThan(); });
    document.getElementById('fs').addEventListener('change', function (e) { loc.sort = e.target.value; veThan(); });
    document.getElementById('cv').addEventListener('change', function (e) { loc.chiV = e.target.checked; veThan(); });
    document.getElementById('xoa-loc').addEventListener('click', function () {
      loc = { q: '', truong: '', nhom: '', max: '', diemMax: '', chiV: false, sort: 'ten' };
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
