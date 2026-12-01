/* p-tu-van.js - phiếu ba nhóm nguyện vọng, in A4 */
(function () {
  'use strict';
  var C = window.CN;
  var H = C.hp;
  var P = C.app;
  var el = document.getElementById('noi-dung');
  if (!el) return;

  var NHOM = [
    { k: 'an', ten: 'An toàn', cls: 'safe', mo: 'Chắc chắn đỗ, học phí trong khả năng.' },
    { k: 'vua', ten: 'Vừa sức', cls: 'fit', mo: 'Cần cố gắng, nhưng có cơ hội thật.' },
    { k: 'mo', ten: 'Mơ ước', cls: 'dream', mo: 'Cao hơn sức hiện tại — vẫn nên thử.' }
  ];

  function pick(i, g) {
    var r = H.ds()[i];
    if (!r) return '';
    var n = H.nam(r);
    var tong = H.tong(r.b, n);
    return '<div class="pick">'
      + '<div class="pick-head"><div><b>' + C.esc(r.n) + '</b>'
      + '<div class="pick-meta">' + C.esc(r.t) + ' · ' + C.esc(r.tinh) + '</div></div>'
      + H.badge(r.sb) + '</div>'
      + '<div class="pick-money">2026–27: ' + H.tien(r.b) + ' tr'
      + (isFinite(tong) ? ' <span>· cả khoá ≈ ' + H.tien(Math.round(tong)) + ' tr</span>' : '')
      + '</div>'
      + '<div class="pick-actions chips">'
      + NHOM.map(function (x) {
          return '<button class="chip ' + (x.k === g ? 'on' : '') + '" data-mv="' + i + '" data-g="' + x.k + '">'
            + x.ten + '</button>';
        }).join('')
      + '<button class="chip" data-bo="' + i + '">Bỏ</button>'
      + '</div></div>';
  }

  function ve() {
    var ds = H.chon();
    var trong = ds.filter(function (x) { return !x.g; });
    var coNhom = ds.filter(function (x) { return x.g; });

    var than = '';
    if (!ds.length) {
      than = '<div class="empty"><b>Chưa chọn ngành nào</b>'
        + 'Vào <a href="tra-cuu.html">Tra cứu</a> rồi bấm dấu + ở cuối mỗi dòng.</div>';
    } else {
      if (trong.length) {
        than += '<h2 class="mt0">Chưa gán nhóm</h2><p class="hint mb16">Chọn một trong ba nhóm cho mỗi lựa chọn.</p>'
          + trong.map(function (x) { return pick(x.i, ''); }).join('');
      }
      NHOM.forEach(function (g) {
        var items = coNhom.filter(function (x) { return x.g === g.k; });
        than += '<h2 class="mt24">' + g.ten + ' <span class="tiny muted">(' + items.length + ')</span></h2>'
          + '<p class="tiny muted mb8">' + g.mo + '</p>'
          + (items.length ? items.map(function (x) { return pick(x.i, g.k); }).join('')
            : '<p class="hint mb16">Chưa có lựa chọn nào ở nhóm này.</p>');
      });
    }

    el.innerHTML = ''
      + '<section class="page-hero no-print"><div class="wrap">'
      + '<p class="eyebrow"><span class="dot"></span> Phiếu tư vấn</p>'
      + '<h1>Ba nhóm nguyện vọng, in ra được.</h1>'
      + '<p class="lede">Gán từng lựa chọn vào An toàn · Vừa sức · Mơ ước, rồi in tờ A4 '
      + 'để phụ huynh mang về. Học sinh và giáo viên điền tay trên giấy.</p>'
      + '</div></section>'
      + '<div class="wrap page-body"><div class="cols">'
      + '<div id="phieu">'
      + '<div class="print-only mb16">'
      + '<h1 class="mb8">Phiếu tư vấn chọn nguyện vọng</h1>'
      + '<p class="tiny muted mb16">Năm học 2026–2027 · Chọn Ngành 12</p>'
      + '<table class="mb16"><tbody>'
      + '<tr><td style="width:50%"><b>Học sinh</b></td><td><b>Lớp</b></td></tr>'
      + '<tr><td style="height:34px"></td><td></td></tr>'
      + '<tr><td><b>Ngày tư vấn</b></td><td><b>Giáo viên</b></td></tr>'
      + '<tr><td style="height:34px"></td><td></td></tr>'
      + '</tbody></table></div>'
      + than
      + '<p class="hint mt24">Học phí là số tham khảo để lập kế hoạch, không phải cam kết của nhà trường. '
      + '“Cả khoá” giả định tăng 5%/năm.</p>'
      + '</div>'
      + '<aside class="card no-print" style="position:sticky;top:96px">'
      + '<h3>In phiếu</h3>'
      + '<p class="small muted">Tờ in chỉ gồm phiếu, không có menu và bảng tra cứu.</p>'
      + '<button class="btn btn-primary" id="in" style="width:100%">In phiếu A4</button>'
      + '<button class="btn btn-ghost mt8" id="xoa" style="width:100%">Xoá hết</button>'
      + '<p class="hint mt16">Đang có <b>' + ds.length + '</b> lựa chọn · '
      + coNhom.length + ' đã gán nhóm.</p>'
      + '</aside></div></div>';

    document.getElementById('in').addEventListener('click', function () { window.print(); });
    document.getElementById('xoa').addEventListener('click', function () {
      if (window.confirm('Xoá toàn bộ lựa chọn trong phiếu?')) H.datChon([]);
    });
    document.getElementById('phieu').addEventListener('click', function (e) {
      var mv = e.target.closest('[data-mv]');
      if (mv) { H.datNhom(Number(mv.getAttribute('data-mv')), mv.getAttribute('data-g')); return; }
      var bo = e.target.closest('[data-bo]');
      if (bo) H.doi(Number(bo.getAttribute('data-bo')));
    });
  }

  window.addEventListener('cn:hpChon', ve);
  ve();
})();
