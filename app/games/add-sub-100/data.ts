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
export type CauThemQue = CauChung & { loai: 'them-que'; a: number; b: number; itGoiY?: boolean };
/** tim: bậc Khó, tìm số còn thiếu b trong a ± ? = kết quả. */
export type CauTronChuc = CauChung & { loai: 'tron-chuc'; phep: Phep; a: number; b: number; tim?: boolean };
export type CauCotTinh = CauChung & { loai: 'cot-tinh'; phep: Phep; a: number; b: number; itGoiY?: boolean };
export type CauHuKeo = CauChung & { loai: 'hu-keo'; a: number; b: number; itGoiY?: boolean };
/** hoi 'con': hỏi số còn lại (a − b); 'bay': biết còn lại a − b, hỏi số bay mất b. */
export type CauBongBay = CauChung & { loai: 'bong-bay'; hoi: 'con' | 'bay'; a: number; b: number; chon: string[] };
/** Tháp: day = 3 viên dưới, giua = 2 viên giữa, dinh = viên trên cùng. an = các ô trống theo thứ tự nên điền. */
export type OThap = 'd0' | 'd1' | 'd2' | 'g0' | 'g1' | 'dinh';
export type CauThapCong = CauChung & { loai: 'thap-cong'; day: [number, number, number]; an: OThap[] };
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
   Bậc 1: ít bó (1–3), que rời ít, thêm ít (kết quả đơn vị ≤ 8).
   Bậc 2: 1–7 bó, thêm tới khi que rời đủ 9.
   Bậc 3: nhiều bó (4–7), que rời gộp lại sát 9 (7–9), không có nhãn gợi ý sẵn dưới tranh. */

function raThemQue(bac: Bac): CauThemQue[] {
  return namCau(() => {
    let c: number; let d: number; let b: number;
    if (bac === 1) { c = rand(1, 3); d = rand(0, 4); b = rand(1, 4); }
    else if (bac === 2) { c = rand(1, 7); d = rand(0, 7); b = rand(1, 9 - d); }
    else { c = rand(4, 7); d = rand(3, 8); b = rand(Math.max(1, 7 - d), 9 - d); }
    const a = c * 10 + d;
    const kq = a + b;
    return {
      loai: 'them-que', a, b, itGoiY: bac === 3,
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
   Bậc 1: cộng kết quả ≤ 60, trừ từ số ≤ 50. Bậc 2: mọi số tròn chục đến 90.
   Bậc 3: tìm số còn thiếu: 30 + ? = 70 và 70 − ? = 30 (bước ngược). */

function raTronChuc(bac: Bac): CauTronChuc[] {
  const phep: Phep[] = bac === 3 ? tron<Phep>(['+', '-', '+', '-', Math.random() < 0.5 ? '+' : '-']) : ['+', '+', '-', '+', '-'];
  return namCau((i) => {
    const p = phep[i];
    let x: number;
    let y: number;
    if (p === '+') { x = rand(1, bac === 1 ? 5 : 8); y = rand(1, (bac === 1 ? 6 : 9) - x); }
    else { x = rand(bac === 1 ? 2 : 3, bac === 1 ? 5 : 9); y = rand(1, x - 1); }
    const a = x * 10;
    const b = y * 10;
    const kq = tinh(p, a, b);
    const z = kq / 10;
    if (bac === 3) {
      return {
        loai: 'tron-chuc', phep: p, a, b, tim: true,
        de: p === '+'
          ? `${a} cộng mấy bằng ${kq}? Có ${x} bó que, cần thêm mấy bó để có ${z} bó?`
          : `${a} trừ mấy bằng ${kq}? Có ${x} bó que, bớt đi mấy bó thì còn ${z} bó?`,
        goiY: p === '+'
          ? [`${a} là ${x} chục, ${kq} là ${z} chục.`, `${x} chục cộng mấy chục bằng ${z} chục? Con lấy ${z} trừ ${x}.`]
          : [`${a} là ${x} chục, còn lại ${kq} là ${z} chục.`, `${x} chục bớt mấy chục thì còn ${z} chục? Con lấy ${x} trừ ${z}.`],
        khen: `Giỏi quá! ${a} ${dauDoc(p)} ${b} bằng ${kq}. Số còn thiếu là ${b}.`,
      };
    }
    return {
      loai: 'tron-chuc', phep: p, a, b,
      de: p === '+' ? `Có ${x} bó que, thêm ${y} bó nữa. ${a} cộng ${b} bằng bao nhiêu?` : `Có ${x} bó que, bớt đi ${y} bó. ${a} trừ ${b} bằng bao nhiêu?`,
      goiY: [
        `Mỗi bó là 1 chục. ${a} là ${x} chục, ${b} là ${y} chục.`,
        p === '+' ? `${x} chục cộng ${y} chục bằng mấy chục? Đếm tất cả các bó.` : `${x} chục trừ ${y} chục còn mấy chục? Đếm các bó còn lại.`,
      ],
      khen: `Giỏi quá! ${x} chục ${dauDoc(p)} ${y} chục bằng ${chuc(kq)} chục, viết là ${kq}.`,
    };
  });
}

/* ─────────── 3. Cột tính hai màu (Bài 30, 32) ───────────
   Bậc 1: số hai chữ số ± số một chữ số. Bậc 2: hai chữ số ± hai chữ số.
   Bậc 3: phép có chữ số 0 dễ nhầm (40 + 27, 68 − 30, 57 − 27 = 30) và tổng 9 đơn vị; không còn mũi tên "trước/sau". */

const goiYCot = (p: Phep, a: number, b: number): [string, string] => [
  `Tính hàng đơn vị trước, ở cột hồng: ${dv(a)} ${dauDoc(p)} ${dv(b)}.`,
  chuc(b) > 0
    ? `Rồi tính hàng chục, ở cột tím: ${chuc(a)} ${dauDoc(p)} ${chuc(b)}.`
    : `Hàng chục chỉ có ${chuc(a)}, con hạ ${chuc(a)} xuống.`,
];

function capCot(bac: Bac, i: number): { p: Phep; ab: [number, number] } {
  if (bac === 1) {
    if (i % 2 === 0) { const c = rand(1, 8); const d = rand(0, 8); return { p: '+', ab: [c * 10 + d, rand(1, 9 - d)] }; }
    const c = rand(1, 9); const d = rand(1, 9);
    return { p: '-', ab: [c * 10 + d, rand(1, d)] };
  }
  if (bac === 2) return i % 2 === 0 ? { p: '+', ab: capCongKhongNho() } : { p: '-', ab: capTruKhongNho() };
  switch (rand(0, 3)) {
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

function raCotTinh(bac: Bac): CauCotTinh[] {
  return namCau((i) => {
    const { p, ab: [a, b] } = capCot(bac, i);
    const kq = tinh(p, a, b);
    return {
      loai: 'cot-tinh', phep: p, a, b, itGoiY: bac === 3,
      de: `Đặt tính rồi tính: ${a} ${dauDoc(p)} ${b}. Con điền hàng đơn vị trước nhé.`,
      goiY: goiYCot(p, a, b),
      khen: `Đúng rồi! Đơn vị: ${dv(a)} ${dauDoc(p)} ${dv(b)} bằng ${dv(kq)}. Chục: ${chuc(a)} ${dauDoc(p)} ${chuc(b)} bằng ${chuc(kq)}. Kết quả ${kq}.`,
    };
  });
}

/* ─────────── 4. Hũ kẹo bớt đi (Bài 31) ───────────
   Bậc 1: ít túi, bớt 1–3 kẹo. Bậc 2: nhiều túi, bớt tới gần hết kẹo rời.
   Bậc 3: bớt hết (hoặc gần hết) kẹo rời → kết quả tròn chục, không có nhãn gợi ý sẵn. */

function raHuKeo(bac: Bac): CauHuKeo[] {
  return namCau((i) => {
    let c: number; let d: number; let b: number;
    if (bac === 1) { c = rand(1, 4); d = rand(2, 5); b = rand(1, Math.min(d, 3)); }
    else if (bac === 2) { c = rand(2, 7); d = rand(3, 9); b = rand(1, d - 1); }
    else { c = rand(3, 7); d = rand(4, 9); b = i % 2 === 0 ? d : d - 1; }
    const a = c * 10 + d;
    const kq = a - b;
    return {
      loai: 'hu-keo', a, b, itGoiY: bac === 3,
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
   Bậc 1: hai chữ số − một chữ số. Bậc 2: hai chữ số − hai chữ số.
   Bậc 3: có câu hỏi ngược "bao nhiêu quả đã bay mất?" (biết lúc đầu và còn lại). */

function raBongBay(bac: Bac): CauBongBay[] {
  const kieu: CauBongBay['hoi'][] = bac === 3 ? tron(['bay', 'bay', 'bay', 'con', 'con']) : ['con', 'con', 'con', 'con', 'con'];
  return namCau((i) => {
    let a: number; let b: number;
    if (bac === 1) { const c = rand(2, 9); const d = rand(2, 9); a = c * 10 + d; b = rand(1, d); }
    else [a, b] = capTruKhongNho();
    const kq = a - b;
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

function raThapCong(bac: Bac): CauThapCong[] {
  let kieu: OThap[][];
  if (bac === 1) kieu = [...tron(KIEU_CONG), ...tron(KIEU_CONG)].slice(0, 5);
  else if (bac === 2) { const c = tron(KIEU_CONG); kieu = [c[0], ...tron([c[1], c[2], ...tron(KIEU_NGUOC).slice(0, 2)])]; }
  else kieu = tron(KIEU_NGUOC);
  return namCau((i) => {
    const an = kieu[i];
    let day: [number, number, number];
    do {
      day = bac === 1 ? [rand(1, 3) * 10, rand(1, 2) * 10, rand(1, 3) * 10] : [rand(1, 4) * 10, rand(1, 3) * 10, rand(1, 4) * 10];
    } while (day[0] + 2 * day[1] + day[2] > 100);
    const v = giaTriThap(day);
    // 'dinh' cũng bắt đầu bằng chữ d: chỉ tính các viên dưới d0, d1, d2.
    const nguoc = an.some((o) => /^d\d$/.test(o)) || (an.includes('g1') && an.includes('d2'));
    return {
      loai: 'thap-cong', day, an,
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

/* Bậc 1: tổng ≤ 60, 3 quả nặng. Bậc 2: tròn chục đến 90, 4 quả nặng.
   Bậc 3: dạng trừ 70 − ? = 30 và số không tròn chục 24 + ? = 54; quả nặng nhiễu sát (±10). */

function raCanBang(bac: Bac): CauCanBang[] {
  const tru = bac === 3 ? tron([true, true, false, false, Math.random() < 0.5]) : [false, false, false, false, false];
  return namCau((i) => {
    const x = rand(1, bac === 1 ? 5 : 8);
    const y = rand(1, (bac === 1 ? 6 : 9) - x);
    const le = bac === 3 && !tru[i] ? rand(1, 9) : 0; // bậc 3: số không tròn chục
    const a = x * 10 + le;
    const can = y * 10;
    const c = a + can;
    let khac: number[];
    if (bac === 3) {
      khac = [can - 10, can + 10, can + 20, can - 20].filter((n) => n >= 10 && n <= 80 && n !== can).slice(0, 3);
      for (let n = 10; khac.length < 3; n += 10) if (n !== can && !khac.includes(n)) khac.push(n);
    } else {
      khac = tron([10, 20, 30, 40, 50, 60, 70, 80].filter((n) => n !== can && (bac === 2 || n <= 50))).slice(0, bac === 1 ? 2 : 3);
    }
    const chon = [can, ...khac].sort((p, q) => p - q);
    if (tru[i]) {
      return {
        loai: 'can-bang', a, c, trongBenTrai: i % 2 === 0, chon, tru: true,
        de: `${c} trừ mấy bằng ${a}? Con đặt quả nặng cho cân thăng bằng: ${a} cộng mấy bằng ${c}?`,
        goiY: [
          `${c} bớt đi mấy thì còn ${a}? Cũng là ${a} thêm mấy thì được ${c}.`,
          `${x + y} chục bớt mấy chục còn ${x} chục? Con lấy ${c} trừ ${a}.`,
        ],
        khen: `Cân thăng bằng rồi! ${c} trừ ${can} bằng ${a}, vì ${a} cộng ${can} bằng ${c}.`,
      };
    }
    return {
      loai: 'can-bang', a, c, trongBenTrai: i % 2 === 0, chon,
      de: `${a} cộng mấy bằng ${c}? Con đặt một quả nặng vào đĩa trống cho cân thăng bằng.`,
      goiY: [
        `Cân nghiêng về bên nặng hơn. Bên có ${a} cần thêm quả nặng để bằng ${c}.`,
        le ? `Hàng đơn vị đều là ${le}. ${x} chục cộng mấy chục bằng ${x + y} chục?` : `${x} chục cộng mấy chục bằng ${x + y} chục? Con lấy ${c} trừ ${a}.`,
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
