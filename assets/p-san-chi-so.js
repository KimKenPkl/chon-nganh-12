/* p-san-chi-so.js - bảng chỉ số trường, ngành, nghề từ dữ liệu địa phương.
   Điểm chuẩn lấy nguyên trạng từ DIEMCHUAN; dữ liệu thiếu không tự suy đoán. */
(function () {
  'use strict';
  var C = window.CN;
  var el = document.getElementById('noi-dung');
  if (!el) return;

  var G = window.NGANH || [];
  var T = window.TRUONG || [];
  var D = window.DIEMCHUAN ? window.DIEMCHUAN.dong : {};
  var HIST = window.DIEMCHUAN_LICHSU || { nhom: [], dong: [] };
  var N = window.NHOM_NGANH || [];
  var cohorts = (HIST.nhom || []).slice();
  if (!cohorts.some(function (x) { return x.key === '2025|thpt|30'; })) {
    cohorts.push({ key: '2025|thpt|30', nam: 2025, method: 'thpt', pt: 'Xét điểm thi tốt nghiệp THPT', thang: 30 });
  }
  if (!cohorts.some(function (x) { return x.key === '2025|phuong_thuc_100_hmu|30'; })) {
    cohorts.push({ key: '2025|phuong_thuc_100_hmu|30', nam: 2025, method: 'phuong_thuc_100_hmu', pt: 'Phương thức 100 — Đại học Y Hà Nội', thang: 30 });
  }
  var params = new URLSearchParams(window.location.search);
  var cohortKey = params.get('cohort') || '2025|thpt|30';
  if (!cohorts.some(function (x) { return x.key === cohortKey; })) cohortKey = '2025|thpt|30';
  var cohort = cohorts.filter(function (x) { return x.key === cohortKey; })[0];
  var Dnam = String(cohort.nam);
  var Dpt = cohort.pt;
  var Dthang = cohort.thang;
  var historySchoolIds = ['bkhhn', 'neu', 'uit'];
  var safeScores = (HIST.dong || []).filter(function (x) { return x.cohort === cohortKey; }).map(function (x) {
    return { school: x.truong, major: x.nganh, score: x.diem, code: x.maNganh, groups: x.toHop, year: x.nam, method: x.pt,
      scale: x.thang, source: { ng: 'Thông báo tuyển sinh chính thức — ' + x.maTruong, url: x.url, ghi: x.ghi,
        pt: x.pt, thang: x.thang, nam: x.nam, credit: 'diem-chuan-vn · CC BY 4.0' } };
  });
  if (cohortKey === '2025|thpt|30' || cohortKey === '2025|phuong_thuc_100_hmu|30') {
    Object.keys(D).forEach(function (k) {
      var p = k.split('|');
      var isHmu = p[0] === 'hmu';
      if ((cohortKey === '2025|thpt|30' && (historySchoolIds.indexOf(p[0]) >= 0 || isHmu))
          || (cohortKey === '2025|phuong_thuc_100_hmu|30' && !isHmu) || !isFinite(D[k].d)) return;
      safeScores.push({ school: p[0], major: p.slice(1).join('|'), score: D[k].d, year: 2025, method: Dpt, scale: 30,
        source: { ng: D[k].ng, url: D[k].url, ghi: D[k].ghi, pt: Dpt, thang: 30, nam: 2025 } });
    });
  }
  safeScores = safeScores.filter(function (x) { return isFinite(x.score); });

  function key(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
  }
  function scoreRange(items) {
    if (!items.length) return null;
    var values = items.map(function (x) { return x.score; }).filter(isFinite);
    return values.length ? { min: Math.min.apply(null, values), max: Math.max.apply(null, values), count: values.length } : null;
  }
  function rangeText(x) {
    if (!x || x.min == null) return '<span class="market-na">—</span>';
    var min = x.min.toLocaleString('vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    var max = x.max.toLocaleString('vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return '<strong class="market-score">' + (x.min === x.max ? min : min + ' – ' + max) + '</strong>';
  }
  function codeFor(t) {
    var url = window.TS247 && window.TS247[t.m];
    var match = url && url.match(/-([A-Z0-9]+)\.html(?:$|\?)/i);
    return match ? match[1].toUpperCase() : (String(t.t2 || t.m || t.t).replace(/[^a-zA-Z0-9]/g, '').slice(0, 3).toUpperCase());
  }
  function getSchool(m) {
    for (var i = 0; i < T.length; i++) if (T[i].m === m) return T[i];
    return null;
  }
  function getMajor(name) {
    var k = key(name);
    for (var i = 0; i < G.length; i++) if (key(G[i].ten) === k) return G[i];
    return null;
  }
  function majorForScore(item) {
    return getMajor(item.major);
  }
  function unique(a) { return a.filter(function (x, i) { return x && a.indexOf(x) === i; }); }
  function cleanType(t) { return t.loai === 't' ? 'Tư thục' : 'Công lập'; }
  function groupName(id) {
    for (var i = 0; i < N.length; i++) if (N[i].id === id) return N[i].ten;
    return id ? 'Nhóm khác' : 'Chưa phân nhóm';
  }

  var schoolRows = T.map(function (t) {
    var scores = safeScores.filter(function (x) { return x.school === t.m; });
    var majors = unique(t.ng || []);
    var matched = scores.map(function (x) { return { name: x.major, score: x.score, source: x.source, code: x.code, groups: x.groups, year: x.year, method: x.method, scale: x.scale }; });
    var range = scoreRange(scores);
    return {
      id: t.m, code: codeFor(t), name: t.t, city: t.tinh || 'Chưa rõ', type: cleanType(t),
      min: range ? range.min : null, max: range ? range.max : null, scoreCount: range ? range.count : 0,
      count: majors.length, scores: matched, majors: majors.map(function (id) {
        for (var i = 0; i < G.length; i++) if (G[i].ma === id) return G[i].ten;
        return id;
      }), raw: t
    };
  });

  var majorRows = G.map(function (g) {
    var relatedSchools = T.filter(function (t) { return (t.ng || []).indexOf(g.ma) >= 0; });
    var records = safeScores.filter(function (x) { var mapped = majorForScore(x); return mapped && mapped.ma === g.ma; });
    return {
      id: g.ma, code: String(g.ma).slice(0, 3).toUpperCase(), name: g.ten,
      group: groupName(g.nhom), groupId: g.nhom, schools: unique(relatedSchools.map(function (t) { return t.m; })),
      scores: records.map(function (x) { return { school: getSchool(x.school), score: x.score, source: x.source, code: x.code, groups: x.groups, year: x.year, method: x.method, scale: x.scale }; }),
      min: records.length ? Math.min.apply(null, records.map(function (x) { return x.score; })) : null,
      max: records.length ? Math.max.apply(null, records.map(function (x) { return x.score; })) : null,
      scoreCount: records.length,
      count: unique(relatedSchools.map(function (t) { return t.m; })).length, raw: g
    };
  });
  safeScores.forEach(function (x) {
    if (majorForScore(x)) return;
    var school = getSchool(x.school);
    var id = 'score-' + key(x.major).replace(/ /g, '-');
    var row = majorRows.filter(function (item) { return item.id === id; })[0];
    if (!row) {
      row = { id: id, code: 'DC', name: x.major, group: 'Chương trình khác', groupId: 'other', schools: [],
        scores: [], min: null, max: null, scoreCount: 0, count: 0, raw: null };
      majorRows.push(row);
    }
    row.scores.push({ school: school, score: x.score, source: x.source, code: x.code, groups: x.groups, year: x.year, method: x.method, scale: x.scale });
    if (school && row.schools.indexOf(school.m) < 0) row.schools.push(school.m);
    row.min = row.min == null ? x.score : Math.min(row.min, x.score);
    row.max = row.max == null ? x.score : Math.max(row.max, x.score);
    row.scoreCount = row.scores.length;
    row.count = row.schools.length;
  });

  var jobMap = {};
  G.forEach(function (g) {
    (g.nghe || []).forEach(function (job) {
      var id = key(job);
      if (!jobMap[id]) jobMap[id] = { id: id, name: job, majors: [], groups: [], scores: [], schools: [] };
      var row = jobMap[id];
      row.majors.push(g.ten);
      row.groups.push(groupName(g.nhom));
      row.schools = row.schools.concat(T.filter(function (t) { return (t.ng || []).indexOf(g.ma) >= 0; }).map(function (t) { return t.m; }));
      safeScores.filter(function (x) { var mapped = majorForScore(x); return mapped && mapped.ma === g.ma; }).forEach(function (x) {
        row.scores.push({ school: getSchool(x.school), score: x.score, source: x.source, code: x.code, groups: x.groups, year: x.year, method: x.method, scale: x.scale });
      });
    });
  });
  var jobRows = Object.keys(jobMap).map(function (id) {
    var x = jobMap[id];
    x.majors = unique(x.majors); x.groups = unique(x.groups); x.schools = unique(x.schools);
    var range = scoreRange(x.scores);
    x.min = range ? range.min : null; x.max = range ? range.max : null; x.scoreCount = range ? range.count : 0;
    x.count = x.majors.length;
    return x;
  });

  var state = { mode: 'school', query: '', status: 'all', city: '', kind: '', group: '', sort: 'min', direction: -1, limit: 50 };
  var scoreContext = ' · năm ' + Dnam + ' · thang ' + Dthang;
  var kpiMarkup = '<div class="market-stats" aria-label="Tổng quan dữ liệu">'
    + '<span><b>' + T.length + '</b> trường</span><span><b>' + G.length + '</b> ngành</span>'
    + '<span><b>' + jobRows.length + '</b> nghề</span><span><b>' + safeScores.length + '</b> mốc điểm chuẩn có nguồn' + C.esc(scoreContext) + '</span></div>';

  var tickerItems = safeScores.slice().sort(function (a, b) { return b.score - a.score; }).slice(0, 8).map(function (x) {
    var t = getSchool(x.school);
    return '<span><b>' + C.esc(t ? codeFor(t) : x.school.toUpperCase()) + '</b> ' + C.esc(x.major) + ' <strong>' + x.score.toLocaleString('vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong></span>';
  });
  var ticker = tickerItems.length ? tickerItems.join('') : '<span>Chưa có điểm chuẩn</span>';

  el.innerHTML = '<section class="market" aria-labelledby="market-title">'
    + '<div class="market-head"><div class="market-inner">'
    + '<h1 id="market-title">Sàn chỉ số tuyển sinh</h1>'
    + '<p>Tra cứu điểm chuẩn đã có nguồn theo trường, ngành và các ngành học dẫn đến nghề nghiệp.</p>'
    + '<div class="market-period"><label for="market-cohort">Năm · phương thức · thang điểm</label><select id="market-cohort" data-cohort>'
    + cohorts.slice().sort(function (a, b) {
      if (a.nam !== b.nam) return b.nam - a.nam;
      if (a.method !== b.method) return a.method === 'thpt' ? -1 : b.method === 'thpt' ? 1 : a.pt.localeCompare(b.pt, 'vi');
      return a.thang - b.thang || a.pt.localeCompare(b.pt, 'vi');
    }).map(function (x) {
      var count = (HIST.dong || []).filter(function (r) { return r.cohort === x.key; }).length;
      if (x.key === '2025|phuong_thuc_100_hmu|30') count += Object.keys(D).filter(function (k) { return k.indexOf('hmu|') === 0 && isFinite(D[k].d); }).length;
      return '<option value="' + C.esc(x.key) + '"' + (x.key === cohortKey ? ' selected' : '') + '>' + C.esc(x.nam + ' · ' + x.pt + ' · thang ' + x.thang + ' (' + count + ' mốc)') + '</option>';
    }).join('')
    + '</select></div>'
    + '<p class="market-updated">Đang xem: năm ' + C.esc(Dnam) + ' · ' + C.esc(Dpt) + ' · thang ' + C.esc(Dthang) + ' · ' + safeScores.length + ' mốc có nguồn</p>'
    + kpiMarkup + '</div></div>'
    + '<nav class="market-tabs" aria-label="Chọn bảng dữ liệu">'
    + '<button type="button" data-mode="school" aria-pressed="true">Trường</button>'
    + '<button type="button" data-mode="major" aria-pressed="false">Ngành</button>'
    + '<button type="button" data-mode="job" aria-pressed="false">Nghề</button></nav>'
    + '<div class="market-ticker" role="region" aria-label="Điểm chuẩn tiêu biểu"><div class="market-ticker-track">' + ticker + ticker + '</div></div>'
    + '<div class="market-controls"><div class="market-inner">'
    + '<div class="market-toolbar"><label class="market-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.4"></circle><path d="m16 16 4.2 4.2"></path></svg>'
    + '<input type="search" data-search placeholder="Tìm trường, mã, ngành, nghề…" aria-label="Tìm trong bảng"></label>'
    + '<div class="market-pills" role="group" aria-label="Lọc tình trạng điểm">'
    + '<button type="button" class="on" data-status="all" aria-pressed="true">Tất cả</button>'
    + '<button type="button" data-status="has" aria-pressed="false">Có điểm</button>'
    + '<button type="button" data-status="none" aria-pressed="false">Chưa có điểm</button></div></div>'
    + '<details class="market-filters"><summary><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 17h16M9 4v6m6 4v6"></path><circle cx="9" cy="7" r="2"></circle><circle cx="15" cy="17" r="2"></circle></svg>Bộ lọc thêm</summary>'
    + '<div class="market-filter-fields" data-filters></div></details></div></div>'
    + '<div class="market-inner market-table-area"><div class="market-result" data-result aria-live="polite"></div>'
    + '<div class="market-table-scroll"><table class="market-table"><thead data-head></thead><tbody data-body></tbody></table></div>'
    + '<p class="market-footnote" data-footnote></p></div>'
    + '<div class="market-inner market-method"><strong>Về dữ liệu:</strong> Mỗi lựa chọn chỉ hiển thị cùng năm, phương thức và thang điểm; không quy đổi hoặc so sánh chéo. Riêng NEU từ 2025 là điểm quy đổi tương đương áp dụng cho các phương thức, không phải điểm THPT gốc. Dữ liệu lịch sử của BKA, NEU và UIT được tổng hợp từ <a href="https://github.com/HongTin2104/diem-chuan-vn" target="_blank" rel="noopener noreferrer">diem-chuan-vn</a> (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>); từng mốc dẫn tới thông báo trường, trường là nơi công bố gốc. La Bàn 12 ghi nhận và trình bày lại dữ liệu, không bảo đảm không có lỗi chép. Đây chưa phải dữ liệu bao phủ toàn quốc. Khoảng điểm là mức thấp nhất–cao nhất, không phải điểm trung bình hay dự báo đỗ. Dấu “—” là chưa có dữ liệu trong bộ hiện tại. Danh mục ngành/nghề liên quan do La Bàn 12 xây dựng.</div>'
    + '</section>';

  var modes = {
    school: { rows: schoolRows, labels: ['Mã / tên trường', 'Khoảng điểm' + scoreContext, 'Số mốc', 'Số ngành'], sorts: ['name', 'min', 'scoreCount', 'count'] },
    major: { rows: majorRows, labels: ['Mã / tên ngành', 'Khoảng điểm' + scoreContext, 'Số mốc', 'Số trường'], sorts: ['name', 'min', 'scoreCount', 'count'] },
    job: { rows: jobRows, labels: ['Nghề nghiệp', 'Số ngành liên quan'], sorts: ['name', 'count'] }
  };
  function escape(s) { return C.esc(String(s == null ? '' : s)); }
  function filterOptions(values, selected, allLabel) {
    return '<option value="">' + allLabel + '</option>' + unique(values.filter(Boolean).sort(function (a, b) { return a.localeCompare(b, 'vi'); })).map(function (v) {
      return '<option value="' + escape(v) + '"' + (selected === v ? ' selected' : '') + '>' + escape(v) + '</option>';
    }).join('');
  }
  function buildFilters() {
    var html = '';
    if (state.mode === 'school') {
      html += '<label>Tỉnh/thành<select data-filter="city"><option value="">Tất cả địa phương</option>'
        + filterOptions(T.map(function (t) { return t.tinh || 'Chưa rõ'; }), state.city, 'Tất cả địa phương').replace('<option value="">Tất cả địa phương</option>', '')
        + '</select></label>';
      html += '<label>Loại trường<select data-filter="kind"><option value="">Tất cả loại trường</option><option value="Công lập"' + (state.kind === 'Công lập' ? ' selected' : '') + '>Công lập</option><option value="Tư thục"' + (state.kind === 'Tư thục' ? ' selected' : '') + '>Tư thục</option></select></label>';
    } else {
      var groups = N.map(function (g) { return { id: g.id, name: g.ten }; });
      if (state.mode === 'major') groups.push({ id: 'other', name: 'Chương trình khác' });
      var groupOpts = '<option value="">Tất cả nhóm ngành</option>' + groups.map(function (g) {
        return '<option value="' + escape(g.id) + '"' + (state.group === g.id ? ' selected' : '') + '>' + escape(g.name) + '</option>';
      }).join('');
      html += '<label>Nhóm ngành<select data-filter="group">' + groupOpts + '</select></label>';
    }
    document.querySelector('[data-filters]').innerHTML = html;
  }
  function matchesStatus(x) {
    var has = x.scoreCount > 0;
    if (state.status === 'has') return has;
    if (state.status === 'none') return !has;
    return true;
  }
  function filtered() {
    var list = modes[state.mode].rows.filter(function (x) {
      var searchText = [x.name, x.code, x.id, x.city, x.type, x.group, x.groupId, (x.majors || []).join(' '), (x.majors || []).join(' '), (x.raw && x.raw.t) || ''].join(' ').toLowerCase();
      if (state.query && searchText.indexOf(state.query.toLowerCase()) < 0) return false;
      if (!matchesStatus(x)) return false;
      if (state.mode === 'school' && state.city && x.city !== state.city) return false;
      if (state.mode === 'school' && state.kind && x.type !== state.kind) return false;
      if (state.mode === 'major' && state.group && x.groupId !== state.group) return false;
      if (state.mode === 'job' && state.group && x.groups.indexOf(groupName(state.group)) < 0) return false;
      return true;
    });
    var direction = state.direction;
    list.sort(function (a, b) {
      var av = a[state.sort], bv = b[state.sort];
      if (av == null && bv == null) return a.name.localeCompare(b.name, 'vi');
      if (av == null) return 1;
      if (bv == null) return -1;
      if (typeof av === 'string') return av.localeCompare(bv, 'vi') * direction;
      return (av - bv) * direction;
    });
    return list;
  }
  function detailScoreLine(item) {
    var s = item.source || {};
    return '<li><span><b>' + escape(item.name || (item.school && item.school.t) || 'Ngành') + '</b>'
      + (item.school ? '<small>' + escape(item.school.t) + '</small>' : '')
      + '<small>Năm ' + escape(item.year || s.nam || Dnam) + ' · ' + escape(item.method || s.pt || Dpt) + ' · thang ' + escape(item.scale || s.thang || Dthang) + '</small>'
      + '<small>Nguồn trường: ' + (s.url ? '<a class="market-source-link" href="' + escape(s.url) + '" target="_blank" rel="noopener noreferrer">' + escape(s.ng || s.nguon || 'Mở thông báo gốc') + ' ↗</a>' : escape(s.ng || s.nguon || 'Chưa ghi nguồn')) + '</small>'
      + (s.credit ? '<small>Dữ liệu: ' + escape(s.credit) + '</small>' : '')
      + (item.code ? '<small>Mã ngành/chương trình: ' + escape(item.code) + '</small>' : '')
      + (item.groups ? '<small>Tổ hợp/nhóm xét gốc: ' + escape(item.groups) + '</small>' : '')
      + (s.ghi ? '<small>' + escape(s.ghi) + '</small>' : '') + '</span>'
      + '<strong>' + (isFinite(item.score) ? item.score.toLocaleString('vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—') + '</strong></li>';
  }
  function detailBlock(items, emptyText) {
    if (!items.length) return '<p class="market-detail-empty">' + escape(emptyText) + '</p>';
    return '<details class="market-row-detail"><summary>Xem chi tiết <span>' + items.length + '</span></summary><ul>' + items.map(detailScoreLine).join('') + '</ul></details>';
  }
  function schoolCell(x) {
    var scoreDetails = x.scores.map(function (p) { return { name: p.name, score: p.score, source: p.source, code: p.code, groups: p.groups, year: p.year, method: p.method, scale: p.scale }; });
    var majorList = '<p class="market-major-list">' + (x.majors.length ? x.majors.map(escape).join(' · ') : 'Chưa có ngành trong danh mục') + '</p>';
    var link = window.TS247 && window.TS247[x.id] ? '<a class="market-outlink" href="' + escape(window.TS247[x.id]) + '" target="_blank" rel="noopener noreferrer">Xem trang tổng hợp Tuyensinh247 ↗</a>' : '';
    return '<td class="market-name"><span class="market-code">' + escape(x.code) + '</span><b>' + escape(x.name) + '</b>'
      + '<small>' + escape(x.city) + ' · ' + escape(x.type) + '</small>'
      + '<details class="market-row-detail"><summary>Ngành &amp; nguồn điểm <span>' + (x.scores.length || x.count) + '</span></summary>'
      + (x.scores.length ? '<ul>' + scoreDetails.map(detailScoreLine).join('') + '</ul>' : '<div>' + majorList + link + '<p class="market-detail-empty">Chưa có điểm chuẩn trong dữ liệu. Danh sách trên là ngành được gắn với trường trong danh mục hiện tại.</p></div>')
      + (x.scores.length ? '<div class="market-detail-links">' + link + '</div>' : '') + '</details></td>';
  }
  function majorCell(x) {
    var details = x.scores.map(function (p) { return { name: p.school ? p.school.t : 'Trường chưa khớp danh mục', score: p.score, source: p.source, code: p.code, groups: p.groups, year: p.year, method: p.method, scale: p.scale }; });
    return '<td class="market-name"><span class="market-code">' + escape(x.code) + '</span><b>' + escape(x.name) + '</b><small>' + escape(x.group) + ' · ' + x.count + ' trường trong danh mục</small>'
      + detailBlock(details, 'Chưa có điểm chuẩn ngành này trong dữ liệu.') + '</td>';
  }
  function jobCell(x) {
    var title = x.groups.length === 1 ? x.groups[0] : x.groups.length ? 'Nhiều nhóm ngành' : 'Nghề nghiệp';
    return '<td class="market-name"><b>' + escape(x.name) + '</b><small>' + escape(title) + ' · ' + x.count + ' ngành liên quan</small>'
      + '<details class="market-row-detail"><summary>Ngành đào tạo liên quan <span>' + x.majors.length + '</span></summary><ul>'
      + x.majors.map(function (name) { var major = getMajor(name); var row = major && majorRows.filter(function (z) { return z.id === major.ma; })[0]; var count = row ? row.scoreCount : 0;
        return '<li><span><b>' + escape(name) + '</b><small>' + (count ? count + ' mốc điểm chuẩn có nguồn' : 'Chưa có điểm chuẩn trong dữ liệu') + '</small></span></li>'; }).join('')
      + '</ul><p class="market-detail-empty">Điểm chuẩn thuộc ngành học, không thuộc nghề nghiệp; đây cũng không phải mức lương hay triển vọng việc làm.</p></details></td>';
  }
  function rowMarkup(x) {
    if (state.mode === 'job') return '<tr>' + jobCell(x) + '<td class="market-num">' + x.count + '<small>ngành liên quan</small></td></tr>';
    var first = state.mode === 'school' ? schoolCell(x) : majorCell(x);
    return '<tr>' + first + '<td class="market-num">' + rangeText(x) + '</td>'
      + '<td class="market-num">' + (x.scoreCount || 0) + '<small>mốc điểm</small></td>'
      + '<td class="market-num">' + x.count + '<small>' + (state.mode === 'school' ? 'ngành trong danh mục' : 'trường trong danh mục') + '</small></td></tr>';
  }
  function renderTable() {
    var config = modes[state.mode];
    var results = filtered();
    var visible = results.slice(0, state.limit);
    var head = '<tr>' + config.labels.map(function (label, i) {
      var sort = config.sorts[i];
      var active = sort && sort === state.sort;
      return '<th' + (i === 0 ? ' class="market-left"' : '') + '>' + (sort
        ? '<button type="button" class="market-sort' + (active ? ' on' : '') + '" data-sort="' + sort + '" aria-label="Sắp xếp theo ' + escape(label) + '" aria-sort="' + (active ? (state.direction === 1 ? 'ascending' : 'descending') : 'none') + '">' + escape(label) + '<span aria-hidden="true">' + (active ? (state.direction === 1 ? '↑' : '↓') : '↕') + '</span></button>'
        : '<span title="Chưa có điểm của năm liền trước để tính">' + escape(label) + ' <span aria-hidden="true">↕</span></span>') + '</th>';
    }).join('') + '</tr>';
    document.querySelector('[data-head]').innerHTML = head;
    document.querySelector('[data-body]').innerHTML = visible.length ? visible.map(rowMarkup).join('')
      : '<tr><td class="market-empty" colspan="' + config.labels.length + '"><b>Không tìm thấy kết quả</b><span>Thử đổi từ khóa hoặc xoá bớt bộ lọc.</span></td></tr>';
    document.querySelector('[data-result]').innerHTML = '<span>Hiển thị <b>' + visible.length.toLocaleString('vi-VN') + '</b> / ' + results.length.toLocaleString('vi-VN') + ' kết quả</span><span>Mốc điểm: ' + escape(Dnam) + ' · thang ' + escape(Dthang) + '</span>';
    var more = document.querySelector('[data-load-more]');
    if (more) more.remove();
    if (visible.length < results.length) {
      var button = document.createElement('button');
      button.type = 'button'; button.className = 'market-load-more'; button.setAttribute('data-load-more', '');
      button.textContent = 'Tải thêm ' + Math.min(50, results.length - visible.length) + ' kết quả';
      document.querySelector('.market-table-area').insertBefore(button, document.querySelector('[data-footnote]'));
    }
    document.querySelector('[data-footnote]').textContent = state.mode === 'school'
      ? 'Khoảng điểm là thấp nhất–cao nhất trong các ngành đã có nguồn, không phải dự báo điểm đỗ; danh sách ngành lấy từ danh mục La Bàn 12.'
      : state.mode === 'major'
        ? 'Khoảng điểm chỉ gồm mốc đã nhập và có nguồn; số trường là số trường gắn ngành trong danh mục, không phải danh sách nơi chắc chắn có tuyển ngành.'
        : 'Danh sách chỉ cho biết các ngành liên quan theo danh mục La Bàn 12; chưa có điểm chuẩn thì ghi rõ thiếu dữ liệu. Nghề không có điểm chuẩn riêng.';
  }
  function renderPanel() {
    state.query = '';
    state.status = 'all'; state.city = ''; state.kind = ''; state.group = '';
    state.sort = state.mode === 'job' ? 'name' : 'min'; state.direction = state.mode === 'job' ? 1 : -1; state.limit = 50;
    var input = document.querySelector('[data-search]');
    if (input) input.value = '';
    document.querySelectorAll('[data-status]').forEach(function (b) {
      var active = b.getAttribute('data-status') === 'all'; b.classList.toggle('on', active); b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.querySelectorAll('[data-mode]').forEach(function (b) {
      var active = b.getAttribute('data-mode') === state.mode; b.classList.toggle('on', active); b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    buildFilters(); renderTable();
  }

  el.addEventListener('change', function (event) {
    if (!event.target.matches('[data-cohort]')) return;
    var next = new URL(window.location.href);
    next.searchParams.set('cohort', event.target.value);
    window.location.href = next.toString();
  });
  el.addEventListener('click', function (event) {
    var mode = event.target.closest('[data-mode]');
    if (mode) { state.mode = mode.getAttribute('data-mode'); renderPanel(); return; }
    var status = event.target.closest('[data-status]');
    if (status) {
      state.limit = 50;
      state.status = status.getAttribute('data-status');
      document.querySelectorAll('[data-status]').forEach(function (b) {
        var active = b === status; b.classList.toggle('on', active); b.setAttribute('aria-pressed', active ? 'true' : 'false');
      }); renderTable(); return;
    }
    var more = event.target.closest('[data-load-more]');
    if (more) { state.limit += 50; renderTable(); return; }
    var sort = event.target.closest('[data-sort]');
    if (sort) {
      var field = sort.getAttribute('data-sort');
      if (state.sort === field) state.direction *= -1;
      else { state.sort = field; state.direction = field === 'name' ? 1 : -1; }
      state.limit = 50;
      renderTable();
    }
  });
  el.addEventListener('input', function (event) {
    if (event.target.matches('[data-search]')) { state.query = event.target.value.trim(); state.limit = 50; renderTable(); }
  });
  el.addEventListener('change', function (event) {
    var field = event.target.getAttribute('data-filter');
    if (!field) return;
    state[field] = event.target.value;
    state.limit = 50;
    renderTable();
  });
  renderPanel();
})();
