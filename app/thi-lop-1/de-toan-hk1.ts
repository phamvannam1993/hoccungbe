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
import { ANH_DA_CO, AO_VIT, AO_VIT_3, BONG_BAY, CANH_CHIM, CAY_TAO, CHUOI, DIA_BANH, GA_CON, GIO_TRUNG, HAI_GIO, KEO_CO, NHAY_DAY, NHAY_LA, ONG_HOA, TRUNG_NO, duongAnh, type CanhCong } from './tranh-anh';
import { DO_VAT, luoiHaiBa, tamGiacBon, anhDoVat, anhKhoi, tranhAoVit, tranhAoVit3, tranhBaDoVat, tranhBongBay, tranhChuoi, tranhGaCon, tranhKeoCo, tranhNhayDay, tranhOngHoa, tranhTrungNo, tranhCan, tranhCanhChim, tranhCayTao, tranhChuThap, tranhDayHinh, tranhDiaBanh, tranhDuongDi, tranhGiaHinh, tranhGioTrung, tranhHaiGio, tranhManhGhep, tranhMotHinh, tranhNhayLa, tranhPhepHinh, type DichDen, type DoVat, type HinhSo, type HinhNho, type KieuHinh, type Manh } from './tranh';

const hat = (n: number) => rngOf(n * 104729 + 9001);
const CHU = 'abcdef';
/** Câu trắc nghiệm như sách: 3 lựa chọn A, B, C — khối mc 4 lựa chọn bỏ bớt lựa chọn sai cuối cùng. */
/** Trong cột hẹp của khối row, lựa chọn dài (quá 6 ký tự) xếp dọc để khỏi xuống dòng giữa chừng. */
const baLuaChon = (b: RawBlock, hep = false): RawBlock => {
  if (b.t === 'row') return { ...b, cols: b.cols.map((c) => c.map((x) => baLuaChon(x, true))) };
  if (b.t !== 'mc' || typeof b.ans !== 'string') return b;
  const bo = b.opts.length <= 3 ? -1 : b.opts.map((x, i) => (x === b.ans ? -1 : i)).filter((i) => i >= 0).pop();
  const opts = b.opts.filter((_, i) => i !== bo);
  return { ...b, opts, cols: hep && opts.some((x) => x.length > 6) ? 1 : opts.length };
};
const cau = (so: number, ten: string, blocks: RawBlock[], giai: string): RawBai => ({ title: `Câu ${so}. ${ten}`, diem: 0.5, blocks: blocks.map((x) => baLuaChon(x)), giai: m(giai) });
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
function cau5Sinh(r: R, n: number): RawBai {
  if (n % 4 === 3) {
    // "8 − ☐ > 5 + 1": đúng một trong ba số làm vế trái lớn hơn
    return thu(() => {
      const phai = phep2(r);
      const v = kq(phai);
      if (v + 2 > 10) throw new Error('vượt 10');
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
        if (v + 1 > 10) throw new Error('vượt 10');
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

/** Câu 6 — dấu +, − cần điền vào phép tính: "9 = 2 ☐ 7" hoặc "6 ☐ 2 = 4". */
function dauTinh(r: R, j: number): RawBai {
  return thu(() => {
    const cong = j % 2 === 0;
    const a = int(r, 2, 9);
    const b = int(r, 1, cong ? 10 - a : a - 1);
    if (cong ? a + b > 10 : b >= a) throw new Error('lệch');
    const c = cong ? a + b : a - b;
    const d = cong ? '+' : '−';
    const de = j % 4 < 2 ? `${c} = ${a} ☐ ${b}` : `${a} ☐ ${b} = ${c}`;
    return cau(6, `Dấu cần điền vào phép tính: ${de}`, [{ t: 'mc', opts: ['+', '−', '='], ans: d, cols: 3 }],
      `${a} ${d} ${b} = ${c} nên điền dấu ${d}.`);
  });
}

/** Câu 4 — nối mỗi đồ vật với khối lập phương hay khối hộp chữ nhật. */
function noiDoVatKhoi(r: R): RawBai {
  const lp = tron(r, ['xucXac', 'rubik', 'hopQua'] as DoVat[]).slice(0, 2);
  const hop = tron(r, ['hopSua', 'vienGach', 'hopKhan'] as DoVat[]).slice(0, 2);
  const top = tron(r, [...lp, ...hop]);
  return cau(4, 'Nối đồ vật với khối thích hợp:', [{
    t: 'match',
    top: top.map((k) => ({ img: anhDoVat(k) })),
    bottom: [{ img: anhKhoi('lapphuong') }, { img: anhKhoi('hop') }],
    pairs: top.map((k) => (DO_VAT[k].dang === 'lapphuong' ? 0 : 1)),
    topShape: 'anhTo',
    bottomShape: 'anhTo',
  }], `${top.filter((k) => DO_VAT[k].dang === 'lapphuong').map((k) => hoaDau(DO_VAT[k].ten)).join(', ')} có dạng khối lập phương; ${top.filter((k) => DO_VAT[k].dang === 'hop').map((k) => DO_VAT[k].ten).join(', ')} có dạng khối hộp chữ nhật.`);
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
            { t: 'nhom', nhom: [{ icon: v.img, n: a }, { icon: v.img, n: b }] }, { t: 'mc', opts: tron(r, [dung, ...sai]).map(m), ans: m(dung), cols: 3 },
          ], `Tranh có ${a} ${v.loai} và thêm ${b} ${v.loai}, gộp lại: ${a} + ${b} = ${a + b}.`);
        }
        const a = int(r, 5, 9);
        const b = int(r, 2, a - 2);
        const dung = `${a} - ${b} = ${a - b}`;
        const sai = [`${a} + ${b} = ${a + b}`, `${a} - ${b + 1} = ${a - b - 1}`, `${a - 1} - ${b} = ${a - b - 1}`];
        if (a + b > 10) throw new Error('quá 10');
        return cau(8, 'Phép tính thích hợp với tranh là:', [
          { t: 'nhom', nhom: [{ icon: v.img, n: a, gach: b }] }, { t: 'mc', opts: tron(r, [dung, ...sai]).map(m), ans: m(dung), cols: 3 },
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
function bai4Sinh(r: R, n: number): RawBai {
  if (n % 4 === 3) {
    // Ô trống ở vế trái, vế phải là một phép tính: "☐ + 3 = 6 + 1", "8 − ☐ = 3 + 1"
    const items = khac(4, (i) => thu(() => {
      const phai = phep2(r);
      const v = kq(phai);
      if (coSo0(phai) || v < 1) throw new Error('0');
      if (i === 3 && v >= 10) throw new Error('vượt 10');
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

/** Tranh: có ảnh vẽ sẵn (tranh-anh.ts) thì dùng ảnh, chưa có thì dùng hình SVG cùng số lượng. */
const anh = (ten: string, ve: () => string, w: number): RawBlock => (ANH_DA_CO.has(ten) ? { t: 'img', src: duongAnh(ten), w } : { t: 'svg', svg: ve(), w });

/* ─────────── Các dạng thêm theo đề "Ôn tập học kì I" (đủ các dạng trong sách) ─────────── */

const TEN_SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
/** Cách viết sai dễ nhầm của tên số (dấu thanh, vần). */
const SAI_SO: Record<number, string[]> = {
  0: ['khôn', 'khồng'], 1: ['mốt', 'mộc'], 2: ['hài', 'hay'], 3: ['bà', 'bá'], 4: ['bố', 'bống'], 5: ['nam', 'lăm'],
  6: ['sau', 'sáo'], 7: ['bẩy', 'bày'], 8: ['tam', 'tắm'], 9: ['chính', 'chin'], 10: ['mươi', 'mười một'],
};

/** Câu 1 — phép tính hai số. */
function cau1Hai(r: R): RawBai {
  const e = thu(() => {
    const e = phep2(r);
    if (coSo0(e) || kq(e) < 3) throw new Error('dễ');
    return e;
  });
  return cau(1, `Phép tính: ${m(e)} = .... có kết quả là:`, [{ t: 'mc', ...so4(r, kq(e)) }], `${bang(e)}.`);
}

/** Câu 2 — số được đọc là / tên số được viết là. */
function docSo(r: R, j: number): RawBai {
  const x = int(r, 1, 10);
  if (j % 2 === 0) {
    const opts = [TEN_SO[x], ...SAI_SO[x]];
    return cau(2, `Số ${x} được đọc là:`, [{ t: 'mc', opts: tron(r, opts), ans: TEN_SO[x] }], `Số ${x} đọc là "${TEN_SO[x]}".`);
  }
  return cau(2, `Số "${TEN_SO[x]}" được viết là:`, [{ t: 'mc', ...so4(r, x, 0, 10) }], `"${hoaDau(TEN_SO[x])}" viết là ${x}.`);
}

/** Câu 2 — có bao nhiêu số bé hơn k (trong các số từ 0). */
function demBeHon(r: R): RawBai {
  const k = int(r, 3, 10);
  return cau(2, `Có bao nhiêu số bé hơn ${k}?`, [{ t: 'mc', opts: tron(r, [k - 1, k, k + 1]).map((x) => `${x} số`), ans: `${k} số` }],
    `Các số bé hơn ${k} là ${Array.from({ length: k }, (_, i) => i).join(', ')} (tính cả số 0): có ${k} số.`);
}

/** Câu 3 — phép tính có kết quả bé hơn k · phép tính có kết quả lớn nhất. */
function kqBeHon(r: R): RawBai {
  const k = int(r, 4, 7);
  const dung = thu(() => {
    const e = phep2(r);
    if (kq(e) >= k || kq(e) < k - 3 || coSo0(e)) throw new Error('lệch');
    return e;
  });
  const sai = khac(2, () => thu(() => {
    const e = phep2(r);
    if (kq(e) < k || kq(e) > k + 3 || coSo0(e)) throw new Error('lệch');
    return e;
  }));
  const opts = [dung, ...sai];
  return cau(3, `Phép tính nào có kết quả bé hơn ${k}?`, [{ t: 'mc', opts: tron(r, opts).map(m), ans: m(dung) }], `${opts.map(bang).join('; ')}. Chỉ có ${kq(dung)} < ${k}.`);
}
function kqLonNhat(r: R): RawBai {
  return thu(() => {
    const es = khac(3, () => thu(() => {
      const e = phep2(r);
      if (coSo0(e)) throw new Error('0');
      return e;
    }));
    if (new Set(es.map(kq)).size < 3) throw new Error('trùng kết quả');
    const lon = es.reduce((a, b) => (kq(b) > kq(a) ? b : a));
    return cau(3, 'Phép tính nào có kết quả lớn nhất?', [{ t: 'mc', opts: tron(r, es).map(m), ans: m(lon) }], `${es.map(bang).join('; ')}. Kết quả lớn nhất là ${kq(lon)}.`);
  });
}

/** Câu 4 — đồ vật nào có dạng khối lập phương / khối hộp chữ nhật / hình chữ nhật / hình tròn / hình tam giác / hình vuông. */
const TEN_DANG = { lapphuong: 'khối lập phương', hop: 'khối hộp chữ nhật', cau: 'khối cầu', tru: 'khối trụ', chunhat: 'hình chữ nhật', tron: 'hình tròn', tamgiac: 'hình tam giác', vuong: 'hình vuông' } as const;
function doVatDang(r: R, j: number): RawBai {
  const dsKhoi: DoVat[] = ['xucXac', 'rubik', 'hopSua', 'vienGach', 'qua_bong', 'lonNuoc'];
  const dsHinh: DoVat[] = ['quyenVo', 'cucTay', 'dongHo', 'banhPizza', 'bienBao', 'khungAnh'];
  const khoiDe = j % 2 === 0;
  const kho = khoiDe ? dsKhoi : dsHinh;
  const dich = khoiDe ? pick(r, ['lapphuong', 'hop'] as const) : pick(r, ['chunhat', 'tron', 'tamgiac', 'vuong'] as const);
  // Hình vuông cũng là hình chữ nhật đặc biệt: không để hai dạng này làm nhiễu nhau
  const ne = (d: string) => d === dich || (dich === 'chunhat' && d === 'vuong') || (dich === 'vuong' && d === 'chunhat');
  const dung = pick(r, kho.filter((k) => DO_VAT[k].dang === dich));
  const nhieu = thu(() => {
    const x = tron(r, kho.filter((k) => !ne(DO_VAT[k].dang))).slice(0, 2);
    if (DO_VAT[x[0]].dang === DO_VAT[x[1]].dang) throw new Error('trùng dạng');
    return x;
  });
  const ds3 = tron(r, [dung, ...nhieu]);
  const i = ds3.indexOf(dung);
  const coAnh = ds3.every((k) => ANH_DA_CO.has(`do-vat-${k}`));
  const tranh: RawBlock = coAnh ? { t: 'cards', cols: 3, items: ds3.map((k) => ({ img: duongAnh(`do-vat-${k}`), word: DO_VAT[k].ten })) } : { t: 'svg', svg: tranhBaDoVat(ds3), w: 330 };
  return cau(4, `Đồ vật nào có dạng ${TEN_DANG[dich]}?`, [tranh, { t: 'mc', opts: ds3.map((k) => DO_VAT[k].ten), ans: i, cols: 3 }],
    `${hoaDau(DO_VAT[dung].ten)} có dạng ${TEN_DANG[dich]}; ${nhieu.map((k) => `${DO_VAT[k].ten} có dạng ${TEN_DANG[DO_VAT[k].dang]}`).join(', ')}.`);
}

/** Câu 4 — "Hình bên có:" chọn câu đúng về số hình mỗi loại. */
function hinhBenCo(r: R): RawBai {
  const dem = { tron: int(r, 2, 5), vuong: int(r, 2, 5), tamgiac: int(r, 2, 5) };
  const kinds = tron(r, ['tron', 'vuong', 'tamgiac'] as const);
  const dungK = kinds[0];
  const opts = kinds.map((k) => `${k === dungK ? dem[k] : dem[k] + pick(r, [-1, 1])} ${TEN[k]}`);
  return cau(4, 'Hình bên có:', [
    { t: 'row', widths: ['1fr', '1fr'], cols: [[{ t: 'mc', opts: tron(r, opts), ans: opts[0], cols: 1 }], [hinhBlock(r, [{ kind: 'tron', n: dem.tron }, { kind: 'vuong', n: dem.vuong }, { kind: 'tamgiac', n: dem.tamgiac }], 200)]] },
  ], `Đếm từng loại: ${dem.tron} hình tròn, ${dem.vuong} hình vuông, ${dem.tamgiac} hình tam giác. Câu đúng: ${opts[0]}.`);
}

/** Câu 5 — chuỗi hai bước: số cần điền vào dấu ? là. */
function chuoiHoi(r: R): RawBai {
  return thu(() => {
    const a = int(r, 3, 10);
    const x = int(r, 1, a);
    const y = int(r, 1, 10 - (a - x));
    const tru2 = r() < 0.4 && a - x >= 2;
    const y2 = tru2 ? int(r, 1, a - x) : y;
    const cuoi = tru2 ? a - x - y2 : a - x + y2;
    if (cuoi > 10 || cuoi < 0) throw new Error('ngoài');
    return cau(5, 'Số cần điền vào dấu ? là:', [
      { t: 'arrows', rows: [{ cells: [String(a), ' ', '?'], labels: [`−${x}`, `${tru2 ? '−' : '+'}${y2}`] }] },
      { t: 'mc', ...so4(r, cuoi) },
    ], `${a} − ${x} = ${a - x}; ${a - x} ${tru2 ? '−' : '+'} ${y2} = ${cuoi}. Số cần điền là ${cuoi}.`);
  });
}

/** Câu 7 — bài toán hai bước (thêm rồi bớt, gộp rồi bớt…). */
function cau7HaiBuoc(r: R, j: number): RawBai {
  const ten = pick(r, TEN_BAN);
  const mau = [
    () => { const a = int(r, 4, 9); const b = int(r, 1, a - 1); const c = int(r, 1, 10 - (a - b)); return { de: `${ten} có ${a} cái kẹo. ${ten} cho bạn ${b} cái, sau đó mẹ cho thêm ${c} cái. Vậy ${ten} có tất cả ☐ cái kẹo.`, e: `${a} - ${b} + ${c}`, dv: 'cái kẹo' }; },
    () => { const a = int(r, 2, 6); const b = int(r, 1, 10 - a); const c = int(r, 1, a + b - 1); return { de: `Mẹ mua ${a} quả cam và ${b} quả táo. Mẹ biếu bà ${c} quả. Vậy mẹ còn lại ☐ quả.`, e: `${a} + ${b} - ${c}`, dv: 'quả' }; },
    () => { const a = int(r, 5, 10); const b = int(r, 1, 3); const c = int(r, 1, a - b - 1); return { de: `Trên đĩa có ${a} quả táo, bé lấy ${b} quả đem cho bố và ${c} quả đem cho mẹ. Vậy trên đĩa còn lại ☐ quả táo.`, e: `${a} - ${b} - ${c}`, dv: 'quả táo' }; },
    () => { const a = int(r, 4, 9); const b = int(r, 1, a - 1); const c = int(r, 1, 10 - (a - b)); return { de: `Trên cành có ${a} con chim, ${b} con bay đi, sau đó có ${c} con bay đến. Vậy trên cành có tất cả ☐ con chim.`, e: `${a} - ${b} + ${c}`, dv: 'con chim' }; },
    () => { const a = int(r, 2, 6); const b = int(r, 1, 10 - a); const c = int(r, 1, a + b - 1); return { de: `Trong hộp có ${a} khối lập phương và ${b} khối hộp chữ nhật. ${ten} lấy ra ${c} khối. Vậy trong hộp còn lại ☐ khối.`, e: `${a} + ${b} - ${c}`, dv: 'khối' }; },
    () => { const a = int(r, 2, 5); const b = int(r, 1, 9 - a); return { de: `Nhóm bạn ${ten} có ${a} bạn gái và ${b} bạn trai. Cô cho thêm 1 bạn tham gia vào nhóm. Vậy nhóm bạn ${ten} có tất cả ☐ bạn.`, e: `${a} + ${b} + 1`, dv: 'bạn' }; },
    () => { const a = int(r, 2, 6); const b = int(r, 1, 10 - a); const c = int(r, 1, a + b - 1); return { de: `Sân chơi có ${a} hình tròn và ${b} hình vuông. Cô giáo tô màu ${c} hình. Vậy còn ☐ hình chưa tô màu.`, e: `${a} + ${b} - ${c}`, dv: 'hình' }; },
    () => { const a = int(r, 6, 10); const b = int(r, 1, a - 2); return { de: `Trên xe có ${a} người (kể cả bác tài xế). Đến trạm dừng có ${b} người đi xuống. Vậy trên xe còn lại ☐ người.`, e: `${a} - ${b}`, dv: 'người' }; },
  ];
  const { de, e, dv } = mau[j % mau.length]();
  const v = kq(e);
  const { opts, ans } = so4(r, v, 0);
  return cau(7, de, [{ t: 'mc', opts, ans }], `${m(e)} = ${v} (${dv}).`);
}

/** Câu 7 — số ở giữa (áo số mấy thì vừa). */
function aoVua(r: R): RawBai {
  const x = int(r, 3, 8);
  return cau(7, `Em mặc áo số ${x} thì chật, mặc áo số ${x + 2} thì rộng. Vậy em mặc áo số ☐ thì vừa.`, [{ t: 'mc', ...so4(r, x + 1) }],
    `Số ở giữa ${x} và ${x + 2} là ${x + 1}: áo số ${x + 1} rộng hơn áo số ${x} và chật hơn áo số ${x + 2}.`);
}

/** Câu 8 — đĩa ở giữa có mấy cái bánh. */
function diaBanh(r: R): RawBai {
  const x = pick(r, DIA_BANH);
  const [a, b, c] = [x.a, x.b, x.c];
  return cau(8, 'Chiếc đĩa ở giữa có mấy cái bánh?', [anh(x.ten, () => tranhDiaBanh([a, b, c]), 330), { t: 'mc', ...mcSo(r, b, 1, 6, [a, c, b + 1, b - 1].filter((x) => x > 0)) }],
    `Đĩa ở giữa là đĩa thứ hai: có ${b} cái bánh.`);
}

/** Câu 8 — chọn hình còn thiếu trong dãy hình lặp lại. */
const TEN_KH: Record<KieuHinh, string> = { vuong: 'hình vuông', tron: 'hình tròn', tamgiac: 'hình tam giác', chunhat: 'hình chữ nhật' };
function dayHinh(r: R, j: number): RawBai {
  const [x, y, z] = tron(r, ['vuong', 'tron', 'tamgiac', 'chunhat'] as KieuHinh[]);
  const mau = [[x, y], [x, y, z], [x, x, y], [x, y, y]][j % 4];
  const dai = mau.length === 2 ? 7 : 8;
  const day = Array.from({ length: dai }, (_, i) => mau[i % mau.length]);
  const an = int(r, mau.length + 1, dai - 1);
  const dung = day[an];
  const opts = [...new Set([dung, x, y, z])].slice(0, 3).map((k) => TEN_KH[k]);
  return cau(8, 'Chọn hình còn thiếu trong dãy hình:', [{ t: 'svg', svg: tranhDayHinh(day, an), w: Math.min(400, dai * 50) }, { t: 'mc', opts: tron(r, opts), ans: TEN_KH[dung] }],
    `Dãy hình lặp lại theo nhóm: ${mau.map((k) => TEN_KH[k]).join(', ')}. Ô có dấu ? là ${TEN_KH[dung]}.`);
}

/** Câu 8 — mảnh ghép còn lại của hình vuông 3 × 3 ô. */
const MANH: Manh[] = [
  [[0, 0], [1, 0], [2, 0]], [[0, 0], [0, 1], [0, 2]], [[0, 0], [0, 1], [1, 1]],
  [[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [1, 1]], [[1, 0], [0, 1], [1, 1]],
];
function manhGhep(r: R): RawBai {
  const k = int(r, 0, MANH.length - 1);
  const m0 = MANH[k];
  const rong = Math.max(...m0.map(([c]) => c)) + 1;
  const cao = Math.max(...m0.map(([, h]) => h)) + 1;
  const [ox, oy] = [int(r, 0, 3 - rong), int(r, 0, 3 - cao)];
  const thieu: Manh = m0.map(([c, h]) => [c + ox, h + oy]);
  const khacK = tron(r, MANH.map((_, i) => i).filter((i) => i !== k)).slice(0, 2);
  const lua = tron(r, [k, ...khacK]);
  const i = lua.indexOf(k);
  return cau(8, 'Mảnh ghép còn lại của hình vuông bên trái là:', [{ t: 'svg', svg: tranhManhGhep(thieu, lua.map((x) => MANH[x])), w: 380 }, { t: 'mc', opts: ['Mảnh A', 'Mảnh B', 'Mảnh C'], ans: i, cols: 3 }],
    `Chỗ trống có dạng giống mảnh ${'ABC'[i]} (cùng số ô, cùng cách xếp), ghép vào thì đủ hình vuông.`);
}

/** Câu 8 — ếch nhảy mấy bước đến lá sen có hoa. */
function nhayLa(r: R): RawBai {
  const x = pick(r, NHAY_LA);
  const k = x.k;
  return cau(8, 'Mỗi bước, ếch nhảy sang một lá sen bên cạnh. Ếch phải nhảy mấy bước để đến lá sen có bông hoa?', [anh(x.ten, () => tranhNhayLa(k), 360), { t: 'mc', opts: tron(r, [k, k + 1, k + 2]).map((x) => `${x} bước`), ans: `${k + 1} bước` }],
    `Từ lá ếch đang đứng, đếm các lá phía trước đến lá có hoa: có ${k + 1} lá, nên ếch nhảy ${k + 1} bước.`);
}

/** Câu 8 — con vật đi qua ba chặng, mỗi chặng ghi số bước chân: cộng ba số. */
const DUONG_DI: { vat: (typeof CON_VAT)[number]; dich: DichDen; ten: string }[] = [
  { vat: CON_VAT[0], dich: 'carot', ten: 'củ cà rốt' },
  { vat: CON_VAT[1], dich: 'xuong', ten: 'khúc xương' },
  { vat: CON_VAT[2], dich: 'ca', ten: 'con cá' },
];
function duongDi(r: R, j: number): RawBai {
  return thu(() => {
    const d = DUONG_DI[j % DUONG_DI.length];
    const chang = [int(r, 1, 5), int(r, 1, 5), int(r, 1, 5)];
    const tong = chang[0] + chang[1] + chang[2];
    const sai = [chang.length, chang[0] + chang[1], chang[1] + chang[2], tong - 1, tong + 1].filter((x) => x !== tong);
    const hai = [...new Set(sai)].slice(0, 2);
    if (tong < 6 || tong > 10 || hai.length < 2 || new Set(chang).size < 2) throw new Error('lệch');
    const ten = hoaDau(d.vat.ten);
    return cau(8, `Số ghi trên mỗi chặng đường là số bước chân. ${ten} phải đi tất cả mấy bước chân mới đến được chỗ ${d.ten}?`, [
      { t: 'svg', svg: tranhDuongDi(d.vat.img, d.dich, chang), w: 460 },
      { t: 'mc', opts: tron(r, [tong, ...hai]).map((x) => `${x} bước`), ans: `${tong} bước` },
    ], `Cộng số bước của ba chặng: ${chang.join(' + ')} = ${tong} (bước chân).`);
  });
}

/** Câu 8 — đếm hình ghép thêm: tam giác chia 4, lưới 2 × 3 ô vuông. */
function hinhGhepThem(r: R, j: number): RawBai {
  if (j % 2 === 0)
    return cau(8, 'Hình bên có ☐ hình tam giác.', [{ t: 'row', widths: ['3fr', '2fr'], cols: [[{ t: 'mc', ...mcSo(r, 5, 3, 6) }], [{ t: 'svg', svg: tamGiacBon(), w: 170 }]] }],
      'Có 4 tam giác nhỏ (3 tam giác ở ba góc và 1 tam giác ở giữa) và 1 tam giác lớn bao ngoài: 4 + 1 = 5 (hình tam giác).');
  return cau(8, 'Hình bên có ☐ hình vuông.', [{ t: 'row', widths: ['3fr', '2fr'], cols: [[{ t: 'mc', ...mcSo(r, 8, 6, 9) }], [{ t: 'svg', svg: luoiHaiBa(), w: 170 }]] }],
    'Có 6 hình vuông nhỏ và 2 hình vuông lớn (mỗi hình gồm 4 ô nhỏ, bên trái và bên phải): 6 + 2 = 8 (hình vuông).');
}

/** Bài 2 — nối số thích hợp vào ô trống của phép tính. */
function noiOTrong(r: R): RawBai {
  const xs = khacNhau(r, 4, 1, 9);
  const top = xs.map((x) => pick(r, [
    () => { const b = int(r, 1, 10 - x); return `☐ + ${b} = ${x + b}`; },
    () => { const a = int(r, x, 10); return a === x ? `☐ + 0 = ${x}` : `${a} − ☐ = ${a - x}`; },
    () => { const a = int(r, 0, 10 - x); return `${a} + ☐ = ${a + x}`; },
  ])());
  const bottom = tron(r, xs);
  return bai(2, 1, 'Nối số thích hợp để điền vào ô trống:', [{
    t: 'match', top: top.map((t) => ({ text: t })), bottom: bottom.map((x) => ({ text: String(x) })), pairs: xs.map((x) => [bottom.indexOf(x)]), topShape: 'box', bottomShape: 'apple',
  }], `${top.map((t, i) => t.replace('☐', String(xs[i]))).join('; ')}.`);
}

/** Bài 2 — dãy số đếm thêm 2 / đếm bớt. */
function dayBuoc2(r: R): RawBai {
  const le = r() < 0.5;
  const giu = khacNhau(r, 2, 1, 4);
  const a = day(Array.from({ length: 6 }, (_, i) => (i === 0 || giu.includes(i) ? String((le ? 1 : 0) + 2 * i) : '_')).filter((_, i) => i < (le ? 5 : 6)).join(' ')).map((c) => c.replace('[[N:', '[[n:')).join(', ');
  const d0 = int(r, 7, 10);
  const giu2 = khacNhau(r, 3, 1, 6);
  const b = day(Array.from({ length: 7 }, (_, i) => (i === 0 || giu2.includes(i) ? String(d0 - i) : '_')).join(' ')).map((c) => c.replace('[[N:', '[[n:')).join(', ');
  return bai(2, 1, 'Điền số thích hợp vào chỗ chấm:', [{ t: 'lines', items: [`a) ${a}`, `b) ${b}`] }],
    `Dãy a đếm thêm 2 (${le ? 'các số lẻ' : 'các số chẵn'}); dãy b đếm bớt 1.`);
}

type CanhCong5 = { ds: CanhCong[]; ve: (a: number, b: number) => string; loi: (a: number, b: number) => string; ans?: (a: number, b: number) => string[] };
/** Tranh gộp (phép cộng, nhận cả hai thứ tự). */
const CANH_CONG: CanhCong5[] = [
  { ds: GIO_TRUNG, ve: tranhGioTrung, loi: (a, b) => `trong giỏ có ${a} quả trứng, bỏ thêm ${b} quả trên bàn vào giỏ` },
  { ds: AO_VIT, ve: tranhAoVit, loi: (a, b) => `dưới ao có ${a} con vịt, có thêm ${b} con đi xuống` },
  { ds: ONG_HOA, ve: tranhOngHoa, loi: (a, b) => `trên bụi hoa có ${a} con ong, ${b} con bay đến` },
  { ds: NHAY_DAY, ve: tranhNhayDay, loi: (a, b) => `có ${a} bạn đang nhảy dây, ${b} bạn chạy đến` },
  { ds: GA_CON, ve: tranhGaCon, loi: (a, b) => `nhóm bên trái có ${a} con gà con, nhóm bên phải có ${b} con` },
];
/** Tranh bớt (phép trừ). */
const CANH_TRU: Required<CanhCong5>[] = [
  { ds: CANH_CHIM, ve: tranhCanhChim, ans: (a, b) => [`${a}-${b}=${a - b}`], loi: (a, b) => `trên cành có ${a} con chim, ${b} con bay đi: ${a} − ${b} = ${a - b}` },
  { ds: BONG_BAY, ve: tranhBongBay, ans: (a, b) => [`${a}-${b}=${a - b}`], loi: (a, b) => `bạn gái có ${a} quả bóng bay, ${b} quả bay mất: ${a} − ${b} = ${a - b}` },
  { ds: CAY_TAO, ve: tranhCayTao, ans: (a, b) => [`${a + b}-${b}=${a}`], loi: (a, b) => `trên cây có ${a + b} quả táo, ${b} quả rụng xuống, trên cây còn ${a} quả: ${a + b} − ${b} = ${a}` },
  { ds: CHUOI, ve: tranhChuoi, ans: (a, b) => [`${a + b}-${b}=${a}`], loi: (a, b) => `có ${a + b} quả chuối, đã ăn ${b} quả (${b} vỏ chuối), trên đĩa còn ${a} quả: ${a + b} − ${b} = ${a}` },
  { ds: TRUNG_NO, ve: tranhTrungNo, ans: (a, b) => [`${a}-${b}=${a - b}`, `${a}-${a - b}=${b}`], loi: (a, b) => `ổ có ${a} quả trứng, ${b} quả đã nở thành gà con, còn ${a - b} quả chưa nở: ${a} − ${b} = ${a - b}` },
];
/** Một tranh bớt kèm ô viết phép tính. */
function tranhTru(r: R, i: number) {
  // CANH_CONG và CANH_TRU cùng 5 tranh → lệch thêm i/5 để không lúc nào cũng ghép cùng một cặp
  const c = CANH_TRU[(i + Math.floor(i / CANH_TRU.length)) % CANH_TRU.length];
  const x = pick(r, c.ds);
  return { cot: [anh(x.ten, () => c.ve(x.a, x.b), 270), { t: 'eq', items: [{ ans: [...new Set(c.ans(x.a, x.b))] }] }] as RawBlock[], loi: c.loi(x.a, x.b) };
}

/** Bài 5 — hai tranh: một tranh gộp (cộng), một tranh bớt (trừ); mỗi tranh viết một phép tính. i chọn cặp tranh theo vòng để các đề dùng đều các tranh. */
function bai5Canh(r: R, i: number): RawBai {
  const c = CANH_CONG[i % CANH_CONG.length];
  const x = pick(r, c.ds);
  const { a, b } = x;
  const t2 = tranhTru(r, i);
  return bai(5, 1, 'Xem tranh rồi viết phép tính thích hợp:', [{
    t: 'row', widths: ['1fr', '1fr'], cols: [
      [anh(x.ten, () => c.ve(a, b), 270), { t: 'eq', items: [{ ans: [...new Set(hoPhepTinh(a, b).slice(0, 2))] }] }],
      t2.cot,
    ],
  }], `Tranh 1: ${c.loi(a, b)}, gộp lại: ${a} + ${b} = ${a + b}. Tranh 2: ${t2.loi}.`);
}

/** Bài 5 — tranh ba nhóm: viết phép tính ba số (□ ○ □ ○ □ = □), kèm một tranh bớt. */
function bai5BaSo(r: R, i: number): RawBai {
  const keo = i % 2 === 0;
  const x = keo ? { ...pick(r, KEO_CO), c: 1 } : pick(r, AO_VIT_3);
  const { a, b, c } = x;
  const hoanVi = [[a, b, c], [a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a]].map(([x, y, z]) => `${x}+${y}+${z}=${a + b + c}`);
  const t1 = keo ? anh(x.ten, () => tranhKeoCo(a, b), 300) : anh(x.ten, () => tranhAoVit3(a, b, c), 300);
  const l1 = keo ? `đội bên trái có ${a} bạn, đội bên phải có ${b} bạn và 1 bạn làm trọng tài` : `có ${a} con vịt dưới ao, ${b} con bên trái và ${c} con bên phải đi xuống`;
  const t2 = tranhTru(r, i + 1);
  return bai(5, 1, 'Xem tranh rồi viết phép tính thích hợp:', [{
    t: 'row', widths: ['1fr', '1fr'], cols: [
      [t1, { t: 'eq', items: [{ ans: [...new Set(hoanVi)] }] }],
      t2.cot,
    ],
  }], `Tranh 1: ${l1}: ${a} + ${b} + ${c} = ${a + b + c}. Tranh 2: ${t2.loi}.`);
}

/** Bài 6 — quan sát tranh hai giỏ trứng, viết hai phép cộng và hai phép trừ. */
function haiGio(r: R): RawBai {
  const x = pick(r, HAI_GIO);
  const { a, b } = x;
  const c = a + b;
  const cong = [`${a}+${b}=${c}`, `${b}+${a}=${c}`];
  const tru = [`${c}-${a}=${b}`, `${c}-${b}=${a}`];
  return bai(6, 1, 'Quan sát tranh rồi viết hai phép tính cộng và hai phép tính trừ thích hợp:', [{
    t: 'row', widths: ['3fr', '2fr'], cols: [[anh(x.ten, () => tranhHaiGio(a, b), 300)], [{ t: 'eq', items: [{ ans: cong }, { ans: cong }, { ans: tru }, { ans: tru }] }]],
  }], `Gộp hai giỏ: ${a} + ${b} = ${c}, ${b} + ${a} = ${c}. Lấy cả hai giỏ bớt một giỏ: ${c} − ${a} = ${b}, ${c} − ${b} = ${a}.`);
}

/** Bài 6 — từ các thẻ số, viết các phép tính có kết quả bằng k. */
function theSo(r: R): RawBai {
  return thu(() => {
    const k = int(r, 7, 10);
    const [x, y] = khacNhau(r, 2, 1, Math.floor((k - 1) / 2));
    const the = tron(r, [x, k - x, y, k - y]);
    if (new Set(the).size < 4) throw new Error('trùng');
    const ans = [`${x}+${k - x}=${k}`, `${k - x}+${x}=${k}`, `${y}+${k - y}=${k}`, `${k - y}+${y}=${k}`];
    return bai(6, 1, `Từ các thẻ số ${the.join(', ')}, em hãy viết các phép tính cộng có kết quả bằng ${k}:`, [{ t: 'eq', items: ans.map(() => ({ ans })) }],
      `Tìm hai thẻ cộng lại bằng ${k}: ${x} và ${k - x}, ${y} và ${k - y}. Đổi chỗ hai số hạng được thêm phép tính: ${ans.map((s) => s.replace('+', ' + ').replace('=', ' = ')).join('; ')}.`);
  });
}

/** Bài 6 — hình giống nhau thay cùng một số. */
function hinhThaySo(r: R): RawBai {
  return thu(() => {
    const p = int(r, 1, 5);
    const q = int(r, 1, 10 - p);
    const s0 = int(r, 0, q - 1);
    if (p === q || q === s0 || p === s0) throw new Error('trùng');
    const dong = (d: string[]) => ({ t: 'svg' as const, svg: tranhPhepHinh(d), w: 230 });
    const traLoi = (k: HinhSo, v: number): RawBlock[] => [{ t: 'row', widths: ['52px', '1fr'], cols: [[{ t: 'svg', svg: tranhMotHinh(k), w: 44 }], [{ t: 'text', text: `= ${o(v)}` }]] }];
    return bai(6, 1, 'Viết số thích hợp vào ô trống (hình giống nhau là cùng một số):', [{
      t: 'row', widths: ['3fr', '2fr'], cols: [
        [dong(['tron', '+', 'tron', '=', String(2 * p)]), dong(['tron', '+', 'tamgiac', '=', String(p + q)]), dong(['tamgiac', '−', 'vuong', '=', String(q - s0)])],
        [...traLoi('tron', p), ...traLoi('tamgiac', q), ...traLoi('vuong', s0)],
      ],
    }], `Hình tròn + hình tròn = ${2 * p} nên hình tròn = ${p} (${p} + ${p} = ${2 * p}). Hình tròn + hình tam giác = ${p + q} nên hình tam giác = ${p + q} − ${p} = ${q}. Hình tam giác − hình vuông = ${q - s0} nên hình vuông = ${q} − ${q - s0} = ${s0}.`);
  });
}

/** Bài 6 — cân thăng bằng: quả táo nặng bằng các hình bên kia. */
function canThangBang(r: R): RawBai {
  return thu(() => {
    const gia = { vuong: int(r, 1, 3), tamgiac: int(r, 1, 3), tron: int(r, 1, 3) };
    if (new Set(Object.values(gia)).size < 3) throw new Error('trùng');
    const can = () => tron(r, ['vuong', 'tamgiac', 'tron'] as HinhNho[]).slice(0, int(r, 2, 3)).flatMap((k) => (r() < 0.3 ? [k, k] : [k]));
    const c1 = can();
    const c2 = can();
    const tong = (c: HinhNho[]) => c.reduce((s, k) => s + gia[k], 0);
    if (tong(c1) === tong(c2) || tong(c1) > 10 || tong(c2) > 10) throw new Error('lệch');
    const KY = { vuong: '□', tamgiac: '△', tron: '○' };
    return bai(6, 1, 'Biết giá trị mỗi hình như dưới đây. Hai cân đều thăng bằng. Quả táo bằng mấy?', [
      { t: 'svg', svg: tranhGiaHinh([['vuong', gia.vuong], ['tamgiac', gia.tamgiac], ['tron', gia.tron]]), w: 300 },
      {
        t: 'row', widths: ['1fr', '1fr'], cols: [
          [{ t: 'svg', svg: tranhCan(c1), w: 290 }, { t: 'text', text: `Quả táo = ${o(tong(c1))}`, center: true }],
          [{ t: 'svg', svg: tranhCan(c2), w: 290 }, { t: 'text', text: `Quả táo = ${o(tong(c2))}`, center: true }],
        ],
      },
    ], `Cân thứ nhất: ${c1.map((k) => KY[k]).join(' + ')} = ${c1.map((k) => gia[k]).join(' + ')} = ${tong(c1)}. Cân thứ hai: ${c2.map((k) => KY[k]).join(' + ')} = ${c2.map((k) => gia[k]).join(' + ')} = ${tong(c2)}.`);
  });
}

/** Bài 6 — chữ thập: cộng ba số theo hàng ngang hay cột dọc đều bằng S. */
function chuThap(r: R): RawBai {
  return thu(() => {
    const S = int(r, 7, 10);
    const g = int(r, 0, 4);
    const tren = int(r, 0, S - g);
    const trai = int(r, 0, S - g);
    const duoi = S - g - tren;
    const phai = S - g - trai;
    if (tren === trai || duoi === phai) throw new Error('dễ đoán');
    return bai(6, 1, `Điền số thích hợp vào ô trống để cộng ba số theo hàng ngang hay cột dọc đều bằng ${S}:`, [{
      t: 'row', widths: ['1fr', '2fr'], cols: [[{ t: 'svg', svg: tranhChuThap([tren, trai, g, null, null]), w: 140 }], [{ t: 'lines', items: [`Ô bên phải: ${o(phai)}`, `Ô ở dưới: ${o(duoi)}`] }]],
    }], `Hàng ngang: ${trai} + ${g} + ? = ${S}, nên ô bên phải là ${S} − ${trai} − ${g} = ${phai}. Cột dọc: ${tren} + ${g} + ? = ${S}, nên ô ở dưới là ${S} − ${tren} − ${g} = ${duoi}.`);
  });
}

/* ─────────── 30 đề ─────────── */

type Sinh = (r: R, j: number) => RawBai;
/** Dạng của từng câu / bài: đề thứ n lấy dạng thứ (n + lệch) % số dạng; `j` = vòng thứ mấy (đổi biến thể trong dạng). */
const DANG: { ten: string; sinh: Sinh }[][] = [
  // Câu 1
  [{ ten: 'phép tính ba số', sinh: (r) => cau1(r) }, { ten: 'phép tính hai số', sinh: (r) => cau1Hai(r) }],
  // Câu 2
  [
    { ten: 'số lớn nhất', sinh: (r, j) => cau2Sinh(r, 0 + 4 * j) },
    { ten: 'đọc số', sinh: docSo },
    { ten: 'số bé nhất', sinh: (r, j) => cau2Sinh(r, 1 + 4 * j) },
    { ten: 'dãy số theo thứ tự', sinh: (r, j) => cau2Sinh(r, 3 + 4 * j) },
    { ten: 'có bao nhiêu số bé hơn', sinh: (r) => demBeHon(r) },
    { ten: 'liền trước, liền sau', sinh: (r, j) => cau2Sinh(r, 2 + 4 * j) },
  ],
  // Câu 3
  [
    { ten: 'phép tính có kết quả bằng', sinh: (r, j) => cau3Sinh(r, 2 + 4 * j) },
    { ten: 'các số lớn hơn, bé hơn', sinh: (r, j) => cau3Sinh(r, 3 + 4 * j) },
    { ten: 'phép tính đúng', sinh: (r, j) => cau3Sinh(r, 0 + 4 * j) },
    { ten: 'kết quả lớn hơn', sinh: (r, j) => cau3Sinh(r, 1 + 4 * j) },
    { ten: 'kết quả bé hơn', sinh: (r) => kqBeHon(r) },
    { ten: 'kết quả lớn nhất', sinh: (r) => kqLonNhat(r) },
  ],
  // Câu 4
  [
    { ten: 'đồ vật có dạng khối', sinh: (r) => doVatDang(r, 0) },
    { ten: 'đếm hình', sinh: (r, j) => cau4Sinh(r, 2 + 4 * j) },
    { ten: 'nhận biết hình phẳng', sinh: (r, j) => cau4Sinh(r, 0 + 4 * j) },
    { ten: 'đồ vật có dạng hình', sinh: (r) => doVatDang(r, 1) },
    { ten: 'đếm khối', sinh: (r, j) => cau4Sinh(r, 3 + 4 * j) },
    { ten: 'hình bên có', sinh: (r) => hinhBenCo(r) },
    { ten: 'nhận biết khối', sinh: (r, j) => cau4Sinh(r, 1 + 4 * j) },
    { ten: 'nối đồ vật với khối', sinh: (r) => noiDoVatKhoi(r) },
  ],
  // Câu 5
  [
    { ten: 'số điền ô trống', sinh: (r, j) => cau5Sinh(r, 0 + 12 * j) },
    { ten: 'ô trống trong phép so sánh', sinh: (r, j) => cau5Sinh(r, 3 + 12 * j) },
    { ten: 'số điền ô trống', sinh: (r, j) => cau5Sinh(r, 4 + 12 * j) },
    { ten: 'số cần điền vào dấu ?', sinh: (r) => chuoiHoi(r) },
    { ten: 'số điền ô trống', sinh: (r, j) => cau5Sinh(r, 2 + 12 * j) },
  ],
  // Câu 6
  [
    { ten: 'dấu thích hợp', sinh: (r, j) => cau6Sinh(r, 2 * j) },
    { ten: 'dấu cộng trừ trong phép tính', sinh: (r, j) => dauTinh(r, j) },
    { ten: 'dấu thích hợp', sinh: (r, j) => cau6Sinh(r, 2 * j + 1) },
  ],
  // Câu 7
  [
    { ten: 'bài toán thêm', sinh: (r, j) => cau7Sinh(r, 1 + 2 * j) },
    { ten: 'bài toán hai bước', sinh: (r, j) => cau7HaiBuoc(r, 2 * j) },
    { ten: 'bài toán bớt', sinh: (r, j) => cau7Sinh(r, 2 * j) },
    { ten: 'bài toán hai bước', sinh: (r, j) => cau7HaiBuoc(r, 2 * j + 1) },
    { ten: 'số ở giữa', sinh: (r) => aoVua(r) },
  ],
  // Câu 8
  [
    { ten: 'tranh chọn phép tính', sinh: (r, j) => cau8Sinh(r, 0 + 4 * j) },
    { ten: 'đếm hình tam giác', sinh: (r, j) => cau8Sinh(r, 1 + 4 * j) },
    { ten: 'đĩa bánh ở giữa', sinh: (r) => diaBanh(r) },
    { ten: 'hình còn thiếu', sinh: dayHinh },
    { ten: 'thứ tự', sinh: (r, j) => cau8Sinh(r, 2 + 4 * j) },
    { ten: 'mảnh ghép', sinh: (r) => manhGhep(r) },
    { ten: 'đếm hình ghép', sinh: hinhGhepThem },
    { ten: 'nhảy lá sen', sinh: (r) => nhayLa(r) },
    { ten: 'đi mấy bước chân', sinh: (r, j) => duongDi(r, j) },
    { ten: 'vị trí', sinh: (r, j) => cau8Sinh(r, 3 + 4 * j) },
  ],
  // Bài 1
  [
    { ten: 'tính', sinh: (r) => bai1(r, 1) },
    { ten: 'nối phép tính cùng kết quả', sinh: (r) => bai1(r, 2) },
    { ten: 'tính', sinh: (r) => bai1(r, 1) },
    { ten: 'điền dấu', sinh: (r, j) => bai4Sinh(r, 1 + 4 * j) },
  ],
  // Bài 2
  [
    { ten: 'chuỗi số', sinh: (r, j) => bai2Sinh(r, 1 + 4 * j) },
    { ten: 'nối số vào ô trống', sinh: (r) => noiOTrong(r) },
    { ten: 'tách – gộp', sinh: (r, j) => bai2Sinh(r, 2 + 4 * j) },
    { ten: 'nối phép tính với kết quả', sinh: (r, j) => bai2Sinh(r, 0 + 4 * j) },
    { ten: 'dãy số', sinh: (r, j) => bai2Sinh(r, 3 + 4 * j) },
    { ten: 'dãy số đếm thêm 2', sinh: (r) => dayBuoc2(r) },
  ],
  // Bài 3
  [{ ten: 'sắp xếp các số', sinh: (r, j) => bai3(r, j) }],
  // Bài 4
  [
    { ten: 'đúng sai', sinh: (r, j) => bai4Sinh(r, 0 + 4 * j) },
    { ten: 'số điền ô trống', sinh: (r, j) => bai4Sinh(r, 3 + 4 * j) },
    { ten: 'dấu cộng trừ', sinh: (r, j) => bai4Sinh(r, 2 + 4 * j) },
    { ten: 'chuỗi số', sinh: (r, j) => bai2Sinh(r, 1 + 4 * j) },
  ],
  // Bài 5
  [
    { ten: 'xem tranh viết phép tính', sinh: (r, j) => bai5Canh(r, 3 * j) },
    { ten: 'tranh ba nhóm', sinh: (r, j) => bai5BaSo(r, j) },
    { ten: 'xem tranh viết phép tính', sinh: (r, j) => bai5Canh(r, 3 * j + 1) },
    { ten: 'xem tranh viết phép tính', sinh: (r) => bai5(r) },
    { ten: 'xem tranh viết phép tính', sinh: (r, j) => bai5Canh(r, 3 * j + 2) },
  ],
  // Bài 6
  [
    { ten: 'hai phép cộng, hai phép trừ theo tranh', sinh: (r) => haiGio(r) },
    { ten: 'tìm một số', sinh: (r, j) => bai6Sinh(r, 0 + 11 * j) },
    { ten: 'hình thay số', sinh: (r) => hinhThaySo(r) },
    { ten: 'đếm khối', sinh: (r, j) => bai6Sinh(r, 9 + 11 * j) },
    { ten: 'viết phép tính từ thẻ số', sinh: (r) => theSo(r) },
    { ten: 'xếp hàng', sinh: (r, j) => bai6Sinh(r, 2 + 11 * j) },
    { ten: 'cân thăng bằng', sinh: (r) => canThangBang(r) },
    { ten: 'tháp số', sinh: (r, j) => bai6Sinh(r, 8 + 11 * j) },
    { ten: 'chữ thập', sinh: (r) => chuThap(r) },
    { ten: 'viết phép tính từ các số', sinh: (r, j) => bai6Sinh(r, 10 + 11 * j) },
    { ten: 'thêm – bớt liên tiếp', sinh: (r, j) => bai6Sinh(r, 3 + 11 * j) },
    { ten: 'đếm hình tam giác', sinh: (r, j) => bai6Sinh(r, 6 + 11 * j) },
    { ten: 'tìm số đã cho đi', sinh: (r, j) => bai6Sinh(r, 5 + 11 * j) },
    { ten: 'đếm số chân con vật', sinh: (r, j) => bai6Sinh(r, 1 + 11 * j) },
    { ten: 'các phép cộng có cùng kết quả', sinh: (r, j) => bai6Sinh(r, 7 + 11 * j) },
  ],
];
/** Khoá chống trùng: tiêu đề (bỏ số câu) + nội dung khối. */
const khoaDang = (b: RawBai) => `${b.title.replace(/^(Câu|Bài) \d+\. /, '')}|${JSON.stringify(b.blocks)}`;

function deHk1(n: number): RawPhieu {
  const r = hat(n);
  const chon = DANG.map((ds, vt) => {
    const k = (n - 1 + vt) % ds.length;
    return { vt, k, d: ds[k], j: Math.floor((n - 1) / ds.length) };
  });
  const cac = chon.map(({ vt, k, d, j }) => {
    const b = moi(`d${vt}:${k}`, () => d.sinh(r, j), khoaDang);
    // Đánh lại số: Câu 1…8, Bài 1…6 theo vị trí
    return { ...b, title: m(b.title.replace(/^(Câu|Bài) \d+/, vt < 8 ? `Câu ${vt + 1}` : `Bài ${vt - 7}`)) };
  });
  const ten = [...new Set(chon.filter(({ vt }) => [1, 3, 6, 7, 9, 13].includes(vt)).map(({ d }) => d.ten))];
  return {
    slug: `toan-hoc-ki-1-de-${n}`,
    title: `Kiểm tra cuối học kì 1 – Toán lớp 1 – Đề ${n}`,
    description: `Đề cuối kì 1 (35 phút, 10 điểm): trắc nghiệm 8 câu, tự luận 6 bài — ${ten.join(', ')}, xem tranh viết phép tính. Có đáp án và lời giải.`,
    mon: 'toan',
    kieu: 'giua-ki',
    head: ['ĐỀ KIỂM TRA CUỐI HỌC KÌ I – MÔN TOÁN LỚP 1', `ĐỀ SỐ ${n} – Thời gian làm bài: 35 phút`, ''],
    phan: { 0: 'PHẦN I. TRẮC NGHIỆM (4 điểm) – Khoanh vào chữ đặt trước câu trả lời đúng.', 8: 'PHẦN II. TỰ LUẬN (6 điểm)' },
    thoiGian: 35,
    bai: cac,
  };
}

export const SO_DE_HK1 = 30;
export const DE_TOAN_HK1: RawPhieu[] = Array.from({ length: SO_DE_HK1 }, (_, i) => deHk1(i + 1));
