// Kiểm bộ tờ đề /thi-lop-1: biên dịch toàn bộ (giai.ts ném lỗi nếu phép tính âm / nhiều nghiệm / không giải được),
// rồi soát slug trùng, tranh thiếu file, bài không có ô nào, điểm vượt thang.
// Chạy: npx tsx scripts/kiem-thi-lop-1.ts
import { existsSync } from 'node:fs';
import { THI_LOP_1 as L1 } from '../app/thi-lop-1/de';
import { THI_LOP_2 } from '../app/thi-lop-2/de';
import { THI_LOP_3 } from '../app/thi-lop-3/de';
import { THI_LOP_4 } from '../app/thi-lop-4/de';
import { THI_LOP_5 } from '../app/thi-lop-5/de';
import { chamPhieu, diemGhi, nhomLietKe } from '../app/thi-lop-1/kieu';

const THI_LOP_1 = [...L1, ...THI_LOP_2, ...THI_LOP_3, ...THI_LOP_4, ...THI_LOP_5];

let loi = 0;
const bao = (m: string) => {
  loi++;
  console.error('✗', m);
};
const slugs = new Set<string>();
for (const p of THI_LOP_1) {
  if (slugs.has(p.slug)) bao(`slug trùng: ${p.slug}`);
  slugs.add(p.slug);
  const json = JSON.stringify(p.bai);
  for (const m of json.matchAll(/"(?:img|src)":"([^"]+)"/g)) if (!existsSync(m[1].startsWith('/') ? (/\.\w+$/.test(m[1]) ? `public${m[1]}` : `public${m[1]}.webp`) : `public/thi-lop-1/${m[1]}.webp`)) bao(`${p.slug}: thiếu tranh ${m[1]}`);
  const max = p.bai.reduce((s, b) => s + b.diem, 0);
  if (max > 10.001) bao(`${p.slug}: tổng điểm ${max} > 10`);
  p.bai.forEach((b) => {
    // Bài không có ô (đọc, viết tay) chỉ được có điểm khi đề in rõ "(x điểm)" — trang làm bài ghi chú bố mẹ chấm phần này
    if (b.diem > 0 && !b.coO && diemGhi(b.title) === undefined) bao(`${p.slug} ${b.title}: có điểm mà không có ô nào`);
    const g = diemGhi(b.title);
    if (g !== undefined && Math.abs(g - b.diem) > 1e-6) bao(`${p.slug} ${b.title}: đề ghi ${g} điểm mà chấm ${b.diem}`);
  });
  // Điền đúng hết theo đáp án mẫu (ô liệt kê mỗi ô một giá trị) → phải được đúng điểm tối đa
  const ans: Record<string, string> = {};
  for (const b of Object.values(p.blanks)) {
    if (b.kind !== 'eq') ans[b.id] = b.ans[0];
    else if (b.any) ans[b.id] = JSON.stringify(['1', '+', '1', '2']);
    else {
      const m = /^(\d+)([+-])(\d+)=(\d+)$/.exec(b.ans[0]);
      if (m) ans[b.id] = JSON.stringify([m[1], m[2], m[3], m[4]]);
    }
  }
  for (const ids of nhomLietKe(p.blanks)) ids.forEach((id, k) => (ans[id] = p.blanks[id].ans[k]));
  const kq = chamPhieu(p, ans);
  if (Math.abs(kq.diem - kq.max) > 1e-6) bao(`${p.slug}: điền đúng hết chỉ được ${kq.diem}/${kq.max}`);
  // Điền trùng một giá trị vào cả nhóm liệt kê → chỉ một ô được tính
  for (const ids of nhomLietKe(p.blanks)) {
    const k2 = chamPhieu(p, { ...ans, ...Object.fromEntries(ids.map((id) => [id, p.blanks[ids[0]].ans[0]])) });
    if (ids.filter((id) => k2.dung[id]).length !== 1) bao(`${p.slug}: nhóm liệt kê ${ids.join(',')} nhận giá trị trùng`);
  }
  console.log(`✓ ${p.slug} — ${p.bai.length} bài, ${p.soO} ô, ${max} điểm`);
}
console.log(`\n${THI_LOP_1.length} tờ đề`);
if (loi) {
  console.error(`${loi} lỗi`);
  process.exit(1);
}
