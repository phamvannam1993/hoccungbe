// Chủ đề 8 – Thời gian. Giờ và lịch (Toán 1 Kết nối tri thức, Bài 34–37).
// Mỗi màn là một chặng 5 câu, sinh ngẫu nhiên lúc bé bấm vào màn (chỉ chạy ở trình duyệt), theo 3 bậc:
//   1 Dễ  – một bước, 3 lựa chọn, nhiễu khác xa;
//   2 Vừa – 4 lựa chọn, nhiễu gần (giờ liền kề, đếm nhầm chiều), ngày kia / hôm kia, tháng khác;
//   3 Khó – đồng hồ chỉ có số 12, 3, 6, 9; hai bước (hôm qua → ngày mai), nhiều toa trống, đếm ngày trên lịch.
// Chỉ giờ đúng (kim dài chỉ số 12) và các ngày trong tuần — đúng phạm vi lớp 1.
// Lịch là lịch thật năm 2027 (tính bằng Date), không bịa thứ của ngày.

import type { Bac, CauChung, ThongTinMan } from '../_khung/KhungTroChoi';

export type MaMan = 'dong-ho' | 'mot-ngay' | 'to-lich' | 'tau-bay-ngay' | 'lich-thang-5';

export const MAN: ThongTinMan[] = [
  { ma: 'dong-ho', ten: 'Đồng hồ của Hổ', bai: 'Bài 34', moTa: 'Xem giờ đúng, quay kim', mau: '#9157d6' },
  { ma: 'mot-ngay', ten: 'Một ngày của Hổ', bai: 'Bài 34', moTa: 'Nối giờ với việc làm', mau: '#ff5c92' },
  { ma: 'to-lich', ten: 'Tờ lịch bóc', bai: 'Bài 35', moTa: 'Hôm qua, hôm nay, ngày mai', mau: '#e8432f' },
  { ma: 'tau-bay-ngay', ten: 'Tàu bảy ngày', bai: 'Bài 35', moTa: 'Các ngày trong tuần', mau: '#2f93ea' },
  { ma: 'lich-thang-5', ten: 'Xem lịch tháng', bai: 'Bài 36', moTa: 'Xem lịch, tìm ngày', mau: '#1fb487' },
];

/* ─────────── ngày trong tuần ─────────── */

/** Chỉ số 0 = thứ Hai … 6 = Chủ nhật. */
export const THU = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
export const THU_NGAN = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
/** Viết giữa câu: "thứ Ba", "Chủ nhật". */
export const thu = (i: number) => (i === 6 ? 'Chủ nhật' : THU[i].replace('Thứ', 'thứ'));
const m7 = (n: number) => ((n % 7) + 7) % 7;

/* ─────────── lịch thật ─────────── */

export const NAM_LICH = 2027;
/** Thứ (0 = thứ Hai) của ngày 1 trong tháng. */
export const thuNgayMot = (thang: number, nam = NAM_LICH) => m7(new Date(nam, thang - 1, 1).getDay() - 1);
export const soNgayThang = (thang: number, nam = NAM_LICH) => new Date(nam, thang, 0).getDate();
export const thuCuaNgay = (n: number, thang: number, nam = NAM_LICH) => m7(thuNgayMot(thang, nam) + n - 1);
/** Các ngày trong tháng rơi vào thứ t. */
export const ngayCuaThu = (t: number, thang: number, nam = NAM_LICH) =>
  Array.from({ length: soNgayThang(thang, nam) }, (_, i) => i + 1).filter((n) => thuCuaNgay(n, thang, nam) === t);

/* ─────────── kiểu câu ─────────── */

export type CauDongHo = CauChung & {
  loai: 'dong-ho';
  /** doc: đọc giờ; quay: kéo kim ngắn; kim-dai: giờ đúng thì kim dài chỉ số mấy. */
  kieu: 'doc' | 'quay' | 'kim-dai';
  gio: number;
  /** doc / kim-dai: các số để chọn. quay: [giờ kim ngắn lúc đầu]. */
  chon: number[];
  /** Mặt đồng hồ chỉ ghi số 12, 3, 6, 9 (bậc Khó). */
  itSo?: boolean;
};

export type Viec = { gio: number; buoi: string; viec: string; anh: string; ve: 'rang' | 'hoc' | 'an' | 'bong' | 'sach' | 'ngu' };
export const VIEC: Viec[] = [
  { gio: 6, buoi: 'sáng', viec: 'đánh răng', anh: 'co-the:tooth', ve: 'rang' },
  { gio: 7, buoi: 'sáng', viec: 'đi học', anh: 'dia-diem:school', ve: 'hoc' },
  { gio: 11, buoi: 'trưa', viec: 'ăn trưa', anh: 'do-an:rice', ve: 'an' },
  { gio: 5, buoi: 'chiều', viec: 'chơi bóng', anh: 'do-choi:ball', ve: 'bong' },
  { gio: 8, buoi: 'tối', viec: 'đọc sách', anh: 'do-dung-hoc-tap:book', ve: 'sach' },
  { gio: 9, buoi: 'tối', viec: 'đi ngủ', anh: 'do-trong-nha:bed', ve: 'ngu' },
];

/** Việc trong ngày (chỉ chữ) cho câu "đồng hồ nào chỉ giờ…" và "việc nào làm trước". `g24` để so sớm/muộn. */
export type ViecNgay = { viec: string; gio: number; buoi: 'sáng' | 'trưa' | 'chiều' | 'tối'; g24: number };
export const VIEC_NGAY: ViecNgay[] = [
  { viec: 'ngủ dậy', gio: 6, buoi: 'sáng', g24: 6 },
  { viec: 'đi học', gio: 7, buoi: 'sáng', g24: 7 },
  { viec: 'ra chơi', gio: 9, buoi: 'sáng', g24: 9 },
  { viec: 'học vẽ', gio: 10, buoi: 'sáng', g24: 10 },
  { viec: 'ăn trưa', gio: 11, buoi: 'trưa', g24: 11 },
  { viec: 'ngủ trưa', gio: 12, buoi: 'trưa', g24: 12 },
  { viec: 'đọc truyện', gio: 1, buoi: 'chiều', g24: 13 },
  { viec: 'học hát', gio: 2, buoi: 'chiều', g24: 14 },
  { viec: 'tưới cây', gio: 3, buoi: 'chiều', g24: 15 },
  { viec: 'tan học', gio: 4, buoi: 'chiều', g24: 16 },
  { viec: 'chơi bóng', gio: 5, buoi: 'chiều', g24: 17 },
  { viec: 'ăn tối', gio: 7, buoi: 'tối', g24: 19 },
  { viec: 'xem phim hoạt hình', gio: 8, buoi: 'tối', g24: 20 },
  { viec: 'đi ngủ', gio: 9, buoi: 'tối', g24: 21 },
];

export type CauMotNgay = CauChung &
  (
    | { loai: 'mot-ngay'; kieu: 'noi'; viec: Viec[]; thuTuDongHo: number[] }
    /** Chạm đồng hồ chỉ đúng giờ Hổ làm việc đó. chon: các giờ trên các đồng hồ. */
    | { loai: 'mot-ngay'; kieu: 'dong-ho-viec'; viecNgay: ViecNgay; chon: number[] }
    /** Hai việc, mỗi việc kèm một đồng hồ: việc nào Hổ làm trước (sớm hơn trong ngày)? */
    | { loai: 'mot-ngay'; kieu: 'truoc'; cap: [ViecNgay, ViecNgay]; dung: number }
  );

export type CauToLich = CauChung & {
  loai: 'to-lich';
  homNay: number;
  /** Số ngày trên tờ lịch hôm nay (5–25, không sang tháng khác). */
  ngay: number;
  /** Ngày cần tìm so với hôm nay: +1 ngày mai, -1 hôm qua, +2 ngày kia, -2 hôm kia. */
  lech: 1 | -1 | 2 | -2;
  /** Tờ lịch cho sẵn: 0 = hôm nay, -1 = hôm qua (câu hai bước ở bậc Khó). */
  goc: 0 | -1;
  /** thu: hỏi thứ; ngay: hỏi số ngày trên tờ lịch. */
  hoi: 'thu' | 'ngay';
  chon: number[];
};

export type CauTau = CauChung & {
  loai: 'tau-bay-ngay';
  kieu: 'thieu' | 'sau' | 'truoc' | 'giua';
  /** thieu: toa hỏi (có dấu ?). sau/truoc: ngày Hổ nói. giua: ngày đứng trước. */
  moc: number;
  /** thieu: mọi toa trống (gồm toa hỏi). */
  trong: number[];
  dung: number;
  chon: number[];
};

export type CauLich = CauChung & {
  loai: 'lich-thang-5';
  kieu: 'thu-may' | 'dau-tien' | 'cuoi-cung' | 'dem-thu' | 'so-ngay';
  thang: number;
  nam: number;
  /** thu-may: ngày hỏi. dau-tien / cuoi-cung / dem-thu: thứ hỏi. */
  moc: number;
  dung: number;
  chon: number[];
};

export type Cau = CauDongHo | CauMotNgay | CauToLich | CauTau | CauLich;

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
/** Đáp án + các lựa chọn nhiễu (khác nhau, đủ k cái), trộn thứ tự. */
function boChon(dung: number, nhieu: number[], k: number, du: () => number): number[] {
  const s = new Set<number>([dung]);
  for (const x of nhieu) if (s.size < k) s.add(x);
  let lan = 0;
  while (s.size < k && lan++ < 200) s.add(du());
  return tron([...s]);
}
const gio12 = (h: number) => ((h - 1 + 12) % 12) + 1;
const hoa = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Gọi `sinh` cho từng phần tử, thử lại khi trùng mã câu để 5 câu trong lượt khác nhau. */
function khongTrung<C extends CauChung, T>(cach: T[], sinh: (t: T, i: number) => C): C[] {
  const da = new Set<string>();
  return cach.map((t, i) => {
    let c = sinh(t, i);
    for (let lan = 0; lan < 40 && da.has(c.maCau ?? c.de); lan++) c = sinh(t, i);
    da.add(c.maCau ?? c.de);
    return c;
  });
}

/* ─────────── 1. Đồng hồ của Hổ ─────────── */

function cauDoc(h: number, k: number, gan: boolean, itSo: boolean): CauDongHo {
  // Nhiễu: đọc theo kim dài (12 giờ), kim đối diện, giờ liền kề (bậc cao).
  const nhieu = gan ? [gio12(h + 1), gio12(h - 1), h === 12 ? 6 : 12] : [h === 12 ? 6 : 12, gio12(h + 6), gio12(h + 3)];
  return {
    loai: 'dong-ho', kieu: 'doc', gio: h, itSo,
    chon: boChon(h, tron(nhieu), k, () => rand(1, 12)),
    de: itSo ? 'Đồng hồ này chỉ ghi vài số. Đồng hồ chỉ mấy giờ?' : 'Đồng hồ chỉ mấy giờ?',
    goiY: itSo
      ? ['Nhìn kim ngắn màu hồng. Đếm từ số 12 theo chiều kim đồng hồ: 1, 2, 3…', 'Số 3 ở bên phải, số 6 ở dưới, số 9 ở bên trái. Kim ngắn chỉ vạch nào?']
      : ['Nhìn kim ngắn màu hồng. Kim ngắn chỉ vào số nào?', 'Kim dài chỉ số 12 là giờ đúng. Kim ngắn chỉ số mấy thì là mấy giờ.'],
    khen: `Đúng rồi! Kim dài chỉ số 12, kim ngắn chỉ số ${h}. Đồng hồ chỉ ${h} giờ.`,
    maCau: `dh:doc:${h}:${itSo ? 1 : 0}`,
  };
}

function cauQuay(h: number, itSo: boolean, viec?: ViecNgay): CauDongHo {
  let batDau = rand(1, 12);
  while (batDau === h) batDau = rand(1, 12);
  return {
    loai: 'dong-ho', kieu: 'quay', gio: h, itSo, chon: [batDau],
    de: viec
      ? `Hổ ${viec.viec} lúc ${h} giờ ${viec.buoi}. Con kéo kim ngắn để đồng hồ chỉ giờ đó nhé.`
      : `Con kéo kim ngắn để đồng hồ chỉ ${h} giờ nhé.`,
    goiY: [
      'Kim ngắn là kim màu hồng. Kéo nó, hoặc chạm vào một chỗ trên mặt đồng hồ.',
      `Kim dài đã chỉ số 12 rồi. Con đưa kim ngắn tới số ${h}, rồi bấm Xong.`,
    ],
    khen: `Giỏi quá! Kim ngắn chỉ số ${h}, kim dài chỉ số 12: đúng ${h} giờ.`,
    maCau: `dh:quay:${h}:${itSo ? 1 : 0}${viec ? `:${viec.viec}` : ''}`,
  };
}

function cauKimDai(h: number): CauDongHo {
  return {
    loai: 'dong-ho', kieu: 'kim-dai', gio: h, chon: boChon(12, [h === 12 ? 6 : h, gio12(h + 6)], 3, () => rand(1, 11)),
    de: `Đồng hồ chỉ đúng ${h} giờ. Kim dài màu đen chỉ vào số mấy?`,
    goiY: ['Kim dài là kim màu đen, dài hơn kim hồng.', 'Lúc giờ đúng, kim dài luôn chỉ cùng một số ở trên cùng.'],
    khen: `Đúng rồi! Lúc ${h} giờ đúng, kim dài chỉ số 12, kim ngắn chỉ số ${h}.`,
    maCau: `dh:kimdai:${h}`,
  };
}

function raDongHo(bac: Bac): CauDongHo[] {
  const gio = () => rand(1, 12);
  // Dễ: 3 lựa chọn khác xa, quay kim trên mặt đủ số.
  if (bac === 1) return khongTrung(['d', 'q', 'd', 'q', 'd'], (k) => (k === 'd' ? cauDoc(gio(), 3, false, false) : cauQuay(gio(), false)));
  // Vừa: 4 lựa chọn có giờ liền kề; thêm câu "kim dài chỉ số mấy".
  if (bac === 2) {
    return khongTrung(['d', 'q', 'k', 'd', 'q'], (k) =>
      k === 'd' ? cauDoc(gio(), 4, true, false) : k === 'k' ? cauKimDai(gio()) : cauQuay(gio(), false));
  }
  // Khó: mặt đồng hồ chỉ có 12, 3, 6, 9; quay kim theo giờ của một việc trong ngày.
  return khongTrung(['d', 'qv', 'd', 'q', 'qv'], (k) => {
    if (k === 'd') return cauDoc(gio(), 4, true, true);
    if (k === 'q') return cauQuay(gio(), true);
    const v = motTrong(VIEC_NGAY);
    return cauQuay(v.gio, true, v);
  });
}

/* ─────────── 2. Một ngày của Hổ ─────────── */

const TRONG_BAI = [1, 2, 5].map((k) => VIEC[k]); // 7 giờ đi học, 11 giờ ăn trưa, 9 giờ đi ngủ

function cauNoi(viec: Viec[]): CauMotNgay {
  const bo = [...viec].sort((a, b) => VIEC.indexOf(a) - VIEC.indexOf(b));
  return {
    loai: 'mot-ngay', kieu: 'noi', viec: bo, thuTuDongHo: tron([0, 1, 2]),
    de: 'Nối mỗi đồng hồ với việc Hổ làm. Chạm đồng hồ, rồi chạm tranh.',
    goiY: ['Đọc giờ trên đồng hồ: kim ngắn chỉ số nào?', 'Chạm vào tranh để nghe Hổ làm việc đó lúc mấy giờ, rồi tìm đồng hồ chỉ đúng giờ đó.'],
    khen: `Đúng hết rồi! ${bo.map((v) => `${v.gio} giờ ${v.buoi} Hổ ${v.viec}`).join(', ')}.`,
    maCau: `mn:noi:${bo.map((v) => v.viec).join('+')}`,
  };
}

/** Bộ 3 việc có ảnh. `gan`: phải có hai giờ liền nhau (đồng hồ trông gần giống nhau). */
function boViec(gan: boolean | null): Viec[] {
  for (;;) {
    const bo = tron(VIEC).slice(0, 3);
    const gios = bo.map((v) => v.gio);
    const coGan = gios.some((a) => gios.some((b) => Math.abs(a - b) === 1));
    if (gan === null || coGan === gan) return bo;
  }
}

function cauDongHoViec(v: ViecNgay, k: number, gan: boolean): CauMotNgay {
  const h = v.gio;
  const nhieu = gan ? [gio12(h + 1), gio12(h - 1), gio12(h + 6)] : [gio12(h + 6), gio12(h + 3), gio12(h - 3)];
  return {
    loai: 'mot-ngay', kieu: 'dong-ho-viec', viecNgay: v,
    chon: boChon(h, tron(nhieu).slice(0, k - 1), k, () => rand(1, 12)),
    de: `Hổ ${v.viec} lúc ${h} giờ ${v.buoi}. Chạm vào đồng hồ chỉ giờ đó.`,
    goiY: ['Nhìn kim ngắn màu hồng trên từng đồng hồ.', `Tìm đồng hồ có kim ngắn chỉ số ${h}, kim dài chỉ số 12.`],
    khen: `Đúng rồi! Kim ngắn chỉ số ${h}, kim dài chỉ số 12: ${h} giờ ${v.buoi}, Hổ ${v.viec}.`,
    maCau: `mn:dhv:${v.viec}:${k}`,
  };
}

function cauTruoc(): CauMotNgay {
  for (;;) {
    const [a, b] = tron(VIEC_NGAY).slice(0, 2);
    if (a.g24 === b.g24) continue;
    const dung = a.g24 < b.g24 ? 0 : 1;
    const som = dung === 0 ? a : b;
    const muon = dung === 0 ? b : a;
    const cungBuoi = a.buoi === b.buoi;
    return {
      loai: 'mot-ngay', kieu: 'truoc', cap: [a, b], dung,
      de: `Hổ ${a.viec} và ${b.viec}. Việc nào Hổ làm trước? Nhìn đồng hồ và buổi trong ngày.`,
      goiY: cungBuoi
        ? [`Hai việc cùng buổi ${a.buoi}. Đọc giờ trên hai đồng hồ.`, 'Cùng một buổi thì giờ nào ít hơn là đến trước.']
        : ['Một ngày đi theo thứ tự: sáng, trưa, chiều, tối.', `Buổi ${som.buoi} đến trước buổi ${muon.buoi}.`],
      khen: cungBuoi
        ? `Đúng rồi! Cùng buổi ${som.buoi}, ${som.gio} giờ đến trước ${muon.gio} giờ. Hổ ${som.viec} trước rồi mới ${muon.viec}.`
        : `Đúng rồi! Buổi ${som.buoi} đến trước buổi ${muon.buoi}. Hổ ${som.viec} lúc ${som.gio} giờ ${som.buoi}, trước khi ${muon.viec}.`,
      maCau: `mn:truoc:${[a.viec, b.viec].sort().join('+')}`,
    };
  }
}

function raMotNgay(bac: Bac): CauMotNgay[] {
  // Dễ: nối 3 việc có giờ cách xa; tìm đồng hồ trong 3 cái khác xa nhau.
  if (bac === 1) {
    return khongTrung(['n0', 'dh', 'n', 'dh', 'n'], (k) =>
      k === 'n0' ? cauNoi(TRONG_BAI) : k === 'n' ? cauNoi(boViec(false)) : cauDongHoViec(motTrong(VIEC_NGAY), 3, false));
  }
  // Vừa: bộ việc bất kỳ; 4 đồng hồ, có giờ liền kề.
  if (bac === 2) {
    return khongTrung(['n', 'dh', 'dh', 'n', 'dh'], (k) =>
      k === 'n' ? cauNoi(boViec(null)) : cauDongHoViec(motTrong(VIEC_NGAY), 4, true));
  }
  // Khó: nối bộ có hai giờ liền nhau; việc nào làm trước (so giờ và buổi).
  return khongTrung(['n', 'tr', 'dh', 'tr', 'n'], (k) =>
    k === 'n' ? cauNoi(boViec(true)) : k === 'tr' ? cauTruoc() : cauDongHoViec(motTrong(VIEC_NGAY), 4, true));
}

/* ─────────── 3. Tờ lịch bóc ─────────── */

const TEN_LECH: Record<number, string> = { 0: 'Hôm nay', 1: 'Ngày mai', [-1]: 'Hôm qua', 2: 'Ngày kia', [-2]: 'Hôm kia' };
export const tenLech = (l: number) => TEN_LECH[l];

function cauToLich(homNay: number, lech: CauToLich['lech'], goc: 0 | -1, hoi: 'thu' | 'ngay', k: number): CauToLich {
  const ngay = rand(5, 25);
  const dung = m7(homNay + lech);
  const thuGoc = m7(homNay + goc);
  const chonThu = () => {
    // Nhiễu: đếm nhầm chiều, đếm thừa/thiếu 1 ngày. Không đưa thứ của tờ lịch đã cho vào.
    const nhieu = [m7(homNay - lech), m7(homNay + lech + Math.sign(lech)), m7(homNay + lech - Math.sign(lech)), homNay]
      .filter((x) => x !== dung && x !== thuGoc);
    return boChon(dung, nhieu, k, () => {
      let x = rand(0, 6);
      while (x === thuGoc) x = rand(0, 6);
      return x;
    });
  };
  const chon = hoi === 'thu' ? chonThu() : boChon(ngay + lech, tron([ngay - lech, ngay + lech + Math.sign(lech), ngay]), k, () => ngay + rand(-3, 3));
  const buoc = Math.abs(lech - goc);
  const chieu = lech > goc ? 'tiếp' : 'lùi';
  const chuoi = Array.from({ length: buoc + 1 }, (_, i) => thu(m7(thuGoc + i * Math.sign(lech - goc)))).join(', ');
  const tenHoi = tenLech(lech);
  let de: string;
  let goiY: [string, string];
  let khen: string;
  if (hoi === 'ngay') {
    de = `Hôm nay là ${thu(homNay)}, ngày ${ngay}. ${tenHoi} là ngày bao nhiêu?`;
    goiY = [
      lech > 0 ? `${tenHoi} là ${buoc} ngày nữa. Mỗi ngày qua thì số ngày thêm 1.` : `${tenHoi} là ${buoc} ngày trước. Lùi một ngày thì số ngày bớt 1.`,
      `Đếm ${chieu} ${buoc} ngày từ ngày ${ngay}.`,
    ];
    khen = `Đúng rồi! Từ ngày ${ngay} đếm ${chieu} ${buoc} ngày là ngày ${ngay + lech}. ${tenHoi} là ${thu(dung)}, ngày ${ngay + lech}.`;
  } else if (goc === -1) {
    de = `Hôm qua là ${thu(thuGoc)}. ${tenHoi} là thứ mấy?`;
    goiY = [`Hôm qua là ${thu(thuGoc)} thì hôm nay là ngày ngay sau đó.`, `Từ ${thu(thuGoc)} đếm tiếp: hôm nay, rồi ${tenHoi.toLowerCase()}.`];
    khen = `Đúng rồi! ${hoa(chuoi)}. Hôm nay là ${thu(homNay)}, ${tenHoi.toLowerCase()} là ${thu(dung)}.`;
  } else {
    de = `Hôm nay là ${thu(homNay)}. ${tenHoi} là thứ mấy?`;
    goiY = [
      lech === 1 ? 'Ngày mai là ngày ngay sau hôm nay.' : lech === -1 ? 'Hôm qua là ngày ngay trước hôm nay.' : lech === 2 ? 'Ngày kia là sau ngày mai, tức là 2 ngày nữa.' : 'Hôm kia là trước hôm qua, tức là 2 ngày trước.',
      `Nhìn hàng ngày trong tuần, đếm ${chieu} ${buoc} ngày từ ${thu(homNay)}.`,
    ];
    khen = `Đúng rồi! ${hoa(chuoi)}. ${tenHoi} là ${thu(dung)}. Con đếm ${chieu} ${buoc} ngày rất giỏi.`;
  }
  return {
    loai: 'to-lich', homNay, ngay, lech, goc, hoi, chon, de, goiY, khen,
    maCau: `tl:${goc}:${homNay}:${lech}:${hoi}${hoi === 'ngay' ? `:${ngay}` : ''}`,
  };
}

function raToLich(bac: Bac): CauToLich[] {
  const t = () => rand(0, 6);
  // Dễ: ngày mai / hôm qua, 3 lựa chọn.
  if (bac === 1) return khongTrung<CauToLich, 1 | -1>([1, -1, 1, -1, motTrong([1, -1] as const)], (l, i) => cauToLich(i === 0 ? 1 : t(), l, 0, 'thu', 3));
  // Vừa: thêm ngày kia / hôm kia, 4 lựa chọn.
  if (bac === 2) return khongTrung<CauToLich, CauToLich['lech']>([2, -2, motTrong([1, -1] as const), 2, -2], (l) => cauToLich(t(), l, 0, 'thu', 4));
  // Khó: hai bước (biết hôm qua, tìm ngày mai); tìm số ngày trên tờ lịch.
  return khongTrung(['qm', 'ng', 'k', 'qm', 'ng'], (k) => {
    if (k === 'qm') return cauToLich(t(), 1, -1, 'thu', 4);
    if (k === 'ng') return cauToLich(t(), motTrong([1, -1, 2, -2] as const), 0, 'ngay', 4);
    return cauToLich(t(), motTrong([2, -2] as const), 0, 'thu', 4);
  });
}

/* ─────────── 4. Tàu bảy ngày ─────────── */

function cauThieu(trong: number[], k: number, soChon: number): CauTau {
  const truoc = k > 0 && !trong.includes(k - 1) ? k - 1 : null;
  const sau = k < 6 && !trong.includes(k + 1) ? k + 1 : null;
  const canh = truoc !== null && sau !== null ? `Toa có dấu hỏi đứng sau ${thu(truoc)} và trước ${thu(sau)}.`
    : truoc !== null ? `Toa có dấu hỏi đứng ngay sau ${thu(truoc)}.`
      : sau !== null ? `Toa có dấu hỏi đứng ngay trước ${thu(sau)}.`
        : `Toa có dấu hỏi là toa thứ ${k + 1} tính từ đầu tàu.`;
  return {
    loai: 'tau-bay-ngay', kieu: 'thieu', moc: k, trong, dung: k,
    chon: boChon(k, tron([m7(k + 1), m7(k - 1), m7(k + 2)]), soChon, () => rand(0, 6)),
    de: trong.length === 1 ? 'Một toa tàu bị trống. Toa đó là ngày nào?' : `${trong.length === 2 ? 'Hai' : 'Ba'} toa tàu bị trống. Toa có dấu hỏi là ngày nào?`,
    goiY: ['Các toa xếp từ thứ Hai đến Chủ nhật. Đọc các toa từ đầu tàu: thứ Hai, thứ Ba…', canh],
    khen: `Đúng rồi! ${k === 0 ? 'Thứ Hai đứng đầu tuần' : `Sau ${thu(k - 1)} là ${thu(k)}`}. Một tuần có 7 ngày.`,
    maCau: `tau:thieu:${[...trong].sort().join(',')}:${k}`,
  };
}

function cauSauTruoc(kieu: 'sau' | 'truoc', x: number, soChon: number): CauTau {
  const dung = m7(kieu === 'sau' ? x + 1 : x - 1);
  const vong = (kieu === 'sau' && x === 6) || (kieu === 'truoc' && x === 0);
  return {
    loai: 'tau-bay-ngay', kieu, moc: x, trong: [], dung,
    chon: boChon(dung, tron([m7(kieu === 'sau' ? x - 1 : x + 1), m7(kieu === 'sau' ? x + 2 : x - 2), x]), soChon, () => rand(0, 6)),
    de: `${kieu === 'sau' ? 'Sau' : 'Trước'} ${thu(x)} là thứ mấy?`,
    goiY: vong
      ? (kieu === 'sau'
        ? ['Hết Chủ nhật là hết một tuần, tuần mới lại bắt đầu.', 'Sau Chủ nhật, tàu quay lại toa đầu tiên.']
        : ['Thứ Hai là ngày đầu tuần. Trước thứ Hai là ngày cuối của tuần trước.', 'Ngày cuối tuần là toa cuối cùng của đoàn tàu.'])
      : [`Tìm toa ${thu(x)} trên đoàn tàu.`, kieu === 'sau' ? `Nhìn toa ngay phía sau toa ${thu(x)}.` : `Nhìn toa ngay phía trước toa ${thu(x)}, gần đầu tàu hơn.`],
    khen: vong
      ? `Đúng rồi! ${kieu === 'sau' ? 'Sau Chủ nhật là thứ Hai của tuần mới' : 'Trước thứ Hai là Chủ nhật của tuần trước'}.`
      : `Đúng rồi! ${kieu === 'sau' ? 'Sau' : 'Trước'} ${thu(x)} là ${thu(dung)}.`,
    maCau: `tau:${kieu}:${x}`,
  };
}

function cauGiua(a: number): CauTau {
  const dung = a + 1;
  return {
    loai: 'tau-bay-ngay', kieu: 'giua', moc: a, trong: [], dung,
    chon: boChon(dung, tron([a, a + 2, m7(a + 3)]), 4, () => rand(0, 6)),
    de: `Ngày nào ở giữa ${thu(a)} và ${thu(a + 2)}?`,
    goiY: [`Tìm toa ${thu(a)} và toa ${thu(a + 2)} trên đoàn tàu.`, 'Toa nằm giữa hai toa đó là ngày cần tìm.'],
    khen: `Đúng rồi! ${hoa(thu(a))}, ${thu(dung)}, ${thu(a + 2)}. ${hoa(thu(dung))} ở giữa.`,
    maCau: `tau:giua:${a}`,
  };
}

function raTau(bac: Bac): CauTau[] {
  const trongNgau = (n: number) => tron([0, 1, 2, 3, 4, 5, 6]).slice(0, n);
  // Dễ: một toa trống; sau / trước không vòng tuần; 3 lựa chọn.
  if (bac === 1) {
    return khongTrung(['t', 's', 't', 'tr', 't'], (k) => {
      if (k === 't') { const tr = trongNgau(1); return cauThieu(tr, tr[0], 3); }
      return k === 's' ? cauSauTruoc('sau', rand(0, 5), 3) : cauSauTruoc('truoc', rand(1, 6), 3);
    });
  }
  // Vừa: hai toa trống; có vòng tuần (sau Chủ nhật, trước thứ Hai); 4 lựa chọn.
  if (bac === 2) {
    return khongTrung(['t', 's', 't', 'tr', 't'], (k) => {
      if (k === 't') { const tr = trongNgau(2); return cauThieu(tr, motTrong(tr), 4); }
      return k === 's' ? cauSauTruoc('sau', rand(0, 6), 4) : cauSauTruoc('truoc', rand(0, 6), 4);
    });
  }
  // Khó: ba toa trống; ngày ở giữa hai ngày.
  return khongTrung(['t', 'g', 't', 'g', 't'], (k) => {
    if (k === 'g') return cauGiua(rand(0, 4));
    const tr = trongNgau(3);
    return cauThieu(tr, motTrong(tr), 4);
  });
}

/* ─────────── 5. Lịch tháng (lịch thật năm 2027) ─────────── */

function cauLich(kieu: CauLich['kieu'], thang: number, moc: number, soChon: number): CauLich {
  const nam = NAM_LICH;
  const tenThang = `tháng ${thang}`;
  const base = { loai: 'lich-thang-5' as const, kieu, thang, nam, moc };
  if (kieu === 'thu-may') {
    const d = thuCuaNgay(moc, thang);
    return {
      ...base, dung: d,
      chon: boChon(d, tron([m7(d + 1), m7(d - 1), m7(d + 2)]), soChon, () => rand(0, 6)),
      de: `Ngày ${moc} ${tenThang} là thứ mấy?`,
      goiY: [`Tìm ô số ${moc} trên tờ lịch.`, `Từ ô số ${moc}, nhìn thẳng lên hàng trên cùng xem là thứ mấy.`],
      khen: `Đúng rồi! Ô số ${moc} nằm ở cột ${THU_NGAN[d]}. Ngày ${moc} ${tenThang} là ${thu(d)}.`,
      maCau: `lich:thu:${thang}:${moc}`,
    };
  }
  const ds = ngayCuaThu(moc, thang);
  if (kieu === 'dau-tien' || kieu === 'cuoi-cung') {
    const n = kieu === 'dau-tien' ? ds[0] : ds[ds.length - 1];
    const chu = kieu === 'dau-tien' ? 'đầu tiên' : 'cuối cùng';
    return {
      ...base, dung: n, chon: [],
      de: `${hoa(thu(moc))} ${chu} của ${tenThang} là ngày mấy? Con chạm vào ô đó.`,
      goiY: [`Tìm cột ${THU_NGAN[moc]} ở hàng trên cùng.`, kieu === 'dau-tien'
        ? `Đi xuống trong cột ${THU_NGAN[moc]}, ô có số đầu tiên là ngày cần tìm.`
        : `Đi xuống hết cột ${THU_NGAN[moc]}, ô có số ở dưới cùng là ngày cần tìm.`],
      khen: `Đúng rồi! ${hoa(thu(moc))} ${chu} của ${tenThang} là ngày ${n}.`,
      maCau: `lich:${kieu}:${thang}:${moc}`,
    };
  }
  if (kieu === 'dem-thu') {
    return {
      ...base, dung: ds.length, chon: [3, 4, 5],
      de: `${hoa(tenThang)} có mấy ngày ${thu(moc)}?`,
      goiY: [moc === 6 ? 'Chủ nhật là cột cuối cùng, số màu đỏ.' : `${hoa(thu(moc))} là cột ${THU_NGAN[moc]}.`,
        `Chạm từng ô có số trong cột ${THU_NGAN[moc]} và đếm: một, hai…`],
      khen: `Đúng rồi! Các ngày ${ds.join(', ')} là ${thu(moc)}. ${hoa(tenThang)} có ${ds.length} ngày ${thu(moc)}.`,
      maCau: `lich:dem:${thang}:${moc}`,
    };
  }
  const so = soNgayThang(thang);
  return {
    ...base, kieu: 'so-ngay', dung: so, chon: [28, 30, 31],
    de: `${hoa(tenThang)} có bao nhiêu ngày?`,
    goiY: ['Nhìn ô có số cuối cùng trên tờ lịch.', 'Số ở ô cuối cùng cho biết tháng có bao nhiêu ngày.'],
    khen: `Đúng rồi! Ô cuối cùng là số ${so}. ${hoa(tenThang)} có ${so} ngày.`,
    maCau: `lich:songay:${thang}`,
  };
}

function raLich(bac: Bac): CauLich[] {
  const thangNgau = () => rand(1, 12);
  const ngay = (thang: number, lo = 1) => rand(lo, soNgayThang(thang));
  // Dễ: lịch tháng 5 năm 2027 như tên màn; tìm thứ của ngày, thứ đầu tiên / cuối cùng, đếm Chủ nhật.
  if (bac === 1) {
    return khongTrung(['t', 'd', 'dem', 't', 'c'], (k) =>
      k === 't' ? cauLich('thu-may', 5, ngay(5), 3) : k === 'd' ? cauLich('dau-tien', 5, rand(0, 6), 0)
        : k === 'c' ? cauLich('cuoi-cung', 5, rand(0, 6), 0) : cauLich('dem-thu', 5, 6, 3));
  }
  // Vừa: tháng khác của năm 2027; 4 lựa chọn; đếm một thứ bất kỳ.
  if (bac === 2) {
    return khongTrung(['t', 'd', 'dem', 't', 'c'], (k) => {
      const th = thangNgau();
      return k === 't' ? cauLich('thu-may', th, ngay(th), 4) : k === 'd' ? cauLich('dau-tien', th, rand(0, 6), 0)
        : k === 'c' ? cauLich('cuoi-cung', th, rand(0, 6), 0) : cauLich('dem-thu', th, rand(0, 6), 3);
    });
  }
  // Khó: tháng bất kỳ; tháng có bao nhiêu ngày; ngày cuối tháng là thứ mấy; đếm thứ có 5 ngày.
  return khongTrung(['sn', 't', 'dem', 'c', 't'], (k, i) => {
    const th = thangNgau();
    if (k === 'sn') return cauLich('so-ngay', th, 0, 3);
    if (k === 't') return cauLich('thu-may', th, i === 1 ? ngay(th, 20) : ngay(th), 4);
    if (k === 'c') return cauLich('cuoi-cung', th, rand(0, 6), 0);
    return cauLich('dem-thu', th, rand(0, 6), 3);
  });
}

export function raCau(ma: string, bac: Bac = 1): Cau[] {
  switch (ma as MaMan) {
    case 'dong-ho':
      return raDongHo(bac);
    case 'mot-ngay':
      return raMotNgay(bac);
    case 'to-lich':
      return raToLich(bac);
    case 'tau-bay-ngay':
      return raTau(bac);
    default:
      return raLich(bac);
  }
}
