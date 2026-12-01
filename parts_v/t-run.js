const h = require('./t-core.js');
const C = h.C;
const eq = h.eq;

eq('tong 20x2 tang0', C.tongKhoa(20, 0, 2), 40);
eq('tong 21x4 tang10', C.tongKhoa(21, 10, 4), 21 * (1 + 1.1 + 1.21 + 1.331));
eq('hp nam 3', C.hpNam(20, 10, 3), 24.2);
eq('so nam yk', C.soNam('yk'), 6);
eq('so nam cntt', C.soNam('cntt'), 4);
eq('so nam duoc', C.soNam('duoc'), 5);

eq('8/8/8 KV1 DT1 co giam', C.diemXet([8, 8, 8], 'KV1', 1), 26.2, 1e-9);
eq('7/7/7 KV1 DT1 khong giam', C.diemXet([7, 7, 7], 'KV1', 1), 23.75, 1e-9);
eq('10/10/10 KV1 DT1', C.diemXet([10, 10, 10], 'KV1', 1), 30, 1e-9);
eq('8/8/8 KV3 khong uu tien', C.diemXet([8, 8, 8], 'KV3', null), 24, 1e-9);
eq('uu tien tong 30', C.uuTien('KV1', 1, 30), 0);
eq('uu tien tong 22', C.uuTien('KV1', 1, 22), 2.75);
eq('uu tien tong 22.5', C.uuTien('KV1', 1, 22.5), 2.75, 1e-9);
eq('uu tien KV2 DT2', C.uuTien('KV2', 2, 20), 2.25, 1e-9);
eq('loai 3', C.phanLoai(3), 'an-toan');
eq('loai 0', C.phanLoai(0), 'vua-suc');
eq('loai -2', C.phanLoai(-2), 'mo-uoc');
eq('loai NaN', C.phanLoai(NaN), 'x');
eq('khoang lo', C.khoangTong({ hp: [20, 30], tang: 10 }, 'cntt')[0], C.tongKhoa(20, 10, 4));
eq('khoang hi', C.khoangTong({ hp: [20, 30], tang: 10 }, 'cntt')[1], C.tongKhoa(30, 10, 4));

console.log('FAIL=' + h.getF() + ' => ' + (h.getF() ? 'LOI' : 'DAT'));
process.exit(h.getF() ? 1 : 0);
