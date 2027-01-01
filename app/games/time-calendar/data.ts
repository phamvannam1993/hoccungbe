// Chủ đề 8 – Thời gian. Giờ và lịch (Toán 1 Kết nối tri thức, Bài 34–37).
// Mỗi màn là một chặng 5 câu, sinh ngẫu nhiên lúc bé bấm vào màn (chỉ chạy ở trình duyệt), theo 3 bậc:
//   1 Dễ  (bậc lùi về) – mặt đồng hồ đủ số, 4 lựa chọn nhiễu gần, ngày kia / hôm kia, một tuần trên lịch;
//   2 Vừa (bậc bé gặp đầu) – đồng hồ chỉ ghi 12, 3, 6, 9, ghép với đồng hồ số "7:00"; hai bước (hôm qua → ngày mai), ba toa trống,
//         tuần lịch bị che vài ngày;
//   3 Khó – đồng hồ không số, kim cùng màu, nhiễu đổi kim, suy luận "làm thêm mấy tiếng", sắp xếp việc trong ngày,
//         sáng / tối; ba bước (hôm qua → ngày kia), bốn toa trống, xem lịch cả tháng.
// Chỉ giờ đúng (kim dài chỉ số 12) và các ngày trong tuần — đúng phạm vi lớp 1. Câu lịch cả tháng
// (đếm thứ, tháng có bao nhiêu ngày, tuần sau) để ở bậc Khó; bậc Dễ, Vừa chủ yếu là một hàng tuần.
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

/** Kiểu mặt và kim: itSo = chỉ ghi 12, 3, 6, 9; khongSo = không số, chỉ vạch; donSac = hai kim cùng màu. */
export type MatDh = { itSo?: boolean; khongSo?: boolean; donSac?: boolean };
/** Một đồng hồ để chạm chọn; doiKim = đồng hồ nhiễu có kim dài chỉ số giờ, kim ngắn chỉ 12. */
export type KimDh = { gio: number; doiKim?: boolean };

export type CauDongHo = CauChung & MatDh & {
  loai: 'dong-ho';
  /** doc: đọc giờ; quay: kéo kim ngắn; kim-dai: giờ đúng thì kim dài chỉ số mấy; chon: chạm đồng hồ đúng trong 4 cái. */
  kieu: 'doc' | 'quay' | 'kim-dai' | 'chon';
  gio: number;
  /** doc / kim-dai: các số để chọn. quay: [giờ kim ngắn lúc đầu]. */
  chon: number[];
  /** quay / chon: hiện đồng hồ số "gio:00" làm đề. */
  dongHoSo?: boolean;
  /** chon: các đồng hồ; đúng là cái có gio khớp và không đổi kim (duy nhất). */
  dhs?: KimDh[];
  /** chon: dòng chữ ngắn hiện trên màn (đề suy luận). */
  nhan?: string;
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

export type CauMotNgay = CauChung & MatDh &
  (
    | { loai: 'mot-ngay'; kieu: 'noi'; viec: Viec[]; thuTuDongHo: number[] }
    /** Chạm đồng hồ chỉ đúng giờ Hổ làm việc đó. dhs: các đồng hồ (có thể có đồng hồ đổi kim).
     *  dongHoSo: đề cho giờ bằng đồng hồ số thay cho lời. */
    | { loai: 'mot-ngay'; kieu: 'dong-ho-viec'; viecNgay: ViecNgay; dhs: KimDh[]; dongHoSo?: boolean }
    /** Hai việc, mỗi việc kèm một đồng hồ: việc nào Hổ làm trước (sớm hơn trong ngày) — hoặc làm sau (hoi 'sau')? */
    | { loai: 'mot-ngay'; kieu: 'truoc'; cap: [ViecNgay, ViecNgay]; dung: number; hoi?: 'truoc' | 'sau' }
    /** Sắp xếp 3–4 thẻ (đồng hồ + việc + buổi) theo thứ tự trong ngày. thuTu: chỉ số thẻ theo đúng thứ tự. */
    | { loai: 'mot-ngay'; kieu: 'sap-xep'; viecs: ViecNgay[]; thuTu: number[] }
    /** Chọn thẻ (đồng hồ + tranh trời sáng / tối) khớp "h giờ sáng / tối". */
    | { loai: 'mot-ngay'; kieu: 'buoi'; viecNgay: ViecNgay; the: { gio: number; dem: boolean }[]; dung: number }
  );
export type CauToLich = CauChung & {
  loai: 'to-lich';
  homNay: number;
  /** Số ngày trên tờ lịch hôm nay (5–25, không sang tháng khác). */
  ngay: number;
  /** Ngày cần tìm so với hôm nay: +1 ngày mai, -1 hôm qua, +2 ngày kia, -2 hôm kia. */
  lech: 1 | -1 | 2 | -2;
  /** Tờ lịch cho sẵn: 0 = hôm nay, -1 = hôm qua, 1 = ngày mai (câu nhiều bước ở bậc Vừa, Khó). */
  goc: 0 | -1 | 1;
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
  /** tuan-thu / tuan-ngay: chỉ hiện một hàng tuần (thứ Hai → Chủ nhật) của tháng; tuan-sau: cả tháng, chạm ô. */
  kieu: 'thu-may' | 'dau-tien' | 'cuoi-cung' | 'dem-thu' | 'so-ngay' | 'tuan-thu' | 'tuan-ngay' | 'tuan-sau';
  thang: number;
  nam: number;
  /** thu-may / tuan-thu / tuan-sau: ngày hỏi. dau-tien / cuoi-cung / dem-thu / tuan-ngay: thứ hỏi. */
  moc: number;
  dung: number;
  chon: number[];
  /** tuan-thu / tuan-ngay: ngày của thứ Hai đầu hàng tuần. */
  dau?: number;
  /** tuan-ngay: các cột (0 = thứ Hai) bị che số. */
  an?: number[];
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

/** Kiểu mặt đồng hồ theo bậc: du = đủ 12 số; it = chỉ 12, 3, 6, 9; khong = chỉ có vạch, hai kim cùng màu. */
type Mat = 'du' | 'it' | 'khong';
const matDh = (m: Mat): MatDh => (m === 'du' ? {} : m === 'it' ? { itSo: true } : { khongSo: true, donSac: true });
const maMat = (m: Mat) => ({ du: 0, it: 1, khong: 2 })[m];
/** Gợi ý "kim ngắn" theo mặt: bậc Khó không nói màu, chỉ nói kim ngắn chỉ giờ. */
const kimNgan = (m: Mat) => (m === 'khong' ? 'kim ngắn' : 'kim ngắn màu hồng');

function cauDoc(h: number, k: number, gan: boolean, mat: Mat): CauDongHo {
  // Nhiễu: đọc theo kim dài (12 giờ), kim đối diện, giờ liền kề (bậc cao).
  const nhieu = gan ? [gio12(h + 1), gio12(h - 1), h === 12 ? 6 : 12] : [h === 12 ? 6 : 12, gio12(h + 6), gio12(h + 3)];
  const goiY: [string, string] = mat === 'du'
    ? ['Nhìn kim ngắn màu hồng. Kim ngắn chỉ vào số nào?', 'Kim dài chỉ số 12 là giờ đúng. Kim ngắn chỉ số mấy thì là mấy giờ.']
    : mat === 'it'
      ? ['Nhìn kim ngắn màu hồng. Đếm từ số 12 theo chiều kim đồng hồ: 1, 2, 3…', 'Số 3 ở bên phải, số 6 ở dưới, số 9 ở bên trái. Kim ngắn chỉ vạch nào?']
      : ['Kim ngắn chỉ giờ, kim dài chỉ số 12. Vạch to nhất ở trên cùng là số 12.', 'Từ vạch 12, đếm từng vạch theo chiều kim đồng hồ tới kim ngắn: 1, 2, 3…'];
  return {
    loai: 'dong-ho', kieu: 'doc', gio: h, ...matDh(mat),
    chon: boChon(h, tron(nhieu), k, () => rand(1, 12)),
    de: mat === 'du' ? 'Đồng hồ chỉ mấy giờ?' : mat === 'it' ? 'Đồng hồ này chỉ ghi vài số. Đồng hồ chỉ mấy giờ?' : 'Đồng hồ này không ghi số. Đồng hồ chỉ mấy giờ?',
    goiY,
    khen: `Đúng rồi! Kim dài chỉ số 12, kim ngắn chỉ số ${h}. Đồng hồ chỉ ${h} giờ.`,
    maCau: `dh:doc:${h}:${maMat(mat)}`,
  };
}

/** `so`: đề cho đồng hồ số ("7:00"), bé quay đồng hồ kim cho cùng giờ. */
function cauQuay(h: number, mat: Mat, viec?: ViecNgay, so = false): CauDongHo {
  let batDau = rand(1, 12);
  while (batDau === h) batDau = rand(1, 12);
  return {
    loai: 'dong-ho', kieu: 'quay', gio: h, ...matDh(mat), dongHoSo: so || undefined, chon: [batDau],
    de: so
      ? 'Nhìn đồng hồ số. Con kéo kim ngắn để đồng hồ kim chỉ cùng giờ nhé.'
      : viec
        ? `Hổ ${viec.viec} lúc ${h} giờ ${viec.buoi}. Con kéo kim ngắn để đồng hồ chỉ giờ đó nhé.`
        : `Con kéo kim ngắn để đồng hồ chỉ ${h} giờ nhé.`,
    goiY: [
      so ? `Đồng hồ số ghi ${h}:00, tức là ${h} giờ đúng. Kim ngắn chỉ giờ.` : `Kim ngắn là ${kimNgan(mat)}. Kéo nó, hoặc chạm vào một chỗ trên mặt đồng hồ.`,
      `Kim dài đã chỉ số 12 rồi. Con đưa kim ngắn tới ${mat === 'khong' ? 'vạch' : 'số'} ${h}, rồi bấm Xong.`,
    ],
    khen: `Giỏi quá! Kim ngắn chỉ số ${h}, kim dài chỉ số 12: đúng ${h} giờ.`,
    maCau: `dh:quay:${h}:${maMat(mat)}${viec ? `:${viec.viec}` : ''}${so ? ':so' : ''}`,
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

/** Đồng hồ đang chỉ `bayGio` giờ; bé quay kim tới `them` giờ nữa (đếm tiếp trên mặt đồng hồ). */
function cauQuaySau(bayGio: number, them: 1 | 2, mat: Mat): CauDongHo {
  const h = gio12(bayGio + them);
  return {
    loai: 'dong-ho', kieu: 'quay', gio: h, ...matDh(mat), chon: [bayGio],
    de: `Bây giờ là ${bayGio} giờ. ${them} giờ nữa là mấy giờ? Con kéo kim ngắn để đồng hồ chỉ giờ đó.`,
    goiY: [
      `Kim ngắn đang chỉ ${bayGio} giờ. Cứ một giờ trôi qua, kim ngắn đi tới ${mat === 'khong' ? 'vạch' : 'số'} tiếp theo.`,
      `Từ ${bayGio} giờ, đếm tiếp ${them} ${mat === 'khong' ? 'vạch' : 'số'} theo chiều kim đồng hồ${bayGio + them > 12 ? '. Sau 12 giờ là 1 giờ' : ''}.`,
    ],
    khen: `Giỏi quá! ${bayGio} giờ, ${them} giờ nữa là ${h} giờ. Kim ngắn chỉ số ${h}, kim dài chỉ số 12.`,
    maCau: `dh:sau:${bayGio}:${them}:${maMat(mat)}`,
  };
}

/** Bốn đồng hồ nhiễu cho giờ h: bậc Khó có đồng hồ đổi kim (kim dài chỉ số h, kim ngắn chỉ 12). */
function boDongHo(h: number, khac: number[], doiKim: boolean): KimDh[] {
  const dhs: KimDh[] = [{ gio: h }];
  // 12 giờ mà đổi kim thì hai kim trùng nhau, trông y như 12 giờ đúng: không dùng.
  if (doiKim && h !== 12) dhs.push({ gio: h, doiKim: true });
  for (const x of khac) if (dhs.length < 4 && x !== h && !dhs.some((d) => d.gio === x && !d.doiKim)) dhs.push({ gio: x });
  while (dhs.length < 4) {
    const x = rand(1, 12);
    if (x !== h && !dhs.some((d) => d.gio === x && !d.doiKim)) dhs.push({ gio: x });
  }
  return tron(dhs);
}

/** Chạm vào đồng hồ chỉ h giờ. `so`: đề cho đồng hồ số "h:00" thay cho lời. */
function cauChonDh(h: number, mat: Mat, so: boolean): CauDongHo {
  const doi = mat === 'khong';
  return {
    loai: 'dong-ho', kieu: 'chon', gio: h, ...matDh(mat), dongHoSo: so || undefined, chon: [],
    dhs: boDongHo(h, tron([gio12(h + 1), gio12(h - 1), gio12(h + 6)]), doi),
    nhan: so ? undefined : `Đồng hồ nào chỉ ${h} giờ?`,
    de: so ? 'Nhìn đồng hồ số. Chạm vào đồng hồ kim chỉ cùng giờ.' : `Chạm vào đồng hồ chỉ ${h} giờ.`,
    goiY: [
      so ? `Đồng hồ số ghi ${h}:00, tức là ${h} giờ đúng. Tìm đồng hồ kim có kim ngắn chỉ ${h}.` : `Kim ngắn chỉ giờ, kim dài chỉ số 12. Tìm kim ngắn chỉ ${h}.`,
      doi ? 'Cẩn thận: có đồng hồ kim dài chỉ giờ, kim ngắn chỉ 12. Đồng hồ đó sai.' : 'Nhìn kỹ từng đồng hồ, không nhầm với giờ liền trước, liền sau.',
    ],
    khen: `Đúng rồi! Kim ngắn chỉ ${h}, kim dài chỉ số 12: ${h} giờ đúng.`,
    maCau: `dh:chon:${h}:${maMat(mat)}:${so ? 1 : 0}`,
  };
}

/** Câu suy luận trong giờ đúng: bắt đầu lúc bd giờ, làm thêm vài tiếng — đồng hồ nào chỉ lúc xong? */
const SUY_LUAN = [
  { bd: 7, buoi: 'sáng', dau: 'Hổ vào học lúc', lam: 'học', xong: 'thì tan học', hoi: 'Hổ tan học', them: [2, 3, 4] },
  { bd: 12, buoi: 'trưa', dau: 'Hổ đi ngủ trưa lúc', lam: 'ngủ', xong: 'thì dậy', hoi: 'Hổ ngủ dậy', them: [1, 2] },
  { bd: 3, buoi: 'chiều', dau: 'Hổ ra sân chơi bóng lúc', lam: 'chơi', xong: 'thì về nhà', hoi: 'Hổ về nhà', them: [1, 2] },
  { bd: 8, buoi: 'sáng', dau: 'Hổ bắt đầu vẽ tranh lúc', lam: 'vẽ', xong: 'thì vẽ xong', hoi: 'Hổ vẽ xong', them: [1, 2, 3] },
  { bd: 9, buoi: 'sáng', dau: 'Hổ đi thăm bà lúc', lam: 'ở chơi', xong: 'thì về', hoi: 'Hổ về', them: [2, 3] },
  { bd: 2, buoi: 'chiều', dau: 'Hổ đi bơi lúc', lam: 'bơi', xong: 'thì về nhà', hoi: 'Hổ về nhà', them: [1, 2] },
] as const;

function cauSuyLuan(mat: Mat): CauDongHo {
  const s = motTrong(SUY_LUAN);
  const them = motTrong(s.them);
  const h = gio12(s.bd + them);
  return {
    loai: 'dong-ho', kieu: 'chon', gio: h, ...matDh(mat), chon: [],
    // Nhiễu: giờ bắt đầu (quên cộng), đếm lùi, thừa / thiếu một giờ.
    dhs: boDongHo(h, [s.bd, gio12(s.bd - them), gio12(h + 1), gio12(h - 1)], mat === 'khong'),
    nhan: `${s.bd} giờ ${s.buoi} bắt đầu, ${s.lam} ${them} tiếng`,
    de: `${s.dau} ${s.bd} giờ ${s.buoi}, ${s.lam} ${them} tiếng ${s.xong}. Đồng hồ nào chỉ giờ ${s.hoi}?`,
    goiY: [`Bắt đầu lúc ${s.bd} giờ. Mỗi tiếng trôi qua, kim ngắn đi thêm một ${mat === 'khong' ? 'vạch' : 'số'}.`, `Từ ${s.bd} giờ, đếm tiếp ${them} giờ nữa${s.bd + them > 12 ? '. Sau 12 giờ là 1 giờ' : ''}.`],
    khen: `Đúng rồi! ${s.bd} giờ thêm ${them} tiếng là ${h} giờ. Đồng hồ có kim ngắn chỉ ${h}, kim dài chỉ số 12.`,
    maCau: `dh:suy:${s.dau}:${them}:${maMat(mat)}`,
  };
}

function raDongHo(bac: Bac): CauDongHo[] {
  const gio = () => rand(1, 12);
  const viec = () => {
    const v = motTrong(VIEC_NGAY);
    return [v.gio, v] as const;
  };
  // Dễ: mặt đủ số, 4 lựa chọn có giờ liền kề; câu "kim dài chỉ số mấy".
  if (bac === 1) {
    return khongTrung(['d', 'q', 'k', 'd', 'q'], (k) =>
      k === 'd' ? cauDoc(gio(), 4, true, 'du') : k === 'k' ? cauKimDai(gio()) : cauQuay(gio(), 'du'));
  }
  // Vừa: mặt chỉ có 12, 3, 6, 9; ghép đồng hồ số với đồng hồ kim theo hai chiều (chọn đồng hồ kim / quay kim).
  if (bac === 2) {
    return khongTrung(['d', 'so', 'qso', 'd', 'qv'], (k) => {
      if (k === 'd') return cauDoc(gio(), 4, true, 'it');
      if (k === 'so') return cauChonDh(gio(), 'it', true);
      if (k === 'qso') return cauQuay(gio(), 'it', undefined, true);
      const [h, v] = viec();
      return cauQuay(h, 'it', v);
    });
  }
  // Khó: mặt không số, hai kim cùng màu; nhiễu đồng hồ đổi kim; suy luận "làm thêm mấy tiếng"; "mấy giờ nữa".
  return khongTrung(['ck', 'sl', 'qs', 'd', 'sl'], (k) => {
    if (k === 'ck') return cauChonDh(gio(), 'khong', motTrong([true, false]));
    if (k === 'sl') return cauSuyLuan('khong');
    if (k === 'd') return cauDoc(gio(), 4, true, 'khong');
    // Không bắt đầu từ 12 giờ: "12 giờ, 2 giờ nữa là 2 giờ" dễ đoán mò theo số trong đề.
    return cauQuaySau(rand(1, 11), motTrong([1, 2] as const), 'khong');
  });
}

/* ─────────── 2. Một ngày của Hổ ─────────── */

function cauNoi(viec: Viec[], mat: Mat): CauMotNgay {
  const bo = [...viec].sort((a, b) => VIEC.indexOf(a) - VIEC.indexOf(b));
  return {
    loai: 'mot-ngay', kieu: 'noi', viec: bo, thuTuDongHo: tron([0, 1, 2]), ...matDh(mat),
    de: 'Nối mỗi đồng hồ với việc Hổ làm. Chạm đồng hồ, rồi chạm tranh.',
    goiY: [`Đọc giờ trên đồng hồ: ${kimNgan(mat)} chỉ ${mat === 'du' ? 'số' : 'vạch'} nào?`, 'Chạm vào tranh để nghe Hổ làm việc đó lúc mấy giờ, rồi tìm đồng hồ chỉ đúng giờ đó.'],
    khen: `Đúng hết rồi! ${bo.map((v) => `${v.gio} giờ ${v.buoi} Hổ ${v.viec}`).join(', ')}.`,
    maCau: `mn:noi:${bo.map((v) => v.viec).join('+')}:${maMat(mat)}`,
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

/** Chạm đồng hồ chỉ giờ Hổ làm việc v. Bậc Khó có đồng hồ đổi kim; `so`: đề cho giờ bằng đồng hồ số. */
function cauDongHoViec(v: ViecNgay, mat: Mat, so = false): CauMotNgay {
  const h = v.gio;
  return {
    loai: 'mot-ngay', kieu: 'dong-ho-viec', viecNgay: v, ...matDh(mat), dongHoSo: so || undefined,
    dhs: boDongHo(h, tron([gio12(h + 1), gio12(h - 1), gio12(h + 6)]), mat === 'khong'),
    de: so ? `Đồng hồ số cho biết giờ Hổ ${v.viec}. Chạm vào đồng hồ kim chỉ cùng giờ.` : `Hổ ${v.viec} lúc ${h} giờ ${v.buoi}. Chạm vào đồng hồ chỉ giờ đó.`,
    goiY: [
      mat === 'khong' ? 'Kim ngắn chỉ giờ, kim dài chỉ số 12.' : `Nhìn ${kimNgan(mat)} trên từng đồng hồ.`,
      mat === 'khong' ? `Có đồng hồ kim dài chỉ ${h}, kim ngắn chỉ 12: đồng hồ đó sai. Tìm kim ngắn chỉ ${h}.` : `Tìm đồng hồ có kim ngắn chỉ ${h}, kim dài chỉ số 12.`,
    ],
    khen: `Đúng rồi! Kim ngắn chỉ ${h}, kim dài chỉ số 12: ${h} giờ ${v.buoi}, Hổ ${v.viec}.`,
    maCau: `mn:dhv:${v.viec}:${maMat(mat)}:${so ? 1 : 0}`,
  };
}

/** `bay`: cặp "dễ nhầm" — hoặc cùng buổi, hoặc số giờ lớn hơn lại đến trước (11 giờ trưa trước 1 giờ chiều). */
function cauTruoc(mat: Mat, hoi: 'truoc' | 'sau' = 'truoc', bay = false): CauMotNgay {
  for (;;) {
    const [a, b] = tron(VIEC_NGAY).slice(0, 2);
    if (a.g24 === b.g24) continue;
    const cungBuoi = a.buoi === b.buoi;
    if (bay && !cungBuoi && (a.gio - b.gio) * (a.g24 - b.g24) > 0) continue;
    const iSom = a.g24 < b.g24 ? 0 : 1;
    const dung = hoi === 'truoc' ? iSom : 1 - iSom;
    const som = iSom === 0 ? a : b;
    const muon = iSom === 0 ? b : a;
    const tu = hoi === 'truoc' ? 'trước' : 'sau';
    return {
      loai: 'mot-ngay', kieu: 'truoc', cap: [a, b], dung, hoi, ...matDh(mat),
      de: `Hổ ${a.viec} và ${b.viec}. Việc nào Hổ làm ${tu}? Nhìn đồng hồ và buổi trong ngày.`,
      goiY: cungBuoi
        ? [`Hai việc cùng buổi ${a.buoi}. Đọc giờ trên hai đồng hồ.`, `Cùng một buổi thì giờ nào ít hơn là đến trước, giờ nào nhiều hơn là đến sau.`]
        : ['Một ngày đi theo thứ tự: sáng, trưa, chiều, tối.', `Buổi ${som.buoi} đến trước buổi ${muon.buoi}. Đừng chỉ nhìn số giờ nhé.`],
      khen: cungBuoi
        ? `Đúng rồi! Cùng buổi ${som.buoi}, ${som.gio} giờ đến trước ${muon.gio} giờ. Hổ ${som.viec} trước rồi mới ${muon.viec}.`
        : `Đúng rồi! Buổi ${som.buoi} đến trước buổi ${muon.buoi}. Hổ ${som.viec} lúc ${som.gio} giờ ${som.buoi}, sau đó mới ${muon.viec}.`,
      maCau: `mn:${hoi}:${[a.viec, b.viec].sort().join('+')}:${maMat(mat)}`,
    };
  }
}

/** Sắp xếp n thẻ (đồng hồ + việc + buổi) theo thứ tự trong ngày. Luôn có hai việc cùng buổi để phải đọc đồng hồ. */
function cauSapXep(n: 3 | 4, mat: Mat): CauMotNgay {
  for (;;) {
    const viecs = tron(VIEC_NGAY).slice(0, n);
    const buois = viecs.map((v) => v.buoi);
    if (new Set(viecs.map((v) => v.g24)).size !== n || new Set(buois).size === n) continue;
    const thuTu = viecs.map((_, i) => i).sort((a, b) => viecs[a].g24 - viecs[b].g24);
    if (thuTu.every((x, i) => x === i)) continue; // đừng để thẻ đã xếp sẵn đúng thứ tự
    const dung = thuTu.map((i) => viecs[i]);
    return {
      loai: 'mot-ngay', kieu: 'sap-xep', viecs, thuTu, ...matDh(mat),
      de: `Xếp ${n === 3 ? 'ba' : 'bốn'} việc của Hổ theo thứ tự trong ngày. Chạm việc làm sớm nhất trước.`,
      goiY: ['Một ngày đi theo thứ tự: sáng, trưa, chiều, tối. Xếp theo buổi trước.', 'Hai việc cùng buổi thì đọc đồng hồ: giờ nào ít hơn là đến trước.'],
      khen: `Đúng rồi! ${dung.map((v) => `${v.gio} giờ ${v.buoi} ${v.viec}`).join(', rồi ')}.`,
      maCau: `mn:sx:${viecs.map((v) => v.viec).sort().join('+')}:${maMat(mat)}`,
    };
  }
}

/** "8 giờ tối" khác "8 giờ sáng": chọn thẻ có đồng hồ đúng giờ và bầu trời đúng buổi. */
function cauBuoi(mat: Mat): CauMotNgay {
  const v = motTrong(VIEC_NGAY);
  const h = v.gio;
  const dem = v.buoi === 'tối';
  const bo = [{ gio: h, dem }, { gio: h, dem: !dem }, { gio: gio12(h + 1), dem }, { gio: gio12(h - 1), dem: !dem }];
  const the = tron(bo);
  return {
    loai: 'mot-ngay', kieu: 'buoi', viecNgay: v, the, dung: the.indexOf(bo[0]), ...matDh(mat),
    de: `Hổ ${v.viec} lúc ${h} giờ ${v.buoi}. Chạm vào tranh đúng cả đồng hồ lẫn bầu trời.`,
    goiY: ['Buổi tối trời tối, có trăng sao. Buổi sáng, trưa, chiều trời sáng, có mặt trời.', `Tìm tranh có kim ngắn chỉ ${h} và trời ${dem ? 'tối' : 'sáng'}.`],
    khen: `Đúng rồi! ${h} giờ ${v.buoi} thì trời ${dem ? 'đã tối' : 'còn sáng'}, kim ngắn chỉ ${h}. Lúc đó Hổ ${v.viec}.`,
    maCau: `mn:buoi:${v.viec}:${maMat(mat)}`,
  };
}

function raMotNgay(bac: Bac): CauMotNgay[] {
  const v = () => motTrong(VIEC_NGAY);
  // Dễ: mặt đủ số; nối bộ việc bất kỳ; 4 đồng hồ, có giờ liền kề.
  if (bac === 1) {
    return khongTrung(['n', 'dh', 'dh', 'n', 'dh'], (k) => (k === 'n' ? cauNoi(boViec(null), 'du') : cauDongHoViec(v(), 'du')));
  }
  // Vừa: mặt chỉ có 12, 3, 6, 9; giờ cho bằng đồng hồ số; việc nào làm trước (so giờ và buổi).
  if (bac === 2) {
    return khongTrung(['n', 'so', 'tr', 'dh', 'n'], (k) =>
      k === 'n' ? cauNoi(boViec(true), 'it') : k === 'tr' ? cauTruoc('it') : cauDongHoViec(v(), 'it', k === 'so'));
  }
  // Khó: mặt không số, kim cùng màu; xếp 3–4 việc theo thứ tự; "8 giờ tối" khác "8 giờ sáng";
  // cặp việc dễ nhầm (hỏi trước / sau); nhiễu đồng hồ đổi kim.
  return khongTrung(['sx3', 'buoi', 'tr', 'dh', 'sx4'], (k) => {
    if (k === 'sx3' || k === 'sx4') return cauSapXep(k === 'sx3' ? 3 : 4, 'khong');
    if (k === 'buoi') return cauBuoi('khong');
    if (k === 'tr') return cauTruoc('khong', motTrong(['truoc', 'sau'] as const), true);
    return cauDongHoViec(v(), 'khong');
  });
}

/* ─────────── 3. Tờ lịch bóc ─────────── */

const TEN_LECH: Record<number, string> = { 0: 'Hôm nay', 1: 'Ngày mai', [-1]: 'Hôm qua', 2: 'Ngày kia', [-2]: 'Hôm kia' };
export const tenLech = (l: number) => TEN_LECH[l];

function cauToLich(homNay: number, lech: CauToLich['lech'], goc: CauToLich['goc'], hoi: 'thu' | 'ngay', k: number): CauToLich {
  const ngay = rand(5, 25);
  const dung = m7(homNay + lech);
  const thuGoc = m7(homNay + goc);
  const ngayGoc = ngay + goc;
  const sg = Math.sign(lech - goc);
  const chonThu = () => {
    // Nhiễu: đếm nhầm chiều, đếm thừa/thiếu 1 ngày, dừng ở hôm nay. Không đưa thứ của tờ lịch đã cho vào.
    const nhieu = [m7(homNay - lech), m7(homNay + lech + sg), m7(homNay + lech - sg), homNay]
      .filter((x) => x !== dung && x !== thuGoc);
    return boChon(dung, nhieu, k, () => {
      let x = rand(0, 6);
      while (x === thuGoc) x = rand(0, 6);
      return x;
    });
  };
  const chonNgay = () => {
    const nhieu = [ngay + lech + sg, ngay + lech - sg, ngay, ngay - lech].filter((x) => x !== ngay + lech && x !== ngayGoc);
    return boChon(ngay + lech, tron(nhieu), k, () => {
      let x = ngay + rand(-3, 3);
      while (x === ngayGoc) x = ngay + rand(-3, 3);
      return x;
    });
  };
  const chon = hoi === 'thu' ? chonThu() : chonNgay();
  const buoc = Math.abs(lech - goc);
  const chieu = lech > goc ? 'tiếp' : 'lùi';
  const chuoi = Array.from({ length: buoc + 1 }, (_, i) => thu(m7(thuGoc + i * sg))).join(', ');
  const tenHoi = tenLech(lech);
  const tenGoc = tenLech(goc);
  let de: string;
  let goiY: [string, string];
  let khen: string;
  if (hoi === 'ngay') {
    de = `${tenGoc} là ${thu(thuGoc)}, ngày ${ngayGoc}. ${tenHoi} là ngày bao nhiêu?`;
    goiY = goc === 0
      ? [
        lech > 0 ? `${tenHoi} là ${buoc} ngày nữa. Mỗi ngày qua thì số ngày thêm 1.` : `${tenHoi} là ${buoc} ngày trước. Lùi một ngày thì số ngày bớt 1.`,
        `Đếm ${chieu} ${buoc} ngày từ ngày ${ngayGoc}.`,
      ]
      : [
        `Từ ${tenGoc.toLowerCase()} đến ${tenHoi.toLowerCase()} là ${buoc} ngày, đi qua hôm nay.`,
        `Đếm ${chieu} ${buoc} ngày từ ngày ${ngayGoc}.`,
      ];
    khen = `Đúng rồi! Từ ngày ${ngayGoc} đếm ${chieu} ${buoc} ngày là ngày ${ngay + lech}. ${tenHoi} là ${thu(dung)}, ngày ${ngay + lech}.`;
  } else if (goc !== 0) {
    de = `${tenGoc} là ${thu(thuGoc)}. ${tenHoi} là thứ mấy?`;
    goiY = [
      `${tenGoc} là ${thu(thuGoc)} thì hôm nay là ngày ngay ${goc < 0 ? 'sau' : 'trước'} đó.`,
      `Từ ${thu(thuGoc)} đếm ${chieu}: hôm nay, rồi ${buoc > 2 ? 'thêm 2 ngày nữa' : tenHoi.toLowerCase()}.`,
    ];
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
  // Dễ: ngày kia / hôm kia, 4 lựa chọn.
  if (bac === 1) return khongTrung<CauToLich, CauToLich['lech']>([2, -2, motTrong([1, -1] as const), 2, -2], (l) => cauToLich(t(), l, 0, 'thu', 4));
  // Vừa: hai bước (biết hôm qua tìm ngày mai, biết ngày mai tìm hôm qua); tìm số ngày trên tờ lịch.
  if (bac === 2) {
    return khongTrung(['qm', 'ng', 'k', 'mq', 'ng'], (k) => {
      if (k === 'qm') return cauToLich(t(), 1, -1, 'thu', 4);
      if (k === 'mq') return cauToLich(t(), -1, 1, 'thu', 4);
      if (k === 'ng') return cauToLich(t(), motTrong([1, -1, 2, -2] as const), 0, 'ngay', 4);
      return cauToLich(t(), motTrong([2, -2] as const), 0, 'thu', 4);
    });
  }
  // Khó: ba bước (hôm qua → ngày kia, ngày mai → hôm kia); số ngày khi tờ lịch cho sẵn là hôm qua / ngày mai.
  return khongTrung(['qk', 'ngq', 'mk', 'hai', 'ngm'], (k) => {
    if (k === 'qk') return cauToLich(t(), 2, -1, 'thu', 4);
    if (k === 'mk') return cauToLich(t(), -2, 1, 'thu', 4);
    if (k === 'ngq') return cauToLich(t(), motTrong([1, 2] as const), -1, 'ngay', 4);
    if (k === 'ngm') return cauToLich(t(), motTrong([-1, -2] as const), 1, 'ngay', 4);
    return motTrong([true, false]) ? cauToLich(t(), 1, -1, 'thu', 4) : cauToLich(t(), -1, 1, 'thu', 4);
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
    de: trong.length === 1 ? 'Một toa tàu bị trống. Toa đó là ngày nào?' : `${['Hai', 'Ba', 'Bốn'][trong.length - 2]} toa tàu bị trống. Toa có dấu hỏi là ngày nào?`,
    goiY: ['Các toa xếp từ thứ Hai đến Chủ nhật. Đọc các toa từ đầu tàu: thứ Hai, thứ Ba…', canh],
    khen: `Đúng rồi! ${k === 0 ? 'Thứ Hai đứng đầu tuần' : `Sau ${thu(k - 1)} là ${thu(k)}`}. Một tuần có 7 ngày.`,
    maCau: `tau:thieu:${[...trong].sort().join(',')}:${k}`,
  };
}

/** `che`: số toa che thêm (ngoài toa đáp án) — bậc Khó che cả toa cần tìm để bé phải nhớ thứ tự. */
function cauSauTruoc(kieu: 'sau' | 'truoc', x: number, soChon: number, che = -1): CauTau {
  const dung = m7(kieu === 'sau' ? x + 1 : x - 1);
  const trong = che < 0 ? [] : [dung, ...tron([0, 1, 2, 3, 4, 5, 6].filter((i) => i !== dung && i !== x)).slice(0, che)];
  const vong = (kieu === 'sau' && x === 6) || (kieu === 'truoc' && x === 0);
  return {
    loai: 'tau-bay-ngay', kieu, moc: x, trong, dung,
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
    maCau: `tau:${kieu}:${x}:${[...trong].sort().join(',')}`,
  };
}

/** Ngày ở giữa thứ a và thứ a + 2 (có thể vòng tuần: giữa thứ Bảy và thứ Hai là Chủ nhật).
 *  `che`: số toa che thêm ngoài toa đáp án (-1: không che toa nào). */
function cauGiua(a: number, che = -1): CauTau {
  const dung = m7(a + 1);
  const b = m7(a + 2);
  const vong = a + 2 > 6;
  const trong = che < 0 ? [] : [dung, ...tron([0, 1, 2, 3, 4, 5, 6].filter((i) => i !== dung && i !== a && i !== b)).slice(0, che)];
  return {
    loai: 'tau-bay-ngay', kieu: 'giua', moc: a, trong, dung,
    chon: boChon(dung, [m7(a + 3), m7(a - 1), b], 4, () => rand(0, 6)),
    de: `Ngày nào ở giữa ${thu(a)} và ${thu(b)}?`,
    goiY: vong
      ? [`Sau ${thu(a)} là ngày nào? Trước ${thu(b)} là ngày nào?`, 'Hết tuần này là sang tuần mới: Chủ nhật rồi đến thứ Hai.']
      : [`Tìm toa ${thu(a)} và toa ${thu(b)} trên đoàn tàu.`, 'Toa nằm giữa hai toa đó là ngày cần tìm.'],
    khen: `Đúng rồi! ${hoa(thu(a))}, ${thu(dung)}, ${thu(b)}. ${hoa(thu(dung))} ở giữa.`,
    maCau: `tau:giua:${a}:${[...trong].sort().join(',')}`,
  };
}

function raTau(bac: Bac): CauTau[] {
  const trongNgau = (n: number) => tron([0, 1, 2, 3, 4, 5, 6]).slice(0, n);
  const thieu = (n: number) => { const tr = trongNgau(n); return cauThieu(tr, motTrong(tr), 4); };
  // Dễ: hai toa trống; có vòng tuần (sau Chủ nhật, trước thứ Hai); 4 lựa chọn.
  if (bac === 1) {
    return khongTrung(['t', 's', 't', 'tr', 't'], (k) => {
      if (k === 't') return thieu(2);
      return k === 's' ? cauSauTruoc('sau', rand(0, 6), 4) : cauSauTruoc('truoc', rand(0, 6), 4);
    });
  }
  // Vừa: ba toa trống; ngày ở giữa hai ngày (toa giữa bị che); sau / trước có vòng tuần.
  if (bac === 2) {
    return khongTrung(['t', 'g', 't', 'st', 't'], (k) => {
      if (k === 't') return thieu(3);
      if (k === 'g') return cauGiua(rand(0, 4), 0);
      return cauSauTruoc(motTrong(['sau', 'truoc'] as const), rand(0, 6), 4);
    });
  }
  // Khó: bốn toa trống; ở giữa có vòng tuần; sau / trước mà toa cần tìm và hai toa khác bị che.
  return khongTrung(['t', 'g', 'st', 't', 'g'], (k) => {
    if (k === 't') return thieu(4);
    if (k === 'g') return cauGiua(rand(0, 6), 2);
    return cauSauTruoc(motTrong(['sau', 'truoc'] as const), rand(0, 6), 4, 2);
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
  if (kieu === 'tuan-sau') {
    const d = thuCuaNgay(moc, thang);
    const n = moc + 7;
    return {
      ...base, dung: n, chon: [],
      de: `Ngày ${moc} ${tenThang} là ${thu(d)}. ${hoa(thu(d))} tuần sau là ngày mấy? Con chạm vào ô đó.`,
      goiY: [`Tìm ô số ${moc}. Cùng là ${thu(d)} thì ở cùng một cột.`, `Tuần sau ở ngay hàng dưới. Một tuần có 7 ngày: ${moc} thêm 7.`],
      khen: `Đúng rồi! Đi xuống một hàng trong cột ${THU_NGAN[d]}: ${moc} thêm 7 là ${n}. ${hoa(thu(d))} tuần sau là ngày ${n}.`,
      maCau: `lich:tuansau:${thang}:${moc}`,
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

/** Các ngày thứ Hai mà cả tuần (thứ Hai → Chủ nhật) nằm trọn trong tháng. */
const dauTuan = (thang: number) => ngayCuaThu(0, thang).filter((n) => n + 6 <= soNgayThang(thang));

/** Một hàng tuần của lịch tháng thật năm 2027 (không cần cả tờ lịch tháng).
 *  tuan-thu: ngày n là thứ mấy (số nào cũng hiện). tuan-ngay: vài ô bị che, thứ t là ngày mấy. */
function cauTuan(kieu: 'tuan-thu' | 'tuan-ngay', thang: number, soChe: number): CauLich {
  const nam = NAM_LICH;
  const dau = motTrong(dauTuan(thang));
  const tenThang = `tháng ${thang}`;
  if (kieu === 'tuan-thu') {
    const d = rand(0, 6);
    const n = dau + d;
    return {
      loai: 'lich-thang-5', kieu, thang, nam, moc: n, dau, dung: d,
      chon: boChon(d, tron([m7(d + 1), m7(d - 1), m7(d + 2)]), 4, () => rand(0, 6)),
      de: `Đây là một tuần của ${tenThang}. Ngày ${n} là thứ mấy?`,
      goiY: [`Tìm ô số ${n} trên hàng tuần.`, `Từ ô số ${n}, nhìn thẳng lên hàng chữ ở trên xem là thứ mấy.`],
      khen: `Đúng rồi! Ô số ${n} nằm dưới chữ ${THU_NGAN[d]}. Ngày ${n} ${tenThang} là ${thu(d)}.`,
      maCau: `lich:tuanthu:${thang}:${n}`,
    };
  }
  // Che ô cần tìm và vài ô khác, luôn chừa ít nhất một ô có số để bé đếm tiếp / đếm lùi.
  const t = rand(0, 6);
  const an = [t, ...tron([0, 1, 2, 3, 4, 5, 6].filter((i) => i !== t)).slice(0, soChe)].sort((a, b) => a - b);
  const n = dau + t;
  const hien = [0, 1, 2, 3, 4, 5, 6].filter((i) => !an.includes(i));
  const gan = hien.reduce((g, i) => (Math.abs(i - t) < Math.abs(g - t) ? i : g), hien[0]);
  const xa = Math.abs(gan - t);
  return {
    loai: 'lich-thang-5', kieu, thang, nam, moc: t, dau, an, dung: n,
    chon: boChon(n, tron([n + 1, n - 1, n + 2, n - 2].filter((x) => x >= 1 && x <= soNgayThang(thang))), 4, () => {
      let x = n + rand(-3, 3);
      while (x < 1 || x > soNgayThang(thang)) x = n + rand(-3, 3);
      return x;
    }),
    de: `Đây là một tuần của ${tenThang}, có ${an.length === 1 ? 'một ô' : 'vài ô'} bị che. ${hoa(thu(t))} là ngày mấy?`,
    goiY: ['Các ngày trong tuần đi liền nhau: ô sau hơn ô trước 1.', `Ô ${thu(gan)} là ngày ${dau + gan}. Từ đó đếm ${gan < t ? 'tiếp' : 'lùi'} ${xa} ô tới ${thu(t)}.`],
    khen: `Đúng rồi! Ngày ${dau + gan} là ${thu(gan)}, đếm ${gan < t ? 'tiếp' : 'lùi'} ${xa} ngày là ngày ${n}. ${hoa(thu(t))} là ngày ${n}.`,
    maCau: `lich:tuanngay:${thang}:${dau}:${an.join(',')}:${t}`,
  };
}

function raLich(bac: Bac): CauLich[] {
  const thangNgau = () => rand(1, 12);
  const ngay = (thang: number, lo = 1, hi = soNgayThang(thang)) => rand(lo, hi);
  // Dễ: một hàng tuần — ngày này là thứ mấy, thứ này là ngày mấy (che 1 ô); một câu tờ lịch tháng 5.
  if (bac === 1) {
    return khongTrung(['tt', 'tn', 't5', 'tn', 'tt'], (k) =>
      k === 'tt' ? cauTuan('tuan-thu', thangNgau(), 0) : k === 'tn' ? cauTuan('tuan-ngay', thangNgau(), 0) : cauLich('thu-may', 5, ngay(5), 4));
  }
  // Vừa: hàng tuần che 3–4 ô (đếm nhiều bước); tờ lịch tháng bất kỳ: ngày là thứ mấy, thứ … đầu tiên.
  if (bac === 2) {
    return khongTrung(['tn', 't', 'tn', 'd', 'tn'], (k, i) => {
      const th = thangNgau();
      if (k === 'tn') return cauTuan('tuan-ngay', th, i === 2 ? 3 : 2);
      return k === 't' ? cauLich('thu-may', th, ngay(th), 4) : cauLich('dau-tien', th, rand(0, 6), 0);
    });
  }
  // Khó: xem lịch cả tháng — thứ đó tuần sau là ngày mấy, thứ cuối cùng, ngày cuối tháng là thứ mấy,
  // đếm số ngày của một thứ; tháng có bao nhiêu ngày (ít gặp).
  return khongTrung(['ts', 'dem', 'c', 't', motTrong(['sn', 'ts'])], (k) => {
    const th = thangNgau();
    if (k === 'sn') return cauLich('so-ngay', th, 0, 3);
    if (k === 'ts') return cauLich('tuan-sau', th, ngay(th, 1, soNgayThang(th) - 7), 0);
    if (k === 't') return cauLich('thu-may', th, ngay(th, 20), 4);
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
