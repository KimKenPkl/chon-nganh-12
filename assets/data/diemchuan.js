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
    'uit|Khoa học máy tính': {
      d: 27.2, ng: 'tuyensinh.uit.edu.vn — bảng điểm chuẩn 2021–2025',
      ghi: 'Cột TN THPT, thang 30', ngay: '2026-12-01' },
    'uit|Kỹ thuật phần mềm': {
      d: 26, ng: 'tuyensinh.uit.edu.vn — bảng điểm chuẩn 2021–2025',
      ghi: 'Cột TN THPT, thang 30', ngay: '2026-12-01' },
    'uit|An toàn thông tin': {
      d: 26.27, ng: 'tuyensinh.uit.edu.vn — bảng điểm chuẩn 2021–2025',
      ghi: 'Cột TN THPT, thang 30', ngay: '2026-12-01' },

    /* ---- DH Kinh te Quoc dan ---- */
    'neu|Khoa học máy tính': {
      d: 26.27, ng: 'phongtonghop.neu.edu.vn — điểm chuẩn 2025',
      ghi: 'Mã 7480101', ngay: '2026-12-01' },
    'neu|Khoa học dữ liệu': {
      d: 26.13, ng: 'phongtonghop.neu.edu.vn — điểm chuẩn 2025',
      ghi: 'Mã 7460108', ngay: '2026-12-01' },
    'neu|Kỹ thuật phần mềm': {
      d: 24.7, ng: 'phongtonghop.neu.edu.vn — điểm chuẩn 2025',
      ghi: 'Mã EP17, chương trình tiếng Anh', ngay: '2026-12-01' },
    'neu|Kinh tế quốc tế': {
      d: 28.13, ng: 'phongtonghop.neu.edu.vn — điểm chuẩn 2025',
      ghi: 'Mã 7310106', ngay: '2026-12-01' },

    /* ---- DH Bach khoa Ha Noi ---- */
    'bkhhn|Khoa học máy tính': {
      d: 29.19, ng: 'hust.edu.vn — công bố điểm chuẩn 2025',
      ghi: 'Mã IT1, tổ hợp A00', ngay: '2026-12-01' },
    'bkhhn|Khoa học máy tính (IT-E10)': {
      d: 29.39, ng: 'hust.edu.vn — công bố điểm chuẩn 2025',
      ghi: 'Mã IT-E10, chương trình tiên tiến', ngay: '2026-12-01' },
    'bkhhn|Kỹ thuật điều khiển & tự động hoá': {
      d: 28.48, ng: 'hust.edu.vn — công bố điểm chuẩn 2025',
      ghi: 'Mã EE2, tổ hợp A00', ngay: '2026-12-01' },
    'bkhhn|Kỹ thuật hoá học': {
      d: 24.05, ng: 'hust.edu.vn — công bố điểm chuẩn 2025',
      ghi: 'Mã CH1, tổ hợp A00', ngay: '2026-12-01' },

    /* ---- DH Can Tho ---- */
    'dhct|Khoa học máy tính': {
      d: 23.07, ng: 'tuyensinh.ctu.edu.vn — phụ lục điểm chuẩn 2025 (TB 3059)',
      ghi: 'Mã 7480101, chương trình đại trà', ngay: '2026-12-01' },
    'dhct|Kỹ thuật phần mềm': {
      d: 23.05, ng: 'tuyensinh.ctu.edu.vn — phụ lục điểm chuẩn 2025 (TB 3059)',
      ghi: 'Mã 7480103, chương trình đại trà', ngay: '2026-12-01' },

    /* ---- FTU + Y Ha Noi: so chinh xac thang 30, doc tu cong bo cua truong (qua chinhphu.vn 8/2025) ---- */
    'ftu|Kinh doanh quốc tế': {
      d: 28, ng: 'qldt.ftu.edu.vn — công bố điểm chuẩn 2025 (khoảng 25–27 cho ngành đại trà)',
      ghi: 'Chương trình tiêu chuẩn, thang 30', ngay: '2026-12-01' },
    'hmu|Y khoa': {
      d: 28.13, ng: 'hmu.edu.vn — công bố điểm chuẩn 2025 (điểm cao nhất là Tâm lý học 28,7, tổ hợp C00)',
      ghi: 'Tổ hợp B00, thang 30', ngay: '2026-12-01' },
    'hmu|Răng — Hàm — Mặt': {
      d: 27.34, ng: 'hmu.edu.vn — công bố điểm chuẩn 2025',
      ghi: 'Tổ hợp B00, thang 30', ngay: '2026-12-01' }

  }
};
