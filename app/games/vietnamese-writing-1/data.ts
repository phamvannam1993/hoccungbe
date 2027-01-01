// "Viết câu và kể chuyện" — Tiếng Việt 1 kỳ 2 (Kết nối tri thức), phần đọc – viết – nói và nghe.
// Sáu màn, mỗi màn 5 câu, mỗi màn có 3 bậc (1 Dễ, 2 Vừa, 3 Khó). Câu lấy từ kho cố định của từng bậc
// (không trùng giữa các bậc), mỗi câu có `maCau` riêng để khung không hỏi lại câu vừa gặp.
// Quy ước chính tả cả trò: dấu thanh kiểu cũ (hoà, toả, khoẻ).

import type { Bac, CauChung, ThongTinMan } from '../_khung/KhungTroChoi';

export type MaMan = 'dien-am-van' | 'xep-cau' | 'hoan-thanh-cau' | 'gio-tu' | 'ke-chuyen' | 'to-chu-hoa';

export const MAN: ThongTinMan[] = [
  { ma: 'dien-am-van', ten: 'Điền âm, vần theo tranh', bai: 'Chính tả', moTa: 'Chọn chữ còn thiếu', mau: '#ff5c92' },
  { ma: 'xep-cau', ten: 'Xếp chữ thành câu', bai: 'Viết câu', moTa: 'Chữ hoa đứng đầu câu', mau: '#9157d6' },
  { ma: 'hoan-thanh-cau', ten: 'Hoàn thành câu theo tranh', bai: 'Viết câu', moTa: 'Nhìn tranh, chọn từ', mau: '#ff8a3d' },
  { ma: 'gio-tu', ten: 'Giỏ từ ngữ', bai: 'Vốn từ', moTa: 'Xếp từ vào đúng giỏ', mau: '#1fb487' },
  { ma: 'ke-chuyen', ten: 'Xếp tranh kể chuyện', bai: 'Nói và nghe', moTa: 'Nghe truyện, xếp tranh', mau: '#2f93ea' },
  { ma: 'to-chu-hoa', ten: 'Tô chữ hoa', bai: 'Tập viết', moTa: 'Tô theo nét trên ô li', mau: '#e0a100' },
];

/* ─────────── kiểu câu ─────────── */

export type CauDien = CauChung & {
  loai: 'dien-am-van';
  /** Khoá ảnh kho từ vựng, vd 'am-van:thỏ'. */
  khoaAnh: string;
  /** Tranh SVG dự phòng (tên trong Tranh.tsx) hoặc '' nếu không có. */
  hinh: string;
  ten: string; // "con thỏ"
  tieng: string; // "thỏ"
  truoc: string; // "th"
  thieu: string; // "ỏ"
  sau: string; // ""
  chon: string[];
};

export type CauXep = CauChung & {
  loai: 'xep-cau';
  tu: string[];
  cau: string;
  xao: number[];
  /** Các cách xếp khác cũng đúng (mỗi cách là danh sách từ theo thứ tự). */
  khac?: string[][];
};

export type CauHoanThanh = CauChung & {
  loai: 'hoan-thanh-cau';
  canh: string; // tên cảnh trong Tranh.tsx ('' nếu dùng ảnh kho)
  /** Ảnh kho từ vựng thay cho cảnh SVG. */
  khoaAnh?: string;
  truoc: string;
  sau: string;
  dung: string;
  chon: string[];
};

export type ChuDe = { ma: string; ten: string; tu: string[] };
export type CauGio = CauChung & { loai: 'gio-tu'; gio: [ChuDe, ChuDe]; the: { tu: string; gio: 0 | 1 }[] };

export type CauKe = CauChung & {
  loai: 'ke-chuyen';
  truyen: string;
  ten: string;
  /** Câu truyện ứng với từng tranh dùng trong lượt này (đúng thứ tự). */
  cau: string[];
  /** Bước tranh (0–3) trong Tranh.tsx ứng với từng câu. */
  buoc: number[];
  tron: number[];
  /** Hiện câu dưới mỗi tranh (bậc Dễ). */
  chu: boolean;
};

export type CauChuHoa = CauChung & { loai: 'to-chu-hoa'; chu: string };

export type Cau = CauDien | CauXep | CauHoanThanh | CauGio | CauKe | CauChuHoa;

/* ─────────── tiện ích ─────────── */

const tron = <T,>(xs: T[]): T[] => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
/** Xáo tới khi khác thứ tự gốc (để bé luôn phải xếp). */
function tronKhac<T>(xs: T[]): T[] {
  for (let k = 0; k < 20; k++) {
    const a = tron(xs);
    if (a.some((x, i) => x !== xs[i])) return a;
  }
  return [...xs].reverse();
}
const lay = <T,>(xs: T[], k: number) => tron(xs).slice(0, k);

/* ─────────── đánh vần ─────────── */

const TEN_THANH: Record<string, string> = { '́': 'sắc', '̀': 'huyền', '̉': 'hỏi', '̃': 'ngã', '̣': 'nặng' };

/** "thỏ" → { khong: "tho", thanh: "hỏi" }. */
export function tachThanh(t: string): { khong: string; thanh: string } {
  let thanh = '';
  const khong = [...t.normalize('NFD')]
    .filter((c) => {
      if (TEN_THANH[c]) {
        thanh = TEN_THANH[c];
        return false;
      }
      return true;
    })
    .join('')
    .normalize('NFC');
  return { khong, thanh };
}

const AM_DAU = ['ngh', 'ng', 'gh', 'gi', 'kh', 'nh', 'ph', 'th', 'tr', 'ch', 'qu', 'b', 'c', 'd', 'đ', 'g', 'h', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'x'];
const TEN_AM: Record<string, string> = { k: 'ca', gh: 'gờ', ngh: 'ngờ', qu: 'quờ' };

export function tachAm(t: string) {
  const { khong, thanh } = tachThanh(t);
  const dau = AM_DAU.find((d) => khong.startsWith(d) && khong.length > d.length) ?? '';
  return { dau, van: khong.slice(dau.length), khong, thanh };
}

/** "thỏ" → "thờ – o – tho – hỏi – thỏ". */
export function danhVan(t: string): string {
  const { dau, van, khong, thanh } = tachAm(t);
  const bo: string[] = [];
  if (dau) bo.push(TEN_AM[dau] ?? dau + 'ờ', van);
  else bo.push(van);
  if (dau && thanh) bo.push(khong);
  if (thanh) bo.push(thanh, t);
  else if (dau) bo.push(t);
  return bo.join(' – ');
}

/* ─────────── 1. Điền âm, vần theo tranh ─────────── */

/** [khoá ảnh, tên tranh, mẫu có phần thiếu trong ngoặc vuông, lựa chọn nhiễu (cách nhau bởi dấu cách), mẹo riêng?] */
type MucDien = [string, string, string, string, string?];

// Bậc 1 — thiếu phần vần mang dấu thanh của từ một tiếng quen; 3 lựa chọn cùng chữ, khác dấu thanh.
const DIEN_1: MucDien[] = [
  ['am-van:thỏ', 'con thỏ', 'th[ỏ]', 'o ọ'],
  ['am-van:cá', 'con cá', 'c[á]', 'a à'],
  ['am-van:gà', 'con gà', 'g[à]', 'á ạ'],
  ['am-van:mèo', 'con mèo', 'm[èo]', 'eo ẹo'],
  ['am-van:chó', 'con chó', 'ch[ó]', 'ò õ'],
  ['am-van:hổ', 'con hổ', 'h[ổ]', 'ô ồ'],
  ['am-van:khỉ', 'con khỉ', 'kh[ỉ]', 'í ì'],
  ['am-van:bà', 'bà', 'b[à]', 'a á'],
  ['am-van:bé', 'em bé', 'b[é]', 'e è'],
  ['am-van:dê', 'con dê', 'd[ê]', 'ế ề'],
  ['am-van:cò', 'con cò', 'c[ò]', 'o ỏ'],
  ['am-van:cỏ', 'cây cỏ', 'c[ỏ]', 'ò ó'],
  ['am-van:đá', 'hòn đá', 'đ[á]', 'a ả'],
  ['am-van:cờ', 'lá cờ', 'c[ờ]', 'ơ ở'],
  ['am-van:dù', 'cái dù', 'd[ù]', 'u ú'],
  ['am-van:lê', 'quả lê', 'l[ê]', 'ế ể'],
  ['am-van:na', 'quả na', 'n[a]', 'à á'],
  ['am-van:mẹ', 'mẹ', 'm[ẹ]', 'e é'],
  ['am-van:ếch', 'con ếch', '[ế]ch', 'ê ệ'],
];

// Bậc 2 — thiếu cả vần; lựa chọn là các vần gần giống (am/an/ang, ươn/ương, iên/iêng…).
const DIEN_2: MucDien[] = [
  ['am-van:cam', 'quả cam', 'c[am]', 'an ang'],
  ['am-van:chanh', 'quả chanh', 'ch[anh]', 'an ach'],
  ['am-van:gấu', 'con gấu', 'g[ấu]', 'ấn ấy'],
  ['am-van:đèn', 'cái đèn', 'đ[èn]', 'èng ềnh'],
  ['am-van:quạt', 'cái quạt', 'qu[ạt]', 'ạc ạp'],
  ['am-van:muối', 'muối', 'm[uối]', 'ưới ối'],
  ['am-van:lươn', 'con lươn', 'l[ươn]', 'ương uôn'],
  ['am-van:gương', 'cái gương', 'g[ương]', 'ươn uông'],
  ['am-van:kiến', 'con kiến', 'k[iến]', 'iếng ến'],
  ['am-van:ruộng', 'ruộng lúa', 'r[uộng]', 'uộn ượng'],
  ['am-van:vườn', 'khu vườn', 'v[ườn]', 'ường uồn'],
  ['am-van:trường', 'trường học', 'tr[ường]', 'ườn uồng'],
  ['am-van:sông', 'dòng sông', 's[ông]', 'ôn ong'],
  ['am-van:măng', 'măng tre', 'm[ăng]', 'ăn ang'],
  ['am-van:kính', 'cái kính', 'k[ính]', 'ín ích'],
  ['am-van:lược', 'cái lược', 'l[ược]', 'ượt uộc'],
  ['am-van:nồi', 'cái nồi', 'n[ồi]', 'ồn ời'],
  ['am-van:rơm', 'rơm', 'r[ơm]', 'ơn ơng'],
  ['am-van:dừa', 'quả dừa', 'd[ừa]', 'ùa ìa'],
];

const LUAT_DAU: Record<string, string> = {
  c: 'Đứng trước a, o, ô, ơ, u, ư thì viết c. Chữ k chỉ đứng trước i, e, ê.',
  k: 'Đứng trước i, e, ê thì viết k.',
  g: 'Đứng trước a, o, ô, ơ, u, ư thì viết g. Chữ gh chỉ đứng trước i, e, ê.',
  gh: 'Đứng trước i, e, ê thì viết gh (gờ kép).',
  ng: 'Đứng trước a, o, ô, ơ, u, ư thì viết ng. Chữ ngh chỉ đứng trước i, e, ê.',
};

// Bậc 3 — âm đầu dễ lẫn theo luật chính tả (c/k/q, g/gh, ng/ngh, s/x, r/d/gi, l/n, ch/tr) và từ hai tiếng
// (dấu hỏi/ngã, vần ay/ây); 3–4 lựa chọn nhiễu gần giống.
const DIEN_3: MucDien[] = [
  ['am-van:cua', 'con cua', '[c]ua', 'k q'],
  ['am-van:kéo', 'cái kéo', '[k]éo', 'c q'],
  ['am-van:kìm', 'cái kìm', '[k]ìm', 'c q'],
  ['am-van:ghẹ', 'con ghẹ', '[gh]ẹ', 'g ng'],
  ['am-van:gạo', 'hạt gạo', '[g]ạo', 'gh gi'],
  ['am-van:gừng', 'củ gừng', '[g]ừng', 'gh ng'],
  ['am-van:ngựa', 'con ngựa', '[ng]ựa', 'ngh nh'],
  ['am-van:ngan', 'con ngan', '[ng]an', 'ngh nh'],
  ['am-van:chợ', 'khu chợ', '[ch]ợ', 'tr gi', 'Tiếng "chợ" viết bằng ch. Con nhớ mặt chữ: đi chợ.'],
  ['am-van:sân', 'sân trường', '[s]ân', 'x', 'Tiếng "sân" viết bằng s. Con nhớ mặt chữ: sân trường.'],
  ['am-van:xẻng', 'cái xẻng', '[x]ẻng', 's', 'Tiếng "xẻng" viết bằng x. Con nhớ mặt chữ: cái xẻng.'],
  ['am-van:rễ', 'rễ cây', '[r]ễ', 'd gi', 'Tiếng "rễ" viết bằng r. Con nhớ mặt chữ: rễ cây.'],
  ['am-van:giỏ', 'cái giỏ', '[gi]ỏ', 'd r', 'Tiếng "giỏ" viết bằng gi. Con nhớ mặt chữ: cái giỏ.'],
  ['am-van:dơi', 'con dơi', '[d]ơi', 'gi r', 'Tiếng "dơi" viết bằng d. Con nhớ mặt chữ: con dơi.'],
  ['am-van:lợn', 'con lợn', '[l]ợn', 'n', 'Tiếng "lợn" viết bằng l. Con nhớ mặt chữ: con lợn.'],
  ['am-van:búp-bê', 'búp bê', 'búp b[ê]', 'ế e'],
  ['am-van:xích-đu', 'xích đu', '[x]ích đu', 's', 'Tiếng "xích" viết bằng x. Con nhớ mặt chữ: xích đu.'],
  ['am-van:đu-đủ', 'quả đu đủ', 'đu đ[ủ]', 'ũ ú', 'Tiếng "đủ" có dấu hỏi, giọng đọc đi xuống rồi vút lên.'],
  ['am-van:găng-tay', 'găng tay', '[g]ăng tay', 'gh ng'],
  ['am-van:đồng-hồ', 'đồng hồ', 'đồng h[ồ]', 'ổ ỗ'],
  ['am-van:đám-mây', 'đám mây', 'đám m[ây]', 'ay âu', 'Vần "ây" như trong "cây", "mây".'],
  ['am-van:y-tá', 'cô y tá', 'y t[á]', 'ả à'],
];

const HINH_DU_PHONG: Record<string, string> = {
  'am-van:thỏ': 'tho', 'am-van:cá': 'ca', 'am-van:gà': 'ga', 'am-van:gấu': 'gau', 'am-van:cam': 'cam', 'am-van:ếch': 'ech',
};

function meoDien(bac: Bac, tieng: string, thieu: string): string {
  const { van, thanh } = tachAm(tieng);
  if (bac === 1) return thanh ? `Tiếng "${tieng}" có dấu ${thanh}.` : `Tiếng "${tieng}" không có dấu thanh.`;
  if (LUAT_DAU[thieu]) return LUAT_DAU[thieu];
  if (bac === 2 || thieu.length > 1) return `Vần "${van}"${thanh ? `, thêm dấu ${thanh}` : ''}.`;
  return thanh ? `Tiếng "${tieng}" có dấu ${thanh}.` : `Tiếng "${tieng}" không có dấu thanh.`;
}

function taoDien(m: MucDien, bac: Bac): CauDien {
  const [khoaAnh, ten, mau, nhieu, meoRieng] = m;
  const truoc = mau.slice(0, mau.indexOf('['));
  const thieu = mau.slice(mau.indexOf('[') + 1, mau.indexOf(']'));
  const sau = mau.slice(mau.indexOf(']') + 1);
  const tieng = mau.split(' ').find((x) => x.includes('['))!.replace(/[[\]]/g, '');
  const dv = danhVan(tieng);
  const meo = meoRieng ?? meoDien(bac, tieng, thieu);
  return {
    loai: 'dien-am-van',
    maCau: `dien:${khoaAnh}:${mau}`,
    khoaAnh,
    hinh: HINH_DU_PHONG[khoaAnh] ?? '',
    ten,
    tieng,
    truoc,
    thieu,
    sau,
    chon: tron([thieu, ...nhieu.split(' ')]),
    de: 'Tranh vẽ gì? Con chọn phần còn thiếu nhé.',
    goiY: ['Con gọi tên tranh, rồi đọc thật chậm tiếng còn thiếu.', `${ten}: ${dv}. ${meo}`],
    khen: `Đúng rồi! ${dv}. Con nghe kỹ từng âm nên điền đúng.`,
  };
}

export const KHO_DIEN: Record<Bac, MucDien[]> = { 1: DIEN_1, 2: DIEN_2, 3: DIEN_3 };

/* ─────────── 2. Xếp chữ thành câu ─────────── */

/** Câu viết liền, từ cách nhau bởi dấu cách; "|" ngăn các cách xếp khác cũng đúng. */
const XEP_1 = [
  'Bé đi học', 'Mẹ đi chợ', 'Bà kể chuyện', 'Bố tưới cây', 'Chị quét nhà', 'Mèo bắt chuột', 'Bé vẽ hoa', 'Em đọc sách',
  'Gà gáy sáng', 'Chim hót hay', 'Bé rửa tay', 'Anh đá bóng', 'Mẹ nấu cơm', 'Ông đọc báo', 'Bé ngủ ngoan', 'Trâu gặm cỏ',
];
const XEP_2 = [
  'Gà mẹ kiếm mồi', 'Cô giáo dạy em', 'Bé chào cô giáo', 'Mẹ mua quả cam', 'Bé tập viết chữ', 'Mèo con rửa mặt',
  'Đàn cá bơi lội', 'Ông trồng cây bưởi', 'Chị tưới hoa hồng', 'Bà đan áo len', 'Cả nhà ăn cơm', 'Hoa hồng nở đẹp',
  'Lớp em rất vui', 'Em đi học sớm|Em sớm đi học', 'Bé ngủ rất ngon', 'Mẹ may áo mới', 'Bố sửa xe đạp',
];
const XEP_3 = [
  'Bé giúp mẹ quét nhà', 'Mẹ đưa bé đến trường', 'Bà đọc truyện cho bé nghe|Bà đọc cho bé nghe truyện', 'Đàn vịt bơi dưới ao',
  'Em tưới nước cho cây', 'Bố dạy em đi xe đạp|Bố dạy em đi đạp xe', 'Cả lớp chào cô giáo', 'Chim sẻ hót trên cành cây|Chim sẻ trên cành cây hót',
  'Mùa xuân cây cối đâm chồi', 'Em rửa tay trước khi ăn', 'Chú gà trống gáy vang', 'Mèo con nằm sưởi nắng',
  'Mẹ nấu canh cua rất ngon', 'Em xếp sách vở gọn gàng|Em xếp gọn gàng sách vở', 'Đèn đỏ thì phải dừng lại', 'Cô giáo khen em chăm ngoan',
  'Em đi bộ trên vỉa hè', 'Bầy chim bay về tổ',
];
export const KHO_XEP: Record<Bac, string[]> = { 1: XEP_1, 2: XEP_2, 3: XEP_3 };

function taoXep(dong: string): CauXep {
  const [chinh, ...khacCau] = dong.split('|');
  const tu = chinh.split(' ');
  // Cách khác: viết lại bằng chính các thẻ (chữ đầu của thẻ giữ nguyên hoa/thường như thẻ gốc).
  const khac = khacCau.map((c) => {
    const ds = c.split(' ');
    return ds.map((w) => tu.find((t) => t.toLowerCase() === w.toLowerCase()) ?? w);
  });
  const cau = tu.join(' ') + '.';
  return {
    loai: 'xep-cau',
    maCau: `xep:${chinh}`,
    tu,
    cau,
    khac: khac.length ? khac : undefined,
    xao: tronKhac(tu.map((_, i) => i)),
    de: 'Con chạm các thẻ chữ theo thứ tự cho thành câu nhé.',
    goiY: [`Thẻ có chữ viết hoa "${tu[0]}" đứng đầu câu.`, `Con đọc thử cho nghe xuôi tai: "${cau}"`],
    khen: `Đúng rồi! "${cau}" Chữ hoa đứng đầu, dấu chấm ở cuối câu.`,
  };
}

/* ─────────── 3. Hoàn thành câu theo tranh ─────────── */

type MauHoanThanh = { canh?: string; anh?: string; truoc: string; sau: string; dung: string; chon: string[]; nhac: string };

// Bậc 1 — gọi tên sự vật có trong tranh (con vật, đồ vật quen); 2 lựa chọn.
const HT_1: MauHoanThanh[] = [
  { anh: 'am-van:mèo', truoc: 'Con', sau: 'kêu meo meo.', dung: 'mèo', chon: ['chó'], nhac: 'Tranh vẽ con gì? Con vật nào kêu meo meo?' },
  { anh: 'am-van:chó', truoc: 'Con', sau: 'sủa gâu gâu.', dung: 'chó', chon: ['gà'], nhac: 'Tranh vẽ con gì? Con vật nào sủa gâu gâu?' },
  { anh: 'am-van:gà', truoc: 'Con', sau: 'gáy ò ó o.', dung: 'gà', chon: ['vịt'], nhac: 'Tranh vẽ con gì? Con vật nào gáy ò ó o?' },
  { anh: 'dong-vat:duck', truoc: 'Con', sau: 'bơi dưới ao.', dung: 'vịt', chon: ['mèo'], nhac: 'Tranh vẽ con gì? Con vật nào có mỏ dẹt, bơi dưới ao?' },
  { anh: 'am-van:thỏ', truoc: 'Con', sau: 'có đôi tai dài.', dung: 'thỏ', chon: ['cá'], nhac: 'Tranh vẽ con gì? Con vật nào có đôi tai dài?' },
  { anh: 'am-van:chim', truoc: 'Chú', sau: 'hót trên cành.', dung: 'chim', chon: ['cá'], nhac: 'Tranh vẽ con gì? Con gì hót trên cành?' },
  { anh: 'am-van:cá', truoc: 'Con', sau: 'bơi trong bể.', dung: 'cá', chon: ['chim'], nhac: 'Tranh vẽ con gì? Con gì bơi trong bể nước?' },
  { anh: 'am-van:cam', truoc: 'Mẹ mua quả', sau: '.', dung: 'cam', chon: ['chuối'], nhac: 'Tranh vẽ quả gì? Quả tròn, màu cam.' },
  { anh: 'am-van:chuối', truoc: 'Nải', sau: 'chín vàng.', dung: 'chuối', chon: ['cam'], nhac: 'Tranh vẽ quả gì? Quả dài, màu vàng.' },
  { anh: 'am-van:dừa', truoc: 'Quả', sau: 'có nước ngọt mát.', dung: 'dừa', chon: ['na'], nhac: 'Tranh vẽ quả gì? Quả to, vỏ xanh, bên trong có nước.' },
  { anh: 'am-van:quạt', truoc: 'Cái', sau: 'thổi gió mát.', dung: 'quạt', chon: ['đèn'], nhac: 'Tranh vẽ đồ vật gì? Cái gì thổi gió mát?' },
  { anh: 'am-van:đèn', truoc: 'Cái', sau: 'sáng trưng.', dung: 'đèn', chon: ['ghế'], nhac: 'Tranh vẽ đồ vật gì? Cái gì bật lên thì sáng?' },
  { anh: 'do-choi:kite', truoc: 'Em chơi thả', sau: '.', dung: 'diều', chon: ['bóng'], nhac: 'Tranh vẽ đồ chơi gì? Đồ chơi bay cao nhờ gió.' },
  { anh: 'do-choi:ball', truoc: 'Bé đá quả', sau: '.', dung: 'bóng', chon: ['diều'], nhac: 'Tranh vẽ đồ chơi gì? Đồ chơi tròn, dùng chân đá.' },
  { anh: 'do-dung-hoc-tap:book', truoc: 'Em đọc quyển', sau: '.', dung: 'sách', chon: ['bóng'], nhac: 'Tranh vẽ gì? Cái gì có nhiều trang để đọc?' },
  { canh: 'ech-la', truoc: 'Ếch ngồi trên', sau: 'sen.', dung: 'lá', chon: ['quả'], nhac: 'Ếch đang ngồi trên cái gì màu xanh?' },
];

// Bậc 2 — từ chỉ hoạt động (đang làm gì); 3 lựa chọn.
const HT_2: MauHoanThanh[] = [
  { canh: 'tho-an', truoc: 'Thỏ đang', sau: 'cà rốt.', dung: 'ăn', chon: ['uống', 'bơi'], nhac: 'Cà rốt là đồ để ăn hay để uống?' },
  { canh: 'chim-bay', truoc: 'Chú chim đang', sau: 'trên trời.', dung: 'bay', chon: ['bơi', 'bò'], nhac: 'Chim dang cánh trên trời là đang làm gì?' },
  { canh: 'ca-boi', truoc: 'Đàn cá đang', sau: 'dưới nước.', dung: 'bơi', chon: ['bay', 'chạy'], nhac: 'Cá ở dưới nước thì cá làm gì?' },
  { canh: 'meo-ngu', truoc: 'Mèo con đang', sau: 'say.', dung: 'ngủ', chon: ['ăn', 'hát'], nhac: 'Mèo nhắm mắt nằm cuộn tròn là đang làm gì?' },
  { canh: 'be-sua', truoc: 'Bé đang uống', sau: '.', dung: 'sữa', chon: ['cơm', 'bánh'], nhac: 'Trong cốc là gì? Cái gì uống được?' },
  { canh: 'mat-troi', truoc: 'Mặt trời', sau: 'sáng.', dung: 'chiếu', chon: ['rơi', 'chạy'], nhac: 'Mặt trời toả nắng xuống là mặt trời làm gì?' },
  { canh: 'ech-la', truoc: 'Chú ếch', sau: 'trên lá sen.', dung: 'ngồi', chon: ['bay', 'bơi'], nhac: 'Ếch đang ở yên trên lá. Ếch đang làm gì?' },
  { canh: 'ga-moi', truoc: 'Gà mẹ đang', sau: 'mồi.', dung: 'kiếm', chon: ['bay', 'hát'], nhac: 'Gà mẹ cúi xuống tìm thóc cho con. Gà mẹ làm gì?' },
  { canh: 'buom-hoa', truoc: 'Bướm', sau: 'lượn quanh bông hoa.', dung: 'bay', chon: ['bơi', 'bò'], nhac: 'Bướm có cánh. Bướm làm gì quanh bông hoa?' },
  { canh: 'sau-la', truoc: 'Con sâu đang', sau: 'lá.', dung: 'ăn', chon: ['uống', 'hát'], nhac: 'Lá bị khuyết một miếng. Sâu đang làm gì với chiếc lá?' },
  { canh: 'be-doc', truoc: 'Bé đang', sau: 'sách.', dung: 'đọc', chon: ['ăn', 'uống'], nhac: 'Bé cầm quyển sách. Với sách thì mình làm gì?' },
  { canh: 'be-tuoi', truoc: 'Bé', sau: 'nước cho cây.', dung: 'tưới', chon: ['hát', 'ngủ'], nhac: 'Bé cầm bình nước hướng vào cây. Bé đang làm gì?' },
  { canh: 'mua-roi', truoc: 'Trời đang', sau: 'to.', dung: 'mưa', chon: ['tạnh', 'sáng'], nhac: 'Có mây đen và những giọt nước rơi. Trời thế nào?' },
  { anh: 'nghe-nghiep:doctor', truoc: 'Bác sĩ', sau: 'bệnh cho em.', dung: 'khám', chon: ['nấu', 'lái'], nhac: 'Bác sĩ làm gì khi em bị ốm?' },
  { anh: 'nghe-nghiep:chef', truoc: 'Chú đầu bếp', sau: 'món ăn ngon.', dung: 'nấu', chon: ['khám', 'lái'], nhac: 'Đầu bếp làm gì trong bếp?' },
  { anh: 'nghe-nghiep:driver', truoc: 'Bác tài xế', sau: 'xe.', dung: 'lái', chon: ['nấu', 'hát'], nhac: 'Tài xế làm gì với chiếc xe?' },
  { anh: 'nghe-nghiep:singer', truoc: 'Cô ca sĩ', sau: 'rất hay.', dung: 'hát', chon: ['bơi', 'lái'], nhac: 'Ca sĩ cầm micro để làm gì?' },
  { anh: 'nghe-nghiep:teacher', truoc: 'Cô giáo', sau: 'em học chữ.', dung: 'dạy', chon: ['lái', 'nấu'], nhac: 'Ở lớp, cô giáo làm gì cho em?' },
];

// Bậc 3 — từ chỉ đặc điểm, số lượng, vị trí; câu dài hơn, 4 lựa chọn nhiễu gần nghĩa.
const HT_3: MauHoanThanh[] = [
  { canh: 'ba-tao', truoc: 'Trên đĩa có', sau: 'quả táo đỏ.', dung: 'ba', chon: ['hai', 'bốn', 'năm'], nhac: 'Con chỉ tay đếm từng quả táo trên đĩa.' },
  { canh: 'cam-vang', truoc: 'Trên cây có', sau: 'quả cam chín.', dung: 'bốn', chon: ['ba', 'năm', 'sáu'], nhac: 'Con chỉ tay đếm từng quả cam trên cây.' },
  { canh: 'ca-boi', truoc: 'Dưới nước có', sau: 'chú cá đang bơi.', dung: 'ba', chon: ['hai', 'bốn', 'năm'], nhac: 'Con chỉ tay đếm từng chú cá.' },
  { canh: 'ga-moi', truoc: 'Gà mẹ dẫn', sau: 'chú gà con đi kiếm mồi.', dung: 'bốn', chon: ['hai', 'ba', 'năm'], nhac: 'Con đếm những chú gà con màu vàng.' },
  { canh: 'dem-chim', truoc: 'Trên cành cây có', sau: 'chú chim.', dung: 'năm', chon: ['ba', 'bốn', 'sáu'], nhac: 'Con chỉ tay đếm từng chú chim trên cành.' },
  { anh: 'am-van:chanh', truoc: 'Quả chanh có vị', sau: '.', dung: 'chua', chon: ['ngọt', 'mặn', 'đắng'], nhac: 'Vắt chanh vào nước, nếm thử thấy thế nào?' },
  { anh: 'am-van:muối', truoc: 'Hạt muối có vị', sau: '.', dung: 'mặn', chon: ['ngọt', 'chua', 'đắng'], nhac: 'Muối dùng để nêm canh. Nếm muối thấy thế nào?' },
  { anh: 'am-van:núi', truoc: 'Ngọn núi rất', sau: '.', dung: 'cao', chon: ['thấp', 'ngắn', 'mỏng'], nhac: 'Núi vươn lên gần mây. Núi cao hay thấp?' },
  { anh: 'dong-vat:turtle', truoc: 'Con rùa bò rất', sau: '.', dung: 'chậm', chon: ['nhanh', 'cao', 'xa'], nhac: 'Rùa mang mai nặng trên lưng, rùa bò nhanh hay chậm?' },
  { anh: 'am-van:bưởi', truoc: 'Quả bưởi to và', sau: '.', dung: 'tròn', chon: ['vuông', 'dẹt', 'dài'], nhac: 'Con nhìn hình dáng quả bưởi trong tranh.' },
  { anh: 'am-van:đá', truoc: 'Hòn đá rất', sau: '.', dung: 'cứng', chon: ['mềm', 'ngọt', 'mỏng'], nhac: 'Sờ vào hòn đá, con thấy cứng hay mềm?' },
  { canh: 'meo-ngu', truoc: 'Mèo con nằm ngủ', sau: 'tấm đệm hồng.', dung: 'trên', chon: ['dưới', 'trong', 'sau'], nhac: 'Tấm đệm ở dưới mèo. Vậy mèo nằm ở đâu so với tấm đệm?' },
  { canh: 'mua-roi', truoc: 'Mây', sau: 'kéo đến, trời đổ mưa.', dung: 'đen', chon: ['trắng', 'hồng', 'vàng'], nhac: 'Con nhìn màu của đám mây trong tranh.' },
  { canh: 'cau-vong', truoc: 'Sau cơn mưa, cầu vồng có bảy', sau: 'rực rỡ.', dung: 'màu', chon: ['quả', 'con', 'cái'], nhac: 'Cầu vồng có đỏ, cam, vàng, lục… Đó là những gì?' },
  { canh: 'tho-an', truoc: 'Chú thỏ có đôi tai rất', sau: '.', dung: 'dài', chon: ['ngắn', 'tròn', 'bẹt'], nhac: 'Con nhìn tai thỏ trong tranh: dài hay ngắn?' },
  { canh: 'chim-bay', truoc: 'Chú chim bay giữa những đám', sau: 'trắng.', dung: 'mây', chon: ['lá', 'hoa', 'cỏ'], nhac: 'Trên trời, cái gì màu trắng, bồng bềnh?' },
];
export const KHO_HOAN_THANH: Record<Bac, MauHoanThanh[]> = { 1: HT_1, 2: HT_2, 3: HT_3 };

function taoHoanThanh({ nhac, canh, anh, ...m }: MauHoanThanh): CauHoanThanh {
  const cau = `${m.truoc} ${m.dung}${m.sau === '.' ? '.' : ' ' + m.sau}`;
  return {
    ...m,
    loai: 'hoan-thanh-cau',
    maCau: `ht:${canh ?? anh}:${cau}`,
    canh: canh ?? '',
    khoaAnh: anh,
    chon: tron([m.dung, ...m.chon]),
    de: 'Con nhìn tranh rồi chọn từ điền vào chỗ trống nhé.',
    goiY: [nhac, 'Con đọc cả câu với từng từ, từ nào đúng với tranh?'],
    khen: `Đúng rồi! "${cau}" Con nhìn tranh kỹ nên chọn đúng từ.`,
  };
}

/* ─────────── 4. Giỏ từ ngữ ─────────── */

export const CHU_DE: ChuDe[] = [
  // bậc 1: chủ đề rất khác nhau, từ một tiếng
  { ma: 'gia-dinh', ten: 'gia đình', tu: ['ông', 'bà', 'bố', 'mẹ', 'anh', 'chị', 'em'] },
  { ma: 'con-vat', ten: 'con vật', tu: ['mèo', 'chó', 'gà', 'vịt', 'trâu', 'thỏ', 'cá'] },
  { ma: 'qua', ten: 'hoa quả', tu: ['cam', 'chuối', 'bưởi', 'xoài', 'na', 'dừa', 'lê'] },
  { ma: 'truong', ten: 'đồ dùng học tập', tu: ['bút', 'vở', 'sách', 'thước', 'phấn', 'bảng', 'cặp'] },
  // bậc 2: chủ đề gần nhau, có từ hai tiếng
  { ma: 'do-choi', ten: 'đồ chơi', tu: ['quả bóng', 'con diều', 'búp bê', 'xích đu', 'gấu bông', 'chong chóng'] },
  { ma: 'trong-nha', ten: 'đồ dùng trong nhà', tu: ['cái bàn', 'cái ghế', 'cái giường', 'cái tủ', 'cái nồi', 'cái quạt'] },
  { ma: 'vat-nuoi', ten: 'vật nuôi trong nhà', tu: ['con mèo', 'con chó', 'con gà', 'con lợn', 'con vịt', 'con trâu'] },
  { ma: 'rung', ten: 'con vật trong rừng', tu: ['con hổ', 'con gấu', 'con khỉ', 'con voi', 'con sói', 'con hươu'] },
  { ma: 'rau', ten: 'rau củ', tu: ['rau muống', 'bắp cải', 'cà rốt', 'su hào', 'bí đỏ', 'củ cải'] },
  { ma: 'qua-2', ten: 'quả', tu: ['quả cam', 'quả chuối', 'quả bưởi', 'quả xoài', 'quả táo', 'quả nhãn'] },
  // bậc 3: xếp theo nghĩa của từ (chỉ sự vật / hoạt động / đặc điểm)
  { ma: 'hoat-dong', ten: 'từ chỉ hoạt động', tu: ['chạy', 'nhảy', 'hát', 'múa', 'đọc', 'viết', 'bơi', 'quét'] },
  { ma: 'dac-diem', ten: 'từ chỉ đặc điểm', tu: ['xanh', 'đỏ', 'cao', 'thấp', 'ngọt', 'chua', 'nhanh', 'chậm'] },
  { ma: 'su-vat', ten: 'từ chỉ sự vật', tu: ['bàn', 'ghế', 'sách', 'cây', 'nhà', 'xe', 'mèo', 'hoa'] },
];

const GOI_Y_CHU_DE: Record<string, string> = {
  'gia-dinh': 'người thân trong nhà',
  'con-vat': 'con vật',
  qua: 'quả ăn được',
  truong: 'đồ em mang đi học',
  'do-choi': 'đồ để chơi',
  'trong-nha': 'đồ dùng trong nhà',
  'vat-nuoi': 'con vật được nuôi ở nhà',
  rung: 'con vật sống trong rừng',
  rau: 'rau, củ nấu canh, xào',
  'qua-2': 'quả',
  'hoat-dong': 'việc làm (đang làm gì)',
  'dac-diem': 'đặc điểm (thế nào, màu gì)',
  'su-vat': 'tên người, con vật, đồ vật, cây cối',
};

const CAP_GIO: Record<Bac, [string, string][]> = {
  1: [['gia-dinh', 'con-vat'], ['con-vat', 'qua'], ['qua', 'truong'], ['gia-dinh', 'truong'], ['con-vat', 'truong'], ['gia-dinh', 'qua']],
  2: [['do-choi', 'trong-nha'], ['vat-nuoi', 'rung'], ['rau', 'qua-2'], ['do-choi', 'vat-nuoi'], ['trong-nha', 'rau'], ['rung', 'qua-2']],
  3: [['hoat-dong', 'dac-diem'], ['su-vat', 'hoat-dong'], ['dac-diem', 'su-vat']],
};
/** Số thẻ mỗi giỏ theo bậc. */
const THE_GIO: Record<Bac, number> = { 1: 2, 2: 3, 3: 3 };

function taoGio(bac: Bac, [a, b]: [string, string]): CauGio {
  const A = CHU_DE.find((c) => c.ma === a)!;
  const B = CHU_DE.find((c) => c.ma === b)!;
  const n = THE_GIO[bac];
  const chonA = lay(A.tu, n);
  const chonB = lay(B.tu.filter((t) => !chonA.includes(t)), n);
  const the = tron([...chonA.map((tu) => ({ tu, gio: 0 as const })), ...chonB.map((tu) => ({ tu, gio: 1 as const }))]);
  return {
    loai: 'gio-tu',
    maCau: `gio:${a}/${b}:${[...chonA].sort().join(',')}/${[...chonB].sort().join(',')}`,
    gio: [A, B],
    the,
    de: `Chạm một thẻ từ, rồi chạm giỏ "${A.ten}" hay giỏ "${B.ten}".`,
    goiY: [
      `Con đọc từ rồi hỏi: đây là ${GOI_Y_CHU_DE[a]}, hay ${GOI_Y_CHU_DE[b]}?`,
      `Giỏ "${A.ten}" đựng ${GOI_Y_CHU_DE[a]}. Giỏ "${B.ten}" đựng ${GOI_Y_CHU_DE[b]}.`,
    ],
    khen: `Giỏi quá! Con xếp từ theo nghĩa: ${GOI_Y_CHU_DE[a]} một giỏ, ${GOI_Y_CHU_DE[b]} một giỏ.`,
  };
}

function raGio(bac: Bac): CauGio[] {
  const thuTu = tron(CAP_GIO[bac]);
  const ra: CauGio[] = [];
  for (let i = 0; ra.length < 5 && i < 50; i++) {
    const c = taoGio(bac, thuTu[ra.length % thuTu.length]);
    if (!ra.some((x) => x.maCau === c.maCau)) ra.push(c);
  }
  return ra;
}

/* ─────────── 5. Xếp tranh kể chuyện ─────────── */

type Truyen = { truyen: string; ten: string; cau: string[] };

// Mỗi truyện chỉ ở một bậc. Bậc 1: truyện tả một quá trình quen (cây lớn, gà nở…), xếp 3 tranh có chữ dưới tranh.
const TRUYEN_1: Truyen[] = [
  { truyen: 'cay', ten: 'Cây táo của bé', cau: ['Bé gieo hạt xuống đất.', 'Hạt nảy mầm xanh.', 'Mầm lớn lên thành cây.', 'Cây ra thật nhiều quả.'] },
  { truyen: 'ga', ten: 'Chú gà con', cau: ['Gà mẹ ấp quả trứng.', 'Quả trứng nứt vỏ.', 'Chú gà con chui ra.', 'Gà con chạy theo mẹ.'] },
  { truyen: 'bong', ten: 'Quả bóng bay', cau: ['Bé thổi quả bóng.', 'Quả bóng to dần.', 'Bé buộc dây vào bóng.', 'Bé cầm bóng đi chơi.'] },
  { truyen: 'hoa-no', ten: 'Bông hoa nở', cau: ['Cây có một nụ hoa nhỏ.', 'Nụ hoa hé nở.', 'Bông hoa nở thật to.', 'Chú ong bay đến hút mật.'] },
  { truyen: 'ngay-dem', ten: 'Ngày và đêm', cau: ['Sáng sớm, mặt trời mọc.', 'Buổi trưa, nắng chói chang.', 'Chiều tối, mặt trời lặn.', 'Đêm đến, trăng sao sáng.'] },
  { truyen: 'qua-tao', ten: 'Quả táo chín', cau: ['Cây táo nở hoa trắng.', 'Hoa kết thành quả xanh.', 'Quả táo chín đỏ.', 'Bé hái táo bỏ vào giỏ.'] },
];
// Bậc 2: nghe truyện rồi xếp đủ 4 tranh.
const TRUYEN_2: Truyen[] = [
  { truyen: 'mua', ten: 'Cơn mưa', cau: ['Trời đang nắng đẹp.', 'Mây đen kéo đến.', 'Trời đổ mưa to.', 'Mưa tạnh, cầu vồng hiện ra.'] },
  { truyen: 'buom', ten: 'Chú bướm', cau: ['Con sâu ăn lá.', 'Sâu cuộn mình làm kén.', 'Bướm chui ra khỏi kén.', 'Bướm bay đi tìm hoa.'] },
  { truyen: 'ech-con', ten: 'Ếch con ra đời', cau: ['Ếch mẹ đẻ trứng dưới ao.', 'Trứng nở ra nòng nọc.', 'Nòng nọc mọc chân.', 'Nòng nọc thành ếch con.'] },
  { truyen: 'dieu', ten: 'Bé thả diều', cau: ['Bé làm một con diều.', 'Bé mang diều ra bãi cỏ.', 'Gió thổi, diều bay lên.', 'Diều bay cao tít trên trời.'] },
  { truyen: 'rua-tay', ten: 'Rửa tay', cau: ['Bé đi chơi về, tay bị bẩn.', 'Bé mở vòi nước.', 'Bé xoa xà phòng lên tay.', 'Tay sạch, bé ngồi ăn cơm.'] },
  { truyen: 'ca-vang', ten: 'Chú cá vàng', cau: ['Bố mua cho bé một chú cá vàng.', 'Bé thả cá vào bể.', 'Bé rắc thức ăn cho cá.', 'Cá vàng bơi lượn vui vẻ.'] },
  { truyen: 'tho-ca-rot', ten: 'Thỏ trồng cà rốt', cau: ['Thỏ gieo hạt cà rốt.', 'Hạt nảy mầm xanh.', 'Lá cà rốt mọc tốt.', 'Thỏ nhổ được cà rốt to.'] },
  { truyen: 'ong-mat', ten: 'Ong làm mật', cau: ['Chú ong bay đến bông hoa.', 'Ong hút mật hoa.', 'Ong bay về tổ.', 'Mật ong thơm ngọt.'] },
  { truyen: 'cay-heo', ten: 'Cây non bị héo', cau: ['Trời nắng, cây non bị héo.', 'Bé tưới nước cho cây.', 'Cây tươi tốt trở lại.', 'Cây nở những bông hoa đẹp.'] },
  { truyen: 'quet-nha', ten: 'Bé quét nhà', cau: ['Sàn nhà có nhiều rác.', 'Bé cầm chổi quét nhà.', 'Bé đổ rác vào thùng.', 'Nhà sạch, mẹ khen bé.'] },
  { truyen: 'sinh-nhat', ten: 'Sinh nhật của bé', cau: ['Mẹ mua bánh sinh nhật.', 'Mẹ thắp nến trên bánh.', 'Bé thổi tắt nến.', 'Cả nhà cùng ăn bánh.'] },
  { truyen: 'may-bay', ten: 'Máy bay giấy', cau: ['Bé lấy một tờ giấy.', 'Bé gấp tờ giấy lại.', 'Tờ giấy thành máy bay.', 'Bé phóng máy bay bay xa.'] },
];
// Bậc 3: truyện có nhân vật và bài học; Hổ chỉ đọc tên truyện, bé tự xem tranh đoán thứ tự (truyện ở lời gợi ý).
const TRUYEN_3: Truyen[] = [
  { truyen: 'tho-rua', ten: 'Rùa và Thỏ', cau: ['Rùa và Thỏ thi chạy.', 'Thỏ chạy trước rồi nằm ngủ.', 'Rùa cứ chăm chỉ bò.', 'Rùa về đích trước Thỏ.'] },
  { truyen: 'meo-ca', ten: 'Mèo con câu cá', cau: ['Mèo con ra bờ ao.', 'Mèo thả cần câu xuống nước.', 'Một chú cá cắn câu.', 'Mèo vui vẻ mang cá về.'] },
  { truyen: 'chim-to', ten: 'Tổ chim', cau: ['Chim tha cỏ về.', 'Chim làm tổ trên cành.', 'Chim mẹ đẻ trứng trong tổ.', 'Chim con nở ra.'] },
  { truyen: 'qua-duong', ten: 'Sang đường', cau: ['Bé đứng chờ bên lề đường.', 'Đèn xanh bật sáng.', 'Bé đi trên vạch kẻ đường.', 'Bé sang tới bên kia đường.'] },
  { truyen: 'vit-con', ten: 'Vịt con tập bơi', cau: ['Vịt mẹ dẫn con ra ao.', 'Vịt con sợ, đứng trên bờ.', 'Vịt mẹ bơi trước làm mẫu.', 'Vịt con bơi theo mẹ.'] },
  { truyen: 'gau-mat', ten: 'Gấu con tìm mật', cau: ['Gấu con đói bụng.', 'Gấu thấy tổ ong trên cây.', 'Gấu trèo lên cây.', 'Gấu ăn mật ngon lành.'] },
  { truyen: 'kien-tha', ten: 'Đàn kiến tha mồi', cau: ['Kiến con thấy một hạt gạo.', 'Hạt gạo nặng, kiến kéo không nổi.', 'Kiến con gọi các bạn đến.', 'Cả đàn cùng tha gạo về tổ.'] },
  { truyen: 'bong-lan', ten: 'Quả bóng lăn xuống ao', cau: ['Bé chơi đá bóng bên ao.', 'Quả bóng lăn xuống ao.', 'Chú vịt bơi lại đẩy bóng.', 'Bé nhận bóng và cảm ơn vịt.'] },
  { truyen: 'ga-lac', ten: 'Gà con lạc mẹ', cau: ['Gà con mải đuổi bướm.', 'Gà con bị lạc, không thấy mẹ.', 'Bác vịt chỉ đường cho gà con.', 'Gà con gặp lại mẹ.'] },
  { truyen: 'qua-nuoc', ten: 'Quạ uống nước', cau: ['Quạ khát nước.', 'Quạ thấy cái bình có ít nước.', 'Quạ gắp sỏi bỏ vào bình.', 'Nước dâng lên, quạ uống được.'] },
  { truyen: 'chim-kien', ten: 'Chim cứu kiến', cau: ['Kiến bị rơi xuống nước.', 'Chim thả một chiếc lá xuống.', 'Kiến bám vào lá.', 'Kiến lên bờ, cảm ơn chim.'] },
  { truyen: 'cu-cai', ten: 'Nhổ củ cải', cau: ['Ông trồng một cây củ cải.', 'Củ cải lớn thật to.', 'Ông nhổ mãi không lên.', 'Cả nhà cùng kéo, củ cải bật lên.'] },
];
export const KHO_TRUYEN: Record<Bac, Truyen[]> = { 1: TRUYEN_1, 2: TRUYEN_2, 3: TRUYEN_3 };
/** Bậc 1 bỏ bớt một tranh giữa: hai bộ 3 tranh khác nhau cho mỗi truyện. */
const BO_BA: number[][] = [[0, 1, 3], [0, 2, 3]];

function taoKe(t: Truyen, bac: Bac, buoc: number[]): CauKe {
  const cau = buoc.map((b) => t.cau[b]);
  const n = cau.length;
  const truyen = cau.join(' ');
  const de =
    bac === 3
      ? `Truyện "${t.ten}". Con xem kỹ từng tranh rồi xếp ${n} tranh theo đúng thứ tự nhé.`
      : `Truyện "${t.ten}". ${truyen} Con xếp ${n} tranh theo đúng thứ tự nhé.`;
  return {
    loai: 'ke-chuyen',
    maCau: `ke:${t.truyen}:${buoc.join('')}`,
    truyen: t.truyen,
    ten: t.ten,
    cau,
    buoc,
    chu: bac === 1,
    tron: tronKhac(cau.map((_, i) => i)),
    de,
    goiY: [
      `Việc gì xảy ra đầu tiên? Con tìm tranh đó trước. Câu đầu là: ${cau[0]}`,
      `Thứ tự truyện: ${truyen}`,
    ],
    khen: `Đúng rồi! Con nhớ truyện: ${cau[0]} rồi đến các việc sau.`,
  };
}

function raKe(bac: Bac): CauKe[] {
  const ds = KHO_TRUYEN[bac];
  if (bac === 1) return lay(ds, 5).map((t) => taoKe(t, 1, BO_BA[Math.floor(Math.random() * 2)]));
  return lay(ds, 5).map((t) => taoKe(t, bac, [0, 1, 2, 3]));
}

/* ─────────── 6. Tô chữ hoa ─────────── */

const TEN_CHU: Record<string, string> = {
  A: 'a', Ă: 'á', Â: 'ớ', B: 'bê', C: 'xê', D: 'dê', Đ: 'đê', E: 'e', Ê: 'ê', G: 'giê', H: 'hát', I: 'i', K: 'ca', L: 'e-lờ',
  M: 'em-mờ', N: 'en-nờ', O: 'o', Ô: 'ô', Ơ: 'ơ', P: 'pê', Q: 'quy', R: 'e-rờ', S: 'ét-xì', T: 'tê', U: 'u', Ư: 'ư', V: 'vê', X: 'ích-xì', Y: 'i dài',
};

// Bậc 1: chữ hoa nét thẳng, nét cong đơn (ít nét, không dấu phụ).
const CHU_1 = ['A', 'C', 'E', 'H', 'I', 'K', 'L', 'M', 'N', 'O', 'T', 'U', 'V', 'X', 'Y'];
// Bậc 2: chữ hoa nhiều nét cong nối nhau hoặc có dấu phụ (mũ, trăng, móc, gạch ngang).
const CHU_2 = ['Ă', 'Â', 'B', 'D', 'Đ', 'Ê', 'G', 'Ô', 'Ơ', 'P', 'Q', 'R', 'S', 'Ư'];
// Bậc 3: tô cả từ ngắn — chữ hoa đầu tên riêng / từ đầu câu, nối với chữ thường, có dấu thanh.
const CHU_3 = ['Bà', 'Bé', 'Bố', 'Mẹ', 'Cô', 'Ông', 'Em', 'Anh', 'Hoa', 'Gà', 'Cá', 'Lan', 'Mai', 'Nam', 'Hà', 'Vui'];
export const KHO_CHU: Record<Bac, string[]> = { 1: CHU_1, 2: CHU_2, 3: CHU_3 };

function taoChuHoa(chu: string): CauChuHoa {
  if (chu.length === 1) {
    return {
      loai: 'to-chu-hoa',
      maCau: `chu:${chu}`,
      chu,
      de: `Tô chữ ${TEN_CHU[chu]} hoa. Đặt bút ở chấm xanh, tô theo nét đứt.`,
      goiY: ['Con bắt đầu ở chấm xanh, tô theo số 1, 2, 3.', 'Con kéo tay chậm thôi, đi đúng trên nét đứt nhé.'],
      khen: `Đẹp quá! Con tô chữ ${TEN_CHU[chu]} hoa đúng thứ tự nét.`,
    };
  }
  const dau = chu[0];
  return {
    loai: 'to-chu-hoa',
    maCau: `chu:${chu}`,
    chu,
    de: `Tô chữ "${chu}". Chữ đầu viết hoa. Đặt bút ở chấm xanh, tô theo nét đứt.`,
    goiY: [`Con tô chữ ${TEN_CHU[dau] ?? dau} hoa trước, rồi tô các chữ sau, dấu thanh tô cuối cùng.`, 'Con kéo tay chậm thôi, đi đúng trên nét đứt, theo số thứ tự nhé.'],
    khen: `Đẹp quá! Con tô chữ "${chu}": chữ hoa đứng đầu, dấu thanh đặt đúng chỗ.`,
  };
}

/* ─────────── chung ─────────── */

export function raCau(ma: string, bac: Bac = 1): Cau[] {
  switch (ma as MaMan) {
    case 'dien-am-van': return lay(KHO_DIEN[bac], 5).map((m) => taoDien(m, bac));
    case 'xep-cau': return lay(KHO_XEP[bac], 5).map(taoXep);
    case 'hoan-thanh-cau': return lay(KHO_HOAN_THANH[bac], 5).map(taoHoanThanh);
    case 'gio-tu': return raGio(bac);
    case 'ke-chuyen': return raKe(bac);
    case 'to-chu-hoa': return lay(KHO_CHU[bac], 5).map(taoChuHoa);
    default: return [];
  }
}
