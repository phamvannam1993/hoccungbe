/* Đọc lời các bài nghe trong đề Tiếng Anh thành mp3 → public/thi-tieng-anh/nghe/{slug}-{k}.mp3
 *
 * Giọng máy Mac (lệnh `say`): người dẫn + giọng nữ = Samantha (Mỹ), giọng nam = Daniel (Anh) — hai giọng chuẩn
 * nhất có sẵn. Cài thêm giọng Premium (Cài đặt › Trợ năng › Nội dung được đọc › Giọng) rồi đặt biến để đổi:
 *   GIONG_K="Ava (Premium)" GIONG_F="Ava (Premium)" GIONG_M="Evan (Enhanced)" npx tsx scripts/tao-nghe-tieng-anh.ts
 * Mỗi bài: người dẫn đọc yêu cầu một lần, phần hội thoại đọc 2 lần (nghỉ 2 giây giữa hai lần), tốc độ chậm cho trẻ.
 * File đã có và lời không đổi thì bỏ qua (lưu dấu lời đọc trong nghe/_dau.json). LOP=3 để chỉ làm một lớp.
 * Cần ffmpeg (brew install ffmpeg).
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { bienDich, chonLop } from './ta-de/tat-ca';

const GIONG = {
  K: process.env.GIONG_K || 'Samantha',
  F: process.env.GIONG_F || 'Samantha',
  M: process.env.GIONG_M || 'Daniel',
} as Record<string, string>;
const TOC_DO = Number(process.env.TOC_DO || 135); // từ / phút (mặc định của máy ~175)
const BITRATE = '32k'; // giọng nói mono: 32 kbps vẫn rõ, mỗi đề ~0,6 MB
const PUB = path.join(__dirname, '..', 'public');
const OUT = path.join(PUB, 'thi-tieng-anh', 'nghe');
const DAU = path.join(OUT, '_dau.json');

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

mkdirSync(OUT, { recursive: true });
const dau: Record<string, string> = existsSync(DAU) ? JSON.parse(readFileSync(DAU, 'utf8')) : {};
// Ghi dấu sau mỗi file, đọc lại trước khi ghi để nhiều tiến trình (LOP=1, LOP=2…) chạy song song không đè nhau.
function luuDau(ten: string, h: string) {
  const cu: Record<string, string> = existsSync(DAU) ? JSON.parse(readFileSync(DAU, 'utf8')) : {};
  cu[ten] = h;
  const tam = `${DAU}.${process.pid}`;
  writeFileSync(tam, JSON.stringify(cu, null, 1));
  renameSync(tam, DAU);
}
let moi = 0;
let giu = 0;
for (const { lop, de } of chonLop()) {
  for (const p of bienDich(de)) {
    for (const bai of p.bai)
      for (const b of bai.blocks.flatMap((x) => (x.t === 'row' ? x.cols.flat() : [x]))) {
        if (b.t !== 'nghe') continue;
        const ten = path.basename(b.src);
        const h = createHash('sha1').update(JSON.stringify([GIONG, TOC_DO, BITRATE, b.loi])).digest('hex').slice(0, 12);
        const dich = path.join(PUB, b.src);
        if (dau[ten] === h && existsSync(dich)) {
          giu++;
          continue;
        }
        const tam = mkdtempSync(path.join(os.tmpdir(), 'nghe-'));
        writeFileSync(dich, readFileSync(doc(b.loi, tam)));
        dau[ten] = h;
        luuDau(ten, h);
        moi++;
        console.log(`  ✓ lớp ${lop} · ${ten}`);
      }
  }
}
console.log(`Xong: ${moi} file mới, ${giu} file giữ nguyên.`);
