// Toán lớp 4 — 5 đề kiểm tra giữa kì 1, nội dung tự soạn (không chép sách, đề in hay tài liệu nào), theo phần đầu
// sách Toán 4 tập 1 — Kết nối tri thức: số có nhiều chữ số (đọc – viết, hàng và lớp, so sánh, làm tròn), biểu thức chứa chữ,
// góc nhọn – góc vuông – góc tù, yến – tạ – tấn, giây – thế kỉ, dm² – m², bài toán ba bước tính.
// Khuôn đề: I. Trắc nghiệm 8 câu × 0,5 điểm; II. Tự luận 4 câu (6 điểm). Số liệu sinh theo hạt giống riêng từng đề
// (cố định, tải lại không đổi); hình có góc vẽ bằng SVG, số góc vuông / nhọn / tù tính từ toạ độ đỉnh.
// 20 đề cuối học kì 1 tự soạn ở de-toan-hk1.ts.

import type { RawBai, RawBlock, RawPhieu } from '../thi-lop-1/kieu';
import { int, rngOf, tron, type R } from '../thi-lop-1/de-toan-them';
import { thu } from '../thi-lop-1/de-toan';
import { S, chu } from '../thi-lop-2/de-toan-hk1';

const sach = (expr: string) => expr.replace(/×|x(?=\s*\d)/g, '*').replace(/:/g, '/').replace(/−|–/g, '-');
/** Tính biểu thức số tự nhiên: + − × : và ngoặc; chia phải hết. */
export function ev(expr: string): number {
  const js = sach(expr);
  if (!/^[\d\s+\-*/()]+$/.test(js)) throw new Error(`Biểu thức lạ: ${expr}`);
  const v = Function(`"use strict";return (${js})`)() as number;
  if (!Number.isInteger(v) || v < 0) throw new Error(`Kết quả không phải số tự nhiên: ${expr} = ${v}`);
  return v;
}
const evR = (expr: string) => Function(`"use strict";return (${sach(expr)})`)() as number;
const dep = (s: string) => s.replace(/ - /g, ' − ').replace(/ \* /g, ' × ');

/** Tìm x để đẳng thức đúng. x ở số hạng / thừa số / số bị chia → giải tuyến tính; x ở số chia → thử dần. */
function giai(eq: string): number {
  const [l, r] = eq.split('=');
  const thay = (s: string, x: number) => s.replace(/\b[xya]\b/g, String(x));
  const dung = (x: number) => {
    try {
      return ev(thay(l, x)) === ev(thay(r, x));
    } catch {
      return false;
    }
  };
  const g = (x: number) => evR(thay(l, x)) - evR(thay(r, x));
  const g0 = g(0);
  const g1 = g(1);
  if (Number.isFinite(g0) && g1 !== g0) {
    const x = Math.round(-g0 / (g1 - g0));
    if (x >= 0 && dung(x)) return x;
  }
  for (let x = 1; x <= 5000; x++) if (dung(x)) return x;
  throw new Error(`Không giải được: ${eq}`);
}
const timX = (eq: string, bien = 'x') => `${dep(eq)}   →   ${bien} = [[N:${giai(eq)}]]`;
const tinh = (e: string) => `${dep(e)} = [[n:${ev(e)}]]`;
/** Đặt tính: + − × theo cột; chia ghi thương (và số dư nếu có). */
const datTinh = (...es: string[]): RawBlock[] => {
  const cot = es.filter((e) => !e.includes(':'));
  const chia = es.filter((e) => e.includes(':'));
  const out: RawBlock[] = [];
  if (cot.length) out.push({ t: 'cols', items: cot.map((e) => `${e.replace('-', '−')} = ${ev(e)}`) });
  if (chia.length)
    out.push({
      t: 'lines',
      cols: 2,
      items: chia.map((e) => {
        const [a, b] = e.split(':').map((x) => Number(x.trim()));
        const q = Math.floor(a / b);
        const r = a % b;
        return `${a} : ${b} = [[n:${q}]]${r ? ` (dư [[n:${r}]])` : ''}`;
      }),
    });
  return out;
};


const can = (ok: boolean) => {
  if (!ok) throw new Error('sinh lại');
};
const mcBlock = (opts: string[], ans: string): RawBlock => ({ t: 'mc', q: '', opts, ans, cols: opts.some((o) => o.length > 24) ? 1 : opts.some((o) => o.length > 12) ? 2 : Math.min(opts.length, 4) });
const mc = (r: R, dung: string, nhieu: string[], cols?: number): RawBlock => {
  const sai = [...new Set(nhieu.filter((x) => x !== dung))].slice(0, 3);
  if (sai.length < 3) throw new Error(`Thiếu nhiễu cho ${dung}`);
  const b = mcBlock(tron(r, [dung, ...sai]), dung);
  return cols && b.t === 'mc' ? { ...b, cols } : b;
};
const ln = (items: string[], cols = 1): RawBlock => ({ t: 'lines', cols, items });
const viet = (dong = 2): RawBlock => ({ t: 'viet', dong });
const loiVan = (dapSo: string[]): RawBlock[] => [viet(2), ln(dapSo)];
const B = (title: string, blocks: RawBlock[], diem?: number): RawBai => ({ title, diem, blocks });
const voiHinh = (trai: RawBlock[], svg: string, w = 220): RawBlock => ({ t: 'row', widths: ['3fr', '2fr'], cols: [trai, [{ t: 'svg', svg, w }]] });

/** 615078 → "615 078" */
const f = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

const DV = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
function docBa(n: number, dau: boolean): string {
  const tr = Math.floor(n / 100);
  const ch = Math.floor(n / 10) % 10;
  const dv = n % 10;
  const out: string[] = [];
  if (tr || !dau) out.push(`${DV[tr]} trăm`);
  if (ch === 0) {
    if (dv && out.length) out.push('linh');
  } else out.push(ch === 1 ? 'mười' : `${DV[ch]} mươi`);
  if (dv) out.push(dv === 5 && ch ? 'lăm' : dv === 1 && ch > 1 ? 'mốt' : dv === 4 && ch > 1 ? 'tư' : DV[dv]);
  return out.join(' ');
}
/** Đọc số từ 1 000 đến 999 999. */
const docSo = (n: number) => {
  const ng = Math.floor(n / 1000);
  const dv = n % 1000;
  const s = `${docBa(ng, true)} nghìn${dv ? ` ${docBa(dv, false)}` : ''}`;
  return s[0].toUpperCase() + s.slice(1);
};
const LA_MA = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];

/* ─────────── Hình có góc ─────────── */

/** Đa giác lồi: vẽ, ghi tên đỉnh và đếm góc vuông / nhọn / tù theo đúng toạ độ. */
function daGiac(P: number[][], ten: string): { svg: string; vuong: number; nhon: number; tu: number } {
  const k = P.length;
  let vuong = 0;
  let nhon = 0;
  let tu = 0;
  for (let i = 0; i < k; i++) {
    const [a, b, c] = [P[(i + k - 1) % k], P[i], P[(i + 1) % k]];
    const u = [a[0] - b[0], a[1] - b[1]];
    const v = [c[0] - b[0], c[1] - b[1]];
    const goc = (Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180) / Math.PI;
    if (Math.abs(goc - 90) < 0.5) vuong++;
    else if (goc < 90) {
      if (goc > 80) throw new Error('góc gần vuông, khó nhìn');
      nhon++;
    } else {
      if (goc < 100) throw new Error('góc gần vuông, khó nhìn');
      tu++;
    }
  }
  const tam = [P.reduce((s, p) => s + p[0], 0) / k, P.reduce((s, p) => s + p[1], 0) / k];
  let s = `<polygon points="${P.map((p) => p.join(',')).join(' ')}" stroke-width="2.5"/>`;
  P.forEach(([x, y], i) => {
    const [dx, dy] = [x - tam[0], y - tam[1]];
    const l = Math.hypot(dx, dy) || 1;
    s += chu(x + (dx / l) * 16, y + (dy / l) * 16, ten[i], 16, true);
  });
  return { svg: S(260, 170, s).replace('viewBox="0 0 260 170"', 'viewBox="-10 -10 280 190"'), vuong, nhon, tu };
}
function hinhGoc(r: R, n: number) {
  return thu(() => {
    const kieu = (n + int(r, 0, 2)) % 3;
    if (kieu === 0) {
      // hình thang vuông: hai góc vuông bên trái
      const x2 = int(r, 120, 200);
      const x3 = int(r, 150, 250);
      can(Math.abs(x3 - x2) > 25);
      return daGiac([[20, 20], [x2, 20], [x3, 150], [20, 150]], 'ABCD');
    }
    if (kieu === 1) {
      // tứ giác bất kì
      return daGiac([[int(r, 10, 60), int(r, 20, 60)], [int(r, 150, 240), int(r, 10, 40)], [int(r, 190, 250), int(r, 120, 160)], [int(r, 20, 90), int(r, 130, 160)]], 'MNPQ');
    }
    // tam giác, có thể có góc vuông
    const vuong = r() < 0.5;
    return daGiac(vuong ? [[30, 20], [30, 150], [int(r, 160, 250), 150]] : [[int(r, 40, 220), 15], [15, 150], [int(r, 200, 255), int(r, 120, 160)]], 'ABC');
  });
}
const moTaGoc = (v: number, nh: number, t: number) => [v && `${v} góc vuông`, nh && `${nh} góc nhọn`, t && `${t} góc tù`].filter(Boolean).join(', ');

/* ─────────── I. Trắc nghiệm ─────────── */

const so6 = (r: R) =>
  thu(() => {
    const x = int(r, 100000, 999999);
    can(String(x).includes('0') && new Set(String(x)).size >= 4);
    return x;
  });

function tn1(r: R): RawBai {
  const x = so6(r);
  const s = String(x);
  const i0 = s.indexOf('0', 1);
  const sai1 = i0 > 0 ? Number(s.slice(0, i0) + s.slice(i0 + 1)) : x + 10;
  const sai2 = Number(s.slice(0, 3) + '0' + s.slice(3));
  const sai3 = Number(s.slice(0, 3) + s.slice(4) + s[3]);
  return B(`Câu 1. Số “${docSo(x)}” viết là:`, [mc(r, f(x), [f(sai1), f(sai2), f(sai3), f(x + 1000)])]);
}

function tn2(r: R, n: number): RawBai {
  const x = so6(r);
  const s = String(x);
  const vt = thu(() => {
    const i = int(r, 0, 4);
    can(s[i] !== '0' && s.indexOf(s[i]) === i && s.lastIndexOf(s[i]) === i);
    return i;
  });
  const c = Number(s[vt]);
  const gt = c * 10 ** (5 - vt);
  if (n % 2) return B(`Câu 2. Giá trị của chữ số ${c} trong số ${f(x)} là:`, [mc(r, f(gt), [0, 1, 2, 3, 4, 5].filter((k) => k !== 5 - vt).map((k) => f(c * 10 ** k)))]);
  const HANG = ['hàng trăm nghìn', 'hàng chục nghìn', 'hàng nghìn', 'hàng trăm', 'hàng chục', 'hàng đơn vị'];
  const lop = (i: number) => (i < 3 ? 'lớp nghìn' : 'lớp đơn vị');
  const g = (i: number) => `${HANG[i][0].toUpperCase()}${HANG[i].slice(1)}, ${lop(i)}`;
  return B(`Câu 2. Chữ số ${c} trong số ${f(x)} thuộc hàng nào, lớp nào?`, [mc(r, g(vt), [0, 1, 2, 3, 4, 5].filter((i) => i !== vt).map(g).concat(`${HANG[vt][0].toUpperCase()}${HANG[vt].slice(1)}, ${vt < 3 ? 'lớp đơn vị' : 'lớp nghìn'}`))]);
}

function tn3(r: R, n: number): RawBai {
  const goc = so6(r);
  const s = String(goc);
  // bốn số cùng chữ số đầu, đổi chỗ vài chữ số → phải so sánh từng hàng
  const ds = thu(() => {
    const xs = [goc, Number(s[0] + s[2] + s[1] + s.slice(3)), Number(s.slice(0, 2) + s[3] + s[2] + s.slice(4)), Number(s.slice(0, 3) + s[4] + s[3] + s[5])];
    can(new Set(xs).size === 4 && xs.every((x) => x >= 100000));
    return xs;
  });
  const lon = n % 2 === 0;
  const ans = lon ? Math.max(...ds) : Math.min(...ds);
  return B(`Câu 3. Số ${lon ? 'lớn' : 'bé'} nhất trong các số ${ds.map(f).join('; ')} là:`, [mcBlock(ds.map(f), f(ans))]);
}

function tn4(r: R, n: number): RawBai {
  const x = thu(() => {
    const x = int(r, 120000, 980000);
    can(Math.floor(x / 10000) % 10 !== 5 && Math.floor(x / 1000) % 10 !== 5);
    return x;
  });
  if (n % 2) {
    const t = Math.round(x / 100000) * 100000;
    return B(`Câu 4. Làm tròn số ${f(x)} đến hàng trăm nghìn ta được số:`, [mc(r, f(t), [f(Math.floor(x / 100000) * 100000 === t ? t + 100000 : t - 100000), f(Math.round(x / 10000) * 10000), f(Math.round(x / 1000) * 1000), f(t + 10000)])]);
  }
  const t = Math.round(x / 10000) * 10000;
  return B(`Câu 4. Làm tròn số ${f(x)} đến hàng chục nghìn ta được số:`, [mc(r, f(t), [f(Math.floor(x / 10000) * 10000 === t ? t + 10000 : t - 10000), f(Math.round(x / 100000) * 100000), f(Math.round(x / 1000) * 1000), f(t + 1000)])]);
}

function tn5(r: R, n: number): RawBai {
  switch (n % 3) {
    case 0: {
      const a = int(r, 2, 9);
      const b = int(r, 12, 95);
      return B(`Câu 5. ${a} tấn ${b} kg = … kg. Số thích hợp điền vào chỗ chấm là:`, [mc(r, String(a * 1000 + b), [String(a * 100 + b), String(a * 10000 + b), `${a}${b}`, String(a * 1000 + b * 10)])]);
    }
    case 1: {
      const a = int(r, 2, 9);
      const b = int(r, 1, 9);
      return B(`Câu 5. ${a} tạ ${b} yến = … kg. Số thích hợp điền vào chỗ chấm là:`, [mc(r, String(a * 100 + b * 10), [String(a * 10 + b), String(a * 100 + b), String(a * 1000 + b * 10), String(a * 100 + b * 100)])]);
    }
    default: {
      const a = int(r, 2, 8);
      const b = int(r, 11, 59);
      return B(`Câu 5. ${a} phút ${b} giây = … giây. Số thích hợp điền vào chỗ chấm là:`, [mc(r, String(a * 60 + b), [String(a * 100 + b), String(a + b), String(a * 60 + b + 60), String(a * 60)])]);
    }
  }
}

function tn6(r: R, n: number): RawBai {
  if (n % 2) {
    const nam = int(r, 11, 20) * 100 + int(r, 1, 99);
    const tk = Math.floor((nam - 1) / 100) + 1;
    return B(`Câu 6. Năm ${nam} thuộc thế kỉ nào?`, [mc(r, LA_MA[tk], [LA_MA[tk - 1], LA_MA[tk + 1], LA_MA[tk - 2], LA_MA[tk + 2]].filter(Boolean))]);
  }
  const a = int(r, 2, 9);
  const b = int(r, 11, 80);
  return B(`Câu 6. ${a} m² ${b} dm² = … dm². Số thích hợp điền vào chỗ chấm là:`, [mc(r, String(a * 100 + b), [String(a * 10 + b), String(a * 1000 + b), String(a * 100 + b + 100), String(a * 100 - b)])]);
}

function tn7(r: R): RawBai {
  const [m, a, c] = thu(() => {
    const m = int(r, 105, 480);
    const c = int(r, 3, 9);
    const a = int(r, 1200, 9500);
    can(a > m * c + 100);
    return [m, a, c];
  });
  const tru = r() < 0.5;
  const e = tru ? `${a} - ${m} × ${c}` : `${a} + ${m} × ${c}`;
  const v = ev(e);
  const sai = tru ? (a - m) * c : (a + m) * c;
  return B(`Câu 7. Với m = ${m}, giá trị của biểu thức ${a} ${tru ? '−' : '+'} m × ${c} là:`, [mc(r, String(v), [String(sai), String(v + 10), String(tru ? a - m - c : a + m + c), String(v - 100)])]);
}

function tn8(r: R, n: number): RawBai {
  const h = hinhGoc(r, n);
  const ten = h.svg.includes('>D<') ? 'Tứ giác ABCD' : h.svg.includes('>Q<') ? 'Tứ giác MNPQ' : 'Tam giác ABC';
  const dung = moTaGoc(h.vuong, h.nhon, h.tu);
  const k = h.vuong + h.nhon + h.tu;
  const sai = thu(() => {
    const xs = new Set<string>();
    for (let v = 0; v <= k; v++)
      for (let nh = 0; nh <= k - v; nh++) {
        // nhiễu hợp lí: tam giác có ít nhất 1 góc nhọn, không quá 1 góc vuông; tứ giác không có đúng 3 góc vuông, không có 4 góc nhọn
        const coThat = k === 3 ? nh >= 1 && v <= 1 : v !== 3 && nh <= 3 && !(v === 4 && nh) && !(v === 2 && nh === 2);
        if (coThat) xs.add(moTaGoc(v, nh, k - v - nh));
      }
    xs.delete(dung);
    const ds = tron(r, [...xs]).filter((x) => x);
    can(ds.length >= 3);
    return ds;
  });
  return B(`Câu 8. ${ten} ở hình bên có:`, [voiHinh([mc(r, dung, sai, 1)], h.svg, 210)]);
}

/* ─────────── II. Tự luận ─────────── */

function tl1(r: R): RawBai {
  const [a, b] = thu(() => {
    const a = int(r, 105000, 780000);
    const b = int(r, 10500, 199999);
    can(a + b < 1000000 && (a % 10) + (b % 10) >= 10);
    return [a, b];
  });
  const [c, d] = thu(() => {
    const c = int(r, 300000, 990000);
    const d = int(r, 25000, c - 10000);
    can(c % 100 < d % 100);
    return [c, d];
  });
  return B('Câu 1 (1 điểm). Đặt tính rồi tính:', datTinh(`${a} + ${b}`, `${c} - ${d}`), 1);
}

function tl2(r: R): RawBai {
  const e = thu(() => {
    const k = int(r, 3, 9);
    const q = int(r, 120, 980);
    const a = int(r, 1100, 8000);
    const c = int(r, 2, 6);
    const e = `${k * q} : ${k} + ${a} × ${c}`;
    can(ev(e) < 100000);
    return e;
  });
  const [x, s] = [int(r, 10500, 60000), int(r, 1200, 30000)];
  const tru = r() < 0.5;
  const eq = tru ? `${x + s} - x = ${s}` : `x + ${s} = ${x + s}`;
  return B('Câu 2 (2 điểm)', [ln(['a) Tính giá trị của biểu thức: ' + tinh(e), 'b) Tìm x, biết: ' + timX(eq)])], 2);
}

function tl3(r: R, n: number): RawBai {
  const [a, b, c] = thu(() => {
    const a = int(r, 3, 9);
    const b = int(r, 25, 60);
    const c = int(r, 2, 9);
    can(c < a);
    return [a, b, c];
  });
  const MAU = [
    [`Một cửa hàng có ${a} bao gạo, mỗi bao nặng ${b} kg. Cửa hàng đã bán ${c} bao. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam gạo?`, `[[n:${(a - c) * b}]] kg gạo`],
    [`Một xe chở ${a} thùng sách, mỗi thùng có ${b} quyển. Người ta chuyển xuống ${c} thùng rồi chất thêm lên xe ${c * 2} thùng như thế. Hỏi lúc này trên xe có bao nhiêu quyển sách?`, `[[n:${(a + c) * b}]] quyển sách`],
    [`Có ${a * c} học sinh xếp đều thành ${c} hàng. Mỗi bạn được phát ${b} tờ giấy màu. Hỏi một hàng được phát bao nhiêu tờ giấy màu?`, `[[n:${a * b}]] tờ giấy màu`],
  ][n % 3];
  return B(`Câu 3 (2 điểm). ${MAU[0]}`, loiVan([`Đáp số: ${MAU[1]}`]), 2);
}

function tl4(r: R, n: number): RawBai {
  const rong = int(r, 6, 18);
  const dai = rong * int(r, 2, 4);
  if (n % 2) return B(`Câu 4 (1 điểm). Một mảnh vườn hình chữ nhật có chiều rộng ${rong} m, chiều dài gấp ${dai / rong} lần chiều rộng. Tính chu vi và diện tích mảnh vườn đó.`, loiVan([`Đáp số: Chu vi [[n:${(dai + rong) * 2}]] m;  Diện tích [[n:${dai * rong}]] m²`]), 1);
  const a = int(r, 3, 9);
  return B(`Câu 4 (1 điểm). Một tấm bìa hình vuông cạnh ${a} dm. Tính diện tích tấm bìa đó theo đề-xi-mét vuông và theo xăng-ti-mét vuông.`, loiVan([`Đáp số: [[n:${a * a}]] dm² = [[n:${a * a * 100}]] cm²`]), 1);
}

/* ─────────── Lắp đề ─────────── */

function deGk(n: number): RawPhieu {
  const r = rngOf(n * 155921 + 53);
  const tn = [tn1(r), tn2(r, n), tn3(r, n), tn4(r, n), tn5(r, n), tn6(r, n), tn7(r), tn8(r, n)];
  const tl = [tl1(r), tl2(r), tl3(r, n), tl4(r, n)];
  return {
    slug: `toan-lop-4-giua-ki-1-de-${n}`,
    title: `Đề kiểm tra giữa kì 1 – Toán lớp 4 – Đề ${n}`,
    description: 'Đọc – viết số có sáu chữ số, hàng và lớp, so sánh, làm tròn số, đổi đơn vị khối lượng – thời gian – diện tích, thế kỉ, biểu thức chứa chữ, góc nhọn – vuông – tù, đặt tính, tìm x, bài toán.',
    mon: 'toan',
    kieu: 'giua-ki',
    head: ['ĐỀ KIỂM TRA GIỮA HỌC KÌ I – TOÁN 4', `ĐỀ SỐ ${n}`, ' 4'],
    thoiGian: 40,
    phan: { 0: 'I. Trắc nghiệm (4 điểm)', [tn.length]: 'II. Tự luận (6 điểm)' },
    bai: [...tn.map((b) => ({ ...b, diem: 0.5 })), ...tl],
  };
}

export const DE_GK4: RawPhieu[] = Array.from({ length: 5 }, (_, i) => deGk(i + 1));
