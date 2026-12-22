// Toán lớp 1 — 30 đề Kiểm tra cuối học kì 1, tự soạn theo sách Toán 1 tập 1 — Kết nối tri thức với cuộc sống:
//   Chủ đề 1 Các số từ 0 đến 10 (nhiều hơn – ít hơn – bằng nhau, so sánh số, mấy và mấy)
//   Chủ đề 2 Làm quen với một số hình phẳng (hình vuông, tròn, tam giác, chữ nhật)
//   Chủ đề 3 Phép cộng, phép trừ trong phạm vi 10
//   Chủ đề 4 Làm quen với một số hình khối (khối lập phương, khối hộp chữ nhật; vị trí, định hướng trong không gian)
//
// Khung đề (từ 22/12/2026, theo kiểu đề cuối kì I hay gặp ở tiểu học), làm bài 35 phút:
//   PHẦN I. TRẮC NGHIỆM (3 điểm) — 6 câu × 0,5 điểm, khoanh chữ A, B, C, D:
//     Câu 1 đếm / số trong dãy (đếm thêm 1, đếm thêm 2) · Câu 2 phép tính có kết quả bằng … ·
//     Câu 3 mấy và mấy · cách viết đúng (so sánh) · Câu 4 hình phẳng, hình khối, đếm hình (kể cả hình ghép), vị trí ·
//     Câu 5 kết quả phép tính · Câu 6 liền trước, liền sau, lớn nhất, bé nhất
//   PHẦN II. TỰ LUẬN (7 điểm):
//     Bài 1 Tính (2 đ) · Bài 2 Điền dấu >, <, = (1,5 đ) · Bài 3 Số? (1,5 đ) ·
//     Bài 4 Viết phép tính thích hợp với tình huống (1 đ) · Bài 5 Vận dụng, có ô li trình bày (1 đ)
// Mỗi câu / bài có lời giải ngắn (`giai`), chỉ hiện ở bản đáp án; bài vận dụng có phần phân tích.
// Đề thứ n lấy dạng theo n nên 30 đề phủ đủ các dạng. Số liệu sinh theo hạt giống riêng từng đề — cố định,
// tải lại không đổi. Đáp án ô trống do giai.ts tự tính. Hình minh hoạ: ảnh con vật sẵn có / hình vẽ SVG, không emoji.

import { calc, cmp, kq, o } from './giai';
import type { RawBai, RawBlock, RawPhieu } from './kieu';
import { int, khacNhau, mcSo, pick, rngOf, tron, type R } from './de-toan-them';
import { hinhBlock, khac, m, phep2, phep3, thu } from './de-toan';

const hat = (n: number) => rngOf(n * 104729 + 9001);
const CHU = 'abcdef';
const cau = (so: number, ten: string, blocks: RawBlock[], giai: string): RawBai => ({ title: `Câu ${so}. ${ten}`, diem: 0.5, blocks, giai: m(giai) });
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

/** Câu 1 — đếm con vật trong tranh · số còn thiếu trong dãy đếm thêm / bớt 1 hoặc 2. */
function cau1(r: R, n: number): RawBai {
  return moi('c1', () => cau1Sinh(r, n));
}
function cau1Sinh(r: R, n: number): RawBai {
  if (n % 2) {
    const v = pick(r, CON_VAT);
    const a = int(r, 4, 9);
    return cau(1, `Hình bên có bao nhiêu ${v.loai}?`, [
      { t: 'row', widths: ['1fr', '1fr'], cols: [[{ t: 'mc', ...mcSo(r, a, Math.max(1, a - 3), Math.min(10, a + 3)) }], [{ t: 'nhom', nhom: [{ icon: v.img, n: a }] }]] },
    ], `Đếm lần lượt từng ${v.loai}: có ${a} ${v.loai}.`);
  }
  // Đề chia hết cho 4: dãy đếm thêm (bớt) 2 — 0, 2, 4…; 1, 3, 5…; còn lại đếm thêm (bớt) 1
  const buoc = n % 4 === 0 ? 2 : 1;
  const tang = r() < 0.65;
  const dau0 = buoc === 2 ? (tang ? int(r, 0, 2) : int(r, 8, 10)) : tang ? int(r, 0, 6) : int(r, 4, 10);
  const day = [0, 1, 2, 3, 4].map((i) => dau0 + (tang ? i : -i) * buoc);
  const an = int(r, 1, 3);
  return cau(1, `Số thích hợp điền vào ô trống: ${day.map((x, i) => (i === an ? '☐' : x)).join(', ')}`, [{ t: 'mc', ...mcSo(r, day[an], Math.max(0, day[an] - 3), Math.min(10, day[an] + 3)) }],
    `Dãy số ${tang ? 'đếm thêm' : 'đếm bớt'} ${buoc} (hai số liền nhau hơn kém nhau ${buoc}): số ở ô trống là ${day[an]}.`);
}

/** Câu 2 — phép tính có kết quả bằng v. */
function cau2(r: R): RawBai {
  return moi('c2', () => cau2Sinh(r));
}
function cau2Sinh(r: R): RawBai {
  const v = int(r, 3, 10);
  const dung = raKhac0(r, v);
  // Phương án sai cũng không có số 0 để số 0 không thành dấu hiệu loại trừ
  const sai = khac(3, () => thu(() => {
    const e = phep2(r);
    if (kq(e) === v || e === dung || coSo0(e)) throw new Error('trùng');
    return e;
  }));
  const opts = tron(r, [dung, ...sai]).map(m);
  return cau(2, `Phép tính có kết quả bằng ${v} là:`, [{ t: 'mc', opts, ans: m(dung), cols: 4 }], `${bang(dung)}.`);
}

/** Câu 3 — mấy và mấy (tách số, đề lẻ) · cách viết đúng khi so sánh hai số (đề chẵn). */
function cau3(r: R, n: number): RawBai {
  return moi('c3', () => cau3Sinh(r, n));
}
function cau3Sinh(r: R, n: number): RawBai {
  const t = int(r, 4, 10);
  const a = int(r, 1, t - 1);
  if (n % 2) return cau(3, `${t} gồm ${a} và mấy?`, [{ t: 'mc', ...mcSo(r, t - a) }], `${t} = ${a} + ${t - a}, vậy ${t} gồm ${a} và ${t - a}.`);
  return cachVietDung(r);
}
/** Cách viết đúng: bốn cách so sánh cùng một cặp số, đúng một cách đúng. */
function cachVietDung(r: R): RawBai {
  const [be, lon] = khacNhau(r, 2, 0, 10).sort((x, y) => x - y);
  // Cách đúng viết "bé < lớn" hoặc "lớn > bé"; ba cách sai đảo dấu, đổi chỗ hoặc dùng dấu =
  const [dung, ...sai] = r() < 0.5 ? [`${be} < ${lon}`, `${be} > ${lon}`, `${be} = ${lon}`, `${lon} < ${be}`] : [`${lon} > ${be}`, `${lon} < ${be}`, `${lon} = ${be}`, `${be} > ${lon}`];
  return cau(3, 'Cách viết đúng là:', [{ t: 'mc', opts: tron(r, [dung, ...sai]), ans: dung, cols: 4 }], `${be} bé hơn ${lon} (${lon} lớn hơn ${be}), nên viết đúng là ${dung}.`);
}

/** Câu 4 — hình phẳng / hình khối có nhãn A–D · đếm hình rời · đếm hình ghép · vị trí. */
const TEN = { tron: 'hình tròn', vuong: 'hình vuông', tamgiac: 'hình tam giác', chunhat: 'hình chữ nhật', lapphuong: 'khối lập phương', hop: 'khối hộp chữ nhật' } as const;
function cau4(r: R, n: number): RawBai {
  // Hình ghép: khoá theo cả hình vẽ (cùng dạng hình nhưng vẽ khác nhau)
  return moi('c4', () => cau4Sinh(r, n), (b) => `${khoaMacDinh(b)}|${JSON.stringify(b.blocks)}`);
}
const hoaDau = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
function cau4Sinh(r: R, n: number): RawBai {
  const nhanMc = (kinds: (keyof typeof TEN)[], hoi: keyof typeof TEN, chu: string): RawBai => {
    const i = kinds.indexOf(hoi);
    return cau(4, `Trong các hình bên, ${TEN[hoi]} là hình được đánh dấu bằng chữ:`, [
      { t: 'row', widths: ['1fr', '1fr'], cols: [[{ t: 'mc', opts: ['A', 'B', 'C', 'D'], ans: i }], [{ t: 'hinh', items: kinds.map((k) => ({ kind: k, n: 1 })), nhan: true, w: 230 }]] },
    ], `Hình ${'ABCD'[i]} là ${TEN[hoi]}${chu}.`);
  };
  switch (n % 5) {
    case 0: {
      const kinds = tron(r, ['tron', 'vuong', 'tamgiac', 'chunhat'] as const);
      return nhanMc([...kinds], pick(r, kinds), '');
    }
    case 1: {
      const kinds = tron(r, ['lapphuong', 'hop', 'vuong', 'chunhat'] as const);
      const hoi = pick(r, ['lapphuong', 'hop'] as const);
      return nhanMc([...kinds], hoi, hoi === 'lapphuong' ? ' (các mặt đều là hình vuông)' : ' (giống hộp sữa, viên gạch)');
    }
    case 2: {
      const dem = { tron: int(r, 1, 4), vuong: int(r, 1, 4), tamgiac: int(r, 2, 6), chunhat: int(r, 1, 3) };
      const kind = pick(r, ['tron', 'vuong', 'tamgiac', 'chunhat'] as const);
      return cau(4, `Hình bên có bao nhiêu ${TEN[kind]}?`, [
        { t: 'row', widths: ['2fr', '3fr'], cols: [[{ t: 'mc', ...mcSo(r, dem[kind], 1, 8) }], [hinhBlock(r, [{ kind: 'tron', n: dem.tron }, { kind: 'vuong', n: dem.vuong }, { kind: 'tamgiac', n: dem.tamgiac }, { kind: 'chunhat', n: dem.chunhat }], 220)]] },
      ], `Đếm lần lượt các ${TEN[kind]}: có ${dem[kind]} ${TEN[kind]}.`);
    }
    case 3: {
      // Đếm hình ghép: hình nhỏ rồi đến hình ghép
      const h = [() => tamGiacChia(r, 1), () => luoiVuong(r), () => tamGiacChia(r, 2), () => chuNhatMai(r), () => tamGiacChia(r, 1), () => tamGiacChia(r, 2)][Math.floor(n / 5) % 6]();
      return cau(4, `Hình bên có bao nhiêu ${h.ten}?`, [
        { t: 'row', widths: ['3fr', '2fr'], cols: [[{ t: 'mc', ...mcSo(r, h.dem, 1, 8) }], [{ t: 'svg', svg: h.svg, w: 190 }]] },
      ], h.giai);
    }
    default: {
      const hang = tron(r, CON_VAT).slice(0, 5);
      const k = int(r, 1, 3);
      if (Math.floor(n / 5) % 2) {
        const nhieu = hang.filter((_, i) => i !== k).slice(0, 3);
        return cau(4, `Con vật ở giữa ${hang[k - 1].ten} và ${hang[k + 1].ten} là:`, [
          hangConVat(hang),
          { t: 'mc', opts: tron(r, [hang[k], ...nhieu]).map((x) => x.ten), ans: hang[k].ten, cols: 4 },
        ], `${hoaDau(hang[k].ten)} đứng giữa ${hang[k - 1].ten} và ${hang[k + 1].ten}.`);
      }
      const phai = r() < 0.5;
      const dung = hang[phai ? k + 1 : k - 1];
      const nhieu = hang.filter((x) => x !== dung).slice(0, 3);
      return cau(4, `Con vật ở ngay bên ${phai ? 'phải' : 'trái'} ${hang[k].ten} là:`, [
        hangConVat(hang),
        { t: 'mc', opts: tron(r, [dung, ...nhieu]).map((x) => x.ten), ans: dung.ten, cols: 4 },
      ], `Nhìn từ ${hang[k].ten} sang bên ${phai ? 'phải' : 'trái'}, con vật đứng ngay cạnh là ${dung.ten}.`);
    }
  }
}

/** Câu 5 — kết quả phép tính hai số (5 đề có phép ba số, như bài thêm – bớt liên tiếp). */
function cau5(r: R, n: number): RawBai {
  return moi('c5', () => cau5Sinh(r, n));
}
function cau5Sinh(r: R, n: number): RawBai {
  const e = n % 6 === 5 ? phep3Hk1(r) : phep2(r, n % 2 ? 'cong' : 'tru');
  return cau(5, `Kết quả của phép tính ${m(e)} là:`, [{ t: 'mc', ...mcSo(r, kq(e), Math.max(0, kq(e) - 3), Math.min(10, kq(e) + 3)) }], `${bang(e)}.`);
}

/** Câu 6 — số liền sau / liền trước / lớn nhất / bé nhất. */
function cau6(r: R, n: number): RawBai {
  return moi('c6', () => cau6Sinh(r, n));
}
function cau6Sinh(r: R, n: number): RawBai {
  switch (n % 4) {
    case 0: {
      const x = int(r, 0, 9);
      return cau(6, `Số liền sau của số ${x} là:`, [{ t: 'mc', ...mcSo(r, x + 1, Math.max(0, x - 2), Math.min(10, x + 3)) }], `Đếm tiếp sau ${x} là ${x + 1}.`);
    }
    case 1: {
      const x = int(r, 1, 10);
      return cau(6, `Số liền trước của số ${x} là:`, [{ t: 'mc', ...mcSo(r, x - 1, Math.max(0, x - 3), Math.min(10, x + 2)) }], `Số đứng ngay trước ${x} khi đếm là ${x - 1}.`);
    }
    default: {
      const lon = n % 4 === 2;
      const nums = khacNhau(r, 4, 0, 10);
      const ans = lon ? Math.max(...nums) : Math.min(...nums);
      return cau(6, `Trong các số ${nums.join(', ')}, số ${lon ? 'lớn' : 'bé'} nhất là:`, [{ t: 'mc', opts: nums.map(String), ans: String(ans) }],
        `So sánh các số: ${[...nums].sort((a, b) => a - b).join(' < ')}. Số ${lon ? 'lớn' : 'bé'} nhất là ${ans}.`);
    }
  }
}

/* ─────────── PHẦN II. TỰ LUẬN ─────────── */

/** a) … f) đặt trước mỗi ô. */
const danhChu = (items: string[]) => items.map((s, i) => `${CHU[i]}) ${s}`);

/** Bài 1 — Tính: a, c, e phép cộng; b, d, f phép trừ (hai số, trong phạm vi 10). */
function bai1(r: R): RawBai {
  const xs = khac(6, (i) => phep2(r, i % 2 ? 'tru' : 'cong'));
  return bai(1, 2, 'Tính:', [{ t: 'lines', cols: 3, items: danhChu(xs.map((e) => calc(`${e} = ?`))) }]);
}

/** Bài 2 — Điền dấu >, <, =: hai cặp số, hai cặp phép tính – số. */
function bai2(r: R): RawBai {
  // Tối đa một ô "=" trong cả bài, còn lại là > hoặc <
  const { so, bt } = thu(() => {
    const so = khac(2, () => {
      const a = int(r, 0, 10);
      return `${a} ? ${r() < 0.2 ? a : int(r, 0, 10)}`;
    });
    const bt = khac(2, () => {
      const e = phep2(r);
      return `${e} ? ${Math.max(0, Math.min(10, kq(e) + pick(r, [-1, 0, 1, 1, -1])))}`;
    });
    if (bt[0].split(' ? ')[0] === bt[1].split(' ? ')[0]) throw new Error('trùng phép tính');
    const dau = [...so, ...bt].map((s) => {
      const [l, p] = s.split(' ? ');
      return kq(l) === Number(p) ? '=' : kq(l) < Number(p) ? '<' : '>';
    });
    // Có cả > và <, không quá một ô =
    if (dau.filter((d) => d === '=').length > 1 || !dau.includes('<') || !dau.includes('>')) throw new Error('dấu lệch');
    return { so, bt };
  });
  const giai = bt.map((s, i) => {
    const [l, p] = s.split(' ? ');
    const v = kq(l);
    const d = v === Number(p) ? '=' : v < Number(p) ? '<' : '>';
    return `${CHU[i + 2]}) ${l} = ${v} nên điền dấu ${d}`;
  });
  return bai(2, 1.5, 'Điền dấu >, <, = thích hợp vào chỗ chấm:', [{ t: 'lines', cols: 4, items: danhChu([...so, ...bt].map((s) => cmp(s, false))) }], `${giai.join('; ')}.`);
}

/** Bài 3 — Số?: ô vuông ở số hạng đầu, số trừ, số hạng sau. */
function bai3(r: R): RawBai {
  const mau = [
    () => { const a = int(r, 1, 8); const t = int(r, a + 1, 10); return `? + ${a} = ${t}`; },
    () => { const a = int(r, 3, 10); return `${a} - ? = ${int(r, 0, a - 1)}`; },
    () => { const a = int(r, 1, 8); return `${a} + ? = ${int(r, a + 1, 10)}`; },
  ];
  const xs = khac(3, (i) => mau[i]());
  return bai(3, 1.5, 'Số?', [{ t: 'lines', cols: 3, items: danhChu(xs.map((s) => calc(s, true))) }]);
}

/** Bài 4 — Viết phép tính thích hợp với tình huống (5 ô: số, dấu, số, =, kết quả). */
const CHUYEN = [
  { cho: 'Trên cành', vat: 'con chim', them: 'bay đến', bot: 'bay đi' },
  { cho: 'Trong bể', vat: 'con cá', them: 'được thả vào', bot: 'được vớt ra' },
  { cho: 'Trong chuồng', vat: 'con gà', them: 'chạy vào', bot: 'chạy ra vườn' },
  { cho: 'Trên bàn', vat: 'quả cam', them: 'mẹ để thêm', bot: 'bé đã ăn' },
  { cho: 'Dưới ao', vat: 'con vịt', them: 'bơi đến', bot: 'lên bờ' },
  { cho: 'Trong hộp', vat: 'cái bút chì', them: 'bố mua thêm', bot: 'Lan cho bạn' },
  { cho: 'Trên sân', vat: 'bạn', them: 'chạy đến chơi', bot: 'về lớp' },
];
const DO_GOP = ['bông hoa', 'quyển truyện', 'quả bóng bay', 'cái nhãn vở', 'viên bi'];
function bai4(r: R, n: number): RawBai {
  // Khoá bỏ tên bạn: "Khoa có 5 viên bi, Nam có 3 viên bi" và "Na có 5 viên bi, Tú có 3 viên bi" coi là trùng
  return moi('b4', () => bai4Sinh(r, n), (b) => TEN_BAN.reduce((k, t) => k.split(t).join('_'), JSON.stringify(b.blocks)));
}
function bai4Sinh(r: R, n: number): RawBai {
  const c = pick(r, CHUYEN);
  const tieuDe = 'Viết phép tính thích hợp vào ô trống:';
  if (n % 4 === 3) {
    // Gộp số đồ vật của hai bạn
    const { x, y, vat, a, b } = thu(() => {
      const [x, y] = tron(r, TEN_BAN).slice(0, 2);
      const vat = pick(r, DO_GOP);
      const a = int(r, 2, 7);
      const b = int(r, 1, 10 - a);
      // Không trùng nguyên câu đề mẫu "Lan có … bông hoa, Mai có … bông hoa"
      if (vat === 'bông hoa' && x === 'Lan' && y === 'Mai') throw new Error('trùng đề mẫu');
      return { x, y, vat, a, b };
    });
    return bai(4, 1, tieuDe, [
      { t: 'text', text: `${x} có ${a} ${vat}, ${y} có ${b} ${vat}. Hỏi cả hai bạn có bao nhiêu ${vat}?` },
      { t: 'eq', items: [{ ans: a === b ? [`${a}+${b}=${a + b}`] : [`${a}+${b}=${a + b}`, `${b}+${a}=${a + b}`] }] },
    ], `${a} + ${b} = ${a + b}.`);
  }
  if (n % 2) {
    const { a, b } = thu(() => {
      const a = int(r, 2, 7);
      const b = int(r, 1, 10 - a);
      // Không trùng nguyên câu đề mẫu "Trên cành có 3 (7, 2) con chim, có thêm 3 (3, 5) con chim bay đến"
      if (c.vat === 'con chim' && ['3,3', '7,3', '2,5'].includes(`${a},${b}`)) throw new Error('trùng đề mẫu');
      return { a, b };
    });
    const motSo = c.them.startsWith('mẹ') || c.them.startsWith('bố');
    const cau1 = motSo ? `${c.cho} có ${a} ${c.vat}, ${c.them} ${b} ${c.vat}.` : `${c.cho} có ${a} ${c.vat}, có thêm ${b} ${c.vat} ${c.them}.`;
    return bai(4, 1, tieuDe, [
      { t: 'text', text: `${cau1} Hỏi ${c.cho.toLowerCase()} có tất cả bao nhiêu ${c.vat}?` },
      { t: 'eq', items: [{ ans: a === b ? [`${a}+${b}=${a + b}`] : [`${a}+${b}=${a + b}`, `${b}+${a}=${a + b}`] }] },
    ], `${a} + ${b} = ${a + b}.`);
  }
  const a = int(r, 5, 10);
  const b = int(r, 1, a - 1);
  const motSo = c.bot.startsWith('bé') || c.bot.startsWith('Lan');
  const cau1 = motSo ? `${c.cho} có ${a} ${c.vat}, ${c.bot} ${b} ${c.vat}.` : `${c.cho} có ${a} ${c.vat}, có ${b} ${c.vat} ${c.bot}.`;
  return bai(4, 1, tieuDe, [
    { t: 'text', text: `${cau1} Hỏi ${c.cho.toLowerCase()} còn lại bao nhiêu ${c.vat}?` },
    { t: 'eq', items: [{ ans: [`${a}-${b}=${a - b}`] }] },
  ], `${a} − ${b} = ${a - b}.`);
}

/** Bài 5 — vận dụng: đề bài, 2 dòng ô li để trình bày, ô đáp số; lời giải có phân tích. */
const oLi: RawBlock = { t: 'viet', dong: 2 };
function bai5(r: R, n: number): RawBai {
  // "Viết tiếp … có kết quả bằng S" chỉ 3 đề dùng: khoá theo S để mỗi đề một tổng khác
  return moi('b5', () => bai5Sinh(r, n), (b) => (n % 8 === 7 ? b.title : `${b.title}|${JSON.stringify(b.blocks)}`));
}
function bai5Sinh(r: R, n: number): RawBai {
  const vd = (de: string, dapSo: number, donVi: string, giai: string) =>
    bai(5, 1, de, [oLi, { t: 'text', text: `Đáp số: ${o(dapSo)}${donVi ? ` ${donVi}` : ''}` }], giai);
  switch (n % 8) {
    case 0: {
      // Tìm một số: cộng với a rồi trừ đi b thì được c — mọi bước trong phạm vi 10; giải bằng cách đi ngược
      const { x, a, b } = thu(() => {
        const x = int(r, 1, 7);
        const a = int(r, 1, 4);
        const b = int(r, 1, 4);
        if (a === b || x + a > 10 || x + a - b < 1) throw new Error('ngoài phạm vi');
        // Tránh trùng nguyên số liệu đề mẫu thường gặp (cộng 3 trừ 2 được 5, cộng 4 trừ 3 được 7)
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
      return bai(5, 1, `Điền cùng một số vào cả hai ô trống: ☐ + ☐ = ${2 * k}`, [{ t: 'text', text: `${o(k)} + ${o(k)} = ${2 * k}` }],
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
      const k = Math.floor(n / 8) % 4;
      const h = k % 2 ? tamGiacChia(r, 2) : chuNhatHaiVuong(r, k === 0);
      return bai(5, 1, `Hình dưới đây có bao nhiêu ${h.ten}?`, [{ t: 'svg', svg: h.svg, w: 240 }, { t: 'text', text: `Có ${o(h.dem)} ${h.ten}.` }], h.giai);
    }
    default: {
      // Viết các phép cộng hai số có kết quả bằng S: cho sẵn số đầu, bé điền số còn lại
      const S = int(r, 5, 8);
      const dau0 = khacNhau(r, 4, 0, S).sort((x, y) => x - y);
      return bai(5, 1, `Viết tiếp để được các phép cộng có kết quả bằng ${S}:`, [{ t: 'lines', cols: 4, items: dau0.map((a) => `${a} + ${o(S - a)} = ${S}`) }],
        `Lấy ${S} trừ đi số đã cho: ${dau0.map((a) => `${S} − ${a} = ${S - a}`).join('; ')}.`);
    }
  }
}

/* ─────────── 30 đề ─────────── */

const TEN_C4 = ['nhận biết hình phẳng', 'khối lập phương, khối hộp chữ nhật', 'đếm hình', 'đếm hình ghép', 'vị trí ở giữa, bên trái, bên phải'];
const TEN_B5 = ['tìm một số', 'đếm số chân con vật', 'xếp hàng', 'thêm – bớt liên tiếp', 'hai số giống nhau', 'tìm số đã cho đi', 'đếm hình tam giác', 'các phép cộng có cùng kết quả'];

function deHk1(n: number): RawPhieu {
  const r = hat(n);
  const ds = [cau1(r, n), cau2(r), cau3(r, n), cau4(r, n), cau5(r, n), cau6(r, n), bai1(r), bai2(r), bai3(r), bai4(r, n), bai5(r, n)];
  return {
    slug: `toan-hoc-ki-1-de-${n}`,
    title: `Kiểm tra cuối học kì 1 – Toán lớp 1 – Đề ${n}`,
    description: `Đề cuối kì 1 (35 phút, 10 điểm): trắc nghiệm 6 câu, tự luận 5 bài — đếm, ${n % 2 ? 'mấy và mấy' : 'so sánh số'}, cộng trừ trong phạm vi 10, ${TEN_C4[n % 5]}, viết phép tính theo tình huống, ${TEN_B5[n % 8]}. Có đáp án và lời giải.`,
    mon: 'toan',
    kieu: 'giua-ki',
    head: ['ĐỀ KIỂM TRA CUỐI HỌC KÌ I – MÔN TOÁN LỚP 1', `ĐỀ SỐ ${n} – Thời gian làm bài: 35 phút`, ''],
    phan: { 0: 'PHẦN I. TRẮC NGHIỆM (3 điểm) – Khoanh vào chữ đặt trước câu trả lời đúng.', 6: 'PHẦN II. TỰ LUẬN (7 điểm)' },
    thoiGian: 35,
    bai: ds.map((b) => ({ ...b, title: m(b.title) })),
  };
}

export const SO_DE_HK1 = 30;
export const DE_TOAN_HK1: RawPhieu[] = Array.from({ length: SO_DE_HK1 }, (_, i) => deHk1(i + 1));
