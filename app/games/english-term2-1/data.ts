// Tiếng Anh 1 kỳ 2 — sách Global Success 1, Unit 9–16 (từ và mẫu câu lấy từ app/thi-lop-1/de-tieng-anh-hk2.ts).
// Mỗi màn một Unit, 5 câu. Đề là câu tiếng Anh (Hổ đọc bằng giọng Anh); lời nhắc, lời khen bằng tiếng Việt.
// Câu sinh ngẫu nhiên lúc bé bấm vào màn (chỉ chạy ở trình duyệt).
//
// Ba bậc (khung tự lên bậc khi bé được 3 sao):
//   1 Dễ  — 2–3 lựa chọn, từ quen của Unit, câu ngắn, Hổ đọc chậm; đếm số nhỏ.
//   2 Vừa — 3–4 lựa chọn, đủ mẫu câu của Unit (He's / She's…), hai lệnh trong một câu (Unit 15).
//   3 Khó — câu đầy đủ, dài hơn; lựa chọn nhiễu gần âm / gần nghĩa (mouse–mother, pen–pencil, tiger–turtle–truck…);
//           ôn từ các Unit trước của kỳ 2; đếm số lớn hơn (six–ten), gợi ý chữ số hiện muộn hơn.
// Mỗi câu có `maCau` ghi đúng nội dung (không kể thứ tự lựa chọn) để khung không hỏi lại câu vừa gặp.

import type { Bac, CauChung, ThongTinMan } from '../_khung/KhungTroChoi';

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

/** Một mẩu lời đọc: tiếng Anh hoặc tiếng Việt. speed < 1 = đọc chậm (bậc Dễ). */
export type Doan = { text: string; lang: 'en' | 'vi'; speed?: number };

/** Mọi câu: đề (hiện trong bong bóng), lời đọc đề, câu tiếng Anh để nghe chậm, bậc. */
type Chung = CauChung & { doc: Doan[]; en: string; bac: Bac; maCau: string };

/* ─────────── kiểu câu từng màn ─────────── */

export type Vat9 = 'clock' | 'mop' | 'pot' | 'lock';
export type CauKe = Chung & {
  loai: 'u9-clocks';
  hoi: Vat9;
  /** Đồ trên kệ theo thứ tự ô: nửa đầu kệ trên, nửa sau kệ dưới (10 hoặc 12 ô). null = ô trống. */
  ke: (Vat9 | null)[];
  dung: number;
  chon: number[];
};

/** Unit 10 + ôn Unit 9 (bậc Khó). */
export type Vat10 = 'monkey' | 'mouse' | 'mango' | 'mother' | 'horse' | 'clock' | 'lock' | 'mop' | 'pot';
export type CauSoThu = Chung & { loai: 'u10-monkey'; dung: Vat10; the: Vat10[] };

/** Unit 11 + ôn Unit 9, 10 (bậc Khó). */
export type Tu11 =
  | 'bus' | 'truck' | 'sun' | 'running'
  | 'clock' | 'lock' | 'mop' | 'pot'
  | 'monkey' | 'mouse' | 'mango' | 'horse' | 'mother';
export type CauChu = Chung & {
  loai: 'u11-bus';
  tu: Tu11;
  /** Vị trí chữ bị che trong từ. */
  che: number;
  chon: string[];
};

export type Vat12 = 'lake' | 'leaf1' | 'leaf2' | 'lemons' | 'duck' | 'fish' | 'sun' | 'bird' | 'frog' | 'ball';
/** chiMot: chỉ tìm thứ Hổ nói (bậc Khó); không có thì tìm mọi thứ chữ L. */
export type CauHo = Chung & { loai: 'u12-lemons'; co: Vat12[]; chiMot?: 'lake' | 'leaf' | 'lemons' };

export type Mon13 = 'noodles' | 'nuts' | 'bananas' | 'chips' | 'mango';
/** dung: 1 món, hoặc 2 món ở bậc Khó ("I like noodles and nuts."). */
export type CauKhay = Chung & { loai: 'u13-noodles'; dung: Mon13[]; khay: Mon13[] };

export type Do14 = 'teddy bear' | 'top' | 'tiger' | 'turtle' | 'ball' | 'car' | 'bus' | 'truck' | 'monkey' | 'mouse';
export type CauCuaHang = Chung & { loai: 'u14-turtle'; dung: Do14; ke: Do14[] };

export type BoPhan = 'hand' | 'foot' | 'face' | 'hair' | 'head';
export type Cham15 = BoPhan | 'football';
/** dung: 1 chỗ (Dễ), 2 chỗ (Vừa), 3 chỗ (Khó). */
export type CauGau = Chung & { loai: 'u15-hand'; dung: Cham15[] };

export type Vat16 = 'window' | 'pen' | 'pencil' | 'book' | 'clock';
export type Do16 = Exclude<Vat16, 'window'>;
/** vat = window: đếm cửa sổ ngôi nhà. Khác: đếm đồ trên bàn học (luoi), có thể lẫn đồ khác ở bậc Khó. */
export type CauNha = Chung & { loai: 'u16-windows'; vat: Vat16; so: number; chon: number[]; luoi?: Do16[] };

export type Cau = CauKe | CauSoThu | CauChu | CauHo | CauKhay | CauCuaHang | CauGau | CauNha;

/* ─────────── tiện ích ─────────── */

const rand = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const tron = <T,>(xs: readonly T[]): T[] => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const mot = <T,>(xs: readonly T[]): T => xs[Math.floor(Math.random() * xs.length)];
/** Lời đọc tiếng Anh; bậc Dễ đọc chậm hơn một chút. */
const en = (text: string, bac: Bac = 2): Doan[] => [bac === 1 ? { text, lang: 'en', speed: 0.75 } : { text, lang: 'en' }];
const sx = <T,>(xs: readonly T[]) => [...xs].map(String).sort().join(',');

/** Lấy 5 câu khác nội dung (theo maCau) từ hàm sinh ngẫu nhiên. */
function namCau<C extends { maCau: string }>(tao: (i: number) => C, so = 5): C[] {
  const out: C[] = [];
  const co = new Set<string>();
  for (let thu = 0; out.length < so && thu < 400; thu++) {
    const c = tao(out.length);
    if (co.has(c.maCau)) continue;
    co.add(c.maCau);
    out.push(c);
  }
  return out;
}

export const SO_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
export const SO_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
export const hoa = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** k lựa chọn số quanh đáp án (gần nhất trước), trong khoảng [lo, hi], xếp tăng dần. */
function soGan(n: number, k: number, lo: number, hi: number): number[] {
  const ds = new Set([n]);
  for (const d of [1, 2, 3, 4]) {
    for (const x of tron([n - d, n + d])) if (x >= lo && x <= hi && ds.size < k) ds.add(x);
  }
  return [...ds].sort((a, b) => a - b);
}

/* ─────────── 1. Unit 9 — How many clocks? ─────────── */

export const TEN9: Record<Vat9, { so: string; nhieu: string; vi: string }> = {
  clock: { so: 'clock', nhieu: 'clocks', vi: 'đồng hồ' },
  mop: { so: 'mop', nhieu: 'mops', vi: 'cây lau nhà' },
  pot: { so: 'pot', nhieu: 'pots', vi: 'cái nồi' },
  lock: { so: 'lock', nhieu: 'locks', vi: 'ổ khoá' },
};
const VAT9: Vat9[] = ['clock', 'mop', 'pot', 'lock'];

// Dễ: đếm 1–3, 2 thẻ số, ít đồ lẫn. Vừa: đếm 1–5, 3 thẻ. Khó: kệ 12 ô, đếm 5–9, 4 thẻ số liền nhau, đủ 4 loại đồ.
function raKe(bac: Bac): CauKe[] {
  const [lo, hi] = bac === 1 ? [1, 3] : bac === 2 ? [1, 5] : [5, 9];
  const soO = bac === 3 ? 12 : 10;
  return namCau((i) => {
    const vat = i === 0 ? 'clock' : mot(VAT9);
    const n = rand(lo, hi);
    const khac = tron(VAT9.filter((v) => v !== vat)).slice(0, bac === 1 ? 1 : bac === 2 ? rand(2, 3) : 3);
    const ds: Vat9[] = Array(n).fill(vat);
    for (const v of khac) {
      const k = bac === 1 ? rand(1, 2) : rand(1, 2);
      for (let j = 0; j < k && ds.length < soO - 1; j++) ds.push(v);
    }
    const ke = tron<Vat9 | null>([...ds, ...Array(soO - ds.length).fill(null)]);
    const chon = bac === 1 ? [n, mot([1, 2, 3, 4].filter((x) => x !== n))].sort((a, b) => a - b) : soGan(n, bac === 2 ? 3 : 4, bac === 2 ? 1 : 3, bac === 2 ? 5 : 10);
    const t = TEN9[vat];
    const de = bac === 3 ? `How many ${t.nhieu} can you see?` : `How many ${t.nhieu}?`;
    return {
      loai: 'u9-clocks',
      bac,
      maCau: `u9:${bac}:${vat}:${n}:${chon.join(',')}`,
      hoi: vat,
      ke,
      dung: n,
      chon,
      de,
      doc: en(de, bac),
      en: de,
      goiY: [`Con chạm vào từng ${t.vi} trên kệ để đếm nhé.`, bac === 3 ? `Chỉ đếm ${t.vi}, bỏ qua đồ khác. Đếm xong con chọn thẻ đúng số.` : 'Đếm xong, con chọn thẻ có đúng số đó. Số nhỏ dưới thẻ giúp con đọc.'],
      khen: `Giỏi quá! Con đếm từng ${t.vi}, được ${SO_VI[n]} cái: ${hoa(SO_EN[n])} ${n === 1 ? t.so : t.nhieu}.`,
    };
  });
}

/* ─────────── 2. Unit 10 — There's a monkey ─────────── */

export const TEN10: Record<Vat10, { cau: string[]; vi: string; nhom: 'm' | 'o' | 'h' }> = {
  monkey: { cau: ['There’s a monkey.', 'That’s a monkey.'], vi: 'con khỉ', nhom: 'm' },
  mouse: { cau: ['That’s a mouse.', 'There’s a mouse.'], vi: 'con chuột', nhom: 'm' },
  mango: { cau: ['There’s a mango.', 'That’s a mango.'], vi: 'quả xoài', nhom: 'm' },
  mother: { cau: ['That’s my mother.'], vi: 'mẹ', nhom: 'm' },
  horse: { cau: ['There’s a horse.', 'That’s a horse.'], vi: 'con ngựa', nhom: 'h' },
  clock: { cau: ['There’s a clock.'], vi: 'đồng hồ', nhom: 'o' },
  lock: { cau: ['That’s a lock.'], vi: 'ổ khoá', nhom: 'o' },
  mop: { cau: ['There’s a mop.'], vi: 'cây lau nhà', nhom: 'o' },
  pot: { cau: ['That’s a pot.'], vi: 'cái nồi', nhom: 'o' },
};
const U10: Vat10[] = ['monkey', 'mouse', 'mango', 'mother', 'horse'];
const ON9: Vat10[] = ['clock', 'lock', 'mop', 'pot'];

// Dễ: 2 thẻ, Hổ đọc chậm. Vừa: 3 thẻ. Khó: 4 thẻ, câu "Look! …", có cả từ Unit 9, nhiễu cùng nhóm âm
// (monkey–mouse–mango–mother cùng âm m; clock–lock, mop–pot gần vần).
function raSoThu(bac: Bac): CauSoThu[] {
  return namCau((i) => {
    const pool = bac === 3 ? [...U10, ...ON9] : U10;
    const v = i === 0 && bac < 3 ? 'monkey' : mot(pool);
    let khac: Vat10[];
    if (bac === 1) khac = [mot(U10.filter((x) => x !== v))];
    else if (bac === 2) khac = tron(U10.filter((x) => x !== v)).slice(0, 2);
    else {
      const cung = pool.filter((x) => x !== v && TEN10[x].nhom === TEN10[v].nhom);
      const khacNhom = pool.filter((x) => x !== v && TEN10[x].nhom !== TEN10[v].nhom);
      const a = tron(cung).slice(0, 2);
      khac = [...a, ...tron(khacNhom).slice(0, 3 - a.length)];
    }
    const cauGoc = mot(TEN10[v].cau);
    const de = bac === 3 ? `Look! ${cauGoc}` : cauGoc;
    return {
      loai: 'u10-monkey',
      bac,
      maCau: `u10:${bac}:${de}:${sx(khac)}`,
      dung: v,
      the: tron([v, ...khac]),
      de,
      doc: en(de, bac),
      en: de,
      goiY: bac === 3
        ? ['Con nghe kỹ từ cuối câu. Nhiều từ nghe gần giống nhau đó.', 'Bấm nút con rùa, nghe chậm âm đầu và âm cuối của từ.']
        : ['Con nghe từ cuối câu, rồi tìm tranh có đúng thứ đó nhé.', 'Bấm nút con rùa để nghe chậm từng tiếng.'],
      khen: `Đúng rồi! Con nghe ra ${v}, là ${TEN10[v].vi}.`,
    };
  });
}

/* ─────────── 3. Unit 11 — Look at the bus ─────────── */

export const TEN11: Record<Tu11, { cau: string; vi: string }> = {
  bus: { cau: 'Look at the bus.', vi: 'xe buýt' },
  truck: { cau: 'Look at the truck.', vi: 'xe tải' },
  sun: { cau: 'Look at the sun.', vi: 'mặt trời' },
  running: { cau: 'He’s running.', vi: 'bạn ấy đang chạy' },
  clock: { cau: 'Look at the clock.', vi: 'đồng hồ' },
  lock: { cau: 'Look at the lock.', vi: 'ổ khoá' },
  mop: { cau: 'Look at the mop.', vi: 'cây lau nhà' },
  pot: { cau: 'Look at the pot.', vi: 'cái nồi' },
  monkey: { cau: 'There’s a monkey.', vi: 'con khỉ' },
  mouse: { cau: 'That’s a mouse.', vi: 'con chuột' },
  mango: { cau: 'There’s a mango.', vi: 'quả xoài' },
  horse: { cau: 'There’s a horse.', vi: 'con ngựa' },
  mother: { cau: 'That’s my mother.', vi: 'mẹ' },
};
const U11: Tu11[] = ['bus', 'truck', 'sun', 'running'];
const ON11: Tu11[] = ['clock', 'lock', 'mop', 'pot', 'monkey', 'mouse', 'mango', 'horse', 'mother'];
/** Chữ nghe / nhìn gần giống — nhiễu ở bậc Khó (không lấy chữ đọc y hệt trong từ). */
const GAN: Record<string, string[]> = {
  a: ['e', 'o', 'u'], e: ['a', 'i', 'o'], i: ['e', 'a', 'y'], o: ['a', 'u', 'e'], u: ['a', 'o', 'e'], y: ['i', 'e', 'u'],
  b: ['d', 'p', 'h'], d: ['b', 'p', 't'], p: ['b', 'd', 'q'], m: ['n', 'w', 'h'], n: ['m', 'h', 'r'], h: ['n', 'k', 'b'],
  // c / k không làm nhiễu cho nhau: trong clock, truck… đọc giống hệt, bé không thể nghe ra.
  c: ['e', 'o', 's'], k: ['h', 'x', 'l'], s: ['c', 'z', 'x'], t: ['d', 'f', 'l'], r: ['n', 'l', 'v'], l: ['t', 'i', 'r'],
  g: ['q', 'j', 'y'],
};
const XA = ['a', 'o', 'e', 'i', 'm', 't', 'n', 'd', 'k', 'c', 'p', 's'];
/** Từ điền sai mà đọc lên giống hệt / gần như giống từ đúng (hoặc là từ khác hợp tranh): không dùng làm nhiễu.
 *  mothar / mothir / mothor: âm cuối -er đọc nhẹ, nghe như mother. */
const DOC_GIONG = [
  'moose', 'son', 'horce', 'mouce', 'muther', 'munkey', 'monkee', 'monkei', 'runnyng',
  'mothar', 'mothir', 'mothor', 'mothur',
];

// Dễ: chỉ che chữ u (âm chung của bài), chữ đầu hoặc chữ cuối của 4 từ Unit 11, 2 lựa chọn khác hẳn.
// Vừa: che bất kỳ chữ nào của 4 từ Unit 11, 3 lựa chọn.
// Khó: thêm từ Unit 9–10 (clock, mop, monkey, mother…), 4 lựa chọn gần âm / gần hình (b–d–p, m–n, u–a–o).
function raChu(bac: Bac): CauChu[] {
  return namCau(() => {
    const tu = bac === 3 ? mot([...U11, ...ON11, ...ON11]) : mot(U11);
    const viTri = tu.split('').map((_, j) => j);
    const che = bac === 1 ? mot([0, tu.indexOf('u'), tu.length - 1]) : mot(viTri);
    const dung = tu[che];
    let nhieu: string[];
    /** Chữ nhiễu không được tạo ra từ khác cũng hợp tranh / đọc giống hệt (mouse → moose, sun → son,
     *  horse → horce, mother → muther, monkey → munkey / monkee, running → runnyng), và c / k không thay nhau. */
    const cam = (x: string) =>
      DOC_GIONG.includes(tu.slice(0, che) + x + tu.slice(che + 1)) || (dung === 'c' && x === 'k') || (dung === 'k' && x === 'c');
    const g = (GAN[dung] ?? []).filter((x) => x !== dung && !cam(x));
    if (bac === 1) nhieu = [mot(XA.filter((x) => x !== dung && !cam(x) && !(GAN[dung] ?? []).slice(0, 1).includes(x)))];
    else if (bac === 2) nhieu = tron(XA.filter((x) => x !== dung && !cam(x))).slice(0, 2);
    else nhieu = [...g, ...tron(XA.filter((x) => x !== dung && !g.includes(x) && !cam(x)))].slice(0, 3);
    // Bong bóng chỉ hiện từ đã che chữ (đọc được cả từ thì lộ đáp án); Hổ vẫn đọc đủ câu.
    const cauDu = TEN11[tu].cau;
    const de = cauDu.replace(tu, tu.slice(0, che) + '_' + tu.slice(che + 1));
    return {
      loai: 'u11-bus',
      bac,
      maCau: `u11:${bac}:${tu}:${che}:${sx(nhieu)}`,
      tu,
      che,
      chon: tron([dung, ...nhieu]),
      de,
      doc: en(cauDu, bac),
      en: cauDu,
      goiY: [
        'Con bấm nút con rùa, nghe thật chậm từng âm của từ nhé.',
        bac === 3 ? `${g.length ? `Chữ ${dung} với chữ ${g[0]} dễ nhầm lắm. ` : ''}Nhìn tranh ${TEN11[tu].vi}, thử từng chữ rồi đọc lên.` : `Nhìn tranh ${TEN11[tu].vi}, thử từng chữ vào ô trống rồi đọc lên.`,
      ],
      khen: `Giỏi quá! Con điền chữ ${dung.toUpperCase()} là đủ từ ${tu} rồi.`,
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
const NHIEU12: Vat12[] = ['duck', 'fish', 'sun', 'bird', 'frog', 'ball'];
const BO_L: Vat12[][] = [['lemons'], ['leaf1'], ['lemons', 'leaf1'], ['leaf1', 'leaf2'], ['lemons', 'leaf2'], ['lemons', 'leaf1', 'leaf2']];
/** Mã nội dung của cảnh: số lá / có chanh + các thứ khác (vị trí lá không tính). */
const maCanh = (co: Vat12[]) => sx(co.map((v) => (v === 'leaf2' ? 'leaf1' : v)));

function cauTimL(bac: Bac, L: Vat12[], soNhieu: number): CauHo {
  const co: Vat12[] = ['lake', ...L, ...tron(NHIEU12).slice(0, soNhieu)];
  return {
    loai: 'u12-lemons',
    bac,
    maCau: `u12:${bac}:L:${maCanh(co)}`,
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
}

// Dễ: 2–3 thứ chữ L, chỉ 2 thứ khác lẫn vào. Vừa: 3–4 thứ chữ L, 3 thứ khác.
// Khó: nghe "Look at the leaf." và chỉ chạm đúng thứ đó — lake / leaf / lemons cùng âm đầu nên dễ nhầm; hoặc tìm chữ L giữa 5 thứ khác.
function raHo(bac: Bac): CauHo[] {
  if (bac === 1) return namCau(() => cauTimL(1, mot(BO_L.slice(0, 5)), 2));
  if (bac === 2) return namCau(() => cauTimL(2, mot(BO_L.slice(2)), 3));
  return namCau((i) => {
    if (i >= 3) return cauTimL(3, mot(BO_L), 5);
    const chiMot = mot(['lake', 'leaf', 'lemons'] as const);
    // "Look at the leaf." (số ít) thì cảnh chỉ có MỘT chiếc lá — hai lá mà bắt chạm đủ cả hai là không khớp câu.
    const L: Vat12[] = chiMot === 'leaf'
      ? mot([['lemons', 'leaf1'], ['lemons', 'leaf2']])
      : mot([['lemons', 'leaf1'], ['lemons', 'leaf1', 'leaf2'], ['lemons', 'leaf2']]);
    const co: Vat12[] = ['lake', ...L, ...tron(NHIEU12).slice(0, 3)];
    const de = `Look at the ${chiMot}.`;
    const vi = chiMot === 'lake' ? 'hồ nước' : chiMot === 'leaf' ? 'chiếc lá' : 'quả chanh';
    return {
      loai: 'u12-lemons',
      bac,
      maCau: `u12:3:mot:${chiMot}:${maCanh(co)}`,
      co,
      chiMot,
      de,
      doc: en(de),
      en: de,
      goiY: ['Con nghe từ cuối câu: lake, leaf hay lemons? Chỉ chạm thứ đó thôi.', 'Lake là hồ nước, leaf là chiếc lá, lemons là quả chanh.'],
      khen: `Giỏi quá! Con nghe ra ${chiMot}, là ${vi}.`,
    };
  });
}

/* ─────────── 5. Unit 13 — I like noodles ─────────── */

export const TEN13: Record<Mon13, { vi: string; mot: string; nhieu: string }> = {
  noodles: { vi: 'mì', mot: 'noodles', nhieu: 'noodles' },
  nuts: { vi: 'hạt lạc', mot: 'nuts', nhieu: 'nuts' },
  bananas: { vi: 'chuối', mot: 'bananas', nhieu: 'bananas' },
  chips: { vi: 'khoai tây chiên', mot: 'chips', nhieu: 'chips' },
  mango: { vi: 'xoài', mot: 'a mango', nhieu: 'mangoes' },
};
const MON4: Mon13[] = ['noodles', 'nuts', 'bananas', 'chips'];
const MON5: Mon13[] = [...MON4, 'mango'];
const AI = [
  { en: 'I like', vi: 'Bạn nhỏ thích' },
  { en: 'He’s having', vi: 'Bạn trai đang ăn' },
  { en: 'She’s having', vi: 'Bạn gái đang ăn' },
];
const tenMon = (m: Mon13, ai: string) => (ai === 'I like' ? TEN13[m].nhieu : TEN13[m].mot);

// Dễ: khay 2–3 món, chỉ "I like …", Hổ đọc chậm. Vừa: khay 4 món, đủ "I like / He's having / She's having".
// Khó: khay 5 món (thêm mango của Unit 10), câu có HAI món ("I like noodles and nuts.") — chạm cả hai;
// noodles / nuts cùng âm đầu n nên phải nghe hết từ.
function raKhay(bac: Bac): CauKhay[] {
  return namCau((i) => {
    let dung: Mon13[];
    let khay: Mon13[];
    let ai = AI[0];
    if (bac === 1) {
      dung = [i === 0 ? 'noodles' : mot(MON4)];
      khay = [dung[0], ...tron(MON4.filter((m) => m !== dung[0])).slice(0, rand(1, 2))];
    } else if (bac === 2) {
      dung = [i === 0 ? 'noodles' : mot(MON4)];
      ai = mot(AI);
      khay = [dung[0], ...tron(MON5.filter((m) => m !== dung[0])).slice(0, 3)];
    } else {
      ai = mot(AI);
      dung = i === 4 ? [mot(MON5)] : tron(MON5).slice(0, 2);
      khay = [...MON5];
    }
    const de = `${ai.en} ${dung.map((m) => tenMon(m, ai.en)).join(' and ')}.`;
    return {
      loai: 'u13-noodles',
      bac,
      maCau: `u13:${bac}:${ai.en}:${sx(dung)}:${sx(khay)}`,
      dung,
      khay: tron(khay),
      de,
      doc: en(de, bac),
      en: de,
      goiY: dung.length > 1
        ? ['Câu có hai món, nối bằng chữ and. Con chạm đủ cả hai món nhé.', 'Bấm nút con rùa, nghe chậm tên từng món.']
        : ['Con nghe từ cuối câu là tên món ăn, rồi chạm món đó trên khay.', 'Bấm nút con rùa để nghe chậm nhé.'],
      khen: dung.length > 1
        ? `Đúng rồi! ${ai.vi} ${TEN13[dung[0]].vi} và ${TEN13[dung[1]].vi}.`
        : `Đúng rồi! ${ai.vi} ${TEN13[dung[0]].vi}: ${tenMon(dung[0], ai.en)}.`,
    };
  });
}

/* ─────────── 6. Unit 14 — I can see a turtle ─────────── */

export const TEN14: Record<Do14, { vi: string; nhom: string }> = {
  'teddy bear': { vi: 'gấu bông', nhom: 't' },
  top: { vi: 'con quay', nhom: 't' },
  tiger: { vi: 'con hổ', nhom: 't' },
  turtle: { vi: 'con rùa', nhom: 't' },
  ball: { vi: 'quả bóng', nhom: 'b' },
  car: { vi: 'ô tô', nhom: 'c' },
  bus: { vi: 'xe buýt', nhom: 'b' },
  truck: { vi: 'xe tải', nhom: 't' },
  monkey: { vi: 'con khỉ', nhom: 'm' },
  mouse: { vi: 'con chuột', nhom: 'm' },
};
const T14: Do14[] = ['teddy bear', 'top', 'tiger', 'turtle'];
const ON14: Do14[] = ['bus', 'truck', 'monkey', 'mouse'];

// Dễ: kệ 3 món, nhiều nhất 1 món chữ T khác đáp án. Vừa: kệ 6 món (đủ 4 món chữ T + 2 đồ chơi khác).
// Khó: câu "Look! I can see a …", đáp án có cả đồ chơi ôn Unit 10–11 (bus, truck, monkey, mouse);
// kệ luôn có món cùng âm đầu với đáp án (turtle–tiger–truck, bus–ball, monkey–mouse).
function raCuaHang(bac: Bac): CauCuaHang[] {
  return namCau((i) => {
    let d: Do14;
    let ke: Do14[];
    if (bac === 1) {
      d = i === 0 ? 'turtle' : mot(T14);
      const T = tron(T14.filter((x) => x !== d)).slice(0, rand(0, 1));
      ke = [d, ...T, ...tron<Do14>(['ball', 'car']).slice(0, 2 - T.length)];
    } else if (bac === 2) {
      d = i === 0 ? 'turtle' : mot(T14);
      ke = [...T14, ...tron<Do14>(['ball', 'car', 'bus', 'truck']).slice(0, 2)];
    } else {
      const pool = [...T14, ...ON14, 'ball', 'car'] as Do14[];
      d = mot([...T14, ...ON14]);
      const cung = tron(pool.filter((x) => x !== d && TEN14[x].nhom === TEN14[d].nhom)).slice(0, 3);
      const con = tron(pool.filter((x) => x !== d && !cung.includes(x))).slice(0, 5 - cung.length);
      ke = [d, ...cung, ...con];
    }
    const de = bac === 3 ? `Look! I can see a ${d}.` : `I can see a ${d}.`;
    return {
      loai: 'u14-turtle',
      bac,
      maCau: `u14:${bac}:${d}:${sx(ke)}`,
      dung: d,
      ke: tron(ke),
      de,
      doc: en(de, bac),
      en: de,
      goiY: bac === 3
        ? ['Nhiều đồ chơi có tên bắt đầu giống nhau. Con nghe hết từ cuối câu nhé.', 'Bấm nút con rùa, nghe chậm từng tiếng.']
        : ['Con nghe từ cuối câu, rồi tìm đồ chơi đó trên kệ.', 'Bấm nút con rùa để nghe chậm từng tiếng nhé.'],
      khen: `Con tìm thấy ${TEN14[d].vi} rồi: ${d}! Giỏi quá!`,
    };
  });
}

/* ─────────── 7. Unit 15 — Point to your hand ─────────── */

export const TEN15: Record<Cham15, { vi: string }> = {
  hand: { vi: 'bàn tay' },
  foot: { vi: 'bàn chân' },
  face: { vi: 'khuôn mặt' },
  hair: { vi: 'mái tóc' },
  head: { vi: 'cái đầu' },
  football: { vi: 'quả bóng đá' },
};
const CHAM15: Cham15[] = ['hand', 'foot', 'face', 'hair', 'head', 'football'];
const cua = (c: Cham15) => (c === 'football' ? 'the football' : `your ${c}`);
/** head đi cùng face / hair thì chạm mặt cũng tính là đầu → không ghép chung. */
const ghepDuoc = (ds: Cham15[]) => !(ds.includes('head') && (ds.includes('face') || ds.includes('hair')));
function toHop(k: number): Cham15[][] {
  const out: Cham15[][] = [];
  const di = (tu: number, cur: Cham15[]) => {
    if (cur.length === k) { if (ghepDuoc(cur)) out.push(cur); return; }
    for (let j = tu; j < CHAM15.length; j++) di(j + 1, [...cur, CHAM15[j]]);
  };
  di(0, []);
  return out;
}
const CAP15 = toHop(2);
const BA15 = toHop(3);

function cauMot15(c: Cham15): string[] {
  const it = c === 'hair' || c === 'head' || c === 'face' ? `It’s my ${c}.` : `It’s a ${c}.`;
  return [c === 'football' ? 'Point to the football.' : `Point to your ${c}.`, it, c === 'football' ? 'Look at the football.' : `Look at my ${c}.`];
}

// Dễ: một lệnh, một chỗ ("Point to your hand." / "It's a foot." / "Look at my face."), Hổ đọc chậm.
// Vừa: một câu có hai chỗ ("Point to your hand and your foot."). Khó: ba chỗ trong một câu dài, phải nhớ đủ.
function raGau(bac: Bac): CauGau[] {
  return namCau((i) => {
    let dung: Cham15[];
    let de: string;
    if (bac === 1) {
      dung = [i === 0 ? 'hand' : mot(CHAM15)];
      de = mot(cauMot15(dung[0]));
    } else if (bac === 2) {
      dung = tron(mot(CAP15));
      de = `Point to ${cua(dung[0])} and ${cua(dung[1])}.`;
    } else {
      dung = tron(mot(BA15));
      de = `Point to ${cua(dung[0])}, ${cua(dung[1])} and ${cua(dung[2])}.`;
    }
    const vi = dung.map((c) => TEN15[c].vi);
    return {
      loai: 'u15-hand',
      bac,
      maCau: bac === 1 ? `u15:1:${de}` : `u15:${bac}:${sx(dung)}`,
      dung,
      de,
      doc: en(de, bac),
      en: de,
      goiY: dung.length > 1
        ? [`Câu có ${dung.length === 2 ? 'hai' : 'ba'} chỗ. Con nghe tên từng chỗ trong câu rồi chạm đủ nhé.`, 'Bấm nút con rùa nghe chậm. Con thử chỉ lên người mình trước.']
        : ['Con nghe từ cuối câu, rồi chạm đúng chỗ đó trên bạn gấu.', 'Con thử chỉ vào người mình trước, rồi chạm lên bạn gấu nhé.'],
      khen: dung.length > 1 ? `Đúng rồi! Con chạm đủ: ${vi.join(', ')}.` : `Đúng rồi! Đó là ${vi[0]}. ${dung[0] === 'football' ? 'Con giỏi quá!' : `Con chỉ vào ${vi[0]} của mình nữa nhé!`}`,
    };
  });
}

/* ─────────── 8. Unit 16 — How many windows? ─────────── */

export const TEN16: Record<Vat16, { nhieu: string; vi: string }> = {
  window: { nhieu: 'windows', vi: 'cửa sổ' },
  pen: { nhieu: 'pens', vi: 'bút mực' },
  pencil: { nhieu: 'pencils', vi: 'bút chì' },
  book: { nhieu: 'books', vi: 'quyển sách' },
  clock: { nhieu: 'clocks', vi: 'đồng hồ' },
};
/** Đồ lẫn gần nghĩa nhất: pen lẫn pencil… */
const LAN16: Record<Do16, Do16[]> = { pen: ['pencil', 'book'], pencil: ['pen', 'book'], book: ['pen', 'pencil'], clock: ['book', 'pen'] };

// Dễ: đếm cửa sổ (six–ten), 2 thẻ số. Vừa: cửa sổ hoặc bút, sách, bút chì (Unit 16), 3 thẻ số liền nhau.
// Khó: 4 thẻ số; bàn học lẫn đồ gần nghĩa (đếm pencils khi có cả pens) hoặc ôn clocks (Unit 9); chữ số gợi ý hiện muộn hơn.
function raNha(bac: Bac): CauNha[] {
  return namCau((i) => {
    const n = rand(6, 10);
    const vat: Vat16 = bac === 1 || i === 0 ? 'window' : bac === 2 ? mot(['window', 'pen', 'pencil', 'book'] as const) : mot(['window', 'pen', 'pencil', 'book', 'clock'] as const);
    const chon = bac === 1 ? [n, mot([6, 7, 8, 9, 10].filter((x) => x !== n))].sort((a, b) => a - b) : soGan(n, bac === 2 ? 3 : 4, 5, 10);
    let luoi: Do16[] | undefined;
    let lan = '';
    if (vat !== 'window') {
      const ds: Do16[] = Array(n).fill(vat);
      if (bac === 3) {
        const [a, b] = LAN16[vat];
        const ka = rand(2, 3);
        const kb = rand(0, 2);
        lan = `${a}${ka}${b}${kb}`;
        for (let j = 0; j < ka; j++) ds.push(a);
        for (let j = 0; j < kb; j++) ds.push(b);
      }
      luoi = tron(ds);
    }
    const t = TEN16[vat];
    const de = bac === 1 ? `How many ${t.nhieu}?` : `How many ${t.nhieu} can you see?`;
    return {
      loai: 'u16-windows',
      bac,
      maCau: `u16:${bac}:${vat}:${n}:${lan}:${chon.join(',')}`,
      vat,
      so: n,
      chon,
      luoi,
      de,
      doc: en(de, bac),
      en: de,
      goiY: [
        vat === 'window' ? 'Con chạm vào từng cửa sổ để đếm, cửa sổ nào đếm rồi sẽ sáng đèn.' : `Con chạm vào từng ${t.vi} để đếm${bac === 3 ? `, chỉ đếm ${t.vi} thôi` : ''}.`,
        bac === 3 ? 'Đếm xong, con chọn thẻ có đúng số đó. Six, seven, eight, nine, ten.' : 'Đếm xong, con chọn thẻ có đúng số đó. Số nhỏ dưới thẻ giúp con đọc.',
      ],
      khen: `Giỏi quá! Con đếm được ${SO_VI[n]} ${t.vi}: ${hoa(SO_EN[n])} ${t.nhieu}.`,
    };
  });
}

/* ─────────── chung ─────────── */

export function raCau(ma: string, bac: Bac = 1): Cau[] {
  switch (ma as MaMan) {
    case 'u9-clocks': return raKe(bac);
    case 'u10-monkey': return raSoThu(bac);
    case 'u11-bus': return raChu(bac);
    case 'u12-lemons': return raHo(bac);
    case 'u13-noodles': return raKhay(bac);
    case 'u14-turtle': return raCuaHang(bac);
    case 'u15-hand': return raGau(bac);
    case 'u16-windows': return raNha(bac);
    default: return [];
  }
}
