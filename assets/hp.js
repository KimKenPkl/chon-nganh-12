/* hp.js - tien ich dung chung cho bang hoc phi hai nam */
(function () {
  'use strict';
  var C = window.CN;
  var H = (C.hp = {});

  H.ds = function () {
    return (window.HOCPHI && window.HOCPHI.dong) || [];
  };

  // So nam hoc cua nganh: y khoa / rang ham mat lau hon.
  H.nam = function (r) {
    return r.nam || (r.nhom === 'Sức khoẻ' ? 6 : 4);
  };

  // Tong ca khoa, gia dinh tang 5%/nam tu nam 2026-2027.
  H.tong = function (hp, n) {
    if (!isFinite(hp) || hp <= 0) return NaN;
    var t = 0;
    for (var i = 0; i < n; i++) t += hp * Math.pow(1.05, i);
    return t;
  };

  H.tien = function (v) {
    if (v == null || !isFinite(v)) return '—';
    if (v === 0) return '0';
    return v.toLocaleString('vi-VN', { maximumFractionDigits: 1 });
  };

  H.badge = function (st) {
    if (st === 'v') return '<span class="badge v">đã đối chiếu</span>';
    if (st === 'u') return '<span class="badge u">ước lượng</span>';
    return '<span class="badge x">chưa có số</span>';
  };

  H.chenh = function (r) {
    if (!isFinite(r.a) || !isFinite(r.b) || r.a <= 0) return '<span class="muted">—</span>';
    var d = r.b - r.a;
    if (d === 0) return '<span class="down">0</span>';
    var p = Math.round((d / r.a) * 100);
    return '<span class="' + (d > 0 ? 'up' : 'down') + '">' + (d > 0 ? '+' : '') + p + '%</span>';
  };

  /* ---- lua chon gui sang phieu tu van ---- */
  var KHOA = 'hpChon';

  H.chon = function () {
    var ds = C.app.doc(KHOA, []);
    if (!Array.isArray(ds)) return [];
    return ds.filter(function (x) {
      return x && typeof x.i === 'number' && x.i >= 0 && x.i < H.ds().length;
    });
  };

  H.datChon = function (ds) {
    C.app.ghi(KHOA, ds);
    window.dispatchEvent(new CustomEvent('cn:hpChon'));
  };

  H.co = function (i) {
    return H.chon().some(function (x) { return x.i === i; });
  };

  H.doi = function (i) {
    var ds = H.chon();
    var k = -1;
    ds.forEach(function (x, j) { if (x.i === i) k = j; });
    if (k >= 0) ds.splice(k, 1);
    else ds.push({ i: i, g: '' });
    H.datChon(ds);
  };

  H.datNhom = function (i, g) {
    var ds = H.chon();
    ds.forEach(function (x) { if (x.i === i) x.g = (x.g === g ? '' : g); });
    H.datChon(ds);
  };

  /* ---- diem chuan 2025: tra theo ma truong + ten nganh ---- */
  H.dc = function (r) {
    var D = window.DIEMCHUAN;
    if (!D || !D.dong) return null;
    var x = D.dong[r.m + '|' + r.n];
    return x && isFinite(x.d) ? x : null;
  };

  H.soCoDiem = function () {
    return H.ds().filter(function (r) { return !!H.dc(r); }).length;
  };
})();
