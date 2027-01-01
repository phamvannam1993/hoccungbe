// Chủ đề 6 – Độ dài và đo độ dài (Toán 1 Kết nối tri thức, Bài 25–28).
// Mỗi màn 5 câu, sinh ngẫu nhiên lúc bé bấm vào màn (chỉ chạy ở trình duyệt), theo 3 bậc:
//   1 Dễ  – ít vật, khác nhau rõ, số nhỏ; 2 Vừa – nhiều vật hơn, số lớn hơn;
//   3 Khó – vật gần bằng nhau, đo vật đặt lệch vạch 0, so sánh "dài hơn mấy", phép tính hai chữ số.
// Lời Hổ đọc viết "xăng-ti-mét" (máy đọc không đọc được "cm"); trên hình vẫn ghi "cm" như sách.
// Mỗi câu có `maCau` ghi đủ nội dung (để khung không hỏi lại câu vừa gặp).

import type { Bac, CauChung, ThongTinMan } from '../_khung/KhungTroChoi';

export type MaMan = 'but-chi' | 'kep-giay' | 'thuoc-sau' | 'doan-do' | 'ruy-bang';

export const MAN: ThongTinMan[] = [
  { ma: 'but-chi', ten: 'Bút chì nào dài nhất', bai: 'Bài 25', moTa: 'Dài hơn, ngắn hơn, cao hơn', mau: '#1fb487' },
  { ma: 'kep-giay', ten: 'Đo bằng kẹp giấy', bai: 'Bài 26', moTa: 'Đếm kẹp nối tiếp nhau', mau: '#2f93ea' },
  { ma: 'thuoc-sau', ten: 'Thước đo con sâu', bai: 'Bài 26', moTa: 'Đọc thước, viết số cm', mau: '#ff8a3d' },
  { ma: 'doan-do', ten: 'Đoán rồi đo', bai: 'Bài 27', moTa: 'Ước lượng bằng gang tay', mau: '#9157d6' },
  { ma: 'ruy-bang', ten: 'Nối ruy băng', bai: 'Bài 28', moTa: 'Cộng, trừ với đơn vị cm', mau: '#ff5c92' },
];

export type Mau = 'sun' | 'blue' | 'mint' | 'pink' | 'pur' | 'or';
const MAU: Mau[] = ['sun', 'blue', 'mint', 'pink', 'pur', 'or'];
export const TEN_MAU: Record<Mau, string> = { sun: 'vàng', blue: 'xanh dương', mint: 'xanh lá', pink: 'hồng', pur: 'tím', or: 'cam' };

/** Bút chì / cây / bạn nhỏ: chạm cái dài nhất, ngắn nhất, cao hơn… */
export type CauButChi = CauChung & {
  loai: 'but-chi';
  vat: 'but' | 'cay' | 'ban';
  hoi: 'dai-nhat' | 'ngan-nhat' | 'cao-nhat' | 'thap-nhat' | 'cao-hon' | 'thap-hon';
  /** Chiều dài (bút, px trong khung 360) hoặc chiều cao (cây, bạn). */
  do: number[];
  mau: Mau[];
  dung: number; // chỉ số vật đúng
};

export type KieuSai = 'ho' | 'chong' | 'lech';
export type CauKepGiay = CauChung & {
  loai: 'kep-giay';
  /** dem: đếm kẹp; cach-do: chọn cách đo đúng; so-sanh: hai bút đo bằng kẹp, bút nào dài hơn / dài hơn mấy kẹp. */
  kieu: 'dem' | 'cach-do' | 'so-sanh';
  n: number; // bút (trên) dài mấy kẹp
  mau: Mau;
  chon: number[]; // đáp án số (kieu dem, so-sanh hon-may)
  /** kieu cach-do: các cách đo, một đúng còn lại sai. */
  cach: ('dung' | KieuSai)[];
  /** kieu so-sanh: bút dưới dài n2 kẹp, màu mau2; hỏi gì. */
  n2?: number;
  mau2?: Mau;
  hoi?: 'dai-hon' | 'ngan-hon' | 'hon-may';
};

/** Đo bằng thước: vật đặt từ vạch `tu` (0 ở bậc 1–2), dài n cm. */
export type VatThuoc = 'sau' | 'but' | 'ruy';
export type CauThuoc = CauChung & { loai: 'thuoc-sau'; vat: VatThuoc; tu: number; n: number; mau: 'g' | 'o' | 'p' };

export type DoVat = 'ban' | 'ghe' | 'bang' | 'ke' | 'tham' | 'giuong';
export type CauDoan = CauChung & { loai: 'doan-do'; vat: DoVat; n: number; bac: Bac };

/** noi: nối hai dải (cộng); cat: cắt bớt (trừ); hon: dải này dài hơn dải kia bao nhiêu (trừ). */
export type CauRuyBang = CauChung & { loai: 'ruy-bang'; kieu: 'noi' | 'cat' | 'hon'; a: number; b: number; kq: number };

export type Cau = CauButChi | CauKepGiay | CauThuoc | CauDoan | CauRuyBang;

/* ─────────── tiện ích ─────────── */

const rand = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const motTrong = <T,>(xs: readonly T[]): T => xs[Math.floor(Math.random() * xs.length)];
const tron = <T,>(xs: T[]): T[] => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
/** k số trong [lo, hi], đôi một cách nhau ít nhất `cach` (để mắt nhìn thấy rõ khác nhau). */
function xaNhau(k: number, lo: number, hi: number, cach: number): number[] {
  for (let lan = 0; lan < 400; lan++) {
    const xs = Array.from({ length: k }, () => rand(lo, hi));
    const sx = [...xs].sort((a, b) => a - b);
    if (sx.every((x, i) => i === 0 || x - sx[i - 1] >= cach)) return xs;
  }
  return Array.from({ length: k }, (_, i) => lo + i * cach);
}
const chuc = (n: number) => Math.floor(n / 10);
const dv = (n: number) => n % 10;

/** Gọi `sinh` cho từng phần tử của `cach`, thử lại khi trùng mã câu để 5 câu trong lượt khác nhau. */
function khongTrung<C extends CauChung, T>(cach: T[], sinh: (t: T, i: number) => C): C[] {
  const da = new Set<string>();
  return cach.map((t, i) => {
    let c = sinh(t, i);
    for (let lan = 0; lan < 40 && da.has(c.maCau ?? c.de); lan++) c = sinh(t, i);
    da.add(c.maCau ?? c.de);
    return c;
  });
}

/* ─────────── 1. Bút chì nào dài nhất (Bài 25) ─────────── */

const TEN_VAT = { but: 'bút chì', cay: 'cây', ban: 'bạn' } as const;
type HoiButChi = CauButChi['hoi'];

/** `cach` = độ chênh nhỏ nhất giữa hai vật (bậc cao thì gần bằng nhau hơn). */
function cauSoSanh(vat: CauButChi['vat'], hoi: HoiButChi, k: number, cach: number): CauButChi {
  const doDai = vat === 'but' ? xaNhau(k, 110, 300, cach) : vat === 'cay' ? xaNhau(k, 70, 160, cach) : xaNhau(k, 88, 152, cach);
  const lon = hoi === 'dai-nhat' || hoi === 'cao-nhat' || hoi === 'cao-hon';
  const x = lon ? Math.max(...doDai) : Math.min(...doDai);
  const dung = doDai.indexOf(x);
  const ten = TEN_VAT[vat];
  // Hai vật thì nói "hơn", từ ba vật trở lên mới nói "nhất".
  const muc = k === 2 ? 'hơn' : 'nhất';
  const goc = { 'dai-nhat': 'dài', 'ngan-nhat': 'ngắn', 'cao-nhat': 'cao', 'thap-nhat': 'thấp', 'cao-hon': 'cao', 'thap-hon': 'thấp' }[hoi];
  const chu = `${goc} ${muc}`;
  const soBan = k === 2 ? 'Hai' : k === 3 ? 'Ba' : 'Bốn';
  const de = vat === 'but' ? `Chạm vào bút chì ${chu}.` : vat === 'cay' ? `Chạm vào cây ${chu}.` : `${soBan} bạn đứng cạnh nhau. Chạm vào bạn ${chu}.`;
  const goiY: [string, string] = vat === 'but'
    ? ['Các bút chì đều bắt đầu ở vạch đứt. Con nhìn đầu nhọn của bút.',
      lon ? `Đầu nhọn nào đi xa vạch đứt ${muc} thì bút đó ${chu}.` : `Đầu nhọn nào gần vạch đứt ${muc} thì bút đó ${chu}.`]
    : [`Các ${ten} đều đứng trên cùng một mặt đất. Con nhìn lên đỉnh đầu.`,
      `Đỉnh nào ở ${lon ? 'cao' : 'thấp'} ${muc} thì ${ten} đó ${chu}.`];
  const khen = vat === 'but'
    ? `Đúng rồi! Các bút thẳng đầu ở vạch đứt, con so đầu nhọn nên thấy ngay bút ${chu}.`
    : `Đúng rồi! Cùng đứng trên mặt đất, con so đỉnh đầu nên thấy ${ten} ${chu}.`;
  return {
    loai: 'but-chi', vat, hoi, do: doDai, mau: tron(MAU).slice(0, k), dung, de, goiY, khen,
    maCau: `but-chi:${vat}:${hoi}:${doDai.join(',')}`,
  };
}

function raButChi(bac: Bac): CauButChi[] {
  const dn = (): HoiButChi => motTrong(['dai-nhat', 'ngan-nhat'] as const);
  const cn = (): HoiButChi => motTrong(['cao-nhat', 'thap-nhat'] as const);
  const ch = (): HoiButChi => motTrong(['cao-hon', 'thap-hon'] as const);
  // Dễ: 2–3 vật chênh nhau rõ. Vừa: 3–4 vật. Khó: 4–5 vật gần bằng nhau, ba bạn cao gần như nhau.
  if (bac === 1) {
    return [
      cauSoSanh('but', dn(), 2, 70), cauSoSanh('but', 'dai-nhat', 3, 50), cauSoSanh('cay', cn(), 2, 40),
      cauSoSanh('ban', ch(), 2, 30), cauSoSanh('but', 'ngan-nhat', 3, 50),
    ];
  }
  if (bac === 2) {
    return [
      cauSoSanh('but', 'dai-nhat', 3, 34), cauSoSanh('but', 'ngan-nhat', 4, 34), cauSoSanh('cay', cn(), 3, 24),
      cauSoSanh('ban', ch(), 2, 14), cauSoSanh('but', dn(), 4, 30),
    ];
  }
  return [
    cauSoSanh('but', 'dai-nhat', 5, 20), cauSoSanh('but', 'ngan-nhat', 5, 20), cauSoSanh('cay', cn(), 4, 16),
    cauSoSanh('ban', cn(), 3, 11), cauSoSanh('but', dn(), 4, 14),
  ];
}

/* ─────────── 2. Đo bằng kẹp giấy (Bài 26) ─────────── */

function cauDem(n: number, soChon: number): CauKepGiay {
  const ung = soChon === 3 ? [n - 1, n, n + 1] : tron([[n - 2, n - 1, n, n + 1], [n - 1, n, n + 1, n + 2]])[0];
  const chon = tron([...new Set(ung.filter((x) => x >= 1))]);
  return {
    loai: 'kep-giay', kieu: 'dem', n, mau: tron(MAU)[0], chon, cach: [],
    de: 'Bút chì dài mấy kẹp giấy? Chạm từng kẹp để đếm.',
    goiY: ['Chạm từng kẹp giấy để đếm, từ trái sang phải.', 'Kẹp cuối cùng khớp với đầu nhọn bút chì. Đếm hết các kẹp nhé.'],
    khen: `Đúng rồi! Các kẹp xếp sát nhau, đầu khớp đầu. Bút chì dài ${n} kẹp giấy.`,
    maCau: `kep:dem:${n}`,
  };
}

const LOI_SAI: Record<KieuSai, string> = {
  ho: 'để hở giữa các kẹp nên đếm thiếu',
  chong: 'xếp kẹp chồng lên nhau nên đếm thừa',
  lech: 'để kẹp đầu tiên lệch khỏi đầu bút chì',
};

function cauCachDo(n: number, sai: KieuSai[]): CauKepGiay {
  const loi = sai.map((x) => LOI_SAI[x]).join('; cách khác ');
  return {
    loai: 'kep-giay', kieu: 'cach-do', n, mau: tron(MAU)[0], chon: [], cach: tron(['dung', ...sai] as ('dung' | KieuSai)[]),
    de: sai.length === 1
      ? 'Hai cách đo cùng một bút chì. Cách nào đo đúng? Chạm vào cách đo đúng.'
      : 'Ba cách đo cùng một bút chì. Chỉ một cách đúng. Chạm vào cách đo đúng.',
    goiY: ['Kẹp giấy phải xếp sát nhau: không để hở, không chồng lên nhau.', 'Kẹp đầu tiên phải khớp với đầu bút chì ở vạch đứt.'],
    khen: `Đúng rồi! Cách đo đúng là xếp sát nhau, đầu khớp đầu. Cách kia ${loi}.`,
    maCau: `kep:cach:${n}:${[...sai].sort().join('+')}`,
  };
}

function cauSoSanhKep(n: number, n2: number, hoi: 'dai-hon' | 'ngan-hon' | 'hon-may'): CauKepGiay {
  const [mau, mau2] = tron(MAU.filter((m) => m !== 'sun' && m !== 'mint'));
  const tenTren = `bút ${TEN_MAU[mau]}`;
  const tenDuoi = `bút ${TEN_MAU[mau2]}`;
  const dai = n > n2 ? tenTren : tenDuoi;
  const ngan = n > n2 ? tenDuoi : tenTren;
  const lon = Math.max(n, n2);
  const be = Math.min(n, n2);
  const hieu = lon - be;
  const chon = hoi === 'hon-may' ? tron([...new Set([hieu - 1, hieu, hieu + 1, hieu + 2].filter((x) => x >= 1))].slice(0, 4)) : [];
  const de = hoi === 'dai-hon' ? 'Hai bút chì được đo bằng kẹp giấy. Chạm vào bút chì dài hơn.'
    : hoi === 'ngan-hon' ? 'Hai bút chì được đo bằng kẹp giấy. Chạm vào bút chì ngắn hơn.'
      : `Bút ${TEN_MAU[n > n2 ? mau : mau2]} dài hơn bút ${TEN_MAU[n > n2 ? mau2 : mau]} mấy kẹp giấy?`;
  const goiY: [string, string] = hoi === 'hon-may'
    ? ['Đếm số kẹp dưới mỗi bút chì trước.', `Bút dài ${lon} kẹp, bút ngắn ${be} kẹp. Lấy ${lon} trừ ${be}.`]
    : ['Đếm số kẹp dưới mỗi bút chì.', hoi === 'dai-hon' ? 'Bút nào nhiều kẹp hơn thì dài hơn.' : 'Bút nào ít kẹp hơn thì ngắn hơn.'];
  const khen = hoi === 'hon-may'
    ? `Đúng rồi! ${lon} kẹp trừ ${be} kẹp còn ${hieu} kẹp. ${dai[0].toUpperCase()}${dai.slice(1)} dài hơn ${ngan} ${hieu} kẹp giấy.`
    : `Đúng rồi! ${dai[0].toUpperCase()}${dai.slice(1)} dài ${lon} kẹp, ${ngan} dài ${be} kẹp. ${hoi === 'dai-hon' ? `${dai[0].toUpperCase()}${dai.slice(1)} dài hơn` : `${ngan[0].toUpperCase()}${ngan.slice(1)} ngắn hơn`}.`;
  return {
    loai: 'kep-giay', kieu: 'so-sanh', n, n2, mau, mau2, hoi, chon, cach: [], de, goiY, khen,
    maCau: `kep:ss:${hoi}:${n}-${n2}`,
  };
}

/** Hai số khác nhau trong [lo, hi], cách nhau ít nhất `cach`. */
function haiSo(lo: number, hi: number, cach: number): [number, number] {
  for (;;) {
    const a = rand(lo, hi);
    const b = rand(lo, hi);
    if (Math.abs(a - b) >= cach) return [a, b];
  }
}

function raKepGiay(bac: Bac): CauKepGiay[] {
  // Dễ: đếm 2–5 kẹp (3 thẻ số), cách đo hở/chồng rõ ràng, bút nào dài hơn (chênh nhiều).
  // Vừa: đếm 4–7 kẹp (4 thẻ), ba kiểu sai, so sánh hai bút chênh 1–2 kẹp.
  // Khó: đếm 6–8 kẹp, chọn 1 trong 3 cách đo, "dài hơn mấy kẹp" (phép trừ nhỏ).
  type Loai = 'dem' | 'cach' | 'ss';
  const thuTu: Loai[] = bac === 3 ? ['dem', 'ss', 'cach', 'ss', 'dem'] : ['dem', 'ss', 'cach', 'dem', 'ss'];
  return khongTrung(thuTu, (l, i) => {
    if (bac === 1) {
      if (l === 'dem') return cauDem(rand(2, 5), 3);
      if (l === 'cach') return cauCachDo(rand(3, 6), [motTrong<KieuSai>(['ho', 'chong'])]);
      return cauSoSanhKep(...haiSo(2, 6, 2), motTrong(['dai-hon', 'ngan-hon'] as const));
    }
    if (bac === 2) {
      if (l === 'dem') return cauDem(rand(4, 7), 4);
      if (l === 'cach') return cauCachDo(rand(4, 7), [motTrong<KieuSai>(['ho', 'chong', 'lech'])]);
      return cauSoSanhKep(...haiSo(3, 7, 1), i === 1 ? 'ngan-hon' : 'dai-hon');
    }
    if (l === 'dem') return cauDem(rand(6, 8), 4);
    if (l === 'cach') return cauCachDo(rand(4, 6), tron<KieuSai>(['ho', 'chong', 'lech']).slice(0, 2));
    return cauSoSanhKep(...haiSo(2, 7, 1), 'hon-may');
  });
}

/* ─────────── 3. Thước đo con sâu (Bài 26) ─────────── */

const TEN_THUOC: Record<VatThuoc, string> = { sau: 'Con sâu', but: 'Bút chì', ruy: 'Dải ruy băng' };
export const tenVatThuoc = (v: VatThuoc) => TEN_THUOC[v];
/** Vạch cuối cùng của thước trong trò (thước vẽ tới 12 cm). */
export const VACH_MAX = 12;

function cauThuoc(vat: VatThuoc, tu: number, n: number): CauThuoc {
  const ten = TEN_THUOC[vat];
  const ten2 = ten.toLowerCase();
  const dau = vat === 'sau' ? 'đầu' : 'một đầu';
  const duoi = vat === 'sau' ? 'đuôi' : 'đầu kia';
  const den = tu + n;
  return {
    loai: 'thuoc-sau', vat, tu, n, mau: motTrong(['g', 'o', 'p'] as const),
    de: tu === 0
      ? `${ten} dài mấy xăng-ti-mét? Nhìn vạch ở ${duoi} rồi điền số.`
      : `${ten} không đặt ở vạch 0. ${ten} dài mấy xăng-ti-mét?`,
    goiY: tu === 0
      ? [`${dau[0].toUpperCase()}${dau.slice(1)} ${ten2} ở vạch 0. Con nhìn vạch ngay dưới ${duoi}.`, `Đếm từng khoảng từ vạch 0 tới ${duoi}, mỗi khoảng là 1 xăng-ti-mét.`]
      : [`${dau[0].toUpperCase()}${dau.slice(1)} ở vạch ${tu}, ${duoi} ở vạch ${den}. Không đọc luôn số ${den} nhé.`, `Đếm từng khoảng từ vạch ${tu} tới vạch ${den}, mỗi khoảng là 1 xăng-ti-mét.`],
    khen: tu === 0
      ? `Đúng rồi! ${dau[0].toUpperCase()}${dau.slice(1)} ở vạch 0, ${duoi} ở vạch ${n}. ${ten} dài ${n} xăng-ti-mét.`
      : `Đúng rồi! Từ vạch ${tu} đến vạch ${den} có ${n} khoảng. ${ten} dài ${n} xăng-ti-mét.`,
    maCau: `thuoc:${vat}:${tu}:${n}`,
  };
}

function raThuoc(bac: Bac): CauThuoc[] {
  const vatNgau = (): VatThuoc => motTrong(['sau', 'but', 'ruy'] as const);
  // Dễ: đặt từ vạch 0, dài 2–8 cm. Vừa: từ vạch 0, dài 6–12 cm. Khó: vật đặt lệch (từ vạch 1–5), phải đếm khoảng.
  if (bac === 1) return khongTrung([[2, 4], [3, 6], [4, 7], [5, 8], [2, 8]], ([lo, hi], i) => cauThuoc(i === 0 ? 'sau' : vatNgau(), 0, rand(lo, hi)));
  if (bac === 2) return khongTrung([[6, 8], [7, 10], [8, 11], [9, 12], [6, 12]], ([lo, hi]) => cauThuoc(vatNgau(), 0, rand(lo, hi)));
  return khongTrung([0, 1, 2, 3, 4], (i) => {
    if (i === 0) return cauThuoc(vatNgau(), 0, rand(7, 12)); // một câu khởi động từ vạch 0
    const tu = rand(1, 5);
    const n = rand(3, Math.min(9, VACH_MAX - tu));
    return cauThuoc(vatNgau(), tu, n);
  });
}

/* ─────────── 4. Đoán rồi đo (Bài 27) ─────────── */

const TEN_DO_VAT: Record<DoVat, string> = {
  ban: 'chiếc bàn', ghe: 'chiếc ghế băng', bang: 'cái bảng', ke: 'giá sách', tham: 'tấm thảm', giuong: 'chiếc giường',
};
export const tenDoVat = (v: DoVat) => TEN_DO_VAT[v];
const DS_DO_VAT: DoVat[] = ['ban', 'ghe', 'bang', 'ke', 'tham', 'giuong'];

function cauDoan(v: DoVat, n: number, bac: Bac): CauDoan {
  const ten = TEN_DO_VAT[v];
  return {
    loai: 'doan-do', vat: v, n, bac,
    de: `${ten[0].toUpperCase()}${ten.slice(1)} dài mấy gang tay? Con đoán trước, rồi bấm Đo.`,
    goiY: ['Con đếm số bàn tay đặt nối tiếp nhau trên đồ vật.', 'Chạm vào từng bàn tay để đếm cho chắc.'],
    khen: `Đúng rồi! Đặt gang tay nối tiếp nhau, ${ten} dài ${n} gang tay.`,
    maCau: `doan:${v}:${n}`,
  };
}

function raDoan(bac: Bac): CauDoan[] {
  // Dễ: 2–5 gang tay. Vừa: 4–7. Khó: 6–8, và Hổ không đếm hộ khi đặt tay — bé tự đếm.
  const [lo, hi] = bac === 1 ? [2, 5] : bac === 2 ? [4, 7] : [6, 8];
  return khongTrung(tron(DS_DO_VAT).slice(0, 5), (v) => cauDoan(v, rand(lo, hi), bac));
}

/* ─────────── 5. Nối ruy băng (Bài 28) ─────────── */

/** a + b không nhớ: hàng đơn vị cộng lại không quá 9, tổng không quá 99. */
function capCong(aLo: number, aHi: number, bLo: number, bHi: number): [number, number] {
  for (let lan = 0; lan < 500; lan++) {
    const a = rand(aLo, aHi);
    const b = rand(bLo, bHi);
    if (dv(a) + dv(b) <= 9 && a + b <= 99) return [a, b];
  }
  return [12, 5];
}
/** a − b không nhớ: đơn vị của a không bé hơn đơn vị của b, b < a. */
function capTru(aLo: number, aHi: number, bLo: number, bHi: number): [number, number] {
  for (let lan = 0; lan < 500; lan++) {
    const a = rand(aLo, aHi);
    const b = rand(bLo, bHi);
    if (b < a && dv(a) >= dv(b) && b > 0 && a - b !== b) return [a, b];
  }
  return [18, 5];
}

function cauRuyBang(kieu: CauRuyBang['kieu'], a: number, b: number): CauRuyBang {
  const kq = kieu === 'noi' ? a + b : a - b;
  const dau = kieu === 'noi' ? '+' : '−';
  const de = kieu === 'noi'
    ? `Dải hồng dài ${a} xăng-ti-mét, dải tím dài ${b} xăng-ti-mét. Nối hai dải lại thì dài bao nhiêu xăng-ti-mét?`
    : kieu === 'cat'
      ? `Dải ruy băng dài ${a} xăng-ti-mét. Cắt đi ${b} xăng-ti-mét. Còn lại bao nhiêu xăng-ti-mét?`
      : `Dải hồng dài ${a} xăng-ti-mét, dải tím dài ${b} xăng-ti-mét. Dải hồng dài hơn dải tím bao nhiêu xăng-ti-mét?`;
  const buoc = b < 10
    ? `${kieu === 'noi' ? 'Cộng' : 'Trừ'} hàng đơn vị: ${dv(a)} ${kieu === 'noi' ? 'cộng' : 'trừ'} ${b}, giữ nguyên ${chuc(a)} chục.`
    : `${kieu === 'noi' ? 'Cộng' : 'Trừ'} hàng đơn vị trước, rồi ${kieu === 'noi' ? 'cộng' : 'trừ'} hàng chục.`;
  const goiY: [string, string] = kieu === 'noi'
    ? ['Nối hai dải lại thì dài thêm ra, nên con làm phép cộng.', buoc]
    : kieu === 'cat'
      ? ['Cắt bớt đi thì ngắn lại, nên con làm phép trừ.', buoc]
      : ['Đặt hai dải thẳng đầu. Phần dải hồng thừa ra chính là phần dài hơn, nên con làm phép trừ.', buoc];
  const cuoi = kieu === 'noi' ? `Ruy băng nối lại dài ${kq} xăng-ti-mét.`
    : kieu === 'cat' ? `Ruy băng còn lại ${kq} xăng-ti-mét.` : `Dải hồng dài hơn dải tím ${kq} xăng-ti-mét.`;
  return {
    loai: 'ruy-bang', kieu, a, b, kq, de, goiY,
    khen: `Đúng rồi! ${a} ${dau} ${b} = ${kq}. ${cuoi}`,
    maCau: `ruy:${kieu}:${a}:${b}`,
  };
}

function raRuyBang(bac: Bac): CauRuyBang[] {
  // Dễ: số đến 19 cộng/trừ số một chữ số. Vừa: hai chữ số cộng/trừ (không nhớ), có "dài hơn bao nhiêu".
  // Khó: số lớn đến 99, trộn ba kiểu, tự chọn dấu.
  type K = [CauRuyBang['kieu'], () => [number, number]];
  const ds: K[] = bac === 1
    ? [
      ['noi', () => capCong(10, 15, 1, 4)], ['cat', () => capTru(11, 19, 1, 8)], ['noi', () => capCong(10, 19, 1, 8)],
      ['cat', () => capTru(13, 19, 2, 7)], ['noi', () => capCong(11, 18, 1, 8)],
    ]
    : bac === 2
      ? [
        ['noi', () => capCong(12, 45, 11, 34)], ['cat', () => capTru(25, 79, 3, 24)], ['hon', () => capTru(15, 39, 11, 25)],
        ['noi', () => capCong(20, 60, 2, 9)], ['cat', () => capTru(30, 69, 11, 28)],
      ]
      : [
        ['noi', () => capCong(30, 70, 11, 28)], ['hon', () => capTru(40, 99, 12, 38)], ['cat', () => capTru(50, 99, 12, 40)],
        ['hon', () => capTru(25, 69, 11, 24)], ['noi', () => capCong(41, 76, 12, 23)],
      ];
  return khongTrung(tron(ds), ([kieu, cap]) => {
    let [x, y] = cap();
    // "dài hơn bao nhiêu": phần thừa ra ít nhất 3 cm để nhìn thấy trên hình.
    for (let lan = 0; kieu === 'hon' && x - y < 3 && lan < 50; lan++) [x, y] = cap();
    return cauRuyBang(kieu, x, y);
  });
}

export function raCau(ma: string, bac: Bac = 1): Cau[] {
  switch (ma as MaMan) {
    case 'but-chi': return raButChi(bac);
    case 'kep-giay': return raKepGiay(bac);
    case 'thuoc-sau': return raThuoc(bac);
    case 'doan-do': return raDoan(bac);
    default: return raRuyBang(bac);
  }
}
