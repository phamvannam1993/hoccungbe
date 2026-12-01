// 20 đề "Kiểm tra cuối kì 1 – Tiếng Việt 1" chép từ sách (Qbooks) — CHỈ DÀNH CHO ADMIN.
// Chủ web 2026-12-01: "lấy đúng 20 đề trong đấy chỉ random xoay tua còn nội dung giống",
// "bộ đề này tạo riêng cho ADMIN thôi", "k cho ai dùng", "tài khoản admin login vào thì ra được".
//
// Vì nội dung có bản quyền nên:
//   - chỉ route handler app/api/admin/de-sach (chạy trên máy chủ) import file này; KHÔNG import từ
//     component 'use client' hay trang công khai (sẽ bị gói vào JavaScript gửi cho mọi người);
//   - tranh ở lib/de-sach/anh/ (không phải public/), gửi kèm dưới dạng data: URI sau khi kiểm quyền;
//   - mỗi lần mở xáo thứ tự lựa chọn, ô chọn âm vần, hai cột nối — nội dung giữ nguyên như sách.
import fs from 'node:fs';
import path from 'node:path';
import type { RawBlock, RawPhieu } from '../../app/thi-lop-1/kieu';
import { DE_TV_CK1_A } from './de-1-10';
import { DE_TV_CK1_B } from './de-11-20';

if (typeof window !== 'undefined') throw new Error('lib/de-sach chỉ dùng trên máy chủ');

export const DE_SACH: RawPhieu[] = [...DE_TV_CK1_A, ...DE_TV_CK1_B];

const ANH_DIR = path.join(process.cwd(), 'lib', 'de-sach', 'anh');
const anhCache = new Map<string, string>();
/** 'tv/ck3-meo' → data:image/webp;base64,… (không có file thì để nguyên) */
function anh(src: string): string {
  const m = /^tv\/(ck[\w-]+)$/.exec(src);
  if (!m) return src;
  let v = anhCache.get(m[1]);
  if (!v) {
    const f = path.join(ANH_DIR, `${m[1]}.webp`);
    if (!fs.existsSync(f)) return src;
    v = `data:image/webp;base64,${fs.readFileSync(f).toString('base64')}`;
    anhCache.set(m[1], v);
  }
  return v;
}

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** hoán vị chỉ số 0..n-1 */
function hoanVi(n: number, rand: () => number): number[] {
  const p = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  return p;
}

/** Xáo lựa chọn trong ô [[t:đáp án/a,b,c]] (giữ đáp án) */
const xaoChuoi = (s: string, rand: () => number) =>
  s.replace(/\[\[([tT]):([^\]/]*)\/([^\]]*)\]\]/g, (_, k: string, a: string, o: string) => {
    const sep = o.includes('|') ? '|' : ',';
    const ds = o.split(sep);
    return `[[${k}:${a}/${hoanVi(ds.length, rand).map((i) => ds[i]).join(sep)}]]`;
  });

/** Đi qua mọi chuỗi (xáo ô chọn) và mọi tranh (đổi sang data: URI) */
function duyet<T>(v: T, rand: () => number): T {
  if (typeof v === 'string') return xaoChuoi(v, rand) as T;
  if (Array.isArray(v)) return v.map((x) => duyet(x, rand)) as T;
  if (v && typeof v === 'object') {
    const o: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) {
      if ((k === 'img' || k === 'src') && typeof x === 'string') o[k] = anh(x);
      else if (k === 'imgs' && Array.isArray(x)) o[k] = x.map((s) => (typeof s === 'string' ? anh(s) : s));
      else o[k] = duyet(x, rand);
    }
    return o as T;
  }
  return v;
}

function xaoKhoi(b: RawBlock, rand: () => number): RawBlock {
  if (b.t === 'mc') {
    const p = hoanVi(b.opts.length, rand);
    const opts = p.map((i) => b.opts[i]);
    return { ...b, opts, ans: typeof b.ans === 'number' ? p.indexOf(b.ans) : b.ans };
  }
  if (b.t === 'match') {
    // top mới k = top cũ p[k]; bottom mới j = bottom cũ q[j] → chỉ số cũ o thành q.indexOf(o)
    // Xáo cho tới khi KHÔNG còn cặp đúng nào nằm thẳng hàng (ô trái k nối ô phải k) — thẳng hàng là nhìn ra đáp án
    // (chủ web 2026-12-01: "nối chưa thấy đảo vị trí"). Bài không xếp được như vậy thì lấy lần ít thẳng hàng nhất.
    const thangHang = (p: number[], q: number[]) =>
      p.filter((i, k) => {
        const x = b.pairs[i];
        return (Array.isArray(x) ? x : [x]).some((o) => q.indexOf(o) === k);
      }).length;
    let p = hoanVi(b.top.length, rand);
    let q = hoanVi(b.bottom.length, rand);
    for (let lan = 0; lan < 200 && thangHang(p, q) > 0; lan++) {
      const p2 = hoanVi(b.top.length, rand);
      const q2 = hoanVi(b.bottom.length, rand);
      if (thangHang(p2, q2) < thangHang(p, q)) [p, q] = [p2, q2];
    }
    const doi = (o: number) => q.indexOf(o);
    return {
      ...b,
      top: p.map((i) => b.top[i]),
      bottom: q.map((j) => b.bottom[j]),
      pairs: p.map((i) => {
        const x = b.pairs[i];
        return Array.isArray(x) ? x.map(doi) : doi(x);
      }),
    };
  }
  if (b.t === 'row') return { ...b, cols: b.cols.map((c) => c.map((x) => xaoKhoi(x, rand))) };
  return b;
}

/** Đề số n (1–20), xáo theo `seed`, tranh nhúng sẵn */
export function deSach(n: number, seed: number): RawPhieu | null {
  const goc = DE_SACH[n - 1];
  if (!goc) return null;
  const rand = mulberry32(seed);
  const bai = goc.bai.map((b) => ({ ...b, blocks: b.blocks.map((x) => xaoKhoi(x, rand)) }));
  return duyet({ ...goc, slug: `admin-de-sach-${n}`, bai }, rand);
}
