// Vườn Mầm — khu học cho bé mẫu giáo 3–6 tuổi (lớp Mầm / Chồi / Lá).
//
// Bé chưa biết đọc nên MỌI câu hỏi đều được đọc to (speakText → /api/tts), mọi câu trả lời là chạm hoặc tô.
// Ba dạng bài dùng chung cho cả 3 lớp: 'nghe-cham' (nghe rồi chạm hình đúng), 'dem' (chạm để bỏ đủ số vật vào giỏ),
// 'to' (tô nét / tô chữ theo mẫu). Mỗi bài gắn một trong 5 lĩnh vực của Chương trình Giáo dục mầm non
// để Góc bố mẹ báo cáo theo đúng cách cô giáo đánh giá ở trường.
//
// Dữ liệu tĩnh, không gọi API. Kiểm bằng `npm run kiem:vuon-mam` (scripts/kiem-vuon-mam.ts).

import { AM_DAU, CHU_CAI, CHU_DE_LAN, VAT, tenAmVan, type NhomVat } from './vuonMamKho';

export type LopMN = 'mam' | 'choi' | 'la';

export const LOP_MN: { ma: LopMN; ten: string; tuoi: string; anh: string }[] = [
  { ma: 'mam', ten: 'Lớp Mầm', tuoi: '3–4 tuổi', anh: '/assets/icons/tho_trang.jpg' },
  { ma: 'choi', ten: 'Lớp Chồi', tuoi: '4–5 tuổi', anh: '/assets/icons/cun_con.jpg' },
  { ma: 'la', ten: 'Lớp Lá', tuoi: '5–6 tuổi', anh: '/assets/icons/su_tu_con.jpg' },
];

/** Linh vật Vườn Mầm: hổ con của app (cùng ảnh ở Khảo sát đầu vào). */
export const LINH_VAT = '/icons/khao_sat/15_tiger_mascot.webp';

export const laLopMN = (v: string | null | undefined): v is LopMN => v === 'mam' || v === 'choi' || v === 'la';
export const tenLopMN = (v: LopMN) => LOP_MN.find((l) => l.ma === v)!.ten;

/** Lớp mẫu giáo theo năm sinh, tính như trường mầm non: tuổi = năm bắt đầu năm học − năm sinh
 *  (năm học bắt đầu tháng 9). 3 tuổi → Mầm, 4 → Chồi, 5 → Lá; 6 tuổi trở lên → null (vào lớp 1). */
export function lopTheoNgaySinh(ngaySinh: string | null | undefined, homNay = new Date()): LopMN | null {
  const nam = Number((ngaySinh ?? '').slice(0, 4));
  if (!nam) return null;
  const namHoc = homNay.getMonth() >= 8 ? homNay.getFullYear() : homNay.getFullYear() - 1;
  const tuoi = namHoc - nam;
  if (tuoi >= 6) return null;
  if (tuoi >= 5) return 'la';
  if (tuoi === 4) return 'choi';
  return 'mam';
}

export type LinhVuc = 'nhan-thuc' | 'ngon-ngu' | 'the-chat' | 'tinh-cam' | 'tham-my';
export const LINH_VUC: { ma: LinhVuc; ten: string }[] = [
  { ma: 'nhan-thuc', ten: 'Nhận thức' },
  { ma: 'ngon-ngu', ten: 'Ngôn ngữ' },
  { ma: 'the-chat', ten: 'Thể chất' },
  { ma: 'tinh-cam', ten: 'Tình cảm – xã hội' },
  { ma: 'tham-my', ten: 'Thẩm mỹ' },
];

export type MaGoc = 'chu-cai' | 'con-so' | 'kham-pha' | 'tri-tue' | 'ke-chuyen' | 'dong-dao' | 'be-ngoan' | 'cung-bo-me';
export const GOC: { ma: MaGoc; ten: string; anh: string; mau: 'pink' | 'purple' | 'sky' | 'orange' | 'amber' | 'green' }[] = [
  { ma: 'chu-cai', ten: 'Chữ cái', anh: '/icons/01_the_chu_cai_ABC.png', mau: 'pink' },
  { ma: 'con-so', ten: 'Con số', anh: '/icons/02_the_so_dem_123.png', mau: 'purple' },
  { ma: 'kham-pha', ten: 'Khám phá', anh: '/icons/03_the_be_lam_thi_nghiem.png', mau: 'sky' },
  { ma: 'tri-tue', ten: 'Trí tuệ', anh: '/icons/03_huy_hieu_muc_tieu.png', mau: 'purple' },
  { ma: 'ke-chuyen', ten: 'Kể chuyện', anh: '/icons/06_ho_con_doc_sach.png', mau: 'orange' },
  { ma: 'dong-dao', ten: 'Nghệ thuật', anh: 'trong', mau: 'amber' },
  { ma: 'be-ngoan', ten: 'Bé ngoan', anh: '/icons/09_huy_chuong.png', mau: 'green' },
  { ma: 'cung-bo-me', ten: 'Cùng bố mẹ', anh: '/icons/khao_sat/09_heart_notice.webp', mau: 'pink' },
];

/** Hình trong Vườn Mầm lấy từ ẢNH SẴN CÓ của app (kho ảnh admin — xem app/lib/vuonMamKho.ts), không vẽ icon mới.
 *  Thứ kho không có: màu (ô màu), hình học (SVG), gương mặt cảm xúc (emoji tạm, chờ admin tải ảnh). */
// Xuất lại cho nơi khác dùng: tách giá trị và kiểu — webpack không nhận `export { X, type Y } from` (lỗi "VAT is not exported").
export { VAT };
export type { Vat, NhomVat } from './vuonMamKho';

/** Ô màu (không có ảnh màu trong kho). */
export const MAU: Record<string, { ten: string; hex: string }> = {
  do: { ten: 'màu đỏ', hex: '#ef4444' },
  vang: { ten: 'màu vàng', hex: '#facc15' },
  'xanh-la': { ten: 'màu xanh lá cây', hex: '#22c55e' },
  'xanh-duong': { ten: 'màu xanh dương', hex: '#3b82f6' },
  tim: { ten: 'màu tím', hex: '#a855f7' },
  cam: { ten: 'màu cam', hex: '#f97316' },
  hong: { ten: 'màu hồng', hex: '#f472b6' },
  nau: { ten: 'màu nâu', hex: '#92400e' },
  trang: { ten: 'màu trắng', hex: '#ffffff' },
  den: { ten: 'màu đen', hex: '#111827' },
};
/** Hình học vẽ bằng SVG (kho có tam giác, chữ nhật nhưng không có tròn, vuông). */
export const HINH: Record<string, string> = { tron: 'hình tròn', vuong: 'hình vuông', 'tam-giac': 'hình tam giác', 'chu-nhat': 'hình chữ nhật' };
/** Gương mặt cảm xúc: kho ảnh CHƯA CÓ — tạm dùng emoji, xin admin tải ảnh khoá "cam-xuc:vui|buon|gian|ngac-nhien|so". */
export const CAM_XUC: Record<string, { ten: string; anh: string; emoji: string }> = {
  vui: { ten: 'vui', anh: 'cam-xuc:vui', emoji: '😄' },
  buon: { ten: 'buồn', anh: 'cam-xuc:buon', emoji: '😢' },
  gian: { ten: 'giận', anh: 'cam-xuc:gian', emoji: '😠' },
  'ngac-nhien': { ten: 'ngạc nhiên', anh: 'cam-xuc:ngac-nhien', emoji: '😮' },
  so: { ten: 'sợ', anh: 'cam-xuc:so', emoji: '😨' },
  ngu: { ten: 'buồn ngủ', anh: 'cam-xuc:ngu', emoji: '😴' },
};

/** Một lựa chọn: id trong VAT · "kho:<khoá ảnh>" · "mau:<id>" · "hinh:<id>" · "cx:<id>" · "so:<n>" (chữ số) ·
 *  "co:<phần trăm>:<id VAT>" (cùng hình, cỡ khác nhau) · chữ cái (khi `chu`).
 *  `hinhHoi`: hình hiện phía trên các lựa chọn (vd "Có mấy con mèo?" → 4 con mèo). */
export type CauNghe = {
  hoi: string; dung: string; chon: string[]; khen?: string; chu?: boolean;
  /** Hình phía trên lựa chọn; `bong` = phủ đen thành cái bóng (trò "Bóng của con gì?"). */
  hinhHoi?: { x: string; so: number; bong?: boolean };
  /** Dãy hình theo quy luật, ô cuối là chỗ trống (trò "Tiếp theo là gì?"). */
  day?: string[];
  /** Từ tiếng Anh đọc trước câu hỏi (Tiếng Anh mầm). */
  noiEn?: string;
};
/** Tô: 'net' dùng nét cơ bản của Luyện viết chữ (NET_CO_BAN.ma), 'chu' tô một chữ cái. */
export type MauTo = { kieu: 'net'; ma: string; ten: string } | { kieu: 'chu'; chu: string; ten: string };

/** Hàm số ngẫu nhiên [0, 1) — mặc định Math.random; script kiểm truyền hàm có hạt để chạy lại được. */
export type Rng = () => number;

/** Ảnh đại diện của bài / góc: id trong VAT, đường ảnh tĩnh "/…", hoặc "mau:…", "hinh:…", "cx:…". */
type BaiChung = { ma: string; ten: string; anh: string; goc: MaGoc; lop: LopMN[]; linhVuc: LinhVuc };
export type Bai =
  /** `cau`: câu viết tay (mỗi lần bốc ngẫu nhiên `soCau` câu); `sinh`: sinh một câu ngẫu nhiên. */
  | (BaiChung & { loai: 'nghe-cham'; cau?: CauNghe[]; sinh?: (r: Rng) => CauNghe; soCau?: number })
  /** Mỗi lượt bốc ngẫu nhiên một vật trong `vat` và một số từ 1 tới `toiDa`. */
  | (BaiChung & { loai: 'dem'; vat: string[]; toiDa: number })
  | (BaiChung & { loai: 'to'; mau: MauTo[] })
  /** Lật thẻ trí nhớ: `soCap` cặp hình lấy từ `kho`. */
  | (BaiChung & { loai: 'lat-the'; kho: string[]; soCap: number })
  /** Việc nào trước, việc nào sau: mỗi lượt một dãy, bé chạm theo đúng thứ tự. */
  | (BaiChung & { loai: 'sap-xep'; day: { hoi: string; buoc: { x: string; ten: string }[] }[] })
  /** Đưa con vật về nhà: mỗi con một lượt, chạm đúng "nhà" theo nhóm. */
  | (BaiChung & { loai: 've-nha'; nha: { nhom: NhomVat; ten: string; anh: string }[] })
  /** Đi chợ giúp mẹ: mua đủ `soMon` món, mỗi món 1…`toiDa` cái. */
  | (BaiChung & { loai: 'di-cho'; kho: string[]; soMon: number; toiDa: number })
  /** Ghép tranh: ảnh tĩnh cắt thành `manh` mảnh (4 = 2×2, 6 = 3×2, 9 = 3×3), chạm 2 mảnh để đổi chỗ. */
  | (BaiChung & { loai: 'ghep'; tranh: string[]; manh: 4 | 6 | 9 })
  /** Tìm điểm khác: hai bảng `o` hình, bảng phải khác `soKhac` ô. */
  | (BaiChung & { loai: 'khac'; kho: string[]; o: 6 | 9; soKhac: number })
  /** Mê cung ngón tay: lưới `co`×`co`, dẫn `vat` tới `dich`. */
  | (BaiChung & { loai: 'me-cung'; co: number; vat: string[]; dich: string[] })
  /** Tô màu tranh nét (app/lib/vuonMamTranh.ts). */
  | (BaiChung & { loai: 'to-mau'; tranh: string[] })
  /** Gõ trống theo đồng dao (app/lib/dongDao.ts, `slug`). */
  | (BaiChung & { loai: 'go-trong'; dongDao: string[] })
  /** Bé nói tên hình (nhận giọng nói của trình duyệt — useNoi). */
  | (BaiChung & { loai: 'noi'; kho: string[] })
  /** Truyện bé chọn (app/lib/vuonMamTruyen.ts). */
  | (BaiChung & { loai: 'truyen'; truyen: string });

/** Tên đọc to của một lựa chọn. */
export function tenLuaChon(x: string): string {
  if (x.startsWith('mau:')) return MAU[x.slice(4)]?.ten ?? x;
  if (x.startsWith('hinh:')) return HINH[x.slice(5)] ?? x;
  if (x.startsWith('cx:')) return CAM_XUC[x.slice(3)]?.ten ?? x;
  if (x.startsWith('so:')) return `số ${x.slice(3)}`;
  if (x.startsWith('kho:')) return tenAmVan(x.slice(4));
  if (x.startsWith('co:')) {
    const [, pt, id] = x.split(':');
    return `${VAT[id]?.ten ?? id} ${Number(pt) >= 90 ? 'to' : Number(pt) >= 60 ? 'vừa' : 'nhỏ'}`;
  }
  return VAT[x]?.ten ?? `chữ ${x}`;
}

// ── Bộ sinh câu ngẫu nhiên ─────────────────────────────────────────────────────────────────────────────
const bocMot = <T,>(xs: readonly T[], r: Rng): T => xs[Math.floor(r() * xs.length)];
export function tron<T>(xs: readonly T[], r: Rng = Math.random): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const bocKhac = <T,>(xs: readonly T[], tru: T[], n: number, r: Rng): T[] => tron(xs.filter((x) => !tru.includes(x)), r).slice(0, n);
const hoa = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const theoNhom = (...nhom: NhomVat[]) => Object.keys(VAT).filter((k) => VAT[k].nhom.some((n) => nhom.includes(n)));
const MAU_TIM = ['{T} ở đâu nhỉ?', 'Bé tìm {t} nào!', '{T} đâu rồi?', 'Chạm vào {t} nhé!', 'Đâu là {t}?'];

/** "Tìm hình": đáp án và 2 lựa chọn nhiễu cùng một nhóm (con vật với con vật, quả với quả…). */
export const sinhTim = (kho: string[]) => (r: Rng): CauNghe => {
  const dung = bocMot(kho, r);
  const ten = VAT[dung].ten;
  return { hoi: bocMot(MAU_TIM, r).replace('{T}', hoa(ten)).replace('{t}', ten), dung, chon: tron([dung, ...bocKhac(kho, [dung], 2, r)], r), khen: `Đúng rồi! Đây là ${ten}.` };
};

/** "Phân loại": 1 hình thuộc nhóm hỏi, 2 hình thuộc nhóm khác. */
const HOI_NHOM: Partial<Record<NhomVat, string[]>> = {
  xe: ['Cái nào là xe?', 'Đâu là phương tiện giao thông?'],
  nuoc: ['Con nào sống dưới nước?', 'Con nào bơi giỏi dưới nước?'],
  bay: ['Con nào biết bay?', 'Con nào bay trên trời?'],
  qua: ['Đâu là quả?', 'Bé tìm một loại quả nào!'],
  rau: ['Đâu là rau củ?', 'Mẹ nấu canh bằng cái nào?'],
  nuoi: ['Con nào là vật nuôi trong nhà?', 'Con nào sống ở nhà mình?'],
  rung: ['Con nào sống trong rừng?', 'Con nào là thú rừng?'],
  'do-hoc': ['Cái nào là đồ dùng học tập?', 'Bé mang cái nào đi học?'],
  'quan-ao': ['Cái nào để mặc?', 'Đâu là quần áo?'],
  'do-choi': ['Đâu là đồ chơi?', 'Bé chơi với cái nào?'],
};
export const sinhPhanLoai = (cacNhom: NhomVat[]) => (r: Rng): CauNghe => {
  const nhom = bocMot(cacNhom, r);
  const dung = bocMot(theoNhom(nhom), r);
  // Lựa chọn nhiễu thuộc nhóm khác. Hỏi "Đâu là quả?" thì bỏ những rau tên có chữ "quả" (quả bí ngô, quả bầu) cho khỏi rối.
  const khac = Object.keys(VAT).filter(
    (k) => !VAT[k].nhom.includes(nhom) && VAT[k].nhom.some((n) => cacNhom.includes(n)) && !(nhom === 'qua' && VAT[k].ten.startsWith('quả ')),
  );
  return { hoi: bocMot(HOI_NHOM[nhom]!, r), dung, chon: tron([dung, ...bocKhac(khac, [], 2, r)], r), khen: `Đúng rồi! Đây là ${VAT[dung].ten}.` };
};

/** "Có mấy…": hiện n hình giống nhau, bé chạm đúng chữ số. */
export const sinhCoMay = (kho: string[], toiDa: number) => (r: Rng): CauNghe => {
  const x = bocMot(kho, r);
  const so = 1 + Math.floor(r() * toiDa);
  const nhieu = bocKhac(Array.from({ length: Math.max(toiDa, 3) }, (_, k) => k + 1), [so], 2, r);
  return { hoi: `Có mấy ${VAT[x].ten}?`, dung: `so:${so}`, chon: tron([`so:${so}`, ...nhieu.map((n) => `so:${n}`)], r), hinhHoi: { x, so }, khen: `Đúng rồi! Có ${so} ${VAT[x].ten}.` };
};

/** "Số mấy đâu?": nhận mặt chữ số. */
export const sinhNhanSo = (toiDa: number) => (r: Rng): CauNghe => {
  const so = 1 + Math.floor(r() * toiDa);
  const gan = [so - 1, so + 1, so + 2, so - 2].filter((n) => n >= 1 && n <= Math.max(toiDa, 3));
  const nhieu = bocKhac(gan.length >= 2 ? gan : Array.from({ length: Math.max(toiDa, 3) }, (_, k) => k + 1), [so], 2, r);
  return { hoi: bocMot([`Số ${so} đâu nhỉ?`, `Bé tìm số ${so} nào!`, `Chạm vào số ${so} nhé!`], r), dung: `so:${so}`, chon: tron([`so:${so}`, ...nhieu.map((n) => `so:${n}`)], r) };
};

/** "Tìm chữ cái": lựa chọn nhiễu là chữ dễ lẫn (b/d/đ/p, o/ô/ơ…). */
export const sinhTimChu = (cacChu: string[] = CHU_CAI) => (r: Rng): CauNghe => {
  const chu = bocMot(cacChu, r);
  const lan = bocKhac(CHU_DE_LAN[chu] ?? [], [chu], 2, r);
  const nhieu = [...lan, ...bocKhac(CHU_CAI, [chu, ...lan], 2 - lan.length, r)];
  return { hoi: bocMot([`Chữ ${chu} đâu nhỉ?`, `Bé tìm chữ ${chu} nào!`, `Chạm vào chữ ${chu} nhé!`], r), dung: chu, chon: tron([chu, ...nhieu], r), chu: true };
};

/** "Âm đầu": hình nào bắt đầu bằng chữ … (ảnh "am-van:" của vòng tròn âm vần). */
export const sinhAmDau = (r: Rng): CauNghe => {
  const chu = bocMot(Object.keys(AM_DAU), r);
  const anh = bocMot(AM_DAU[chu], r);
  const khac = bocKhac(Object.keys(AM_DAU), [chu], 2, r).map((c) => bocMot(AM_DAU[c], r));
  return { hoi: `Hình nào bắt đầu bằng chữ ${chu}?`, dung: `kho:${anh}`, chon: tron([`kho:${anh}`, ...khac.map((a) => `kho:${a}`)], r), khen: `Đúng rồi! "${hoa(tenAmVan(anh))}" bắt đầu bằng chữ ${chu}.` };
};

/** "To – nhỏ": cùng một hình ở 3 cỡ. */
export const sinhToNho = (kho: string[]) => (r: Rng): CauNghe => {
  const x = bocMot(kho, r);
  const loai = VAT[x].ten.split(' ')[0];
  const to = r() < 0.5;
  const co = ['co:100', 'co:68', 'co:40'];
  const dung = `${to ? co[0] : co[2]}:${x}`;
  return { hoi: `${hoa(loai)} nào ${to ? 'to nhất' : 'nhỏ nhất'}?`, dung, chon: tron(co.map((c) => `${c}:${x}`), r), khen: to ? 'Đúng rồi! Đây là cái to nhất.' : 'Đúng rồi! Đây là cái nhỏ nhất.' };
};

/** "Màu của vật": mỗi vật một màu rõ ràng. */
const MAU_CUA_VAT: [string, string, string][] = [
  ['chuoi', 'vang', 'Quả chuối chín màu gì?'], ['cam', 'cam', 'Quả cam màu gì?'], ['dau', 'do', 'Quả dâu màu gì?'],
  ['gac', 'do', 'Quả gấc màu gì?'], ['chanh', 'xanh-la', 'Quả chanh màu gì?'], ['rau-muong', 'xanh-la', 'Rau muống màu gì?'],
  ['bi-ngo', 'cam', 'Quả bí ngô màu gì?'], ['xe-cuu-hoa', 'do', 'Xe cứu hoả màu gì?'], ['bai-co', 'xanh-la', 'Bãi cỏ màu gì?'],
  ['bau-troi', 'xanh-duong', 'Bầu trời màu gì?'], ['bien', 'xanh-duong', 'Nước biển màu gì?'], ['gau-truc', 'den', 'Bộ lông gấu trúc có màu trắng và màu gì?'],
  ['gau-bac-cuc', 'trang', 'Gấu bắc cực màu gì?'], ['chom-chom', 'do', 'Quả chôm chôm màu gì?'], ['dua', 'xanh-la', 'Vỏ quả dừa màu gì?'],
];
export const sinhMauVat = (r: Rng): CauNghe => {
  const [x, mau, hoi] = bocMot(MAU_CUA_VAT, r);
  const nhieu = bocKhac(['do', 'vang', 'xanh-la', 'xanh-duong', 'cam', 'tim', 'hong', 'nau'], [mau], 2, r);
  return { hoi, dung: `mau:${mau}`, chon: tron([`mau:${mau}`, ...nhieu.map((m) => `mau:${m}`)], r), hinhHoi: { x, so: 1 }, khen: `Đúng rồi! ${MAU[mau].ten.replace('màu', 'Màu')}.` };
};

const TAT_CA: LopMN[] = ['mam', 'choi', 'la'];
const ga = (...ids: string[]) => ids;

const BAI_GOC: Bai[] = [
  // ── Khám phá ───────────────────────────────────────────────────────────────────────────────────────
  { ma: 'con-vat-nuoi', ten: 'Con vật nuôi', anh: 'meo', goc: 'kham-pha', lop: TAT_CA, linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhTim(theoNhom('nuoi')) },
  { ma: 'thu-rung', ten: 'Thú trong rừng', anh: 'su-tu', goc: 'kham-pha', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhTim(theoNhom('rung', 'bo-sat')) },
  { ma: 'duoi-nuoc', ten: 'Con vật dưới nước', anh: 'ca-heo', goc: 'kham-pha', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhTim(theoNhom('nuoc')) },
  { ma: 'biet-bay', ten: 'Con vật biết bay', anh: 'dai-bang', goc: 'kham-pha', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhTim(theoNhom('bay')) },
  { ma: 'phan-loai-con-vat', ten: 'Con này sống ở đâu?', anh: 'rua-bien', goc: 'kham-pha', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhPhanLoai(['nuoc', 'bay', 'nuoi']) }, // không hỏi "sống trong rừng": chim, cá sấu cũng sống trong rừng — dễ rối
  {
    ma: 'tieng-keu', ten: 'Con gì kêu thế?', anh: 'ga-trong', goc: 'kham-pha', lop: TAT_CA, linhVuc: 'nhan-thuc', loai: 'nghe-cham',
    cau: [
      { hoi: 'Con gì kêu meo meo?', dung: 'meo', chon: ['meo', 'cho', 'vit'] },
      { hoi: 'Con gì kêu gâu gâu?', dung: 'cho', chon: ['ga', 'cho', 'bo'] },
      { hoi: 'Con gì gáy ò ó o mỗi sáng?', dung: 'ga-trong', chon: ['vit', 'lon', 'ga-trong'] },
      { hoi: 'Con gì kêu cạp cạp?', dung: 'vit', chon: ['vit', 'meo', 'de'] },
      { hoi: 'Con gì kêu ụn ỉn?', dung: 'lon', chon: ['bo', 'lon', 'cho'] },
      { hoi: 'Con gì kêu ụm bò?', dung: 'bo', chon: ['bo', 'ngua', 'ga'] },
      { hoi: 'Con gì kêu be be?', dung: 'de', chon: ['de', 'meo', 'vit'] },
      { hoi: 'Con gì kêu ộp ộp?', dung: 'ech', chon: ['ca', 'ech', 'chim'] },
      { hoi: 'Con gì kêu chiếp chiếp?', dung: 'ga-con', chon: ['ga-con', 'bo', 'lon'] },
      { hoi: 'Con gì gầm rất to trong rừng?', dung: 'su-tu', chon: ['tho', 'su-tu', 'meo'] },
      { hoi: 'Con gì hí hí và chạy rất nhanh?', dung: 'ngua', chon: ['ngua', 'rua', 'lon'] },
    ],
  },
  {
    ma: 'an-gi', ten: 'Con vật thích ăn gì?', anh: 'tho', goc: 'kham-pha', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham',
    cau: [
      { hoi: 'Con khỉ thích ăn gì?', dung: 'chuoi', chon: ['chuoi', 'ca', 'coc'], khen: 'Đúng rồi! Khỉ thích ăn chuối.' },
      { hoi: 'Con mèo thích ăn gì?', dung: 'ca', chon: ['ca', 'bap-cai', 'bi'], khen: 'Đúng rồi! Mèo thích ăn cá.' },
      { hoi: 'Con thỏ thích ăn gì?', dung: 'cu-cai', chon: ['ca', 'cu-cai', 'coc'], khen: 'Đúng rồi! Thỏ thích ăn rau củ.' },
      { hoi: 'Con bò ăn gì?', dung: 'bai-co', chon: ['bai-co', 'ca', 'bup-be'], khen: 'Đúng rồi! Bò ăn cỏ.' },
      { hoi: 'Gấu trúc thích ăn gì?', dung: 'mang', chon: ['ca', 'mang', 'cam'], khen: 'Đúng rồi! Gấu trúc ăn măng tre.' },
      { hoi: 'Chim cánh cụt thích ăn gì?', dung: 'ca', chon: ['chuoi', 'bai-co', 'ca'], khen: 'Đúng rồi! Chim cánh cụt ăn cá.' },
      { hoi: 'Con gà thích ăn gì?', dung: 'gao', chon: ['gao', 'ca', 'bup-be'], khen: 'Đúng rồi! Gà thích mổ thóc gạo.' },
      { hoi: 'Con ngựa ăn gì?', dung: 'bai-co', chon: ['ca', 'bai-co', 'keo'], khen: 'Đúng rồi! Ngựa ăn cỏ.' },
      { hoi: 'Hải cẩu thích ăn gì?', dung: 'ca', chon: ['cam', 'bap-cai', 'ca'], khen: 'Đúng rồi! Hải cẩu thích ăn cá.' },
      { hoi: 'Con gấu thích bắt gì dưới suối để ăn?', dung: 'ca', chon: ['ca', 'xe-dap', 'goi'], khen: 'Đúng rồi! Gấu bắt cá dưới suối.' },
    ],
  },
  { ma: 'qua-ngon', ten: 'Quả ngon', anh: 'cam', goc: 'kham-pha', lop: TAT_CA, linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhTim(theoNhom('qua')) },
  { ma: 'rau-cu', ten: 'Rau củ', anh: 'bi-ngo', goc: 'kham-pha', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhTim(theoNhom('rau')) },
  { ma: 'qua-hay-rau', ten: 'Quả hay rau?', anh: 'bap-cai', goc: 'kham-pha', lop: ['la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhPhanLoai(['qua', 'rau']) },
  { ma: 'mau-sac', ten: 'Màu sắc', anh: 'mau:do', goc: 'kham-pha', lop: ['mam', 'choi'], linhVuc: 'nhan-thuc', loai: 'nghe-cham',
    sinh: (r) => {
      const ds = ['do', 'vang', 'xanh-la', 'xanh-duong', 'tim', 'cam', 'hong', 'nau'];
      const m = bocMot(ds, r);
      return { hoi: bocMot([`${hoa(MAU[m].ten)} đâu nhỉ?`, `Bé chạm vào ${MAU[m].ten} nào!`, `Đâu là ${MAU[m].ten}?`], r), dung: `mau:${m}`, chon: tron([`mau:${m}`, ...bocKhac(ds, [m], 2, r).map((x) => `mau:${x}`)], r) };
    } },
  { ma: 'mau-cua-vat', ten: 'Cái này màu gì?', anh: 'chuoi', goc: 'kham-pha', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhMauVat },
  { ma: 'giao-thong', ten: 'Xe cộ', anh: 'xe-buyt', goc: 'kham-pha', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhTim(theoNhom('xe')) },
  {
    ma: 'xe-lam-gi', ten: 'Xe nào làm gì?', anh: 'xe-cuu-hoa', goc: 'kham-pha', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham',
    cau: [
      { hoi: 'Cái gì bay trên trời?', dung: 'may-bay', chon: ['o-to', 'may-bay', 'tau-thuy'], khen: 'Đúng rồi! Máy bay bay trên trời.' },
      { hoi: 'Cái gì đi dưới nước?', dung: 'tau-thuy', chon: ['tau-thuy', 'xe-dap', 'xe-buyt'], khen: 'Giỏi quá! Tàu thuỷ đi dưới nước.' },
      { hoi: 'Xe nào chở được nhiều bạn đi học?', dung: 'xe-buyt', chon: ['xe-dap', 'xe-buyt', 'xe-may'], khen: 'Đúng rồi! Xe buýt chở được nhiều người.' },
      { hoi: 'Xe nào đi chữa cháy?', dung: 'xe-cuu-hoa', chon: ['xe-cuu-thuong', 'xe-cuu-hoa', 'o-to'], khen: 'Đúng rồi! Xe cứu hoả đi chữa cháy.' },
      { hoi: 'Xe nào chở người ốm đi bệnh viện?', dung: 'xe-cuu-thuong', chon: ['xe-cuu-thuong', 'xe-buyt', 'xe-cuu-hoa'], khen: 'Giỏi lắm! Xe cứu thương chở người ốm.' },
      { hoi: 'Cái gì chạy trên đường ray?', dung: 'tau-hoa', chon: ['tau-hoa', 'thuyen', 'xe-may'], khen: 'Đúng rồi! Tàu hoả chạy trên đường ray.' },
      { hoi: 'Cái gì bay lên vũ trụ?', dung: 'tau-vu-tru', chon: ['truc-thang', 'tau-vu-tru', 'xe-tai'], khen: 'Đúng rồi! Tàu vũ trụ bay lên vũ trụ.' },
      { hoi: 'Xe nào chở được nhiều hàng hoá?', dung: 'xe-tai', chon: ['xe-dap', 'taxi', 'xe-tai'], khen: 'Đúng rồi! Xe tải chở hàng.' },
      { hoi: 'Bé tự đạp xe gì?', dung: 'xe-dap', chon: ['xe-dap', 'o-to', 'tau-hoa'], khen: 'Đúng rồi! Bé đạp xe đạp.' },
      { hoi: 'Cái gì có cánh quạt quay trên nóc và bay được?', dung: 'truc-thang', chon: ['khinh-khi-cau', 'truc-thang', 'thuyen'], khen: 'Đúng rồi! Đó là trực thăng.' },
    ],
  },
  { ma: 'nghe-nghiep', ten: 'Nghề nghiệp', anh: 'bac-si', goc: 'kham-pha', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhTim(theoNhom('nghe')) },
  {
    ma: 'ai-lam-gi', ten: 'Ai làm gì?', anh: 'cuu-hoa', goc: 'kham-pha', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham',
    cau: [
      { hoi: 'Ai khám bệnh cho bé?', dung: 'bac-si', chon: ['dau-bep', 'bac-si', 'cuu-hoa'], khen: 'Đúng rồi! Bác sĩ khám bệnh cho bé.' },
      { hoi: 'Ai nấu ăn?', dung: 'dau-bep', chon: ['dau-bep', 'cong-an', 'nong-dan'], khen: 'Đúng rồi! Đầu bếp nấu ăn.' },
      { hoi: 'Ai trồng lúa?', dung: 'nong-dan', chon: ['cuu-hoa', 'nong-dan', 'bac-si'], khen: 'Giỏi quá! Bác nông dân trồng lúa.' },
      { hoi: 'Ai dạy bé học?', dung: 'co-giao', chon: ['co-giao', 'dau-bep', 'cong-an'], khen: 'Đúng rồi! Cô giáo dạy bé học.' },
      { hoi: 'Ai đi chữa cháy?', dung: 'cuu-hoa', chon: ['cong-an', 'nong-dan', 'cuu-hoa'], khen: 'Đúng rồi! Chú lính cứu hoả chữa cháy.' },
      { hoi: 'Ai lái máy bay?', dung: 'phi-cong', chon: ['phi-cong', 'tho-may', 'ca-si'], khen: 'Đúng rồi! Phi công lái máy bay.' },
      { hoi: 'Ai chữa răng cho bé?', dung: 'nha-si', chon: ['hoa-si', 'nha-si', 'buu-ta'], khen: 'Đúng rồi! Nha sĩ chữa răng.' },
      { hoi: 'Ai vẽ tranh?', dung: 'hoa-si', chon: ['hoa-si', 'nong-dan', 'phi-cong'], khen: 'Đúng rồi! Hoạ sĩ vẽ tranh.' },
      { hoi: 'Ai cắt tóc cho bé?', dung: 'tho-cat-toc', chon: ['tho-moc', 'tho-cat-toc', 'y-ta'], khen: 'Đúng rồi! Thợ cắt tóc.' },
      { hoi: 'Ai chữa bệnh cho chó mèo?', dung: 'bac-si-thu-y', chon: ['bac-si-thu-y', 'dau-bep', 'ca-si'], khen: 'Đúng rồi! Bác sĩ thú y.' },
      { hoi: 'Ai đưa thư đến nhà mình?', dung: 'buu-ta', chon: ['cong-an', 'buu-ta', 'tho-may'], khen: 'Đúng rồi! Chú bưu tá đưa thư.' },
      { hoi: 'Ai hát cho mọi người nghe?', dung: 'ca-si', chon: ['ca-si', 'bo-doi', 'nha-khoa-hoc'], khen: 'Đúng rồi! Ca sĩ hát.' },
      { hoi: 'Ai bay lên vũ trụ?', dung: 'phi-hanh-gia', chon: ['phi-hanh-gia', 'thuy-thu', 'lai-xe'], khen: 'Đúng rồi! Nhà du hành vũ trụ.' },
      { hoi: 'Ai may quần áo?', dung: 'tho-may', chon: ['tho-moc', 'tho-may', 'dau-bep'], khen: 'Đúng rồi! Thợ may may quần áo.' },
      { hoi: 'Ai đóng bàn ghế bằng gỗ?', dung: 'tho-moc', chon: ['tho-moc', 'hoa-si', 'y-ta'], khen: 'Đúng rồi! Thợ mộc đóng bàn ghế.' },
    ],
  },
  {
    ma: 'noi-chon', ten: 'Đi đâu nhỉ?', anh: 'truong', goc: 'kham-pha', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham',
    cau: [
      { hoi: 'Bé đi học ở đâu?', dung: 'truong', chon: ['truong', 'benh-vien', 'san-bay'], khen: 'Đúng rồi! Bé đi học ở trường.' },
      { hoi: 'Bị ốm thì đi đâu khám bệnh?', dung: 'benh-vien', chon: ['cong-vien', 'benh-vien', 'thu-vien'], khen: 'Đúng rồi! Đi bệnh viện.' },
      { hoi: 'Mẹ đi mua rau ở đâu?', dung: 'cai-cho', chon: ['cai-cho', 'be-boi', 'san-bay'], khen: 'Đúng rồi! Mẹ đi chợ.' },
      { hoi: 'Bé đi xem các con thú ở đâu?', dung: 'so-thu', chon: ['truong', 'so-thu', 'tiem-banh'], khen: 'Đúng rồi! Vườn bách thú.' },
      { hoi: 'Đi máy bay thì ra đâu?', dung: 'san-bay', chon: ['san-bay', 'cai-cho', 'nha'], khen: 'Đúng rồi! Ra sân bay.' },
      { hoi: 'Bé đọc sách ở đâu?', dung: 'thu-vien', chon: ['thu-vien', 'be-boi', 'trang-trai'], khen: 'Đúng rồi! Thư viện có nhiều sách.' },
      { hoi: 'Bé đi bơi ở đâu?', dung: 'be-boi', chon: ['benh-vien', 'be-boi', 'thu-vien'], khen: 'Đúng rồi! Đi bơi ở bể bơi.' },
      { hoi: 'Mua bánh mì ở đâu?', dung: 'tiem-banh', chon: ['tiem-banh', 'san-bay', 'truong'], khen: 'Đúng rồi! Tiệm bánh.' },
      { hoi: 'Bò, lợn, gà sống ở đâu?', dung: 'trang-trai', chon: ['thu-vien', 'trang-trai', 'be-boi'], khen: 'Đúng rồi! Trang trại.' },
      { hoi: 'Bé chơi cầu trượt, xích đu ở đâu?', dung: 'san-choi', chon: ['san-choi', 'benh-vien', 'cai-cho'], khen: 'Đúng rồi! Sân chơi.' },
    ],
  },
  {
    ma: 'co-the', ten: 'Cơ thể bé', anh: 'khuon-mat', goc: 'kham-pha', lop: TAT_CA, linhVuc: 'nhan-thuc', loai: 'nghe-cham',
    cau: [
      { hoi: 'Bé nhìn bằng gì?', dung: 'mat', chon: ['tai', 'mat', 'mieng'], khen: 'Đúng rồi! Bé nhìn bằng mắt.' },
      { hoi: 'Bé nghe bằng gì?', dung: 'tai', chon: ['tai', 'mui', 'chan-nguoi'], khen: 'Đúng rồi! Bé nghe bằng tai.' },
      { hoi: 'Bé ngửi mùi hoa bằng gì?', dung: 'mui', chon: ['mat', 'canh-tay', 'mui'], khen: 'Đúng rồi! Bé ngửi bằng mũi.' },
      { hoi: 'Bé ăn bằng gì?', dung: 'mieng', chon: ['mieng', 'tai', 'toc'], khen: 'Đúng rồi! Bé ăn bằng miệng.' },
      { hoi: 'Bé nhai cơm bằng gì?', dung: 'rang', chon: ['toc', 'rang', 'mat'], khen: 'Đúng rồi! Bé nhai bằng răng.' },
      { hoi: 'Bé đi, chạy bằng gì?', dung: 'chan-nguoi', chon: ['chan-nguoi', 'tai', 'mui'], khen: 'Đúng rồi! Bé đi bằng chân.' },
      { hoi: 'Bé nếm vị ngọt bằng gì?', dung: 'luoi', chon: ['luoi', 'mat', 'dau-goi'], khen: 'Đúng rồi! Bé nếm bằng lưỡi.' },
      { hoi: 'Bé chải gì mỗi sáng?', dung: 'toc', chon: ['mieng', 'toc', 'ngon-chan'], khen: 'Đúng rồi! Bé chải tóc.' },
      { hoi: 'Bé bế em búp bê bằng gì?', dung: 'canh-tay', chon: ['canh-tay', 'tai', 'luoi'], khen: 'Đúng rồi! Bé bế bằng tay.' },
      { hoi: 'Bé quỳ xuống thì chạm đất bằng gì?', dung: 'dau-goi', chon: ['tai', 'dau-goi', 'mui'], khen: 'Đúng rồi! Bé quỳ bằng đầu gối.' },
    ],
  },
  {
    ma: 'gia-dinh', ten: 'Gia đình bé', anh: 'me', goc: 'kham-pha', lop: ['mam', 'choi'], linhVuc: 'tinh-cam', loai: 'nghe-cham',
    cau: [
      { hoi: 'Mẹ ở đâu nhỉ?', dung: 'me', chon: ['me', 'ong', 'em-be'] },
      { hoi: 'Bố ở đâu nhỉ?', dung: 'nguoi-bo', chon: ['ba', 'nguoi-bo', 'em-be'] },
      { hoi: 'Bà ở đâu nhỉ?', dung: 'ba', chon: ['ba', 'me', 'ong'] },
      { hoi: 'Ông ở đâu nhỉ?', dung: 'ong', chon: ['nguoi-bo', 'ong', 'em-be'] },
      { hoi: 'Em bé ở đâu nhỉ?', dung: 'em-be', chon: ['em-be', 'ba', 'me'] },
      { hoi: 'Hai bạn giống hệt nhau ở đâu?', dung: 'sinh-doi', chon: ['me', 'sinh-doi', 'ong'], khen: 'Đúng rồi! Hai bạn sinh đôi.' },
      { hoi: 'Ai sinh ra bé?', dung: 'me', chon: ['em-be', 'ong', 'me'], khen: 'Đúng rồi! Mẹ sinh ra bé.' },
      { hoi: 'Ai nhỏ nhất nhà, còn phải bế?', dung: 'em-be', chon: ['ba', 'em-be', 'nguoi-bo'], khen: 'Đúng rồi! Em bé nhỏ nhất.' },
      { hoi: 'Bé đâu rồi? Chạm vào bé nào!', dung: 'be', chon: ['be', 'ong', 'ba'], khen: 'Đúng rồi! Bé đây!' },
      { hoi: 'Ai là bố của bố bé?', dung: 'ong', chon: ['em-be', 'ong', 'me'], khen: 'Đúng rồi! Bố của bố là ông nội.' },
    ],
  },
  { ma: 'thien-nhien', ten: 'Thiên nhiên', anh: 'nui', goc: 'kham-pha', lop: ['la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhTim(theoNhom('thien-nhien')) },

  // ── Con số ─────────────────────────────────────────────────────────────────────────────────────────
  { ma: 'dem-5', ten: 'Đếm đến 5', anh: 'cam', goc: 'con-so', lop: ['mam'], linhVuc: 'nhan-thuc', loai: 'dem', vat: ga('cam', 'ca', 'chuoi', 'ga-con', 'bong-bay', 'tho'), toiDa: 5 },
  { ma: 'dem-10', ten: 'Đếm đến 10', anh: 'chuoi', goc: 'con-so', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'dem', vat: ga('chuoi', 'chim', 'ca', 'dau', 'vit-con', 'xe-dap', 'sao-bien', 'bong-bay'), toiDa: 10 },
  { ma: 'co-may-5', ten: 'Có mấy con?', anh: 'so:3', goc: 'con-so', lop: ['mam', 'choi'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhCoMay(theoNhom('nuoi', 'qua'), 5) },
  { ma: 'co-may-10', ten: 'Có bao nhiêu?', anh: 'so:8', goc: 'con-so', lop: ['la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhCoMay(theoNhom('nuoi', 'qua', 'xe', 'do-choi'), 10) },
  { ma: 'nhan-so-5', ten: 'Số 1 đến 5', anh: 'so:5', goc: 'con-so', lop: ['mam', 'choi'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhNhanSo(5) },
  { ma: 'nhan-so-10', ten: 'Số 1 đến 10', anh: 'so:10', goc: 'con-so', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhNhanSo(10) },
  { ma: 'to-nho', ten: 'To hay nhỏ?', anh: 'co:100:meo', goc: 'con-so', lop: ['mam', 'choi'], linhVuc: 'nhan-thuc', loai: 'nghe-cham',
    sinh: sinhToNho(Object.keys(VAT).filter((k) => /^(con|quả|cái) /.test(VAT[k].ten) && VAT[k].nhom.some((n) => ['nuoi', 'qua', 'do-nha', 'do-choi'].includes(n)))) },
  {
    ma: 'hinh-hoc', ten: 'Hình tròn, vuông, tam giác', anh: 'hinh:tam-giac', goc: 'con-so', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham',
    cau: [
      { hoi: 'Hình tròn ở đâu?', dung: 'hinh:tron', chon: ['hinh:vuong', 'hinh:tron', 'hinh:tam-giac'] },
      { hoi: 'Bé tìm hình vuông nào!', dung: 'hinh:vuong', chon: ['hinh:vuong', 'hinh:tam-giac', 'hinh:tron'] },
      { hoi: 'Hình tam giác đâu nhỉ?', dung: 'hinh:tam-giac', chon: ['hinh:tron', 'hinh:vuong', 'hinh:tam-giac'] },
      { hoi: 'Hình chữ nhật đâu nhỉ?', dung: 'hinh:chu-nhat', chon: ['hinh:chu-nhat', 'hinh:vuong', 'hinh:tron'] },
      { hoi: 'Bánh xe có hình gì? Chạm vào hình đó nhé.', dung: 'hinh:tron', chon: ['hinh:tam-giac', 'hinh:tron', 'hinh:vuong'], khen: 'Đúng rồi! Bánh xe hình tròn.' },
      { hoi: 'Hình nào có 3 cạnh?', dung: 'hinh:tam-giac', chon: ['hinh:vuong', 'hinh:tam-giac', 'hinh:tron'], khen: 'Đúng rồi! Hình tam giác có 3 cạnh.' },
      { hoi: 'Hình nào không có góc nào?', dung: 'hinh:tron', chon: ['hinh:tron', 'hinh:chu-nhat', 'hinh:tam-giac'], khen: 'Đúng rồi! Hình tròn tròn xoe, không có góc.' },
      { hoi: 'Hình nào có 4 cạnh dài bằng nhau?', dung: 'hinh:vuong', chon: ['hinh:chu-nhat', 'hinh:vuong', 'hinh:tam-giac'], khen: 'Đúng rồi! Hình vuông.' },
      { hoi: 'Mái nhà nhọn có hình gì?', dung: 'hinh:tam-giac', chon: ['hinh:tron', 'hinh:chu-nhat', 'hinh:tam-giac'], hinhHoi: { x: 'nha', so: 1 }, khen: 'Đúng rồi! Mái nhà hình tam giác.' },
      { hoi: 'Quả bóng có hình gì?', dung: 'hinh:tron', chon: ['hinh:vuong', 'hinh:tron', 'hinh:tam-giac'], hinhHoi: { x: 'bong-bay', so: 1 }, khen: 'Đúng rồi! Quả bóng tròn.' },
    ],
  },

  // ── Chữ cái ────────────────────────────────────────────────────────────────────────────────────────
  {
    ma: 'net-thang', ten: 'Tô nét thẳng', anh: '/icons/hom-nay/14_pencil_green.webp', goc: 'chu-cai', lop: ['mam', 'choi'], linhVuc: 'the-chat', loai: 'to',
    mau: [{ kieu: 'net', ma: 'thang-dung', ten: 'nét thẳng đứng' }, { kieu: 'net', ma: 'thang-ngang', ten: 'nét thẳng ngang' }, { kieu: 'net', ma: 'xien-phai', ten: 'nét xiên phải' }, { kieu: 'net', ma: 'xien-trai', ten: 'nét xiên trái' }],
  },
  {
    ma: 'net-cong', ten: 'Tô nét cong, nét móc', anh: '/icons/hom-nay/14_pencil_green.webp', goc: 'chu-cai', lop: ['choi', 'la'], linhVuc: 'the-chat', loai: 'to',
    mau: [{ kieu: 'net', ma: 'cong-kin', ten: 'nét cong kín' }, { kieu: 'net', ma: 'cong-ho-phai', ten: 'nét cong hở phải' }, { kieu: 'net', ma: 'cong-ho-trai', ten: 'nét cong hở trái' }, { kieu: 'net', ma: 'moc-nguoc', ten: 'nét móc ngược' }, { kieu: 'net', ma: 'moc-xuoi', ten: 'nét móc xuôi' }, { kieu: 'net', ma: 'moc-hai-dau', ten: 'nét móc hai đầu' }],
  },
  ...([
    ['o-o-o', 'Chữ o, ô, ơ', ['o', 'ô', 'ơ']],
    ['a-a-a', 'Chữ a, ă, â', ['a', 'ă', 'â']],
    ['e-e-u-u', 'Chữ e, ê, u, ư', ['e', 'ê', 'u', 'ư']],
    ['b-d-d', 'Chữ b, d, đ', ['b', 'd', 'đ']],
    ['m-n-l', 'Chữ m, n, l', ['m', 'n', 'l']],
    ['h-k', 'Chữ h, k', ['h', 'k']],
    ['c-x-s', 'Chữ c, x, s', ['c', 'x', 's']],
    ['i-t', 'Chữ i, t', ['i', 't']],
    ['p-q-g', 'Chữ p, q, g', ['p', 'q', 'g']],
    ['r-v-y', 'Chữ r, v, y', ['r', 'v', 'y']],
  ] as [string, string, string[]][]).flatMap(([ma, ten, chu]): Bai[] => [
    { ma: `chu-${ma}`, ten, anh: '/icons/01_the_chu_cai_ABC.png', goc: 'chu-cai', lop: ['la'], linhVuc: 'ngon-ngu', loai: 'nghe-cham', sinh: sinhTimChu(chu) },
    { ma: `to-${ma}`, ten: `Tô ${ten.charAt(0).toLowerCase()}${ten.slice(1)}`, anh: '/icons/hom-nay/14_pencil_green.webp', goc: 'chu-cai', lop: ['la'], linhVuc: 'the-chat', loai: 'to', mau: chu.map((c) => ({ kieu: 'chu' as const, chu: c, ten: `chữ ${c}` })) },
  ]),
  { ma: 'tim-chu-cai', ten: 'Tìm chữ cái', anh: '/icons/01_the_chu_cai_ABC.png', goc: 'chu-cai', lop: ['la'], linhVuc: 'ngon-ngu', loai: 'nghe-cham', sinh: sinhTimChu() },
  { ma: 'am-dau', ten: 'Hình bắt đầu bằng chữ gì?', anh: 'kho:am-van:mèo', goc: 'chu-cai', lop: ['la'], linhVuc: 'ngon-ngu', loai: 'nghe-cham', sinh: sinhAmDau },

  // ── Bé ngoan ───────────────────────────────────────────────────────────────────────────────────────
  {
    ma: 'cam-xuc', ten: 'Cảm xúc của bé', anh: 'cx:vui', goc: 'be-ngoan', lop: TAT_CA, linhVuc: 'tinh-cam', loai: 'nghe-cham',
    cau: [
      { hoi: 'Bạn nào đang vui?', dung: 'cx:vui', chon: ['cx:buon', 'cx:vui', 'cx:gian'], khen: 'Đúng rồi! Bạn ấy đang cười rất vui.' },
      { hoi: 'Bạn nào đang buồn?', dung: 'cx:buon', chon: ['cx:buon', 'cx:ngac-nhien', 'cx:vui'], khen: 'Đúng rồi. Bạn buồn thì mình ôm bạn nhé.' },
      { hoi: 'Bạn nào đang giận?', dung: 'cx:gian', chon: ['cx:vui', 'cx:buon', 'cx:gian'], khen: 'Đúng rồi. Lúc giận, mình hít thật sâu nhé.' },
      { hoi: 'Bạn nào đang ngạc nhiên?', dung: 'cx:ngac-nhien', chon: ['cx:ngac-nhien', 'cx:gian', 'cx:buon'] },
      { hoi: 'Bạn nào đang sợ?', dung: 'cx:so', chon: ['cx:vui', 'cx:so', 'cx:ngu'], khen: 'Đúng rồi. Lúc sợ, bé gọi bố mẹ nhé.' },
      { hoi: 'Bạn nào đang buồn ngủ?', dung: 'cx:ngu', chon: ['cx:ngu', 'cx:gian', 'cx:vui'], khen: 'Đúng rồi. Buồn ngủ thì đi ngủ thôi.' },
      { hoi: 'Được bố mẹ tặng quà, bé thấy thế nào?', dung: 'cx:vui', chon: ['cx:gian', 'cx:vui', 'cx:so'], khen: 'Đúng rồi! Bé rất vui.' },
      { hoi: 'Làm vỡ đồ chơi, bạn thấy thế nào?', dung: 'cx:buon', chon: ['cx:vui', 'cx:ngac-nhien', 'cx:buon'] },
      { hoi: 'Bạn bị ngã đau, bạn thấy thế nào?', dung: 'cx:buon', chon: ['cx:buon', 'cx:vui', 'cx:ngu'], khen: 'Đúng rồi. Mình đỡ bạn dậy nhé.' },
      { hoi: 'Bị bạn giật mất đồ chơi, bạn thấy thế nào?', dung: 'cx:gian', chon: ['cx:ngu', 'cx:gian', 'cx:vui'], khen: 'Đúng rồi. Lúc giận, mình nói: Cho mình chơi với nhé!' },
    ],
  },
  {
    ma: 've-sinh', ten: 'Bé tự lo cho mình', anh: 'khan', goc: 'be-ngoan', lop: TAT_CA, linhVuc: 'tinh-cam', loai: 'nghe-cham',
    cau: [
      { hoi: 'Tắm xong, bé lau khô người bằng gì?', dung: 'khan', chon: ['choi', 'khan', 'coc'], khen: 'Đúng rồi! Lau khô bằng khăn tắm.' },
      { hoi: 'Bé uống nước bằng gì?', dung: 'coc', chon: ['coc', 'goi', 'dep'], khen: 'Giỏi quá! Uống nước bằng cốc.' },
      { hoi: 'Trời lạnh, bé mặc gì cho ấm?', dung: 'ao-len', chon: ['do-boi', 'ao-len', 'dep'], khen: 'Đúng rồi! Mặc áo len khi trời lạnh.' },
      { hoi: 'Bé giúp mẹ quét nhà bằng gì?', dung: 'choi', chon: ['thia', 'khan', 'choi'], khen: 'Đúng rồi! Quét nhà bằng cái chổi.' },
      { hoi: 'Trời mưa, bé mặc gì khi ra ngoài?', dung: 'ao-mua', chon: ['ao-mua', 'do-boi', 'ao-len'], khen: 'Đúng rồi! Mặc áo mưa cho khỏi ướt.' },
      { hoi: 'Đi ngủ, bé gối đầu lên gì?', dung: 'goi', chon: ['goi', 'xo', 'thuoc'], khen: 'Đúng rồi! Gối đầu lên gối.' },
      { hoi: 'Bé xúc cơm bằng gì?', dung: 'thia', chon: ['keo', 'thia', 'chia-khoa'], khen: 'Đúng rồi! Xúc cơm bằng thìa.' },
      { hoi: 'Bé soi gì để chải tóc?', dung: 'guong', chon: ['guong', 'ti-vi', 'dong-ho'], khen: 'Đúng rồi! Soi gương.' },
      { hoi: 'Đi bơi, bé mặc gì?', dung: 'do-boi', chon: ['ao-len', 'ao-khoac', 'do-boi'], khen: 'Đúng rồi! Mặc đồ bơi.' },
      { hoi: 'Tối đi ngủ, bé đắp gì cho ấm?', dung: 'chan', chon: ['chan', 'ro', 'bat'], khen: 'Đúng rồi! Đắp chăn cho ấm.' },
    ],
  },
  {
    ma: 'do-dung', ten: 'Đồ dùng để làm gì?', anh: 'dong-ho', goc: 'be-ngoan', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham',
    cau: [
      { hoi: 'Xem giờ bằng cái gì?', dung: 'dong-ho', chon: ['dong-ho', 'guong', 'coc'], khen: 'Đúng rồi! Xem giờ bằng đồng hồ.' },
      { hoi: 'Mở cửa bằng cái gì?', dung: 'chia-khoa', chon: ['thia', 'chia-khoa', 'phan'], khen: 'Đúng rồi! Mở cửa bằng chìa khoá.' },
      { hoi: 'Để thức ăn lạnh, mẹ cất vào đâu?', dung: 'tu-lanh', chon: ['ti-vi', 'tu-lanh', 'giuong'], khen: 'Đúng rồi! Cất vào tủ lạnh.' },
      { hoi: 'Trời nóng, bật cái gì cho mát?', dung: 'quat', chon: ['quat', 'den', 'xo'], khen: 'Đúng rồi! Bật quạt cho mát.' },
      { hoi: 'Trời tối, bật cái gì cho sáng?', dung: 'den', chon: ['quat', 'den', 'goi'], khen: 'Đúng rồi! Bật đèn cho sáng.' },
      { hoi: 'Bé tô màu bằng gì?', dung: 'but-sap', chon: ['but-sap', 'thuoc', 'coc'], khen: 'Đúng rồi! Tô màu bằng bút sáp.' },
      { hoi: 'Kẻ đường thẳng bằng gì?', dung: 'thuoc', chon: ['tay', 'thuoc', 'phan'], khen: 'Đúng rồi! Kẻ bằng thước.' },
      { hoi: 'Viết sai, bé xoá bằng gì?', dung: 'tay', chon: ['tay', 'got-but', 'thia'], khen: 'Đúng rồi! Xoá bằng cục tẩy.' },
      { hoi: 'Cô giáo viết lên bảng bằng gì?', dung: 'phan', chon: ['phan', 'nia', 'keo'], khen: 'Đúng rồi! Viết bằng phấn.' },
      { hoi: 'Bé ngủ trên cái gì?', dung: 'giuong', chon: ['ban', 'giuong', 'ghe'], khen: 'Đúng rồi! Ngủ trên giường.' },
      { hoi: 'Bé ngồi lên cái gì?', dung: 'ghe', chon: ['ghe', 'tu-lanh', 'xo'], khen: 'Đúng rồi! Ngồi lên ghế.' },
      { hoi: 'Mẹ nấu canh trong cái gì?', dung: 'noi', chon: ['coc', 'noi', 'guong'], khen: 'Đúng rồi! Nấu canh trong nồi.' },
    ],
  },
  {
    ma: 'an-toan', ten: 'An toàn cho bé', anh: 'keo', goc: 'be-ngoan', lop: ['choi', 'la'], linhVuc: 'tinh-cam', loai: 'nghe-cham',
    cau: [
      { hoi: 'Cái gì sắc, bé không được tự cầm?', dung: 'keo', chon: ['bup-be', 'keo', 'bong-bay'], khen: 'Đúng rồi! Kéo rất sắc, nhờ người lớn giúp nhé.' },
      { hoi: 'Cái gì đựng nước sôi rất nóng, bé không được chạm?', dung: 'am', chon: ['am', 'goi', 'bup-be'], khen: 'Đúng rồi! Ấm nước sôi rất nóng.' },
      { hoi: 'Đèn giao thông màu nào thì mình dừng lại?', dung: 'mau:do', chon: ['mau:xanh-la', 'mau:do', 'mau:vang'], khen: 'Đúng rồi! Đèn đỏ thì dừng lại.' },
      { hoi: 'Đèn giao thông màu nào thì được đi?', dung: 'mau:xanh-la', chon: ['mau:do', 'mau:vang', 'mau:xanh-la'], khen: 'Đúng rồi! Đèn xanh thì được đi.' },
      { hoi: 'Hòn bi nhỏ không được cho vào miệng. Bé chơi cái nào an toàn hơn?', dung: 'bup-be', chon: ['bi', 'keo', 'bup-be'], khen: 'Đúng rồi! Mình chơi búp bê nhé.' },
      { hoi: 'Bé bị lạc, bé tìm ai để nhờ giúp?', dung: 'cong-an', chon: ['cong-an', 'khi', 'ca-sau'], khen: 'Đúng rồi! Nhờ chú công an giúp.' },
      { hoi: 'Nhà có cháy, gọi ai đến giúp?', dung: 'cuu-hoa', chon: ['dau-bep', 'cuu-hoa', 'ca-si'], khen: 'Đúng rồi! Gọi lính cứu hoả, số 114.' },
      { hoi: 'Con vật nào nguy hiểm, bé không được lại gần?', dung: 'ca-sau', chon: ['ca-sau', 'tho', 'ga-con'], khen: 'Đúng rồi! Cá sấu rất nguy hiểm.' },
      { hoi: 'Đi xe máy, bé phải đội gì? Chạm vào người lớn để nhờ đội giúp nhé.', dung: 'me', chon: ['me', 'bi', 'keo'], khen: 'Đúng rồi! Nhờ mẹ đội mũ bảo hiểm cho bé.' },
      { hoi: 'Ra biển chơi, bé luôn đi cùng ai?', dung: 'me', chon: ['ca-map', 'me', 'khi'], hinhHoi: { x: 'bien', so: 1 }, khen: 'Đúng rồi! Gần nước luôn đi cùng bố mẹ.' },
    ],
  },
];

// ── Bộ sinh câu cho các trò mới (đợt 2) ─────────────────────────────────────────────────────────────
/** "Tiếp theo là gì?": dãy hình theo quy luật (AB, ABB, AAB, ABC), ô cuối trống. Đáp án đổi chỗ theo độ dài dãy. */
export const sinhQuyLuat = (cacKieu: ('AB' | 'ABB' | 'AAB' | 'ABC')[]) => (r: Rng): CauNghe => {
  const kieu = bocMot(cacKieu, r);
  const kho = theoNhom('qua', 'nuoi', 'xe');
  const [A, B, C] = tron(kho, r);
  const mau = { AB: [A, B], ABB: [A, B, B], AAB: [A, A, B], ABC: [A, B, C] }[kieu];
  const them = Math.floor(r() * mau.length);
  const dai = mau.length * 2 + them;
  const day = Array.from({ length: dai }, (_, k) => mau[k % mau.length]);
  const dung = mau[dai % mau.length];
  const khac = bocKhac([...new Set([...mau, bocMot(kho.filter((x) => !mau.includes(x)), r)])], [dung], 2, r);
  return { hoi: bocMot(['Tiếp theo là hình nào?', 'Hình nào vào ô trống?', 'Bé tìm hình tiếp theo nào!'], r), dung, chon: tron([dung, ...khac], r), day: [...day, '?'], khen: `Đúng rồi! Tiếp theo là ${VAT[dung].ten}.` };
};

/** "Bóng của con gì?": ảnh kho phủ đen thành cái bóng, bé chọn hình khớp dáng. */
export const sinhBong = (kho: string[]) => (r: Rng): CauNghe => {
  const x = bocMot(kho, r);
  const loai = /^(con|cá|chim|gà|vịt|gấu|khỉ|rùa|hải)/.test(VAT[x].ten) ? 'con gì' : 'cái gì';
  return { hoi: `Bóng này là của ${loai}?`, dung: x, chon: tron([x, ...bocKhac(kho, [x], 2, r)], r), hinhHoi: { x, so: 1, bong: true }, khen: `Đúng rồi! Đây là ${VAT[x].ten}.` };
};

/** Tiếng Anh mầm: kho ảnh vốn đặt khoá theo từ tiếng Anh ("dong-vat:cat") → đọc từ, bé chọn hình. */
const TU_ANH = Object.keys(VAT).filter((k) => !VAT[k].anh.startsWith('am-van:') && VAT[k].nhom.some((n) => ['nuoi', 'rung', 'xe', 'do-choi', 'co-the', 'bay'].includes(n)) && !VAT[k].anh.split(':')[1].includes(' '));
export const sinhTiengAnh = (r: Rng): CauNghe => {
  const x = bocMot(TU_ANH, r);
  const en = VAT[x].anh.split(':')[1];
  const En = hoa(en);
  const cung = TU_ANH.filter((k) => VAT[k].nhom.some((n) => VAT[x].nhom.includes(n)));
  return { hoi: `"${En}" là hình nào?`, dung: x, chon: tron([x, ...bocKhac(cung.length >= 3 ? cung : TU_ANH, [x], 2, r)], r), noiEn: en, khen: `Đúng rồi! ${En} là ${VAT[x].ten}.` };
};

const SAP_XEP_NGAY = [
  { hoi: 'Một ngày của bé: việc nào trước?', buoc: [{ x: 'bau-troi', ten: 'buổi sáng thức dậy' }, { x: 'rang', ten: 'đánh răng' }, { x: 'com', ten: 'ăn cơm' }, { x: 'khan', ten: 'tắm' }, { x: 'giuong', ten: 'đi ngủ' }] },
  { hoi: 'Bé lớn lên thế nào?', buoc: [{ x: 'em-be', ten: 'em bé' }, { x: 'be', ten: 'bé đi học' }, { x: 'me', ten: 'lớn lên như mẹ' }, { x: 'ba', ten: 'già như bà' }] },
  { hoi: 'Tắm xong rồi làm gì?', buoc: [{ x: 'khan', ten: 'lau khô người' }, { x: 'do-ngu', ten: 'mặc đồ ngủ' }, { x: 'giuong', ten: 'đi ngủ' }] },
  { hoi: 'Buổi sáng đi học thế nào?', buoc: [{ x: 'giuong', ten: 'thức dậy' }, { x: 'com', ten: 'ăn sáng' }, { x: 'truong', ten: 'đến trường' }] },
  { hoi: 'Đi chợ cùng mẹ thế nào?', buoc: [{ x: 'cai-cho', ten: 'ra chợ' }, { x: 'ro', ten: 'mua rau quả' }, { x: 'nha', ten: 'về nhà' }] },
  { hoi: 'Đi tắm biển thế nào?', buoc: [{ x: 'do-boi', ten: 'mặc đồ bơi' }, { x: 'bien', ten: 'tắm biển' }, { x: 'khan', ten: 'lau khô người' }] },
  { hoi: 'Trời sắp mưa thì sao?', buoc: [{ x: 'dam-may', ten: 'mây đen kéo đến' }, { x: 'ao-mua', ten: 'mặc áo mưa' }, { x: 'nha', ten: 'về nhà' }] },
  { hoi: 'Bữa cơm của bé thế nào?', buoc: [{ x: 'ban', ten: 'ngồi vào bàn' }, { x: 'com', ten: 'ăn cơm' }, { x: 'bat', ten: 'cất bát' }] },
  { hoi: 'Bé đi ngủ thế nào?', buoc: [{ x: 'rang', ten: 'đánh răng' }, { x: 'do-ngu', ten: 'mặc đồ ngủ' }, { x: 'giuong', ten: 'lên giường' }] },
  { hoi: 'Đi máy bay thế nào?', buoc: [{ x: 'san-bay', ten: 'đến sân bay' }, { x: 'may-bay', ten: 'lên máy bay' }, { x: 'bau-troi', ten: 'bay trên trời' }] },
  { hoi: 'Bé thả diều thế nào?', buoc: [{ x: 'bai-co', ten: 'ra bãi cỏ' }, { x: 'dieu', ten: 'thả diều' }, { x: 'bau-troi', ten: 'diều bay cao' }] },
];
const SAP_XEP_LON_LEN = [
  { hoi: 'Cây lớn lên thế nào?', buoc: [{ x: 'hat', ten: 'hạt giống' }, { x: 'gia', ten: 'nảy mầm' }, { x: 'cay', ten: 'thành cây' }] },
  { hoi: 'Con ếch lớn lên thế nào?', buoc: [{ x: 'nong-noc', ten: 'nòng nọc' }, { x: 'ech', ten: 'con ếch' }] },
  { hoi: 'Mẹ nấu cơm thế nào?', buoc: [{ x: 'gao', ten: 'vo gạo' }, { x: 'noi', ten: 'nấu trong nồi' }, { x: 'com', ten: 'bát cơm thơm' }] },
  { hoi: 'Con gà lớn lên thế nào?', buoc: [{ x: 'ga-con', ten: 'gà con' }, { x: 'ga-mai', ten: 'gà mái' }] },
  { hoi: 'Quả lớn lên thế nào?', buoc: [{ x: 'hat', ten: 'hạt giống' }, { x: 'cay', ten: 'cây lớn' }, { x: 'cam', ten: 'ra quả' }] },
  { hoi: 'Con vịt lớn lên thế nào?', buoc: [{ x: 'vit-con', ten: 'vịt con' }, { x: 'vit', ten: 'vịt lớn' }] },
  { hoi: 'Con bò lớn lên thế nào?', buoc: [{ x: 'be-con', ten: 'con bê' }, { x: 'bo', ten: 'con bò' }] },
  { hoi: 'Con mèo lớn lên thế nào?', buoc: [{ x: 'meo-con', ten: 'mèo con' }, { x: 'meo', ten: 'mèo lớn' }] },
  { hoi: 'Con chó lớn lên thế nào?', buoc: [{ x: 'cun-con', ten: 'cún con' }, { x: 'cho', ten: 'chó lớn' }] },
  { hoi: 'Con ngựa lớn lên thế nào?', buoc: [{ x: 'ngua-con', ten: 'ngựa con' }, { x: 'ngua', ten: 'ngựa lớn' }] },
];

const NHA_CON_VAT: { nhom: NhomVat; ten: string; anh: string }[] = [
  { nhom: 'nuoi', ten: 'Trang trại', anh: 'trang-trai' },
  { nhom: 'nuoc', ten: 'Dưới nước', anh: 'bien' },
  { nhom: 'bay', ten: 'Bầu trời', anh: 'bau-troi' },
  { nhom: 'rung', ten: 'Trong rừng', anh: 'rung' },
];
/** Ảnh tĩnh cho trò Ghép tranh — luôn có sẵn, không phụ thuộc kho ảnh. */
const TRANH_GHEP = ['su_tu_con', 'gau_truc', 'meo_con', 'ky_lan', 'cun_con', 'chim_canh_cut', 'tho_trang', 'khung_long', 'cao_nho', 'rong_nho'].map((t) => `/assets/icons/${t}.jpg`);
const KHO_LAT = theoNhom('nuoi', 'qua', 'xe');
const DE_DOC = theoNhom('nuoi', 'qua', 'do-nha', 'do-choi', 'xe').filter((k) => VAT[k].ten.split(' ').length <= 3);
const CON_VAT_DANG_RO = theoNhom('nuoi', 'rung', 'bay', 'nuoc').filter((k) => !['meo-con', 'cun-con', 'ga-mai', 'ga-con', 'vit-con', 'lon-con', 'be-con', 'ngua-con', 'ca-vang', 'chim-se', 'chim-ruoi'].includes(k));

const BAI_MOI: Bai[] = [
  // Trí tuệ
  { ma: 'lat-the-mam', ten: 'Lật thẻ (2 cặp)', anh: 'meo', goc: 'tri-tue', lop: ['mam'], linhVuc: 'nhan-thuc', loai: 'lat-the', kho: KHO_LAT, soCap: 2 },
  { ma: 'lat-the', ten: 'Lật thẻ trí nhớ', anh: 'cho', goc: 'tri-tue', lop: ['choi'], linhVuc: 'nhan-thuc', loai: 'lat-the', kho: KHO_LAT, soCap: 4 },
  { ma: 'lat-the-la', ten: 'Lật thẻ (6 cặp)', anh: 'tho', goc: 'tri-tue', lop: ['la'], linhVuc: 'nhan-thuc', loai: 'lat-the', kho: KHO_LAT, soCap: 6 },
  { ma: 'quy-luat', ten: 'Tiếp theo là gì?', anh: 'cam', goc: 'tri-tue', lop: ['choi'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhQuyLuat(['AB']) },
  { ma: 'quy-luat-la', ten: 'Quy luật khó hơn', anh: 'chuoi', goc: 'tri-tue', lop: ['la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhQuyLuat(['AB', 'ABB', 'AAB', 'ABC']) },
  { ma: 'bong-con-vat', ten: 'Bóng của con gì?', anh: 'gau', goc: 'tri-tue', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhBong(CON_VAT_DANG_RO) },
  { ma: 'bong-xe', ten: 'Bóng của cái gì?', anh: 'may-bay', goc: 'tri-tue', lop: ['la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham', sinh: sinhBong(theoNhom('xe')) },
  { ma: 'sap-xep-ngay', ten: 'Việc nào trước, việc nào sau?', anh: 'giuong', goc: 'tri-tue', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'sap-xep', day: SAP_XEP_NGAY },
  { ma: 'sap-xep-cay', ten: 'Lớn lên thế nào?', anh: 'cay', goc: 'tri-tue', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'sap-xep', day: SAP_XEP_LON_LEN },
  { ma: 'khac', ten: 'Tìm điểm khác', anh: '/icons/03_huy_hieu_muc_tieu.png', goc: 'tri-tue', lop: ['choi'], linhVuc: 'nhan-thuc', loai: 'khac', kho: KHO_LAT, o: 6, soKhac: 2 },
  { ma: 'khac-la', ten: 'Tìm 3 điểm khác', anh: '/icons/03_huy_hieu_muc_tieu.png', goc: 'tri-tue', lop: ['la'], linhVuc: 'nhan-thuc', loai: 'khac', kho: KHO_LAT, o: 9, soKhac: 3 },
  { ma: 'ghep-tranh', ten: 'Ghép tranh 4 mảnh', anh: '/assets/icons/tho_trang.jpg', goc: 'tri-tue', lop: ['mam'], linhVuc: 'the-chat', loai: 'ghep', tranh: TRANH_GHEP, manh: 4 },
  { ma: 'ghep-tranh-6', ten: 'Ghép tranh 6 mảnh', anh: '/assets/icons/gau_truc.jpg', goc: 'tri-tue', lop: ['choi'], linhVuc: 'the-chat', loai: 'ghep', tranh: TRANH_GHEP, manh: 6 },
  { ma: 'ghep-tranh-9', ten: 'Ghép tranh 9 mảnh', anh: '/assets/icons/su_tu_con.jpg', goc: 'tri-tue', lop: ['la'], linhVuc: 'the-chat', loai: 'ghep', tranh: TRANH_GHEP, manh: 9 },
  { ma: 'me-cung-mam', ten: 'Mê cung nhỏ', anh: 'tho', goc: 'tri-tue', lop: ['mam'], linhVuc: 'the-chat', loai: 'me-cung', co: 3, vat: ['tho', 'meo', 'cho'], dich: ['cu-cai', 'ca', 'nha'] },
  { ma: 'me-cung', ten: 'Mê cung ngón tay', anh: 'chuot', goc: 'tri-tue', lop: ['choi'], linhVuc: 'the-chat', loai: 'me-cung', co: 4, vat: ['tho', 'meo', 'gau-truc', 'khi'], dich: ['cu-cai', 'ca', 'mang', 'chuoi'] },
  { ma: 'me-cung-la', ten: 'Mê cung lớn', anh: 'khi', goc: 'tri-tue', lop: ['la'], linhVuc: 'the-chat', loai: 'me-cung', co: 5, vat: ['tho', 'meo', 'gau-truc', 'khi', 'chim-canh-cut'], dich: ['cu-cai', 'ca', 'mang', 'chuoi', 'ca'] },
  // Khám phá
  { ma: 've-nha-mam', ten: 'Con vật sống ở đâu?', anh: 'trang-trai', goc: 'kham-pha', lop: ['mam'], linhVuc: 'nhan-thuc', loai: 've-nha', nha: NHA_CON_VAT.slice(0, 2) },
  { ma: 've-nha', ten: 'Đưa con vật về nhà', anh: 'trang-trai', goc: 'kham-pha', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 've-nha', nha: NHA_CON_VAT },
  { ma: 'tieng-anh', ten: 'Tiếng Anh mầm', anh: '/icons/01_the_chu_cai_ABC.png', goc: 'kham-pha', lop: ['choi', 'la'], linhVuc: 'ngon-ngu', loai: 'nghe-cham', sinh: sinhTiengAnh },
  { ma: 'be-noi', ten: 'Bé nói tên hình', anh: '/icons/khao_sat/11_chat_info.webp', goc: 'kham-pha', lop: TAT_CA, linhVuc: 'ngon-ngu', loai: 'noi', kho: DE_DOC },
  {
    ma: 'thoi-tiet', ten: 'Thời tiết và quần áo', anh: 'dam-may', goc: 'be-ngoan', lop: TAT_CA, linhVuc: 'tinh-cam', loai: 'nghe-cham',
    cau: [
      { hoi: 'Trời mưa, ra ngoài bé mặc gì?', dung: 'ao-mua', chon: ['ao-mua', 'do-boi', 'vay'], hinhHoi: { x: 'dam-may', so: 1 }, khen: 'Đúng rồi! Trời mưa mặc áo mưa.' },
      { hoi: 'Trời rét, bé mặc gì cho ấm?', dung: 'ao-len', chon: ['do-boi', 'ao-len', 'dep'], khen: 'Đúng rồi! Trời rét mặc áo len.' },
      { hoi: 'Trời nắng nóng, đi biển bé mặc gì?', dung: 'do-boi', chon: ['ao-khoac', 'do-boi', 'ao-len'], hinhHoi: { x: 'bai-cat', so: 1 }, khen: 'Đúng rồi! Mặc đồ bơi đi biển.' },
      { hoi: 'Trời có gió lạnh, bé khoác gì?', dung: 'ao-khoac', chon: ['ao-khoac', 'vay', 'dep'], khen: 'Đúng rồi! Khoác áo khoác.' },
      { hoi: 'Trời nắng, ở nhà đi chân gì cho mát?', dung: 'dep', chon: ['dep', 'ao-len', 'chan'], khen: 'Đúng rồi! Đi dép cho mát.' },
      { hoi: 'Trời nóng, bật cái gì cho mát?', dung: 'quat', chon: ['den', 'quat', 'ti-vi'], hinhHoi: { x: 'bau-troi', so: 1 }, khen: 'Đúng rồi! Bật quạt.' },
      { hoi: 'Tối đi ngủ trời lạnh, bé đắp gì?', dung: 'chan', chon: ['chan', 'khan', 'goi'], khen: 'Đúng rồi! Đắp chăn.' },
      { hoi: 'Trời nhiều mây đen sắp mưa, bé chơi ở đâu?', dung: 'nha', chon: ['nha', 'bien', 'cong-vien'], hinhHoi: { x: 'dam-may', so: 1 }, khen: 'Đúng rồi! Vào nhà chơi cho khỏi ướt.' },
      { hoi: 'Trời nắng đẹp, cả nhà đi chơi ở đâu?', dung: 'cong-vien', chon: ['tu-lanh', 'cong-vien', 'giuong'], khen: 'Đúng rồi! Ra công viên chơi.' },
      { hoi: 'Mùa hè nóng nực, bé đi bơi ở đâu?', dung: 'be-boi', chon: ['thu-vien', 'benh-vien', 'be-boi'], khen: 'Đúng rồi! Đi bơi ở bể bơi.' },
    ],
  },
  { ma: 'di-cho', ten: 'Đi chợ giúp mẹ', anh: 'ro', goc: 'con-so', lop: ['choi'], linhVuc: 'nhan-thuc', loai: 'di-cho', kho: theoNhom('qua', 'rau'), soMon: 2, toiDa: 2 },
  { ma: 'di-cho-la', ten: 'Đi chợ (3 món)', anh: 'ro', goc: 'con-so', lop: ['la'], linhVuc: 'nhan-thuc', loai: 'di-cho', kho: theoNhom('qua', 'rau'), soMon: 3, toiDa: 3 },
  // Nghệ thuật
  { ma: 'to-mau', ten: 'Tô màu tranh', anh: '/icons/hom-nay/14_pencil_green.webp', goc: 'dong-dao', lop: TAT_CA, linhVuc: 'tham-my', loai: 'to-mau', tranh: ['ca', 'nha', 'hoa', 'bong-bay', 'o-to', 'mat-troi'] },
  { ma: 'go-trong', ten: 'Gõ trống theo đồng dao', anh: 'trong', goc: 'dong-dao', lop: TAT_CA, linhVuc: 'tham-my', loai: 'go-trong', dongDao: ['dung-dang-dung-de', 'nu-na-nu-nong', 'keo-cua-lua-xe', 'chi-chi-chanh-chanh'] },
  // Kể chuyện
  { ma: 'truyen-di-lac', ten: 'Hổ Con đi lạc', anh: LINH_VAT, goc: 'ke-chuyen', lop: TAT_CA, linhVuc: 'tinh-cam', loai: 'truyen', truyen: 'di-lac' },
  { ma: 'truyen-chia-do', ten: 'Hổ Con chia đồ chơi', anh: LINH_VAT, goc: 'ke-chuyen', lop: TAT_CA, linhVuc: 'tinh-cam', loai: 'truyen', truyen: 'chia-do' },
  { ma: 'truyen-danh-rang', ten: 'Hổ Con đánh răng', anh: LINH_VAT, goc: 'ke-chuyen', lop: TAT_CA, linhVuc: 'tinh-cam', loai: 'truyen', truyen: 'danh-rang' },
];

export const BAI: Bai[] = [...BAI_GOC, ...BAI_MOI];

// ── Chủ đề theo tháng của năm học mầm non ────────────────────────────────────────────────────────────
/** Lịch chủ đề thường gặp ở trường mầm non; 3 trò hôm nay ưu tiên bài của chủ đề tháng. Bố mẹ đổi được ở Góc bố mẹ. */
export type ChuDe = { ma: string; ten: string; thang: number[]; bai: string[] };
export const CHU_DE: ChuDe[] = [
  { ma: 'truong', ten: 'Trường mầm non', thang: [9], bai: ['do-dung', 'net-thang', 'nhan-so-5', 'lat-the-mam', 'lat-the', 'ghep-tranh', 'ghep-tranh-6', 'tim-chu-cai', 'co-may-5'] },
  { ma: 'ban-than', ten: 'Bản thân', thang: [10], bai: ['co-the', 'cam-xuc', 've-sinh', 'be-noi', 'sap-xep-ngay', 'to-mau', 'dem-5', 'dem-10'] },
  { ma: 'gia-dinh', ten: 'Gia đình', thang: [11], bai: ['gia-dinh', 'do-dung', 'sap-xep-ngay', 'truyen-chia-do', 'di-cho', 'di-cho-la', 'co-may-5', 'co-may-10', 'net-cong'] },
  { ma: 'nghe', ten: 'Nghề nghiệp', thang: [12], bai: ['nghe-nghiep', 'ai-lam-gi', 'noi-chon', 'bong-xe', 'truyen-di-lac', 'dem-10', 'dem-5', 'me-cung', 'net-thang', 'net-cong'] },
  { ma: 'tet', ten: 'Tết và mùa xuân', thang: [1], bai: ['qua-ngon', 'di-cho', 'di-cho-la', 'go-trong', 'to-mau', 'mau-sac', 'co-may-10', 'co-may-5'] },
  { ma: 'thuc-vat', ten: 'Thế giới thực vật', thang: [2], bai: ['qua-ngon', 'rau-cu', 'qua-hay-rau', 'sap-xep-cay', 'mau-cua-vat', 'dem-5', 'dem-10', 'to-mau'] },
  { ma: 'dong-vat', ten: 'Thế giới động vật', thang: [3], bai: ['con-vat-nuoi', 'thu-rung', 'duoi-nuoc', 'biet-bay', 've-nha', 've-nha-mam', 'bong-con-vat', 'tieng-keu', 'an-gi', 'me-cung-mam', 'me-cung', 'me-cung-la', 'dem-5', 'dem-10'] },
  { ma: 'giao-thong', ten: 'Giao thông', thang: [4], bai: ['giao-thong', 'xe-lam-gi', 'an-toan', 'bong-xe', 'khac', 'khac-la', 'tieng-anh', 'dem-10', 'dem-5', 'net-thang'] },
  { ma: 'tu-nhien', ten: 'Nước và thời tiết', thang: [5], bai: ['thien-nhien', 'thoi-tiet', 'duoi-nuoc', 'to-mau', 'go-trong', 'dem-5', 'dem-10'] },
  { ma: 'he', ten: 'Mùa hè vui chơi', thang: [6, 7, 8], bai: ['thoi-tiet', 'lat-the', 'lat-the-la', 'quy-luat', 'quy-luat-la', 'tieng-anh', 'go-trong', 'ghep-tranh-9', 'dem-5', 'dem-10'] },
];
export const chuDeTheoThang = (ngay = new Date()) => CHU_DE.find((c) => c.thang.includes(ngay.getMonth() + 1)) ?? CHU_DE[0];
export const chuDeTheoMa = (ma: string | null | undefined) => CHU_DE.find((c) => c.ma === ma);

/** Số câu / lượt mỗi lần chơi một bài (nghe-chạm, đếm, và các trò nhiều lượt ở vuonMamDe). */
export const SO_CAU = 10;
/** Câu của một lần chơi: câu viết tay → bốc ngẫu nhiên SO_CAU câu; bộ sinh → sinh SO_CAU câu khác đáp án. Lựa chọn luôn đảo chỗ. */
export function cauCuaBai(bai: Extract<Bai, { loai: 'nghe-cham' }>, r: Rng = Math.random): CauNghe[] {
  const n = bai.soCau ?? SO_CAU;
  if (bai.cau) return tron(bai.cau, r).slice(0, n).map((c) => ({ ...c, chon: tron(c.chon, r) }));
  const kq: CauNghe[] = [];
  for (let thu = 0; kq.length < n && thu < n * 20; thu++) {
    const c = bai.sinh!(r);
    if (!kq.some((x) => x.dung === c.dung && x.hoi === c.hoi)) kq.push(c);
  }
  // Bộ sinh ít câu khác nhau (bài 2–3 chữ cái) → cho lặp câu để đủ n, chỉ tránh hai câu giống hệt liền nhau
  for (let thu = 0; kq.length < n && thu < n * 50; thu++) {
    const c = bai.sinh!(r);
    const truoc = kq[kq.length - 1];
    if (!truoc || truoc.dung !== c.dung || truoc.hoi !== c.hoi || thu > n * 40) kq.push(c);
  }
  return kq;
}
/** Các lượt của bài đếm: mỗi lượt một vật, một số (1…toiDa), không trùng số liên tiếp. */
export function luotDem(bai: Extract<Bai, { loai: 'dem' }>, r: Rng = Math.random): { vat: string; so: number }[] {
  const kq: { vat: string; so: number }[] = [];
  while (kq.length < SO_CAU) {
    const so = 1 + Math.floor(r() * bai.toiDa);
    if (kq.at(-1)?.so === so) continue;
    kq.push({ vat: bocMot(bai.vat, r), so });
  }
  return kq;
}

/** Góc có sẵn trang trong app (truyện, đồng dao…) — Vườn Mầm dẫn sang, không làm lại. */
export type LienKet = { href: string; ten: string; anh: string; goc: MaGoc; lop: LopMN[]; moTa: string };

export const LIEN_KET: LienKet[] = [
  { href: '/truyen-co-tich', ten: 'Truyện cổ tích', anh: '/icons/06_ho_con_doc_sach.png', goc: 'ke-chuyen', lop: TAT_CA, moTa: 'Nghe kể truyện cổ tích Việt Nam.' },
  { href: '/nghe-truyen', ten: 'Nghe truyện', anh: '/icons/07_tho_trang_doc_sach.png', goc: 'ke-chuyen', lop: ['choi', 'la'], moTa: 'Nghe truyện rồi trả lời câu hỏi.' },
  { href: '/dong-dao-ca-dao', ten: 'Đồng dao, ca dao', anh: 'trong', goc: 'dong-dao', lop: TAT_CA, moTa: 'Đọc theo bài đồng dao có giọng mẫu.' },
  { href: '/bai-hat-tieng-anh', ten: 'Bài hát tiếng Anh', anh: 'bong-bay', goc: 'dong-dao', lop: TAT_CA, moTa: 'ABC Song, Twinkle Twinkle…' },
  { href: '/bang-chu-cai', ten: 'Bảng chữ cái', anh: '/icons/01_the_chu_cai_ABC.png', goc: 'chu-cai', lop: ['la'], moTa: '29 chữ cái, bấm nghe đọc.' },
  { href: '/luyen-viet-chu-dep', ten: 'Phiếu tập viết in được', anh: '/icons/hom-nay/14_pencil_green.webp', goc: 'chu-cai', lop: ['choi', 'la'], moTa: 'In vở ô li nét cơ bản cho bé tô ở nhà.' },
  { href: '/xem-dong-ho', ten: 'Xem đồng hồ', anh: '/icons/07_nut_dong_ho.png', goc: 'con-so', lop: ['la'], moTa: 'Làm quen giờ đúng.' },
  // Cùng bố mẹ (đợt 2): việc làm cùng con, ít màn hình.
  { href: '/vuon-mam/thoi-quen', ten: 'Thẻ thói quen bé ngoan', anh: '/icons/05_nut_dau_tich.png', goc: 'cung-bo-me', lop: TAT_CA, moTa: 'Bố mẹ tick việc tốt mỗi tối, đủ tuần được sticker.' },
  { href: '/vuon-mam/phieu-in', ten: 'Phiếu in theo chủ đề', anh: '/icons/hom-nay/16_clipboard_check_orange.webp', goc: 'cung-bo-me', lop: TAT_CA, moTa: 'In 2 trang A4 cho bé làm cuối tuần.' },
  { href: '/vuon-mam/choi?bai=tieng-keu&hai=1', ten: 'Đố nhau: con gì kêu thế?', anh: 'ga-trong', goc: 'cung-bo-me', lop: TAT_CA, moTa: 'Bé và bố mẹ thay lượt trả lời.' },
  { href: '/vuon-mam/choi?bai=ai-lam-gi&hai=1', ten: 'Đố nhau: ai làm gì?', anh: 'bac-si', goc: 'cung-bo-me', lop: ['choi', 'la'], moTa: 'Bé đố bố mẹ về nghề nghiệp.' },
  { href: '/vuon-mam/choi?bai=co-the&hai=1', ten: 'Đố nhau: cơ thể bé', anh: 'khuon-mat', goc: 'cung-bo-me', lop: TAT_CA, moTa: 'Thay lượt chỉ mắt, tai, mũi…' },
  { href: '/choi-cung-con', ten: 'Chơi cùng con tối nay', anh: '/icons/khao_sat/09_heart_notice.webp', goc: 'cung-bo-me', lop: TAT_CA, moTa: 'Trò 5 phút không cần màn hình.' },
  { href: '/kham-pha', ten: 'Đố vui khám phá', anh: '/icons/03_the_be_lam_thi_nghiem.png', goc: 'kham-pha', lop: ['choi', 'la'], moTa: 'Động vật, cơ thể, vũ trụ.' },
];

export const baiTheoMa = (ma: string) => BAI.find((b) => b.ma === ma);
export const baiCuaLop = (lop: LopMN) => BAI.filter((b) => b.lop.includes(lop));

/** 3 trò hôm nay theo 3 ô — tìm hiểu (nghe-chạm, nói, truyện, trí tuệ), con số, tay và nghệ thuật (tô, tô màu, gõ trống,
 *  mê cung, ghép tranh). Mỗi ô ưu tiên bài thuộc chủ đề đang học (`chuDe`, mặc định theo tháng), đổi theo ngày, cố định trong ngày. */
export function troHomNay(lop: LopMN, ngay = new Date(), chuDe?: string | null): Bai[] {
  const so = ngay.getFullYear() * 400 + ngay.getMonth() * 31 + ngay.getDate();
  const ds = baiCuaLop(lop);
  const cd = chuDeTheoMa(chuDe) ?? chuDeTheoThang(ngay);
  const tay: Bai['loai'][] = ['to', 'to-mau', 'go-trong', 'me-cung', 'ghep'];
  const O: ((b: Bai) => boolean)[] = [
    (b) => b.goc !== 'con-so' && !tay.includes(b.loai) && b.loai !== 'dem' && b.loai !== 'di-cho',
    (b) => b.goc === 'con-so' || b.loai === 'dem' || b.loai === 'di-cho',
    (b) => tay.includes(b.loai),
  ];
  const kq: Bai[] = [];
  for (const hop of O) {
    const con = ds.filter((b) => hop(b) && !kq.includes(b));
    const theoChuDe = con.filter((b) => cd.bai.includes(b.ma));
    const nguon = theoChuDe.length ? theoChuDe : con;
    if (nguon.length) kq.push(nguon[so % nguon.length]);
  }
  return kq;
}
