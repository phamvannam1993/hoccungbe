// "Vần khó và đọc hiểu" — Tiếng Việt 1 kỳ 2 (Kết nối tri thức), phần 1: vần khó đầu kỳ, đọc, chính tả.
// Bảy màn, mỗi màn 5 câu, 3 bậc (Dễ / Vừa / Khó). Câu sinh ngẫu nhiên lúc bé bấm vào màn (chỉ chạy ở trình duyệt).

import type { Bac, CauChung, ThongTinMan } from '../_khung/KhungTroChoi';
import { chamDoc, chuanHoa } from '../../lib/chamDoc';

export type MaMan = 'ghep-van' | 'cau-ca' | 'nghe-van' | 'doc-doan' | 'be-doc' | 'nghe-viet' | 'cong-chinh-ta';

export const MAN: ThongTinMan[] = [
  { ma: 'ghep-van', ten: 'Ghép vần khó', bai: 'Vần khó', moTa: 'Âm đầu + vần thành tiếng', mau: '#ff5c92' },
  { ma: 'cau-ca', ten: 'Câu cá vần khó', bai: 'Vần khó', moTa: 'Câu cá có đúng vần', mau: '#2f93ea' },
  { ma: 'nghe-van', ten: 'Nghe vần, chọn tranh', bai: 'Vần khó', moTa: 'Nghe vần, chạm tranh', mau: '#9157d6' },
  { ma: 'doc-doan', ten: 'Đọc đoạn, trả lời', bai: 'Đọc hiểu', moTa: 'Đọc 2–3 câu rồi trả lời', mau: '#ff8a3d' },
  { ma: 'be-doc', ten: 'Bé đọc, Hổ nghe', bai: 'Đọc to', moTa: 'Đọc to một câu', mau: '#1fb487' },
  { ma: 'nghe-viet', ten: 'Nghe – viết', bai: 'Chính tả', moTa: 'ch/tr, s/x, r/d/gi', mau: '#2f5fae' },
  { ma: 'cong-chinh-ta', ten: 'Cổng chính tả', bai: 'Chính tả', moTa: 'c/k, g/gh, ng/ngh', mau: '#d61f63' },
];

/* ─────────── tiện ích ─────────── */

const tron = <T,>(xs: T[]): T[] => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const lay = <T,>(xs: T[]): T => xs[Math.floor(Math.random() * xs.length)];

export type Thanh = '' | 'sắc' | 'huyền' | 'hỏi' | 'ngã' | 'nặng';

/** Tên đọc của âm đầu khi đánh vần: h → "hờ", kh → "khờ"… */
const TEN_AM: Record<string, string> = {
  b: 'bờ', c: 'cờ', ch: 'chờ', d: 'dờ', đ: 'đờ', g: 'gờ', gh: 'gờ', gi: 'giờ', h: 'hờ', k: 'ca', kh: 'khờ', l: 'lờ', m: 'mờ',
  n: 'nờ', ng: 'ngờ', ngh: 'ngờ', nh: 'nhờ', p: 'pờ', ph: 'phờ', qu: 'quờ', r: 'rờ', s: 'sờ', t: 'tờ', th: 'thờ', tr: 'trờ', v: 'vờ', x: 'xờ',
};
export const tenAm = (am: string) => TEN_AM[am.toLowerCase()] ?? am;

/** "hờ, oa, hoa" hoặc "thờ, uyên, thuyên, huyền, thuyền" (dấu phẩy để giọng đọc ngắt nghỉ). */
export function danhVan(am: string, van: string, thanh: Thanh, tieng: string): string {
  const goc = (am + van).toLowerCase();
  return thanh ? `${tenAm(am)}, ${van}, ${goc}, ${thanh}, ${tieng}` : `${tenAm(am)}, ${van}, ${tieng}`;
}

/** Bỏ dấu thanh (giữ mũ, móc): "ẻ" → "e", "ế" → "ê". */
export function boThanh(s: string): string {
  return s.normalize('NFD').replace(/[̣̀́̃̉]/g, '').normalize('NFC');
}

/* ─────────── tranh dùng chung (ảnh kho từ vựng, có SVG dự phòng) ─────────── */

export type MaSvg =
  | 'hoa' | 'loa' | 'tau' | 'thuyen' | 'tauThuy' | 'khoai' | 'xoai' | 'hoaSi' | 'ao' | 'huyHieu' | 'trang'
  | 'huou' | 'chim' | 'chimXanh' | 'hue' | 'tuyet' | 'dienThoai'
  | 'canhDao' | 'dem' | 'chongChong' | 'bangToan' | 'quat';

export type Tranh = {
  ma: string;
  ten: string;
  van: string[];
  anh?: string;
  /** Không có thì hiện khung chờ trong lúc ảnh kho tải. */
  svg?: MaSvg;
  /** Chỉ dùng ở màn Ghép (ảnh trùng với tranh khác nên không đưa vào màn chọn tranh). */
  chiGhep?: boolean;
  /** Không làm tranh nhiễu cho các vần này (tên tranh có tiếng nghe na ná, vd "quả" ~ "oa"). */
  ne?: string[];
};

export const TRANH: Record<string, Tranh> = {
  hoa: { ma: 'hoa', ten: 'bông hoa', van: ['oa'], anh: 'thien-nhien:flower', svg: 'hoa' },
  loa: { ma: 'loa', ten: 'cái loa', van: ['oa'], svg: 'loa' },
  toa: { ma: 'toa', ten: 'toa tàu', van: ['oa'], anh: 'phuong-tien:train', svg: 'tau' },
  // Ảnh kho 'artist' trông như nhà khoa học: chỉ dùng ở màn Ghép (có chữ tên tranh), không dùng khi tên bị ẩn.
  hoaSi: { ma: 'hoaSi', ten: 'hoạ sĩ', van: ['oa'], anh: 'nghe-nghiep:artist', svg: 'hoaSi', chiGhep: true },
  khoa: { ma: 'khoa', ten: 'chìa khoá', van: ['oa'], anh: 'do-trong-nha:key' },
  tauHoa: { ma: 'tauHoa', ten: 'tàu hoả', van: ['oa'], anh: 'phuong-tien:train', svg: 'tau', chiGhep: true },
  choe: { ma: 'choe', ten: 'chim chích choè', van: ['oe'], svg: 'chim' },
  xoe: { ma: 'xoe', ten: 'quạt xoè', van: ['oe'], svg: 'quat', ne: ['oa', 'oat', 'oac', 'oan'] },
  tauThuy: { ma: 'tauThuy', ten: 'tàu thuỷ', van: ['uy'], anh: 'phuong-tien:ship', svg: 'tauThuy' },
  huyHieu: { ma: 'huyHieu', ten: 'huy hiệu', van: ['uy'], anh: 'phu-kien:badge', svg: 'huyHieu' },
  thuyThu: { ma: 'thuyThu', ten: 'thuỷ thủ', van: ['uy'], anh: 'nghe-nghiep:sailor' },
  hue: { ma: 'hue', ten: 'hoa huệ', van: ['oa', 'uê'], svg: 'hue' },
  khoai: { ma: 'khoai', ten: 'củ khoai', van: ['oai'], anh: 'rau-cu:taro', svg: 'khoai' },
  xoai: { ma: 'xoai', ten: 'quả xoài', van: ['oai'], svg: 'xoai', ne: ['oa'] },
  thoai: { ma: 'thoai', ten: 'điện thoại', van: ['oai'], svg: 'dienThoai' },
  thuyen: { ma: 'thuyen', ten: 'con thuyền', van: ['uyên'], anh: 'phuong-tien:boat', svg: 'thuyen' },
  khuyen: { ma: 'khuyen', ten: 'chim khuyên', van: ['uyên'], svg: 'chimXanh' },
  chuyen: { ma: 'chuyen', ten: 'bóng chuyền', van: ['uyên'], anh: 'do-choi:ball' },
  truyen: { ma: 'truyen', ten: 'truyện tranh', van: ['uyên'], anh: 'do-dung-hoc-tap:book' },
  khuyet: { ma: 'khuyet', ten: 'trăng khuyết', van: ['uyêt'], anh: 'hinh-khoi:crescent', svg: 'trang' },
  tuyet: { ma: 'tuyet', ten: 'bông tuyết', van: ['uyêt'], svg: 'tuyet' },
  xuan: { ma: 'xuan', ten: 'mùa xuân', van: ['uân'], svg: 'canhDao' },
  aoThuat: { ma: 'aoThuat', ten: 'nhà ảo thuật', van: ['uât'], anh: 'nghe-nghiep:magician' },
  khoan: { ma: 'khoan', ten: 'máy khoan', van: ['oan'], anh: 'dung-cu:drill' },
  toan: { ma: 'toan', ten: 'môn toán', van: ['oan'], svg: 'bangToan' },
  doanTau: { ma: 'doanTau', ten: 'đoàn tàu', van: ['oan'], anh: 'phuong-tien:train', svg: 'tau', chiGhep: true },
  aoKhoac: { ma: 'aoKhoac', ten: 'áo khoác', van: ['oac'], anh: 'quan-ao:jacket', svg: 'ao' },
  hoatHinh: { ma: 'hoatHinh', ten: 'phim hoạt hình', van: ['oat'], anh: 'do-trong-nha:television' },
  hoang: { ma: 'hoang', ten: 'con hoẵng', van: ['oăng'], anh: 'dong-vat:deer', svg: 'huou' },
  xoay: { ma: 'xoay', ten: 'chong chóng xoay', van: ['oay'], svg: 'chongChong' },
  khuya: { ma: 'khuya', ten: 'đêm khuya', van: ['uya'], svg: 'dem' },
  khuyu: { ma: 'khuyu', ten: 'khuỷu tay', van: ['uyu'], anh: 'co-the:elbow' },
  ngoan: { ma: 'ngoan', ten: 'đường ngoằn ngoèo', van: ['oăn'], anh: 'hinh-khoi:zigzag', ne: ['oe'] },
  nhonHoat: { ma: 'nhonHoat', ten: 'bút chì nhọn hoắt', van: ['oăt'], anh: 'do-dung-hoc-tap:pencil', chiGhep: true },
};

/** Từ có vần khó (dùng cho màn câu cá và phần "đổi âm đầu"). */
const TU_VAN: Record<string, string[]> = {
  oa: ['hoa', 'loa', 'toa', 'khoa', 'xoá', 'hoạ', 'toả', 'hoả', 'khoá', 'doạ'],
  oe: ['xoè', 'khoẻ', 'choè', 'loè', 'hoè', 'toé', 'nhoè'],
  uy: ['thuỷ', 'huy', 'khuy', 'luỹ', 'tuỳ', 'huỷ', 'suy'],
  uê: ['huệ', 'thuê', 'xuê', 'thuế'],
  oai: ['khoai', 'xoài', 'ngoài', 'thoại', 'loài'],
  oay: ['xoay', 'xoáy', 'loay', 'ngoáy'],
  oan: ['toán', 'đoàn', 'ngoan', 'khoan', 'hoàn', 'soạn'],
  oăn: ['xoăn', 'khoăn', 'ngoằn', 'thoăn'],
  oat: ['hoạt', 'thoát', 'soát', 'loát'],
  oăt: ['hoắt', 'choắt', 'loắt', 'ngoắt', 'thoắt'],
  oac: ['khoác', 'toạc', 'xoạc'],
  oang: ['hoang', 'khoang', 'loang', 'choàng', 'thoáng', 'hoàng'],
  oăng: ['hoẵng', 'loằng', 'ngoằng'],
  uân: ['xuân', 'tuần', 'huân', 'khuân'],
  uât: ['thuật', 'luật', 'xuất', 'khuất'],
  uyên: ['thuyền', 'khuyên', 'chuyền', 'luyện', 'truyện', 'chuyện'],
  uyêt: ['tuyết', 'khuyết', 'duyệt', 'nguyệt'],
  uya: ['khuya'],
  uyu: ['khuỷu'],
};

/** Vần dễ nhầm với một vần (gần chữ hoặc gần âm). */
const GAN: Record<string, string[]> = {
  oa: ['oe', 'oai', 'oac'],
  oe: ['oa', 'uê'],
  uy: ['uê', 'uyu', 'uya'],
  uê: ['uy', 'oe'],
  oai: ['oay', 'oa'],
  oay: ['oai', 'oa'],
  oan: ['oăn', 'oang', 'oat'],
  oăn: ['oan', 'oăt'],
  oat: ['oăt', 'oac', 'oan'],
  oăt: ['oat', 'oăn'],
  oac: ['oat', 'oa'],
  oang: ['oăng', 'oan'],
  oăng: ['oang', 'oăn'],
  uân: ['uât', 'uyên'],
  uât: ['uân', 'uyêt'],
  uyên: ['uyêt', 'uân'],
  uyêt: ['uyên', 'uât'],
  uya: ['uy', 'uyên'],
  uyu: ['uy', 'uya'],
};

const AM_DAU_RE = /^(ngh|ng|nh|ch|tr|th|kh|gh|gi|ph|qu|[bcdđghklmnpqrstvx])/i;
const amDauCua = (t: string) => (t.match(AM_DAU_RE)?.[0] ?? '').toLowerCase();

/* ─────────── 1. Ghép vần khó ─────────── */

export type CauGhep = CauChung & {
  loai: 'ghep-van';
  am: string;
  van: string;
  thanh: Thanh;
  tieng: string;
  /** 'van': âm đầu cho sẵn, bé chọn vần (bậc Khó). Mặc định bé chọn âm đầu. */
  an?: 'van';
  chon: string[];
  tranh: Tranh;
  /** Cùng vần, đổi âm đầu: bé chạm để nghe (không bắt buộc). */
  doiAm: { am: string; tieng: string }[];
};

type Ghep = [am: string, van: string, thanh: Thanh, tieng: string, tranh: string];
// Bậc Dễ: vần oa, oe, uy, oai — tiếng quen, có tranh rõ.
const GHEP_1: Ghep[] = [
  ['h', 'oa', '', 'hoa', 'hoa'],
  ['l', 'oa', '', 'loa', 'loa'],
  ['t', 'oa', '', 'toa', 'toa'],
  ['h', 'oa', 'nặng', 'hoạ', 'hoaSi'],
  ['kh', 'oa', 'sắc', 'khoá', 'khoa'],
  ['h', 'oa', 'hỏi', 'hoả', 'tauHoa'],
  ['ch', 'oe', 'huyền', 'choè', 'choe'],
  ['x', 'oe', 'huyền', 'xoè', 'xoe'],
  ['th', 'uy', 'hỏi', 'thuỷ', 'tauThuy'],
  ['h', 'uy', '', 'huy', 'huyHieu'],
  ['th', 'uy', 'hỏi', 'thuỷ', 'thuyThu'],
  ['kh', 'oai', '', 'khoai', 'khoai'],
  ['x', 'oai', 'huyền', 'xoài', 'xoai'],
  ['th', 'oai', 'nặng', 'thoại', 'thoai'],
];
// Bậc Vừa: vần khó hơn (uyên, uyêt, uân, uât, oan, oac, oat, oăng, uê, oay, uya).
const GHEP_2: Ghep[] = [
  ['th', 'uyên', 'huyền', 'thuyền', 'thuyen'],
  ['kh', 'uyên', '', 'khuyên', 'khuyen'],
  ['ch', 'uyên', 'huyền', 'chuyền', 'chuyen'],
  ['tr', 'uyên', 'nặng', 'truyện', 'truyen'],
  ['kh', 'uyêt', 'sắc', 'khuyết', 'khuyet'],
  ['t', 'uyêt', 'sắc', 'tuyết', 'tuyet'],
  ['x', 'uân', '', 'xuân', 'xuan'],
  ['th', 'uât', 'nặng', 'thuật', 'aoThuat'],
  ['kh', 'oan', '', 'khoan', 'khoan'],
  ['đ', 'oan', 'huyền', 'đoàn', 'doanTau'],
  ['t', 'oan', 'sắc', 'toán', 'toan'],
  ['kh', 'oac', 'sắc', 'khoác', 'aoKhoac'],
  ['h', 'oăng', 'ngã', 'hoẵng', 'hoang'],
  ['h', 'uê', 'nặng', 'huệ', 'hue'],
  ['x', 'oay', '', 'xoay', 'xoay'],
  ['kh', 'uya', '', 'khuya', 'khuya'],
  ['h', 'oat', 'nặng', 'hoạt', 'hoatHinh'],
];
// Kho đủ: mọi tiếng + vần hiếm uyu, oăn, oăt (bậc Khó lấy phần khó trong kho này).
const GHEP_3: Ghep[] = [
  ...GHEP_1.filter((g) => g[4] !== 'thuyThu' && g[4] !== 'tauHoa'),
  ...GHEP_2,
  ['kh', 'uyu', 'hỏi', 'khuỷu', 'khuyu'],
  ['ng', 'oăn', 'huyền', 'ngoằn', 'ngoan'],
  ['h', 'oăt', 'sắc', 'hoắt', 'nhonHoat'],
];

const AM_CHON = ['h', 'l', 't', 'kh', 'x', 'th', 'ch', 'tr', 'ng', 's', 'đ', 'n', 'b', 'm', 'v'];
const AM_GAN: Record<string, string[]> = {
  ch: ['tr'], tr: ['ch'], x: ['s'], s: ['x'], kh: ['h', 'th'], h: ['kh'], th: ['t', 'kh'], t: ['th'],
  l: ['n'], n: ['l'], đ: ['d'], ng: ['nh'],
};

/** 3 âm nhiễu, trong đó có một âm dễ lẫn (ch/tr, s/x, kh/h…) nếu có. */
function nhieuAm(am: string): string[] {
  const gan = tron(AM_GAN[am] ?? []).slice(0, 1);
  const con = tron(AM_CHON.filter((a) => a !== am && !gan.includes(a))).slice(0, 3 - gan.length);
  return [...gan, ...con];
}

function nhieuVan(van: string, so: number): string[] {
  const gan = tron(GAN[van] ?? []);
  const them = tron(Object.keys(GAN).filter((v) => v !== van && !gan.includes(v) && v[0] === van[0]));
  return [...gan, ...them].slice(0, so);
}

function taoGhep([am, van, thanh, tieng, ma]: Ghep, bac: Bac): CauGhep {
  const tr = TRANH[ma];
  const dv = danhVan(am, van, thanh, tieng);
  // Bậc 1: chọn âm đầu (4 ô, có một âm dễ lẫn). Bậc 2: chọn vần giữa 3 vần gần giống. Bậc 3: chọn vần giữa 4 vần gần giống.
  const chonVan = bac >= 2;
  const doiAm = (TU_VAN[van] ?? [])
    .filter((t) => t !== tieng && amDauCua(t) && amDauCua(t) !== am)
    .slice(0, 3)
    .map((t) => ({ am: amDauCua(t), tieng: t }));
  return {
    loai: 'ghep-van',
    maCau: `ghep:${bac}:${tieng}:${ma}`,
    de: `Ghép tiếng “${tieng}” nhé: ${tr.ten}. Con chọn ${chonVan ? 'vần' : 'âm đầu'}.`,
    goiY: chonVan
      ? [`Đọc to tiếng ${tieng}. Bỏ âm đầu ${am} đi, phần còn lại là vần gì?`, `Nghe Hổ đánh vần: ${dv}.`]
      : [`Đọc to tiếng ${tieng}, nghe xem tiếng bắt đầu bằng âm gì.`, `Nghe Hổ đánh vần: ${dv}.`],
    khen: `${dv[0].toUpperCase()}${dv.slice(1)}! Con ghép âm ${am} với vần ${van}${thanh ? `, thêm dấu ${thanh}` : ''}.`,
    am, van, thanh, tieng, tranh: tr,
    an: chonVan ? 'van' : undefined,
    chon: tron(chonVan ? [van, ...nhieuVan(van, bac === 3 ? 3 : 2)] : [am, ...nhieuAm(am)]),
    doiAm,
  };
}

// Bậc 1: vần khó vừa (GHEP_2), chọn âm đầu. Bậc 2: mọi vần, chọn vần. Bậc 3: vần khó nhất + vần hiếm, chọn vần giữa 4 vần gần giống.
const KHO_GHEP: Record<Bac, Ghep[]> = {
  1: GHEP_2,
  2: [...GHEP_1.filter((g) => g[4] !== 'thuyThu' && g[4] !== 'tauHoa'), ...GHEP_2],
  3: GHEP_3.filter((g) => !GHEP_1.includes(g)),
};

function raGhep(bac: Bac): CauGhep[] {
  const kho = KHO_GHEP[bac];
  // Ưu tiên mỗi câu một vần khác nhau; thiếu thì lấy thêm tiếng khác.
  const daVan = new Set<string>();
  const daTieng = new Set<string>();
  const ds: Ghep[] = [];
  const xep = tron(kho);
  for (const g of xep) {
    if (ds.length >= 5) break;
    if (daVan.has(g[1])) continue;
    daVan.add(g[1]); daTieng.add(g[3]); ds.push(g);
  }
  for (const g of xep) {
    if (ds.length >= 5) break;
    if (ds.includes(g) || daTieng.has(g[3])) continue;
    daTieng.add(g[3]); ds.push(g);
  }
  return ds.map((g) => taoGhep(g, bac));
}

/* ─────────── 2. Câu cá vần khó ─────────── */

export type Ca = { tieng: string; van: string; dung: boolean };
export type CauCauCa = CauChung & { loai: 'cau-ca'; van: string; ca: Ca[] };

const VAN_CA: Record<Bac, string[]> = {
  1: ['oay', 'oac', 'oang', 'uân', 'uât', 'uyên', 'uyêt', 'oăn', 'uê', 'oan', 'oai'],
  2: ['oăt', 'oat', 'oăng', 'uyên', 'uyêt', 'uân', 'uât', 'oăn', 'oai', 'uy', 'oang', 'oay'],
  3: ['oăt', 'oat', 'oăng', 'oang', 'uyên', 'uyêt', 'uân', 'uât', 'oăn', 'oan', 'oai', 'oay', 'uy', 'uê'],
};

/** Tiếng nhiễu mang vần gần giống (theo GAN), thêm vần cùng chữ cái đầu khi cần nhiều. */
function caGan(van: string, them: boolean): Ca[] {
  const vanGan = [...GAN[van], ...(them ? Object.keys(TU_VAN).filter((v) => v !== van && !GAN[van].includes(v) && v[0] === van[0]) : [])];
  return vanGan.flatMap((g) => (TU_VAN[g] ?? []).map((t) => ({ tieng: t, van: g, dung: false })));
}

function raCauCa(bac: Bac): CauCauCa[] {
  // Bậc 1: 6 cá, 3 cá nhiễu mang vần gần giống (mỗi vần gần giống một con).
  // Bậc 2: 6 cá, nhiễu gần giống VÀ cùng âm đầu với tiếng đúng (khuyên / khuyết…).
  // Bậc 3: 9 cá, 6 cá nhiễu gần giống, ưu tiên cùng âm đầu.
  const soSai = bac === 3 ? 6 : 3;
  return tron(VAN_CA[bac]).slice(0, 5).map((van) => {
    const dung = tron(TU_VAN[van]).slice(0, 3);
    let sai: Ca[];
    const moi = tron(caGan(van, bac === 3));
    if (bac >= 2) {
      const amDung = new Set(dung.map(amDauCua));
      // Sắp ổn định: cùng âm đầu trước, rồi vần trong GAN trước vần thêm.
      const diem = (x: Ca) => (amDung.has(amDauCua(x.tieng)) ? 0 : 2) + (GAN[van].includes(x.van) ? 0 : 1);
      moi.sort((x, y) => diem(x) - diem(y));
      sai = [];
      for (const x of moi) if (sai.length < soSai && !sai.some((k) => k.tieng === x.tieng)) sai.push(x);
    } else {
      sai = [];
      for (const g of GAN[van]) {
        const t = moi.find((x) => x.van === g && !sai.includes(x));
        if (t && sai.length < soSai) sai.push(t);
      }
      for (const t of moi) if (sai.length < soSai && !sai.includes(t)) sai.push(t);
    }
    const ca = tron([...dung.map((t) => ({ tieng: t, van, dung: true })), ...sai]);
    const mau = sai[0];
    return {
      loai: 'cau-ca',
      maCau: `cau-ca:${bac}:${van}:${[...dung].sort().join(',')}`,
      van,
      ca,
      de: `Câu những con cá có vần ${van} nhé.`,
      goiY: [
        `Đọc tiếng trên từng con cá. Bỏ âm đầu đi, phần còn lại có phải vần ${van} không?`,
        `${dung[0]} có vần ${van}. Còn ${mau.tieng} có vần ${mau.van}, khác nhau đấy.`,
      ],
      khen: `Con câu đúng ${dung.join(', ')}. Cả ba tiếng đều có vần ${van}.`,
    };
  });
}

/* ─────────── 3. Nghe vần, chọn tranh ─────────── */

export type CauNgheVan = CauChung & { loai: 'nghe-van'; van: string; tranh: Tranh[]; dung: string };

const TRANH_CHON = Object.values(TRANH).filter((t) => !t.chiGhep);
const VAN_NGHE_1 = ['oa', 'uy', 'oe', 'oai'];
const VAN_NGHE_2 = ['uyên', 'uyêt', 'uân', 'uât', 'oan', 'oac', 'oat', 'uê', 'oăng', 'uya', 'oay'];

/** Cặp (vần, tranh đúng) của từng bậc. */
function capNghe(bac: Bac): [string, Tranh][] {
  const cap: [string, Tranh][] = [];
  for (const t of TRANH_CHON) {
    for (const v of t.van) {
      if (v === 'oa' && t.ma === 'hue') continue; // "hoa huệ": để dành cho vần uê
      if (bac === 1 && !VAN_NGHE_1.includes(v) && !VAN_NGHE_2.includes(v)) continue;
      if (bac >= 2 && !TRANH_CHON.some((k) => k.ma !== t.ma && k.van.some((x) => GAN[v]?.includes(x)) && !k.van.includes(v))) continue;
      cap.push([v, t]);
    }
  }
  return cap;
}

/** Tranh trông na ná nhau (hai chú chim SVG, hai bông hoa, trăng khuyết / đêm khuya có trăng) tính là một hình. */
const NHOM_HINH: Record<string, string> = { choe: 'chim', khuyen: 'chim', hoa: 'hoa', hue: 'hoa', khuyet: 'trang', khuya: 'trang' };
/** Khoá hình để không đặt hai tranh trông giống nhau trong cùng một câu. */
const hinhCua = (k: Tranh) => NHOM_HINH[k.ma] ?? k.anh ?? k.svg ?? k.ma;

function coTheNhieu(k: Tranh, van: string, dung: Tranh): boolean {
  return k.ma !== dung.ma && !k.van.includes(van) && !(k.ne ?? []).includes(van) && hinhCua(k) !== hinhCua(dung);
}

function raNgheVan(bac: Bac): CauNgheVan[] {
  const cap = tron(capNghe(bac));
  const chon: [string, Tranh][] = [];
  const daVan = new Set<string>();
  for (const c of cap) if (chon.length < 5 && !daVan.has(c[0])) { daVan.add(c[0]); chon.push(c); }
  for (const c of cap) if (chon.length < 5 && !chon.some((x) => x[1].ma === c[1].ma)) chon.push(c);
  return chon.map(([van, dung]) => {
    // Bậc 1: 4 tranh, nhiễu bất kì. Bậc 2: 4 tranh, tới 2 tranh mang vần gần giống. Bậc 3: 6 tranh, tới 3 tranh vần gần giống.
    const soKhac = bac === 3 ? 5 : 3;
    const soGan = bac === 1 ? 0 : bac === 2 ? 2 : 3;
    const gan = tron(TRANH_CHON.filter((k) => coTheNhieu(k, van, dung) && k.van.some((x) => GAN[van].includes(x))));
    const khac: Tranh[] = [];
    const daAnh = new Set<string>([hinhCua(dung)]);
    const them = (k: Tranh) => {
      const a = hinhCua(k);
      if (khac.length >= soKhac || daAnh.has(a) || khac.includes(k)) return;
      daAnh.add(a); khac.push(k);
    };
    gan.slice(0, soGan).forEach(them);
    tron(TRANH_CHON.filter((k) => coTheNhieu(k, van, dung) && !gan.includes(k))).forEach(them);
    if (khac.length < soKhac) gan.forEach(them);
    return {
      loai: 'nghe-van',
      maCau: `nghe-van:${van}:${dung.ma}`,
      van,
      dung: dung.ma,
      tranh: tron([dung, ...khac]),
      de: `Tranh nào có vần “${van}”?`,
      goiY: [
        `Chạm từng tranh, nghe tên tranh. Tên nào có vần ${van}?`,
        `Nghe kĩ vần ${van}: trong tên tranh có một tiếng mang vần ${van}.`,
      ],
      khen: `Đúng rồi! ${dung.ten[0].toUpperCase()}${dung.ten.slice(1)}: tiếng ${tiengCoVan(dung.ten, van)} có vần ${van}.`,
    };
  });
}

/** Tìm tiếng trong tên tranh mang vần cần tìm (so khi đã bỏ dấu thanh). */
export function tiengCoVan(ten: string, van: string): string {
  const v = boThanh(van);
  return ten.split(' ').find((t) => boThanh(t).endsWith(v)) ?? ten;
}

/* ─────────── 4. Đọc đoạn, trả lời ─────────── */

export type CauDocDoan = CauChung & {
  loai: 'doc-doan';
  doan: string[];
  hoi: string;
  dap: string[];
  dung: string;
  /** Câu trong đoạn chứa ý trả lời và cụm từ cần sáng lên. */
  cauKhoa: number;
  tuKhoa: string;
  anh?: string;
};

type Doan = { doan: string[]; hoi: string; dung: string; sai: [string, string]; cauKhoa: number; tuKhoa: string; anh?: string };

// 3 câu (theo các bài đọc kỳ 2), phải tìm đúng câu chứa ý; nhiễu cùng loại, gần nghĩa. (Bậc 1)
const DOAN_2: Doan[] = [
  { doan: ['Chủ nhật, bố cho Hà đi sở thú.', 'Hà thích nhất chú khỉ.', 'Chú khỉ leo trèo rất giỏi.'], hoi: 'Hà thích nhất con gì?', dung: 'chú khỉ', sai: ['chú voi', 'chú hươu'], cauKhoa: 1, tuKhoa: 'chú khỉ', anh: 'dong-vat:monkey' },
  { doan: ['Mùa xuân đã về.', 'Cây đào trước ngõ nở hoa.', 'Hoa đào màu hồng.'], hoi: 'Hoa đào màu gì?', dung: 'màu hồng', sai: ['màu vàng', 'màu trắng'], cauKhoa: 2, tuKhoa: 'màu hồng' },
  { doan: ['Tết đến, nhà em gói bánh chưng.', 'Em giúp bà rửa lá dong.', 'Mẹ đãi đỗ, bố chẻ lạt.'], hoi: 'Em giúp bà làm gì?', dung: 'rửa lá dong', sai: ['nấu cơm', 'quét nhà'], cauKhoa: 1, tuKhoa: 'rửa lá dong', anh: 'thien-nhien:leaf' },
  { doan: ['Vườn nhà em có nhiều hoa.', 'Sáng nay, chim khuyên hót trên cành.', 'Hoa huệ nở trắng cả vườn.'], hoi: 'Hoa huệ màu gì?', dung: 'màu trắng', sai: ['màu hồng', 'màu tím'], cauKhoa: 2, tuKhoa: 'nở trắng' },
  { doan: ['Thỏ con có đôi tai rất dài.', 'Lúc đầu, thỏ buồn vì tai mình xấu.', 'Nhờ đôi tai dài, thỏ nghe được tiếng bạn kêu cứu.'], hoi: 'Nhờ đôi tai dài, thỏ nghe được gì?', dung: 'tiếng bạn kêu cứu', sai: ['tiếng chim hót', 'tiếng mưa rơi'], cauKhoa: 2, tuKhoa: 'tiếng bạn kêu cứu', anh: 'dong-vat:rabbit' },
  { doan: ['Cả nhà em đi chơi núi.', 'Bố mẹ đưa em lên đỉnh núi.', 'Từ trên cao, em nhìn thấy cả làng.'], hoi: 'Từ trên cao, em nhìn thấy gì?', dung: 'cả làng', sai: ['cả biển', 'cả rừng'], cauKhoa: 2, tuKhoa: 'cả làng', anh: 'thien-nhien:mountain' },
  { doan: ['Bác trống trường nằm ở góc sân.', 'Sáng sáng, bác gọi các bạn vào lớp.', 'Tiếng trống vang lên: tùng, tùng, tùng!'], hoi: 'Bác trống nằm ở đâu?', dung: 'ở góc sân', sai: ['ở cửa lớp', 'ở gốc cây'], cauKhoa: 0, tuKhoa: 'ở góc sân', anh: 'do-choi:drum' },
  { doan: ['Trước khi ăn, em rửa tay.', 'Em rửa tay bằng xà phòng.', 'Tay em sạch và thơm.'], hoi: 'Em rửa tay bằng gì?', dung: 'xà phòng', sai: ['khăn khô', 'nước muối'], cauKhoa: 1, tuKhoa: 'xà phòng' },
  { doan: ['Cây bàng đứng ngay cạnh lớp học.', 'Mùa hè, tán bàng xanh mát.', 'Các bạn ngồi đọc truyện dưới gốc bàng.'], hoi: 'Các bạn ngồi đọc truyện ở đâu?', dung: 'dưới gốc bàng', sai: ['bên cửa sổ', 'trong thư viện'], cauKhoa: 2, tuKhoa: 'dưới gốc bàng', anh: 'am-van:cây' },
  { doan: ['Hải âu là loài chim của biển cả.', 'Hải âu bay rất xa.', 'Chim có thể bay qua cả đại dương.'], hoi: 'Hải âu là loài chim của đâu?', dung: 'biển cả', sai: ['rừng xanh', 'đồng lúa'], cauKhoa: 0, tuKhoa: 'biển cả', anh: 'chim:seagull' },
  { doan: ['Sau cơn mưa, cầu vồng hiện ra.', 'Cầu vồng có bảy màu.', 'Bé đếm đi đếm lại từng màu.'], hoi: 'Cầu vồng có mấy màu?', dung: 'bảy màu', sai: ['năm màu', 'ba màu'], cauKhoa: 1, tuKhoa: 'bảy màu' },
  { doan: ['Kiến con bị rơi xuống suối.', 'Chim bồ câu thả một cành cây xuống.', 'Kiến bám vào cành cây và thoát nạn.'], hoi: 'Chim bồ câu thả gì xuống suối?', dung: 'cành cây', sai: ['hòn sỏi', 'sợi dây'], cauKhoa: 1, tuKhoa: 'một cành cây', anh: 'am-van:kiến' },
  { doan: ['Chú bé chăn cừu trên sườn đồi.', 'Đàn cừu gặm cỏ non.', 'Chú bé ngồi thổi sáo.'], hoi: 'Chú bé ngồi làm gì?', dung: 'thổi sáo', sai: ['hát ru', 'đọc sách'], cauKhoa: 2, tuKhoa: 'thổi sáo', anh: 'dong-vat:sheep' },
  { doan: ['Tối nay, bà kể chuyện cổ tích.', 'Chuyện kể về chú Cuội ngồi gốc cây đa.', 'Em nghe say sưa.'], hoi: 'Chú Cuội ngồi ở đâu?', dung: 'gốc cây đa', sai: ['bờ sông', 'mái nhà'], cauKhoa: 1, tuKhoa: 'gốc cây đa' },
  { doan: ['Buổi sáng, gà trống gáy ò ó o.', 'Mặt trời thức dậy.', 'Chim hót, hoa nở, một ngày mới bắt đầu.'], hoi: 'Con gì gáy ò ó o?', dung: 'gà trống', sai: ['chim sẻ', 'vịt con'], cauKhoa: 0, tuKhoa: 'gà trống', anh: 'dong-vat:rooster' },
  { doan: ['Năm nay, Nam vào lớp Một.', 'Trường của Nam ở gần nhà.', 'Sáng sáng, Nam đi bộ đến trường cùng bạn.'], hoi: 'Nam đến trường bằng cách nào?', dung: 'đi bộ', sai: ['đi xe đạp', 'đi ô tô'], cauKhoa: 2, tuKhoa: 'đi bộ', anh: 'dia-diem:school' },
  { doan: ['Các bạn nai thi chạy.', 'Nai nhỏ thấy bạn ngã thì dừng lại đỡ bạn.', 'Cả lớp khen nai nhỏ tốt bụng.'], hoi: 'Nai nhỏ dừng lại để làm gì?', dung: 'đỡ bạn', sai: ['uống nước', 'ăn cỏ'], cauKhoa: 1, tuKhoa: 'đỡ bạn', anh: 'dong-vat:deer' },
  { doan: ['Hôm nay là ngày đầu Bi đi học.', 'Bi hơi sợ.', 'Mẹ hôn vào bàn tay Bi và nói: Mẹ luôn ở bên con.'], hoi: 'Mẹ hôn vào đâu?', dung: 'bàn tay Bi', sai: ['má Bi', 'trán Bi'], cauKhoa: 2, tuKhoa: 'bàn tay Bi' },
  { doan: ['Mẹ Na mới sinh em bé.', 'Na giúp mẹ trông em.', 'Em khóc, Na hát ru em ngủ.'], hoi: 'Khi em khóc, Na làm gì?', dung: 'hát ru em', sai: ['gọi bố', 'đi chơi'], cauKhoa: 2, tuKhoa: 'hát ru em', anh: 'gia-dinh:baby' },
  { doan: ['Con đường đến trường có hàng cây xanh.', 'Chim hót líu lo trên cành.', 'Em bước đi vui vẻ.'], hoi: 'Con gì hót trên cành?', dung: 'chim', sai: ['ve', 'dế'], cauKhoa: 1, tuKhoa: 'Chim hót' },
  { doan: ['Cả lớp làm thiệp tặng cô giáo.', 'Lan vẽ một bông hoa đỏ.', 'Tuấn viết dòng chữ: Chúc cô vui khoẻ.'], hoi: 'Tuấn viết gì lên thiệp?', dung: 'Chúc cô vui khoẻ', sai: ['Chúc bạn học giỏi', 'Cảm ơn mẹ'], cauKhoa: 2, tuKhoa: 'Chúc cô vui khoẻ' },
  { doan: ['Đi học về, Mai chào bà.', 'Bà cười và xoa đầu Mai.', 'Bà khen Mai ngoan.'], hoi: 'Bà khen Mai thế nào?', dung: 'ngoan', sai: ['cao', 'khoẻ'], cauKhoa: 2, tuKhoa: 'Mai ngoan' },
  { doan: ['Khi qua đường, em đi trên vạch kẻ trắng.', 'Em nắm tay người lớn.', 'Em nhìn trước, nhìn sau rồi mới đi.'], hoi: 'Khi qua đường, em nắm tay ai?', dung: 'người lớn', sai: ['bạn nhỏ', 'em bé'], cauKhoa: 1, tuKhoa: 'người lớn' },
  { doan: ['Cây hoa rất đẹp.', 'Nhờ có rễ hút nước, cây mới xanh tốt.', 'Rễ nằm dưới đất, không ai nhìn thấy.'], hoi: 'Rễ nằm ở đâu?', dung: 'dưới đất', sai: ['trên cành', 'trong lá'], cauKhoa: 2, tuKhoa: 'dưới đất' },
  { doan: ['Bé đứng trên núi và gọi: Bạn ơi!', 'Núi đáp lại: Bạn ơi!', 'Bé cười vì núi nói giống hệt bé.'], hoi: 'Bé đứng ở đâu để gọi?', dung: 'trên núi', sai: ['bên sông', 'ngoài đồng'], cauKhoa: 0, tuKhoa: 'trên núi', anh: 'thien-nhien:mountain' },
  { doan: ['Hổ là chúa tể rừng xanh.', 'Lông hổ có vằn đen.', 'Hổ đi lại rất nhẹ nhàng.'], hoi: 'Lông hổ có gì?', dung: 'vằn đen', sai: ['chấm trắng', 'sọc đỏ'], cauKhoa: 1, tuKhoa: 'vằn đen', anh: 'dong-vat:tiger' },
  { doan: ['Rừng xanh mở hội thi tài.', 'Công múa rất đẹp.', 'Sóc nhảy từ cành này sang cành khác.'], hoi: 'Con gì múa rất đẹp?', dung: 'công', sai: ['gấu', 'voi'], cauKhoa: 1, tuKhoa: 'Công múa' },
  { doan: ['Đêm qua, Bin mơ thấy mình bay trên mây.', 'Bin gặp ông mặt trời.', 'Ông mặt trời cười rất tươi.'], hoi: 'Bin mơ thấy mình bay ở đâu?', dung: 'trên mây', sai: ['trên biển', 'trên núi'], cauKhoa: 0, tuKhoa: 'trên mây', anh: 'am-van:đám-mây' },
  { doan: ['Cánh đồng lúa xanh mướt.', 'Từng đàn cò trắng bay qua.', 'Cò tìm mồi bên bờ ruộng.'], hoi: 'Đàn cò màu gì?', dung: 'màu trắng', sai: ['màu đen', 'màu nâu'], cauKhoa: 1, tuKhoa: 'cò trắng', anh: 'dong-vat:heron' },
  { doan: ['Quê nội em ở gần biển.', 'Hè nào em cũng về quê.', 'Em cùng ông đi nhặt vỏ sò.'], hoi: 'Em cùng ông đi làm gì?', dung: 'nhặt vỏ sò', sai: ['câu cá', 'thả diều'], cauKhoa: 2, tuKhoa: 'nhặt vỏ sò', anh: 'thien-nhien:beach' },
  { doan: ['Ngày Tết, phố phường treo cờ đỏ.', 'Nhà nhà cắm hoa đào.', 'Em mặc áo mới đi chúc Tết ông bà.'], hoi: 'Nhà nhà cắm hoa gì?', dung: 'hoa đào', sai: ['hoa sen', 'hoa cúc'], cauKhoa: 1, tuKhoa: 'hoa đào' },
  { doan: ['Chủ nhật, cả nhà em dọn nhà.', 'Bố lau cửa sổ.', 'Em quét sân cùng mẹ.'], hoi: 'Em quét sân cùng ai?', dung: 'cùng mẹ', sai: ['cùng bà', 'cùng anh'], cauKhoa: 2, tuKhoa: 'cùng mẹ' },
];

// 3 câu, lựa chọn nhiễu lấy NGAY TRONG ĐOẠN (Bậc 2), câu hỏi "vì sao / ai / làm gì trước" — phải đọc kĩ.
const DOAN_3: Doan[] = [
  { doan: ['Sinh nhật voi con, các bạn đến chúc mừng.', 'Khỉ tặng voi con một nải chuối.', 'Thỏ tặng voi con một bó hoa.'], hoi: 'Khỉ tặng voi con quà gì?', dung: 'nải chuối', sai: ['bó hoa', 'quả bóng'], cauKhoa: 1, tuKhoa: 'một nải chuối' },
  { doan: ['Đèn giao thông có ba màu.', 'Đèn đỏ thì dừng lại.', 'Đèn xanh thì được đi.'], hoi: 'Đèn màu gì thì được đi?', dung: 'đèn xanh', sai: ['đèn đỏ', 'đèn vàng'], cauKhoa: 2, tuKhoa: 'Đèn xanh' },
  { doan: ['Nhà bà có gà, vịt và ngan.', 'Bé thích nhất đàn vịt con.', 'Vịt con lông vàng như tơ.'], hoi: 'Bé thích nhất con gì?', dung: 'vịt con', sai: ['gà con', 'ngan con'], cauKhoa: 1, tuKhoa: 'vịt con', anh: 'dong-vat:duckling' },
  { doan: ['Sáng nay, Hà dậy sớm.', 'Hà đánh răng, rửa mặt rồi mới ăn sáng.', 'Sau đó, mẹ đưa Hà đến trường.'], hoi: 'Hà làm gì trước khi ăn sáng?', dung: 'đánh răng', sai: ['đến trường', 'đi ngủ'], cauKhoa: 1, tuKhoa: 'đánh răng' },
  { doan: ['Gió rủ mây đi chơi.', 'Mây bay qua núi, qua sông.', 'Đến chiều, mây sà xuống cánh đồng và hoá thành mưa.'], hoi: 'Đến chiều, mây hoá thành gì?', dung: 'mưa', sai: ['gió', 'sông'], cauKhoa: 2, tuKhoa: 'hoá thành mưa', anh: 'am-van:đám-mây' },
  { doan: ['Mẹ vắng nhà, bé ở nhà với anh.', 'Có người lạ gõ cửa.', 'Bé không mở cửa mà gọi điện cho mẹ.'], hoi: 'Khi có người lạ gõ cửa, bé làm gì?', dung: 'gọi điện cho mẹ', sai: ['mở cửa', 'gõ cửa'], cauKhoa: 2, tuKhoa: 'gọi điện cho mẹ' },
  { doan: ['Sói hỏi sóc: Vì sao bạn lúc nào cũng vui?', 'Sóc đáp: Vì tôi sống tốt với mọi người.', 'Sói nghe xong thì im lặng.'], hoi: 'Vì sao sóc lúc nào cũng vui?', dung: 'sống tốt với mọi người', sai: ['hay hỏi bạn', 'ít nói'], cauKhoa: 1, tuKhoa: 'sống tốt với mọi người', anh: 'dong-vat:wolf' },
  { doan: ['Chú bé chăn cừu hay nói dối là có sói.', 'Mọi người chạy đến nhưng không thấy sói.', 'Đến khi sói đến thật, không ai tin chú nữa.'], hoi: 'Vì sao không ai tin chú bé nữa?', dung: 'chú hay nói dối', sai: ['mọi người chạy đến', 'sói đến thật'], cauKhoa: 0, tuKhoa: 'hay nói dối', anh: 'dong-vat:sheep' },
  { doan: ['Chim sẻ, chim sâu và chim khuyên thi hót.', 'Chim sẻ hót hay.', 'Nhưng chim khuyên hót hay nhất và được giải.'], hoi: 'Chim nào được giải?', dung: 'chim khuyên', sai: ['chim sẻ', 'chim sâu'], cauKhoa: 2, tuKhoa: 'chim khuyên' },
  { doan: ['Tia nắng đi chơi khắp nơi.', 'Nắng đậu trên mái nhà, trên cành cây.', 'Rồi nắng nhảy vào giường, đánh thức bé dậy.'], hoi: 'Nắng nhảy vào đâu để đánh thức bé?', dung: 'vào giường', sai: ['lên mái nhà', 'lên cành cây'], cauKhoa: 2, tuKhoa: 'vào giường' },
  { doan: ['Đi chợ, Minh bị lạc mẹ.', 'Minh không chạy lung tung mà đứng yên một chỗ.', 'Minh nhờ cô bán hàng gọi cho mẹ.'], hoi: 'Khi bị lạc, Minh đã làm gì?', dung: 'đứng yên một chỗ', sai: ['chạy lung tung', 'đi tìm mẹ khắp chợ'], cauKhoa: 1, tuKhoa: 'đứng yên một chỗ', anh: 'am-van:chợ' },
  { doan: ['Hà và Lan cùng đi học.', 'Hà đội mũ vàng.', 'Lan đội mũ xanh, đeo cặp đỏ.'], hoi: 'Bạn nào đội mũ xanh?', dung: 'Lan', sai: ['Hà', 'cả hai bạn'], cauKhoa: 2, tuKhoa: 'Lan đội mũ xanh' },
  { doan: ['Cây liễu có cành mềm mại.', 'Gió thổi mạnh, cành liễu chỉ đung đưa.', 'Nhờ dẻo dai, cây liễu không bị gãy.'], hoi: 'Vì sao cây liễu không bị gãy?', dung: 'nhờ dẻo dai', sai: ['nhờ gió thổi mạnh', 'nhờ cành đung đưa'], cauKhoa: 2, tuKhoa: 'Nhờ dẻo dai' },
  { doan: ['Thỏ và rùa chạy thi.', 'Thỏ chạy nhanh nhưng ngủ quên bên đường.', 'Rùa chậm mà chăm chỉ nên về đích trước.'], hoi: 'Ai về đích trước?', dung: 'rùa', sai: ['thỏ', 'cả hai bạn'], cauKhoa: 2, tuKhoa: 'về đích trước', anh: 'dong-vat:tortoise' },
  { doan: ['Mẹ mua cho Nga hai quả: một quả cam, một quả xoài.', 'Nga ăn quả xoài.', 'Quả cam, Nga để dành cho em.'], hoi: 'Nga để dành quả gì cho em?', dung: 'quả cam', sai: ['quả xoài', 'cả hai quả'], cauKhoa: 2, tuKhoa: 'Quả cam' },
  { doan: ['Sóc, thỏ và nhím đi hái nấm.', 'Sóc hái được nhiều nấm nhất.', 'Thỏ chỉ hái được hai cây nấm.'], hoi: 'Bạn nào hái được nhiều nấm nhất?', dung: 'sóc', sai: ['thỏ', 'nhím'], cauKhoa: 1, tuKhoa: 'Sóc hái được nhiều nấm nhất' },
  { doan: ['Buổi sáng, Lan tưới hoa.', 'Buổi trưa, Lan giúp mẹ nấu cơm.', 'Buổi tối, Lan học bài.'], hoi: 'Buổi trưa, Lan làm gì?', dung: 'giúp mẹ nấu cơm', sai: ['tưới hoa', 'học bài'], cauKhoa: 1, tuKhoa: 'giúp mẹ nấu cơm' },
  { doan: ['Bố tặng Hà một hộp bút màu.', 'Mẹ tặng Hà một chiếc cặp.', 'Bà tặng Hà một quyển truyện.'], hoi: 'Mẹ tặng Hà quà gì?', dung: 'chiếc cặp', sai: ['hộp bút màu', 'quyển truyện'], cauKhoa: 1, tuKhoa: 'một chiếc cặp' },
  { doan: ['Quạ khát nước.', 'Nước trong bình thấp quá, quạ không uống được.', 'Quạ thả từng viên sỏi vào bình, nước dâng lên, quạ uống được.'], hoi: 'Quạ làm gì để uống được nước?', dung: 'thả sỏi vào bình', sai: ['đập vỡ bình', 'bay đi tìm suối'], cauKhoa: 2, tuKhoa: 'thả từng viên sỏi vào bình', anh: 'dong-vat:crow' },
  { doan: ['Gà trống dậy sớm nhất.', 'Sau đó, mèo mới thức dậy.', 'Chó dậy muộn nhất.'], hoi: 'Con nào dậy muộn nhất?', dung: 'chó', sai: ['gà trống', 'mèo'], cauKhoa: 2, tuKhoa: 'Chó dậy muộn nhất' },
  { doan: ['Ba bạn Hà, Lan và Mai đứng xếp hàng.', 'Hà cao hơn Lan.', 'Lan cao hơn Mai.'], hoi: 'Bạn nào thấp nhất?', dung: 'Mai', sai: ['Hà', 'Lan'], cauKhoa: 2, tuKhoa: 'Lan cao hơn Mai' },
  { doan: ['Mùa hè, kiến chăm chỉ tha mồi về tổ.', 'Ve sầu thì mải ca hát.', 'Mùa đông đến, ve sầu không có gì ăn.'], hoi: 'Vì sao mùa đông ve sầu không có gì ăn?', dung: 'vì mải ca hát', sai: ['vì chăm chỉ', 'vì tha mồi về tổ'], cauKhoa: 1, tuKhoa: 'mải ca hát' },
  { doan: ['Bé Mi bị ngã ở sân trường.', 'Bạn Tú chạy đến đỡ Mi dậy.', 'Cô giáo đưa Mi vào phòng y tế.'], hoi: 'Ai đỡ Mi dậy?', dung: 'bạn Tú', sai: ['cô giáo', 'cô y tá'], cauKhoa: 1, tuKhoa: 'Bạn Tú' },
  { doan: ['Mùa xuân, cây bàng ra lộc non.', 'Mùa hè, tán bàng xanh mát.', 'Mùa đông, cây bàng rụng hết lá.'], hoi: 'Mùa nào cây bàng rụng hết lá?', dung: 'mùa đông', sai: ['mùa xuân', 'mùa hè'], cauKhoa: 2, tuKhoa: 'Mùa đông' },
  { doan: ['Nam làm vỡ lọ hoa.', 'Nam không giấu mà nhận lỗi với mẹ.', 'Mẹ khen Nam là đứa trẻ thật thà.'], hoi: 'Vì sao mẹ khen Nam?', dung: 'vì Nam nhận lỗi', sai: ['vì Nam làm vỡ lọ hoa', 'vì Nam giấu lọ hoa'], cauKhoa: 1, tuKhoa: 'nhận lỗi với mẹ' },
  { doan: ['Đàn vịt đi ra ao.', 'Vịt mẹ đi trước.', 'Đàn vịt con lạch bạch theo sau.'], hoi: 'Ai đi trước?', dung: 'vịt mẹ', sai: ['vịt con', 'cả đàn vịt'], cauKhoa: 1, tuKhoa: 'Vịt mẹ đi trước', anh: 'dong-vat:duck' },
  { doan: ['Cún con thấy một khúc xương.', 'Cún không ăn một mình mà gọi mèo cùng ăn.', 'Từ đó, cún và mèo là đôi bạn thân.'], hoi: 'Vì sao cún và mèo thành bạn thân?', dung: 'vì cún gọi mèo cùng ăn', sai: ['vì mèo thấy khúc xương', 'vì cún ăn một mình'], cauKhoa: 1, tuKhoa: 'gọi mèo cùng ăn', anh: 'am-van:cún' },
  { doan: ['Trên cành có ba con chim.', 'Một con bay đi.', 'Một lúc sau, hai con nữa bay đến.'], hoi: 'Lúc này trên cành có mấy con chim?', dung: 'bốn con', sai: ['ba con', 'hai con'], cauKhoa: 2, tuKhoa: 'hai con nữa bay đến' },
  { doan: ['Em gieo một hạt đậu.', 'Mấy hôm sau, hạt nảy mầm.', 'Rồi cây đậu ra lá, ra hoa.'], hoi: 'Hạt đậu nảy mầm trước hay ra hoa trước?', dung: 'nảy mầm trước', sai: ['ra hoa trước', 'ra lá trước'], cauKhoa: 1, tuKhoa: 'hạt nảy mầm' },
  { doan: ['Hôm nay, bố đi công tác.', 'Ở nhà, Minh giúp mẹ rửa bát.', 'Tối đến, Minh gọi điện hỏi thăm bố.'], hoi: 'Ai đi công tác?', dung: 'bố', sai: ['mẹ', 'Minh'], cauKhoa: 0, tuKhoa: 'bố đi công tác' },
  { doan: ['Khỉ con mải chơi nên về muộn.', 'Khỉ mẹ lo lắng đi tìm.', 'Khỉ con hứa lần sau sẽ về sớm.'], hoi: 'Vì sao khỉ mẹ lo lắng?', dung: 'vì khỉ con về muộn', sai: ['vì khỉ con về sớm', 'vì khỉ con hứa'], cauKhoa: 0, tuKhoa: 'về muộn', anh: 'dong-vat:monkey' },
];

// Bậc Khó mới: 4 câu, phải nối ý giữa các câu (vì sao, ai, so sánh, thêm bớt), lựa chọn nhiễu lấy trong đoạn.
const DOAN_4: Doan[] = [
  { doan: ['Sáng nay, trời mưa to.', 'Lan quên mang áo mưa.', 'Bạn Hà che ô cho Lan cùng về.', 'Về đến nhà, Lan cảm ơn Hà.'], hoi: 'Vì sao Lan cảm ơn Hà?', dung: 'vì Hà che ô cho Lan', sai: ['vì trời mưa to', 'vì Lan quên áo mưa'], cauKhoa: 2, tuKhoa: 'che ô cho Lan' },
  { doan: ['Nhà Bin nuôi một con mèo và một con chó.', 'Con mèo tên là Mun.', 'Con chó tên là Vàng.', 'Tối nào Vàng cũng nằm canh cửa.'], hoi: 'Con vật nào nằm canh cửa?', dung: 'con chó', sai: ['con mèo', 'cả hai con'], cauKhoa: 3, tuKhoa: 'Vàng', anh: 'am-van:chó' },
  { doan: ['Mai đi học lúc sáu giờ.', 'Em trai Mai đi học lúc bảy giờ.', 'Mẹ đi làm lúc tám giờ.', 'Cả nhà ăn sáng cùng nhau trước khi đi.'], hoi: 'Ai ra khỏi nhà sớm nhất?', dung: 'Mai', sai: ['em trai Mai', 'mẹ'], cauKhoa: 0, tuKhoa: 'sáu giờ' },
  { doan: ['Bé trồng một cây hoa hướng dương.', 'Ngày nào bé cũng tưới nước cho cây.', 'Một tháng sau, cây nở hoa vàng rực.', 'Bé vui lắm.'], hoi: 'Nhờ đâu cây nở hoa?', dung: 'nhờ bé chăm tưới nước', sai: ['nhờ bé vui lắm', 'nhờ hoa màu vàng'], cauKhoa: 1, tuKhoa: 'tưới nước cho cây' },
  { doan: ['Sóc con tìm được ba hạt dẻ.', 'Sóc cho thỏ một hạt.', 'Sóc cho nhím một hạt.', 'Sóc ăn hạt còn lại.'], hoi: 'Sóc con ăn mấy hạt dẻ?', dung: 'một hạt', sai: ['hai hạt', 'ba hạt'], cauKhoa: 3, tuKhoa: 'hạt còn lại' },
  { doan: ['Ông nội đã già.', 'Mắt ông không còn nhìn rõ.', 'Tối nào Nam cũng đọc báo cho ông nghe.', 'Ông khen Nam là cháu ngoan.'], hoi: 'Vì sao Nam đọc báo cho ông?', dung: 'vì mắt ông không nhìn rõ', sai: ['vì ông khen Nam', 'vì Nam là cháu ngoan'], cauKhoa: 1, tuKhoa: 'không còn nhìn rõ' },
  { doan: ['Chiều nay, lớp em đi thăm vườn thú.', 'Đầu tiên, chúng em xem voi.', 'Sau đó, chúng em xem hươu cao cổ.', 'Cuối cùng, chúng em xem khỉ.'], hoi: 'Con vật lớp em xem cuối cùng là con gì?', dung: 'khỉ', sai: ['voi', 'hươu cao cổ'], cauKhoa: 3, tuKhoa: 'xem khỉ', anh: 'dia-diem:zoo' },
  { doan: ['Thỏ mẹ đi chợ.', 'Thỏ mẹ dặn: Ai gõ cửa, con đừng mở.', 'Sói đến gõ cửa, giả giọng thỏ mẹ.', 'Thỏ con nhớ lời mẹ, không mở cửa.'], hoi: 'Vì sao thỏ con không mở cửa?', dung: 'vì nhớ lời mẹ dặn', sai: ['vì sói gõ cửa', 'vì mẹ đi chợ'], cauKhoa: 3, tuKhoa: 'nhớ lời mẹ', anh: 'dong-vat:rabbit' },
  { doan: ['Hôm qua, Hà bị ốm nên nghỉ học.', 'Sáng nay, Hà đã khỏi ốm.', 'Hà đến lớp sớm.', 'Các bạn vui vẻ chào đón Hà.'], hoi: 'Vì sao hôm qua Hà nghỉ học?', dung: 'vì Hà bị ốm', sai: ['vì Hà đến lớp sớm', 'vì Hà đã khỏi ốm'], cauKhoa: 0, tuKhoa: 'bị ốm' },
  { doan: ['Trong vườn có cây cam, cây bưởi và cây xoài.', 'Cây cam thấp nhất.', 'Cây xoài cao hơn cây bưởi.', 'Chim thích làm tổ trên cây cao nhất.'], hoi: 'Chim làm tổ trên cây nào?', dung: 'cây xoài', sai: ['cây cam', 'cây bưởi'], cauKhoa: 2, tuKhoa: 'Cây xoài cao hơn cây bưởi' },
  { doan: ['Bố đi làm về muộn.', 'Mẹ để phần cơm cho bố.', 'Bé rót cho bố một cốc nước.', 'Bố xoa đầu bé và cười.'], hoi: 'Ai để phần cơm cho bố?', dung: 'mẹ', sai: ['bé', 'bố'], cauKhoa: 1, tuKhoa: 'Mẹ để phần cơm' },
  { doan: ['Mùa đông, trời rất lạnh.', 'Bà đan cho Minh một chiếc khăn len.', 'Minh quàng khăn đi học.', 'Cổ Minh ấm áp cả ngày.'], hoi: 'Vì sao cổ Minh ấm áp?', dung: 'vì Minh quàng khăn len', sai: ['vì trời rất lạnh', 'vì Minh đi học'], cauKhoa: 2, tuKhoa: 'quàng khăn' },
  { doan: ['Ếch con sống dưới đáy giếng.', 'Ếch tưởng bầu trời chỉ to bằng cái vung.', 'Một hôm, ếch nhảy ra khỏi giếng.', 'Ếch thấy bầu trời rộng lớn quá.'], hoi: 'Lúc ở dưới giếng, ếch tưởng bầu trời thế nào?', dung: 'to bằng cái vung', sai: ['rộng lớn quá', 'ở dưới đáy giếng'], cauKhoa: 1, tuKhoa: 'to bằng cái vung', anh: 'am-van:ếch' },
  { doan: ['Lan có năm cái kẹo.', 'Lan cho em hai cái.', 'Mẹ cho Lan thêm một cái.', 'Lan cất kẹo vào hộp.'], hoi: 'Lúc này Lan có mấy cái kẹo?', dung: 'bốn cái', sai: ['năm cái', 'hai cái'], cauKhoa: 2, tuKhoa: 'thêm một cái', anh: 'do-an:candy' },
  { doan: ['Gà trống đậu trên cành cao.', 'Cáo đến dưới gốc cây và rủ gà xuống chơi.', 'Gà trống biết cáo muốn ăn thịt mình.', 'Gà trống vẫn đứng yên trên cành.'], hoi: 'Vì sao gà trống không xuống?', dung: 'vì biết cáo muốn ăn thịt gà', sai: ['vì cáo rủ gà xuống chơi', 'vì gà đậu trên cành cao'], cauKhoa: 2, tuKhoa: 'biết cáo muốn ăn thịt mình', anh: 'dong-vat:fox' },
  { doan: ['Ba bạn Tí, Tèo và Bin thi chạy.', 'Tí về đích trước Tèo.', 'Bin về đích sau Tèo.', 'Cô giáo trao giải cho bạn về nhất.'], hoi: 'Bạn nào về nhất?', dung: 'Tí', sai: ['Tèo', 'Bin'], cauKhoa: 1, tuKhoa: 'Tí về đích trước Tèo' },
  { doan: ['Chủ nhật, cả nhà em đi biển.', 'Bố dạy em bơi.', 'Mẹ và em gái nhặt vỏ sò.', 'Chiều tối, cả nhà mới về.'], hoi: 'Ai nhặt vỏ sò cùng mẹ?', dung: 'em gái', sai: ['bố', 'cả nhà'], cauKhoa: 2, tuKhoa: 'em gái', anh: 'thien-nhien:beach' },
  { doan: ['Trên cây có năm quả cam.', 'Gió thổi mạnh làm rụng hai quả.', 'Bà hái thêm một quả.', 'Số cam còn lại, bà để cho chín.'], hoi: 'Trên cây còn lại mấy quả cam?', dung: 'hai quả', sai: ['năm quả', 'một quả'], cauKhoa: 2, tuKhoa: 'hái thêm một quả', anh: 'am-van:cam' },
  { doan: ['Cún con nghịch ngợm làm đổ lọ hoa.', 'Mèo bị mẹ mắng oan.', 'Cún thấy thương mèo nên nhận lỗi với mẹ.', 'Từ đó, cún không nghịch nữa.'], hoi: 'Vì sao cún nhận lỗi?', dung: 'vì thương mèo bị mắng oan', sai: ['vì cún nghịch ngợm', 'vì lọ hoa bị đổ'], cauKhoa: 2, tuKhoa: 'thương mèo', anh: 'am-van:cún' },
];

function raDocDoan(bac: Bac): CauDocDoan[] {
  // Bậc 1 = đoạn 3 câu tìm ý (bậc Vừa cũ); bậc 2 = nhiễu lấy trong đoạn (bậc Khó cũ); bậc 3 = đoạn 4 câu, phải nối ý.
  const kho = bac === 1 ? DOAN_2 : bac === 2 ? DOAN_3 : DOAN_4;
  return tron(kho).slice(0, 5).map((d) => ({
    loai: 'doc-doan',
    maCau: `doc-doan:${d.hoi}`,
    doan: d.doan,
    hoi: d.hoi,
    dap: tron([d.dung, ...d.sai]),
    dung: d.dung,
    cauKhoa: d.cauKhoa,
    tuKhoa: d.tuKhoa,
    anh: d.anh,
    de: `Con đọc đoạn văn rồi trả lời nhé: ${d.hoi}`,
    goiY: [
      bac >= 2 ? 'Các đáp án đều có trong đoạn. Con đọc kĩ từng câu xem câu nào trả lời đúng điều Hổ hỏi.' : 'Đọc lại từng câu trong đoạn. Câu nào nói về điều Hổ hỏi?',
      `Đọc kĩ câu: ${d.doan[d.cauKhoa]}`,
    ],
    khen: `Đúng rồi: ${d.dung}! Con tìm thấy trong câu “${d.doan[d.cauKhoa]}”`,
  }));
}

/* ─────────── 5. Bé đọc, Hổ nghe ─────────── */

export type CauBeDoc = CauChung & { loai: 'be-doc'; cau: string };

/** Ngưỡng qua câu đọc to: đúng ≥ 80%, hoặc câu từ 6 chữ trở lên thì được sót tối đa 1 chữ. */
export function quaDoc(soChu: number, soDung: number): boolean {
  if (!soChu) return false;
  return soDung * 100 >= soChu * 80 || (soChu >= 6 && soChu - soDung <= 1);
}

/**
 * Chấm cộng dồn nhiều lượt đọc của cùng một câu: chữ đã đọc đúng ở lượt trước giữ nguyên là đúng.
 * Bộ nhận giọng hay nghe sai một vài chữ, nên bé chỉ cần đọc lại chữ còn sót.
 */
export function chamCongDon(cau: string, nghe: string, daDung: boolean[] = []) {
  const kq = chamDoc(cau, nghe, { deThanh: true });
  const dung = kq.tieng.map((t, k) => t.dung || !!daDung[k]);
  const coChu = kq.tieng.map((t) => !!chuanHoa(t.goc)[0]);
  const soChu = coChu.filter(Boolean).length;
  const soDung = dung.filter((d, k) => d && coChu[k]).length;
  const tuSai = [...new Set(kq.tieng.filter((_, k) => coChu[k] && !dung[k]).map((t) => chuanHoa(t.goc)[0]))];
  return { dung, soChu, soDung, tuSai, qua: quaDoc(soChu, soDung) };
}

// Bậc 1: câu 6–7 tiếng, có vần khó (uyên, uyêt, uân, oac, uya…).
const CAU_DOC_2 = [
  'Hoa huệ nở trắng cả vườn.',
  'Tàu thuỷ chạy êm trên biển xanh.',
  'Mùa xuân, cây đào nở hoa.',
  'Bé kể chuyện cho bà nghe.',
  'Chim khuyên hót líu lo trên cành.',
  'Bé khoẻ nên đi học đều.',
  'Trời lạnh, bé mặc áo khoác.',
  'Bông tuyết trắng rơi nhè nhẹ.',
  'Chú thuỷ thủ lái tàu ra biển.',
  'Tối nào em cũng đọc truyện tranh.',
  'Các anh chơi bóng chuyền ở sân.',
  'Đoàn tàu chạy qua cánh đồng.',
  'Đêm khuya, cả nhà đã ngủ say.',
  'Nhà ảo thuật biến ra con thỏ.',
  'Bà bóc khoai cho cả nhà ăn.',
  'Mẹ tưới cây hoa trước nhà.',
  'Sân trường có hoa nở rất đẹp.',
  'Bố chở cả nhà đi xem hoa.',
  'Chim sẻ hót vang trên mái nhà.',
  'Em chúc bà luôn vui khoẻ.',
  'Mùa đông, tuyết rơi trắng cả núi.',
  'Cô giáo khen bé học rất ngoan.',
  'Chiếc thuyền nhỏ trôi trên mặt hồ.',
  'Ông mua cho bé một quả bóng.',
  'Bé ngồi xem hoạt hình với em.',
  'Đêm khuya, trăng sáng cả sân nhà.',
  'Mùa xuân, chim én bay về.',
  'Bé uống nước cam cho khoẻ.',
  'Hai bạn nắm tay nhau đi học.',
  'Chú thuỷ thủ vẫy tay chào bé.',
];
// Bậc 2: câu dài 8–10 tiếng hoặc hai câu, nhiều vần khó trong một câu.
const CAU_DOC_3 = [
  'Mùa xuân về, cây cối đâm chồi nảy lộc.',
  'Bé và bố ngồi thuyền, ngắm hoa sen nở.',
  'Chim khuyên nhỏ xíu, hót líu lo suốt ngày.',
  'Mẹ mua xoài, khoai và hoa huệ ở chợ.',
  'Trăng khuyết treo trên cao. Sao lấp lánh.',
  'Nhà bé ở tầng năm của toà nhà cao.',
  'Bà vui khoẻ, ngày nào cũng tập thể dục.',
  'Chong chóng quay tít, gió thổi vù vù.',
  'Sau cơn mưa, cầu vồng hiện ra thật đẹp.',
  'Tàu thuỷ kéo còi, rời cảng lúc sáng sớm.',
  'Đêm đã khuya mà bà vẫn ngồi khâu áo.',
  'Bé ngoan ngoãn chào ông bà rồi mới đi học.',
  'Chú mèo nhỏ leo lên cây xoài trước nhà.',
  'Cả lớp xếp hàng ngay ngắn, chào cờ đầu tuần.',
  'Nhờ chăm luyện tập, bé đọc to và rõ ràng.',
  'Hoa huệ nở trắng, toả hương thơm khắp nhà.',
  'Sáng sớm, bé cùng ông đi dạo quanh hồ.',
  'Mùa đông, bé mặc áo khoác và đội mũ len.',
  'Bé vẽ một chiếc thuyền đang chạy trên biển.',
  'Ông trồng cây xoài, bà trồng cây hoa hồng.',
  'Cô giáo dặn cả lớp rửa tay trước khi ăn.',
  'Trời mưa to. Bé ở nhà đọc truyện.',
  'Tết đến, nhà nhà cắm hoa đào rất đẹp.',
  'Chú bộ đội ngày đêm canh giữ biển đảo.',
  'Em giúp mẹ nhặt rau, bày bát đũa.',
  'Con tàu thuỷ to lớn chở nhiều hàng hoá.',
  'Đêm khuya, mọi người đã ngủ, chỉ còn trăng sáng.',
  'Bà khoe với cả nhà vườn xoài đã ra hoa.',
  'Sau giờ học, em cùng các bạn chơi bóng chuyền.',
  'Gió thổi nhẹ, hàng cây ven đường đung đưa.',
];

// Bậc Khó mới: câu dài 11–13 tiếng, hai vế, chỉ dùng từ thông dụng (máy nhận giọng nghe rõ), có vần khó.
const CAU_DOC_4 = [
  'Sáng nào bé cũng dậy sớm, đánh răng rồi mới ăn sáng.',
  'Mùa xuân về, hoa đào nở, chim én bay về làm tổ.',
  'Bé ngồi trên thuyền cùng bố, ngắm mặt trời lặn trên sông.',
  'Tối nay, bà kể cho bé nghe một câu chuyện rất hay.',
  'Chú thuỷ thủ lái tàu thuỷ ra biển lớn từ sáng sớm.',
  'Mẹ mua cho bé một chiếc áo khoác mới để mặc mùa đông.',
  'Trên cành cây, chim khuyên hót líu lo, nghe thật vui tai.',
  'Cả nhà em cùng nhau ăn cơm, nói chuyện rất vui vẻ.',
  'Đêm đã khuya, cả nhà đã ngủ, chỉ còn trăng sáng ngoài sân.',
  'Bé chăm học, chăm làm nên được cô giáo khen ngoan.',
  'Ông trồng cây xoài trước nhà, năm nay cây đã có quả.',
  'Sau giờ học, các bạn chơi bóng chuyền ở sân trường.',
  'Em thích đọc truyện tranh, nhất là truyện về các con vật.',
  'Trời lạnh, mẹ dặn bé mặc áo ấm và đội mũ len.',
  'Hoa huệ nở trắng trong vườn, mùi thơm bay khắp nhà.',
  'Chủ nhật, bố chở cả nhà đi chơi công viên gần nhà.',
  'Bé giúp mẹ quét nhà, lau bàn và tưới cây ngoài sân.',
  'Đoàn tàu dài chạy qua cánh đồng lúa xanh rồi kéo còi vang.',
  'Bông tuyết trắng rơi nhẹ, phủ kín mái nhà và con đường.',
  'Trong giờ học toán, em đếm que tính thật nhanh và đúng.',
  'Mèo con nằm ngủ bên bếp, cái đuôi cuộn tròn trông rất xinh.',
  'Bé và em gái cùng xem phim hoạt hình vào tối thứ bảy.',
  'Gió thổi nhẹ, những chiếc lá vàng rơi xuống sân trường.',
  'Mỗi ngày, em đều đọc sách và luyện viết chữ thật đẹp.',
  'Bà mua cho bé một quả xoài chín và hai củ khoai nướng.',
  'Bạn Tuấn khoẻ mạnh vì ngày nào cũng tập thể dục buổi sáng.',
];

function raBeDoc(bac: Bac): CauBeDoc[] {
  // Bậc 1 = câu 6–7 tiếng (bậc Vừa cũ); bậc 2 = câu 8–10 tiếng (bậc Khó cũ); bậc 3 = câu 11–13 tiếng, hai vế.
  const kho = bac === 1 ? CAU_DOC_2 : bac === 2 ? CAU_DOC_3 : CAU_DOC_4;
  return tron(kho).slice(0, 5).map((c) => ({
    loai: 'be-doc',
    maCau: `be-doc:${c}`,
    cau: c,
    de: 'Con bấm micro rồi đọc to câu này cho Hổ nghe nhé.',
    goiY: [
      bac >= 2 ? 'Câu hơi dài: con đọc từng cụm, nghỉ ở dấu phẩy nhé.' : 'Con đọc chậm, rõ từng tiếng nhé.',
      'Bấm loa nghe Hổ đọc mẫu, rồi con đọc theo.',
    ],
    khen: 'Con đọc to và rõ lắm! Hổ nghe được hết rồi.',
  }));
}

/* ─────────── 6. Nghe – viết ─────────── */

export type CauNgheViet = CauChung & {
  loai: 'nghe-viet';
  truoc: string;
  sau: string;
  dung: string;
  chon: string[];
  am: string;
  cauDu: string;
};

type Viet = [truoc: string, sau: string, dung: string, sai: string[], am: string, van: string, thanh: Thanh, nghia: string];

// Mọi lựa chọn nhiễu đều là từ có nghĩa, quen với bé, nhưng đặt vào câu thì sai nghĩa.
// Bậc 1: r/d/gi (nhiều khi 3 lựa chọn đều là từ thật), ch/tr, s/x ở tiếng có vần khó hơn.
const VIET_2: Viet[] = [
  ['Mẹ', 'cá cho bữa trưa.', 'rán', ['dán', 'gián'], 'r', 'an', 'sắc', 'Rán cá viết bằng r.'],
  ['Em', 'tem lên phong bì.', 'dán', ['rán', 'gián'], 'd', 'an', 'sắc', 'Dán tem viết bằng d.'],
  ['Con', 'bò trong góc bếp.', 'gián', ['dán', 'rán'], 'gi', 'an', 'sắc', 'Con gián viết bằng gi.'],
  ['Mẹ cắt rau bằng con', '.', 'dao', ['giao', 'rao'], 'd', 'ao', '', 'Con dao viết bằng d.'],
  ['Cô giáo', 'bài tập cho cả lớp.', 'giao', ['dao', 'rao'], 'gi', 'ao', '', 'Giao bài viết bằng gi.'],
  ['Em bé có làn', 'trắng hồng.', 'da', ['ra', 'gia'], 'd', 'a', '', 'Làn da viết bằng d.'],
  ['Bé chạy', 'sân chơi.', 'ra', ['da', 'gia'], 'r', 'a', '', 'Đi ra viết bằng r.'],
  ['Cả', 'đình em đi chơi công viên.', 'gia', ['da', 'ra'], 'gi', 'a', '', 'Gia đình viết bằng gi.'],
  ['Bé hỏi mẹ: Cái', 'đây ạ?', 'gì', ['dì'], 'gi', 'i', 'huyền', 'Cái gì viết bằng gi.'],
  ['Mẹ đưa em sang thăm', 'út.', 'dì', ['gì'], 'd', 'i', 'huyền', 'Dì út viết bằng d.'],
  ['Mẹ mua một chai', 'ăn.', 'dầu', ['rầu'], 'd', 'âu', 'huyền', 'Dầu ăn viết bằng d.'],
  ['Cây có', 'bám sâu trong đất.', 'rễ', ['dễ'], 'r', 'ê', 'ngã', 'Rễ cây viết bằng r.'],
  ['Bài toán này rất', '.', 'dễ', ['rễ'], 'd', 'ê', 'ngã', 'Dễ dàng viết bằng d.'],
  ['Bé nhảy', 'với các bạn.', 'dây', ['giây'], 'd', 'ây', '', 'Nhảy dây viết bằng d.'],
  ['Đồng hồ kêu tích tắc từng', '.', 'giây', ['dây'], 'gi', 'ây', '', 'Từng giây viết bằng gi.'],
  ['Sân trường khô', 'sau cơn mưa.', 'ráo', ['giáo'], 'r', 'ao', 'sắc', 'Khô ráo viết bằng r.'],
  ['Cô', 'dạy em tập viết.', 'giáo', ['ráo'], 'gi', 'ao', 'sắc', 'Cô giáo viết bằng gi.'],
  ['Bé', 'bút chì để viết bài.', 'dùng', ['rùng'], 'd', 'ung', 'huyền', 'Dùng bút viết bằng d.'],
  ['Trời lạnh, bé', 'mình.', 'rùng', ['dùng'], 'r', 'ung', 'huyền', 'Rùng mình viết bằng r.'],
  ['Ngày Tết, bà gói bánh chưng và làm', 'chả.', 'giò', ['dò', 'rò'], 'gi', 'o', 'huyền', 'Giò chả viết bằng gi.'],
  ['Mẹ gọi, bé vâng', 'thật to.', 'dạ', ['rạ'], 'd', 'a', 'nặng', 'Vâng dạ viết bằng d.'],
  ['Em đọc', 'tranh.', 'truyện', ['chuyện', 'truyền'], 'tr', 'uyên', 'nặng', 'Truyện tranh viết bằng tr, dấu nặng.'],
  ['Bé', 'bóng cho bạn.', 'chuyền', ['chuyện', 'truyện'], 'ch', 'uyên', 'huyền', 'Chuyền bóng viết bằng ch, dấu huyền.'],
  ['Giọt', 'long lanh trên lá.', 'sương', ['xương', 'sườn'], 's', 'ương', '', 'Giọt sương viết bằng s.'],
  ['Con cá có nhiều', '.', 'xương', ['sương', 'xưởng'], 'x', 'ương', '', 'Xương cá viết bằng x.'],
  ['Hôm nay là', 'nhật của bé.', 'sinh', ['xinh'], 's', 'inh', '', 'Sinh nhật viết bằng s.'],
  ['Bông hoa hồng thật', '.', 'xinh', ['sinh'], 'x', 'inh', '', 'Xinh xắn viết bằng x.'],
  ['Ngôi nhà cũ đã', 'vẹo.', 'xiêu', ['siêu'], 'x', 'iêu', '', 'Xiêu vẹo viết bằng x.'],
  ['Bé thích xem phim', 'nhân.', 'siêu', ['xiêu'], 's', 'iêu', '', 'Siêu nhân viết bằng s.'],
  ['Bé', 'học nên được cô khen.', 'chăm', ['trăm'], 'ch', 'ăm', '', 'Chăm học viết bằng ch.'],
  ['Thư viện có một', 'quyển sách.', 'trăm', ['chăm'], 'tr', 'ăm', '', 'Một trăm viết bằng tr.'],
  ['Cây đào nảy', 'non.', 'chồi', ['trồi'], 'ch', 'ôi', 'huyền', 'Chồi non viết bằng ch.'],
  ['Chiếc áo cũ đã', 'rồi.', 'chật', ['trật'], 'ch', 'ât', 'nặng', 'Áo chật viết bằng ch.'],
];
// Bậc 2: 3 lựa chọn đều là từ thật, khác nhau ở âm đầu VÀ dấu thanh (trông/trồng, chạy/chảy, sách/xách/sạch…).
const VIET_3: Viet[] = [
  ['Chú bộ đội', 'gìn biển đảo.', 'giữ', ['dữ', 'dự'], 'gi', 'ư', 'ngã', 'Giữ gìn viết bằng gi, dấu ngã.'],
  ['Bố đào hố rồi', 'cây con xuống.', 'trồng', ['chồng', 'trông'], 'tr', 'ông', 'huyền', 'Trồng cây viết bằng tr, dấu huyền.'],
  ['Bé ở nhà', 'em giúp mẹ.', 'trông', ['chông', 'trồng'], 'tr', 'ông', '', 'Trông em viết bằng tr, không dấu.'],
  ['Đoàn tàu', 'qua cầu.', 'chạy', ['chảy', 'chày'], 'ch', 'ay', 'nặng', 'Tàu chạy viết bằng ch, dấu nặng.'],
  ['Nước suối', 'róc rách.', 'chảy', ['chạy', 'chày'], 'ch', 'ay', 'hỏi', 'Nước chảy viết bằng ch, dấu hỏi.'],
  ['Mẹ mua cho em quyển', 'mới.', 'sách', ['xách', 'sạch'], 's', 'ach', 'sắc', 'Quyển sách viết bằng s, dấu sắc.'],
  ['Bà', 'giỏ đi chợ.', 'xách', ['sách', 'sạch'], 'x', 'ach', 'sắc', 'Xách giỏ viết bằng x.'],
  ['Bé rửa tay cho', '.', 'sạch', ['sách', 'xách'], 's', 'ach', 'nặng', 'Sạch sẽ viết bằng s, dấu nặng.'],
  ['Ông có bộ', 'dài, trắng như cước.', 'râu', ['dâu', 'rầu'], 'r', 'âu', '', 'Bộ râu viết bằng r.'],
  ['Vườn nhà bà trồng', 'tây.', 'dâu', ['râu', 'dầu'], 'd', 'âu', '', 'Quả dâu tây viết bằng d, không dấu.'],
  ['Lan', 'bạn cùng đến lớp.', 'rủ', ['dù', 'rũ'], 'r', 'u', 'hỏi', 'Rủ bạn viết bằng r, dấu hỏi.'],
  ['Con', 'bay lượn buổi tối.', 'dơi', ['rơi', 'dời'], 'd', 'ơi', '', 'Con dơi viết bằng d.'],
  ['Lá vàng', 'xuống sân.', 'rơi', ['dơi', 'rời'], 'r', 'ơi', '', 'Lá rơi viết bằng r, không dấu.'],
  ['Bé', 'tay xin phát biểu.', 'giơ', ['dơ', 'giờ'], 'gi', 'ơ', '', 'Giơ tay viết bằng gi, không dấu.'],
  ['Bà nấu nồi', 'đỗ đen.', 'chè', ['trẻ', 'chẻ'], 'ch', 'e', 'huyền', 'Chè đỗ đen viết bằng ch, dấu huyền.'],
  ['Ông ngồi uống', 'với bạn.', 'trà', ['chà', 'tra'], 'tr', 'a', 'huyền', 'Ấm trà viết bằng tr, dấu huyền.'],
  ['Bé học đếm', 'từ một đến mười.', 'số', ['sổ', 'xổ'], 's', 'ô', 'sắc', 'Con số viết bằng s, dấu sắc.'],
  ['Mẹ ghi tiền chợ vào', '.', 'sổ', ['số', 'xổ'], 's', 'ô', 'hỏi', 'Quyển sổ viết bằng s, dấu hỏi.'],
  ['Đêm nay trời nhiều', '.', 'sao', ['xào', 'sào'], 's', 'ao', '', 'Ngôi sao viết bằng s, không dấu.'],
  ['Mẹ nhặt', 'đỗ để xào.', 'giá', ['rá', 'dạ'], 'gi', 'a', 'sắc', 'Giá đỗ viết bằng gi, dấu sắc.'],
  ['Bà vo gạo trong cái', '.', 'rá', ['giá', 'rạ'], 'r', 'a', 'sắc', 'Cái rá viết bằng r, dấu sắc.'],
  ['Bé ăn quả', 'rất ngọt.', 'dứa', ['rửa', 'giữa'], 'd', 'ưa', 'sắc', 'Quả dứa viết bằng d, dấu sắc.'],
  ['Bé ngồi', 'bố và mẹ.', 'giữa', ['dứa', 'rửa'], 'gi', 'ưa', 'ngã', 'Ở giữa viết bằng gi, dấu ngã.'],
  ['Bé', 'rau giúp mẹ.', 'rửa', ['dứa', 'giữa'], 'r', 'ưa', 'hỏi', 'Rửa rau viết bằng r, dấu hỏi.'],
  ['Con làm bài xong', '?', 'chưa', ['trưa', 'chừa'], 'ch', 'ưa', '', 'Xong chưa viết bằng ch, không dấu.'],
  ['Bố', 'bé đến trường bằng xe đạp.', 'chở', ['trở', 'chờ'], 'ch', 'ơ', 'hỏi', 'Chở bé viết bằng ch, dấu hỏi.'],
  ['Bé đứng', 'mẹ ở cổng trường.', 'chờ', ['chở', 'trở'], 'ch', 'ơ', 'huyền', 'Chờ mẹ viết bằng ch, dấu huyền.'],
  ['Mùa xuân, chim én', 'về.', 'trở', ['chở', 'chờ'], 'tr', 'ơ', 'hỏi', 'Trở về viết bằng tr, dấu hỏi.'],
  ['Được đi chơi, bé vui', '.', 'sướng', ['sương', 'xương'], 's', 'ương', 'sắc', 'Vui sướng viết bằng s, dấu sắc.'],
  ['Bé gấp', 'thành chiếc thuyền.', 'giấy', ['dây', 'giây'], 'gi', 'ây', 'sắc', 'Tờ giấy viết bằng gi, dấu sắc.'],
];

// Bậc Khó mới: 4 lựa chọn đều là từ thật, gần giống nhau ở âm đầu, dấu thanh và cả vần (trồng/trông/chồng/chông…).
const VIET_4: Viet[] = [
  ['Bố đào hố rồi', 'cây con xuống.', 'trồng', ['chồng', 'trông', 'chông'], 'tr', 'ông', 'huyền', 'Trồng cây viết bằng tr, dấu huyền.'],
  ['Bé ở nhà', 'em giúp mẹ.', 'trông', ['chông', 'trồng', 'chồng'], 'tr', 'ông', '', 'Trông em viết bằng tr, không dấu.'],
  ['Đoàn tàu', 'qua cầu.', 'chạy', ['chảy', 'chày', 'chấy'], 'ch', 'ay', 'nặng', 'Tàu chạy viết bằng ch, dấu nặng.'],
  ['Nước suối', 'róc rách.', 'chảy', ['chạy', 'chày', 'chấy'], 'ch', 'ay', 'hỏi', 'Nước chảy viết bằng ch, dấu hỏi.'],
  ['Mẹ mua cho em quyển', 'mới.', 'sách', ['xách', 'sạch', 'sánh'], 's', 'ach', 'sắc', 'Quyển sách viết bằng s, dấu sắc.'],
  ['Bà', 'giỏ đi chợ.', 'xách', ['sách', 'sạch', 'xanh'], 'x', 'ach', 'sắc', 'Xách giỏ viết bằng x, dấu sắc.'],
  ['Bé rửa tay cho', '.', 'sạch', ['sách', 'xách', 'sạn'], 's', 'ach', 'nặng', 'Sạch sẽ viết bằng s, dấu nặng.'],
  ['Bà đựng rau trong cái', '.', 'rổ', ['dỗ', 'giỗ', 'rộ'], 'r', 'ô', 'hỏi', 'Cái rổ viết bằng r, dấu hỏi.'],
  ['Chị', 'em bé nín khóc.', 'dỗ', ['rổ', 'giỗ', 'giỏ'], 'd', 'ô', 'ngã', 'Dỗ em viết bằng d, dấu ngã.'],
  ['Đã đến', 'đi ngủ rồi.', 'giờ', ['giơ', 'giở', 'dơ'], 'gi', 'ơ', 'huyền', 'Giờ ngủ viết bằng gi, dấu huyền.'],
  ['Bé', 'tay xin phát biểu.', 'giơ', ['giờ', 'giở', 'dơ'], 'gi', 'ơ', '', 'Giơ tay viết bằng gi, không dấu.'],
  ['Em', 'vở ra viết bài.', 'giở', ['giờ', 'giơ', 'dở'], 'gi', 'ơ', 'hỏi', 'Giở vở viết bằng gi, dấu hỏi.'],
  ['Bé nằm ngủ trên', '.', 'giường', ['giương', 'rương', 'gương'], 'gi', 'ương', 'huyền', 'Cái giường viết bằng gi, dấu huyền.'],
  ['Giọt', 'long lanh trên lá.', 'sương', ['xương', 'sườn', 'xưởng'], 's', 'ương', '', 'Giọt sương viết bằng s, không dấu.'],
  ['Con cá có nhiều', '.', 'xương', ['sương', 'xưởng', 'sướng'], 'x', 'ương', '', 'Xương cá viết bằng x, không dấu.'],
  ['Em đọc', 'tranh.', 'truyện', ['chuyện', 'truyền', 'chuyền'], 'tr', 'uyên', 'nặng', 'Truyện tranh viết bằng tr, dấu nặng.'],
  ['Bé', 'bóng cho bạn.', 'chuyền', ['chuyện', 'truyện', 'chuyến'], 'ch', 'uyên', 'huyền', 'Chuyền bóng viết bằng ch, dấu huyền.'],
  ['Các bạn ngồi nói', 'vui vẻ.', 'chuyện', ['truyện', 'chuyền', 'truyền'], 'ch', 'uyên', 'nặng', 'Nói chuyện viết bằng ch, dấu nặng.'],
  ['Đàn', 'ăn cỏ ngoài đồng.', 'trâu', ['châu', 'trầu', 'chấu'], 'tr', 'âu', '', 'Con trâu viết bằng tr, không dấu.'],
  ['Bé ngồi dưới bụi', '.', 'tre', ['che', 'trẻ', 'chè'], 'tr', 'e', '', 'Cây tre viết bằng tr, không dấu.'],
  ['Bà nấu nồi', 'đỗ đen.', 'chè', ['tre', 'trẻ', 'chẻ'], 'ch', 'e', 'huyền', 'Chè đỗ đen viết bằng ch, dấu huyền.'],
  ['Đêm nay trời nhiều', '.', 'sao', ['xào', 'sào', 'xáo'], 's', 'ao', '', 'Ngôi sao viết bằng s, không dấu.'],
  ['Mẹ', 'rau muống cho bữa tối.', 'xào', ['sao', 'sào', 'sáo'], 'x', 'ao', 'huyền', 'Xào rau viết bằng x, dấu huyền.'],
  ['Chú bé thổi', 'trên lưng trâu.', 'sáo', ['xáo', 'sào', 'xào'], 's', 'ao', 'sắc', 'Thổi sáo viết bằng s, dấu sắc.'],
  ['Mẹ', 'cá cho bữa trưa.', 'rán', ['dán', 'gián', 'giàn'], 'r', 'an', 'sắc', 'Rán cá viết bằng r, dấu sắc.'],
  ['Em', 'tem lên phong bì.', 'dán', ['rán', 'gián', 'giàn'], 'd', 'an', 'sắc', 'Dán tem viết bằng d, dấu sắc.'],
  ['Bé ngồi', 'bố và mẹ.', 'giữa', ['dứa', 'rửa', 'dừa'], 'gi', 'ưa', 'ngã', 'Ở giữa viết bằng gi, dấu ngã.'],
  ['Bé', 'rau giúp mẹ.', 'rửa', ['dứa', 'giữa', 'dừa'], 'r', 'ưa', 'hỏi', 'Rửa rau viết bằng r, dấu hỏi.'],
  ['Bố', 'bé đến trường bằng xe đạp.', 'chở', ['trở', 'chờ', 'chớ'], 'ch', 'ơ', 'hỏi', 'Chở bé viết bằng ch, dấu hỏi.'],
  ['Bé đứng', 'mẹ ở cổng trường.', 'chờ', ['chở', 'trở', 'chớ'], 'ch', 'ơ', 'huyền', 'Chờ mẹ viết bằng ch, dấu huyền.'],
  ['Mùa xuân, chim én', 'về.', 'trở', ['chở', 'chờ', 'trợ'], 'tr', 'ơ', 'hỏi', 'Trở về viết bằng tr, dấu hỏi.'],
  ['Bé gấp', 'thành chiếc thuyền.', 'giấy', ['dây', 'giây', 'dậy'], 'gi', 'ây', 'sắc', 'Tờ giấy viết bằng gi, dấu sắc.'],
  ['Bé nhảy', 'với các bạn.', 'dây', ['giây', 'giấy', 'dậy'], 'd', 'ây', '', 'Nhảy dây viết bằng d, không dấu.'],
  ['Sáng nào bé cũng', 'sớm.', 'dậy', ['dạy', 'giấy', 'dây'], 'd', 'ây', 'nặng', 'Thức dậy viết bằng d, dấu nặng.'],
  ['Cô giáo', 'em tập viết.', 'dạy', ['dậy', 'dày', 'dãy'], 'd', 'ay', 'nặng', 'Dạy học viết bằng d, dấu nặng.'],
  ['Bé học đếm', 'từ một đến mười.', 'số', ['sổ', 'xổ', 'xô'], 's', 'ô', 'sắc', 'Con số viết bằng s, dấu sắc.'],
  ['Mẹ ghi tiền chợ vào', '.', 'sổ', ['số', 'xổ', 'xô'], 's', 'ô', 'hỏi', 'Quyển sổ viết bằng s, dấu hỏi.'],
  ['Bé xách', 'nước tưới cây.', 'xô', ['số', 'sổ', 'xổ'], 'x', 'ô', '', 'Cái xô viết bằng x, không dấu.'],
  ['Ông có bộ', 'dài, trắng như cước.', 'râu', ['dâu', 'rầu', 'dầu'], 'r', 'âu', '', 'Bộ râu viết bằng r, không dấu.'],
  ['Mẹ mua một chai', 'ăn.', 'dầu', ['rầu', 'dâu', 'râu'], 'd', 'âu', 'huyền', 'Dầu ăn viết bằng d, dấu huyền.'],
  ['Lá vàng', 'xuống sân.', 'rơi', ['dơi', 'rời', 'dời'], 'r', 'ơi', '', 'Lá rơi viết bằng r, không dấu.'],
  ['Đêm rằm,', 'tròn và sáng.', 'trăng', ['chăng', 'trắng', 'chăn'], 'tr', 'ăng', '', 'Ông trăng viết bằng tr, không dấu.'],
  ['Bé đắp', 'ấm khi ngủ.', 'chăn', ['trăn', 'chăng', 'trăng'], 'ch', 'ăn', '', 'Cái chăn viết bằng ch, không dấu.'],
  ['Em vẽ một bức', 'thật đẹp.', 'tranh', ['chanh', 'tránh', 'trang'], 'tr', 'anh', '', 'Bức tranh viết bằng tr, không dấu.'],
];

function raNgheViet(bac: Bac): CauNgheViet[] {
  // Bậc 1 = r/d/gi, 2–3 lựa chọn (bậc Vừa cũ); bậc 2 = 3 lựa chọn khác âm đầu và dấu (bậc Khó cũ); bậc 3 = 4 lựa chọn.
  const kho = bac === 1 ? VIET_2 : bac === 2 ? VIET_3 : VIET_4;
  return tron(kho).slice(0, 5).map(([truoc, sau, dung, sai, am, van, thanh, nghia]) => {
    const cauDu = `${truoc ? `${truoc} ` : ''}${dung}${/^[.?!]$/.test(sau) ? '' : ' '}${sau}`;
    const dv = danhVan(am, van, thanh, dung.toLowerCase());
    return {
      loai: 'nghe-viet',
      maCau: `nghe-viet:${cauDu}`,
      truoc, sau, dung, am, cauDu,
      chon: tron([dung, ...sai.slice(0, bac === 3 ? 3 : 2)]),
      de: `Nghe Hổ đọc: ${cauDu} Con chọn tiếng đúng để viết vào ô li.`,
      goiY: [
        bac >= 2 ? `Hổ đọc chậm nhé: ${dv}. Nghe kĩ cả âm đầu và dấu thanh.` : `Hổ đọc chậm nhé: ${dv}. Nhìn kĩ âm đầu.`,
        nghia,
      ],
      khen: bac >= 2 && thanh
        ? `Đúng rồi! ${dung[0].toUpperCase()}${dung.slice(1)} viết bằng âm đầu ${am}, dấu ${thanh}.`
        : `Đúng rồi! ${dung[0].toUpperCase()}${dung.slice(1)} viết bằng âm đầu ${am}.`,
    };
  });
}

/* ─────────── 7. Cổng chính tả ─────────── */

export type Cong = { chu: string; cho: string[]; hep: boolean };
export type TiengCong = { tieng: string; dau: string; con: string; hep: boolean; anh?: string };
export type CauCong = CauChung & {
  loai: 'cong-chinh-ta';
  cong: [Cong, Cong];
  tieng: TiengCong[];
  /** Bậc Khó: ẩn các chữ i, e, ê… ghi trên cổng cho tới khi bé sai lần đầu. */
  anCho?: boolean;
};

const HEP = ['i', 'e', 'ê'];
type MaCap = 'ck' | 'g' | 'ng';
type Cap = { hep: string; rong: string; tu: [string, string?][] };
const CAP: Record<MaCap, Cap> = {
  ck: {
    hep: 'k', rong: 'c',
    tu: [['cá', 'am-van:cá'], ['cò', 'am-van:cò'], ['cua', 'am-van:cua'], ['cờ', 'am-van:cờ'], ['cam', 'am-van:cam'], ['cỏ', 'am-van:cỏ'],
      ['cơm', 'am-van:cơm'], ['cầu', 'am-van:cầu'], ['cột', 'am-van:cột'], ['còi', 'am-van:còi'], ['cáo', 'dong-vat:fox'], ['cốc', 'do-trong-nha:cup'],
      ['kéo', 'am-van:kéo'], ['kiến', 'am-van:kiến'], ['kìm', 'am-van:kìm'], ['kính', 'am-van:kính'], ['kẻ'], ['kem'],
      ['kênh', 'am-van:kênh'], ['kể', 'am-van:kể'], ['kẹo', 'do-an:candy'], ['kìa']],
  },
  g: {
    hep: 'gh', rong: 'g',
    tu: [['gà', 'am-van:gà'], ['gấu', 'am-van:gấu'], ['gạo', 'am-van:gạo'], ['gừng', 'am-van:gừng'], ['gương', 'am-van:gương'],
      ['gói', 'am-van:gói'], ['gõ', 'am-van:gõ'], ['gấc', 'am-van:gấc'], ['gạch', 'am-van:gạch'], ['gỗ'],
      ['ghẹ', 'am-van:ghẹ'], ['ghế', 'do-trong-nha:chair'], ['ghi'], ['ghép'], ['ghim'], ['ghé'], ['ghềnh']],
  },
  ng: {
    hep: 'ngh', rong: 'ng',
    tu: [['ngựa', 'am-van:ngựa'], ['ngan', 'am-van:ngan'], ['ngô'], ['ngủ'], ['ngõ'], ['ngọt'], ['ngày'], ['ngửi'], ['ngón'],
      ['nghé'], ['nghỉ'], ['nghe'], ['nghệ'], ['nghĩ'], ['nghiêng'], ['nghề'], ['nghìn']],
  },
};

function tachDau(tieng: string, cap: Cap): TiengCong {
  const dai = tieng.startsWith(cap.hep) ? cap.hep : cap.rong;
  const con = tieng.slice(dai.length);
  const hep = HEP.includes(boThanh(con)[0]);
  return { tieng, dau: dai, con, hep };
}

function raCong(bac: Bac): CauCong[] {
  // Bậc 1: trộn c/k, g/gh, ng/ngh, 3 tiếng. Bậc 2: trộn, 4 tiếng, ưu tiên iê/ê (kiến, nghiêng, ghềnh).
  // Bậc 3: trộn, 5 tiếng, cổng không ghi sẵn i, e, ê (bé tự nhớ luật; sai một lần mới hiện).
  const ba: MaCap[] = ['ck', 'g', 'ng'];
  const thuTu: MaCap[] = tron([...ba, ...tron(ba).slice(0, 2)]);
  const soTieng = bac === 1 ? 3 : bac === 2 ? 4 : 5;
  const daCo = new Set<string>();
  return thuTu.map((ma) => {
    const cap = CAP[ma];
    const moi = cap.tu.map(([t, a]) => ({ ...tachDau(t, cap), anh: a })).filter((x) => !daCo.has(x.tieng));
    const hep = tron(moi.filter((x) => x.hep));
    const rong = tron(moi.filter((x) => !x.hep));
    if (bac >= 2) hep.sort((a, b) => Number(boThanh(b.con).startsWith('iê') || boThanh(b.con).startsWith('ê')) - Number(boThanh(a.con).startsWith('iê') || boThanh(a.con).startsWith('ê')));
    const nHep = Math.min(hep.length, soTieng === 3 ? lay([1, 2]) : soTieng === 4 ? 2 : lay([2, 3]));
    const tieng = tron([...hep.slice(0, nHep), ...rong.slice(0, soTieng - nHep)]);
    tieng.forEach((x) => daCo.add(x.tieng));
    const cong: [Cong, Cong] = [
      { chu: cap.hep, cho: HEP, hep: true },
      { chu: cap.rong, cho: ['a', 'o', 'ô', 'ơ', 'u', 'ư'], hep: false },
    ];
    return {
      loai: 'cong-chinh-ta',
      maCau: `cong:${tieng.map((x) => x.tieng).sort().join(',')}`,
      cong,
      tieng,
      anCho: bac === 3 || undefined,
      de: `Dẫn các tiếng qua đúng cổng nhé: ${tieng.map((x) => x.tieng).join(', ')}.`,
      goiY: [
        'Nhìn chữ cái đứng ngay sau âm đầu.',
        `Cổng ${cap.hep} chỉ cho i, e, ê đi qua. Các chữ khác đi cổng ${cap.rong}.`,
      ],
      khen: `Giỏi quá! Trước i, e, ê con viết ${cap.hep}; trước các chữ khác con viết ${cap.rong}.`,
    };
  });
}

/* ─────────── chung ─────────── */

export type Cau = CauGhep | CauCauCa | CauNgheVan | CauDocDoan | CauBeDoc | CauNgheViet | CauCong;

export function raCau(ma: string, bac: Bac = 1): Cau[] {
  switch (ma as MaMan) {
    case 'ghep-van': return raGhep(bac);
    case 'cau-ca': return raCauCa(bac);
    case 'nghe-van': return raNgheVan(bac);
    case 'doc-doan': return raDocDoan(bac);
    case 'be-doc': return raBeDoc(bac);
    case 'nghe-viet': return raNgheViet(bac);
    case 'cong-chinh-ta': return raCong(bac);
    default: return [];
  }
}
