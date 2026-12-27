// Toán lớp 3 — 5 đề kiểm tra giữa kì 1, nội dung tự soạn (không chép sách, đề in hay tài liệu nào), theo phần đầu
// sách Toán 3 tập 1 — Kết nối tri thức: ôn tập số đến 1000, cộng – trừ có nhớ, tìm thành phần phép tính, bảng nhân –
// bảng chia 2 … 9, một phần mấy, trung điểm, hình tròn (tâm, bán kính, đường kính), đường gấp khúc.
// Khuôn đề: Phần I trắc nghiệm 6 câu × 0,5 điểm; Phần II tự luận 6 bài (7 điểm). Số liệu sinh theo hạt giống riêng
// từng đề (cố định, tải lại không đổi); hình vẽ bằng SVG ngay trong file. Phép tính tự tính bằng ev().
// 20 đề cuối học kì 1 tự soạn ở de-toan-hk1.ts (dùng lại ev()).

import type { RawBai, RawBlock, RawPhieu } from '../thi-lop-1/kieu';
import { int, pick, rngOf, tron, type R } from '../thi-lop-1/de-toan-them';
import { thu } from '../thi-lop-1/de-toan';
import { S, cham, chu, doan, gapKhuc } from '../thi-lop-2/de-toan-hk1';

/** Tính biểu thức lớp 3: + − × : và ngoặc; chia phải hết. */
export function ev(expr: string): number {
  const js = expr.replace(/×|x(?=\s*\d)/g, '*').replace(/:/g, '/').replace(/−|–/g, '-');
  if (!/^[\d\s+\-*/()]+$/.test(js)) throw new Error(`Biểu thức lạ: ${expr}`);
  const v = Function(`"use strict";return (${js})`)() as number;
  if (!Number.isInteger(v) || v < 0) throw new Error(`Kết quả không phải số tự nhiên: ${expr} = ${v}`);
  return v;
}
const dep = (s: string) => s.replace(/ - /g, ' − ').replace(/ \* /g, ' × ');

/** Tìm số ở "x" (0…2000) để đẳng thức đúng; hỗ trợ "(dư r)". */
function giai(eq: string): number {
  const du = /\(dư (\d+)\)/.exec(eq);
  const e = eq.replace(/\(dư \d+\)/, '').trim();
  const [l, r] = e.split('=');
  for (let x = 0; x <= 2000; x++) {
    const thay = (s: string) => s.replace(/\b[xya]\b/g, String(x));
    try {
      if (du) {
        // a : b = q (dư r) → kiểm a = b × q + r, r < b
        const m = /^\s*(.+?)\s*:\s*(.+?)\s*$/.exec(thay(l))!;
        const a = ev(m[1]);
        const b = ev(m[2]);
        const q = ev(thay(r));
        if (b > 0 && a === b * q + Number(du[1]) && Number(du[1]) < b) return x;
      } else if (ev(thay(l)) === ev(thay(r))) return x;
    } catch {
      /* chia không hết / âm → thử tiếp */
    }
  }
  throw new Error(`Không giải được: ${eq}`);
}
const timX = (eq: string, bien = 'x') => `${dep(eq)}   →   ${bien} = [[N:${giai(eq)}]]`;
const tinh = (e: string) => `${dep(e)} = [[n:${ev(e)}]]`;
/** Đặt tính: + − × theo cột; chia ghi thương (và số dư nếu có). */
const datTinh = (...es: string[]): RawBlock[] => {
  const cot = es.filter((e) => !e.includes(':'));
  const chia = es.filter((e) => e.includes(':'));
  const out: RawBlock[] = [];
  if (cot.length) out.push({ t: 'cols', items: cot.map((e) => `${e.replace('-', '−')} = ${ev(e.replace('×', '*'))}`) });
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

const mcBlock = (q: string, opts: string[], ans: string): RawBlock => ({ t: 'mc', q, opts, ans, cols: opts.some((o) => o.length > 24) ? 1 : opts.some((o) => o.length > 12) ? 2 : Math.min(opts.length, 4) });
/** Trắc nghiệm: đáp án + 3 nhiễu khác nhau, xáo thứ tự. */
const mc = (r: R, dung: string, nhieu: string[], cols?: number): RawBlock => {
  const sai = [...new Set(nhieu.filter((x) => x !== dung))].slice(0, 3);
  if (sai.length < 3) throw new Error(`Thiếu nhiễu cho ${dung}`);
  const b = mcBlock('', tron(r, [dung, ...sai]), dung);
  return cols && b.t === 'mc' ? { ...b, cols } : b;
};
const ln = (items: string[], cols = 1): RawBlock => ({ t: 'lines', cols, items });
const viet = (dong = 2): RawBlock => ({ t: 'viet', dong });
const loiVan = (dapSo: string[]): RawBlock[] => [viet(2), ln(dapSo)];
const B = (title: string, blocks: RawBlock[], diem?: number): RawBai => ({ title, diem, blocks });
const voiHinh = (trai: RawBlock[], svg: string, w = 220): RawBlock => ({ t: 'row', widths: ['3fr', '2fr'], cols: [trai, [{ t: 'svg', svg, w }]] });
/** Viết phép tính vào 3 ô: a × b = c (hai thừa số đổi chỗ vẫn đúng). */
const oPhepTinh = (a: number, b: number, donVi: string) => `[[N:${a}|${b}]] × [[N:${b}|${a}]] = [[N:${a * b}]] (${donVi})`;
const can = (ok: boolean) => {
  if (!ok) throw new Error('sinh lại');
};

/* ─────────── Hình SVG ─────────── */

/** Đoạn thẳng AC có trung điểm B. */
function hinhTrungDiem(ten: string[]): string {
  let s = doan(20, 40, 280, 40, 2.5);
  [20, 150, 280].forEach((x, i) => (s += cham(x, 40) + chu(x, 64, ten[i], 17, true)));
  return S(300, 80, s);
}
/** Hình tròn tâm O, có một bán kính và một đường kính, nhãn theo `ten` = [tâm, đầu bán kính, hai đầu đường kính]. */
function hinhTron(ten: string[]): string {
  const c = 90;
  const R0 = 70;
  const goc = (d: number) => [c + R0 * Math.cos((d * Math.PI) / 180), c - R0 * Math.sin((d * Math.PI) / 180)];
  const [ax, ay] = goc(70);
  const [bx, by] = goc(200);
  const [dx, dy] = goc(20);
  let s = `<circle cx="${c}" cy="${c}" r="${R0}" stroke-width="2.5"/>`;
  s += doan(c, c, ax, ay) + doan(bx, by, dx, dy);
  s += cham(c, c) + chu(c - 4, c + 16, ten[0], 16, true);
  s += cham(ax, ay) + chu(ax + 6, ay - 12, ten[1], 16, true);
  s += cham(bx, by) + chu(bx - 14, by + 4, ten[2], 16, true);
  s += cham(dx, dy) + chu(dx + 14, dy - 4, ten[3], 16, true);
  return S(190, 180, s);
}
/** Các hình tròn nhỏ xếp thành hàng (để tìm một phần mấy). */
function hinhChamTron(tong: number, moiHang: number): string {
  const hang = Math.ceil(tong / moiHang);
  let s = '';
  for (let i = 0; i < tong; i++) {
    const x = 22 + (i % moiHang) * 34;
    const y = 22 + Math.floor(i / moiHang) * 34;
    s += `<circle cx="${x}" cy="${y}" r="12" fill="#fde68a" stroke-width="2"/>`;
  }
  return S(22 * 2 + (moiHang - 1) * 34, 22 * 2 + (hang - 1) * 34, s);
}

/* ─────────── Phần I. Trắc nghiệm ─────────── */

const bangNhan = (r: R) => [int(r, 3, 9), int(r, 3, 9)] as const;

function tn1(r: R, n: number): RawBai {
  const [a, b] = bangNhan(r);
  if (n % 2) return B(`Câu 1. Tích của ${a} và ${b} là:`, [mc(r, String(a * b), [String(a + b), String(a * b + a), String(a * b - b), String(a * (b + 1))])]);
  return B(`Câu 1. Thương của ${a * b} và ${a} là:`, [mc(r, String(b), [String(b + 1), String(b - 1), String(a * b - a), String(a)])]);
}

function tn2(r: R, n: number): RawBai {
  switch (n % 3) {
    case 0: {
      const [h, t] = thu(() => {
        const h = int(r, 105, 480);
        const t = int(r, 108, 499);
        can(h + t <= 999 && (h % 10) + (t % 10) >= 10);
        return [h, t];
      });
      return B(`Câu 2. Biết hiệu là ${h}, số trừ là ${t}. Số bị trừ là:`, [mc(r, String(h + t), [String(Math.abs(t - h)), String(h + t - 100), String(h + t + 10), String(h + t - 10)])]);
    }
    case 1: {
      const [a, b] = bangNhan(r);
      return B(`Câu 2. Biết thương là ${a}, số chia là ${b}. Số bị chia là:`, [mc(r, String(a * b), [String(a + b), String(a * b - b), String(a * b + a), String(a * (b - 1))])]);
    }
    default: {
      const [a, b] = bangNhan(r);
      return B(`Câu 2. Biết thừa số thứ nhất là ${a}, tích là ${a * b}. Thừa số thứ hai là:`, [mc(r, String(b), [String(b + 1), String(b - 1), String(a * b - a), String(b + 2)])]);
    }
  }
}

function tn3(r: R, n: number): RawBai {
  const k = int(r, 3, 9);
  const giam = n % 2 === 0;
  const day = Array.from({ length: 10 }, (_, i) => k * (giam ? 10 - i : i + 1));
  const an = [4, 5, 6, 7];
  const hien = day.map((x, i) => (an.includes(i) ? '...' : String(x))).join(', ');
  const dung = an.map((i) => day[i]).join(', ');
  const s1 = an.map((i) => day[i] + (giam ? -1 : 1)).join(', ');
  const s2 = an.map((i, j) => day[3] + (giam ? -1 : 1) * (j + 1) * (k - 1)).join(', ');
  const s3 = an.map((i, j) => day[3] + (giam ? -1 : 1) * (j + 1) * (k + 1)).join(', ');
  return B(`Câu 3. Cho dãy số: ${hien}. Các số thích hợp điền vào chỗ chấm lần lượt là:`, [mc(r, dung, [s1, s2, s3, an.map((i) => day[i] + 2).join(', ')])]);
}

function tn4(r: R, n: number): RawBai {
  const ten = tron(r, ['A', 'B', 'C', 'M', 'N', 'O', 'P', 'I', 'K']);
  switch (n % 3) {
    case 0: {
      const d = int(r, 6, 24) * 2;
      return B(`Câu 4. Điểm ${ten[1]} là trung điểm của đoạn thẳng ${ten[0]}${ten[2]}. Đoạn thẳng ${ten[0]}${ten[2]} dài ${d} cm. Độ dài đoạn thẳng ${ten[0]}${ten[1]} là:`, [
        voiHinh([mc(r, `${d / 2} cm`, [`${d} cm`, `${d * 2} cm`, `${d / 2 + 2} cm`, `${d - 2} cm`], 2)], hinhTrungDiem(ten.slice(0, 3)), 240),
      ]);
    }
    case 1: {
      const [O, A, Bn, C] = ten;
      const dung = `${O}, ${O}${A}, ${Bn}${C}`;
      return B('Câu 4. Tâm, một bán kính và một đường kính của hình tròn bên lần lượt là:', [
        voiHinh([mc(r, dung, [`${A}, ${O}${A}, ${Bn}${C}`, `${O}, ${Bn}${C}, ${O}${A}`, `${O}, ${A}${Bn}, ${O}${C}`, `${Bn}, ${O}${Bn}, ${A}${C}`], 1)], hinhTron([O, A, Bn, C]), 170),
      ]);
    }
    default: {
      const bk = int(r, 3, 9);
      const dk = n % 2 === 0;
      return B(dk ? `Câu 4. Hình tròn có bán kính ${bk} cm. Đường kính của hình tròn đó là:` : `Câu 4. Hình tròn có đường kính ${bk * 2} cm. Bán kính của hình tròn đó là:`, [
        mc(r, dk ? `${bk * 2} cm` : `${bk} cm`, dk ? [`${bk} cm`, `${bk + 2} cm`, `${bk * 3} cm`, `${bk * 2 + 1} cm`] : [`${bk * 2} cm`, `${bk * 4} cm`, `${bk + 2} cm`, `${bk - 1} cm`]),
      ]);
    }
  }
}

function tn5(r: R): RawBai {
  const [k, x] = bangNhan(r);
  const v = k * x;
  const [a, b, c] = thu(() => {
    const a = int(r, 40, 300);
    const c = int(r, 10, 90);
    const b = v + c - a;
    can(b >= 10 && a !== c);
    return [a, b, c];
  });
  const ds = [x, x - 1, x + 1, x + 2].filter((y) => y > 0);
  return B(`Câu 5. Số?   ? × ${k} = ${a} + ${b} − ${c}`, [mc(r, String(x), ds.map(String).concat(String(x + 3)))]);
}

function tn6(r: R, n: number): RawBai {
  const [a, b] = thu(() => {
    const p = bangNhan(r);
    can(p[0] !== p[1]);
    return p;
  });
  const MAU: [string, string][] = [
    [`Mỗi hộp bút có ${a} chiếc bút chì. ${b} hộp như thế có số bút chì là:`, 'chiếc'],
    [`Mỗi bậc cầu thang cao ${a} dm. Đi lên ${b} bậc thì lên cao được:`, 'dm'],
    [`Mỗi chuyến đò chở được ${a} người. ${b} chuyến đò như thế chở được:`, 'người'],
    [`Một viên gạch dài ${a} dm. Xếp ${b} viên gạch thẳng hàng, nối tiếp nhau thì được hàng gạch dài:`, 'dm'],
  ];
  const [q, dv] = MAU[n % MAU.length];
  return B(`Câu 6. ${q}`, [mc(r, `${a} × ${b} = ${a * b} (${dv})`, [`${a} + ${b} = ${a + b} (${dv})`, `${a} × ${a} = ${a * a} (${dv})`, `${b} × ${b} = ${b * b} (${dv})`, `${a} × ${b + 1} = ${a * (b + 1)} (${dv})`])]);
}

/* ─────────── Phần II. Tự luận ─────────── */

function bai1(r: R): RawBai {
  const es: string[] = [];
  const thay = new Set<string>();
  while (es.length < 8) {
    const [a, b] = bangNhan(r);
    const e = es.length % 4 < 2 ? `${a} * ${b}` : `${a * b} : ${a}`;
    if (!thay.has(e)) {
      thay.add(e);
      es.push(e);
    }
  }
  return B('Bài 1. Tính nhẩm', [ln(es.map(tinh), 4)], 1);
}

function bai2(r: R): RawBai {
  const [a, b] = thu(() => {
    const a = int(r, 105, 788);
    const b = int(r, 12, 999 - a);
    can((a % 10) + (b % 10) >= 10 && a + b <= 999);
    return [a, b];
  });
  const [c, d] = thu(() => {
    const c = int(r, 300, 980);
    const d = int(r, 105, c - 20);
    can(c % 10 < d % 10 || Math.floor(c / 10) % 10 < Math.floor(d / 10) % 10);
    return [c, d];
  });
  return B('Bài 2. Đặt tính rồi tính', datTinh(`${a} + ${b}`, `${c} - ${d}`), 1);
}

function bai3(r: R): RawBai {
  const [k, x] = bangNhan(r);
  const [p, q] = bangNhan(r);
  const y = int(r, 120, 600);
  const s = int(r, 100, 380);
  const z = int(r, 200, 900);
  const t = int(r, 105, z - 10);
  const eqs = [`${k} × x = ${k * x}`, `x + ${s} = ${y + s}`, `${p * q} : x = ${q}`, `${z} - x = ${z - t}`];
  return B('Bài 3. Tìm x:', [ln(tron(r, eqs).map((e) => timX(e)), 2)], 1);
}

function bai4(r: R): RawBai {
  const a = int(r, 3, 9);
  const k = int(r, 3, 5);
  const svg = gapKhuc(Array(k).fill(a), Array.from({ length: k + 1 }, (_, i) => i % 2 === 0), 'cm');
  const ten = 'ABCDEF'.slice(0, k + 1);
  return B(`Bài 4. Viết phép tính thích hợp. Các đoạn thẳng của đường gấp khúc ${ten} đều dài ${a} cm. Độ dài đường gấp khúc ${ten} là:`, [voiHinh([ln([oPhepTinh(a, k, 'cm')])], svg, 260)], 1);
}

function bai5(r: R): RawBai {
  const [p, q] = pick(r, [[2, 3], [2, 5], [3, 4], [2, 4], [3, 6], [2, 6]] as const);
  const g = (x: number, y: number): number => (y ? g(y, x % y) : x);
  const bcnn = (p * q) / g(p, q);
  const tong = bcnn * int(r, 1, Math.max(1, Math.floor(24 / bcnn)));
  const moiHang = tong % 6 === 0 ? 6 : tong % 4 === 0 ? 4 : tong % 5 === 0 ? 5 : 3;
  return B('Bài 5. Số?', [voiHinh([ln([`1/${p} số quả bóng là [[n:${tong / p}]] quả bóng`, `1/${q} số quả bóng là [[n:${tong / q}]] quả bóng`])], hinhChamTron(tong, moiHang), 200)], 1);
}

function bai6(r: R, n: number): RawBai {
  const [a, b] = bangNhan(r);
  const k = int(r, 2, 4);
  const tong = a * b * k;
  const MAU = [
    [`Mỗi ngày Hoa đọc ${b} trang truyện, mỗi trang mất ${a} phút.`, `a) Mỗi ngày Hoa đọc truyện hết bao nhiêu phút?`, 'phút'],
    [`Một luống rau có ${b} hàng, mỗi hàng trồng ${a} cây.`, 'a) Luống rau có bao nhiêu cây?', 'cây'],
    [`Mỗi hộp có ${a} cái bánh, mỗi thùng xếp ${b} hộp.`, 'a) Một thùng có bao nhiêu cái bánh?', 'cái bánh'],
  ][n % 3];
  const hoiB = [
    `b) Cả tuần Hoa dành ${tong} phút để đọc truyện, mỗi ngày đọc như trên. Hỏi Hoa đã đọc truyện trong mấy ngày?`,
    `b) Bác nông dân có ${tong} cây giống thì trồng được mấy luống như thế?`,
    `b) Có ${tong} cái bánh thì xếp được mấy thùng như thế?`,
  ][n % 3];
  return B(`Bài 6. ${MAU[0]} ${MAU[1]} ${hoiB}`, loiVan([`a) Đáp số: [[n:${a * b}]] ${MAU[2]}`, `b) Đáp số: [[n:${k}]] ${['ngày', 'luống', 'thùng'][n % 3]}`]), 2);
}

/* ─────────── Lắp đề ─────────── */

function deGk(n: number): RawPhieu {
  const r = rngOf(n * 130363 + 77);
  const tn = [tn1(r, n), tn2(r, n), tn3(r, n), tn4(r, n), tn5(r), tn6(r, n)];
  const tl = [bai1(r), bai2(r), bai3(r), bai4(r), bai5(r), bai6(r, n)];
  return {
    slug: `toan-lop-3-giua-ki-1-de-${n}`,
    title: `Đề kiểm tra giữa kì 1 – Toán lớp 3 – Đề ${n}`,
    description: 'Bảng nhân – bảng chia, thành phần phép tính, dãy số, trung điểm – hình tròn, đặt tính, tìm x, đường gấp khúc, một phần mấy, bài toán hai bước.',
    mon: 'toan',
    kieu: 'giua-ki',
    head: ['ĐỀ KIỂM TRA GIỮA KÌ I (Sách kết nối tri thức)', `ĐỀ SỐ ${n}`, ' 3'],
    thoiGian: 40,
    phan: { 0: 'Phần I. Trắc nghiệm (3 điểm)', [tn.length]: 'Phần II. Tự luận (7 điểm)' },
    bai: [...tn.map((b) => ({ ...b, diem: 0.5 })), ...tl],
  };
}

export const DE_GK3: RawPhieu[] = Array.from({ length: 5 }, (_, i) => deGk(i + 1));
