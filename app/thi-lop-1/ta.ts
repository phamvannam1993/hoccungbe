// Hàm soạn đề Tiếng Anh lớp 1–5 (sách Global Success) trên khuôn tờ đề /thi-lop-N.
// Mỗi lớp một file app/thi-lop-N/de-tieng-anh.ts; quy tắc soạn ở scripts/ta-de/QUY-TAC-DE.md.
// Ảnh: lấy thẳng trên S3 từ kho ảnh từ vựng (/admin/vocabulary) — danh sách ở kho-tieng-anh/anh.json,
//   làm mới bằng scripts/ta-de/cap-nhat-kho-anh.ts.
// Nghe: scripts/tao-nghe-tieng-anh.ts đọc lời thành mp3 (giọng máy Mac: Samantha, Daniel), đưa lên S3 và ghi URL
//   vào kho-tieng-anh/nghe.json.

import KHO_ANH from './kho-tieng-anh/anh.json';
import KHO_NGHE from './kho-tieng-anh/nghe.json';
import type { Item, Phieu, RawBai, RawBlock, RawPhieu } from './kieu';

// Chỉ làm đề cuối học kì (và đề ôn tập cuối học kì theo đề cương) — đề giữa kì đã bỏ (12/2026).
export type Ki = 'cuoi-hk1' | 'cuoi-hk2' | 'on-tap-hk1';
const TEN_KI: Record<Ki, string> = { 'cuoi-hk1': 'cuối học kì 1', 'cuoi-hk2': 'cuối học kì 2', 'on-tap-hk1': 'ôn tập cuối học kì 1' };
const HEAD_KI: Record<Ki, string> = { 'cuoi-hk1': 'END OF TERM 1 TEST', 'cuoi-hk2': 'END OF TERM 2 TEST', 'on-tap-hk1': 'PRACTICE TEST — TERM 1 REVIEW' };

export const slugTu = (tu: string) => tu.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const URL_ANH = new Map(Object.entries(KHO_ANH as Record<string, { url: string }>).map(([tu, v]) => [slugTu(tu), v.url]));
/** Tiền tố của ảnh chưa có trong kho — scripts/kiem-de-tieng-anh.ts báo lỗi khi gặp. */
export const THIEU_ANH = '/thieu-anh/';
/** Ảnh từ vựng trên S3: anh('school bag') → URL ảnh của từ "school bag" trong kho. */
export const anh = (tu: string) => URL_ANH.get(slugTu(tu)) ?? `${THIEU_ANH}${slugTu(tu)}`;
/** Từ đã có ảnh trong kho chưa (admin gắn thêm ảnh → chạy scripts/ta-de/cap-nhat-kho-anh.ts là đề tự có tranh). */
export const coAnh = (tu: string) => URL_ANH.has(slugTu(tu));
/**
 * Câu chữ có cột tranh bên trái: từ `tu` đã có ảnh thì hiện tranh (bỏ gợi ý), chưa có (hoặc `tu` = null) thì để trống cột
 * tranh và kèm `goiY` tiếng Việt. Mọi dòng trong một bài đều dùng hàm này để thẳng hàng nhau.
 */
export const kemTranh = (tu: string | null, cau: (goiY: string) => RawBlock, goiY = ''): RawBlock => {
  const co = tu !== null && coAnh(tu);
  return { t: 'row', widths: ['1fr', '5fr'], cols: [co ? [{ t: 'img', src: anh(tu), w: 64 }] : [], [cau(co ? '' : goiY)]] };
};
const URL_NGHE = KHO_NGHE as Record<string, { url: string }>;
const CHU = 'ABCD';

/** Lời nghe: các dòng "K: …" (người dẫn), "F: …" (nữ), "M: …" (nam). */
export const nghe = (...loi: string[]): RawBlock => ({ t: 'nghe', loi });
export const text = (s: string, italic = false): RawBlock => ({ t: 'text', text: s, italic });

/** Câu chọn đáp án chữ: `dung` là THỨ TỰ (0…) của đáp án đúng trong `opts` — tự xếp cho A/B/C/D đều nhau. */
export const mc = (q: string, opts: string[], dung: number): RawBlock => {
  if (dung < 0 || dung >= opts.length) throw new Error(`Đáp án ngoài lựa chọn: ${q}`);
  return { t: 'mc', q, opts, ans: dung, cols: opts.some((o) => o.length > 26) ? 1 : opts.some((o) => o.length > 13) ? 2 : opts.length };
};

/** Nhìn / nghe rồi chọn tranh: các tranh có nhãn A B C (D), dòng dưới bé khoanh chữ cái. `tu`: từ có ảnh. */
export const chonTranh = (q: string, tu: string[], dung: number): RawBlock[] => [
  ...(q ? [text(q)] : []),
  { t: 'cards', cols: Math.max(4, tu.length), items: tu.map((w) => ({ img: anh(w), word: '' })) },
  { t: 'mc', opts: tu.map((_, i) => CHU[i]), ans: dung, cols: Math.max(4, tu.length) },
];

/**
 * Ô chọn một trong vài từ ngay trong câu (khoanh từ đúng): ch('school', ['bedroom'], 1) → "___ (bedroom / school)".
 * Các lựa chọn in sẵn trong ngoặc để bản in giấy vẫn khoanh được; `viTri` là chỗ của đáp án đúng.
 */
export const ch = (dung: string, sai: string[], viTri: number) => {
  const all = [...sai];
  all.splice(Math.min(viTri, sai.length), 0, dung);
  return `[[t:${dung}/${all.join('|')}]] (${all.join(' / ')})`;
};
/** Ô điền chữ / từ / câu (máy chấm không phân biệt hoa thường, bỏ dấu câu cuối). Nhiều đáp án: 'a|b'. */
export const dien = (dung: string) => `[[w:${dung}]]`;
/** Đúng / sai: [[t:T/T|F]] */
export const ds = (dung: boolean) => `[[t:${dung ? 'T' : 'F'}/T|F]]`;

/** Nối: `trai` / `phai` là chữ hoặc { img: anh('cat') }; `cap[i]` = vị trí bên phải nối với ô trái thứ i. */
export const noi = (trai: (string | Item)[], phai: (string | Item)[], cap: number[]): RawBlock => ({
  t: 'match',
  top: trai.map((x) => (typeof x === 'string' ? { text: x } : x)),
  bottom: phai.map((x) => (typeof x === 'string' ? { text: x } : x)),
  pairs: cap,
  layout: 'cols',
});

/** Sắp xếp từ thành câu: in các từ đã xáo, bé viết lại cả câu. */
export const xep = (soThuTu: number, tuXao: string[], cau: string): RawBlock => ({ t: 'text', text: `${soThuTu}. ${tuXao.join(' / ')}  →  ${dien(cau)}` });

/** Dòng hỏi đáp phần nói (bố mẹ hỏi, bé trả lời) — không máy chấm. */
export const noi_hoi = (cau: string[], goiY: string[]): RawBlock[] => [
  { t: 'lines', items: cau.map((c, i) => `${i + 1}. ${c}`) },
  { t: 'text', text: `Gợi ý trả lời: ${goiY.join(' · ')}`, italic: true },
];

export const B = (title: string, blocks: RawBlock[], diem: number): RawBai => ({ title, diem, blocks });

/** Gắn URL S3 cho từng bài nghe — số thứ tự 1, 2… theo đúng thứ tự compile() đánh (kieu.ts fileNghe). */
function ganNghe(slug: string, bai: RawBai[]): RawBai[] {
  let k = 0;
  const gan = (b: RawBlock): RawBlock =>
    b.t === 'nghe' ? { ...b, src: URL_NGHE[`${slug}-${++k}`]?.url } : b.t === 'row' ? { ...b, cols: b.cols.map((c) => c.map(gan)) } : b;
  return bai.map((x) => ({ ...x, blocks: x.blocks.map(gan) }));
}

/** Tờ đề Tiếng Anh. `units`: phạm vi kiến thức, vd. "Unit 1–10" (ghi trên tờ đề). */
export function deTA(o: { lop: number; ki: Ki; so: number; units: string; thoiGian: number; mota: string; phan: Record<number, string>; bai: RawBai[] }): RawPhieu {
  return {
    slug: `tieng-anh-lop-${o.lop}-${o.ki}-de-${o.so}`,
    title: `${o.ki.startsWith('on-tap') ? 'Đề' : 'Đề kiểm tra'} ${TEN_KI[o.ki]} – Tiếng Anh lớp ${o.lop} – Đề ${o.so}`,
    description: o.mota,
    mon: 'tieng-anh',
    kieu: 'ta',
    head: [`${HEAD_KI[o.ki]} — ENGLISH ${o.lop} (Global Success)`, `${o.units} · Time: ${o.thoiGian} minutes · Test ${o.so}`, ` ${o.lop}`],
    phan: o.phan,
    bai: ganNghe(`tieng-anh-lop-${o.lop}-${o.ki}-de-${o.so}`, o.bai),
    thoiGian: o.thoiGian,
  };
}

/** Nhóm đề Tiếng Anh của một lớp cho trang danh sách (nhóm rỗng tự ẩn). */
export function nhomTA(tatCa: Phieu[], lop: number) {
  const NHOM: { ki: Ki; title: string; icon: string; desc: string }[] = [
    { ki: 'cuoi-hk1', title: 'Tiếng Anh – Kiểm tra cuối học kì 1', icon: '🌍', desc: `Global Success ${lop}: nghe, đọc, viết, nói — phạm vi các Unit học kì 1.` },
    { ki: 'on-tap-hk1', title: 'Tiếng Anh – Ôn tập cuối học kì 1', icon: '📝', desc: `Global Success ${lop}: đọc, viết theo đề cương ôn tập cuối học kì 1.` },
    { ki: 'cuoi-hk2', title: 'Tiếng Anh – Kiểm tra cuối học kì 2', icon: '🌍', desc: `Global Success ${lop}: nghe, đọc, viết, nói — phạm vi các Unit học kì 2.` },
  ];
  return NHOM.map((n) => ({ key: `tieng-anh-${n.ki}`, title: n.title, icon: n.icon, desc: n.desc, items: tatCa.filter((p) => p.slug.startsWith(`tieng-anh-lop-${lop}-${n.ki}-`)) }));
}
