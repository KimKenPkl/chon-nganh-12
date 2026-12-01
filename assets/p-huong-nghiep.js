/* p-huong-nghiep.js - trac nghiem Holland 12 cau */
(function () {
  'use strict';
  var C = window.CN;
  var el = document.getElementById('noi-dung');
  if (!el) return;

  var CAU = [
    { k: 'R', t: 'Tôi thích sửa chữa đồ đạc trong nhà khi nó hỏng.' },
    { k: 'I', t: 'Tôi thích đọc lâu một tài liệu để hiểu rõ bản chất vấn đề.' },
    { k: 'A', t: 'Tôi thích vẽ, viết hoặc sáng tạo một thứ gì đó mới.' },
    { k: 'S', t: 'Tôi thích giảng giải bài cho bạn cùng lớp.' },
    { k: 'E', t: 'Tôi thích thuyết phục người khác theo ý mình.' },
    { k: 'C', t: 'Tôi thích làm việc có số liệu rõ ràng và quy trình cụ thể.' },
    { k: 'R', t: 'Tôi thích làm việc với máy móc, thiết bị hơn là với giấy tờ.' },
    { k: 'I', t: 'Tôi thích tìm ra nguyên nhân gốc rễ của một vấn đề.' },
    { k: 'A', t: 'Tôi thích thiết kế, làm đẹp cho một thứ gì đó.' },
    { k: 'S', t: 'Tôi thích lắng nghe và giúp người khác.' },
    { k: 'E', t: 'Tôi thích làm nhóm trưởng, chịu trách nhiệm trước cả nhóm.' },
    { k: 'C', t: 'Tôi thích tổng hợp, kiểm soát số liệu chi tiết.' }
  ];

  var MUC = ['Không đúng', 'Ít đúng', 'Phân vân', 'Khá đúng', 'Rất đúng'];
  var K = ['R', 'I', 'A', 'S', 'E', 'C'];
  var TEN = {
    R: 'Kỹ thuật', I: 'Nghiên cứu', A: 'Nghệ thuật',
    S: 'Xã hội', E: 'Kinh doanh', C: 'Nghiệp vụ'
  };
  var MO = {
    R: 'Thích làm việc cụ thể, tay chân, máy móc. Tin vào kết quả nhìn thấy được.',
    I: 'Thích tìm hiểu vì sao, thích dữ liệu và bằng chứng hơn cảm tính.',
    A: 'Thích sáng tạo, tự do trong cách làm, không thích quy trình cứng nhắc.',
    S: 'Thích giúp đỡ, giảng giải, lắng nghe. Thấy có nghĩa khi việc mình làm có ích.',
    E: 'Thích thuyết phục, dẫn dắt, chịu trách nhiệm kết quả.',
    C: 'Thích sự rõ ràng, số liệu chính xác, quy trình ổn định.'
  };

  var tra = new Array(CAU.length).fill(null);

  function veCau() {
    return CAU.map(function (c, i) {
      return '<div class="q-card" data-cau="' + i + '">'
        + '<div class="q-top"><span class="q-num">Câu ' + (i + 1) + ' / 12</span>'
        + '<span class="badge i">' + TEN[c.k] + '</span></div>'
        + '<p class="q-text">' + c.t + '</p>'
        + '<div class="scale">' + MUC.map(function (m, v) {
            return '<button class="chip" data-cau="' + i + '" data-v="' + v + '">' + m + '</button>';
          }).join('') + '</div></div>';
    }).join('');
  }

  function veKQ() {
    var diem = C.chamRiasec(tra.map(function (v) { return v == null ? 0 : v; }));
    var ma = C.maHolland(diem);
    var xh = C.xepHangNganh(diem).slice(0, 8);

    var bars = K.map(function (k) {
      var v = diem[k];
      var cls = ma.indexOf(k) === 0 ? 'hot' : ma.indexOf(k) >= 0 ? 'warm' : '';
      return '<div class="bar-row"><span><b>' + k + '</b> · ' + TEN[k] + '</span>'
        + '<span class="mono small">' + v + '</span></div>'
        + '<div class="bar-track"><i class="' + cls + '" style="width:' + v + '%"></i></div>';
    }).join('');

    var ds = xh.map(function (x) {
      return '<tr><td class="nm">' + C.esc(x.nganh.ten)
        + '<small>' + C.esc(C.app.tenNhom(x.nganh.nhom)) + '</small></td>'
        + '<td class="num">' + Math.round(x.phuHop * 100) + '%</td>'
        + '<td><a class="small" href="tra-cuu.html?q=' + encodeURIComponent(x.nganh.ten) + '">tra cứu</a></td></tr>';
    }).join('');

    return '<div class="card"><p class="sec-title">Mã Holland</p>'
      + '<p class="code-big">' + ma + '</p>'
      + '<p class="small muted mb16">' + ma.split('').map(function (k) { return TEN[k]; }).join(' · ') + '</p>'
      + '<p class="small" style="margin:0">' + MO[ma[0]] + '</p></div>'
      + '<div class="card mt16"><p class="sec-title">Sáu khuynh hướng</p>' + bars + '</div>'
      + '<div class="card mt16"><p class="sec-title">Ngành phù hợp nhất</p>'
      + '<div class="tablewrap"><table><thead><tr><th class="l">Ngành</th>'
      + '<th>Độ phù hợp</th><th></th></tr></thead><tbody>' + ds + '</tbody></table></div>'
      + '<p class="hint mt16">Độ phù hợp là cosine giữa câu trả lời của em và hồ sơ RIASEC của ngành. '
      + 'Đây là gợi ý để mở đầu câu chuyện, không phải kết luận.</p></div>';
  }

  function ve() {
    var xong = tra.filter(function (v) { return v != null; }).length;
    var pct = Math.round((xong / 12) * 100);

    el.innerHTML = ''
      + '<section class="page-hero"><div class="wrap">'
      + '<p class="eyebrow"><span class="dot"></span> Hướng nghiệp · Holland RIASEC</p>'
      + '<h1>12 câu, để biết mình nghiêng về đâu.</h1>'
      + '<p class="lede">Chọn mức đúng với em ở từng câu. Không có đáp án sai — '
      + 'chỉ có câu trả lời thành thật và câu trả lời cho có.</p>'
      + '</div></section>'
      + '<div class="wrap page-body"><div class="cols">'
      + '<div>'
      + '<div class="row between mb8"><span class="tiny mono muted" id="dem-cau">'
      + xong + ' / 12 câu đã trả lời</span>'
      + '<button class="btn btn-ghost btn-sm" id="lamlai">Làm lại</button></div>'
      + '<div class="progress"><i id="thanh" style="width:' + pct + '%"></i></div>'
      + veCau() + '</div>'
      + '<aside id="kq"><div class="card"><p class="hint" style="margin:0">Trả lời đủ 12 câu để xem kết quả.</p></div></aside>'
      + '</div></div>';

    document.getElementById('lamlai').addEventListener('click', function () {
      tra = new Array(CAU.length).fill(null);
      ve();
    });

    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cau][data-v]');
      if (!b) return;
      var i = Number(b.getAttribute('data-cau'));
      var v = Number(b.getAttribute('data-v'));
      tra[i] = v;
      var card = el.querySelector('.q-card[data-cau="' + i + '"]');
      if (card) {
        var chips = card.querySelectorAll('.chip');
        for (var j = 0; j < chips.length; j++) {
          chips[j].classList.toggle('on', Number(chips[j].getAttribute('data-v')) === v);
        }
      }
      var xong2 = tra.filter(function (x) { return x != null; }).length;
      var dem = document.getElementById('dem-cau');
      if (dem) dem.textContent = xong2 + ' / 12 câu đã trả lời';
      var thanh = document.getElementById('thanh');
      if (thanh) thanh.style.width = Math.round((xong2 / 12) * 100) + '%';
      if (xong2 === 12) document.getElementById('kq').innerHTML = veKQ();
    });
  }

  ve();
})();
