// Toán lớp 4 — 20 đề Kiểm tra cuối học kì 1, tự soạn theo chương trình Toán 4 tập 1 — Kết nối tri thức:
//   số có nhiều chữ số đến lớp triệu (hàng – lớp, giá trị chữ số, so sánh, làm tròn đến hàng trăm nghìn,
//   dãy số tự nhiên, chẵn – lẻ), biểu thức chứa chữ, cộng trừ số có nhiều chữ số, tính chất giao hoán – kết hợp,
//   tìm hai số khi biết tổng và hiệu, bài toán ba bước tính; yến – tạ – tấn, giây, thế kỉ, dm² – m² – mm²;
//   góc nhọn – tù – bẹt, đo góc (độ), hai đường thẳng vuông góc – song song, hình bình hành, hình thoi.
//   Không có dạng trung bình cộng.
//
// Khung đề (theo kiểu đề cuối kì I phổ biến), làm bài 40 phút:
//   PHẦN I. TRẮC NGHIỆM (3 điểm) — 6 câu × 0,5 điểm, khoanh chữ A, B, C, D:
//     Câu 1 cấu tạo số (viết số, giá trị chữ số, hàng – lớp, liền trước – liền sau) ·
//     Câu 2 so sánh, làm tròn, chẵn – lẻ · Câu 3 biểu thức chứa chữ, tìm thành phần, tổng – hiệu ·
//     Câu 4 đổi đơn vị đo, thế kỉ · Câu 5 hình (song song, vuông góc, đếm góc, hình bình hành, hình thoi) ·
//     Câu 6 góc và số đo góc (đồng hồ)
//   PHẦN II. TỰ LUẬN (7 điểm):
//     Bài 1 Đặt tính rồi tính (2 đ) · Bài 2 Tính bằng cách thuận tiện (1 đ) · Bài 3 Bài toán có lời văn —
//     tổng – hiệu hoặc ba bước tính (2 đ) · Bài 4 Số? đổi đơn vị / hình bình hành / hình chữ nhật (1 đ) ·
//     Bài 5 Vận dụng, có ô li trình bày (1 đ)
// Mỗi câu / bài có lời giải ngắn (`giai`, chỉ hiện ở bản đáp án); bài vận dụng có phần phân tích.
// Đề thứ n lấy dạng theo n (mỗi vị trí một chu kì khác nhau) nên 20 đề phủ đủ dạng và không đề nào trùng;
// số liệu sinh theo hạt giống riêng từng đề — cố định, tải lại không đổi. Hình vẽ SVG tự dựng, không emoji.

import type { RawBai, RawBlock, RawPhieu } from '../thi-lop-1/kieu';
import { int, pick, rngOf, tron, type R } from '../thi-lop-1/de-toan-them';
import { thu } from '../thi-lop-1/de-toan';

const hat = (n: number) => rngOf(n * 15485863 + 4044);

/* ─────────── Trợ giúp ─────────── */

/** 5848910 → "5 848 910" (số từ 1000 trở lên tách lớp bằng dấu cách). */
const f = (x: number) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
/** Đáp án ô số: nhận cả "8 711" lẫn "8711". */
const so = (x: number) => (x >= 1000 ? `${f(x)}|${x}` : String(x));
/** Ô chấm chấm / ô vuông có đáp án số. */
const dc = (x: number) => `[[n:${so(x)}]]`;
const ov = (x: number) => `[[N:${so(x)}]]`;
const GOC = ['góc nhọn', 'góc vuông', 'góc tù', 'góc bẹt'];
const chonGoc = (ans: string) => `[[t:${ans}/${GOC.join(',')}]]`;
const LAMA = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII'];

type Ra = { b: RawBai; ten: string };
const cau = (so0: number, ten: string, de: string, blocks: RawBlock[], giai: string): Ra => ({ b: { title: `Câu ${so0}. ${de}`, diem: 0.5, blocks, giai }, ten });
const bai = (so0: number, diem: number, ten: string, de: string, blocks: RawBlock[], giai: string): Ra => ({ b: { title: `Bài ${so0}. ${de}`, diem, blocks, giai }, ten });

/** Trắc nghiệm số: đáp án + 3 nhiễu (ưu tiên nhiễu "lỗi hay gặp" trong `cands`), không trùng nhau. */
function mcN(r: R, ans: number, cands: number[], fm: (x: number) => string = f): RawBlock {
  const b = ans >= 100000 ? 10000 : ans >= 1000 ? 100 : ans >= 100 ? 10 : 1;
  const sai: number[] = [];
  for (const c of [...cands, ans + b, ans - b, ans + 2 * b, ans - 2 * b, ans + 3 * b])
    if (Number.isInteger(c) && c >= 0 && c !== ans && !sai.includes(c) && sai.length < 3) sai.push(c);
  const opts = tron(r, [ans, ...sai]).map(fm);
  return { t: 'mc', opts, ans: fm(ans), cols: opts.some((o) => o.length > 12) ? 2 : 4 };
}
/** Trắc nghiệm chữ: đáp án + 3 nhiễu khác nhau. */
function mcT(r: R, ans: string, sai: string[], cols?: number): RawBlock {
  const s = [...new Set(sai.filter((x) => x !== ans))].slice(0, 3);
  if (s.length < 3) throw new Error(`Thiếu nhiễu cho: ${ans}`);
  const opts = tron(r, [ans, ...s]);
  return { t: 'mc', opts, ans, cols: cols ?? (opts.some((o) => o.length > 24) ? 1 : opts.some((o) => o.length > 12) ? 2 : 4) };
}
/** Câu trắc nghiệm có hình bên phải. */
const coHinh = (mc: RawBlock, svg: string, w = 230): RawBlock => ({ t: 'row', widths: ['3fr', '2fr'], cols: [[mc], [{ t: 'svg', svg, w }]] });

/* ─────────── Hình SVG tự dựng (nét #222, chữ serif) ─────────── */

const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="Times New Roman, serif" font-size="17" stroke-linecap="round">${body}</svg>`;
const net = (pts: [number, number][], kin = true) => `<path d="M${pts.map((p) => p.join(' ')).join(' L')}${kin ? ' Z' : ''}" fill="none" stroke="#222" stroke-width="2"/>`;
const chu = (x: number, y: number, s: string, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="#222" font-style="italic">${s}</text>`;
const vuongGoc = (x: number, y: number, dx: number, dy: number) => `<path d="M${x + dx} ${y} L${x + dx} ${y + dy} L${x} ${y + dy}" fill="none" stroke="#222" stroke-width="1.2"/>`;

/** Hình chữ nhật ABCD: D trên trái, C trên phải, A dưới trái, B dưới phải; `cheo` vẽ đường chéo AC. */
function svgHcn(cheo: boolean) {
  const [A, B, C, D]: [number, number][] = [[30, 140], [240, 140], [240, 25], [30, 25]];
  return svg(270, 165, net([A, B, C, D]) + (cheo ? net([A, C], false) : '') +
    vuongGoc(30, 140, 12, -12) + vuongGoc(240, 140, -12, -12) + vuongGoc(240, 25, -12, 12) + vuongGoc(30, 25, 12, 12) +
    chu(18, 158, 'A') + chu(252, 158, 'B') + chu(252, 20, 'C') + chu(18, 20, 'D'));
}
/** Hình bình hành: tên theo thứ tự dưới trái, dưới phải, trên phải, trên trái. */
function svgHbh(t: string[]) {
  const P: [number, number][] = [[25, 135], [185, 135], [245, 30], [85, 30]];
  return svg(270, 160, net(P) + chu(15, 153, t[0]) + chu(195, 153, t[1]) + chu(255, 25, t[2]) + chu(75, 25, t[3]));
}
/** Hình thoi ABCD, ghi độ dài cạnh AB. */
function svgThoi(canh: string) {
  const P: [number, number][] = [[135, 15], [235, 85], [135, 155], [35, 85]];
  return svg(270, 175, net(P) + chu(135, 11, 'A') + chu(250, 91, 'B') + chu(135, 173, 'C') + chu(20, 91, 'D') +
    `<text x="200" y="42" fill="#222" font-size="15">${canh}</text>`);
}
/** k tia chung gốc O (tên tia ở đầu mút). */
function svgTia(k: number) {
  const O: [number, number] = [135, 150];
  const ten = 'ABCDEFGH';
  let body = '';
  for (let i = 0; i < k; i++) {
    const g = ((15 + (150 * i) / (k - 1)) * Math.PI) / 180;
    const x = Math.round(O[0] + 112 * Math.cos(g));
    const y = Math.round(O[1] - 112 * Math.sin(g));
    body += net([O, [x, y]], false) + chu(Math.round(O[0] + 126 * Math.cos(g)), Math.round(O[1] - 126 * Math.sin(g)) + 6, ten[i]);
  }
  return svg(270, 175, body + `<circle cx="${O[0]}" cy="${O[1]}" r="2.5" fill="#222"/>` + chu(O[0], O[1] + 20, 'O'));
}
/** Mặt đồng hồ lúc h giờ đúng. */
function svgDongHo(h: number) {
  const c = 90;
  let body = `<circle cx="${c}" cy="${c}" r="80" fill="none" stroke="#222" stroke-width="2.5"/>`;
  for (let i = 1; i <= 12; i++) {
    const g = (i * 30 * Math.PI) / 180;
    body += `<text x="${Math.round(c + 63 * Math.sin(g))}" y="${Math.round(c - 63 * Math.cos(g)) + 6}" text-anchor="middle" fill="#222" font-size="16">${i}</text>`;
  }
  const g = (h * 30 * Math.PI) / 180;
  body += `<line x1="${c}" y1="${c}" x2="${Math.round(c + 40 * Math.sin(g))}" y2="${Math.round(c - 40 * Math.cos(g))}" stroke="#222" stroke-width="5"/>`;
  body += `<line x1="${c}" y1="${c}" x2="${c}" y2="${c - 48}" stroke="#222" stroke-width="3"/>`;
  return svg(180, 180, body + `<circle cx="${c}" cy="${c}" r="4" fill="#222"/>`);
}

/* ─────────── PHẦN I. TRẮC NGHIỆM ─────────── */

const HANG = ['đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn', 'trăm nghìn', 'triệu'];
const LOP = (p: number) => (p < 3 ? 'đơn vị' : p < 6 ? 'nghìn' : 'triệu');
/** Số 7 chữ số có chữ số `d` (khác 0) đứng đúng một lần ở hàng `p`. */
function soCo(r: R, d: number, p: number) {
  return thu(() => {
    const ds = Array.from({ length: 7 }, (_, i) => (i === 6 ? int(r, 1, 9) : int(r, 0, 9)));
    ds[p] = d;
    if (ds.filter((x) => x === d).length !== 1) throw new Error('lặp');
    return ds.reduce((s, x, i) => s + x * 10 ** i, 0);
  });
}

/** Câu 1 — cấu tạo số. */
function cau1(r: R, n: number): Ra {
  switch (n % 4) {
    case 0: {
      // Viết số gồm …: luôn có triệu, thêm 3 hàng khác
      const hang = [6, ...tron(r, [0, 1, 2, 3, 4, 5]).slice(0, 3)].sort((a, b) => b - a);
      const ch = hang.map(() => int(r, 1, 9));
      const ans = hang.reduce((s, p, i) => s + ch[i] * 10 ** p, 0);
      const ten = hang.map((p, i) => `${ch[i]} ${HANG[p]}`);
      const doi = (k: number, d: number) => (hang.includes(hang[k] + d) || hang[k] + d < 0 || hang[k] + d > 5 ? NaN : ans - ch[k] * 10 ** hang[k] + ch[k] * 10 ** (hang[k] + d));
      const ghep = Number(ch.join(''));
      return cau(1, 'viết số gồm các hàng', `Số gồm ${ten.slice(0, -1).join(', ')} và ${ten[3]} viết là:`,
        [mcN(r, ans, [doi(3, 1), doi(2, -1), doi(1, 1), ghep, doi(3, -1), doi(1, -1)])],
        `${hang.map((p, i) => `${ch[i]} ${HANG[p]} = ${f(ch[i] * 10 ** p)}`).join('; ')}. Cộng lại được ${f(ans)}.`);
    }
    case 1: {
      const d = int(r, 2, 9);
      const p = int(r, 1, 5);
      const N = soCo(r, d, p);
      return cau(1, 'giá trị của chữ số', `Giá trị của chữ số ${d} trong số ${f(N)} là:`,
        [mcN(r, d * 10 ** p, [d * 10 ** (p + 1), d * 10 ** (p - 1), d, d * 10 ** (p + 2)])],
        `Chữ số ${d} đứng ở hàng ${HANG[p]} nên có giá trị là ${f(d * 10 ** p)}.`);
    }
    case 2: {
      const sau = r() < 0.5;
      const k = int(r, 3, 5);
      const N = int(r, 10, 98) * 10 ** k + (sau ? 10 ** k - 1 : 0);
      const ans = sau ? N + 1 : N - 1;
      return cau(1, sau ? 'số liền sau' : 'số liền trước', `Số liền ${sau ? 'sau' : 'trước'} của số ${f(N)} là:`,
        [mcN(r, ans, sau ? [N - 1, N + 10, N + 1000] : [N + 1, N - 10, N - 1000])],
        sau ? `Số liền sau hơn số đã cho 1 đơn vị: ${f(N)} + 1 = ${f(ans)}.` : `Số liền trước kém số đã cho 1 đơn vị: ${f(N)} − 1 = ${f(ans)}.`);
    }
    default: {
      const d = int(r, 1, 9);
      const p = int(r, 1, 6);
      const N = soCo(r, d, p);
      const ten = (q: number) => `Hàng ${HANG[q]}, lớp ${LOP(q)}`;
      const ans = ten(p);
      const sai = [p > 0 ? ten(p - 1) : '', p < 6 ? ten(p + 1) : '', `Hàng ${HANG[p]}, lớp ${LOP(p) === 'nghìn' ? 'đơn vị' : 'nghìn'}`, p > 1 ? ten(p - 2) : ten(p + 2)].filter(Boolean);
      return cau(1, 'hàng và lớp', `Chữ số ${d} trong số ${f(N)} thuộc hàng nào, lớp nào?`, [mcT(r, ans, sai, 2)],
        `Đếm từ phải sang trái: đơn vị, chục, trăm (lớp đơn vị); nghìn, chục nghìn, trăm nghìn (lớp nghìn); triệu (lớp triệu). Chữ số ${d} ở hàng ${HANG[p]}, lớp ${LOP(p)}.`);
    }
  }
}

/** Câu 2 — so sánh, làm tròn, chẵn – lẻ. */
function cau2(r: R, n: number): Ra {
  switch (n % 3) {
    case 0: {
      const lon = r() < 0.5;
      const dau = int(r, 1, 9) * 1000000 + int(r, 0, 9) * 100000;
      const nums = tron(r, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4).map((c) => dau + c * 10000 + int(r, 0, 9999));
      const ans = lon ? Math.max(...nums) : Math.min(...nums);
      return cau(2, lon ? 'tìm số lớn nhất' : 'tìm số bé nhất', `Số ${lon ? 'lớn' : 'bé'} nhất trong các số ${nums.map(f).join('; ')} là:`,
        [{ t: 'mc', opts: nums.map(f), ans: f(ans), cols: 4 }],
        `Các số đều có bảy chữ số, cùng chữ số hàng triệu và hàng trăm nghìn; so sánh chữ số hàng chục nghìn: số ${lon ? 'lớn' : 'bé'} nhất là ${f(ans)}.`);
    }
    case 1: {
      const N = thu(() => {
        const x = int(r, 1, 9) * 1000000 + int(r, 0, 9) * 100000 + int(r, 0, 99999);
        if (Math.floor(x / 10000) % 10 === 5 && r() < 0.5) throw new Error('bớt số 5');
        return x;
      });
      const c = Math.floor(N / 10000) % 10;
      const duoi = Math.floor(N / 100000) * 100000;
      const ans = c >= 5 ? duoi + 100000 : duoi;
      return cau(2, 'làm tròn đến hàng trăm nghìn', `Làm tròn số ${f(N)} đến hàng trăm nghìn, ta được số:`,
        [mcN(r, ans, [c >= 5 ? duoi : duoi + 100000, Math.round(N / 10000) * 10000, Math.round(N / 1000000) * 1000000, duoi + 200000])],
        `Chữ số hàng chục nghìn là ${c} ${c >= 5 ? '≥ 5 nên làm tròn lên' : '< 5 nên làm tròn xuống'}: ${f(ans)}.`);
    }
    default: {
      const le = r() < 0.6;
      const ch = [0, 2, 4, 6, 8];
      const lv = [1, 3, 5, 7, 9];
      const nums = khac4(() => int(r, 1000, 9999) * 10);
      const out = nums.map((x, i) => x + (i === 0 ? pick(r, le ? lv : ch) : pick(r, le ? ch : lv)));
      const ans = out[0];
      const xs = tron(r, out).map(f);
      return cau(2, le ? 'nhận biết số lẻ' : 'nhận biết số chẵn', `Trong các số ${xs.join('; ')}, số ${le ? 'lẻ' : 'chẵn'} là:`,
        [{ t: 'mc', opts: xs, ans: f(ans), cols: 4 }],
        `Số ${le ? 'lẻ có chữ số tận cùng là 1, 3, 5, 7, 9' : 'chẵn có chữ số tận cùng là 0, 2, 4, 6, 8'}. Số ${f(ans)} có chữ số tận cùng là ${ans % 10}.`);
    }
  }
}
function khac4(sinh: () => number) {
  const out: number[] = [];
  while (out.length < 4) {
    const x = sinh();
    if (!out.includes(x)) out.push(x);
  }
  return out;
}

/** Câu 3 — biểu thức chứa chữ, tìm thành phần chưa biết, tổng – hiệu. */
function cau3(r: R, n: number): Ra {
  switch (n % 5) {
    case 0: {
      const a = int(r, 12, 68);
      const k = int(r, 3, 9);
      const T = int(r, a * k + 50, 980);
      const ans = T - a * k;
      return cau(3, 'giá trị biểu thức chứa một chữ', `Với a = ${a}, giá trị của biểu thức ${T} − a × ${k} là:`,
        [mcN(r, ans, [(T - a) * k, T + a * k, ans + 10, ans - 100])],
        `Thay a = ${a}: ${T} − ${a} × ${k} = ${T} − ${a * k} = ${ans} (nhân trước, trừ sau).`);
    }
    case 1: {
      const [a, b] = [int(r, 45, 95), int(r, 25, 90)];
      const c = int(r, 20, a + b - 10);
      const ans = a + b - c;
      return cau(3, 'giá trị biểu thức chứa ba chữ', `Với a = ${a}, b = ${b} và c = ${c}, giá trị của biểu thức a + b − c là:`,
        [mcN(r, ans, [a + b + c, a - b + c, ans + 10, a + c - b].filter((x) => x > 0))],
        `Thay a = ${a}, b = ${b}, c = ${c}: ${a} + ${b} − ${c} = ${a + b} − ${c} = ${ans}.`);
    }
    case 2: {
      const k = int(r, 2, 5);
      const b = int(r, 11, Math.floor(85 / k));
      const a = int(r, b * k + 10, 99);
      const ans = a - b * k;
      return cau(3, 'giá trị biểu thức chứa hai chữ', `Với a = ${a} và b = ${b}, giá trị của biểu thức a − b × ${k} là:`,
        [mcN(r, ans, [(a - b) * k, a + b * k, ans + 1, ans - 10].filter((x) => x > 0))],
        `Thay a = ${a}, b = ${b}: ${a} − ${b} × ${k} = ${a} − ${b * k} = ${ans}.`);
    }
    case 3: {
      const a = int(r, 1200, 4800);
      const b = int(r, 1500, 4900);
      const kieu = int(r, 0, 2);
      if (kieu === 0)
        return cau(3, 'tìm số bị trừ', `Biết … − ${f(a)} = ${f(b)}. Số thích hợp điền vào chỗ chấm là:`,
          [mcN(r, a + b, [Math.abs(b - a), a + b + 1000, a + b - 100])], `Số bị trừ = hiệu + số trừ: ${f(b)} + ${f(a)} = ${f(a + b)}.`);
      if (kieu === 1)
        return cau(3, 'tìm số hạng', `Biết … + ${f(a)} = ${f(a + b)}. Số thích hợp điền vào chỗ chấm là:`,
          [mcN(r, b, [2 * a + b, b + 1000, b - 100, b + 10])], `Số hạng chưa biết = tổng − số hạng đã biết: ${f(a + b)} − ${f(a)} = ${f(b)}.`);
      return cau(3, 'tìm số trừ', `Biết ${f(a + b)} − … = ${f(b)}. Số thích hợp điền vào chỗ chấm là:`,
        [mcN(r, a, [2 * b + a, a + 1000, a - 100, a + 10])], `Số trừ = số bị trừ − hiệu: ${f(a + b)} − ${f(b)} = ${f(a)}.`);
    }
    default: {
      const be = int(r, 25, 160);
      const H = int(r, 12, 90);
      const S = 2 * be + H;
      const lon = r() < 0.5;
      const ans = lon ? be + H : be;
      return cau(3, 'tìm hai số khi biết tổng và hiệu', `Tổng của hai số là ${S}, hiệu của hai số là ${H}. Số ${lon ? 'lớn' : 'bé'} là:`,
        [mcN(r, ans, [lon ? be : be + H, S + H, S - H, lon ? S - be : (S + H) / 2 + H])],
        lon ? `Số lớn = (tổng + hiệu) : 2 = (${S} + ${H}) : 2 = ${S + H} : 2 = ${ans}.` : `Số bé = (tổng − hiệu) : 2 = (${S} − ${H}) : 2 = ${S - H} : 2 = ${ans}.`);
    }
  }
}

/** Câu 4 — đổi đơn vị đo, thế kỉ. */
const SU_KIEN = [
  { nam: 938, viec: 'Ngô Quyền đánh tan quân Nam Hán trên sông Bạch Đằng' },
  { nam: 1077, viec: 'Lý Thường Kiệt chặn đứng quân Tống bên bờ sông Như Nguyệt' },
  { nam: 1288, viec: 'Trần Hưng Đạo đánh thắng quân Nguyên trên sông Bạch Đằng' },
  { nam: 1428, viec: 'Lê Lợi lên ngôi, mở đầu nhà Hậu Lê' },
  { nam: 1789, viec: 'vua Quang Trung đại phá quân Thanh' },
  { nam: 1911, viec: 'Bác Hồ ra đi tìm đường cứu nước' },
  { nam: 1945, viec: 'Cách mạng tháng Tám thành công' },
  { nam: 2000, viec: 'cả thế giới chào đón năm 2000' },
];
function cau4(r: R, n: number): Ra {
  const hoi = (de: string) => `${de} Số thích hợp điền vào chỗ chấm là:`;
  switch (n % 8) {
    case 0: {
      const x = int(r, 2, 6);
      const y = int(r, 11, 55);
      const ans = 60 * x + y;
      return cau(4, 'đổi phút, giây', hoi(`${x} phút ${y} giây = … giây.`), [mcN(r, ans, [100 * x + y, 60 * x, x + y, ans + 60])], `1 phút = 60 giây nên ${x} phút = ${60 * x} giây; ${60 * x} + ${y} = ${ans}.`);
    }
    case 1: {
      const x = int(r, 2, 9);
      const y = int(r, 1, 9);
      const ans = 100 * x + 10 * y;
      return cau(4, 'đổi tạ, yến ra ki-lô-gam', hoi(`${x} tạ ${y} yến = … kg.`), [mcN(r, ans, [100 * x + y, 10 * x + y, 1000 * x + 10 * y])], `1 tạ = 100 kg, 1 yến = 10 kg: ${100 * x} + ${10 * y} = ${ans}.`);
    }
    case 2: {
      const x = int(r, 2, 9);
      const y = int(r, 1, 9);
      const ans = 1000 * x + 100 * y;
      return cau(4, 'đổi tấn, tạ ra ki-lô-gam', hoi(`${x} tấn ${y} tạ = … kg.`), [mcN(r, ans, [1000 * x + 10 * y, 100 * x + 10 * y, 1000 * x + y])], `1 tấn = 1000 kg, 1 tạ = 100 kg: ${f(1000 * x)} + ${100 * y} = ${f(ans)}.`);
    }
    case 3: {
      const x = int(r, 2, 9);
      const y = int(r, 11, 95);
      const ans = 100 * x + y;
      return cau(4, 'đổi dm², cm²', hoi(`${x} dm² ${y} cm² = … cm².`), [mcN(r, ans, [10 * x + y, 1000 * x + y, 100 * x])], `1 dm² = 100 cm² nên ${x} dm² = ${100 * x} cm²; ${100 * x} + ${y} = ${ans}.`);
    }
    case 4: {
      const x = int(r, 2, 9);
      return cau(4, 'đổi m² ra dm²', hoi(`${x} m² = … dm².`), [mcN(r, 100 * x, [10 * x, 1000 * x, x])], `1 m² = 100 dm² nên ${x} m² = ${100 * x} dm².`);
    }
    case 5: {
      const x = int(r, 2, 9);
      return cau(4, 'đổi thế kỉ ra năm', hoi(`${x} thế kỉ = … năm.`), [mcN(r, 100 * x, [10 * x, 1000 * x, x + 100])], `1 thế kỉ = 100 năm nên ${x} thế kỉ = ${100 * x} năm.`);
    }
    case 6: {
      const s = pick(r, SU_KIEN);
      const k = Math.ceil(s.nam / 100);
      const sai = [k - 1, k + 1, Math.floor(s.nam / 100), k + 2].filter((x) => x !== k && x > 0).map((x) => `thế kỉ ${LAMA[x]}`);
      return cau(4, 'xác định thế kỉ', `Năm ${s.nam}, ${s.viec}. Năm đó thuộc:`, [mcT(r, `thế kỉ ${LAMA[k]}`, sai, 4)],
        `Thế kỉ ${LAMA[k]} gồm các năm từ ${(k - 1) * 100 + 1} đến ${k * 100}, nên năm ${s.nam} thuộc thế kỉ ${LAMA[k]}.`);
    }
    default: {
      const x = int(r, 2, 9);
      return cau(4, 'đổi cm² ra mm²', hoi(`${x} cm² = … mm².`), [mcN(r, 100 * x, [10 * x, 1000 * x, x])], `1 cm² = 100 mm² nên ${x} cm² = ${100 * x} mm².`);
    }
  }
}

/** Câu 5 — hình: song song, vuông góc, đếm góc, hình bình hành, hình thoi. */
const CANH_HCN = ['AB', 'BC', 'CD', 'DA'];
function cau5(r: R, n: number): Ra {
  switch (n % 5) {
    case 0: {
      const i = int(r, 0, 3);
      const ten = (s: string) => `cạnh ${s}`;
      const doi = CANH_HCN[(i + 2) % 4];
      return cau(5, 'cạnh song song trong hình chữ nhật', `Trong hình chữ nhật ABCD bên, cạnh song song với cạnh ${CANH_HCN[i]} là:`,
        [coHinh(mcT(r, ten(doi), [ten(CANH_HCN[(i + 1) % 4]), ten(CANH_HCN[(i + 3) % 4]), 'đường chéo AC'], 2), svgHcn(true))],
        `Hai cạnh đối diện của hình chữ nhật song song với nhau: ${CANH_HCN[i]} song song với ${doi}.`);
    }
    case 1: {
      int(r, 0, 3);
      const i = Math.floor(n / 5) % 4; // đề 1, 6, 11, 16: mỗi đề một cặp cạnh kề
      const cap = `${CANH_HCN[i]} và ${CANH_HCN[(i + 1) % 4]}`;
      return cau(5, 'cạnh vuông góc trong hình chữ nhật', 'Trong hình chữ nhật ABCD bên, cặp đoạn thẳng vuông góc với nhau là:',
        [coHinh(mcT(r, cap, ['AB và CD', 'BC và DA', pick(r, ['AC và AB', 'AC và CD', 'AC và BC'])], 2), svgHcn(true))],
        `Hai cạnh kề nhau của hình chữ nhật vuông góc với nhau: ${cap}. Hai cạnh đối diện thì song song; đường chéo AC không vuông góc với cạnh nào.`);
    }
    case 2: {
      r();
      if (n % 10 === 7) {
        // Đề 7, 17 đã có Bài 5 đếm góc → Câu 5 hỏi loại góc trong hình thoi (góc A, C ≈ 110°; góc B, D ≈ 70°)
        const [dinh, ans] = n === 7 ? ['A', 'góc tù'] : ['D', 'góc nhọn'];
        return cau(5, 'góc trong hình thoi', `Góc đỉnh ${dinh} của hình thoi ABCD bên là:`,
          [coHinh(mcT(r, ans, GOC.filter((g) => g !== ans), 2), svgThoi(''))],
          `Dùng ê ke kiểm tra: góc đỉnh ${dinh} ${ans === 'góc tù' ? 'lớn hơn góc vuông nhưng bé hơn góc bẹt nên là góc tù' : 'bé hơn góc vuông nên là góc nhọn'}. (Hình thoi ABCD có góc đỉnh A, C là góc tù; góc đỉnh B, D là góc nhọn.)`);
      }
      const k = n === 2 ? 4 : 5;
      const ans = (k * (k - 1)) / 2;
      return cau(5, 'đếm góc chung đỉnh', 'Hình bên có bao nhiêu góc đỉnh O?',
        [coHinh(mcN(r, ans, [k, k - 1, ans + 1, ans - 1, 2 * k]), svgTia(k))],
        `Có ${k} tia chung gốc O, mỗi cặp tia tạo thành một góc đỉnh O. ${Array.from({ length: k - 1 }, (_, i) => k - 1 - i).join(' + ')} = ${ans} góc.`);
    }
    case 3: {
      r();
      const bt = Math.floor(n / 5) % 4; // đề 3: hình thoi · 8: hình bình hành · 13: hình chữ nhật · 18: cạnh hình bình hành EGHK
      if (bt === 2)
        return cau(5, 'đặc điểm hình chữ nhật', 'Hình chữ nhật có đặc điểm:',
          [coHinh(mcT(r, 'Hai cặp cạnh đối diện song song và bốn góc vuông', ['Bốn cạnh bằng nhau và không có góc vuông', 'Chỉ có một cặp cạnh song song', 'Hai cạnh kề nhau song song với nhau'], 1), svgHcn(false))],
          'Hình chữ nhật có hai cặp cạnh đối diện song song (và bằng nhau), bốn góc đều là góc vuông.');
      if (bt === 3)
        return cau(5, 'cạnh của hình bình hành', 'Cho hình bình hành EGHK như hình bên. Khẳng định nào dưới đây đúng?',
          [coHinh(mcT(r, 'EG song song và bằng HK', ['EG vuông góc với GH', 'EG bằng GH', 'EK song song với HK'], 1), svgHbh(['E', 'G', 'H', 'K']))],
          'Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau: EG song song và bằng HK; EK song song và bằng GH. Hai cạnh kề nhau EG và GH không vuông góc, cũng không bằng nhau.');
      if (bt === 1)
        return cau(5, 'đặc điểm hình bình hành', 'Hình bình hành có đặc điểm:',
          [coHinh(mcT(r, 'Hai cặp cạnh đối diện song song và bằng nhau', ['Bốn góc đều là góc vuông', 'Chỉ có một cặp cạnh song song', 'Bốn cạnh bằng nhau và bốn góc vuông'], 1), svgHbh(['M', 'N', 'P', 'Q']))],
          'Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau.');
      return cau(5, 'đặc điểm hình thoi', 'Hình thoi có đặc điểm:',
        [coHinh(mcT(r, 'Hai cặp cạnh đối diện song song và bốn cạnh bằng nhau', ['Bốn góc đều là góc vuông', 'Chỉ có một cặp cạnh song song', 'Hai cặp cạnh đối diện song song, các cạnh không bằng nhau'], 1), svgThoi(''))],
        'Hình thoi có hai cặp cạnh đối diện song song và bốn cạnh bằng nhau.');
    }
    default: {
      const a = int(r, 6, 28);
      if (r() < 0.6)
        return cau(5, 'chu vi hình thoi', `Hình thoi ABCD có cạnh dài ${a} cm. Chu vi hình thoi đó là:`,
          [coHinh(mcN(r, 4 * a, [2 * a, a + 4, 4 * a + 4, 3 * a], (x) => `${x} cm`), svgThoi(`${a} cm`))],
          `Hình thoi có bốn cạnh bằng nhau. Chu vi: ${a} × 4 = ${4 * a} (cm).`);
      return cau(5, 'cạnh hình thoi', `Hình thoi ABCD có chu vi ${4 * a} cm. Độ dài cạnh AB là:`,
        [coHinh(mcN(r, a, [2 * a, 4 * a, a + 4, a - 2], (x) => `${x} cm`), svgThoi('? cm'))],
        `Hình thoi có bốn cạnh bằng nhau. Cạnh AB: ${4 * a} : 4 = ${a} (cm).`);
    }
  }
}

/** Câu 6 — góc và số đo góc. */
const loaiGoc = (d: number) => (d < 90 ? 'góc nhọn' : d === 90 ? 'góc vuông' : d < 180 ? 'góc tù' : 'góc bẹt');
function cau6(r: R, n: number): Ra {
  switch (n % 3) {
    case 0: {
      r();
      const d = [140, 40, 180, 125, 65, 90, 155][n / 3 - 1]; // đề 3, 6, …, 18: mỗi đề một số đo
      const ans = loaiGoc(d);
      return cau(6, 'nhận biết góc theo số đo', `Góc có số đo ${d}° là:`, [mcT(r, ans, GOC.filter((g) => g !== ans), 4)],
        `Góc nhọn bé hơn 90°, góc vuông bằng 90°, góc tù lớn hơn 90° và bé hơn 180°, góc bẹt bằng 180°. Vậy góc ${d}° là ${ans}.`);
    }
    case 1: {
      r();
      const loai = ['góc nhọn', 'góc tù', 'góc vuông', 'góc tù', 'góc nhọn', 'góc bẹt', 'góc nhọn'][(n - 1) / 3] as 'góc tù' | 'góc nhọn' | 'góc bẹt' | 'góc vuông';
      const nhon = pick(r, [30, 45, 50, 75, 85]);
      const tu = pick(r, [95, 105, 130, 145, 170]);
      const ans = { 'góc tù': tu, 'góc nhọn': nhon, 'góc bẹt': 180, 'góc vuông': 90 }[loai];
      const tat = [nhon, 90, tu, 180];
      return cau(6, 'số đo của góc', loai === 'góc bẹt' || loai === 'góc vuông' ? `${loai[0].toUpperCase()}${loai.slice(1)} có số đo bằng:` : `Số đo nào dưới đây là số đo của một ${loai}?`,
        [{ t: 'mc', opts: tat.map((x) => `${x}°`), ans: `${ans}°`, cols: 4 }],
        `Góc nhọn bé hơn 90°, góc vuông bằng 90°, góc tù lớn hơn 90° và bé hơn 180°, góc bẹt bằng 180°. Vậy ${loai} có số đo ${ans}°.`);
    }
    default: {
      r();
      const h = [10, 9, 7, 11, 8, 4, 1][Math.floor(n / 3)]; // đề 2, 5, …, 20: mỗi đề một giờ
      const d = 30 * Math.min(h, 12 - h);
      const ans = loaiGoc(d);
      return cau(6, 'góc tạo bởi hai kim đồng hồ', `Lúc ${h} giờ, kim giờ và kim phút của đồng hồ tạo thành:`,
        [coHinh(mcT(r, ans, GOC.filter((g) => g !== ans), 2), svgDongHo(h), 170)],
        `Lúc ${h} giờ, kim phút chỉ số 12, kim giờ chỉ số ${h}; hai kim cách nhau ${Math.min(h, 12 - h)} khoảng, mỗi khoảng 30°, nên góc bằng ${d}° — là ${ans}.`);
    }
  }
}

/* ─────────── PHẦN II. TỰ LUẬN ─────────── */

/** Bài 1 — Đặt tính rồi tính: 2 phép cộng, 2 phép trừ (số có năm, sáu chữ số). */
function bai1(r: R): Ra {
  const cong = (lo2: number, hi2: number) => thu(() => {
    const a = int(r, 100000, 599999);
    const b = int(r, lo2, hi2);
    if (a + b >= 1000000 || (a % 10) + (b % 10) < 10) throw new Error('chọn lại');
    return [a, b];
  });
  const tru = (lo2: number, hi2: number) => thu(() => {
    const a = int(r, 300000, 999999);
    const b = int(r, lo2, Math.min(hi2, a - 1000));
    if (a % 10 >= b % 10 || b > a) throw new Error('chọn lại');
    return [a, b];
  });
  const ps = [[...cong(100000, 399999), 1], [...cong(10000, 99999), 1], [...tru(100000, 899999), -1], [...tru(10000, 99999), -1]];
  const kqp = (p: number[]) => (p[2] > 0 ? p[0] + p[1] : p[0] - p[1]);
  return bai(1, 2, 'đặt tính cộng, trừ', 'Đặt tính rồi tính:', [{ t: 'cols', items: ps.map((p) => `${p[0]} ${p[2] > 0 ? '+' : '-'} ${p[1]} = ${kqp(p)}`) }],
    ps.map((p, i) => `${'abcd'[i]}) ${f(p[0])} ${p[2] > 0 ? '+' : '−'} ${f(p[1])} = ${f(kqp(p))}`).join('; ') + '.');
}

/** Bài 2 — Tính bằng cách thuận tiện (giao hoán, kết hợp). */
function bai2(r: R, n: number): Ra {
  const items: string[] = [];
  const giai: string[] = [];
  if (n % 2) {
    // a + b + c với a + c tròn nghìn
    const k = int(r, 3, 8);
    const a = thu(() => { const a = int(r, 1100, k * 1000 - 100); if (a % 100 === 0) throw new Error('tròn'); return a; });
    const c = k * 1000 - a;
    const b = int(r, 1200, 4800);
    items.push(`a) ${f(a)} + ${f(b)} + ${f(c)} = ${dc(a + b + c)}`);
    giai.push(`a) ${f(a)} + ${f(b)} + ${f(c)} = (${f(a)} + ${f(c)}) + ${f(b)} = ${f(k * 1000)} + ${f(b)} = ${f(a + b + c)}`);
    // x − y − z với y + z tròn trăm
    const j = int(r, 3, 7);
    const y = thu(() => { const y = int(r, 110, j * 100 - 20); if (y % 10 === 0) throw new Error('tròn'); return y; });
    const z = j * 100 - y;
    const x = int(r, 2000, 7999);
    items.push(`b) ${f(x)} − ${y} − ${z} = ${dc(x - j * 100)}`);
    giai.push(`b) ${f(x)} − ${y} − ${z} = ${f(x)} − (${y} + ${z}) = ${f(x)} − ${j * 100} = ${f(x - j * 100)}`);
  } else {
    // a + b + c + d: hai cặp tròn trăm
    const p1 = int(r, 10, 40) * 100;
    const p2 = int(r, 10, 40) * 100;
    const le = (p: number) => thu(() => { const x = int(r, 120, p - 120); if (x % 10 === 0) throw new Error('tròn'); return x; });
    const a = le(p1);
    const b = le(p2);
    items.push(`a) ${f(a)} + ${f(b)} + ${f(p1 - a)} + ${f(p2 - b)} = ${dc(p1 + p2)}`);
    giai.push(`a) ${f(a)} + ${f(b)} + ${f(p1 - a)} + ${f(p2 - b)} = (${f(a)} + ${f(p1 - a)}) + (${f(b)} + ${f(p2 - b)}) = ${f(p1)} + ${f(p2)} = ${f(p1 + p2)}`);
    // x + y − z với x − z tròn nghìn
    const k = int(r, 2, 6);
    const z = thu(() => { const z = int(r, 1100, 3900); if (z % 100 === 0) throw new Error('tròn'); return z; });
    const x = k * 1000 + z;
    const y = int(r, 1200, 4800);
    items.push(`b) ${f(x)} + ${f(y)} − ${f(z)} = ${dc(x + y - z)}`);
    giai.push(`b) ${f(x)} + ${f(y)} − ${f(z)} = (${f(x)} − ${f(z)}) + ${f(y)} = ${f(k * 1000)} + ${f(y)} = ${f(x + y - z)}`);
  }
  return bai(2, 1, 'tính thuận tiện', 'Tính bằng cách thuận tiện:', [{ t: 'lines', cols: 1, items }], `${giai.join('; ')}.`);
}

/** Bài 3 — bài toán có lời văn: tổng – hiệu hoặc ba bước tính. */
const loiGiai: RawBlock = { t: 'viet', dong: 3 };
const TONG_HIEU = [
  { de: 'Hai đội công nhân trồng được tất cả {T} cây. Đội Một trồng được {ss} đội Hai {H} cây. Hỏi mỗi đội trồng được bao nhiêu cây?', a: 'Đội Một', b: 'Đội Hai', dv: 'cây', lo: 300, hi: 1400 },
  { de: 'Hai kho chứa tất cả {T} tạ thóc. Kho thứ nhất chứa {ss} kho thứ hai {H} tạ. Hỏi mỗi kho chứa bao nhiêu tạ thóc?', a: 'Kho thứ nhất', b: 'Kho thứ hai', bt: 'kho thứ hai', dv: 'tạ', lo: 200, hi: 900 },
  { de: 'Hai thùng có tất cả {T} l nước mắm. Thùng thứ nhất có {ss} thùng thứ hai {H} l. Hỏi mỗi thùng có bao nhiêu lít nước mắm?', a: 'Thùng thứ nhất', b: 'Thùng thứ hai', bt: 'thùng thứ hai', dv: 'l', lo: 120, hi: 480 },
  { de: 'Thư viện trường có tất cả {T} quyển truyện và sách tham khảo. Số truyện {ss} số sách tham khảo {H} quyển. Hỏi thư viện có bao nhiêu quyển mỗi loại?', a: 'Truyện', b: 'Sách tham khảo', bt: 'sách tham khảo', dv: 'quyển', lo: 600, hi: 1800 },
  { de: 'Hai bác nông dân thu hoạch được tất cả {T} kg cam. Bác Ba thu được {ss} bác Tư {H} kg. Hỏi mỗi bác thu được bao nhiêu ki-lô-gam cam?', a: 'Bác Ba', b: 'Bác Tư', dv: 'kg', lo: 400, hi: 1500 },
];
const TUOI = [
  { a: 'ông', b: 'cháu', h: [52, 64], c: [5, 14] },
  { a: 'mẹ', b: 'con', h: [23, 33], c: [3, 14] },
  { a: 'bố', b: 'con', h: [26, 36], c: [2, 13] },
  { a: 'bà', b: 'cháu', h: [55, 66], c: [4, 12] },
];
const HCN = [
  { vat: 'mảnh vườn', dv: 'm', w: [12, 45], h: [5, 30] },
  { vat: 'sân trường', dv: 'm', w: [25, 60], h: [8, 40] },
  { vat: 'tấm bìa', dv: 'cm', w: [12, 40], h: [4, 20] },
  { vat: 'thửa ruộng', dv: 'm', w: [30, 80], h: [10, 45] },
];
const BA_BUOC = [
  { dau: 'Tuần thứ nhất xưởng may được {X} chiếc áo', b2: 'tuần thứ hai may được', b3: 'tuần thứ ba may được', so: ['tuần thứ nhất', 'tuần thứ hai'], hoi: 'Hỏi cả ba tuần xưởng may được bao nhiêu chiếc áo?', dv: 'chiếc áo', ten: ['Tuần thứ hai', 'Tuần thứ ba', 'Cả ba tuần'] },
  { dau: 'Ngày thứ nhất trang trại thu được {X} quả trứng', b2: 'ngày thứ hai thu được', b3: 'ngày thứ ba thu được', so: ['ngày thứ nhất', 'ngày thứ hai'], hoi: 'Hỏi cả ba ngày trang trại thu được bao nhiêu quả trứng?', dv: 'quả trứng', ten: ['Ngày thứ hai', 'Ngày thứ ba', 'Cả ba ngày'] },
  { dau: 'Tháng Chín thư viện cho mượn {X} lượt sách', b2: 'tháng Mười cho mượn', b3: 'tháng Mười Một cho mượn', so: ['tháng Chín', 'tháng Mười'], hoi: 'Hỏi cả ba tháng thư viện cho mượn bao nhiêu lượt sách?', dv: 'lượt sách', ten: ['Tháng Mười', 'Tháng Mười Một', 'Cả ba tháng'] },
];
const GAP = [
  { vat: 'Xe thứ nhất chở {X} kg hàng', a2: 'xe thứ hai chở', a3: 'xe thứ ba chở', ten: ['Xe thứ hai', 'Xe thứ ba', 'Cả ba xe'], hoi: 'Hỏi cả ba xe chở được bao nhiêu ki-lô-gam hàng?', dv: 'kg', so: ['xe thứ nhất', 'xe thứ hai'], x: [120, 480], k: [2, 4], a: [25, 300] },
  { vat: 'Lớp 4A quyên góp được {X} quyển vở', a2: 'lớp 4B quyên góp được', a3: 'lớp 4C quyên góp được', ten: ['Lớp 4B', 'Lớp 4C', 'Cả ba lớp'], hoi: 'Hỏi cả ba lớp quyên góp được bao nhiêu quyển vở?', dv: 'quyển vở', so: ['lớp 4A', 'lớp 4B'], x: [35, 95], k: [2, 3], a: [8, 60] },
];
function bai3(r: R, n: number): Ra {
  const B3 = (ten: string, de: string, dapSo: string, giai: string) => bai(3, 2, ten, de, [loiGiai, { t: 'text', text: `Đáp số: ${dapSo}` }], `Bài giải. ${giai}`);
  switch (n % 5) {
    case 0: {
      const c = TONG_HIEU[Math.floor(n / 5) % TONG_HIEU.length];
      const { T, H } = thu(() => {
        const T = int(r, c.lo, c.hi);
        const H = int(r, 20, Math.floor(T / 3));
        if ((T + H) % 2) throw new Error('lẻ');
        return { T, H };
      });
      const lon = r() < 0.55;
      const L = (T + H) / 2;
      const S = (T - H) / 2;
      const [xa, xb] = lon ? [L, S] : [S, L];
      const de = c.de.replace('{T}', f(T)).replace('{H}', String(H)).replace('{ss}', lon ? 'nhiều hơn' : 'ít hơn');
      const dv = c.dv;
      const bt = 'bt' in c && c.bt ? c.bt : c.b; // giữa câu: viết thường (tên riêng Bác Tư, Đội Hai giữ hoa)
      return B3('tìm hai số khi biết tổng và hiệu', de, `${c.a}: ${ov(xa)} ${dv}; ${bt}: ${ov(xb)} ${dv}.`,
        `${lon ? c.a : c.b} (số lớn) là: (${f(T)} + ${H}) : 2 = ${f(L)} (${dv}). ${lon ? c.b : c.a} (số bé) là: ${f(L)} − ${H} = ${f(S)} (${dv}). Đáp số: ${c.a} ${f(xa)} ${dv}; ${bt} ${f(xb)} ${dv}.`);
    }
    case 1: {
      const c = TUOI[Math.floor(n / 5) % TUOI.length];
      const H = int(r, c.h[0], c.h[1]);
      const con = int(r, c.c[0], c.c[1]);
      const T = 2 * con + H;
      return B3('tìm hai số khi biết tổng và hiệu (tuổi)', `Tổng số tuổi của ${c.a} và ${c.b} là ${T} tuổi. ${c.a[0].toUpperCase()}${c.a.slice(1)} hơn ${c.b} ${H} tuổi. Tính tuổi của mỗi người.`,
        `${c.a[0].toUpperCase()}${c.a.slice(1)}: ${ov(con + H)} tuổi; ${c.b}: ${ov(con)} tuổi.`,
        `Tuổi ${c.a} là: (${T} + ${H}) : 2 = ${con + H} (tuổi). Tuổi ${c.b} là: ${con + H} − ${H} = ${con} (tuổi). Đáp số: ${c.a} ${con + H} tuổi; ${c.b} ${con} tuổi.`);
    }
    case 2: {
      const c = HCN[Math.floor(n / 5) % HCN.length];
      const w = int(r, c.w[0], c.w[1]);
      const H = int(r, c.h[0], c.h[1]);
      const L = w + H;
      const nua = L + w;
      const chuVi = n > 10;
      const de = chuVi
        ? `Một ${c.vat} hình chữ nhật có chu vi là ${f(2 * nua)} ${c.dv}, chiều dài hơn chiều rộng ${H} ${c.dv}. Tính chiều dài và chiều rộng của ${c.vat} đó.`
        : `Một ${c.vat} hình chữ nhật có nửa chu vi là ${nua} ${c.dv}, chiều dài hơn chiều rộng ${H} ${c.dv}. Tính chiều dài và chiều rộng của ${c.vat} đó.`;
      return B3(chuVi ? 'hình chữ nhật biết chu vi và hiệu hai cạnh' : 'hình chữ nhật biết nửa chu vi và hiệu hai cạnh', de,
        `Chiều dài: ${ov(L)} ${c.dv}; chiều rộng: ${ov(w)} ${c.dv}.`,
        `${chuVi ? `Nửa chu vi (tổng chiều dài và chiều rộng) là: ${f(2 * nua)} : 2 = ${nua} (${c.dv}). ` : ''}Chiều dài là: (${nua} + ${H}) : 2 = ${L} (${c.dv}). Chiều rộng là: ${L} − ${H} = ${w} (${c.dv}). Đáp số: chiều dài ${L} ${c.dv}; chiều rộng ${w} ${c.dv}.`);
    }
    case 3: {
      const c = BA_BUOC[Math.floor(n / 5) % BA_BUOC.length];
      const { X, a, b, it2, it3 } = thu(() => {
        const X = int(r, 180, 650);
        const it2 = r() < 0.5;
        const it3 = !it2 || r() < 0.3;
        const a = int(r, 15, it2 ? Math.floor(X / 2) : 250);
        const y = it2 ? X - a : X + a;
        const b = int(r, 12, it3 ? Math.floor(y / 2) : 200);
        return { X, a, b, it2, it3 };
      });
      const y = it2 ? X - a : X + a;
      const z = it3 ? y - b : y + b;
      const ss = (it: boolean) => (it ? 'ít hơn' : 'nhiều hơn');
      const dem = c.dv.split(' ')[0];
      const de = `${c.dau.replace('{X}', String(X))}, ${c.b2} ${ss(it2)} ${c.so[0]} ${a} ${dem}, ${c.b3} ${ss(it3)} ${c.so[1]} ${b} ${dem}. ${c.hoi}`;
      const tong = X + y + z;
      return B3('bài toán ba bước tính', de, `${ov(tong)} ${c.dv}.`,
        `${c.ten[0]}: ${X} ${it2 ? '−' : '+'} ${a} = ${y} (${c.dv}). ${c.ten[1]}: ${y} ${it3 ? '−' : '+'} ${b} = ${z} (${c.dv}). ${c.ten[2]}: ${X} + ${y} + ${z} = ${f(tong)} (${c.dv}). Đáp số: ${f(tong)} ${c.dv}.`);
    }
    default: {
      const c = GAP[Math.floor(n / 5) % GAP.length];
      const X = int(r, c.x[0], c.x[1]);
      const k = int(r, c.k[0], c.k[1]);
      const a = int(r, c.a[0], c.a[1]);
      const y = X * k;
      const z = y - a;
      const de = `${c.vat.replace('{X}', String(X))}, ${c.a2} gấp ${k} lần ${c.so[0]}, ${c.a3} ít hơn ${c.so[1]} ${a} ${c.dv === 'kg' ? 'kg' : 'quyển'}. ${c.hoi}`;
      const tong = X + y + z;
      return B3('bài toán ba bước tính (gấp lần, ít hơn)', de, `${ov(tong)} ${c.dv}.`,
        `${c.ten[0]}: ${X} × ${k} = ${f(y)} (${c.dv}). ${c.ten[1]}: ${f(y)} − ${a} = ${f(z)} (${c.dv}). ${c.ten[2]}: ${X} + ${f(y)} + ${f(z)} = ${f(tong)} (${c.dv}). Đáp số: ${f(tong)} ${c.dv}.`);
    }
  }
}

/** Bài 4 — Số? (đổi đơn vị) · hình bình hành · hình chữ nhật có đường chéo. */
type Doi = (r: R) => { de: string; ans: number; giai: string };
const DOI: Doi[] = [
  (r) => { const x = int(r, 2, 9); const y = int(r, 1, 9); return { de: `${x} tấn ${y} tạ = … kg`, ans: 1000 * x + 100 * y, giai: `${x} tấn ${y} tạ = ${f(1000 * x + 100 * y)} kg` }; },
  (r) => { const x = int(r, 2, 9); const y = int(r, 1, 9); return { de: `${x} tạ ${y} kg = … kg`, ans: 100 * x + y, giai: `${x} tạ ${y} kg = ${100 * x + y} kg` }; },
  (r) => { const x = int(r, 2, 9); const y = int(r, 1, 9); return { de: `${x} yến ${y} kg = … kg`, ans: 10 * x + y, giai: `${x} yến ${y} kg = ${10 * x + y} kg` }; },
  (r) => { const x = int(r, 2, 8); return { de: `${x} phút = … giây`, ans: 60 * x, giai: `${x} phút = ${60 * x} giây` }; },
  (r) => { const x = int(r, 2, 9); return { de: `${60 * x} giây = … phút`, ans: x, giai: `${60 * x} giây = ${x} phút` }; },
  (r) => { const x = int(r, 2, 9); return { de: `${x} m² = … dm²`, ans: 100 * x, giai: `${x} m² = ${100 * x} dm²` }; },
  (r) => { const x = int(r, 2, 9); const y = int(r, 5, 95); return { de: `${x} dm² ${y} cm² = … cm²`, ans: 100 * x + y, giai: `${x} dm² ${y} cm² = ${100 * x + y} cm²` }; },
  (r) => { const x = int(r, 2, 9); return { de: `${x}00 cm² = … dm²`, ans: x, giai: `${x}00 cm² = ${x} dm²` }; },
  (r) => { const x = int(r, 2, 9); return { de: `${x} cm² = … mm²`, ans: 100 * x, giai: `${x} cm² = ${100 * x} mm²` }; },
  (r) => { const x = int(r, 2, 9); return { de: `${x}00 năm = … thế kỉ`, ans: x, giai: `${x}00 năm = ${x} thế kỉ` }; },
  (r) => { const x = int(r, 2, 9); return { de: `${x} thế kỉ = … năm`, ans: 100 * x, giai: `${x} thế kỉ = ${100 * x} năm` }; },
  (r) => { const x = int(r, 2, 9); return { de: `${x} tấn = … tạ`, ans: 10 * x, giai: `${x} tấn = ${10 * x} tạ` }; },
];
const TEN_HBH = [['M', 'N', 'P', 'Q'], ['E', 'G', 'H', 'K'], ['A', 'B', 'C', 'D']];
function bai4(r: R, n: number): Ra {
  switch (n % 3) {
    case 0: {
      // 4 phép đổi thuộc 4 nhóm khác nhau (khối lượng, thời gian, diện tích, thế kỉ)
      const nhom = [[0, 1, 2, 11], [3, 4], [5, 6, 7, 8], [9, 10]];
      const xs = nhom.map((g) => DOI[pick(r, g)](r));
      return bai(4, 1, 'đổi đơn vị đo', 'Số?', [{ t: 'lines', cols: 2, items: xs.map((x, i) => `${'abcd'[i]}) ${x.de.replace('…', dc(x.ans))}`) }],
        `${xs.map((x, i) => `${'abcd'[i]}) ${x.giai}`).join('; ')}. (1 tấn = 10 tạ = 1000 kg; 1 tạ = 100 kg; 1 yến = 10 kg; 1 phút = 60 giây; 1 m² = 100 dm²; 1 dm² = 100 cm²; 1 cm² = 100 mm²; 1 thế kỉ = 100 năm.)`);
    }
    case 1: {
      const t = TEN_HBH[Math.floor(n / 3) % TEN_HBH.length];
      const [M, N, P, Q] = t;
      const a = int(r, 5, 12);
      const b = thu(() => { const b = int(r, 3, 9); if (b >= a) throw new Error('to'); return b; });
      const ten = t.join('');
      return bai(4, 1, 'hình bình hành', `Cho hình bình hành ${ten} như hình dưới đây.`, [
        { t: 'svg', svg: svgHbh(t), w: 250 },
        { t: 'lines', items: [
          `a) Cạnh ${M}${N} song song với cạnh ${`[[t:${Q}${P}/${N}${P},${Q}${P},${Q}${M}]]`}; cạnh ${M}${Q} song song với cạnh ${`[[t:${N}${P}/${M}${N},${N}${P},${Q}${P}]]`}.`,
          `b) Biết ${M}${N} = ${a} cm, ${N}${P} = ${b} cm. Khi đó ${P}${Q} = [[n:${a}]] cm; ${Q}${M} = [[n:${b}]] cm.`,
          `c) Chu vi hình bình hành ${ten} là [[n:${2 * (a + b)}]] cm.`,
        ] },
      ], `a) ${M}${N} song song với ${Q}${P}; ${M}${Q} song song với ${N}${P}. b) Hình bình hành có các cạnh đối diện bằng nhau: ${P}${Q} = ${M}${N} = ${a} cm; ${Q}${M} = ${N}${P} = ${b} cm. c) Chu vi: ${a} + ${b} + ${a} + ${b} = ${2 * (a + b)} (cm).`);
    }
    default: {
      // Hình chữ nhật ABCD, đường chéo AC
      const vuong = pick(r, [['A', 'AB', 'AD'], ['B', 'BA', 'BC'], ['C', 'CB', 'CD'], ['D', 'DA', 'DC']]);
      const nhon = pick(r, [['A', 'AB', 'AC'], ['A', 'AD', 'AC'], ['C', 'CB', 'CA'], ['C', 'CD', 'CA']]);
      const [s, ke, doi] = pick(r, [['AB', 'AD', 'DC'], ['DC', 'BC', 'AB'], ['BC', 'DC', 'AD'], ['AD', 'AB', 'BC']]);
      return bai(4, 1, 'góc và cạnh trong hình chữ nhật', 'Cho hình chữ nhật ABCD có đường chéo AC như hình dưới đây.', [
        { t: 'svg', svg: svgHcn(true), w: 250 },
        { t: 'lines', items: [
          `a) Góc đỉnh ${vuong[0]}, cạnh ${vuong[1]}, ${vuong[2]} là ${chonGoc('góc vuông')}.`,
          `b) Góc đỉnh ${nhon[0]}, cạnh ${nhon[1]}, ${nhon[2]} là ${chonGoc('góc nhọn')}.`,
          `c) Cạnh ${s} vuông góc với cạnh [[t:${ke}/${ke},${doi},AC]].`,
          `d) Cạnh ${s} song song với cạnh [[t:${doi}/${ke},${doi},AC]].`,
        ] },
      ], `a) Bốn góc của hình chữ nhật đều là góc vuông: góc đỉnh ${vuong[0]} là góc vuông. b) Đường chéo AC chia góc vuông thành hai góc bé hơn góc vuông: góc đỉnh ${nhon[0]}, cạnh ${nhon[1]}, ${nhon[2]} là góc nhọn. c) Hai cạnh kề nhau vuông góc: ${s} vuông góc với ${ke}. d) Hai cạnh đối diện song song: ${s} song song với ${doi}.`);
    }
  }
}

/** Bài 5 — vận dụng: ô li trình bày + ô đáp số; lời giải có phân tích. */
const oLi: RawBlock = { t: 'viet', dong: 2 };
const TO_HOP = (k: number) => (k * (k - 1)) / 2;
function hoanVi(xs: number[]): number[][] {
  if (xs.length <= 1) return [xs];
  return xs.flatMap((x, i) => hoanVi([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p]));
}
function bai5(r: R, n: number): Ra {
  const vd = (ten: string, de: string, dapSo: string, giai: string) => bai(5, 1, ten, de, [oLi, { t: 'text', text: `Đáp số: ${dapSo}` }], `Phân tích: ${giai}`);
  const lan = Math.floor((n - 1) / 10); // lần thứ mấy gặp dạng này: đề 1–10 → 0, đề 11–20 → 1
  switch (n % 10) {
    case 0: {
      const [k1, k2, tong] = lan ? [5, 4, false] : [6, 5, true];
      const lon = Number('9876543210'.slice(0, k1));
      const be = Number(('1023456789').slice(0, k2));
      const ans = tong ? lon + be : lon - be;
      return vd('số lớn nhất, bé nhất có các chữ số khác nhau', `Tìm ${tong ? 'tổng' : 'hiệu'} của số lớn nhất có ${k1 === 6 ? 'sáu' : 'năm'} chữ số khác nhau và số bé nhất có ${k2 === 5 ? 'năm' : 'bốn'} chữ số khác nhau.`, ov(ans),
        `số lớn nhất có ${k1 === 6 ? 'sáu' : 'năm'} chữ số khác nhau: lấy các chữ số lớn nhất xếp giảm dần → ${f(lon)}; số bé nhất có ${k2 === 5 ? 'năm' : 'bốn'} chữ số khác nhau: chữ số 1 đứng đầu (0 không đứng ở hàng cao nhất), tiếp theo 0, 2, 3… → ${f(be)}. ${tong ? 'Tổng' : 'Hiệu'}: ${f(lon)} ${tong ? '+' : '−'} ${f(be)} = ${f(ans)}.`);
    }
    case 1: {
      const N = lan ? int(r, 205, 298) : int(r, 104, 199);
      const ans = 9 + 180 + 3 * (N - 99);
      return vd('đếm chữ số khi viết dãy số', `Bạn Minh viết liên tiếp các số tự nhiên từ 1 đến ${N}. Hỏi Minh đã viết tất cả bao nhiêu chữ số?`, `${ov(ans)} chữ số`,
        `chia thành ba nhóm. Từ 1 đến 9 có 9 số, mỗi số 1 chữ số: 9 chữ số. Từ 10 đến 99 có 90 số, mỗi số 2 chữ số: 90 × 2 = 180 chữ số. Từ 100 đến ${N} có ${N} − 100 + 1 = ${N - 99} số, mỗi số 3 chữ số: ${N - 99} × 3 = ${3 * (N - 99)} chữ số. Tất cả: 9 + 180 + ${3 * (N - 99)} = ${ans} chữ số.`);
    }
    case 2: {
      const c = lan ? { a: 'bố', b: 'con', h: [26, 34] } : { a: 'bà', b: 'cháu', h: [54, 62] };
      const H = int(r, c.h[0], c.h[1]);
      const con = int(r, 4, 12);
      const T = 2 * con + H;
      const k = int(r, 3, 8);
      const Ab = c.a[0].toUpperCase() + c.a.slice(1);
      return vd('tổng – hiệu về tuổi sau một số năm', `Hiện nay tổng số tuổi của ${c.a} và ${c.b} là ${T} tuổi, ${c.a} hơn ${c.b} ${H} tuổi. Hỏi ${k} năm nữa mỗi người bao nhiêu tuổi?`,
        `${Ab}: ${ov(con + H + k)} tuổi; ${c.b}: ${ov(con + k)} tuổi.`,
        `trước hết tìm tuổi hiện nay bằng cách tìm hai số khi biết tổng và hiệu, rồi mỗi người thêm ${k} tuổi. Tuổi ${c.a} hiện nay: (${T} + ${H}) : 2 = ${con + H} (tuổi); tuổi ${c.b}: ${con + H} − ${H} = ${con} (tuổi). ${k} năm nữa: ${c.a} ${con + H} + ${k} = ${con + H + k} tuổi; ${c.b} ${con} + ${k} = ${con + k} tuổi.`);
    }
    case 3: {
      // Số cặp ≤ 9 để chỉ cần nhân với số có một chữ số (HK1 lớp 4)
      if (lan) {
        const k = 2 * int(r, 5, 9); // 2 + 4 + … + 2k: k số hạng, k : 2 cặp
        const ans = (k / 2) * (2 * k + 2);
        return vd('tính nhanh tổng dãy số cách đều', `Tính nhanh tổng: 2 + 4 + 6 + … + ${2 * k}.`, ov(ans),
          `các số chẵn từ 2 đến ${2 * k} là 2 × 1, 2 × 2, …, 2 × ${k} nên dãy có ${k} số hạng. Ghép số đầu với số cuối: (2 + ${2 * k}) + (4 + ${2 * k - 2}) + …, mỗi cặp đều bằng ${2 * k + 2}. ${k} số hạng ghép được ${k / 2} cặp. Tổng: ${2 * k + 2} × ${k / 2} = ${ans}.`);
      }
      const N = pick(r, [12, 14, 16, 18]);
      const ans = (N * (N + 1)) / 2;
      return vd('tính nhanh tổng dãy số liên tiếp', `Tính nhanh tổng: 1 + 2 + 3 + … + ${N}.`, ov(ans),
        `ghép số đầu với số cuối: (1 + ${N}) + (2 + ${N - 1}) + …, mỗi cặp đều bằng ${N + 1}. Có ${N} số nên ghép được ${N / 2} cặp. Tổng: ${N + 1} × ${N / 2} = ${f(ans)}.`);
    }
    case 4: {
      const chan = lan === 0;
      const A = int(r, 6, 20) * 10;
      const B = A + int(r, 12, 30) * 10;
      const dau = chan ? A : A + 1;
      const cuoi = chan ? B : B - 1;
      const ans = (cuoi - dau) / 2 + 1;
      return vd(chan ? 'đếm số chẵn trong một khoảng' : 'đếm số lẻ trong một khoảng', `Có bao nhiêu số ${chan ? 'chẵn' : 'lẻ'} từ ${A} đến ${B}?`, `${ov(ans)} số`,
        `số ${chan ? 'chẵn' : 'lẻ'} đầu tiên là ${dau}, cuối cùng là ${cuoi}; hai số ${chan ? 'chẵn' : 'lẻ'} liền nhau cách nhau 2 đơn vị. Số các số: (${cuoi} − ${dau}) : 2 + 1 = ${ans} (số).`);
    }
    case 5: {
      const [S, tenS] = lan ? [1000, 'số bé nhất có bốn chữ số'] : [999, 'số lớn nhất có ba chữ số'];
      const H = thu(() => { const h = int(r, 31, 299); if ((S + h) % 2) throw new Error('lẻ'); return h; });
      const L = (S + H) / 2;
      return vd('tổng – hiệu ẩn tổng', `Tổng của hai số là ${tenS}. Hiệu của hai số là ${H}. Tìm hai số đó.`, `Số lớn: ${ov(L)}; số bé: ${ov(L - H)}.`,
        `${tenS} là ${f(S)} — đó là tổng. Số lớn: (${f(S)} + ${H}) : 2 = ${L}; số bé: ${L} − ${H} = ${L - H}.`);
    }
    case 6: {
      const [T, tenT] = lan ? [10000, 'số bé nhất có năm chữ số'] : [9999, 'số lớn nhất có bốn chữ số'];
      const a = int(r, 120, 680);
      const b = int(r, 35, 95);
      const x = T - a + b;
      return vd('tìm số theo cách đi ngược', `Tìm một số, biết rằng nếu lấy số đó cộng với ${a} rồi trừ đi ${b} thì được ${tenT}.`, ov(x),
        `${tenT} là ${f(T)}. Đi ngược lại: trước khi trừ ${b} là ${f(T)} + ${b} = ${f(T + b)}; trước khi cộng ${a} là ${f(T + b)} − ${a} = ${f(x)}.`);
    }
    case 7: {
      const k = lan ? 7 : 5;
      const ans = TO_HOP(k);
      return vd('đếm góc tạo bởi nhiều tia chung gốc', `Vẽ ${k} tia chung gốc O, không có hai tia nào trùng nhau và không có hai tia nào tạo thành góc bẹt. Hỏi có bao nhiêu góc đỉnh O?`, `${ov(ans)} góc`,
        `cứ hai tia tạo thành một góc. Mỗi tia tạo với ${k - 1} tia còn lại ${k - 1} góc; ${k} tia tạo ${k} × ${k - 1} = ${k * (k - 1)} góc, nhưng mỗi góc được đếm hai lần. Số góc: ${k * (k - 1)} : 2 = ${ans} góc.`);
    }
    case 8: {
      const [a, b, vat] = lan ? ['Nam', 'Việt', 'viên bi'] : ['Thu', 'Hằng', 'nhãn vở'];
      const c = int(r, 3, 9);
      const d = 2 * c + 2 * int(r, 2, 8);
      const ans = d - 2 * c;
      return vd('cho – nhận làm thay đổi hiệu', `${a} có nhiều hơn ${b} ${d} ${vat}. Nếu ${a} cho ${b} ${c} ${vat} thì ${a} còn hơn ${b} bao nhiêu ${vat}?`, `${ov(ans)} ${vat}`,
        `${a} cho ${b} ${c} ${vat} thì ${a} bớt đi ${c}, còn ${b} thêm ${c}, nên ${a} hơn ${b} ít đi ${c} + ${c} = ${2 * c} ${vat}. ${a} còn hơn ${b}: ${d} − ${2 * c} = ${ans} ${vat}.`);
    }
    default: {
      const chan = lan === 0;
      const lon = lan === 0;
      const ds = thu(() => {
        const ds = tron(r, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
        if (!ds.some((x) => x % 2 === (chan ? 0 : 1)) || ds.filter((x) => x % 2 === (chan ? 0 : 1)).length > 2) throw new Error('chọn lại');
        return ds;
      });
      const cac = hoanVi(ds).filter((p) => p[0] !== 0 && p[3] % 2 === (chan ? 0 : 1)).map((p) => Number(p.join('')));
      if (!cac.length) throw new Error('Không có số');
      const ans = lon ? Math.max(...cac) : Math.min(...cac);
      // Với mỗi chữ số tận cùng hợp lệ, số tốt nhất: ba chữ số còn lại xếp giảm dần (lớn nhất) / tăng dần, 0 không đứng đầu (bé nhất)
      const tc = ds.filter((x) => x % 2 === (chan ? 0 : 1)).sort((a, b) => a - b);
      const tot = tc.map((e) => {
        const con = ds.filter((x) => x !== e).sort((a, b) => (lon ? b - a : a - b));
        if (!lon && con[0] === 0) [con[0], con[1]] = [con[1], con[0]];
        return { e, so: Number([...con, e].join('')) };
      });
      if ((lon ? Math.max : Math.min)(...tot.map((x) => x.so)) !== ans) throw new Error('Lời giải lệch đáp án');
      const tenCs = chan ? 'chẵn' : 'lẻ';
      const sap = lon ? 'xếp giảm dần' : 'xếp tăng dần (chữ số 0 không đứng đầu)';
      const ptich = tot.length === 1
        ? `trong bốn chữ số chỉ có ${tot[0].e} là chữ số ${tenCs} nên chữ số tận cùng phải là ${tot[0].e}; ba chữ số còn lại ${sap} ở các hàng nghìn, trăm, chục.`
        : `chữ số tận cùng có thể là ${tc.join(' hoặc ')}. Với mỗi trường hợp, ba chữ số còn lại ${sap}: ${tot.map((x) => `tận cùng ${x.e} → ${f(x.so)}`).join('; ')}. So sánh ${tot.map((x) => f(x.so)).join(' và ')}: số ${lon ? 'lớn' : 'bé'} hơn là ${f(ans)}.`;
      return vd(`số ${chan ? 'chẵn' : 'lẻ'} ${lon ? 'lớn' : 'bé'} nhất từ bốn chữ số`, `Từ bốn chữ số ${ds.join(', ')}, hãy viết số ${chan ? 'chẵn' : 'lẻ'} ${lon ? 'lớn' : 'bé'} nhất có bốn chữ số khác nhau.`, ov(ans),
        `số ${tenCs} phải có chữ số tận cùng là chữ số ${tenCs}; ${ptich} Số cần tìm là ${f(ans)}.`);
    }
  }
}

/* ─────────── 20 đề ─────────── */

function deHk1(n: number): RawPhieu {
  const r = hat(n);
  const ds = [cau1(r, n), cau2(r, n), cau3(r, n), cau4(r, n), cau5(r, n), cau6(r, n), bai1(r), bai2(r, n), bai3(r, n), bai4(r, n), bai5(r, n)];
  return {
    slug: `toan-lop-4-hoc-ki-1-de-${n}`,
    title: `Kiểm tra cuối học kì 1 – Toán lớp 4 – Đề ${n}`,
    description: `Đề cuối kì 1 Toán 4 (40 phút, 10 điểm): trắc nghiệm 6 câu — ${ds.slice(0, 6).map((x) => x.ten).join(', ')}; tự luận 5 bài — đặt tính cộng trừ, tính thuận tiện, ${ds[8].ten}, ${ds[9].ten}, ${ds[10].ten}. Có đáp án và lời giải.`,
    mon: 'toan',
    kieu: 'giua-ki',
    head: ['ĐỀ KIỂM TRA CUỐI HỌC KÌ I – MÔN TOÁN LỚP 4', `ĐỀ SỐ ${n} – Thời gian làm bài: 40 phút`, ' 4'],
    phan: { 0: 'PHẦN I. TRẮC NGHIỆM (3 điểm) – Khoanh vào chữ đặt trước câu trả lời đúng.', 6: 'PHẦN II. TỰ LUẬN (7 điểm)' },
    thoiGian: 40,
    bai: ds.map((x) => x.b),
  };
}

export const SO_DE_HK1_L4 = 20;
export const DE_TOAN_HK1_L4: RawPhieu[] = Array.from({ length: SO_DE_HK1_L4 }, (_, i) => deHk1(i + 1));
