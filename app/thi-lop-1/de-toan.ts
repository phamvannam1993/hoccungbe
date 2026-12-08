// Toán lớp 1 — 8 đề Kiểm tra giữa kì 1 (Đề 1/4/10/13/19/21/23/28) và 10 phiếu Ôn tập học kì 1, nội dung tự soạn.
// Mỗi tờ giữ dạng bài và cách trình bày quen thuộc của đề lớp 1; số liệu và câu chữ (bài toán có lời văn, tên người,
// đồ vật) sinh theo hạt giống riêng của từng tờ — cố định, tải lại không đổi, không dùng Math.random.
// Tranh: emoji ghép (khối 'nhom' / 'pics'), hình học vẽ bằng SVG (khối 'hinh') — không dùng ảnh cắt từ tài liệu nào.
// Đáp án do giai.ts tự tính. Hàm sinh dùng chung lấy từ de-toan-them.ts.

import { calc, chuoi, cmp, dau, day, dot, ds, hoPhepTinh, ineq, kq, o, tachGop, thap } from './giai';
import type { HinhKind, Nhom, RawBlock, RawPhieu } from './kieu';
import { bieuThuc, dauSoSanh, day5, eqTranh, haiPhep, int, khacNhau, MAU_DEM, mcCucTri, mcSo, pick, rngOf, tg, tron, xep, type R } from './de-toan-them';

/* ─────────── Trợ giúp chung ─────────── */

export const m = (s: string) => s.replace(/ - /g, ' − ');
/** Hạt giống riêng cho từng tờ (khác hẳn công thức của de-toan-them.ts). */
const hat = (loai: number, n: number) => rngOf(loai * 100003 + n * 7477 + 3);

/** Chạy lại tới khi hàm sinh không ném lỗi (đề vô nghiệm, nhiều nghiệm…). */
export function thu<T>(f: () => T): T {
  for (let i = 0; ; i++) {
    try {
      return f();
    } catch (e) {
      if (i > 5000) throw e;
    }
  }
}
/** n phần tử không trùng nhau. */
export function khac<T>(n: number, sinh: (i: number) => T): T[] {
  const out: T[] = [];
  const seen = new Set<string>();
  for (let lap = 0; out.length < n; lap++) {
    const x = sinh(out.length);
    const k = JSON.stringify(x);
    if (seen.has(k) && lap < 2000) continue;
    seen.add(k);
    out.push(x);
  }
  return out;
}

export type Loai = 'cong' | 'tru' | 'tron';
/** Phép hai số trong 0…10; số 0 hoặc "a − a" chỉ thỉnh thoảng (≈10%) để giữ độ khó như đề thật. */
export function phep2(r: R, k: Loai = 'tron') {
  const cong = k === 'cong' ? true : k === 'tru' ? false : r() < 0.5;
  if (r() < 0.1) return bieuThuc(r, cong);
  if (cong) {
    const a = int(r, 1, 9);
    return `${a} + ${int(r, 1, 10 - a)}`;
  }
  const a = int(r, 2, 10);
  return `${a} - ${int(r, 1, a - 1)}`;
}
const dauOf = (r: R, k: Loai) => (k === 'cong' ? '+' : k === 'tru' ? '-' : pick(r, ['+', '-']));
/** Ba số, kết quả và bước giữa đều trong 0…10. */
export function phep3(r: R, k: Loai = 'tron') {
  return thu(() => {
    const s = `${int(r, 1, 10)} ${dauOf(r, k)} ${int(r, 0, 9)} ${dauOf(r, k)} ${int(r, 0, 9)}`;
    if (kq(s) > 10 || kq(s.split(' ').slice(0, 3).join(' ')) > 10) throw new Error('quá 10');
    return s;
  });
}
/** Biểu thức (2 hoặc 3 số) có giá trị v, khác chuỗi `khacVoi`. */
export function ra(r: R, v: number, khacVoi?: string, ba = false): string {
  for (let lap = 0; ; lap++) {
    let s: string;
    if (ba && lap < 400) {
      s = phep3(r);
      if (kq(s) !== v) continue;
    } else if (r() < 0.6) {
      const a = int(r, 0, v);
      s = `${a} + ${v - a}`;
    } else {
      const a = int(r, v, 10);
      s = `${a} - ${a - v}`;
    }
    if (s !== khacVoi) return s;
  }
}

export const tinh4 = (items: string[]): RawBlock => ({ t: 'lines', cols: 4, items: items.map((s) => calc(s)) });
/** Bài Tính: mỗi hàng 4 phép — 2 phép hai số rồi 2 phép ba số. */
const tinhN = (r: R, k: Loai, n = 16) => tinh4(khac(n, (i) => `${i % 4 < 2 ? phep2(r, k) : phep3(r, k === 'cong' ? 'cong' : 'tron')} = ?`));

/** Tìm số chưa biết: ẩn một số hạng của phép tính đúng. */
export function anSo(r: R, k: Loai, ba: boolean) {
  return thu(() => {
    const e = ba ? phep3(r, k) : phep2(r, k);
    const ts = e.split(' ');
    ts[pick(r, [0, 2, 4].filter((i) => i < ts.length))] = '?';
    return `${ts.join(' ')} = ${kq(e)}`;
  });
}
/** Bài Số? 16 ô; `ba` = cột cuối là phép ba số. */
export const soN = (r: R, k: Loai, ba: boolean): RawBlock => tinh4(khac(16, (i) => anSo(r, k, ba && i % 4 === 3)));

/** Điền dấu + / −: cột thứ ba là phép ba số; chỉ nhận phép có đúng một cách điền. */
export const dauN = (r: R, n = 12): RawBlock => ({
  t: 'lines',
  cols: 3,
  items: khac(n, (i) =>
    thu(() => {
      const e = i % 3 === 2 ? phep3(r) : phep2(r);
      const s = `${e.split(' ').map((t, j) => (j % 2 ? '?' : t)).join(' ')} = ${kq(e)}`;
      dau(s);
      return s;
    }),
  ).map(dau),
});

/** Đáp án ô so sánh/điền số: mọi đáp án trong 0…10, không phải "mọi số". */
const daOK = (s: string) => {
  const xs = /\[\[\w:([^\]]*)\]\]/.exec(s)![1].split('|').map(Number);
  return xs.every((x) => x <= 10) && xs.length <= 9;
};
/** Ô số thoả bất đẳng thức theo mẫu: a, t số; e biểu thức. Vd. 'a + ? > t', 'e < ?', '? > a'. */
export function ineqItem(r: R, mau: string, box = true) {
  return thu(() => {
    const s = mau.replace('a', String(int(r, 1, 9))).replace('t', String(int(r, 2, 10))).replace('e', phep2(r));
    const out = ineq(s, box);
    if (!daOK(out)) throw new Error('đáp án ngoài 0…10');
    return out;
  });
}
const HANG_INEQ = [
  ['a < ?', '? < a', 'e > ?', 'a + ? > t'],
  ['a > ?', '? > a', 'e < ?', 'a - ? < t'],
  ['a < ?', '? > a', 'e > ?', 'a + ? < t'],
  ['a > ?', '? < a', 'e < ?', 'a + ? > t'],
];
const ineqN = (r: R, hang = HANG_INEQ): RawBlock => ({ t: 'lines', cols: 4, items: khac(16, (i) => ineqItem(r, hang[Math.floor(i / 4) % hang.length][i % 4])) });

/** Ô so sánh: 'so' hai số · 'bs' biểu thức – số · 'bb' hai biểu thức · 'b3' hai biểu thức ba số. */
function cmpItem(r: R, kieu: 'so' | 'bs' | 'bb' | 'b3') {
  if (kieu === 'so') {
    const a = int(r, 0, 10);
    return `${a} ? ${r() < 0.2 ? a : int(r, 0, 10)}`;
  }
  if (kieu === 'bs') {
    const e = phep2(r);
    return `${e} ? ${Math.max(0, Math.min(10, kq(e) + int(r, -2, 2)))}`;
  }
  const ba = kieu === 'b3';
  const e = ba ? phep3(r) : phep2(r);
  return `${e} ? ${r() < 0.25 ? ra(r, kq(e), e, ba) : ba ? phep3(r) : phep2(r)}`;
}
export const cmpN = (r: R, mau: ('so' | 'bs' | 'bb' | 'b3')[], n: number, cols: number, box = true): RawBlock => ({
  t: 'lines',
  cols,
  items: khac(n, (i) => cmpItem(r, mau[i % mau.length])).map((s) => cmp(s, box)),
});

/** Nối phép tính với kết quả (hoặc với phép tính bằng nó): mỗi ô trên → mọi ô dưới cùng giá trị. */
const noi = (top: string[], bottom: string[]) => {
  const v = (s: string) => kq(s.replace(/−/g, '-'));
  return top.map((t) => bottom.map((b, j) => (v(b) === v(t) ? j : -1)).filter((j) => j >= 0)).map((js) => {
    if (!js.length) throw new Error('Nối không có cặp');
    return js;
  });
};
export const matchBlock = (top: string[], bottom: string[], topShape: string, bottomShape: string): RawBlock => ({
  t: 'match',
  top: top.map((s) => ({ text: m(s) })),
  bottom: bottom.map((s) => ({ text: m(s) })),
  pairs: noi(top, bottom),
  topShape,
  bottomShape,
});
/** Nối hai phép tính bằng nhau: n cặp, kết quả khác nhau. */
export function noiBangNhau(r: R, n: number, shape: string) {
  const kqs = khacNhau(r, n, 1, 10);
  const top = kqs.map((v) => ra(r, v));
  const bottom = tron(r, kqs.map((v, i) => ra(r, v, top[i])));
  return matchBlock(top, bottom, shape, shape);
}

/** Tranh để viết phép tính: mỗi tranh một emoji khác nhau. */
export const eqN = (r: R, n: number) => ({ t: 'eq' as const, items: tron(r, MAU_DEM).slice(0, n).map((icon) => eqTranh(r, icon)) });
/** Tranh cộng hai nhóm cùng loại (bài viết phép tính một tranh). */
export function eqCong(r: R) {
  const icon = pick(r, MAU_DEM);
  const a = int(r, 2, 6);
  const b = int(r, 1, 10 - a);
  // Tranh gộp hai nhóm: chỉ phép cộng (a + b, b + a), không nhận phép trừ.
  return { t: 'eq' as const, items: [{ nhom: [{ icon, n: a }, { icon, n: b }] as Nhom[], ans: hoPhepTinh(a, b).slice(0, 2) }] };
}

/** Đếm hình: tranh vẽ SVG kèm các dòng "Có … hình …". */
export const TEN_HINH: Record<HinhKind, string> = { tron: 'hình tròn', vuong: 'hình vuông', tamgiac: 'hình tam giác', chunhat: 'hình chữ nhật', lapphuong: 'khối lập phương', hop: 'khối hộp chữ nhật' };
export const hinhBlock = (r: R, items: { kind: HinhKind; n: number }[], w = 190): RawBlock => ({ t: 'hinh', items, seed: int(r, 1, 999999), w });

/* ─────────── Bài toán có lời văn ─────────── */

const TEN_MOI = ['Hà', 'Tú', 'Khoa', 'Vy', 'Bống', 'Sơn', 'Na', 'Quân', 'Thảo', 'Bin'];
const VAT_MOI: { ten: string; icon: string }[] = [
  { ten: 'bông hoa', icon: '🌸' },
  { ten: 'quả bóng bay', icon: '🎈' },
  { ten: 'con cá', icon: '🐟' },
  { ten: 'ngôi sao', icon: '⭐' },
  { ten: 'chiếc bút chì', icon: '✏️' },
  { ten: 'con gà con', icon: '🐤' },
  { ten: 'quả dâu', icon: '🍓' },
  { ten: 'chiếc ô tô đồ chơi', icon: '🚗' },
];
/** Đề bài + khung phép tính, trả lời + tranh emoji. */
export function loiVanMoi(r: R, kieu: 'cong' | 'tru'): { text: string; khung: RawBlock } {
  const [A, B] = tron(r, TEN_MOI);
  const v = pick(r, VAT_MOI);
  if (kieu === 'cong') {
    const a = int(r, 2, 7);
    const b = int(r, 1, 10 - a);
    return {
      text: `${A} có ${a} ${v.ten}. ${B} tặng ${A} thêm ${b} ${v.ten}. Hỏi ${A} có tất cả bao nhiêu ${v.ten}?`,
      khung: {
        t: 'row',
        widths: ['1fr', '1fr'],
        cols: [[{ t: 'lines', items: [`Phép tính: ${dot(`${a}|${b}`)} + ${dot(`${b}|${a}`)} = ${dot(a + b)}`, `Trả lời: ${A} có ${dot(a + b)} ${v.ten}`] }], [{ t: 'nhom', nhom: [{ icon: v.icon, n: a }, { icon: v.icon, n: b }] }]],
      },
    };
  }
  const a = int(r, 5, 10);
  const b = int(r, 1, a - 2);
  return {
    text: `${A} có ${a} ${v.ten}. ${A} cho ${B} ${b} ${v.ten}. Hỏi ${A} còn lại bao nhiêu ${v.ten}?`,
    khung: {
      t: 'row',
      widths: ['1fr', '1fr'],
      cols: [[{ t: 'lines', items: [`Phép tính: ${dot(a)} - ${dot(b)} = ${dot(a - b)}`, `Trả lời: ${A} còn lại ${dot(a - b)} ${v.ten}`] }], [{ t: 'nhom', nhom: [{ icon: v.icon, n: a, gach: b }] }]],
    },
  };
}

/* ─────────── Mẩu bài riêng ─────────── */

const ineq6 = (r: R): RawBlock => ({ t: 'lines', cols: 3, items: [...khacNhau(r, 3, 3, 10).map((a) => `${a} > ?`), ...khacNhau(r, 3, 1, 9).map((a) => `${a} < ?`)].map((s) => ineq(s, false)) });
export const arrows4 = (r: R): RawBlock => ({ t: 'arrows', rows: khac(4, () => day5(r)).map((s) => ({ cells: day(s) })) });
export const trees4 = (r: R, shape: 'circle' | 'square', fill?: boolean): RawBlock => ({ t: 'trees', shape, fill, items: khac(4, () => tg(r)) });
/** Dãy 10 ô trong 0…10 (tăng từ 0/1 hoặc giảm từ 10/9), giữ lại 4 số bất kì. */
export function day10Moi(r: R, tang: boolean) {
  const dau0 = tang ? int(r, 0, 1) : int(r, 9, 10);
  const giu = khacNhau(r, 4, 0, 9);
  return day(Array.from({ length: 10 }, (_, i) => (giu.includes(i) ? String(tang ? dau0 + i : dau0 - i) : '_')).join(' '));
}
/** Tranh đếm: k nhóm emoji khác nhau với số lượng `dem`. */
export const picsDem = (r: R, dem: number[], framed: boolean): RawBlock => ({
  t: 'pics',
  framed,
  items: tron(r, MAU_DEM).slice(0, dem.length).map((icon, i) => ({ nhom: { icon, n: dem[i] }, cell: o(dem[i]) })),
});
/** Chuỗi phép tính trong 0…10: n bước, `an(i)` = ô thứ i để trống. */
export function chuoiMoi(r: R, n: number, an: (i: number) => boolean, chiCong = false) {
  return thu(() => {
    let cur = chiCong ? int(r, 0, 4) : int(r, 2, 9);
    const vals = [cur];
    const steps: number[] = [];
    for (let i = 0; i < n; i++) {
      const tru = !chiCong && (cur >= 10 || (cur > 0 && r() < 0.5));
      const s = chiCong ? int(r, 0, Math.min(3, 10 - cur)) : tru ? -int(r, 1, Math.min(cur, 7)) : int(r, 1, Math.min(10 - cur, 7));
      cur += s;
      vals.push(cur);
      steps.push(s);
    }
    return chuoi(vals.map((v, i) => (an(i) ? '_' : String(v)) + (i < n ? ` ${steps[i] < 0 ? steps[i] : `+${steps[i]}`}` : '')).join(' '));
  });
}
/** Tháp số 4 tầng, đỉnh 6…10 (ô = tổng hai ô dưới). */
export const thapMoi = (r: R) =>
  thu(() => {
    const [w, x, y, z] = [int(r, 0, 3), int(r, 0, 2), int(r, 0, 2), int(r, 0, 3)];
    const top = w + 3 * x + 3 * y + z;
    if (top > 10 || top < 6) throw new Error('đỉnh ngoài 6…10');
    return thap([[top], [w + 2 * x + y, null], [null, x + y, null], [null, x, y, null]]);
  });
/** Tách – gộp topShape vuông: 4 sơ đồ hai nhánh + 2 sơ đồ ba nhánh. */
export function trees6(r: R): RawBlock {
  const ba = () =>
    thu(() => {
      const top = int(r, 5, 10);
      const a = int(r, 1, top - 2);
      const b = int(r, 0, top - a - 1);
      const kids: (number | null)[] = [a, b, top - a - b];
      kids[int(r, 0, 2)] = null;
      return tachGop(top, ...kids);
    });
  const hai = () => {
    const top = int(r, 3, 10);
    const a = int(r, 0, top);
    return r() < 0.5 ? tachGop(top, a, null) : tachGop(top, null, a);
  };
  return { t: 'trees', topShape: 'square', shape: 'circle', items: [...khac(4, hai), ...khac(2, ba)] };
}
/** Hai dãy 5 số: lớn nhất, bé nhất, xếp vào ô. */
const xepO = (nums: number[], giam: boolean) => [...nums].sort((a, b) => (giam ? b - a : a - b)).map(o).join(' ');

/* ─────────── Khung tờ ─────────── */

const giuaKi = (n: number, extra: Partial<RawPhieu> = {}): Pick<RawPhieu, 'slug' | 'title' | 'mon' | 'kieu' | 'head' | 'thoiGian'> => ({
  slug: `toan-giua-ki-1-de-${n}`,
  title: `Kiểm tra giữa kì 1 – Toán lớp 1 – Đề ${n}`,
  mon: 'toan',
  kieu: 'giua-ki',
  head: ['KIỂM TRA GIỮA KÌ 1', `MÔN: TOÁN - Đề ${n}`, ' 1A'],
  thoiGian: 40,
  ...extra,
});
const onTap = (n: number): Pick<RawPhieu, 'slug' | 'title' | 'mon' | 'kieu' | 'head' | 'thoiGian'> => ({
  slug: `toan-on-tap-hoc-ki-1-phieu-${n}`,
  title: `Ôn tập học kì 1 – Toán lớp 1 – Phiếu ${n}`,
  mon: 'toan',
  kieu: 'on-tap',
  head: ['ÔN TẬP HỌC KÌ 1'],
  thoiGian: 40,
});
const tracNghiem = (n: number, tuLuan: number) => ({ head: ['KIỂM TRA GIỮA KÌ 1', `MÔN: TOÁN - Đề ${n}`, ''], phan: { 0: 'I. Trắc nghiệm', [tuLuan]: 'II. Tự luận' } });

/* ─────────── Kiểm tra giữa kì 1 ─────────── */

function de1(): RawPhieu {
  const r = hat(1, 1);
  const nums = khacNhau(r, 7, 0, 10);
  const lv = loiVanMoi(r, 'tru');
  return {
    ...giuaKi(1),
    description: 'Thứ tự các số trong phạm vi 10, so sánh, tách – gộp số và bài toán có lời văn.',
    bai: [
      { title: `Bài 1: (3 điểm) Viết các số ${nums.join(', ')}`, diem: 3, blocks: [{ t: 'lines', bullet: true, items: [`Số bé nhất là: ${dot(Math.min(...nums))}`, `Số lớn nhất là: ${dot(Math.max(...nums))}`, `Xếp các số theo thứ tự từ bé đến lớn: ${xep(nums)}`] }] },
      { title: 'Bài 2: (1 điểm) Điền số thích hợp:', diem: 1, blocks: [ineq6(r)] },
      { title: 'Bài 3: (2 điểm) Điền số vào ô trống:', diem: 2, blocks: [arrows4(r)] },
      { title: 'Bài 4: (2 điểm) Điền dấu >, <, =', diem: 2, blocks: [cmpN(r, ['so'], 6, 3, false)] },
      { title: 'Bài 5: (2 điểm) Tách - gộp số (viết các số còn thiếu)', diem: 2, blocks: [trees4(r, 'square')] },
      { title: 'Bài 6: (1 điểm)', diem: 1, blocks: [{ t: 'text', text: lv.text }, lv.khung] },
      { title: 'Bài 7: (1 điểm) Khoanh vào đáp án đúng', diem: 1, blocks: [{ t: 'row', cols: [[mcCucTri(r, 'Số nào lớn nhất?', true)], [mcCucTri(r, 'Số nào bé nhất?', false)]] }] },
      { title: 'Bài 8: (1 điểm) Viết số thích hợp', diem: 1, blocks: [{ t: 'lines', cols: 2, boxed: true, items: [calc(`${phep2(r, 'cong')} = ?`), calc(`${phep2(r, 'tru')} = ?`)] }] },
    ],
  };
}

function de4(): RawPhieu {
  const r = hat(1, 4);
  const nums = khacNhau(r, 7, 0, 10);
  return {
    ...giuaKi(4),
    description: 'Xếp thứ tự, dãy số, so sánh, tách – gộp số và phép cộng, trừ trong phạm vi 10.',
    bai: [
      { title: `Bài 1: (3 điểm) Viết các số ${nums.join(', ')}`, diem: 3, blocks: [{ t: 'lines', bullet: true, items: [`Xếp các số theo thứ tự từ bé đến lớn là: ${xep(nums)}`, `Xếp các số theo thứ tự từ lớn đến bé : ${xep(nums, true)}`] }] },
      { title: 'Bài 2: (1 điểm) Điền số thích hợp:', diem: 1, blocks: [ineq6(r)] },
      { title: 'Bài 3: (2 điểm) Điền số vào ô trống:', diem: 2, blocks: [arrows4(r)] },
      { title: 'Bài 4: (2 điểm) Điền dấu >, <, =', diem: 2, blocks: [cmpN(r, ['so'], 8, 4)] },
      { title: 'Bài 5: (2 điểm) Tách - gộp số (viết các số còn thiếu)', diem: 2, blocks: [trees4(r, 'circle')] },
      { title: 'Bài 6: (1 điểm) Viết phép tính thích hợp', diem: 1, blocks: [eqCong(r)] },
      { title: 'Bài 7: (1 điểm) Khoanh vào đáp án đúng', diem: 1, blocks: [{ t: 'row', cols: [[mcCucTri(r, 'a, Số nào lớn nhất?', true)], [mcCucTri(r, 'b, Số nào bé nhất?', false)]] }] },
      { title: 'Bài 8: (1 điểm) Viết số thích hợp', diem: 1, blocks: [{ t: 'lines', cols: 2, boxed: true, items: [calc(`${phep2(r, 'cong')} = ?`), calc(`${phep2(r, 'tru')} = ?`)] }] },
    ],
  };
}

function de10(): RawPhieu {
  const r = hat(1, 10);
  const { nums, lo, hi } = thu(() => {
    const nums = khacNhau(r, 6, 0, 10).sort((a, b) => a - b);
    const le = nums.filter((x) => x % 2);
    if (le.length < 2 || le.length > 4) throw new Error('cần cả chẵn lẫn lẻ');
    const [lo, hi] = [nums[1], nums[5]];
    return { nums, lo, hi };
  });
  const tapHop = (xs: number[]) => xs.map(() => dot(xs.join('|'))).join(', ');
  const ineq8 = khac(8, (i) => ineqItem(r, i < 4 ? 'e > ?' : 'e < ?'));
  const cot = khac(6, () => {
    const a = int(r, 1, 8);
    return `${a} + ${int(r, 1, 10 - a)}`;
  });
  const lv = loiVanMoi(r, 'cong');
  // Đếm hình: vuông / tam giác / chữ nhật vẽ rời; 2 câu đúng, 2 câu sai
  const dem: Record<'vuong' | 'tamgiac' | 'chunhat', number> = { vuong: int(r, 1, 4), tamgiac: int(r, 3, 7), chunhat: int(r, 1, 3) };
  const cau = tron(r, [true, true, false, false]).map((dung, i) => {
    const kind = (['vuong', 'tamgiac', 'chunhat', 'tamgiac'] as const)[i];
    const so = dung ? dem[kind] : thu(() => {
      const x = dem[kind] + pick(r, [-2, -1, 1, 2]);
      if (x < 1) throw new Error('âm');
      return x;
    });
    return `Hình bên có ${so} ${TEN_HINH[kind]} [[D:${dung ? 'Đ' : 'S'}]]`;
  });
  return {
    ...giuaKi(10),
    description: 'Số chẵn – số lẻ, chuỗi phép tính, so sánh biểu thức, phép cộng theo cột và đếm hình.',
    bai: [
      {
        title: `Bài 1: (3 điểm) Cho các số sau: ${tron(r, nums).join(', ')}`,
        diem: 3,
        blocks: [
          {
            t: 'lines',
            bullet: true,
            items: [
              `Các số lớn hơn ${lo} nhưng nhỏ hơn ${hi} là: ${tapHop(nums.filter((x) => x > lo && x < hi))}`,
              `Các số lẻ trong dãy số đã cho là: ${tapHop(nums.filter((x) => x % 2 === 1))}`,
              `Các số chẵn trong dãy số đã cho là: ${tapHop(nums.filter((x) => x % 2 === 0))}`,
            ],
          },
        ],
      },
      { title: 'Bài 2: (1 điểm) Điền số thích hợp:', diem: 1, blocks: [{ t: 'lines', cols: 4, items: ineq8 }] },
      { title: 'Bài 3: (2 điểm) Điền số vào ô trống:', diem: 2, blocks: [{ t: 'arrows', rows: [chuoiMoi(r, 4, (i) => i > 0)] }] },
      { title: 'Bài 4: (2 điểm) Điền dấu >, <, =', diem: 2, blocks: [cmpN(r, ['bb', 'bs', 'bb'], 3, 3)] },
      { title: 'Bài 5: (2 điểm) Tính và điền vào chỗ chấm', diem: 2, blocks: [{ t: 'cols', items: cot.map((e) => `${e} = ${kq(e)}`) }] },
      { title: `Bài 6: (1 điểm) ${lv.text}`, diem: 1, blocks: [lv.khung] },
      {
        title: 'Bài 7: (2 điểm) Đúng điền Đ, sai điền S',
        diem: 2,
        blocks: [
          {
            t: 'row',
            widths: ['3fr', '2fr'],
            cols: [[{ t: 'lines', bullet: true, items: cau }], [hinhBlock(r, [{ kind: 'vuong', n: dem.vuong }, { kind: 'tamgiac', n: dem.tamgiac }, { kind: 'chunhat', n: dem.chunhat }], 220)]],
          },
        ],
      },
    ],
  };
}

function de13(): RawPhieu {
  const r = hat(1, 13);
  const [x, y] = [phep2(r, 'cong'), phep2(r, 'cong')];
  const be = khacNhau(r, 4, 0, 10);
  const lon = khacNhau(r, 4, 0, 10);
  return {
    ...giuaKi(13, tracNghiem(13, 4)),
    description: 'Đếm số lượng, so sánh, số lớn nhất – bé nhất, tính và tách – gộp số.',
    bai: [
      { title: 'Bài 1: Số?', blocks: [picsDem(r, khacNhau(r, 4, 3, 10), true)] },
      { title: `Bài 2: Dấu cần điền vào chỗ chấm là: ${x} .............. ${y}`, blocks: [{ t: 'mc', opts: ['>', '<', '='], ans: dauSoSanh(kq(x), kq(y)), cols: 3 }] },
      { title: `Bài 3: Số bé nhất trong các số: ${be.join(', ')} là:`, blocks: [{ t: 'mc', opts: tron(r, be).map(String), ans: String(Math.min(...be)) }] },
      { title: `Bài 4: Số lớn nhất trong các số sau là: ${lon.join(', ')}`, blocks: [{ t: 'mc', opts: tron(r, lon).map(String), ans: String(Math.max(...lon)) }] },
      { title: 'Bài 6: Tính', blocks: [{ t: 'grid', border: true, rows: [0, 1].map(() => khac(4, () => `${phep2(r)} = ?`).map((s) => calc(s))) }] },
      { title: 'Bài 7: Điền số thích hợp vào ô trống', blocks: [{ t: 'grid', border: true, rows: [day10Moi(r, true), day10Moi(r, false)] }] },
      { title: 'Bài 8: Tách - gộp. Điền số thích hợp vào ô trống', blocks: [trees4(r, 'circle', true)] },
    ],
  };
}

function de19(): RawPhieu {
  const r = hat(1, 19);
  const bt = haiPhep(r);
  const v = kq(bt);
  const [x, y] = [phep2(r, 'cong'), phep2(r, 'cong')];
  const so = int(r, 3, 9);
  const dsItems = khac(8, () => {
    const e = phep2(r);
    return `${e} ${pick(r, ['=', '<', '>'])} ${Math.max(0, Math.min(10, kq(e) + int(r, -1, 1)))}`;
  });
  const dauItems = khac(4, () =>
    thu(() => {
      const e = phep2(r);
      const it = `${e.replace(/[+-]/, '?')} = ${kq(e)}`;
      dau(it); // đúng một cách điền
      return it;
    }),
  );
  return {
    ...giuaKi(19, tracNghiem(19, 4)),
    description: 'Đếm hình, tính giá trị biểu thức, đúng – sai, điền dấu + / − và viết phép tính theo tranh.',
    bai: [
      { title: 'Bài 1: Đếm và điền số tương ứng vào ô trống', blocks: [picsDem(r, khacNhau(r, 3, 1, 6).sort((a, b) => a - b), false)] },
      { title: `Bài 2: Kết quả của phép tính ${bt} = ........ là:`, blocks: [{ t: 'mc', ...mcSo(r, v, Math.max(0, v - 4), Math.min(10, v + 4)) }] },
      { title: `Bài 3: Điền dấu thích hợp vào chỗ trống: ${x} .............. ${y}`, blocks: [{ t: 'mc', opts: ['>', '<', '='], ans: dauSoSanh(kq(x), kq(y)), cols: 3 }] },
      { title: `Bài 4: Số liền sau số ${so} là số nào?`, blocks: [{ t: 'mc', ...mcSo(r, so + 1, Math.max(0, so - 2), Math.min(10, so + 3)) }] },
      { title: 'Bài 6: Đúng ghi Đ, sai ghi S', blocks: [{ t: 'lines', cols: 4, items: dsItems.map(ds) }] },
      { title: 'Bài 7: Điền dấu + , - thích hợp vào ô trống', blocks: [{ t: 'lines', cols: 2, boxed: true, items: dauItems.map(dau) }] },
      { title: 'Bài 8: Quan sát hình dưới đây và viết phép tính phù hợp với hình:', blocks: [eqN(r, 2)] },
    ],
  };
}

function de21(): RawPhieu {
  const r = hat(1, 21);
  // Bài 1: "… + a = t"
  const a1 = int(r, 2, 7);
  const t1 = int(r, a1 + 1, 10);
  // Bài 2: dãy cách đều, tìm số tiếp theo
  const { day4, tiep } = thu(() => {
    const buoc = pick(r, [1, 2, 3]);
    const tang = r() < 0.6;
    const dau0 = tang ? int(r, 0, 10 - 4 * buoc) : int(r, 4 * buoc, 10);
    if (dau0 < 0 || dau0 > 10) throw new Error('ngoài 0…10');
    const s = tang ? buoc : -buoc;
    return { day4: [0, 1, 2, 3].map((i) => dau0 + i * s), tiep: dau0 + 4 * s };
  });
  const tang4 = khacNhau(r, 4, 0, 10);
  const giam5 = khacNhau(r, 5, 0, 10);
  const asc = [...tang4].sort((p, q) => p - q);
  const sai4 = thu(() => {
    const s = tron(r, tang4);
    if (s.join() === asc.join() || s.join() === [...asc].reverse().join()) throw new Error('trùng');
    return s;
  });
  const desc5 = [...giam5].sort((p, q) => q - p);
  const sai5 = [...desc5];
  const k = int(r, 0, 3);
  [sai5[k], sai5[k + 1]] = [sai5[k + 1], sai5[k]];
  // Bài 5: quy luật hình lặp lại theo chu kì 3
  const ky = tron(r, ['■', '●', '▲', '★', '◆']).slice(0, 3);
  const thieu = int(r, 3, 5);
  const hang = Array.from({ length: 7 }, (_, i) => (i === thieu ? '?' : ky[i % 3]));
  // Bài 8: nối 5 phép tính với kết quả
  const kqs = khacNhau(r, 5, 0, 10);
  const top = kqs.map((v) => ra(r, v));
  const bottom = tron(r, kqs.map(String));
  const beNhat = top[kqs.indexOf(Math.min(...kqs))];
  return {
    ...giuaKi(21, tracNghiem(21, 5)),
    description: 'Quy luật dãy số, xếp thứ tự, tìm số chưa biết và nối phép tính với kết quả.',
    bai: [
      { title: `Bài 1: Số thích hợp điền vào chỗ trống là: ......... + ${a1} = ${t1}`, blocks: [{ t: 'mc', ...mcSo(r, t1 - a1, 0, 10) }] },
      { title: `Bài 2: Tìm số thích hợp để đặt vào dấu “?”   [ ${day4.join(', ')}, ? ]`, blocks: [{ t: 'mc', ...mcSo(r, tiep, 0, 10) }] },
      { title: `Bài 3: Các số ${tang4.join(', ')} được xếp theo thứ tự từ bé đến lớn là`, blocks: [{ t: 'mc', opts: tron(r, [[...asc].reverse(), sai4, asc]).map((x) => x.join(', ')), ans: asc.join(', '), cols: 3 }] },
      { title: `Bài 4: Các số ${giam5.join(', ')} được xếp theo thứ tự từ lớn đến bé là:`, blocks: [{ t: 'mc', opts: tron(r, [[...desc5].reverse(), desc5, sai5]).map((x) => x.join(', ')), ans: desc5.join(', '), cols: 3 }] },
      { title: 'Bài 5: Tìm hình thích hợp để đặt vào dấu “?”', blocks: [{ t: 'text', text: hang.join('   ') }, { t: 'mc', opts: tron(r, ky), ans: ky[thieu % 3], cols: 3 }] },
      { title: 'Bài 6: Điền số thích hợp vào ô trống', blocks: [{ t: 'grid', border: true, rows: [day10Moi(r, true), day10Moi(r, false)] }] },
      { title: 'Bài 7: Điền số thích hợp vào ô trống', blocks: [{ t: 'lines', cols: 3, items: khac(6, () => {
            const e = phep2(r);
            return `${e.replace(/ \d+$/, ' ?')} = ${kq(e)}`;
          }).map((s) => calc(s, true)) }] },
      {
        title: 'Bài 8: Nối. Sau đó tô màu vào phép tính có kết quả bé nhất.',
        blocks: [matchBlock(top, bottom, 'box', 'apple'), { t: 'mc', q: 'Phép tính có kết quả bé nhất (tô màu):', opts: top.map(m), ans: m(beNhat), cols: 5 }],
      },
    ],
  };
}

function de23(): RawPhieu {
  const r = hat(1, 23);
  const nums = khacNhau(r, 7, 0, 10);
  return {
    ...giuaKi(23, { head: ['KIỂM TRA GIỮA KÌ 1', 'MÔN: TOÁN - Đề 23', ''] }),
    description: 'Xếp thứ tự, dãy số, so sánh, tách – gộp số và tính hai phép tính liên tiếp.',
    bai: [
      { title: `Bài 1: (3 điểm) Viết các số ${nums.join(', ')}`, diem: 3, blocks: [{ t: 'lines', bullet: true, items: [`Xếp các số theo thứ tự từ bé đến lớn là: ${xep(nums)}`, `Xếp các số theo thứ tự từ lớn đến bé : ${xep(nums, true)}`] }] },
      { title: 'Bài 2: (1 điểm) Điền số thích hợp:', diem: 1, blocks: [{ t: 'lines', cols: 3, items: khac(6, (i) => ineqItem(r, i < 3 ? 'e > ?' : 'e < ?', false)) }] },
      { title: 'Bài 3: (2 điểm) Điền số vào ô trống:', diem: 2, blocks: [arrows4(r)] },
      { title: 'Bài 4: (2 điểm) Điền dấu >, <, =', diem: 2, blocks: [cmpN(r, ['so'], 8, 4)] },
      { title: 'Bài 5: (2 điểm) Tách - gộp số (viết các số còn thiếu)', diem: 2, blocks: [trees4(r, 'circle')] },
      { title: 'Bài 6: (1 điểm) Viết phép tính thích hợp', diem: 1, blocks: [eqCong(r)] },
      { title: 'Bài 7: (1 điểm) Khoanh vào đáp án đúng', diem: 1, blocks: [{ t: 'row', cols: [[mcCucTri(r, 'a, Số nào lớn nhất?', true)], [mcCucTri(r, 'b, Số nào bé nhất?', false)]] }] },
      { title: 'Bài 8: (1 điểm) Viết số thích hợp', diem: 1, blocks: [{ t: 'lines', cols: 2, boxed: true, items: khac(2, () => haiPhep(r)).map((e) => calc(`${e} = ?`)) }] },
    ],
  };
}

function de28(): RawPhieu {
  const r = hat(1, 28);
  const a = int(r, 3, 7);
  const t = int(r, a + 2, 10);
  const c = int(r, 6, 10);
  const d = int(r, 2, 4);
  const so = int(r, 0, 9);
  const nhoHon = (x: number) => Array.from({ length: x }, (_, i) => i);
  const muiTen = () => {
    const x0 = int(r, 1, 6);
    const p = int(r, 1, 10 - x0);
    const q = int(r, 1, x0 + p);
    return { cells: [String(x0), String(x0 + p), String(x0 + p - q)], labels: [`+ ${dot(p)}`, `− ${dot(q)}`], shapes: ['tri', 'circle', 'box'] };
  };
  return {
    ...giuaKi(28, tracNghiem(28, 4)),
    description: 'Đếm số lượng, tìm số thỏa điều kiện, tính và nối hai phép tính bằng nhau.',
    bai: [
      { title: 'Bài 1: Số?', blocks: [picsDem(r, khacNhau(r, 4, 3, 10), true)] },
      { title: `Bài 2: Số cần điền vào chỗ chấm là: ${a} + ......... > ${t}`, blocks: [{ t: 'mc', ...mcSo(r, t - a + 1, 0, 10, nhoHon(t - a + 1)) }] },
      { title: `Bài 3: Số cần điền vào chỗ chấm là: ${c} - ............. < ${d}`, blocks: [{ t: 'mc', ...mcSo(r, c - d + 1, 0, 10, nhoHon(c - d + 1)) }] },
      { title: `Bài 4: Số liền sau số ${so} là số:`, blocks: [{ t: 'mc', ...mcSo(r, so + 1, Math.max(0, so - 2), Math.min(10, so + 3)) }] },
      { title: 'Bài 6: Tính', blocks: [tinh4(khac(8, (i) => `${phep2(r, i % 2 ? 'tru' : 'cong')} = ?`))] },
      { title: 'Bài 7: Điền số thích hợp vào chỗ chấm', blocks: [{ t: 'arrows', rows: [muiTen(), muiTen()] }] },
      { title: 'Bài 8: Nối hai phép tính có kết quả giống nhau', blocks: [noiBangNhau(r, 5, 'box')] },
    ],
  };
}

/* ─────────── Ôn tập học kì 1 ─────────── */

/** Bộ 6 số có đúng hai cặp cộng lại bằng S, có số lớn hơn và bé hơn ngưỡng T. */
function boSo(r: R) {
  return thu(() => {
    const S = int(r, 7, 10);
    const [p, q] = khacNhau(r, 2, 1, Math.floor((S - 1) / 2));
    const cap = [p, S - p, q, S - q];
    const them = khacNhau(r, 2, 0, 10);
    const nums = [...cap, ...them];
    if (new Set(nums).size < 6) throw new Error('trùng');
    let soCap = 0;
    for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) if (nums[i] + nums[j] === S) soCap++;
    if (soCap !== 2) throw new Error('thừa cặp');
    const T = int(r, 4, 6);
    const lon = nums.filter((x) => x > T);
    const be = nums.filter((x) => x < T);
    if (!lon.length || !be.length || lon.length > 3 || be.length > 3) throw new Error('lệch');
    return { nums: tron(r, nums), S, T, p, q, lon, be };
  });
}
const tapO = (xs: number[]) => xs.map(() => dot(xs.join('|'))).join(', ');

function onTap1(): RawPhieu {
  const r = hat(2, 1);
  const b = boSo(r);
  return {
    ...onTap(1),
    description: 'Tính, tìm số chưa biết, điền dấu + / −, so sánh với một số và viết phép tính theo tranh.',
    bai: [
      { title: 'Bài 1: Tính:', blocks: [tinhN(r, 'tron')] },
      { title: 'Bài 2: Số?', blocks: [soN(r, 'tron', true)] },
      { title: 'Bài 3: Điền dấu +/-', blocks: [dauN(r)] },
      {
        title: `Bài 4: Cho các số: ${b.nums.join(', ')}`,
        blocks: [
          {
            t: 'lines',
            items: [
              `a. Các số lớn hơn ${b.T} là: ${tapO(b.lon)}`,
              `b. Các số bé hơn ${b.T} là: ${tapO(b.be)}`,
              `c. Các số cộng với nhau bằng ${b.S} là: ${dot(`${b.p}|${b.S - b.p}`)} và ${dot(`${b.S - b.p}|${b.p}`)}; ${dot(`${b.q}|${b.S - b.q}`)} và ${dot(`${b.S - b.q}|${b.q}`)}`,
              `d. Sắp xếp theo thứ tự từ bé đến lớn: ${xep(b.nums)}`,
            ],
          },
        ],
      },
      { title: 'Bài 5: Viết phép tính phù hợp với hình:', blocks: [eqN(r, 3)] },
    ],
  };
}

function onTap2(): RawPhieu {
  const r = hat(2, 2);
  const nums = thu(() => {
    const xs = khacNhau(r, 5, 0, 10);
    if (Math.max(...xs) + Math.min(...xs) > 10) throw new Error('quá 10');
    return xs;
  });
  const tg_ = int(r, 4, 8);
  const vg = int(r, 2, 5);
  return {
    ...onTap(2),
    description: 'Cộng ba số, tìm số chưa biết, điền số thích hợp, đếm hình và viết phép tính theo tranh.',
    bai: [
      { title: 'Bài 1: Tính:', blocks: [tinhN(r, 'cong')] },
      { title: 'Bài 2: Số?', blocks: [soN(r, 'tron', true)] },
      { title: 'Bài 3: Số?', blocks: [ineqN(r)] },
      {
        title: `Bài 4: Cho các số: ${nums.join(', ')}`,
        blocks: [
          {
            t: 'row',
            widths: ['3fr', '2fr'],
            cols: [
              [{ t: 'lines', items: [`a. Số lớn nhất là: ${dot(Math.max(...nums))}`, `b. Số bé nhất là: ${dot(Math.min(...nums))}`, `c. Số lớn nhất cộng số bé nhất bằng: ${dot(Math.max(...nums) + Math.min(...nums))}`] }],
              [
                { t: 'text', text: 'Bài 5: Đếm hình:' },
                hinhBlock(r, [{ kind: 'tamgiac', n: tg_ }, { kind: 'vuong', n: vg }, { kind: 'tron', n: int(r, 1, 3) }]),
                { t: 'lines', items: [`Có ${dot(tg_)} hình tam giác`, `Có ${dot(vg)} hình vuông`] },
              ],
            ],
          },
        ],
      },
      { title: 'Bài 5: Viết phép tính phù hợp với hình:', blocks: [eqN(r, 3)] },
    ],
  };
}

function onTap3(): RawPhieu {
  const r = hat(2, 3);
  const bt7 = thu(() => {
    const xs = khac(7, () => phep2(r, r() < 0.75 ? 'tru' : 'cong'));
    const vs = xs.map(kq);
    if (vs.filter((v) => v === Math.max(...vs)).length !== 1) throw new Error('nhiều số lớn nhất');
    return xs;
  });
  const lonNhat = bt7.reduce((x, y) => (kq(y) > kq(x) ? y : x));
  const tg_ = int(r, 3, 6);
  const vg = int(r, 2, 4);
  return {
    ...onTap(3),
    description: 'Phép trừ trong phạm vi 10, tìm số chưa biết, so sánh hai biểu thức và đếm hình.',
    bai: [
      { title: 'Bài 1: Tính:', blocks: [tinhN(r, 'tru')] },
      { title: 'Bài 2: Số?', blocks: [soN(r, 'tru', false)] },
      { title: 'Bài 3: Dấu > < = ?', blocks: [cmpN(r, ['bb', 'b3', 'bb'], 9, 3)] },
      {
        title: 'Bài 4: Tô màu phép tính có kết quả lớn nhất:',
        blocks: [
          {
            t: 'row',
            widths: ['3fr', '2fr'],
            cols: [
              [{ t: 'mc', opts: bt7.map(m), ans: m(lonNhat), cols: 3 }],
              [
                { t: 'text', text: 'Bài 5: Đếm hình:' },
                hinhBlock(r, [{ kind: 'tamgiac', n: tg_ }, { kind: 'vuong', n: vg }, { kind: 'chunhat', n: int(r, 1, 2) }]),
                { t: 'lines', items: [`Có ${dot(tg_)} hình tam giác`, `Có ${dot(vg)} hình vuông`] },
              ],
            ],
          },
        ],
      },
      { title: 'Viết phép tính phù hợp với hình:', blocks: [eqN(r, 3)] },
    ],
  };
}

function onTap4(): RawPhieu {
  const r = hat(2, 4);
  const A = khacNhau(r, 5, 0, 10);
  const B = khacNhau(r, 5, 0, 10);
  const kqs = Array.from({ length: 6 }, () => int(r, 2, 10));
  const top = kqs.map((v) => ra(r, v));
  const bottom = tron(r, kqs.map((v, i) => ra(r, v, top[i])));
  const tg_ = int(r, 3, 6);
  const vg = int(r, 1, 3);
  const so8 = ['a - ? > t', '? + a = t', 'a + ? < t', '? - a = t', 'a + ? = t', '? - a < t', 'a - ? = t', '? + a > t'];
  return {
    ...onTap(4),
    description: 'Tính, so sánh biểu thức, số lớn nhất – bé nhất, xếp thứ tự, nối phép tính bằng nhau và đếm hình.',
    bai: [
      { title: 'Bài 1: Tính:', blocks: [tinhN(r, 'tron')] },
      {
        title: 'Bài 2: Dấu >, <, =',
        blocks: [
          {
            t: 'row',
            widths: ['3fr', '2fr'],
            cols: [
              [cmpN(r, ['bs', 'b3'], 8, 2)],
              [{ t: 'text', text: 'Bài 3: Số?' }, { t: 'lines', cols: 2, items: khac(8, (i) => ineqItem(r, so8[i], false)) }],
            ],
          },
        ],
      },
      {
        title: `Bài 3: a. Cho các số: ${A.join(', ')}      b. Cho các số: ${B.join(', ')}`,
        blocks: [
          {
            t: 'row',
            cols: [
              [{ t: 'lines', bullet: true, items: [`Số lớn nhất là: ${dot(Math.max(...A))}`, `Số bé nhất là: ${dot(Math.min(...A))}`, `Xếp theo thứ tự từ bé đến lớn: ${xepO(A, false)}`] }],
              [{ t: 'lines', bullet: true, items: [`Số lớn nhất là: ${dot(Math.max(...B))}`, `Số bé nhất là: ${dot(Math.min(...B))}`, `Xếp theo thứ tự từ lớn đến bé: ${xepO(B, true)}`] }],
            ],
          },
        ],
      },
      {
        title: 'Bài 4: Nối các phép tính có kết quả bằng nhau:',
        blocks: [
          {
            t: 'row',
            widths: ['3fr', '1fr'],
            cols: [
              [matchBlock(top, bottom, 'worm', 'worm')],
              [
                { t: 'text', text: 'Bài 5: Số?' },
                hinhBlock(r, [{ kind: 'tamgiac', n: tg_ }, { kind: 'vuong', n: vg }, { kind: 'tron', n: int(r, 1, 2) }], 150),
                { t: 'lines', items: [`Có ${dot(tg_)} hình tam giác`, `Có ${dot(vg)} hình vuông`] },
              ],
            ],
          },
        ],
      },
      { title: 'Bài 6: Viết phép tính phù hợp với hình:', blocks: [eqN(r, 3)] },
    ],
  };
}

function onTap5(): RawPhieu {
  const r = hat(2, 5);
  const viDu = phep2(r, 'tru');
  const lp = int(r, 2, 5);
  const hop = int(r, 1, 4);
  return {
    ...onTap(5),
    description: 'Tính nhẩm, so sánh, chuỗi phép tính trên ngôi sao, đúng – sai và đếm khối.',
    bai: [
      { title: 'Bài 1: Tính:', blocks: [tinhN(r, 'tron')] },
      { title: 'Bài 2: Số?', blocks: [soN(r, 'tron', false)] },
      { title: 'Bài 3: Dấu > < = ?', blocks: [cmpN(r, ['bb', 'bb', 'b3'], 12, 3)] },
      {
        title: 'Bài 4: Số?',
        blocks: [
          {
            t: 'row',
            widths: ['3fr', '1fr'],
            cols: [
              [{ t: 'arrows', shape: 'star', rows: [chuoiMoi(r, 4, (i) => i > 0), chuoiMoi(r, 4, (i) => i > 0), chuoiMoi(r, 4, (i) => i !== 2)] }],
              [{ t: 'text', text: 'Bài 5: Đ/S?' }, { t: 'lines', items: [`${m(viDu)} = ${kq(viDu) + 1}  S`, ...khac(3, () => `${phep2(r, 'tru')} ${pick(r, ['=', '<', '>'])} ${int(r, 0, 9)}`).map(ds)] }],
            ],
          },
        ],
      },
      { title: 'Bài 6: Viết phép tính phù hợp với hình:', blocks: [eqN(r, 2)] },
      {
        title: 'Bài 7: Số?',
        blocks: [{ t: 'row', widths: ['1fr', '1fr'], cols: [[hinhBlock(r, tron(r, [{ kind: 'lapphuong' as const, n: lp }, { kind: 'hop' as const, n: hop }]), 200)], [{ t: 'lines', items: [`Có: ${dot(lp)} khối lập phương`, `${dot(hop)} khối hộp chữ nhật`] }]] }],
      },
    ],
  };
}

function onTap6(): RawPhieu {
  const r = hat(2, 6);
  const gt = khacNhau(r, 4, 5, 10);
  const vals = tron(r, [...gt, ...Array.from({ length: 3 }, () => pick(r, gt))]);
  const top = khac(7, (i) => ra(r, vals[i], undefined, r() < 0.5));
  const A = khacNhau(r, 5, 0, 10);
  const B = khacNhau(r, 5, 0, 10);
  const [i1, i2] = tron(r, MAU_DEM).slice(0, 2);
  const a = int(r, 2, 5);
  const b = int(r, 1, 10 - a);
  return {
    ...onTap(6),
    description: 'Nối phép tính với kết quả, tìm số chưa biết, điền số, xếp thứ tự và viết phép tính theo tranh.',
    bai: [
      { title: 'Bài 1: Nối', blocks: [matchBlock(top, tron(r, gt).map(String), 'worm', 'leaf')] },
      { title: 'Bài 2: Số?', blocks: [soN(r, 'tron', true)] },
      { title: 'Bài 3: Số?', blocks: [ineqN(r)] },
      {
        title: `Bài 4: a. Cho các số: ${A.join(', ')}      b. Cho các số: ${B.join(', ')}`,
        blocks: [{ t: 'row', cols: [[{ t: 'lines', items: ['- Xếp theo thứ tự từ bé đến lớn:', xepO(A, false)] }], [{ t: 'lines', items: ['- Xếp theo thứ tự từ lớn đến bé:', xepO(B, true)] }]] }],
      },
      {
        title: 'Bài 5: Viết phép tính phù hợp với hình:',
        blocks: [{ t: 'eq', items: [...eqN(r, 2).items, { nhom: [{ icon: i1, n: a }, { icon: i2, n: b }], ans: 'any' }] }],
      },
    ],
  };
}

function onTapTachGop(n: number, hangIneq?: string[][]): RawPhieu {
  const r = hat(2, n);
  return {
    ...onTap(n),
    description: 'Tính, tìm số chưa biết, điền số thích hợp, tách – gộp số và viết phép tính theo tranh.',
    bai: [
      { title: 'Bài 1: Tính:', blocks: [tinhN(r, 'tron')] },
      { title: 'Bài 2: Số?', blocks: [soN(r, 'tron', false)] },
      { title: 'Bài 3: Số?', blocks: [ineqN(r, hangIneq)] },
      { title: 'Bài 4: Số?', blocks: [trees6(r)] },
      { title: 'Bài 5: Viết phép tính phù hợp với hình:', blocks: [eqN(r, 3)] },
    ],
  };
}

function onTap9(): RawPhieu {
  const r = hat(2, 9);
  const gt = khacNhau(r, 3, 5, 10);
  const top = tron(
    r,
    gt.flatMap((v) => {
      const x = ra(r, v);
      return [x, ra(r, v, x)];
    }),
  );
  return {
    ...onTap(9),
    description: 'Tính, tìm số bị trừ – số trừ, so sánh, nối phép tính với kết quả, tháp số và viết phép tính theo tranh.',
    bai: [
      { title: 'Bài 1: Tính:', blocks: [tinhN(r, 'tron', 15)] },
      { title: 'Bài 2: Số?', blocks: [soN(r, 'tru', false)] },
      { title: 'Bài 3: Dấu > < = ?', blocks: [cmpN(r, ['so', 'so', 'bb', 'bb'], 16, 4)] },
      { title: 'Bài 4: Nối?', blocks: [{ t: 'row', widths: ['3fr', '1fr'], cols: [[matchBlock(top, gt.map(String), 'box', 'fish')], [{ t: 'pyramid', rows: thapMoi(r) }]] }] },
      { title: 'Bài 5: Viết phép tính phù hợp với hình:', blocks: [eqN(r, 3)] },
    ],
  };
}

function onTap10(): RawPhieu {
  const r = hat(2, 10);
  return {
    ...onTap(10),
    description: 'Cộng trừ, tìm số chưa biết, so sánh, chuỗi phép cộng, tháp số và viết phép tính theo tranh.',
    bai: [
      { title: 'Bài 1: Tính:', blocks: [tinhN(r, 'tron')] },
      { title: 'Bài 2: Số?', blocks: [soN(r, 'cong', false)] },
      { title: 'Bài 3: Dấu > < = ?', blocks: [cmpN(r, ['so', 'so', 'bb', 'bb'], 16, 4)] },
      {
        title: 'Bài 4: Số?',
        blocks: [
          {
            t: 'row',
            widths: ['3fr', '1fr'],
            cols: [
              [{ t: 'arrows', shape: 'pot', rows: [chuoiMoi(r, 5, (i) => i > 0, true), chuoiMoi(r, 5, (i) => i > 0, true), chuoiMoi(r, 5, (i) => i !== 2, true)] }],
              [{ t: 'pyramid', rows: thapMoi(r) }],
            ],
          },
        ],
      },
      { title: 'Bài 5: Viết phép tính phù hợp với hình:', blocks: [eqN(r, 3)] },
    ],
  };
}

const PHIEU: RawPhieu[] = [
  de1(),
  de4(),
  de10(),
  de13(),
  de19(),
  de21(),
  de23(),
  de28(),
  onTap1(),
  onTap2(),
  onTap3(),
  onTap4(),
  onTap5(),
  onTap6(),
  onTapTachGop(7),
  onTapTachGop(8, [['e < ?', 'e > ?', '? > e', '? < e']]),
  onTap9(),
  onTap10(),
];

export const DE_TOAN: RawPhieu[] = PHIEU.map((p) => ({ ...p, bai: p.bai.map((b) => ({ ...b, title: m(b.title) })) }));
