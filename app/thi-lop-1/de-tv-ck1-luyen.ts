// "Đề luyện cuối kì 1" — Tiếng Việt 1, học kì 1: 12 đề, nội dung tự soạn (không chép sách, đề in hay tài liệu nào).
// Khuôn 5 phần ở ./kho/de-nam-phan.ts; nội dung chia từ kho chung ./kho (PHAN_BO.luyen) — bộ chia tất định nên đề
// luôn ra như nhau (trang tĩnh / SEO) và không bài đọc, bài đọc hiểu, bài chính tả nào lặp ở tờ đề Tiếng Việt khác.
// Chỉ dùng âm, vần học kì 1. Không dùng tranh. Bộ đề miễn phí, không thuộc gói in nào.

import type { RawPhieu } from './kieu';
import { PHAN_BO } from './kho';
import { deNamPhan } from './kho/de-nam-phan';

export const DE_TV_CK1_LUYEN: RawPhieu[] = PHAN_BO.luyen.map((a, i) =>
  deNamPhan(a, (i + 1) * 7919 + 2026, {
    slug: `tieng-viet-luyen-cuoi-ki-1-de-${i + 1}`,
    title: `Đề luyện cuối kì 1 – Tiếng Việt lớp 1 – Đề ${i + 1}`,
    head: ['ĐỀ LUYỆN CUỐI KÌ I – TIẾNG VIỆT 1', `ĐỀ SỐ ${i + 1}`],
  }),
);
