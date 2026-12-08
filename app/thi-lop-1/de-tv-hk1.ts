// 23 đề "Kiểm tra học kì 1" môn Tiếng Việt lớp 1 — nội dung tự soạn (không chép sách, đề in hay tài liệu nào),
// chia từ kho chung ./kho (PHAN_BO.hk1). Slug và tên đề giữ nguyên (gói in 'de-tieng-viet-hk1-lop-1').
// Mỗi đề: I. Đọc thành tiếng (lưới 12 từ + bài đọc, câu hỏi miệng) — không chấm trên máy (diem 0);
// II. Đọc hiểu (khoanh ý đúng, nối câu theo bài) và bài tập (điền âm/vần theo tranh, nối từ với tranh, chọn tiếng
// viết đúng) — máy chấm, quy về thang 10; III. Viết: tập chép (diem 0). Tranh là emoji, không dùng ảnh.

import type { RawBlock, RawPhieu } from './kieu';
import { PHAN_BO, cham, doan, khong, mulberry32, noi, oTranh, thang10, tron, viet, type PhanHk1 } from './kho';

const deHk1 = (a: PhanHk1, n: number): RawPhieu => {
  const r = mulberry32(n * 3571 + 77);
  const { tu, doc, hieu, ct, dien, chon } = a;

  const tn = hieu.tn;
  const tnOpts = tron(tn.opts, r);
  const thuTuA = tron(hieu.noi_.map((_, i) => i), r);
  const thuTuB = tron(hieu.noi_.map((_, i) => i), r);

  // Nối từ (trên) với tranh emoji (dưới)
  const tranh = tron(a.noi, r);
  const chu = tron(a.noi, r);
  const noiTranh: RawBlock = {
    t: 'match',
    layout: 'cols',
    top: chu.map((x) => ({ text: x.tu })),
    bottom: tranh.map((x) => ({ emoji: x.emoji })),
    pairs: chu.map((x) => tranh.indexOf(x)),
    topShape: 'word',
  };

  return {
    slug: `tieng-viet-hk1-de-${n}`,
    title: `Kiểm tra học kì 1 – Tiếng Việt lớp 1 – Đề ${n}`,
    description: `Đọc các từ và bài "${doc.ten}", đọc hiểu "${hieu.ten}" (khoanh ý đúng, nối câu), điền âm – vần theo tranh, nối từ với tranh, chọn tiếng viết đúng (${chon.nhom}), tập chép.`,
    mon: 'tieng-viet',
    kieu: 'tv-hk1',
    head: [`ĐỀ ${n}`, 'KIỂM TRA HỌC KÌ I MÔN TIẾNG VIỆT'],
    thoiGian: 40,
    phan: { 0: 'I. Đọc thành tiếng', 1: 'II. Đọc hiểu', 3: 'Bài tập', 6: 'III. Viết' },
    bai: thang10([
      khong('a) Bé đọc to các từ trong bảng · b) Bé đọc bài sau rồi trả lời câu hỏi — người lớn nghe và chấm', [
        { t: 'grid', border: true, rows: [tu.slice(0, 4), tu.slice(4, 8), tu.slice(8, 12)] },
        ...doan(doc.ten, doc.noi),
        { t: 'text', text: `❓ ${doc.hoi}` },
      ]),
      cham(1, `Câu 1. Em đọc thầm bài "${hieu.ten}" rồi khoanh vào chữ cái trước ý đúng`, [
        ...doan(hieu.ten, hieu.noi),
        { t: 'mc', q: tn.q, opts: tnOpts, ans: tn.ans, cols: tnOpts.some((o) => o.length > 22) ? 1 : 3 },
      ]),
      cham(1, `Câu 2. Theo bài "${hieu.ten}", ai làm gì? Em nối cho đúng`, [
        noi(thuTuA.map((i) => hieu.noi_[i][0]), thuTuB.map((i) => hieu.noi_[i][1]), thuTuA.map((i) => thuTuB.indexOf(i))),
      ]),
      cham(2, 'Câu 3. Em nhìn tranh, chọn âm hoặc vần còn thiếu', [
        { t: 'cards', cols: 4, items: tron(dien, r).map(({ x, loai }) => ({ emoji: x.emoji, word: oTranh(x, loai, r) })) },
      ]),
      cham(1, 'Câu 4. Em nối mỗi từ với hình vẽ của nó', [noiTranh]),
      cham(1, 'Câu 5. Em chọn tiếng viết đúng chính tả', [{ t: 'lines', items: [chon.cau] }]),
      khong('Tập chép — bé nhìn mẫu rồi chép vào ô li', [viet(Math.max(3, ct.split('\n').length + 1), ct, true)]),
    ]),
  };
};

export const DE_TV_HK1: RawPhieu[] = PHAN_BO.hk1.map((a, i) => deHk1(a, i + 1));
