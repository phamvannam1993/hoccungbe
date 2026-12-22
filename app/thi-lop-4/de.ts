// Chỉ mục khu /thi-lop-4 — đề Toán lớp 4 vẽ lại từ bản giấy, dùng chung bộ hiển thị và chấm điểm của /thi-lop-1.
import { compile, type Phieu } from '../thi-lop-1/kieu';
import { nhomTA } from '../thi-lop-1/ta';
import { DE_TA_L4 } from './de-tieng-anh';
import { DE_GK4 } from './de-toan';
import { DE_TOAN_HK1_L4 } from './de-toan-hk1';

export const THI_LOP_4: Phieu[] = [...DE_GK4, ...DE_TOAN_HK1_L4, ...DE_TA_L4].map(compile);

export const deTheoSlug = (slug: string) => THI_LOP_4.find((e) => e.slug === slug) ?? null;

/** Tờ đề thuộc gói in nào (khớp slug trong goi-tai-lieu/packs.ts). */
export const TO_THEO_GOI_L4: Record<string, Phieu[]> = {
  'de-giua-ki-1-toan-lop-4': THI_LOP_4.filter((p) => p.slug.includes('-giua-ki-1-')),
  'de-hoc-ki-1-toan-lop-4': THI_LOP_4.filter((p) => p.slug.includes('-hoc-ki-1-')),
};

export const NHOM_DE: { key: string; title: string; icon: string; desc: string; items: Phieu[] }[] = [
  {
    key: 'giua-ki-1',
    title: 'Toán – Đề kiểm tra giữa kì 1 (5 đề)',
    icon: '🔢',
    desc: 'Đọc viết số đến lớp triệu, giá trị chữ số, đổi đơn vị đo khối lượng – thời gian, thế kỉ, trung bình cộng, góc nhọn – vuông – tù – bẹt, tổng – hiệu.',
    items: TO_THEO_GOI_L4['de-giua-ki-1-toan-lop-4'],
  },
  {
    key: 'hoc-ki-1',
    title: 'Toán – Kiểm tra cuối học kì 1 (20 đề)',
    icon: '🧮',
    desc: 'Đề 40 phút: 6 câu trắc nghiệm + 5 bài tự luận, có đáp án và lời giải. Số đến lớp triệu, làm tròn, chẵn – lẻ, biểu thức chứa chữ, đặt tính cộng trừ, tính thuận tiện, tổng – hiệu, bài toán ba bước, yến – tạ – tấn, giây, thế kỉ, dm² – m² – mm², góc, song song – vuông góc, hình bình hành, hình thoi.',
    items: TO_THEO_GOI_L4['de-hoc-ki-1-toan-lop-4'],
  },
  ...nhomTA(THI_LOP_4, 4),
];
