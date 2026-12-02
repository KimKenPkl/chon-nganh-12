/* diemchuan.js - diem chuan nam 2025
   Quy uoc: chi ghi so doc duoc tu bang diem chuan tren trang cua truong,
   phuong thuc xet diem thi tot nghiep THPT, thang diem 30.
   Truong chi cong bo thang khac (thang 100, DGNL 1200) thi KHONG quy doi,
   de trong va ghi ro trong trang Du lieu.
   d = diem, ng = noi doc, ghi = ghi chu, ngay = ngay doc */
window.DIEMCHUAN = {
  nam: '2025',
  thang: 30,
  pt: 'Xét điểm thi tốt nghiệp THPT',
  dong: {
    /* ---- DH Cong nghe Thong tin - DHQG TP.HCM ---- */
    'uit|Truyền thông đa phương tiện': {
      d: 25, ng: 'UIT — điểm trúng tuyển theo kết quả thi tốt nghiệp THPT 2025',
      url: 'https://tuyensinh.uit.edu.vn/2025-thong-bao-diem-trung-tuyen-phuong-thuc-xet-ket-qua-thi-tot-nghiep-thpt-nam-2025',
      ghi: 'Mã ngành 7320104; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },
    'uit|Thương mại điện tử': {
      d: 24.57, ng: 'UIT — điểm trúng tuyển theo kết quả thi tốt nghiệp THPT 2025',
      url: 'https://tuyensinh.uit.edu.vn/2025-thong-bao-diem-trung-tuyen-phuong-thuc-xet-ket-qua-thi-tot-nghiep-thpt-nam-2025',
      ghi: 'Mã ngành 7340122; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },
    'uit|Khoa học dữ liệu': {
      d: 27.7, ng: 'UIT — điểm trúng tuyển theo kết quả thi tốt nghiệp THPT 2025',
      url: 'https://tuyensinh.uit.edu.vn/2025-thong-bao-diem-trung-tuyen-phuong-thuc-xet-ket-qua-thi-tot-nghiep-thpt-nam-2025',
      ghi: 'Mã ngành 7460108; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },
    'uit|Khoa học máy tính': {
      d: 27.2, ng: 'UIT — điểm trúng tuyển theo kết quả thi tốt nghiệp THPT 2025',
      url: 'https://tuyensinh.uit.edu.vn/2025-thong-bao-diem-trung-tuyen-phuong-thuc-xet-ket-qua-thi-tot-nghiep-thpt-nam-2025',
      ghi: 'Mã ngành 7480101; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },
    'uit|Mạng máy tính và truyền thông dữ liệu': {
      d: 24, ng: 'UIT — điểm trúng tuyển theo kết quả thi tốt nghiệp THPT 2025',
      url: 'https://tuyensinh.uit.edu.vn/2025-thong-bao-diem-trung-tuyen-phuong-thuc-xet-ket-qua-thi-tot-nghiep-thpt-nam-2025',
      ghi: 'Mã ngành 7480102; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },
    'uit|Kỹ thuật phần mềm': {
      d: 26, ng: 'UIT — điểm trúng tuyển theo kết quả thi tốt nghiệp THPT 2025',
      url: 'https://tuyensinh.uit.edu.vn/2025-thong-bao-diem-trung-tuyen-phuong-thuc-xet-ket-qua-thi-tot-nghiep-thpt-nam-2025',
      ghi: 'Mã ngành 7480103; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },
    'uit|Hệ thống thông tin': {
      d: 25.3, ng: 'UIT — điểm trúng tuyển theo kết quả thi tốt nghiệp THPT 2025',
      url: 'https://tuyensinh.uit.edu.vn/2025-thong-bao-diem-trung-tuyen-phuong-thuc-xet-ket-qua-thi-tot-nghiep-thpt-nam-2025',
      ghi: 'Mã ngành 7480104; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },
    'uit|Hệ thống thông tin (CTTT)': {
      d: 24.2, ng: 'UIT — điểm trúng tuyển theo kết quả thi tốt nghiệp THPT 2025',
      url: 'https://tuyensinh.uit.edu.vn/2025-thong-bao-diem-trung-tuyen-phuong-thuc-xet-ket-qua-thi-tot-nghiep-thpt-nam-2025',
      ghi: 'Mã ngành 7480104_TT; chương trình tiên tiến; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },
    'uit|Kỹ thuật máy tính': {
      d: 25.3, ng: 'UIT — điểm trúng tuyển theo kết quả thi tốt nghiệp THPT 2025',
      url: 'https://tuyensinh.uit.edu.vn/2025-thong-bao-diem-trung-tuyen-phuong-thuc-xet-ket-qua-thi-tot-nghiep-thpt-nam-2025',
      ghi: 'Mã ngành 7480106; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },
    'uit|Trí tuệ nhân tạo': {
      d: 29.6, ng: 'UIT — điểm trúng tuyển theo kết quả thi tốt nghiệp THPT 2025',
      url: 'https://tuyensinh.uit.edu.vn/2025-thong-bao-diem-trung-tuyen-phuong-thuc-xet-ket-qua-thi-tot-nghiep-thpt-nam-2025',
      ghi: 'Mã ngành 7480107; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },
    'uit|Công nghệ thông tin': {
      d: 26.6, ng: 'UIT — điểm trúng tuyển theo kết quả thi tốt nghiệp THPT 2025',
      url: 'https://tuyensinh.uit.edu.vn/2025-thong-bao-diem-trung-tuyen-phuong-thuc-xet-ket-qua-thi-tot-nghiep-thpt-nam-2025',
      ghi: 'Mã ngành 7480201; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },
    'uit|Công nghệ thông tin V-N': {
      d: 24.2, ng: 'UIT — điểm trúng tuyển theo kết quả thi tốt nghiệp THPT 2025',
      url: 'https://tuyensinh.uit.edu.vn/2025-thong-bao-diem-trung-tuyen-phuong-thuc-xet-ket-qua-thi-tot-nghiep-thpt-nam-2025',
      ghi: 'Mã ngành 7480201_VN; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },
    'uit|An toàn thông tin': {
      d: 26.27, ng: 'UIT — điểm trúng tuyển theo kết quả thi tốt nghiệp THPT 2025',
      url: 'https://tuyensinh.uit.edu.vn/2025-thong-bao-diem-trung-tuyen-phuong-thuc-xet-ket-qua-thi-tot-nghiep-thpt-nam-2025',
      ghi: 'Mã ngành 7480202; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },
    'uit|Thiết kế vi mạch': {
      d: 27, ng: 'UIT — điểm trúng tuyển theo kết quả thi tốt nghiệp THPT 2025',
      url: 'https://tuyensinh.uit.edu.vn/2025-thong-bao-diem-trung-tuyen-phuong-thuc-xet-ket-qua-thi-tot-nghiep-thpt-nam-2025',
      ghi: 'Mã ngành 75202A1; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },

    /* ---- DH Bach khoa Ha Noi ---- */
    'bkhhn|Khoa học máy tính': {
      d: 29.19, ng: 'Đại học Bách khoa Hà Nội — công bố điểm chuẩn 2025',
      url: 'https://hust.edu.vn/vi/news/hoat-dong-chung/dai-hoc-bach-khoa-ha-noi-cong-bo-diem-chuan-xet-tuyen-dai-hoc-nam-2025-655575.html',
      ghi: 'Mã tuyển sinh IT1; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },
    'bkhhn|Khoa học dữ liệu và Trí tuệ nhân tạo (IT-E10)': {
      d: 29.39, ng: 'Đại học Bách khoa Hà Nội — công bố điểm chuẩn 2025',
      url: 'https://hust.edu.vn/vi/news/hoat-dong-chung/dai-hoc-bach-khoa-ha-noi-cong-bo-diem-chuan-xet-tuyen-dai-hoc-nam-2025-655575.html',
      ghi: 'Mã tuyển sinh IT-E10, chương trình tiên tiến; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },
    'bkhhn|Kỹ thuật điều khiển & tự động hoá': {
      d: 28.48, ng: 'Đại học Bách khoa Hà Nội — công bố điểm chuẩn 2025',
      url: 'https://hust.edu.vn/vi/news/hoat-dong-chung/dai-hoc-bach-khoa-ha-noi-cong-bo-diem-chuan-xet-tuyen-dai-hoc-nam-2025-655575.html',
      ghi: 'Mã tuyển sinh EE2; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },
    'bkhhn|Kỹ thuật hoá học': {
      d: 24.05, ng: 'Đại học Bách khoa Hà Nội — công bố điểm chuẩn 2025',
      url: 'https://hust.edu.vn/vi/news/hoat-dong-chung/dai-hoc-bach-khoa-ha-noi-cong-bo-diem-chuan-xet-tuyen-dai-hoc-nam-2025-655575.html',
      ghi: 'Mã tuyển sinh CH1; thang 30; gồm điểm cộng và điểm ưu tiên', ngay: '2026-12-02' },

    /* ---- DH Y Ha Noi ---- */
    'hmu|Y khoa': {
      d: 28.13, ng: 'Đại học Y Hà Nội — thông báo điểm chuẩn và số lượng trúng tuyển 2025',
      url: 'https://apiwebhmu.hmu.edu.vn/Upload/Images/f43e28eb-30e0-43cc-8552-715131551951.pdf',
      ghi: 'Phương thức 100, tổ hợp B00; thang 30', ngay: '2026-12-02' },
    'hmu|Răng — Hàm — Mặt': {
      d: 27.34, ng: 'Đại học Y Hà Nội — thông báo điểm chuẩn và số lượng trúng tuyển 2025',
      url: 'https://apiwebhmu.hmu.edu.vn/Upload/Images/f43e28eb-30e0-43cc-8552-715131551951.pdf',
      ghi: 'Phương thức 100, tổ hợp B00; thang 30', ngay: '2026-12-02' }

  }
};
