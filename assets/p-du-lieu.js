/* p-du-lieu.js - nguon, phuong phap, gioi han */
(function () {
  'use strict';
  var C = window.CN;
  var H = C.hp;
  var el = document.getElementById('noi-dung');
  if (!el) return;

  var NGUON = [
    { t: 'ĐH Bách khoa TP.HCM', m: 'bkhhcm', url: 'hcmut.edu.vn/dao-tao/hoc-phi',
      a: 'đã có', b: 'đã có', g: 'Bảng 3.2: 30 tr (2025-26) → 31,5 tr (2026-27). Đơn giá 886.000 → 940.000 đ/TC.' },
    { t: 'ĐH Kinh tế Quốc dân', m: 'neu', url: 'fit.neu.edu.vn — QĐ 985/QĐ-ĐHKTQD',
      a: 'đã có', b: 'đã có', g: 'Đại trà 770.000 → 880.000 đ/TC; chương trình tiếng Anh 50–56,5 → 53–60 tr.' },
    { t: 'ĐH Công nghệ Thông tin — ĐHQG TP.HCM', m: 'uit', url: 'khtc.uit.edu.vn — QĐ 2025-2026',
      a: 'đã có', b: 'chưa có', g: '37 tr/năm cho K2022–2025. Quyết định 2026-2027 chưa ban hành.' },
    { t: 'ĐH Bách khoa Hà Nội', m: 'bkhhn', url: 'hust.edu.vn/vi/sinh-vien/hoc-bong-hoc-phi',
      a: 'chưa trích được', b: 'chưa trích được', g: 'Trang chỉ dẫn link; cổng ts.hust.edu.vn chặn truy cập tự động.' },
    { t: 'ĐH Kinh tế TP.HCM', m: 'ueh', url: 'ueh.edu.vn — thông báo giữ ổn định',
      a: 'chưa có số', b: 'chưa có số', g: 'UEH thu HK1 2026-27 bằng mức HK2 2025-26, nhưng bảng số nằm trong ảnh.' },
    { t: 'ĐH Ngoại thương', m: 'ftu', url: 'ftu.edu.vn',
      a: 'chưa có', b: 'chưa có', g: 'Không tìm thấy trang mức thu chính thức; chỉ có bài báo bên thứ ba — không dùng.' }
  ];

  function bangNguon() {
    return '<div class="tablewrap"><table><thead><tr>'
      + '<th class="l">Trường</th><th class="l">Nơi đọc</th>'
      + '<th>2025–26</th><th>2026–27</th><th class="l">Ghi chú</th>'
      + '</tr></thead><tbody>'
      + NGUON.map(function (n) {
          return '<tr><td class="nm">' + C.esc(n.t) + '</td>'
            + '<td class="small"><span class="mono tiny">' + C.esc(n.url) + '</span></td>'
            + '<td class="num small">' + C.esc(n.a) + '</td>'
            + '<td class="num small">' + C.esc(n.b) + '</td>'
            + '<td class="small muted">' + C.esc(n.g) + '</td></tr>';
        }).join('')
      + '</tbody></table></div>';
  }

  var soV = H.ds().filter(function (r) { return r.sa === 'v' && r.sb === 'v'; }).length;
  var soX = H.ds().filter(function (r) { return r.sb === 'x'; }).length;
  var soU = H.ds().length - soV - soX;

  el.innerHTML = ''
    + '<section class="hero">'
    + '<p class="eyebrow">Dữ liệu &amp; phương pháp</p>'
    + '<h1>Con số nào đọc từ đâu, và chỗ nào còn thiếu.</h1>'
    + '<p class="lede">Trang này là phần ít được đọc nhất và quan trọng nhất: nó nói rõ '
    + 'cái gì đã kiểm chứng, cái gì chỉ là ước lượng, và vì sao có chỗ để trống.</p>'
    + '</section>'

    + '<div class="kpis mb16">'
    + '<div class="kpi"><b>' + soV + '</b><span>dòng đối chiếu cả 2 năm</span></div>'
    + '<div class="kpi"><b>' + soU + '</b><span>dòng ước lượng</span></div>'
    + '<div class="kpi"><b>' + soX + '</b><span>dòng chưa có số</span></div>'
    + '<div class="kpi"><b>' + H.ds().length + '</b><span>tổng số dòng</span></div>'
    + '</div>'

    + '<div class="stack">'
    + '<div><p class="sec-title">Nguồn</p><h2>Sáu trường, đọc trực tiếp từ trang của trường</h2>'
    + bangNguon()
    + '<p class="hint mt16">Không dùng bài báo, blog hay trung tâm trực thuộc làm nguồn số. '
    + 'Nếu một trường chỉ có bài báo nói về học phí, dòng đó để trống.</p></div>'

    + '<div><p class="sec-title">Phương pháp</p><h2>Ba quy ước, nói trước</h2>'
    + '<div class="grid g3">'
    + '<div class="card"><h3>Đơn vị</h3><p class="small">Triệu đồng mỗi năm học, hệ đại trà, '
    + 'chương trình chuẩn. Hệ CLC, tiên tiến, quốc tế ghi riêng nếu nguồn tách ra.</p></div>'
    + '<div class="card"><h3>Cả khoá</h3><p class="small">Lấy học phí 2026–2027 nhân số năm, '
    + 'cộng 5% mỗi năm sau. Là ước tính để so sánh, không phải số nhà trường công bố.</p></div>'
    + '<div class="card"><h3>Trạng thái</h3><p class="small"><span class="badge v">đã đối chiếu</span> '
    + 'là đọc được số trên trang trường. <span class="badge u">ước lượng</span> là suy ra. '
    + '<span class="badge x">chưa có số</span> là để trống.</p></div>'
    + '</div></div>'

    + '<div><p class="sec-title">Giới hạn</p><h2>Điều trang này không làm được</h2>'
    + '<div class="warnbox"><p><b>Không có điểm chuẩn.</b> Điểm chuẩn mỗi năm mỗi khác và '
    + 'phụ thuộc phương thức xét tuyển. Trang này chỉ nói về tiền, không dự đoán đỗ trượt.</p>'
    + '<p><b>Không phải báo giá.</b> Học phí có thể đổi giữa khoá. Số ở đây để lập kế hoạch, '
    + 'không phải cam kết của trường.</p>'
    + '<p><b>Chưa đủ 33 trường.</b> Sáu trường có nguồn đọc được. Phần còn lại đang chờ '
    + 'bảng mức thu chính thức, không đoán.</p></div></div>'

    + '<div><p class="sec-title">Báo sai</p><h2>Thấy số không đúng thì nói</h2>'
    + '<p class="small">Ghi lại: tên trường, ngành, năm học, số đúng, và đường link tới văn bản '
    + 'của trường. Không cần gửi ảnh chụp màn hình — link là đủ để đối chiếu.</p>'
    + '<div class="note"><p class="small mb0">Công cụ này chạy tĩnh trên GitHub Pages: không có '
    + 'máy chủ, không thu thập dữ liệu người dùng, không lưu gì ngoài trình duyệt của bạn. '
    + 'Lựa chọn trong phiếu tư vấn nằm trong <span class="code">localStorage</span> và xoá được '
    + 'bằng nút “Xoá hết”.</p></div></div>'
    + '</div>';

  var nut = document.createElement('div');
  nut.className = 'cta';
  nut.innerHTML = '<a class="btn btn-primary" href="tra-cuu.html">Tra cứu học phí</a>'
    + '<a class="btn btn-ghost" href="tu-van.html">Lập phiếu tư vấn</a>';
  el.appendChild(nut);
})();
