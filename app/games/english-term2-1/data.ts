// Tiếng Anh 1 kỳ 2 — sách Global Success 1, Unit 9–16 (từ và mẫu câu lấy từ app/thi-lop-1/de-tieng-anh-hk2.ts).
// Mỗi màn một Unit, 5 câu. Đề là câu tiếng Anh (Hổ đọc bằng giọng Anh); lời nhắc, lời khen bằng tiếng Việt.
// Câu sinh ngẫu nhiên lúc bé bấm vào màn (chỉ chạy ở trình duyệt).
//
// Ba bậc (màn mới mở ở bậc Vừa; bậc Dễ chỉ dùng khi bé làm kém 2 lượt liền):
//   1 Dễ  — 3 lựa chọn, từ của Unit, đủ mẫu câu (He's / She's…), Hổ đọc chậm; hai chỗ trong một lệnh (Unit 15).
//   2 Vừa — 4 lựa chọn, nhiễu gần âm / gần nghĩa (mouse–mother, pen–pencil, tiger–turtle–truck…), ôn từ các Unit trước;
//           câu hai món / ba chỗ; chữ số gợi ý dưới thẻ hiện muộn hơn.
//   3 Khó — bong bóng che từ khoá (bé phải nghe, không đọc chữ được), nhiễu gần nhất, câu dài hơn (bốn chỗ, hai món),
//           kệ/bàn lẫn nhiều đồ hơn, đếm tới ten; thẻ số chỉ có chữ tiếng Anh.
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
/** Che từ khoá trong câu (bậc Khó): bong bóng chỉ hiện "___", bé phải nghe Hổ đọc. */
const an = (cau: string, tu: string) => cau.replace(tu, '___');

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

// Dễ (bậc lùi về): kệ 10 ô, đếm 1–5, 3 thẻ số, 2–3 loại đồ khác lẫn vào.
// Vừa: kệ 12 ô, đếm 3–8, 4 thẻ số liền nhau, đủ 4 loại đồ; chữ số nhỏ dưới thẻ chỉ hiện sau 2 lần sai.
// Khó: kệ 12 ô gần kín, đếm 6–10, 4 thẻ liền nhau, đồ khác 2–3 cái mỗi loại; thẻ chỉ có chữ tiếng Anh
//      (chữ số không hiện, chỉ khi Hổ tự chỉ ra đáp án).
function raKe(bac: Bac): CauKe[] {
  const [lo, hi] = bac === 1 ? [1, 5] : bac === 2 ? [3, 8] : [6, 10];
  const soO = bac === 1 ? 10 : 12;
  return namCau(() => {
    const vat = mot(VAT9);
    const n = rand(lo, hi);
    const khac = tron(VAT9.filter((v) => v !== vat)).slice(0, bac === 1 ? rand(2, 3) : 3);
    const ds: Vat9[] = Array(n).fill(vat);
    // Bậc Khó được xếp kín kệ; bậc khác chừa ít nhất một ô trống.
    const toiDa = bac === 3 ? soO : soO - 1;
    for (const v of khac) {
      const k = bac === 3 ? rand(2, 3) : rand(1, 2);
      for (let j = 0; j < k && ds.length < toiDa; j++) ds.push(v);
    }
    const ke = tron<Vat9 | null>([...ds, ...Array(soO - ds.length).fill(null)]);
    const chon = bac === 1 ? soGan(n, 3, 1, 6) : soGan(n, 4, bac === 2 ? 1 : 4, 10);
    const t = TEN9[vat];
    const de = bac === 1 ? `How many ${t.nhieu}?` : `How many ${t.nhieu} can you see?`;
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
      goiY: [
        bac === 1 ? `Con chạm vào từng ${t.vi} trên kệ để đếm nhé.` : `Chỉ đếm ${t.vi}, bỏ qua đồ khác. Con chạm từng cái để đếm nhé.`,
        bac === 3
          ? 'Đếm bằng tiếng Anh: one, two, three… đến cái cuối cùng, rồi con chọn thẻ có đúng số đó.'
          : 'Đếm xong, con chọn thẻ có đúng số đó. Số nhỏ dưới thẻ giúp con đọc.',
      ],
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

// Dễ (bậc lùi về): 3 thẻ từ Unit 10, Hổ đọc chậm.
// Vừa: 4 thẻ, có cả từ Unit 9; luôn có 2 thẻ cùng nhóm âm với đáp án (monkey–mouse–mango–mother; clock–lock–mop–pot).
// Khó: 4 thẻ, 3 thẻ nhiễu cùng nhóm âm nếu có; câu "Look! …" và bong bóng che cả cụm cuối ("Look! That’s ___.")
//      nên bé phải NGHE ra từ, không đọc chữ được.
function raSoThu(bac: Bac): CauSoThu[] {
  return namCau(() => {
    const pool = bac === 1 ? U10 : [...U10, ...ON9];
    const v = mot(pool);
    let khac: Vat10[];
    if (bac === 1) khac = tron(U10.filter((x) => x !== v)).slice(0, 2);
    else {
      const cung = pool.filter((x) => x !== v && TEN10[x].nhom === TEN10[v].nhom);
      const khacNhom = pool.filter((x) => x !== v && TEN10[x].nhom !== TEN10[v].nhom);
      const a = tron(cung).slice(0, bac === 2 ? 2 : 3);
      khac = [...a, ...tron(khacNhom).slice(0, 3 - a.length)];
    }
    const cauGoc = mot(TEN10[v].cau);
    const cauDu = bac === 3 ? `Look! ${cauGoc}` : cauGoc;
    // Che cả cụm "a monkey" / "my mother": để "my" lại thì lộ ngay đáp án mother.
    const de = bac === 3 ? an(cauDu, v === 'mother' ? 'my mother' : `a ${v}`) : cauDu;
    return {
      loai: 'u10-monkey',
      bac,
      maCau: `u10:${bac}:${cauDu}:${sx(khac)}`,
      dung: v,
      the: tron([v, ...khac]),
      de,
      doc: en(cauDu, bac),
      en: cauDu,
      goiY: bac === 1
        ? ['Con nghe từ cuối câu, rồi tìm tranh có đúng thứ đó nhé.', 'Bấm nút con rùa để nghe chậm từng tiếng.']
        : ['Con nghe kỹ từ cuối câu. Nhiều từ nghe gần giống nhau đó.', 'Bấm nút con rùa, nghe chậm âm đầu và âm cuối của từ.'],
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
  // s → z đọc gần như nhau (mouze, horze, buz); monkay nghe như monkey; pus là từ không hay cho bé;
  // look / clook lẫn với chữ Look ngay đầu câu "Look at the lock." — thành bẫy đánh đố.
  'mouze', 'horze', 'buz', 'monkay', 'pus', 'look', 'clook',
];

// Dễ (bậc lùi về): che bất kỳ chữ nào của 4 từ Unit 11, 3 lựa chọn khác hẳn nhau.
// Vừa: thêm từ Unit 9–10 (clock, mop, monkey, mother…), 4 lựa chọn, một chữ nhiễu gần âm / gần hình.
// Khó: như Vừa nhưng không che chữ đầu (chữ giữa, chữ cuối khó nghe hơn) và cả 3 chữ nhiễu đều gần âm / gần hình
//      (b–d–p, m–n, u–a–o, t–d…) nếu có.
function raChu(bac: Bac): CauChu[] {
  return namCau(() => {
    const tu = bac === 1 ? mot(U11) : mot([...U11, ...ON11, ...ON11]);
    const viTri = tu.split('').map((_, j) => j);
    const che = bac === 3 ? mot(viTri.slice(1)) : mot(viTri);
    const dung = tu[che];
    let nhieu: string[];
    /** Chữ nhiễu không được tạo ra từ khác cũng hợp tranh / đọc giống hệt (mouse → moose, sun → son,
     *  horse → horce, mother → muther, monkey → munkey / monkee, running → runnyng), và c / k không thay nhau. */
    const cam = (x: string) =>
      DOC_GIONG.includes(tu.slice(0, che) + x + tu.slice(che + 1)) || (dung === 'c' && x === 'k') || (dung === 'k' && x === 'c');
    const g = (GAN[dung] ?? []).filter((x) => x !== dung && !cam(x));
    const xa = (bo: string[]) => tron(XA.filter((x) => x !== dung && !bo.includes(x) && !cam(x)));
    if (bac === 1) nhieu = xa(GAN[dung] ?? []).slice(0, 2);
    else if (bac === 2) {
      const a = tron(g).slice(0, 1);
      nhieu = [...a, ...xa(g)].slice(0, 3);
    } else nhieu = [...tron(g), ...xa(g)].slice(0, 3);
    // Bong bóng chỉ hiện từ đã che chữ (đọc được cả từ thì lộ đáp án); Hổ vẫn đọc đủ câu.
    const cauDu = TEN11[tu].cau;
    const de = cauDu.replace(tu, tu.slice(0, che) + '_' + tu.slice(che + 1));
    const gan = nhieu.find((x) => g.includes(x));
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
        bac > 1 && gan ? `Chữ ${dung} với chữ ${gan} dễ nhầm lắm. Nhìn tranh ${TEN11[tu].vi}, thử từng chữ rồi đọc lên.` : `Nhìn tranh ${TEN11[tu].vi}, thử từng chữ vào ô trống rồi đọc lên.`,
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

// Dễ (bậc lùi về): 3–4 thứ chữ L, 3 thứ khác lẫn vào.
// Vừa: 3 câu tìm chữ L giữa 4–5 thứ khác + 2 câu nghe "Look at the leaf." rồi chỉ chạm đúng thứ đó
//      (lake / leaf / lemons cùng âm đầu nên dễ nhầm).
// Khó: tìm chữ L (đủ 3–4 thứ) giữa 5–6 thứ khác; câu nghe có đủ hồ, lá, chanh trong cảnh (trừ khi hỏi lá: chỉ một lá)
//      cùng 5 thứ khác, và bong bóng che từ cuối ("Look at the ___.") — bé phải nghe ra.
function cauMotL(bac: Bac, soNhieu: number): CauHo {
  const chiMot = mot(['lake', 'leaf', 'lemons'] as const);
  // "Look at the leaf." (số ít) thì cảnh chỉ có MỘT chiếc lá — hai lá mà bắt chạm đủ cả hai là không khớp câu.
  const L: Vat12[] = chiMot === 'leaf'
    ? mot([['lemons', 'leaf1'], ['lemons', 'leaf2']])
    : bac === 3 ? ['lemons', 'leaf1', 'leaf2'] : mot([['lemons', 'leaf1'], ['lemons', 'leaf1', 'leaf2'], ['lemons', 'leaf2']]);
  const co: Vat12[] = ['lake', ...L, ...tron(NHIEU12).slice(0, soNhieu)];
  const cauDu = `Look at the ${chiMot}.`;
  const de = bac === 3 ? an(cauDu, chiMot) : cauDu;
  const vi = chiMot === 'lake' ? 'hồ nước' : chiMot === 'leaf' ? 'chiếc lá' : 'quả chanh';
  return {
    loai: 'u12-lemons',
    bac,
    maCau: `u12:${bac}:mot:${chiMot}:${maCanh(co)}`,
    co,
    chiMot,
    de,
    doc: en(cauDu),
    en: cauDu,
    goiY: ['Con nghe từ cuối câu: lake, leaf hay lemons? Chỉ chạm thứ đó thôi.', 'Lake là hồ nước, leaf là chiếc lá, lemons là quả chanh.'],
    khen: `Giỏi quá! Con nghe ra ${chiMot}, là ${vi}.`,
  };
}

function raHo(bac: Bac): CauHo[] {
  if (bac === 1) return namCau(() => cauTimL(1, mot(BO_L.slice(2)), 3));
  return namCau((i) => {
    if (i === 1 || i === 3) return cauMotL(bac, bac === 2 ? 4 : 5);
    return cauTimL(bac, mot(BO_L.slice(2)), bac === 2 ? rand(4, 5) : rand(5, 6));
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

// Dễ (bậc lùi về): khay 4 món, một món, đủ "I like / He's having / She's having", Hổ đọc chậm.
// Vừa: khay 5 món (thêm mango của Unit 10); 2 câu có HAI món ("I like noodles and nuts.") — chạm cả hai.
// Khó: khay 5 món, câu nào cũng hai món, bong bóng che tên món ("I like ___ and ___.") — bé phải nghe và nhớ cả hai;
//      noodles / nuts cùng âm đầu n nên phải nghe hết từ.
function raKhay(bac: Bac): CauKhay[] {
  return namCau((i) => {
    const ai = mot(AI);
    let dung: Mon13[];
    let khay: Mon13[];
    if (bac === 1) {
      dung = [mot(MON4)];
      khay = [dung[0], ...tron(MON5.filter((m) => m !== dung[0])).slice(0, 3)];
    } else {
      dung = bac === 3 || i === 1 || i === 3 ? tron(MON5).slice(0, 2) : [mot(MON5)];
      khay = [...MON5];
    }
    const cauDu = `${ai.en} ${dung.map((m) => tenMon(m, ai.en)).join(' and ')}.`;
    const de = bac === 3 ? `${ai.en} ${dung.map(() => '___').join(' and ')}.` : cauDu;
    return {
      loai: 'u13-noodles',
      bac,
      maCau: `u13:${bac}:${ai.en}:${sx(dung)}:${sx(khay)}`,
      dung,
      khay: tron(khay),
      de,
      doc: en(cauDu, bac),
      en: cauDu,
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

// Dễ (bậc lùi về): kệ 6 món (đủ 4 món chữ T + 2 đồ chơi khác), Hổ đọc chậm.
// Vừa: đáp án có cả đồ chơi ôn Unit 10–11 (bus, truck, monkey, mouse); kệ 6 món, có 1–2 món cùng âm đầu với đáp án.
// Khó: câu "Look! I can see a …", kệ có tới 3 món cùng âm đầu (turtle–tiger–truck–top, bus–ball, monkey–mouse),
//      bong bóng che tên đồ chơi ("Look! I can see a ___.") — bé phải nghe ra.
function raCuaHang(bac: Bac): CauCuaHang[] {
  return namCau(() => {
    let d: Do14;
    let ke: Do14[];
    if (bac === 1) {
      d = mot(T14);
      ke = [...T14, ...tron<Do14>(['ball', 'car', 'bus', 'truck']).slice(0, 2)];
    } else {
      const pool = [...T14, ...ON14, 'ball', 'car'] as Do14[];
      d = mot([...T14, ...ON14]);
      const cung = tron(pool.filter((x) => x !== d && TEN14[x].nhom === TEN14[d].nhom)).slice(0, bac === 2 ? rand(1, 2) : 3);
      const con = tron(pool.filter((x) => x !== d && !cung.includes(x) && TEN14[x].nhom !== TEN14[d].nhom)).slice(0, 5 - cung.length);
      ke = [d, ...cung, ...con];
    }
    const cauDu = bac === 3 ? `Look! I can see a ${d}.` : `I can see a ${d}.`;
    const de = bac === 3 ? an(cauDu, d) : cauDu;
    return {
      loai: 'u14-turtle',
      bac,
      maCau: `u14:${bac}:${d}:${sx(ke)}`,
      dung: d,
      ke: tron(ke),
      de,
      doc: en(cauDu, bac),
      en: cauDu,
      goiY: bac === 1
        ? ['Con nghe từ cuối câu, rồi tìm đồ chơi đó trên kệ.', 'Bấm nút con rùa để nghe chậm từng tiếng nhé.']
        : ['Nhiều đồ chơi có tên bắt đầu giống nhau. Con nghe hết từ cuối câu nhé.', 'Bấm nút con rùa, nghe chậm từng tiếng.'],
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
const BON15 = toHop(4);

function cauMot15(c: Cham15): string[] {
  const it = c === 'hair' || c === 'head' || c === 'face' ? `It’s my ${c}.` : `It’s a ${c}.`;
  return [c === 'football' ? 'Point to the football.' : `Point to your ${c}.`, it, c === 'football' ? 'Look at the football.' : `Look at my ${c}.`];
}

// Dễ (bậc lùi về): 4 câu hai chỗ ("Point to your hand and your foot.") + 1 câu một chỗ, Hổ đọc chậm.
// Vừa: 2 câu hai chỗ, 3 câu ba chỗ trong một câu dài, phải nhớ đủ.
// Khó: 3 câu ba chỗ, 2 câu bốn chỗ; bong bóng che tên các chỗ ("Point to ___, ___ and ___.") — bé phải nghe và nhớ.
const SO15 = ['', 'một', 'hai', 'ba', 'bốn'];
function raGau(bac: Bac): CauGau[] {
  return namCau((i) => {
    const soCho = bac === 1 ? (i === 4 ? 1 : 2) : bac === 2 ? (i < 2 ? 2 : 3) : i < 3 ? 3 : 4;
    const dung = soCho === 1 ? [mot(CHAM15)] : tron(mot(soCho === 2 ? CAP15 : soCho === 3 ? BA15 : BON15));
    const cauDu = soCho === 1
      ? mot(cauMot15(dung[0]))
      : `Point to ${dung.slice(0, -1).map(cua).join(', ')} and ${cua(dung[dung.length - 1])}.`;
    const de = bac === 3 ? `Point to ${dung.slice(0, -1).map(() => '___').join(', ')} and ___.` : cauDu;
    const vi = dung.map((c) => TEN15[c].vi);
    return {
      loai: 'u15-hand',
      bac,
      maCau: soCho === 1 ? `u15:${bac}:${cauDu}` : `u15:${bac}:${sx(dung)}`,
      dung,
      de,
      doc: en(cauDu, bac),
      en: cauDu,
      goiY: dung.length > 1
        ? [`Câu có ${SO15[dung.length]} chỗ. Con nghe tên từng chỗ trong câu rồi chạm đủ nhé.`, 'Bấm nút con rùa nghe chậm. Con thử chỉ lên người mình trước.']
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

// Dễ (bậc lùi về): cửa sổ hoặc bút, sách, bút chì (Unit 16), đếm six–ten, 3 thẻ số liền nhau.
// Vừa: thêm đồng hồ (ôn Unit 9), 4 thẻ số; bàn học lẫn 1–2 đồ gần nghĩa (đếm pencils khi có cả pens);
//      chữ số nhỏ dưới thẻ chỉ hiện sau 2 lần sai.
// Khó: 4 thẻ số; bàn học lẫn nhiều đồ (2–3 đồ gần nghĩa + 1–2 đồ khác); thẻ chỉ có chữ tiếng Anh (chữ số không hiện).
function raNha(bac: Bac): CauNha[] {
  return namCau(() => {
    const n = rand(6, 10);
    const vat: Vat16 = bac === 1
      ? mot(['window', 'pen', 'pencil', 'book'] as const)
      : bac === 2 ? mot(['window', 'pen', 'pencil', 'book', 'clock'] as const) : mot(['window', 'pen', 'pencil', 'pencil', 'book', 'clock'] as const);
    const chon = soGan(n, bac === 1 ? 3 : 4, 5, 10);
    let luoi: Do16[] | undefined;
    let lan = '';
    if (vat !== 'window') {
      const ds: Do16[] = Array(n).fill(vat);
      if (bac > 1) {
        const [a, b] = LAN16[vat];
        const ka = bac === 2 ? rand(1, 2) : rand(2, 3);
        const kb = bac === 2 ? rand(0, 1) : rand(1, 2);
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
        vat === 'window' ? 'Con chạm vào từng cửa sổ để đếm, cửa sổ nào đếm rồi sẽ sáng đèn.' : `Con chạm vào từng ${t.vi} để đếm${bac > 1 ? `, chỉ đếm ${t.vi} thôi` : ''}.`,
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
