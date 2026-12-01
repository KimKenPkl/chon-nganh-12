/* p-du-lieu.js - nguon, phuong phap, gioi han */
(function () {
  'use strict';
  var C = window.CN;
  var H = C.hp;
  var el = document.getElementById('noi-dung');
  if (!el) return;

  var NGUON = [
    { t: 'ĐH Bách khoa TP.HCM', m: 'bkhhcm', url: 'hcmut.edu.vn — thông báo mức thu học phí',
      a: 'đã có', b: 'đã có', g: 'Bảng 3.2: khoảng 30 tr (2025-26) → 31,5 tr (2026-27). Đơn giá 886.000 → 940.000 đ/tín chỉ.' },
    { t: 'ĐH Kinh tế Quốc dân', m: 'neu', url: 'QĐ 985/QĐ-ĐHKTQD',
      a: 'đã có', b: 'đã có', g: 'Đại trà 770.000 → 880.000 đ/tín chỉ; chương trình tiếng Anh 50–56,5 → 53–60 tr.' },
    { t: 'ĐH Công nghệ Thông tin — ĐHQG TP.HCM', m: 'uit', url: 'khtc.uit.edu.vn — QĐ 2025-2026',
      a: 'đã có', b: 'chưa có', g: '37 tr/năm cho K2022–2025. Quyết định 2026-2027 chưa ban hành.' },
    { t: 'ĐH Bách khoa Hà Nội', m: 'bkhhn', url: 'hust.edu.vn — trang học phí',
      a: 'chưa trích được', b: 'chưa trích được', g: 'Trang chỉ dẫn link; cổng tuyển sinh chặn truy cập tự động.' },
    { t: 'ĐH Kinh tế TP.HCM', m: 'ueh', url: 'ueh.edu.vn — thông báo giữ ổn định',
      a: 'chưa có số', b: 'chưa có số', g: 'UEH thu HK1 2026-27 bằng mức HK2 2025-26, nhưng bảng số nằm trong ảnh.' },
    { t: 'ĐH Ngoại thương', m: 'ftu', url: 'ftu.edu.vn',
      a: 'chưa có', b: 'chưa có', g: 'Không tìm thấy trang mức thu chính thức; bài báo bên thứ ba không đủ tin cậy.' },
    { t: 'ĐH Sư phạm Hà Nội', m: 'hnue', url: 'NĐ 116/2020/NĐ-CP',
      a: 'đã có', b: 'đã có', g: 'Ngành sư phạm được miễn học phí, kèm điều kiện bồi hoàn theo nghị định.' }
  ];

  function bangNguon() {
    return '<div class="tablewrap"><table><thead><tr>'
      + '<th class="l">Trường</th><th class="l">Nơi đọc</th>'
      + '<th>2025–26</th><th>2026–27</th><th class="l">Ghi chú</th>'
      + '</tr></thead><tbody>'
      + NGUON.map(function (n) {
          return '<tr><td class="nm">' + C.esc(n.t) + '</td>'
            + '<td data-l="Nơi đọc"><span class="src">' + C.esc(n.url) + '</span></td>'
            + '<td class="num" data-l="2025–26">' + C.esc(n.a) + '</td>'
            + '<td class="num" data-l="2026–27">' + C.esc(n.b) + '</td>'
            + '<td data-l="Ghi chú"><span class="small muted">' + C.esc(n.g) + '</span></td></tr>';
        }).join('')
      + '</tbody></table></div>';
  }

  function bangDiem() {
    var D = window.DIEMCHUAN;
    if (!D || !D.dong) return '';
    var nhom = {};
    H.ds().forEach(function (r) {
      var g = nhom[r.t] || (nhom[r.t] = { t: r.t, co: 0, tong: 0, ng: '', thieu: [] });
      g.tong++;
      var d = H.dc(r);
      if (d) {
        g.co++;
        if (!g.ng) g.ng = d.ng;
      } else {
        g.thieu.push(r.n);
      }
    });
    return '<div class="tablewrap"><table><thead><tr>'
      + '<th class="l">Trường</th><th>Dòng có điểm</th>'
      + '<th class="l">Nơi đọc</th><th class="l">Còn để trống</th>'
      + '</tr></thead><tbody>'
      + Object.keys(nhom).map(function (k) {
          var g = nhom[k];
          return '<tr><td class="nm">' + C.esc(g.t) + '</td>'
            + '<td class="num" data-l="Dòng có điểm">' + g.co + '/' + g.tong + '</td>'
            + '<td data-l="Nơi đọc"><span class="src">' + C.esc(g.ng || 'chưa đọc được') + '</span></td>'
            + '<td data-l="Còn để trống"><span class="small muted">'
            + (g.thieu.length ? C.esc(g.thieu.join('; ')) : '—') + '</span></td></tr>';
        }).join('')
      + '</tbody></table></div>';
  }

  var soV = H.ds().filter(function (r) { return r.sa === 'v' && r.sb === 'v'; }).length;
  var soX = H.ds().filter(function (r) { return r.sb === 'x'; }).length;
  var soU = H.ds().length - soV - soX;

  var soDiem = H.soCoDiem();
  var soDiemTruong = (function () {
    var s = {};
    H.ds().forEach(function (r) { if (H.dc(r)) s[r.m] = 1; });
    return Object.keys(s).length;
  })();

  el.innerHTML = ''
    + '<section class="page-hero"><div class="wrap">'
    + '<p class="eyebrow"><span class="dot"></span> Dữ liệu &amp; phương pháp</p>'
    + '<h1>Con số nào đọc từ đâu, và chỗ nào còn thiếu.</h1>'
    + '<p class="lede">Trang này là phần ít được đọc nhất và quan trọng nhất: nó nói rõ '
    + 'cái gì đã kiểm chứng, cái gì chỉ là ước lượng, và vì sao có chỗ để trống.</p>'
    + '</div></section>'
    + '<div class="wrap page-body">'

    + '<div class="kpis">'
    + '<div class="kpi"><b>' + soV + '</b><span>dòng đối chiếu cả 2 năm</span></div>'
    + '<div class="kpi"><b>' + soU + '</b><span>dòng ước lượng</span></div>'
    + '<div class="kpi"><b>' + soX + '</b><span>dòng chưa có số</span></div>'
    + '<div class="kpi"><b>' + H.ds().length + '</b><span>tổng số dòng</span></div>'
    + '</div>'

    + '<div class="stack">'
    + '<section><p class="sec-title">Nguồn</p><h2>Bảy trường, đọc trực tiếp từ trang của trường</h2>'
    + bangNguon()
    + '<p class="hint mt16">Không dùng bài báo, blog hay trung tâm trực thuộc làm nguồn số. '
    + 'Nếu một trường chỉ có bài báo nói về học phí, dòng đó để trống.</p></section>'

    + '<section id="phuong-phap"><p class="sec-title">Phương pháp</p><h2>Ba quy ước, nói trước</h2>'
    + '<div class="grid g3">'
    + '<div class="card"><span class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 15v-4"/><path d="M12 15V8"/><path d="M16 15v-6"/></svg></span>'
    + '<h3>Đơn vị</h3><p>Triệu đồng mỗi năm học, hệ đại trà, chương trình chuẩn. '
    + 'Hệ chất lượng cao, tiên tiến, quốc tế ghi riêng nếu nguồn tách ra.</p></div>'
    + '<div class="card"><span class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 7h6"/><path d="M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg></span>'
    + '<h3>Cả khoá</h3><p>Lấy học phí 2026–2027 nhân số năm, cộng 5% mỗi năm sau. '
    + 'Là ước tính để so sánh, không phải số nhà trường công bố.</p></div>'
    + '<div class="card"><span class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/></svg></span>'
    + '<h3>Trạng thái</h3><p><span class="badge v">đã đối chiếu</span> là đọc được số trên trang trường. '
    + '<span class="badge u">ước lượng</span> là suy ra. <span class="badge x">chưa có số</span> là để trống.</p></div>'
    + '</div></section>'

    + '<section id="diem-chuan"><p class="sec-title">Điểm chuẩn</p><h2>Một thang điểm, không quy đổi</h2>'
    + '<p class="small">Chỉ ghi điểm chuẩn <b>phương thức xét điểm thi tốt nghiệp THPT, thang 30</b>. '
    + 'Trường công bố theo thang khác — thang 100 của phương thức tổng hợp, hay điểm đánh giá năng lực — '
    + 'thì để trống, không quy đổi. Quy đổi giữa các thang là chỗ dễ sinh ra con số sai nhất, và một '
    + 'con số sai ở đây có thể làm học sinh đặt sai nguyện vọng.</p>'
    + '<div class="kpis mt16">'
    + '<div class="kpi"><b>' + soDiem + '</b><span>dòng có điểm 2025</span></div>'
    + '<div class="kpi"><b>' + soDiemTruong + '</b><span>trường đọc được</span></div>'
    + '<div class="kpi"><b>' + (H.ds().length - soDiem) + '</b><span>dòng còn để trống</span></div>'
    + '</div>'
    + bangDiem()
    + '<p class="hint mt16">Điểm chuẩn là mức của năm 2025, không phải dự báo 2026. '
    + 'Một ngành lấy 26,27 năm ngoái hoàn toàn có thể lên hoặc xuống vài phần mười năm nay.</p>'
    + '</section>'

    + '<section id="gioi-han"><p class="sec-title">Giới hạn</p><h2>Điều trang này không làm được</h2>'
    + '<div class="warnbox"><p><b>Điểm chuẩn 2025 chưa đủ.</b> Mới đọc được ' + soDiem + '/' + H.ds().length
    + ' dòng. Bảng của nhiều trường nằm trong ảnh hoặc công bố theo thang khác, nên dòng để trống '
    + 'nghĩa là chưa đọc được — không phải trường không lấy điểm.</p>'
    + '<p><b>Không dự đoán đỗ trượt.</b> Điểm chuẩn năm trước chỉ để tham khảo. '
    + 'Trang này không nói em có đỗ hay không.</p>'
    + '<p><b>Không phải báo giá.</b> Học phí có thể đổi giữa khoá. Số ở đây để lập kế hoạch, '
    + 'không phải cam kết của trường.</p>'
    + '<p><b>Chưa đủ 33 trường.</b> Chín trường có dòng trong bảng. Phần còn lại đang chờ '
    + 'bảng mức thu chính thức, không đoán.</p></div></section>'

    + '<section id="bao-loi"><p class="sec-title">Báo sai</p><h2>Thấy số không đúng thì nói</h2>'
    + '<p class="small">Ghi lại: tên trường, ngành, năm học, số đúng, và đường link tới văn bản '
    + 'của trường. Không cần gửi ảnh chụp màn hình — link là đủ để đối chiếu.</p>'
    + '<div class="note"><p class="small mb0">Công cụ này chạy tĩnh trên GitHub Pages: không có '
    + 'máy chủ, không thu thập dữ liệu người dùng, không lưu gì ngoài trình duyệt của bạn. '
    + 'Lựa chọn trong phiếu tư vấn nằm trong <span class="code">localStorage</span> và xoá được '
    + 'bằng nút “Xoá hết”.</p></div></section>'
    + '</div>'

    + '<div class="cta mt24">'
    + '<a class="btn btn-primary" href="tra-cuu.html">Tra cứu học phí</a>'
    + '<a class="btn btn-ghost" href="tu-van.html">Lập phiếu tư vấn</a>'
    + '</div></div>';
})();
