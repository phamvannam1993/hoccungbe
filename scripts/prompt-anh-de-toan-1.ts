/* In danh sách prompt vẽ tranh cho đề Toán lớp 1 cuối kì 1 (app/thi-lop-1/tranh-anh.ts) ra Markdown.
 *   npx tsx scripts/prompt-anh-de-toan-1.ts > docs/prompt-anh-de-toan-1.md
 * Vẽ xong: lưu PNG vào public/assets/de-toan-1/<tên>.png, đếm lại đúng số lượng, thêm tên vào ANH_DA_CO. */
import { danhSachPrompt } from '../app/thi-lop-1/tranh-anh';

const ds = danhSachPrompt();
console.log(`# Prompt vẽ tranh – Đề Toán lớp 1 cuối kì 1 (${ds.length} ảnh)\n`);
console.log('Lưu mỗi ảnh thành `public/assets/de-toan-1/<tên>.png`. Vẽ xong **đếm lại** đúng số lượng ở cột "Kiểm" rồi mới dùng.\n');
let nhom = '';
for (const x of ds) {
  if (x.dung !== nhom) console.log(`\n## ${(nhom = x.dung)}\n`);
  console.log(`### ${x.ten}.png\nKiểm: ${x.kiem}\n\n\`\`\`\n${x.prompt}\n\`\`\`\n`);
}
