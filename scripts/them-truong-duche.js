// them-truong-duche.js - bo sung cac truong dai hoc/hoc vien con thieu theo tinh
// Moi dong: [ma, ten, tinh, loai(c|t), muc(1|2|3), hpLo, hpHi, tang, template nganh]
global.window = global;
const fs = require('fs');
const path = require('path');
const R = path.resolve(__dirname, '..');
require(path.join(R, 'assets/data/truong.js'));
const TRUONG = window.TRUONG;

const NG = {
  kd: ['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'],
  kt: ['cntt','ktpm','dt','tdh','ck','oto','xd','vt'],
  cn: ['cntt','ktpm','khdl','ai','dt','tdh'],
  y: ['yk','duoc','dh','rhm'],
  sp: ['supham','gdhoc','toan','ly','hoa','sinh','nn-anh','xh'],
  nn: ['nn-anh','nn-phap','nn-duc','nn-trung','nn-han','nn-nhat','qhqt'],
  nl: ['nong','cnsh','thuy','nncn','attp','moitruong'],
  dd: ['cntt','qtkd','kt','nn-anh','dulich','ks'],
  qa: ['luat','hcc'],
  mt: ['kientruc','noithat','dtvt','3d'],
  td: ['thethao'],
  vh: ['tamly','xh','baochi','pr','dulich','ks','nn-anh'],
  tc: ['tcnh','kt','ktct','qtkd','tkdq','fintech'],
  qs: ['anninh','tdh','dt','cntt','ck','xd','hatnhan','robot'],
  vh2: ['dtvt','3d','pr','baochi']
};

const MOI = [
  ['mts','Học viện Kỹ thuật Quân sự','Hà Nội','c',1,[16,26],6,'qs'],
  ['mqy','Học viện Quân y','Hà Nội','c',1,[18,28],6,'y'],
  ['hcqg','Học viện Hành chính Quốc gia','Hà Nội','c',1,[16,26],6,'qa'],
  ['hvtc','Học viện Tài chính','Hà Nội','c',1,[20,32],7,'tc'],
  ['ngoai-giao','Học viện Ngoại giao','Hà Nội','c',1,[20,32],7,'nn'],
  ['thuongmai','Đại học Thương mại','Hà Nội','c',1,[18,28],7,'kd'],
  ['hanu','ĐH Hà Nội','Hà Nội','c',1,[18,30],7,'nn'],
  ['lamnghiep','ĐH Lâm nghiệp','Hà Nội','c',2,[14,24],6,'nl'],
  ['vhhn','ĐH Văn hoá Hà Nội','Hà Nội','c',2,[14,24],6,'vh'],
  ['ktsat','ĐH Kiểm sát Hà Nội','Hà Nội','c',2,[18,28],6,'qa'],
  ['toss','ĐH Lao động - Xã hội','Hà Nội','c',2,[14,24],6,'vh'],
  ['skda','ĐH Sân khấu - Điện ảnh Hà Nội','Hà Nội','c',2,[16,26],6,'vh2'],
  ['thanglong','ĐH Thăng Long','Hà Nội','t',2,[40,60],7,'cn'],
  ['thanhdo','ĐH Thành Đô','Hà Nội','t',2,[38,58],7,'cn'],
  ['phuongdong','ĐH Phương Đông','Hà Nội','t',2,[36,55],7,'cn'],
  ['kdcn','ĐH Kinh doanh và Công nghệ','Hà Nội','t',2,[36,55],7,'kd'],
  ['nltn','ĐH Nông Lâm Thái Nguyên','Thái Nguyên','c',2,[14,24],6,'nl'],
  ['skn','ĐH Sư phạm Kỹ thuật Nam Định','Nam Định','c',2,[15,25],6,'kt'],
  ['hoalu','ĐH Hoa Lư','Ninh Bình','t',2,[35,52],7,'y'],
  ['hongduc','ĐH Hồng Đức','Thanh Hóa','t',2,[36,55],7,'y'],
  ['quangbinh','ĐH Quảng Bình','Quảng Bình','c',3,[13,22],6,'dd'],
  ['hatinh','ĐH Hà Tĩnh','Hà Tĩnh','c',3,[13,22],6,'dd'],
  ['qtri','ĐH Quảng Trị','Quảng Trị','c',3,[13,22],6,'dd'],
  ['nlhue','ĐH Nông Lâm Huế','Huế','c',2,[14,24],6,'nl'],
  ['quangngai','ĐH Quảng Ngãi','Quảng Ngãi','c',3,[13,22],6,'dd'],
  ['gialai','ĐH Gia Lai','Gia Lai','c',3,[13,22],6,'dd'],
  ['yersin','ĐH Yersin Đà Lạt','Lâm Đồng','t',2,[38,58],7,'y'],
  ['dongnai','ĐH Đồng Nai','Đồng Nai','c',3,[13,22],6,'dd'],
  ['brvt','ĐH Bà Rịa - Vũng Tàu','Bà Rịa - Vũng Tàu','t',2,[36,55],7,'dd'],
  ['vietduc','ĐH Việt Đức','Bình Dương','t',2,[45,68],7,'kt'],
  ['ussh-hcm','ĐH Khoa học Xã hội và Nhân văn - ĐHQG TP.HCM','TP.HCM','c',1,[20,30],7,'vh'],
  ['iq','ĐH Quốc tế - ĐHQG TP.HCM','TP.HCM','c',1,[24,38],8,'cn'],
  ['dch','ĐH Công nghiệp TP.HCM','TP.HCM','c',1,[18,28],7,'kt'],
  ['hlu-hcm','ĐH Luật TP.HCM','TP.HCM','c',1,[20,32],7,'qa'],
  ['pnt','ĐH Y khoa Phạm Ngọc Thạch','TP.HCM','c',1,[36,55],8,'y'],
  ['huflit','ĐH Ngoại ngữ - Tin học','TP.HCM','t',2,[45,68],7,'kd'],
  ['sgu','ĐH Sài Gòn','TP.HCM','c',2,[16,26],6,'sp'],
  ['csg','ĐH Công nghệ Sài Gòn','TP.HCM','t',2,[40,60],7,'cn'],
  ['tdtt-hcm','ĐH Thể dục Thể thao TP.HCM','TP.HCM','c',2,[12,20],5,'td'],
  ['mt-hcm','ĐH Mỹ thuật TP.HCM','TP.HCM','c',2,[16,26],5,'mt'],
  ['amnhac-hcm','ĐH Âm nhạc TP.HCM','TP.HCM','c',2,[18,28],5,'mt'],
  ['gdinh','ĐH Gia Định','TP.HCM','t',2,[40,60],7,'kd'],
  ['tiengiang','ĐH Tiền Giang','Tiền Giang','c',3,[13,22],6,'dd'],
  ['bentre','ĐH Bến Tre','Bến Tre','c',3,[13,22],6,'dd'],
  ['dongthap','ĐH Đồng Tháp','Đồng Tháp','c',3,[13,22],6,'dd'],
  ['tayo','ĐH Tây Đô','Cần Thơ','t',2,[38,58],7,'y'],
  ['namct','ĐH Nam Cần Thơ','Cần Thơ','t',2,[36,55],7,'kd'],
  ['dienbien','ĐH Điện Biên','Điện Biên','c',3,[12,20],5,'dd'],
  ['taybac','ĐH Tây Bắc','Sơn La','c',3,[12,20],5,'dd']
];

const co = new Set(TRUONG.map((t) => t.m));
const them = MOI.filter((r) => !co.has(r[0]));
if (!them.length) { console.log('khong co truong moi'); process.exit(0); }

const buf = them.map((r) => {
  const [m, t, tinh, loai, muc, hp, tang, tpl] = r;
  const ng = NG[tpl].join("','");
  return "{ m:'" + m + "', t:'" + t + "', tinh:'" + tinh + "', loai:'" + loai
    + "', muc:" + muc + ", hp:[" + hp[0] + ',' + hp[1] + "], tang:" + tang
    + ", st:'u', ng:['" + ng + "'] }";
}).join(',\n');

const src = fs.readFileSync(path.join(R, 'assets/data/truong.js'), 'utf8');
const out = src.replace(/\)\s*;\s*$/, ');\n\n/* ==== bo sung: phu khap cac tinh - sinh boi scripts/them-truong-duche.js ==== */\nwindow.TRUONG.push(\n' + buf + '\n);\n');
fs.writeFileSync(path.join(R, 'assets/data/truong.js'), out);
console.log('them ' + them.length + ' truong. Tong: ' + (TRUONG.length + them.length));
