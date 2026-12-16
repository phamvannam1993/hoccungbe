/* Kiểm tra đề Tiếng Anh lớp 1–5 trước khi lên trang.  npx tsx scripts/kiem-de-tieng-anh.ts   (LOP=3 để chỉ một lớp)
 *
 * Lỗi (✗, thoát mã 1): biên dịch hỏng, tổng điểm ≠ 10, slug trùng / sai mẫu, đáp án dồn một vị trí, lời nghe sai
 * định dạng hoặc có tiếng Việt, bài nghe không có câu chấm, ảnh không có trong kho, thiếu phần kĩ năng, ô liệt kê.
 * Cảnh báo (!): bộ chưa đủ 5 đề, hai đề trùng nhiều câu, một từ làm đáp án quá 2 lần trong đề, câu nghe lặp giữa hai bài.
 */
import path from 'node:path';
import { chuan, nhomLietKe, type Blank, type Block, type Phieu } from '../app/thi-lop-1/kieu';
import KHO_ANH from '../app/thi-lop-1/kho-tieng-anh/anh.json';
import { slugTu } from '../app/thi-lop-1/ta';
import { bienDich, chonLop } from './ta-de/tat-ca';

/** URL ảnh S3 → từ (dạng slug) */
const TU_ANH = new Map(Object.entries(KHO_ANH as Record<string, { url: string }>).map(([tu, v]) => [v.url, slugTu(tu)]));

const KI = ['cuoi-hk1', 'cuoi-hk2', 'on-tap-hk1'];
const VIET = /[àáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ]/i;
const loi: string[] = [];
const canh: string[] = [];

const viTri = (b: Blank): number | null => {
  if (b.kind === 'mc') return Number(b.ans[0]);
  if (b.kind === 't' && b.opts && !(b.opts.length === 2 && b.opts.includes('T') && b.opts.includes('F'))) return b.opts.indexOf(b.ans[0]);
  return null;
};
const phang = (bs: Block[]): Block[] => bs.flatMap((b) => (b.t === 'row' ? phang(b.cols.flat()) : [b]));
const chuCau = (p: Phieu) =>
  new Set(
    p.bai
      .flatMap((b) => phang(b.blocks).filter((x) => x.t !== 'img'))
      .map((b) => JSON.stringify(b).replace(/"b":"o\d+"|"o\d+"/g, ''))
      .filter((s) => s.length > 60),
  );

for (const { lop, de } of chonLop()) {
  let ds: Phieu[];
  try {
    ds = bienDich(de);
  } catch (e) {
    loi.push(`lớp ${lop}: biên dịch lỗi — ${(e as Error).message}`);
    continue;
  }
  const slugs = new Set<string>();
  const demLop = [0, 0, 0, 0];
  for (const p of ds) {
    const ten = `lớp ${lop} · ${p.slug}`;
    if (!new RegExp(`^tieng-anh-lop-${lop}-(${KI.join('|')})-de-[1-9]\\d*$`).test(p.slug)) loi.push(`${ten}: slug sai mẫu`);
    if (slugs.has(p.slug)) loi.push(`${ten}: slug trùng`);
    slugs.add(p.slug);
    const tong = p.bai.reduce((s, b) => s + b.diem, 0);
    if (Math.abs(tong - 10) > 1e-6) loi.push(`${ten}: tổng điểm ${tong} ≠ 10`);
    if (nhomLietKe(p.blanks).length) loi.push(`${ten}: có ô điền nhiều đáp án nằm cùng dòng (bị chấm kiểu liệt kê) — tách mỗi ô một dòng`);

    // Phần kĩ năng
    const phan = Object.values(p.phan ?? {}).join(' ').toUpperCase();
    // Đề ôn tập (theo đề cương nhà trường) chỉ đọc – viết, không có phần nghe.
    const can = p.slug.includes('-on-tap-') ? [] : lop >= 3 ? ['LISTENING', 'READING', 'WRITING'] : ['LISTENING'];
    if (p.slug.includes('cuoi-') && lop >= 3) can.push('SPEAKING');
    for (const c of can) if (!phan.includes(c)) loi.push(`${ten}: thiếu phần ${c}`);

    // Vị trí đáp án đúng
    const vt = Object.values(p.blanks).map(viTri).filter((x): x is number => x !== null && x >= 0);
    // Cân A/B/C/D cả lớp chỉ tính câu có từ 3 lựa chọn (câu 2 lựa chọn tự nhiên chỉ rơi vào A/B).
    const soLC = new Map<string, number>();
    for (const bai of p.bai) for (const b of phang(bai.blocks)) if (b.t === 'mc') soLC.set(b.b, b.opts.length);
    for (const b of Object.values(p.blanks)) {
      const v = viTri(b);
      const n = b.kind === 'mc' ? soLC.get(b.id) : b.opts?.length;
      if (v !== null && v >= 0 && v < 4 && (n ?? 0) >= 3) demLop[v]++;
    }
    if (vt.length >= 5) {
      const max = Math.max(...[0, 1, 2, 3].map((k) => vt.filter((v) => v === k).length));
      if (max / vt.length > 0.5) loi.push(`${ten}: ${max}/${vt.length} câu chọn có đáp án cùng một vị trí — xếp lại cho đều A/B/C/D`);
    }
    const tf = Object.values(p.blanks).filter((b) => b.kind === 't' && b.opts?.join() === 'T,F');
    if (tf.length >= 3 && (tf.every((b) => b.ans[0] === 'T') || tf.every((b) => b.ans[0] === 'F'))) loi.push(`${ten}: câu Đúng/Sai toàn ${tf[0].ans[0]}`);

    // Lặp trong một đề: một từ làm đáp án đúng quá 2 lần (ô chữ + tranh đúng của câu chọn tranh),
    // một câu nghe xuất hiện ở hai bài.
    const demTu = new Map<string, number>();
    const them = (w: string) => demTu.set(w, (demTu.get(w) ?? 0) + 1);
    const BO_QUA = /^(t|f|yes|no|true|false|a|an|the|is|are|am|i|it|in|on|at)$/;
    for (const b of Object.values(p.blanks)) {
      if (b.kind !== 't' && b.kind !== 'w') continue;
      const w = chuan(b.ans[0].split('|')[0]);
      if (/^[a-z][a-z' -]*$/.test(w) && w.length >= 3 && !BO_QUA.test(w) && w.split(' ').length <= 2) them(w);
    }
    const cauNghe = new Map<string, Set<number>>();
    p.bai.forEach((bai, i) => {
      let tranh: string[] = [];
      for (const b of phang(bai.blocks)) {
        if (b.t === 'cards') tranh = b.items.map((x) => (x.img ? (TU_ANH.get(x.img) ?? path.basename(x.img)) : ''));
        if (b.t === 'mc' && b.opts.every((o, k) => !o || o === 'ABCD'[k]) && tranh.length) {
          const w = tranh[+p.blanks[b.b].ans[0]];
          if (w) them(w.replace(/-/g, ' '));
        }
        if (b.t === 'nghe')
          for (const l of b.loi.filter((x) => !x.startsWith('K: '))) {
            const s = chuan(l.slice(3));
            if (s.split(' ').length < 3) continue; // câu đáp ngắn (Yes, it is.) lặp là bình thường
            cauNghe.set(s, (cauNghe.get(s) ?? new Set()).add(i));
          }
      }
    });
    for (const [w, n] of demTu) if (n > 2) canh.push(`${ten}: "${w}" làm đáp án ${n} lần (tối đa 2)`);
    for (const [s, bs] of cauNghe) if (bs.size > 1) canh.push(`${ten}: câu nghe "${s}" lặp ở bài ${[...bs].map((x) => x + 1).join(', ')}`);

    // Nghe, ảnh
    p.bai.forEach((bai, i) => {
      for (const b of phang(bai.blocks)) {
        if (b.t === 'nghe') {
          if (!bai.coO) loi.push(`${ten}: bài ${i + 1} có đoạn nghe nhưng không có câu máy chấm`);
          for (const l of b.loi) if (VIET.test(l)) loi.push(`${ten}: lời nghe có tiếng Việt: ${l}`);
          if (b.loi.length < 2) loi.push(`${ten}: bài nghe quá ngắn`);
          if (!b.src.startsWith('https://')) loi.push(`${ten}: ${b.qr} chưa có trên S3 — chạy scripts/tao-nghe-tieng-anh.ts`);
        }
      }
      for (const [, s] of JSON.stringify(bai.blocks).matchAll(/"\/thieu-anh\/([a-z0-9-]+)"/g))
        loi.push(`${ten}: ảnh "${s}" không có trong kho (app/thi-lop-1/kho-tieng-anh/anh.json — admin gắn ảnh rồi chạy scripts/ta-de/cap-nhat-kho-anh.ts)`);
    });
  }

  // Cả lớp
  const tongVt = demLop.reduce((a, b) => a + b, 0);
  if (tongVt >= 40) {
    const it = demLop.slice(0, 3).map((x) => x / tongVt);
    if (it.some((x) => x < 0.15)) loi.push(`lớp ${lop}: đáp án lệch vị trí A/B/C/D = ${demLop.join('/')}`);
  }
  for (const ki of KI) {
    const bo = ds.filter((p) => p.slug.includes(`-${ki}-`));
    if (bo.length && bo.length !== 5 && !ki.startsWith('on-tap')) canh.push(`lớp ${lop} · ${ki}: ${bo.length} đề (cần 5)`);
    for (let i = 0; i < bo.length; i++)
      for (let j = i + 1; j < bo.length; j++) {
        const a = chuCau(bo[i]);
        const b = chuCau(bo[j]);
        const chung = [...a].filter((x) => b.has(x)).length;
        if (chung > 2) canh.push(`${bo[i].slug} và ${bo[j].slug}: ${chung} câu giống hệt nhau`);
      }
  }
  console.log(`lớp ${lop}: ${ds.length} đề, vị trí đáp án A/B/C/D = ${demLop.join('/')}`);
}

canh.forEach((c) => console.log(`! ${c}`));
loi.forEach((c) => console.log(`✗ ${c}`));
if (loi.length) process.exit(1);
console.log('✓ đề Tiếng Anh hợp lệ');
