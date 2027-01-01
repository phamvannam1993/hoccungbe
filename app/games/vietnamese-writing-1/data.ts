// "Viết câu và kể chuyện" — Tiếng Việt 1 kỳ 2 (Kết nối tri thức), phần đọc – viết – nói và nghe.
// Sáu màn, mỗi màn 5 câu. Câu sinh ngẫu nhiên lúc bé bấm vào màn (chỉ chạy ở trình duyệt).

import type { CauChung, ThongTinMan } from '../_khung/KhungTroChoi';

export type MaMan = 'dien-am-van' | 'xep-cau' | 'hoan-thanh-cau' | 'gio-tu' | 'ke-chuyen' | 'to-chu-hoa';

export const MAN: ThongTinMan[] = [
  { ma: 'dien-am-van', ten: 'Điền âm, vần theo tranh', bai: 'Chính tả', moTa: 'Chọn chữ còn thiếu', mau: '#ff5c92' },
  { ma: 'xep-cau', ten: 'Xếp chữ thành câu', bai: 'Viết câu', moTa: 'Chữ hoa đứng đầu câu', mau: '#9157d6' },
  { ma: 'hoan-thanh-cau', ten: 'Hoàn thành câu theo tranh', bai: 'Viết câu', moTa: 'Nhìn tranh, chọn từ', mau: '#ff8a3d' },
  { ma: 'gio-tu', ten: 'Giỏ từ ngữ', bai: 'Vốn từ', moTa: 'Xếp từ vào đúng giỏ', mau: '#1fb487' },
  { ma: 'ke-chuyen', ten: 'Xếp tranh kể chuyện', bai: 'Nói và nghe', moTa: 'Nghe truyện, xếp 4 tranh', mau: '#2f93ea' },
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

export type CauXep = CauChung & { loai: 'xep-cau'; tu: string[]; cau: string; xao: number[] };

export type CauHoanThanh = CauChung & {
  loai: 'hoan-thanh-cau';
  canh: string; // tên cảnh trong Tranh.tsx
  truoc: string;
  sau: string;
  dung: string;
  chon: string[];
};

export type ChuDe = { ma: string; ten: string; tu: string[] };
export type CauGio = CauChung & { loai: 'gio-tu'; gio: [ChuDe, ChuDe]; the: { tu: string; gio: 0 | 1 }[] };

export type CauKe = CauChung & { loai: 'ke-chuyen'; truyen: string; ten: string; cau: string[]; tron: number[] };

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

/* ─────────── 1. Điền âm, vần theo tranh ─────────── */

type TuDien = Omit<CauDien, 'loai' | 'de' | 'goiY' | 'khen'> & { danhVan: string; meo: string };

const TU_DIEN: TuDien[] = [
  { khoaAnh: 'am-van:thỏ', hinh: 'tho', ten: 'con thỏ', tieng: 'thỏ', truoc: 'th', thieu: 'ỏ', sau: '', chon: ['o', 'ỏ', 'ọ'],
    danhVan: 'thờ – o – tho – hỏi – thỏ', meo: 'Tiếng "thỏ" có dấu hỏi, đặt trên chữ o.' },
  { khoaAnh: 'am-van:cá', hinh: 'ca', ten: 'con cá', tieng: 'cá', truoc: 'c', thieu: 'á', sau: '', chon: ['a', 'á', 'à'],
    danhVan: 'cờ – a – ca – sắc – cá', meo: 'Tiếng "cá" có dấu sắc.' },
  { khoaAnh: 'am-van:gà', hinh: 'ga', ten: 'con gà', tieng: 'gà', truoc: 'g', thieu: 'à', sau: '', chon: ['á', 'à', 'ạ'],
    danhVan: 'gờ – a – ga – huyền – gà', meo: 'Tiếng "gà" có dấu huyền.' },
  { khoaAnh: 'am-van:mèo', hinh: '', ten: 'con mèo', tieng: 'mèo', truoc: 'm', thieu: 'èo', sau: '', chon: ['eo', 'èo', 'ẹo'],
    danhVan: 'mờ – eo – meo – huyền – mèo', meo: 'Vần "eo", thêm dấu huyền.' },
  { khoaAnh: 'am-van:chó', hinh: '', ten: 'con chó', tieng: 'chó', truoc: 'ch', thieu: 'ó', sau: '', chon: ['ò', 'ó', 'õ'],
    danhVan: 'chờ – o – cho – sắc – chó', meo: 'Tiếng "chó" có dấu sắc.' },
  { khoaAnh: 'am-van:hổ', hinh: '', ten: 'con hổ', tieng: 'hổ', truoc: 'h', thieu: 'ổ', sau: '', chon: ['ô', 'ổ', 'ồ'],
    danhVan: 'hờ – ô – hô – hỏi – hổ', meo: 'Tiếng "hổ" có dấu hỏi, đặt trên chữ ô.' },
  { khoaAnh: 'dong-vat:monkey', hinh: '', ten: 'con khỉ', tieng: 'khỉ', truoc: 'kh', thieu: 'ỉ', sau: '', chon: ['í', 'ì', 'ỉ'],
    danhVan: 'khờ – i – khi – hỏi – khỉ', meo: 'Tiếng "khỉ" có dấu hỏi.' },
  { khoaAnh: 'am-van:gấu', hinh: 'gau', ten: 'con gấu', tieng: 'gấu', truoc: 'g', thieu: 'ấu', sau: '', chon: ['âu', 'ấu', 'ầu'],
    danhVan: 'gờ – âu – gâu – sắc – gấu', meo: 'Vần "âu", thêm dấu sắc.' },
  { khoaAnh: 'am-van:đèn', hinh: '', ten: 'cái đèn', tieng: 'đèn', truoc: 'đ', thieu: 'èn', sau: '', chon: ['en', 'èn', 'ẹn'],
    danhVan: 'đờ – en – đen – huyền – đèn', meo: 'Vần "en", thêm dấu huyền.' },
  { khoaAnh: 'am-van:cam', hinh: 'cam', ten: 'quả cam', tieng: 'cam', truoc: 'c', thieu: 'am', sau: '', chon: ['an', 'am', 'ang'],
    danhVan: 'cờ – am – cam', meo: 'Cuối tiếng "cam" ngậm môi lại: vần "am".' },
  { khoaAnh: 'am-van:chanh', hinh: '', ten: 'quả chanh', tieng: 'chanh', truoc: 'ch', thieu: 'anh', sau: '', chon: ['an', 'anh', 'ach'],
    danhVan: 'chờ – anh – chanh', meo: 'Vần "anh" như trong "anh chị".' },
  { khoaAnh: 'am-van:dừa', hinh: '', ten: 'quả dừa', tieng: 'dừa', truoc: 'd', thieu: 'ừa', sau: '', chon: ['ưa', 'ừa', 'ứa'],
    danhVan: 'dờ – ưa – dưa – huyền – dừa', meo: 'Vần "ưa", thêm dấu huyền.' },
  { khoaAnh: 'am-van:cua', hinh: '', ten: 'con cua', tieng: 'cua', truoc: '', thieu: 'c', sau: 'ua', chon: ['c', 'k', 'q'],
    danhVan: 'cờ – ua – cua', meo: 'Đứng trước u thì viết c, chữ k chỉ đứng trước i, e, ê.' },
  { khoaAnh: 'am-van:ghẹ', hinh: '', ten: 'con ghẹ', tieng: 'ghẹ', truoc: '', thieu: 'gh', sau: 'ẹ', chon: ['g', 'gh'],
    danhVan: 'gờ – e – ghe – nặng – ghẹ', meo: 'Đứng trước e thì viết gh (gờ kép).' },
  { khoaAnh: 'am-van:lê', hinh: '', ten: 'quả lê', tieng: 'lê', truoc: '', thieu: 'l', sau: 'ê', chon: ['l', 'n'],
    danhVan: 'lờ – ê – lê', meo: 'Đọc "lê" lưỡi cong lên: âm l.' },
  { khoaAnh: 'am-van:ếch', hinh: 'ech', ten: 'con ếch', tieng: 'ếch', truoc: '', thieu: 'ế', sau: 'ch', chon: ['ê', 'ế', 'ệ'],
    danhVan: 'ê – chờ – êch – sắc – ếch', meo: 'Tiếng "ếch" có dấu sắc, đặt trên chữ ê.' },
  { khoaAnh: 'am-van:quạt', hinh: '', ten: 'cái quạt', tieng: 'quạt', truoc: 'qu', thieu: 'ạt', sau: '', chon: ['at', 'át', 'ạt'],
    danhVan: 'quờ – at – quat – nặng – quạt', meo: 'Vần "at", dấu nặng đặt dưới chữ a.' },
];

function raDien(): CauDien[] {
  return lay(TU_DIEN, 5).map(({ danhVan, meo, ...t }) => ({
    ...t,
    loai: 'dien-am-van',
    chon: tron(t.chon),
    de: 'Tranh vẽ gì? Con chọn phần còn thiếu của tiếng nhé.',
    goiY: [`Con gọi tên tranh, rồi đọc thật chậm tiếng đó.`, `${t.ten}: ${danhVan}. ${meo}`],
    khen: `Đúng rồi! ${danhVan}. Con nghe kỹ từng âm nên điền đúng.`,
  }));
}

/* ─────────── 2. Xếp chữ thành câu ─────────── */

const CAU_XEP: string[][] = [
  ['Bé', 'đi', 'học'],
  ['Mẹ', 'đi', 'chợ'],
  ['Bà', 'kể', 'chuyện'],
  ['Bố', 'tưới', 'cây'],
  ['Chị', 'quét', 'nhà'],
  ['Mèo', 'bắt', 'chuột'],
  ['Bé', 'vẽ', 'hoa'],
  ['Gà', 'mẹ', 'kiếm', 'mồi'],
  ['Em', 'chơi', 'thả', 'diều'],
  ['Cô', 'giáo', 'dạy', 'em'],
  ['Bé', 'chào', 'cô', 'giáo'],
  ['Mẹ', 'mua', 'quả', 'cam'],
];

function raXep(): CauXep[] {
  const ba = lay(CAU_XEP.filter((c) => c.length === 3), 3);
  const bon = lay(CAU_XEP.filter((c) => c.length === 4), 2);
  return [...ba, ...bon].map((tu) => {
    const cau = tu.join(' ') + '.';
    return {
      loai: 'xep-cau',
      tu,
      cau,
      xao: tronKhac(tu.map((_, i) => i)),
      de: 'Con chạm các thẻ chữ theo thứ tự cho thành câu nhé.',
      goiY: [`Thẻ có chữ viết hoa "${tu[0]}" đứng đầu câu.`, `Con đọc thử cho nghe xuôi tai: "${cau}"`],
      khen: `Đúng rồi! "${cau}" Chữ hoa đứng đầu, dấu chấm ở cuối câu.`,
    };
  });
}

/* ─────────── 3. Hoàn thành câu theo tranh ─────────── */

type MauHoanThanh = Omit<CauHoanThanh, 'loai' | 'de' | 'goiY' | 'khen'> & { nhac: string };

const HOAN_THANH: MauHoanThanh[] = [
  { canh: 'tho-an', truoc: 'Thỏ đang', sau: 'cà rốt.', dung: 'ăn', chon: ['ăn', 'uống'], nhac: 'Cà rốt là đồ để ăn hay để uống?' },
  { canh: 'chim-bay', truoc: 'Chú chim đang', sau: 'trên trời.', dung: 'bay', chon: ['bay', 'bơi', 'bò'], nhac: 'Chim dang cánh trên trời là đang làm gì?' },
  { canh: 'ca-boi', truoc: 'Đàn cá đang', sau: 'dưới nước.', dung: 'bơi', chon: ['bơi', 'bay', 'chạy'], nhac: 'Cá ở dưới nước thì cá làm gì?' },
  { canh: 'ech-la', truoc: 'Ếch ngồi trên', sau: 'sen.', dung: 'lá', chon: ['lá', 'quả'], nhac: 'Ếch đang ngồi trên cái gì màu xanh?' },
  { canh: 'ba-tao', truoc: 'Trên đĩa có', sau: 'quả táo.', dung: 'ba', chon: ['hai', 'ba', 'năm'], nhac: 'Con đếm số quả táo trên đĩa.' },
  { canh: 'cam-vang', truoc: 'Trên cây có nhiều quả', sau: '.', dung: 'cam', chon: ['cam', 'chuối', 'dừa'], nhac: 'Quả tròn, màu cam, trên cây là quả gì?' },
  { canh: 'be-sua', truoc: 'Bé đang uống', sau: '.', dung: 'sữa', chon: ['sữa', 'cơm'], nhac: 'Trong cốc là gì? Cái gì uống được?' },
  { canh: 'mat-troi', truoc: 'Mặt trời', sau: 'sáng.', dung: 'chiếu', chon: ['chiếu', 'rơi'], nhac: 'Mặt trời toả nắng xuống là mặt trời làm gì?' },
  { canh: 'meo-ngu', truoc: 'Mèo con đang', sau: 'say.', dung: 'ngủ', chon: ['ngủ', 'ăn', 'hát'], nhac: 'Mèo nhắm mắt nằm cuộn tròn là đang làm gì?' },
];

function raHoanThanh(): CauHoanThanh[] {
  return lay(HOAN_THANH, 5).map(({ nhac, ...m }) => {
    const cau = `${m.truoc} ${m.dung}${m.sau === '.' ? '.' : ' ' + m.sau}`;
    return {
      ...m,
      loai: 'hoan-thanh-cau',
      chon: tron(m.chon),
      de: 'Con nhìn tranh rồi chọn từ điền vào chỗ trống nhé.',
      goiY: [nhac, `Con đọc cả câu với từng từ, từ nào đúng với tranh?`],
      khen: `Đúng rồi! "${cau}" Con nhìn tranh kỹ nên chọn đúng từ.`,
    };
  });
}

/* ─────────── 4. Giỏ từ ngữ ─────────── */

export const CHU_DE: ChuDe[] = [
  { ma: 'gia-dinh', ten: 'gia đình', tu: ['ông', 'bà', 'bố', 'mẹ', 'anh', 'chị', 'em'] },
  { ma: 'truong', ten: 'trường học', tu: ['bút', 'vở', 'bảng', 'thước', 'phấn', 'lớp học', 'cô giáo'] },
  { ma: 'con-vat', ten: 'con vật', tu: ['mèo', 'chó', 'gà', 'vịt', 'trâu', 'thỏ'] },
  { ma: 'qua', ten: 'hoa quả', tu: ['cam', 'chuối', 'bưởi', 'xoài', 'na', 'dừa'] },
  { ma: 'do-choi', ten: 'đồ chơi', tu: ['bóng', 'diều', 'búp bê', 'xích đu', 'gấu bông'] },
  { ma: 'trong-nha', ten: 'đồ dùng trong nhà', tu: ['bàn', 'ghế', 'giường', 'tủ', 'nồi', 'quạt'] },
];

const CAP: [string, string][] = [
  ['gia-dinh', 'truong'],
  ['con-vat', 'qua'],
  ['do-choi', 'trong-nha'],
  ['gia-dinh', 'con-vat'],
  ['truong', 'trong-nha'],
  ['qua', 'do-choi'],
];

const GOI_Y_CHU_DE: Record<string, string> = {
  'gia-dinh': 'người thân trong nhà',
  truong: 'đồ dùng và người ở trường',
  'con-vat': 'con vật',
  qua: 'quả ăn được',
  'do-choi': 'đồ để chơi',
  'trong-nha': 'đồ dùng trong nhà',
};

function raGio(): CauGio[] {
  const cap = [CAP[0], ...lay(CAP.slice(1), 4)];
  return cap.map(([a, b]) => {
    const A = CHU_DE.find((c) => c.ma === a)!;
    const B = CHU_DE.find((c) => c.ma === b)!;
    const the = tron([...lay(A.tu, 3).map((tu) => ({ tu, gio: 0 as const })), ...lay(B.tu, 3).map((tu) => ({ tu, gio: 1 as const }))]);
    return {
      loai: 'gio-tu',
      gio: [A, B],
      the,
      de: `Chạm một thẻ từ, rồi chạm giỏ "${A.ten}" hay giỏ "${B.ten}".`,
      goiY: [
        `Con đọc từ rồi hỏi: đây là ${GOI_Y_CHU_DE[a]}, hay ${GOI_Y_CHU_DE[b]}?`,
        `Giỏ "${A.ten}" đựng ${GOI_Y_CHU_DE[a]}. Giỏ "${B.ten}" đựng ${GOI_Y_CHU_DE[b]}.`,
      ],
      khen: `Giỏi quá! Con xếp từ theo nghĩa: ${GOI_Y_CHU_DE[a]} một giỏ, ${GOI_Y_CHU_DE[b]} một giỏ.`,
    };
  });
}

/* ─────────── 5. Xếp tranh kể chuyện ─────────── */

const TRUYEN: { truyen: string; ten: string; cau: string[] }[] = [
  { truyen: 'cay', ten: 'Cây táo của bé', cau: ['Bé gieo hạt xuống đất.', 'Hạt nảy mầm xanh.', 'Mầm lớn lên thành cây.', 'Cây ra thật nhiều quả.'] },
  { truyen: 'ga', ten: 'Chú gà con', cau: ['Gà mẹ ấp quả trứng.', 'Quả trứng nứt vỏ.', 'Chú gà con chui ra.', 'Gà con chạy theo mẹ.'] },
  { truyen: 'mua', ten: 'Cơn mưa', cau: ['Trời đang nắng đẹp.', 'Mây đen kéo đến.', 'Trời đổ mưa to.', 'Mưa tạnh, cầu vồng hiện ra.'] },
  { truyen: 'buom', ten: 'Chú bướm', cau: ['Con sâu ăn lá.', 'Sâu cuộn mình làm kén.', 'Bướm chui ra khỏi kén.', 'Bướm bay đi tìm hoa.'] },
  { truyen: 'bong', ten: 'Quả bóng bay', cau: ['Bé thổi quả bóng.', 'Quả bóng to dần.', 'Bé buộc dây vào bóng.', 'Bé cầm bóng đi chơi.'] },
];

function raKe(): CauKe[] {
  return lay(TRUYEN, 5).map((t) => {
    const tr = tronKhac([0, 1, 2, 3]);
    return {
      loai: 'ke-chuyen',
      ...t,
      tron: tr,
      de: `Truyện "${t.ten}". ${t.cau.join(' ')} Con xếp 4 tranh theo đúng thứ tự nhé.`,
      goiY: [`Việc gì xảy ra đầu tiên? Con tìm tranh đó trước. Câu đầu là: ${t.cau[0]}`, `Thứ tự truyện: ${t.cau.join(' ')}`],
      khen: `Đúng rồi! Con nhớ truyện: ${t.cau[0]} rồi đến các việc sau.`,
    };
  });
}

/* ─────────── 6. Tô chữ hoa ─────────── */

export const THU_TU_CHU_HOA = ['A', 'Ă', 'Â', 'B', 'C', 'D', 'Đ', 'E', 'Ê', 'G', 'H', 'I', 'K', 'L', 'M', 'N', 'O', 'Ô', 'Ơ', 'P', 'Q', 'R', 'S', 'T', 'U', 'Ư', 'V', 'X', 'Y'];
export const KHOA_CHU_HOA = 'vietnamese-writing-1:chu-hoa';

const TEN_CHU: Record<string, string> = {
  A: 'a', Ă: 'á', Â: 'ớ', B: 'bê', C: 'xê', D: 'dê', Đ: 'đê', E: 'e', Ê: 'ê', G: 'giê', H: 'hát', I: 'i', K: 'ca', L: 'e-lờ',
  M: 'em-mờ', N: 'en-nờ', O: 'o', Ô: 'ô', Ơ: 'ơ', P: 'pê', Q: 'quy', R: 'e-rờ', S: 'ét-xì', T: 'tê', U: 'u', Ư: 'ư', V: 'vê', X: 'ích-xì', Y: 'i dài',
};

function raChuHoa(): CauChuHoa[] {
  let dau = 0;
  try { dau = Number(localStorage.getItem(KHOA_CHU_HOA) || 0) || 0; } catch { /* bỏ qua */ }
  dau = ((dau % THU_TU_CHU_HOA.length) + THU_TU_CHU_HOA.length) % THU_TU_CHU_HOA.length;
  return Array.from({ length: 5 }, (_, k) => {
    const chu = THU_TU_CHU_HOA[(dau + k) % THU_TU_CHU_HOA.length];
    return {
      loai: 'to-chu-hoa',
      chu,
      de: `Tô chữ ${TEN_CHU[chu]} hoa. Đặt bút ở chấm xanh, tô theo nét đứt.`,
      goiY: ['Con bắt đầu ở chấm xanh, tô theo số 1, 2, 3.', 'Con kéo tay chậm thôi, đi đúng trên nét đứt nhé.'],
      khen: `Đẹp quá! Con tô chữ ${TEN_CHU[chu]} hoa đúng thứ tự nét.`,
    };
  });
}

/* ─────────── chung ─────────── */

export function raCau(ma: string): Cau[] {
  switch (ma as MaMan) {
    case 'dien-am-van': return raDien();
    case 'xep-cau': return raXep();
    case 'hoan-thanh-cau': return raHoanThanh();
    case 'gio-tu': return raGio();
    case 'ke-chuyen': return raKe();
    case 'to-chu-hoa': return raChuHoa();
    default: return [];
  }
}
