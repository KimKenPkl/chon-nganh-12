(function () {
  'use strict';
  var C = (window.CN = window.CN || {});
  var K = ['R', 'I', 'A', 'S', 'E', 'C'];

  // 24 cau, moi kieu 4 cau, xep xen ki de hoc sinh kho doan khuon hinh.
  C.RIASEC_CAU = [
    { k: 'R', t: 'Tôi thích tự lắp ráp, sửa chữa đồ đạc trong nhà khi nó hỏng.' },
    { k: 'I', t: 'Tôi thích tìm hiểu "tại sao" đằng sau một hiện tượng cho đến khi ra nguyên nhân gốc.' },
    { k: 'A', t: 'Tôi thích vẽ, viết hoặc tạo ra một thứ gì đó hoàn toàn mới.' },
    { k: 'S', t: 'Tôi thích giảng giải bài cho bạn cùng lớp đến khi các bạn hiểu.' },
    { k: 'E', t: 'Tôi thích thuyết phục người khác theo ý mình.' },
    { k: 'C', t: 'Tôi thích công việc có số liệu rõ ràng, quy trình cụ thể từng bước.' },
    { k: 'R', t: 'Tôi thích làm thí nghiệm, thực hành tay hơn là chỉ nghe giảng trên lớp.' },
    { k: 'I', t: 'Tôi thích giải những bài toán khó, dù phải suy nghĩ rất lâu.' },
    { k: 'A', t: 'Tôi thích thiết kế, trang trí, làm cho mọi thứ đẹp lên.' },
    { k: 'S', t: 'Tôi thích lắng nghe bạn chia sẻ và giúp bạn vượt qua chuyện buồn.' },
    { k: 'E', t: 'Tôi thích làm nhóm trưởng, dẫn dắt cả nhóm đi đến kết quả.' },
    { k: 'C', t: 'Tôi thích lập kế hoạch, lên checklist và gạch đầu dòng từng việc.' },
    { k: 'R', t: 'Tôi thích làm việc với máy móc, công cụ hơn là ngồi với giấy tờ.' },
    { k: 'I', t: 'Tôi thích đọc thêm tài liệu về chủ đề mình quan tâm, ngoài sách giáo khoa.' },
    { k: 'A', t: 'Tôi thấy vui khi được làm việc theo cách riêng, không theo khuôn mẫu cứng nhắc.' },
    { k: 'S', t: 'Tôi thích tổ chức hoạt động cho lớp, cho nhóm hoặc câu lạc bộ.' },
    { k: 'E', t: 'Tôi thích đề xuất và "bán" ý tưởng của mình trước đám đông.' },
    { k: 'C', t: 'Tôi thích kiểm tra, tổng hợp số liệu chi tiết cho thật chính xác.' },
    { k: 'R', t: 'Tôi thích công việc có thành quả nhìn thấy được: dựng lên, sửa xong, chạy được.' },
    { k: 'I', t: 'Tôi thích phân tích dữ liệu, lập bảng so sánh để tìm quy luật.' },
    { k: 'A', t: 'Tôi thích diễn, viết kịch bản hoặc chỉnh sửa video, ảnh.' },
    { k: 'S', t: 'Tôi thấy có ý nghĩa khi công việc mình làm giúp được người khác.' },
    { k: 'E', t: 'Tôi thích hùng biện, tranh biện hơn là làm việc yên tĩnh một mình.' },
    { k: 'C', t: 'Tôi thích sắp xếp hồ sơ, file, bảng tính cho ngay ngắn, có hệ thống.' }
  ];

  C.CHUAN_RIASEC = {
    R: 'Ky thuat', I: 'Nghien cuu', A: 'Nghe thuat',
    S: 'Xa hoi', E: 'Kinh doanh', C: 'Nghiep vu'
  };
})();
