const pathRev = require("path");
const R = pathRev.join(__dirname, "..");
global.window = global;
global.document = { querySelector: () => null, querySelectorAll: () => [], createElement: () => ({}), addEventListener: () => {} };
["data/tohop.js","data/nhomnganh.js","data/nganh.js","data/truong.js","core.js","data/riasec.js","ui.js"].forEach(f => require(pathRev.join(R,"assets",f)));
const C = window.CN;
let n = 0;
function eq(name, got, exp) {
  if (String(got) !== String(exp)) { console.log("FAIL " + name + " got=" + got + " exp=" + exp); n++; }
  else { console.log("ok   " + name); }
}

eq("tongKhoa 25/8/4", C.tongKhoa(25,8,4).toFixed(3), "112.653");
eq("tongKhoa 18/6/4", C.tongKhoa(18,6,4).toFixed(2), (18*(1+1.06+1.1236+1.191016)).toFixed(2));
eq("tongKhoa 40/9/6", C.tongKhoa(40,9,6).toFixed(3), (40*(1+1.09+1.09**2+1.09**3+1.09**4+1.09**5)).toFixed(3));
const y6 = C.khoangTong({hp:[40,62],tang:9}, "yk");
const y4 = C.khoangTong({hp:[40,62],tang:9}, "cntt");
eq("yk > cntt (6 nam vs 4)", y6[0] > y4[0], true);
eq("ut 24", C.uuTien("KV1",1,24).toFixed(4), (2.75*6/7.5).toFixed(4));
eq("ut 30", C.uuTien("KV1",1,30).toFixed(4), "0.0000");
eq("diem 27", C.diemXet([9,9,9],"KV1",1).toFixed(2), (27+2.75*3/7.5).toFixed(2));
eq("diem 30", C.diemXet([10,10,10],"KV1",1).toFixed(2), "30.00");
eq("loai 2", C.phanLoai(2), "an-toan");
eq("loai 1.9", C.phanLoai(1.9), "vua-suc");
eq("loai -1", C.phanLoai(-1), "vua-suc");
eq("loai -1.1", C.phanLoai(-1.1), "mo-uoc");
eq("soNam kientruc", C.soNam("kientruc"), 5);
eq("soNam duoc", C.soNam("duoc"), 5);
eq("soNam rmh", C.soNam("rhm"), 6);
eq("tenKieu R", C.tenKieu("R"), "Ky thuat");
eq("maHolland 3 ky tu", C.maHolland(C.chamRiasec([4,4,3,4,3,4,4,3,4,3,4,3])).length, 3);
console.log("--- " + (n ? "FAIL " + n : "ALL OK") + " ---");
process.exit(n ? 1 : 0);
