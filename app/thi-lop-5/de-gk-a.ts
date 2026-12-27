// Đề Toán lớp 5 — xem chung.ts
// Kiểm tra giữa học kì 1, Đề 1 → 15: nội dung tự soạn (không chép sách, đề in hay tài liệu nào), theo phần đầu sách
// Toán 5 tập 1 — Kết nối tri thức: phân số thập phân, hỗn số, các phép tính với phân số, bài toán tổng – tỉ / hiệu – tỉ,
// rút về đơn vị; số thập phân (đọc – viết, giá trị chữ số, so sánh, sắp xếp, làm tròn); viết số đo độ dài, khối lượng,
// diện tích dưới dạng số thập phân; ki-lô-mét vuông, héc-ta.
// Khuôn đề: I. Trắc nghiệm 6 câu × 0,5 điểm; II. Tự luận 5 bài (7 điểm). Số liệu sinh theo hạt giống riêng từng đề
// (cố định, tải lại không đổi). Đề 1 → 8 ở file này, đề 9 → 15 ở de-gk-b.ts (cùng hàm sinh).
import type { RawBai, RawPhieu } from '../thi-lop-1/kieu';
import { int, pick, rngOf, tron, type R } from '../thi-lop-1/de-toan-them';
import { thu } from '../thi-lop-1/de-toan';
import { B, T, gk, ln, loiVan, vn, xep } from './chung';

const can = (ok: boolean) => {
  if (!ok) throw new Error('sinh lại');
};
/** Trắc nghiệm: đáp án + 3 nhiễu khác nhau, xáo thứ tự. */
const TN = (r: R, q: string, dung: string, nhieu: string[]) => {
  const sai = [...new Set(nhieu.filter((x) => x !== dung))].slice(0, 3);
  if (sai.length < 3) throw new Error(`Thiếu nhiễu cho ${dung}`);
  return T(q, tron(r, [dung, ...sai]), dung);
};
const ucln = (a: number, b: number): number => (b ? ucln(b, a % b) : a);
/** Phân số tối giản dạng "a/b" (b = 1 → "a"). */
const ps = (a: number, b: number) => {
  const g = ucln(a, b);
  return b / g === 1 ? String(a / g) : `${a / g}/${b / g}`;
};
/** Số thập phân làm tròn 4 chữ số, viết kiểu Việt Nam. */
const tp = (x: number) => vn(Math.round(x * 10000) / 10000);

/* ─────────── I. Trắc nghiệm ─────────── */

function tn1(r: R, n: number): RawBai {
  if (n % 2) {
    const mau = pick(r, [10, 100, 1000]);
    const tu = thu(() => {
      const t = int(r, 3, 97);
      can(t % 10 !== 0);
      return t;
    });
    const a = `{${tu}/${mau}}`;
    return TN(r, 'Câu 1. Phân số nào dưới đây là phân số thập phân?', a, [`{${mau}/${tu}}`, `{${tu}/${mau / 2}}`, `{${tu}/${mau + 5}}`, `{${tu}/${mau * 3}}`]);
  }
  const tu = thu(() => {
    const t = int(r, 3, 999);
    can(t % 10 !== 0);
    return t;
  });
  const mau = tu < 100 ? 100 : 1000;
  return TN(r, `Câu 1. Viết phân số {${tu}/${mau}} dưới dạng số thập phân được:`, tp(tu / mau), [tp(tu / (mau / 10)), tp(tu / (mau * 10)), tp(tu / (mau / 100))]);
}

function tn2(r: R, n: number): RawBai {
  const [d, t] = thu(() => {
    const d = int(r, 1, 99);
    const t = int(r, 101, 999);
    can(new Set(String(t)).size === 3 && !String(t).includes('0') && !String(d).split('').some((c) => String(t).includes(c)));
    return [d, t];
  });
  const x = d + t / 1000;
  const sau = String(t);
  const k = int(r, 0, 2);
  const c = sau[k];
  const mau = [10, 100, 1000][k];
  const HANG = ['Hàng phần mười', 'Hàng phần trăm', 'Hàng phần nghìn'];
  if (n % 2) return TN(r, `Câu 2. Chữ số ${c} trong số thập phân ${tp(x)} có giá trị là:`, `{${c}/${mau}}`, [10, 100, 1000].filter((m) => m !== mau).map((m) => `{${c}/${m}}`).concat(c));
  return TN(r, `Câu 2. Chữ số ${c} trong số thập phân ${tp(x)} thuộc hàng nào?`, HANG[k], HANG.filter((_, i) => i !== k).concat('Hàng đơn vị', 'Hàng chục'));
}

function tn3(r: R, n: number): RawBai {
  const nguyen = int(r, 2, 15);
  if (n % 2) {
    const mau = pick(r, [10, 100]);
    const tu = thu(() => {
      const t = int(r, 1, mau - 1);
      can(t % 10 !== 0);
      return t;
    });
    return TN(r, `Câu 3. Hỗn số ${nguyen}{${tu}/${mau}} viết dưới dạng số thập phân là:`, tp(nguyen + tu / mau), [tp(nguyen + tu / (mau * 10)), tp(nguyen + tu / (mau / 10)), `${nguyen}${tu}`, tp(tu + nguyen / mau)]);
  }
  const [tu, mau] = thu(() => {
    const mau = int(r, 3, 9);
    const tu = int(r, 1, mau - 1);
    can(ucln(tu, mau) === 1);
    return [tu, mau];
  });
  return TN(r, `Câu 3. Hỗn số ${nguyen}{${tu}/${mau}} được viết thành phân số:`, `{${nguyen * mau + tu}/${mau}}`, [`{${nguyen + tu}/${mau}}`, `{${nguyen * tu + mau}/${mau}}`, `{${nguyen * mau}/${mau}}`, `{${nguyen * mau + tu}/${nguyen}}`]);
}

function tn4(r: R, n: number): RawBai {
  const nguyen = int(r, 2, 80);
  const ds = thu(() => {
    const a = int(r, 1, 9);
    const b = int(r, 1, 9);
    const c = int(r, 1, 9);
    can(new Set([a, b, c]).size === 3);
    const xs = [a * 100 + b * 10 + c, a * 100 + c * 10 + b, b * 100 + a * 10 + c, a * 100 + b * 10].map((t) => nguyen + t / 1000);
    can(new Set(xs).size === 4);
    return xs;
  });
  const lon = n % 2 === 0;
  const ans = lon ? Math.max(...ds) : Math.min(...ds);
  return T(`Câu 4. Số ${lon ? 'lớn' : 'bé'} nhất trong các số ${ds.map(tp).join('; ')} là:`, ds.map(tp), tp(ans));
}

function tn5(r: R, n: number): RawBai {
  switch (n % 3) {
    case 0: {
      const a = int(r, 2, 9);
      const b = int(r, 1, 99);
      return TN(r, `Câu 5. ${a} m ${b} cm = … m. Số thích hợp điền vào chỗ chấm là:`, tp(a + b / 100), [tp(a + b / 10), tp(a + b / 1000), tp(a * 10 + b / 100)]);
    }
    case 1: {
      const a = int(r, 1, 9);
      const b = int(r, 5, 95);
      return TN(r, `Câu 5. ${a} kg ${b} g = … kg. Số thích hợp điền vào chỗ chấm là:`, tp(a + b / 1000), [tp(a + b / 100), tp(a + b / 10000), tp(a * 10 + b / 1000)]);
    }
    default: {
      const ha = int(r, 3, 95);
      return TN(r, `Câu 5. ${ha} ha = … km². Số thích hợp điền vào chỗ chấm là:`, tp(ha / 100), [tp(ha / 10), tp(ha / 1000), String(ha * 100)]);
    }
  }
}

function tn6(r: R, n: number): RawBai {
  const x = thu(() => {
    const x = int(r, 1001, 99999) / 1000;
    can(Math.round(x * 1000) % 100 !== 50 && Math.round(x * 100) % 10 !== 5 && Math.round(x * 1000) % 10 !== 0);
    return x;
  });
  if (n % 2) {
    const t = Math.round(x * 10) / 10;
    return TN(r, `Câu 6. Làm tròn số ${tp(x)} đến hàng phần mười ta được số:`, tp(t), [tp(Math.round(x)), tp(Math.round(x * 100) / 100), tp(t + 0.1), tp(t - 0.1)]);
  }
  const t = Math.round(x);
  return TN(r, `Câu 6. Làm tròn số ${tp(x)} đến số tự nhiên gần nhất ta được số:`, String(t), [String(t + 1), String(t - 1), tp(Math.round(x * 10) / 10), String(t + 10)]);
}

/* ─────────── II. Tự luận ─────────── */

function tl1(r: R): RawBai {
  const a = int(r, 2, 15);
  const b = int(r, 5, 95);
  const c = int(r, 1, 20);
  const d = int(r, 10, 950);
  const e = int(r, 2, 9);
  const g = int(r, 5, 95);
  const h = int(r, 1500, 9800);
  return B('Bài 1 (1,5 điểm). Viết số thập phân thích hợp vào chỗ chấm:', [
    ln([`a) ${a} m ${b} cm = [[n:${tp(a + b / 100)}]] m`, `b) ${c} tấn ${d} kg = [[n:${tp(c + d / 1000)}]] tấn`, `c) ${e} ha ${g} m² = [[n:${tp(e + g / 10000)}]] ha`, `d) ${h} m² = [[n:${tp(h / 10000)}]] ha`], 2),
  ], 1.5);
}

function tl2(r: R): RawBai {
  const [a, b, c, d] = thu(() => {
    const b = int(r, 3, 9);
    const d = int(r, 3, 9);
    const a = int(r, 1, b - 1);
    const c = int(r, 1, d - 1);
    can(b !== d && ucln(a, b) === 1 && ucln(c, d) === 1);
    return [a, b, c, d];
  });
  const cong = ps(a * d + c * b, b * d);
  const [n1, n2] = [int(r, 1, 3), int(r, 1, 3)];
  const [p, q] = thu(() => {
    const q = int(r, 2, 6);
    const p = int(r, 1, q - 1);
    can(ucln(p, q) === 1);
    return [p, q];
  });
  // hỗn số × phân số
  const tuH = n1 * b + a;
  const nhan = ps(tuH * p, b * q);
  const alt = (x: string, y: string) => (x === y ? x : `${x}|${y}`);
  return B('Bài 2 (1,5 điểm). Tính:', [
    ln([`a) {${a}/${b}} + {${c}/${d}} = [[n:${alt(cong, `${a * d + c * b}/${b * d}`)}]]`, `b) ${n1}{${a}/${b}} × {${p}/${q}} = [[n:${alt(nhan, `${tuH * p}/${b * q}`)}]]`, `c) ${n2 + 1}{${c}/${d}} − {${c}/${d}} = [[n:${n2 + 1}]]`], 1),
  ], 1.5);
}

function tl3(r: R): RawBai {
  const ds = thu(() => {
    const nguyen = int(r, 3, 60);
    const xs = tron(r, [int(r, 1, 9) / 10, int(r, 11, 99) / 100, int(r, 101, 999) / 1000, int(r, 1, 9) / 10 + int(r, 1, 9) / 100]).map((t) => nguyen + t);
    can(new Set(xs.map(tp)).size === 4);
    return xs;
  });
  const tang = r() < 0.5;
  return B(`Bài 3 (1 điểm). Sắp xếp các số sau theo thứ tự từ ${tang ? 'bé đến lớn' : 'lớn đến bé'}: ${ds.map(tp).join('; ')}`, [ln([xep(ds, tang)])], 1);
}

function tl4(r: R, n: number): RawBai {
  const [m, k, phan] = thu(() => {
    const k = int(r, 2, 5);
    const m = int(r, 1, 4);
    const phan = int(r, 8, 45);
    can(k !== m && ucln(k, m) === 1);
    return [m, k, phan];
  });
  if (n % 2) {
    // tổng – tỉ
    const tong = phan * (m + k);
    const MAU = [
      [`Hai kho có tất cả ${tong} tấn thóc. Số thóc ở kho thứ nhất bằng {${m}/${k}} số thóc ở kho thứ hai. Hỏi mỗi kho có bao nhiêu tấn thóc?`, 'Kho thứ nhất', 'Kho thứ hai', 'tấn'],
      [`Một mảnh vườn hình chữ nhật có nửa chu vi ${tong} m, chiều rộng bằng {${Math.min(m, k)}/${Math.max(m, k)}} chiều dài. Tính chiều rộng và chiều dài của mảnh vườn.`, 'Chiều rộng', 'Chiều dài', 'm'],
    ][Math.floor(n / 2) % 2];
    const [x, y] = Math.floor(n / 2) % 2 ? [phan * Math.min(m, k), phan * Math.max(m, k)] : [phan * m, phan * k];
    return B(`Bài 4 (2 điểm). ${MAU[0]}`, loiVan([`Đáp số: ${MAU[1]} [[n:${x}]] ${MAU[3]};  ${MAU[2]} [[n:${y}]] ${MAU[3]}`]), 2);
  }
  // hiệu – tỉ (số lớn : số bé = lon : be)
  const [lon, be] = k > m ? [k, m] : [m, k];
  if (Math.floor(n / 2) % 2 === 0) {
    const p = thu(() => {
      const p = int(r, 6, 14);
      can(p * be >= 5 && p * lon <= 60);
      return p;
    });
    return B(`Bài 4 (2 điểm). Mẹ hơn con ${p * (lon - be)} tuổi. Tuổi con bằng {${be}/${lon}} tuổi mẹ. Tính tuổi của mỗi người.`, loiVan([`Đáp số: Mẹ [[n:${p * lon}]] tuổi;  Con [[n:${p * be}]] tuổi`]), 2);
  }
  return B(
    `Bài 4 (2 điểm). Số học sinh nữ của trường nhiều hơn số học sinh nam là ${phan * (lon - be)} bạn. Số học sinh nam bằng {${be}/${lon}} số học sinh nữ. Hỏi trường có bao nhiêu học sinh nam, bao nhiêu học sinh nữ?`,
    loiVan([`Đáp số: Nữ [[n:${phan * lon}]] học sinh;  Nam [[n:${phan * be}]] học sinh`]),
    2,
  );
}

function tl5(r: R, n: number): RawBai {
  const [a, b, c] = thu(() => {
    const a = int(r, 3, 8);
    const don = int(r, 12, 60);
    const c = int(r, 5, 15);
    can(c !== a);
    return [a, don * a, c];
  });
  const don = b / a;
  const MAU = [
    [`Mua ${a} quyển vở hết ${b} nghìn đồng. Hỏi mua ${c} quyển vở như thế hết bao nhiêu nghìn đồng?`, `[[n:${don * c}]] nghìn đồng`],
    [`${a} bao xi măng nặng ${b} kg. Hỏi ${c} bao xi măng như thế nặng bao nhiêu ki-lô-gam?`, `[[n:${don * c}]] kg`],
    [`Một máy cày trong ${a} giờ cày được ${b} a ruộng. Hỏi trong ${c} giờ máy cày đó cày được bao nhiêu a ruộng?`, `[[n:${don * c}]] a`],
  ][n % 3];
  return B(`Bài 5 (1 điểm). ${MAU[0]}`, loiVan([`Đáp số: ${MAU[1]}`]), 1);
}

/* ─────────── Lắp đề ─────────── */

export function deGk5(n: number): RawPhieu {
  const r = rngOf(n * 179426 + 91);
  return gk(
    n,
    'Phân số thập phân, giá trị chữ số trong số thập phân, hỗn số, so sánh – sắp xếp – làm tròn số thập phân, đổi đơn vị đo, cộng – nhân phân số và hỗn số, tổng – tỉ / hiệu – tỉ, rút về đơn vị.',
    [tn1(r, n), tn2(r, n), tn3(r, n), tn4(r, n), tn5(r, n), tn6(r, n)],
    [tl1(r), tl2(r), tl3(r), tl4(r, n), tl5(r, n)],
    0.5,
  );
}

export const DE_GK_A: RawPhieu[] = Array.from({ length: 8 }, (_, i) => deGk5(i + 1));
