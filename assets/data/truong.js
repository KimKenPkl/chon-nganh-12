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
