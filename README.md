# Chọn Ngành 12

Công cụ tĩnh cho giáo viên THPT: tra học phí **2025–2026** và **2026–2027** theo ngành và
trường, lập phiếu ba nhóm nguyện vọng, in A4.

Không backend, không đăng nhập, không thu thập dữ liệu. Toàn bộ là HTML/CSS/JS thuần,
chạy được bằng cách mở `index.html` hoặc đặt lên GitHub Pages.

## Các trang

| Trang | Việc |
|---|---|
| `index.html` | Giới thiệu, ba lối vào |
| `tra-cuu.html` | Bảng học phí hai năm, lọc theo trường / nhóm ngành / trạng thái |
| `tu-van.html` | Gán An toàn · Vừa sức · Mơ ước, in phiếu A4 |
| `huong-nghiep.html` | 12 câu Holland RIASEC, gợi ý ngành theo cosine |
| `so-sanh.html` | Đặt tối đa 4 lựa chọn cạnh nhau |
| `du-lieu.html` | Nguồn, phương pháp, giới hạn, cách báo số sai |

## Mô hình dữ liệu

`assets/data/hocphi.js` — mỗi dòng là một cặp trường–ngành:

```js
{ m:'bkhhcm', t:'ĐH Bách khoa TP.HCM', n:'Khoa học máy tính',
  a:30, b:31.5,          // 2025-2026, 2026-2027 — triệu đồng/năm
  sa:'v', sb:'v',        // 'v' đã đối chiếu · 'u' ước lượng · 'x' chưa có số
  nguon:'hcmut.edu.vn — Bảng 3.2' }
```

Nguyên tắc: **số không đọc được từ trang của trường thì để trống**, không suy đoán.
Trạng thái hiện tại: 9 dòng đối chiếu cả hai năm, 3 dòng mới có 2025–2026 (UIT), 13 dòng còn lại là ước lượng có ghi rõ.

Dữ liệu thô từng trường nằm ở `assets/data/nguon/<mã-trường>.txt` — URL, ngày đọc,
nguyên văn con số, và ghi chú chỗ nào chưa chắc.

## Chạy

```
start index.html
```

## Dựng lại trang

Các trang được ghép từ mảnh trong `parts_h/` và `parts/`:

```
node scripts/build.js      # ghép index.html từ parts_h/index__*.html
node scripts/gen-pages.js  # sinh 5 trang công cụ từ vỏ của index.html
node scripts/validate.js   # kiểm tra toàn vẹn dữ liệu
node scripts/clean.js      # quét ký tự lạ / mojibake
```

## Giới hạn

- Không có điểm chuẩn. Trang chỉ nói về tiền, không dự đoán đỗ trượt.
- "Cả khoá" là ước tính: học phí 2026–2027 × số năm, cộng 5%/năm.
- Chưa đủ 33 trường: 6 trường có nguồn đọc được, phần còn lại đang chờ bảng mức thu.
- Học phí có thể đổi giữa khoá. Số ở đây để lập kế hoạch, không phải cam kết của trường.
