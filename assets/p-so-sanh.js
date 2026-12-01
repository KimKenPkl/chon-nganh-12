/* p-so-sanh.js - dat toi da 4 lua chon canh nhau */
(function () {
  'use strict';
  var C = window.CN;
  var H = C.hp;
  var el = document.getElementById('noi-dung');
  if (!el) return;

  function ve() {
    var ds = H.chon().slice(0, 4);
    var rows = ds.map(function (x) { return H.ds()[x.i]; }).filter(Boolean);

    var than = '';
    if (rows.length < 2) {
      than = '<div class="card"><div class="empty"><b>Cần ít nhất 2 lựa chọn</b>'
        + 'Vào <a href="tra-cuu.html">Tra cứu</a>, bấm dấu + ở cuối mỗi dòng. Tối đa 4.</div></div>';
    } else {
      function hang(nhan, fn) {
        return '<tr><td>' + nhan + '</td>' + rows.map(function (r) {
          return '<td class="num">' + fn(r) + '</td>';
        }).join('') + '</tr>';
      }
      than = '<div class="cmp"><table><thead><tr><th class="l">Tiêu chí</th>'
        + rows.map(function (r) {
            return '<th>' + C.esc(r.n) + '<div>' + C.esc(r.t) + '</div></th>';
          }).join('') + '</tr></thead><tbody>'
        + hang('Tỉnh, thành', function (r) { return C.esc(r.tinh); })
        + hang('Nhóm ngành', function (r) { return C.esc(r.nhom); })
        + hang('Học phí 2025–26', function (r) { return H.tien(r.a) + ' tr'; })
        + hang('Học phí 2026–27', function (r) { return H.tien(r.b) + ' tr'; })
        + hang('Chênh', function (r) { return H.chenh(r); })
        + hang('Số năm', function (r) { return H.nam(r); })
        + hang('Cả khoá (ước tính)', function (r) {
            var t = H.tong(r.b, H.nam(r));
            return isFinite(t) ? '≈' + H.tien(Math.round(t)) + ' tr' : '—';
          })
        + hang('Trạng thái số', function (r) { return H.badge(r.sb); })
        + hang('Nguồn', function (r) { return '<span class="src" style="max-width:190px">' + C.esc(r.nguon) + '</span>'; })
        + '</tbody></table></div>';
    }

    var chips = rows.map(function (r, k) {
      return '<span class="cmpitem">' + C.esc(r.n) + ' · ' + C.esc(r.t)
        + ' <button data-bo="' + ds[k].i + '" aria-label="Bỏ">×</button></span>';
    }).join('');

    el.innerHTML = ''
      + '<section class="page-hero no-print"><div class="wrap">'
      + '<p class="eyebrow"><span class="dot"></span> So sánh</p>'
      + '<h1>Đặt cạnh nhau, chênh lệch tự hiện ra.</h1>'
      + '<p class="lede">Tối đa bốn lựa chọn. Cùng một thang: triệu đồng mỗi năm và tổng cả khoá.</p>'
      + '</div></section>'
      + '<div class="wrap page-body">'
      + (chips ? '<div class="cmpbar no-print mb16"><div class="cmpbar-in">' + chips
        + '<a class="btn btn-primary btn-sm" href="tu-van.html" style="margin-left:auto">Sang phiếu tư vấn</a>'
        + '</div></div>' : '')
      + than
      + '<p class="hint mt16">Số liệu giữ nguyên trạng thái từ bảng tra cứu: “đã đối chiếu” là đọc từ '
      + 'trang của trường, “ước lượng” là chưa. Đừng so sánh hai con số khác trạng thái như thể chúng bằng nhau.</p>'
      + '</div>';

    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-bo]');
      if (b) H.doi(Number(b.getAttribute('data-bo')));
    });
  }

  window.addEventListener('cn:hpChon', ve);
  ve();
})();
