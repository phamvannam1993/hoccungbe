/* Cập nhật app/thi-lop-1/kho-tieng-anh/anh.json (URL ảnh S3 mà đề dùng thẳng) từ kho ảnh từ vựng (GET /api/vocab-images) — chạy sau khi admin gắn ảnh mới
 * ở /admin/vocabulary.  npx tsx scripts/ta-de/cap-nhat-kho-anh.ts
 * Chỉ lấy ảnh từ vựng tiếng Anh (bỏ "am-van:" của Tiếng Việt và "phonics:"); một từ có ở nhiều chủ đề thì giữ khoá cũ.
 * In ra các từ mới có ảnh để soạn lại câu đang chỉ có chữ thành câu có tranh.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const API = process.env.API_URL || 'https://api.behayhoc.com';
const FILE = path.join(__dirname, '..', '..', 'app', 'thi-lop-1', 'kho-tieng-anh', 'anh.json');

async function main() {
  const res = await fetch(`${API}/api/vocab-images`);
  if (!res.ok) throw new Error(`GET /api/vocab-images → ${res.status}`);
  const map = (await res.json()) as Record<string, string>;
  const cu = JSON.parse(readFileSync(FILE, 'utf8')) as Record<string, { khoa: string; url: string }>;
  const moi: Record<string, { khoa: string; url: string }> = { ...cu };
  const them: string[] = [];
  for (const [khoa, url] of Object.entries(map)) {
    const [chuDe, ...con] = khoa.split(':');
    if (!con.length || chuDe === 'am-van' || chuDe === 'phonics') continue;
    const tu = con.join(':').toLowerCase();
    if (cu[tu] && cu[tu].khoa !== khoa) continue; // giữ ảnh đang dùng
    if (!cu[tu] && !moi[tu]) them.push(tu);
    moi[tu] = { khoa, url };
  }
  writeFileSync(FILE, JSON.stringify(moi, null, 1).replace(/^ +/gm, '') + '\n');
  console.log(`Kho: ${Object.keys(moi).length} từ có ảnh (thêm ${them.length}).`);
  if (them.length) console.log('Mới có ảnh:', them.sort().join(', '));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
