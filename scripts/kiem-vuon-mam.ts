/* Kiểm dữ liệu Vườn Mầm (app/lib/vuonMam.ts). Chạy: npm run kiem:vuon-mam */
import { existsSync } from 'fs';
import { join } from 'path';
import { NET_CO_BAN } from '../app/lib/luyenViet';
import { BAI, CAM_XUC, GOC, HINH, LIEN_KET, LINH_VAT, LOP_MN, MAU, VAT, lopTheoNgaySinh, troHomNay } from '../app/lib/vuonMam';
import { STICKER } from '../app/lib/vuonMamTienDo';

let loi = 0;
const kiem = (dk: boolean, msg: string) => {
  if (!dk) {
    loi++;
    console.error('✗', msg);
  }
};

const GOC_REPO = join(__dirname, '..', '..');
/** Ảnh hợp lệ: file tĩnh có thật trong public, id của VAT, "mau:", "hinh:", "cx:". */
const anhHopLe = (x: string) =>
  x.startsWith('/') ? existsSync(join(GOC_REPO, 'public', x)) :
  x.startsWith('mau:') ? !!MAU[x.slice(4)] :
  x.startsWith('hinh:') ? !!HINH[x.slice(5)] :
  x.startsWith('cx:') ? !!CAM_XUC[x.slice(3)] : !!VAT[x];

for (const [k, v] of Object.entries(VAT)) kiem(/^[a-z-]+:.+$/.test(v.anh), `VAT.${k}: khoá ảnh "${v.anh}" phải dạng <chủ đề>:<từ>`);
kiem(anhHopLe(LINH_VAT), `linh vật ${LINH_VAT} không có file`);
for (const l of LOP_MN) kiem(anhHopLe(l.anh), `${l.ten}: ảnh ${l.anh} không có`);
for (const g of GOC) kiem(anhHopLe(g.anh), `góc ${g.ten}: ảnh ${g.anh} không có`);
for (const x of LIEN_KET) kiem(anhHopLe(x.anh), `liên kết ${x.href}: ảnh ${x.anh} không có`);
kiem(STICKER.length === new Set(STICKER).size, 'sticker bị trùng');
for (const st of STICKER) kiem(anhHopLe(st), `sticker ${st} không có file`);

const ma = BAI.map((b) => b.ma);
kiem(new Set(ma).size === ma.length, 'mã bài bị trùng');
const goc = new Set(GOC.map((g) => g.ma));

for (const b of BAI) {
  kiem(goc.has(b.goc), `${b.ma}: góc "${b.goc}" không có`);
  kiem(b.lop.length > 0, `${b.ma}: chưa gắn lớp nào`);
  kiem(anhHopLe(b.anh), `${b.ma}: ảnh đại diện "${b.anh}" không có`);
  if (b.loai === 'nghe-cham') {
    kiem(b.cau.length >= 4, `${b.ma}: cần ít nhất 4 câu`);
    for (const c of b.cau) {
      kiem(c.hoi.trim().length > 0, `${b.ma}: câu hỏi trống`);
      kiem(c.chon.length === 3, `${b.ma} "${c.hoi}": cần đúng 3 lựa chọn`);
      kiem(new Set(c.chon).size === c.chon.length, `${b.ma} "${c.hoi}": lựa chọn bị trùng`);
      kiem(c.chon.includes(c.dung), `${b.ma} "${c.hoi}": đáp án không nằm trong lựa chọn`);
      for (const x of c.chon) kiem(c.chu ? [...x].length === 1 : anhHopLe(x), `${b.ma} "${c.hoi}": lựa chọn "${x}" không có ảnh`);
    }
  }
  if (b.loai === 'dem') {
    kiem(!!VAT[b.vat], `${b.ma}: vật đếm "${b.vat}" không có trong VAT`);
    const tran = b.lop.includes('mam') ? 5 : 10;
    for (const n of b.cacSo) kiem(Number.isInteger(n) && n >= 1 && n <= tran, `${b.ma}: số ${n} ngoài phạm vi 1–${tran}`);
  }
  if (b.loai === 'to') {
    for (const m of b.mau) {
      if (m.kieu === 'net') kiem(NET_CO_BAN.some((n) => n.ma === m.ma), `${b.ma}: nét "${m.ma}" không có trong NET_CO_BAN`);
      else kiem([...m.chu].length === 1, `${b.ma}: "${m.chu}" phải là một chữ cái`);
    }
  }
}

// Mỗi lớp, ngày nào cũng đủ 3 trò khác nhau, có nghe-chạm.
for (const l of LOP_MN) {
  for (let k = 0; k < 40; k++) {
    const d = new Date(2026, 11, 1 + k);
    const t = troHomNay(l.ma, d);
    kiem(t.length === 3 && new Set(t.map((x) => x.ma)).size === 3, `${l.ten} ngày ${d.toDateString()}: không đủ 3 trò khác nhau`);
    kiem(t.every((x) => x.lop.includes(l.ma)), `${l.ten}: trò hôm nay không thuộc lớp`);
  }
}

// Lớp theo ngày sinh (năm học bắt đầu tháng 9). Ngày 04/12/2026 → năm học 2026.
const hn = new Date(2026, 11, 4);
kiem(lopTheoNgaySinh('2023-03-10', hn) === 'mam', 'sinh 2023 → Mầm');
kiem(lopTheoNgaySinh('2022-12-31', hn) === 'choi', 'sinh 2022 → Chồi');
kiem(lopTheoNgaySinh('2021-01-01', hn) === 'la', 'sinh 2021 → Lá');
kiem(lopTheoNgaySinh('2020-06-01', hn) === null, 'sinh 2020 → vào lớp 1 (không phải mẫu giáo)');
kiem(lopTheoNgaySinh('2024-05-01', hn) === 'mam', 'dưới 3 tuổi → Mầm');
kiem(lopTheoNgaySinh('', hn) === null, 'không có ngày sinh → null');
// Tháng 8 vẫn thuộc năm học trước.
kiem(lopTheoNgaySinh('2021-01-01', new Date(2026, 7, 20)) === 'choi', 'tháng 8/2026 còn năm học 2025–2026 → sinh 2021 (4 tuổi) vẫn là Chồi, tháng 9 mới lên Lá');

// Link sang trang có sẵn phải có thư mục route.
for (const x of LIEN_KET) kiem(existsSync(join(GOC_REPO, 'app', x.href.replace(/^\//, ''))), `liên kết ${x.href} không có trang trong app/`);

if (loi) {
  console.error(`\n${loi} lỗi`);
  process.exit(1);
}
console.log(`✓ Vườn Mầm: ${BAI.length} bài, ${LIEN_KET.length} liên kết, ${LOP_MN.length} lớp — dữ liệu hợp lệ`);
