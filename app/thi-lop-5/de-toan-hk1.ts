// Toán lớp 5 — 20 đề Kiểm tra cuối học kì 1, tự soạn theo sách Toán 5 tập 1 — Kết nối tri thức với cuộc sống:
//   Số và phép tính: ôn phân số, hỗn số, tìm phân số của một số, tìm hai số khi biết tổng (hiệu) và tỉ số; số thập phân — đọc, viết,
//     so sánh, làm tròn; cộng, trừ, nhân, chia số thập phân; nhân, chia nhẩm với 10, 100, 1000 và 0,1; 0,01…
//   Đo lường: viết số đo độ dài, khối lượng, diện tích dưới dạng số thập phân; ki-lô-mét vuông, héc-ta.
//   Hình học: tam giác, hình thang và diện tích; đường tròn, chu vi và diện tích hình tròn (π = 3,14).
//
// Khung đề (kiểu đề cuối kì I hay gặp ở tiểu học), làm bài 40 phút:
//   PHẦN I. TRẮC NGHIỆM (3 điểm) — 6 câu × 0,5 điểm, khoanh chữ A, B, C, D:
//     Câu 1 cấu tạo số thập phân · Câu 2 so sánh, làm tròn · Câu 3 phân số, hỗn số ↔ số thập phân ·
//     Câu 4 đổi đơn vị đo · Câu 5 nhân, chia nhẩm · Câu 6 diện tích tam giác, hình thang, hình tròn
//   PHẦN II. TỰ LUẬN (7 điểm):
//     Bài 1 Đặt tính rồi tính (2 đ) · Bài 2 Tính thuận tiện / Tìm x (1,5 đ) · Bài 3 Bài toán có lời văn (1,5 đ) ·
//     Bài 4 Số? / hình học (1 đ) · Bài 5 Vận dụng (1 đ)
// Mỗi câu / bài có lời giải ngắn (`giai`, chỉ hiện ở bản đáp án); bài vận dụng có phần phân tích.
// Đề thứ n lấy dạng theo n nên 20 đề phủ đủ các dạng; số liệu sinh theo hạt giống riêng từng đề (cố định).
// Mọi phép tính làm bằng số nguyên theo đơn vị nhỏ nhất (số nguyên x hiểu là x / 10^k) — không lỗi dấu phẩy động.
// Hình vẽ: SVG tự dựng (nét #222, chữ serif), không emoji; kích thước vẽ theo đúng tỉ lệ số liệu.
// Không có hai câu trùng nhau giữa các đề (xem `DA_DUNG`).

import type { RawBai, RawBlock, RawPhieu } from '../thi-lop-1/kieu';
import { int, pick, rngOf, tron, type R } from '../thi-lop-1/de-toan-them';
import { thu } from '../thi-lop-1/de-toan';

const hat = (n: number) => rngOf(n * 15485863 + 50021);

/* ─────────── Số thập phân bằng số nguyên ─────────── */

const P = (k: number) => 10 ** k;
/** Số nguyên x hiểu là x / 10^k → "12,05" (bỏ số 0 thừa cuối); phần nguyên từ 5 chữ số tách nhóm nghìn bằng dấu cách. */
function so(x: number, k = 0, nhom = true): string {
  if (!Number.isSafeInteger(x) || x < 0) throw new Error(`Số lạ: ${x}`);
  const s = String(x).padStart(k + 1, '0');
  let nguyen = s.slice(0, s.length - k);
  const tp = s.slice(s.length - k).replace(/0+$/, '');
  if (nhom && nguyen.length >= 5) nguyen = nguyen.replace(/\B(?=(\d{3})+$)/g, ' ');
  return tp ? `${nguyen},${tp}` : nguyen;
}
/** Dời dấu phẩy: s > 0 sang phải s chữ số, s < 0 sang trái. */
const dich = (x: number, k: number, s: number) => (s >= 0 ? so(x * P(s), k) : so(x, k - s));
/** Ô đáp số (có khung); nhận cả cách viết tách nhóm nghìn "60 000" / "60.000". */
function o(x: number, k = 0): string {
  const tho = so(x, k, false);
  const [ng, tp] = tho.split(',');
  const alts = [tho];
  if (ng.length >= 4) {
    const cach = ng.replace(/\B(?=(\d{3})+$)/g, ' ');
    alts.push(tp ? `${cach},${tp}` : cach);
    if (!tp) alts.push(ng.replace(/\B(?=(\d{3})+$)/g, '.'));
  }
  return `[[N:${[...new Set(alts)].join('|')}]]`;
}
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
/** Số nguyên ngẫu nhiên trong [a, b] mà chữ số cuối khác 0. */
const le0 = (r: R, a: number, b: number) => thu(() => {
  const x = int(r, a, b);
  if (x % 10 === 0) throw new Error('tận cùng 0');
  return x;
});
const ps = (p: number, q: number) => `{${p}/${q}}`;
/** Chữ ký các câu đã dùng ở những đề sinh trước — để không có hai câu (hay hai hình cùng số liệu) trùng nhau giữa các đề. */
const DA_DUNG = new Set<string>();
/** Sinh lại tới khi khoá `khoa` chưa dùng ở đề nào, rồi đánh dấu đã dùng. */
function rieng<T>(sinh: () => T, khoa: (t: T) => string): T {
  const t = thu(() => {
    const t = sinh();
    if (DA_DUNG.has(khoa(t))) throw new Error('trùng đề khác');
    return t;
  });
  DA_DUNG.add(khoa(t));
  return t;
}

/* ─────────── Khối soạn ─────────── */

type Mc = Extract<RawBlock, { t: 'mc' }>;
/** Trắc nghiệm 4 lựa chọn: đáp án + 3 lựa chọn nhiễu đầu tiên không trùng, xáo theo hạt giống. */
function mc4(r: R, ans: string, nhieu: string[], donVi = ''): Mc {
  const sai = [...new Set(nhieu)].filter((x) => x !== ans).slice(0, 3);
  if (sai.length < 3) throw new Error(`Thiếu lựa chọn nhiễu cho ${ans}`);
  const gan = (x: string) => (donVi ? `${x} ${donVi}` : x);
  const opts = tron(r, [ans, ...sai]).map(gan);
  const len = (x: string) => x.replace(/\{([^{}/]+)\/([^{}]+)\}/g, 'ab').length;
  return { t: 'mc', opts, ans: gan(ans), cols: opts.some((x) => len(x) > 24) ? 1 : opts.some((x) => len(x) > 12) ? 2 : 4 };
}
const cau = (so_: number, ten: string, blocks: RawBlock[], giai: string): RawBai => ({ title: `Câu ${so_}. ${ten}`, diem: 0.5, blocks, giai });
const bai = (so_: number, diem: number, ten: string, blocks: RawBlock[], giai: string): RawBai => ({ title: `Bài ${so_}. ${ten}`, diem, blocks, giai });
const viet = (dong: number): RawBlock => ({ t: 'viet', dong });
const dong = (items: string[], cols = 1): RawBlock => ({ t: 'lines', items, cols });
const chu = (text: string): RawBlock => ({ t: 'text', text });
const svg = (s: string, w = 240): RawBlock => ({ t: 'svg', svg: s, w });
/** Trắc nghiệm bên trái, hình bên phải. */
const kemHinh = (m: Mc, h: RawBlock): RawBlock => ({ t: 'row', widths: ['3fr', '2fr'], cols: [[{ ...m, cols: Math.min(m.cols ?? 2, 2) }], [h]] });

/* ─────────── Hình vẽ SVG ─────────── */

const khung = (w: number, h: number, ruot: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="Times New Roman, serif" font-size="15" fill="none" stroke="#222" stroke-width="1.6" stroke-linejoin="round">${ruot}</svg>`;
const nhan = (x: number, y: number, s: string, neo: 'start' | 'middle' | 'end' = 'middle', nghieng = false) =>
  `<text x="${x}" y="${y}" text-anchor="${neo}" fill="#222" stroke="none"${nghieng ? ' font-style="italic"' : ''}>${s}</text>`;
const net = (pts: [number, number][], dong_ = true) => `<polyline points="${[...pts, ...(dong_ ? [pts[0]] : [])].map((p) => p.join(',')).join(' ')}"/>`;
const dut = (x1: number, y1: number, x2: number, y2: number) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-dasharray="5 4"/>`;
/** Dấu góc vuông tại (x, y), hai cạnh đi theo hướng (dx, 0) và (0, dy). */
const gocVuong = (x: number, y: number, dx: number, dy: number) => `<polyline points="${x + dx},${y} ${x + dx},${y + dy} ${x},${y + dy}" stroke-width="1.2"/>`;

type Pt = [number, number];
/** Đường kích thước nằm ngang từ x1 đến x2 (có vạch hai đầu). */
const kichThuoc = (x1: number, x2: number, y: number) =>
  `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke-width="1"/><line x1="${x1}" y1="${y - 5}" x2="${x1}" y2="${y + 5}" stroke-width="1"/><line x1="${x2}" y1="${y - 5}" x2="${x2}" y2="${y + 5}" stroke-width="1"/>`;
/** Tỉ lệ vẽ: số liệu (rộng × cao) vừa khung tối đa W × H, giữ đúng tỉ lệ. */
const tiLeVe = (rong: number, cao: number, W: number, H: number) => Math.min(W / rong, H / cao);

/** Tam giác đáy a, cao h (cùng đơn vị) vẽ đúng tỉ lệ; độ dài đáy ghi trên đường kích thước suốt B–C. */
function svgTamGiac(a: number, h: number, dv: string): string {
  const k = tiLeVe(a, h, 200, 120);
  const W = Math.round(a * k);
  const H = Math.round(h * k);
  const y0 = 30 + H;
  const B: Pt = [30, y0];
  const C: Pt = [30 + W, y0];
  const A: Pt = [30 + Math.round(W * 0.25), 30];
  const yk = y0 + 28;
  return khung(260, yk + 24, [
    net([A, B, C]),
    dut(A[0], A[1], A[0], y0),
    gocVuong(A[0], y0, 10, -10),
    nhan(A[0], A[1] - 8, 'A'), nhan(B[0] - 12, y0 + 8, 'B'), nhan(C[0] + 12, y0 + 8, 'C'), nhan(A[0], y0 + 17, 'H'),
    kichThuoc(B[0], C[0], yk), nhan((B[0] + C[0]) / 2, yk + 17, `${a} ${dv}`), nhan(A[0] + 6, y0 - Math.round(Math.max(H * 0.35, 20)) + 5, `${h} ${dv}`, 'start'),
  ].join(''));
}
/** Hình thang đáy lớn a, đáy bé b, cao h (cùng đơn vị) vẽ đúng tỉ lệ. */
function svgHinhThang(a: number, b: number, h: number, dv: string): string {
  const k = tiLeVe(a, h, 200, 120);
  const W = Math.round(a * k);
  const l = Math.round(b * k);
  const H = Math.round(h * k);
  const yT = 40;
  const yD = yT + H;
  const xt = 30 + Math.round((W - l) * 0.4);
  return khung(260, yD + 32, [
    net([[30, yD], [30 + W, yD], [xt + l, yT], [xt, yT]]),
    dut(xt, yT, xt, yD),
    gocVuong(xt, yD, 10, -10),
    nhan(xt + l / 2, yT - 8, `${so(b)} ${dv}`), nhan(30 + W / 2, yD + 22, `${so(a)} ${dv}`), nhan(xt + 7, yT + H / 2 + 5, `${h} ${dv}`, 'start'),
  ].join(''));
}
/** Hình thang vuông ABCD (góc A, D vuông) — đáy bé ab, đáy lớn cd, cao ad (cùng đơn vị) vẽ đúng tỉ lệ; nhãn ghi riêng. */
function svgThangVuong(ab: number, cd: number, ad: number, nAb: string, nCd: string, nAd: string): string {
  const k = tiLeVe(cd, ad, 170, 115);
  const W = Math.round(cd * k);
  const l = Math.round(ab * k);
  const H = Math.round(ad * k);
  const x = 80;
  const yT = 40;
  const yD = yT + H;
  return khung(290, yD + 32, [
    net([[x, yT], [x + l, yT], [x + W, yD], [x, yD]]),
    gocVuong(x, yT, 10, 10), gocVuong(x, yD, 10, -10),
    nhan(x - 8, yT - 2, 'A', 'end'), nhan(x + l + 8, yT - 4, 'B', 'start'), nhan(x + W + 8, yD + 7, 'C', 'start'), nhan(x - 8, yD + 7, 'D', 'end'),
    nhan(x + l / 2, yT - 8, nAb), nhan(x + W / 2, yD + 23, nCd), nhan(x - 7, yT + H / 2 + 5, nAd, 'end'),
  ].join(''));
}
function svgHinhTron(banKinh: string): string {
  return khung(220, 180, [
    '<circle cx="100" cy="90" r="72"/>',
    '<circle cx="100" cy="90" r="2.6" fill="#222"/>',
    '<line x1="100" y1="90" x2="172" y2="90"/>',
    nhan(96, 108, 'O', 'end'), nhan(136, 82, banKinh),
  ].join(''));
}
/** Hình chữ nhật ABCD (AB = ab, AD = ad, vẽ đúng tỉ lệ), M trên DC ở vị trí xM (0…1). */
function svgHcnMab(ab: number, ad: number, xM: number): string {
  const k = tiLeVe(ab, ad, 170, 100);
  const W = Math.round(ab * k);
  const H = Math.round(ad * k);
  const x0 = 55;
  const yT = 35;
  const yB = yT + H;
  const x = x0 + Math.round(W * xM);
  return khung(260, yB + 32, [
    net([[x0, yT], [x0 + W, yT], [x0 + W, yB], [x0, yB]]),
    `<polyline points="${x0},${yB} ${x},${yT} ${x0 + W},${yB}"/>`,
    nhan(x0 - 8, yT - 3, 'D', 'end'), nhan(x, yT - 10, 'M'), nhan(x0 + W + 8, yT - 3, 'C', 'start'), nhan(x0 - 8, yB + 15, 'A', 'end'), nhan(x0 + W + 8, yB + 15, 'B', 'start'),
    nhan(x0 + W / 2, yB + 22, `${ab} cm`), nhan(x0 - 8, yT + H / 2 + 5, `${ad} cm`, 'end'),
  ].join(''));
}
function svgBia(canh: string): string {
  return khung(200, 200, [
    '<rect x="25" y="20" width="150" height="150" fill="#e5e5e5"/>',
    '<circle cx="100" cy="95" r="75" fill="#fff"/>',
    '<circle cx="100" cy="95" r="2.4" fill="#222"/>',
    nhan(100, 192, canh),
  ].join(''));
}

/* ─────────── PHẦN I. TRẮC NGHIỆM ─────────── */

const HANG = ['hàng đơn vị', 'hàng phần mười', 'hàng phần trăm', 'hàng phần nghìn'];
/** Số có phần nguyên hai chữ số, ba chữ số thập phân; chữ số ở vị trí `vt` (0 đơn vị … 3 phần nghìn) chỉ xuất hiện một lần. */
function soBaChuSo(r: R, vt: number) {
  return thu(() => {
    const ch = [int(r, 1, 9), int(r, 0, 9), int(r, 0, 9), int(r, 0, 9), int(r, 1, 9)];
    const d = ch[vt + 1];
    if (d === 0 || ch.filter((x) => x === d).length > 1) throw new Error('trùng');
    return { s: `${ch[0]}${ch[1]},${ch[2]}${ch[3]}${ch[4]}`, d };
  });
}

/** Câu 1 — hàng của chữ số · số thập phân gồm … · giá trị của chữ số. */
function cau1(r: R, n: number): RawBai {
  switch (n % 3) {
    case 0: {
      const vt = pick(r, [1, 2, 3, 1, 2, 3, 0]);
      const { s, d } = soBaChuSo(r, vt);
      return cau(1, `Chữ số ${d} trong số thập phân ${s} thuộc:`, [{ t: 'mc', opts: HANG, ans: HANG[vt], cols: 2 }],
        `Trong số ${s}: trước dấu phẩy là phần nguyên (hàng chục, hàng đơn vị); sau dấu phẩy lần lượt là hàng phần mười, phần trăm, phần nghìn. Chữ số ${d} thuộc ${HANG[vt]}.`);
    }
    case 1: {
      const a = int(r, 10, 99);
      const b = int(r, 0, 9);
      const c = int(r, 1, 9);
      const nghin = r() < 0.4;
      const ten = nghin ? 'phần nghìn' : 'phần trăm';
      const ans = nghin ? `${a},${b}0${c}` : `${a},${b}${c}`;
      const nhieu = nghin
        ? [`${a},${b}${c}`, `${a},${b}00${c}`, `${a},0${b}${c}`, `${a},${c}0${b}`, `${a + 1},${b}0${c}`]
        : [`${a},${c}${b}`, `${a},0${b}${c}`, `${a},${b}0${c}`, `${a + 1},${b}${c}`, `${a},${b}${c}0${c}`];
      const doc = b ? `${a} đơn vị, ${b} phần mười và ${c} ${ten}` : `${a} đơn vị và ${c} ${ten}`;
      return cau(1, `Số thập phân gồm ${doc} viết là:`, [mc4(r, ans, nhieu)],
        `Phần nguyên là ${a}; hàng phần mười là ${b}${nghin ? ', hàng phần trăm là 0' : ''}, ${ten} là ${c}. Số đó là ${ans}.`);
    }
    default: {
      const vt = int(r, 1, 3);
      const { s, d } = soBaChuSo(r, vt);
      const opts = [String(d), ps(d, 10), ps(d, 100), ps(d, 1000)];
      return cau(1, `Giá trị của chữ số ${d} trong số thập phân ${s} là:`, [{ t: 'mc', opts, ans: opts[vt], cols: 4 }],
        `Chữ số ${d} thuộc ${HANG[vt]} nên có giá trị là ${d}/${P(vt)}.`);
    }
  }
}

/** Câu 2 — số lớn nhất / bé nhất · làm tròn đến hàng phần mười / hàng đơn vị. */
function cau2(r: R, n: number): RawBai {
  switch (n % 4) {
    case 0:
    case 1: {
      const lon = n % 4 === 0;
      const a = int(r, 2, 19);
      const xs = thu(() => {
        const xs = [le0(r, 100, 999), int(r, 1, 9) * 10 + int(r, 0, 9) * 100, le0(r, 100, 999), le0(r, 10, 999)].map((v) => (v % 100 === 0 ? v + 10 : v));
        if (new Set(xs).size < 4 || new Set(xs.map((v) => Math.floor(v / 100))).size > 3) throw new Error('lại');
        return tron(r, xs).map((v) => a * 1000 + v);
      });
      const ds = xs.map((v) => so(v, 3));
      const ans = lon ? Math.max(...xs) : Math.min(...xs);
      const xep = [...xs].sort((x, y) => x - y).map((v) => so(v, 3));
      return cau(2, `Số ${lon ? 'lớn' : 'bé'} nhất trong các số ${ds.join('; ')} là:`, [{ t: 'mc', opts: ds, ans: so(ans, 3), cols: 4 }],
        `Phần nguyên đều là ${a} nên so sánh lần lượt hàng phần mười, phần trăm, phần nghìn: ${xep.join(' < ')}. Số ${lon ? 'lớn' : 'bé'} nhất là ${so(ans, 3)}.`);
    }
    case 2: {
      const X = thu(() => {
        const x = le0(r, 200, 9999);
        if (Math.floor(x / 10) % 10 === 9 && x % 10 >= 5) throw new Error('nhớ hai lần');
        return x;
      });
      const c = X % 10;
      const t = Math.floor((X + 5) / 10);
      const khacHuong = c >= 5 ? t - 1 : t + 1;
      const ans = so(t, 1);
      return cau(2, `Làm tròn số ${so(X, 2)} đến hàng phần mười, ta được:`, [mc4(r, ans, [so(khacHuong, 1), String(Math.floor((X + 50) / 100)), so(t + (c >= 5 ? 1 : -1) * 2, 1), so(X, 2)])],
        `Chữ số hàng phần trăm là ${c} ${c >= 5 ? '≥ 5 nên làm tròn lên' : '< 5 nên làm tròn xuống'}: ${so(X, 2)} ≈ ${ans}.`);
    }
    default: {
      const X = le0(r, 1000, 9999);
      const t = Math.floor(X / 10) % 10;
      const ans = Math.floor((X + 50) / 100);
      const khacHuong = t >= 5 ? ans - 1 : ans + 1;
      return cau(2, `Làm tròn số ${so(X, 2)} đến số tự nhiên gần nhất (hàng đơn vị), ta được:`, [mc4(r, String(ans), [String(khacHuong), so(Math.floor((X + 5) / 10), 1), String(ans + (t >= 5 ? 1 : -1) * 2), String(ans + 10)])],
        `Chữ số hàng phần mười là ${t} ${t >= 5 ? '≥ 5 nên làm tròn lên' : '< 5 nên làm tròn xuống'}: ${so(X, 2)} ≈ ${ans}.`);
    }
  }
}

/** Câu 3 — hỗn số → phân số · phân số thập phân → số thập phân · phân số → số thập phân. */
function cau3(r: R, n: number): RawBai {
  switch (n % 3) {
    case 0: {
      const { a, b, c } = thu(() => {
        const c = int(r, 3, 9);
        const b = int(r, 1, c - 1);
        if (gcd(b, c) > 1) throw new Error('rút gọn được');
        return { a: int(r, 1, 6), b, c };
      });
      const tu = a * c + b;
      return cau(3, `Hỗn số ${a}${ps(b, c)} viết dưới dạng phân số là:`, [mc4(r, ps(tu, c), [ps(a * b + c, c), ps(a + b, c), ps(tu, b), ps(a * c, c), ps(a * c + b + c, c)])],
        `${a} × ${c} + ${b} = ${tu}, giữ nguyên mẫu số ${c}: ${a} ${b}/${c} = ${tu}/${c}.`);
    }
    case 1: {
      const j = int(r, 2, 3);
      const N = le0(r, j === 2 ? 101 : 1001, 9999);
      const ans = so(N, j);
      return cau(3, `Phân số thập phân ${ps(N, P(j))} viết dưới dạng số thập phân là:`, [mc4(r, ans, [so(N, j - 1), so(N, j + 1), so(N, j + 2), so(N, j - 2)])],
        `Mẫu số ${P(j)} có ${j} chữ số 0 nên phần thập phân có ${j} chữ số: ${N}/${P(j)} = ${ans}.`);
    }
    default: {
      const { p, q } = thu(() => {
        const q = pick(r, [4, 5, 8, 20, 25, 50]);
        const p = int(r, 1, 2 * q - 1);
        if (gcd(p, q) > 1) throw new Error('rút gọn được');
        return { p, q };
      });
      const v = (p * 1000) / q;
      const ans = so(v, 3);
      return cau(3, `Phân số ${ps(p, q)} viết dưới dạng số thập phân là:`, [mc4(r, ans, [`${p},${q}`, so(v * 10, 3), so(v, 4), `${q},${p}`, so(v, 2)])],
        `${p}/${q} = ${p} : ${q} = ${ans}.`);
    }
  }
}

/** Câu 4 — viết số đo dưới dạng số thập phân / đổi km², ha, m². */
function cau4(r: R, n: number): RawBai {
  const doi = (trai: string, x: number, k: number, s: number, dv: string, giai: string) => {
    const ans = dich(x, k, s);
    const nhieu = [s - 1, s + 1, s + 2, s - 2].map((t) => dich(x, k, t));
    return cau(4, `${trai} = … ${dv}. Số thích hợp điền vào chỗ chấm là:`, [mc4(r, ans, nhieu)], `${giai} Vậy ${trai} = ${ans} ${dv}.`);
  };
  switch (n % 6) {
    case 0: {
      const g = le0(r, 1001, 9999);
      return doi(`${g} g`, g, 0, -3, 'kg', '1 kg = 1000 g nên chia cho 1000: dời dấu phẩy sang trái 3 chữ số.');
    }
    case 1: {
      const m = le0(r, 101, 999);
      return doi(`${so(m, 2)} m`, m, 2, 2, 'cm', '1 m = 100 cm nên nhân với 100: dời dấu phẩy sang phải 2 chữ số.');
    }
    case 2: {
      const h = pick(r, [int(r, 2, 9) * 10, le0(r, 12, 99)]);
      return doi(`${so(h, 1)} ha`, h, 1, 4, 'm²', '1 ha = 10 000 m² nên nhân với 10 000.');
    }
    case 3: {
      const k = pick(r, [int(r, 2, 9) * 10, le0(r, 12, 99)]);
      return doi(`${so(k, 1)} km²`, k, 1, 2, 'ha', '1 km² = 100 ha nên nhân với 100.');
    }
    case 4: {
      const t = le0(r, 12, 99);
      return doi(`${so(t, 1)} tấn`, t, 1, 3, 'kg', '1 tấn = 1000 kg nên nhân với 1000.');
    }
    default: {
      const a = int(r, 2, 9);
      const b = le0(r, 11, 99);
      const ans = so(a * 1000 + b, 3);
      return cau(4, `${a} kg ${b} g = … kg. Số thích hợp điền vào chỗ chấm là:`, [mc4(r, ans, [`${a},${b}`, `${a},00${b}`, String(a * 1000 + b), `${a}${b}`])],
        `${b} g = ${b}/1000 kg = ${so(b, 3)} kg nên ${a} kg ${b} g = ${ans} kg.`);
    }
  }
}

/** Câu 5 — nhân, chia nhẩm với 10, 100, 1000; với 0,1; 0,01. */
const NHAM: { kieu: number; ten: string; s: number; giai: string }[][] = [
  [{ kieu: 0, ten: '× 10', s: 1, giai: 'Nhân với 10: dời dấu phẩy sang phải 1 chữ số' }, { kieu: 0, ten: '× 100', s: 2, giai: 'Nhân với 100: dời dấu phẩy sang phải 2 chữ số' }, { kieu: 0, ten: '× 1000', s: 3, giai: 'Nhân với 1000: dời dấu phẩy sang phải 3 chữ số' }],
  [{ kieu: 1, ten: ': 10', s: -1, giai: 'Chia cho 10: dời dấu phẩy sang trái 1 chữ số' }, { kieu: 1, ten: ': 100', s: -2, giai: 'Chia cho 100: dời dấu phẩy sang trái 2 chữ số' }, { kieu: 1, ten: ': 1000', s: -3, giai: 'Chia cho 1000: dời dấu phẩy sang trái 3 chữ số' }],
  [{ kieu: 2, ten: '× 0,1', s: -1, giai: 'Nhân với 0,1 tức là chia cho 10: dời dấu phẩy sang trái 1 chữ số' }, { kieu: 2, ten: '× 0,01', s: -2, giai: 'Nhân với 0,01 tức là chia cho 100: dời dấu phẩy sang trái 2 chữ số' }],
  [{ kieu: 3, ten: ': 0,1', s: 1, giai: 'Chia cho 0,1 tức là nhân với 10: dời dấu phẩy sang phải 1 chữ số' }, { kieu: 3, ten: ': 0,01', s: 2, giai: 'Chia cho 0,01 tức là nhân với 100: dời dấu phẩy sang phải 2 chữ số' }],
];
function cau5(r: R, n: number): RawBai {
  const ph = pick(r, NHAM[n % 4]);
  const X = le0(r, 1001, 9999);
  const ans = dich(X, 2, ph.s);
  const nhieu = [-ph.s, ph.s + 1, ph.s - 1, ph.s + 2, ph.s - 2].filter((t) => t !== 0 && t !== ph.s).map((t) => dich(X, 2, t));
  return cau(5, `Kết quả của phép tính ${so(X, 2)} ${ph.ten} là:`, [mc4(r, ans, nhieu)], `${ph.giai}: ${so(X, 2)} ${ph.ten} = ${ans}.`);
}

/** Câu 6 — diện tích tam giác (hình) · hình thang (hình) · hình thang (lời, số thập phân) · chu vi / diện tích hình tròn. */
function cau6(r: R, n: number): RawBai {
  switch (n % 5) {
    case 0: {
      const { a, h } = rieng(() => {
        const a = int(r, 6, 18);
        return { a, h: int(r, Math.max(4, Math.ceil(a / 3)), Math.min(12, a)) };
      }, ({ a, h }) => `tamgiac:${a}:${h}`);
      const S = a * h * 5;
      const m = mc4(r, so(S, 1), [String(a * h), String((a + h) * 2), String(a * h * 2), so(S + 10, 1), so(S + 20, 1)], 'cm²');
      return cau(6, 'Diện tích hình tam giác ABC ở hình bên là:', [kemHinh(m, svg(svgTamGiac(a, h, 'cm'), 230))],
        `S = đáy × chiều cao : 2 = ${a} × ${h} : 2 = ${so(S, 1)} (cm²).`);
    }
    case 1: {
      const { a, b, h } = rieng(() => {
        const a = int(r, 8, 16);
        const b = int(r, 3, a - 3);
        return { a, b, h: int(r, 4, 10) };
      }, ({ a, b }) => `thang:${a}:${b}`);
      const S = (a + b) * h * 5;
      const m = mc4(r, so(S, 1), [String((a + b) * h), so(a * h * 5 + b * 10, 1), String((a + b) * 2 + h), String(a * b), so(S + 10, 1)], 'cm²');
      return cau(6, 'Diện tích hình thang ở hình bên là:', [kemHinh(m, svg(svgHinhThang(a, b, h, 'cm'), 230))],
        `S = (đáy lớn + đáy bé) × chiều cao : 2 = (${a} + ${b}) × ${h} : 2 = ${so(S, 1)} (cm²).`);
    }
    case 2: {
      const { A, B } = rieng(() => {
        const A = le0(r, 15, 48);
        const B = le0(r, 8, A - 4);
        return { A, B };
      }, ({ A, B }) => `thang:${A / 10}:${B / 10}`);
      const H = le0(r, 8, 32);
      const S = (A + B) * H * 5;
      return cau(6, `Một hình thang có hai đáy dài ${so(A, 1)} m và ${so(B, 1)} m, chiều cao ${so(H, 1)} m. Diện tích hình thang đó là:`,
        [mc4(r, so(S, 3), [so(S * 2, 3), so(S, 2), so(S, 4), so(S + 1000, 3)], 'm²')],
        `S = (${so(A, 1)} + ${so(B, 1)}) × ${so(H, 1)} : 2 = ${so(A + B, 1)} × ${so(H, 1)} : 2 = ${so(S, 3)} (m²).`);
    }
    case 3: {
      const r0 = rieng(() => int(r, 2, 15), (x) => `tron:${x}`);
      const duongKinh = r() < 0.4;
      const C = r0 * 628;
      const de = duongKinh ? `đường kính ${2 * r0} cm` : `bán kính ${r0} cm`;
      return cau(6, `Chu vi hình tròn có ${de} là:`, [mc4(r, so(C, 2), [so(r0 * 314, 2), so(r0 * r0 * 314, 2), so(C * 2, 2), so(C, 1), so(C + 100, 2)], 'cm')],
        duongKinh ? `C = d × 3,14 = ${2 * r0} × 3,14 = ${so(C, 2)} (cm).` : `C = r × 2 × 3,14 = ${r0} × 2 × 3,14 = ${so(C, 2)} (cm).`);
    }
    default: {
      const r0 = rieng(() => int(r, 3, 15), (x) => `tron:${x}`);
      const S = r0 * r0 * 314;
      const m = mc4(r, so(S, 2), [so(r0 * 628, 2), so(r0 * 314, 2), so(4 * S, 2), so(S, 1)], 'cm²');
      return cau(6, 'Diện tích hình tròn tâm O ở hình bên là:', [kemHinh(m, svg(svgHinhTron(`${r0} cm`), 190))],
        `S = r × r × 3,14 = ${r0} × ${r0} × 3,14 = ${so(S, 2)} (cm²).`);
    }
  }
}

/* ─────────── PHẦN II. TỰ LUẬN ─────────── */

/** Bài 1 — Đặt tính rồi tính: cộng, trừ, nhân, chia số thập phân (khác số chữ số thập phân để luyện đặt thẳng dấu phẩy). */
function bai1(r: R, n: number): RawBai {
  const A = le0(r, 10001, 99999);
  const B = le0(r, 101, 999);
  const cong = n % 2 ? [`${so(A, 2)} + ${so(B, 1)}`, so(A + B * 10, 2)] : [`${so(B, 1)} + ${so(A, 2)}`, so(A + B * 10, 2)];
  const { C, D } = thu(() => {
    const C = le0(r, 1001, 9999);
    const D = le0(r, 1001, 9999);
    if (D >= C * 10 - 100) throw new Error('âm');
    return { C, D };
  });
  const tru = [`${so(C, 1)} − ${so(D, 2)}`, so(C * 10 - D, 2)];
  const E = le0(r, 101, 999);
  const F = le0(r, 11, 99);
  const f = int(r, 3, 9);
  const nhan_ = n % 3 === 0 ? [`${so(E, 2)} × ${f}`, so(E * f, 2)] : [`${so(E, 1)} × ${so(F, 1)}`, so(E * F, 2)];
  let chia: string[];
  const chiaTn = n % 2 === 1;
  if (chiaTn) {
    const q = le0(r, 101, 999);
    const d = int(r, 3, 9);
    chia = [`${so(q * d, 2)} : ${d}`, so(q, 2)];
  } else {
    const q = le0(r, 11, 99);
    const d = le0(r, 12, 49);
    chia = [`${so(q * d, 2)} : ${so(d, 1)}`, so(q, 1)];
  }
  const ds = [cong, tru, nhan_, chia];
  const ch = 'abcd';
  return bai(1, 2, 'Đặt tính rồi tính:', [
    dong(ds.map(([e, kq], i) => `${ch[i]}) ${e} = ${oStr(kq)}`), 2),
    viet(4),
  ], `${ds.map(([e, kq], i) => `${ch[i]}) ${e} = ${kq}`).join('; ')}. Khi cộng, trừ: đặt các chữ số cùng hàng thẳng cột, dấu phẩy thẳng dấu phẩy. Khi nhân: nhân như số tự nhiên rồi đếm tổng số chữ số ở phần thập phân của hai thừa số để đặt dấu phẩy. ${chiaTn ? 'Khi chia số thập phân cho số tự nhiên: chia như chia số tự nhiên, khi bắt đầu chia phần thập phân thì viết dấu phẩy vào bên phải thương.' : 'Khi chia cho số thập phân: dời dấu phẩy ở số bị chia và số chia sang phải cùng một số chữ số cho số chia thành số tự nhiên rồi chia.'}`);
}
/** Ô đáp số từ chuỗi số đã định dạng ("1 234,5"). */
function oStr(s: string): string {
  const t = s.replace(/\s/g, '');
  const [ng, tp = ''] = t.split(',');
  return o(Number(ng + tp), tp.length);
}

/** Bài 2 — Tính bằng cách thuận tiện (đề chẵn) · Tìm x (đề lẻ). */
const CAP: [string, string, number][] = [['2,5', '4', 10], ['1,25', '8', 10], ['0,25', '4', 1], ['0,5', '2', 1], ['12,5', '8', 100], ['2,5', '40', 100], ['0,4', '25', 10], ['0,2', '50', 10]];
function bai2(r: R, n: number): RawBai {
  if (n % 2 === 0) {
    const [p, q, tich] = pick(r, CAP);
    const X = le0(r, 101, 999);
    const a = r() < 0.5 ? `${p} × ${so(X, 2)} × ${q}` : `${so(X, 2)} × ${p} × ${q}`;
    const Y = le0(r, 101, 999);
    const cong = r() < 0.6;
    const { M, N, tong } = thu(() => {
      const tong = pick(r, [100, 1000]);
      const M = cong ? le0(r, 5, tong - 5) : le0(r, tong + 5, tong + 900);
      const N = cong ? tong - M : M - tong;
      if (N % 10 === 0 || N <= 0) throw new Error('lại');
      return { M, N, tong };
    });
    const b = `${so(Y, 2)} × ${so(M, 2)} ${cong ? '+' : '−'} ${so(Y, 2)} × ${so(N, 2)}`;
    return bai(2, 1.5, 'Tính bằng cách thuận tiện:', [dong([`a) ${a} = ${o(X * tich, 2)}`, `b) ${b} = ${o(Y * tong, 4)}`]), viet(2)],
      `a) = ${so(X, 2)} × (${p} × ${q}) = ${so(X, 2)} × ${tich} = ${so(X * tich, 2)}; b) = ${so(Y, 2)} × (${so(M, 2)} ${cong ? '+' : '−'} ${so(N, 2)}) = ${so(Y, 2)} × ${so(tong, 2)} = ${so(Y * tong, 4)}.`);
  }
  // Tìm x: a) cộng / trừ, b) nhân / chia — mọi số tính theo phần trăm (k = 2) hoặc phần mười
  const x1 = le0(r, 1001, 9999);
  const a1 = le0(r, 11, 999);
  let a: string;
  let ga: string;
  switch (n % 3) {
    case 0:
      a = `x + ${so(a1, 1)} = ${so(x1 + a1 * 10, 2)}`;
      ga = `x = ${so(x1 + a1 * 10, 2)} − ${so(a1, 1)} = ${so(x1, 2)}`;
      break;
    case 1:
      a = `x − ${so(a1, 1)} = ${so(x1, 2)}`;
      ga = `x = ${so(x1, 2)} + ${so(a1, 1)} = ${so(x1 + a1 * 10, 2)}`;
      break;
    default:
      a = `${so(x1 + a1 * 10, 2)} − x = ${so(a1, 1)}`;
      ga = `x = ${so(x1 + a1 * 10, 2)} − ${so(a1, 1)} = ${so(x1, 2)}`;
  }
  const xa = n % 3 === 1 ? so(x1 + a1 * 10, 2) : so(x1, 2);
  const x2 = le0(r, 11, 99);
  const a2 = le0(r, 12, 49);
  const nhan_ = n % 4 === 1;
  const b = nhan_ ? `x × ${so(a2, 1)} = ${so(x2 * a2, 2)}` : `x : ${so(a2, 1)} = ${so(x2, 1)}`;
  const xb = nhan_ ? so(x2, 1) : so(x2 * a2, 2);
  const gb = nhan_ ? `x = ${so(x2 * a2, 2)} : ${so(a2, 1)} = ${xb}` : `x = ${so(x2, 1)} × ${so(a2, 1)} = ${xb}`;
  return bai(2, 1.5, 'Tìm x:', [dong([`a) ${a}   →   x = ${oStr(xa)}`, `b) ${b}   →   x = ${oStr(xb)}`]), viet(2)],
    `a) ${ga}; b) ${gb}.`);
}

/** Bài 3 — bài toán có lời văn. */
const TONG_TI = [
  { de: (S: number, p: number, q: number) => `Hai kho chứa tất cả ${S} tấn thóc. Số thóc ở kho thứ nhất bằng ${ps(p, q)} số thóc ở kho thứ hai. Hỏi mỗi kho chứa bao nhiêu tấn thóc?`, a: 'Kho thứ nhất', b: 'Kho thứ hai', dv: 'tấn' },
  { de: (S: number, p: number, q: number) => `Hai đội trồng được tất cả ${S} cây. Số cây đội Một trồng được bằng ${ps(p, q)} số cây đội Hai. Hỏi mỗi đội trồng được bao nhiêu cây?`, a: 'Đội Một', b: 'Đội Hai', dv: 'cây' },
  { de: (S: number, p: number, q: number) => `Hai bể chứa tất cả ${S} l nước. Lượng nước ở bể nhỏ bằng ${ps(p, q)} lượng nước ở bể lớn. Hỏi mỗi bể chứa bao nhiêu lít nước?`, a: 'Bể nhỏ', b: 'Bể lớn', dv: 'l' },
  { de: (S: number, p: number, q: number) => `Lớp 5A và lớp 5B thu gom được ${S} kg giấy vụn. Số giấy của lớp 5A bằng ${ps(p, q)} số giấy của lớp 5B. Hỏi mỗi lớp thu gom được bao nhiêu ki-lô-gam giấy vụn?`, a: 'Lớp 5A', b: 'Lớp 5B', dv: 'kg' },
];
const HIEU_TI = [
  { de: (D: number, p: number, q: number) => `Bố hơn con ${D} tuổi. Tuổi con bằng ${ps(p, q)} tuổi bố. Tính tuổi của mỗi người.`, be: 'Con', lon: 'Bố', dv: 'tuổi', be0: [4, 14], lon0: [26, 48] },
  { de: (D: number, p: number, q: number) => `Năm nay ông hơn cháu ${D} tuổi. Tuổi cháu bằng ${ps(p, q)} tuổi ông. Tính tuổi của mỗi người.`, be: 'Cháu', lon: 'Ông', dv: 'tuổi', be0: [6, 14], lon0: [56, 80] },
  { de: (D: number, p: number, q: number) => `Tấm vải xanh dài hơn tấm vải đỏ ${D} m. Chiều dài tấm vải đỏ bằng ${ps(p, q)} chiều dài tấm vải xanh. Hỏi mỗi tấm vải dài bao nhiêu mét?`, be: 'Vải đỏ', lon: 'Vải xanh', dv: 'm', be0: [8, 60], lon0: [15, 99] },
  { de: (D: number, p: number, q: number) => `Thư viện có số truyện tranh nhiều hơn số sách khoa học ${D} quyển. Số sách khoa học bằng ${ps(p, q)} số truyện tranh. Hỏi thư viện có bao nhiêu quyển mỗi loại?`, be: 'Sách khoa học', lon: 'Truyện tranh', dv: 'quyển', be0: [40, 300], lon0: [60, 500] },
];
/** Giá một ki-lô-gam, nghìn đồng. */
const CHO = [
  { ten: 'thịt lợn', gia: [110, 150] },
  { ten: 'cá', gia: [60, 95] },
  { ten: 'táo', gia: [35, 65] },
  { ten: 'cam', gia: [25, 45] },
  { ten: 'đường', gia: [20, 28] },
  { ten: 'gạo nếp', gia: [25, 40] },
];
const MUA = [
  { vat: 'hộp sữa', gia: [6000, 12000] },
  { vat: 'quyển truyện', gia: [15000, 35000] },
  { vat: 'chai nước cam', gia: [7000, 15000] },
  { vat: 'gói bánh', gia: [8000, 20000] },
];
const HCN = [
  { ten: 'Một mảnh vườn', dv: 'm' },
  { ten: 'Một sân chơi', dv: 'm' },
  { ten: 'Một tấm thảm', dv: 'dm' },
  { ten: 'Một ao cá', dv: 'm' },
];
const HON_KEM = [
  { de: (x: string, d: string, hon: boolean) => `Ngày thứ nhất một cửa hàng bán được ${x} kg gạo, ngày thứ hai bán được ${hon ? 'nhiều' : 'ít'} hơn ngày thứ nhất ${d} kg. Hỏi cả hai ngày cửa hàng bán được bao nhiêu ki-lô-gam gạo?`, dv: 'kg', sau: 'Ngày thứ hai bán', x0: [1001, 4999], d0: [101, 999] },
  { de: (x: string, d: string, hon: boolean) => `Tuần đầu đội công nhân sửa được ${x} km đường, tuần sau sửa được ${hon ? 'nhiều' : 'ít'} hơn tuần đầu ${d} km. Hỏi cả hai tuần đội sửa được bao nhiêu ki-lô-mét đường?`, dv: 'km', sau: 'Tuần sau sửa', x0: [21, 99], d0: [11, 99] },
  { de: (x: string, d: string, hon: boolean) => `Thùng thứ nhất có ${x} l nước mắm, thùng thứ hai có ${hon ? 'nhiều' : 'ít'} hơn thùng thứ nhất ${d} l. Hỏi cả hai thùng có bao nhiêu lít nước mắm?`, dv: 'l', sau: 'Thùng thứ hai có', x0: [201, 999], d0: [101, 999] },
];
const RUONG = [
  { dat: 'Một thửa ruộng', cay: 'thóc' },
  { dat: 'Một mảnh đất trồng ngô', cay: 'ngô' },
  { dat: 'Một nương sắn', cay: 'sắn' },
];
const tiSo = (r: R, toiDa = 7) => thu(() => {
  const q = int(r, 2, toiDa);
  const p = int(r, 1, q - 1);
  if (gcd(p, q) > 1) throw new Error('rút gọn được');
  return { p, q };
});
const loiGiaiVan = (dapSo: string): RawBlock[] => [viet(3), chu(`Đáp số: ${dapSo}`)];

function bai3(r: R, n: number): RawBai {
  const b3 = (de: string, dapSo: string, giai: string) => bai(3, 1.5, de, loiGiaiVan(dapSo), giai);
  switch (n % 7) {
    case 0: {
      const t = pick(r, TONG_TI);
      const { p, q } = tiSo(r);
      const u = int(r, 6, 30);
      const S = (p + q) * u;
      return b3(t.de(S, p, q), `${t.a}: ${o(p * u)} ${t.dv}; ${t.b}: ${o(q * u)} ${t.dv}`,
        `Tổng số phần bằng nhau: ${p} + ${q} = ${p + q} (phần). Giá trị một phần: ${S} : ${p + q} = ${u}. ${t.a}: ${u} × ${p} = ${p * u} (${t.dv}). ${t.b}: ${S} − ${p * u} = ${q * u} (${t.dv}).`);
    }
    case 1: {
      const t = pick(r, HIEU_TI);
      const { p, q, u } = thu(() => {
        const { p, q } = tiSo(r, 9);
        const u = int(r, 1, 60);
        if (p * u < t.be0[0] || p * u > t.be0[1] || q * u < t.lon0[0] || q * u > t.lon0[1]) throw new Error('không hợp lí');
        return { p, q, u };
      });
      const D = (q - p) * u;
      return b3(t.de(D, p, q), `${t.be}: ${o(p * u)} ${t.dv}; ${t.lon}: ${o(q * u)} ${t.dv}`,
        `Hiệu số phần bằng nhau: ${q} − ${p} = ${q - p} (phần). Giá trị một phần: ${D} : ${q - p} = ${u}. ${t.be}: ${u} × ${p} = ${p * u} (${t.dv}). ${t.lon}: ${p * u} + ${D} = ${q * u} (${t.dv}).`);
    }
    case 2: {
      const [h1, h2] = tron(r, CHO).slice(0, 2);
      const q1 = le0(r, 12, 39);
      const q2 = le0(r, 5, 35);
      const g1 = int(r, h1.gia[0], h1.gia[1]) * 1000;
      const g2 = int(r, h2.gia[0], h2.gia[1]) * 1000;
      const t1 = (q1 * g1) / 10;
      const t2 = (q2 * g2) / 10;
      const tong = t1 + t2;
      const dua = (Math.floor(tong / 100000) + 1) * 100000;
      return b3(`Mẹ mua ${so(q1, 1)} kg ${h1.ten} giá ${so(g1)} đồng một ki-lô-gam và ${so(q2, 1)} kg ${h2.ten} giá ${so(g2)} đồng một ki-lô-gam. Mẹ đưa cho cô bán hàng ${so(dua)} đồng. Hỏi cô bán hàng phải trả lại mẹ bao nhiêu tiền?`, `${o(dua - tong)} đồng`,
        `Tiền mua ${h1.ten}: ${so(g1)} × ${so(q1, 1)} = ${so(t1)} (đồng). Tiền mua ${h2.ten}: ${so(g2)} × ${so(q2, 1)} = ${so(t2)} (đồng). Mẹ phải trả: ${so(t1)} + ${so(t2)} = ${so(tong)} (đồng). Tiền trả lại: ${so(dua)} − ${so(tong)} = ${so(dua - tong)} (đồng).`);
    }
    case 3: {
      const t = pick(r, MUA);
      const gia = int(r, t.gia[0] / 500, t.gia[1] / 500) * 500;
      const a = int(r, 3, 8);
      const b = thu(() => {
        const b = int(r, 4, 15);
        if (b === a) throw new Error('trùng');
        return b;
      });
      return b3(`Mua ${a} ${t.vat} như nhau hết ${so(a * gia)} đồng. Hỏi mua ${b} ${t.vat} như thế hết bao nhiêu tiền?`, `${o(b * gia)} đồng`,
        `Giá một ${t.vat}: ${so(a * gia)} : ${a} = ${so(gia)} (đồng). Mua ${b} ${t.vat} hết: ${so(gia)} × ${b} = ${so(b * gia)} (đồng).`);
    }
    case 4: {
      const t = pick(r, HCN);
      const { p, q } = tiSo(r, 5);
      const u = int(r, 4, 16);
      const L = q * u;
      const W = p * u;
      const dienTich = n % 2 === 1 || r() < 0.5;
      return b3(`${t.ten} hình chữ nhật có chiều dài ${L} ${t.dv}, chiều rộng bằng ${ps(p, q)} chiều dài. Tính ${dienTich ? 'diện tích' : 'chu vi'} ${t.ten.replace('Một ', '').toLowerCase()} đó.`,
        dienTich ? `${o(L * W)} ${t.dv}²` : `${o((L + W) * 2)} ${t.dv}`,
        `Chiều rộng: ${L} : ${q} × ${p} = ${W} (${t.dv}). ${dienTich ? `Diện tích: ${L} × ${W} = ${L * W} (${t.dv}²).` : `Chu vi: (${L} + ${W}) × 2 = ${(L + W) * 2} (${t.dv}).`}`);
    }
    case 5: {
      const t = pick(r, HON_KEM);
      const hon = r() < 0.6;
      const x = le0(r, t.x0[0], t.x0[1]);
      const d = le0(r, t.d0[0], t.d0[1]);
      const y = x * 10 + (hon ? d : -d);
      return b3(t.de(so(x, 1), so(d, 2), hon), `${oStr(so(x * 10 + y, 2))} ${t.dv}`,
        `${t.sau}: ${so(x, 1)} ${hon ? '+' : '−'} ${so(d, 2)} = ${so(y, 2)} (${t.dv}). Cả hai: ${so(x, 1)} + ${so(y, 2)} = ${so(x * 10 + y, 2)} (${t.dv}).`);
    }
    default: {
      const t = pick(r, RUONG);
      const { a, b } = thu(() => {
        const a = int(r, 30, 90);
        const b = int(r, 15, a - 8);
        return { a, b };
      });
      const h = int(r, 2, 8) * 20;
      const w = pick(r, [40, 50, 60, 70, 80]);
      const S = ((a + b) * h) / 2;
      const kg = (S * w) / 100;
      return b3(`${t.dat} hình thang có đáy lớn ${a} m, đáy bé ${b} m, chiều cao ${h} m. Biết cứ 100 m² thu hoạch được ${w} kg ${t.cay}. Hỏi trên cả ${t.dat.replace('Một ', '')} đó thu hoạch được bao nhiêu ki-lô-gam ${t.cay}?`,
        `${o(kg)} kg`,
        `Diện tích: (${a} + ${b}) × ${h} : 2 = ${so(S)} (m²). Số ${t.cay} thu được: ${so(S)} : 100 × ${w} = ${so(kg)} (kg).`);
    }
  }
}

/** Bài 4 — Số? (đổi đơn vị) · hình tròn · tam giác MAB trong hình chữ nhật · hình thang vuông. */
type Doi = { trai: string; x: number; k: number; dv: string; giai: string };
const KHO_DOI: ((r: R) => Doi)[] = [
  (r) => { const m = le0(r, 101, 999); return { trai: `${so(m, 2)} m`, x: m, k: 0, dv: 'cm', giai: '1 m = 100 cm' }; },
  (r) => { const c = le0(r, 101, 999); return { trai: `${c} cm`, x: c, k: 2, dv: 'm', giai: '100 cm = 1 m' }; },
  (r) => { const h = int(r, 2, 9); return { trai: `${h} ha`, x: h * 10000, k: 0, dv: 'm²', giai: '1 ha = 10 000 m²' }; },
  (r) => { const m = int(r, 11, 99) * 100; return { trai: `${so(m)} m²`, x: m, k: 4, dv: 'ha', giai: '10 000 m² = 1 ha' }; },
  (r) => { const t = le0(r, 12, 99); return { trai: `${so(t, 1)} tấn`, x: t * 100, k: 0, dv: 'kg', giai: '1 tấn = 1000 kg' }; },
  (r) => { const kg = le0(r, 1001, 9999); return { trai: `${kg} kg`, x: kg, k: 3, dv: 'tấn', giai: '1000 kg = 1 tấn' }; },
  (r) => { const k = int(r, 2, 9); return { trai: `${k} km²`, x: k * 100, k: 0, dv: 'ha', giai: '1 km² = 100 ha' }; },
  (r) => { const h = int(r, 11, 99) * 10; return { trai: `${h} ha`, x: h, k: 2, dv: 'km²', giai: '100 ha = 1 km²' }; },
  (r) => { const a = int(r, 2, 9); const g = le0(r, 11, 99); return { trai: `${a} kg ${g} g`, x: a * 1000 + g, k: 3, dv: 'kg', giai: '1000 g = 1 kg' }; },
];
function bai4(r: R, n: number): RawBai {
  switch (n % 4) {
    case 0: {
      const chon = tron(r, KHO_DOI.map((_, i) => i)).slice(0, 4).sort((a, b) => a - b).map((i) => KHO_DOI[i](r));
      const ch = 'abcd';
      return bai(4, 1, 'Số?', [dong(chon.map((d, i) => `${ch[i]}) ${d.trai} = ${o(d.x, d.k)} ${d.dv}`), 2)],
        chon.map((d, i) => `${ch[i]}) ${d.giai} nên ${d.trai} = ${so(d.x, d.k)} ${d.dv}`).join('; ') + '.');
    }
    case 1: {
      const r0 = rieng(() => int(r, 3, 15), (x) => `tron:${x}`);
      return bai(4, 1, `Cho hình tròn tâm O bán kính ${r0} cm như hình bên.`, [
        { t: 'row', widths: ['3fr', '2fr'], cols: [[dong([`a) Chu vi hình tròn là: ${o(r0 * 628, 2)} cm`, `b) Diện tích hình tròn là: ${o(r0 * r0 * 314, 2)} cm²`]), viet(2)], [svg(svgHinhTron(`${r0} cm`), 180)]] },
      ], `a) C = r × 2 × 3,14 = ${r0} × 2 × 3,14 = ${so(r0 * 628, 2)} (cm). b) S = r × r × 3,14 = ${r0} × ${r0} × 3,14 = ${so(r0 * r0 * 314, 2)} (cm²).`);
    }
    case 2: {
      const { ab, ad } = rieng(() => {
        const ab = int(r, 6, 15);
        return { ab, ad: int(r, 3, Math.min(9, ab - 2)) };
      }, ({ ab, ad }) => `mab:${ab}:${ad}`);
      const S = ab * ad * 5;
      return bai(4, 1, `Cho hình chữ nhật ABCD có AB = ${ab} cm, AD = ${ad} cm. Điểm M nằm trên cạnh DC (như hình vẽ). Tính diện tích hình tam giác MAB.`, [
        { t: 'row', widths: ['3fr', '2fr'], cols: [[viet(2), chu(`Đáp số: ${o(S, 1)} cm²`)], [svg(svgHcnMab(ab, ad, 0.25 + r() * 0.5), 220)]] },
      ], `Phân tích: tam giác MAB có đáy AB; chiều cao hạ từ M xuống AB bằng chiều rộng AD = ${ad} cm, dù M ở đâu trên DC. S = ${ab} × ${ad} : 2 = ${so(S, 1)} (cm²).`);
    }
    default: {
      const { ab, cd, h } = thu(() => {
        const cd = int(r, 10, 24);
        const ab = int(r, 5, cd - 3);
        return { ab, cd, h: le0(r, 6, 19) };
      });
      const S = (ab + cd) * h * 5;
      return bai(4, 1, `Hình thang vuông ABCD (hình bên) có đáy bé AB = ${ab} cm, đáy lớn DC = ${cd} cm, chiều cao AD = ${so(h, 1)} dm. Tính diện tích hình thang ABCD.`, [
        { t: 'row', widths: ['3fr', '2fr'], cols: [[viet(2), chu(`Đáp số: ${o(S, 1)} cm²`)], [svg(svgThangVuong(ab, cd, h, `${ab} cm`, `${cd} cm`, `${so(h, 1)} dm`), 230)]] },
      ], `Đổi ${so(h, 1)} dm = ${h} cm. S = (${ab} + ${cd}) × ${h} : 2 = ${so(S, 1)} (cm²).`);
    }
  }
}

/** Bài 5 — vận dụng. */
const TEN = ['Nam', 'Lan', 'Minh', 'Hà', 'Khoa', 'Mai', 'Tú', 'An'];
function bai5(r: R, n: number): RawBai {
  const vd = (de: string, blocks: RawBlock[], giai: string) => bai(5, 1, de, blocks, giai);
  const dapSo = (s: string) => [viet(2), chu(`Đáp số: ${s}`)];
  switch (n % 8) {
    case 0: {
      const ten = pick(r, TEN);
      if (r() < 0.5) {
        const A = le0(r, 11, 99);
        const B = le0(r, 101, 999);
        return vd(`Khi cộng một số thập phân có một chữ số ở phần thập phân với ${so(B, 1)}, bạn ${ten} quên mất dấu phẩy của số đó nên được kết quả là ${so(A * 10 + B, 1)}. Tìm tổng đúng.`,
          dapSo(o(A + B, 1)),
          `Phân tích: quên dấu phẩy thì số đó gấp lên 10 lần. Số bị viết sai: ${so(A * 10 + B, 1)} − ${so(B, 1)} = ${A}; số đúng: ${A} : 10 = ${so(A, 1)}. Tổng đúng: ${so(A, 1)} + ${so(B, 1)} = ${so(A + B, 1)}.`);
      }
      const X = int(r, 12, 95);
      const Y = le0(r, 11, 99);
      return vd(`Khi nhân một số với ${so(Y, 1)}, bạn ${ten} quên mất dấu phẩy của ${so(Y, 1)} nên được tích là ${so(X * Y)}. Tìm tích đúng.`,
        dapSo(o(X * Y, 1)),
        `Phân tích: quên dấu phẩy thì thừa số ${so(Y, 1)} thành ${Y}, gấp lên 10 lần nên tích cũng gấp lên 10 lần. Tích đúng: ${so(X * Y)} : 10 = ${so(X * Y, 1)}.`);
    }
    case 1: {
      const X = le0(r, 101, 999);
      const dang = pick(r, [
        { e: `${so(X, 2)} × 99 + ${so(X, 2)}`, g: `${so(X, 2)} × 99 + ${so(X, 2)} × 1 = ${so(X, 2)} × (99 + 1) = ${so(X, 2)} × 100`, k: 100 },
        { e: `${so(X, 2)} × 101 − ${so(X, 2)}`, g: `${so(X, 2)} × 101 − ${so(X, 2)} × 1 = ${so(X, 2)} × (101 − 1) = ${so(X, 2)} × 100`, k: 100 },
        { e: `${so(X, 2)} × 9 + ${so(X, 2)}`, g: `${so(X, 2)} × 9 + ${so(X, 2)} × 1 = ${so(X, 2)} × (9 + 1) = ${so(X, 2)} × 10`, k: 10 },
        { e: `${so(X, 2)} × 1001 − ${so(X, 2)}`, g: `${so(X, 2)} × 1001 − ${so(X, 2)} × 1 = ${so(X, 2)} × (1001 − 1) = ${so(X, 2)} × 1000`, k: 1000 },
      ]);
      return vd(`Tính nhanh: ${dang.e}`, [dong([`${dang.e} = ${o(X * dang.k, 2)}`]), viet(2)],
        `Phân tích: viết ${so(X, 2)} = ${so(X, 2)} × 1 rồi đưa thừa số chung ra ngoài: ${dang.g} = ${so(X * dang.k, 2)}.`);
    }
    case 2: {
      const k = pick(r, [3, 4]);
      const a = int(r, 300, 420);
      const delta = int(r, 3, 20);
      const b = a + delta * (k + 1);
      const M = a + delta;
      const nguoi = k === 3 ? 'Ba' : 'Bốn';
      const ten = pick(r, TEN);
      return vd(`${nguoi} bạn trong nhóm có cân nặng trung bình là ${so(a, 1)} kg. Nếu thêm bạn ${ten} nặng ${so(b, 1)} kg vào nhóm thì cân nặng trung bình của cả nhóm là bao nhiêu ki-lô-gam?`,
        dapSo(`${o(M, 1)} kg`),
        `Phân tích: muốn tìm trung bình cộng mới, cần biết tổng mới. Tổng cân nặng ${k} bạn: ${so(a, 1)} × ${k} = ${so(a * k, 1)} (kg). Tổng mới: ${so(a * k, 1)} + ${so(b, 1)} = ${so(a * k + b, 1)} (kg). Trung bình mới: ${so(a * k + b, 1)} : ${k + 1} = ${so(M, 1)} (kg).`);
    }
    case 3: {
      const c = int(r, 5, 25) * 2;
      const tron_ = (c / 2) * (c / 2) * 314;
      const con = c * c * 100 - tron_;
      return vd(`Một tấm bìa hình vuông cạnh ${c} cm. Người ta cắt từ tấm bìa đó ra một hình tròn lớn nhất có thể (như hình bên). Tính diện tích phần bìa còn lại.`, [
        { t: 'row', widths: ['3fr', '2fr'], cols: [[viet(2), chu(`Đáp số: ${o(con, 2)} cm²`)], [svg(svgBia(`${c} cm`), 170)]] },
      ], `Phân tích: hình tròn lớn nhất có đường kính bằng cạnh hình vuông, nên bán kính là ${c} : 2 = ${c / 2} (cm). Diện tích tấm bìa: ${c} × ${c} = ${c * c} (cm²). Diện tích hình tròn: ${c / 2} × ${c / 2} × 3,14 = ${so(tron_, 2)} (cm²). Phần còn lại: ${c * c} − ${so(tron_, 2)} = ${so(con, 2)} (cm²).`);
    }
    case 4: {
      const a = int(r, 6, 45) * 2;
      const b = int(r, 5, 70);
      const S = a + b;
      const T = a / 2 + b;
      return vd(`Hai số có tổng bằng ${S}. Nếu giảm số thứ nhất đi một nửa (giữ nguyên số thứ hai) thì tổng của chúng là ${T}. Tìm hai số đó.`,
        [viet(2), chu(`Đáp số: Số thứ nhất: ${o(a)}; số thứ hai: ${o(b)}`)],
        `Phân tích: tổng giảm đi ${S} − ${T} = ${S - T} chính là một nửa số thứ nhất. Số thứ nhất: ${S - T} × 2 = ${a}. Số thứ hai: ${S} − ${a} = ${b}.`);
    }
    case 5: {
      const m0 = int(r, 2, 30);
      const c = int(r, 2, 3);
      const L = (m0 - 1) * 100 + le0(r, 1, 99);
      const H = (m0 + c - 1) * 100 + le0(r, 1, 99);
      const xs = Array.from({ length: c }, (_, i) => m0 + i);
      const oNhom = `[[N:${xs.join('|')}]]`;
      return vd(`Tìm tất cả các số tự nhiên x, biết: ${so(L, 2)} < x < ${so(H, 2)}.`, [chu(`Các số tự nhiên x là: ${xs.map(() => oNhom).join(';  ')}`)],
        `Phân tích: số tự nhiên lớn hơn ${so(L, 2)} bé nhất là ${m0}; số tự nhiên bé hơn ${so(H, 2)} lớn nhất là ${m0 + c - 1}. Vậy x = ${xs.join('; ')}.`);
    }
    case 6: {
      const { p, q } = tiSo(r, 5);
      const dai = q * int(r, 6, 14);
      const rong = int(r, 8, Math.min(dai - 2, 40));
      const S = dai * rong;
      const muc = pick(r, ['đào ao', 'làm nhà', 'làm sân phơi']);
      const trong = pick(r, ['trồng rau', 'trồng cây ăn quả', 'trồng hoa']);
      const con = (S / q) * (q - p);
      return vd(`Một mảnh đất hình chữ nhật có chiều dài ${dai} m, chiều rộng ${rong} m. Người ta dành ${ps(p, q)} diện tích mảnh đất để ${muc}, phần còn lại để ${trong}. Tính diện tích phần đất ${trong}.`,
        dapSo(`${o(con)} m²`),
        `Phân tích: phần ${trong} chiếm 1 − ${p}/${q} = ${q - p}/${q} diện tích. Diện tích mảnh đất: ${dai} × ${rong} = ${S} (m²). Phần ${trong}: ${S} : ${q} × ${q - p} = ${con} (m²).`);
    }
    default: {
      const X = le0(r, 11, 99);
      const Y = le0(r, 11, 99);
      return vd('Không đặt tính, tính nhanh:', [dong([`a) ${so(X, 1)} : 0,5 = ${o(X * 2, 1)}`, `b) ${so(Y, 1)} : 0,25 = ${o(Y * 4, 1)}`], 2), viet(1)],
        `Phân tích: 0,5 = 1/2 nên chia cho 0,5 tức là nhân với 2; 0,25 = 1/4 nên chia cho 0,25 tức là nhân với 4. a) ${so(X, 1)} × 2 = ${so(X * 2, 1)}; b) ${so(Y, 1)} × 4 = ${so(Y * 4, 1)}.`);
    }
  }
}

/* ─────────── 20 đề ─────────── */

const TEN_C6 = ['diện tích tam giác', 'diện tích hình thang', 'diện tích hình thang với số đo thập phân', 'chu vi hình tròn', 'diện tích hình tròn'];
const TEN_B2 = ['tính bằng cách thuận tiện', 'tìm x'];
const TEN_B3 = ['tìm hai số khi biết tổng và tỉ số', 'tìm hai số khi biết hiệu và tỉ số', 'bài toán mua bán với số thập phân', 'bài toán rút về đơn vị', 'hình chữ nhật (tìm phân số của một số)', 'bài toán nhiều hơn, ít hơn với số thập phân', 'ruộng hình thang và năng suất'];
const TEN_B4 = ['đổi đơn vị đo', 'chu vi và diện tích hình tròn', 'tam giác trong hình chữ nhật', 'diện tích hình thang vuông'];
const TEN_B5 = ['tính sai vì quên dấu phẩy', 'tính nhanh', 'trung bình cộng', 'tấm bìa cắt hình tròn', 'tìm hai số theo tổng', 'số tự nhiên xen giữa hai số thập phân', 'phần diện tích còn lại', 'chia nhẩm cho 0,5 và 0,25'];

function deHk1(n: number): RawPhieu {
  const r = hat(n);
  // Câu nào trùng hẳn (cùng đề bài, cùng lời giải) một câu ở đề trước thì sinh lại.
  const ds = [cau1, cau2, cau3, cau4, cau5, cau6, bai1, bai2, bai3, bai4, bai5].map((f) => rieng(() => f(r, n), (b) => `${b.title}|${b.giai}`));
  return {
    slug: `toan-lop-5-hoc-ki-1-de-${n}`,
    title: `Kiểm tra cuối học kì 1 – Toán lớp 5 – Đề ${n}`,
    description: `Đề cuối kì 1 Toán 5 (40 phút, 10 điểm): trắc nghiệm 6 câu — số thập phân, phân số, đổi đơn vị, nhân chia nhẩm, ${TEN_C6[n % 5]}; tự luận 5 bài — đặt tính với số thập phân, ${TEN_B2[n % 2]}, ${TEN_B3[n % 7]}, ${TEN_B4[n % 4]}, ${TEN_B5[n % 8]}. Có đáp án và lời giải.`,
    mon: 'toan',
    kieu: 'giua-ki',
    head: ['ĐỀ KIỂM TRA CUỐI HỌC KÌ I – MÔN TOÁN LỚP 5', `ĐỀ SỐ ${n} – Thời gian làm bài: 40 phút`, ' 5'],
    phan: { 0: 'PHẦN I. TRẮC NGHIỆM (3 điểm) – Khoanh vào chữ đặt trước câu trả lời đúng.', 6: 'PHẦN II. TỰ LUẬN (7 điểm)' },
    thoiGian: 40,
    bai: ds,
  };
}

export const SO_DE_HK1_L5 = 20;
export const DE_TOAN_HK1_L5: RawPhieu[] = Array.from({ length: SO_DE_HK1_L5 }, (_, i) => deHk1(i + 1));
