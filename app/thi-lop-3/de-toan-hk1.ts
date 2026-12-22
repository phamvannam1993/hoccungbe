// Toán lớp 3 — 20 đề Kiểm tra cuối học kì 1, tự soạn theo chương trình Toán 3 tập 1 — Kết nối tri thức với cuộc sống:
//   số đến 1000; bảng nhân, bảng chia 2 – 9; nhân, chia số có hai, ba chữ số với (cho) số có một chữ số; chia có dư;
//   gấp lên / giảm đi một số lần; một phần mấy; tìm thành phần chưa biết; biểu thức số;
//   mi-li-mét, gam, mi-li-lít, nhiệt độ, đổi m – cm – kg – l; trung điểm, hình tròn, góc vuông, tam giác, tứ giác.
//
// Khung đề (kiểu đề cuối kì I hay gặp ở tiểu học), làm bài 40 phút:
//   PHẦN I. TRẮC NGHIỆM (3 điểm) — 6 câu × 0,5 điểm, khoanh chữ A, B, C, D:
//     Câu 1 số đến 1000 · Câu 2 bảng nhân, bảng chia, chia có dư · Câu 3 gấp – giảm – một phần mấy ·
//     Câu 4 đo lường · Câu 5 giá trị biểu thức · Câu 6 hình học (đếm hình, hình tròn, trung điểm, góc vuông)
//   PHẦN II. TỰ LUẬN (7 điểm):
//     Bài 1 Đặt tính rồi tính (2 đ) · Bài 2 Tính giá trị biểu thức / Tìm số ở ô trống (1 đ) ·
//     Bài 3 Bài toán có lời văn (2 đ) · Bài 4 Số? — đổi đơn vị / hình tròn / đếm hình / trung điểm (1 đ) · Bài 5 Vận dụng (1 đ)
// Mỗi câu / bài có lời giải ngắn (`giai`, chỉ hiện ở bản đáp án); bài vận dụng có phần phân tích.
// Đề thứ n lấy dạng theo n nên 20 đề phủ đủ các dạng; số liệu sinh theo hạt giống riêng từng đề — cố định, tải lại không đổi.
// Hình vẽ là SVG tự dựng trong file này (không emoji, không ảnh cắt từ tài liệu); số hình đếm được tính từ chính cách dựng hình.

import type { RawBai, RawBlock, RawPhieu } from '../thi-lop-1/kieu';
import { int, pick, rngOf, tron, type R } from '../thi-lop-1/de-toan-them';
import { khac, thu } from '../thi-lop-1/de-toan';
import { ev } from './de-toan';

const hat = (n: number) => rngOf(n * 15485863 + 271);
const CHU = 'abcd';
const cau = (so: number, ten: string, blocks: RawBlock[], giai: string): RawBai => ({ title: `Câu ${so}. ${ten}`, diem: 0.5, blocks, giai });
const bai = (so: number, diem: number, ten: string, blocks: RawBlock[], giai: string): RawBai => ({ title: `Bài ${so}. ${ten}`, diem, blocks, giai });
/** "a + b × c" (dấu * / - trong code) → chữ hiển thị. */
const hien = (e: string) => e.replace(/\*/g, '×').replace(/ - /g, ' − ');
const tinh = (e: string) => ev(e.replace(/−/g, '-'));

/** Trắc nghiệm số: đáp án + 3 nhiễu khác nhau (lọc âm / trùng; thiếu thì lấy số kề). */
function mcN(r: R, ans: number, nhieu: number[], donVi = ''): RawBlock {
  const pool = [...new Set(nhieu.filter((x) => x !== ans && x >= 0 && Number.isInteger(x)))];
  for (let d = 1; pool.length < 3; d++) for (const c of [ans + d, ans - d]) if (c >= 0 && !pool.includes(c) && pool.length < 3) pool.push(c);
  const opts = tron(r, [ans, ...tron(r, pool).slice(0, 3)]).map((x) => `${x}${donVi}`);
  return { t: 'mc', opts, ans: `${ans}${donVi}`, cols: 4 };
}
/** Trắc nghiệm chữ: đáp án + nhiễu (đã khác nhau). */
function mcChu(r: R, ans: string, nhieu: string[]): RawBlock {
  const opts = tron(r, [ans, ...[...new Set(nhieu.filter((x) => x !== ans))].slice(0, 3)]);
  if (opts.length !== 4) throw new Error(`Thiếu lựa chọn cho ${ans}`);
  return { t: 'mc', opts, ans, cols: opts.some((o) => o.length > 14) ? 2 : 4 };
}
/** Câu có hình bên phải. */
const kemHinh = (trai: RawBlock[], svg: string, w = 200): RawBlock => ({ t: 'row', widths: ['3fr', '2fr'], cols: [trai, [{ t: 'svg', svg, w }]] });

/* ─────────── Hình vẽ SVG ─────────── */

const SVG = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="Times New Roman, serif" font-size="15" fill="none" stroke="#222" stroke-width="1.6" stroke-linejoin="round">${body}</svg>`;
const chu = (x: number, y: number, s: string, size = 15) => `<text x="${x}" y="${y}" fill="#222" stroke="none" font-size="${size}" text-anchor="middle">${s}</text>`;
const duong = (x1: number, y1: number, x2: number, y2: number) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
const da = (pts: [number, number][]) => `<polygon points="${pts.map((p) => p.join(',')).join(' ')}"/>`;
const r1 = (x: number) => Math.round(x * 10) / 10;

/** Chia đoạn [a, b] thành s phần không đều (nhìn tự nhiên hơn chia đều). */
function chiaDoan(r: R, a: number, b: number, s: number): number[] {
  const w = (b - a) / s;
  return Array.from({ length: s - 1 }, (_, i) => r1(a + w * (i + 1) + (r() - 0.5) * w * 0.4));
}

/** Tam giác có `s - 1` đoạn thẳng nối đỉnh xuống cạnh đáy (đáy chia s phần); `ngang`: thêm một đoạn song song đáy cắt mọi đường. */
function hinhQuat(r: R, s: number, ngang: boolean, ox = 0): { body: string; tamGiac: number; tuGiac: number } {
  const A: [number, number] = [ox + 95 + int(r, -15, 15), 14];
  const y = 150;
  const [x0, x1] = [ox + 12, ox + 188];
  const chan = [x0, ...chiaDoan(r, x0, x1, s), x1];
  let body = da([A, [x0, y], [x1, y]]);
  for (const x of chan.slice(1, -1)) body += duong(A[0], A[1], x, y);
  if (ngang) {
    const yn = 95;
    const t = (yn - A[1]) / (y - A[1]);
    body += duong(r1(A[0] + (x0 - A[0]) * t), yn, r1(A[0] + (x1 - A[0]) * t), yn);
  }
  const c2 = ((s + 1) * s) / 2; // số cách chọn 2 trong s + 1 đường từ đỉnh
  return { body, tamGiac: ngang ? 2 * c2 : c2, tuGiac: ngang ? c2 : 0 };
}
/** Hình chữ nhật chia s cột bằng các đoạn thẳng đứng → s(s+1)/2 hình tứ giác (đều là hình chữ nhật). */
function hinhDai(r: R, s: number, ox = 0): { body: string; tuGiac: number } {
  const [x0, x1, y0, y1] = [ox + 10, ox + 190, 45, 125];
  let body = da([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
  for (const x of chiaDoan(r, x0, x1, s)) body += duong(x, y0, x, y1);
  return { body, tuGiac: (s * (s + 1)) / 2 };
}
/** Hình đếm tứ giác: dải hình chữ nhật hoặc tam giác có đoạn ngang. */
function hinhTuGiac(r: R, ox = 0) {
  if (r() < 0.5) return hinhDai(r, int(r, 3, 4), ox);
  return hinhQuat(r, int(r, 2, 3), true, ox);
}
function hinhTamGiac(r: R, ox = 0) {
  return r() < 0.7 ? hinhQuat(r, int(r, 3, 4), false, ox) : hinhQuat(r, 2, true, ox);
}

/** Hình tròn tâm O, đường kính PQ nằm ngang, bán kính OK chéo lên. */
function hinhTron(ten: { d: [string, string]; k: string }) {
  const [cx, cy, R0] = [110, 100, 72];
  const kx = r1(cx + R0 * Math.cos(-Math.PI / 3));
  const ky = r1(cy + R0 * Math.sin(-Math.PI / 3));
  const body =
    `<circle cx="${cx}" cy="${cy}" r="${R0}"/>` +
    duong(cx - R0, cy, cx + R0, cy) +
    duong(cx, cy, kx, ky) +
    `<circle cx="${cx}" cy="${cy}" r="2.6" fill="#222"/>` +
    chu(cx - R0 - 12, cy + 5, ten.d[0]) +
    chu(cx + R0 + 12, cy + 5, ten.d[1]) +
    chu(kx + 9, ky - 5, ten.k) +
    chu(cx - 2, cy + 20, 'O');
  return SVG(220, 190, body);
}

/** Đoạn thẳng có trung điểm (hai nửa đánh dấu bằng nhau). */
function hinhTrungDiem(a: string, mid: string, b: string) {
  const [x0, x1, y] = [20, 260, 40];
  const xm = (x0 + x1) / 2;
  const vach = (x: number) => duong(x - 3, y - 7, x + 3, y + 7) + duong(x + 3, y - 7, x + 9, y + 7);
  const body =
    duong(x0, y, x1, y) +
    [x0, xm, x1].map((x) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#222"/>`).join('') +
    vach((x0 + xm) / 2 - 3) +
    vach((xm + x1) / 2 - 3) +
    chu(x0, y + 26, a) +
    chu(xm, y + 26, mid) +
    chu(x1, y + 26, b);
  return SVG(280, 76, body);
}

/** Nhiệt kế 0 – 50 °C, vạch chia 1 °C, ghi số mỗi 10 °C. */
function hinhNhietKe(t: number) {
  const y = (v: number) => 236 - v * 4;
  let vach = '';
  for (let v = 0; v <= 50; v++) {
    const dai = v % 10 === 0 ? 14 : v % 5 === 0 ? 10 : 6;
    vach += duong(62, y(v), 62 + dai, y(v));
    if (v % 10 === 0) vach += chu(96, y(v) + 5, String(v), 13);
  }
  const body =
    `<rect x="44" y="${y(50) - 12}" width="16" height="${y(0) - y(50) + 22}" rx="8"/>` +
    `<circle cx="52" cy="${y(0) + 24}" r="14" fill="#d33" stroke="#222"/>` +
    `<rect x="48" y="${y(t)}" width="8" height="${y(0) - y(t) + 14}" fill="#d33" stroke="none"/>` +
    vach +
    chu(30, 22, '°C', 14);
  return SVG(130, 286, `<g stroke-width="1.2">${body}</g>`);
}

/** Hình có số góc vuông biết trước. */
const HINH_GOC: { ten: string; goc: number; pts: [number, number][] }[] = [
  { ten: 'tam giác vuông', goc: 1, pts: [[30, 30], [30, 150], [200, 150]] },
  { ten: 'hình thang vuông', goc: 2, pts: [[30, 40], [120, 40], [200, 150], [30, 150]] },
  { ten: 'hình ngôi nhà', goc: 2, pts: [[40, 70], [115, 15], [190, 70], [190, 155], [40, 155]] },
  { ten: 'hình chữ nhật', goc: 4, pts: [[25, 40], [205, 40], [205, 140], [25, 140]] },
  { ten: 'tứ giác có một góc vuông', goc: 1, pts: [[30, 50], [150, 25], [200, 150], [30, 150]] },
  { ten: 'hình năm cạnh', goc: 3, pts: [[30, 40], [200, 40], [200, 100], [140, 150], [30, 150]] },
];

/* ─────────── PHẦN I. TRẮC NGHIỆM ─────────── */

/** Câu 1 — số đến 1000: cấu tạo số, liền trước / liền sau, lớn nhất / bé nhất. */
function cau1(r: R, n: number): RawBai {
  switch (n % 4) {
    case 0: {
      const tong = n % 8 === 0;
      const [a, b, c] = [int(r, 1, 9), int(r, tong ? 1 : 0, 9), int(r, tong ? 1 : 0, 9)];
      const so = a * 100 + b * 10 + c;
      if (tong) {
        const ans = `${a * 100} + ${b * 10} + ${c}`;
        // Nhiễu = sai giá trị hàng; chỉ giữ tổng KHÁC số đã cho (không dùng kiểu đổi chỗ các số hạng — tổng vẫn đúng).
        const nhieu = tron(r, [
          [a * 100, b, c],
          [a * 10, b * 10, c],
          [a * 100, b * 10, c * 10],
          [a * 100, c * 10, b],
          [a, b, c],
        ]).filter((xs) => xs.reduce((s, x) => s + x, 0) !== so).map((xs) => xs.join(' + '));
        return cau(1, `Số ${so} viết thành tổng các trăm, chục, đơn vị là:`, [mcChu(r, ans, nhieu)],
          `${so} gồm ${a} trăm, ${b} chục và ${c} đơn vị nên ${so} = ${ans}.`);
      }
      return cau(1, `Số gồm ${a} trăm, ${c} đơn vị và ${b} chục viết là:`, [mcN(r, so, [a * 100 + c * 10 + b, c * 100 + b * 10 + a, b * 100 + a * 10 + c, a * 100 + c])],
        `${a} trăm, ${b} chục và ${c} đơn vị là ${so}. Chú ý viết đúng thứ tự hàng: trăm – chục – đơn vị.`);
    }
    case 1: {
      const x = int(r, 1, 9) * 100 + int(r, 0, 1) * 10;
      return cau(1, `Số liền trước của số ${x} là:`, [mcN(r, x - 1, [x + 1, x - 10, x - 100, x - 11])], `Số liền trước của một số thì bé hơn số đó 1 đơn vị: ${x} − 1 = ${x - 1}.`);
    }
    case 2: {
      const x = int(r, 1, 9) * 100 + int(r, 0, 9) * 10 + 9;
      return cau(1, `Số liền sau của số ${x} là:`, [mcN(r, x + 1, [x - 1, x + 10, x + 100, x + 11].filter((v) => v < 1000))], `Số liền sau của một số thì lớn hơn số đó 1 đơn vị: ${x} + 1 = ${x + 1}.`);
    }
    default: {
      const lon = n % 8 === 3;
      const tram = int(r, 2, 8);
      const nums = khac(4, (i) => (i < 2 ? tram : tram + pick(r, [-1, 1])) * 100 + int(r, 0, 9) * 10 + int(r, 0, 9));
      const ans = lon ? Math.max(...nums) : Math.min(...nums);
      const sx = [...nums].sort((a, b) => a - b);
      return cau(1, `Số ${lon ? 'lớn' : 'bé'} nhất trong các số ${nums.join('; ')} là:`, [{ t: 'mc', opts: nums.map(String), ans: String(ans), cols: 4 }],
        `So sánh từ hàng trăm, rồi hàng chục, hàng đơn vị: ${sx.join(' < ')}. Số ${lon ? 'lớn' : 'bé'} nhất là ${ans}.`);
    }
  }
}

/** Câu 2 — bảng nhân, bảng chia, số dư. */
function cau2(r: R, n: number): RawBai {
  const a = int(r, 3, 9);
  const b = int(r, 3, 9);
  switch (n % 3) {
    case 0:
      return cau(2, `Kết quả của phép tính ${a} × ${b} là:`, [mcN(r, a * b, [a * (b + 1), (a - 1) * b, a + b, a * b + 2])], `${a} × ${b} = ${a * b} (bảng nhân ${a}).`);
    case 1:
      return cau(2, `Kết quả của phép tính ${a * b} : ${a} là:`, [mcN(r, b, [b + 1, b - 1, a, b + 2])], `${a * b} : ${a} = ${b} vì ${b} × ${a} = ${a * b}.`);
    default: {
      const du = int(r, 1, a - 1);
      const p = a * b + du;
      return cau(2, `Trong phép chia ${p} : ${a}, số dư là:`, [mcN(r, du, [b, du + 1, a, du - 1])], `${p} : ${a} = ${b} (dư ${du}), vì ${b} × ${a} = ${a * b} và ${p} − ${a * b} = ${du}. Số dư bé hơn số chia.`);
    }
  }
}

/** Câu 3 — gấp lên, giảm đi một số lần, số lớn gấp mấy lần số bé, một phần mấy. */
function cau3(r: R, n: number): RawBai {
  const k = int(r, 3, 9);
  switch (n % 4) {
    case 0: {
      const a = int(r, 11, Math.floor(400 / k));
      return cau(3, `Gấp ${a} lên ${k} lần được:`, [mcN(r, a * k, [a + k, a * (k - 1), a * k + 10, a * k - a + k])], `Gấp lên ${k} lần thì lấy nhân với ${k}: ${a} × ${k} = ${a * k}.`);
    }
    case 1: {
      const q = int(r, 3, 9);
      const p = q * k;
      return cau(3, `Giảm ${p} đi ${k} lần được:`, [mcN(r, q, [p - k, q + 1, q - 1, k])], `Giảm đi ${k} lần thì lấy chia cho ${k}: ${p} : ${k} = ${q}.`);
    }
    case 2: {
      const q = int(r, 3, 9);
      const p = q * k;
      return cau(3, `Số ${p} gấp mấy lần số ${k}?`, [mcN(r, q, [q + 1, q - 1, p - k], ' lần')], `Muốn biết ${p} gấp mấy lần ${k}, lấy ${p} : ${k} = ${q}. Vậy ${p} gấp ${q} lần ${k}.`);
    }
    default: {
      const q = int(r, 3, 9);
      const p = q * k;
      const dv = pick(r, ['kg', 'l', 'cm', 'quả cam', 'bông hoa'] as const);
      return cau(3, `1/${k} của ${p} ${dv} là:`, [mcN(r, q, [p - k, q + 1, k, q - 1, q + 2], ` ${dv}`)], `Muốn tìm 1/${k} của ${p} ${dv}, lấy ${p} : ${k} = ${q} (${dv}).`);
    }
  }
}

/** Câu 4 — đo lường: m – cm, cm – mm, kg – g, l – ml, nhiệt kế, mi-li-mét. */
function cau4(r: R, n: number): RawBai {
  const so = (q: string, ans: number, nhieu: number[], giai: string) => cau(4, `${q} Số thích hợp điền vào chỗ chấm là:`, [mcN(r, ans, nhieu)], giai);
  switch (n % 6) {
    case 0: {
      const a = int(r, 2, 9);
      const b = int(r, 1, 9) * 10 + int(r, 0, 1) * 5;
      if (r() < 0.5) return so(`${a} m = … cm.`, a * 100, [a * 10, a * 1000, a + 100], `1 m = 100 cm nên ${a} m = ${a * 100} cm.`);
      return so(`${a} m ${b} cm = … cm.`, a * 100 + b, [a * 10 + b, a * 1000 + b, a * 100 + Math.floor(b / 10)], `${a} m = ${a * 100} cm; ${a * 100} cm + ${b} cm = ${a * 100 + b} cm.`);
    }
    case 1: {
      const a = int(r, 2, 9);
      const b = int(r, 1, 9);
      if (r() < 0.5) return so(`${a} cm = … mm.`, a * 10, [a * 100, a, a * 1000], `1 cm = 10 mm nên ${a} cm = ${a * 10} mm.`);
      return so(`${a} cm ${b} mm = … mm.`, a * 10 + b, [a * 100 + b, a + b, b * 10 + a], `${a} cm = ${a * 10} mm; ${a * 10} mm + ${b} mm = ${a * 10 + b} mm.`);
    }
    case 2: {
      const a = int(r, 2, 9);
      if (r() < 0.5) return so(`${a} kg = … g.`, a * 1000, [a * 100, a * 10, a + 1000], `1 kg = 1000 g nên ${a} kg = ${a * 1000} g.`);
      const b = int(r, 1, 9) * 100 + pick(r, [0, 50]);
      return so(`1 kg ${b} g = … g.`, 1000 + b, [100 + b, 1 + b, 1000 + b / 10], `1 kg = 1000 g; 1000 g + ${b} g = ${1000 + b} g.`);
    }
    case 3: {
      const a = int(r, 2, 9);
      if (r() < 0.5) return so(`${a} l = … ml.`, a * 1000, [a * 100, a * 10, a + 1000], `1 l = 1000 ml nên ${a} l = ${a * 1000} ml.`);
      const b = int(r, 1, 9) * 100;
      return so(`1 l ${b} ml = … ml.`, 1000 + b, [100 + b, 1 + b, 1000 + b / 10], `1 l = 1000 ml; 1000 ml + ${b} ml = ${1000 + b} ml.`);
    }
    case 4: {
      const t = thu(() => {
        const t = int(r, 12, 39);
        if (t % 5 === 0) throw new Error('tròn');
        return t;
      });
      return cau(4, 'Nhiệt kế bên chỉ bao nhiêu độ C?', [kemHinh([mcN(r, t, [t + 1, t - 1, t + 10, t - 10], '°C')], hinhNhietKe(t), 110)],
        `Đầu cột chất lỏng màu đỏ ở vạch ${t}: từ vạch ${Math.floor(t / 10) * 10} đếm thêm ${t % 10} vạch nhỏ, mỗi vạch 1 °C. Nhiệt kế chỉ ${t}°C.`);
    }
    default: {
      const a = int(r, 3, 12);
      const b = int(r, 2, 9);
      const [p, q] = pick(r, [['cái bút chì', 'cái bút mực'], ['chiếc lá xanh', 'chiếc lá vàng'], ['dải ruy băng đỏ', 'dải ruy băng xanh'],['sợi len đỏ', 'sợi len xanh']] as const);
      return cau(4, `Một ${p} dài ${a} cm, một ${q} dài hơn ${p} ${b} mm. ${q[0].toUpperCase() + q.slice(1)} dài bao nhiêu mi-li-mét?`, [mcN(r, a * 10 + b, [a + b, a * 10 - b, a * 100 + b], ' mm')],
        `Đổi ${a} cm = ${a * 10} mm. ${q[0].toUpperCase() + q.slice(1)} dài: ${a * 10} + ${b} = ${a * 10 + b} (mm).`);
    }
  }
}

/** Câu 5 — giá trị biểu thức (nhân chia trước, cộng trừ sau; có ngoặc thì tính trong ngoặc trước). */
function cau5(r: R, n: number): RawBai {
  const { e, sai, giai } = thu(() => {
    const b = int(r, 3, 9);
    const c = int(r, 3, 9);
    switch (n % 4) {
      case 0: {
        const a = int(r, 15, 99);
        return { e: `${a} + ${b} * ${c}`, sai: [(a + b) * c], giai: `Nhân trước, cộng sau: ${b} × ${c} = ${b * c}; ${a} + ${b * c} = ${a + b * c}.` };
      }
      case 1: {
        const a = int(r, 5, 20);
        return { e: `(${a} + ${b}) * ${c}`, sai: [a + b * c], giai: `Tính trong ngoặc trước: ${a} + ${b} = ${a + b}; ${a + b} × ${c} = ${(a + b) * c}.` };
      }
      case 2: {
        const a = int(r, 40, 120);
        const p = b * c;
        return { e: `${a} - ${p} : ${b}`, sai: [Number.isInteger((a - p) / b) ? (a - p) / b : a - c + b], giai: `Chia trước, trừ sau: ${p} : ${b} = ${c}; ${a} − ${c} = ${a - c}.` };
      }
      default: {
        const a = int(r, 12, 40);
        const d = int(r, 10, a * b - 1);
        return { e: `${a} * ${b} - ${d}`, sai: [a * (b - d) >= 0 ? a * (b - d) : a * b + d], giai: `Nhân trước, trừ sau: ${a} × ${b} = ${a * b}; ${a * b} − ${d} = ${a * b - d}.` };
      }
    }
  });
  const v = tinh(e);
  return cau(5, `Giá trị của biểu thức ${hien(e)} là:`, [mcN(r, v, [...sai, v + 10, v - 10, v + 1])], giai);
}

/** Câu 6 — hình học: đếm tam giác, đếm tứ giác, đường kính, trung điểm, góc vuông. */
const DIEM = [['A', 'B'], ['M', 'N'], ['P', 'Q'], ['C', 'D'], ['E', 'G']] as const;
/** Hai đầu đoạn thẳng có trung điểm M (không dùng chữ M). */
const DOAN = [['A', 'B'], ['C', 'D'], ['P', 'Q'], ['E', 'G'], ['H', 'K']] as const;
function cau6(r: R, n: number): RawBai {
  switch (n % 5) {
    case 0: {
      const h = hinhTamGiac(r);
      return cau(6, 'Hình bên có bao nhiêu hình tam giác?', [kemHinh([mcN(r, h.tamGiac, [h.tamGiac - 1, h.tamGiac + 2, h.tamGiac - 3, h.tamGiac + 1])], SVG(200, 165, h.body))],
        h.tuGiac
          ? (() => {
              const nua = h.tamGiac / 2;
              const s = (Math.sqrt(8 * nua + 1) - 1) / 2;
              const dem = Array.from({ length: s }, (_, i) => s - i).join(' + ');
              return `Tam giác ở phần trên (phía trên đoạn ngang): ${dem} = ${nua}; tam giác tới đáy: ${dem} = ${nua}; tất cả ${nua} + ${nua} = ${h.tamGiac} hình tam giác.`;
            })()
          : `Đếm tam giác đơn, rồi tam giác ghép 2, ghép 3…: ${Array.from({ length: (Math.sqrt(8 * h.tamGiac + 1) - 1) / 2 }, (_, i) => (Math.sqrt(8 * h.tamGiac + 1) - 1) / 2 - i).join(' + ')} = ${h.tamGiac} hình tam giác.`);
    }
    case 1: {
      const h = hinhTuGiac(r);
      const s = (Math.sqrt(8 * h.tuGiac + 1) - 1) / 2;
      return cau(6, 'Hình bên có bao nhiêu hình tứ giác?', [kemHinh([mcN(r, h.tuGiac, [s, h.tuGiac - 1, h.tuGiac + 1, h.tuGiac + 2])], SVG(200, 165, h.body))],
        `Đếm tứ giác đơn, rồi tứ giác ghép 2, ghép 3…: ${Array.from({ length: s }, (_, i) => s - i).join(' + ')} = ${h.tuGiac} hình tứ giác.`);
    }
    case 2: {
      const bk = int(r, 3, 12);
      const [a, b] = pick(r, DIEM);
      const k = pick(r, ['K', 'H', 'I'] as const);
      return cau(6, `Hình tròn tâm O có bán kính O${k} = ${bk} cm. Độ dài đường kính ${a}${b} là:`, [kemHinh([mcN(r, bk * 2, [bk, bk + 2, bk * 3], ' cm')], hinhTron({ d: [a, b], k }), 170)],
        `Đường kính dài gấp 2 lần bán kính: ${bk} × 2 = ${bk * 2} (cm).`);
    }
    case 3: {
      const [a, b] = pick(r, DOAN);
      const nua = int(r, 4, 25);
      return cau(6, `M là trung điểm của đoạn thẳng ${a}${b}. Biết ${a}${b} = ${nua * 2} cm, độ dài đoạn thẳng M${b} là:`, [{ t: 'svg', svg: hinhTrungDiem(a, 'M', b), w: 240 }, mcN(r, nua, [nua * 2, nua + 2, nua * 4], ' cm')],
        `M là trung điểm nên M${b} = ${a}M = ${a}${b} : 2 = ${nua * 2} : 2 = ${nua} (cm).`);
    }
    default: {
      const h = pick(r, HINH_GOC);
      return cau(6, 'Hình bên có mấy góc vuông?', [kemHinh([{ t: 'mc', opts: ['1', '2', '3', '4'], ans: String(h.goc), cols: 4 }], SVG(230, 170, da(h.pts)), 170)],
        `Dùng ê ke kiểm tra từng góc: ${h.ten} này có ${h.goc} góc vuông.`);
    }
  }
}

/* ─────────── PHẦN II. TỰ LUẬN ─────────── */

const danhChu = (items: string[]) => items.map((s, i) => `${CHU[i]}) ${s}`);
const oLi = (dong = 3): RawBlock => ({ t: 'viet', dong });
const dapSo = (x: number | string, dv: string): RawBlock => ({ t: 'text', text: `Đáp số: [[N:${x}]]${dv ? ` ${dv}` : ''}` });

/** Bài 1 — Đặt tính rồi tính: cộng, trừ có nhớ số có ba chữ số; nhân; chia (đề thứ tư có chia có dư). */
function bai1(r: R, n: number): RawBai {
  const [a, b] = thu(() => {
    const a = int(r, 105, 689);
    const b = int(r, 105, 989 - a);
    if (a % 10 + (b % 10) < 10 && (a % 100) + (b % 100) < 100) throw new Error('không nhớ');
    return [a, b];
  });
  const [c, d] = thu(() => {
    const c = int(r, 302, 985);
    const d = int(r, 105, c - 50);
    if (c % 10 >= d % 10 && Math.floor(c / 10) % 10 >= Math.floor(d / 10) % 10) throw new Error('không nhớ');
    return [c, d];
  });
  // Phép nhân có nhớ ở hàng đơn vị, thừa số một chữ số khác 5 (tránh phép quá dễ kiểu 14 × 5).
  const [nhan, k] = thu(() => {
    const k = pick(r, [3, 4, 6, 7, 8, 9]);
    const nhan = n % 2 ? int(r, 25, 99) : int(r, 102, Math.floor(999 / k));
    if ((nhan % 10) * k < 10 || nhan % 5 === 0) throw new Error('không nhớ hoặc quá dễ');
    return [nhan, k];
  });
  const ch = int(r, 3, 9);
  const du = n % 4 === 3 ? int(r, 1, ch - 1) : 0;
  const q = int(r, Math.ceil(100 / ch), Math.floor((999 - du) / ch));
  const p = q * ch + du;
  return bai(1, 2, 'Đặt tính rồi tính:', [
    { t: 'cols', items: [`${a} + ${b} = ${a + b}`, `${c} - ${d} = ${c - d}`, `${nhan} × ${k} = ${nhan * k}`] },
    { t: 'lines', items: [`${p} : ${ch} = [[n:${q}]]${du ? ` (dư [[n:${du}]])` : ''}`] },
  ], `${a} + ${b} = ${a + b}; ${c} − ${d} = ${c - d}; ${nhan} × ${k} = ${nhan * k}; ${p} : ${ch} = ${q}${du ? ` (dư ${du}), thử lại: ${q} × ${ch} + ${du} = ${p}` : ''}.`);
}

/** Bài 2 — đề lẻ: tính giá trị biểu thức (có bước trung gian); đề chẵn: tìm số ở ô trống. */
function bai2(r: R, n: number): RawBai {
  if (n % 2) {
    const mau = [
      () => { const [a, b, c] = [int(r, 120, 500), int(r, 3, 9), int(r, 11, 25)]; return { e: `${a} + ${b} * ${c}`, buoc: `${a} + [[n:${b * c}]] = [[n:${a + b * c}]]`, g: `${a} + ${b * c} = ${a + b * c}` }; },
      () => { const [a, b] = [int(r, 3, 9), int(r, 12, 40)]; const c = int(r, 10, Math.min(90, a * b - 5)); return { e: `${a} * ${b} - ${c}`, buoc: `[[n:${a * b}]] − ${c} = [[n:${a * b - c}]]`, g: `${a * b} − ${c} = ${a * b - c}` }; },
      () => { const [a, b, c] = [int(r, 20, 60), int(r, 10, 40), int(r, 3, 9)]; return { e: `(${a} + ${b}) * ${c}`, buoc: `[[n:${a + b}]] × ${c} = [[n:${(a + b) * c}]]`, g: `${a + b} × ${c} = ${(a + b) * c}` }; },
      () => { const [b, q, c] = [int(r, 3, 9), int(r, 12, 60), int(r, 25, 300)]; return { e: `${b * q} : ${b} + ${c}`, buoc: `[[n:${q}]] + ${c} = [[n:${q + c}]]`, g: `${q} + ${c} = ${q + c}` }; },
      () => { const [c, q] = [int(r, 3, 9), int(r, 11, 40)]; const b = int(r, 10, 200); const a = c * q + b; return { e: `(${a} - ${b}) : ${c}`, buoc: `[[n:${a - b}]] : ${c} = [[n:${q}]]`, g: `${a - b} : ${c} = ${q}` }; },
      () => { const [b, c] = [int(r, 3, 9), int(r, 11, 30)]; const a = int(r, b * c + 10, 700); return { e: `${a} - ${b} * ${c}`, buoc: `${a} − [[n:${b * c}]] = [[n:${a - b * c}]]`, g: `${a} − ${b * c} = ${a - b * c}` }; },
    ];
    const chon = tron(r, [0, 1, 2, 3, 4, 5]).slice(0, 2);
    const xs = chon.map((i) => mau[i]());
    return bai(2, 1, 'Tính giá trị của biểu thức:', [{ t: 'lines', cols: 2, items: danhChu(xs.map((x) => `${hien(x.e)} = ${x.buoc}`)) }],
      `${xs.map((x, i) => `${CHU[i]}) ${hien(x.e)} = ${x.g}`).join('; ')}. Nhân, chia trước; cộng, trừ sau; có ngoặc thì tính trong ngoặc trước.`);
  }
  const mau = [
    () => { const [a, x] = [int(r, 3, 9), int(r, 4, 9)]; return { s: `[[N:${x}]] × ${a} = ${a * x}`, g: `Thừa số = tích : thừa số kia = ${a * x} : ${a} = ${x}` }; },
    () => { const [a, q] = [int(r, 3, 9), int(r, 4, 9)]; return { s: `[[N:${a * q}]] : ${a} = ${q}`, g: `Số bị chia = thương × số chia = ${q} × ${a} = ${a * q}` }; },
    () => { const [a, q] = [int(r, 3, 9), int(r, 4, 9)]; return { s: `${a * q} : [[N:${q}]] = ${a}`, g: `Số chia = số bị chia : thương = ${a * q} : ${a} = ${q}` }; },
    () => { const [a, x] = [int(r, 105, 480), int(r, 105, 480)]; return { s: `[[N:${x}]] + ${a} = ${a + x}`, g: `Số hạng = tổng − số hạng kia = ${a + x} − ${a} = ${x}` }; },
    () => { const [a, x] = [int(r, 105, 400), int(r, 205, 700)]; return { s: `[[N:${x}]] − ${a} = ${x - a}`, g: `Số bị trừ = hiệu + số trừ = ${x - a} + ${a} = ${x}`, ok: x - a >= 50 }; },
    () => { const [a, x] = [int(r, 400, 950), int(r, 105, 380)]; return { s: `${a} − [[N:${x}]] = ${a - x}`, g: `Số trừ = số bị trừ − hiệu = ${a} − ${a - x} = ${x}` }; },
  ];
  const c0 = pick(r, [0, 1, 2]);
  const c1 = pick(r, [3, 4, 5]);
  const chon = [c0, c1, pick(r, [0, 1, 2, 3, 4, 5].filter((i) => i !== c0 && i !== c1))];
  const xs = chon.map((i) => thu(() => {
    const x = mau[i]();
    if ('ok' in x && !x.ok) throw new Error('âm');
    return x;
  }));
  return bai(2, 1, 'Tìm số thích hợp thay cho ô trống:', [{ t: 'lines', cols: 3, items: danhChu(xs.map((x) => x.s)) }], `${xs.map((x, i) => `${CHU[i]}) ${x.g}`).join('; ')}.`);
}

/** Bài 3 — bài toán có lời văn: gấp lần (một bước / hai bước), chia đều, chia theo nhóm, một phần mấy, chia có dư. */
const TEN = ['Lan', 'Minh', 'Hà', 'Khoa', 'Ngọc', 'Bình', 'Thảo', 'Phúc', 'Vy', 'Tùng'];
function bai3(r: R, n: number): RawBai {
  const lv = (de: string, ans: number, dv: string, giai: string) => bai(3, 2, de, [oLi(3), dapSo(ans, dv)], giai);
  switch (n % 6) {
    case 0: {
      const [x, y, dv, vat] = pick(r, [['Đội Một', 'Đội Hai', 'cây', 'trồng được'], ['Thùng nhỏ', 'Thùng to', 'l', 'đựng'], ['Bao ngô', 'Bao thóc', 'kg', 'nặng'], ['Cuộn dây xanh', 'Cuộn dây đỏ', 'm', 'dài']] as const);
      const k = int(r, 3, 8);
      const a = int(r, 12, Math.floor(300 / k));
      const donVi = dv === 'cây' ? 'cây' : dv;
      const thuong = (t: string) => t.replace(/^./, (c) => c.toLowerCase());
      return lv(`${x} ${vat} ${a} ${donVi}, ${thuong(y)} ${vat} gấp ${k} lần ${thuong(x)}. Hỏi ${thuong(y)} ${vat} bao nhiêu ${dv === 'l' ? 'lít' : dv === 'kg' ? 'ki-lô-gam' : dv === 'm' ? 'mét' : 'cây'}?`, a * k, donVi,
        `Bài giải. ${y} ${vat}: ${a} × ${k} = ${a * k} (${donVi}). Đáp số: ${a * k} ${donVi}.`);
    }
    case 1: {
      const de = pick(r, [
        { a: 'Ngăn trên có', b: 'ngăn dưới có', ca: 'cả hai ngăn có', dv: 'quyển sách', hoi: 'quyển sách', B: 'Ngăn dưới có' },
        { a: 'Buổi sáng cửa hàng bán được', b: 'buổi chiều bán được', ca: 'cả hai buổi cửa hàng bán được', dv: 'kg gạo', hoi: 'ki-lô-gam gạo', B: 'Buổi chiều bán được' },
        { a: 'Lớp 3A gấp được', b: 'lớp 3B gấp được', ca: 'cả hai lớp gấp được', dv: 'ngôi sao', hoi: 'ngôi sao', B: 'Lớp 3B gấp được' },
        { a: 'Chú Ba nuôi', b: 'cô Năm nuôi', ca: 'cả hai người nuôi', dv: 'con vịt', hoi: 'con vịt', B: 'Cô Năm nuôi' },
      ] as const);
      const k = int(r, 2, 5);
      const a = int(r, 15, Math.floor(400 / (k + 1)));
      const donVi = de.dv.startsWith('kg') ? 'kg' : de.dv;
      const tenA = de.a.split(' ').slice(0, 2).join(' ').replace(/^./, (c) => c.toLowerCase());
      return lv(`${de.a} ${a} ${de.dv}, ${de.b} gấp ${k} lần ${tenA}. Hỏi ${de.ca} bao nhiêu ${de.hoi}?`, a * (k + 1), donVi,
        `Bài giải. ${de.B}: ${a} × ${k} = ${a * k} (${donVi}). Cả hai: ${a} + ${a * k} = ${a * (k + 1)} (${donVi}). Đáp số: ${a * (k + 1)} ${donVi}.`);
    }
    case 2: {
      const [tong, chua, dv] = pick(r, [['cái bánh', 'hộp', 'cái bánh'], ['lít nước mắm', 'can', 'l'], ['ki-lô-gam táo', 'giỏ', 'kg'], ['chiếc khẩu trang', 'túi', 'chiếc khẩu trang']] as const);
      const k = int(r, 3, 9);
      const q = int(r, 12, Math.floor(480 / k));
      return lv(`Có ${q * k} ${tong} chia đều vào ${k} ${chua}. Hỏi mỗi ${chua} có bao nhiêu ${tong}?`, q, dv,
        `Bài giải. Mỗi ${chua} có: ${q * k} : ${k} = ${q} (${dv}). Đáp số: ${q} ${dv}.`);
    }
    case 3: {
      const [ai, nhom, moi] = pick(r, [['học sinh', 'nhóm', 'bạn'], ['quả trứng', 'khay', 'quả'], ['cái cốc', 'chồng', 'cái'], ['bông hoa', 'bó', 'bông']] as const);
      const k = int(r, 4, 9);
      const q = int(r, 11, Math.floor(400 / k));
      return lv(`Có ${q * k} ${ai}, xếp vào các ${nhom}, mỗi ${nhom} ${k} ${moi}. Hỏi xếp được bao nhiêu ${nhom}?`, q, nhom,
        `Bài giải. Số ${nhom} xếp được: ${q * k} : ${k} = ${q} (${nhom}). Đáp số: ${q} ${nhom}.`);
    }
    case 4: {
      const [vat, dv, ai, lam] = pick(r, [['Bác Tư thu hoạch được', 'kg khoai', 'bác', 'đem bán'], ['Thư viện có', 'quyển truyện', 'thư viện', 'cho mượn'], ['Bà nuôi', 'con gà', 'bà', 'đem bán']] as const);
      const k = int(r, 3, 9);
      const q = int(r, 8, Math.floor(300 / k));
      const p = q * k;
      const conLai = n % 12 === 4;
      const hoi = conLai ? `Hỏi ${ai} còn lại bao nhiêu ${dv.replace('kg ', 'ki-lô-gam ')}?` : `Hỏi ${ai} đã ${lam} bao nhiêu ${dv.replace('kg ', 'ki-lô-gam ')}?`;
      const donVi = dv.startsWith('kg') ? 'kg' : dv;
      return lv(`${vat} ${p} ${dv}, ${ai} ${lam} 1/${k} số ${dv.replace('kg ', '')} đó. ${hoi}`, conLai ? p - q : q, donVi,
        conLai
          ? `Bài giải. Số đã ${lam}: ${p} : ${k} = ${q} (${donVi}). Còn lại: ${p} − ${q} = ${p - q} (${donVi}). Đáp số: ${p - q} ${donVi}.`
          : `Bài giải. Số đã ${lam}: ${p} : ${k} = ${q} (${donVi}). Đáp số: ${q} ${donVi}.`);
    }
    default: {
      const [ai, xe, cho, moi] = pick(r, [['học sinh', 'xe', 'chở', 'bạn'], ['hành khách', 'ca nô', 'chở', 'người'], ['quyển vở', 'hộp', 'đựng', 'quyển'], ['cái bánh', 'khay', 'xếp', 'cái']] as const);
      const k = int(r, 4, 9);
      const du = int(r, 1, k - 1);
      const q = int(r, 5, 12);
      const p = q * k + du;
      const dv = `chiếc ${xe}`;
      return lv(`Có ${p} ${ai}, mỗi ${xe} ${cho} được nhiều nhất ${k} ${moi}. Hỏi cần ít nhất bao nhiêu ${dv} để ${cho} hết số ${ai} đó?`, q + 1, dv,
        `Phân tích: ${p} : ${k} = ${q} (dư ${du}); ${q} ${dv} thì còn thừa ${du} ${ai}, cần thêm 1 ${dv} nữa. Số ${dv}: ${q} + 1 = ${q + 1}. Đáp số: ${q + 1} ${dv}.`);
    }
  }
}

/** Bài 4 — Số?: đổi đơn vị · hình tròn · đếm hình · trung điểm. */
function bai4(r: R, n: number): RawBai {
  switch (n % 4) {
    case 0:
    case 2: {
      const mau = [
        () => { const a = int(r, 2, 9); return [`${a} cm = [[n:${a * 10}]] mm`, `${a} cm = ${a * 10} mm`]; },
        () => { const a = int(r, 2, 9); return [`${a} kg = [[n:${a * 1000}]] g`, `${a} kg = ${a * 1000} g`]; },
        () => { const b = int(r, 1, 9) * 100 + pick(r, [0, 50]); return [`1 kg ${b} g = [[n:${1000 + b}]] g`, `1 kg ${b} g = ${1000 + b} g`]; },
        () => { const a = int(r, 2, 9); return [`${a} l = [[n:${a * 1000}]] ml`, `${a} l = ${a * 1000} ml`]; },
        () => { const [a, b] = [int(r, 2, 8), int(r, 1, 9) * 10]; return [`${a} m ${b} cm = [[n:${a * 100 + b}]] cm`, `${a} m ${b} cm = ${a * 100 + b} cm`]; },
        () => { const a = int(r, 2, 9); return [`${a * 100} cm = [[n:${a}]] m`, `${a * 100} cm = ${a} m`]; },
        () => { const a = int(r, 2, 9); return [`${a * 10} mm = [[n:${a}]] cm`, `${a * 10} mm = ${a} cm`]; },
      ];
      const chon = tron(r, [0, 1, 2, 3, 4, 5, 6]).slice(0, 4).sort((x, y) => x - y);
      const xs = chon.map((i) => mau[i]());
      return bai(4, 1, 'Số?', [{ t: 'lines', cols: 2, items: danhChu(xs.map((x) => x[0])) }], `${xs.map((x, i) => `${CHU[i]}) ${x[1]}`).join('; ')}. (1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1000 g, 1 l = 1000 ml.)`);
    }
    case 1: {
      if (n % 8 === 1) {
        const [a, b] = pick(r, DIEM);
        const k = pick(r, ['K', 'H', 'I'] as const);
        const bk = int(r, 2, 9);
        const sai = tron(r, [`O${a}`, `O${k}`, `${a}${b}`]).join(',');
        return bai(4, 1, `Quan sát hình tròn tâm O bên, biết bán kính O${k} = ${bk} cm.`, [kemHinh([{ t: 'lines', items: [
          `a) Đường kính của hình tròn là: [[T:${a}${b}/${sai}]]`,
          `b) Độ dài đường kính ${a}${b} = [[N:${bk * 2}]] cm`,
          `c) Độ dài bán kính O${a} = [[N:${bk}]] cm`,
        ] }], hinhTron({ d: [a, b], k }), 180)],
        `a) ${a}${b} là đường kính vì đi qua tâm O. b) Đường kính gấp 2 lần bán kính: ${bk} × 2 = ${bk * 2} (cm). c) Các bán kính dài bằng nhau: O${a} = O${k} = ${bk} cm.`);
      }
      const [a, b] = pick(r, DOAN);
      const nua = int(r, 3, 9);
      const sai = tron(r, [`${a}M`, `M${b}`, `${a}${b}`]).join(',');
      return bai(4, 1, `Quan sát hình bên: M nằm giữa ${a} và ${b}, đoạn ${a}M bằng đoạn M${b}, đoạn ${a}${b} dài ${nua * 2} cm.`, [{ t: 'svg', svg: hinhTrungDiem(a, 'M', b), w: 260 }, { t: 'lines', items: [
        `a) M là trung điểm của đoạn thẳng [[T:${a}${b}/${sai}]]`,
        `b) Đoạn thẳng ${a}M dài [[N:${nua}]] cm`,
        `c) Đoạn thẳng ${a}M dài [[N:${nua * 10}]] mm`,
      ] }],
      `a) M ở giữa ${a}, ${b} và ${a}M = M${b} nên M là trung điểm của ${a}${b}. b) ${a}M = ${nua * 2} : 2 = ${nua} (cm). c) ${nua} cm = ${nua * 10} mm.`);
    }
    default: {
      const h1 = hinhTuGiac(r, 0);
      const h2 = hinhQuat(r, int(r, 3, 4), false, 220);
      const s1 = (Math.sqrt(8 * h1.tuGiac + 1) - 1) / 2;
      const s2 = (Math.sqrt(8 * h2.tamGiac + 1) - 1) / 2;
      const svg = SVG(420, 190, h1.body + h2.body + chu(100, 182, 'Hình 1', 14) + chu(320, 182, 'Hình 2', 14));
      return bai(4, 1, 'Quan sát hình rồi trả lời câu hỏi:', [{ t: 'svg', svg, w: 380 }, { t: 'lines', items: [`a) Hình 1 có [[N:${h1.tuGiac}]] hình tứ giác.`, `b) Hình 2 có [[N:${h2.tamGiac}]] hình tam giác.`] }],
        `a) Tứ giác đơn, ghép 2, ghép 3…: ${Array.from({ length: s1 }, (_, i) => s1 - i).join(' + ')} = ${h1.tuGiac}. b) Tam giác đơn, ghép 2, ghép 3…: ${Array.from({ length: s2 }, (_, i) => s2 - i).join(' + ')} = ${h2.tamGiac}.`);
    }
  }
}

/** Bài 5 — vận dụng, có ô li trình bày; lời giải có phân tích. */
function bai5(r: R, n: number): RawBai {
  const vd = (de: string, blocks: RawBlock[], giai: string) => bai(5, 1, de, blocks, giai);
  const coLoi = (de: string, ans: number, dv: string, giai: string) => vd(de, [oLi(2), dapSo(ans, dv)], giai);
  switch (n % 10) {
    case 0: {
      const k = int(r, 3, 8);
      const x = int(r, 6, 40);
      const a = int(r, 12, 90);
      const v = x * k + a;
      return coLoi(`Tìm một số, biết rằng lấy số đó nhân với ${k} rồi cộng thêm ${a} thì được ${v}.`, x, '',
        `Phân tích: đi ngược từ kết quả. Trước khi cộng ${a}: ${v} − ${a} = ${v - a}. Trước khi nhân ${k}: ${v - a} : ${k} = ${x}. Đáp số: ${x}.`);
    }
    case 1: {
      const [lon, nho] = pick(r, [['ông', 'cháu'], ['bố', 'con'], ['bà', 'cháu'], ['cô giáo', 'Hà']] as const);
      const gia = lon === 'ông' || lon === 'bà';
      // Tuổi ông / bà từ 55 tới 90; bố / cô giáo từ 25 tới 50.
      const [a, k] = thu(() => {
        const a = int(r, 5, 11);
        const k = gia ? int(r, 6, 9) : int(r, 4, 5);
        if (gia ? a * k < 55 || a * k > 90 : a * k < 25 || a * k > 50) throw new Error('tuổi không hợp lí');
        return [a, k];
      });
      return coLoi(`Năm nay ${nho} ${a} tuổi, tuổi ${lon} gấp ${k} lần tuổi ${nho}. Hỏi ${lon} hơn ${nho} bao nhiêu tuổi?`, a * k - a, 'tuổi',
        `Phân tích: tìm tuổi ${lon} trước rồi lấy hiệu. Tuổi ${lon}: ${a} × ${k} = ${a * k} (tuổi). ${lon[0].toUpperCase() + lon.slice(1)} hơn ${nho}: ${a * k} − ${a} = ${a * k - a} (tuổi). Đáp số: ${a * k - a} tuổi.`);
    }
    case 2: {
      const d = int(r, 4, 9);
      const q = int(r, 11, 40);
      const p = q * d + d - 1;
      return coLoi(`Một phép chia có số chia là ${d}, thương là ${q} và số dư là số dư lớn nhất có thể. Tìm số bị chia.`, p, '',
        `Phân tích: số dư luôn bé hơn số chia nên số dư lớn nhất là ${d - 1}. Số bị chia = thương × số chia + số dư = ${q} × ${d} + ${d - 1} = ${p}. Đáp số: ${p}.`);
    }
    case 3: {
      const k = int(r, 2, 4);
      const [a, b] = [int(r, 3, 9), int(r, 4, 9) * k];
      const P = a * b;
      if (n % 20 === 3)
        return coLoi(`Tích của hai số là ${P}. Nếu giữ nguyên thừa số thứ nhất và gấp thừa số thứ hai lên ${k} lần thì tích mới là bao nhiêu?`, P * k, '',
          `Phân tích: một thừa số gấp lên ${k} lần, thừa số kia giữ nguyên thì tích cũng gấp lên ${k} lần. Tích mới: ${P} × ${k} = ${P * k}. Đáp số: ${P * k}.`);
      return coLoi(`Tích của hai số là ${P}. Nếu giữ nguyên thừa số thứ nhất và giảm thừa số thứ hai đi ${k} lần thì tích mới là bao nhiêu?`, P / k, '',
        `Phân tích: một thừa số giảm đi ${k} lần, thừa số kia giữ nguyên thì tích cũng giảm đi ${k} lần. Tích mới: ${P} : ${k} = ${P / k}. Đáp số: ${P / k}.`);
    }
    case 4: {
      const [a, b] = khac(2, () => int(r, 1, 9));
      const [x, y] = a > b ? [a, b] : [b, a];
      const lon = x * 100 + y * 10;
      const be = y * 100 + x;
      return vd(`Từ ba chữ số ${a}, 0, ${b}, hãy viết số lớn nhất và số bé nhất có ba chữ số khác nhau, rồi tính hiệu của hai số đó.`, [
        oLi(2), { t: 'lines', cols: 3, items: [`Số lớn nhất: [[N:${lon}]]`, `Số bé nhất: [[N:${be}]]`, `Hiệu: [[N:${lon - be}]]`] },
      ], `Phân tích: số lớn nhất xếp chữ số lớn ở hàng trăm: ${lon}; số bé nhất xếp chữ số bé nhất khác 0 ở hàng trăm (0 không đứng đầu): ${be}. Hiệu: ${lon} − ${be} = ${lon - be}.`);
    }
    case 5: {
      const [vat, cat] = pick(r, [['thanh sắt', 'cắt'], ['ống nước', 'cắt'], ['tấm vải', 'cắt'], ['cây gỗ', 'cưa']] as const);
      const s = int(r, 4, 9);
      const t = int(r, 3, 9);
      return coLoi(`Bác thợ ${cat} một ${vat} thành ${s} đoạn, mỗi lần ${cat} hết ${t} phút. Hỏi bác ${cat} xong ${vat} đó hết bao nhiêu phút?`, (s - 1) * t, 'phút',
        `Phân tích: ${cat} thành ${s} đoạn chỉ cần ${s} − 1 = ${s - 1} lần ${cat} (lần cuối tách ra 2 đoạn). Thời gian: ${s - 1} × ${t} = ${(s - 1) * t} (phút). Đáp số: ${(s - 1) * t} phút.`);
    }
    case 6: {
      if (n % 20 === 6) {
        // Bài toán hai bước: nhân rồi chia đều.
        const [vat, hop] = pick(r, [['cái bút chì', 'hộp'], ['quyển vở', 'chồng'], ['cái kẹo', 'túi']] as const);
        const { h, k, m } = thu(() => {
          const h = int(r, 3, 9);
          const k = int(r, 6, 12);
          const m = int(r, 3, 9);
          if ((h * k) % m || (h * k) / m < 3 || m === h || m === k) throw new Error('không chia hết');
          return { h, k, m };
        });
        const T = h * k;
        return coLoi(`Mỗi ${hop} có ${k} ${vat}. Cô giáo mua ${h} ${hop} như thế rồi chia đều cho ${m} bạn. Hỏi mỗi bạn được bao nhiêu ${vat}?`, T / m, vat,
          `Phân tích: tìm số ${vat} cô mua trước rồi chia đều. Số ${vat}: ${k} × ${h} = ${T} (${vat}). Mỗi bạn được: ${T} : ${m} = ${T / m} (${vat}). Đáp số: ${T / m} ${vat}.`);
      }
      // Tìm số: gấp lên rồi giảm đi (đi ngược: gấp lên số lần đã giảm, rồi giảm đi số lần đã gấp).
      const { x, k, m } = thu(() => {
        const k = int(r, 3, 9);
        const m = int(r, 2, 6);
        const x = int(r, 6, 60);
        if (m === k || (x * k) % m || x * k > 999) throw new Error('không chia hết');
        return { x, k, m };
      });
      const v = (x * k) / m;
      return coLoi(`Tìm một số, biết rằng gấp số đó lên ${k} lần rồi giảm đi ${m} lần thì được ${v}.`, x, '',
        `Phân tích: đi ngược từ kết quả. Trước khi giảm đi ${m} lần: ${v} × ${m} = ${v * m}. Trước khi gấp lên ${k} lần: ${v * m} : ${k} = ${x}. Đáp số: ${x}.`);
    }
    case 7: {
      const ten = pick(r, TEN);
      const a = int(r, 4, 12);
      const b = int(r, 4, 12);
      return coLoi(`Các bạn lớp 3C xếp thành một hàng dọc để vào lớp. ${ten} đứng thứ ${a} tính từ đầu hàng và đứng thứ ${b} tính từ cuối hàng. Hỏi hàng đó có bao nhiêu bạn?`, a + b - 1, 'bạn',
        `Phân tích: đếm từ đầu hàng tới ${ten} được ${a} bạn, đếm từ cuối hàng tới ${ten} được ${b} bạn — ${ten} được đếm 2 lần. Số bạn: ${a} + ${b} − 1 = ${a + b - 1} (bạn). Đáp số: ${a + b - 1} bạn.`);
    }
    case 8: {
      const [vat, chia, phan, dv] = pick(r, [['Một bao gạo', 'chia', 'túi', 'kg'], ['Một thùng nước mắm', 'rót', 'can', 'l'], ['Một cuộn ruy băng', 'cắt', 'đoạn', 'm']] as const);
      const { s, a, b } = thu(() => {
        const s = int(r, 4, 9);
        const a = int(r, 2, 9);
        const b = int(r, 2, 9);
        if (a === b || (s * a) % b) throw new Error('không chia hết');
        return { s, a, b };
      });
      const T = s * a;
      return coLoi(`${vat} ${chia} được ${s} ${phan}, mỗi ${phan} ${a} ${dv} thì vừa hết. Nếu ${chia} thành các ${phan} mỗi ${phan} ${b} ${dv} thì được bao nhiêu ${phan}?`, T / b, phan,
        `Phân tích: tìm cả ${vat.replace('Một ', '')} có bao nhiêu trước. Cả ${vat.replace('Một ', '')}: ${a} × ${s} = ${T} (${dv}). Số ${phan} mới: ${T} : ${b} = ${T / b} (${phan}). Đáp số: ${T / b} ${phan}.`);
    }
    default: {
      const [vat, dv] = pick(r, [['gạo', 'kg'], ['đường', 'kg'], ['nước mắm', 'l']] as const);
      const k = int(r, 4, 9);
      const sang = int(r, 12, Math.floor(900 / k));
      const p = sang * k;
      const con = p - sang * 3;
      return coLoi(`Một cửa hàng có ${p} ${dv} ${vat}. Buổi sáng bán được 1/${k} số ${vat} đó, buổi chiều bán được gấp đôi buổi sáng. Hỏi cửa hàng còn lại bao nhiêu ${dv === 'kg' ? 'ki-lô-gam' : 'lít'} ${vat}?`, con, dv,
        `Phân tích: tìm số bán buổi sáng, buổi chiều rồi trừ. Sáng: ${p} : ${k} = ${sang} (${dv}). Chiều: ${sang} × 2 = ${sang * 2} (${dv}). Còn lại: ${p} − ${sang} − ${sang * 2} = ${con} (${dv}). Đáp số: ${con} ${dv}.`);
    }
  }
}

/* ─────────── 20 đề ─────────── */

const TEN_C1 = ['cấu tạo số', 'số liền trước', 'số liền sau', 'so sánh số'];
const TEN_C3 = ['gấp lên một số lần', 'giảm đi một số lần', 'số lớn gấp mấy lần số bé', 'một phần mấy'];
const TEN_C4 = ['đổi m – cm', 'đổi cm – mm', 'đổi kg – g', 'đổi l – ml', 'đọc nhiệt kế', 'mi-li-mét'];
const TEN_C6 = ['đếm hình tam giác', 'đếm hình tứ giác', 'đường kính hình tròn', 'trung điểm', 'góc vuông'];
const TEN_B3 = ['bài toán gấp lên một số lần', 'bài toán hai bước (gấp lần rồi tính tổng)', 'bài toán chia đều', 'bài toán chia theo nhóm', 'bài toán một phần mấy', 'bài toán chia có dư'];
const TEN_B4 = ['đổi đơn vị đo', 'hình tròn – trung điểm', 'đổi đơn vị đo', 'đếm hình tam giác, tứ giác'];
const TEN_B5 = ['tìm số theo cách đi ngược', 'bài toán tuổi', 'số dư lớn nhất', 'tích khi thay đổi thừa số', 'viết số từ ba chữ số', 'bài toán cắt đoạn', 'bài toán hai bước (gấp, giảm, chia đều)', 'bài toán xếp hàng', 'chia lại theo phần mới', 'bán hàng hai buổi'];

/**
 * "Chữ ký" một câu / bài để dò trùng giữa các đề: đề bài + hình + đáp án (bỏ thứ tự phương án trắc nghiệm);
 * bài nhiều ý không có hình thì mỗi ý (bỏ nhãn a, b, c…) cũng là một chữ ký riêng — hai đề không lặp lại cùng một ý.
 */
function chuKy(b: RawBai): string[] {
  const nhan = (s: string) => s.replace(/^[a-d]\) /, '');
  const gon = (x: RawBlock): unknown => (x.t === 'mc' ? { mc: x.ans } : x.t === 'row' ? x.cols.map((c) => c.map(gon)) : x.t === 'lines' ? x.items.map(nhan) : x);
  const out = [`${b.title}|${JSON.stringify(b.blocks.map(gon))}`];
  const coHinh = JSON.stringify(b.blocks).includes('<svg');
  if (!coHinh) for (const x of b.blocks) if (x.t === 'lines' || x.t === 'cols') for (const s of x.items) out.push(`${b.title}|${nhan(s)}`);
  // Phép đổi đơn vị không lặp giữa Câu 4 (trắc nghiệm) và Bài 4 (Số?) của các đề.
  const doi = /^(\d+ (?:kg|g|l|ml|m|cm|mm)(?: \d+ (?:g|ml|cm|mm))?) = /;
  for (const s of [b.title.replace(/^Câu \d+\. /, ''), ...b.blocks.flatMap((x) => (x.t === 'lines' ? x.items.map(nhan) : []))]) {
    const m = doi.exec(s);
    if (m) out.push(`DOI|${m[1]}`);
  }
  return out;
}

/** Sinh lại câu / bài tới khi không trùng chữ ký với các đề trước (vẫn xác định: cùng hạt giống, cùng thứ tự đề). */
function khongTrung(daDung: Set<string>, sinh: () => RawBai): RawBai {
  for (let i = 0; i < 500; i++) {
    const b = sinh();
    const ks = chuKy(b);
    if (ks.some((k) => daDung.has(k))) continue;
    ks.forEach((k) => daDung.add(k));
    return b;
  }
  throw new Error('Không sinh được câu không trùng');
}

function deHk1(n: number, daDung: Set<string>): RawPhieu {
  const r = hat(n);
  const ds = [cau1, cau2, cau3, cau4, cau5, cau6, bai1, bai2, bai3, bai4, bai5].map((f) => khongTrung(daDung, () => f(r, n)));
  const b4 = n % 4 === 1 ? (n % 8 === 1 ? 'hình tròn' : 'trung điểm') : TEN_B4[n % 4];
  return {
    slug: `toan-lop-3-hoc-ki-1-de-${n}`,
    title: `Kiểm tra cuối học kì 1 – Toán lớp 3 – Đề ${n}`,
    description: `Đề cuối kì 1 Toán 3 (40 phút, 10 điểm): trắc nghiệm 6 câu (${TEN_C1[n % 4]}, ${['bảng nhân', 'bảng chia', 'chia có dư'][n % 3]}, ${TEN_C3[n % 4]}, ${TEN_C4[n % 6]}, biểu thức, ${TEN_C6[n % 5]}); tự luận 5 bài — đặt tính, ${n % 2 ? 'tính giá trị biểu thức' : 'tìm thành phần chưa biết'}, ${TEN_B3[n % 6]}, ${b4}, ${n % 10 === 6 ? (n % 20 === 6 ? 'bài toán hai bước (nhân rồi chia đều)' : 'tìm số khi gấp lên rồi giảm đi') : TEN_B5[n % 10]}. Có đáp án và lời giải.`,
    mon: 'toan',
    kieu: 'giua-ki',
    head: ['ĐỀ KIỂM TRA CUỐI HỌC KÌ I – MÔN TOÁN LỚP 3', `ĐỀ SỐ ${n} – Thời gian làm bài: 40 phút`, ' 3'],
    phan: { 0: 'PHẦN I. TRẮC NGHIỆM (3 điểm) – Khoanh vào chữ đặt trước câu trả lời đúng.', 6: 'PHẦN II. TỰ LUẬN (7 điểm)' },
    thoiGian: 40,
    bai: ds,
  };
}

export const SO_DE_HK1_L3 = 20;
export const DE_TOAN_HK1_L3: RawPhieu[] = (() => {
  const daDung = new Set<string>();
  return Array.from({ length: SO_DE_HK1_L3 }, (_, i) => deHk1(i + 1, daDung));
})();
