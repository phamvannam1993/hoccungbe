// "Vần khó và đọc hiểu" — Tiếng Việt 1 kỳ 2 (Kết nối tri thức), phần 1: vần khó đầu kỳ, đọc, chính tả.
// Bảy màn, mỗi màn 5 câu. Câu sinh ngẫu nhiên lúc bé bấm vào màn (chỉ chạy ở trình duyệt).

import type { CauChung, ThongTinMan } from '../_khung/KhungTroChoi';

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
  | 'huou' | 'chim' | 'chimXanh' | 'hue' | 'tuyet' | 'dienThoai';

export type Tranh = { ma: string; ten: string; van: string[]; anh?: string; svg: MaSvg };

export const TRANH: Record<string, Tranh> = {
  hoa: { ma: 'hoa', ten: 'bông hoa', van: ['oa'], anh: 'thien-nhien:flower', svg: 'hoa' },
  loa: { ma: 'loa', ten: 'cái loa', van: ['oa'], svg: 'loa' },
  toa: { ma: 'toa', ten: 'toa tàu', van: ['oa'], anh: 'phuong-tien:train', svg: 'tau' },
  hoaSi: { ma: 'hoaSi', ten: 'hoạ sĩ', van: ['oa'], svg: 'hoaSi' },
  thuyen: { ma: 'thuyen', ten: 'con thuyền', van: ['uyên'], anh: 'phuong-tien:boat', svg: 'thuyen' },
  khuyen: { ma: 'khuyen', ten: 'chim khuyên', van: ['uyên'], svg: 'chimXanh' },
  tauThuy: { ma: 'tauThuy', ten: 'tàu thuỷ', van: ['uy'], anh: 'phuong-tien:ship', svg: 'tauThuy' },
  huyHieu: { ma: 'huyHieu', ten: 'huy hiệu', van: ['uy'], anh: 'phu-kien:badge', svg: 'huyHieu' },
  khoai: { ma: 'khoai', ten: 'củ khoai', van: ['oai'], anh: 'rau-cu:taro', svg: 'khoai' },
  xoai: { ma: 'xoai', ten: 'quả xoài', van: ['oai'], svg: 'xoai' },
  thoai: { ma: 'thoai', ten: 'điện thoại', van: ['oai'], svg: 'dienThoai' },
  aoKhoac: { ma: 'aoKhoac', ten: 'áo khoác', van: ['oac'], anh: 'quan-ao:jacket', svg: 'ao' },
  khuyet: { ma: 'khuyet', ten: 'trăng khuyết', van: ['uyêt'], anh: 'hinh-khoi:crescent', svg: 'trang' },
  tuyet: { ma: 'tuyet', ten: 'bông tuyết', van: ['uyêt'], svg: 'tuyet' },
  hoang: { ma: 'hoang', ten: 'con hoẵng', van: ['oăng'], anh: 'dong-vat:deer', svg: 'huou' },
  choe: { ma: 'choe', ten: 'chim chích choè', van: ['oe'], svg: 'chim' },
  hue: { ma: 'hue', ten: 'hoa huệ', van: ['oa', 'uê'], svg: 'hue' },
};

/* ─────────── 1. Ghép vần khó ─────────── */

export type CauGhep = CauChung & {
  loai: 'ghep-van';
  am: string;
  van: string;
  thanh: Thanh;
  tieng: string;
  chon: string[];
  tranh: Tranh;
  /** Cùng vần, đổi âm đầu: bé chạm để nghe (không bắt buộc). */
  doiAm: { am: string; tieng: string }[];
};

type Ghep = [am: string, van: string, thanh: Thanh, tieng: string, tranh: string, nhieu: string[], doiAm: [string, string][]];
const GHEP: Ghep[] = [
  ['h', 'oa', '', 'hoa', 'hoa', ['l', 't'], [['l', 'loa'], ['t', 'toa'], ['x', 'xoa']]],
  ['l', 'oa', '', 'loa', 'loa', ['h', 'x'], [['h', 'hoa'], ['t', 'toa'], ['kh', 'khoa']]],
  ['t', 'oa', '', 'toa', 'toa', ['h', 'kh'], [['h', 'hoa'], ['l', 'loa'], ['x', 'xoa']]],
  ['h', 'oa', 'nặng', 'hoạ', 'hoaSi', ['t', 'l'], [['t', 'toạ'], ['kh', 'khoá'], ['l', 'loà']]],
  ['th', 'uyên', 'huyền', 'thuyền', 'thuyen', ['kh', 'ch'], [['kh', 'khuyên'], ['ch', 'chuyền'], ['l', 'luyện']]],
  ['kh', 'uyên', '', 'khuyên', 'khuyen', ['th', 'ch'], [['th', 'thuyền'], ['ch', 'chuyền'], ['tr', 'truyện']]],
  ['th', 'uy', 'hỏi', 'thuỷ', 'tauThuy', ['h', 'kh'], [['h', 'huy'], ['kh', 'khuy'], ['t', 'tuỳ']]],
  ['h', 'uy', '', 'huy', 'huyHieu', ['th', 'l'], [['th', 'thuỷ'], ['kh', 'khuy'], ['l', 'luỹ']]],
  ['kh', 'oai', '', 'khoai', 'khoai', ['x', 'h'], [['x', 'xoài'], ['ng', 'ngoài'], ['l', 'loài']]],
  ['x', 'oai', 'huyền', 'xoài', 'xoai', ['kh', 'ng'], [['kh', 'khoai'], ['ng', 'ngoài'], ['th', 'thoại']]],
  ['th', 'oai', 'nặng', 'thoại', 'thoai', ['kh', 't'], [['kh', 'khoai'], ['x', 'xoài'], ['ng', 'ngoài']]],
  ['kh', 'uyêt', 'sắc', 'khuyết', 'khuyet', ['t', 'th'], [['t', 'tuyết'], ['d', 'duyệt'], ['ng', 'nguyệt']]],
  ['t', 'uyêt', 'sắc', 'tuyết', 'tuyet', ['kh', 'd'], [['kh', 'khuyết'], ['d', 'duyệt'], ['ng', 'nguyệt']]],
  ['ch', 'oe', 'huyền', 'choè', 'choe', ['x', 'kh'], [['x', 'xoè'], ['kh', 'khoẻ'], ['l', 'loè']]],
  ['h', 'uê', 'nặng', 'huệ', 'hue', ['th', 'x'], [['th', 'thuê'], ['x', 'xuê'], ['t', 'tuế']]],
  ['kh', 'oac', 'sắc', 'khoác', 'aoKhoac', ['h', 't'], [['h', 'hoác'], ['t', 'toác']]],
  ['h', 'oăng', 'ngã', 'hoẵng', 'hoang', ['l', 'th'], [['l', 'loằng'], ['ng', 'ngoằng']]],
];

function raGhep(): CauGhep[] {
  // Câu đầu luôn là "hoa" như bản vẽ; các câu sau khác vần nhau.
  const dau = GHEP[0];
  const daVan = new Set([dau[1]]);
  const con: Ghep[] = [];
  for (const g of tron(GHEP.slice(1))) {
    if (con.length >= 4) break;
    if (daVan.has(g[1])) continue;
    daVan.add(g[1]);
    con.push(g);
  }
  return [dau, ...con].map(([am, van, thanh, tieng, ma, nhieu, doi]) => {
    const tr = TRANH[ma];
    const dv = danhVan(am, van, thanh, tieng);
    return {
      loai: 'ghep-van',
      de: `Ghép tiếng “${tieng}” nhé: ${tr.ten}. Con chọn âm đầu.`,
      goiY: [
        `Đọc to tiếng ${tieng}, nghe xem tiếng bắt đầu bằng âm gì.`,
        `Nghe Hổ đánh vần: ${dv}.`,
      ],
      khen: `${dv[0].toUpperCase()}${dv.slice(1)}! Con ghép âm ${am} với vần ${van}${thanh ? `, thêm dấu ${thanh}` : ''}.`,
      am, van, thanh, tieng, tranh: tr,
      chon: tron([am, ...nhieu]),
      doiAm: doi.map(([a, t]) => ({ am: a, tieng: t })),
    };
  });
}

/* ─────────── 2. Câu cá vần khó ─────────── */

export type Ca = { tieng: string; van: string; dung: boolean };
export type CauCauCa = CauChung & { loai: 'cau-ca'; van: string; ca: Ca[] };

const TU_VAN: Record<string, string[]> = {
  oa: ['hoa', 'loa', 'toa', 'khoa', 'xoá', 'hoạ', 'toả'],
  oe: ['xoè', 'khoẻ', 'choè', 'loè', 'hoè', 'toé'],
  uy: ['thuỷ', 'huy', 'khuy', 'luỹ', 'tuỳ', 'huỷ'],
  uê: ['huệ', 'thuê', 'xuê', 'tuế', 'thuế'],
  uyên: ['thuyền', 'khuyên', 'chuyền', 'luyện', 'truyện', 'tuyên'],
  uyêt: ['tuyết', 'khuyết', 'duyệt', 'nguyệt'],
  oai: ['khoai', 'xoài', 'ngoài', 'thoại', 'loài'],
  oay: ['xoay', 'xoáy', 'loay', 'ngoáy', 'hoáy'],
  uân: ['xuân', 'tuần', 'huân', 'luận', 'thuận'],
  uât: ['thuật', 'luật', 'xuất', 'khuất', 'tuất'],
  oăn: ['xoăn', 'khoăn', 'ngoằn'],
  oang: ['hoang', 'khoang', 'loang', 'choàng', 'thoáng'],
  oan: ['toán', 'đoàn', 'ngoan', 'khoan', 'hoàn'],
};
/** Vần dễ nhầm với vần đang câu. */
const GAN: Record<string, string[]> = {
  oa: ['oe', 'uy', 'oai'],
  oe: ['oa', 'uê'],
  uy: ['uê', 'oa', 'uyên'],
  uê: ['uy', 'oe'],
  uyên: ['uyêt', 'uân', 'uy'],
  uyêt: ['uyên', 'uât'],
  oai: ['oay', 'oa'],
  oay: ['oai', 'oa'],
  uân: ['uât', 'uyên'],
  uât: ['uân', 'uyêt'],
  oăn: ['oang', 'oan'],
  oang: ['oăn', 'oan'],
};

function raCauCa(): CauCauCa[] {
  const ds = ['oa', ...tron(Object.keys(GAN).filter((v) => v !== 'oa')).slice(0, 4)];
  return ds.map((van) => {
    const dung = tron(TU_VAN[van]).slice(0, 3);
    const gan = GAN[van];
    const sai: Ca[] = [];
    let k = 0;
    const kho = gan.map((g) => tron(TU_VAN[g]));
    while (sai.length < 3 && k < 30) {
      const g = kho[k % kho.length];
      const t = g.shift();
      if (t) sai.push({ tieng: t, van: gan[k % gan.length], dung: false });
      k++;
    }
    const ca = tron([...dung.map((t) => ({ tieng: t, van, dung: true })), ...sai]);
    const mau = sai[0];
    return {
      loai: 'cau-ca',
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

function raNgheVan(): CauNgheVan[] {
  const moi = Object.values(TRANH);
  const cacVan = [...new Set(moi.flatMap((t) => t.van))].filter((v) => v !== 'uyên');
  const ds = ['uyên', ...tron(cacVan).slice(0, 4)];
  return ds.map((van) => {
    const dung = lay(moi.filter((t) => t.van.includes(van) && !(van === 'oa' && t.ma === 'hue')));
    const khac = tron(moi.filter((t) => !t.van.includes(van))).slice(0, 2);
    return {
      loai: 'nghe-van',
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
function tiengCoVan(ten: string, van: string): string {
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
const DOAN: Doan[] = [
  { doan: ['Nhà bà có vườn cam.', 'Cam chín vàng cả cành.'], hoi: 'Nhà bà có vườn gì?', dung: 'vườn cam', sai: ['vườn ổi', 'vườn chuối'], cauKhoa: 0, tuKhoa: 'vườn cam', anh: 'am-van:cam' },
  { doan: ['Bé Na có con mèo mướp.', 'Mèo hay nằm sưởi nắng bên hiên.'], hoi: 'Mèo hay nằm ở đâu?', dung: 'bên hiên', sai: ['trên cây', 'dưới gầm bàn'], cauKhoa: 1, tuKhoa: 'bên hiên', anh: 'am-van:mèo' },
  { doan: ['Chủ nhật, bố cho Hà đi sở thú.', 'Hà thích nhất chú khỉ.', 'Chú khỉ leo trèo rất giỏi.'], hoi: 'Hà thích nhất con gì?', dung: 'chú khỉ', sai: ['chú voi', 'chú hươu'], cauKhoa: 1, tuKhoa: 'chú khỉ', anh: 'dong-vat:monkey' },
  { doan: ['Mùa xuân đã về.', 'Cây đào trước ngõ nở hoa.', 'Hoa đào màu hồng.'], hoi: 'Hoa đào màu gì?', dung: 'màu hồng', sai: ['màu vàng', 'màu trắng'], cauKhoa: 2, tuKhoa: 'màu hồng', anh: 'thien-nhien:flower' },
  { doan: ['Ông ngoại có chiếc thuyền nhỏ.', 'Sáng sớm, ông chèo thuyền ra sông.'], hoi: 'Ông chèo thuyền ra đâu?', dung: 'ra sông', sai: ['ra biển', 'ra hồ'], cauKhoa: 1, tuKhoa: 'ra sông', anh: 'phuong-tien:boat' },
  { doan: ['Mẹ đi chợ mua khoai.', 'Tối đó, cả nhà ăn khoai nướng.'], hoi: 'Mẹ đi chợ mua gì?', dung: 'khoai', sai: ['xoài', 'cá'], cauKhoa: 0, tuKhoa: 'mua khoai', anh: 'rau-cu:taro' },
  { doan: ['Gà mẹ dẫn đàn con đi kiếm mồi.', 'Đàn gà con kêu chiếp chiếp.'], hoi: 'Ai dẫn đàn gà con đi kiếm mồi?', dung: 'gà mẹ', sai: ['vịt mẹ', 'mèo mẹ'], cauKhoa: 0, tuKhoa: 'Gà mẹ', anh: 'am-van:gà' },
  { doan: ['Trời mưa to.', 'Bé Lan mặc áo mưa đi học.'], hoi: 'Lan mặc gì đi học?', dung: 'áo mưa', sai: ['áo khoác', 'áo len'], cauKhoa: 1, tuKhoa: 'áo mưa', anh: 'quan-ao:raincoat' },
  { doan: ['Thỏ con có đôi tai dài.', 'Thỏ thích ăn cà rốt.'], hoi: 'Thỏ thích ăn gì?', dung: 'cà rốt', sai: ['cỏ khô', 'quả chuối'], cauKhoa: 1, tuKhoa: 'cà rốt', anh: 'am-van:thỏ' },
  { doan: ['Bố tặng Minh một quả bóng.', 'Chiều nào Minh cũng đá bóng với bạn.'], hoi: 'Bố tặng Minh cái gì?', dung: 'quả bóng', sai: ['con diều', 'quyển truyện'], cauKhoa: 0, tuKhoa: 'một quả bóng', anh: 'do-choi:ball' },
  { doan: ['Tết đến, nhà em gói bánh chưng.', 'Em giúp bà rửa lá dong.'], hoi: 'Em giúp bà làm gì?', dung: 'rửa lá dong', sai: ['nấu cơm', 'quét nhà'], cauKhoa: 1, tuKhoa: 'rửa lá dong', anh: 'thien-nhien:leaf' },
];

function raDocDoan(): CauDocDoan[] {
  return tron(DOAN).slice(0, 5).map((d) => ({
    loai: 'doc-doan',
    doan: d.doan,
    hoi: d.hoi,
    dap: tron([d.dung, ...d.sai]),
    dung: d.dung,
    cauKhoa: d.cauKhoa,
    tuKhoa: d.tuKhoa,
    anh: d.anh,
    de: `Con đọc đoạn văn rồi trả lời nhé: ${d.hoi}`,
    goiY: [
      'Đọc lại từng câu trong đoạn. Câu nào nói về điều Hổ hỏi?',
      `Đọc kĩ câu: ${d.doan[d.cauKhoa]}`,
    ],
    khen: `Đúng rồi: ${d.dung}! Con tìm thấy trong câu “${d.doan[d.cauKhoa]}”`,
  }));
}

/* ─────────── 5. Bé đọc, Hổ nghe ─────────── */

export type CauBeDoc = CauChung & { loai: 'be-doc'; cau: string };

const CAU_DOC = [
  'Bé ngồi trên thuyền.',
  'Hoa huệ nở trắng cả vườn.',
  'Mẹ mua cho bé quả xoài.',
  'Chú hoạ sĩ vẽ tranh.',
  'Bà cho bé củ khoai.',
  'Tàu thuỷ chạy trên biển.',
  'Mùa xuân, cây đào nở hoa.',
  'Bé kể chuyện cho bà nghe.',
  'Chim khuyên hót trên cành.',
  'Đêm nay trăng khuyết.',
  'Bé khoẻ nên đi học đều.',
  'Cả nhà đi tàu hoả.',
];

function raBeDoc(): CauBeDoc[] {
  return tron(CAU_DOC).slice(0, 5).map((c) => ({
    loai: 'be-doc',
    cau: c,
    de: 'Con bấm micro rồi đọc to câu này cho Hổ nghe nhé.',
    goiY: ['Con đọc chậm, rõ từng tiếng nhé.', 'Bấm loa nghe Hổ đọc mẫu, rồi con đọc theo.'],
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
const VIET_CH: Viet[] = [
  ['Mẹ đi', '.', 'chợ', ['trợ'], 'ch', 'ơ', 'nặng', 'Chợ là nơi mua bán, viết bằng ch.'],
  ['Đàn', 'ăn cỏ.', 'trâu', ['châu'], 'tr', 'âu', '', 'Con trâu kéo cày, viết bằng tr.'],
  ['Bé ăn quả', '.', 'chuối', ['truối'], 'ch', 'uôi', 'sắc', 'Quả chuối viết bằng ch.'],
  ['Bầu', 'trong xanh.', 'trời', ['chời'], 'tr', 'ơi', 'huyền', 'Bầu trời viết bằng tr.'],
  ['Bé ngồi dưới bụi', '.', 'tre', ['che'], 'tr', 'e', '', 'Cây tre viết bằng tr.'],
];
const VIET_SX: Viet[] = [
  ['Nhà bà ở gần bờ', '.', 'sông', ['xông'], 's', 'ông', '', 'Dòng sông viết bằng s.'],
  ['Bé ăn', 'gấc.', 'xôi', ['sôi'], 'x', 'ôi', '', 'Xôi gấc viết bằng x.'],
  ['Chim', 'hót trên cành.', 'sẻ', ['xẻ'], 's', 'e', 'hỏi', 'Chim sẻ viết bằng s.'],
  ['Bố đi', 'đạp.', 'xe', ['se'], 'x', 'e', '', 'Xe đạp viết bằng x.'],
  ['Con', 'ăn lá rau.', 'sâu', ['xâu'], 's', 'âu', '', 'Con sâu viết bằng s.'],
];
const VIET_RD: Viet[] = [
  ['Con', 'bò chậm.', 'rùa', ['dùa', 'giùa'], 'r', 'ua', 'huyền', 'Con rùa viết bằng r.'],
  ['Mẹ để rau vào', '.', 'rổ', ['dổ', 'giổ'], 'r', 'ô', 'hỏi', 'Cái rổ viết bằng r.'],
  ['', 'thổi mát rượi.', 'Gió', ['Dó', 'Ró'], 'gi', 'o', 'sắc', 'Gió thổi viết bằng gi.'],
  ['Con', 'ăn cỏ.', 'dê', ['rê', 'giê'], 'd', 'ê', '', 'Con dê viết bằng d.'],
  ['Bé', 'tay trước khi ăn.', 'rửa', ['dửa', 'giửa'], 'r', 'ưa', 'hỏi', 'Rửa tay viết bằng r.'],
  ['Bà xách', 'cam.', 'giỏ', ['dỏ', 'rỏ'], 'gi', 'o', 'hỏi', 'Cái giỏ viết bằng gi.'],
];

function raNgheViet(): CauNgheViet[] {
  const ch = tron(VIET_CH.slice(1));
  const ds = [VIET_CH[0], ch[0], ...tron(VIET_SX).slice(0, 1), ...tron(VIET_RD).slice(0, 2)];
  // Xen kẽ: ch/tr, s/x, r/d/gi, ch/tr, r/d/gi.
  const thuTu = [ds[0], ds[2], ds[3], ds[1], ds[4]];
  return thuTu.map(([truoc, sau, dung, sai, am, van, thanh, nghia]) => {
    const cauDu = `${truoc ? `${truoc} ` : ''}${dung}${sau === '.' ? '' : ' '}${sau}`;
    const dv = danhVan(am, van, thanh, dung.toLowerCase());
    return {
      loai: 'nghe-viet',
      truoc, sau, dung, am, cauDu,
      chon: tron([dung, ...sai]),
      de: `Nghe Hổ đọc: ${cauDu} Con chọn tiếng đúng để viết vào ô li.`,
      goiY: [`Hổ đọc chậm nhé: ${dv}. Nhìn kĩ âm đầu.`, nghia],
      khen: `Đúng rồi! ${dung[0].toUpperCase()}${dung.slice(1)} viết bằng âm đầu ${am}.`,
    };
  });
}

/* ─────────── 7. Cổng chính tả ─────────── */

export type Cong = { chu: string; cho: string[]; hep: boolean };
export type TiengCong = { tieng: string; dau: string; con: string; hep: boolean; anh?: string };
export type CauCong = CauChung & { loai: 'cong-chinh-ta'; cong: [Cong, Cong]; tieng: TiengCong[] };

const HEP = ['i', 'e', 'ê'];
type Cap = { hep: string; rong: string; tu: [string, string?][] };
const CAP: Record<'ck' | 'g' | 'ng', Cap> = {
  ck: {
    hep: 'k', rong: 'c',
    tu: [['cá', 'am-van:cá'], ['cò', 'am-van:cò'], ['cua', 'am-van:cua'], ['cờ', 'am-van:cờ'], ['cam', 'am-van:cam'], ['cỏ', 'am-van:cỏ'],
      ['kéo', 'am-van:kéo'], ['kiến', 'am-van:kiến'], ['kìm', 'am-van:kìm'], ['kính', 'am-van:kính'], ['kẻ'], ['kem']],
  },
  g: {
    hep: 'gh', rong: 'g',
    tu: [['gà', 'am-van:gà'], ['gấu', 'am-van:gấu'], ['gạo', 'am-van:gạo'], ['gừng', 'am-van:gừng'], ['gương', 'am-van:gương'],
      ['ghẹ', 'am-van:ghẹ'], ['ghế', 'do-trong-nha:chair'], ['ghi'], ['ghép']],
  },
  ng: {
    hep: 'ngh', rong: 'ng',
    tu: [['ngựa', 'am-van:ngựa'], ['ngan', 'am-van:ngan'], ['ngô'], ['ngủ'], ['ngõ'], ['nghé'], ['nghỉ'], ['nghe'], ['nghệ']],
  },
};

function tachDau(tieng: string, cap: Cap): TiengCong {
  const dai = tieng.startsWith(cap.hep) ? cap.hep : cap.rong;
  const con = tieng.slice(dai.length);
  const hep = HEP.includes(boThanh(con)[0]);
  return { tieng, dau: dai, con, hep };
}

function raCong(): CauCong[] {
  const thuTu: ('ck' | 'g' | 'ng')[] = ['ck', 'g', 'ng', 'ck', lay(['g', 'ng'] as const)];
  return thuTu.map((ma) => {
    const cap = CAP[ma];
    const moi = cap.tu.map(([t, a]) => ({ ...tachDau(t, cap), anh: a }));
    const hep = tron(moi.filter((x) => x.hep));
    const rong = tron(moi.filter((x) => !x.hep));
    const tieng = tron([hep[0], rong[0], lay([hep[1], rong[1]])]);
    const cong: [Cong, Cong] = [
      { chu: cap.hep, cho: HEP, hep: true },
      { chu: cap.rong, cho: ['a', 'o', 'ô', 'ơ', 'u', 'ư'], hep: false },
    ];
    return {
      loai: 'cong-chinh-ta',
      cong,
      tieng,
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

export function raCau(ma: string): Cau[] {
  switch (ma as MaMan) {
    case 'ghep-van': return raGhep();
    case 'cau-ca': return raCauCa();
    case 'nghe-van': return raNgheVan();
    case 'doc-doan': return raDocDoan();
    case 'be-doc': return raBeDoc();
    case 'nghe-viet': return raNgheViet();
    case 'cong-chinh-ta': return raCong();
    default: return [];
  }
}
