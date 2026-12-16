/* Đọc lời các bài nghe trong đề Tiếng Anh thành mp3, đưa lên S3 (thi-tieng-anh/nghe/{slug}-{k}-{dấu}.mp3, khoá S3 lấy
 * từ .env của api-hoccungbe — xem ta-de/s3.ts) và ghi URL vào app/thi-lop-1/kho-tieng-anh/nghe.json.
 *
 * Giọng máy Mac (lệnh `say`): người dẫn + giọng nữ = Samantha (Mỹ), giọng nam = Daniel (Anh) — hai giọng chuẩn
 * nhất có sẵn. Cài thêm giọng Premium (Cài đặt › Trợ năng › Nội dung được đọc › Giọng) rồi đặt biến để đổi:
 *   GIONG_K="Ava (Premium)" GIONG_F="Ava (Premium)" GIONG_M="Evan (Enhanced)" npx tsx scripts/tao-nghe-tieng-anh.ts
 * Mỗi bài: người dẫn đọc yêu cầu một lần, phần hội thoại đọc 2 lần (nghỉ 2 giây giữa hai lần), tốc độ chậm cho trẻ.
 * Lời không đổi (dấu trong nghe.json khớp) thì bỏ qua. LOP=3 để chỉ làm một lớp.
 * Cần ffmpeg (brew install ffmpeg).
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { dayLenS3 } from './ta-de/s3';
import { bienDich, chonLop } from './ta-de/tat-ca';

const GIONG = {
  K: process.env.GIONG_K || 'Samantha',
  F: process.env.GIONG_F || 'Samantha',
  M: process.env.GIONG_M || 'Daniel',
} as Record<string, string>;
const TOC_DO = Number(process.env.TOC_DO || 135); // từ / phút (mặc định của máy ~175)
const BITRATE = '32k'; // giọng nói mono: 32 kbps vẫn rõ, mỗi đề ~0,6 MB
const PUB = path.join(__dirname, '..', 'public');
const DAU_CU = path.join(PUB, 'thi-tieng-anh', 'nghe', '_dau.json');
const KHO = path.join(__dirname, '..', 'app', 'thi-lop-1', 'kho-tieng-anh', 'nghe.json');
type Kho = Record<string, { dau: string; url: string }>;

const yeuCau = (l: string) => l.startsWith('K: ');

function doc(loi: string[], tam: string): string {
  const parts: string[] = [];
  const im = (giay: number) => {
    const f = path.join(tam, `im-${giay}.wav`);
    if (!existsSync(f)) execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'lavfi', '-t', String(giay), '-i', 'anullsrc=r=22050:cl=mono', f]);
    return f;
  };
  const cau = (l: string, i: number) => {
    const f = path.join(tam, `c${i}.aiff`);
    execFileSync('say', ['-v', GIONG[l[0]], '-r', String(TOC_DO), '-o', f, l.slice(3)]);
    return f;
  };
  // Dòng K đầu tiên (yêu cầu) đọc một lần; phần còn lại đọc 2 lần.
  const dau = loi.filter((l, i) => yeuCau(l) && loi.slice(0, i).every(yeuCau));
  const than = loi.slice(dau.length);
  let i = 0;
  for (const l of dau) parts.push(cau(l, i++), im(1));
  const lan = than.map((l) => cau(l, i++));
  for (let k = 0; k < 2; k++) {
    lan.forEach((f) => parts.push(f, im(0.7)));
    if (k === 0) parts.push(im(2));
  }
  const ds = path.join(tam, 'ds.txt');
  // Chuẩn hoá về 22050 Hz mono trước khi nối
  const wavs = parts.map((p, j) => {
    const w = path.join(tam, `n${j}.wav`);
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', p, '-ar', '22050', '-ac', '1', w]);
    return w;
  });
  writeFileSync(ds, wavs.map((w) => `file '${w}'`).join('\n'));
  const mp3 = path.join(tam, 'ra.mp3');
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', ds, '-ac', '1', '-b:a', BITRATE, mp3]);
  return mp3;
}

// Kho: { "<slug>-<k>": { dau, url } } — ghi sau mỗi file, đọc lại trước khi ghi để nhiều tiến trình
// (LOP=1, LOP=2…) chạy song song không đè nhau.
const docKho = (): Kho => JSON.parse(readFileSync(KHO, 'utf8'));
function ghiKho(sua: (k: Kho) => void) {
  const k = docKho();
  sua(k);
  const tam = `${KHO}.${process.pid}`;
  writeFileSync(tam, JSON.stringify(Object.fromEntries(Object.entries(k).sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))), null, 1) + '\n');
  renameSync(tam, KHO);
}

(async () => {
  const kho = docKho();
  // mp3 cũ còn trong public/ (trước khi chuyển lên S3): lời không đổi thì đưa lên luôn, khỏi đọc lại.
  const dauCu: Record<string, string> = existsSync(DAU_CU) ? JSON.parse(readFileSync(DAU_CU, 'utf8')) : {};
  const dangDung = new Set<string>();
  let moi = 0;
  let giu = 0;
  for (const { lop, de } of chonLop()) {
    for (const p of bienDich(de)) {
      for (const bai of p.bai)
        for (const b of bai.blocks.flatMap((x) => (x.t === 'row' ? x.cols.flat() : [x]))) {
          if (b.t !== 'nghe') continue;
          const ma = path.basename(b.qr, '.mp3');
          dangDung.add(ma);
          const h = createHash('sha1').update(JSON.stringify([GIONG, TOC_DO, BITRATE, b.loi])).digest('hex').slice(0, 12);
          if (kho[ma]?.dau === h) {
            giu++;
            continue;
          }
          const cu = path.join(PUB, b.qr);
          const body = dauCu[`${ma}.mp3`] === h && existsSync(cu) ? readFileSync(cu) : readFileSync(doc(b.loi, mkdtempSync(path.join(os.tmpdir(), 'nghe-'))));
          const url = await dayLenS3(`thi-tieng-anh/nghe/${ma}-${h}.mp3`, body, 'audio/mpeg');
          kho[ma] = { dau: h, url };
          ghiKho((k) => (k[ma] = { dau: h, url }));
          moi++;
          console.log(`  ✓ lớp ${lop} · ${ma}`);
        }
    }
  }
  // Chạy đủ mọi lớp thì bỏ khỏi kho các bài nghe không còn đề nào dùng (file trên S3 để nguyên).
  if (!process.env.LOP) ghiKho((k) => Object.keys(k).forEach((ma) => dangDung.has(ma) || delete k[ma]));
  console.log(`Xong: ${moi} file đưa lên S3, ${giu} file giữ nguyên.`);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
