/* sinhhoi.js - chi phi sinh hoac theo tinh (phong tro + an uong, thang)
   Quy uoc: [thap, cao] trieu dong/thang — uoc luong theo gia phong tro va an uong
   khu vuc, giam cho sinh vien o ky tuc xa. DANH ST 'u' — can doi chieu gia thuc te.
   Cac so nay KHONG duoc do luong truc tiep, dung lam uoc tinh tong chi phi. */
window.SINHHOI = {
  ghi: 'Ước lượng phòng trọ + ăn uống/tháng, giảm nếu ở ký túc xá. Cần đối chiếu giá thực tế.',
  dong: {
    'TP.HCM': [4.5, 7],
    'Hà Nội': [4.2, 6.8],
    'Đà Nẵng': [3.2, 5.2],
    'Hải Phòng': [3.0, 4.8],
    'Huế': [3.0, 4.8],
    'Cần Thơ': [3.0, 4.8],
    'Bình Dương': [3.2, 5.0],
    'Bà Rịa - Vũng Tàu': [3.2, 5.0],
    'Khánh Hòa': [3.2, 5.0],
    'Lâm Đồng': [2.6, 4.2],
    'Đồng Nai': [2.8, 4.5],
    'Bắc Ninh': [2.6, 4.2],
    'Thái Nguyên': [2.4, 3.8],
    'Quảng Ninh': [2.6, 4.2],
    'Hưng Yên': [2.4, 3.8],
    'Nam Định': [2.3, 3.6],
    'Ninh Bình': [2.3, 3.6],
    'Thanh Hóa': [2.3, 3.6],
    'Nghệ An': [2.3, 3.6],
    'Hà Tĩnh': [2.2, 3.5],
    'Quảng Bình': [2.2, 3.5],
    'Quảng Trị': [2.2, 3.5],
    'Quảng Nam': [2.3, 3.6],
    'Quảng Ngãi': [2.2, 3.5],
    'Bình Định': [2.3, 3.6],
    'Phú Yên': [2.2, 3.5],
    'Gia Lai': [2.2, 3.5],
    'Đắk Lắk': [2.2, 3.5],
    'Hòa Bình': [2.2, 3.4],
    'Sơn La': [2.0, 3.2],
    'Điện Biên': [2.0, 3.2],
    'An Giang': [2.3, 3.6],
    'Tiền Giang': [2.3, 3.6],
    'Bến Tre': [2.3, 3.6],
    'Đồng Tháp': [2.3, 3.6],
    'Bạc Liêu': [2.2, 3.5],
    'Trà Vinh': [2.2, 3.5]
  }
};
