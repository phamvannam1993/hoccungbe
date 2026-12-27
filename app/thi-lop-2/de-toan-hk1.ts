// Toán lớp 2 — 20 đề Kiểm tra cuối học kì 1, tự soạn theo sách Toán 2 tập 1 — Kết nối tri thức với cuộc sống:
//   Ôn tập các số đến 100 · số hạng – tổng, số bị trừ – số trừ – hiệu · nhiều hơn, ít hơn ·
//   phép cộng, phép trừ qua 10 trong phạm vi 20 và có nhớ trong phạm vi 100 ·
//   ki-lô-gam, lít, đề-xi-mét – xăng-ti-mét · ngày – giờ, giờ – phút, ngày – tháng, xem đồng hồ, xem lịch ·
//   điểm – đoạn thẳng, ba điểm thẳng hàng, đường gấp khúc, hình tứ giác.
//
// Khung đề (kiểu đề cuối kì I hay gặp ở tiểu học), làm bài 40 phút:
//   PHẦN I. TRẮC NGHIỆM (3 điểm) — 6 câu × 0,5 điểm, khoanh chữ A, B, C, D:
//     Câu 1 số và cấu tạo số · Câu 2 phép cộng, phép trừ, thành phần phép tính · Câu 3 xem đồng hồ, giờ buổi chiều – tối ·
//     Câu 4 xem lịch, đơn vị thời gian · Câu 5 hình học (đường gấp khúc, đoạn thẳng, đếm hình, ba điểm thẳng hàng) ·
//     Câu 6 đo lường (kg, l, dm – cm)
//   PHẦN II. TỰ LUẬN (7 điểm):
//     Bài 1 Đặt tính rồi tính (2 đ) · Bài 2 Tính / điền dấu / số? (1 đ) · Bài 3 Bài toán có lời văn (2 đ) ·
//     Bài 4 Hình học – đo lường (1 đ) · Bài 5 Vận dụng, phát triển tư duy (1 đ)
// Mỗi câu / bài có lời giải ngắn (`giai`), chỉ hiện ở bản đáp án; bài vận dụng có phần phân tích.
// Đề thứ n lấy dạng theo n nên 20 đề phủ đủ các dạng. Số liệu sinh theo hạt giống riêng từng đề — cố định,
// tải lại không đổi. Hình (đồng hồ, đường gấp khúc, hình đếm) vẽ bằng SVG ngay trong file này, không emoji;
// đáp án đếm hình tính theo đúng cách dựng hình (xem từng hàm vẽ).

import { chuoi, cmp, dot, kq, o } from '../thi-lop-1/giai';
import type { RawBai, RawBlock, RawPhieu } from '../thi-lop-1/kieu';
import { int, pick, rngOf, tron, type R } from '../thi-lop-1/de-toan-them';
import { khac, m, thu } from '../thi-lop-1/de-toan';

const hat = (n: number) => rngOf(n * 15485863 + 2027);
const CHU = 'abcdef';
const cau = (so: number, ten: string, blocks: RawBlock[], giai: string): RawBai => ({ title: m(`Câu ${so}. ${ten}`), diem: 0.5, blocks, giai: m(giai) });
const bai = (so: number, diem: number, ten: string, blocks: RawBlock[], giai: string): RawBai => ({ title: m(`Bài ${so}. ${ten}`), diem, blocks, giai: m(giai) });
/** Ném lỗi khi điều kiện sai — dùng trong thu() để sinh lại số liệu. */
const can = (ok: boolean) => {
  if (!ok) throw new Error('sinh lại');
};
const danhChu = (items: string[]) => items.map((s, i) => `${CHU[i]}) ${s}`);

/** Trắc nghiệm: đáp án đúng + 3 nhiễu khác nhau (lấy từ `nhieu`, bỏ trùng). */
function mc(r: R, dung: string, nhieu: string[], cols?: number): RawBlock {
  const sai = [...new Set(nhieu.filter((x) => x !== dung))];
  if (sai.length < 3) throw new Error(`Thiếu lựa chọn nhiễu cho "${dung}"`);
  const opts = tron(r, [dung, ...tron(r, sai).slice(0, 3)]);
  const dai = Math.max(...opts.map((s) => s.length));
  return { t: 'mc', opts, ans: dung, cols: cols ?? (dai > 22 ? 1 : dai > 8 ? 2 : 4) };
}
/** Trắc nghiệm số: nhiễu ngoài 0…100 bị bỏ; thiếu thì thêm số gần đáp án. */
function mcSo(r: R, ans: number, nhieu: number[]): RawBlock {
  const ok = (x: number) => x >= 0 && x <= 100 && x !== ans;
  const ds = [...new Set(nhieu.filter(ok))];
  for (const x of [ans + 1, ans - 1, ans + 2, ans + 10, ans - 10, ans - 2, ans + 3, ans - 3, ans + 5, ans - 5]) if (ds.length < 3 && ok(x) && !ds.includes(x)) ds.push(x);
  return mc(r, String(ans), ds.map(String));
}
const voiHinh = (trai: RawBlock[], svg: string, w = 200): RawBlock => ({ t: 'row', widths: ['3fr', '2fr'], cols: [trai, [{ t: 'svg', svg, w }]] });

/* ─────────── Số liệu ─────────── */

/** Phép cộng có nhớ: hai số có hai chữ số (hoặc số có hai chữ số + số có một chữ số), tổng ≤ 100. */
const cong = (r: R, motSo = false) =>
  thu(() => {
    const a = int(r, 12, 89);
    const b = motSo ? int(r, 3, 9) : int(r, 12, 88);
    can(a % 10 + (b % 10) >= 10 && a + b <= 100);
    return [a, b] as const;
  });
/** Phép trừ có nhớ: số bị trừ có hai chữ số, hiệu ≥ 2. */
const tru = (r: R, motSo = false) =>
  thu(() => {
    const a = int(r, 21, 99);
    const b = motSo ? int(r, 3, 9) : int(r, 12, a - 2);
    can(a % 10 < b % 10 && a - b >= 2);
    return [a, b] as const;
  });
const pt = (a: number, op: '+' | '-', b: number) => `${a} ${op} ${b}`;

/* ─────────── Hình SVG ─────────── */

export const r1 = (x: number) => Math.round(x * 10) / 10;
export const S = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="serif" fill="none" stroke="#222" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
export const chu = (x: number, y: number, s: string | number, size = 16, nghieng = false) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" text-anchor="middle" dominant-baseline="middle" fill="#222" stroke="none"${nghieng ? ' font-style="italic"' : ''}>${s}</text>`;
export const doan = (x1: number, y1: number, x2: number, y2: number, w = 2) => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke-width="${w}"/>`;
export const cham = (x: number, y: number) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="3.5" fill="#222" stroke="none"/>`;

/** Mặt đồng hồ kim: `h` giờ `p` phút. */
function dongHo(h: number, p: number): string {
  const diem = (goc: number, dai: number) => [100 + dai * Math.sin((goc * Math.PI) / 180), 100 - dai * Math.cos((goc * Math.PI) / 180)];
  let s = '<circle cx="100" cy="100" r="92" fill="#fff" stroke-width="3"/>';
  for (let i = 0; i < 60; i++) {
    const [x1, y1] = diem(i * 6, i % 5 ? 86 : 80);
    const [x2, y2] = diem(i * 6, 90);
    s += doan(x1, y1, x2, y2, i % 5 ? 1 : 2.5);
  }
  for (let k = 1; k <= 12; k++) {
    const [x, y] = diem(k * 30, 70);
    s += chu(x, y + 1, k, 18);
  }
  const [hx, hy] = diem(((h % 12) + p / 60) * 30, 38);
  const [mx, my] = diem(p * 6, 57);
  s += doan(100, 100, hx, hy, 6) + doan(100, 100, mx, my, 3);
  s += '<circle cx="100" cy="100" r="5" fill="#222" stroke="none"/>';
  return S(200, 200, s);
}

/** Đường gấp khúc qua các đỉnh A, B, C… (`dai` = độ dài từng đoạn, ghi bên cạnh đoạn). `cao`: đỉnh thứ i ở trên (true) hay dưới. */
export function gapKhuc(dai: number[], cao: boolean[], donVi = 'cm'): string {
  const n = dai.length + 1;
  const buoc = 310 / (n - 1);
  const P = Array.from({ length: n }, (_, i) => [25 + i * buoc, cao[i] ? 42 : 100]);
  let s = `<polyline points="${P.map(([x, y]) => `${r1(x)},${y}`).join(' ')}" stroke-width="2.5"/>`;
  P.forEach(([x, y], i) => (s += cham(x, y) + chu(x, cao[i] ? y - 16 : y + 18, 'ABCDEF'[i], 17, true)));
  dai.forEach((d, i) => {
    const [x1, y1] = P[i];
    const [x2, y2] = P[i + 1];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const l = Math.hypot(dx, dy);
    // pháp tuyến hướng lên trên (hoặc sang trái nếu đoạn nằm ngang)
    let [nx, ny] = [-dy / l, dx / l];
    if (ny > 0 || (ny === 0 && nx > 0)) [nx, ny] = [-nx, -ny];
    s += chu((x1 + x2) / 2 + nx * 17, (y1 + y2) / 2 + ny * 17, `${d} ${donVi}`, 15);
  });
  return S(360, 125, s);
}

/** `k` điểm trên một đường thẳng — số đoạn thẳng = k × (k − 1) : 2 (mỗi cặp điểm cho một đoạn). */
function diemTrenDuong(r: R, k: number): { svg: string; nhan: string[] } {
  const nhan = 'ABCDE'.slice(0, k).split('');
  const xs = thu(() => {
    const xs = [20, ...Array.from({ length: k - 2 }, () => int(r, 40, 220)), 240].sort((a, b) => a - b);
    can(xs.every((x, i) => i === 0 || x - xs[i - 1] >= 34));
    return xs;
  });
  let s = doan(20, 25, 240, 25, 2.5);
  xs.forEach((x, i) => (s += cham(x, 25) + chu(x, 48, nhan[i], 17, true)));
  return { svg: S(260, 60, s), nhan };
}

/** Tam giác có `m` đoạn kẻ từ đỉnh xuống cạnh đáy: m + 2 "tia" từ đỉnh, mỗi cặp tia + đáy là một tam giác → (m + 2)(m + 1) : 2. */
export function tamGiacQuat(r: R, m: number): { svg: string; dem: number } {
  const dinh = [int(r, 95, 145), 14] as const;
  const xs = thu(() => {
    const xs = Array.from({ length: m }, () => int(r, 50, 190)).sort((a, b) => a - b);
    can([15, ...xs, 225].every((x, i, a) => i === 0 || x - a[i - 1] >= 38));
    return xs;
  });
  let s = `<polygon points="${dinh[0]},${dinh[1]} 15,150 225,150" stroke-width="2.5"/>`;
  for (const x of xs) s += doan(dinh[0], dinh[1], x, 150);
  return { svg: S(240, 165, s), dem: ((m + 2) * (m + 1)) / 2 };
}

/** Tứ giác (chữ nhật hoặc hình thang) chia thành `k` phần bằng các đoạn nối cạnh trên – cạnh dưới: số tứ giác = k(k + 1) : 2. */
export function tuGiacDai(r: R, k: number): { svg: string; dem: number } {
  const thang = r() < 0.5;
  const [tl, tr, bl, br] = thang ? [60, 200, 15, 245] : [20, 240, 20, 240];
  const fs = thu(() => {
    const fs = Array.from({ length: k - 1 }, () => int(r, 22, 78) / 100).sort((a, b) => a - b);
    can([0, ...fs, 1].every((f, i, a) => i === 0 || f - a[i - 1] >= 0.22));
    return fs;
  });
  let s = `<polygon points="${tl},20 ${tr},20 ${br},110 ${bl},110" stroke-width="2.5"/>`;
  for (const f of fs) s += doan(tl + (tr - tl) * f, 20, bl + (br - bl) * f, 110);
  return { svg: S(260, 125, s), dem: (k * (k + 1)) / 2 };
}

/** Tam giác có thêm một điểm nằm trên một cạnh: đúng một bộ ba điểm thẳng hàng (kiểm bằng tích chéo). */
function baDiem(r: R): { svg: string; dung: string; sai: string[] } {
  const V = [[30, 130], [230, 130], [int(r, 70, 190), 24]];
  const [i, j] = pick(r, [[0, 1], [0, 2], [1, 2]] as const);
  const t = int(r, 35, 65) / 100;
  const B = [V[i][0] + (V[j][0] - V[i][0]) * t, V[i][1] + (V[j][1] - V[i][1]) * t];
  const P = [...V, B];
  const nhan = tron(r, pick(r, ['ABCD', 'MNPQ', 'DEGH'] as const).split(''));
  const ten = (ids: number[]) => ids.map((x) => nhan[x]).sort().join(', ');
  const cheo = (a: number[], b: number[], c: number[]) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
  const bo = [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]];
  const thang = bo.filter(([a, b, c]) => cheo(P[a], P[b], P[c]) < 1e-6);
  if (thang.length !== 1 || bo.some(([a, b, c]) => cheo(P[a], P[b], P[c]) >= 1e-6 && cheo(P[a], P[b], P[c]) < 2000)) throw new Error('baDiem: hình không rõ');
  const tam = [(V[0][0] + V[1][0] + V[2][0]) / 3, (V[0][1] + V[1][1] + V[2][1]) / 3];
  let s = `<polygon points="${V.map((p) => p.join(',')).join(' ')}" stroke-width="2.5"/>`;
  P.forEach(([x, y], k) => {
    const [dx, dy] = [x - tam[0], y - tam[1]];
    const l = Math.hypot(dx, dy) || 1;
    s += cham(x, y) + chu(x + (dx / l) * 18, y + (dy / l) * 18, nhan[k], 17, true);
  });
  return { svg: S(260, 160, s).replace('viewBox="0 0 260 160"', 'viewBox="0 -8 260 168"'), dung: ten(thang[0]), sai: bo.filter((b) => b !== thang[0]).map(ten) };
}

/* ─────────── Lịch tháng 12/2026 (thứ đúng theo lịch thật) ─────────── */

const THU = ['Chủ nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'];
const thuNgay = (d: number) => THU[new Date(Date.UTC(2026, 11, d)).getUTCDay()];
const viHoa = (s: string) => s[0].toUpperCase() + s.slice(1);
const thuong = (s: string) => s[0].toLowerCase() + s.slice(1);

/* ─────────── PHẦN I. TRẮC NGHIỆM ─────────── */

/** Câu 1 — số và cấu tạo số. */
function cau1(r: R, n: number): RawBai {
  switch (n % 5) {
    case 0: {
      const [a, b] = thu(() => {
        const a = int(r, 2, 9);
        const b = int(r, 1, 9);
        can(a !== b);
        return [a, b];
      });
      return cau(1, `Số gồm ${a} chục và ${b} đơn vị viết là:`, [mcSo(r, a * 10 + b, [b * 10 + a, a * 100 + b, a + b, a * 10])], `${a} chục là ${a * 10}, thêm ${b} đơn vị được ${a * 10 + b}.`);
    }
    case 1: {
      const [a, b] = thu(() => {
        const a = int(r, 2, 8);
        const b = int(r, 1, 8);
        can(a !== b);
        return [a, b];
      });
      const x = a * 10 + b;
      const g = (c: number, d: number) => `${c} chục và ${d} đơn vị`;
      return cau(1, `Số ${x} gồm:`, [mc(r, g(a, b), [g(b, a), g(a, b + 1), g(a + 1, b), `${a} chục và ${b} chục`])], `${x} có chữ số hàng chục là ${a}, chữ số hàng đơn vị là ${b}: ${x} gồm ${a} chục và ${b} đơn vị.`);
    }
    case 2: {
      const x = int(r, 21, 98);
      const sau = n % 2 === 0;
      const ans = sau ? x + 1 : x - 1;
      return cau(1, `Số liền ${sau ? 'sau' : 'trước'} của số ${x} là:`, [mcSo(r, ans, [sau ? x - 1 : x + 1, x, ans + 10, ans - 10])], `Số liền ${sau ? 'sau' : 'trước'} của ${x} là ${x} ${sau ? '+' : '−'} 1 = ${ans}.`);
    }
    case 3: {
      const DAC_BIET: [string, number, number[], string][] = [
        ['Số lớn nhất có hai chữ số là:', 99, [90, 98, 100], 'Các số có hai chữ số từ 10 đến 99, số lớn nhất là 99.'],
        ['Số bé nhất có hai chữ số là:', 10, [11, 1, 99], 'Các số có hai chữ số từ 10 đến 99, số bé nhất là 10.'],
        ['Số tròn chục lớn nhất có hai chữ số là:', 90, [99, 100, 80], 'Các số tròn chục có hai chữ số là 10, 20, …, 90; lớn nhất là 90.'],
        ['Số bé nhất có hai chữ số giống nhau là:', 11, [10, 22, 99], 'Các số có hai chữ số giống nhau là 11, 22, …, 99; bé nhất là 11.'],
        ['Số lớn nhất có hai chữ số khác nhau là:', 98, [99, 89, 90], '99 có hai chữ số giống nhau; số lớn nhất có hai chữ số khác nhau là 98.'],
        ['Số lẻ lớn nhất có hai chữ số là:', 99, [98, 97, 89], 'Số lẻ có chữ số hàng đơn vị là 1, 3, 5, 7, 9; số lẻ lớn nhất có hai chữ số là 99.'],
        ['Số chẵn lớn nhất có hai chữ số là:', 98, [99, 90, 88], 'Số chẵn có chữ số hàng đơn vị là 0, 2, 4, 6, 8; số chẵn lớn nhất có hai chữ số là 98.'],
        ['Số lẻ bé nhất có hai chữ số là:', 11, [10, 13, 1], 'Số có hai chữ số bé nhất là 10 (số chẵn), số lẻ liền sau là 11.'],
      ];
      const [hoi, ans, nhieu, giai] = DAC_BIET[(Math.floor(n / 5) * 3 + 1) % DAC_BIET.length];
      return cau(1, hoi, [mcSo(r, ans, nhieu)], giai);
    }
    default: {
      const buoc = pick(r, [2, 3, 4, 5, 10]);
      const dau = int(r, 5, 99 - 4 * buoc);
      const day = [0, 1, 2, 3, 4].map((i) => dau + i * buoc);
      const an = int(r, 2, 4);
      return cau(1, `Số thích hợp điền vào ô trống trong dãy số: ${day.map((x, i) => (i === an ? '☐' : x)).join(', ')} là:`,
        [mcSo(r, day[an], [day[an] + 1, day[an] - 1, day[an] + buoc, day[an] - 2 * buoc])], `Hai số liền nhau trong dãy hơn kém nhau ${buoc} đơn vị: ${day[an - 1]} + ${buoc} = ${day[an]}.`);
    }
  }
}

/** Câu 2 — phép cộng, phép trừ: tổng / hiệu, kết quả lớn nhất – bé nhất, số ở ô trống, tên thành phần. */
function cau2(r: R, n: number): RawBai {
  switch (n % 4) {
    case 0: {
      if (n % 8 === 0) {
        const [a, b] = cong(r);
        return cau(2, `Tổng của ${a} và ${b} là:`, [mcSo(r, a + b, [a + b - 10, a + b + 10, a - b > 0 ? a - b : a + b + 1, a + b - 1])], `Tổng của ${a} và ${b}: ${a} + ${b} = ${a + b}.`);
      }
      const [a, b] = tru(r);
      return cau(2, `Hiệu của ${a} và ${b} là:`, [mcSo(r, a - b, [a + b, a - b + 10, a - b - 10, a - b + 1])], `Hiệu của ${a} và ${b}: ${a} − ${b} = ${a - b}.`);
    }
    case 1: {
      const lon = Math.floor(n / 4) % 2 === 0;
      const es = thu(() => {
        const ds = [cong(r), tru(r), cong(r, true), tru(r)].map((p, i) => (i % 2 ? pt(p[0], '-', p[1]) : pt(p[0], '+', p[1])));
        const vs = ds.map(kq);
        can(new Set(vs).size === 4);
        return ds;
      });
      const vs = es.map(kq);
      const ans = es[vs.indexOf(lon ? Math.max(...vs) : Math.min(...vs))];
      return cau(2, `Phép tính có kết quả ${lon ? 'lớn' : 'bé'} nhất là:`, [mc(r, m(ans), es.map(m))],
        `Ta có ${es.map((e) => `${e} = ${kq(e)}`).join(', ')}. Kết quả ${lon ? 'lớn' : 'bé'} nhất là ${kq(ans)}.`);
    }
    case 2: {
      const kieu = Math.floor(n / 4) % 3;
      if (kieu === 0) {
        const [x, b] = cong(r);
        const c = x + b;
        return cau(2, `Số thích hợp điền vào ô trống: ☐ + ${b} = ${c}`, [mcSo(r, x, [c + b, x + 10, x - 10, x + 2])], `Số hạng = tổng − số hạng kia: ${c} − ${b} = ${x}.`);
      }
      if (kieu === 1) {
        const [a, x] = tru(r);
        const c = a - x;
        return cau(2, `Số thích hợp điền vào ô trống: ${a} − ☐ = ${c}`, [mcSo(r, x, [a + c, x + 10, x - 10, c])], `Số trừ = số bị trừ − hiệu: ${a} − ${c} = ${x}.`);
      }
      const [x, b] = tru(r);
      const c = x - b;
      return cau(2, `Số thích hợp điền vào ô trống: ☐ − ${b} = ${c}`, [mcSo(r, x, [c - b >= 0 ? c - b : x - 1, x + 10, x - 10, x + 1])], `Số bị trừ = hiệu + số trừ: ${c} + ${b} = ${x}.`);
    }
    default: {
      if (Math.floor(n / 4) % 2) {
        const [a, b] = cong(r);
        return cau(2, `Trong phép cộng có hai số hạng là ${a} và ${b}. Tổng của phép cộng đó là:`, [mcSo(r, a + b, [a + b - 10, a + b + 10, a + b + 1, Math.abs(a - b)])], `Tổng = số hạng + số hạng: ${a} + ${b} = ${a + b}.`);
      }
      const [a, b] = tru(r);
      return cau(2, `Số bị trừ là ${a}, số trừ là ${b}. Hiệu là:`, [mcSo(r, a - b, [a + b, a - b + 10, a - b - 10, a - b - 1])], `Hiệu = số bị trừ − số trừ: ${a} − ${b} = ${a - b}.`);
    }
  }
}

/** Câu 3 — xem đồng hồ (giờ đúng, giờ rưỡi, 15 phút) · giờ buổi chiều, buổi tối. */
const docGio = (h: number, p: number) => (p ? `${h} giờ ${p} phút` : `${h} giờ`);
/** Buổi của giờ từ 13 đến 23: chiều 13–17, tối 18–21, đêm 22–23. */
const buoi = (x: number) => (x <= 17 ? 'chiều' : x <= 21 ? 'tối' : 'đêm');
const goiGio = (x: number) => `${x - 12} giờ ${buoi(x)}`;
/** `gio`: nhận giờ – phút của mặt đồng hồ (nếu có) để Bài 4 không vẽ lại cùng giờ. */
function cau3(r: R, n: number, gio: number[]): RawBai {
  if (n % 3 === 0) {
    // đề 3, 6, …, 18 lấy giờ khác nhau; tránh 17, 18 giờ (lúc chuyển chiều – tối, sách gọi được cả hai cách)
    const h = [19, 14, 20, 15, 21, 16][(n / 3 - 1) % 6];
    const k = h - 12;
    // nhiễu: đúng số nhưng sai buổi (sáng) · giờ khác gọi đúng buổi (mọi phương án đều là giờ có thật)
    const khacGio = [h + 2, h - 2, h + 1, h - 1].filter((x) => x >= 13 && x <= 23).map(goiGio);
    return cau(3, `${h} giờ còn gọi là:`, [mc(r, goiGio(h), [`${k} giờ sáng`, ...khacGio])],
      `Bớt đi 12 giờ: ${h} − 12 = ${k}. Vậy ${h} giờ còn gọi là ${goiGio(h)}.`);
  }
  const h = int(r, 1, 12);
  const p = pick(r, n % 3 === 1 ? [0, 30] : [15, 30]);
  gio.push(h, p);
  const so = p / 5; // số kim phút chỉ
  const h2 = (h % 12) + 1;
  const nhieu = [docGio(h, p === 30 ? 15 : 30), docGio(h2, p), docGio(so || 12, h * 5 < 60 ? h * 5 : 0), docGio(h === 1 ? 12 : h - 1, p), docGio(h, p ? 0 : 30)];
  const kimGio = p ? `chỉ ${p === 30 ? 'giữa' : 'quá'} số ${h}${p === 30 ? ` và số ${h2}` : ' một chút'}` : `chỉ số ${h}`;
  return cau(3, 'Đồng hồ dưới đây chỉ:', [voiHinh([mc(r, docGio(h, p), nhieu, 2)], dongHo(h, p), 160)],
    `Kim ngắn (kim giờ) ${kimGio}, kim dài (kim phút) chỉ số ${so || 12} nên đồng hồ chỉ ${docGio(h, p)}.`);
}

/** Câu 4 — xem lịch (thứ tuần sau, tuần trước), số ngày trong tháng, đơn vị thời gian. */
function cau4(r: R, n: number): RawBai {
  switch (n % 4) {
    case 0:
    case 1: {
      const sau = n % 4 === 0;
      const d = sau ? int(r, 2, 24) : int(r, 8, 30);
      const ans = sau ? d + 7 : d - 7;
      const thu = thuNgay(d);
      return cau(4, `Hôm nay là ${thu} ngày ${d} tháng 12. ${viHoa(thu)} tuần ${sau ? 'sau' : 'trước'} là ngày:`,
        [mc(r, `ngày ${ans}`, [d + 1, sau ? d - 7 : d + 7, ans + 1, ans - 1, d + 6].filter((x) => x >= 1 && x <= 31).map((x) => `ngày ${x}`))],
        `Một tuần có 7 ngày: ${d} ${sau ? '+' : '−'} 7 = ${ans}. ${viHoa(thu)} tuần ${sau ? 'sau' : 'trước'} là ngày ${ans} tháng 12.`);
    }
    case 2: {
      const DV: [string, number, number[], string][] = [
        ['1 giờ = … phút. Số thích hợp điền vào chỗ chấm là:', 60, [100, 30, 24], '1 giờ = 60 phút.'],
        ['Một ngày có bao nhiêu giờ?', 24, [12, 60, 7], 'Một ngày có 24 giờ, tính từ 12 giờ đêm hôm trước đến 12 giờ đêm hôm sau.'],
        ['Một tuần lễ có bao nhiêu ngày?', 7, [5, 6, 10], 'Một tuần lễ có 7 ngày: thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật.'],
        ['Kim giờ quay hết một vòng mặt đồng hồ là bao nhiêu giờ?', 12, [24, 60, 10], 'Mặt đồng hồ có 12 số; kim giờ đi từ số này sang số tiếp theo hết 1 giờ nên quay hết một vòng là 12 giờ.'],
        ['Kim phút quay hết một vòng mặt đồng hồ là bao nhiêu phút?', 60, [12, 24, 100], 'Kim phút quay hết một vòng thì kim giờ đi được 1 giờ; 1 giờ = 60 phút.'],
      ];
      // đề 2, 6, 10, 14, 18 lấy 5 câu khác nhau
      const [hoi, ans, nhieu, giai] = DV[Math.floor(n / 4) % DV.length];
      return cau(4, hoi, [mcSo(r, ans, nhieu)], giai);
    }
    default: {
      // đề 3, 7, 11, 15, 19 lấy 5 câu khác nhau. Chỉ hỏi số ngày của tháng 12 (tháng đang học, như đề mẫu);
      // số ngày các tháng khác phải thuộc lòng — chưa học ở lớp 2 — nên các đề còn lại hỏi xem lịch tháng 12.
      const j = Math.floor(n / 4) % 5;
      if (j === 0) return cau(4, 'Tháng 12 có bao nhiêu ngày?', [mcSo(r, 31, [28, 29, 30, 7])], 'Xem tờ lịch tháng 12: ngày cuối cùng là ngày 31, vậy tháng 12 có 31 ngày.');
      const d = int(r, 4, 27);
      const X = thuNgay(d);
      if (j === 2 || j === 3) {
        // ngày mai / hôm qua: chọn đúng cả thứ lẫn ngày
        const mai = j === 2;
        const d2 = mai ? d + 1 : d - 1;
        const dSai = mai ? d - 1 : d + 1;
        const tDung = thuNgay(d2);
        const tSai = thuNgay(dSai);
        const g = (t: string, x: number) => `${t}, ngày ${x} tháng 12`;
        return cau(4, `Hôm nay là ${X} ngày ${d} tháng 12. ${mai ? 'Ngày mai' : 'Hôm qua'} là:`, [mc(r, g(tDung, d2), [g(tDung, dSai), g(tSai, d2), g(tSai, dSai)], 1)],
          `${mai ? 'Ngày mai' : 'Hôm qua'} là ngày ${mai ? 'liền sau' : 'liền trước'} hôm nay: ${d} ${mai ? '+' : '−'} 1 = ${d2}; thứ ${mai ? 'liền sau' : 'liền trước'} ${X} là ${tDung}. Vậy ${mai ? 'ngày mai' : 'hôm qua'} là ${g(tDung, d2)}.`);
      }
      // j = 1: đếm tiếp trên lịch · j = 4: đếm lùi
      const tien = j === 1;
      const k = int(r, 2, 3);
      const ds = Array.from({ length: k + 1 }, (_, i) => (tien ? d + i : d - i));
      const d2 = ds[k];
      return cau(4, `Ngày ${d} tháng 12 là ${X}. Ngày ${d2} tháng 12 là:`, [mc(r, thuNgay(d2), [-1, 1, 2, -2, 3].map((x) => thuNgay(d2 + x)))],
        `Đếm ${tien ? 'tiếp' : 'lùi'} trên lịch: ${ds.map((x) => `ngày ${x} là ${thuNgay(x)}`).join(', ')}. Vậy ngày ${d2} tháng 12 là ${thuNgay(d2)}.`);
    }
  }
}

/** Câu 5 — hình học: độ dài đường gấp khúc · đếm đoạn thẳng · đếm hình tam giác · đếm hình tứ giác · ba điểm thẳng hàng. */
function cau5(r: R, n: number): RawBai {
  switch (n % 5) {
    case 0: {
      const k = pick(r, [3, 3, 4]);
      const dai = Array.from({ length: k }, () => int(r, 2, 9));
      const ten = 'ABCDE'.slice(0, k + 1);
      const tong = dai.reduce((s, x) => s + x, 0);
      const cao = Array.from({ length: k + 1 }, (_, i) => (i % 2 === 0) !== (n % 2 === 0));
      return cau(5, `Độ dài đường gấp khúc ${ten} là:`, [mc(r, `${tong} cm`, [tong - dai[k - 1], tong + 1, tong - 1, tong + 2, tong + 10].map((x) => `${x} cm`)), { t: 'svg', svg: gapKhuc(dai, cao), w: 260 }],
        `Độ dài đường gấp khúc bằng tổng độ dài các đoạn thẳng: ${dai.join(' + ')} = ${tong} (cm).`);
    }
    case 1: {
      const k = pick(r, [3, 4]);
      const { svg, nhan } = diemTrenDuong(r, k);
      const dem = (k * (k - 1)) / 2;
      const cap = nhan.flatMap((a, i) => nhan.slice(i + 1).map((b) => a + b));
      return cau(5, 'Trên hình bên có bao nhiêu đoạn thẳng?', [voiHinh([mcSo(r, dem, [k - 1, k, dem + 1, dem - 1, dem + 2])], svg, 220)],
        `Lấy hai điểm bất kì làm hai đầu mút, ta được các đoạn thẳng: ${cap.join(', ')}. Có ${dem} đoạn thẳng.`);
    }
    case 2: {
      const k = n % 2 ? 1 : 2;
      const { svg, dem } = tamGiacQuat(r, k);
      return cau(5, 'Hình bên có bao nhiêu hình tam giác?', [voiHinh([mcSo(r, dem, [k + 1, dem + 1, dem - 1, dem + 2, 2])], svg, 190)],
        k === 1 ? 'Có 2 tam giác nhỏ và 1 tam giác lớn ghép từ hai tam giác nhỏ: 2 + 1 = 3 hình tam giác.' : 'Có 3 tam giác đơn, 2 tam giác ghép từ hai hình, 1 tam giác ghép từ ba hình: 3 + 2 + 1 = 6 hình tam giác.');
    }
    case 3: {
      const k = n % 2 ? 3 : 2;
      const { svg, dem } = tuGiacDai(r, k);
      return cau(5, 'Hình bên có bao nhiêu hình tứ giác?', [voiHinh([mcSo(r, dem, [k, dem + 1, dem - 1, dem + 2, 4])], svg, 200)],
        k === 2 ? 'Có 2 tứ giác nhỏ và 1 tứ giác lớn ghép từ hai hình: 2 + 1 = 3 hình tứ giác.' : 'Có 3 tứ giác đơn, 2 tứ giác ghép từ hai hình, 1 tứ giác ghép từ ba hình: 3 + 2 + 1 = 6 hình tứ giác.');
    }
    default: {
      const { svg, dung, sai } = baDiem(r);
      return cau(5, 'Trong hình bên, ba điểm thẳng hàng là:', [voiHinh([mc(r, dung, sai, 2)], svg, 200)], `Ba điểm ${dung} cùng nằm trên một cạnh (một đường thẳng) nên thẳng hàng.`);
    }
  }
}

/** Câu 6 — đo lường: nặng hơn – nhẹ hơn (kg), nhiều hơn – ít hơn (l), đổi dm – cm. */
const CAN = [
  { a: 'Thùng táo', b: 'thùng lê', nhieu: 'nặng hơn', it: 'nhẹ hơn', hoi: 'nặng', dv: 'kg' },
  { a: 'Bao ngô', b: 'bao khoai', nhieu: 'nặng hơn', it: 'nhẹ hơn', hoi: 'nặng', dv: 'kg' },
  { a: 'Bao gạo', b: 'bao đỗ', nhieu: 'nặng hơn', it: 'nhẹ hơn', hoi: 'nặng', dv: 'kg' },
  { a: 'Thùng sơn xanh', b: 'thùng sơn trắng', nhieu: 'chứa nhiều hơn', it: 'chứa ít hơn', hoi: 'chứa', dv: 'l' },
  { a: 'Bể thứ nhất', b: 'bể thứ hai', nhieu: 'chứa nhiều hơn', it: 'chứa ít hơn', hoi: 'chứa', dv: 'l' },
  { a: 'Can dầu đỏ', b: 'can dầu xanh', nhieu: 'đựng nhiều hơn', it: 'đựng ít hơn', hoi: 'đựng', dv: 'l' },
];
function cau6(r: R, n: number): RawBai {
  switch (n % 5) {
    case 0:
    case 1: {
      const c = CAN[(n * 5 + int(r, 0, 5)) % CAN.length];
      const it = n % 2 === 0;
      const [a, k] = thu(() => {
        const ak = it ? tru(r, true) : cong(r, true);
        can(ak[0] <= (it ? 70 : 60));
        return ak;
      });
      const ans = it ? a - k : a + k;
      const dv = c.dv;
      return cau(6, `${c.a} ${c.hoi} ${a} ${dv}, ${c.b} ${it ? c.it : c.nhieu} ${thuong(c.a)} ${k} ${dv}. ${viHoa(c.b)} ${c.hoi}:`,
        [mc(r, `${ans} ${dv}`, [it ? a + k : a - k, ans + 10, ans - 10, ans + 1].map((x) => `${x} ${dv}`))],
        `${viHoa((it ? c.it : c.nhieu).replace(/^(chứa|đựng) /, ''))} thì làm phép ${it ? 'trừ' : 'cộng'}: ${a} ${it ? '−' : '+'} ${k} = ${ans} (${dv}).`);
    }
    case 2: {
      // đề 2, 7, 12, 17 lấy số khác nhau
      const a = [4, 6, 3, 8][Math.floor(n / 5) % 4];
      return cau(6, `${a} dm = … cm. Số thích hợp điền vào chỗ chấm là:`, [mcSo(r, a * 10, [a, a * 100 > 100 ? a + 10 : a * 100, a * 10 + 1, a * 10 - 10])], `1 dm = 10 cm nên ${a} dm = ${a * 10} cm.`);
    }
    case 3: {
      const a = [3, 5, 7, 2][Math.floor(n / 5) % 4];
      const b = int(r, 1, 9);
      return cau(6, `${a} dm ${b} cm = … cm. Số thích hợp điền vào chỗ chấm là:`, [mcSo(r, a * 10 + b, [a + b, b * 10 + a, a * 10, a * 10 + b - 10, a * 100 + b])], `${a} dm = ${a * 10} cm; ${a * 10} cm + ${b} cm = ${a * 10 + b} cm.`);
    }
    default: {
      const a = [6, 4, 9, 5][Math.floor(n / 5) % 4];
      return cau(6, `${a * 10} cm = … dm. Số thích hợp điền vào chỗ chấm là:`, [mcSo(r, a, [a * 10, a * 100, a + 1, 10])], `10 cm = 1 dm nên ${a * 10} cm = ${a} dm.`);
    }
  }
}

/* ─────────── PHẦN II. TỰ LUẬN ─────────── */

/** Bài 1 (2 đ) — Đặt tính rồi tính: 2 phép cộng có nhớ, 2 phép trừ có nhớ (có đề trừ từ 100). */
function bai1(r: R, n: number): RawBai {
  const es = thu(() => {
    const a = cong(r);
    const b = cong(r, true);
    const c = tru(r);
    const d = n % 3 === 0 ? ([100, int(r, 12, 88)] as const) : tru(r, true);
    const es = [pt(a[0], '+', a[1]), pt(b[0], '+', b[1]), pt(c[0], '-', c[1]), pt(d[0], '-', d[1])];
    can(d[0] - d[1] >= 2);
    return es;
  });
  return bai(1, 2, 'Đặt tính rồi tính:', [{ t: 'cols', items: es.map((e) => `${e} = ${kq(e)}`) }], danhChu(es.map((e) => `${e} = ${kq(e)}`)).join('; ') + '.');
}

/** Bài 2 (1 đ) — điền dấu >, <, = · tính (dãy hai phép tính) · Số? (chuỗi phép tính) · Số? (thành phần chưa biết). */
function bai2(r: R, n: number): RawBai {
  switch (n % 4) {
    case 0: {
      const xs = khac(4, (i) =>
        thu(() => {
          const [a, b] = i % 2 ? tru(r) : cong(r);
          const e = pt(a, i % 2 ? '-' : '+', b);
          const p = kq(e) + pick(r, [-2, -1, 0, 1, 2, 10, -10]);
          can(p >= 1 && p <= 100); // vế phải ngoài 1…100 thì sinh lại, không kẹp
          return `${e} ? ${p}`;
        }),
      );
      const giai = xs.map((s, i) => {
        const [l, p] = s.split(' ? ');
        const v = kq(l);
        return `${CHU[i]}) ${l} = ${v} nên điền dấu ${v === Number(p) ? '=' : v < Number(p) ? '<' : '>'}`;
      });
      return bai(2, 1, 'Điền dấu >, <, = thích hợp vào chỗ chấm:', [{ t: 'lines', cols: 2, items: danhChu(xs.map((s) => cmp(s, false))) }], `${giai.join('; ')}.`);
    }
    case 1: {
      const xs = khac(4, (i) =>
        thu(() => {
          if (i < 2) {
            const [a, b] = cong(r, i === 1);
            const c = int(r, 5, Math.min(39, a + b - 2));
            can((a + b) % 10 < c % 10);
            return `${a} + ${b} - ${c}`;
          }
          const [a, b] = tru(r, i === 3);
          const c = int(r, 4, 39);
          can(a - b + c <= 100);
          return `${a} - ${b} + ${c}`;
        }),
      );
      const buoc = (e: string) => {
        const t = e.split(' ');
        const v1 = kq(t.slice(0, 3).join(' '));
        return `${e} = ${v1} ${t[3]} ${t[4]} = ${kq(e)}`;
      };
      return bai(2, 1, 'Tính:', [{ t: 'lines', cols: 2, items: danhChu(xs.map((e) => `${m(e)} = ${dot(kq(e))}`)) }], danhChu(xs.map(buoc)).join('; ') + '.');
    }
    case 2: {
      const { s, giai } = thu(() => {
        const a = int(r, 12, 48);
        const b = int(r, 13, 49);
        const c = int(r, 4, 9);
        const d = int(r, 3, 9);
        can(a % 10 + (b % 10) >= 10 && (a + b) % 10 < c && c !== d && a + b <= 99 && a + b - c + d <= 100); // c ≠ d: tránh −c rồi +c về lại số cũ
        const v = [a, a + b, a + b - c, a + b - c + d];
        return { s: `${a} +${b} _ -${c} _ +${d} _`, giai: `${a} + ${b} = ${v[1]}; ${v[1]} − ${c} = ${v[2]}; ${v[2]} + ${d} = ${v[3]}. Các số cần điền: ${v.slice(1).join(', ')}.` };
      });
      return bai(2, 1, 'Số?', [{ t: 'arrows', rows: [chuoi(s)] }], giai);
    }
    default: {
      const [a1, b1] = cong(r);
      const [a2, b2] = cong(r, true);
      const [a3, b3] = tru(r);
      const [a4, b4] = tru(r, true);
      const items = [`${o(a1)} + ${b1} = ${a1 + b1}`, `${a2} + ${o(b2)} = ${a2 + b2}`, `${o(a3)} − ${b3} = ${a3 - b3}`, `${a4} − ${o(b4)} = ${a4 - b4}`];
      return bai(2, 1, 'Số?', [{ t: 'lines', cols: 2, items: danhChu(items) }],
        `a) ${a1 + b1} − ${b1} = ${a1}; b) ${a2 + b2} − ${a2} = ${b2}; c) số bị trừ = hiệu + số trừ: ${a3 - b3} + ${b3} = ${a3}; d) số trừ = số bị trừ − hiệu: ${a4} − ${a4 - b4} = ${b4}.`);
    }
  }
}

/** Bài 3 (2 đ) — bài toán có lời văn: nhiều hơn · ít hơn · gộp (tổng) · bớt đi (còn lại) · tìm một phần. */
type LV = { de: (a: number, b: number) => string; hoi: string; dv: string; vt: string };
const NHIEU: LV[] = [
  { de: (a, b) => `Tổ Một gấp được ${a} chiếc thuyền giấy, tổ Hai gấp được nhiều hơn tổ Một ${b} chiếc. Hỏi tổ Hai gấp được bao nhiêu chiếc thuyền giấy?`, hoi: 'Số thuyền giấy tổ Hai gấp được là', dv: 'chiếc thuyền', vt: 'chiếc' },
  { de: (a, b) => `Cây bưởi nhà Lan có ${a} quả, cây cam có nhiều hơn cây bưởi ${b} quả. Hỏi cây cam có bao nhiêu quả?`, hoi: 'Số quả cam trên cây là', dv: 'quả', vt: 'quả' },
  { de: (a, b) => `Sợi dây xanh dài ${a} cm, sợi dây đỏ dài hơn sợi dây xanh ${b} cm. Hỏi sợi dây đỏ dài bao nhiêu xăng-ti-mét?`, hoi: 'Sợi dây đỏ dài là', dv: 'cm', vt: 'cm' },
  { de: (a, b) => `Thùng thứ nhất đựng ${a} l nước mắm, thùng thứ hai đựng nhiều hơn thùng thứ nhất ${b} l. Hỏi thùng thứ hai đựng bao nhiêu lít nước mắm?`, hoi: 'Thùng thứ hai đựng số lít nước mắm là', dv: 'l', vt: 'l' },
];
const IT: LV[] = [
  { de: (a, b) => `Đội Xanh trồng được ${a} cây keo, đội Vàng trồng được ít hơn đội Xanh ${b} cây. Hỏi đội Vàng trồng được bao nhiêu cây keo?`, hoi: 'Số cây keo đội Vàng trồng được là', dv: 'cây', vt: 'cây' },
  { de: (a, b) => `Bao gạo nếp nặng ${a} kg, bao gạo tẻ nhẹ hơn bao gạo nếp ${b} kg. Hỏi bao gạo tẻ nặng bao nhiêu ki-lô-gam?`, hoi: 'Bao gạo tẻ nặng là', dv: 'kg', vt: 'kg' },
  { de: (a, b) => `Cuộn dây đỏ dài ${a} dm, cuộn dây xanh ngắn hơn cuộn dây đỏ ${b} dm. Hỏi cuộn dây xanh dài bao nhiêu đề-xi-mét?`, hoi: 'Cuộn dây xanh dài là', dv: 'dm', vt: 'dm' },
  { de: (a, b) => `Lớp 2B có ${a} quyển vở mới, lớp 2C có ít hơn lớp 2B ${b} quyển. Hỏi lớp 2C có bao nhiêu quyển vở mới?`, hoi: 'Số quyển vở mới lớp 2C có là', dv: 'quyển vở', vt: 'quyển' },
];
const GOP: LV[] = [
  { de: (a, b) => `Buổi sáng nhà bác Tư hái được ${a} kg chè, buổi chiều hái được ${b} kg chè. Hỏi cả ngày nhà bác Tư hái được bao nhiêu ki-lô-gam chè?`, hoi: 'Cả ngày nhà bác Tư hái được số ki-lô-gam chè là', dv: 'kg', vt: 'kg' },
  { de: (a, b) => `Tủ sách của lớp có ${a} quyển truyện cổ tích và ${b} quyển truyện khoa học. Hỏi tủ sách có tất cả bao nhiêu quyển truyện?`, hoi: 'Tủ sách có tất cả số quyển truyện là', dv: 'quyển', vt: 'quyển' },
  { de: (a, b) => `Vườn nhà Mai có ${a} cây chuối và ${b} cây đu đủ. Hỏi vườn nhà Mai có tất cả bao nhiêu cây chuối và đu đủ?`, hoi: 'Vườn nhà Mai có tất cả số cây là', dv: 'cây', vt: 'cây' },
  { de: (a, b) => `Bể thứ nhất có ${a} l nước, bể thứ hai có ${b} l nước. Hỏi cả hai bể có bao nhiêu lít nước?`, hoi: 'Cả hai bể có số lít nước là', dv: 'l', vt: 'l' },
];
const BOT: LV[] = [
  { de: (a, b) => `Đàn vịt có ${a} con đang bơi dưới ao, có ${b} con lên bờ. Hỏi dưới ao còn lại bao nhiêu con vịt?`, hoi: 'Dưới ao còn lại số con vịt là', dv: 'con vịt', vt: 'con' },
  { de: (a, b) => `Cửa hàng có ${a} chiếc mũ bảo hiểm, đã bán ${b} chiếc. Hỏi cửa hàng còn lại bao nhiêu chiếc mũ bảo hiểm?`, hoi: 'Cửa hàng còn lại số chiếc mũ bảo hiểm là', dv: 'chiếc mũ', vt: 'chiếc' },
  { de: (a, b) => `Một tấm vải dài ${a} dm, cô thợ may cắt đi ${b} dm để may áo. Hỏi tấm vải còn lại dài bao nhiêu đề-xi-mét?`, hoi: 'Tấm vải còn lại dài là', dv: 'dm', vt: 'dm' },
  { de: (a, b) => `Thùng có ${a} l sữa, người bán hàng đã rót ra ${b} l. Hỏi thùng còn lại bao nhiêu lít sữa?`, hoi: 'Thùng còn lại số lít sữa là', dv: 'l', vt: 'l' },
];
const PHAN: LV[] = [
  { de: (a, b) => `Khối lớp Hai có ${a} bạn tham gia đồng diễn, trong đó có ${b} bạn nam. Hỏi có bao nhiêu bạn nữ tham gia đồng diễn?`, hoi: 'Số bạn nữ tham gia đồng diễn là', dv: 'bạn', vt: 'bạn' },
  { de: (a, b) => `Chuồng nhà bà có ${a} con thỏ, trong đó có ${b} con thỏ trắng, còn lại là thỏ xám. Hỏi có bao nhiêu con thỏ xám?`, hoi: 'Số con thỏ xám là', dv: 'con', vt: 'con' },
  { de: (a, b) => `Trang trại nhà bác Ba có ${a} con gà, trong đó có ${b} con gà trống, còn lại là gà mái. Hỏi trang trại có bao nhiêu con gà mái?`, hoi: 'Số con gà mái là', dv: 'con gà mái', vt: 'con' },
  { de: (a, b) => `Thùng hàng có ${a} hộp sữa, trong đó có ${b} hộp sữa dâu, còn lại là sữa sô-cô-la. Hỏi thùng hàng có bao nhiêu hộp sữa sô-cô-la?`, hoi: 'Số hộp sữa sô-cô-la là', dv: 'hộp sữa', vt: 'hộp' },
];
function bai3(r: R, n: number): RawBai {
  const kieu = n % 5;
  const ds = [NHIEU, IT, GOP, BOT, PHAN][kieu];
  const lv = ds[Math.floor(n / 5) % ds.length]; // 4 đề cùng dạng lấy 4 mẫu văn khác nhau
  const [a, b] = kieu === 0 ? thu(() => { const [a, b] = cong(r); can(a <= 79 && b <= 29); return [a, b]; }) : kieu === 2 ? thu(() => { const [a, b] = cong(r); can(a !== b); return [a, b]; }) : thu(() => { const [a, b] = tru(r); can(a >= 40 && a - b >= 10 && (kieu !== 1 || b <= 29)); return [a, b]; });
  const cong_ = kieu === 0 || kieu === 2;
  const ans = cong_ ? a + b : a - b;
  return bai(3, 2, lv.de(a, b), [{ t: 'text', text: 'Bài giải', italic: true }, { t: 'viet', dong: 3 }, { t: 'text', text: `Đáp số: ${o(ans)} ${lv.dv}` }],
    `Bài giải. ${lv.hoi}: ${a} ${cong_ ? '+' : '−'} ${b} = ${ans} (${lv.vt}). Đáp số: ${ans} ${lv.dv}.`);
}

/** Bài 4 (1 đ) — hình học – đo lường: độ dài đường gấp khúc · đồng hồ (đọc giờ, sau đó mấy giờ) · đổi dm – cm · đếm tứ giác và tam giác. */
const LUC = [
  (t: string) => `Buổi sáng, Nam đến trường lúc đồng hồ chỉ như hình dưới đây. ${t}`,
  (t: string) => `Sáng Chủ nhật, Mai bắt đầu tưới rau lúc đồng hồ chỉ như hình dưới đây. ${t}`,
  (t: string) => `Buổi sáng, cả nhà Bin xuất phát đi thăm ông bà lúc đồng hồ chỉ như hình dưới đây. ${t}`,
  (t: string) => `Buổi sáng, Hoa bắt đầu tập đàn lúc đồng hồ chỉ như hình dưới đây. ${t}`,
  (t: string) => `Sáng thứ Bảy, Lan bắt đầu giúp mẹ dọn nhà lúc đồng hồ chỉ như hình dưới đây. ${t}`,
];
/** `gio`: giờ – phút của đồng hồ ở Câu 3 (rỗng nếu Câu 3 không vẽ đồng hồ) — Bài 4 vẽ giờ khác để không lộ đáp án. */
function bai4(r: R, n: number, gio: number[]): RawBai {
  switch (n % 4) {
    case 0: {
      const dai = Array.from({ length: 4 }, () => int(r, 3, 9));
      const tong = dai.reduce((s, x) => s + x, 0);
      const cao = Array.from({ length: 5 }, (_, i) => (i % 2 === 1) !== (n % 8 === 0));
      return bai(4, 1, 'Tính độ dài đường gấp khúc ABCDE dưới đây.', [{ t: 'svg', svg: gapKhuc(dai, cao), w: 300 }, { t: 'viet', dong: 2 }, { t: 'text', text: `Đáp số: ${o(tong)} cm` }],
        `Độ dài đường gấp khúc ABCDE là: ${dai.join(' + ')} = ${tong} (cm). Đáp số: ${tong} cm.`);
    }
    case 1: {
      const luc = Math.floor(n / 4) % LUC.length;
      const [h, p] = thu(() => {
        const h = luc === 0 ? int(r, 6, 7) : int(r, 6, 9); // đến trường: 6 – 7 giờ sáng
        const p = pick(r, [15, 30]);
        can(gio[0] !== h || gio[1] !== p);
        return [h, p];
      });
      const k = n % 2 ? 1 : 2;
      const de = LUC[luc]('Viết số thích hợp vào ô trống:');
      return bai(4, 1, de, [voiHinh([{ t: 'lines', cols: 1, items: [`a) Đồng hồ chỉ ${o(h)} giờ ${o(p)} phút.`, `b) Sau đó ${k} giờ là ${o(h + k)} giờ ${o(p)} phút.`] }], dongHo(h, p), 150)],
        `a) Kim ngắn chỉ ${p === 30 ? `giữa số ${h} và số ${h + 1}` : `quá số ${h} một chút`}, kim dài chỉ số ${p / 5}: đồng hồ chỉ ${h} giờ ${p} phút. b) Thêm ${k} giờ, số phút giữ nguyên: ${h} + ${k} = ${h + k}, là ${h + k} giờ ${p} phút.`);
    }
    case 2: {
      const a = int(r, 2, 9);
      const b = int(r, 2, 9);
      const c = int(r, 2, 6);
      const d = int(r, 11, 35);
      const e = int(r, 25, 69);
      const k = int(r, 1, Math.floor((e - 5) / 10));
      return bai(4, 1, 'Số?', [{ t: 'lines', cols: 2, items: danhChu([`${a} dm = ${dot(a * 10)} cm`, `${b * 10} cm = ${dot(b)} dm`, `${c} dm + ${d} cm = ${dot(c * 10 + d)} cm`, `${e} cm − ${k} dm = ${dot(e - k * 10)} cm`]) }],
        `a) ${a} dm = ${a * 10} cm; b) ${b * 10} cm = ${b} dm; c) ${c} dm + ${d} cm = ${c * 10} cm + ${d} cm = ${c * 10 + d} cm; d) ${e} cm − ${k} dm = ${e} cm − ${k * 10} cm = ${e - k * 10} cm.`);
    }
    default: {
      // đề 3: Câu 5 đã đếm tứ giác chia 3 phần → Bài 4 đổi hình để không trùng đáp án
      const k = (n % 8 === 3) !== (n % 5 === 3) ? 3 : 2;
      const m2 = k === 3 ? 1 : 2;
      const tg = tuGiacDai(r, k);
      const tam = tamGiacQuat(r, m2);
      const loi = (dem: number, ten: string) => (dem === 3 ? `2 ${ten} đơn và 1 ${ten} ghép: 2 + 1 = 3` : `3 ${ten} đơn, 2 ${ten} ghép đôi, 1 ${ten} ghép ba: 3 + 2 + 1 = 6`);
      return bai(4, 1, 'Quan sát hình rồi trả lời câu hỏi:', [{
        t: 'row', cols: [
          [{ t: 'svg', svg: tg.svg, w: 190 }, { t: 'text', text: `a) Hình thứ nhất có ${o(tg.dem)} hình tứ giác.` }],
          [{ t: 'svg', svg: tam.svg, w: 160 }, { t: 'text', text: `b) Hình thứ hai có ${o(tam.dem)} hình tam giác.` }],
        ],
      }], `a) Hình thứ nhất có ${loi(tg.dem, 'tứ giác')} (hình). b) Hình thứ hai có ${loi(tam.dem, 'tam giác')} (hình).`);
    }
  }
}

/** Bài 5 (1 đ) — vận dụng, phát triển tư duy; lời giải có phân tích. */
const TEN = ['An', 'Bình', 'Châu', 'Dũng', 'Giang', 'Hưng', 'Khánh', 'Linh', 'My', 'Phong', 'Quyên', 'Sơn', 'Thảo', 'Vinh'];
function bai5(r: R, n: number): RawBai {
  const [t1, t2] = tron(r, TEN);
  const vd = (de: string, dong: number, dapSo: string, giai: string) => bai(5, 1, de, [{ t: 'viet', dong }, { t: 'text', text: dapSo }], giai);
  switch (n % 10) {
    case 0: {
      const { x, a, b } = thu(() => {
        const x = int(r, 15, 60);
        const a = int(r, 12, 39);
        const b = int(r, 11, 39);
        const c = x + a - b;
        can(x + a <= 100 && c >= 5 && new Set([x, a, b, c]).size === 4); // số cộng, số trừ, kết quả, đáp số khác nhau
        return { x, a, b };
      });
      const c = x + a - b;
      return vd(`Tìm một số, biết rằng lấy số đó cộng với ${a} rồi trừ đi ${b} thì được ${c}.`, 2, `Đáp số: ${o(x)}`,
        `Phân tích: đi ngược từ kết quả. Trước khi trừ ${b}, số đó là ${c} + ${b} = ${c + b}. Trước khi cộng ${a}, số đó là ${c + b} − ${a} = ${x}. Thử lại: ${x} + ${a} − ${b} = ${c}. Đáp số: ${x}.`);
    }
    case 1: {
      const k = int(r, 3, 9);
      const vat = pick(r, ['viên bi', 'nhãn vở', 'tấm thẻ hình', 'bông hoa giấy']);
      return vd(`${t1} có nhiều ${vat} hơn ${t2}. Nếu ${t1} cho ${t2} ${k} ${vat} thì số ${vat} của hai bạn bằng nhau. Hỏi lúc đầu ${t1} có nhiều hơn ${t2} bao nhiêu ${vat}?`, 2, `Đáp số: ${o(2 * k)} ${vat}`,
        `Phân tích: khi ${t1} cho đi ${k} ${vat}, số ${vat} của ${t1} bớt ${k}, còn của ${t2} thêm ${k}; hai bạn bằng nhau nên lúc đầu ${t1} hơn ${t2}: ${k} + ${k} = ${2 * k} (${vat}). Đáp số: ${2 * k} ${vat}.`);
    }
    case 2: {
      const s = int(r, 5, 9);
      const ds = Array.from({ length: s }, (_, i) => (i + 1) * 10 + (s - i - 1));
      return vd(`Viết tất cả các số có hai chữ số mà chữ số hàng chục cộng với chữ số hàng đơn vị bằng ${s}. Có bao nhiêu số như vậy?`, 2, `Có tất cả ${o(s)} số.`,
        `Phân tích: chữ số hàng chục có thể là 1, 2, …, ${s} (không thể là 0); mỗi cách chọn cho đúng một chữ số hàng đơn vị. Các số đó là: ${ds.join(', ')}. Có ${s} số.`);
    }
    case 3: {
      const [nguoi, con] = ([['mẹ', 'Lan'], ['bố', 'Tùng'], ['cô Hạnh', 'bé Na'], ['chú Dũng', 'Bi']] as const)[(Math.floor(n / 10) * 3 + 1) % 4];
      const a = int(r, 26, 42);
      const b = int(r, 4, 9);
      const k = int(r, 2, 9);
      const truoc = n >= 10 && b > k;
      return vd(`Năm nay ${nguoi} ${a} tuổi, ${con} ${b} tuổi. Hỏi ${k} năm ${truoc ? 'trước' : 'nữa'}, ${nguoi} hơn ${con} bao nhiêu tuổi?`, 2, `Đáp số: ${o(a - b)} tuổi`,
        `Phân tích: mỗi năm ${nguoi} và ${con} đều ${truoc ? 'kém đi' : 'thêm'} 1 tuổi như nhau nên số tuổi ${nguoi} hơn ${con} không đổi. Năm nay ${nguoi} hơn ${con}: ${a} − ${b} = ${a - b} (tuổi). ${k} năm ${truoc ? 'trước' : 'nữa'} ${nguoi} vẫn hơn ${con} ${a - b} tuổi. Đáp số: ${a - b} tuổi.`);
    }
    case 4: {
      const a = int(r, 4, 12);
      const b = int(r, 4, 12);
      const [ai, hang] = pick(r, [[`xe của chú ${t1}`, 'Các xe ô tô xếp thành một hàng chờ qua phà.', 'xe'], [`bạn ${t1}`, 'Các bạn xếp thành một hàng dọc để vào thư viện.', 'bạn']] as const);
      const dv = ai.startsWith('xe') ? 'xe' : 'bạn';
      return vd(`${hang} Tính từ đầu hàng thì ${ai} đứng thứ ${a}, tính từ cuối hàng thì đứng thứ ${b}. Hỏi hàng đó có bao nhiêu ${dv}?`, 2, `Đáp số: ${o(a + b - 1)} ${dv}`,
        `Phân tích: đếm từ đầu hàng đến ${ai} được ${a} ${dv}, đếm từ ${ai} đến cuối hàng được ${b} ${dv}; ${ai} được đếm hai lần. Số ${dv}: ${a} + ${b} − 1 = ${a + b - 1} (${dv}). Đáp số: ${a + b - 1} ${dv}.`);
    }
    case 5: {
      const [p, q, s] = thu(() => {
        const ds = n >= 10 ? [0, int(r, 1, 9), int(r, 1, 9)] : [int(r, 1, 9), int(r, 1, 9), int(r, 1, 9)];
        can(new Set(ds).size === 3);
        return ds.sort((x, y) => x - y);
      });
      const lon = s * 10 + q;
      const be = p === 0 ? q * 10 : p * 10 + q;
      return vd(`Từ ba chữ số ${tron(r, [p, q, s]).join(', ')}, hãy viết số lớn nhất và số bé nhất có hai chữ số khác nhau. Tính hiệu của hai số đó.`, 2, `Đáp số: ${o(lon - be)}`,
        `Phân tích: số lớn nhất lấy chữ số lớn nhất (${s}) làm hàng chục, chữ số lớn nhất trong hai chữ số còn lại (${q}) làm hàng đơn vị: ${lon}. ` +
          (p === 0
            ? `Số bé nhất lấy chữ số bé nhất khác 0 (${q}) làm hàng chục (chữ số 0 không đứng ở hàng chục), chữ số bé nhất còn lại (0) làm hàng đơn vị: ${be}. `
            : `Số bé nhất lấy chữ số bé nhất (${p}) làm hàng chục, chữ số bé nhất trong hai chữ số còn lại (${q}) làm hàng đơn vị: ${be}. `) +
          `Hiệu: ${lon} − ${be} = ${lon - be}.`);
    }
    case 6: {
      const k = n < 10 ? 5 : 4; // số đoạn ≤ 5 để phép cộng lặp không quá dài
      const p = int(r, 3, 8);
      const vat = ['một thanh sắt', 'một cây tre', 'một tấm gỗ dài'][Math.floor(n / 10) % 3];
      return vd(`Bác thợ cắt ${vat} thành ${k} đoạn. Mỗi lần cắt mất ${p} phút. Hỏi bác cắt xong ${vat.replace('một ', '')} đó hết bao nhiêu phút?`, 2, `Đáp số: ${o((k - 1) * p)} phút`,
        `Phân tích: cắt 1 lần được 2 đoạn, cắt 2 lần được 3 đoạn, … số lần cắt ít hơn số đoạn 1. Số lần cắt: ${k} − 1 = ${k - 1} (lần). Thời gian: ${Array(k - 1).fill(p).join(' + ')} = ${(k - 1) * p} (phút). Đáp số: ${(k - 1) * p} phút.`);
    }
    case 7: {
      if (n < 10) {
        const h = int(r, 30, 80);
        const k = int(r, 4, 9);
        return vd(`Hiệu của hai số là ${h}. Nếu giữ nguyên số bị trừ và tăng số trừ thêm ${k} đơn vị thì hiệu mới bằng bao nhiêu?`, 2, `Đáp số: ${o(h - k)}`,
          `Phân tích: số bị trừ giữ nguyên, số trừ tăng thêm ${k} thì phần còn lại (hiệu) bớt đi ${k}. Hiệu mới: ${h} − ${k} = ${h - k}.`);
      }
      const s = int(r, 30, 80);
      const k = int(r, 4, 9);
      return vd(`Tổng của hai số là ${s}. Nếu thêm vào số hạng thứ nhất ${k} đơn vị và giữ nguyên số hạng thứ hai thì tổng mới bằng bao nhiêu?`, 2, `Đáp số: ${o(s + k)}`,
        `Phân tích: một số hạng tăng thêm ${k}, số hạng kia giữ nguyên thì tổng cũng tăng thêm ${k}. Tổng mới: ${s} + ${k} = ${s + k}.`);
    }
    case 8: {
      const { a, lo, hi, x1 } = thu(() => {
        const t = n < 10 ? int(r, 2, 3) : int(r, 4, 5); // đề 8 và 18 ra số khác nhau
        const x1 = t * 10;
        const a = int(r, 11, 19);
        const lo = int(r, x1 - 10 + a, x1 + a - 1);
        const hi = int(r, x1 + 10 + a + 1, x1 + 20 + a);
        can(hi <= 100);
        return { a, lo, hi, x1 };
      });
      const x2 = x1 + 10;
      const thuLai = [x1 - 10, x1, x2, x2 + 10].map((x) => `${x} + ${a} = ${x + a}`);
      return vd(`Tìm các số tròn chục, biết rằng khi cộng số đó với ${a} thì được kết quả lớn hơn ${lo} và bé hơn ${hi}.`, 2, `Các số đó là (viết theo thứ tự từ bé đến lớn): ${o(x1)} và ${o(x2)}`,
        `Phân tích: thử lần lượt các số tròn chục: ${thuLai.join('; ')}. Chỉ có ${x1 + a} và ${x2 + a} lớn hơn ${lo} và bé hơn ${hi}. Vậy các số cần tìm là ${x1} và ${x2}.`);
    }
    default: {
      if (n < 10) {
        const c = pick(r, CAN.filter((x) => x.dv === 'kg'));
        const a = int(r, 18, 45);
        const k = int(r, 3, 9);
        const nang = r() < 0.5;
        const b = nang ? a + k : a - k;
        const tenB = c.b;
        return vd(`${c.a} nặng ${a} kg, ${tenB} ${nang ? 'nặng hơn' : 'nhẹ hơn'} ${thuong(c.a)} ${k} kg. Hỏi cả ${thuong(c.a)} và ${tenB} nặng bao nhiêu ki-lô-gam?`, 3, `Đáp số: ${o(a + b)} kg`,
          `Phân tích: phải tìm cân nặng của ${tenB} trước. ${viHoa(tenB)} nặng: ${a} ${nang ? '+' : '−'} ${k} = ${b} (kg). Cả hai nặng: ${a} + ${b} = ${a + b} (kg). Đáp số: ${a + b} kg.`);
      }
      const d = int(r, 15, 24);
      const thu_ = thuNgay(d);
      return bai(5, 1, `Hôm nay là ${thu_} ngày ${d} tháng 12. Hỏi ${thu_} tuần sau là ngày nào? ${viHoa(thu_)} cách đây hai tuần là ngày nào?`, [
        { t: 'viet', dong: 2 },
        { t: 'lines', cols: 1, items: [`${viHoa(thu_)} tuần sau là ngày ${o(d + 7)} tháng 12.`, `${viHoa(thu_)} cách đây hai tuần là ngày ${o(d - 14)} tháng 12.`] },
      ], `Phân tích: mỗi tuần có 7 ngày nên cùng một thứ thì cách nhau 7 ngày. Tuần sau: ${d} + 7 = ${d + 7}. Cách đây hai tuần: ${d} − 7 − 7 = ${d - 14}.`);
    }
  }
}

/* ─────────── 20 đề ─────────── */

const TEN_C3 = ['giờ buổi chiều, buổi tối', 'xem đồng hồ', 'xem đồng hồ'];
const TEN_C4 = ['xem lịch', 'xem lịch', 'ngày – giờ, giờ – phút', 'xem lịch'];
const TEN_C5 = ['độ dài đường gấp khúc', 'đếm đoạn thẳng', 'đếm hình tam giác', 'đếm hình tứ giác', 'ba điểm thẳng hàng'];
const TEN_C6 = ['ki-lô-gam, lít', 'ki-lô-gam, lít', 'đề-xi-mét – xăng-ti-mét', 'đề-xi-mét – xăng-ti-mét', 'đề-xi-mét – xăng-ti-mét'];
const TEN_B2 = ['so sánh', 'tính hai phép liên tiếp', 'chuỗi phép tính', 'tìm thành phần chưa biết'];
const TEN_B4 = ['độ dài đường gấp khúc', 'xem đồng hồ', 'đề-xi-mét – xăng-ti-mét', 'đếm hình tứ giác, tam giác'];
const TEN_B3 = ['bài toán về nhiều hơn', 'bài toán về ít hơn', 'bài toán gộp', 'bài toán bớt đi', 'bài toán tìm một phần'];
const TEN_B5 = ['tìm số theo cách đi ngược', 'cho bớt để bằng nhau', 'số có tổng hai chữ số cho trước', 'hơn kém tuổi không đổi', 'xếp hàng đếm hai lần', 'viết số lớn nhất – bé nhất từ ba chữ số', 'số lần cắt', 'tổng – hiệu thay đổi', 'tìm số tròn chục', 'bài toán hai bước'];

function deHk1(n: number): RawPhieu {
  const r = hat(n);
  const gio: number[] = []; // giờ – phút đồng hồ Câu 3, để Bài 4 tránh
  const ds = [cau1(r, n), cau2(r, n), cau3(r, n, gio), cau4(r, n), cau5(r, n), cau6(r, n), bai1(r, n), bai2(r, n), bai3(r, n), bai4(r, n, gio), bai5(r, n)];
  return {
    slug: `toan-lop-2-hoc-ki-1-de-${n}`,
    title: `Kiểm tra cuối học kì 1 – Toán lớp 2 – Đề ${n}`,
    description: `Đề cuối kì 1 Toán lớp 2 (40 phút, 10 điểm): 6 câu trắc nghiệm, 5 bài tự luận — đặt tính cộng trừ có nhớ trong phạm vi 100, ${[...new Set([TEN_B2[n % 4], TEN_C3[n % 3], n === 3 ? 'số ngày trong tháng' : TEN_C4[n % 4], TEN_C5[n % 5], TEN_C6[n % 5], TEN_B4[n % 4], TEN_B3[n % 5], TEN_B5[n % 10]])].join(', ')}. Có đáp án và lời giải.`,
    mon: 'toan',
    kieu: 'giua-ki',
    head: ['ĐỀ KIỂM TRA CUỐI HỌC KÌ I – MÔN TOÁN LỚP 2', `ĐỀ SỐ ${n} – Thời gian làm bài: 40 phút`, ' 2'],
    phan: { 0: 'PHẦN I. TRẮC NGHIỆM (3 điểm) – Khoanh vào chữ đặt trước câu trả lời đúng.', 6: 'PHẦN II. TỰ LUẬN (7 điểm)' },
    thoiGian: 40,
    bai: ds,
  };
}

export const SO_DE_HK1_L2 = 20;
export const DE_TOAN_HK1_L2: RawPhieu[] = Array.from({ length: SO_DE_HK1_L2 }, (_, i) => deHk1(i + 1));
