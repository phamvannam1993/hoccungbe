// Tiếng Việt lớp 1 — phiếu chính tả g/gh (kèm ng/ngh, c/k), hai phiếu "Bài tập chính tả" và Phiếu ôn giữa học kì I
// số 01. Nội dung tự soạn (không chép sách, đề in hay tài liệu nào), chia từ kho chung ./kho (PHAN_BO.ggh, .ct, .on);
// slug và tên phiếu giữ nguyên. Tranh là emoji (vẽ bằng SVG), không dùng ảnh. Ô chữ: bấm để chọn âm/vần.

import type { RawBlock, RawPhieu } from './kieu';
import { CAP_AM, PHAN_BO, boDau, mulberry32, noi, oTranh, tachTieng, tron, type PhanCt, type Tranh } from './kho';

/* ───────────── Phiếu g/gh – ng/ngh – c/k ───────────── */

/** Thứ tự ưu tiên chọn tiếng để khoét âm đầu; bỏ các tiếng "con", "cái", "cây"… */
const UU_TIEN = ['g', 'gh', 'ng', 'ngh', 'k', 'c'];
const TIENG_CHUNG = new Set(['con', 'cái', 'cây', 'cuốn', 'cốc']);
const oAmDau = (x: Tranh) => {
  const ds = x.tu.split(' ');
  const ung = ds.map((s, i) => ({ i, am: tachTieng(s).am })).filter((v) => CAP_AM[v.am] && !TIENG_CHUNG.has(ds[v.i]));
  const v = ung.sort((p, q) => UU_TIEN.indexOf(p.am) - UU_TIEN.indexOf(q.am))[0];
  if (!v) throw new Error(`Không có âm g/gh, ng/ngh, c/k trong "${x.tu}"`);
  ds[v.i] = `[[t:${v.am}/${CAP_AM[v.am].join(',')}]]${ds[v.i].slice(v.am.length)}`;
  return ds.join(' ');
};
const GGH = PHAN_BO.ggh;

/* ───────────── Phiếu bài tập chính tả ───────────── */

const cap = (ds: string[][]) => [...new Set(ds.map((o) => [...o].sort().join('/')))].join(', ');

const phieuCt = (a: PhanCt, so: number): RawPhieu => {
  const r = mulberry32(so * 4241 + 13);
  const tranh = tron(a.noi, r);
  const chu = tron(a.noi, r);
  return {
    slug: `tieng-viet-chinh-ta-phieu-${so}`,
    title: `Bài tập chính tả lớp 1 – Phiếu ${so}`,
    description: `Nối từ với tranh, điền âm đầu (${cap(a.am.map((x) => x.am![1]))}), điền vần (${cap(a.van.map((x) => x.van![1]))}), chọn tiếng viết đúng (${a.chon.map((c) => c.nhom).join(', ')}).`,
    mon: 'tieng-viet',
    kieu: 'ct',
    head: ['BÀI TẬP CHÍNH TẢ'],
    thoiGian: 30,
    bai: [
      {
        title: 'Bài 1: Nối mỗi từ với hình vẽ của nó',
        blocks: [{ t: 'match', layout: 'cols', top: chu.map((x) => ({ text: x.tu })), bottom: tranh.map((x) => ({ emoji: x.emoji })), pairs: chu.map((x) => tranh.indexOf(x)), topShape: 'word' }],
      },
      {
        title: 'Bài 2: Nhìn tranh, chọn âm đầu còn thiếu',
        blocks: [{ t: 'cards', cols: 4, items: a.am.map((x) => ({ emoji: x.emoji, word: oTranh(x, 'am', r) })) }],
      },
      {
        title: 'Bài 3: Nhìn tranh, chọn vần còn thiếu',
        blocks: [{ t: 'cards', cols: 4, items: a.van.map((x) => ({ emoji: x.emoji, word: oTranh(x, 'van', r) })) }],
      },
      {
        title: 'Bài 4: Chọn tiếng viết đúng trong mỗi câu',
        blocks: [{ t: 'lines', items: a.chon.map((c, i) => `${'abcd'[i]}) ${c.cau}`) }],
      },
    ],
  };
};

/* ───────────── Phiếu ôn giữa học kì I ───────────── */

const phieuOn = (): RawPhieu => {
  const a = PHAN_BO.on;
  const r = mulberry32(9001);
  const cuoi = (x: Tranh) => x.tu.split(' ').pop()!;
  const vanHoi = a.hoi[0].van![0];
  const hoi = tron(a.hoi, r);
  const amDoc = [...new Set(a.tu.map((s) => tachTieng(s.split(' ')[0]).am).filter(Boolean))].slice(0, 5);
  const vanDoc = [...new Set(a.tu.map((s) => boDau(tachTieng(s.split(' ').pop()!).van)))].slice(0, 5);
  const trai = a.noiCau.flatMap((d) => d.cau.map((c) => c.split('{}')[0].trim()));
  const phai = a.noiCau.flatMap((d) => d.cau.map((c, i) => `${d.tu[i]}${c.split('{}')[1]}`));
  const thuTuA = tron(trai.map((_, i) => i), r);
  const thuTuB = tron(phai.map((_, i) => i), r);
  const docBai: RawBlock[] = [
    { t: 'text', text: '1 – Đọc âm, vần:', italic: true },
    { t: 'text', text: `${amDoc.join('   ')}   ·   ${vanDoc.join('   ')}`, center: true },
    { t: 'text', text: '2 – Đọc từ:', italic: true },
    { t: 'grid', border: true, rows: [a.tu.slice(0, 3), a.tu.slice(3, 6)] },
    { t: 'text', text: '3 – Đọc bài rồi trả lời câu hỏi:', italic: true },
    { t: 'text', text: a.doc.ten, center: true },
    { t: 'text', text: a.doc.noi },
    { t: 'text', text: `❓ ${a.doc.hoi}` },
  ];
  return {
    slug: 'tieng-viet-on-giua-ki-1-phieu-1',
    title: 'Phiếu ôn giữa học kì 1 – Tiếng Việt lớp 1 – Phiếu số 01',
    description: `Đọc âm, vần, từ và bài "${a.doc.ten}" (phụ huynh nghe bé đọc); tìm tiếng có vần ${vanHoi}, điền âm – vần theo tranh, chọn tiếng viết đúng, nối thành câu.`,
    mon: 'tieng-viet',
    kieu: 'tv-phieu',
    head: ['PHIẾU SỐ: 01', 'PHIẾU ÔN GIỮA HỌC KÌ I', 'NĂM HỌC 2026 - 2027', 'MÔN: TIẾNG VIỆT 1 (Thời gian làm bài 40 phút)'],
    thoiGian: 40,
    phan: { 0: 'PHẦN 1: ĐỌC THÀNH TIẾNG', 1: 'PHẦN 2: ĐỌC HIỂU VÀ BÀI TẬP' },
    bai: [
      { title: 'A. Bé đọc to cho người lớn nghe — phần này không chấm trên máy', diem: 0, blocks: docBai },
      {
        title: `1 – Tiếng nào có vần ${vanHoi}? (2 điểm) — khoanh tròn chữ cái trước tiếng đúng`,
        diem: 2,
        blocks: [
          { t: 'cards', cols: 3, items: hoi.map((x) => ({ emoji: x.emoji, word: x.tu })) },
          { t: 'mc', opts: hoi.map(cuoi), ans: cuoi(a.hoi[0]), cols: 3 },
        ],
      },
      {
        title: '2 – Nhìn tranh, chọn âm hoặc vần còn thiếu (3 điểm)',
        diem: 3,
        blocks: [{ t: 'cards', cols: 4, items: a.dien.map(({ x, loai }) => ({ emoji: x.emoji, word: oTranh(x, loai, r) })) }],
      },
      {
        title: '3 – Chọn tiếng viết đúng (2 điểm)',
        diem: 2,
        blocks: [{ t: 'lines', items: a.chon.map((c, i) => `${'ab'[i]}) ${c.cau}`) }],
      },
      {
        title: '4 – Nối cho thành câu (3 điểm)',
        diem: 3,
        blocks: [noi(thuTuA.map((i) => trai[i]), thuTuB.map((i) => phai[i]), thuTuA.map((i) => thuTuB.indexOf(i)))],
      },
    ],
  };
};

export const DE_TV: RawPhieu[] = [
  {
    slug: 'tieng-viet-chinh-ta-g-gh',
    title: 'Phiếu bài tập chính tả lớp 1 – Phân biệt g/gh',
    description: `${GGH.length} tranh: điền g hay gh, ng hay ngh, c hay k vào chỗ trống. Ghi nhớ: gh, ngh, k đứng trước i, e, ê.`,
    mon: 'tieng-viet',
    kieu: 'ct-gh',
    head: ['Phiếu bài tập chính tả lớp 1', 'g/gh – ng/ngh – c/k'],
    thoiGian: 30,
    bai: [
      {
        title: 'Nhìn tranh rồi điền g hay gh, ng hay ngh, c hay k:',
        blocks: [
          { t: 'text', italic: true, text: 'Ghi nhớ: gh, ngh, k đứng trước i, e, ê; g, ng, c đứng trước các âm còn lại.' },
          { t: 'cards', cols: 6, numbered: true, items: GGH.map((x, i) => ({ emoji: x.emoji, word: `${i + 1}. ${oAmDau(x)}` })) },
        ],
      },
    ],
  },
  phieuCt(PHAN_BO.ct[0], 1),
  phieuCt(PHAN_BO.ct[1], 2),
  phieuOn(),
];
