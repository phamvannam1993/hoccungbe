// Chủ đề 7 – Phép cộng, phép trừ (không nhớ) trong phạm vi 100 (Toán 1 Kết nối tri thức, Bài 29–33).
// Mỗi màn 5 câu, sinh ngẫu nhiên lúc bé bấm vào màn, theo 3 bậc (Dễ, Vừa, Khó). Mọi phép tính đều KHÔNG NHỚ, kết quả trong 0–100.

import type { Bac, CauChung, ThongTinMan } from '../_khung/KhungTroChoi';

export type MaMan = 'them-que' | 'tron-chuc' | 'cot-tinh' | 'hu-keo' | 'bong-bay' | 'thap-cong' | 'can-bang';

export const MAN: ThongTinMan[] = [
  { ma: 'them-que', ten: 'Thêm que rời', bai: 'Bài 29', moTa: 'Bó giữ nguyên, gộp que rời', mau: '#ff5c92' },
  { ma: 'tron-chuc', ten: 'Cộng số tròn chục', bai: 'Bài 30', moTa: '3 chục + 2 chục = 5 chục', mau: '#f59e0b' },
  { ma: 'cot-tinh', ten: 'Cột tính hai màu', bai: 'Bài 30, 32', moTa: 'Đặt tính: đơn vị trước', mau: '#9157d6' },
  { ma: 'hu-keo', ten: 'Hũ kẹo bớt đi', bai: 'Bài 31', moTa: 'Túi giữ nguyên, bớt kẹo rời', mau: '#1fb487' },
  { ma: 'bong-bay', ten: 'Bóng bay bay mất', bai: 'Bài 32', moTa: 'Bài toán có lời văn', mau: '#2f93ea' },
  { ma: 'thap-cong', ten: 'Tháp cộng', bai: 'Bài 33', moTa: 'Viên trên = tổng hai viên dưới', mau: '#ff8a3d' },
  { ma: 'can-bang', ten: 'Cân thăng bằng', bai: 'Bài 33', moTa: 'Tìm số: 30 + ? = 70', mau: '#0ea5e9' },
];

export type Phep = '+' | '-';

/** itGoiY: bậc Khó, ẩn nhãn gợi ý dưới tranh tới khi bé sai. */
/** tim: bậc Khó, tìm số que thêm vào b trong a + ? = a + b. */
export type CauThemQue = CauChung & { loai: 'them-que'; a: number; b: number; itGoiY?: boolean; tim?: boolean };
/** Một trong a, b là số tròn chục (hoặc cả hai). tim: tìm số thứ hai b trong a ± ? = kết quả; timA: tìm số thứ nhất a trong ? ± b = kết quả. */
export type CauTronChuc = CauChung & { loai: 'tron-chuc'; phep: Phep; a: number; b: number; tim?: boolean; timA?: boolean };
export type CauCotTinh = CauChung & { loai: 'cot-tinh'; phep: Phep; a: number; b: number; itGoiY?: boolean };
/** tim: bậc Khó, hỏi Hổ lấy đi mấy cái (b) khi biết còn lại a − b. */
export type CauHuKeo = CauChung & { loai: 'hu-keo'; a: number; b: number; itGoiY?: boolean; tim?: boolean };
/** hoi 'con': hỏi số còn lại (a − b); 'bay': biết còn lại a − b, hỏi số bay mất b; 'dau': biết bay mất b và còn lại a − b, hỏi lúc đầu a (phép cộng). */
export type CauBongBay = CauChung & { loai: 'bong-bay'; hoi: 'con' | 'bay' | 'dau'; a: number; b: number; chon: string[] };
/** Tháp: day = 3 viên dưới, giua = 2 viên giữa, dinh = viên trên cùng. an = các ô trống theo thứ tự nên điền. */
export type OThap = 'd0' | 'd1' | 'd2' | 'g0' | 'g1' | 'dinh';
/** chon: các số để bé chọn điền vào viên trống (đáp án + số nhầm sát). */
export type CauThapCong = CauChung & { loai: 'thap-cong'; day: [number, number, number]; an: OThap[]; chon: number[] };
/** Cân: bên trái a + ô trống, bên phải c (hoặc đảo bên). chon = các quả nặng để chọn. */
/** tru: bậc Khó, đề viết dạng c − ? = a (cân vẫn là a + ? = c). */
export type CauCanBang = CauChung & { loai: 'can-bang'; a: number; c: number; trongBenTrai: boolean; chon: number[]; tru?: boolean };

export type Cau = CauThemQue | CauTronChuc | CauCotTinh | CauHuKeo | CauBongBay | CauThapCong | CauCanBang;

/* ─────────── tiện ích ─────────── */

const rand = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const tron = <T,>(xs: T[]): T[] => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const chuc = (n: number) => Math.floor(n / 10);
export const dv = (n: number) => n % 10;
export const tinh = (phep: Phep, a: number, b: number) => (phep === '+' ? a + b : a - b);
export const dauDoc = (phep: Phep) => (phep === '+' ? 'cộng' : 'trừ');
export const dauViet = (phep: Phep) => (phep === '+' ? '+' : '−');

/** Số hai chữ số cộng số hai chữ số, không nhớ, tổng ≤ 99. */
function capCongKhongNho(): [number, number] {
  const c1 = rand(1, 7);
  const c2 = rand(1, 8 - c1);
  const d1 = rand(0, 8);
  const d2 = rand(d1 === 0 ? 1 : 0, 9 - d1);
  return [c1 * 10 + d1, c2 * 10 + d2];
}
/** Số hai chữ số trừ số hai chữ số, không nhớ, hiệu còn ít nhất 1 chục. */
function capTruKhongNho(): [number, number] {
  const c1 = rand(3, 9);
  const c2 = rand(1, c1 - 1);
  const d1 = rand(1, 9);
  const d2 = rand(0, d1);
  return [c1 * 10 + d1, c2 * 10 + d2];
}

/** Sinh n câu không trùng nội dung trong lượt (theo maCau, mặc định là đề). */
function namCau<C extends CauChung>(sinh: (i: number) => C, n = 5): C[] {
  const ds: C[] = [];
  const da = new Set<string>();
  for (let i = 0; i < n; i++) {
    let c = sinh(i);
    for (let lan = 0; lan < 60 && da.has(c.maCau ?? c.de); lan++) c = sinh(i);
    da.add(c.maCau ?? c.de);
    ds.push(c);
  }
  return ds;
}

/* ─────────── 1. Thêm que rời (Bài 29) ───────────
   Bậc 1: 1–7 bó, thêm tới khi que rời đủ 9.
   Bậc 2: nhiều bó (4–8), que rời gộp lại sát 9 (7–9), không có nhãn gợi ý sẵn dưới tranh; 1 câu tìm số que còn thiếu: 43 + ? = 49 (bước ngược).
   Bậc 3: như bậc 2, 2 câu tìm số que còn thiếu. */

function raThemQue(bac: Bac): CauThemQue[] {
  const tim = bac === 3 ? tron([true, true, false, false, false]) : bac === 2 ? tron([true, false, false, false, false]) : [false, false, false, false, false];
  return namCau((i) => {
    let c: number; let d: number; let b: number;
    if (bac === 1) { c = rand(1, 7); d = rand(0, 7); b = rand(1, 9 - d); }
    else if (tim[i]) { c = rand(2, 8); d = rand(1, 6); b = rand(2, 9 - d); }
    else { c = rand(4, 8); d = rand(3, 8); b = rand(Math.max(1, 7 - d), 9 - d); }
    const a = c * 10 + d;
    const kq = a + b;
    if (tim[i]) {
      return {
        loai: 'them-que', a, b, itGoiY: true, tim: true,
        maCau: `tim:${a}+${b}`,
        de: `Có ${a} que tính. Thêm mấy que nữa thì có ${kq} que?`,
        goiY: [`Các bó giữ nguyên. Chỉ nhìn que rời: có ${d} que, cần có ${dv(kq)} que.`, `${d} cộng mấy bằng ${dv(kq)}? Con đếm thêm từ ${d}.`],
        khen: `Giỏi quá! ${a} cộng ${b} bằng ${kq}. Thêm ${b} que nữa là đủ. Con chỉ cần nhìn que rời.`,
      };
    }
    return {
      loai: 'them-que', a, b, itGoiY: bac >= 2,
      maCau: `${a}+${b}`,
      de: `Có ${a} que tính. Thêm ${b} que nữa. Có tất cả bao nhiêu que?`,
      goiY: d === 0
        ? [`${a} là ${c} bó, chưa có que rời. Thêm ${b} que rời nữa.`, `${c} chục và ${b} đơn vị là số mấy?`]
        : [`Các bó giữ nguyên. Con gộp que rời: ${d} que và ${b} que.`, `${d} cộng ${b} bằng mấy? Vẫn còn ${c} bó là ${c} chục.`],
      khen: d === 0
        ? `Đúng rồi! ${c} bó và ${b} que rời là ${kq}. ${a} cộng ${b} bằng ${kq}.`
        : `Đúng rồi! ${c} bó giữ nguyên, que rời ${d} cộng ${b} bằng ${dv(kq)}. ${a} cộng ${b} bằng ${kq}.`,
    };
  });
}

/* ─────────── 2. Cộng, trừ số tròn chục (Bài 30) ───────────
   Mỗi lượt trộn cộng và trừ, trộn các dạng:
   'tc'  3 chục + 2 chục, 70 − 30 (cả hai số tròn chục);
   'td'  tròn chục cộng số có đơn vị: 40 + 23, 23 + 40;
   'tru' số có đơn vị trừ tròn chục: 86 − 40;
   'timB' tìm số thứ hai: 50 + ? = 90, 23 + ? = 63, 86 − ? = 46;
   'timA' tìm số thứ nhất: ? − 20 = 30, ? + 30 = 75.
   Bậc 1: tc+, tc−, td, tru, td. Bậc 2: một tc, td, tru, một câu tìm toàn số tròn chục và một câu tìm có số lẻ đơn vị.
   Bậc 3: td, tru, timB và timA có số lẻ đơn vị, thêm một câu tc hoặc tìm số tròn chục — tối đa 1 câu toàn số tròn chục. */

type DangTC = 'tc+' | 'tc-' | 'td' | 'tru' | 'timB' | 'timA' | 'timB.' | 'timA.';

/** Phép tính cho từng dạng, luôn không nhớ, kết quả ≤ 99. le: có số lẻ đơn vị trong câu tìm. */
function phepTronChuc(dang: DangTC): { phep: Phep; a: number; b: number; an?: 'a' | 'b' } {
  const le = dang.endsWith('.') ? rand(1, 9) : 0;
  switch (dang) {
    case 'tc+': { const x = rand(1, 8); return { phep: '+', a: x * 10, b: rand(1, 9 - x) * 10 }; }
    case 'tc-': { const x = rand(3, 9); return { phep: '-', a: x * 10, b: rand(1, x - 1) * 10 }; }
    case 'td': {
      const x = rand(1, 7); const y = rand(1, 8 - x); const d = rand(1, 9);
      return Math.random() < 0.5 ? { phep: '+', a: x * 10, b: y * 10 + d } : { phep: '+', a: y * 10 + d, b: x * 10 };
    }
    case 'tru': { const x = rand(3, 9); return { phep: '-', a: x * 10 + rand(1, 9), b: rand(1, x - 2) * 10 }; }
    case 'timB': case 'timB.': {
      if (Math.random() < 0.5) { const x = rand(1, 7); return { phep: '+', a: x * 10 + le, b: rand(1, 8 - x) * 10, an: 'b' }; }
      const x = rand(3, 9); return { phep: '-', a: x * 10 + le, b: rand(1, x - 2) * 10, an: 'b' };
    }
    default: {
      if (Math.random() < 0.5) { const x = rand(2, 7); return { phep: '-', a: x * 10 + le, b: rand(1, x - 1) * 10, an: 'a' }; }
      const x = rand(1, 7); return { phep: '+', a: x * 10 + le, b: rand(1, 8 - x) * 10, an: 'a' };
    }
  }
}

function raTronChuc(bac: Bac): CauTronChuc[] {
  const dang: DangTC[] = bac === 1
    ? tron<DangTC>(['tc+', 'tc-', 'td', 'tru', 'td'])
    : bac === 2
      ? tron<DangTC>([tron<DangTC>(['tc+', 'tc-'])[0], 'td', 'tru', ...tron<DangTC[]>([['timB', 'timA.'], ['timB.', 'timA']])[0]])
      : tron<DangTC>(['td', 'tru', 'timB.', 'timA.', tron<DangTC>(['tc+', 'tc-', 'timB', 'timA'])[0]]);
  const sinh = (i: number): CauTronChuc => {
    const { phep: p, a, b, an } = phepTronChuc(dang[i]);
    const kq = tinh(p, a, b);
    const d = dauDoc(p);
    const dau = dv(kq) === 0 ? 'Mỗi bó là 1 chục.' : 'Hàng đơn vị giữ nguyên.';
    if (an === 'b') {
      return {
        loai: 'tron-chuc', phep: p, a, b, tim: true,
        maCau: `${a}${p}?=${kq}`,
        de: p === '+' ? `${a} cộng mấy bằng ${kq}? Số cần tìm là số tròn chục.` : `${a} trừ mấy bằng ${kq}? Số cần tìm là số tròn chục.`,
        goiY: p === '+'
          ? [`${dau} ${chuc(a)} chục cộng mấy chục bằng ${chuc(kq)} chục?`, `Con lấy ${chuc(kq)} trừ ${chuc(a)} để ra số chục cần thêm.`]
          : [`${dau} ${chuc(a)} chục bớt mấy chục thì còn ${chuc(kq)} chục?`, `Con lấy ${chuc(a)} trừ ${chuc(kq)} để ra số chục bớt đi.`],
        khen: `Giỏi quá! ${a} ${d} ${b} bằng ${kq}. Số còn thiếu là ${b}.`,
      };
    }
    if (an === 'a') {
      return {
        loai: 'tron-chuc', phep: p, a, b, timA: true,
        maCau: `?${p}${b}=${kq}`,
        de: p === '+' ? `Số nào cộng ${b} thì bằng ${kq}?` : `Số nào trừ ${b} thì còn ${kq}?`,
        goiY: p === '+'
          ? [`${dau} Mấy chục cộng ${chuc(b)} chục bằng ${chuc(kq)} chục?`, `Con lấy ${chuc(kq)} chục trừ ${chuc(b)} chục.`]
          : [`Bớt đi ${chuc(b)} chục mà còn ${chuc(kq)} chục, vậy lúc đầu nhiều hơn. ${dau}`, `Con lấy ${chuc(kq)} chục cộng ${chuc(b)} chục.`],
        khen: p === '+'
          ? `Giỏi quá! ${a} cộng ${b} bằng ${kq}. Số cần tìm là ${a}.`
          : `Giỏi quá! ${a} trừ ${b} còn ${kq}. Con nghĩ ngược: ${kq} cộng ${b} bằng ${a}.`,
      };
    }
    const le = dv(a) + dv(b);
    return {
      loai: 'tron-chuc', phep: p, a, b,
      maCau: `${a}${p}${b}`,
      de: p === '+' ? `${a} cộng ${b} bằng bao nhiêu? Con tính số chục trước.` : `${a} trừ ${b} bằng bao nhiêu? Con tính số chục trước.`,
      goiY: [
        le === 0
          ? `Mỗi bó là 1 chục. ${a} là ${chuc(a)} chục, ${b} là ${chuc(b)} chục.`
          : `Số que rời giữ nguyên. Chỉ tính các bó: ${chuc(a)} chục ${d} ${chuc(b)} chục.`,
        (p === '+' ? `${chuc(a)} chục cộng ${chuc(b)} chục bằng mấy chục?` : `${chuc(a)} chục trừ ${chuc(b)} chục còn mấy chục?`)
          + (le === 0 ? ' Đếm các bó.' : ' Rồi viết thêm số que rời.'),
      ],
      khen: le === 0
        ? `Giỏi quá! ${chuc(a)} chục ${d} ${chuc(b)} chục bằng ${chuc(kq)} chục, viết là ${kq}.`
        : `Giỏi quá! ${chuc(a)} chục ${d} ${chuc(b)} chục bằng ${chuc(kq)} chục, giữ nguyên ${dv(kq)} que rời: ${kq}.`,
    };
  };
  return namCau(sinh);
}

/* ─────────── 3. Cột tính hai màu (Bài 30, 32) ───────────
   Bậc 1: hai chữ số ± hai chữ số. Bậc 2: phép có chữ số 0 dễ nhầm (40 + 27, 68 − 30, 57 − 27 = 30) và tổng 9 đơn vị.
   Bậc 3: không còn mũi tên "trước/sau"; số lớn sát 99 (45 + 54), trừ số một chữ số phải đặt đúng cột (48 − 8),
   hiệu chỉ còn 1 chục (68 − 53). Mỗi lượt luôn có cả cộng và trừ. */

const goiYCot = (p: Phep, a: number, b: number): [string, string] => [
  `Tính hàng đơn vị trước, ở cột hồng: ${dv(a)} ${dauDoc(p)} ${dv(b)}.`,
  chuc(b) > 0
    ? `Rồi tính hàng chục, ở cột tím: ${chuc(a)} ${dauDoc(p)} ${chuc(b)}.`
    : `Hàng chục chỉ có ${chuc(a)}, con hạ ${chuc(a)} xuống.`,
];

function capCot(bac: Bac, dang: number): { p: Phep; ab: [number, number] } {
  if (bac === 1) return dang % 2 === 0 ? { p: '+', ab: capCongKhongNho() } : { p: '-', ab: capTruKhongNho() };
  if (bac === 2) {
    switch (dang) {
      case 0: { // số tròn chục + hai chữ số
        const c1 = rand(1, 7); const c2 = rand(1, 8 - c1); const d = rand(1, 9);
        return Math.random() < 0.5 ? { p: '+', ab: [c1 * 10, c2 * 10 + d] } : { p: '+', ab: [c2 * 10 + d, c1 * 10] };
      }
      case 1: { // hai chữ số − số tròn chục
        const c1 = rand(2, 9); const d = rand(1, 9);
        return { p: '-', ab: [c1 * 10 + d, rand(1, c1 - 1) * 10] };
      }
      case 2: { // đơn vị bằng nhau → kết quả tròn chục
        const c1 = rand(2, 9); const d = rand(1, 9);
        return { p: '-', ab: [c1 * 10 + d, rand(1, c1 - 1) * 10 + d] };
      }
      default: { // đơn vị cộng lại đúng 9
        const c1 = rand(1, 7); const c2 = rand(1, 8 - c1); const d = rand(0, 9);
        return { p: '+', ab: [c1 * 10 + d, c2 * 10 + 9 - d] };
      }
    }
  }
  switch (dang) {
    case 0: { // tổng 9 chục 9 đơn vị hoặc sát đó: 45 + 54, 36 + 52
      const c1 = rand(2, 7); const d1 = rand(1, 8);
      return { p: '+', ab: [c1 * 10 + d1, (9 - c1 - rand(0, 1)) * 10 + 9 - d1] };
    }
    case 1: { // trừ số một chữ số, hết que rời: 48 − 8 (phải đặt 8 thẳng cột đơn vị)
      const c1 = rand(2, 9); const d = rand(2, 9);
      return { p: '-', ab: [c1 * 10 + d, d] };
    }
    case 2: { // hiệu chỉ còn 1 chục: 68 − 53
      const c1 = rand(3, 9); const d1 = rand(2, 9);
      return { p: '-', ab: [c1 * 10 + d1, (c1 - 1) * 10 + rand(0, d1 - 1)] };
    }
    case 3: { // hai chữ số + một chữ số, đơn vị lên 9: 72 + 7
      const c1 = rand(2, 9); const d1 = rand(1, 7);
      return { p: '+', ab: [c1 * 10 + d1, 9 - d1 - rand(0, 1)] };
    }
    default: { // đơn vị bằng nhau → kết quả tròn chục
      const c1 = rand(3, 9); const d = rand(1, 9);
      return { p: '-', ab: [c1 * 10 + d, rand(1, c1 - 1) * 10 + d] };
    }
  }
}

function raCotTinh(bac: Bac): CauCotTinh[] {
  // Bậc 2: 4 dạng + 1 dạng ngẫu nhiên (2 cộng, 2 trừ, thêm 1). Bậc 3: 5 dạng (2 cộng, 3 trừ).
  const dang = bac === 1 ? tron([0, 1, 2, 3, rand(0, 1)]) : bac === 2 ? tron([0, 1, 2, 3, rand(0, 3)]) : tron([0, 1, 2, 3, 4]);
  return namCau((i) => {
    const { p, ab: [a, b] } = capCot(bac, dang[i]);
    const kq = tinh(p, a, b);
    return {
      loai: 'cot-tinh', phep: p, a, b, itGoiY: bac === 3,
      maCau: `${a}${p}${b}`,
      de: `Đặt tính rồi tính: ${a} ${dauDoc(p)} ${b}. Con điền hàng đơn vị trước nhé.`,
      goiY: goiYCot(p, a, b),
      khen: `Đúng rồi! Đơn vị: ${dv(a)} ${dauDoc(p)} ${dv(b)} bằng ${dv(kq)}. Chục: ${chuc(a)} ${dauDoc(p)} ${chuc(b)} bằng ${chuc(kq)}. Kết quả ${kq}.`,
    };
  });
}

/* ─────────── 4. Hũ kẹo bớt đi (Bài 31) ───────────
   Bậc 1: nhiều túi, bớt tới gần hết kẹo rời.
   Bậc 2: bớt hết (hoặc gần hết) kẹo rời → có kết quả tròn chục, không có nhãn gợi ý sẵn.
   Bậc 3: như bậc 2, thêm 2 câu hỏi ngược: Hổ lấy đi mấy cái thì còn 43 cái? */

function raHuKeo(bac: Bac): CauHuKeo[] {
  const tim = bac === 3 ? tron([true, true, false, false, false]) : [false, false, false, false, false];
  return namCau((i) => {
    let c: number; let d: number; let b: number;
    if (bac === 1) { c = rand(2, 7); d = rand(3, 9); b = rand(1, d - 1); }
    else if (tim[i]) { c = rand(2, 8); d = rand(4, 9); b = rand(2, d); }
    else { c = rand(3, 8); d = rand(4, 9); b = i % 2 === 0 ? d : d - rand(1, 2); }
    const a = c * 10 + d;
    const kq = a - b;
    if (tim[i]) {
      return {
        loai: 'hu-keo', a, b, itGoiY: true, tim: true,
        maCau: `tim:${a}-${b}`,
        de: `Hũ có ${a} cái kẹo. Hổ lấy đi mấy cái thì còn lại ${kq} cái? Con có thể chạm kẹo rời để đếm.`,
        goiY: [`Túi mười giữ nguyên. Kẹo rời có ${d} cái, còn lại ${dv(kq)} cái.`, `${d} bớt mấy thì còn ${dv(kq)}? Con chạm từng kẹo rời để đếm.`],
        khen: `Giỏi quá! ${a} trừ ${b} còn ${kq}. Hổ đã lấy ${b} cái kẹo.`,
      };
    }
    return {
      loai: 'hu-keo', a, b, itGoiY: bac >= 2,
      maCau: `${a}-${b}`,
      de: `Hũ có ${a} cái kẹo. Hổ lấy đi ${b} cái. Con chạm ${b} cái kẹo rời để Hổ lấy, rồi viết số kẹo còn lại.`,
      goiY: [
        `Túi mười giữ nguyên. Chỉ bớt kẹo rời: ${d} bớt ${b}.`,
        `${d} trừ ${b} bằng mấy? Vẫn còn ${c} túi là ${c} chục.`,
      ],
      khen: kq % 10 === 0
        ? `Đúng rồi! Hổ lấy hết kẹo rời, còn ${c} túi là ${kq}. ${a} trừ ${b} bằng ${kq}.`
        : `Đúng rồi! ${c} túi giữ nguyên, kẹo rời ${d} trừ ${b} còn ${dv(kq)}. ${a} trừ ${b} bằng ${kq}.`,
    };
  });
}

/* ─────────── 5. Bóng bay bay mất (Bài 32) ───────────
   Bậc 1: hai chữ số − hai chữ số, hỏi số còn lại.
   Bậc 2: trộn câu hỏi ngược "bao nhiêu quả đã bay mất?" (biết lúc đầu và còn lại).
   Bậc 3: thêm câu "lúc đầu Hổ có bao nhiêu quả?" (biết bay mất và còn lại → làm phép cộng), số sát: còn lại tròn chục, hiệu 1 chục. */

function raBongBay(bac: Bac): CauBongBay[] {
  const kieu: CauBongBay['hoi'][] = bac === 1 ? ['con', 'con', 'con', 'con', 'con']
    : bac === 2 ? tron<CauBongBay['hoi']>(['bay', 'bay', 'con', 'con', 'con'])
      : tron<CauBongBay['hoi']>(['bay', 'bay', 'dau', 'con', 'con']);
  return namCau((i) => {
    let a: number; let b: number;
    if (bac === 3 && i % 2 === 0) {
      // Số sát: còn lại tròn chục (57 − 27) hoặc chỉ còn 1 chục (68 − 53).
      const c1 = rand(3, 9); const d1 = rand(1, 9);
      a = c1 * 10 + d1;
      b = Math.random() < 0.5 ? rand(1, c1 - 1) * 10 + d1 : (c1 - 1) * 10 + rand(0, d1 - 1);
    } else [a, b] = capTruKhongNho();
    const kq = a - b;
    if (kieu[i] === 'dau') {
      return {
        loai: 'bong-bay', hoi: 'dau', a, b, chon: tron([`${kq} + ${b}`, kq >= b ? `${kq} − ${b}` : `${b} − ${kq}`]),
        maCau: `dau:${kq}+${b}`,
        de: `Gió thổi bay mất ${b} quả bóng của Hổ. Hổ còn lại ${kq} quả. Lúc đầu Hổ có bao nhiêu quả bóng?`,
        goiY: [
          `Lúc đầu là cả số bóng còn lại và số bóng bay mất gộp lại. Con làm phép cộng: ${kq} cộng ${b}.`,
          `Đơn vị: ${dv(kq)} cộng ${dv(b)}. Chục: ${chuc(kq)} cộng ${chuc(b)}.`,
        ],
        khen: `Đúng rồi! ${kq} cộng ${b} bằng ${a}. Lúc đầu Hổ có ${a} quả bóng.`,
      };
    }
    if (kieu[i] === 'bay') {
      // a lúc đầu, còn lại = kq (biết), số bay mất = b (cần tìm).
      return {
        loai: 'bong-bay', hoi: 'bay', a, b, chon: tron([`${a} − ${kq}`, `${a} + ${kq}`]),
        maCau: `bay:${a}-${kq}`,
        de: `Hổ cầm ${a} quả bóng bay. Gió thổi, Hổ còn lại ${kq} quả. Bao nhiêu quả đã bay mất?`,
        goiY: [
          `Lúc đầu ${a} quả, còn lại ${kq} quả. Số bay mất là phần bớt đi: con làm ${a} trừ ${kq}.`,
          `Đơn vị: ${dv(a)} trừ ${dv(kq)}. Chục: ${chuc(a)} trừ ${chuc(kq)}.`,
        ],
        khen: `Đúng rồi! ${a} trừ ${kq} bằng ${b}. Có ${b} quả bóng đã bay mất.`,
      };
    }
    return {
      loai: 'bong-bay', hoi: 'con', a, b, chon: tron([`${a} − ${b}`, `${a} + ${b}`]),
      maCau: `con:${a}-${b}`,
      de: `Hổ cầm ${a} quả bóng bay. Gió thổi bay mất ${b} quả. Hổ còn lại bao nhiêu quả bóng?`,
      goiY: [
        `Bóng bay mất là bớt đi, nên con làm phép trừ: ${a} trừ ${b}. Đơn vị trước nhé.`,
        b < 10 ? `Đơn vị: ${dv(a)} trừ ${b}. Hàng chục giữ nguyên ${chuc(a)}.` : `Đơn vị: ${dv(a)} trừ ${dv(b)}. Chục: ${chuc(a)} trừ ${chuc(b)}.`,
      ],
      khen: `Đúng rồi! ${a} trừ ${b} bằng ${kq}. Hổ còn lại ${kq} quả bóng bay.`,
    };
  });
}

/* ─────────── 6. Tháp cộng (Bài 33) ─────────── */

export function giaTriThap(day: [number, number, number]): Record<OThap, number> {
  const [x, y, z] = day;
  return { d0: x, d1: y, d2: z, g0: x + y, g1: y + z, dinh: x + 2 * y + z };
}

/** Các kiểu che ô — kiểu nào cũng đúng một đáp án; có kiểu phải tính ngược bằng phép trừ.
    Bậc 1 chỉ cộng lên; bậc 2 trộn; bậc 3 luôn có viên phải tính ngược. */
const KIEU_CONG: OThap[][] = [['g1', 'dinh'], ['g0', 'dinh'], ['g0', 'g1']];
const KIEU_NGUOC: OThap[][] = [
  ['d0', 'dinh'], // d0 = g0 − d1
  ['d1', 'g1'], // d1 = g0 − d0
  ['g1', 'd2'], // g1 = đỉnh − g0, rồi d2 = g1 − d1
  ['d2', 'g0'],
  ['d0', 'd2'], // cả hai viên dưới: d0 = g0 − d1, d2 = g1 − d1
];

const TEN_O: Record<OThap, string> = { d0: 'viên dưới bên trái', d1: 'viên dưới ở giữa', d2: 'viên dưới bên phải', g0: 'viên giữa bên trái', g1: 'viên giữa bên phải', dinh: 'viên trên cùng' };

/** Ô `o` tính từ hai ô nào và bằng phép gì (để nhắc bé). */
export function cachTinhO(o: OThap, v: Record<OThap, number>): string {
  switch (o) {
    case 'dinh': return `Viên trên cùng bằng ${v.g0} cộng ${v.g1}.`;
    case 'g0': return `Viên giữa bên trái bằng ${v.d0} cộng ${v.d1}.`;
    case 'g1': return `Viên giữa bên phải bằng ${v.d1} cộng ${v.d2}.`;
    case 'd0': return `${v.d1} cộng mấy bằng ${v.g0}? Con lấy ${v.g0} trừ ${v.d1}.`;
    case 'd1': return `${v.d0} cộng mấy bằng ${v.g0}? Con lấy ${v.g0} trừ ${v.d0}.`;
    case 'd2': return `${v.d1} cộng mấy bằng ${v.g1}? Con lấy ${v.g1} trừ ${v.d1}.`;
  }
}

/** Như cachTinhO, nhưng khi g1 và d2 cùng trống thì g1 phải tìm từ viên trên cùng. */
export function cachTinhOThap(o: OThap, v: Record<OThap, number>, an: OThap[]): string {
  if (o === 'g1' && an.includes('d2')) return `${v.g0} cộng mấy bằng ${v.dinh}? Con lấy ${v.dinh} trừ ${v.g0}.`;
  return cachTinhO(o, v);
}

/** Bậc Khó: che 3 viên — kiểu nào cũng đúng một đáp án, viên đầu tiên luôn tính được ngay từ các viên đang thấy. */
const KIEU_BA: OThap[][] = [
  ['d0', 'd2', 'dinh'], // d0 = g0 − d1, d2 = g1 − d1, đỉnh = g0 + g1
  ['d0', 'g1', 'dinh'], // d0 = g0 − d1, g1 = d1 + d2
  ['g0', 'd2', 'dinh'], // g0 = d0 + d1, d2 = g1 − d1
];

const daoSo = (n: number) => dv(n) * 10 + chuc(n);

/** Ba viên dưới có cả chục lẫn đơn vị; mọi phép cộng trong tháp đều không nhớ, đỉnh ≤ 99.
    Viên giữa luôn có đơn vị (≥ 1) nên không viên nào là "tròn chục cộng tròn chục". tron: cho phép tháp toàn số tròn chục. */
function dayThap(bac: Bac, tronChuc: boolean): [number, number, number] {
  for (;;) {
    const t = [rand(1, bac === 1 ? 2 : 3), rand(1, 2), rand(1, bac === 1 ? 2 : 3)];
    if (t[0] + 2 * t[1] + t[2] > 9) continue;
    if (tronChuc) return [t[0] * 10, t[1] * 10, t[2] * 10];
    const u1 = rand(1, bac === 1 ? 2 : 3);
    const u = [rand(0, 9), u1, rand(0, 9)];
    if (u[0] + 2 * u1 + u[2] > 9) continue;
    if (bac >= 2 && u[0] + u[2] === 0) continue;
    return [t[0] * 10 + u[0], t[1] * 10 + u[1], t[2] * 10 + u[2]];
  }
}

/** Các số để chọn: đáp án của mọi viên trống, thêm số nhầm sát (lệch 1, lệch 1 chục, đảo chữ số). */
function soChonThap(dapAn: number[], k: number): number[] {
  const bo = new Set<number>(dapAn);
  const gan = tron(dapAn.flatMap((v) => [v + 1, v - 1, v + 10, v - 10, daoSo(v), v + 2]));
  for (const x of gan) if (bo.size < k && x >= 10 && x <= 99) bo.add(x);
  for (let x = 11; bo.size < k; x += 7) bo.add(x);
  return [...bo].sort((p, q) => p - q);
}

function raThapCong(bac: Bac): CauThapCong[] {
  // Bậc 1: 3 tháp cộng lên + 2 tháp tính ngược. Bậc 2: 1 cộng lên + 4 tính ngược. Bậc 3: 3 tháp tính ngược + 2 tháp che 3 viên.
  let kieu: OThap[][];
  if (bac === 1) kieu = tron([...tron(KIEU_CONG), ...tron(KIEU_NGUOC).slice(0, 2)]);
  else if (bac === 2) kieu = tron([tron(KIEU_CONG)[0], ...tron(KIEU_NGUOC).slice(0, 4)]);
  else kieu = tron([...tron(KIEU_NGUOC).slice(0, 3), ...tron(KIEU_BA).slice(0, 2)]);
  // Bậc 1 có thể có 1 tháp toàn số tròn chục (để bé khởi động); bậc 2–3 không có.
  const viTriTron = bac === 1 && Math.random() < 0.5 ? rand(0, 4) : -1;
  return namCau((i) => {
    const an = kieu[i];
    const day = dayThap(bac, i === viTriTron);
    const v = giaTriThap(day);
    // 'dinh' cũng bắt đầu bằng chữ d: chỉ tính các viên dưới d0, d1, d2.
    const nguoc = an.some((o) => /^d\d$/.test(o)) || (an.includes('g1') && an.includes('d2'));
    return {
      loai: 'thap-cong', day, an,
      chon: soChonThap([...new Set(an.map((o) => v[o]))], bac === 1 ? 6 : 8),
      maCau: `thap:${day.join('-')}:${an.join('-')}`,
      de: nguoc
        ? 'Mỗi viên bằng tổng hai viên ngay dưới nó. Tìm số ở các viên trống nhé. Có viên phải làm phép trừ đó!'
        : 'Mỗi viên bằng tổng hai viên ngay dưới nó. Tìm số ở các viên trống nhé.',
      goiY: [
        'Mỗi viên bằng hai viên ngay dưới nó cộng lại. Tìm viên nào tính được trước.',
        cachTinhOThap(an[0], v, an),
      ],
      khen: nguoc
        ? `Đúng rồi! Con tính ngược bằng phép trừ: ${TEN_O[an[0]]} là ${v[an[0]]}. Tháp đứng vững rồi!`
        : `Đúng rồi! Con cộng hai viên dưới: ${v.g0} cộng ${v.g1} bằng ${v.dinh}. Tháp đứng vững rồi!`,
    };
  });
}

/* ─────────── 7. Cân thăng bằng (Bài 33) ─────────── */

/* Bậc 1: 24 + ? = 54 (quả nặng cần tìm là số tròn chục), 1 câu dạng trừ 54 − ? = 24, 3 quả nặng; có thể 1 câu toàn số tròn chục.
   Bậc 2: quả nặng cần tìm có cả chục lẫn đơn vị (23 + ? = 57), có dạng trừ 57 − ? = 23; 4 quả nặng nhiễu sát.
   Bậc 3: như bậc 2, 3 câu dạng trừ, nhiễu sát hơn (lệch 1, lệch 1 chục, đảo chữ số). */

function raCanBang(bac: Bac): CauCanBang[] {
  const tru = bac === 1 ? tron([true, false, false, false, false]) : bac === 2 ? tron([true, true, false, false, false]) : tron([true, true, true, false, false]);
  const viTriTron = bac === 1 && Math.random() < 0.5 ? rand(0, 4) : -1;
  return namCau((i) => {
    // a + can = c, không nhớ.
    const x = rand(1, 7);
    const y = rand(1, 8 - x);
    let da: number; let dc: number;
    if (bac === 1) { da = i === viTriTron ? 0 : rand(1, 9); dc = 0; }
    else { da = rand(0, 8); dc = rand(da === 0 ? 1 : 0, 9 - da); if (bac === 3 && dc === 0) dc = rand(1, 9 - da); }
    const a = x * 10 + da;
    const can = y * 10 + dc;
    const c = a + can;
    let khac: number[];
    if (bac === 1) {
      khac = tron([can - 10, can + 10, can + 20, can - 20].filter((n) => n >= 10 && n <= 90)).slice(0, 2);
    } else {
      const gan = bac === 3
        ? [can + 1, can - 1, daoSo(can), can + 10, can - 10]
        : [can + 10, can - 10, daoSo(can), can + 1, can + 20];
      khac = [...new Set(gan)].filter((n) => n >= 10 && n <= 99 && n !== can).slice(0, 3);
    }
    for (let n = 10; khac.length < (bac === 1 ? 2 : 3); n += 10) if (n !== can && !khac.includes(n)) khac.push(n);
    const chon = [can, ...khac].sort((p, q) => p - q);
    const hang = da === 0 && dc === 0
      ? `${x} chục cộng mấy chục bằng ${x + y} chục?`
      : `Hàng đơn vị: ${da} cộng mấy bằng ${dv(c)}? Hàng chục: ${x} cộng mấy bằng ${chuc(c)}?`;
    if (tru[i]) {
      return {
        loai: 'can-bang', a, c, trongBenTrai: i % 2 === 0, chon, tru: true,
        maCau: `tru:${c}-${a}`,
        de: `${c} trừ mấy bằng ${a}? Con đặt quả nặng cho cân thăng bằng: ${a} cộng mấy bằng ${c}?`,
        goiY: [
          `${c} bớt đi mấy thì còn ${a}? Nghĩ ngược: ${a} thêm mấy thì được ${c}?`,
          hang,
        ],
        khen: `Cân thăng bằng rồi! ${c} trừ ${can} bằng ${a}, vì ${a} cộng ${can} bằng ${c}.`,
      };
    }
    return {
      loai: 'can-bang', a, c, trongBenTrai: i % 2 === 0, chon,
      maCau: `cong:${a}+${can}`,
      de: `${a} cộng mấy bằng ${c}? Con đặt một quả nặng vào đĩa trống cho cân thăng bằng.`,
      goiY: [
        `Cân nghiêng về bên nặng hơn. Bên có ${a} cần thêm quả nặng để bằng ${c}.`,
        hang,
      ],
      khen: `Cân thăng bằng rồi! ${a} cộng ${can} bằng ${c}.`,
    };
  });
}

export function raCau(ma: string, bac: Bac = 1): Cau[] {
  switch (ma as MaMan) {
    case 'them-que': return raThemQue(bac);
    case 'tron-chuc': return raTronChuc(bac);
    case 'cot-tinh': return raCotTinh(bac);
    case 'hu-keo': return raHuKeo(bac);
    case 'bong-bay': return raBongBay(bac);
    case 'thap-cong': return raThapCong(bac);
    case 'can-bang': return raCanBang(bac);
    default: return raThemQue(bac);
  }
}
