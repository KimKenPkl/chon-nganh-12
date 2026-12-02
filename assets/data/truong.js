// Danh muc truong - du lieu mau de giao vien doi chieu va cap nhat.
// hp: hoc phi he dai tra, nam hoc 2026-2027, trieu dong/nam (khoang thap - cao)
// tang: % tang hoc phi moi nam
// muc: 1 = top ca nuoc, 2 = manh khu vuc, 3 = dia phuong
// loai: c = cong lap, t = tu thuc
// st: v = da doi chieu de an | u = uoc luong | x = chua co du lieu
// ng: ma cac nganh truong co dao tao (xem assets/data/nganh.js)
window.TRUONG = [];
window.TRUONG.push(
{ m:'bkhhn', t:'Đại học Bách khoa Hà Nội', tinh:'Hà Nội', loai:'c', muc:1, hp:[25,38], tang:8, st:'u', ng:['cntt','ktpm','khdl','attt','ai','httt','mmt','ck','xd','oto','dt','tdh','vt','hh','tp','toan','ly'] },
{ m:'bkhhcm', t:'Đại học Bách khoa TP.HCM', tinh:'TP.HCM', loai:'c', muc:1, hp:[28,45], tang:9, st:'u', ng:['cntt','ktpm','khdl','attt','ai','ck','oto','dt','tdh','vt','hh','tp','kientruc','moitruong'] },
{ m:'uit', t:'Đại học Công nghệ Thông tin - ĐHQG TP.HCM', tinh:'TP.HCM', loai:'c', muc:1, hp:[30,45], tang:10, st:'u', ng:['cntt','ktpm','khdl','attt','ai','httt','mmt','vt','tkdq'] }
);
window.TRUONG.push(
{ m:'uet', t:'Đại học Công nghệ - ĐHQG Hà Nội', tinh:'Hà Nội', loai:'c', muc:1, hp:[28,42], tang:9, st:'u', ng:['cntt','ktpm','khdl','attt','ai','dt','tdh','vt','ly'] },
{ m:'khtnhn', t:'Đại học Khoa học Tự nhiên - ĐHQG Hà Nội', tinh:'Hà Nội', loai:'c', muc:1, hp:[22,34], tang:8, st:'u', ng:['toan','ly','hoa','sinh','moitruong','khdl','cnsh'] },
{ m:'khtnhcm', t:'Đại học Khoa học Tự nhiên - ĐHQG TP.HCM', tinh:'TP.HCM', loai:'c', muc:1, hp:[22,34], tang:8, st:'u', ng:['toan','ly','hoa','sinh','moitruong','cnsh','attp'] },
{ m:'ftu', t:'Đại học Ngoại thương', tinh:'Hà Nội', loai:'c', muc:1, hp:[24,34], tang:8, st:'u', ng:['gvc','ktct','tcnh','qtkd','mkt','tkdq','nn-anh','nn-nhat','nn-trung','luat'] }
);
window.TRUONG.push(
{ m:'neu', t:'Đại học Kinh tế Quốc dân', t2:'NEU', tinh:'Hà Nội', loai:'c', muc:1, hp:[22,32], tang:8, st:'u', ng:['tcnh','kt','ktct','gvc','qtkd','mkt','tkdq','qtns','luat','hcc'] },
{ m:'ueb', t:'Đại học Kinh tế - ĐHQG Hà Nội', t2:'UEB', tinh:'Hà Nội', loai:'c', muc:1, hp:[20,30], tang:8, st:'u', ng:['tcnh','kt','ktct','qtkd','gvc','mkt','tkdq'] },
{ m:'hvnh', t:'Học viện Ngân hàng', t2:'HVNH', tinh:'Hà Nội', loai:'c', muc:1, hp:[22,30], tang:8, st:'u', ng:['tcnh','kt','qtkd','tkdq'] }
);
window.TRUONG.push(
{ m:'dhh', t:'Đại học Hàng hải Việt Nam', tinh:'Hải Phòng', loai:'c', muc:2, hp:[18,26], tang:6, st:'u', ng:['hangkhong','dt','tdh','oto'] },
{ m:'hvhh', t:'Học viện Hàng hải Việt Nam', tinh:'Hải Phòng', loai:'c', muc:2, hp:[16,24], tang:6, st:'u', ng:['hangkhong','gvc'] }
);
window.TRUONG.push(
{ m:'ueh', t:'Đại học Kinh tế TP.HCM', tinh:'TP.HCM', loai:'c', muc:1, hp:[22,34], tang:8, st:'u', ng:['tcnh','kt','ktct','gvc','qtkd','mkt','tkdq','qtns','luat','toan','khdl'] },
{ m:'rmit', t:'Đại học RMIT Việt Nam', tinh:'TP.HCM', loai:'t', muc:1, hp:[110,160], tang:6, st:'u', ng:['cntt','ktpm','khdl','qtkd','mkt','gvc','tcnh','tkdq','pr','baochi','kientruc','dtvt','nn-anh'] },
{ m:'vnu', t:'Đại học Quốc gia Hà Nội', tinh:'Hà Nội', loai:'c', muc:1, hp:[20,34], tang:8, st:'u', ng:['cntt','khdl','ai','tamly','xh','luat','hcc','nn-anh','nn-trung','nn-nhat','tcnh','qtkd','mkt','baochi','pr','supham','gdhoc'] }
);
window.TRUONG.push(
{ m:'hmu', t:'Đại học Y Hà Nội', tinh:'Hà Nội', loai:'c', muc:1, hp:[40,62], tang:9, st:'u', ng:['yk','duoc','dh','rhm'] },
{ m:'ump', t:'Đại học Y Dược TP.HCM', tinh:'TP.HCM', loai:'c', muc:1, hp:[42,65], tang:9, st:'u', ng:['yk','duoc','dh','rhm'] },
{ m:'hnue', t:'Đại học Sư phạm Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[12,20], tang:6, st:'u', ng:['supham','gdhoc','tamly','toan','ly','hoa','sinh','nn-anh','xh','baochi'] },
{ m:'hcmue', t:'Đại học Sư phạm TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[12,20], tang:6, st:'u', ng:['supham','gdhoc','tamly','toan','ly','hoa','sinh','nn-anh','xh'] }
);
window.TRUONG.push(
{ m:'dhxd', t:'Đại học Xây dựng Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[20,30], tang:7, st:'u', ng:['xd','kientruc','moitruong','dt'] },
{ m:'dhkt-hn', t:'Đại học Kiến trúc Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[18,28], tang:7, st:'u', ng:['kientruc','dtvt'] }
);
window.TRUONG.push(
{ m:'dhkt-hcm', t:'Đại học Kiến trúc TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[20,30], tang:7, st:'u', ng:['kientruc','dtvt','xd'] },
{ m:'dhcn-hn', t:'Đại học Công nghiệp Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[18,28], tang:7, st:'u', ng:['cntt','ktpm','khdl','ck','oto','dt','tdh','hh','tp','attp','tkdq','qtkd','tcnh','kt','nn-anh'] }
);
window.TRUONG.push(
{ m:'dhnl', t:'Đại học Nông Lâm TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[14,24], tang:6, st:'u', ng:['nong','cnsh','attp','moitruong','kt','tp'] },
{ m:'dhdl-hn', t:'Đại học Du lịch - Khách sạn Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[16,26], tang:6, st:'u', ng:['dulich','ks','nn-anh','nn-nhat','nn-trung','qtkd','mkt'] }
);
window.TRUONG.push(
{ m:'hvam', t:'Học viện Âm nhạc Quốc gia Việt Nam', tinh:'Hà Nội', loai:'c', muc:1, hp:[20,32], tang:6, st:'u', ng:['amnhac'] },
{ m:'dhtdttbn', t:'Đại học Thể dục Thể thao Bắc Ninh', tinh:'Bắc Ninh', loai:'c', muc:2, hp:[10,16], tang:5, st:'u', ng:['thethao'] },
{ m:'hvcsnd', t:'Học viện Cảnh sát Nhân dân', tinh:'Hà Nội', loai:'c', muc:1, hp:[12,20], tang:5, st:'u', ng:['anninh','luat','hcc'], ghiChu:'Chỉ tiêu theo quy định của Bộ Công an.' }
);
window.TRUONG.push(
{ m:'dhspnt', t:'Đại học Sư phạm Nghệ thuật Trung ương', tinh:'Hà Nội', loai:'c', muc:2, hp:[16,26], tang:6, st:'u', ng:['amnhac','dtvt'] },
{ m:'dhtdtt', t:'Đại học Sư phạm Thể dục Thể thao Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[12,20], tang:5, st:'u', ng:['thethao'] },
{ m:'hvct', t:'Học viện Chính trị - Bộ Quốc phòng', tinh:'Hà Nội', loai:'c', muc:2, hp:[12,18], tang:5, st:'u', ng:['anninh','luat','hcc'] }
);
window.TRUONG.push(
{ m:'dhct', t:'Đại học Cần Thơ', tinh:'Cần Thơ', loai:'c', muc:2, hp:[14,24], tang:6, st:'u', ng:['nong','cnsh','attp','moitruong','cntt','kt','tp','nn-anh','supham','toan','hoa','sinh','ly','xh'] },
{ m:'dhdl-hcm', t:'Đại học Du lịch - Khách sạn TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[18,28], tang:7, st:'u', ng:['dulich','ks','nn-anh','qtkd','mkt','pr'] }
);
window.TRUONG.push(
{ m:'bkdn', t:'Đại học Bách khoa - ĐH Đà Nẵng', tinh:'Đà Nẵng', loai:'c', muc:1, hp:[24,36], tang:8, st:'u', ng:['cntt','ktpm','khdl','ai','bd','vmach','robot','ck','oto','xd','hh','dt','tdh','vt','nltt'] },
{ m:'due', t:'Đại học Kinh tế - ĐH Đà Nẵng', tinh:'Đà Nẵng', loai:'c', muc:2, hp:[20,30], tang:7, st:'u', ng:['tcnh','kt','ktct','gvc','qtkd','mkt','tkdq','fintech','log','bds'] },
{ m:'hue', t:'Đại học Huế', tinh:'Huế', loai:'c', muc:2, hp:[18,28], tang:7, st:'u', ng:['yk','duoc','dh','rhm','yhct','supham','toan','hoa','sinh','nn-anh','dulich','ks','thuy','tscn'] }
);
window.TRUONG.push(
{ m:'qnu', t:'Đại học Quy Nhơn', tinh:'Bình Định', loai:'c', muc:2, hp:[16,26], tang:6, st:'u', ng:['cntt','ktpm','khdl','toan','hoa','sinh','nong','thuy','tscn','dulich','ks','supham','yhct'] },
{ m:'hcmute', t:'Đại học Sư phạm Kỹ thuật TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[22,34], tang:7, st:'u', ng:['cntt','ktpm','khdl','dt','tdh','ck','oto','hh','tp','robot','iot','bd'] },
{ m:'fpt', t:'Đại học FPT', tinh:'Hà Nội', loai:'t', muc:1, hp:[60,90], tang:7, st:'u', ng:['cntt','ktpm','khdl','ai','attt','robot','iot','fintech','mkt','qtkd','tkdq','gvc','dtvt','noithat'] }
);
window.TRUONG.push(
{ m:'ptit', t:'Học viện Công nghệ Bưu chính Viễn thông', tinh:'Hà Nội', loai:'c', muc:1, hp:[24,36], tang:8, st:'u', ng:['cntt','ktpm','khdl','vt','mmt','attt','ai','iot','annm'] },
{ m:'tdtu', t:'Đại học Tôn Đức Thắng', tinh:'TP.HCM', loai:'t', muc:1, hp:[42,65], tang:7, st:'u', ng:['cntt','ktpm','khdl','ai','ck','oto','dt','tdh','qtkd','mkt','tcnh','kientruc','dtvt','log'] },
{ m:'vlu', t:'Đại học Văn Lang', tinh:'TP.HCM', loai:'t', muc:2, hp:[32,48], tang:7, st:'u', ng:['cntt','ktpm','khdl','ysinh','duoc','dh','ck','oto','qtkd','mkt','luat','kientruc','dtvt','noithat'] }
);
window.TRUONG.push(
{ m:'dlu', t:'Đại học Đà Lạt', tinh:'Lâm Đồng', loai:'c', muc:2, hp:[16,26], tang:6, st:'u', ng:['cntt','nong','cnsh','nncn','thuy','moitruong','dulich','ks','toan','hoa','sinh','nn-anh'] },
{ m:'thuyloi', t:'Đại học Thuỷ lợi', tinh:'Hà Nội', loai:'c', muc:2, hp:[18,28], tang:6, st:'u', ng:['xd','moitruong','nltt','khthv','cntt','dt'] },
{ m:'utc', t:'Đại học Giao thông Vận tải', tinh:'Hà Nội', loai:'c', muc:2, hp:[22,34], tang:7, st:'u', ng:['ck','oto','xd','dt','tdh','cntt','log','kt-hk'] }
);
window.TRUONG.push(
{ m:'ussh', t:'ĐH Khoa học Xã hội và Nhân văn - ĐHQG HN', tinh:'Hà Nội', loai:'c', muc:1, hp:[20,30], tang:7, st:'u', ng:['luat','hcc','tamly','xh','baochi','pr','nn-anh','nn-nhat','nn-trung','nn-han','nn-phap','qhqt','hanhoc','nhat-hoc'] }
);

/* ==== bo sung: dong loat truong ca nuoc ==== */
window.TRUONG.push(
{ m:'ulis', t:'ĐH Ngoại ngữ - ĐHQG Hà Nội', t2:'ULIS', tinh:'Hà Nội', loai:'c', muc:1, hp:[20,30], tang:7, st:'u', ng:['nn-anh','nn-nhat','nn-trung','nn-han','nn-phap','nn-duc','supham','qhqt'] },
{ m:'hlu', t:'Đại học Luật Hà Nội', t2:'HLU', tinh:'Hà Nội', loai:'c', muc:1, hp:[20,32], tang:7, st:'u', ng:['luat','hcc','qhqt'] },
{ m:'hou', t:'Đại học Mở Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[18,28], tang:6, st:'u', ng:['cntt','ktpm','tcnh','kt','luat','nn-anh','qtkd'] },
{ m:'epu', t:'Đại học Điện lực', tinh:'Hà Nội', loai:'c', muc:2, hp:[16,26], tang:6, st:'u', ng:['dt','tdh','cntt','ktpm','nltt','vt'] }
);
window.TRUONG.push(
{ m:'ntm', t:'ĐH Công nghiệp Dệt may Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[16,26], tang:6, st:'u', ng:['dt','tdh','cntt','ktpm','qtkd','mkt'] },
{ m:'vnua', t:'Học viện Nông nghiệp Việt Nam', t2:'VNUA', tinh:'Hà Nội', loai:'c', muc:1, hp:[14,24], tang:6, st:'u', ng:['nong','cnsh','attp','tp','moitruong','thuy','nncn','tscn','kt','qtkd','cntt','nn-anh'] },
{ m:'vaac', t:'Học viện Hàng không Việt Nam', t2:'VAAC', tinh:'TP.HCM', loai:'c', muc:1, hp:[30,45], tang:8, st:'u', ng:['hangkhong','hang-kt','kt-hk','log','nn-anh'] },
{ m:'phenikaa', t:'Đại học Phenikaa', tinh:'Hà Nội', loai:'t', muc:2, hp:[42,68], tang:8, st:'u', ng:['cntt','khdl','ai','robot','dt','tdh','yk','duoc','dh','qtkd','mkt','nn-anh','luat','tamly','xd','kientruc'] }
);
window.TRUONG.push(
{ m:'dhtn', t:'Đại học Thái Nguyên', t2:'TNU', tinh:'Thái Nguyên', loai:'c', muc:2, hp:[14,24], tang:6, st:'u', ng:['cntt','ktpm','khdl','ck','xd','dt','tdh','oto','nn-anh','qtkd','kt','supham','toan','ly','hoa','sinh','moitruong','nong','thuy'] },
{ m:'tmu', t:'ĐH Y - Dược Thái Nguyên', tinh:'Thái Nguyên', loai:'c', muc:2, hp:[30,48], tang:8, st:'u', ng:['yk','duoc','dh','rhm','yhct'] }
);
window.TRUONG.push(
{ m:'dhhp', t:'Đại học Hải Phòng', tinh:'Hải Phòng', loai:'c', muc:2, hp:[16,26], tang:6, st:'u', ng:['cntt','ktpm','ck','oto','dt','tdh','xd','kt','qtkd','nn-anh','dulich'] },
{ m:'utehy', t:'ĐH Sư phạm Kỹ thuật Hưng Yên', t2:'UTEHY', tinh:'Hưng Yên', loai:'c', muc:2, hp:[16,26], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','robot','iot'] },
{ m:'halong', t:'ĐH Công nghệ Hạ Long', tinh:'Quảng Ninh', loai:'c', muc:2, hp:[16,26], tang:6, st:'u', ng:['cntt','ktpm','khdl','qtkd','mkt','dulich','ks','nn-anh'] }
);
window.TRUONG.push(
{ m:'vinh', t:'Đại học Vinh', tinh:'Nghệ An', loai:'c', muc:2, hp:[14,24], tang:6, st:'u', ng:['cntt','ktpm','ck','xd','dt','toan','ly','hoa','sinh','nn-anh','xh','supham','nong'] },
{ m:'ntp', t:'Đại học Nha Trang', tinh:'Khánh Hòa', loai:'c', muc:2, hp:[16,26], tang:6, st:'u', ng:['cntt','ktpm','ck','dt','tdh','thuy','tscn','nn-anh','dulich','ks'] },
{ m:'qnam', t:'Đại học Quảng Nam', tinh:'Quảng Nam', loai:'c', muc:3, hp:[14,24], tang:6, st:'u', ng:['cntt','ck','dulich','ks','nn-anh','tp'] },
{ m:'pdu', t:'Đại học Phú Yên', tinh:'Phú Yên', loai:'c', muc:3, hp:[13,22], tang:6, st:'u', ng:['cntt','toan','nn-anh','nong','thuy','supham'] },
{ m:'dh-tng', t:'Đại học Tây Nguyên', tinh:'Đắk Lắk', loai:'c', muc:3, hp:[13,22], tang:6, st:'u', ng:['nong','nncn','cnsh','thuy','supham','toan','cntt','nn-anh','moitruong'] }
);
window.TRUONG.push(
{ m:'dhu', t:'Đại học Duy Tân', t2:'DTU', tinh:'Đà Nẵng', loai:'t', muc:2, hp:[55,85], tang:8, st:'u', ng:['cntt','ktpm','khdl','ai','yk','duoc','dh','rhm','xd','kientruc','qtkd','mkt','nn-anh','dulich','ks','luat'] },
{ m:'donga', t:'Đại học Đông Á', tinh:'Đà Nẵng', loai:'t', muc:2, hp:[45,70], tang:8, st:'u', ng:['cntt','ktpm','yk','duoc','dh','qtkd','mkt','dulich','ks','nn-anh'] },
{ m:'ctut', t:'ĐH Kỹ thuật - Công nghệ Cần Thơ', t2:'CTUT', tinh:'Cần Thơ', loai:'c', muc:2, hp:[16,26], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','tp','cnsh','thuy'] },
{ m:'ou-hcm', t:'Đại học Mở TP.HCM', t2:'OU', tinh:'TP.HCM', loai:'c', muc:2, hp:[18,30], tang:6, st:'u', ng:['cntt','ktpm','tcnh','kt','luat','nn-anh','qtkd','xd'] },
{ m:'ufm', t:'ĐH Tài chính - Marketing', t2:'UFM', tinh:'TP.HCM', loai:'c', muc:2, hp:[18,28], tang:7, st:'u', ng:['tcnh','kt','ktct','mkt','cntt','qtkd','nn-anh'] }
);
window.TRUONG.push(
{ m:'hutech', t:'ĐH Công nghệ TP.HCM', t2:'HUTECH', tinh:'TP.HCM', loai:'t', muc:2, hp:[55,85], tang:8, st:'u', ng:['cntt','ktpm','khdl','ai','dt','tdh','ck','oto','xd','kientruc','qtkd','mkt','kt','tcnh','nn-anh','duoc','dh'] },
{ m:'ntt', t:'ĐH Nguyễn Tất Thành', t2:'NTT', tinh:'TP.HCM', loai:'t', muc:2, hp:[50,75], tang:8, st:'u', ng:['cntt','ktpm','khdl','dt','tdh','ck','oto','xd','yk','duoc','dh','qtkd','mkt','nn-anh','dulich','ks'] },
{ m:'hiu', t:'ĐH Quốc tế Hồng Bàng', t2:'HIU', tinh:'TP.HCM', loai:'t', muc:2, hp:[55,80], tang:8, st:'u', ng:['yk','duoc','dh','rhm','tbyt','cntt','ktpm','qtkd','mkt','nn-anh'] },
{ m:'uef', t:'ĐH Kinh tế - Tài chính', t2:'UEF', tinh:'TP.HCM', loai:'t', muc:2, hp:[55,85], tang:8, st:'u', ng:['cntt','ktpm','qtkd','mkt','tcnh','kt','nn-anh','nn-nhat','nn-trung','dulich','ks','pr','tkdq','qhqt'] },
{ m:'hoasen', t:'Đại học Hoa Sen', tinh:'TP.HCM', loai:'t', muc:2, hp:[55,80], tang:7, st:'u', ng:['cntt','ktpm','qtkd','mkt','dulich','ks','nn-anh','tkdq','dtvt','noithat'] }
);
window.TRUONG.push(
{ m:'vanhien', t:'Đại học Văn Hiến', tinh:'TP.HCM', loai:'t', muc:2, hp:[35,55], tang:7, st:'u', ng:['cntt','duoc','dh','qtkd','mkt','luat','nn-anh','tamly','dulich','ks'] },
{ m:'mdu', t:'ĐH Công nghệ Miền Đông', t2:'MTU', tinh:'TP.HCM', loai:'t', muc:2, hp:[45,65], tang:8, st:'u', ng:['cntt','ktpm','ai','robot','dt','tdh','qtkd','nn-anh','nn-nhat','nn-trung'] },
{ m:'bdu', t:'Đại học Bình Dương', t2:'BDU', tinh:'Bình Dương', loai:'t', muc:2, hp:[40,60], tang:7, st:'u', ng:['cntt','ktpm','qtkd','duoc','dh','nn-anh','kt'] },
{ m:'dhoa', t:'Đại học Hòa Bình', tinh:'Hòa Bình', loai:'t', muc:2, hp:[50,70], tang:8, st:'u', ng:['cntt','ktpm','yk','duoc','dh','qtkd','nn-anh','tdh'] },
{ m:'agu', t:'Đại học An Giang', t2:'AGU', tinh:'An Giang', loai:'c', muc:2, hp:[14,24], tang:6, st:'u', ng:['cntt','supham','toan','nn-anh','nong','thuy','kt','qtkd','nn-trung','moitruong'] }
);
window.TRUONG.push(
{ m:'dainam', t:'Đại học Đại Nam', tinh:'Hà Nội', loai:'t', muc:2, hp:[50,75], tang:7, st:'u', ng:['cntt','ktpm','qtkd','mkt','luat','nn-anh','nn-trung','kt','xd'] },
{ m:'blu', t:'Đại học Bạc Liêu', tinh:'Bạc Liêu', loai:'c', muc:3, hp:[13,22], tang:6, st:'u', ng:['cntt','nn-anh','nong','thuy','tscn','kt','qtkd','supham'] },
{ m:'tvu', t:'Đại học Trà Vinh', tinh:'Trà Vinh', loai:'c', muc:3, hp:[13,22], tang:6, st:'u', ng:['cntt','nn-anh','nong','thuy','tscn','kt','qtkd','supham'] }
);

/* ==== bo sung: he thong DH Da Nang + truong tai Da Nang ==== */
window.TRUONG.push(
{ m:'dds', t:'ĐH Sư phạm - ĐH Đà Nẵng', t2:'UED', tinh:'Đà Nẵng', loai:'c', muc:2, hp:[14,24], tang:6, st:'u', ng:['supham','gdhoc','stem','tamly','toan','ly','hoa','sinh','nn-anh','xh','gdmn','gdso'] },
{ m:'ddf', t:'ĐH Ngoại ngữ - ĐH Đà Nẵng', t2:'UFL', tinh:'Đà Nẵng', loai:'c', muc:2, hp:[16,26], tang:6, st:'u', ng:['nn-anh','nn-nhat','nn-trung','nn-han','nn-phap','nn-duc','qhqt','supham'] },
{ m:'utd', t:'ĐH Kỹ thuật - ĐH Đà Nẵng', t2:'UTE-UD', tinh:'Đà Nẵng', loai:'c', muc:2, hp:[18,28], tang:7, st:'u', ng:['cntt','ktpm','khdl','dt','tdh','ck','oto','xd','robot','iot','nltt','bd'] }
);
window.TRUONG.push(
{ m:'ktd', t:'Đại học Kiến trúc Đà Nẵng', t2:'KTD', tinh:'Đà Nẵng', loai:'c', muc:2, hp:[18,30], tang:7, st:'u', ng:['kientruc','noithat','canhquan','xd','dtvt'] },
{ m:'dtt', t:'ĐH Thể dục Thể thao Đà Nẵng', t2:'TTD', tinh:'Đà Nẵng', loai:'c', muc:2, hp:[12,20], tang:5, st:'u', ng:['thethao'] },
{ m:'ddy', t:'Khoa Y Dược - ĐH Đà Nẵng', t2:'DDY', tinh:'Đà Nẵng', loai:'c', muc:2, hp:[30,48], tang:8, st:'u', ng:['yk','duoc','dh','rhm'] },
{ m:'dda', t:'ĐH Công nghệ Đông Á', t2:'DDA', tinh:'Đà Nẵng', loai:'t', muc:2, hp:[45,70], tang:8, st:'u', ng:['cntt','ktpm','khdl','ai','robot','dt','tdh','qtkd','nn-anh','nn-nhat'] }
);

/* ==== bo sung: phu khap cac tinh - sinh boi scripts/them-truong-duche.js ==== */
window.TRUONG.push(
{ m:'mts', t:'Học viện Kỹ thuật Quân sự', tinh:'Hà Nội', loai:'c', muc:1, hp:[16,26], tang:6, st:'u', ng:['anninh','tdh','dt','cntt','ck','xd','hatnhan','robot'] },
{ m:'mqy', t:'Học viện Quân y', tinh:'Hà Nội', loai:'c', muc:1, hp:[18,28], tang:6, st:'u', ng:['yk','duoc','dh','rhm'] },
{ m:'hcqg', t:'Học viện Hành chính Quốc gia', tinh:'Hà Nội', loai:'c', muc:1, hp:[16,26], tang:6, st:'u', ng:['luat','hcc'] },
{ m:'hvtc', t:'Học viện Tài chính', tinh:'Hà Nội', loai:'c', muc:1, hp:[20,32], tang:7, st:'u', ng:['tcnh','kt','ktct','qtkd','tkdq','fintech'] },
{ m:'ngoai-giao', t:'Học viện Ngoại giao', tinh:'Hà Nội', loai:'c', muc:1, hp:[20,32], tang:7, st:'u', ng:['nn-anh','nn-phap','nn-duc','nn-trung','nn-han','nn-nhat','qhqt'] },
{ m:'thuongmai', t:'Đại học Thương mại', tinh:'Hà Nội', loai:'c', muc:1, hp:[18,28], tang:7, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'] },
{ m:'hanu', t:'ĐH Hà Nội', tinh:'Hà Nội', loai:'c', muc:1, hp:[18,30], tang:7, st:'u', ng:['nn-anh','nn-phap','nn-duc','nn-trung','nn-han','nn-nhat','qhqt'] },
{ m:'lamnghiep', t:'ĐH Lâm nghiệp', tinh:'Hà Nội', loai:'c', muc:2, hp:[14,24], tang:6, st:'u', ng:['nong','cnsh','thuy','nncn','attp','moitruong'] },
{ m:'vhhn', t:'ĐH Văn hoá Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[14,24], tang:6, st:'u', ng:['tamly','xh','baochi','pr','dulich','ks','nn-anh'] },
{ m:'ktsat', t:'ĐH Kiểm sát Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[18,28], tang:6, st:'u', ng:['luat','hcc'] },
{ m:'toss', t:'ĐH Lao động - Xã hội', tinh:'Hà Nội', loai:'c', muc:2, hp:[14,24], tang:6, st:'u', ng:['tamly','xh','baochi','pr','dulich','ks','nn-anh'] },
{ m:'skda', t:'ĐH Sân khấu - Điện ảnh Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[16,26], tang:6, st:'u', ng:['dtvt','3d','pr','baochi'] },
{ m:'thanglong', t:'ĐH Thăng Long', tinh:'Hà Nội', loai:'t', muc:2, hp:[40,60], tang:7, st:'u', ng:['cntt','ktpm','khdl','ai','dt','tdh'] },
{ m:'thanhdo', t:'ĐH Thành Đô', tinh:'Hà Nội', loai:'t', muc:2, hp:[38,58], tang:7, st:'u', ng:['cntt','ktpm','khdl','ai','dt','tdh'] },
{ m:'phuongdong', t:'ĐH Phương Đông', tinh:'Hà Nội', loai:'t', muc:2, hp:[36,55], tang:7, st:'u', ng:['cntt','ktpm','khdl','ai','dt','tdh'] },
{ m:'kdcn', t:'ĐH Kinh doanh và Công nghệ', tinh:'Hà Nội', loai:'t', muc:2, hp:[36,55], tang:7, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'] },
{ m:'nltn', t:'ĐH Nông Lâm Thái Nguyên', tinh:'Thái Nguyên', loai:'c', muc:2, hp:[14,24], tang:6, st:'u', ng:['nong','cnsh','thuy','nncn','attp','moitruong'] },
{ m:'skn', t:'ĐH Sư phạm Kỹ thuật Nam Định', tinh:'Nam Định', loai:'c', muc:2, hp:[15,25], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'] },
{ m:'hoalu', t:'ĐH Hoa Lư', tinh:'Ninh Bình', loai:'t', muc:2, hp:[35,52], tang:7, st:'u', ng:['yk','duoc','dh','rhm'] },
{ m:'hongduc', t:'ĐH Hồng Đức', tinh:'Thanh Hóa', loai:'t', muc:2, hp:[36,55], tang:7, st:'u', ng:['yk','duoc','dh','rhm'] },
{ m:'quangbinh', t:'ĐH Quảng Bình', tinh:'Quảng Bình', loai:'c', muc:3, hp:[13,22], tang:6, st:'u', ng:['cntt','qtkd','kt','nn-anh','dulich','ks'] },
{ m:'hatinh', t:'ĐH Hà Tĩnh', tinh:'Hà Tĩnh', loai:'c', muc:3, hp:[13,22], tang:6, st:'u', ng:['cntt','qtkd','kt','nn-anh','dulich','ks'] },
{ m:'qtri', t:'ĐH Quảng Trị', tinh:'Quảng Trị', loai:'c', muc:3, hp:[13,22], tang:6, st:'u', ng:['cntt','qtkd','kt','nn-anh','dulich','ks'] },
{ m:'nlhue', t:'ĐH Nông Lâm Huế', tinh:'Huế', loai:'c', muc:2, hp:[14,24], tang:6, st:'u', ng:['nong','cnsh','thuy','nncn','attp','moitruong'] },
{ m:'quangngai', t:'ĐH Quảng Ngãi', tinh:'Quảng Ngãi', loai:'c', muc:3, hp:[13,22], tang:6, st:'u', ng:['cntt','qtkd','kt','nn-anh','dulich','ks'] },
{ m:'gialai', t:'ĐH Gia Lai', tinh:'Gia Lai', loai:'c', muc:3, hp:[13,22], tang:6, st:'u', ng:['cntt','qtkd','kt','nn-anh','dulich','ks'] },
{ m:'yersin', t:'ĐH Yersin Đà Lạt', tinh:'Lâm Đồng', loai:'t', muc:2, hp:[38,58], tang:7, st:'u', ng:['yk','duoc','dh','rhm'] },
{ m:'dongnai', t:'ĐH Đồng Nai', tinh:'Đồng Nai', loai:'c', muc:3, hp:[13,22], tang:6, st:'u', ng:['cntt','qtkd','kt','nn-anh','dulich','ks'] },
{ m:'brvt', t:'ĐH Bà Rịa - Vũng Tàu', tinh:'Bà Rịa - Vũng Tàu', loai:'t', muc:2, hp:[36,55], tang:7, st:'u', ng:['cntt','qtkd','kt','nn-anh','dulich','ks'] },
{ m:'vietduc', t:'ĐH Việt Đức', tinh:'Bình Dương', loai:'t', muc:2, hp:[45,68], tang:7, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'] },
{ m:'ussh-hcm', t:'ĐH Khoa học Xã hội và Nhân văn - ĐHQG TP.HCM', tinh:'TP.HCM', loai:'c', muc:1, hp:[20,30], tang:7, st:'u', ng:['tamly','xh','baochi','pr','dulich','ks','nn-anh'] },
{ m:'iq', t:'ĐH Quốc tế - ĐHQG TP.HCM', tinh:'TP.HCM', loai:'c', muc:1, hp:[24,38], tang:8, st:'u', ng:['cntt','ktpm','khdl','ai','dt','tdh'] },
{ m:'dch', t:'ĐH Công nghiệp TP.HCM', tinh:'TP.HCM', loai:'c', muc:1, hp:[18,28], tang:7, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'] },
{ m:'hlu-hcm', t:'ĐH Luật TP.HCM', tinh:'TP.HCM', loai:'c', muc:1, hp:[20,32], tang:7, st:'u', ng:['luat','hcc'] },
{ m:'pnt', t:'ĐH Y khoa Phạm Ngọc Thạch', tinh:'TP.HCM', loai:'c', muc:1, hp:[36,55], tang:8, st:'u', ng:['yk','duoc','dh','rhm'] },
{ m:'huflit', t:'ĐH Ngoại ngữ - Tin học', tinh:'TP.HCM', loai:'t', muc:2, hp:[45,68], tang:7, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'] },
{ m:'sgu', t:'ĐH Sài Gòn', tinh:'TP.HCM', loai:'c', muc:2, hp:[16,26], tang:6, st:'u', ng:['supham','gdhoc','toan','ly','hoa','sinh','nn-anh','xh'] },
{ m:'csg', t:'ĐH Công nghệ Sài Gòn', tinh:'TP.HCM', loai:'t', muc:2, hp:[40,60], tang:7, st:'u', ng:['cntt','ktpm','khdl','ai','dt','tdh'] },
{ m:'tdtt-hcm', t:'ĐH Thể dục Thể thao TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[12,20], tang:5, st:'u', ng:['thethao'] },
{ m:'mt-hcm', t:'ĐH Mỹ thuật TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[16,26], tang:5, st:'u', ng:['kientruc','noithat','dtvt','3d'] },
{ m:'amnhac-hcm', t:'ĐH Âm nhạc TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[18,28], tang:5, st:'u', ng:['kientruc','noithat','dtvt','3d'] },
{ m:'gdinh', t:'ĐH Gia Định', tinh:'TP.HCM', loai:'t', muc:2, hp:[40,60], tang:7, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'] },
{ m:'tiengiang', t:'ĐH Tiền Giang', tinh:'Tiền Giang', loai:'c', muc:3, hp:[13,22], tang:6, st:'u', ng:['cntt','qtkd','kt','nn-anh','dulich','ks'] },
{ m:'bentre', t:'ĐH Bến Tre', tinh:'Bến Tre', loai:'c', muc:3, hp:[13,22], tang:6, st:'u', ng:['cntt','qtkd','kt','nn-anh','dulich','ks'] },
{ m:'dongthap', t:'ĐH Đồng Tháp', tinh:'Đồng Tháp', loai:'c', muc:3, hp:[13,22], tang:6, st:'u', ng:['cntt','qtkd','kt','nn-anh','dulich','ks'] },
{ m:'tayo', t:'ĐH Tây Đô', tinh:'Cần Thơ', loai:'t', muc:2, hp:[38,58], tang:7, st:'u', ng:['yk','duoc','dh','rhm'] },
{ m:'namct', t:'ĐH Nam Cần Thơ', tinh:'Cần Thơ', loai:'t', muc:2, hp:[36,55], tang:7, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'] },
{ m:'dienbien', t:'ĐH Điện Biên', tinh:'Điện Biên', loai:'c', muc:3, hp:[12,20], tang:5, st:'u', ng:['cntt','qtkd','kt','nn-anh','dulich','ks'] },
{ m:'taybac', t:'ĐH Tây Bắc', tinh:'Sơn La', loai:'c', muc:3, hp:[12,20], tang:5, st:'u', ng:['cntt','qtkd','kt','nn-anh','dulich','ks'] }
);

/* ==== phu toan canh tu danh muc tuyensinh247 - scripts/them-toan-canh.js ==== */
window.TRUONG.push(
{ m:'sdu', t:'Đại học Sao Đỏ', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'tdd', t:'Đại học Thanh Đô', tinh:'Chưa rõ', loai:'t', muc:3, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'vps', t:'Đại học Tran Dai Nghia', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dbg', t:'Đại học Nông Lâm Bắc Giang', tinh:'Bắc Giang', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['nong','cnsh','thuy','nncn','attp','moitruong'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dfa', t:'Đại học Tài chính Quan trị Kinh Doanh', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dkq', t:'Đại học Tài chính Ke Toan', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dmt', t:'Đại học Tài nguyên Và Môi trường Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'anh', t:'Học viện An ninh Nhân dân', tinh:'Chưa rõ', loai:'c', muc:1, hp:[13,24], tang:6, st:'u', ng:['luat','hcc','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'bps', t:'Học viện Biên phòng', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['luat','hcc','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'bph', t:'Học viện Biên phòng', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['luat','hcc','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'tgc', t:'Học viện Bao Chi Tuyen Truyen', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'has', t:'Học viện Chính trị', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['luat','hcc','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'bvs', t:'Học viện Công nghệ Buu Chinh Viện Thong Phia Nam', tinh:'Chưa rõ', loai:'c', muc:1, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'hch', t:'Học viện Hanh Chinh Quoc Gia Phia Bắc', tinh:'Chưa rõ', loai:'c', muc:1, hp:[13,24], tang:6, st:'u', ng:['luat','hcc','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'hcs', t:'Học viện Hanh Chinh Quoc Gia Phia Nam', tinh:'Chưa rõ', loai:'c', muc:1, hp:[13,24], tang:6, st:'u', ng:['luat','hcc','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'hqs', t:'Học viện Hải Quan', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'hqh', t:'Học viện Hải Quan', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'hes', t:'Học viện Hậu cần', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'heh', t:'Học viện Hậu cần', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'dnh', t:'Học viện Khoa học Quân sự Hệ Dân sự Kv Mien Bắc', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'dns', t:'Học viện Khoa học Quân sự Hệ Dân sự Kv Mien Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'nqh', t:'Học viện Khoa học Quân sự', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'nqs', t:'Học viện Khoa học Quân sự', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'kqh', t:'Học viện Kỹ thuật Quân sự', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'kqs', t:'Học viện Kỹ thuật Quân sự', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'dqs', t:'Học viện Kỹ thuật Quân sự Hệ Dân sự Kv Mien Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'dqh', t:'Học viện Kỹ thuật Quân sự Hệ Dân sự Kv Mien Bắc', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'kma', t:'Học viện Kỹ thuật Mat Ma', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'hqt', t:'Học viện Ngoai Giao', tinh:'Chưa rõ', loai:'c', muc:1, hp:[13,24], tang:6, st:'u', ng:['nn-anh','nn-phap','nn-duc','nn-trung','nn-han','nn-nhat','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'kps', t:'Học viện Phòng Khong Không quân', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'pkh', t:'Học viện Phòng Khong Không quân', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'dyh', t:'Học viện Quân Y Hệ Dân sự Kv Mien Bắc', tinh:'Chưa rõ', loai:'c', muc:1, hp:[26,45], tang:6, st:'u', ng:['yk','duoc','dh','rhm'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'yqh', t:'Học viện Quân Y', tinh:'Chưa rõ', loai:'c', muc:1, hp:[26,45], tang:6, st:'u', ng:['yk','duoc','dh','rhm'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'yqs', t:'Học viện Quân Y', tinh:'Chưa rõ', loai:'c', muc:1, hp:[26,45], tang:6, st:'u', ng:['yk','duoc','dh','rhm'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'dys', t:'Học viện Quân Y Hệ Dân sự Kv Mien Nam', tinh:'Chưa rõ', loai:'c', muc:1, hp:[26,45], tang:6, st:'u', ng:['yk','duoc','dh','rhm'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'hvq', t:'Học viện Quan Ly Giáo dục', tinh:'Chưa rõ', loai:'c', muc:1, hp:[13,24], tang:6, st:'u', ng:['supham','gdhoc','toan','ly','hoa','sinh','nn-anh','xh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'htc', t:'Học viện Tài chính', tinh:'Chưa rõ', loai:'c', muc:1, hp:[13,24], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'hyd', t:'Học viện Y Dược học Co Truyen Viet Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[26,45], tang:6, st:'u', ng:['yk','duoc','dh','rhm'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'hva', t:'Học viện Âm nhạc Huế', tinh:'Huế', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kientruc','dtvt','noithat','3d'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'dtc', t:'Đại học Công nghệ Thong Tin Đại học Thái Nguyên', tinh:'Thái Nguyên', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','khdl','ai','dt','tdh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Thái Nguyên.' },
{ m:'dhd', t:'Khoa Du lịch Đại học Huế', tinh:'Huế', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['dulich','ks','nn-anh','qtkd'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Huế.' },
{ m:'dhc', t:'Khoa Giáo dục The Chat Đại học Huế', tinh:'Huế', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['supham','gdhoc','toan','ly','hoa','sinh','nn-anh','xh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Huế.' },
{ m:'qsk', t:'Đại học Kinh tế Luật Đại học Quốc gia TP.HCM', tinh:'TP.HCM', loai:'c', muc:1, hp:[17,30], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Quốc gia TP.HCM.' },
{ m:'qhl', t:'Khoa Luật Đại học Quốc gia Hà Nội', tinh:'Hà Nội', loai:'t', muc:1, hp:[36,75], tang:8, st:'u', ng:['luat','hcc','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Quốc gia Hà Nội.' },
{ m:'dtf', t:'Khoa Ngoại ngữ Đại học Thái Nguyên', tinh:'Thái Nguyên', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['nn-anh','nn-phap','nn-duc','nn-trung','nn-han','nn-nhat','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Thái Nguyên.' },
{ m:'qhq', t:'Khoa Quốc tế Đại học Quốc gia Hà Nội', tinh:'Hà Nội', loai:'c', muc:1, hp:[17,30], tang:6, st:'u', ng:['tamly','xh','baochi','pr','nn-anh','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Quốc gia Hà Nội.' },
{ m:'qh1', t:'Khoa Sư phạm Đại học Quốc gia Hà Nội', tinh:'Hà Nội', loai:'c', muc:1, hp:[17,30], tang:6, st:'u', ng:['supham','gdhoc','toan','ly','hoa','sinh','nn-anh','xh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Quốc gia Hà Nội.' },
{ m:'nvs', t:'Nhac Viện TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dhq', t:'Phan Hieu Đại học Huế Tai Quảng Trị', tinh:'Huế', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Huế.' },
{ m:'ddp', t:'Phan Hieu Đại học Đà Nẵng Tai Kon Tum', tinh:'Đà Nẵng', loai:'c', muc:3, hp:[17,30], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Đà Nẵng.' },
{ m:'snh', t:'Truong Si Quan Cong Binh', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'sns', t:'Truong Si Quan Cong Binh', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'kgs', t:'Truong Si Quan Không quân', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'kgh', t:'Truong Si Quan Không quân', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'lah', t:'Truong Si Quan lực quan 1', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'lbh', t:'Truong Si Quan lực quan 2 Đại học nguyên Huế', tinh:'Huế', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'pbh', t:'Truong Si Quan Phao Binh', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'pbs', t:'Truong Si Quan Phao Binh', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'hgh', t:'Truong Si Quan Phòng Hoa Kv Mien Bắc', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'hgs', t:'Truong Si Quan Phòng Hoa Kv Mien Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'tts', t:'Truong Si Quan Thong Tin', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'tth', t:'Truong Si Quan Thong Tin', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dcs', t:'Truong Si Quan Dac Cong Kv Mien Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'tgh', t:'Truong Si Quan Tang Thiet Giap Kv Mien Bắc', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'tgs', t:'Truong Si Quan Tang Thiet Giap Kv Mien Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dts', t:'Daihoc Sư phạm Đại học Thái Nguyên', tinh:'Thái Nguyên', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['supham','gdhoc','toan','ly','hoa','sinh','nn-anh','xh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Thái Nguyên.' },
{ m:'ans', t:'Đại học An ninh Nhân dân', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['luat','hcc','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'dbv', t:'Đại học Bà Rịa - Vũng Tàu', tinh:'Bà Rịa - Vũng Tàu', loai:'t', muc:3, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dms', t:'Đại học Tài chính Marketing', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dca', t:'Đại học Chu văn An', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'ddm', t:'Đại học Công nghiệp Quảng Ninh', tinh:'Quảng Ninh', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'hui', t:'Đại học Công nghiệp TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'qhi', t:'Đại học Công nghệ Đại học Quốc gia Hà Nội', tinh:'Hà Nội', loai:'c', muc:1, hp:[17,30], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Quốc gia Hà Nội.' },
{ m:'dsg', t:'Đại học Công nghệ Sai Gon', tinh:'TP.HCM', loai:'t', muc:2, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dcg', t:'Đại học Công nghệ Thong Tin Gia Định', tinh:'Chưa rõ', loai:'t', muc:3, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','khdl','ai','dt','tdh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dvx', t:'Đại học Công nghệ văn Xuan', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','khdl','ai','dt','tdh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'lda', t:'Đại học Cong Doan', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'css', t:'Đại học Cảnh sát Nhan Dan', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['luat','hcc','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'dcl', t:'Đại học Cuu Long', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dtv', t:'Đại học Dân lập Luong The Vinh', tinh:'Chưa rõ', loai:'t', muc:3, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dpx', t:'Đại học Dân lập Phu Xuan', tinh:'Chưa rõ', loai:'t', muc:3, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dpd', t:'Đại học Dân lập Phuong Dong', tinh:'Chưa rõ', loai:'t', muc:3, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'ddd', t:'Đại học Dân lập Dong Do', tinh:'Chưa rõ', loai:'t', muc:3, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dkh', t:'Đại học Duoc Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[26,45], tang:6, st:'u', ng:['yk','duoc','dh','rhm'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'gha', t:'Đại học Giao thông Vận tải Co So Phia Bắc', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'gsa', t:'Đại học Giao thông Vận tải Co So Phia Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'gts', t:'Đại học Giao thông Vận tải TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dnb', t:'Đại học Hoa Lu Ninh Bình', tinh:'Ninh Bình', loai:'t', muc:3, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'nhf', t:'Đại học Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'hht', t:'Đại học Ha Tỉnh', tinh:'Hà Tĩnh', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'thv', t:'Đại học Hung Vương', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'thp', t:'Đại học Hải Phòng', tinh:'Hải Phòng', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'hdt', t:'Đại học Hong dục', tinh:'Chưa rõ', loai:'t', muc:3, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dht', t:'Đại học Khoa học Đại học Huế', tinh:'Huế', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Huế.' },
{ m:'dtz', t:'Đại học Khoa học Đại học Thái Nguyên', tinh:'Thái Nguyên', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Thái Nguyên.' },
{ m:'qsx', t:'Đại học Khoa học Xã hội Và Nhân văn Đại học Quốc gia TP.HCM', tinh:'TP.HCM', loai:'c', muc:1, hp:[17,30], tang:6, st:'u', ng:['tamly','xh','baochi','pr','nn-anh','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Quốc gia TP.HCM.' },
{ m:'dqk', t:'Đại học Kinh Doanh Và Công nghệ Hà Nội', tinh:'Hà Nội', loai:'t', muc:2, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dhk', t:'Đại học Kinh tế Đại học Huế', tinh:'Huế', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Huế.' },
{ m:'qhe', t:'Đại học Kinh tế Đại học Quốc gia Hà Nội', tinh:'Hà Nội', loai:'c', muc:1, hp:[17,30], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Quốc gia Hà Nội.' },
{ m:'ktc', t:'Đại học Kinh tế Tài chính TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dla', t:'Đại học Kinh tế Công nghiệp Long An', tinh:'Long An', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dkk', t:'Đại học Kinh tế Kỹ thuật Công nghiệp', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'ksa', t:'Đại học Kinh tế TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dte', t:'Đại học Kinh tế Quan trị Kinh Doanh Đại học Thái Nguyên', tinh:'Thái Nguyên', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Thái Nguyên.' },
{ m:'kts', t:'Đại học Kiến trúc TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['kientruc','dtvt','noithat','3d'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dkc', t:'Đại học Công nghệ TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dtk', t:'Đại học Kỹ thuật Công nghiệp Đại học Thái Nguyên', tinh:'Thái Nguyên', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Thái Nguyên.' },
{ m:'dky', t:'Đại học Kỹ thuật Y tế Hải Dương', tinh:'Chưa rõ', loai:'c', muc:3, hp:[26,45], tang:6, st:'u', ng:['yk','duoc','dh','rhm'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dlx', t:'Đại học Lao động Xã hội Co So Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['tamly','xh','baochi','pr','nn-anh','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dls', t:'Đại học Lao động Xã hội Co So Phia Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['tamly','xh','baochi','pr','nn-anh','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'lps', t:'Đại học Luật TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['luat','hcc','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'lnh', t:'Đại học Lam nghiệp Co So 1', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['nong','cnsh','thuy','nncn','attp','moitruong'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dlh', t:'Đại học Lac Hong', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'mtc', t:'Đại học Mỹ thuật Công nghiệp', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'mth', t:'Đại học Mỹ thuật Viet Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kientruc','dtvt','noithat','3d'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'mda', t:'Đại học Mo Dia Chat', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dhn', t:'Đại học Nghệ thuật Đại học Huế', tinh:'Huế', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kientruc','dtvt','noithat','3d'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Huế.' },
{ m:'dnt', t:'Đại học Ngoại ngữ Tin học TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['nn-anh','nn-phap','nn-duc','nn-trung','nn-han','nn-nhat','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dhf', t:'Đại học Ngoại ngữ Đại học Huế', tinh:'Huế', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['nn-anh','nn-phap','nn-duc','nn-trung','nn-han','nn-nhat','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Huế.' },
{ m:'nts', t:'Đại học Ngoại thương Phia Nam', tinh:'Chưa rõ', loai:'c', muc:1, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'ntu', t:'Đại học nguyên Trai', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'nhs', t:'Đại học Ngân hàng TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'tsb', t:'Đại học Nha Trang Kv Mien Bắc', tinh:'Khánh Hòa', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'tss', t:'Đại học Nha Trang Kv Mien Nam', tinh:'Khánh Hòa', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dhl', t:'Đại học Nông Lâm Đại học Huế', tinh:'Huế', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['nong','cnsh','thuy','nncn','attp','moitruong'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Huế.' },
{ m:'dtn', t:'Đại học Nông Lâm Đại học Thái Nguyên', tinh:'Thái Nguyên', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['nong','cnsh','thuy','nncn','attp','moitruong'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Thái Nguyên.' },
{ m:'nnh', t:'Đại học Nong nghiệp Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['nong','cnsh','thuy','nncn','attp','moitruong'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dpc', t:'Đại học Phan Châu Trinh', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'pch', t:'Đại học Phòng Chay Chua chay Phia Bắc', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'pcs', t:'Đại học Phòng Chay Chua chay Phia Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dpq', t:'Đại học Pham văn Dong', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dqt', t:'Đại học Quang Trung', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dqb', t:'Đại học Quảng Bình', tinh:'Quảng Bình', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'qsq', t:'Đại học Quốc tế Đại học Quốc gia TP.HCM', tinh:'TP.HCM', loai:'c', muc:1, hp:[17,30], tang:6, st:'u', ng:['tamly','xh','baochi','pr','nn-anh','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Quốc gia TP.HCM.' },
{ m:'dbh', t:'Đại học Quốc tế Bắc Ha', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['tamly','xh','baochi','pr','nn-anh','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'ttq', t:'Đại học Quốc tế Sai Gon', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['tamly','xh','baochi','pr','nn-anh','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'rhm', t:'Đại học Rang Ham Mat', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'sgd', t:'Đại học Sai Gon', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'skd', t:'Đại học Sân khấu Điện ảnh', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kientruc','dtvt','noithat','3d'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dhs', t:'Đại học Sư phạm Đại học Huế', tinh:'Huế', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['supham','gdhoc','toan','ly','hoa','sinh','nn-anh','xh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Huế.' },
{ m:'sp2', t:'Đại học Sư phạm Hà Nội 2', tinh:'Hà Nội', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['supham','gdhoc','toan','ly','hoa','sinh','nn-anh','xh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'skh', t:'Đại học Sư phạm Kỹ thuật Hưng Yên', tinh:'Hưng Yên', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'skv', t:'Đại học Sư phạm Kỹ thuật Vinh', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'sts', t:'Đại học Sư phạm The Ducthe Thao TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['supham','gdhoc','toan','ly','hoa','sinh','nn-anh','xh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'sps', t:'Đại học Sư phạm TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['supham','gdhoc','toan','ly','hoa','sinh','nn-anh','xh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'tls', t:'Đại học Thủy lợi Co So 2', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dta', t:'Đại học thành Tay', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'tbd', t:'Đại học Thai Bình Dương', tinh:'Bình Dương', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dtl', t:'Đại học Thắng Long', tinh:'Chưa rõ', loai:'t', muc:3, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'tma', t:'Đại học Thuong mại', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'tds', t:'Đại học Thể dục Thể thao TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['thethao'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'ttg', t:'Đại học Tiền Giang', tinh:'Tiền Giang', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'ttb', t:'Đại học Tay Bắc', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dtd', t:'Đại học Tay Do', tinh:'Chưa rõ', loai:'t', muc:3, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dcq', t:'Đại học Công nghệ Và Quan Ly Hữu Nghi', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','khdl','ai','dt','tdh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'tdv', t:'Đại học Vinh', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'vgu', t:'Đại học Viet dục', tinh:'Chưa rõ', loai:'t', muc:3, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'vtt', t:'Đại học Vo Truong Toan', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'zns', t:'Đại học Văn hoá Nghệ thuật Quân đội Mien Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kientruc','dtvt','noithat','3d'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'znh', t:'Đại học Văn hoá Nghệ thuật Quân đội Mien Bắc', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kientruc','dtvt','noithat','3d'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'vhh', t:'Đại học Văn hoá Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['tamly','xh','baochi','pr','nn-anh','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'vhs', t:'Đại học Văn hoá TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['tamly','xh','baochi','pr','nn-anh','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dhy', t:'Đại học Y Dược Đại học Huế', tinh:'Huế', loai:'c', muc:3, hp:[26,45], tang:6, st:'u', ng:['yk','duoc','dh','rhm'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Huế.' },
{ m:'dty', t:'Đại học Y Dược Đại học Thái Nguyên', tinh:'Thái Nguyên', loai:'c', muc:3, hp:[26,45], tang:6, st:'u', ng:['yk','duoc','dh','rhm'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Thái Nguyên.' },
{ m:'yct', t:'Đại học Y Dược Cần Thơ', tinh:'Cần Thơ', loai:'c', muc:3, hp:[26,45], tang:6, st:'u', ng:['yk','duoc','dh','rhm'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'yds', t:'Đại học Y Dược TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[26,45], tang:6, st:'u', ng:['yk','duoc','dh','rhm'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'ypb', t:'Đại học Y Hải Phòng', tinh:'Hải Phòng', loai:'c', muc:3, hp:[26,45], tang:6, st:'u', ng:['yk','duoc','dh','rhm'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'tys', t:'Đại học Y Khoa Pham Ngoc Thach', tinh:'Chưa rõ', loai:'c', muc:3, hp:[26,45], tang:6, st:'u', ng:['yk','duoc','dh','rhm'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'ytb', t:'Đại học Y Thái Bình', tinh:'Thái Bình', loai:'c', muc:3, hp:[26,45], tang:6, st:'u', ng:['yk','duoc','dh','rhm'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'ytc', t:'Đại học Y tế Cong cong', tinh:'Chưa rõ', loai:'c', muc:3, hp:[26,45], tang:6, st:'u', ng:['yk','duoc','dh','rhm'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dyd', t:'Đại học Yersin Đà Lạt', tinh:'Lâm Đồng', loai:'t', muc:3, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'ydd', t:'Đại học Dieu Dương Nam Định', tinh:'Nam Định', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'tdl', t:'Đại học Đà Lạt', tinh:'Lâm Đồng', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dad', t:'Đại học Đông Á', tinh:'Chưa rõ', loai:'t', muc:3, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'spd', t:'Đại học Đồng Tháp', tinh:'Đồng Tháp', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'tdm', t:'Đại học Thu Dau Mot', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'vui', t:'Đại học Công nghiệp Viet trị', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'qsy', t:'Đại học Quốc gia TP.HCM Khoa Y', tinh:'TP.HCM', loai:'c', muc:1, hp:[17,30], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Quốc gia TP.HCM.' },
{ m:'ttu', t:'Dh Tan Tao', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'hfh', t:'Học viện Hậu cần Hệ Dân sự Mien Bắc', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'dha', t:'Khoa Luật Đại học Huế', tinh:'Huế', loai:'t', muc:3, hp:[36,75], tang:8, st:'u', ng:['luat','hcc','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Huế.' },
{ m:'dkb', t:'Đại học Kinh tế Kỹ thuật Bình Dương', tinh:'Bình Dương', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dnu', t:'Đại học Dong Nai', tinh:'Đồng Nai', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dtm', t:'Dh Tài nguyên Môi trường TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'qhy', t:'Khoa Y Dược Dh Qghn', tinh:'Chưa rõ', loai:'c', muc:3, hp:[26,45], tang:6, st:'u', ng:['yk','duoc','dh','rhm'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'mtu', t:'Đại học Xây dựng Mien Tay', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'lch', t:'Đại học Chính trị Phia Bắc', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['luat','hcc','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'fbu', t:'Đại học Tài chính Ngân hàng Hà Nội', tinh:'Hà Nội', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dct', t:'Đại học Công nghiệp Thực phẩm Tp Hcm', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'xdt', t:'Đại học Xây dựng Mien Trung', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dtq', t:'Khoa Quốc tế Đại học Thái Nguyên', tinh:'Thái Nguyên', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['tamly','xh','baochi','pr','nn-anh','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc Đại học Thái Nguyên.' },
{ m:'dnv', t:'Đại học Nội Vu', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'hcp', t:'Học viện Chinh Sach Và Phat Trien', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'dkt', t:'Đại học Kinh tế Kỹ thuật Hải Dương', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'vhd', t:'Đại học Công nghiệp Viet Hung', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dtb', t:'Đại học Thái Bình', tinh:'Thái Bình', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'zph', t:'Đại học Tran Dai Nghia Hệ Dân sự Khu Vuc Phia Bắc', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dcd', t:'Đại học Công nghệ Dong Nai', tinh:'Đồng Nai', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'lcs', t:'Đại học Chính trị Thi O Phia Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['luat','hcc','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'vph', t:'Đại học Tran Dai Nghia', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dsd', t:'Đại học Sân khấu Điện ảnh TP.HCM', tinh:'TP.HCM', loai:'c', muc:2, hp:[17,30], tang:6, st:'u', ng:['kientruc','dtvt','noithat','3d'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'zps', t:'Đại học Tran Dai Nghia Hệ Dân sự Khu Vuc Phia Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'hfs', t:'Học viện Hậu cần Mien Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'dpt', t:'Đại học Phan Thiết', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'ddb', t:'Đại học thành Dong', tinh:'Chưa rõ', loai:'t', muc:3, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'ykv', t:'Đại học Y Khoa Vinh', tinh:'Chưa rõ', loai:'c', muc:3, hp:[26,45], tang:6, st:'u', ng:['yk','duoc','dh','rhm'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dvd', t:'Đại học Văn hoá Thể thao Và Du lịch thành Hoa', tinh:'Thanh Hóa', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['thethao'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'nhp', t:'Học viện Ngân hàng Phan Viện Phú Yên', tinh:'Phú Yên', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['kt','tcnh','ktct','qtkd','mkt','tkdq','qtns'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'htn', t:'Học viện thành Thieu Nien Viet Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại. Thuộc hệ quân đội - công an, chỉ tiêu theo quy định riêng.' },
{ m:'pvu', t:'Đại học Dau Khi Viet Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'hcb', t:'Đại học Kỹ thuật Hậu cần Công An Nhan Dan Phia Bắc', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'hcn', t:'Đại học Kỹ thuật Hậu cần Công An Nhan Dan Phia Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','dt','tdh','ck','oto','xd','vt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dlt', t:'Đại học Lao động Xã hội Co So Sơn Tay', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['tamly','xh','baochi','pr','nn-anh','qhqt'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'lns', t:'Đại học Lam nghiệp Co So 2', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['nong','cnsh','thuy','nncn','attp','moitruong'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'kcn', t:'Đại học Khoa học Và Công nghệ Hà Nội', tinh:'Hà Nội', loai:'t', muc:2, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'qhs', t:'Đại học Giáo dục Dh Quốc gia Hà Nội', tinh:'Hà Nội', loai:'c', muc:1, hp:[17,30], tang:6, st:'u', ng:['supham','gdhoc','toan','ly','hoa','sinh','nn-anh','xh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'buv', t:'Đại học Anh Quốc Viet Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'ukb', t:'Đại học Kinh Bắc', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dvb', t:'Đại học Viet Bắc', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dnc', t:'Đại học Nam Cần Thơ', tinh:'Cần Thơ', loai:'t', muc:3, hp:[36,75], tang:8, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'pch1', t:'Đại học Phòng Chay Chua chay Hệ Dân sự Phia Bắc', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'pcs1', t:'Đại học Phòng Chay Chua chay Hệ Dân sự Phia Nam', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' },
{ m:'dvp', t:'Đại học Trung Vương', tinh:'Chưa rõ', loai:'c', muc:3, hp:[13,24], tang:6, st:'u', ng:['cntt','ktpm','qtkd','kt','nn-anh'], ghiChu:'Tên/tỉnh sinh tự danh mục tuyensinh247 — cần rà lại.' }
);
