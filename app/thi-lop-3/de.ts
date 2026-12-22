// Chỉ mục khu /thi-lop-3 — đề Toán lớp 3 (giữa kì vẽ lại từ bản giấy; cuối kì 1 tự soạn ở de-toan-hk1.ts), dùng chung bộ hiển thị và chấm điểm của /thi-lop-1.
import { compile, type Phieu } from '../thi-lop-1/kieu';
import { nhomTA } from '../thi-lop-1/ta';
import { DE_TA_L3 } from './de-tieng-anh';
import { DE_GK3 } from './de-toan';
import { DE_TOAN_HK1_L3 } from './de-toan-hk1';

export const THI_LOP_3: Phieu[] = [...DE_GK3, ...DE_TOAN_HK1_L3, ...DE_TA_L3].map(compile);

export const deTheoSlug = (slug: string) => THI_LOP_3.find((e) => e.slug === slug) ?? null;

/** Tờ đề thuộc gói in nào (khớp slug trong goi-tai-lieu/packs.ts). */
export const TO_THEO_GOI_L3: Record<string, Phieu[]> = {
  'de-giua-ki-1-toan-lop-3': THI_LOP_3.filter((p) => p.slug.includes('-giua-ki-1-')),
  'de-hoc-ki-1-toan-lop-3': THI_LOP_3.filter((p) => p.slug.includes('-hoc-ki-1-')),
};

export const NHOM_DE: { key: string; title: string; icon: string; desc: string; items: Phieu[] }[] = [
  {
    key: 'giua-ki-1',
    title: 'Toán – Đề kiểm tra giữa kì 1 (5 đề, Kết nối tri thức)',
    icon: '🔢',
    desc: 'Bảng nhân chia, cộng trừ số có ba chữ số, một phần mấy, trung điểm, hình tròn, góc vuông, khối hộp.',
    items: TO_THEO_GOI_L3['de-giua-ki-1-toan-lop-3'],
  },
  {
    key: 'hoc-ki-1',
    title: 'Toán – Kiểm tra cuối học kì 1 (20 đề, Kết nối tri thức)',
    icon: '🧮',
    desc: 'Mỗi đề 40 phút: 6 câu trắc nghiệm (3 điểm) + 5 bài tự luận (7 điểm) — đặt tính, biểu thức, tìm thành phần chưa biết, bài toán có lời văn, mm – g – ml – nhiệt độ, hình tròn, trung điểm, đếm hình, góc vuông, bài vận dụng. Có đáp án và lời giải.',
    items: TO_THEO_GOI_L3['de-hoc-ki-1-toan-lop-3'],
  },
  ...nhomTA(THI_LOP_3, 3),
];
