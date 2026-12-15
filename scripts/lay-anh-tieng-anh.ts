/* Tải ảnh từ vựng mà các đề Tiếng Anh dùng (anh('cat') → /thi-tieng-anh/anh/cat.webp) từ kho vocab_images
 * (danh sách scripts/ta-de/anh-co-san.json) về public/thi-tieng-anh/anh/, thu nhỏ còn 360px webp.
 * Ảnh đã có thì bỏ qua. Từ không có trong kho → báo lỗi (đổi câu đó sang dạng chữ hoặc nhờ admin thêm ảnh).
 *   npx tsx scripts/lay-anh-tieng-anh.ts
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { slugTu } from '../app/thi-lop-1/ta';
import { bienDich, chonLop } from './ta-de/tat-ca';

const KHO: Record<string, { khoa: string; url: string }> = JSON.parse(readFileSync(path.join(__dirname, 'ta-de', 'anh-co-san.json'), 'utf8'));
const theoSlug = new Map(Object.entries(KHO).map(([tu, v]) => [slugTu(tu), v]));
const OUT = path.join(__dirname, '..', 'public', 'thi-tieng-anh', 'anh');

const canAnh = new Set<string>();
const duyet = (x: unknown) => {
  if (typeof x === 'string') {
    const m = /^\/thi-tieng-anh\/anh\/([a-z0-9-]+)\.webp$/.exec(x);
    if (m) canAnh.add(m[1]);
  } else if (x && typeof x === 'object') Object.values(x).forEach(duyet);
};
for (const { de } of chonLop()) bienDich(de).forEach(duyet);

(async () => {
  mkdirSync(OUT, { recursive: true });
  const thieu: string[] = [];
  let moi = 0;
  for (const s of [...canAnh].sort()) {
    const dich = path.join(OUT, `${s}.webp`);
    if (existsSync(dich)) continue;
    const v = theoSlug.get(s);
    if (!v) {
      thieu.push(s);
      continue;
    }
    const r = await fetch(v.url);
    if (!r.ok) throw new Error(`${s}: HTTP ${r.status} ${v.url}`);
    writeFileSync(dich, await sharp(Buffer.from(await r.arrayBuffer())).resize(360, 360, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toBuffer());
    moi++;
  }
  console.log(`Ảnh: ${canAnh.size} cần, ${moi} tải mới.`);
  if (thieu.length) {
    console.error(`✗ Không có trong kho ảnh: ${thieu.join(', ')}`);
    process.exit(1);
  }
})();
