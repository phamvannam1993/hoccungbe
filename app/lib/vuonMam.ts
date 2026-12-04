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

export type MaGoc = 'chu-cai' | 'con-so' | 'kham-pha' | 'ke-chuyen' | 'dong-dao' | 'be-ngoan';
export const GOC: { ma: MaGoc; ten: string; anh: string; mau: 'pink' | 'purple' | 'sky' | 'orange' | 'amber' | 'green' }[] = [
  { ma: 'chu-cai', ten: 'Chữ cái', anh: '/icons/01_the_chu_cai_ABC.png', mau: 'pink' },
  { ma: 'con-so', ten: 'Con số', anh: '/icons/02_the_so_dem_123.png', mau: 'purple' },
  { ma: 'kham-pha', ten: 'Khám phá', anh: '/icons/03_the_be_lam_thi_nghiem.png', mau: 'sky' },
  { ma: 'ke-chuyen', ten: 'Kể chuyện', anh: '/icons/06_ho_con_doc_sach.png', mau: 'orange' },
  { ma: 'dong-dao', ten: 'Đồng dao', anh: 'trong', mau: 'amber' },
  { ma: 'be-ngoan', ten: 'Bé ngoan', anh: '/icons/09_huy_chuong.png', mau: 'green' },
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
export type CauNghe = { hoi: string; dung: string; chon: string[]; khen?: string; chu?: boolean; hinhHoi?: { x: string; so: number } };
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
  | (BaiChung & { loai: 'to'; mau: MauTo[] });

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

export const BAI: Bai[] = [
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
    ],
  },
];

/** Số câu mỗi lần chơi một bài nghe-chạm. */
export const SO_CAU = 5;
/** Câu của một lần chơi: câu viết tay → bốc ngẫu nhiên SO_CAU câu; bộ sinh → sinh SO_CAU câu khác đáp án. Lựa chọn luôn đảo chỗ. */
export function cauCuaBai(bai: Extract<Bai, { loai: 'nghe-cham' }>, r: Rng = Math.random): CauNghe[] {
  const n = bai.soCau ?? SO_CAU;
  if (bai.cau) return tron(bai.cau, r).slice(0, n).map((c) => ({ ...c, chon: tron(c.chon, r) }));
  const kq: CauNghe[] = [];
  for (let thu = 0; kq.length < n && thu < n * 20; thu++) {
    const c = bai.sinh!(r);
    if (!kq.some((x) => x.dung === c.dung && x.hoi === c.hoi)) kq.push(c);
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
  { href: '/kham-pha', ten: 'Đố vui khám phá', anh: '/icons/03_the_be_lam_thi_nghiem.png', goc: 'kham-pha', lop: ['choi', 'la'], moTa: 'Động vật, cơ thể, vũ trụ.' },
];

export const baiTheoMa = (ma: string) => BAI.find((b) => b.ma === ma);
export const baiCuaLop = (lop: LopMN) => BAI.filter((b) => b.lop.includes(lop));

/** 3 trò hôm nay: một nghe-chạm, một đếm, một tô (thiếu dạng nào thì lấy thêm nghe-chạm), đổi theo ngày, cố định trong ngày. */
export function troHomNay(lop: LopMN, ngay = new Date()): Bai[] {
  const so = ngay.getFullYear() * 400 + ngay.getMonth() * 31 + ngay.getDate();
  const ds = baiCuaLop(lop);
  const lay = (loai: Bai['loai'], bo: string[] = []) => {
    const x = ds.filter((b) => b.loai === loai && !bo.includes(b.ma));
    return x.length ? x[so % x.length] : null;
  };
  const kq: Bai[] = [];
  for (const loai of ['nghe-cham', 'dem', 'to'] as const) {
    const b = lay(loai, kq.map((x) => x.ma)) ?? lay('nghe-cham', kq.map((x) => x.ma));
    if (b) kq.push(b);
  }
  return kq;
}
