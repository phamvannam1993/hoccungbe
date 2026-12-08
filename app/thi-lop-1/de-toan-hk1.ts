// Toán lớp 1 — 30 đề Kiểm tra cuối học kì 1, tự soạn theo sách Toán 1 tập 1 — Kết nối tri thức với cuộc sống:
//   Chủ đề 1 Các số từ 0 đến 10 (nhiều hơn – ít hơn – bằng nhau, so sánh số, mấy và mấy)
//   Chủ đề 2 Làm quen với một số hình phẳng (hình vuông, tròn, tam giác, chữ nhật)
//   Chủ đề 3 Phép cộng, phép trừ trong phạm vi 10
//   Chủ đề 4 Làm quen với một số hình khối (khối lập phương, khối hộp chữ nhật; vị trí, định hướng trong không gian)
// Tập 1 chưa học "bài toán có lời văn" (Phép tính / Trả lời) — câu tình huống viết phép tính vào 4 ô như sách.
//
// Khung đề theo kiểu đề cuối kì 1 hay gặp (Thông tư 27): 10 câu × 1 điểm = 10 điểm.
//   I. Trắc nghiệm (4 câu): số và thứ tự · kết quả phép tính · số cần điền · hình học / khối / vị trí
//   II. Tự luận (6 câu): tính · điền dấu · số? · viết phép tính theo tranh · bài toán có lời văn · câu vận dụng
// Mỗi câu có vài dạng; đề thứ n lấy dạng theo n nên 30 đề phủ đủ các dạng, không đề nào trùng đề nào.
// Dạng bài lấy từ đề giữa kì 1 và phiếu ôn tập học kì 1 (hàm sinh trong de-toan.ts). Số liệu sinh theo hạt giống
// riêng từng đề — cố định, tải lại không đổi. Đáp án do giai.ts tự tính.

import { calc, dau, ds, hoPhepTinh, kq } from './giai';
import type { Nhom, RawBai, RawBlock, RawPhieu } from './kieu';
import { int, khacNhau, mcCucTri, mcSo, pick, rngOf, tron, type R } from './de-toan-them';
import {
  anSo,
  chuoiMoi,
  arrows4,
  cmpN,
  eqN,
  hinhBlock,
  ineqItem,
  matchBlock,
  picsDem,
  khac,
  m,
  noiBangNhau,
  phep2,
  phep3,
  ra,
  thapMoi,
  thu,
  tinh4,
  trees4,
  trees6,
} from './de-toan';

const hat = (n: number) => rngOf(n * 104729 + 9001);
const cau = (so: number, ten: string, blocks: RawBlock[]): RawBai => ({ title: `Câu ${so}: (1 điểm) ${ten}`, diem: 1, blocks });

/* ─────────── I. Trắc nghiệm ─────────── */

/** Câu 1 — số và thứ tự trong phạm vi 10. */
const DO_VAT = [
  { icon: '🍎', ten: 'quả táo' },
  { icon: '🍐', ten: 'quả lê' },
  { icon: '🐟', ten: 'con cá' },
  { icon: '🐤', ten: 'con gà con' },
  { icon: '⭐', ten: 'ngôi sao' },
  { icon: '🎈', ten: 'quả bóng bay' },
  { icon: '🚗', ten: 'chiếc ô tô' },
  { icon: '🌸', ten: 'bông hoa' },
  { icon: '✏️', ten: 'chiếc bút chì' },
  { icon: '🍌', ten: 'quả chuối' },
];

function cau1(r: R, n: number): RawBai {
  switch (n % 6) {
    case 5: {
      // Số tiếp theo của dãy cách đều (Đề giữa kì 21, Bài 2)
      const { day4, tiep } = thu(() => {
        const buoc = pick(r, [1, 2]);
        const tang = r() < 0.6;
        const dau0 = tang ? int(r, 0, 10 - 4 * buoc) : int(r, 4 * buoc, 10);
        const s = tang ? buoc : -buoc;
        return { day4: [0, 1, 2, 3].map((i) => dau0 + i * s), tiep: dau0 + 4 * s };
      });
      return cau(1, `Số thích hợp đặt vào dấu “?” là:   ${day4.join(', ')}, ?`, [{ t: 'mc', ...mcSo(r, tiep) }]);
    }
    case 4: {
      // Nhiều hơn, ít hơn, bằng nhau (Chủ đề 1)
      const [x, y] = tron(r, DO_VAT);
      const a = int(r, 2, 8);
      const b = r() < 0.25 ? a : thu(() => {
        const v = int(r, 2, 8);
        if (v === a) throw new Error('trùng');
        return v;
      });
      const dung = a > b ? 'nhiều hơn' : a < b ? 'ít hơn' : 'bằng';
      return cau(1, `Số ${x.ten} ......... số ${y.ten}`, [
        { t: 'nhom', nhom: [{ icon: x.icon, n: a }] },
        { t: 'nhom', nhom: [{ icon: y.icon, n: b }] },
        { t: 'mc', opts: ['nhiều hơn', 'ít hơn', 'bằng'], ans: dung, cols: 3 },
      ]);
    }
    case 0:
      return cau(1, 'Khoanh vào chữ đặt trước câu trả lời đúng', [{ t: 'row', cols: [[mcCucTri(r, 'a) Số nào lớn nhất?', true)], [mcCucTri(r, 'b) Số nào bé nhất?', false)]] }]);
    case 1: {
      const [x, y] = khacNhau(r, 2, 2, 9);
      return cau(1, 'Khoanh vào chữ đặt trước câu trả lời đúng', [
        { t: 'row', cols: [[{ t: 'mc', q: `a) Số liền sau của ${x} là:`, ...mcSo(r, x + 1, Math.max(0, x - 2), Math.min(10, x + 3)) }], [{ t: 'mc', q: `b) Số liền trước của ${y} là:`, ...mcSo(r, y - 1, Math.max(0, y - 3), Math.min(10, y + 2)) }]] },
      ]);
    }
    case 2: {
      const nums = khacNhau(r, 4, 0, 10);
      const asc = [...nums].sort((a, b) => a - b);
      const sai = thu(() => {
        const s = tron(r, nums);
        if (s.join() === asc.join() || s.join() === [...asc].reverse().join()) throw new Error('trùng');
        return s;
      });
      return cau(1, `Các số ${nums.join(', ')} xếp theo thứ tự từ bé đến lớn là:`, [{ t: 'mc', opts: tron(r, [asc, [...asc].reverse(), sai]).map((x) => x.join(', ')), ans: asc.join(', '), cols: 3 }]);
    }
    default: {
      const nguong = int(r, 3, 7);
      const be = int(r, 0, nguong - 1);
      const lon = khacNhau(r, 3, nguong, 10);
      return cau(1, `Trong các số dưới đây, số nào bé hơn ${nguong}?`, [{ t: 'mc', opts: tron(r, [be, ...lon]).map(String), ans: String(be) }]);
    }
  }
}

/** Câu 2 — kết quả phép tính. */
function cau2(r: R, n: number): RawBai {
  const e = n % 3 === 2 ? phep3(r) : phep2(r, n % 3 === 0 ? 'cong' : 'tru');
  return cau(2, `Kết quả của phép tính ${m(e)} là:`, [{ t: 'mc', ...mcSo(r, kq(e), Math.max(0, kq(e) - 3), Math.min(10, kq(e) + 3)) }]);
}

/** Câu 3 — số thích hợp điền vào chỗ chấm. */
function cau3(r: R, n: number): RawBai {
  switch (n % 4) {
    case 3: {
      // Đề giữa kì 28, Bài 2: chỉ một lựa chọn làm phép so sánh đúng
      const a = int(r, 1, 5);
      const t = int(r, a + 3, 9);
      return cau(3, `Số cần điền vào chỗ chấm để có ${a} + ...... > ${t} là:`, [{ t: 'mc', ...mcSo(r, t - a + 1, 0, 10, Array.from({ length: t - a + 1 }, (_, i) => i)) }]);
    }
    case 0: {
      const a = int(r, 2, 7);
      const t = int(r, a + 1, 10);
      return cau(3, `Số thích hợp điền vào chỗ chấm: ${a} + ...... = ${t}`, [{ t: 'mc', ...mcSo(r, t - a) }]);
    }
    case 1: {
      const a = int(r, 5, 10);
      const t = int(r, 0, a - 1);
      return cau(3, m(`Số thích hợp điền vào chỗ chấm: ${a} - ...... = ${t}`), [{ t: 'mc', ...mcSo(r, a - t) }]);
    }
    default: {
      // Tách – gộp: "t gồm a và ..."
      const t = int(r, 5, 10);
      const a = int(r, 1, t - 1);
      return cau(3, `${t} gồm ${a} và ......`, [{ t: 'mc', ...mcSo(r, t - a) }]);
    }
  }
}

/** Câu vị trí: ảnh con vật SẴN CÓ trong public/assets/icons (không dùng emoji). */
const CON_VAT = [
  { img: '/assets/icons/tho_trang.jpg', ten: 'thỏ trắng' },
  { img: '/assets/icons/cun_con.jpg', ten: 'cún con' },
  { img: '/assets/icons/meo_con.jpg', ten: 'mèo con' },
  { img: '/assets/icons/gau_truc.jpg', ten: 'gấu trúc' },
  { img: '/assets/icons/su_tu_con.jpg', ten: 'sư tử con' },
  { img: '/assets/icons/chim_canh_cut.jpg', ten: 'chim cánh cụt' },
  { img: '/assets/icons/khung_long.jpg', ten: 'khủng long' },
  { img: '/assets/icons/cao_nho.jpg', ten: 'cáo nhỏ' },
];
/** Hàng con vật từ trái sang phải, tên dưới mỗi ảnh. */
const hangConVat = (hang: typeof CON_VAT): RawBlock => ({ t: 'cards', cols: hang.length, items: hang.map((x) => ({ img: x.img, word: x.ten })) });
/** Câu 4 — hình phẳng / khối / vị trí. */
function cau4(r: R, n: number): RawBai {
  switch (n % 4) {
    case 3: {
      // Vị trí: ở giữa
      const hang = tron(r, CON_VAT).slice(0, 5);
      const k = int(r, 1, 3);
      const nhieu = hang.filter((_, i) => i !== k).slice(0, 2);
      return cau(4, `Con vật ở giữa ${hang[k - 1].ten} và ${hang[k + 1].ten} là:`, [
        hangConVat(hang),
        { t: 'mc', opts: tron(r, [hang[k], ...nhieu]).map((x) => x.ten), ans: hang[k].ten, cols: 3 },
      ]);
    }
    case 0: {
      const dem = { tron: int(r, 1, 4), vuong: int(r, 1, 4), tamgiac: int(r, 2, 6), chunhat: int(r, 1, 3) };
      const kind = pick(r, ['tron', 'vuong', 'tamgiac', 'chunhat'] as const);
      const ten = { tron: 'hình tròn', vuong: 'hình vuông', tamgiac: 'hình tam giác', chunhat: 'hình chữ nhật' }[kind];
      return cau(4, `Hình bên có bao nhiêu ${ten}?`, [
        { t: 'row', widths: ['2fr', '3fr'], cols: [[hinhBlock(r, [{ kind: 'tron', n: dem.tron }, { kind: 'vuong', n: dem.vuong }, { kind: 'tamgiac', n: dem.tamgiac }, { kind: 'chunhat', n: dem.chunhat }], 220)], [{ t: 'mc', ...mcSo(r, dem[kind], 1, 8) }]] },
      ]);
    }
    case 1: {
      const lp = int(r, 1, 5);
      const hop = int(r, 1, 5);
      const hoi = r() < 0.5;
      return cau(4, `Hình bên có bao nhiêu ${hoi ? 'khối lập phương' : 'khối hộp chữ nhật'}?`, [
        { t: 'row', widths: ['2fr', '3fr'], cols: [[hinhBlock(r, [{ kind: 'lapphuong', n: lp }, { kind: 'hop', n: hop }], 220)], [{ t: 'mc', ...mcSo(r, hoi ? lp : hop, 1, 7) }]] },
      ]);
    }
    default: {
      const hang = tron(r, CON_VAT).slice(0, 5);
      const k = int(r, 1, 3);
      const phai = r() < 0.5;
      const dung = hang[phai ? k + 1 : k - 1];
      const nhieu = hang.filter((_, i) => i !== k && i !== (phai ? k + 1 : k - 1)).slice(0, 2);
      return cau(4, `Con vật ở ngay bên ${phai ? 'phải' : 'trái'} ${hang[k].ten} là:`, [
        hangConVat(hang),
        { t: 'mc', opts: tron(r, [dung, ...nhieu]).map((x) => x.ten), ans: dung.ten, cols: 3 },
      ]);
    }
  }
}

/* ─────────── II. Tự luận ─────────── */

/** Câu 5 — Tính: 4 phép hai số + 2 phép ba số. */
function cau5(r: R): RawBai {
  const xs = khac(6, (i) => `${i < 2 ? phep2(r, 'cong') : i < 4 ? phep2(r, 'tru') : phep3(r)} = ?`);
  return cau(5, 'Tính:', [{ t: 'lines', cols: 2, items: xs.map((s) => calc(s)) }]);
}

/** Câu 6 — Điền dấu >, <, =. */
function cau6(r: R, n: number): RawBai {
  const mau = n % 2 ? (['so', 'bs', 'bs', 'bb'] as const) : (['bs', 'bb', 'bs', 'b3'] as const);
  return cau(6, 'Điền dấu >, <, = thích hợp vào chỗ chấm:', [cmpN(r, [...mau], 4, 2, false)]);
}

/** Câu 7 — Số?: tách – gộp hoặc tìm số chưa biết. */
function cau7(r: R, n: number): RawBai {
  switch (n % 6) {
    case 0: return cau(7, 'Số?', [trees4(r, n % 2 ? 'circle' : 'square')]);
    case 1: return cau(7, 'Số?', [tinh4(khac(4, (i) => anSo(r, i % 2 ? 'tru' : 'cong', false)))]);
    case 2: return cau(7, 'Số?', [picsDem(r, khacNhau(r, 4, 3, 10), true)]);
    // Phiếu ôn tập 2, 6, 8: ô có nhiều đáp án đúng
    case 3: return cau(7, 'Số?', [{ t: 'lines', cols: 4, items: khac(4, (i) => ineqItem(r, ['a < ?', '? > a', 'e > ?', 'a + ? < t'][i])) }]);
    // Phiếu ôn tập 8: tách – gộp có sơ đồ ba nhánh
    case 4: return cau(7, 'Số?', [trees6(r)]);
    // Đề giữa kì 1, 4, 23: dãy số cách đều
    default: return cau(7, 'Số?', [arrows4(r)]);
  }
}

/** Câu 8 — Viết phép tính thích hợp với tranh. */
function cau8(r: R): RawBai {
  return cau(8, 'Viết phép tính thích hợp với mỗi tranh:', [eqN(r, 2)]);
}

/** Câu 9 — Bài toán có lời văn. */
function cau9(r: R, n: number): RawBai {
  const v = pick(r, DO_VAT);
  if (n % 2) {
    const a = int(r, 2, 7);
    const b = int(r, 1, 10 - a);
    return cau(9, `Viết phép tính thích hợp: Có ${a} ${v.ten}, thêm ${b} ${v.ten}. Hỏi có tất cả bao nhiêu ${v.ten}?`, [
      { t: 'eq', items: [{ nhom: [{ icon: v.icon, n: a }, { icon: v.icon, n: b }] as Nhom[], ans: hoPhepTinh(a, b).slice(0, 2) }] },
    ]);
  }
  const a = int(r, 5, 10);
  const b = int(r, 1, a - 1);
  return cau(9, `Viết phép tính thích hợp: Có ${a} ${v.ten}, bớt đi ${b} ${v.ten}. Hỏi còn lại bao nhiêu ${v.ten}?`, [
    { t: 'eq', items: [{ nhom: [{ icon: v.icon, n: a, gach: b }] as Nhom[], ans: [`${a}-${b}=${a - b}`] }] },
  ]);
}

/** Câu 10 — vận dụng: tháp số · điền dấu +/− · chuỗi phép tính · đúng/sai · nối phép tính bằng nhau. */
function cau10(r: R, n: number): RawBai {
  switch (n % 8) {
    case 5: {
      // Phiếu ôn tập 4: tô màu phép tính có kết quả lớn nhất
      const kqs = khacNhau(r, 4, 2, 10);
      const pt = kqs.map((v) => ra(r, v));
      return cau(10, 'Khoanh vào phép tính có kết quả lớn nhất:', [{ t: 'mc', opts: pt.map(m), ans: m(pt[kqs.indexOf(Math.max(...kqs))]), cols: 4 }]);
    }
    case 6: {
      // Phiếu ôn tập 6, 9: nối phép tính với kết quả
      const kqs = khacNhau(r, 4, 0, 10);
      const top = kqs.map((v) => (r() < 0.5 ? phep2(r, 'cong') : ra(r, v)));
      const vals = top.map((e) => kq(e));
      const duoi = tron(r, [...new Set(vals)].map(String));
      return cau(10, 'Nối phép tính với kết quả đúng:', [matchBlock(top, duoi, 'box', 'apple')]);
    }
    case 7: {
      // Phiếu ôn tập 1: hai số cộng lại bằng S
      const { nums, S, p } = thu(() => {
        const S = int(r, 6, 10);
        const p = int(r, 1, Math.floor((S - 1) / 2));
        const them = khacNhau(r, 3, 0, 10).filter((x) => x !== p && x !== S - p);
        const nums = [p, S - p, ...them].slice(0, 5);
        let cap = 0;
        for (let i = 0; i < nums.length; i++) for (let j = i + 1; j < nums.length; j++) if (nums[i] + nums[j] === S) cap++;
        if (nums.length < 5 || cap !== 1) throw new Error('cần đúng một cặp');
        return { nums: tron(r, nums), S, p };
      });
      const dung = `${p} và ${S - p}`;
      const sai = khac(3, () =>
        thu(() => {
          const [x, y] = tron(r, nums).slice(0, 2).sort((a, b) => a - b);
          if (x + y === S) throw new Error('đúng mất');
          return `${x} và ${y}`;
        }),
      );
      return cau(10, `Cho các số ${nums.join(', ')}. Hai số nào cộng lại bằng ${S}?`, [{ t: 'mc', opts: tron(r, [dung, ...sai]), ans: dung, cols: 2 }]);
    }
    case 0:
      return cau(10, 'Điền số thích hợp vào ô trống (số ở mỗi ô bằng tổng hai số ở hai ô ngay bên dưới):', [{ t: 'pyramid', rows: thapMoi(r) }]);
    case 1:
      return cau(10, 'Điền dấu +, − thích hợp vào ô trống:', [
        {
          t: 'lines',
          cols: 2,
          items: khac(4, (i) =>
            thu(() => {
              const e = i < 2 ? phep2(r) : phep3(r);
              const s = `${e.split(' ').map((t, j) => (j % 2 ? '?' : t)).join(' ')} = ${kq(e)}`;
              dau(s);
              return s;
            }),
          ).map(dau),
        },
      ]);
    case 2:
      return cau(10, 'Điền số thích hợp vào ô trống:', [{ t: 'arrows', rows: [chuoiMoi(r, 4, (i) => i > 0), chuoiMoi(r, 4, (i) => i % 2 === 1)] }]);
    case 3:
      return cau(10, 'Đúng ghi Đ, sai ghi S:', [
        {
          t: 'lines',
          cols: 2,
          items: khac(4, (i) => {
            const e = phep2(r);
            const v = kq(e);
            // nửa đúng nửa sai, so sánh với số gần kết quả
            const dung = i % 2 === 0;
            const [op, so] = thu(() => {
              const op = pick(r, ['>', '<', '='] as const);
              const x = int(r, Math.max(0, v - 2), Math.min(10, v + 2));
              const ok = op === '>' ? v > x : op === '<' ? v < x : v === x;
              if (ok !== dung) throw new Error('khác ý');
              return [op, x] as const;
            });
            return `${e} ${op} ${so}`;
          }).map(ds),
        },
      ]);
    default:
      return cau(10, 'Nối hai phép tính có kết quả bằng nhau:', [noiBangNhau(r, 4, 'box')]);
  }
}

/* ─────────── 30 đề ─────────── */

const TEN_C1 = ['tìm số lớn nhất, bé nhất', 'số liền trước, liền sau', 'xếp thứ tự các số', 'so sánh số', 'nhiều hơn, ít hơn, bằng nhau', 'dãy số cách đều'];
const TEN_C4 = ['đếm hình phẳng', 'khối lập phương, khối hộp chữ nhật', 'vị trí bên trái, bên phải', 'vị trí ở giữa'];
const TEN_C10 = ['tháp số', 'điền dấu +, −', 'chuỗi phép tính', 'đúng – sai', 'nối phép tính bằng nhau', 'tìm phép tính có kết quả lớn nhất', 'nối phép tính với kết quả', 'tìm hai số có tổng cho trước'];

function deHk1(n: number): RawPhieu {
  const r = hat(n);
  const bai = [cau1(r, n), cau2(r, n), cau3(r, n), cau4(r, n), cau5(r), cau6(r, n), cau7(r, n), cau8(r), cau9(r, n), cau10(r, n)];
  return {
    slug: `toan-hoc-ki-1-de-${n}`,
    title: `Kiểm tra cuối học kì 1 – Toán lớp 1 – Đề ${n}`,
    description: `Đề cuối kì 1 (10 câu, 10 điểm): ${TEN_C1[n % 6]}, cộng trừ trong phạm vi 10, ${TEN_C4[n % 4]}, viết phép tính theo tranh và tình huống, ${TEN_C10[n % 8]}.`,
    mon: 'toan',
    kieu: 'giua-ki',
    head: ['KIỂM TRA CUỐI HỌC KÌ 1', `MÔN: TOÁN - Đề ${n}`, ''],
    phan: { 0: 'I. TRẮC NGHIỆM (4 điểm) — Khoanh vào chữ đặt trước câu trả lời đúng', 4: 'II. TỰ LUẬN (6 điểm)' },
    thoiGian: 40,
    bai: bai.map((b) => ({ ...b, title: m(b.title) })),
  };
}

export const SO_DE_HK1 = 30;
export const DE_TOAN_HK1: RawPhieu[] = Array.from({ length: SO_DE_HK1 }, (_, i) => deHk1(i + 1));
