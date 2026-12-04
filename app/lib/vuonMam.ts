// Vườn Mầm — khu học cho bé mẫu giáo 3–6 tuổi (lớp Mầm / Chồi / Lá).
//
// Bé chưa biết đọc nên MỌI câu hỏi đều được đọc to (speakText → /api/tts), mọi câu trả lời là chạm hoặc tô.
// Ba dạng bài dùng chung cho cả 3 lớp: 'nghe-cham' (nghe rồi chạm hình đúng), 'dem' (chạm để bỏ đủ số vật vào giỏ),
// 'to' (tô nét / tô chữ theo mẫu). Mỗi bài gắn một trong 5 lĩnh vực của Chương trình Giáo dục mầm non
// để Góc bố mẹ báo cáo theo đúng cách cô giáo đánh giá ở trường.
//
// Dữ liệu tĩnh, không gọi API. Kiểm bằng `npm run kiem:vuon-mam` (scripts/kiem-vuon-mam.ts).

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

/** Hình trong Vườn Mầm lấy từ ẢNH SẴN CÓ của app, không vẽ icon mới:
 *  - `anh`: khoá trong kho ảnh admin (bảng vocab_images, GET /api/vocab-images — cùng nguồn với từ vựng tiếng Anh
 *    "<chủ đề>:<từ>" và vòng tròn âm vần "am-van:<từ>"); `emoji` chỉ hiện khi chưa tải được ảnh (mất mạng).
 *  - Màu sắc vẽ ô màu, hình học vẽ hình (kho không có ảnh hình tròn / vuông).
 *  Thêm vật mới: kiểm khoá có trong kho (https://api.behayhoc.com/api/vocab-images) trước. */
export type Vat = { ten: string; anh: string; emoji: string };
export const VAT: Record<string, Vat> = {
  meo: { ten: 'con mèo', anh: 'dong-vat:cat', emoji: '🐱' },
  cho: { ten: 'con chó', anh: 'dong-vat:dog', emoji: '🐶' },
  ga: { ten: 'con gà', anh: 'dong-vat:chicken', emoji: '🐔' },
  bo: { ten: 'con bò', anh: 'dong-vat:cow', emoji: '🐮' },
  vit: { ten: 'con vịt', anh: 'dong-vat:duck', emoji: '🦆' },
  lon: { ten: 'con lợn', anh: 'dong-vat:pig', emoji: '🐷' },
  de: { ten: 'con dê', anh: 'dong-vat:goat', emoji: '🐐' },
  tho: { ten: 'con thỏ', anh: 'dong-vat:rabbit', emoji: '🐰' },
  ca: { ten: 'con cá', anh: 'dong-vat:fish', emoji: '🐟' },
  chim: { ten: 'con chim', anh: 'dong-vat:bird', emoji: '🐦' },
  cam: { ten: 'quả cam', anh: 'am-van:cam', emoji: '🍊' },
  chuoi: { ten: 'quả chuối', anh: 'am-van:chuối', emoji: '🍌' },
  dua: { ten: 'quả dừa', anh: 'am-van:dừa', emoji: '🥥' },
  buoi: { ten: 'quả bưởi', anh: 'am-van:bưởi', emoji: '🍈' },
  na: { ten: 'quả na', anh: 'am-van:na', emoji: '🍏' },
  khe: { ten: 'quả khế', anh: 'am-van:khế', emoji: '⭐' },
  nhan: { ten: 'quả nhãn', anh: 'am-van:nhãn', emoji: '🟤' },
  dau: { ten: 'quả dâu', anh: 'am-van:dâu', emoji: '🍓' },
  'may-bay': { ten: 'máy bay', anh: 'phuong-tien:plane', emoji: '✈️' },
  'tau-thuy': { ten: 'tàu thuỷ', anh: 'phuong-tien:ship', emoji: '🚢' },
  'xe-buyt': { ten: 'xe buýt', anh: 'phuong-tien:bus', emoji: '🚌' },
  'xe-cuu-hoa': { ten: 'xe cứu hoả', anh: 'phuong-tien:fire truck', emoji: '🚒' },
  'xe-cuu-thuong': { ten: 'xe cứu thương', anh: 'phuong-tien:ambulance', emoji: '🚑' },
  'o-to': { ten: 'ô tô', anh: 'phuong-tien:car', emoji: '🚗' },
  'xe-dap': { ten: 'xe đạp', anh: 'phuong-tien:bike', emoji: '🚲' },
  'xe-may': { ten: 'xe máy', anh: 'phuong-tien:motorbike', emoji: '🛵' },
  'bac-si': { ten: 'bác sĩ', anh: 'nghe-nghiep:doctor', emoji: '👩‍⚕️' },
  'dau-bep': { ten: 'đầu bếp', anh: 'nghe-nghiep:chef', emoji: '👩‍🍳' },
  'nong-dan': { ten: 'bác nông dân', anh: 'nghe-nghiep:farmer', emoji: '👨‍🌾' },
  'co-giao': { ten: 'cô giáo', anh: 'nghe-nghiep:teacher', emoji: '👩‍🏫' },
  'cuu-hoa': { ten: 'chú lính cứu hoả', anh: 'nghe-nghiep:firefighter', emoji: '👨‍🚒' },
  'cong-an': { ten: 'chú công an', anh: 'nghe-nghiep:police officer', emoji: '👮' },
  'ao-len': { ten: 'áo len', anh: 'quan-ao:sweater', emoji: '🧥' },
  'do-boi': { ten: 'đồ bơi', anh: 'quan-ao:swimsuit', emoji: '🩱' },
  'ao-mua': { ten: 'áo mưa', anh: 'quan-ao:raincoat', emoji: '🧥' },
  dep: { ten: 'đôi dép', anh: 'quan-ao:sandals', emoji: '🩴' },
  khan: { ten: 'cái khăn tắm', anh: 'do-trong-nha:towel', emoji: '🧺' },
  choi: { ten: 'cái chổi', anh: 'do-trong-nha:broom', emoji: '🧹' },
  coc: { ten: 'cái cốc', anh: 'do-trong-nha:cup', emoji: '🥤' },
  goi: { ten: 'cái gối', anh: 'do-trong-nha:pillow', emoji: '🛏️' },
  thia: { ten: 'cái thìa', anh: 'do-trong-nha:spoon', emoji: '🥄' },
  keo: { ten: 'cái kéo', anh: 'am-van:kéo', emoji: '✂️' },
  am: { ten: 'cái ấm', anh: 'am-van:ấm', emoji: '🫖' },
  'bup-be': { ten: 'búp bê', anh: 'am-van:búp-bê', emoji: '🪆' },
  bi: { ten: 'hòn bi', anh: 'am-van:bi', emoji: '⚪' },
  'bong-bay': { ten: 'quả bóng bay', anh: 'do-choi:balloon', emoji: '🎈' },
  trong: { ten: 'cái trống', anh: 'do-choi:drum', emoji: '🥁' },
};
/** Ô màu (không có ảnh màu trong kho). */
export const MAU: Record<string, { ten: string; hex: string }> = {
  do: { ten: 'màu đỏ', hex: '#ef4444' },
  vang: { ten: 'màu vàng', hex: '#facc15' },
  'xanh-la': { ten: 'màu xanh lá cây', hex: '#22c55e' },
  'xanh-duong': { ten: 'màu xanh dương', hex: '#3b82f6' },
  tim: { ten: 'màu tím', hex: '#a855f7' },
  cam: { ten: 'màu cam', hex: '#f97316' },
};
/** Hình học vẽ bằng SVG (kho có tam giác, chữ nhật nhưng không có tròn, vuông). */
export const HINH: Record<string, string> = { tron: 'hình tròn', vuong: 'hình vuông', 'tam-giac': 'hình tam giác' };
/** Gương mặt cảm xúc: kho ảnh CHƯA CÓ — tạm dùng emoji, xin admin tải ảnh khoá "cam-xuc:vui|buon|gian|ngac-nhien". */
export const CAM_XUC: Record<string, { ten: string; anh: string; emoji: string }> = {
  vui: { ten: 'vui', anh: 'cam-xuc:vui', emoji: '😄' },
  buon: { ten: 'buồn', anh: 'cam-xuc:buon', emoji: '😢' },
  gian: { ten: 'giận', anh: 'cam-xuc:gian', emoji: '😠' },
  'ngac-nhien': { ten: 'ngạc nhiên', anh: 'cam-xuc:ngac-nhien', emoji: '😮' },
};

/** Một lựa chọn: id trong VAT, "mau:<id>", "hinh:<id>", "cx:<id>" (cảm xúc) hoặc chữ cái (khi `chu`). */
export type CauNghe = { hoi: string; dung: string; chon: string[]; khen?: string; chu?: boolean };
/** Tô: 'net' dùng nét cơ bản của Luyện viết chữ (NET_CO_BAN.ma), 'chu' tô một chữ cái. */
export type MauTo = { kieu: 'net'; ma: string; ten: string } | { kieu: 'chu'; chu: string; ten: string };

/** Ảnh đại diện của bài / góc: id trong VAT, đường ảnh tĩnh "/…", hoặc "mau:…", "hinh:…", "cx:…". */
type BaiChung = { ma: string; ten: string; anh: string; goc: MaGoc; lop: LopMN[]; linhVuc: LinhVuc };
export type Bai =
  | (BaiChung & { loai: 'nghe-cham'; cau: CauNghe[] })
  | (BaiChung & { loai: 'dem'; vat: string; cacSo: number[] })
  | (BaiChung & { loai: 'to'; mau: MauTo[] });

/** Tên đọc to của một lựa chọn. */
export function tenLuaChon(x: string): string {
  if (x.startsWith('mau:')) return MAU[x.slice(4)]?.ten ?? x;
  if (x.startsWith('hinh:')) return HINH[x.slice(5)] ?? x;
  if (x.startsWith('cx:')) return CAM_XUC[x.slice(3)]?.ten ?? x;
  return VAT[x]?.ten ?? `chữ ${x}`;
}

/** Góc có sẵn trang trong app (truyện, đồng dao…) — Vườn Mầm dẫn sang, không làm lại. */
export type LienKet = { href: string; ten: string; anh: string; goc: MaGoc; lop: LopMN[]; moTa: string };

const TAT_CA: LopMN[] = ['mam', 'choi', 'la'];

export const BAI: Bai[] = [
  // ── Khám phá ───────────────────────────────────────────────────────────────────────────────────────
  {
    ma: 'con-vat-nuoi', ten: 'Con vật nuôi', anh: 'meo', goc: 'kham-pha', lop: TAT_CA, linhVuc: 'nhan-thuc', loai: 'nghe-cham',
    cau: [
      { hoi: 'Con mèo ở đâu nhỉ?', dung: 'meo', chon: ['cho', 'meo', 'ga'], khen: 'Đúng rồi! Con mèo kêu meo meo.' },
      { hoi: 'Con chó ở đâu?', dung: 'cho', chon: ['cho', 'lon', 'bo'], khen: 'Giỏi quá! Con chó kêu gâu gâu.' },
      { hoi: 'Bé tìm con gà nào!', dung: 'ga', chon: ['vit', 'ga', 'meo'], khen: 'Đúng rồi! Con gà gáy ò ó o.' },
      { hoi: 'Con bò đâu rồi?', dung: 'bo', chon: ['bo', 'cho', 'de'], khen: 'Đúng rồi! Con bò kêu ụm bò.' },
      { hoi: 'Con vịt ở đâu nhỉ?', dung: 'vit', chon: ['ga', 'lon', 'vit'], khen: 'Giỏi lắm! Con vịt kêu cạp cạp.' },
    ],
  },
  {
    ma: 'mau-sac', ten: 'Màu sắc', anh: 'mau:do', goc: 'kham-pha', lop: ['mam', 'choi'], linhVuc: 'nhan-thuc', loai: 'nghe-cham',
    cau: [
      { hoi: 'Màu đỏ đâu nhỉ?', dung: 'mau:do', chon: ['mau:xanh-duong', 'mau:do', 'mau:vang'] },
      { hoi: 'Bé chạm vào màu vàng nào!', dung: 'mau:vang', chon: ['mau:vang', 'mau:xanh-la', 'mau:do'] },
      { hoi: 'Màu xanh lá cây ở đâu?', dung: 'mau:xanh-la', chon: ['mau:xanh-duong', 'mau:tim', 'mau:xanh-la'] },
      { hoi: 'Màu xanh dương đâu rồi?', dung: 'mau:xanh-duong', chon: ['mau:xanh-duong', 'mau:cam', 'mau:do'] },
      { hoi: 'Quả chuối chín màu gì? Chạm vào màu đó nhé.', dung: 'mau:vang', chon: ['mau:do', 'mau:vang', 'mau:xanh-duong'], khen: 'Đúng rồi! Quả chuối chín màu vàng.' },
    ],
  },
  {
    ma: 'qua-ngon', ten: 'Quả ngon', anh: 'cam', goc: 'kham-pha', lop: ['mam', 'choi'], linhVuc: 'nhan-thuc', loai: 'nghe-cham',
    cau: [
      { hoi: 'Quả cam ở đâu?', dung: 'cam', chon: ['chuoi', 'cam', 'dua'] },
      { hoi: 'Bé tìm quả chuối nào!', dung: 'chuoi', chon: ['chuoi', 'buoi', 'na'] },
      { hoi: 'Quả dừa đâu nhỉ?', dung: 'dua', chon: ['cam', 'khe', 'dua'] },
      { hoi: 'Quả khế ở đâu? Quả khế có hình ngôi sao.', dung: 'khe', chon: ['khe', 'chuoi', 'nhan'] },
      { hoi: 'Quả bưởi đâu rồi?', dung: 'buoi', chon: ['dau', 'buoi', 'cam'] },
    ],
  },
  {
    ma: 'giao-thong', ten: 'Xe cộ', anh: 'xe-buyt', goc: 'kham-pha', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham',
    cau: [
      { hoi: 'Cái gì bay trên trời?', dung: 'may-bay', chon: ['o-to', 'may-bay', 'tau-thuy'], khen: 'Đúng rồi! Máy bay bay trên trời.' },
      { hoi: 'Cái gì đi dưới nước?', dung: 'tau-thuy', chon: ['tau-thuy', 'xe-dap', 'xe-buyt'], khen: 'Giỏi quá! Tàu thuỷ đi dưới nước.' },
      { hoi: 'Xe nào chở được nhiều bạn đi học?', dung: 'xe-buyt', chon: ['xe-dap', 'xe-buyt', 'xe-may'], khen: 'Đúng rồi! Xe buýt chở được nhiều người.' },
      { hoi: 'Xe nào đi chữa cháy?', dung: 'xe-cuu-hoa', chon: ['xe-cuu-thuong', 'xe-cuu-hoa', 'o-to'], khen: 'Đúng rồi! Xe cứu hoả đi chữa cháy.' },
      { hoi: 'Xe nào chở người ốm đi bệnh viện?', dung: 'xe-cuu-thuong', chon: ['xe-cuu-thuong', 'xe-buyt', 'xe-cuu-hoa'], khen: 'Giỏi lắm! Xe cứu thương chở người ốm.' },
    ],
  },
  {
    ma: 'nghe-nghiep', ten: 'Nghề nghiệp', anh: 'bac-si', goc: 'kham-pha', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham',
    cau: [
      { hoi: 'Ai khám bệnh cho bé?', dung: 'bac-si', chon: ['dau-bep', 'bac-si', 'cuu-hoa'], khen: 'Đúng rồi! Bác sĩ khám bệnh cho bé.' },
      { hoi: 'Ai nấu ăn?', dung: 'dau-bep', chon: ['dau-bep', 'cong-an', 'nong-dan'], khen: 'Đúng rồi! Đầu bếp nấu ăn.' },
      { hoi: 'Ai trồng lúa?', dung: 'nong-dan', chon: ['cuu-hoa', 'nong-dan', 'bac-si'], khen: 'Giỏi quá! Bác nông dân trồng lúa.' },
      { hoi: 'Ai dạy bé học?', dung: 'co-giao', chon: ['co-giao', 'dau-bep', 'cong-an'], khen: 'Đúng rồi! Cô giáo dạy bé học.' },
      { hoi: 'Ai đi chữa cháy?', dung: 'cuu-hoa', chon: ['cong-an', 'nong-dan', 'cuu-hoa'], khen: 'Đúng rồi! Chú lính cứu hoả chữa cháy.' },
    ],
  },

  // ── Con số ─────────────────────────────────────────────────────────────────────────────────────────
  { ma: 'dem-cam-5', ten: 'Đếm cam đến 5', anh: 'cam', goc: 'con-so', lop: ['mam'], linhVuc: 'nhan-thuc', loai: 'dem', vat: 'cam', cacSo: [2, 3, 1, 4, 5] },
  { ma: 'dem-ca-5', ten: 'Đếm cá đến 5', anh: 'ca', goc: 'con-so', lop: ['mam', 'choi'], linhVuc: 'nhan-thuc', loai: 'dem', vat: 'ca', cacSo: [3, 5, 2, 4] },
  { ma: 'dem-chuoi-10', ten: 'Đếm chuối đến 10', anh: 'chuoi', goc: 'con-so', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'dem', vat: 'chuoi', cacSo: [6, 8, 7, 10, 9] },
  { ma: 'dem-chim-10', ten: 'Đếm chim đến 10', anh: 'chim', goc: 'con-so', lop: ['la'], linhVuc: 'nhan-thuc', loai: 'dem', vat: 'chim', cacSo: [7, 9, 6, 10, 8] },
  {
    ma: 'hinh-hoc', ten: 'Hình tròn, vuông, tam giác', anh: 'hinh:tam-giac', goc: 'con-so', lop: ['choi', 'la'], linhVuc: 'nhan-thuc', loai: 'nghe-cham',
    cau: [
      { hoi: 'Hình tròn ở đâu?', dung: 'hinh:tron', chon: ['hinh:vuong', 'hinh:tron', 'hinh:tam-giac'] },
      { hoi: 'Bé tìm hình vuông nào!', dung: 'hinh:vuong', chon: ['hinh:vuong', 'hinh:tam-giac', 'hinh:tron'] },
      { hoi: 'Hình tam giác đâu nhỉ?', dung: 'hinh:tam-giac', chon: ['hinh:tron', 'hinh:vuong', 'hinh:tam-giac'] },
      { hoi: 'Bánh xe có hình gì? Chạm vào hình đó nhé.', dung: 'hinh:tron', chon: ['hinh:tam-giac', 'hinh:tron', 'hinh:vuong'], khen: 'Đúng rồi! Bánh xe hình tròn.' },
    ],
  },

  // ── Chữ cái ────────────────────────────────────────────────────────────────────────────────────────
  {
    ma: 'net-thang', ten: 'Tô nét thẳng', anh: '/icons/hom-nay/14_pencil_green.webp', goc: 'chu-cai', lop: ['mam', 'choi'], linhVuc: 'the-chat', loai: 'to',
    mau: [
      { kieu: 'net', ma: 'thang-dung', ten: 'nét thẳng đứng' },
      { kieu: 'net', ma: 'thang-ngang', ten: 'nét thẳng ngang' },
      { kieu: 'net', ma: 'xien-phai', ten: 'nét xiên phải' },
    ],
  },
  {
    ma: 'net-cong', ten: 'Tô nét cong, nét móc', anh: '/icons/hom-nay/14_pencil_green.webp', goc: 'chu-cai', lop: ['choi', 'la'], linhVuc: 'the-chat', loai: 'to',
    mau: [
      { kieu: 'net', ma: 'cong-kin', ten: 'nét cong kín' },
      { kieu: 'net', ma: 'cong-ho-phai', ten: 'nét cong hở phải' },
      { kieu: 'net', ma: 'moc-nguoc', ten: 'nét móc ngược' },
    ],
  },
  {
    ma: 'chu-o-o-o', ten: 'Chữ o, ô, ơ', anh: '/icons/01_the_chu_cai_ABC.png', goc: 'chu-cai', lop: ['la'], linhVuc: 'ngon-ngu', loai: 'nghe-cham',
    cau: [
      { hoi: 'Chữ o đâu nhỉ?', dung: 'o', chon: ['ô', 'o', 'ơ'], chu: true, khen: 'Đúng rồi! Chữ o tròn như quả trứng.' },
      { hoi: 'Bé tìm chữ ô nào! Chữ ô có cái mũ.', dung: 'ô', chon: ['ô', 'ơ', 'o'], chu: true },
      { hoi: 'Chữ ơ ở đâu? Chữ ơ có cái râu.', dung: 'ơ', chon: ['o', 'ô', 'ơ'], chu: true },
      { hoi: 'Quả ổi bắt đầu bằng chữ nào?', dung: 'ô', chon: ['ơ', 'ô', 'o'], chu: true, khen: 'Giỏi quá! Ổi bắt đầu bằng chữ ô.' },
    ],
  },
  {
    ma: 'to-o-o-o', ten: 'Tô chữ o, ô, ơ', anh: '/icons/hom-nay/14_pencil_green.webp', goc: 'chu-cai', lop: ['la'], linhVuc: 'the-chat', loai: 'to',
    mau: [
      { kieu: 'chu', chu: 'o', ten: 'chữ o' },
      { kieu: 'chu', chu: 'ô', ten: 'chữ ô' },
      { kieu: 'chu', chu: 'ơ', ten: 'chữ ơ' },
    ],
  },
  {
    ma: 'chu-a-a-a', ten: 'Chữ a, ă, â', anh: '/icons/01_the_chu_cai_ABC.png', goc: 'chu-cai', lop: ['la'], linhVuc: 'ngon-ngu', loai: 'nghe-cham',
    cau: [
      { hoi: 'Chữ a đâu nhỉ?', dung: 'a', chon: ['ă', 'a', 'â'], chu: true },
      { hoi: 'Bé tìm chữ ă nào! Chữ ă đội cái mũ ngửa.', dung: 'ă', chon: ['ă', 'â', 'a'], chu: true },
      { hoi: 'Chữ â ở đâu? Chữ â đội cái nón.', dung: 'â', chon: ['a', 'ă', 'â'], chu: true },
      { hoi: 'Cái ấm bắt đầu bằng chữ nào?', dung: 'â', chon: ['â', 'a', 'ă'], chu: true, khen: 'Đúng rồi! Ấm bắt đầu bằng chữ â.' },
    ],
  },
  {
    ma: 'to-a-a-a', ten: 'Tô chữ a, ă, â', anh: '/icons/hom-nay/14_pencil_green.webp', goc: 'chu-cai', lop: ['la'], linhVuc: 'the-chat', loai: 'to',
    mau: [
      { kieu: 'chu', chu: 'a', ten: 'chữ a' },
      { kieu: 'chu', chu: 'ă', ten: 'chữ ă' },
      { kieu: 'chu', chu: 'â', ten: 'chữ â' },
    ],
  },
  {
    ma: 'chu-e-e-u-u', ten: 'Chữ e, ê, u, ư', anh: '/icons/01_the_chu_cai_ABC.png', goc: 'chu-cai', lop: ['la'], linhVuc: 'ngon-ngu', loai: 'nghe-cham',
    cau: [
      { hoi: 'Chữ e đâu nhỉ?', dung: 'e', chon: ['ê', 'e', 'u'], chu: true },
      { hoi: 'Bé tìm chữ ê nào!', dung: 'ê', chon: ['ê', 'e', 'ư'], chu: true },
      { hoi: 'Chữ u ở đâu?', dung: 'u', chon: ['ư', 'e', 'u'], chu: true },
      { hoi: 'Chữ ư đâu rồi? Chữ ư có cái râu.', dung: 'ư', chon: ['u', 'ư', 'ê'], chu: true },
    ],
  },

  // ── Bé ngoan ───────────────────────────────────────────────────────────────────────────────────────
  {
    ma: 'cam-xuc', ten: 'Cảm xúc của bé', anh: 'cx:vui', goc: 'be-ngoan', lop: TAT_CA, linhVuc: 'tinh-cam', loai: 'nghe-cham',
    cau: [
      { hoi: 'Bạn nào đang vui?', dung: 'cx:vui', chon: ['cx:buon', 'cx:vui', 'cx:gian'], khen: 'Đúng rồi! Bạn ấy đang cười rất vui.' },
      { hoi: 'Bạn nào đang buồn?', dung: 'cx:buon', chon: ['cx:buon', 'cx:ngac-nhien', 'cx:vui'], khen: 'Đúng rồi. Bạn buồn thì mình ôm bạn nhé.' },
      { hoi: 'Bạn nào đang giận?', dung: 'cx:gian', chon: ['cx:vui', 'cx:buon', 'cx:gian'], khen: 'Đúng rồi. Lúc giận, mình hít thật sâu nhé.' },
      { hoi: 'Bạn nào đang ngạc nhiên?', dung: 'cx:ngac-nhien', chon: ['cx:ngac-nhien', 'cx:gian', 'cx:buon'] },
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
    ],
  },
  {
    ma: 'an-toan', ten: 'An toàn cho bé', anh: 'keo', goc: 'be-ngoan', lop: ['choi', 'la'], linhVuc: 'tinh-cam', loai: 'nghe-cham',
    cau: [
      { hoi: 'Cái gì sắc, bé không được tự cầm?', dung: 'keo', chon: ['bup-be', 'keo', 'bong-bay'], khen: 'Đúng rồi! Kéo rất sắc, nhờ người lớn giúp nhé.' },
      { hoi: 'Cái gì đựng nước sôi rất nóng, bé không được chạm?', dung: 'am', chon: ['am', 'goi', 'bup-be'], khen: 'Đúng rồi! Ấm nước sôi rất nóng.' },
      { hoi: 'Đèn giao thông màu nào thì mình dừng lại?', dung: 'mau:do', chon: ['mau:xanh-la', 'mau:do', 'mau:vang'], khen: 'Đúng rồi! Đèn đỏ thì dừng lại.' },
      { hoi: 'Hòn bi nhỏ, bé có được cho vào miệng không? Chạm vào thứ bé được chơi cùng nhé.', dung: 'bup-be', chon: ['bi', 'keo', 'bup-be'], khen: 'Đúng rồi! Bi nhỏ không cho vào miệng, mình chơi búp bê nhé.' },
    ],
  },
];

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
