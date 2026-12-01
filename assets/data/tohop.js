/* Chọn Ngành 12 — Danh mục tổ hợp môn xét tuyển
   Bám theo CT GDPT 2018: Toán + Ngữ văn bắt buộc, còn lại là môn lựa chọn.
   Ghi chú: danh mục mã tổ hợp của từng trường có thể khác nhau ở ký tự thứ ba.
   Luôn đối chiếu lại với đề án tuyển sinh của trường trước khi tư vấn. */

window.TO_HOP = [
  // ---- Khối A (tự nhiên) ----
  { ma: 'A00', ten: 'Toán - Vật lí - Hóa học', mon: ['Toán', 'Vật lí', 'Hóa học'], nhom: 'A' },
  { ma: 'A01', ten: 'Toán - Vật lí - Tiếng Anh', mon: ['Toán', 'Vật lí', 'Tiếng Anh'], nhom: 'A' },
  { ma: 'A02', ten: 'Toán - Vật lí - Sinh học', mon: ['Toán', 'Vật lí', 'Sinh học'], nhom: 'A' },
  { ma: 'A03', ten: 'Toán - Vật lí - Lịch sử', mon: ['Toán', 'Vật lí', 'Lịch sử'], nhom: 'A' },
  { ma: 'A04', ten: 'Toán - Vật lí - Địa lí', mon: ['Toán', 'Vật lí', 'Địa lí'], nhom: 'A' },
  { ma: 'A05', ten: 'Toán - Vật lí - Kinh tế & Pháp luật', mon: ['Toán', 'Vật lí', 'GD Kinh tế & Pháp luật'], nhom: 'A' },
  { ma: 'A06', ten: 'Toán - Hóa học - Sinh học', mon: ['Toán', 'Hóa học', 'Sinh học'], nhom: 'A' },
  { ma: 'A07', ten: 'Toán - Hóa học - Lịch sử', mon: ['Toán', 'Hóa học', 'Lịch sử'], nhom: 'A' },
  { ma: 'A08', ten: 'Toán - Hóa học - Địa lí', mon: ['Toán', 'Hóa học', 'Địa lí'], nhom: 'A' },
  { ma: 'A09', ten: 'Toán - Hóa học - Kinh tế & Pháp luật', mon: ['Toán', 'Hóa học', 'GD Kinh tế & Pháp luật'], nhom: 'A' },

  // ---- Khối B (sinh - hóa) ----
  { ma: 'B00', ten: 'Toán - Hóa học - Sinh học', mon: ['Toán', 'Hóa học', 'Sinh học'], nhom: 'B' },
  { ma: 'B01', ten: 'Toán - Sinh học - Lịch sử', mon: ['Toán', 'Sinh học', 'Lịch sử'], nhom: 'B' },
  { ma: 'B02', ten: 'Toán - Sinh học - Địa lí', mon: ['Toán', 'Sinh học', 'Địa lí'], nhom: 'B' },
  { ma: 'B03', ten: 'Toán - Sinh học - Ngữ văn', mon: ['Toán', 'Sinh học', 'Ngữ văn'], nhom: 'B' },
  { ma: 'B04', ten: 'Toán - Sinh học - Kinh tế & Pháp luật', mon: ['Toán', 'Sinh học', 'GD Kinh tế & Pháp luật'], nhom: 'B' },
  { ma: 'B05', ten: 'Toán - Hóa học - Tiếng Anh', mon: ['Toán', 'Hóa học', 'Tiếng Anh'], nhom: 'B' },
  { ma: 'B08', ten: 'Toán - Sinh học - Tiếng Anh', mon: ['Toán', 'Sinh học', 'Tiếng Anh'], nhom: 'B' },

  // ---- Khối C (văn - sử - địa) ----
  { ma: 'C00', ten: 'Ngữ văn - Lịch sử - Địa lí', mon: ['Ngữ văn', 'Lịch sử', 'Địa lí'], nhom: 'C' },
  { ma: 'C01', ten: 'Ngữ văn - Toán - Vật lí', mon: ['Ngữ văn', 'Toán', 'Vật lí'], nhom: 'C' },
  { ma: 'C02', ten: 'Ngữ văn - Toán - Hóa học', mon: ['Ngữ văn', 'Toán', 'Hóa học'], nhom: 'C' },
  { ma: 'C03', ten: 'Ngữ văn - Toán - Lịch sử', mon: ['Ngữ văn', 'Toán', 'Lịch sử'], nhom: 'C' },
  { ma: 'C04', ten: 'Ngữ văn - Toán - Địa lí', mon: ['Ngữ văn', 'Toán', 'Địa lí'], nhom: 'C' },
  { ma: 'C05', ten: 'Ngữ văn - Vật lí - Sinh học', mon: ['Ngữ văn', 'Vật lí', 'Sinh học'], nhom: 'C' },
  { ma: 'C06', ten: 'Ngữ văn - Vật lí - Hóa học', mon: ['Ngữ văn', 'Vật lí', 'Hóa học'], nhom: 'C' },
  { ma: 'C07', ten: 'Ngữ văn - Vật lí - Lịch sử', mon: ['Ngữ văn', 'Vật lí', 'Lịch sử'], nhom: 'C' },
  { ma: 'C08', ten: 'Ngữ văn - Hóa học - Sinh học', mon: ['Ngữ văn', 'Hóa học', 'Sinh học'], nhom: 'C' },
  { ma: 'C09', ten: 'Ngữ văn - Lịch sử - Địa lí', mon: ['Ngữ văn', 'Lịch sử', 'Địa lí'], nhom: 'C' },
  { ma: 'C10', ten: 'Ngữ văn - Lịch sử - Kinh tế & Pháp luật', mon: ['Ngữ văn', 'Lịch sử', 'GD Kinh tế & Pháp luật'], nhom: 'C' },
  { ma: 'C11', ten: 'Ngữ văn - Địa lí - Kinh tế & Pháp luật', mon: ['Ngữ văn', 'Địa lí', 'GD Kinh tế & Pháp luật'], nhom: 'C' },
  { ma: 'C12', ten: 'Ngữ văn - Hóa học - Lịch sử', mon: ['Ngữ văn', 'Hóa học', 'Lịch sử'], nhom: 'C' },
  { ma: 'C13', ten: 'Ngữ văn - Hóa học - Địa lí', mon: ['Ngữ văn', 'Hóa học', 'Địa lí'], nhom: 'C' },
  { ma: 'C14', ten: 'Ngữ văn - Toán - Kinh tế & Pháp luật', mon: ['Ngữ văn', 'Toán', 'GD Kinh tế & Pháp luật'], nhom: 'C' },
  { ma: 'C15', ten: 'Ngữ văn - Toán - Khoa học xã hội', mon: ['Ngữ văn', 'Toán', 'KHXH'], nhom: 'C' },
  { ma: 'C19', ten: 'Ngữ văn - Lịch sử - Giáo dục kinh tế', mon: ['Ngữ văn', 'Lịch sử', 'GD Kinh tế & Pháp luật'], nhom: 'C' },
  { ma: 'C20', ten: 'Ngữ văn - Địa lí - Giáo dục kinh tế', mon: ['Ngữ văn', 'Địa lí', 'GD Kinh tế & Pháp luật'], nhom: 'C' },

  // ---- Khối D (có ngoại ngữ) ----
  { ma: 'D01', ten: 'Ngữ văn - Toán - Tiếng Anh', mon: ['Ngữ văn', 'Toán', 'Tiếng Anh'], nhom: 'D' },
  { ma: 'D02', ten: 'Ngữ văn - Toán - Tiếng Nga', mon: ['Ngữ văn', 'Toán', 'Tiếng Nga'], nhom: 'D' },
  { ma: 'D03', ten: 'Ngữ văn - Toán - Tiếng Pháp', mon: ['Ngữ văn', 'Toán', 'Tiếng Pháp'], nhom: 'D' },
  { ma: 'D04', ten: 'Ngữ văn - Toán - Tiếng Trung', mon: ['Ngữ văn', 'Toán', 'Tiếng Trung'], nhom: 'D' },
  { ma: 'D05', ten: 'Ngữ văn - Toán - Tiếng Đức', mon: ['Ngữ văn', 'Toán', 'Tiếng Đức'], nhom: 'D' },
  { ma: 'D06', ten: 'Ngữ văn - Toán - Tiếng Nhật', mon: ['Ngữ văn', 'Toán', 'Tiếng Nhật'], nhom: 'D' },
  { ma: 'D07', ten: 'Toán - Hóa học - Tiếng Anh', mon: ['Toán', 'Hóa học', 'Tiếng Anh'], nhom: 'D' },
  { ma: 'D08', ten: 'Toán - Sinh học - Tiếng Anh', mon: ['Toán', 'Sinh học', 'Tiếng Anh'], nhom: 'D' },
  { ma: 'D09', ten: 'Toán - Lịch sử - Tiếng Anh', mon: ['Toán', 'Lịch sử', 'Tiếng Anh'], nhom: 'D' },
  { ma: 'D10', ten: 'Toán - Địa lí - Tiếng Anh', mon: ['Toán', 'Địa lí', 'Tiếng Anh'], nhom: 'D' },
  { ma: 'D11', ten: 'Ngữ văn - Vật lí - Tiếng Anh', mon: ['Ngữ văn', 'Vật lí', 'Tiếng Anh'], nhom: 'D' },
  { ma: 'D12', ten: 'Ngữ văn - Hóa học - Tiếng Anh', mon: ['Ngữ văn', 'Hóa học', 'Tiếng Anh'], nhom: 'D' },
  { ma: 'D14', ten: 'Ngữ văn - Lịch sử - Tiếng Anh', mon: ['Ngữ văn', 'Lịch sử', 'Tiếng Anh'], nhom: 'D' },
  { ma: 'D15', ten: 'Ngữ văn - Địa lí - Tiếng Anh', mon: ['Ngữ văn', 'Địa lí', 'Tiếng Anh'], nhom: 'D' },
  { ma: 'D16', ten: 'Toán - Kinh tế & Pháp luật - Tiếng Anh', mon: ['Toán', 'GD Kinh tế & Pháp luật', 'Tiếng Anh'], nhom: 'D' },
  { ma: 'D17', ten: 'Ngữ văn - Kinh tế & Pháp luật - Tiếng Anh', mon: ['Ngữ văn', 'GD Kinh tế & Pháp luật', 'Tiếng Anh'], nhom: 'D' },
  { ma: 'D78', ten: 'Ngữ văn - Tiếng Anh - GD Kinh tế & Pháp luật', mon: ['Ngữ văn', 'Tiếng Anh', 'GD Kinh tế & Pháp luật'], nhom: 'D' },

  // ---- Tổ hợp có Tin học / Công nghệ (CT 2018) ----
  { ma: 'X01', ten: 'Toán - Vật lí - Tin học', mon: ['Toán', 'Vật lí', 'Tin học'], nhom: 'X' },
  { ma: 'X02', ten: 'Toán - Hóa học - Tin học', mon: ['Toán', 'Hóa học', 'Tin học'], nhom: 'X' },
  { ma: 'X03', ten: 'Toán - Sinh học - Tin học', mon: ['Toán', 'Sinh học', 'Tin học'], nhom: 'X' },
  { ma: 'X04', ten: 'Toán - Tiếng Anh - Tin học', mon: ['Toán', 'Tiếng Anh', 'Tin học'], nhom: 'X' },
  { ma: 'X05', ten: 'Toán - Vật lí - Công nghệ', mon: ['Toán', 'Vật lí', 'Công nghệ'], nhom: 'X' },
  { ma: 'X06', ten: 'Toán - Hóa học - Công nghệ', mon: ['Toán', 'Hóa học', 'Công nghệ'], nhom: 'X' },
  { ma: 'X07', ten: 'Toán - Sinh học - Công nghệ', mon: ['Toán', 'Sinh học', 'Công nghệ'], nhom: 'X' },
  { ma: 'X08', ten: 'Toán - Ngữ văn - Tin học', mon: ['Toán', 'Ngữ văn', 'Tin học'], nhom: 'X' },
  { ma: 'X09', ten: 'Toán - Tin học - Tiếng Anh', mon: ['Toán', 'Tin học', 'Tiếng Anh'], nhom: 'X' },
  { ma: 'X10', ten: 'Toán - Công nghệ - Tiếng Anh', mon: ['Toán', 'Công nghệ', 'Tiếng Anh'], nhom: 'X' },

  // ---- Khối H / M / V / K (năng khiếu — chỉ dùng khi trường có) ----
  { ma: 'H00', ten: 'Ngữ văn - Năng khiếu 1 - Năng khiếu 2', mon: ['Ngữ văn', 'Năng khiếu 1', 'Năng khiếu 2'], nhom: 'H', nangKhieu: true },
  { ma: 'H01', ten: 'Toán - Năng khiếu 1 - Năng khiếu 2', mon: ['Toán', 'Năng khiếu 1', 'Năng khiếu 2'], nhom: 'H', nangKhieu: true },
  { ma: 'M00', ten: 'Ngữ văn - Toán - Năng khiếu', mon: ['Ngữ văn', 'Toán', 'Năng khiếu'], nhom: 'M', nangKhieu: true },
  { ma: 'V00', ten: 'Toán - Vật lí - Vẽ', mon: ['Toán', 'Vật lí', 'Vẽ'], nhom: 'V', nangKhieu: true },
  { ma: 'V01', ten: 'Toán - Ngữ văn - Vẽ', mon: ['Toán', 'Ngữ văn', 'Vẽ'], nhom: 'V', nangKhieu: true }
];

window.MON_HOC = [
  'Toán', 'Ngữ văn', 'Tiếng Anh', 'Vật lí', 'Hóa học', 'Sinh học',
  'Lịch sử', 'Địa lí', 'GD Kinh tế & Pháp luật', 'Tin học', 'Công nghệ'
];
