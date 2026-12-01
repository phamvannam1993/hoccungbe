// "Đề kiểm tra cuối kì 1" — Tiếng Việt 1, học kì 1, đề 11 → 20. Nội dung tự soạn (không chép sách, đề in hay tài liệu nào),
// chia từ kho chung ./kho (PHAN_BO.ck) theo khuôn 5 phần ./kho/de-nam-phan.ts: 1. Đọc thành tiếng + câu hỏi miệng,
// 2. Viết chính tả — không chấm trên máy (diem 0); 3. Đọc hiểu, 4. Nối, 5. Chọn tiếng viết đúng / điền từ — máy chấm,
// quy về thang 10. Không dùng tranh. Slug giữ nguyên (gói in 'de-tieng-viet-cuoi-ki-1-lop-1').

import type { RawPhieu } from './kieu';
import { PHAN_BO } from './kho';
import { deNamPhan } from './kho/de-nam-phan';

export const DE_TV_CK1_B: RawPhieu[] = PHAN_BO.ck.slice(10, 20).map((a, i) => {
  const n = i + 11;
  return deNamPhan(a, n * 6151 + 1789, {
    slug: `tieng-viet-cuoi-ki-1-de-${n}`,
    title: `Đề kiểm tra cuối kì 1 – Tiếng Việt lớp 1 – Đề ${n}`,
    head: ['ĐỀ KIỂM TRA CUỐI KÌ I – TIẾNG VIỆT 1', `ĐỀ SỐ ${n}`],
  });
});
