/* p-san-chi-so.js - sàn chỉ số ngành: chi phí, tăng học phí, độ phủ, cạnh tranh
   Mọi chỉ số đều tính từ chính dữ liệu trong assets/data/ — không có số bịa. */
(function () {
  'use strict';
  var C = window.CN;
  var H = C.hp;
  var el = document.getElementById('noi-dung');
  if (!el) return;

  var N = window.NHOM_NGANH || [];
  var G = window.NGANH || [];
  var T = window.TRUONG || [];
  var D = window.DIEMCHUAN ? window.DIEMCHUAN.dong : {};

  function so(v) { return isFinite(v) ? v : null; }

  var bang = {};
  G.forEach(function (g) {
    var b = bang[g.nhom] || (bang[g.nhom] = { ma: g.nhom, ng: [], sl: 0, hp: [], tang: [], dc: [] });
    b.ng.push(g);
  });
  T.forEach(function (t) {
    t.ng.forEach(function (ma) {
      var g = null;
      for (var i = 0; i < G.length; i++) if (G[i].ma === ma) { g = G[i]; break; }
      if (!g) return;
      var b = bang[g.nhom];
      if (b) b.sl++;
    });
  });
  H.ds().forEach(function (r) {
    var nhom = null;
    G.forEach(function (g) {
      if (r.n === g.ten || r.n.indexOf(g.ten) === 0) nhom = g.nhom;
    });
    if (!nhom) return;
    var b = bang[nhom];
    if (!b) return;
    if (so(r.a)) b.hp.push(r.a);
    if (so(r.b)) b.hp.push(r.b);
    if (so(r.a) && so(r.b) && r.a > 0) b.tang.push((r.b - r.a) / r.a * 100);
  });
  Object.keys(D).forEach(function (k) {
    var ten = k.split('|')[1];
    var g = null;
    G.forEach(function (x) { if (ten === x.ten || ten.indexOf(x.ten) === 0) g = x; });
    if (g && bang[g.nhom] && so(D[k].d)) bang[g.nhom].dc.push(D[k].d);
  });

  function tb(a) {
    if (!a.length) return null;
    return a.reduce(function (x, y) { return x + y; }, 0) / a.length;
  }
  function fmt(v, dv) { return v == null ? '—' : (Math.round(v * 10) / 10) + (dv || ''); }
  function dong(v) {
    if (v == null) return '<span class="delta">—</span>';
    var s = v >= 0 ? '+' : '';
    var cls = v >= 7 ? 'hot' : v >= 3 ? 'up' : 'flat';
    return '<span class="delta ' + cls + '">' + s + v.toFixed(1) + '%</span>';
  }

  var maxPho = 1;
  Object.keys(bang).forEach(function (k) { if (bang[k].sl > maxPho) maxPho = bang[k].sl; });

  var rows = N.filter(function (n) { return bang[n.id] && bang[n.id].ng.length; }).map(function (n) {
    var b = bang[n.id];
    var code = (n.ten.replace(/[^A-Za-zÀ-ỹ ]/g, '').split(' ')[0] || b.ma).slice(0, 3).toUpperCase();
    return {
      ten: n.ten, ma: b.ma, code: code, sl: b.sl,
      hp: tb(b.hp), tang: tb(b.tang), dc: tb(b.dc),
      w: Math.max(6, Math.round(b.sl / maxPho * 100)), soNganh: b.ng.length
    };
  });

  function hang(ds, fn) { return ds.slice().sort(fn); }

  function veBang(ds) {
    return '<div class="tablewrap"><table class="board"><thead><tr>'
      + '<th class="l">Nhóm ngành</th><th>Chi phí TB 2 năm</th><th>Tăng HP</th>'
      + '<th>Điểm chuẩn TB</th><th>Độ phủ</th><th class="l">Quy mô</th></tr></thead><tbody>'
      + ds.map(function (x) {
        return '<tr>'
          + '<td class="nm"><b class="tick-code">' + x.code + '</b> ' + C.esc(x.ten)
          + '<small>' + x.soNganh + ' ngành · ' + x.sl + ' cặp trường–ngành</small></td>'
          + '<td class="num">' + fmt(x.hp, ' tr') + '</td>'
          + '<td class="num">' + dong(x.tang) + '</td>'
          + '<td class="num">' + (x.dc == null ? '<span class="muted">—</span>' : x.dc.toFixed(2)) + '</td>'
          + '<td class="num">' + x.sl + '</td>'
          + '<td class="l"><span class="pho" style="width:' + x.w + '%"></span></td>'
          + '</tr>';
      }).join('')
      + '</tbody></table></div>';
  }

  var dsXep = hang(rows, function (a, b2) { return (b2.sl || 0) - (a.sl || 0); });
  var hpCao = hang(rows.filter(function (x) { return x.hp != null; }), function (a, b2) { return b2.hp - a.hp; }).slice(0, 5);
  var tangCao = hang(rows.filter(function (x) { return x.tang != null; }), function (a, b2) { return b2.tang - a.tang; }).slice(0, 5);
  var canhTranh = hang(rows.filter(function (x) { return x.dc != null; }), function (a, b2) { return b2.dc - a.dc; }).slice(0, 5);

  function top(ds, fn) {
    return '<div class="card mt16"><p class="sec-title">' + fn + '</p>'
      + '<ul class="rank">' + ds.map(function (x) {
        return '<li><b>' + C.esc(x.ten) + '</b><span class="mono small">'
          + (x.hp != null ? '≈' + Math.round(x.hp) + ' tr' : '')
          + (x.tang != null ? ' · ' + (x.tang >= 0 ? '+' : '') + x.tang.toFixed(1) + '%' : '')
          + (x.dc != null ? ' · ' + x.dc.toFixed(2) : '') + '</span></li>';
      }).join('') + '</ul></div>';
  }

  el.innerHTML = ''
    + '<section class="page-hero"><div class="wrap">'
    + '<p class="eyebrow"><span class="dot"></span> Sàn chỉ số · tính từ dữ liệu thật</p>'
    + '<h1>Thị trường ngành học đang "giao dịch" thế nào?</h1>'
    + '<p class="lede">Mỗi nhóm ngành là một mã: chi phí trung bình, tốc độ tăng học phí, '
    + 'điểm chuẩn trung bình và độ phủ — số trường đang đào tạo. Số nào thiếu thì ghi —, không đoán.</p>'
    + '</div></section>'
    + '<div class="wrap page-body">'
    + '<div class="kpis">'
    + '<div class="kpi"><b>' + rows.length + '</b><span>nhóm ngành</span></div>'
    + '<div class="kpi"><b>' + G.length + '</b><span>ngành</span></div>'
    + '<div class="kpi"><b>' + T.length + '</b><span>trường</span></div>'
    + '<div class="kpi"><b>' + H.ds().length + '</b><span>dòng có số học phí</span></div>'
    + '</div>'
    + '<div class="cols">'
    + '<div>' + veBang(dsXep) + '</div>'
    + '<aside>'
    + top(hpCao, 'Chi phí đắt nhất')
    + top(tangCao, 'Tăng học phí nhanh nhất')
    + top(canhTranh, 'Cạnh tranh nhất (điểm TB cao)')
    + '<div class="card mt16"><p class="sec-title">Đọc chỉ số thế nào</p>'
    + '<p class="small" style="margin:0">"Độ phủ" là số cặp trường–ngành đang có số liệu: '
    + 'càng cao càng dễ tìm trường. "Chi phí TB" là trung bình các dòng học phí của nhóm. '
    + '"Điểm chuẩn TB" chỉ tính trên các dòng có số thật, nên nhóm ít số sẽ thể hiện yếu hơn thực tế.</p></div>'
    + '</aside>'
    + '</div></div>';
})();
