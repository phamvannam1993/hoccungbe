// Chỉ mục khu /thi-lop-5 — đề Toán lớp 5 (giữa kì vẽ lại từ bản giấy, cuối kì 1 tự soạn trong de-toan-hk1.ts), dùng chung bộ hiển thị và chấm điểm của /thi-lop-1.
import { compile, type Phieu } from '../thi-lop-1/kieu';
import { nhomTA } from '../thi-lop-1/ta';
import { DE_TA_L5 } from './de-tieng-anh';
import { DE_GK_A } from './de-gk-a';
import { DE_GK_B } from './de-gk-b';
import { DE_TOAN_HK1_L5 } from './de-toan-hk1';

export const THI_LOP_5: Phieu[] = [...DE_GK_A, ...DE_GK_B, ...DE_TOAN_HK1_L5, ...DE_TA_L5].map(compile);

export const deTheoSlug = (slug: string) => THI_LOP_5.find((e) => e.slug === slug) ?? null;

/** Tờ đề thuộc gói in nào (khớp slug trong goi-tai-lieu/packs.ts). */
export const TO_THEO_GOI_L5: Record<string, Phieu[]> = {
  'de-giua-ki-1-toan-lop-5': THI_LOP_5.filter((p) => p.slug.includes('-giua-ki-1-')),
  'de-hoc-ki-1-toan-lop-5': THI_LOP_5.filter((p) => p.slug.includes('-hoc-ki-1-')),
};

export const NHOM_DE: { key: string; title: string; icon: string; desc: string; items: Phieu[] }[] = [
  {
    key: 'giua-ki-1',
    title: 'Toán – Đề kiểm tra giữa kì 1 (15 đề)',
    icon: '🔢',
    desc: 'Phân số thập phân, hỗn số, số thập phân: đọc viết, so sánh, đổi đơn vị đo độ dài – khối lượng – diện tích, bài toán tỉ lệ, tổng – tỉ, hiệu – tỉ.',
    items: TO_THEO_GOI_L5['de-giua-ki-1-toan-lop-5'],
  },
  {
    key: 'hoc-ki-1',
    title: 'Toán – Kiểm tra cuối học kì 1 (17 đề)',
    icon: '🧮',
    desc: 'Mỗi đề 40 phút: 6 câu trắc nghiệm + 5 bài tự luận, có đáp án và lời giải. Số thập phân (cấu tạo, so sánh, làm tròn, bốn phép tính, nhân chia nhẩm), phân số – hỗn số, đổi đơn vị đo, km² – ha, tổng – tỉ, hiệu – tỉ, diện tích tam giác, hình thang, chu vi và diện tích hình tròn.',
    items: TO_THEO_GOI_L5['de-hoc-ki-1-toan-lop-5'],
  },
  ...nhomTA(THI_LOP_5, 5),
];
