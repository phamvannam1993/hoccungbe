// Tiếng Anh 1 kỳ 2 — sách Global Success 1, Unit 9–16 (từ và mẫu câu lấy từ app/thi-lop-1/de-tieng-anh-hk2.ts).
// Mỗi màn một Unit, 5 câu. Đề là câu tiếng Anh (Hổ đọc bằng giọng Anh); lời nhắc, lời khen bằng tiếng Việt.
// Câu sinh ngẫu nhiên lúc bé bấm vào màn (chỉ chạy ở trình duyệt).

import type { CauChung, ThongTinMan } from '../_khung/KhungTroChoi';

export type MaMan =
  | 'u9-clocks'
  | 'u10-monkey'
  | 'u11-bus'
  | 'u12-lemons'
  | 'u13-noodles'
  | 'u14-turtle'
  | 'u15-hand'
  | 'u16-windows';

export const MAN: ThongTinMan[] = [
  { ma: 'u9-clocks', ten: 'How many clocks?', bai: 'Unit 9', moTa: 'Đếm đồ trên kệ, chọn số', mau: '#9157d6' },
  { ma: 'u10-monkey', ten: 'There’s a monkey', bai: 'Unit 10', moTa: 'Nghe câu, chạm tranh', mau: '#1fb487' },
  { ma: 'u11-bus', ten: 'Look at the bus', bai: 'Unit 11', moTa: 'Điền chữ còn thiếu', mau: '#ff8a3d' },
  { ma: 'u12-lemons', ten: 'Look at the lemons', bai: 'Unit 12', moTa: 'Tìm mọi thứ chữ L', mau: '#2f93ea' },
  { ma: 'u13-noodles', ten: 'I like noodles', bai: 'Unit 13', moTa: 'Nghe câu, chọn món', mau: '#ff5c92' },
  { ma: 'u14-turtle', ten: 'I can see a turtle', bai: 'Unit 14', moTa: 'Tìm đồ chơi trong cửa hàng', mau: '#9157d6' },
  { ma: 'u15-hand', ten: 'Point to your hand', bai: 'Unit 15', moTa: 'Chạm đúng bộ phận', mau: '#1fb487' },
  { ma: 'u16-windows', ten: 'How many windows?', bai: 'Unit 16', moTa: 'Đếm cửa sổ: six–ten', mau: '#ff8a3d' },
];

/** Một mẩu lời đọc: tiếng Anh hoặc tiếng Việt. */
export type Doan = { text: string; lang: 'en' | 'vi' };

/** Mọi câu: đề (hiện trong bong bóng), lời đọc đề, câu tiếng Anh để nghe chậm. */
type Chung = CauChung & { doc: Doan[]; en: string };

/* ─────────── kiểu câu từng màn ─────────── */

export type Vat9 = 'clock' | 'mop' | 'pot' | 'lock';
export type CauKe = Chung & {
  loai: 'u9-clocks';
  hoi: Vat9;
  /** Đồ trên kệ theo thứ tự ô: 5 ô kệ trên, 5 ô kệ dưới. null = ô trống. */
  ke: (Vat9 | null)[];
  dung: number;
  chon: number[];
};

export type Vat10 = 'monkey' | 'mouse' | 'mango' | 'mother' | 'horse';
export type CauSoThu = Chung & { loai: 'u10-monkey'; dung: Vat10; the: Vat10[] };

export type Tu11 = 'bus' | 'truck' | 'sun' | 'running';
export type CauChu = Chung & {
  loai: 'u11-bus';
  tu: Tu11;
  /** Vị trí chữ bị che trong từ. */
  che: number;
  chon: string[];
};

export type Vat12 = 'lake' | 'leaf1' | 'leaf2' | 'lemons' | 'duck' | 'fish' | 'sun' | 'bird' | 'frog' | 'ball';
export type CauHo = Chung & { loai: 'u12-lemons'; co: Vat12[] };

export type Mon13 = 'noodles' | 'nuts' | 'bananas' | 'chips';
export type CauKhay = Chung & { loai: 'u13-noodles'; dung: Mon13; khay: Mon13[] };

export type Do14 = 'teddy bear' | 'top' | 'tiger' | 'turtle' | 'ball' | 'car';
export type CauCuaHang = Chung & { loai: 'u14-turtle'; dung: Do14; ke: Do14[] };

export type BoPhan = 'hand' | 'foot' | 'face' | 'hair' | 'head';
export type CauGau = Chung & { loai: 'u15-hand'; dung: BoPhan };

export type CauNha = Chung & { loai: 'u16-windows'; so: number; chon: number[] };

export type Cau = CauKe | CauSoThu | CauChu | CauHo | CauKhay | CauCuaHang | CauGau | CauNha;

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
const en = (text: string): Doan[] => [{ text, lang: 'en' }];

export const SO_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
export const SO_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
export const hoa = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** 3 lựa chọn số quanh đáp án, trong khoảng [lo, hi]. */
function baSo(n: number, lo: number, hi: number): number[] {
  const ds = new Set([n]);
  const gan = tron([n - 1, n + 1, n - 2, n + 2].filter((x) => x >= lo && x <= hi));
  for (const x of gan) if (ds.size < 3) ds.add(x);
  return [...ds].sort((a, b) => a - b);
}

/* ─────────── 1. Unit 9 — How many clocks? ─────────── */

export const TEN9: Record<Vat9, { so: string; nhieu: string; vi: string }> = {
  clock: { so: 'clock', nhieu: 'clocks', vi: 'đồng hồ' },
  mop: { so: 'mop', nhieu: 'mops', vi: 'cây lau nhà' },
  pot: { so: 'pot', nhieu: 'pots', vi: 'cái nồi' },
  lock: { so: 'lock', nhieu: 'locks', vi: 'ổ khoá' },
};

function raKe(): CauKe[] {
  const hoi: Vat9[] = ['clock', ...tron<Vat9>(['mop', 'pot', 'lock']), 'clock'];
  let truoc = 0;
  return hoi.map((vat) => {
    let n = rand(1, 5);
    while (n === truoc) n = rand(1, 5);
    truoc = n;
    const khac = (['clock', 'mop', 'pot', 'lock'] as Vat9[]).filter((v) => v !== vat);
    const ds: Vat9[] = Array(n).fill(vat);
    for (const v of tron(khac)) {
      const k = rand(1, 2);
      for (let i = 0; i < k && ds.length < 9; i++) ds.push(v);
    }
    const ke = tron<Vat9 | null>([...ds, ...Array(10 - ds.length).fill(null)]);
    const t = TEN9[vat];
    const de = `How many ${t.nhieu}?`;
    return {
      loai: 'u9-clocks',
      hoi: vat,
      ke,
      dung: n,
      chon: baSo(n, 1, 5),
      de,
      doc: en(de),
      en: de,
      goiY: [`Con chạm vào từng ${t.vi} trên kệ để đếm nhé.`, 'Đếm xong, con chọn thẻ có đúng số đó. Số nhỏ dưới thẻ giúp con đọc.'],
      khen: `Giỏi quá! Con đếm từng ${t.vi}, được ${SO_VI[n]} cái.`,
    };
  });
}

/* ─────────── 2. Unit 10 — There's a monkey ─────────── */

export const TEN10: Record<Vat10, { cau: string; vi: string }> = {
  monkey: { cau: 'There’s a monkey.', vi: 'con khỉ' },
  mouse: { cau: 'That’s a mouse.', vi: 'con chuột' },
  mango: { cau: 'There’s a mango.', vi: 'quả xoài' },
  mother: { cau: 'That’s my mother.', vi: 'mẹ' },
  horse: { cau: 'There’s a horse.', vi: 'con ngựa' },
};

function raSoThu(): CauSoThu[] {
  const dung = tron<Vat10>(['monkey', 'mouse', 'mango', 'mother', 'horse']);
  dung.sort((a, b) => (a === 'monkey' ? -1 : b === 'monkey' ? 1 : 0));
  return dung.map((v) => {
    const khac = tron((Object.keys(TEN10) as Vat10[]).filter((x) => x !== v)).slice(0, 2);
    const de = TEN10[v].cau;
    return {
      loai: 'u10-monkey',
      dung: v,
      the: tron([v, ...khac]),
      de,
      doc: en(de),
      en: de,
      goiY: ['Con nghe từ cuối câu, rồi tìm tranh có đúng thứ đó nhé.', 'Bấm nút con rùa để nghe chậm từng tiếng.'],
      khen: `Đúng rồi! Con nghe ra ${TEN10[v].vi}.`,
    };
  });
}

/* ─────────── 3. Unit 11 — Look at the bus ─────────── */

export const TEN11: Record<Tu11, { cau: string; vi: string }> = {
  bus: { cau: 'Look at the bus.', vi: 'xe buýt' },
  truck: { cau: 'Look at the truck.', vi: 'xe tải' },
  sun: { cau: 'Look at the sun.', vi: 'mặt trời' },
  running: { cau: 'He’s running.', vi: 'bạn ấy đang chạy' },
};

function raChu(): CauChu[] {
  // 3 câu đầu che chữ u (âm chung của bài), 2 câu sau che chữ khác để bé nhìn cả từ.
  const tu = tron<Tu11>(['bus', 'truck', 'sun', 'running']);
  const ds: { tu: Tu11; che: number }[] = [
    { tu: tu[0], che: tu[0].indexOf('u') },
    { tu: tu[1], che: tu[1].indexOf('u') },
    { tu: tu[2], che: tu[2].indexOf('u') },
    { tu: 'bus', che: rand(0, 1) ? 0 : 2 },
    { tu: tu[3], che: tu[3] === 'running' ? 0 : tu[3] === 'truck' ? 4 : tu[3] === 'sun' ? 2 : 0 },
  ];
  const NHIEU = ['a', 'o', 'e', 'i', 'm', 't', 'n', 'd', 'k', 'c'];
  return ds.map(({ tu: w, che }) => {
    const dung = w[che];
    const gan = dung === 'u' ? ['a', 'o'] : tron(NHIEU.filter((x) => x !== dung && !w.includes(x))).slice(0, 2);
    const de = TEN11[w].cau;
    return {
      loai: 'u11-bus',
      tu: w,
      che,
      chon: tron([dung, ...gan]),
      de,
      doc: en(de),
      en: de,
      goiY: ['Con bấm nút con rùa, nghe thật chậm từng âm của từ nhé.', `Nhìn tranh ${TEN11[w].vi}, thử từng chữ vào ô trống rồi đọc lên.`],
      khen: `Giỏi quá! Con điền chữ ${dung.toUpperCase()} là đủ từ rồi.`,
    };
  });
}

/* ─────────── 4. Unit 12 — Look at the lemons ─────────── */

export const TEN12: Record<Vat12, { en: string; vi: string; L: boolean; cau?: string }> = {
  lake: { en: 'lake', vi: 'hồ nước', L: true, cau: 'Look at the lake.' },
  leaf1: { en: 'leaf', vi: 'chiếc lá', L: true, cau: 'Look at the leaf.' },
  leaf2: { en: 'leaf', vi: 'chiếc lá', L: true, cau: 'Look at the leaf.' },
  lemons: { en: 'lemons', vi: 'quả chanh', L: true, cau: 'Look at the lemons.' },
  duck: { en: 'duck', vi: 'con vịt', L: false },
  fish: { en: 'fish', vi: 'con cá', L: false },
  sun: { en: 'sun', vi: 'mặt trời', L: false },
  bird: { en: 'bird', vi: 'con chim', L: false },
  frog: { en: 'frog', vi: 'con ếch', L: false },
  ball: { en: 'ball', vi: 'quả bóng', L: false },
};

function raHo(): CauHo[] {
  const bo: Vat12[][] = [
    ['lemons', 'leaf1'],
    ['leaf1', 'leaf2'],
    ['lemons', 'leaf2'],
    ['lemons', 'leaf1', 'leaf2'],
    ['lemons'],
  ];
  const nhieu: Vat12[] = ['duck', 'fish', 'sun', 'bird', 'frog', 'ball'];
  return [bo[0], ...tron(bo.slice(1))].map((L, i) => {
    const co: Vat12[] = ['lake', ...L, ...tron(nhieu).slice(0, i === 0 ? 2 : 3)];
    if (i === 0 && !co.includes('duck')) co[co.length - 1] = 'duck';
    return {
      loai: 'u12-lemons',
      co,
      de: 'Chạm mọi thứ có tên bắt đầu bằng chữ L.',
      doc: [
        { text: 'Chạm mọi thứ có tên bắt đầu bằng chữ', lang: 'vi' },
        { text: 'L', lang: 'en' },
      ],
      en: 'L. Look at the lemons.',
      goiY: ['Con nghĩ tên tiếng Anh của từng thứ. Tên nào mở đầu bằng âm lờ thì chạm.', 'Hồ nước, chiếc lá, quả chanh đều bắt đầu bằng chữ L đó.'],
      khen: `Tuyệt! Con tìm đủ ${L.length + 1} thứ bắt đầu bằng chữ L.`,
    };
  });
}

/* ─────────── 5. Unit 13 — I like noodles ─────────── */

export const TEN13: Record<Mon13, { vi: string }> = {
  noodles: { vi: 'mì' },
  nuts: { vi: 'hạt lạc' },
  bananas: { vi: 'chuối' },
  chips: { vi: 'khoai tây chiên' },
};

function raKhay(): CauKhay[] {
  const mon: Mon13[] = ['noodles', ...tron<Mon13>(['nuts', 'bananas', 'chips'])];
  const them = mon[rand(1, 3)];
  const ds: { mon: Mon13; cau: string }[] = [
    ...mon.map((m) => ({ mon: m, cau: `I like ${m}.` })),
    { mon: them, cau: `She’s having ${them}.` },
  ];
  return ds.map(({ mon: m, cau }) => ({
    loai: 'u13-noodles',
    dung: m,
    khay: tron<Mon13>(['noodles', 'nuts', 'bananas', 'chips']),
    de: cau,
    doc: en(cau),
    en: cau,
    goiY: ['Con nghe từ cuối câu là tên món ăn, rồi chạm món đó trên khay.', 'Bấm nút con rùa để nghe chậm nhé.'],
    khen: `Đúng rồi! Đó là ${TEN13[m].vi}.`,
  }));
}

/* ─────────── 6. Unit 14 — I can see a turtle ─────────── */

export const TEN14: Record<Do14, { vi: string }> = {
  'teddy bear': { vi: 'gấu bông' },
  top: { vi: 'con quay' },
  tiger: { vi: 'con hổ' },
  turtle: { vi: 'con rùa' },
  ball: { vi: 'quả bóng' },
  car: { vi: 'ô tô' },
};

function raCuaHang(): CauCuaHang[] {
  const hoi: Do14[] = ['turtle', ...tron<Do14>(['teddy bear', 'top', 'tiger'])];
  hoi.push(tron<Do14>(['teddy bear', 'top', 'tiger', 'turtle']).find((x) => x !== hoi[3]) as Do14);
  return hoi.map((d) => {
    const de = `I can see a ${d}.`;
    return {
      loai: 'u14-turtle',
      dung: d,
      ke: tron<Do14>(['teddy bear', 'top', 'tiger', 'turtle', 'ball', 'car']),
      de,
      doc: en(de),
      en: de,
      goiY: ['Con nghe từ cuối câu, rồi tìm đồ chơi đó trên kệ.', 'Bấm nút con rùa để nghe chậm từng tiếng nhé.'],
      khen: `Con tìm thấy ${TEN14[d].vi} rồi! Giỏi quá!`,
    };
  });
}

/* ─────────── 7. Unit 15 — Point to your hand ─────────── */

export const TEN15: Record<BoPhan, { vi: string }> = {
  hand: { vi: 'bàn tay' },
  foot: { vi: 'bàn chân' },
  face: { vi: 'khuôn mặt' },
  hair: { vi: 'mái tóc' },
  head: { vi: 'cái đầu' },
};

function raGau(): CauGau[] {
  const ds: BoPhan[] = ['hand', ...tron<BoPhan>(['foot', 'face', 'hair', 'head'])];
  return ds.map((b) => {
    const de = `Point to your ${b}.`;
    return {
      loai: 'u15-hand',
      dung: b,
      de,
      doc: en(de),
      en: de,
      goiY: ['Con nghe từ cuối câu, rồi chạm đúng chỗ đó trên người bạn gấu.', 'Con thử chỉ vào người mình trước, rồi chạm lên bạn gấu nhé.'],
      khen: `Đúng rồi! Đó là ${TEN15[b].vi}. Con chỉ vào ${TEN15[b].vi} của mình nữa nhé!`,
    };
  });
}

/* ─────────── 8. Unit 16 — How many windows? ─────────── */

function raNha(): CauNha[] {
  return tron([6, 7, 8, 9, 10]).map((n) => ({
    loai: 'u16-windows',
    so: n,
    chon: baSo(n, 6, 10),
    de: 'How many windows can you see?',
    doc: en('How many windows can you see?'),
    en: 'How many windows can you see?',
    goiY: ['Con chạm vào từng cửa sổ để đếm, cửa sổ nào đếm rồi sẽ sáng đèn.', 'Đếm xong, con chọn thẻ có đúng số đó. Số nhỏ dưới thẻ giúp con đọc.'],
    khen: `Giỏi quá! Con đếm được ${SO_VI[n]} cửa sổ.`,
  }));
}

/* ─────────── chung ─────────── */

export function raCau(ma: string): Cau[] {
  switch (ma as MaMan) {
    case 'u9-clocks': return raKe();
    case 'u10-monkey': return raSoThu();
    case 'u11-bus': return raChu();
    case 'u12-lemons': return raHo();
    case 'u13-noodles': return raKhay();
    case 'u14-turtle': return raCuaHang();
    case 'u15-hand': return raGau();
    case 'u16-windows': return raNha();
    default: return [];
  }
}
