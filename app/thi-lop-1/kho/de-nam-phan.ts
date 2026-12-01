// Khuôn đề 5 phần cho đề luyện cuối kì 1 (../de-tv-ck1-luyen.ts) và đề kiểm tra cuối kì 1 (../de-tv-ck1-a.ts, -b.ts):
// 1. Đọc thành tiếng + câu hỏi miệng, 2. Viết chính tả — không chấm trên máy (diem 0);
// 3. Đọc hiểu (viết tiếp câu), 4. Nối, 5. Chọn tiếng viết đúng / chọn từ điền chỗ trống — máy chấm, quy về thang 10.
// Nội dung lấy từ PHAN_BO (./index.ts) — tự soạn, không dùng tranh.

import type { RawBai, RawPhieu } from '../kieu';
import { cham, doan, khong, mulberry32, noi, t, thang10, tron, viet, type PhanNam } from './index';

export type KhuonDe = { slug: string; title: string; head: string[] };

export function deNamPhan(a: PhanNam, seed: number, khuon: KhuonDe): RawPhieu {
  const r = mulberry32(seed);
  const { doc, hieu, ct } = a;
  const tho = doc.noi.includes('\n');

  // Bài 4: nối — xáo cả hai cột
  const thuTuA = tron(hieu.noi_.map((_, i) => i), r);
  const thuTuB = tron(hieu.noi_.map((_, i) => i), r);
  const bai4 = cham(1, '4. Dựa vào bài đọc hiểu, em hãy nối cho đúng (1 điểm)', [
    noi(thuTuA.map((i) => hieu.noi_[i][0]), thuTuB.map((i) => hieu.noi_[i][1]), thuTuA.map((i) => thuTuB.indexOf(i))),
  ]);

  // Bài 5: chọn tiếng viết đúng (2 câu, 2 nhóm âm/vần) hoặc chọn từ điền chỗ trống
  let bai5: RawBai;
  let moTa5: string;
  if (a.chon) {
    const [c1, c2] = a.chon;
    bai5 = cham(1, '5. Em hãy chọn tiếng viết đúng (1 điểm)', [{ t: 'lines', items: [`a) ${c1.cau}`, `b) ${c2.cau}`] }]);
    moTa5 = `chọn tiếng viết đúng (${c1.nhom}, ${c2.nhom})`;
  } else {
    const d = a.dien!;
    const opts = tron([...d.tu], r);
    bai5 = cham(1, `5. Chọn từ thích hợp điền vào chỗ trống: ${opts.join(', ')} (1 điểm)`, [
      { t: 'lines', items: d.cau.map((c, i) => `${'ab'[i]}) ${c.replace('{}', t(d.tu[i], opts))}`) },
    ]);
    moTa5 = `chọn từ "${d.tu[0]}", "${d.tu[1]}" điền vào chỗ trống`;
  }

  return {
    slug: khuon.slug,
    title: khuon.title,
    description: `Đọc ${tho ? 'bài thơ' : 'bài'} "${doc.ten}", viết chính tả, đọc hiểu "${hieu.ten}", nối câu theo bài đọc, ${moTa5}.`,
    mon: 'tieng-viet',
    kieu: 'tv-hk1',
    head: khuon.head,
    thoiGian: 40,
    phan: { 0: 'I. Đọc thành tiếng', 1: 'II. Viết chính tả', 2: 'III. Đọc hiểu và bài tập' },
    bai: thang10([
      khong('1. Đọc thành tiếng (4 điểm) — người lớn nghe bé đọc rồi hỏi bé', [...doan(doc.ten, doc.noi), { t: 'text', text: `❓ ${doc.hoi}` }]),
      khong('2. Viết chính tả (2 điểm) — người lớn đọc cho bé viết', [viet(4, ct, true)]),
      cham(2, '3. Đọc hiểu (2 điểm) — đọc thầm rồi viết tiếp cho đúng', [...doan(hieu.ten, hieu.noi), { t: 'lines', items: hieu.cau }]),
      bai4,
      bai5,
    ]),
  };
}
