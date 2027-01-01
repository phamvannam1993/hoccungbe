// Chủ đề 7 – Phép cộng, phép trừ (không nhớ) trong phạm vi 100 (Toán 1 Kết nối tri thức, Bài 29–33).
// Mỗi màn 5 câu, sinh ngẫu nhiên lúc bé bấm vào màn. Mọi phép tính đều KHÔNG NHỚ, kết quả trong 0–100.

import type { CauChung, ThongTinMan } from '../_khung/KhungTroChoi';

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

export type CauThemQue = CauChung & { loai: 'them-que'; a: number; b: number };
export type CauTronChuc = CauChung & { loai: 'tron-chuc'; phep: Phep; a: number; b: number };
export type CauCotTinh = CauChung & { loai: 'cot-tinh'; phep: Phep; a: number; b: number };
export type CauHuKeo = CauChung & { loai: 'hu-keo'; a: number; b: number };
export type CauBongBay = CauChung & { loai: 'bong-bay'; a: number; b: number; chon: string[] };
/** Tháp: day = 3 viên dưới, giua = 2 viên giữa, dinh = viên trên cùng. an = các ô trống theo thứ tự nên điền. */
export type OThap = 'd0' | 'd1' | 'd2' | 'g0' | 'g1' | 'dinh';
export type CauThapCong = CauChung & { loai: 'thap-cong'; day: [number, number, number]; an: OThap[] };
/** Cân: bên trái a + ô trống, bên phải c (hoặc đảo bên). chon = các quả nặng để chọn. */
export type CauCanBang = CauChung & { loai: 'can-bang'; a: number; c: number; trongBenTrai: boolean; chon: number[] };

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

/* ─────────── 1. Thêm que rời (Bài 29) ─────────── */

function raThemQue(): CauThemQue[] {
  return Array.from({ length: 5 }, (_, i) => {
    const c = i < 2 ? rand(1, 3) : rand(2, 6);
    const d = rand(i === 0 ? 1 : 0, 7);
    const b = rand(1, 9 - d);
    const a = c * 10 + d;
    const kq = a + b;
    return {
      loai: 'them-que', a, b,
      de: `Có ${a} que tính. Thêm ${b} que nữa. Có tất cả bao nhiêu que?`,
      goiY: [
        `Các bó giữ nguyên. Con gộp que rời: ${d} que và ${b} que.`,
        `${d} cộng ${b} bằng mấy? Vẫn còn ${c} bó là ${c} chục.`,
      ],
      khen: `Đúng rồi! ${c} bó giữ nguyên, que rời ${d} cộng ${b} bằng ${dv(kq)}. ${a} cộng ${b} bằng ${kq}.`,
    };
  });
}

/* ─────────── 2. Cộng, trừ số tròn chục (Bài 30) ─────────── */

function raTronChuc(): CauTronChuc[] {
  const phep: Phep[] = ['+', '+', '-', '+', '-'];
  return phep.map((p) => {
    let x: number;
    let y: number;
    if (p === '+') { x = rand(1, 7); y = rand(1, 9 - x); }
    else { x = rand(3, 9); y = rand(1, x - 1); }
    const a = x * 10;
    const b = y * 10;
    const kq = tinh(p, a, b);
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

/* ─────────── 3. Cột tính hai màu (Bài 30, 32) ─────────── */

const goiYCot = (p: Phep, a: number, b: number): [string, string] => [
  `Tính hàng đơn vị trước, ở cột hồng: ${dv(a)} ${dauDoc(p)} ${dv(b)}.`,
  chuc(b) > 0
    ? `Rồi tính hàng chục, ở cột tím: ${chuc(a)} ${dauDoc(p)} ${chuc(b)}.`
    : `Hàng chục chỉ có ${chuc(a)}, con hạ ${chuc(a)} xuống.`,
];

function raCotTinh(): CauCotTinh[] {
  const ds: { p: Phep; ab: [number, number] }[] = [];
  // 2 chữ số + 1 chữ số (làm quen cột), rồi cộng, trừ 2 chữ số.
  { const c = rand(2, 8); const d = rand(1, 7); ds.push({ p: '+', ab: [c * 10 + d, rand(1, 9 - d)] }); }
  ds.push({ p: '+', ab: capCongKhongNho() });
  ds.push({ p: '-', ab: capTruKhongNho() });
  ds.push({ p: '+', ab: capCongKhongNho() });
  ds.push({ p: '-', ab: capTruKhongNho() });
  return ds.map(({ p, ab: [a, b] }) => {
    const kq = tinh(p, a, b);
    return {
      loai: 'cot-tinh', phep: p, a, b,
      de: `Đặt tính rồi tính: ${a} ${dauDoc(p)} ${b}. Con điền hàng đơn vị trước nhé.`,
      goiY: goiYCot(p, a, b),
      khen: `Đúng rồi! Đơn vị: ${dv(a)} ${dauDoc(p)} ${dv(b)} bằng ${dv(kq)}. Chục: ${chuc(a)} ${dauDoc(p)} ${chuc(b)} bằng ${chuc(kq)}. Kết quả ${kq}.`,
    };
  });
}

/* ─────────── 4. Hũ kẹo bớt đi (Bài 31) ─────────── */

function raHuKeo(): CauHuKeo[] {
  return Array.from({ length: 5 }, (_, i) => {
    const c = i < 2 ? rand(1, 4) : rand(2, 7);
    const d = rand(2, 9);
    const b = rand(1, i < 2 ? Math.min(d, 4) : d);
    const a = c * 10 + d;
    const kq = a - b;
    return {
      loai: 'hu-keo', a, b,
      de: `Hũ có ${a} cái kẹo. Hổ lấy đi ${b} cái. Con chạm ${b} cái kẹo rời để Hổ lấy, rồi viết số kẹo còn lại.`,
      goiY: [
        `Túi mười giữ nguyên. Chỉ bớt kẹo rời: ${d} bớt ${b}.`,
        `${d} trừ ${b} bằng mấy? Vẫn còn ${c} túi là ${c} chục.`,
      ],
      khen: `Đúng rồi! ${c} túi giữ nguyên, kẹo rời ${d} trừ ${b} còn ${dv(kq)}. ${a} trừ ${b} bằng ${kq}.`,
    };
  });
}

/* ─────────── 5. Bóng bay bay mất (Bài 32) ─────────── */

function raBongBay(): CauBongBay[] {
  return Array.from({ length: 5 }, () => {
    const [a, b] = capTruKhongNho();
    const kq = a - b;
    const chon = tron([`${a} − ${b}`, `${a} + ${b}`]);
    return {
      loai: 'bong-bay', a, b, chon,
      de: `Hổ cầm ${a} quả bóng bay. Gió thổi bay mất ${b} quả. Hổ còn lại bao nhiêu quả bóng?`,
      goiY: [
        `Bóng bay mất là bớt đi, nên con làm phép trừ: ${a} trừ ${b}. Đơn vị trước nhé.`,
        `Đơn vị: ${dv(a)} trừ ${dv(b)}. Chục: ${chuc(a)} trừ ${chuc(b)}.`,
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

/** Các kiểu che ô — kiểu nào cũng đúng một đáp án; có kiểu phải tính ngược bằng phép trừ. */
const KIEU_THAP: OThap[][] = [
  ['g1', 'dinh'], // drawing: cộng lên
  ['g0', 'dinh'],
  ['d0', 'dinh'], // d0 = g0 − d1
  ['d1', 'g1'], // d1 = g0 − d0
  ['g1', 'd2'], // g1 = đỉnh − g0, rồi d2 = g1 − d1
  ['d2', 'g0'],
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

function raThapCong(): CauThapCong[] {
  // Câu đầu chỉ cộng lên; 4 câu sau trộn, có câu phải tính ngược.
  const dau = tron(KIEU_THAP.slice(0, 2));
  const kieu = [dau[0], ...tron([dau[1], ...KIEU_THAP.slice(2)]).slice(0, 4)];
  return kieu.map((an) => {
    let day: [number, number, number];
    do {
      day = [rand(1, 4) * 10, rand(1, 3) * 10, rand(1, 4) * 10];
    } while (day[0] + 2 * day[1] + day[2] > 100);
    const v = giaTriThap(day);
    const nguoc = an.some((o) => o[0] === 'd') || (an.includes('g1') && an.includes('d2'));
    return {
      loai: 'thap-cong', day, an,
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

function raCanBang(): CauCanBang[] {
  return Array.from({ length: 5 }, (_, i) => {
    const x = rand(1, 7);
    const y = rand(1, 9 - x);
    const a = x * 10;
    const c = (x + y) * 10;
    const can = y * 10;
    const khac = tron([10, 20, 30, 40, 50, 60, 70, 80].filter((n) => n !== can)).slice(0, 3);
    return {
      loai: 'can-bang', a, c, trongBenTrai: i % 2 === 0,
      chon: [can, ...khac].sort((p, q) => p - q),
      de: `${a} cộng mấy bằng ${c}? Con đặt một quả nặng vào đĩa trống cho cân thăng bằng.`,
      goiY: [
        `Cân nghiêng về bên nặng hơn. Bên có ${a} cần thêm quả nặng để bằng ${c}.`,
        `${x} chục cộng mấy chục bằng ${x + y} chục? Con lấy ${c} trừ ${a}.`,
      ],
      khen: `Cân thăng bằng rồi! ${a} cộng ${can} bằng ${c}.`,
    };
  });
}

export function raCau(ma: string): Cau[] {
  switch (ma as MaMan) {
    case 'them-que': return raThemQue();
    case 'tron-chuc': return raTronChuc();
    case 'cot-tinh': return raCotTinh();
    case 'hu-keo': return raHuKeo();
    case 'bong-bay': return raBongBay();
    case 'thap-cong': return raThapCong();
    case 'can-bang': return raCanBang();
    default: return raThemQue();
  }
}
