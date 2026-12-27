// Đề Toán lớp 5 — xem chung.ts
// Kiểm tra giữa học kì 1, Đề 9 → 15: nội dung tự soạn, cùng hàm sinh với de-gk-a.ts.
import type { RawPhieu } from '../thi-lop-1/kieu';
import { deGk5 } from './de-gk-a';

export const DE_GK_B: RawPhieu[] = Array.from({ length: 7 }, (_, i) => deGk5(i + 9));
