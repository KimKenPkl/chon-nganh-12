/* hocphi.js - hoc phi theo tung nam hoc
   a = 2025-2026, b = 2026-2027, don vi trieu dong / nam
   sa, sb = 'v' da doi chieu trang truong | 'u' uoc luong | 'x' chua co so */
window.HOCPHI = {
  nam: ['2025-2026', '2026-2027'],
  dong: [
    /* ---- DH Bach khoa TP.HCM: ca hai nam deu co so chinh thuc ---- */
    { m:'bkhhcm', t:'ĐH Bách khoa TP.HCM', tinh:'TP.HCM', n:'Khoa học máy tính', nhom:'Máy tính & CNTT',
      a:30, b:31.5, sa:'v', sb:'v', nguon:'hcmut.edu.vn — Bảng 3.2',
      ghi:'2025-26: 30 tr (K2022); 2026-27: 31,5 tr (K2023–2026)' },
    { m:'bkhhcm', t:'ĐH Bách khoa TP.HCM', tinh:'TP.HCM', n:'Kỹ thuật ô tô', nhom:'Kỹ thuật',
      a:30, b:31.5, sa:'v', sb:'v', nguon:'hcmut.edu.vn — Bảng 3.2',
      ghi:'Đơn giá 886.000 → 940.000 đ/tín chỉ' },
    { m:'bkhhcm', t:'ĐH Bách khoa TP.HCM', tinh:'TP.HCM', n:'Kỹ thuật hoá học', nhom:'Kỹ thuật',
      a:30, b:31.5, sa:'v', sb:'v', nguon:'hcmut.edu.vn — Bảng 3.2',
      ghi:'Hệ đại trà, chương trình chuẩn' },

    /* ---- UIT: 2025-26 co quyet dinh, 2026-27 chua ban hanh ---- */
    { m:'uit', t:'ĐH Công nghệ Thông tin — ĐHQG TP.HCM', tinh:'TP.HCM', n:'Khoa học máy tính', nhom:'Máy tính & CNTT',
      a:37, b:null, sa:'v', sb:'x', nguon:'khtc.uit.edu.vn — QĐ 2025-2026',
      ghi:'37 tr/năm cho K2022–2025; 2026-27 chưa có quyết định' },
    { m:'uit', t:'ĐH Công nghệ Thông tin — ĐHQG TP.HCM', tinh:'TP.HCM', n:'Kỹ thuật phần mềm', nhom:'Máy tính & CNTT',
      a:37, b:null, sa:'v', sb:'x', nguon:'khtc.uit.edu.vn — QĐ 2025-2026',
      ghi:'Chương trình chuẩn' },
    { m:'uit', t:'ĐH Công nghệ Thông tin — ĐHQG TP.HCM', tinh:'TP.HCM', n:'An toàn thông tin', nhom:'Máy tính & CNTT',
      a:37, b:null, sa:'v', sb:'x', nguon:'khtc.uit.edu.vn — QĐ 2025-2026',
      ghi:'Chương trình chuẩn' },

    /* ---- NEU: QĐ 985/QĐ-ĐHKTQD, ca hai nam deu co so ---- */
    { m:'neu', t:'ĐH Kinh tế Quốc dân', tinh:'Hà Nội', n:'Khoa học máy tính', nhom:'Máy tính & CNTT',
      a:51, b:54, sa:'v', sb:'v', nguon:'QĐ 985/QĐ-ĐHKTQD',
      ghi:'Chương trình tiếng Anh' },
    { m:'neu', t:'ĐH Kinh tế Quốc dân', tinh:'Hà Nội', n:'Kỹ thuật phần mềm', nhom:'Máy tính & CNTT',
      a:50, b:53, sa:'v', sb:'v', nguon:'QĐ 985/QĐ-ĐHKTQD',
      ghi:'Chương trình tiếng Anh' },
    { m:'neu', t:'ĐH Kinh tế Quốc dân', tinh:'Hà Nội', n:'Khoa học dữ liệu', nhom:'Máy tính & CNTT',
      a:51, b:54, sa:'v', sb:'v', nguon:'QĐ 985/QĐ-ĐHKTQD',
      ghi:'Chương trình tiếng Anh' },
    { m:'neu', t:'ĐH Kinh tế Quốc dân', tinh:'Hà Nội', n:'Kinh tế quốc tế', nhom:'Kinh tế & Quản trị',
      a:50, b:50, sa:'v', sb:'v', nguon:'QĐ 985/QĐ-ĐHKTQD',
      ghi:'Giữ nguyên mức thu' },
    { m:'neu', t:'ĐH Kinh tế Quốc dân', tinh:'Hà Nội', n:'Quản trị kinh doanh (E-BBA)', nhom:'Kinh tế & Quản trị',
      a:56.5, b:60, sa:'v', sb:'v', nguon:'QĐ 985/QĐ-ĐHKTQD',
      ghi:'Khoá 66–67 → khoá 68' },

    /* ---- BKHN: trang truong khong trich duoc muc thu ---- */
    { m:'bkhhn', t:'ĐH Bách khoa Hà Nội', tinh:'Hà Nội', n:'Khoa học máy tính', nhom:'Máy tính & CNTT',
      a:28, b:30, sa:'u', sb:'u', nguon:'hust.edu.vn — chưa trích được bảng',
      ghi:'Chương trình chuẩn, khoảng 28–40 tr' },
    { m:'bkhhn', t:'ĐH Bách khoa Hà Nội', tinh:'Hà Nội', n:'Kỹ thuật điều khiển & tự động hoá', nhom:'Kỹ thuật',
      a:30, b:32, sa:'u', sb:'u', nguon:'hust.edu.vn — chưa trích được bảng',
      ghi:'Chương trình chuẩn' },
    { m:'bkhhn', t:'ĐH Bách khoa Hà Nội', tinh:'Hà Nội', n:'Kỹ thuật hoá học', nhom:'Kỹ thuật',
      a:28, b:30, sa:'u', sb:'u', nguon:'hust.edu.vn — chưa trích được bảng',
      ghi:'Chương trình chuẩn' },
    { m:'bkhhn', t:'ĐH Bách khoa Hà Nội', tinh:'Hà Nội', n:'Khoa học máy tính (IT-E10)', nhom:'Máy tính & CNTT',
      a:65, b:68, sa:'u', sb:'u', nguon:'hust.edu.vn — chưa trích được bảng',
      ghi:'Chương trình Elitech' },

    /* ---- FTU ---- */
    { m:'ftu', t:'ĐH Ngoại thương', tinh:'Hà Nội', n:'Kinh doanh quốc tế', nhom:'Kinh tế & Quản trị',
      a:38, b:40, sa:'u', sb:'u', nguon:'ftu.edu.vn — chưa có trang mức thu',
      ghi:'Chưa tìm được trang chính thức' },
    { m:'ftu', t:'ĐH Ngoại thương', tinh:'Hà Nội', n:'Logistics & quản lý chuỗi cung ứng', nhom:'Kinh tế & Quản trị',
      a:38, b:40, sa:'u', sb:'u', nguon:'ftu.edu.vn — chưa có trang mức thu',
      ghi:'Chưa tìm được trang chính thức' },

    /* ---- UEH: giu on dinh, khong neu con so ---- */
    { m:'ueh', t:'ĐH Kinh tế TP.HCM', tinh:'TP.HCM', n:'Kinh tế quốc tế', nhom:'Kinh tế & Quản trị',
      a:40, b:40, sa:'u', sb:'u', nguon:'ueh.edu.vn — giữ ổn định',
      ghi:'HK1 2026-27 thu bằng mức HK2 2025-26' },
    { m:'ueh', t:'ĐH Kinh tế TP.HCM', tinh:'TP.HCM', n:'Quản trị kinh doanh', nhom:'Kinh tế & Quản trị',
      a:40, b:40, sa:'u', sb:'u', nguon:'ueh.edu.vn — giữ ổn định',
      ghi:'Không tăng, nhưng chưa có bảng số' },

    /* ---- Su pham: mien hoc phi theo NĐ 116 ---- */
    { m:'hnue', t:'ĐH Sư phạm Hà Nội', tinh:'Hà Nội', n:'Sư phạm Hoá học', nhom:'Sư phạm',
      a:0, b:0, sa:'v', sb:'v', nguon:'NĐ 116/2020/NĐ-CP',
      ghi:'Miễn học phí, có bồi hoàn' },
    { m:'hnue', t:'ĐH Sư phạm Hà Nội', tinh:'Hà Nội', n:'Khoa học máy tính', nhom:'Máy tính & CNTT',
      a:20, b:22, sa:'u', sb:'u', nguon:'hnue.edu.vn — chưa trích được bảng',
      ghi:'Ngoài sư phạm' },

    /* ---- Y: 6 nam ---- */
    { m:'hmu', t:'ĐH Y Hà Nội', tinh:'Hà Nội', n:'Y khoa', nhom:'Sức khoẻ', nam:6,
      a:55, b:58, sa:'u', sb:'u', nguon:'hmu.edu.vn — chưa trích được bảng',
      ghi:'6 năm' },
    { m:'hmu', t:'ĐH Y Hà Nội', tinh:'Hà Nội', n:'Răng — Hàm — Mặt', nhom:'Sức khoẻ', nam:6,
      a:55, b:58, sa:'u', sb:'u', nguon:'hmu.edu.vn — chưa trích được bảng',
      ghi:'6 năm' },

    /* ---- Can Tho ---- */
    { m:'dhct', t:'ĐH Cần Thơ', tinh:'Cần Thơ', n:'Khoa học máy tính', nhom:'Máy tính & CNTT',
      a:22, b:24, sa:'u', sb:'u', nguon:'ctu.edu.vn — chưa trích được bảng',
      ghi:'Chưa có trang mức thu' },
    { m:'dhct', t:'ĐH Cần Thơ', tinh:'Cần Thơ', n:'Kỹ thuật phần mềm', nhom:'Máy tính & CNTT',
      a:22, b:24, sa:'u', sb:'u', nguon:'ctu.edu.vn — chưa trích được bảng',
      ghi:'Chưa có trang mức thu' }
  ]
};
