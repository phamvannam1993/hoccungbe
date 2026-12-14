/* Tạo sẵn file PDF cho các gói tài liệu in (/goi-tai-lieu/{gói}) → ban-in/{gói}.pdf.
 *
 * Người đã mua bấm "Tải bản in" là tải thẳng file này (app/goi-tai-lieu/[slug]/pdf/route.ts kiểm quyền rồi mới
 * gửi), không phải mở hộp in của trình duyệt. Sửa nội dung gói nào thì chạy lại script cho gói đó rồi commit PDF.
 *
 *   npx next dev --webpack -p 3016                       # web chạy ở máy (đọc KHV_SECRET trong .env)
 *   npx tsx scripts/tao-ban-in.ts                         # mọi gói
 *   npx tsx scripts/tao-ban-in.ts on-thi-hoc-ki-1-lop-1   # một vài gói
 *   WEB=http://localhost:3000 npx tsx scripts/tao-ban-in.ts
 *
 * Mở trang bằng cookie quyền tự ký (cùng KHV_SECRET với web) nên thấy bản đầy đủ kèm đáp án.
 * Chrome lỗi "Printing failed" khi in một lần cả chục trang nhiều tranh / emoji → in từng nhóm trang rồi ghép bằng
 * pdfunite (brew install poppler). Ảnh (cả ảnh CDN) được thu nhỏ bằng sharp ngay lúc tải cho file nhẹ.
 */
import { createHmac } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import puppeteer, { type HTTPRequest } from 'puppeteer-core';
import sharp from 'sharp';
import { PACKS, packKey, PHONICS_SIZES } from '../app/goi-tai-lieu/packs';

const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const WEB = (process.env.WEB || 'http://localhost:3016').replace(/\/+$/, '');
const OUT = path.join(__dirname, '..', 'ban-in');

function khvSecret() {
  if (process.env.KHV_SECRET) return process.env.KHV_SECRET;
  try {
    const m = /^KHV_SECRET=(.*)$/m.exec(readFileSync(path.join(__dirname, '..', '.env'), 'utf8'));
    if (m) return m[1].trim().replace(/^["']|["']$/g, '');
  } catch {}
  return 'khv-dev-secret'; // giống access.ts khi chạy dev không có KHV_SECRET
}

/** Cookie khv_access mở mọi gói (định dạng của encodeAccess trong khoa-hoc-iq/lib/access.ts). */
function cookieMoHet() {
  const exp = Date.now() + 3600 * 1000;
  const a = Object.fromEntries(PACKS.map((p) => [packKey(p.slug), exp]));
  const payload = Buffer.from(JSON.stringify({ u: null, a, t: Date.now() })).toString('base64url');
  return `${payload}.${createHmac('sha256', khvSecret()).update(payload).digest('hex')}`;
}

/** Ảnh to hơn ANH_MAX px (cạnh dài) thì thu lại — đủ nét cho tranh vài cm trên giấy A4. */
const ANH_MAX = 520;
const anhDaThu = new Map<string, { type: string; body: Buffer }>();

async function xuLy(rq: HTTPRequest) {
  // Chặn server action (syncAccess): trình duyệt không đăng nhập → nó xoá cookie quyền, trang về bản xem thử.
  if (rq.method() === 'POST' && rq.headers()['next-action']) return rq.abort();
  const url = rq.url();
  if (rq.resourceType() !== 'image' || !/^https?:/.test(url)) return rq.continue();
  try {
    let a = anhDaThu.get(url);
    if (!a) {
      const r = await fetch(url, { headers: { cookie: rq.headers()['cookie'] ?? '' } });
      const goc = Buffer.from(await r.arrayBuffer());
      const type = r.headers.get('content-type') ?? '';
      if (!r.ok || type.includes('svg') || !type.startsWith('image/')) {
        a = { type, body: goc };
      } else {
        const img = sharp(goc, { animated: false });
        const m = await img.metadata();
        const to = Math.max(m.width ?? 0, m.height ?? 0) > ANH_MAX;
        const r2 = to ? img.resize(ANH_MAX, ANH_MAX, { fit: 'inside' }) : img;
        a = m.hasAlpha
          ? { type: 'image/png', body: await r2.png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer() }
          : { type: 'image/jpeg', body: await r2.jpeg({ quality: 82 }).toBuffer() };
      }
      anhDaThu.set(url, a);
    }
    return rq.respond({ status: 200, contentType: a.type, body: a.body, headers: { 'access-control-allow-origin': '*' } });
  } catch {
    return rq.continue();
  }
}

(async () => {
  const chon = process.argv.slice(2);
  // Mặc định bỏ gói phonics: tự chọn phần / cỡ card nên in từ trình duyệt; PDF làm sẵn của nó 18–44 MB (chữ vẽ
  // thành đường nét). Muốn làm vẫn được: ghi tên gói the-phonics.
  const goi = chon.length ? PACKS.filter((p) => chon.includes(p.slug)) : PACKS.filter((p) => p.kind !== 'phonics');
  if (chon.length && goi.length !== chon.length) {
    console.error('  Không có gói:', chon.filter((s) => !PACKS.some((p) => p.slug === s)).join(', '));
    process.exit(1);
  }
  mkdirSync(OUT, { recursive: true });
  const b = await puppeteer.launch({ executablePath: CHROME, headless: true });
  const { hostname } = new URL(WEB);
  await b.setCookie({ name: 'khv_access', value: cookieMoHet(), domain: hostname, path: '/', httpOnly: true, sameSite: 'Lax' });
  for (const p of goi) {
    // Gói phonics có hai cỡ card → hai file; gói khác một file.
    const ban = p.kind === 'phonics' ? PHONICS_SIZES.map((c) => ({ q: `?co=${c}`, file: `${p.slug}-${c}.pdf` })) : [{ q: '', file: `${p.slug}.pdf` }];
    for (const { q, file } of ban) {
      const tab = await b.newPage();
      await tab.setViewport({ width: 1100, height: 1400 });
      await tab.setRequestInterception(true);
      tab.on('request', (rq) => void xuLy(rq));
      const r = await tab.goto(`${WEB}/goi-tai-lieu/${p.slug}${q}`, { waitUntil: 'networkidle0', timeout: 300_000 });
      if (r?.status() !== 200) throw new Error(`${p.slug}: HTTP ${r?.status()}`);
      if (await tab.$('[data-ban-xem-thu]')) throw new Error(`${p.slug}: trang vẫn là bản xem thử — sai KHV_SECRET?`);
      // tsx (esbuild keepNames) chèn __name(...) vào hàm gửi sang trang → khai báo sẵn ở trang.
      await tab.evaluate('window.__name = (f) => f');
      // Chờ ảnh tải hết (ảnh lazy cũng vậy) rồi mới in.
      await tab.evaluate(async () => {
        document.querySelectorAll('img[loading="lazy"]').forEach((i) => i.setAttribute('loading', 'eager'));
        await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((x) => { i.onload = i.onerror = x; }))));
        await document.fonts.ready;
      });
      // Emoji: Chrome nhúng font emoji màu (ảnh bitmap rất nặng) lại ở mỗi lần in và hay "Printing failed" khi nhiều
      // trang → vẽ mỗi emoji một lần ra ảnh PNG rồi thay vào (cùng ảnh thì PDF chỉ giữ một bản).
      await tab.evaluate(async () => {
        const RE = /(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*)/gu;
        // Blob URL (không phải data:) để mọi chỗ cùng emoji dùng chung một ảnh đã giải mã → PDF nhúng một lần.
        const cache = new Map<string, string>();
        const can = new Set<string>();
        const gom = (txt: string) => txt.match(RE)?.forEach((e) => can.add(e));
        document.querySelectorAll('svg text').forEach((t) => gom(t.textContent ?? ''));
        gom(document.body.innerText);
        for (const e of can) {
          {
            const c = document.createElement('canvas');
            c.width = c.height = 96;
            const g = c.getContext('2d')!;
            g.font = '80px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            g.fillText(e, 48, 52);
            const blob = await new Promise<Blob | null>((x) => c.toBlob(x, 'image/png'));
            if (blob) cache.set(e, URL.createObjectURL(blob));
          }
        }
        const anh = (e: string) => cache.get(e) ?? '';
        // Emoji trong SVG (<text> của tranh đếm hình)
        document.querySelectorAll('svg text').forEach((t) => {
          const e = (t.textContent ?? '').trim();
          if (!e || e.replace(RE, '') !== '') return;
          const bb = (t as SVGTextElement).getBBox();
          const sz = Math.max(bb.width, bb.height);
          const im = document.createElementNS('http://www.w3.org/2000/svg', 'image');
          im.setAttribute('href', anh(e));
          im.setAttribute('x', String(bb.x + bb.width / 2 - sz / 2));
          im.setAttribute('y', String(bb.y + bb.height / 2 - sz / 2));
          im.setAttribute('width', String(sz));
          im.setAttribute('height', String(sz));
          t.replaceWith(im);
        });
        // Emoji trong chữ thường
        const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const nodes: Text[] = [];
        while (w.nextNode()) {
          const n = w.currentNode as Text;
          if (n.parentElement?.closest('svg, script, style')) continue;
          RE.lastIndex = 0;
          if (RE.test(n.data)) nodes.push(n);
        }
        for (const n of nodes) {
          const frag = document.createDocumentFragment();
          for (const part of n.data.split(RE)) {
            if (!part) continue;
            if (part.replace(RE, '') === '') {
              const i = document.createElement('img');
              i.src = anh(part);
              i.alt = part;
              i.style.cssText = 'display:inline-block;height:1.15em;width:1.15em;vertical-align:-0.2em;margin:0';
              frag.append(i);
            } else frag.append(part);
          }
          n.replaceWith(frag);
        }
      });
      const dich = path.join(OUT, file);
      const tam = mkdtempSync(path.join(os.tmpdir(), 'ban-in-'));
      const phan: string[] = [];
      // In từng nhóm NHOM trang; nhóm lỗi thì in lẻ từng trang; hết trang thì Chrome báo vượt số trang → dừng.
      const NHOM = Number(process.env.NHOM || 1000);
      const inTrang = async (tu: number, den: number) => {
        const f = path.join(tam, `${String(phan.length).padStart(4, '0')}.pdf`);
        await tab.pdf({ path: f, printBackground: true, format: 'A4', timeout: 300_000, pageRanges: `${tu}-${den}` });
        phan.push(f);
      };
      const het = (e: unknown) => /exceed|range/i.test(String(e));
      outer: for (let tu = 1; ; tu += NHOM) {
        try {
          await inTrang(tu, tu + NHOM - 1);
        } catch (e) {
          if (het(e)) break;
          for (let i = tu; i < tu + NHOM; i++) {
            try {
              await inTrang(i, i);
            } catch (e2) {
              if (het(e2)) break outer;
              throw new Error(`${file}: không in được trang ${i}: ${String(e2)}`);
            }
          }
        }
      }
      await tab.close();
      if (!phan.length) throw new Error(`${file}: không in được trang nào`);
      if (phan.length === 1) writeFileSync(dich, readFileSync(phan[0]));
      else execFileSync('pdfunite', [...phan, dich]);
      rmSync(tam, { recursive: true, force: true });
      console.log(`  ✓ ${file}  ${(statSync(dich).size / 1024 / 1024).toFixed(1)} MB`);
    }
  }
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
