// Đề của MỘT lần chơi một bài Vườn Mầm — mọi chỗ ngẫu nhiên (xáo thẻ, sinh mê cung, chọn món đi chợ…) làm ở đây,
// một lần khi mở bài, để component chỉ vẽ theo đề (không gọi Math.random khi render).
// Kiểm bằng scripts/kiem-vuon-mam.ts (sinh nhiều đề với hàm ngẫu nhiên có hạt).

import { DONG_DAO } from './dongDao';
import { SO_CAU, VAT, cauCuaBai, luotDem, tron, type Bai, type CauNghe, type Rng } from './vuonMam';
import { TRANH } from './vuonMamTranh';

const bocMot = <T,>(xs: readonly T[], r: Rng): T => xs[Math.floor(r() * xs.length)];
/** Mỗi lần chơi 10 lượt — như số câu nghe-chạm. */
const SO_LUOT = SO_CAU;

export type O = { phai: boolean; duoi: boolean }; // tường bên phải / bên dưới của một ô mê cung
export type MeCung = { co: number; o: O[]; vat: string; dich: string };

/** Mê cung "đào hầm" (recursive backtracker): mọi ô đều tới được, chỉ một đường giữa hai ô bất kỳ. */
export function sinhMeCung(co: number, r: Rng): O[] {
  const o: O[] = Array.from({ length: co * co }, () => ({ phai: true, duoi: true }));
  const da = new Set<number>([0]);
  const ngan: number[] = [0];
  while (ngan.length) {
    const i = ngan[ngan.length - 1];
    const x = i % co, y = Math.floor(i / co);
    const ke = [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < co && b < co && !da.has(b * co + a));
    if (!ke.length) { ngan.pop(); continue; }
    const [a, b] = bocMot(ke, r);
    const j = b * co + a;
    if (a === x + 1) o[i].phai = false;
    else if (a === x - 1) o[j].phai = false;
    else if (b === y + 1) o[i].duoi = false;
    else o[j].duoi = false;
    da.add(j);
    ngan.push(j);
  }
  return o;
}
/** Hai ô kề nhau có đi qua được không (không có tường giữa). */
export function diDuoc(m: { co: number; o: O[] }, i: number, j: number): boolean {
  const { co, o } = m;
  const [x, y, a, b] = [i % co, Math.floor(i / co), j % co, Math.floor(j / co)];
  if (y === b && a === x + 1) return !o[i].phai;
  if (y === b && a === x - 1) return !o[j].phai;
  if (x === a && b === y + 1) return !o[i].duoi;
  if (x === a && b === y - 1) return !o[j].duoi;
  return false;
}

export type De =
  | { loai: 'nghe-cham'; cau: CauNghe[] }
  | { loai: 'dem'; luot: { vat: string; so: number }[] }
  | { loai: 'to' }
  | { loai: 'lat-the'; the: string[] }
  | { loai: 'sap-xep'; luot: { hoi: string; buoc: { x: string; ten: string }[]; thuTu: number[] }[] }
  | { loai: 've-nha'; nha: { nhom: string; ten: string; anh: string }[]; con: string[] }
  | { loai: 'di-cho'; luot: { can: { x: string; so: number }[]; sap: string[] }[] }
  | { loai: 'ghep'; luot: { tranh: string; thuTu: number[] }[]; manh: 4 | 6 | 9 }
  | { loai: 'khac'; luot: { trai: string[]; phai: string[]; khac: number[] }[] }
  | { loai: 'me-cung'; luot: MeCung[] }
  | { loai: 'to-mau'; tranh: string[] }
  | { loai: 'go-trong'; bai: { ten: string; cau: string[] } }
  | { loai: 'noi'; hinh: string[] }
  | { loai: 'truyen'; truyen: string };

/** Xáo đến khi khác thứ tự đúng (bé luôn có việc để làm). */
const xaoKhac = (n: number, r: Rng) => {
  const goc = Array.from({ length: n }, (_, k) => k);
  for (let t = 0; t < 20; t++) {
    const x = tron(goc, r);
    if (x.some((v, k) => v !== k)) return x;
  }
  return [...goc].reverse();
};

export function taoDe(bai: Bai, r: Rng = Math.random): De {
  switch (bai.loai) {
    case 'nghe-cham': return { loai: 'nghe-cham', cau: cauCuaBai(bai, r) };
    case 'dem': return { loai: 'dem', luot: luotDem(bai, r) };
    case 'to': return { loai: 'to' };
    case 'lat-the': {
      const hinh = tron(bai.kho, r).slice(0, bai.soCap);
      return { loai: 'lat-the', the: tron([...hinh, ...hinh], r) };
    }
    case 'sap-xep':
      return { loai: 'sap-xep', luot: tron(bai.day, r).slice(0, SO_LUOT).map((d) => ({ ...d, thuTu: xaoKhac(d.buoc.length, r) })) };
    case 've-nha': {
      const con = bai.nha.flatMap((n) => tron(Object.keys(VAT).filter((k) => VAT[k].nhom.includes(n.nhom) && !bai.nha.some((m) => m !== n && VAT[k].nhom.includes(m.nhom))), r).slice(0, Math.ceil(SO_LUOT / bai.nha.length)));
      return { loai: 've-nha', nha: bai.nha, con: tron(con, r).slice(0, SO_LUOT) };
    }
    case 'di-cho':
      return {
        loai: 'di-cho',
        luot: Array.from({ length: SO_LUOT }, () => {
          const sap = tron(bai.kho, r).slice(0, bai.soMon + 2);
          return { can: tron(sap, r).slice(0, bai.soMon).map((x) => ({ x, so: 1 + Math.floor(r() * bai.toiDa) })), sap };
        }),
      };
    case 'ghep':
      return { loai: 'ghep', manh: bai.manh, luot: tron(bai.tranh, r).slice(0, SO_LUOT).map((tranh) => ({ tranh, thuTu: xaoKhac(bai.manh, r) })) };
    case 'khac':
      return {
        loai: 'khac',
        luot: Array.from({ length: SO_LUOT }, () => {
          const trai = tron(bai.kho, r).slice(0, bai.o);
          const khac = tron(Array.from({ length: bai.o }, (_, k) => k), r).slice(0, bai.soKhac).sort((a, b) => a - b);
          const thay = tron(bai.kho.filter((k) => !trai.includes(k)), r);
          return { trai, phai: trai.map((x, k) => (khac.includes(k) ? thay[khac.indexOf(k)] : x)), khac };
        }),
      };
    case 'me-cung':
      return { loai: 'me-cung', luot: Array.from({ length: SO_LUOT }, (_, k) => ({ co: bai.co, o: sinhMeCung(bai.co, r), vat: bai.vat[k % bai.vat.length], dich: bai.dich[k % bai.dich.length] })) };
    case 'to-mau': return { loai: 'to-mau', tranh: bai.tranh.filter((t) => TRANH.some((x) => x.ma === t)) };
    case 'go-trong': {
      const b = DONG_DAO.find((d) => d.slug === bocMot(bai.dongDao, r)) ?? DONG_DAO[0];
      // Bài ngắn hơn 10 câu thì hát lại từ đầu cho đủ 10 câu
      const dong = b.lines.map((l) => l.replace(/[,.!?;:]+$/u, ''));
      return { loai: 'go-trong', bai: { ten: b.title, cau: Array.from({ length: SO_LUOT }, (_, k) => dong[k % dong.length]) } };
    }
    case 'noi': return { loai: 'noi', hinh: tron(bai.kho, r).slice(0, SO_LUOT) };
    case 'truyen': return { loai: 'truyen', truyen: bai.truyen };
  }
}
