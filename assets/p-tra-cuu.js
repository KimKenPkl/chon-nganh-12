/* p-tra-cuu.js - bang hoc phi hai nam hoc */
(function () {
  'use strict';
  var C = window.CN;
  var H = C.hp;
  var P = C.app;
  var el = document.getElementById('noi-dung');
  if (!el) return;

  var loc = { q: '', truong: '', nhom: '', chiV: false };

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

  function opt(ds, chon) {
    return ds.map(function (x) {
      return '<option value="' + C.esc(x) + '"' + (x === chon ? ' selected' : '') + '>' + C.esc(x) + '</option>';
    }).join('');
  }

  function khop(r) {
    if (loc.truong && r.t !== loc.truong) return false;
    if (loc.nhom && r.nhom !== loc.nhom) return false;
    if (loc.chiV && !(r.sa === 'v' && r.sb === 'v')) return false;
    if (loc.q) {
      var q = P.locCoDau(loc.q);
      var s = P.locCoDau(r.t + ' ' + r.n + ' ' + r.tinh + ' ' + r.ghi);
      if (s.indexOf(q) < 0) return false;
    }
    return true;
  }

  function dong(r, i) {
    var n = H.nam(r);
    var tong = H.tong(r.b, n);
    var on = H.co(i);
    return '<tr>'
      + '<td class="nm">' + C.esc(r.n) + '<small>' + C.esc(r.t) + ' · ' + C.esc(r.tinh) + '</small></td>'
      + '<td class="num">' + H.tien(r.a) + '</td>'
      + '<td class="num">' + H.tien(r.b) + '</td>'
      + '<td class="num">' + H.chenh(r) + '</td>'
      + '<td class="num">' + (isFinite(tong) ? '≈' + H.tien(Math.round(tong)) : '—') + '</td>'
      + '<td class="l">' + H.badge(r.sb) + '<div class="src">' + C.esc(r.nguon) + '</div></td>'
      + '<td><button class="rowbtn ' + (on ? 'on' : '') + '" data-add="' + i + '" '
      + 'aria-label="' + (on ? 'Bỏ khỏi phiếu' : 'Thêm vào phiếu') + '">' + (on ? '−' : '+') + '</button></td>'
      + '</tr>';
  }

  function ve() {
    var rows = H.ds().map(function (r, i) { r.i = i; return r; }).filter(khop);
    var than = rows.map(function (r) { return dong(r, r.i); }).join('');
    if (!than) {
      than = '<tr><td colspan="7"><div class="empty"><b>Không có dòng nào khớp</b>'
        + 'Bỏ bớt bộ lọc hoặc xoá ô tìm kiếm.</div></td></tr>';
    }

    var soV = H.ds().filter(function (r) { return r.sa === 'v' && r.sb === 'v'; }).length;
    var soTruong = dsTruong().length;

    el.innerHTML = ''
      + '<section class="hero">'
      + '<p class="eyebrow">Năm học 2025–2026 · 2026–2027</p>'
      + '<h1>Học phí hai năm, lấy từ chính trang của trường.</h1>'
      + '<p class="lede">Mỗi con số mang theo nguồn và trạng thái. Số chưa đối chiếu được ghi rõ là '
      + 'ước lượng — thà để trống còn hơn đoán.</p>'
      + '</section>'
      + '<div class="kpis">'
      + '<div class="kpi"><b>' + soTruong + '</b><span>trường</span></div>'
      + '<div class="kpi"><b>' + H.ds().length + '</b><span>dòng ngành · trường</span></div>'
      + '<div class="kpi"><b>' + soV + '</b><span>đã đối chiếu cả 2 năm</span></div>'
      + '<div class="kpi"><b>' + rows.length + '</b><span>đang hiện</span></div>'
      + '</div>'
      + '<div class="toolbar">'
      + '<div class="field grow"><label for="q">Tìm</label>'
      + '<input id="q" type="search" placeholder="ngành, trường, tỉnh…" value="' + C.esc(loc.q) + '"></div>'
      + '<div class="field"><label for="ft">Trường</label><select id="ft"><option value="">tất cả</option>'
      + opt(dsTruong(), loc.truong) + '</select></div>'
      + '<div class="field"><label for="fn">Nhóm</label><select id="fn"><option value="">tất cả</option>'
      + opt(dsNhom(), loc.nhom) + '</select></div>'
      + '<label class="check"><input id="cv" type="checkbox"' + (loc.chiV ? ' checked' : '')
      + '> chỉ số đã đối chiếu</label>'
      + '</div>'
      + '<div class="tablewrap"><table><thead><tr>'
      + '<th class="l">Trường · Ngành</th>'
      + '<th>2025–26</th><th>2026–27</th><th>Chênh</th><th>Cả khoá</th>'
      + '<th class="l">Nguồn</th><th></th>'
      + '</tr></thead><tbody id="tb">' + than + '</tbody></table></div>'
      + '<p class="hint mt16">Đơn vị: triệu đồng/năm. “Cả khoá” = học phí 2026–2027 nhân số năm, '
      + 'giả định tăng 5%/năm — là ước tính, không phải cam kết của trường.</p>';

    var q = document.getElementById('q');
    q.addEventListener('input', function (e) { loc.q = e.target.value; ve(); q.focus(); q.setSelectionRange(q.value.length, q.value.length); });
    document.getElementById('ft').addEventListener('change', function (e) { loc.truong = e.target.value; ve(); });
    document.getElementById('fn').addEventListener('change', function (e) { loc.nhom = e.target.value; ve(); });
    document.getElementById('cv').addEventListener('change', function (e) { loc.chiV = e.target.checked; ve(); });

    document.getElementById('tb').addEventListener('click', function (e) {
      var b = e.target.closest('[data-add]');
      if (!b) return;
      H.doi(Number(b.getAttribute('data-add')));
    });
  }

  window.addEventListener('cn:hpChon', ve);
  ve();
})();
