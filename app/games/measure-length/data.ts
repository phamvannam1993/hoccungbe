// Chủ đề 6 – Độ dài và đo độ dài (Toán 1 Kết nối tri thức, Bài 25–28).
// Mỗi màn 5 câu, sinh ngẫu nhiên lúc bé bấm vào màn (chỉ chạy ở trình duyệt).
// Lời Hổ đọc viết "xăng-ti-mét" (máy đọc không đọc được "cm"); trên hình vẫn ghi "cm" như sách.

import type { CauChung, ThongTinMan } from '../_khung/KhungTroChoi';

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
  kieu: 'dem' | 'cach-do';
  n: number; // bút dài mấy kẹp
  mau: Mau;
  chon: number[]; // đáp án số (kieu dem)
  /** kieu cach-do: hai cách đo, một đúng một sai. */
  cach: ('dung' | KieuSai)[];
};

export type CauThuoc = CauChung & { loai: 'thuoc-sau'; n: number; mau: 'g' | 'o' | 'p' };

export type DoVat = 'ban' | 'ghe' | 'bang';
export type CauDoan = CauChung & { loai: 'doan-do'; vat: DoVat; n: number };

export type CauRuyBang = CauChung & { loai: 'ruy-bang'; kieu: 'noi' | 'cat'; a: number; b: number; kq: number };

export type Cau = CauButChi | CauKepGiay | CauThuoc | CauDoan | CauRuyBang;

/* ─────────── tiện ích ─────────── */

const rand = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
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

/* ─────────── 1. Bút chì nào dài nhất (Bài 25) ─────────── */

const TEN_VAT = { but: 'bút chì', cay: 'cây', ban: 'bạn' } as const;

function cauSoSanh(vat: CauButChi['vat'], hoi: CauButChi['hoi'], k: number): CauButChi {
  const doDai = vat === 'but' ? xaNhau(k, 110, 300, 34) : vat === 'cay' ? xaNhau(k, 70, 160, 24) : xaNhau(k, 90, 150, 22);
  const lon = hoi === 'dai-nhat' || hoi === 'cao-nhat' || hoi === 'cao-hon';
  const x = lon ? Math.max(...doDai) : Math.min(...doDai);
  const dung = doDai.indexOf(x);
  const ten = TEN_VAT[vat];
  const chu = {
    'dai-nhat': 'dài nhất', 'ngan-nhat': 'ngắn nhất', 'cao-nhat': 'cao nhất',
    'thap-nhat': 'thấp nhất', 'cao-hon': 'cao hơn', 'thap-hon': 'thấp hơn',
  }[hoi];
  const de = vat === 'but' ? `Chạm vào bút chì ${chu}.` : vat === 'cay' ? `Chạm vào cây ${chu}.` : `Hai bạn đứng cạnh nhau. Chạm vào bạn ${chu}.`;
  const goiY: [string, string] = vat === 'but'
    ? ['Các bút chì đều bắt đầu ở vạch đứt. Con nhìn đầu nhọn của bút.',
      lon ? 'Đầu nhọn nào đi xa vạch đứt nhất thì bút đó dài nhất.' : 'Đầu nhọn nào gần vạch đứt nhất thì bút đó ngắn nhất.']
    : [`Các ${ten} đều đứng trên cùng một mặt đất. Con nhìn lên đỉnh đầu.`,
      lon ? `Đỉnh nào ở cao hơn thì ${ten} đó cao hơn.` : `Đỉnh nào ở thấp hơn thì ${ten} đó thấp hơn.`];
  const khen = vat === 'but'
    ? `Đúng rồi! Các bút thẳng đầu ở vạch đứt, con so đầu nhọn nên thấy ngay bút ${chu}.`
    : `Đúng rồi! Cùng đứng trên mặt đất, con so đỉnh đầu nên thấy ${ten} ${chu}.`;
  return { loai: 'but-chi', vat, hoi, do: doDai, mau: tron(MAU).slice(0, k), dung, de, goiY, khen };
}

function raButChi(): CauButChi[] {
  return [
    cauSoSanh('but', 'dai-nhat', 3),
    cauSoSanh('but', 'ngan-nhat', 3),
    cauSoSanh('cay', Math.random() < 0.5 ? 'cao-nhat' : 'thap-nhat', 3),
    cauSoSanh('ban', Math.random() < 0.5 ? 'cao-hon' : 'thap-hon', 2),
    cauSoSanh('but', Math.random() < 0.5 ? 'dai-nhat' : 'ngan-nhat', 4),
  ];
}

/* ─────────── 2. Đo bằng kẹp giấy (Bài 26) ─────────── */

function cauDem(n: number): CauKepGiay {
  const chon = tron([...new Set([n - 1, n, n + 1].filter((x) => x >= 2))]);
  return {
    loai: 'kep-giay', kieu: 'dem', n, mau: tron(MAU)[0], chon, cach: [],
    de: 'Bút chì dài mấy kẹp giấy? Chạm từng kẹp để đếm.',
    goiY: ['Chạm từng kẹp giấy để đếm, từ trái sang phải.', 'Kẹp cuối cùng khớp với đầu nhọn bút chì. Đếm hết các kẹp nhé.'],
    khen: `Đúng rồi! Các kẹp xếp sát nhau, đầu khớp đầu. Bút chì dài ${n} kẹp giấy.`,
  };
}

function cauCachDo(sai: KieuSai): CauKepGiay {
  const n = rand(4, 6);
  const loi = {
    ho: 'Cách kia để hở giữa các kẹp nên đếm thiếu.',
    chong: 'Cách kia xếp kẹp chồng lên nhau nên đếm thừa.',
    lech: 'Cách kia để kẹp đầu tiên lệch khỏi đầu bút chì.',
  }[sai];
  return {
    loai: 'kep-giay', kieu: 'cach-do', n, mau: tron(MAU)[0], chon: [], cach: tron(['dung', sai] as ('dung' | KieuSai)[]),
    de: 'Hai cách đo cùng một bút chì. Cách nào đo đúng? Chạm vào cách đo đúng.',
    goiY: ['Kẹp giấy phải xếp sát nhau: không để hở, không chồng lên nhau.', 'Kẹp đầu tiên phải khớp với đầu bút chì ở vạch đứt.'],
    khen: `Đúng rồi! Cách đo đúng là xếp sát nhau, đầu khớp đầu. ${loi}`,
  };
}

function raKepGiay(): CauKepGiay[] {
  const n1 = rand(3, 5);
  const [n2, n3] = tron([3, 4, 5, 6, 7].filter((x) => x !== n1));
  const [s1, s2] = tron<KieuSai>(['ho', 'chong', 'lech']);
  return [cauDem(n1), cauDem(n2), cauCachDo(s1), cauDem(n3), cauCachDo(s2)];
}

/* ─────────── 3. Thước đo con sâu (Bài 26) ─────────── */

function raThuoc(): CauThuoc[] {
  // Luôn đặt đầu con sâu ở vạch 0 (đúng cách đo học ở lớp 1). Sâu dài dần qua từng câu.
  const khoang: [number, number][] = [[3, 5], [4, 7], [5, 9], [7, 11], [8, 12]];
  const da = new Set<number>();
  const mauSau: CauThuoc['mau'][] = ['g', 'o', 'g', 'p', 'g'];
  return khoang.map(([lo, hi], i) => {
    let n = rand(lo, hi);
    for (let lan = 0; da.has(n) && lan < 20; lan++) n = rand(lo, hi);
    da.add(n);
    return {
      loai: 'thuoc-sau', n, mau: mauSau[i],
      de: 'Con sâu dài mấy xăng-ti-mét? Nhìn vạch ở đuôi con sâu rồi điền số.',
      goiY: ['Đầu con sâu ở vạch 0. Con nhìn vạch ngay dưới đuôi con sâu.', 'Đếm từng khoảng từ vạch 0 tới đuôi, mỗi khoảng là 1 xăng-ti-mét.'],
      khen: `Đúng rồi! Đầu sâu ở vạch 0, đuôi ở vạch ${n}. Con sâu dài ${n} xăng-ti-mét.`,
    };
  });
}

/* ─────────── 4. Đoán rồi đo (Bài 27) ─────────── */

const TEN_DO_VAT: Record<DoVat, string> = { ban: 'chiếc bàn', ghe: 'chiếc ghế băng', bang: 'cái bảng' };
export const tenDoVat = (v: DoVat) => TEN_DO_VAT[v];

function raDoan(): CauDoan[] {
  const vat: DoVat[] = ['ban', 'ghe', 'bang', 'ban', 'ghe'];
  const so = tron([3, 4, 5, 6, 7]);
  return vat.map((v, i) => {
    const n = so[i];
    const ten = TEN_DO_VAT[v];
    return {
      loai: 'doan-do', vat: v, n,
      de: `${ten[0].toUpperCase()}${ten.slice(1)} dài mấy gang tay? Con đoán trước, rồi bấm Đo.`,
      goiY: ['Con đếm số bàn tay đặt nối tiếp nhau trên đồ vật.', 'Chạm vào từng bàn tay để đếm cho chắc.'],
      khen: `Đúng rồi! Đặt gang tay nối tiếp nhau, ${ten} dài ${n} gang tay.`,
    };
  });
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
    if (b < a && dv(a) >= dv(b) && b > 0) return [a, b];
  }
  return [18, 5];
}

function cauRuyBang(kieu: 'noi' | 'cat', a: number, b: number): CauRuyBang {
  const kq = kieu === 'noi' ? a + b : a - b;
  const dau = kieu === 'noi' ? '+' : '−';
  const de = kieu === 'noi'
    ? `Dải hồng dài ${a} xăng-ti-mét, dải tím dài ${b} xăng-ti-mét. Nối hai dải lại thì dài bao nhiêu xăng-ti-mét?`
    : `Dải ruy băng dài ${a} xăng-ti-mét. Cắt đi ${b} xăng-ti-mét. Còn lại bao nhiêu xăng-ti-mét?`;
  const goiY: [string, string] = kieu === 'noi'
    ? ['Nối hai dải lại thì dài thêm ra, nên con làm phép cộng.',
      b < 10 ? `Cộng hàng đơn vị: ${dv(a)} cộng ${b}, giữ nguyên ${chuc(a)} chục.` : 'Cộng hàng đơn vị trước, rồi cộng hàng chục.']
    : ['Cắt bớt đi thì ngắn lại, nên con làm phép trừ.',
      b < 10 ? `Trừ hàng đơn vị: ${dv(a)} trừ ${b}, giữ nguyên ${chuc(a)} chục.` : 'Trừ hàng đơn vị trước, rồi trừ hàng chục.'];
  return {
    loai: 'ruy-bang', kieu, a, b, kq, de, goiY,
    khen: `Đúng rồi! ${a} ${dau} ${b} = ${kq}. Ruy băng ${kieu === 'noi' ? 'nối lại dài' : 'còn lại'} ${kq} xăng-ti-mét.`,
  };
}

function raRuyBang(): CauRuyBang[] {
  const cuoi = Math.random() < 0.5 ? cauRuyBang('noi', ...capCong(30, 70, 11, 28)) : cauRuyBang('cat', ...capTru(50, 99, 12, 40));
  return [
    cauRuyBang('noi', ...capCong(10, 19, 1, 8)),
    cauRuyBang('cat', ...capTru(11, 19, 1, 8)),
    cauRuyBang('noi', ...capCong(12, 45, 11, 34)),
    cauRuyBang('cat', ...capTru(25, 79, 3, 24)),
    cuoi,
  ];
}

export function raCau(ma: string): Cau[] {
  switch (ma as MaMan) {
    case 'but-chi': return raButChi();
    case 'kep-giay': return raKepGiay();
    case 'thuoc-sau': return raThuoc();
    case 'doan-do': return raDoan();
    default: return raRuyBang();
  }
}
