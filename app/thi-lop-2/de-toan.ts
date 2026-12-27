// Toán lớp 2 — 5 đề giữa kì 1, nội dung tự soạn (không chép sách, đề in hay tài liệu nào), theo phần đầu
// sách Toán 2 tập 1 — Kết nối tri thức: ôn tập các số đến 100 (đọc – viết, cấu tạo, so sánh, liền trước – liền sau,
// số tròn chục), số hạng – tổng, số bị trừ – số trừ – hiệu, bài toán nhiều hơn – ít hơn, đề-xi-mét, ki-lô-gam, lít,
// phép cộng – phép trừ trong phạm vi 100, đếm hình.
// Khuôn đề quen thuộc của đề ôn giữa kì lớp 2: 10 câu × 1 điểm, phần lớn là điền số / điền dấu, có một câu chọn đáp án.
// Số liệu sinh theo hạt giống riêng từng đề (cố định, tải lại không đổi); hình đếm vẽ bằng SVG, đáp án tính theo cách dựng hình.
// 20 đề cuối học kì 1 tự soạn ở de-toan-hk1.ts.

import { cmp, kq } from '../thi-lop-1/giai';
import type { RawBai, RawBlock, RawPhieu } from '../thi-lop-1/kieu';
import { int, pick, rngOf, tron, type R } from '../thi-lop-1/de-toan-them';
import { m, thu } from '../thi-lop-1/de-toan';
import { tamGiacQuat, tuGiacDai } from './de-toan-hk1';

const can = (ok: boolean) => {
  if (!ok) throw new Error('sinh lại');
};
/** "74 - 38" → "74 − 38 = [[n:36]]" */
const tinh = (e: string) => `${m(e)} = [[n:${kq(e)}]]`;
/** So sánh có đơn vị: "37kg + 4kg ? 40kg" (đơn vị chỉ để hiện). */
const ss = (item: string) => {
  const bo = item.replace(/\s*(kg|cm|dm|l)\b/g, '');
  const [a, b] = bo.split('?');
  const x = kq(a);
  const y = kq(b);
  const [l, r] = item.split('?');
  return `${m(l.trim())} [[C:${x === y ? '=' : x < y ? '<' : '>'}]] ${m(r.trim())}`;
};
const mc = (r: R, dung: string, nhieu: string[]): RawBlock => {
  const sai = [...new Set(nhieu.filter((x) => x !== dung))].slice(0, 3);
  if (sai.length < 3) throw new Error(`Thiếu nhiễu cho ${dung}`);
  const opts = tron(r, [dung, ...sai]);
  return { t: 'mc', opts, ans: dung, cols: opts.some((o) => o.length > 18) ? 2 : 4 };
};
const ln = (items: string[], cols = 1): RawBlock => ({ t: 'lines', cols, items });
const B = (title: string, blocks: RawBlock[]): RawBai => ({ title: m(title), diem: 1, blocks });
const voiHinh = (trai: RawBlock[], svg: string, w = 220): RawBlock => ({ t: 'row', widths: ['3fr', '2fr'], cols: [trai, [{ t: 'svg', svg, w }]] });

/* ─────────── Số liệu ─────────── */

/** Cộng hai số có hai chữ số, tổng ≤ 99; `nho` = có nhớ hay không. */
const cong = (r: R, nho: boolean) =>
  thu(() => {
    const a = int(r, 12, 79);
    const b = int(r, 11, 99 - a);
    can((a % 10) + (b % 10) >= 10 === nho && a + b <= 99);
    return [a, b] as const;
  });
const tru = (r: R, nho: boolean) =>
  thu(() => {
    const a = int(r, 31, 98);
    const b = int(r, 11, a - 10);
    can(a % 10 < b % 10 === nho);
    return [a, b] as const;
  });

const DV = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
/** Đọc số có hai chữ số; `phu` = cách đọc khác cũng chấm đúng (tư/bốn, mốt/một, lăm/năm). */
function docSo(x: number): { chinh: string; phu: string[] } {
  const c = Math.floor(x / 10);
  const d = x % 10;
  const dau = c === 1 ? 'mười' : `${DV[c]} mươi`;
  if (d === 0) return { chinh: dau, phu: [] };
  const cuoi = d === 5 ? 'lăm' : d === 1 && c > 1 ? 'mốt' : d === 4 && c > 1 ? 'tư' : DV[d];
  const khac = d === 4 && c > 1 ? ['bốn'] : d === 1 && c > 1 ? ['một'] : [];
  return { chinh: `${dau} ${cuoi}`, phu: khac.map((k) => `${dau} ${k}`) };
}
const vietHoa = (s: string) => s[0].toUpperCase() + s.slice(1);

/* ─────────── Các dạng câu ─────────── */

/** Bài toán nhiều hơn / ít hơn (một phép tính). */
function cauLoiVan(r: R, n: number, so: number): RawBai {
  const MAU: [string, string, string][] = [
    ['Tổ Một trồng được {a} cây hoa. Tổ Hai trồng được {nh} tổ Một {b} cây.', 'Tổ Hai trồng được', 'cây hoa'],
    ['Mai gấp được {a} ngôi sao giấy. Hà gấp được {nh} Mai {b} ngôi sao.', 'Hà gấp được', 'ngôi sao'],
    ['Sợi dây xanh dài {a} cm. Sợi dây đỏ {dai} sợi dây xanh {b} cm.', 'Sợi dây đỏ dài', 'cm'],
    ['Thùng thứ nhất có {a} l nước. Thùng thứ hai có {nh} thùng thứ nhất {b} l.', 'Thùng thứ hai có', 'l nước'],
    ['Bao gạo tẻ cân nặng {a} kg. Bao gạo nếp {nang} bao gạo tẻ {b} kg.', 'Bao gạo nếp cân nặng', 'kg'],
    ['Cây cau trong vườn cao {a} dm. Cây bưởi {cao} cây cau {b} dm.', 'Cây bưởi cao', 'dm'],
  ];
  const [mau, hoi, dv] = MAU[(n + so) % MAU.length];
  const hon = r() < 0.5;
  const [a, b] = thu(() => {
    const a = int(r, 25, 85);
    const b = int(r, 3, 15);
    can(hon ? a + b <= 99 : a - b >= 10);
    return [a, b];
  });
  const t = mau
    .replace('{a}', String(a))
    .replace('{b}', String(b))
    .replace('{nh}', hon ? 'nhiều hơn' : 'ít hơn')
    .replace('{dai}', hon ? 'dài hơn' : 'ngắn hơn')
    .replace('{nang}', hon ? 'nặng hơn' : 'nhẹ hơn')
    .replace('{cao}', hon ? 'cao hơn' : 'thấp hơn');
  return B(`Câu ${so}. ${t}`, [ln([`Vậy ${hoi[0].toLowerCase()}${hoi.slice(1)}: [[n:${hon ? a + b : a - b}]] ${dv}.`])]);
}

/** Bài toán tìm tổng của hai nhóm (hai câu hỏi nối nhau). */
function cauHaiBuoc(r: R, so: number): RawBai {
  const [a, b] = thu(() => {
    const a = int(r, 18, 40);
    const b = int(r, 3, 9);
    can(a + a - b <= 99);
    return [a, b];
  });
  const MAU = [
    [`Lớp 2C có ${a} bạn đăng kí đi tham quan. Lớp 2D có ít hơn lớp 2C ${b} bạn.`, 'a) Lớp 2D có số bạn đăng kí là', 'bạn', 'b) Cả hai lớp có số bạn đăng kí là', 'bạn'],
    [`Buổi sáng cửa hàng bán được ${a} quả dưa. Buổi chiều bán được ít hơn buổi sáng ${b} quả.`, 'a) Buổi chiều cửa hàng bán được', 'quả dưa', 'b) Cả ngày cửa hàng bán được', 'quả dưa'],
  ][so % 2];
  return B(`Câu ${so}. ${MAU[0]}`, [ln([`${MAU[1]}: [[n:${a - b}]] ${MAU[2]}.`, `${MAU[3]}: [[n:${a + a - b}]] ${MAU[4]}.`])]);
}

function cauSoSanhDonVi(r: R, so: number): RawBai {
  const dvs = tron(r, ['kg', 'cm', 'l', 'kg']);
  const items = dvs.map((dv, i) => {
    const [a, b] = i % 2 ? tru(r, r() < 0.5) : cong(r, r() < 0.5);
    const v = i % 2 ? a - b : a + b;
    const c = v + pick(r, [-3, -1, 0, 1, 2, 4]);
    return `${a} ${dv} ${i % 2 ? '-' : '+'} ${b} ${dv} ? ${c} ${dv}`;
  });
  return B(`Câu ${so}. Điền dấu >, <, = thích hợp vào chỗ chấm:`, [ln(items.map(ss), 2)]);
}

function cauTinh(r: R, so: number): RawBai {
  const es = [cong(r, false), cong(r, true), tru(r, false), tru(r, true)].map((p, i) => `${p[0]} ${i < 2 ? '+' : '-'} ${p[1]}`);
  return B(`Câu ${so}. Tính:`, [ln(tron(r, es).map(tinh), 4)]);
}

function cauDatTinh(r: R, so: number): RawBai {
  const es = [cong(r, true), tru(r, true), cong(r, false), tru(r, false)].map((p, i) => `${p[0]} ${i % 2 ? '-' : '+'} ${p[1]}`);
  return B(`Câu ${so}. Đặt tính rồi tính:`, [{ t: 'cols', items: es.map((e) => `${e} = ${kq(e)}`) }]);
}

function cauDocViet(r: R, so: number): RawBai {
  const [x, y] = thu(() => {
    const x = int(r, 21, 98);
    const y = int(r, 11, 98);
    can(x % 10 !== 0 && y % 10 !== 0 && x !== y);
    return [x, y];
  });
  const d = docSo(x);
  const words = [d.chinh, ...d.phu].join('|');
  return B(`Câu ${so}. Đọc, viết số:`, [ln([`a) Số ${x} đọc là: [[w:${words}]]`, `b) ${vietHoa(docSo(y).chinh)}: [[n:${y}]]`])]);
}

function cauCauTao(r: R, n: number, so: number): RawBai {
  switch (n % 4) {
    case 0: {
      const [a, b] = thu(() => {
        const a = int(r, 2, 9);
        const b = int(r, 1, 9);
        can(a !== b);
        return [a, b];
      });
      return B(`Câu ${so}. Chọn đáp án đúng: Số gồm ${a} chục và ${b} đơn vị là:`, [mc(r, String(a * 10 + b), [String(b * 10 + a), String(a + b), `${a}0${b}`, String(a * 10)])]);
    }
    case 1: {
      const x = int(r, 23, 88);
      return B(`Câu ${so}. Chọn đáp án đúng: Số liền sau của ${x} là:`, [mc(r, String(x + 1), [String(x - 1), String(x + 10), String(x), String(x + 2)])]);
    }
    case 2: {
      const a = int(r, 4, 9);
      const b = int(r, 1, a - 1);
      return B(`Câu ${so}. Chọn đáp án đúng: ${a} chục hơn ${b} chục số đơn vị là:`, [mc(r, String((a - b) * 10), [String(a - b), String((a + b) * 10), String((a - b) * 10 + 1), String(a * 10)])]);
    }
    default: {
      const y = thu(() => {
        const y = int(r, 32, 98);
        can(y % 10 !== 0);
        return y;
      });
      const t = y - (y % 10);
      return B(`Câu ${so}. Chọn đáp án đúng: Số tròn chục lớn nhất bé hơn ${y} là:`, [mc(r, String(t), [String(t + 10), String(t - 10), String(y - 1), String(t + 1)])]);
    }
  }
}

function cauDoDai(r: R, so: number): RawBai {
  const a = int(r, 2, 8);
  const b = int(r, 1, 9);
  const c = int(r, 2, 9);
  const x = int(r, 3, 9) * 10 + int(r, 1, 9);
  return B(`Câu ${so}. Viết số thích hợp vào chỗ chấm:`, [ln([`a) ${a} dm ${b} cm = [[n:${a * 10 + b}]] cm`, `b) ${c * 10} cm = [[n:${c}]] dm`, `c) ${x} cm = [[n:${Math.floor(x / 10)}]] dm [[n:${x % 10}]] cm`], 1)]);
}

function cauDemHinh(r: R, n: number, so: number): RawBai {
  if (n % 2) {
    const k = int(r, 2, 3);
    const h = tamGiacQuat(r, k);
    return B(`Câu ${so}. Hình bên có bao nhiêu hình tam giác?`, [voiHinh([ln([`Có [[n:${h.dem}]] hình tam giác.`])], h.svg, 210)]);
  }
  const k = int(r, 3, 4);
  const h = tuGiacDai(r, k);
  return B(`Câu ${so}. Hình bên có bao nhiêu hình tứ giác?`, [voiHinh([ln([`Có [[n:${h.dem}]] hình tứ giác.`])], h.svg, 220)]);
}

function cauThanhPhan(r: R, so: number): RawBai {
  const [a, b] = cong(r, true);
  const [c, d] = tru(r, true);
  return B(`Câu ${so}. Viết số thích hợp vào chỗ chấm:`, [
    ln([`a) Hai số hạng là ${a} và ${b}. Tổng là: [[n:${a + b}]]`, `b) Số bị trừ là ${c}, số trừ là ${d}. Hiệu là: [[n:${c - d}]]`, `c) [[N:${a}]] + ${b} = ${a + b}`, `d) ${c} − [[N:${d}]] = ${c - d}`], 1),
  ]);
}

function cauKetQua(r: R, so: number): RawBai {
  const [a, b] = cong(r, true);
  const v = a + b;
  const sai = thu(() => {
    const xs = [cong(r, true), cong(r, false), cong(r, true)].map(([x, y]) => `${x} + ${y}`);
    can(xs.every((e) => kq(e) !== v) && new Set(xs.map(kq)).size === 3);
    return xs;
  });
  return B(`Câu ${so}. Chọn đáp án đúng: Phép tính có kết quả bằng ${v} là:`, [mc(r, `${a} + ${b}`, sai)]);
}

function cauChuSo(r: R, so: number): RawBai {
  const [a, b] = cong(r, true);
  const s = String(b);
  const an = int(r, 0, 1);
  const goc = an === 0 ? `${a} + ☐${s[1]} = ${a + b}` : `${a} + ${s[0]}☐ = ${a + b}`;
  return B(`Câu ${so}. Tìm chữ số thích hợp điền vào ô trống: ${goc}`, [ln([`Chữ số cần điền là: [[n:${s[an]}]]`])]);
}

function cauTronChuc(r: R, so: number): RawBai {
  const t = int(r, 3, 8) * 10;
  const [a, b] = thu(() => {
    const a = int(r, 11, t - 2);
    const b = t - int(r, 1, 6) - a;
    can(b >= 2 && (a % 10) + (b % 10) >= 10);
    return [a, b];
  });
  const [c, d] = thu(() => {
    const c = int(r, t + 12, 98);
    const d = c - t - int(r, 1, 7);
    can(d >= 2 && c - d > t && c - d < t + 10);
    return [c, d];
  });
  return B(`Câu ${so}. ${a} + ${b} < … < ${c} − ${d}. Số tròn chục cần điền vào chỗ chấm là:`, [ln([`[[n:${t}]]`])]);
}

function cauKhoiLuong(r: R, so: number): RawBai {
  const a = int(r, 12, 40);
  const b = int(r, 5, 20);
  const c = int(r, 3, a + b - 5);
  const d = int(r, 30, 80);
  const e = int(r, 5, 15);
  const f = int(r, 3, 12);
  return B(`Câu ${so}. Tính:`, [ln([`${a} kg + ${b} kg − ${c} kg = [[n:${a + b - c}]] kg`, `${d} l − ${e} l − ${f} l = [[n:${d - e - f}]] l`], 1)]);
}

function cauSoSanhBieuThuc(r: R, so: number): RawBai {
  const [a, b] = cong(r, true);
  const [c, d] = tru(r, true);
  const v = a + b;
  const e = thu(() => {
    const x = int(r, Math.max(30, v - 20), 99);
    const y = x - v + pick(r, [-1, 0, 1]);
    can(y >= 2 && y < x);
    return [x, y];
  });
  return B(`Câu ${so}. Điền dấu >, <, = thích hợp vào chỗ chấm:`, [ln([cmp(`${a} + ${b} ? ${e[0]} - ${e[1]}`), cmp(`${c} - ${d} ? ${c - d + pick(r, [-2, 0, 3])}`)], 2)]);
}

/* ─────────── Lắp đề ─────────── */

type Dang = (r: R, n: number, so: number) => RawBai;
const BO: { dang: Dang[]; desc: string }[] = [
  { dang: [cauLoiVan, (r, _n, so) => cauSoSanhDonVi(r, so), (r, _n, so) => cauTinh(r, so), (r, _n, so) => cauDocViet(r, so), cauCauTao, (r, _n, so) => cauDoDai(r, so), cauDemHinh, (r, _n, so) => cauThanhPhan(r, so), (r, _n, so) => cauKetQua(r, so), (r, _n, so) => cauChuSo(r, so)], desc: 'Bài toán nhiều hơn – ít hơn, so sánh có đơn vị, tính, đọc – viết số, cấu tạo số, đổi dm – cm, đếm hình, số hạng – tổng, chữ số còn thiếu.' },
  { dang: [(r, _n, so) => cauSoSanhBieuThuc(r, so), cauLoiVan, (r, _n, so) => cauHaiBuoc(r, so), cauDemHinh, (r, _n, so) => cauTinh(r, so), (r, _n, so) => cauKetQua(r, so), (r, _n, so) => cauKhoiLuong(r, so), (r, _n, so) => cauDoDai(r, so), cauCauTao, (r, _n, so) => cauTronChuc(r, so)], desc: 'So sánh biểu thức, bài toán nhiều hơn – ít hơn, bài toán hai câu hỏi, đếm hình, tính có đơn vị kg – lít, đổi dm – cm, số tròn chục.' },
  { dang: [cauLoiVan, (r, _n, so) => cauSoSanhDonVi(r, so), (r, _n, so) => cauDatTinh(r, so), (r, _n, so) => cauChuSo(r, so), cauDemHinh, (r, _n, so) => cauDocViet(r, so), (r, _n, so) => cauThanhPhan(r, so), cauCauTao, (r, _n, so) => cauKhoiLuong(r, so), (r, _n, so) => cauTronChuc(r, so)], desc: 'Bài toán nhiều hơn – ít hơn, so sánh có đơn vị, đặt tính, chữ số còn thiếu, đếm hình, đọc – viết số, tính có đơn vị kg – lít.' },
];

function deGk(n: number): RawPhieu {
  const r = rngOf(n * 104729 + 31);
  const bo = BO[(n - 1) % BO.length];
  return {
    slug: `toan-lop-2-giua-ki-1-de-${n}`,
    title: `Đề thi giữa kì 1 – Toán lớp 2 – Đề ${n}`,
    description: bo.desc,
    mon: 'toan',
    kieu: 'giua-ki',
    head: ['ĐỀ THI ÔN TẬP GIỮA KÌ 1 – TOÁN LỚP 2', `ĐỀ SỐ ${n}`, ' 2'],
    thoiGian: 40,
    bai: bo.dang.map((f, i) => f(r, n, i + 1)),
  };
}

export const DE_GK: RawPhieu[] = Array.from({ length: 5 }, (_, i) => deGk(i + 1));
