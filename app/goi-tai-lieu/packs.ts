// Gói tài liệu in / tải (bán một lần, dùng 12 tháng). Mã gói bắt đầu bằng DL — api-hoccungbe
// (planOf) ghi quyền 12 tháng và payOS đưa người mua về /goi-tai-lieu. Quyền học lưu chung cookie
// khv_access với Toán IQ, khóa là `goi:<slug>` (slugsForPrefix trong khoa-hoc-iq/lib/catalog.ts).

import { ENGLISH_ALPHABET } from '../lib/englishAlphabet';
import { PHONICS_GROUPS } from '../lib/phonics';
import { WORD_FAMILIES } from '../lib/wordFamilies';
import { DIGRAPHS } from '../lib/digraphs';

/** Số card trong gói Phonics (đếm thẳng từ dữ liệu trang phonics). */
export const PHONICS_COUNTS = {
  cards:
    ENGLISH_ALPHABET.length +
    PHONICS_GROUPS.reduce((n, g) => n + g.words.length, 0) +
    WORD_FAMILIES.reduce((n, f) => n + f.words.length, 0) +
    DIGRAPHS.reduce((n, d) => n + d.words.length, 0),
  flowers: WORD_FAMILIES.length,
};

export type PackKind = 'de-hk1' | 'phonics' | 'thi-lop-1';

export type Pack = {
  slug: string;
  codePrefix: string;
  kind: PackKind;
  title: string;
  subtitle: string;
  price: number;
  oldPrice?: number;
  emoji: string;
  bullets: string[];
  /** Bộ đề: lớp và các môn (khớp exams.subject ở API). */
  grade?: number;
  subjects?: string[];
};

export const PACK_MONTHS = 12;

/** Cỡ card của bản in phonics (?co=…); mỗi cỡ một file PDF làm sẵn. */
export const PHONICS_SIZES = ['nho', 'lon'] as const;
export type PhonicsSize = (typeof PHONICS_SIZES)[number];

const hk1 = (grade: number, subjects: string[], price: number, oldPrice: number): Pack => {
  const n = subjects.length * 10;
  const names = subjects.map((s) => SUBJECT_LABEL[s]).join(', ');
  return {
    slug: `de-on-thi-hk1-lop-${grade}`,
    codePrefix: `DLHK1L${grade}`,
    kind: 'de-hk1',
    title: `Bộ đề ôn thi học kỳ 1 lớp ${grade}`,
    subtitle: `${n} đề ${names} (giữa kỳ + cuối kỳ), in A4 kèm đáp án và lời giải`,
    price,
    oldPrice,
    emoji: '📝',
    bullets: [
      `${n} đề: 5 đề giữa HK1 + 5 đề cuối HK1 mỗi môn`,
      'Bản in A4 gọn gàng, có ô điểm và chỗ ghi tên',
      'Phần đáp án và lời giải ở cuối bộ đề, xé riêng được',
      'In bao nhiêu lần cũng được trong 12 tháng',
    ],
    grade,
    subjects,
  };
};

export const SUBJECT_LABEL: Record<string, string> = { toan: 'Toán', 'tieng-viet': 'Tiếng Việt', 'tieng-anh': 'Tiếng Anh' };

export const PACKS: Pack[] = [
  {
    slug: 'the-phonics',
    codePrefix: 'DLPHONICS',
    kind: 'phonics',
    title: 'Trọn bộ card Phonics tiếng Anh',
    subtitle: `${PHONICS_COUNTS.cards} card + ${PHONICS_COUNTS.flowers} thẻ hoa in A4: bảng chữ cái, ghép vần CVC, họ từ, âm ghép`,
    price: 29000,
    oldPrice: 199000,
    emoji: '🔤',
    bullets: [
      '26 card bảng chữ cái A–Z có hình',
      '110 card ghép vần CVC theo 5 nguyên âm ngắn',
      `${PHONICS_COUNTS.flowers} thẻ hoa họ từ (word family) + thẻ từng từ`,
      'Card âm ghép: digraph, vowel team, r-controlled, blends',
      'In một lần cả bộ, có đường cắt, dùng 12 tháng',
    ],
  },
  {
    // Bản in đề giữa kì của khu /thi-lop-1 (tờ đề vẽ lại từ bộ đề giấy) — làm online vẫn miễn phí
    slug: 'thi-giua-ki-1-lop-1',
    codePrefix: 'DLGK1L1',
    kind: 'thi-lop-1',
    title: 'Bộ 30 đề kiểm tra giữa kì 1 Toán lớp 1',
    subtitle: '30 đề kiểm tra giữa kì 1 môn Toán lớp 1 (Đề 1 → Đề 30), in A4 như đề thật, kèm đáp án',
    price: 29000,
    oldPrice: 199000,
    emoji: '🏆',
    bullets: [
      '30 đề Kiểm tra giữa kì 1 môn Toán (Đề 1 → Đề 30)',
      'Đủ dạng bài: đếm hình, so sánh, tách – gộp, tính, viết phép tính theo tranh',
      'Trình bày như đề kiểm tra thật: hình minh hoạ, ô điểm, chỗ ghi tên',
      'Phần đáp án ở cuối bộ, in bao nhiêu lần cũng được trong 12 tháng',
    ],
    grade: 1,
    subjects: ['toan'],
  },
  {
    // Bản in riêng 30 đề Kiểm tra cuối học kì 1 Toán lớp 1 (chỉ bộ đề, không kèm phiếu ôn tập / Tiếng Việt / Tiếng Anh)
    slug: 'de-hoc-ki-1-toan-lop-1',
    codePrefix: 'DLHKTL1',
    kind: 'thi-lop-1',
    title: 'Bộ 30 đề kiểm tra học kì 1 Toán lớp 1',
    subtitle: '30 đề kiểm tra cuối học kì 1 môn Toán lớp 1 (35 phút: trắc nghiệm 8 câu, tự luận 6 bài), in A4 như đề thật, có hình vẽ, kèm đáp án và lời giải',
    price: 29000,
    oldPrice: 199000,
    emoji: '🏆',
    bullets: [
      '30 đề kiểm tra cuối học kì 1 môn Toán lớp 1 (Đề 1 → Đề 30): trắc nghiệm 4 điểm, tự luận 6 điểm',
      'Phép tính ba số, so sánh và sắp xếp số, số điền ô trống, hình phẳng, hình khối, bài toán có lời văn, xem tranh viết phép tính, bài vận dụng',
      'Phần đáp án và lời giải ở cuối bộ, in bao nhiêu lần cũng được trong 12 tháng',
    ],
    grade: 1,
    subjects: ['toan'],
  },
  {
    // Bản in phiếu ôn tập học kì 1 của khu /thi-lop-1
    slug: 'on-thi-hoc-ki-1-lop-1',
    codePrefix: 'DLONHK1L1',
    kind: 'thi-lop-1',
    title: 'Ôn thi học kỳ 1 lớp 1 – phiếu ôn tập và 30 đề Toán',
    subtitle: '10 phiếu ôn tập và 30 đề kiểm tra cuối học kì 1 môn Toán, 4 phiếu Tiếng Việt (chính tả, ôn giữa kì), in A4 như phiếu thật, kèm đáp án',
    price: 29000,
    oldPrice: 149000,
    emoji: '📚',
    bullets: [
      '10 phiếu Ôn tập học kì 1 môn Toán: tính, tìm số, điền dấu, viết phép tính theo tranh',
      '30 đề Kiểm tra cuối học kì 1 môn Toán (35 phút, 10 điểm): trắc nghiệm 8 câu, tự luận 6 bài có ô li trình bày, có hình phẳng, hình khối, xem tranh viết phép tính',
      '4 phiếu Tiếng Việt: chính tả g/gh, x/s, ua/ưa, ch/tr và phiếu ôn giữa kì',
      'Trình bày rõ ràng, có hình minh hoạ',
      'Phần đáp án ở cuối bộ, có lời giải ngắn từng câu; in bao nhiêu lần cũng được trong 12 tháng',
    ],
    grade: 1,
    subjects: ['toan', 'tieng-viet'],
  },
  {
    // Bản in 20 đề Kiểm tra cuối kì 1 Tiếng Việt lớp 1 của khu /thi-lop-1 (nội dung tự soạn từ 2026-12-01)
    slug: 'de-tieng-viet-cuoi-ki-1-lop-1',
    codePrefix: 'DLTVCK1L1',
    kind: 'thi-lop-1',
    title: 'Bộ 20 đề kiểm tra cuối kì 1 Tiếng Việt lớp 1',
    subtitle: '20 đề kiểm tra cuối kì 1 môn Tiếng Việt lớp 1: đọc thành tiếng, chính tả, đọc hiểu, nối câu, chọn tiếng viết đúng — in A4, kèm đáp án',
    price: 29000,
    oldPrice: 199000,
    emoji: '🏁',
    bullets: [
      '20 đề Kiểm tra cuối kì 1 môn Tiếng Việt (Đề 1 → Đề 20)',
      'Đủ phần: đọc thành tiếng, chính tả, đọc hiểu, nối câu, chọn tiếng viết đúng / chọn từ điền',
      'Có ô li để bé viết chính tả',
      'Phần đáp án ở cuối bộ, in bao nhiêu lần cũng được trong 12 tháng',
    ],
    grade: 1,
    subjects: ['tieng-viet'],
  },
  {
    // Bản in 23 đề Kiểm tra học kì 1 Tiếng Việt lớp 1 của khu /thi-lop-1
    slug: 'de-tieng-viet-hk1-lop-1',
    codePrefix: 'DLTVHK1L1',
    kind: 'thi-lop-1',
    title: 'Bộ 23 đề kiểm tra học kì 1 Tiếng Việt lớp 1',
    subtitle: '23 đề kiểm tra học kì 1 môn Tiếng Việt lớp 1: đọc thành tiếng, đọc hiểu, chính tả, bài tập — in A4 có tranh, kèm đáp án',
    price: 29000,
    oldPrice: 199000,
    emoji: '📝',
    bullets: [
      '23 đề Kiểm tra học kì 1 môn Tiếng Việt (Đề 1 → Đề 23)',
      'Đủ phần: đọc thành tiếng, đọc hiểu, chính tả, bài tập',
      'Có tranh minh hoạ, ô li để bé tập chép',
      'Phần đáp án ở cuối bộ, in bao nhiêu lần cũng được trong 12 tháng',
    ],
    grade: 1,
    subjects: ['tieng-viet'],
  },
  {
    // Bản in đề Toán lớp 2 của khu /thi-lop-2
    slug: 'de-giua-ki-1-toan-lop-2',
    codePrefix: 'DLGKTL2',
    kind: 'thi-lop-1',
    title: 'Bộ 5 đề thi giữa kì 1 Toán lớp 2',
    subtitle: '5 đề thi giữa kì 1 môn Toán lớp 2, in A4 như đề thật, có hình vẽ, kèm đáp án',
    price: 29000,
    oldPrice: 99000,
    emoji: '🔢',
    bullets: ['5 đề ôn tập giữa kì 1 môn Toán lớp 2', 'Cộng trừ có nhớ, so sánh, dm – cm – kg – lít, đếm hình', 'Phần đáp án ở cuối bộ, in bao nhiêu lần cũng được trong 12 tháng'],
    grade: 2,
    subjects: ['toan'],
  },
  {
    slug: 'de-hoc-ki-1-toan-lop-2',
    codePrefix: 'DLHKTL2',
    kind: 'thi-lop-1',
    title: 'Bộ 20 đề kiểm tra học kì 1 Toán lớp 2',
    subtitle: '20 đề kiểm tra cuối học kì 1 môn Toán lớp 2 (40 phút: trắc nghiệm 6 câu, tự luận 5 bài), in A4 như đề thật, có hình vẽ, kèm đáp án và lời giải',
    price: 29000,
    oldPrice: 199000,
    emoji: '🧮',
    bullets: ['20 đề kiểm tra cuối học kì 1 môn Toán lớp 2 (Đề 1 → Đề 20): trắc nghiệm 3 điểm, tự luận 7 điểm', 'Đặt tính, cộng trừ có nhớ, xem lịch – đồng hồ, đo lường, đường gấp khúc, bài toán có lời văn, bài vận dụng', 'Phần đáp án và lời giải ở cuối bộ, in bao nhiêu lần cũng được trong 12 tháng'],
    grade: 2,
    subjects: ['toan'],
  },
  {
    slug: 'de-tieng-viet-lop-2-hk1',
    codePrefix: 'DLTVL2',
    kind: 'thi-lop-1',
    title: 'Bộ 10 đề Tiếng Việt lớp 2 – giữa kì 1 và cuối kì 1',
    subtitle: '5 đề giữa học kì 1 và 5 đề cuối học kì 1 môn Tiếng Việt lớp 2 (Kết nối tri thức), in A4, kèm đáp án',
    price: 29000,
    oldPrice: 149000,
    emoji: '📖',
    bullets: ['5 đề giữa học kì 1 + 5 đề cuối học kì 1', 'Đủ phần: đọc thành tiếng, đọc hiểu, nghe viết, viết đoạn văn', 'Phần đáp án ở cuối bộ, in bao nhiêu lần cũng được trong 12 tháng'],
    grade: 2,
    subjects: ['tieng-viet'],
  },
  {
    // Bản in đề Toán lớp 3 của khu /thi-lop-3
    slug: 'de-giua-ki-1-toan-lop-3',
    codePrefix: 'DLGKTL3',
    kind: 'thi-lop-1',
    title: 'Bộ 5 đề kiểm tra giữa kì 1 Toán lớp 3',
    subtitle: '5 đề kiểm tra giữa kì 1 môn Toán lớp 3 (Kết nối tri thức), in A4 như đề thật, có hình vẽ, kèm đáp án',
    price: 29000,
    oldPrice: 99000,
    emoji: '🔢',
    bullets: ['5 đề kiểm tra giữa kì 1 Toán lớp 3 (Kết nối tri thức)', 'Bảng nhân chia, một phần mấy, hình tròn, góc vuông, khối hộp', 'Phần đáp án ở cuối bộ, in bao nhiêu lần cũng được trong 12 tháng'],
    grade: 3,
    subjects: ['toan'],
  },
  {
    slug: 'de-hoc-ki-1-toan-lop-3',
    codePrefix: 'DLHKTL3',
    kind: 'thi-lop-1',
    title: 'Bộ 20 đề kiểm tra học kì 1 Toán lớp 3',
    subtitle: '20 đề kiểm tra cuối học kì 1 môn Toán lớp 3 (40 phút: trắc nghiệm 6 câu, tự luận 5 bài), in A4 như đề thật, có hình vẽ, kèm đáp án và lời giải',
    price: 29000,
    oldPrice: 199000,
    emoji: '🧮',
    bullets: ['20 đề kiểm tra cuối học kì 1 môn Toán lớp 3 (Đề 1 → Đề 20): trắc nghiệm 3 điểm, tự luận 7 điểm', 'Nhân chia số có ba chữ số, biểu thức, gấp – giảm một số lần, đổi đơn vị, hình học, bài vận dụng', 'Phần đáp án và lời giải ở cuối bộ, in bao nhiêu lần cũng được trong 12 tháng'],
    grade: 3,
    subjects: ['toan'],
  },
  {
    // Bản in đề Toán lớp 4 của khu /thi-lop-4
    slug: 'de-giua-ki-1-toan-lop-4',
    codePrefix: 'DLGKTL4',
    kind: 'thi-lop-1',
    title: 'Bộ 5 đề kiểm tra giữa kì 1 Toán lớp 4',
    subtitle: '5 đề kiểm tra giữa kì 1 môn Toán lớp 4 (trắc nghiệm + tự luận), in A4 như đề thật, có hình vẽ, kèm đáp án',
    price: 29000,
    oldPrice: 99000,
    emoji: '🔢',
    bullets: ['5 đề kiểm tra giữa kì 1 Toán lớp 4', 'Số đến lớp triệu, đổi đơn vị đo, thế kỉ, trung bình cộng, góc, tổng – hiệu', 'Phần đáp án ở cuối bộ, in bao nhiêu lần cũng được trong 12 tháng'],
    grade: 4,
    subjects: ['toan'],
  },
  {
    slug: 'de-hoc-ki-1-toan-lop-4',
    codePrefix: 'DLHKTL4',
    kind: 'thi-lop-1',
    title: 'Bộ 20 đề kiểm tra học kì 1 Toán lớp 4',
    subtitle: '20 đề kiểm tra cuối học kì 1 môn Toán lớp 4 (40 phút: trắc nghiệm 6 câu, tự luận 5 bài), in A4 như đề thật, có hình vẽ, kèm đáp án và lời giải',
    price: 29000,
    oldPrice: 199000,
    emoji: '🧮',
    bullets: ['20 đề kiểm tra cuối học kì 1 môn Toán lớp 4 (Đề 1 → Đề 20): trắc nghiệm 3 điểm, tự luận 7 điểm', 'Số đến lớp triệu, làm tròn, tính thuận tiện, tổng – hiệu, đổi đơn vị, góc – song song – vuông góc, bài vận dụng', 'Phần đáp án và lời giải ở cuối bộ, in bao nhiêu lần cũng được trong 12 tháng'],
    grade: 4,
    subjects: ['toan'],
  },
  {
    // Bản in đề Toán lớp 5 của khu /thi-lop-5
    slug: 'de-giua-ki-1-toan-lop-5',
    codePrefix: 'DLGKTL5',
    kind: 'thi-lop-1',
    title: 'Bộ 15 đề kiểm tra giữa kì 1 Toán lớp 5',
    subtitle: '15 đề kiểm tra giữa kì 1 môn Toán lớp 5 (trắc nghiệm + tự luận), in A4 như đề thật, kèm đáp án',
    price: 29000,
    oldPrice: 149000,
    emoji: '🔢',
    bullets: ['15 đề kiểm tra giữa kì 1 Toán lớp 5 (Đề 1 → Đề 15)', 'Phân số thập phân, hỗn số, số thập phân, đổi đơn vị đo, bài toán tỉ lệ', 'Phần đáp án ở cuối bộ, in bao nhiêu lần cũng được trong 12 tháng'],
    grade: 5,
    subjects: ['toan'],
  },
  {
    slug: 'de-hoc-ki-1-toan-lop-5',
    codePrefix: 'DLHKTL5',
    kind: 'thi-lop-1',
    title: 'Bộ 20 đề kiểm tra học kì 1 Toán lớp 5',
    subtitle: '20 đề kiểm tra cuối học kì 1 môn Toán lớp 5 (40 phút: trắc nghiệm 6 câu, tự luận 5 bài), in A4 như đề thật, có hình vẽ, kèm đáp án và lời giải',
    price: 29000,
    oldPrice: 199000,
    emoji: '🧮',
    bullets: ['20 đề kiểm tra cuối học kì 1 môn Toán lớp 5 (Đề 1 → Đề 20): trắc nghiệm 3 điểm, tự luận 7 điểm', 'Bốn phép tính với số thập phân, tổng – tỉ, hiệu – tỉ, đổi đơn vị, diện tích tam giác, hình thang, hình tròn, bài vận dụng', 'Phần đáp án và lời giải ở cuối bộ, in bao nhiêu lần cũng được trong 12 tháng'],
    grade: 5,
    subjects: ['toan'],
  },
  hk1(1, ['toan', 'tieng-viet', 'tieng-anh'], 29000, 199000),
  hk1(2, ['toan', 'tieng-viet'], 29000, 149000),
  hk1(3, ['toan', 'tieng-viet'], 29000, 149000),
  hk1(4, ['toan'], 29000, 99000),
  hk1(5, ['toan'], 29000, 99000),
];

/** Khóa quyền trong cookie khv_access. */
export const packKey = (slug: string) => `goi:${slug}`;

export const getPack = (slug: string) => PACKS.find((p) => p.slug === slug);

/**
 * Gói "Bộ đề ôn thi HK1 lớp N" (kind 'de-hk1', đề lấy từ API /exams của /de-thi cũ) TẠM ẨN: đề thi giờ ở các
 * khu /thi-lop-N và các gói 'thi-lop-1'. Vẫn giữ trong PACKS để mã kích hoạt / thanh toán / trang in của người
 * đã mua còn chạy — chỉ không chào bán (không có trên /goi-tai-lieu với người chưa mua, không mời mua, không vào sitemap).
 * Đặt false để bán lại như cũ.
 */
export const GOI_CU_TAM_AN = true;
export const chaoBan = (p: Pack) => !(GOI_CU_TAM_AN && p.kind === 'de-hk1');

/** Gói bộ đề HK1 chứa đề của môn/lớp này (để mời mua ở trang làm đề). */
export const hk1PackFor = (grade: number, subject: string) =>
  PACKS.find((p) => p.kind === 'de-hk1' && chaoBan(p) && p.grade === grade && p.subjects?.includes(subject));
export const packForPrefix = (prefix: string) => PACKS.find((p) => p.codePrefix === prefix);
