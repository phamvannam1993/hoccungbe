// Toán lớp 1 — 30 đề Kiểm tra cuối học kì 1, tự soạn theo sách Toán 1 tập 1 — Kết nối tri thức với cuộc sống:
//   Chủ đề 1 Các số từ 0 đến 10 (nhiều hơn – ít hơn – bằng nhau, so sánh số, mấy và mấy)
//   Chủ đề 2 Làm quen với một số hình phẳng (hình vuông, tròn, tam giác, chữ nhật)
//   Chủ đề 3 Phép cộng, phép trừ trong phạm vi 10
//   Chủ đề 4 Làm quen với một số hình khối (khối lập phương, khối hộp chữ nhật; vị trí, định hướng trong không gian)
//
// Khung đề (từ 27/12/2026, theo kiểu đề "Ôn tập học kì I" của sách bài tập — dạng câu giống, số liệu và lời tự soạn), 35 phút:
//   PHẦN I. TRẮC NGHIỆM (4 điểm) — 8 câu × 0,5 điểm, khoanh chữ A, B, C, D:
//     Câu 1 kết quả phép tính ba số · Câu 2 lớn nhất, bé nhất, liền trước – liền sau, xếp thứ tự ·
//     Câu 3 phép tính đúng / có kết quả bằng, lớn hơn … · Câu 4 hình phẳng, hình khối, đếm hình, đếm khối ·
//     Câu 5 số điền ô trống (8 − ☐ = 2 + 3) · Câu 6 dấu thích hợp giữa hai phép tính ·
//     Câu 7 bài toán có lời văn · Câu 8 xem tranh chọn phép tính, đếm hình ghép, thứ tự, vị trí
//   PHẦN II. TỰ LUẬN (6 điểm), mỗi bài 1 điểm:
//     Bài 1 Tính (có phép ba số) · Bài 2 Số? (mũi tên / tách – gộp / nối phép tính với kết quả) ·
//     Bài 3 Cho các số: sắp xếp, lớn nhất – bé nhất, phép tính · Bài 4 Đ/S · điền dấu >, <, = · điền dấu +, − ·
//     Bài 5 Xem tranh viết phép tính thích hợp · Bài 6 Vận dụng (ô li trình bày, tháp số, đếm khối…)
// Mỗi câu / bài có lời giải ngắn (`giai`), chỉ hiện ở bản đáp án; bài vận dụng có phần phân tích.
// Đề thứ n lấy dạng theo n nên 30 đề phủ đủ các dạng. Số liệu sinh theo hạt giống riêng từng đề — cố định,
// tải lại không đổi. Đáp án ô trống do giai.ts tự tính. Hình minh hoạ: ảnh con vật sẵn có / hình vẽ SVG, không emoji.

import { calc, cmp, dau, day, ds, dot, hoPhepTinh, kq, o } from './giai';
import type { RawBai, RawBlock, RawPhieu } from './kieu';
import { int, khacNhau, mcSo, pick, rngOf, tron, xep, type R } from './de-toan-them';
import { chuoiMoi, hinhBlock, khac, m, matchBlock, noiBangNhau, phep2, phep3, thapMoi, thu, trees6 } from './de-toan';

const hat = (n: number) => rngOf(n * 104729 + 9001);
const CHU = 'abcdef';
/** Câu trắc nghiệm như sách: 3 lựa chọn A, B, C — khối mc 4 lựa chọn bỏ bớt lựa chọn sai cuối cùng. */
const baLuaChon = (b: RawBlock): RawBlock => {
  if (b.t === 'row') return { ...b, cols: b.cols.map((c) => c.map(baLuaChon)) };
  if (b.t !== 'mc' || typeof b.ans !== 'string') return b;
  if (b.opts.length <= 3) return { ...b, cols: b.opts.length };
  const bo = b.opts.map((x, i) => (x === b.ans ? -1 : i)).filter((i) => i >= 0).pop();
  return { ...b, opts: b.opts.filter((_, i) => i !== bo), cols: 3 };
};
const cau = (so: number, ten: string, blocks: RawBlock[], giai: string): RawBai => ({ title: `Câu ${so}. ${ten}`, diem: 0.5, blocks: blocks.map(baLuaChon), giai: m(giai) });
const bai = (so: number, diem: number, ten: string, blocks: RawBlock[], giai?: string): RawBai => ({ title: `Bài ${so}. ${ten}`, diem, blocks, ...(giai ? { giai: m(giai) } : {}) });
/** "7 + 2" → "7 + 2 = 9" */
const bang = (e: string) => `${e} = ${kq(e)}`;

/** Con vật có ảnh sẵn trong public/assets/icons. */
const CON_VAT = [
  { img: '/assets/icons/tho_trang.jpg', ten: 'thỏ trắng', loai: 'con thỏ' },
  { img: '/assets/icons/cun_con.jpg', ten: 'cún con', loai: 'con cún' },
  { img: '/assets/icons/meo_con.jpg', ten: 'mèo con', loai: 'con mèo' },
  { img: '/assets/icons/gau_truc.jpg', ten: 'gấu trúc', loai: 'con gấu trúc' },
  { img: '/assets/icons/su_tu_con.jpg', ten: 'sư tử con', loai: 'con sư tử' },
  { img: '/assets/icons/chim_canh_cut.jpg', ten: 'chim cánh cụt', loai: 'con chim cánh cụt' },
  { img: '/assets/icons/khung_long.jpg', ten: 'khủng long', loai: 'con khủng long' },
  { img: '/assets/icons/cao_nho.jpg', ten: 'cáo nhỏ', loai: 'con cáo' },
];
/** Câu / bài cùng dạng không lặp hệt nhau giữa 30 đề: nhớ khoá đã dùng theo từng loại, trùng thì sinh lại
 *  (đề sinh lần lượt 1 → 30 nên vẫn xác định). */
const DA_DUNG = new Map<string, Set<string>>();
const khoaMacDinh = (b: RawBai) => `${b.title}|${b.giai ?? ''}`;
function moi(loai: string, sinh: () => RawBai, khoa = khoaMacDinh): RawBai {
  const da = DA_DUNG.get(loai) ?? new Set<string>();
  DA_DUNG.set(loai, da);
  for (let lap = 0; ; lap++) {
    const b = sinh();
    const k = khoa(b);
    if (!da.has(k) || lap > 500) {
      da.add(k);
      return b;
    }
  }
}
/** Các số hạng / số bị trừ… trong biểu thức "7 - 0 + 3" → [7, 0, 3]. */
const soCua = (e: string) => e.split(' ').filter((_, i) => i % 2 === 0).map(Number);
/** Phép ba số của đề cuối kì: như phep3 nhưng không quá một số 0 (tính cả kết quả bước giữa, vd. "4 − 4 + 0"). */
function phep3Hk1(r: R): string {
  return thu(() => {
    const e = phep3(r);
    const so = soCua(e);
    const giua = kq(`${so[0]} ${e.split(' ')[1]} ${so[1]}`);
    if ([...so, giua].filter((x) => x === 0).length > 1) throw new Error('nhiều số 0');
    return e;
  });
}
/** Phép hai số khác 0 có kết quả v (phương án đúng của Câu 2 không "lộ" vì có số 0). */
function raKhac0(r: R, v: number): string {
  if (v === 10 || r() < 0.6) {
    const a = int(r, 1, v - 1);
    return `${a} + ${v - a}`;
  }
  const a = int(r, v + 1, 10);
  return `${a} - ${a - v}`;
}
const coSo0 = (e: string) => soCua(e).includes(0);

const hangConVat = (hang: typeof CON_VAT): RawBlock => ({ t: 'cards', cols: hang.length, items: hang.map((x) => ({ img: x.img, word: x.ten })) });
const TEN_BAN = ['Mai', 'Lan', 'Nam', 'Hà', 'Minh', 'Tú', 'Na', 'Khoa'];

/* Hình ghép để đếm (SVG tự vẽ): mỗi hàm trả về hình vẽ, số hình cần đếm và lời giải. */
type HinhGhep = { svg: string; dem: number; ten: string; giai: string };
const S = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="#222" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const doan = (x1: number, y1: number, x2: number, y2: number) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
/** Tam giác có `k` (1 hoặc 2) đoạn kẻ từ đỉnh xuống cạnh đáy: k = 1 → 2 + 1 = 3 tam giác; k = 2 → 3 + 2 + 1 = 6 tam giác. */
function tamGiacChia(r: R, k: 1 | 2): HinhGhep {
  const dinh = int(r, 95, 145);
  const xs = thu(() => {
    const xs = Array.from({ length: k }, () => int(r, 50, 190)).sort((a, b) => a - b);
    if (![15, ...xs, 225].every((x, i, a) => i === 0 || x - a[i - 1] >= 50)) throw new Error('sát');
    return xs;
  });
  const svg = S(240, 165, `<polygon points="${dinh},14 15,150 225,150"/>${xs.map((x) => doan(dinh, 14, x, 150)).join('')}`);
  return k === 1
    ? { svg, dem: 3, ten: 'hình tam giác', giai: 'Có 2 tam giác nhỏ và 1 tam giác lớn ghép từ 2 tam giác nhỏ: 2 + 1 = 3 (hình tam giác).' }
    : { svg, dem: 6, ten: 'hình tam giác', giai: 'Có 3 tam giác nhỏ, 2 tam giác ghép từ 2 hình nhỏ cạnh nhau và 1 tam giác lớn ghép từ cả 3 hình: 3 + 2 + 1 = 6 (hình tam giác).' };
}
/** Hình vuông chia 4 ô vuông nhỏ: 4 hình vuông nhỏ + 1 hình vuông lớn = 5. */
function luoiVuong(r: R): HinhGhep {
  const c = int(r, 70, 80);
  const svg = S(2 * c + 20, 2 * c + 20, `<rect x="10" y="10" width="${2 * c}" height="${2 * c}"/>${doan(10 + c, 10, 10 + c, 10 + 2 * c)}${doan(10, 10 + c, 10 + 2 * c, 10 + c)}`);
  return { svg, dem: 5, ten: 'hình vuông', giai: 'Có 4 hình vuông nhỏ và 1 hình vuông lớn bao ngoài: 4 + 1 = 5 (hình vuông).' };
}
/** Hình chữ nhật, một điểm trên cạnh trên nối với hai góc dưới: 2 tam giác hai bên + 1 tam giác ở giữa = 3. */
function chuNhatMai(r: R): HinhGhep {
  const x = int(r, 80, 180);
  const svg = S(260, 130, `<rect x="15" y="15" width="230" height="100"/>${doan(x, 15, 15, 115)}${doan(x, 15, 245, 115)}`);
  return { svg, dem: 3, ten: 'hình tam giác', giai: 'Có 2 tam giác ở hai bên và 1 tam giác ở giữa: 2 + 1 = 3 (hình tam giác).' };
}
/** Hình chữ nhật gồm 2 hình vuông, kẻ hai đoạn từ trung điểm cạnh trên (hoặc cạnh dưới) xuống hai góc đối diện: 4 tam giác nhỏ + 1 tam giác lớn = 5. */
function chuNhatHaiVuong(r: R, tren: boolean): HinhGhep {
  const c = int(r, 100, 115);
  const [W, H] = [2 * c + 20, c + 20];
  const [yM, yD] = tren ? [10, 10 + c] : [10 + c, 10];
  const svg = S(W, H, `<rect x="10" y="10" width="${2 * c}" height="${c}"/>${doan(10 + c, 10, 10 + c, 10 + c)}${doan(10 + c, yM, 10, yD)}${doan(10 + c, yM, 10 + 2 * c, yD)}`);
  return { svg, dem: 5, ten: 'hình tam giác', giai: 'Có 4 tam giác nhỏ (2 tam giác ở hai bên, 2 tam giác ở giữa) và 1 tam giác lớn ghép từ 2 tam giác ở giữa: 4 + 1 = 5 (hình tam giác).' };
}


/* ─────────── PHẦN I. TRẮC NGHIỆM ─────────── */

const so4 = (r: R, a: number, lo = 0, hi = 10) => mcSo(r, a, Math.max(lo, a - 3), Math.min(hi, a + 3));
const giaiBa = (e: string) => {
  const [a, d1, b, d2, c] = e.split(' ');
  const giua = kq(`${a} ${d1} ${b}`);
  return `${a} ${d1} ${b} = ${giua}, ${giua} ${d2} ${c} = ${kq(e)}. Vậy ${bang(e)}.`;
};

/** Câu 1 — kết quả phép tính ba số (tính lần lượt từ trái sang phải). */
function cau1(r: R): RawBai {
  return moi('c1', () => {
    const e = thu(() => {
      const e = phep3Hk1(r);
      // Câu mở đầu không quá dễ: có số từ 4 trở lên, kết quả từ 2 trở lên, không có số 0
      if (Math.max(...soCua(e)) < 4 || kq(e) < 2 || soCua(e).includes(0)) throw new Error('dễ');
      return e;
    });
    return cau(1, `Kết quả của phép tính ${m(e)} là:`, [{ t: 'mc', ...so4(r, kq(e)), cols: 4 }], giaiBa(e));
  });
}

/** Câu 2 — số lớn nhất / bé nhất · liền trước – liền sau · dãy số xếp đúng thứ tự. */
function cau2(r: R, n: number): RawBai {
  return moi('c2', () => cau2Sinh(r, n));
}
function cau2Sinh(r: R, n: number): RawBai {
  switch (n % 4) {
    case 0:
    case 1: {
      const lon = n % 4 === 0;
      const nums = khacNhau(r, 4, 0, 10);
      const ans = lon ? Math.max(...nums) : Math.min(...nums);
      return cau(2, `Trong các số ${nums.join(', ')}, số ${lon ? 'lớn' : 'bé'} nhất là:`, [{ t: 'mc', opts: nums.map(String), ans: String(ans), cols: 4 }],
        `So sánh các số: ${[...nums].sort((a, b) => a - b).join(' < ')}. Số ${lon ? 'lớn' : 'bé'} nhất là ${ans}.`);
    }
    case 2: {
      if (Math.floor(n / 4) % 2) {
        const x = int(r, 1, 10);
        return cau(2, `Số liền trước của số ${x} là:`, [{ t: 'mc', ...so4(r, x - 1), cols: 4 }], `Số đứng ngay trước ${x} khi đếm là ${x - 1}.`);
      }
      const x = int(r, 0, 9);
      return cau(2, `Số liền sau của số ${x} là:`, [{ t: 'mc', ...so4(r, x + 1), cols: 4 }], `Đếm tiếp sau ${x} là ${x + 1}.`);
    }
    default: {
      // Bốn số; phương án đúng là dãy xếp đúng, ba phương án sai đổi chỗ hai số
      const giam = Math.floor(n / 4) % 2 === 1;
      const nums = khacNhau(r, 4, 0, 10);
      const dung = [...nums].sort((a, b) => (giam ? b - a : a - b));
      const doi = (i: number, j: number) => {
        const x = [...dung];
        [x[i], x[j]] = [x[j], x[i]];
        return x.join(', ');
      };
      const sai = [doi(0, 1), doi(1, 2), doi(2, 3)];
      return cau(2, `Các số ${nums.join(', ')} được xếp theo thứ tự từ ${giam ? 'lớn đến bé' : 'bé đến lớn'} là:`,
        [{ t: 'mc', opts: tron(r, [dung.join(', '), ...sai]), ans: dung.join(', '), cols: 2 }],
        `So sánh các số rồi viết lần lượt: ${dung.join(giam ? ' > ' : ' < ')}.`);
    }
  }
}

/** Câu 3 — phép tính đúng · phép tính có kết quả lớn hơn k · phép tính có kết quả bằng v. */
function cau3(r: R, n: number): RawBai {
  return moi('c3', () => cau3Sinh(r, n));
}
function cau3Sinh(r: R, n: number): RawBai {
  if (n % 4 === 3) {
    // Chọn đúng nhóm số lớn hơn (bé hơn) k trong dãy năm số
    const lon = Math.floor(n / 4) % 2 === 0;
    return thu(() => {
      const k = int(r, 3, 7);
      const nums = khacNhau(r, 5, 0, 10).filter((x) => x !== k);
      if (nums.length < 4) throw new Error('thiếu');
      const dsSo = [...nums.slice(0, 4), k];
      const dung = dsSo.filter((x) => (lon ? x > k : x < k)).sort((a, b) => a - b);
      if (dung.length < 2 || dung.length > 3) throw new Error('lệch');
      const ngoai = dsSo.filter((x) => !dung.includes(x));
      // Sai 1: thêm chính số k; sai 2: đổi một số đúng thành một số không thoả
      const sai1 = [...dung, k].sort((a, b) => a - b);
      const sai2 = [...dung.slice(1), ngoai.find((x) => x !== k) ?? k].sort((a, b) => a - b);
      const opts = [dung, sai1, sai2].map((x) => x.join(', '));
      if (new Set(opts).size < 3) throw new Error('trùng');
      const hien = tron(r, dsSo);
      return cau(3, `Trong các số ${hien.join(', ')}, các số ${lon ? 'lớn' : 'bé'} hơn ${k} là:`, [{ t: 'mc', opts: tron(r, opts), ans: opts[0], cols: 3 }],
        `So sánh từng số với ${k}: các số ${lon ? 'lớn' : 'bé'} hơn ${k} là ${opts[0]} (số ${k} không ${lon ? 'lớn' : 'bé'} hơn chính nó).`);
    });
  }
  if (n % 4 === 0) {
    // Một phép tính viết đúng kết quả, ba phép tính viết sai kết quả (hơn kém 1)
    const es = khac(3, () => thu(() => {
      const e = phep2(r);
      if (coSo0(e)) throw new Error('có số 0');
      return e;
    }));
    const viet = es.map((e, i) => (i === 0 ? bang(e) : `${e} = ${kq(e) === 0 ? 1 : kq(e) === 10 ? 9 : kq(e) + pick(r, [-1, 1])}`));
    return cau(3, 'Phép tính đúng là:', [{ t: 'mc', opts: tron(r, viet).map(m), ans: m(viet[0]), cols: 2 }],
      `${es.map(bang).join('; ')}. Chỉ có ${bang(es[0])} viết đúng.`);
  }
  if (n % 4 === 1) {
    const k = int(r, 4, 7);
    const dung = raKhac0(r, int(r, k + 1, Math.min(10, k + 3)));
    const sai = khac(2, () => thu(() => {
      const e = phep2(r);
      if (kq(e) > k || kq(e) < k - 3 || coSo0(e) || e === dung) throw new Error('lệch');
      return e;
    }));
    const opts = [dung, ...sai];
    return cau(3, `Phép tính có kết quả lớn hơn ${k} là:`, [{ t: 'mc', opts: tron(r, opts).map(m), ans: m(dung), cols: 4 }],
      `${opts.map(bang).join('; ')}. Chỉ có ${kq(dung)} > ${k}.`);
  }
  const v = int(r, 3, 10);
  const dung = raKhac0(r, v);
  // Phương án sai cũng không có số 0 để số 0 không thành dấu hiệu loại trừ
  const sai = khac(3, () => thu(() => {
    const e = phep2(r);
    if (kq(e) === v || e === dung || coSo0(e)) throw new Error('trùng');
    return e;
  }));
  return cau(3, `Phép tính có kết quả bằng ${v} là:`, [{ t: 'mc', opts: tron(r, [dung, ...sai]).map(m), ans: m(dung), cols: 4 }], `${bang(dung)}.`);
}

/** Câu 4 — hình phẳng / hình khối có nhãn A–D · đếm hình rời · đếm khối. */
const TEN = { tron: 'hình tròn', vuong: 'hình vuông', tamgiac: 'hình tam giác', chunhat: 'hình chữ nhật', lapphuong: 'khối lập phương', hop: 'khối hộp chữ nhật' } as const;
function cau4(r: R, n: number): RawBai {
  return moi('c4', () => cau4Sinh(r, n), (b) => `${khoaMacDinh(b)}|${JSON.stringify(b.blocks)}`);
}
function cau4Sinh(r: R, n: number): RawBai {
  const nhanMc = (kinds: (keyof typeof TEN)[], hoi: keyof typeof TEN, chu: string): RawBai => {
    const i = kinds.indexOf(hoi);
    return cau(4, `Trong các hình bên, ${TEN[hoi]} là hình được đánh dấu bằng chữ:`, [
      { t: 'row', widths: ['1fr', '1fr'], cols: [[{ t: 'mc', opts: ['A', 'B', 'C'], ans: i, cols: 3 }], [{ t: 'hinh', items: kinds.map((k) => ({ kind: k, n: 1 })), nhan: true, w: 180 }]] },
    ], `Hình ${'ABC'[i]} là ${TEN[hoi]}${chu}.`);
  };
  switch (n % 4) {
    case 0: {
      const kinds = tron(r, ['tron', 'vuong', 'tamgiac', 'chunhat'] as const).slice(0, 3);
      return nhanMc([...kinds], pick(r, kinds), '');
    }
    case 1: {
      const hoi = pick(r, ['lapphuong', 'hop'] as const);
      const kinds = tron<keyof typeof TEN>(r, [hoi, hoi === 'lapphuong' ? 'hop' : 'lapphuong', pick(r, ['vuong', 'chunhat'] as const)]);
      return nhanMc([...kinds], hoi, hoi === 'lapphuong' ? ' (các mặt đều là hình vuông)' : ' (giống hộp sữa, viên gạch)');
    }
    case 2: {
      const dem = { tron: int(r, 1, 4), vuong: int(r, 1, 4), tamgiac: int(r, 2, 6), chunhat: int(r, 1, 3) };
      const kind = pick(r, ['tron', 'vuong', 'tamgiac', 'chunhat'] as const);
      return cau(4, `Hình bên có bao nhiêu ${TEN[kind]}?`, [
        { t: 'row', widths: ['2fr', '3fr'], cols: [[{ t: 'mc', ...mcSo(r, dem[kind], 1, 8) }], [hinhBlock(r, [{ kind: 'tron', n: dem.tron }, { kind: 'vuong', n: dem.vuong }, { kind: 'tamgiac', n: dem.tamgiac }, { kind: 'chunhat', n: dem.chunhat }], 220)]] },
      ], `Đếm lần lượt các ${TEN[kind]}: có ${dem[kind]} ${TEN[kind]}.`);
    }
    default: {
      const dem = { lapphuong: int(r, 1, 5), hop: int(r, 1, 5) };
      const kind = pick(r, ['lapphuong', 'hop'] as const);
      return cau(4, `Hình bên có mấy ${TEN[kind]}?`, [
        { t: 'row', widths: ['2fr', '3fr'], cols: [[{ t: 'mc', ...mcSo(r, dem[kind], 1, 7) }], [hinhBlock(r, [{ kind: 'lapphuong', n: dem.lapphuong }, { kind: 'hop', n: dem.hop }], 220)]] },
      ], `Khối lập phương có các mặt đều là hình vuông, khối hộp chữ nhật thì dài hơn. Đếm được ${dem[kind]} ${TEN[kind]}.`);
    }
  }
}

/** Câu 5 — số điền vào ô trống để hai bên bằng nhau: "8 − ☐ = 2 + 3", "☐ + 4 = 9 − 2". */
function cau5(r: R, n: number): RawBai {
  return moi('c5', () => cau5Sinh(r, n));
}
function cau5Sinh(r: R, n: number): RawBai {
  if (n % 4 === 3) {
    // "8 − ☐ > 5 + 1": đúng một trong ba số làm vế trái lớn hơn
    return thu(() => {
      const phai = phep2(r);
      const v = kq(phai);
      const a = int(r, v + 2, 10);
      const x = a - v - 1;
      if (coSo0(phai) || x < 1) throw new Error('lệch');
      const opts = [x, a - v, a - v + 1].map(String);
      return cau(5, `Số thích hợp điền vào ô trống: ${a} − ☐ > ${m(phai)}`, [{ t: 'mc', opts: tron(r, opts), ans: String(x), cols: 3 }],
        `${bang(phai)}. Thử từng số: ${a} − ${x} = ${v + 1} > ${v} (đúng); ${a} − ${a - v} = ${v} (không lớn hơn); ${a} − ${a - v + 1} = ${v - 1} (bé hơn). Vậy điền ${x}.`);
    });
  }
  return thu(() => {
    const phai = phep2(r);
    const v = kq(phai);
    if (coSo0(phai) || v < 2) throw new Error('dễ');
    let trai: string, x: number, cach: string;
    switch (n % 3) {
      case 0: {
        const a = int(r, v + 1, 10);
        x = a - v;
        trai = `${a} - ☐`;
        cach = `${a} − ${x} = ${v}`;
        break;
      }
      case 1: {
        const b = int(r, 1, v - 1);
        x = v - b;
        trai = `☐ + ${b}`;
        cach = `${x} + ${b} = ${v}`;
        break;
      }
      default: {
        const a = int(r, 1, v - 1);
        x = v - a;
        trai = `${a} + ☐`;
        cach = `${a} + ${x} = ${v}`;
      }
    }
    if (x === 0) throw new Error('ô bằng 0');
    return cau(5, `Số thích hợp điền vào ô trống: ${m(trai)} = ${m(phai)}`, [{ t: 'mc', ...so4(r, x, 1), cols: 4 }],
      `Tính vế phải trước: ${bang(phai)}. Cần ${trai.replace('☐', '?')} = ${v}; vì ${cach} nên số cần điền là ${x}.`);
  });
}

/** Câu 6 — dấu thích hợp giữa hai phép tính (hoặc phép tính ba số và một phép tính). */
const dauCua = (a: number, b: number) => (a === b ? '=' : a < b ? '<' : '>');
function cau6(r: R, n: number): RawBai {
  return moi('c6', () => cau6Sinh(r, n));
}
function cau6Sinh(r: R, n: number): RawBai {
  const muon = ['>', '<', '='][n % 3];
  return thu(() => {
    const trai = n % 5 === 4 ? phep3Hk1(r) : phep2(r);
    const phai = phep2(r);
    if (trai === phai || dauCua(kq(trai), kq(phai)) !== muon || coSo0(phai)) throw new Error('lệch');
    const d = dauCua(kq(trai), kq(phai));
    return cau(6, `Dấu thích hợp điền vào ô trống: ${m(trai)} ☐ ${m(phai)}`, [{ t: 'mc', opts: ['>', '<', '='], ans: d, cols: 3 }],
      `${bang(trai)}, ${bang(phai)}; ${kq(trai)} ${d} ${kq(phai)} nên điền dấu ${d}.`);
  });
}

/** Câu 7 — bài toán có lời văn, chọn kết quả (thêm vào → cộng, bớt đi → trừ). */
const CHUYEN = [
  { cho: 'Trên cành', vat: 'con chim', them: 'bay đến', bot: 'bay đi' },
  { cho: 'Trong bể', vat: 'con cá', them: 'được thả vào', bot: 'được vớt ra' },
  { cho: 'Trong chuồng', vat: 'con gà', them: 'chạy vào', bot: 'chạy ra vườn' },
  { cho: 'Trên bàn', vat: 'quả cam', them: 'mẹ để thêm', bot: 'bé đã ăn' },
  { cho: 'Dưới ao', vat: 'con vịt', them: 'bơi đến', bot: 'lên bờ' },
  { cho: 'Trong hộp', vat: 'cái bút chì', them: 'bố mua thêm', bot: 'Lan cho bạn' },
  { cho: 'Trên sân', vat: 'bạn', them: 'chạy đến chơi', bot: 'về lớp' },
  { cho: 'Trong giỏ', vat: 'quả trứng', them: 'bà để thêm', bot: 'mẹ lấy ra' },
  { cho: 'Trên giá', vat: 'quyển sách', them: 'cô xếp thêm', bot: 'Nam lấy xuống' },
];
const NGUOI = ['mẹ', 'bố', 'bé', 'Lan', 'bà', 'cô', 'Nam'];
const motNguoi = (s: string) => NGUOI.some((x) => s.startsWith(`${x} `));
function cau7(r: R, n: number): RawBai {
  return moi('c7', () => cau7Sinh(r, n));
}
function cau7Sinh(r: R, n: number): RawBai {
  const c = pick(r, CHUYEN);
  const dv = c.vat.split(' ')[0];
  const lua = (x: number) => {
    const { opts, ans } = so4(r, x, 1);
    return { t: 'mc' as const, opts: opts.map((s) => `${s} ${dv}`), ans: `${ans} ${dv}`, cols: 4 };
  };
  if (n % 2) {
    const a = int(r, 3, 7);
    const b = int(r, 2, 10 - a);
    const cau1 = motNguoi(c.them) ? `${c.cho} có ${a} ${c.vat}, ${c.them} ${b} ${c.vat}.` : `${c.cho} có ${a} ${c.vat}, có thêm ${b} ${c.vat} ${c.them}.`;
    return cau(7, `${cau1} Hỏi ${c.cho.toLowerCase()} có tất cả bao nhiêu ${c.vat}?`, [lua(a + b)], `Thêm vào thì làm phép cộng: ${a} + ${b} = ${a + b} (${c.vat}).`);
  }
  const a = int(r, 5, 10);
  const b = int(r, 2, a - 1);
  const cau1 = motNguoi(c.bot) ? `${c.cho} có ${a} ${c.vat}, ${c.bot} ${b} ${c.vat}.` : `${c.cho} có ${a} ${c.vat}, có ${b} ${c.vat} ${c.bot}.`;
  return cau(7, `${cau1} Hỏi ${c.cho.toLowerCase()} còn lại bao nhiêu ${c.vat}?`, [lua(a - b)], `Bớt đi thì làm phép trừ: ${a} − ${b} = ${a - b} (${c.vat}).`);
}

/** Câu 8 — xem tranh chọn phép tính · đếm hình ghép · con vật đứng thứ mấy · vị trí. */
const hoaDau = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
function cau8(r: R, n: number): RawBai {
  return moi('c8', () => cau8Sinh(r, n), (b) => `${khoaMacDinh(b)}|${JSON.stringify(b.blocks)}`);
}
function cau8Sinh(r: R, n: number): RawBai {
  const k5 = Math.floor(n / 4);
  switch (n % 4) {
    case 0: {
      // Tranh gộp hai nhóm (cộng) hoặc một nhóm có hình bị gạch (trừ). Phương án sai đều là phép tính đúng
      // nhưng không khớp số trong tranh, để bé phải đếm tranh.
      const v = pick(r, CON_VAT);
      return thu(() => {
        if (k5 % 2 === 0) {
          const a = int(r, 2, 6);
          const b = int(r, 1, Math.min(4, 10 - a));
          const dung = `${a} + ${b} = ${a + b}`;
          const sai = [`${a} - ${b} = ${a - b}`, `${a + 1} + ${b} = ${a + b + 1}`, `${a} + ${b - 1} = ${a + b - 1}`];
          if (a <= b || b < 2 || a + b > 9) throw new Error('lệch');
          return cau(8, 'Phép tính thích hợp với tranh là:', [
            { t: 'row', widths: ['1fr', '1fr'], cols: [[{ t: 'mc', opts: tron(r, [dung, ...sai]).map(m), ans: m(dung), cols: 2 }], [{ t: 'nhom', nhom: [{ icon: v.img, n: a }, { icon: v.img, n: b }] }]] },
          ], `Tranh có ${a} ${v.loai} và thêm ${b} ${v.loai}, gộp lại: ${a} + ${b} = ${a + b}.`);
        }
        const a = int(r, 5, 9);
        const b = int(r, 2, a - 2);
        const dung = `${a} - ${b} = ${a - b}`;
        const sai = [`${a} + ${b} = ${a + b}`, `${a} - ${b + 1} = ${a - b - 1}`, `${a - 1} - ${b} = ${a - b - 1}`];
        if (a + b > 10) throw new Error('quá 10');
        return cau(8, 'Phép tính thích hợp với tranh là:', [
          { t: 'row', widths: ['1fr', '1fr'], cols: [[{ t: 'mc', opts: tron(r, [dung, ...sai]).map(m), ans: m(dung), cols: 2 }], [{ t: 'nhom', nhom: [{ icon: v.img, n: a, gach: b }] }]] },
        ], `Tranh có ${a} ${v.loai}, gạch đi ${b} ${v.loai}, còn lại: ${a} − ${b} = ${a - b}.`);
      });
    }
    case 1: {
      // Đếm hình ghép: hình nhỏ rồi đến hình ghép
      const h = [() => tamGiacChia(r, 1), () => luoiVuong(r), () => tamGiacChia(r, 2), () => chuNhatMai(r), () => chuNhatHaiVuong(r, true), () => tamGiacChia(r, 2), () => luoiVuong(r), () => chuNhatHaiVuong(r, false)][k5 % 8]();
      return cau(8, `Hình bên có bao nhiêu ${h.ten}?`, [
        { t: 'row', widths: ['3fr', '2fr'], cols: [[{ t: 'mc', ...mcSo(r, h.dem, 1, 8) }], [{ t: 'svg', svg: h.svg, w: 190 }]] },
      ], h.giai);
    }
    case 2: {
      const hang = tron(r, CON_VAT).slice(0, 5);
      const k = int(r, 1, 3);
      const tuTrai = k5 % 2 === 0;
      const thuTu = tuTrai ? k + 1 : 5 - k;
      const { opts, ans } = mcSo(r, thuTu, 1, 5);
      return cau(8, `Tính từ ${tuTrai ? 'trái sang phải' : 'phải sang trái'}, ${hang[k].ten} đứng thứ mấy?`, [
        hangConVat(hang),
        { t: 'mc', opts: opts.map((s) => `Thứ ${s}`), ans: `Thứ ${ans}`, cols: 4 },
      ], `Đếm từ ${tuTrai ? 'bên trái' : 'bên phải'}: ${(tuTrai ? hang : [...hang].reverse()).slice(0, thuTu).map((x) => x.ten).join(', ')} — ${hang[k].ten} đứng thứ ${thuTu}.`);
    }
    default: {
      const hang = tron(r, CON_VAT).slice(0, 5);
      const k = int(r, 1, 3);
      if (k5 % 2) {
        const nhieu = hang.filter((_, i) => i !== k).slice(0, 3);
        return cau(8, `Con vật ở giữa ${hang[k - 1].ten} và ${hang[k + 1].ten} là:`, [
          hangConVat(hang),
          { t: 'mc', opts: tron(r, [hang[k], ...nhieu]).map((x) => x.ten), ans: hang[k].ten, cols: 4 },
        ], `${hoaDau(hang[k].ten)} đứng giữa ${hang[k - 1].ten} và ${hang[k + 1].ten}.`);
      }
      const phai = r() < 0.5;
      const dung = hang[phai ? k + 1 : k - 1];
      const nhieu = hang.filter((x) => x !== dung).slice(0, 3);
      return cau(8, `Con vật ở ngay bên ${phai ? 'phải' : 'trái'} ${hang[k].ten} là:`, [
        hangConVat(hang),
        { t: 'mc', opts: tron(r, [dung, ...nhieu]).map((x) => x.ten), ans: dung.ten, cols: 4 },
      ], `Nhìn từ ${hang[k].ten} sang bên ${phai ? 'phải' : 'trái'}, con vật đứng ngay cạnh là ${dung.ten}.`);
    }
  }
}

/* ─────────── PHẦN II. TỰ LUẬN ─────────── */

/** a) … f) đặt trước mỗi ô. */
const danhChu = (items: string[]) => items.map((s, i) => `${CHU[i]}) ${s}`);

/** Bài 1 — Tính: 4 phép hai số (cộng, trừ xen kẽ) và 2 phép ba số. */
function bai1(r: R, n: number): RawBai {
  if (n % 3 === 2 && n % 4 !== 0) return bai(1, 1, 'Nối các phép tính có cùng kết quả:', [noiBangNhau(r, 4, 'box')], 'Tính kết quả từng phép tính ở hàng trên và hàng dưới, rồi nối hai phép tính có kết quả bằng nhau.');
  const hai = khac(4, (i) => phep2(r, i % 2 ? 'tru' : 'cong'));
  const ba = khac(2, () => phep3Hk1(r));
  return bai(1, 1, 'Tính:', [{ t: 'lines', cols: 3, items: danhChu([...hai, ...ba].map((e) => calc(`${e} = ?`))) }],
    `${ba.map(giaiBa).join(' ')}`);
}

/** Bài 2 — Số?: chuỗi mũi tên · tách – gộp · nối phép tính với kết quả. */
function bai2(r: R, n: number): RawBai {
  return moi('b2', () => bai2Sinh(r, n), (b) => JSON.stringify(b.blocks));
}
function bai2Sinh(r: R, n: number): RawBai {
  if (n % 4 === 3) {
    // Dãy số tăng và dãy số giảm (đếm thêm / bớt 1), bé điền các số còn thiếu
    const dong = (tang: boolean) => {
      const dau0 = tang ? int(r, 0, 4) : int(r, 6, 10);
      const giu = khacNhau(r, 3, 0, 6);
      return day(Array.from({ length: 7 }, (_, i) => (giu.includes(i) ? String(dau0 + (tang ? i : -i)) : '_')).join(' ')).map((c) => c.replace('[[N:', '[[n:')).join(', ');
    };
    return bai(2, 1, 'Điền số thích hợp vào chỗ chấm:', [{ t: 'lines', items: [`a) ${dong(true)}`, `b) ${dong(false)}`] }],
      'Dãy a đếm thêm 1, dãy b đếm bớt 1: hai số liền nhau hơn kém nhau 1.');
  }
  if (n % 4 === 0) {
    const kqs = khacNhau(r, 4, 1, 10);
    const top = kqs.map((v) => thu(() => {
      const e = raKhac0(r, v);
      if (coSo0(e)) throw new Error('0');
      return e;
    }));
    return bai(2, 1, 'Nối phép tính với kết quả đúng:', [matchBlock(top, tron(r, kqs).map(String), 'box', 'apple')], `${top.map(bang).join('; ')}.`);
  }
  if (n % 4 === 1) return bai(2, 1, 'Số?', [{ t: 'arrows', rows: [chuoiMoi(r, 3, (i) => i > 0), chuoiMoi(r, 3, (i) => i !== 1)] }],
    'Làm lần lượt theo chiều mũi tên: lấy số trong ô trước cộng (trừ) số ghi trên mũi tên.');
  return bai(2, 1, 'Số? (mỗi số ở trên gồm hai hoặc ba số ở dưới)', [trees6(r)], 'Gộp các số ở dưới được số ở trên; tách số ở trên, bớt số đã biết thì được số còn thiếu.');
}

/** Bài 3 — Cho các số: a) sắp xếp · b) lớn nhất, bé nhất · c) lấy số lớn nhất trừ (cộng) số bé nhất. */
function bai3(r: R, n: number): RawBai {
  return moi('b3', () => {
    const giam = n % 2 === 0;
    const nums = thu(() => {
      const x = khacNhau(r, 4, 0, 10);
      if (!giam && Math.max(...x) + Math.min(...x) > 10) throw new Error('quá 10');
      return x;
    });
    const [lon, be] = [Math.max(...nums), Math.min(...nums)];
    const c = giam ? `c) Lấy số lớn nhất trừ đi số bé nhất: ${dot(lon)} − ${dot(be)} = ${dot(lon - be)}` : `c) Lấy số bé nhất cộng với số lớn nhất: ${dot(be)} + ${dot(lon)} = ${dot(be + lon)}`;
    return bai(3, 1, `Cho các số: ${nums.join(', ')}.`, [{
      t: 'lines',
      items: [`a) Các số trên xếp theo thứ tự từ ${giam ? 'lớn đến bé' : 'bé đến lớn'}: ${xep(nums, giam)}`, `b) Số lớn nhất là ${dot(lon)}; số bé nhất là ${dot(be)}.`, c],
    }], `${[...nums].sort((a, b) => a - b).join(' < ')}; lớn nhất ${lon}, bé nhất ${be}; ${giam ? `${lon} − ${be} = ${lon - be}` : `${be} + ${lon} = ${be + lon}`}.`);
  });
}

/** Bài 4 — Đúng ghi Đ, sai ghi S · điền dấu >, <, = · điền dấu +, −. */
function bai4(r: R, n: number): RawBai {
  return moi('b4', () => bai4Sinh(r, n), (b) => JSON.stringify(b.blocks));
}
function bai4Sinh(r: R, n: number): RawBai {
  if (n % 4 === 3) {
    // Ô trống ở vế trái, vế phải là một phép tính: "☐ + 3 = 6 + 1", "8 − ☐ = 3 + 1"
    const items = khac(4, (i) => thu(() => {
      const phai = phep2(r);
      const v = kq(phai);
      if (coSo0(phai) || v < 1) throw new Error('0');
      const mau = [() => `? + ${int(r, 1, v)} = ${phai}`, () => `${int(r, v, 10)} - ? = ${phai}`, () => `${int(r, 0, v)} + ? = ${phai}`, () => `? - ${int(r, 1, 10 - v)} = ${phai}`][i];
      const de = mau();
      // Không ra câu "lộ" kiểu ☐ + 3 = 7 + 3 (số đã cho ở vế trái trùng số ở vế phải)
      const biet = de.split(' = ')[0].split(' ').filter((t) => /^\d+$/.test(t));
      if (biet.some((t) => soCua(phai).includes(Number(t)))) throw new Error('lộ');
      return calc(de, true);
    }));
    return bai(4, 1, 'Số?', [{ t: 'lines', cols: 2, items: danhChu(items) }], 'Tính vế phải trước, rồi tìm số ở ô trống để vế trái bằng kết quả đó.');
  }
  if (n % 4 === 0) {
    // Hai câu đúng, hai câu sai; có câu so sánh và câu phép ba số
    return thu(() => {
      const es = [phep2(r), phep2(r), phep3Hk1(r), phep2(r)];
      const cau = es.map((e, i) => {
        const v = kq(e);
        if (i % 2 === 0) return `${e} = ${Math.max(0, Math.min(10, v + pick(r, [-1, 0, 1])))}`;
        const d = pick(r, ['>', '<']);
        return `${e} ${d} ${Math.max(0, Math.min(10, v + pick(r, [-1, 1])))}`;
      });
      const kq4 = cau.map(ds);
      if (kq4.filter((s) => s.includes('[[D:Đ]]')).length !== 2 || new Set(es).size < 4) throw new Error('lệch');
      return bai(4, 1, 'Đúng ghi Đ, sai ghi S:', [{ t: 'lines', cols: 2, items: danhChu(kq4) }],
        `${es.map((e, i) => `${CHU[i]}) ${bang(e)}`).join('; ')}.`);
    });
  }
  if (n % 4 === 1) {
    return thu(() => {
      const xs = [`${phep2(r)} ? ${phep2(r)}`, `${phep3Hk1(r)} ? ${int(r, 0, 10)}`, `${phep2(r)} ? ${int(r, 0, 10)}`, `${phep2(r)} ? ${phep2(r)}`];
      const dauS = xs.map((s) => {
        const [a, b] = s.split(' ? ');
        return dauCua(kq(a), kq(b));
      });
      if (new Set(dauS).size < 3 || dauS.filter((d) => d === '=').length > 1) throw new Error('lệch');
      if (xs.some((x) => x.split(' ? ')[0] === x.split(' ? ')[1])) throw new Error('hai vế giống nhau');
      return bai(4, 1, 'Điền dấu >, <, = thích hợp vào chỗ chấm:', [{ t: 'lines', cols: 2, items: danhChu(xs.map((s) => cmp(s, false))) }],
        `${xs.map((s, i) => {
          const [a, b] = s.split(' ? ');
          return `${CHU[i]}) ${kq(a)} ${dauS[i]} ${kq(b)}`;
        }).join('; ')}.`);
    });
  }
  // Điền dấu + hoặc −: hai phép hai số, hai phép ba số (mỗi ô chỉ một cách điền)
  const items = khac(4, (i) => thu(() => {
    if (i < 2) {
      const e = phep2(r);
      const [a, , b] = e.split(' ');
      if (b === '0') throw new Error('0');
      return dau(`${a} ? ${b} = ${kq(e)}`);
    }
    const e = phep3Hk1(r);
    const [a, , b, , c] = e.split(' ');
    return dau(`${a} ? ${b} ? ${c} = ${kq(e)}`);
  }));
  return bai(4, 1, 'Điền dấu +, − thích hợp vào ô trống:', [{ t: 'lines', cols: 2, items: danhChu(items) }],
    'Thử điền dấu + rồi dấu −, tính xem cách nào ra đúng kết quả đã cho.');
}

/** Bài 5 — Xem tranh rồi viết phép tính thích hợp: một tranh gộp (cộng), một tranh gạch bớt (trừ). */
function bai5(r: R): RawBai {
  return moi('b5', () => {
    const [v1, v2] = tron(r, CON_VAT);
    const a = int(r, 2, 6);
    const b = int(r, 1, 10 - a);
    const c = int(r, 4, 9);
    const d = int(r, 1, c - 1);
    return bai(5, 1, 'Viết phép tính thích hợp với mỗi tranh:', [{
      t: 'eq',
      items: [
        { nhom: [{ icon: v1.img, n: a }, { icon: v1.img, n: b }], ans: hoPhepTinh(a, b).slice(0, 2) },
        { nhom: [{ icon: v2.img, n: c, gach: d }], ans: [`${c}-${d}=${c - d}`] },
      ],
    }], `Tranh 1: ${a} ${v1.loai} và ${b} ${v1.loai}, gộp lại: ${a} + ${b} = ${a + b}. Tranh 2: ${c} ${v2.loai}, gạch bớt ${d}: ${c} − ${d} = ${c - d}.`);
  }, (b) => JSON.stringify(b.blocks).replace(/icons\/\w+/g, ''));
}

/** Bài 6 — vận dụng: đề bài, 2 dòng ô li để trình bày, ô đáp số; tháp số; đếm khối; lời giải có phân tích. */
const oLi: RawBlock = { t: 'viet', dong: 2 };
function bai6(r: R, n: number): RawBai {
  // "Viết tiếp … có kết quả bằng S" khoá theo S để mỗi đề một tổng khác
  return moi('b6', () => bai6Sinh(r, n), (b) => (n % 11 === 7 ? b.title : `${b.title}|${JSON.stringify(b.blocks)}`));
}
function bai6Sinh(r: R, n: number): RawBai {
  const vd = (de: string, dapSo: number, donVi: string, giai: string) =>
    bai(6, 1, de, [oLi, { t: 'text', text: `Đáp số: ${o(dapSo)}${donVi ? ` ${donVi}` : ''}` }], giai);
  switch (n % 11) {
    case 0: {
      // Tìm một số: cộng với a rồi trừ đi b thì được c — mọi bước trong phạm vi 10; giải bằng cách đi ngược
      const { x, a, b } = thu(() => {
        const x = int(r, 1, 7);
        const a = int(r, 1, 4);
        const b = int(r, 1, 4);
        if (a === b || x + a > 10 || x + a - b < 1) throw new Error('ngoài phạm vi');
        if ((a === 3 && b === 2 && x === 4) || (a === 4 && b === 3 && x === 6)) throw new Error('trùng đề mẫu');
        return { x, a, b };
      });
      const c = x + a - b;
      return vd(`Tìm một số, biết rằng lấy số đó cộng với ${a} rồi trừ đi ${b} thì được ${c}.`, x, '',
        `Phân tích: đi ngược lại. Trước khi trừ ${b} là ${c} + ${b} = ${x + a}; trước khi cộng ${a} là ${x + a} − ${a} = ${x}. Thử lại: ${x} + ${a} − ${b} = ${c}. Đáp số: ${x}.`);
    }
    case 1: {
      const [con, chan] = pick(r, [['con ngỗng', 2], ['con vịt', 2], ['con chó', 4], ['con mèo', 4]] as const);
      // Lớp 1 HK1 chỉ cộng tối đa 3 số trong phạm vi 10: 2 chân → 2–3 con (2 + 2 + 2), 4 chân → 2 con (4 + 4)
      const k = chan === 2 ? int(r, 2, 3) : 2;
      const cong = Array.from({ length: k }, () => chan).join(' + ');
      return vd(`Một ${con} có ${chan} chân. Hỏi ${k} ${con} có tất cả bao nhiêu chân?`, k * chan, 'chân',
        `Mỗi ${con} có ${chan} chân, ${k} ${con} có: ${cong} = ${k * chan} (chân).`);
    }
    case 2: {
      const { ten, a, b } = thu(() => {
        const ten = pick(r, TEN_BAN);
        const a = int(r, 2, 6);
        const b = int(r, 2, 11 - a);
        if (ten === 'Mai' && ['4,5', '4,6', '3,5'].includes(`${a},${b}`)) throw new Error('trùng đề mẫu');
        return { ten, a, b };
      });
      return vd(`Các bạn xếp thành một hàng. Bạn ${ten} đứng thứ ${a} tính từ đầu hàng và thứ ${b} tính từ cuối hàng. Hỏi hàng đó có bao nhiêu bạn?`, a + b - 1, 'bạn',
        `Phân tích: vẽ các chấm tròn, bạn ${ten} được đếm hai lần. Số bạn: ${a} + ${b} − 1 = ${a + b - 1} (bạn).`);
    }
    case 3: {
      const ten = pick(r, TEN_BAN);
      const { a, b, c } = thu(() => {
        const a = int(r, 3, 8);
        const b = int(r, 1, a - 1);
        const c = int(r, 1, 10 - (a - b));
        if (a - b + c > 10) throw new Error('quá 10');
        if (ten === 'Lan' && b === 2 && c === 3 && (a === 3 || a === 4)) throw new Error('trùng đề mẫu');
        return { a, b, c };
      });
      return vd(`${ten} có ${a} cái kẹo, ${ten} cho em ${b} cái kẹo, mẹ lại cho ${ten} thêm ${c} cái kẹo. Hỏi lúc này ${ten} có bao nhiêu cái kẹo?`, a - b + c, 'cái kẹo',
        `Cho em thì bớt đi, mẹ cho thì thêm vào: ${a} − ${b} + ${c} = ${a - b + c} (cái kẹo).`);
    }
    case 4: {
      const k = int(r, 1, 5);
      return bai(6, 1, `Điền cùng một số vào cả hai ô trống: ☐ + ☐ = ${2 * k}`, [{ t: 'text', text: `${o(k)} + ${o(k)} = ${2 * k}` }],
        `Thử lần lượt: ${k - 1 >= 0 ? `${k - 1} + ${k - 1} = ${2 * k - 2} (thiếu); ` : ''}${k} + ${k} = ${2 * k} (đúng). Vậy số cần điền là ${k}.`);
    }
    case 5: {
      const [a, b] = pick(r, [['Nam', 'Hùng'], ['Lan', 'Hoa'], ['Minh', 'Tú']] as const);
      const x = int(r, 6, 10);
      const c = int(r, 1, x - 1);
      return vd(`${a} có ${x} viên bi. ${a} cho ${b} một số viên bi thì ${a} còn lại ${c} viên bi. Hỏi ${a} đã cho ${b} bao nhiêu viên bi?`, x - c, 'viên bi',
        `Số bi đã cho bằng số bi lúc đầu trừ số bi còn lại: ${x} − ${c} = ${x - c} (viên bi).`);
    }
    case 6: {
      // Đếm hình tam giác trong hình ghép (đếm hình nhỏ rồi đến hình ghép)
      const k = Math.floor(n / 11) % 3;
      const h = k === 1 ? tamGiacChia(r, 2) : chuNhatHaiVuong(r, k === 0);
      return bai(6, 1, `Hình dưới đây có bao nhiêu ${h.ten}?`, [{ t: 'svg', svg: h.svg, w: 240 }, { t: 'text', text: `Có ${o(h.dem)} ${h.ten}.` }], h.giai);
    }
    case 7: {
      // Viết các phép cộng hai số có kết quả bằng S: cho sẵn số đầu, bé điền số còn lại
      const S = int(r, 5, 9);
      const dau0 = khacNhau(r, 4, 0, S).sort((x, y) => x - y);
      return bai(6, 1, `Viết tiếp để được các phép cộng có kết quả bằng ${S}:`, [{ t: 'lines', cols: 4, items: dau0.map((a) => `${a} + ${o(S - a)} = ${S}`) }],
        `Lấy ${S} trừ đi số đã cho: ${dau0.map((a) => `${S} − ${a} = ${S - a}`).join('; ')}.`);
    }
    case 8:
      return bai(6, 1, 'Số? (số trong mỗi ô bằng tổng hai số ở hai ô ngay bên dưới)', [{ t: 'pyramid', rows: thapMoi(r) }],
        'Ô có đủ hai ô bên dưới thì cộng hai số đó; ô bên dưới còn thiếu thì lấy số ở ô trên trừ đi số ở ô bên cạnh.');
    case 10: {
      // Ba số a, b, a + b và các dấu +, −, = → hai phép cộng, hai phép trừ
      const a = int(r, 1, 4);
      const b = int(r, a + 1, 9 - a);
      const c = a + b;
      const [cong, , tru1, tru2] = hoPhepTinh(a, b);
      return bai(6, 1, `Từ các số ${tron(r, [a, b, c]).join(', ')} và các dấu +, −, =, em hãy viết các phép tính đúng:`, [{
        t: 'eq',
        items: [{ ans: [cong, `${b}+${a}=${c}`] }, { ans: [`${b}+${a}=${c}`, cong] }, { ans: [tru1, tru2] }, { ans: [tru2, tru1] }],
      }], `Hai số bé gộp lại được số lớn: ${a} + ${b} = ${c}, ${b} + ${a} = ${c}; lấy số lớn bớt đi một số bé được số bé còn lại: ${c} − ${a} = ${b}, ${c} − ${b} = ${a}.`);
    }
    default: {
      const a = int(r, 2, 5);
      const b = int(r, 2, 5);
      return bai(6, 1, 'Quan sát hình rồi viết số thích hợp:', [hinhBlock(r, [{ kind: 'lapphuong', n: a }, { kind: 'hop', n: b }], 260),
        { t: 'lines', items: [`Có ${o(a)} khối lập phương, có ${o(b)} khối hộp chữ nhật.`, `Có tất cả ${o(a + b)} khối.`] }],
        `Khối lập phương có các mặt đều là hình vuông: có ${a} khối; khối hộp chữ nhật: có ${b} khối. Tất cả: ${a} + ${b} = ${a + b} (khối).`);
    }
  }
}

/* ─────────── 30 đề ─────────── */

const TEN_C8 = ['xem tranh chọn phép tính', 'đếm hình ghép', 'thứ tự', 'vị trí'];
const TEN_B6 = ['tìm một số', 'đếm số chân con vật', 'xếp hàng', 'thêm – bớt liên tiếp', 'hai số giống nhau', 'tìm số đã cho đi', 'đếm hình tam giác', 'các phép cộng có cùng kết quả', 'tháp số', 'đếm khối', 'viết phép tính từ các số'];

function deHk1(n: number): RawPhieu {
  const r = hat(n);
  const cac = [cau1(r), cau2(r, n), cau3(r, n), cau4(r, n), cau5(r, n), cau6(r, n), cau7(r, n), cau8(r, n), bai1(r, n), bai2(r, n), bai3(r, n), bai4(r, n), bai5(r), bai6(r, n)];
  return {
    slug: `toan-hoc-ki-1-de-${n}`,
    title: `Kiểm tra cuối học kì 1 – Toán lớp 1 – Đề ${n}`,
    description: `Đề cuối kì 1 (35 phút, 10 điểm): trắc nghiệm 8 câu, tự luận 6 bài — phép tính ba số, so sánh, số điền ô trống, hình và khối, bài toán có lời văn, ${TEN_C8[n % 4]}, xem tranh viết phép tính, ${TEN_B6[n % 11]}. Có đáp án và lời giải.`,
    mon: 'toan',
    kieu: 'giua-ki',
    head: ['ĐỀ KIỂM TRA CUỐI HỌC KÌ I – MÔN TOÁN LỚP 1', `ĐỀ SỐ ${n} – Thời gian làm bài: 35 phút`, ''],
    phan: { 0: 'PHẦN I. TRẮC NGHIỆM (4 điểm) – Khoanh vào chữ đặt trước câu trả lời đúng.', 8: 'PHẦN II. TỰ LUẬN (6 điểm)' },
    thoiGian: 35,
    bai: cac.map((b) => ({ ...b, title: m(b.title) })),
  };
}

export const SO_DE_HK1 = 30;
export const DE_TOAN_HK1: RawPhieu[] = Array.from({ length: SO_DE_HK1 }, (_, i) => deHk1(i + 1));
