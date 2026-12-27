// Chỉ mục khu /thi-lop-1 — các tờ đề Toán và Tiếng Việt lớp 1 vẽ lại từ bản giấy (không qua API /exams).
import { DE_TOAN } from './de-toan';
import { DE_TOAN_THEM } from './de-toan-them';
import { DE_TOAN_HK1 } from './de-toan-hk1';
import { DE_TV } from './de-tv';
import { DE_TV_CK1_A } from './de-tv-ck1-a';
import { DE_TV_CK1_B } from './de-tv-ck1-b';
import { DE_TV_CK1_LUYEN } from './de-tv-ck1-luyen';
import { DE_TV_HK1 } from './de-tv-hk1';
import { compile, type Phieu } from './kieu';
import { DE_TA_L1 } from './de-tieng-anh';
import { nhomTA } from './ta';

// Đề giữa kì xếp theo số đề 1 → 30, rồi phiếu ôn tập, rồi 30 đề cuối học kì 1, rồi Tiếng Việt
const soDe = (slug: string) => Number(/giua-ki-1-de-(\d+)$/.exec(slug)?.[1] ?? 999);
export const THI_LOP_1: Phieu[] = [...DE_TOAN, ...DE_TOAN_THEM]
  .sort((a, b) => soDe(a.slug) - soDe(b.slug))
  .concat(DE_TOAN_HK1, DE_TV, DE_TV_HK1, DE_TV_CK1_A, DE_TV_CK1_B, DE_TV_CK1_LUYEN, DE_TA_L1)
  .map(compile);

export const deTheoSlug = (slug: string) => THI_LOP_1.find((e) => e.slug === slug) ?? null;

/** Tờ đề thuộc gói in nào (khớp slug trong goi-tai-lieu/packs.ts). */
export const giuaKi = (p: Phieu) => /^toan-giua-ki-1-de-\d+$/.test(p.slug);
/** Bộ đề Tiếng Việt riêng (gói in riêng) — không lẫn vào phiếu ôn tập / chính tả. */
const tvHk1 = (p: Phieu) => p.slug.startsWith('tieng-viet-hk1-');
const tvCk1 = (p: Phieu) => p.slug.startsWith('tieng-viet-cuoi-ki-1-');
/** 30 đề Toán cuối học kì 1 tự soạn — gói in riêng (chỉ bộ đề), vẫn nằm trong gói Ôn thi học kỳ 1 lớp 1. */
const toanHk1 = (p: Phieu) => p.slug.startsWith('toan-hoc-ki-1-');
/** Bộ đề luyện cuối kì 1 tự soạn — miễn phí, không thuộc gói in nào. */
const tvLuyen = (p: Phieu) => p.slug.startsWith('tieng-viet-luyen-cuoi-ki-1-');
// Thứ tự khoá quan trọng: tờ thuộc nhiều gói thì nút "In bộ này" lấy gói đứng trước (30 đề HK1 → gói chỉ có bộ đề).
export const TO_THEO_GOI: Record<string, Phieu[]> = {
  'thi-giua-ki-1-lop-1': THI_LOP_1.filter(giuaKi),
  'de-hoc-ki-1-toan-lop-1': THI_LOP_1.filter(toanHk1),
  'on-thi-hoc-ki-1-lop-1': THI_LOP_1.filter((p) => !giuaKi(p) && !tvHk1(p) && !tvCk1(p) && !tvLuyen(p)),
  'de-tieng-viet-hk1-lop-1': THI_LOP_1.filter(tvHk1),
  'de-tieng-viet-cuoi-ki-1-lop-1': THI_LOP_1.filter(tvCk1),
};

export const NHOM_DE: { key: string; title: string; icon: string; desc: string; items: Phieu[] }[] = [
  {
    key: 'toan-giua-ki-1',
    title: 'Toán – Kiểm tra giữa kì 1',
    icon: '🔢',
    desc: 'Các số trong phạm vi 10, so sánh, tách – gộp số, cộng trừ và bài toán có lời văn.',
    items: THI_LOP_1.filter((e) => e.slug.startsWith('toan-giua-ki-1')),
  },
  {
    key: 'toan-on-tap',
    title: 'Toán – Ôn tập học kì 1',
    icon: '🧮',
    desc: 'Phiếu luyện tính nhẩm, tìm số chưa biết, điền dấu, chuỗi phép tính và viết phép tính theo tranh.',
    items: THI_LOP_1.filter((e) => e.slug.startsWith('toan-on-tap')),
  },
  {
    key: 'toan-hoc-ki-1',
    title: 'Toán – Kiểm tra cuối học kì 1 (30 đề)',
    icon: '🏆',
    desc: 'Đề 35 phút, 10 điểm: trắc nghiệm 8 câu (4 điểm) và tự luận 6 bài (6 điểm) — phép tính ba số, so sánh và sắp xếp số, số điền ô trống, dấu >, <, =, hình phẳng, hình khối, bài toán có lời văn, xem tranh viết phép tính, bài vận dụng. Có đáp án và lời giải.',
    items: THI_LOP_1.filter(toanHk1),
  },
  {
    key: 'tieng-viet-hk1',
    title: 'Tiếng Việt – Kiểm tra học kì 1 (23 đề)',
    icon: '📝',
    desc: 'Đọc các từ và đoạn văn, đọc hiểu (khoanh ý đúng, nối câu), điền âm – vần theo tranh, nối từ với tranh, chọn tiếng viết đúng; phần đọc thành tiếng và tập chép để người lớn chấm.',
    items: THI_LOP_1.filter((e) => e.slug.startsWith('tieng-viet-hk1-')),
  },
  {
    key: 'tieng-viet-cuoi-ki-1',
    title: 'Tiếng Việt – Kiểm tra cuối kì 1 (20 đề)',
    icon: '🏁',
    desc: 'Đọc thành tiếng, viết chính tả, đọc hiểu đoạn văn, nối câu, chọn tiếng viết đúng hoặc chọn từ điền chỗ trống; phần đọc thành tiếng và chính tả để người lớn chấm.',
    items: THI_LOP_1.filter(tvCk1),
  },
  {
    key: 'tieng-viet-luyen-cuoi-ki-1',
    title: 'Tiếng Việt – Đề luyện cuối kì 1 (12 đề mới)',
    icon: '✏️',
    desc: 'Bài đọc, đọc hiểu, nối câu và chọn tiếng viết đúng hoàn toàn mới để bé luyện thêm trước kì thi; phần đọc thành tiếng và chính tả để người lớn chấm.',
    items: THI_LOP_1.filter(tvLuyen),
  },
  {
    key: 'tieng-viet',
    title: 'Tiếng Việt – Chính tả & Ôn giữa kì 1',
    icon: '📖',
    desc: 'Phân biệt g/gh, ng/ngh, c/k theo tranh, điền âm – vần, chọn tiếng viết đúng và phiếu ôn giữa kì 1.',
    items: THI_LOP_1.filter((e) => e.mon === 'tieng-viet' && !tvHk1(e) && !tvCk1(e) && !tvLuyen(e)),
  },
  ...nhomTA(THI_LOP_1, 1),
];
