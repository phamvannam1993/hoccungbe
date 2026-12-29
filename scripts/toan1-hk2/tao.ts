/* Sinh nội dung Toán 1 HK2 (Bài 21–40, mỗi bài 3 chặng × 10 câu).
 *
 *   npx tsx scripts/toan1-hk2/tao.ts                 # kiểm tra + vẽ hình + đẩy ảnh S3 + ghi noi-dung.json
 *   npx tsx scripts/toan1-hk2/tao.ts --khong-day     # không đẩy S3: ảnh để ở thư mục tạm (xem thử)
 *   npx tsx scripts/toan1-hk2/tao.ts --bai=21,22     # chỉ một số bài
 *
 * Kết quả: scripts/toan1-hk2/noi-dung.json → api-hoccungbe src/database/noi-dung/toan1-hk2.ts ghi DB.
 * Ảnh đặt tên theo mã băm nội dung (toan1-hk2/<sha1>.png) và nhớ ở anh-da-day.json nên chạy lại không đẩy trùng.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import { dayLenS3 } from '../ta-de/s3';
import type { Bai, Cau, Hinh } from './kieu';
import { KHO } from './ve';

const DIR = __dirname;
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const KHONG_DAY = process.argv.includes('--khong-day');
const CHON = process.argv.find((a) => a.startsWith('--bai='))?.slice(6).split(',').map(Number);
const TAM = path.join(os.tmpdir(), 'toan1-hk2-anh');
const NHO = path.join(DIR, 'anh-da-day.json');
const LOAI = new Set(['single_choice', 'multiple_choice', 'true_false', 'fill_blank', 'matching', 'drag_drop', 'puzzle', 'number_line', 'table_fill', 'chon_o']);

function kiemTra(b: Bai): string[] {
  const loi: string[] = [];
  const dem = [0, 0, 0];
  const daCo = new Set<string>();
  b.cau.forEach((c: Cau, i) => {
    const ten = `Bài ${b.so} câu ${i + 1}`;
    dem[c.chang - 1]++;
    if (!LOAI.has(c.questionType)) loi.push(`${ten}: loại ${c.questionType}`);
    if (!c.questionText.trim()) loi.push(`${ten}: đề trống`);
    if (!c.explanation.trim()) loi.push(`${ten}: thiếu lời giải`);
    if (/\p{Extended_Pictographic}/u.test(c.questionText + JSON.stringify(c.optionsJson))) loi.push(`${ten}: có emoji`);
    const k = c.questionText + JSON.stringify(c.optionsJson);
    if (daCo.has(k)) loi.push(`${ten}: trùng câu khác trong bài`);
    daCo.add(k);
    if (c.questionType === 'single_choice' || c.questionType === 'multiple_choice') {
      const lc = (c.optionsJson as { text: string }[]).map((o) => o.text);
      const coAnh = c.hinhLuaChon?.length === lc.length;
      if (!coAnh && new Set(lc).size !== lc.length) loi.push(`${ten}: lựa chọn trùng`);
      if (c.hinhLuaChon && !coAnh) loi.push(`${ten}: số hình lựa chọn khác số lựa chọn`);
    }
    if (c.questionType === 'fill_blank') {
      const o2 = (c.questionText.match(/\[b\d+\]/g) || []).length + (c.optionsJson as { vt?: number[] }[]).filter((x) => x.vt).length;
      if (o2 !== Object.keys(c.correctAnswerJson as object).length) loi.push(`${ten}: số ô điền lệch đáp án`);
    }
  });
  if (dem.join() !== '10,10,10') loi.push(`Bài ${b.so}: số câu mỗi chặng ${dem.join('/')} (cần 10/10/10)`);
  return loi;
}

async function khoAnh(): Promise<Record<string, string>> {
  const r = await fetch('https://api.behayhoc.com/api/vocab-images');
  const ds = (await r.json()) as Record<string, string>;
  const out: Record<string, string> = {};
  for (const [ten, khoa] of Object.entries(KHO)) {
    if (khoa.startsWith('icon:')) {
      const f = path.join(DIR, '..', '..', 'public', 'icons', `${khoa.slice(5)}.png`);
      out[ten] = `data:image/png;base64,${readFileSync(f).toString('base64')}`;
    } else if (ds[khoa]) out[ten] = ds[khoa];
    else throw new Error(`Kho ảnh không có ${khoa} (${ten})`);
  }
  return out;
}

function svgDayDu(h: Hinh, kho: Record<string, string>): string {
  const w = h.w ?? 320;
  const ht = h.h ?? 160;
  const than = h.ve.replace(/href="kho:([^"]+)"/g, (_, t: string) => `href="${kho[t]}"`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${ht}" width="${w * 2}" height="${ht * 2}"><rect width="${w}" height="${ht}" fill="#fff"/>${than}</svg>`;
}

/** Tải CSS Google Fonts rồi nhúng file woff2 thành data URI (trình duyệt vẽ không phải tự tải mạng). */
async function fontNhung(): Promise<string> {
  const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36';
  let css = await (await fetch('https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&display=block', { headers: { 'User-Agent': UA } })).text();
  const urls = [...new Set(css.match(/https:[^)]+\.woff2/g) || [])];
  for (const u of urls) {
    const b = Buffer.from(await (await fetch(u)).arrayBuffer()).toString('base64');
    css = css.split(u).join(`data:font/woff2;base64,${b}`);
  }
  return css;
}

async function main() {
  const files = readdirSync(path.join(DIR, 'bai')).filter((f) => /^b\d+\.ts$/.test(f)).sort();
  const bai: Bai[] = [];
  for (const f of files) {
    const m = (await import(path.join(DIR, 'bai', f))) as { default: Bai | { default: Bai } };
    const b = ('cau' in m.default ? m.default : m.default.default) as Bai;
    if (!CHON || CHON.includes(b.so)) bai.push(b);
  }
  const loi = bai.flatMap(kiemTra);
  if (loi.length) {
    console.error(loi.join('\n'));
    process.exit(1);
  }
  console.log(`Kiểm tra xong ${bai.length} bài, ${bai.reduce((s, b) => s + b.cau.length, 0)} câu.`);

  const kho = await khoAnh();
  const daDay: Record<string, string> = existsSync(NHO) ? JSON.parse(readFileSync(NHO, 'utf8')) : {};
  mkdirSync(TAM, { recursive: true });
  const br = await puppeteer.launch({ executablePath: CHROME, headless: true });
  const page = await br.newPage();
  await page.setContent(`<html><head><style>${await fontNhung()}body{margin:0}</style></head><body><div id="k"></div><p style="font:800 16px 'Baloo 2'">Số ạ</p><p style="font:600 16px 'Baloo 2'">ạ</p><p style="font:700 16px 'Baloo 2'">ạ</p></body></html>`, { waitUntil: 'load' });
  await page.evaluate(async () => { await document.fonts.ready; });
  const coFont = await page.evaluate(() => document.fonts.check('800 16px "Baloo 2"', 'Số'));
  if (!coFont) throw new Error('Không nạp được font Baloo 2');
  let moi = 0;

  async function anhCua(h: Hinh): Promise<string> {
    const svg = svgDayDu(h, kho);
    const ma = createHash('sha1').update(svg).digest('hex').slice(0, 20);
    const ten = `toan1-hk2/${ma}.png`;
    if (!KHONG_DAY && daDay[ten]) return daDay[ten];
    const f = path.join(TAM, `${ma}.png`);
    if (!existsSync(f)) {
      await page.evaluate((s) => { document.getElementById('k')!.innerHTML = s; }, svg);
      await page.evaluate(async () => {
        const imgs = [...document.querySelectorAll('image')];
        await Promise.all(imgs.map((im) => new Promise((ok) => { const i = new Image(); i.onload = i.onerror = ok; i.src = im.getAttribute('href')!; })));
        await document.fonts.ready;
      });
      const el = await page.$('#k svg');
      writeFileSync(f, (await el!.screenshot({ type: 'png', omitBackground: false })) as Buffer);
      moi++;
    }
    if (KHONG_DAY) return `file://${f}`;
    const url = await dayLenS3(ten, readFileSync(f), 'image/png');
    daDay[ten] = url;
    writeFileSync(NHO, JSON.stringify(daDay, null, 1));
    return url;
  }

  const xuat: { so: number; ten: string; cau: unknown[] }[] = [];
  for (const b of bai) {
    const cau: Record<string, unknown>[] = [];
    for (const [i, c] of b.cau.entries()) {
      // Ảnh kho trong lựa chọn / ô chạm: "kho:<tên>" → URL kho (không vẽ lại).
      let optionsJson = JSON.parse(JSON.stringify(c.optionsJson ?? null).replace(/"kho:([^"]+)"/g, (_, t: string) => {
        if (KHO[t]?.startsWith('icon:')) return JSON.stringify(`/icons/${KHO[t].slice(5)}.png`); // ảnh trong public của web
        if (!kho[t]) throw new Error(`Chưa có ảnh kho: ${t}`);
        return JSON.stringify(kho[t]);
      }));
      if (c.hinhLuaChon) {
        const ds = optionsJson as Record<string, unknown>[];
        // Vẽ LẦN LƯỢT: các ảnh dùng chung một trang Chrome, vẽ song song sẽ chụp lẫn hình của nhau.
        const ra: Record<string, unknown>[] = [];
        for (const [k, o] of ds.entries()) ra.push(c.hinhLuaChon[k] ? { ...o, imageUrl: await anhCua(c.hinhLuaChon[k]!) } : o);
        optionsJson = ra;
      }
      cau.push({
        chang: c.chang,
        sortOrder: i + 1,
        questionType: c.questionType,
        questionText: c.questionText,
        optionsJson,
        correctAnswerJson: c.correctAnswerJson,
        explanation: c.explanation,
        questionImageUrl: c.hinh ? await anhCua(c.hinh) : null,
      });
    }
    xuat.push({ so: b.so, ten: b.ten, cau });
    console.log(`Bài ${b.so}: ${cau.length} câu, ${cau.filter((c) => c.questionImageUrl).length} câu có hình`);
  }
  await br.close();
  const ra = KHONG_DAY ? path.join(TAM, 'noi-dung.json') : path.join(DIR, 'noi-dung.json');
  // Ghi đè từng bài, giữ các bài không chạy lần này.
  const cu: { so: number }[] = !KHONG_DAY && existsSync(ra) ? JSON.parse(readFileSync(ra, 'utf8')) : [];
  const gop = [...cu.filter((b) => !xuat.some((x) => x.so === b.so)), ...xuat].sort((a, b) => a.so - b.so);
  writeFileSync(ra, JSON.stringify(gop, null, 1));
  console.log(`Vẽ mới ${moi} ảnh. Ghi ${ra}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
