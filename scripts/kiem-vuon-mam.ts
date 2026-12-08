/* Kiểm dữ liệu Vườn Mầm (app/lib/vuonMam.ts). Chạy: npm run kiem:vuon-mam */
import { existsSync } from 'fs';
import { join } from 'path';
import { NET_CO_BAN } from '../app/lib/luyenViet';
import { BAI, CAM_XUC, CHU_DE, SO_CAU, GOC, HINH, LIEN_KET, LINH_VAT, LOP_MN, MAU, VAT, baiTheoMa, cauCuaBai, lopTheoNgaySinh, luotDem, troHomNay, type Rng } from '../app/lib/vuonMam';
import { DONG_DAO } from '../app/lib/dongDao';
import { diDuoc, taoDe } from '../app/lib/vuonMamDe';
import { TRANH } from '../app/lib/vuonMamTranh';
import { TRUYEN } from '../app/lib/vuonMamTruyen';
import { AM_DAU } from '../app/lib/vuonMamKho';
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
  x.startsWith('cx:') ? !!CAM_XUC[x.slice(3)] :
  x.startsWith('so:') ? /^\d+$/.test(x.slice(3)) :
  x.startsWith('kho:') ? Object.values(AM_DAU).flat().includes(x.slice(4)) :
  x.startsWith('co:') ? /^co:\d+:/.test(x) && !!VAT[x.split(':')[2]] : !!VAT[x];

/** Hàm ngẫu nhiên có hạt (mulberry32) — chạy lại ra đúng các đề như lần trước. */
const hat = (n: number): Rng => () => {
  n = (n + 0x6d2b79f5) | 0;
  let t = Math.imul(n ^ (n >>> 15), 1 | n);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

for (const [k, v] of Object.entries(VAT)) kiem(/^[a-z-]+:.+$/.test(v.anh), `VAT.${k}: khoá ảnh "${v.anh}" phải dạng <chủ đề>:<từ>`);
kiem(anhHopLe(LINH_VAT), `linh vật ${LINH_VAT} không có file`);
for (const l of LOP_MN) kiem(anhHopLe(l.anh), `${l.ten}: ảnh ${l.anh} không có`);
for (const g of GOC) kiem(anhHopLe(g.anh), `góc ${g.ten}: ảnh ${g.anh} không có`);
for (const x of LIEN_KET) kiem(anhHopLe(x.anh), `liên kết ${x.href}: ảnh ${x.anh} không có`);
kiem(STICKER.length === new Set(STICKER).size, 'sticker bị trùng');
for (const st of STICKER) kiem(anhHopLe(st), `sticker ${st} không có file`);

const soCau = new Map<string, number>();
const ma = BAI.map((b) => b.ma);
kiem(new Set(ma).size === ma.length, 'mã bài bị trùng');
const goc = new Set(GOC.map((g) => g.ma));

for (const b of BAI) {
  kiem(goc.has(b.goc), `${b.ma}: góc "${b.goc}" không có`);
  kiem(b.lop.length > 0, `${b.ma}: chưa gắn lớp nào`);
  kiem(anhHopLe(b.anh), `${b.ma}: ảnh đại diện "${b.anh}" không có`);
  if (b.loai === 'nghe-cham') {
    kiem(!!b.cau !== !!b.sinh, `${b.ma}: cần đúng một trong "cau" hoặc "sinh"`);
    if (b.cau) kiem(b.cau.length >= 4, `${b.ma}: cần ít nhất 4 câu viết tay`);
    const khac = new Set<string>();
    for (let lan = 0; lan < 300; lan++) {
      const de = cauCuaBai(b, hat(lan * 7919 + b.ma.length));
      kiem(de.length === SO_CAU, `${b.ma}: một lần chơi phải có ${SO_CAU} câu (có ${de.length})`);
      for (const c of de) {
        khac.add(c.hoi + '|' + c.dung);
        kiem(c.hoi.trim().length > 0, `${b.ma}: câu hỏi trống`);
        kiem(c.chon.length === 3, `${b.ma} "${c.hoi}": cần đúng 3 lựa chọn`);
        kiem(new Set(c.chon).size === c.chon.length, `${b.ma} "${c.hoi}": lựa chọn bị trùng ${c.chon}`);
        kiem(c.chon.includes(c.dung), `${b.ma} "${c.hoi}": đáp án không nằm trong lựa chọn`);
        for (const x of c.chon) kiem(c.chu ? [...x].length === 1 : anhHopLe(x), `${b.ma} "${c.hoi}": lựa chọn "${x}" không có ảnh`);
        if (c.hinhHoi) kiem(anhHopLe(c.hinhHoi.x) && c.hinhHoi.so >= 1 && c.hinhHoi.so <= 10, `${b.ma} "${c.hoi}": hình câu hỏi sai`);
      }
    }
    soCau.set(b.ma, khac.size);
  }
  if (b.loai === 'dem') {
    for (const x of b.vat) kiem(!!VAT[x], `${b.ma}: vật đếm "${x}" không có trong VAT`);
    const tran = b.lop.includes('mam') ? 5 : 10;
    kiem(b.toiDa >= 2 && b.toiDa <= tran, `${b.ma}: toiDa ${b.toiDa} ngoài phạm vi 2–${tran}`);
    for (let lan = 0; lan < 100; lan++) for (const l of luotDem(b, hat(lan))) kiem(l.so >= 1 && l.so <= b.toiDa && !!VAT[l.vat], `${b.ma}: lượt đếm sai ${JSON.stringify(l)}`);
    soCau.set(b.ma, b.vat.length * b.toiDa);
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

// Link sang trang có sẵn phải có thư mục route (bỏ phần ?query); link vào màn chơi thì mã bài phải có.
for (const x of LIEN_KET) {
  const [duong, q] = x.href.split('?');
  kiem(existsSync(join(GOC_REPO, 'app', duong.replace(/^\//, ''))), `liên kết ${x.href} không có trang trong app/`);
  const ma = new URLSearchParams(q ?? '').get('bai');
  if (ma) kiem(!!baiTheoMa(ma), `liên kết ${x.href}: không có bài "${ma}"`);
}

// Chủ đề: mã bài có thật, mỗi tháng của năm có đúng một chủ đề; theo chủ đề mỗi lớp vẫn đủ 3 trò.
for (const c of CHU_DE) for (const m of c.bai) kiem(!!baiTheoMa(m), `chủ đề ${c.ten}: không có bài "${m}"`);
for (let t = 1; t <= 12; t++) kiem(CHU_DE.filter((c) => c.thang.includes(t)).length === 1, `tháng ${t}: phải có đúng một chủ đề`);
for (const c of CHU_DE) for (const l of LOP_MN) {
  const t = troHomNay(l.ma, new Date(2026, 11, 5), c.ma);
  kiem(t.length === 3 && new Set(t.map((x) => x.ma)).size === 3, `chủ đề ${c.ten}, ${l.ten}: không đủ 3 trò`);
}

// Dữ liệu đi kèm: tranh tô màu, truyện, đồng dao của trò gõ trống.
for (const t of TRANH) kiem(t.vung.length >= 3 && new Set(t.vung.map((v) => v.id)).size === t.vung.length, `tranh ${t.ma}: vùng trùng id hoặc quá ít`);
for (const t of TRUYEN) {
  kiem(t.trang.some((x) => x.chon?.some((c) => c.dung)), `truyện ${t.ma}: không có chỗ rẽ có lựa chọn đúng`);
  for (const tr of t.trang) for (const h of [...tr.hinh, ...(tr.chon ?? []).map((c) => c.x)]) kiem(anhHopLe(h), `truyện ${t.ma}: hình ${h} không có`);
}

// Sinh đề mọi bài (200 lần, có hạt): đề phải chơi được tới cuối.
for (const b of BAI) {
  for (let lan = 0; lan < 200; lan++) {
    const de = taoDe(b, hat(lan * 104729 + b.ma.length));
    const sai = (m: string) => kiem(false, `${b.ma} lần ${lan}: ${m}`);
    // Mỗi lần chơi đúng 10 lượt (trừ trò một hoạt động: lật thẻ, tô, tô màu, truyện)
    const soLuot = de.loai === 'nghe-cham' ? de.cau.length : 'luot' in de ? de.luot.length : de.loai === 've-nha' ? de.con.length : de.loai === 'noi' ? de.hinh.length : de.loai === 'go-trong' ? de.bai.cau.length : SO_CAU;
    if (soLuot !== SO_CAU) sai(`có ${soLuot} lượt, cần ${SO_CAU}`);
    switch (de.loai) {
      case 'lat-the': {
        const dem = new Map<string, number>();
        de.the.forEach((x) => dem.set(x, (dem.get(x) ?? 0) + 1));
        if (b.loai === 'lat-the' && (de.the.length !== b.soCap * 2 || [...dem.values()].some((n) => n !== 2))) sai('thẻ không thành cặp');
        if (de.the.some((x) => !anhHopLe(x))) sai('thẻ có hình không tồn tại');
        break;
      }
      case 'sap-xep':
        if (!de.luot.length || de.luot.some((l) => l.thuTu.length !== l.buoc.length || l.thuTu.every((v, k) => v === k))) sai('dãy sắp xếp không xáo hoặc rỗng');
        break;
      case 've-nha':
        if (de.con.length < 3 || de.con.some((c) => de.nha.filter((n) => VAT[c].nhom.includes(n.nhom as never)).length !== 1)) sai('con vật không có đúng một nhà');
        break;
      case 'di-cho':
        if (de.luot.some((l) => l.can.some((c) => !l.sap.includes(c.x) || c.so < 1) || new Set(l.sap).size !== l.sap.length)) sai('món cần mua không có ở sạp');
        break;
      case 'ghep':
        if (de.luot.some((l) => l.thuTu.length !== de.manh || l.thuTu.every((v, k) => v === k) || !anhHopLe(l.tranh))) sai('tranh ghép không xáo / sai số mảnh');
        break;
      case 'khac':
        if (de.luot.some((l) => l.khac.length === 0 || l.trai.some((x, k) => (x !== l.phai[k]) !== l.khac.includes(k)))) sai('điểm khác không khớp');
        break;
      case 'me-cung':
        for (const m of de.luot) {
          // BFS từ ô 0: mọi ô tới được
          const da = new Set([0]);
          const hang = [0];
          while (hang.length) {
            const i = hang.shift()!;
            for (const j of [i + 1, i - 1, i + m.co, i - m.co]) if (j >= 0 && j < m.co * m.co && !da.has(j) && diDuoc(m, i, j)) { da.add(j); hang.push(j); }
          }
          if (da.size !== m.co * m.co) sai('mê cung có ô không tới được');
          if (!VAT[m.vat] || !VAT[m.dich]) sai('mê cung thiếu hình');
        }
        break;
      case 'to-mau':
        if (!de.tranh.length) sai('không có tranh tô màu');
        break;
      case 'go-trong':
        if (de.bai.cau.length < 2 || de.bai.cau.some((c) => !c.trim())) sai('bài đồng dao trống');
        break;
      case 'noi':
        if (de.hinh.length < 3 || de.hinh.some((x) => !VAT[x])) sai('hình để nói không có');
        break;
      case 'truyen':
        if (!TRUYEN.some((t) => t.ma === de.truyen)) sai('không có truyện');
        break;
    }
  }
  if (b.loai === 'go-trong') for (const d of b.dongDao) kiem(DONG_DAO.some((x) => x.slug === d), `${b.ma}: không có đồng dao "${d}"`);
}

if (loi) {
  console.error(`\n${loi} lỗi`);
  process.exit(1);
}
const tongCau = [...soCau.values()].reduce((a, b) => a + b, 0);
for (const l of LOP_MN) console.log(`  ${l.ten}: ${BAI.filter((b) => b.lop.includes(l.ma)).length} bài`);
console.log(`✓ Vườn Mầm: ${BAI.length} bài, ${Object.keys(VAT).length} hình, khoảng ${tongCau} câu / lượt khác nhau, ${LIEN_KET.length} liên kết — dữ liệu hợp lệ`);
