// them-toan-canh.js - phu toan bo dai hoc/hoc vien trong nuoc tu danh muc
// sitemap diemthi.tuyensinh247.com (lay muc dai hoc + hoc vien, bo cao dang).
// Ten khoi phuc dau bang tu dien; tinh suy tu ten; hp/nganh theo loai truong.
// Tat ca dong moi de st:'u' va ghiChu canh bao can ra lai.
const fs = require('fs');
const path = require('path');
const TMP = process.env.TMP || 'C:/Users/LENOVO/AppData/Local/Temp';
const R = path.resolve(__dirname, '..');
global.window = global;
require(path.join(R, 'assets/data/truong.js'));
require(path.join(R, 'assets/data/ts247link.js'));
const entries = JSON.parse(fs.readFileSync(TMP + '/ts247-entries.json', 'utf8'));

// ---- tu dien khoi phuc dau (token -> tieng Viet co dau) ----
const PHRASES = [
  ['truong dai hoc','Trường Đại học'],['hoc vien','Học viện'],['dai hoc','Đại học'],
  ['quoc gia ha noi','Quốc gia Hà Nội'],['quoc gia tphcm','Quốc gia TP.HCM'],['thanh pho ho chi minh','TP.HCM'],
  ['tphcm','TP.HCM'],['ho chi minh','Hồ Chí Minh'],['ha noi','Hà Nội'],['hai phong','Hải Phòng'],
  ['da nang','Đà Nẵng'],['can tho','Cần Thơ'],['thai nguyen','Thái Nguyên'],['hue','Huế'],
  ['khoa hoc tu nhien','Khoa học Tự nhiên'],['kinh te quoc dan','Kinh tế Quốc dân'],['ngoai thuong','Ngoại thương'],
  ['bach khoa ha noi','Bách khoa Hà Nội'],['bach khoa','Bách khoa'],['su pham','Sư phạm'],
  ['ky thuat','Kỹ thuật'],['cong nghe','Công nghệ'],['cong nghiep','Công nghiệp'],['y duoc','Y Dược'],
  ['ngoai ngu','Ngoại ngữ'],['nhan van','Nhân văn'],['xay dung','Xây dựng'],['giao thong van tai','Giao thông Vận tải'],
  ['giao thong','Giao thông'],['van tai','Vận tải'],['hang hai','Hàng hải'],['hang khong','Hàng không'],
  ['dien luc','Điện lực'],['thuy loi','Thủy lợi'],['nong lam','Nông Lâm'],['the thao','Thể thao'],
  ['the duc','Thể dục'],['my thuat','Mỹ thuật'],['am nhac','Âm nhạc'],['dien anh','Điện ảnh'],
  ['san khau','Sân khấu'],['van hoa','Văn hoá'],['xa hoi','Xã hội'],['moi truong','Môi trường'],
  ['tai nguyen','Tài nguyên'],['nuoi trong thuy san','Nuôi trồng Thuỷ sản'],['thuy san','Thuỷ sản'],
  ['quoc te','Quốc tế'],['dan lap','Dân lập'],['ngan hang','Ngân hàng'],['tai chinh','Tài chính'],
  ['quan he quoc te','Quan hệ quốc tế'],['luat kinh te','Luật Kinh tế'],['du lich','Du lịch'],
  ['khach san','Khách sạn'],['dien tu','Điện tử'],['vi thong','Viễn thông'],['thuc pham','Thực phẩm'],
  ['an toan thuc pham','An toàn Thực phẩm'],['kien truc','Kiến trúc'],['noi that','Nội thất'],
  ['thiet ke','Thiết kế'],['truyen thong','Truyền thông'],['giao duc','Giáo dục'],['lao dong','Lao động'],
  ['x hoi','Xã hội'],['tam ly','Tâm lý'],['ton duc thang','Tôn Đức Thắng'],['nguyen tat thanh','Nguyễn Tất Thành'],
  ['van lang','Văn Lang'],['van hien','Văn Hiến'],['hoa sen','Hoa Sen'],['duy tan','Duy Tân'],
  ['dong a','Đông Á'],['hong bang','Hồng Bàng'],['gia dinh','Gia Định'],['phenikaa','Phenikaa'],
  ['hutech','HUTECH'],['nguyen hoang','Nguyễn Hoàng'],['quoc te mien dong','Quốc tế Miền Đông'],
  ['ba ria vung tau','Bà Rịa - Vũng Tàu'],['binh duong','Bình Dương'],['khanh hoa','Khánh Hòa'],
  ['nha trang','Nha Trang'],['quang ninh','Quảng Ninh'],['quang binh','Quảng Bình'],['quang tri','Quảng Trị'],
  ['quang nam','Quảng Nam'],['quang ngai','Quảng Ngãi'],['binh dinh','Bình Định'],['phu yen','Phú Yên'],
  ['gia lai','Gia Lai'],['dak lak','Đắk Lắk'],['dak nong','Đắk Nông'],['lam dong','Lâm Đồng'],
  ['da lat','Đà Lạt'],['dien bien','Điện Biên'],['son la','Sơn La'],['hoa binh','Hòa Bình'],
  ['tien giang','Tiền Giang'],['ben tre','Bến Tre'],['tra vinh','Trà Vinh'],['vinh long','Vĩnh Long'],
  ['dong thap','Đồng Tháp'],['an giang','An Giang'],['kien giang','Kiên Giang'],['hau giang','Hậu Giang'],
  ['soc trang','Sóc Trăng'],['bac lieu','Bạc Liêu'],['ca mau','Cà Mau'],['long an','Long An'],
  ['tay ninh','Tây Ninh'],['binh phuoc','Bình Phước'],['nam dinh','Nam Định'],['ninh binh','Ninh Bình'],
  ['thai binh','Thái Bình'],['hung yen','Hưng Yên'],['vinh phuc','Vĩnh Phúc'],['phu tho','Phú Thọ'],
  ['bac ninh','Bắc Ninh'],['bac giang','Bắc Giang'],['ha nam','Hà Nam'],['lang son','Lạng Sơn'],
  ['cao bang','Cao Bằng'],['tuyen quang','Tuyên Quang'],['yen bai','Yên Bái'],['lao cai','Lào Cai'],
  ['kon tum','Kon Tum'],['hai duong','Hải Dương'],['ha giang','Hà Giang'],['cao lanh','Cao Lãnh'],
  ['long xuyen','Long Xuyên'],['my tho','Mỹ Tho'],['bien hoa','Biên Hòa'],['thu duc','Thủ Đức'],
  ['vung tau','Vũng Tàu'],['ba ria','Bà Rịa'],['phan thiet','Phan Thiết'],['quy nhon','Quy Nhơn'],
  ['buon ma thuot','Buôn Ma Thuột'],['pleiku','Pleiku'],['vinh','Vinh'],['thanh do','Thanh Đô'],
  ['sao do','Sao Đỏ'],['thuy dien','Thủy điện'],['khai thac','Khai thác'],['moi truong','Môi trường'],
  ['kinh doanh','Kinh doanh'],['van phong','Văn phòng'],['trung cap','Trung cấp'],['cao dang','Cao đẳng'],
  ['quan doi','Quân đội'],['cong an','Công an'],['bien phong','Biên phòng'],['khong quan','Không quân'],
  ['hai quan','Hải quan'],['bo tu lenh','Bộ Tư lệnh'],['chinh tri','Chính trị'],['hau can','Hậu cần'],
  ['ky thuat hau can','Kỹ thuật Hậu cần'],['quan y','Quân y'],['khoa y duoc','Khoa Y Dược'],
  ['giao duc the chat','Giáo dục Thể chất'],['thu vien','Thư viện'],['tin hoc','Tin học'],
  ['nghe thuat','Nghệ thuật'],['truyen hinh','Truyền hình'],['thoi trang','Thời trang'],
  ['may mang','Mạng máy tính'],['dien lanh','Điện lạnh'],['nhiet','Nhiệt'],['che bien','Chế biến'],
  ['che tao may','Chế tạo máy'],['kien? no','no'],['dong nam a','Đông Nam Á'],['nhat ban','Nhật Bản'],
  ['han quoc','Hàn Quốc'],['trung quoc','Trung Quốc'],['anh quoc','Anh Quốc'],['phap','Pháp'],
  ['duc mat? no','no'],['ai cap? no','no'],['no','no'],['toan toan? no','no'],['x?','x'],
  ['quan su','Quân sự'],
  ['dan su','Dân sự'],
  ['ki thuat','Kỹ thuật'],
  ['khoa hoc quan su','Khoa học Quân sự'],
  ['vien','Viện'],
  ['dao tao','Đào tạo'],
  ['luat','Luật'],
  ['nhac vien','Nhạc viện'],
  ['truong vuong','Trưng Vương'],
].filter(function(p){return p[1]!=='no'});

const D = {};
'van:văn|va:Và|o:'.split('|').forEach(function(kv){var p=kv.split(':');if(p[1]!==undefined&&p[1]!==''&&!D[p[0]])D[p[0]]=p[1];});
'gia:gia|te:tế|ngu:ngữ|hoc:học|nghiep:nghiệp|mai:mại|luc:lực|loi:lợi|duc:dục|thao:thao|truc:trúc|trong:trồng|nguyen:nguyên|lap:lập|noi:Nội|minh:Minh|thanh:thành|pho:phố|nang:Nẵng|tho:Thơ|phong:Phòng|duong:Dương|ria:Rịa|vung:Vũng|tau:Tàu|trang:Trang|dinh:Định|yen:Yên|tho:Thọ|giang:Giang|son:Sơn|bang:Bằng|cai:Cái|bien:Biên|la:La|thien:Thiên|tum:Tum|lai:Lai|lak:Lắk|nai:Nai|long:Long|an:An|tre:Tre|thap:Tháp|lieu:Liêu|mau:Màu|hau:Hậu|soc:Sóc|phuoc:Phước|tri:trị|sat:sát|kiem:Kiểm|can:cần|tu:Tư|lenh:lệnh|han:Hàn|nhat:Nhật|chau:Châu|tat:Tất|hiu:HIU|bang:Bàng|nhon:Nhơn|lao:Lào|bac:Bắc|quy:Quy|duc:Đức|thang:Thắng|canh:Cảnh|vuong:Vương|huu:Hữu|quyet:Quyết|tinh:Tỉnh|don:Đôn|he:Hệ'.split('|').forEach(function(kv){var p=kv.split(':');if(p[1]&&!D[p[0]])D[p[0]]=p[1];});
function khoiPhuc(slug){
  var ten=slug.replace(/-[A-Z0-9]{2,5}$/, '').replace(/-/g, ' ');
  PHRASES.forEach(function(p){
    var re=new RegExp('(^| )'+p[0]+'( |$)','g');
    ten=ten.replace(re,'$1'+p[1]+'$2');
  });
  return ten.split(' ').map(function(w){
    return D[w]||w;
  }).map(function(w,i,arr){
    if(!arr.slice(0,i).includes(w)&&/^[a-z][a-zs]*$/.test(w))return w.charAt(0).toUpperCase()+w.slice(1);
    return w;
  }).join(' ');
}
const TINH = [
  ['thanh pho ho chi minh', 'TP.HCM'], ['tphcm', 'TP.HCM'], ['ho chi minh', 'TP.HCM'], ['sai gon', 'TP.HCM'],
  ['ha noi', 'Hà Nội'], ['da nang', 'Đà Nẵng'], ['hai phong', 'Hải Phòng'], ['can tho', 'Cần Thơ'],
  ['thua thien hue', 'Huế'], ['hue', 'Huế'], ['thai nguyen', 'Thái Nguyên'], ['binh duong', 'Bình Dương'],
  ['ba ria vung tau', 'Bà Rịa - Vũng Tàu'], ['khanh hoa', 'Khánh Hòa'], ['nha trang', 'Khánh Hòa'],
  ['quang ninh', 'Quảng Ninh'], ['thai binh', 'Thái Bình'], ['nam dinh', 'Nam Định'], ['hung yen', 'Hưng Yên'],
  ['vinh phuc', 'Vĩnh Phúc'], ['phu tho', 'Phú Thọ'], ['bac ninh', 'Bắc Ninh'], ['bac giang', 'Bắc Giang'],
  ['lang son', 'Lạng Sơn'], ['cao bang', 'Cao Bằng'], ['tuyen quang', 'Tuyên Quang'], ['yen bai', 'Yên Bái'],
  ['lao cai', 'Lào Cai'], ['dien bien', 'Điện Biên'], ['son la', 'Sơn La'], ['hoa binh', 'Hòa Bình'],
  ['ha nam', 'Hà Nam'], ['ninh binh', 'Ninh Bình'], ['thanh hoa', 'Thanh Hóa'], ['nghe an', 'Nghệ An'],
  ['quang binh', 'Quảng Bình'], ['ha tinh', 'Hà Tĩnh'], ['quang tri', 'Quảng Trị'], ['quang nam', 'Quảng Nam'],
  ['quang ngai', 'Quảng Ngãi'], ['binh dinh', 'Bình Định'], ['phu yen', 'Phú Yên'], ['ninh thuan', 'Ninh Thuận'],
  ['binh thuan', 'Bình Thuận'], ['kon tum', 'Kon Tum'], ['gia lai', 'Gia Lai'], ['dak lak', 'Đắk Lắk'],
  ['dak nong', 'Đắk Nông'], ['lam dong', 'Lâm Đồng'], ['da lat', 'Lâm Đồng'], ['long an', 'Long An'],
  ['tien giang', 'Tiền Giang'], ['ben tre', 'Bến Tre'], ['tra vinh', 'Trà Vinh'], ['vinh long', 'Vĩnh Long'],
  ['dong thap', 'Đồng Tháp'], ['an giang', 'An Giang'], ['kien giang', 'Kiên Giang'], ['hau giang', 'Hậu Giang'],
  ['soc trang', 'Sóc Trăng'], ['bac lieu', 'Bạc Liêu'], ['ca mau', 'Cà Mau'], ['dong nai', 'Đồng Nai'],
  ['binh phuoc', 'Bình Phước'], ['tay ninh', 'Tây Ninh']
];
function suyTinh(a) {
  for (var i = 0; i < TINH.length; i++) if (a.indexOf(TINH[i][0]) >= 0) return TINH[i][1];
  return 'Chưa rõ';
}

const TU = ['dan lap', 'fpt', 'rmit', 'hutech', 'van lang', 'hoa sen', 'van hien', 'phenikaa', 'duy tan',
  'dong a', 'huflit', 'uef', 'hong bang', 'gia dinh', 'thang long', 'thanh do', 'phuong dong',
  'kinh doanh va cong nghe', 'hoa lu', 'hong duc', 'yersin', 'ba ria vung tau', 'viet duc',
  'cong nghe sai gon', 'tay do', 'nam can tho', 'nguyen hoang', 'cong nghe ha noi', 'quoc te mien dong'];
function laTu(a) { return TU.some(function (k) { return a.indexOf(k) >= 0; }); }

function tpl(a) {
  if (/y duoc|y khoa|y te|hoc vien quan y|^y /.test(a)) return ['yk','duoc','dh','rhm'];
  if (/(kinh te|thuong mai|tai chinh|ngan hang|thue|hai quan)/.test(a)) return ['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'];
  if (/(ky thuat|cong nghiep|bach khoa|dien luc|giao thong|van tai|thuy loi|xay dung|co khi|hang hai|khai thac|det may|nhiet|dien lanh|nang luong|co dien)/.test(a)) return ['cntt','ktpm','dt','tdh','ck','oto','xd','vt'];
  if (/(cong nghe thong tin|may tinh|truyen thong thong tin|cong nghe -|ky thuat thong tin|dien thoai|cong nghe va)/.test(a)) return ['cntt','ktpm','khdl','ai','dt','tdh'];
  if (/(su pham|giao duc)/.test(a)) return ['supham','gdhoc','toan','ly','hoa','sinh','nn-anh','xh'];
  if (/(ngoai ngu|ngon ngu|ngoai giao)/.test(a)) return ['nn-anh','nn-phap','nn-duc','nn-trung','nn-han','nn-nhat','qhqt'];
  if (/(nong lam|nong nghiep|thuy san|nuoi trong|thu y|linh nghiep|lam nghiep)/.test(a)) return ['nong','cnsh','thuy','nncn','attp','moitruong'];
  if (/(kien truc|my thuat|thiet ke|noi that|dien anh|san khau|am nhac|nghe thuat|truyen hinh|thoi trang|trang phuc)/.test(a)) return ['kientruc','dtvt','noithat','3d'];
  if (/(the duc the thao|the thao|giao duc the chat)/.test(a)) return ['thethao'];
  if (/(luat|hanh chinh|kiem sat|chinh tri|canh sat|an ninh|bien phong|bo tu lenh|nha nuoc)/.test(a)) return ['luat','hcc','qhqt'];
  if (/(van hoa|x hoi|nhan van|tam ly|lao dong|thu vien|khoa hoc xa hoi|quoc te|dong nam a|quoc te su pham)/.test(a)) return ['tamly','xh','baochi','pr','nn-anh','qhqt'];
  if (/(du lich|khach san)/.test(a)) return ['dulich','ks','nn-anh','qtkd'];
  if (/(giao duc the chat|su pham the duc)/.test(a)) return ['thethao'];
  if (/ y |y hoc| duoc /.test(a)) return ['yk','duoc','dh','rhm'];
  return ['cntt','ktpm','qtkd','kt','nn-anh'];
}

function hp(a, loai, tinh) {
  if (loai === 't') return [36, 75];
  if (/ y |y duoc|y khoa|quan y|duoc/.test(a)) return [26, 45];
  if (tinh === 'TP.HCM' || tinh === 'Hà Nội' || tinh === 'Đà Nẵng') return [17, 30];
  return [13, 24];
}
function tangLoai(loai, a) {
  if (loai === 't') return 8;
  return 6;
}
function mucOf(a, loai, tinh) {
  if (/(quoc gia|bach khoa|ngoai thuong|kinh te quoc dan|hoc vien quan|hoc vien canh|hoc vien an ninh|hoc vien ngoai giao|hoc vien tai chinh|hoc vien hanh chinh|hoc vien nong nghiep|hoc vien cong nghe buu)/.test(a)) return 1;
  if (tinh === 'TP.HCM' || tinh === 'Hà Nội') return 2;
  return 3;
}
function heThong(a, slug) {
  if (/dai-hoc-quoc-gia-ha-noi/.test(slug)) return 'Thuộc Đại học Quốc gia Hà Nội.';
  if (/dai-hoc-quoc-gia-tphcm/.test(slug)) return 'Thuộc Đại học Quốc gia TP.HCM.';
  if (/dai-hoc-thai-nguyen/.test(slug)) return 'Thuộc Đại học Thái Nguyên.';
  if (/dai-hoc-da-nang/.test(slug)) return 'Thuộc Đại học Đà Nẵng.';
  if (/dai-hoc-hue/.test(slug)) return 'Thuộc Đại học Huế.';
  if (/dai-hoc-can-tho/.test(slug)) return 'Thuộc Đại học Cần Thơ.';
  if (/(hoc vien|an ninh|canh sat|bien phong|bo tu lenh|quan y|quoc phong|chinh tri)/.test(a)) return 'Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.';
  return '';
}

const usedCodes = Object.values(window.TS247).map(function (u) {
  return (u.match(/-([A-Z0-9]{2,5})\.html$/) || [])[1];
});
const co = new Set(window.TRUONG.map(function (t) { return t.m; }));
const duyet = new Set();
const moi = [];

entries.filter(function (e) { return !/cao-dang/.test(e.u); }).forEach(function (e) {
  if (usedCodes.indexOf(e.code) >= 0) return;
  var m = e.code.toLowerCase();
  if (co.has(m) || duyet.has(m)) return;
  duyet.add(m);
  var a = e.ten;
  var slugFull = e.u.split('diem-chuan/')[1].replace('.html', '');
  var ten = khoiPhuc(slugFull
    .replace(/-(he-quan-su-kv-mien-(bac|nam)|phia-(nam|bac)-bo-tu-lenh)-(vien-quoc-phong)?\$/g, '')
    .replace(/-he-quan-su-kv-mien-(bac|nam)/g, ''));
  ten = ten.replace(/Thể Thao/g, 'Thể thao').replace(/Quốc Gia/g, 'Quốc gia')
    .replace(/\s*Hệ (Quan Su|Quân sự|Quân Su).*$/, '').replace(/\s+$/, '');
  var loai = laTu(a) ? 't' : 'c';
  var tinh = suyTinh(a);
  var hpv = hp(a, loai, tinh);
  var g = heThong(a, e.u);
  var sys = g ? ' ' + g : '';
  moi.push("{ m:'" + m + "', t:'" + ten + "', tinh:'" + tinh + "', loai:'" + loai
    + "', muc:" + mucOf(a, loai, tinh) + ", hp:[" + hpv[0] + ',' + hpv[1] + "], tang:" + tangLoai(loai, a)
    + ", st:'u', ng:['" + tpl(a).join("','") + "']"
    + ", ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại." + sys + "' }");
});

if (!moi.length) { console.log('khong con truong moi'); process.exit(0); }
var src = fs.readFileSync(path.join(R, 'assets/data/truong.js'), 'utf8');
src = src.replace(/\)\s*;?\s*$/, ');\n\n/* ==== phu toan canh tu danh muc tuyensinh247 - scripts/them-toan-canh.js ==== */\nwindow.TRUONG.push(\n' + moi.join(',\n') + '\n);\n');
fs.writeFileSync(path.join(R, 'assets/data/truong.js'), src);
console.log('them ' + moi.length + ' truong. Tong: ' + (window.TRUONG.length + moi.length));
console.log('vd:', moi[0]);
console.log('vd:', moi[moi.length - 1]);
