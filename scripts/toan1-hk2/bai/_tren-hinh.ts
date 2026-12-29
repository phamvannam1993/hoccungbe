/* Hình có ô điền / vật chạm ngay trên hình cho Bài 28–34 (dienHinh, chonCanh).
 * Không phải file bài (tao.ts chỉ nạp bNN.ts). Mỗi hàm trả phần vẽ có sẵn ô nét đứt + khung ô đúng toạ độ vẽ.
 */
import type { Hinh } from '../kieu';
import { anh, C, chu, datCot, nhan, o, tiaVe } from '../ve';
import { chuoi } from './_cong-tru';
import { CM, trenThuoc } from './ve-do-dai';

/* ─────────── Ô điền ngay trên hình (dienHinh) — hàm mới, dùng cho Bài 28–34 ─────────── */

/** Khung một ô điền (toạ độ vẽ) kèm đáp án. */
export type KhungO = { x: number; y: number; w: number; h: number; dap: string | number };
/** Phần vẽ + các ô điền tương ứng (vẽ sẵn nét đứt đúng vị trí ô). */
export type CoO = { ve: string; o: KhungO[] };

/** Gộp nhiều phần vẽ có ô thành một. */
export const gopO = (...ds: (CoO | string)[]): CoO => ({
  ve: ds.map((d) => (typeof d === 'string' ? d : d.ve)).join(''),
  o: ds.flatMap((d) => (typeof d === 'string' ? [] : d.o)),
});

/** Một ô nét đứt tại (x, y, w, h). */
export const oDien = (x: number, y: number, w: number, h: number, dap: string | number): CoO => ({ ve: o(x, y, w, h, '', 'trong'), o: [{ x, y, w, h, dap }] });

/** Hàng chữ / phép tính có ô điền, căn giữa tại cx. Chuỗi, số = chữ; { dap } = ô trống. */
export function hangO(y: number, ds: (string | number | { dap: string | number; w?: number })[], t: { cx?: number; s?: number; h?: number } = {}): CoO {
  const s = t.s ?? 26;
  const h = t.h ?? 44;
  const cach = 8;
  const rong = (p: (typeof ds)[number]) => (typeof p === 'object' ? (p.w ?? 58) : [...String(p)].reduce((a, c) => a + (c === ' ' ? 0.28 : /[0-9]/.test(c) ? 0.56 : /[+−=]/.test(c) ? 0.62 : 0.6) * s, 0));
  const tong = ds.reduce<number>((a, p) => a + rong(p), 0) + cach * (ds.length - 1);
  let x = (t.cx ?? 160) - tong / 2;
  let ve = '';
  const os: KhungO[] = [];
  for (const p of ds) {
    const w = rong(p);
    if (typeof p === 'object') {
      ve += o(x, y, w, h, '', 'trong');
      os.push({ x, y, w, h, dap: p.dap });
    } else ve += chu(x + w / 2, y + h / 2 + s * 0.36, p, { s, w: 800, a: 'middle' });
    x += w + cach;
  }
  return { ve, o: os };
}

/** Phép tính đặt cột, một ô to cho cả kết quả (dưới gạch ngang). Vẽ cùng chỗ với datCot(x, y, …). */
export function datCotO(x: number, y: number, a: number, op: '+' | '-', b: number, dap: number): CoO {
  return gopO(datCot(x, y, a, op, b, ' '), oDien(x + 8, y + 78, 66, 44, dap));
}

/** Chuỗi mũi tên như chuoi(); phần tử { dap } là ô điền. dx = dời ngang cả chuỗi. */
export function chuoiO(gt: (number | { dap: number })[], nhanMuiTen: string[], y = 50, w = 320, dx = 0): CoO {
  const n = gt.length;
  const bw = n > 3 ? 46 : 56;
  const gap = (w - 20 - n * bw) / (n - 1);
  const ve = chuoi(gt.map((v) => (typeof v === 'object' ? '?' : v)), nhanMuiTen, y, w);
  const os = gt.flatMap((v, i) => (typeof v === 'object' ? [{ x: dx + 10 + i * (bw + gap), y, w: bw, h: 46, dap: v.dap }] : []));
  return { ve: dx ? `<g transform="translate(${dx} 0)">${ve}</g>` : ve, o: os };
}

/** Chuỗi 3 số đã biết, ô điền nằm trên mũi tên (sau dấu + / −). y ≥ 56. */
export function chuoiMuiTenO(gt: number[], dau: string[], dap: number[], y = 64): CoO {
  const n = gt.length;
  const bw = 56;
  const gap = (300 - n * bw) / (n - 1);
  let ve = chuoi(gt, dau.map(() => ''), y);
  const os: KhungO[] = [];
  for (let i = 0; i < n - 1; i++) {
    const giua = 10 + i * (bw + gap) + bw + gap / 2;
    const x = giua - 14;
    ve += chu(giua - 24, y - 20, dau[i], { s: 24, w: 800, a: 'middle', c: C.blue }) + o(x, y - 50, 42, 42, '', 'trong');
    os.push({ x, y: y - 50, w: 42, h: 42, dap: dap[i] });
  }
  return { ve, o: os };
}

/** Phép tính cột có chữ số bị che (ô to): mỗi số là chuỗi 2 kí tự, '?' là ô, ' ' để trống. dap theo thứ tự ô (trên xuống, trái sang). */
export function cotKhuyetO(x: number, y: number, tren: string, op: '+' | '-', duoi: string, ketQua: string, dap: number[]): CoO {
  const os: KhungO[] = [];
  let k = 0;
  const dong = (s: string, yy: number) =>
    s.padStart(2, ' ').split('').map((d, i) => {
      const cx = x + 40 + i * 42;
      if (d === '?') {
        os.push({ x: cx - 18, y: yy - 31, w: 36, h: 40, dap: dap[k++] });
        return o(cx - 18, yy - 31, 36, 40, '', 'trong');
      }
      return d.trim() ? chu(cx, yy, d, { s: 30, w: 800, a: 'middle' }) : '';
    }).join('');
  const ve = dong(tren, y + 32) + chu(x, y + 56, op === '-' ? '−' : '+', { s: 28, w: 800 }) + dong(duoi, y + 76) +
    `<line x1="${x + 14}" y1="${y + 88}" x2="${x + 104}" y2="${y + 88}" stroke="${C.ink}" stroke-width="2.5"/>` + dong(ketQua, y + 122);
  if (k !== dap.length) throw new Error(`cotKhuyetO: ${k} ô nhưng ${dap.length} đáp án`);
  return { ve, o: os };
}

/** Tia số từ `tu` đến `den` (bước 1); con vật đứng ở `dau`, nhảy từng bước tới `an` — ô điền dưới vạch `an`. */
export function tiaNhayO(tu: number, den: number, dau: number, an: number, con: string): { hinh: Hinh; o: KhungO[] } {
  const y = 84;
  const n = den - tu;
  const dx = (300 - 16) / n;
  const vx = (v: number) => 18 + (v - tu) * dx;
  const hien = Array.from({ length: n + 1 }, (_, i) => tu + i).filter((v) => v !== an);
  let ve = tiaVe(10, 310, y, tu, den, 1, {}, hien);
  const buoc = an > dau ? 1 : -1;
  for (let v = dau; v !== an; v += buoc) {
    const x1 = vx(v), x2 = vx(v + buoc);
    ve += `<path d="M${x1} ${y - 9} Q${(x1 + x2) / 2} ${y - 34} ${x2} ${y - 9}" fill="none" stroke="${C.blue}" stroke-width="2"/>`;
  }
  const xa = vx(an);
  ve += `<polygon points="${xa},${y - 8} ${xa - 7 * buoc},${y - 16} ${xa + 1 * buoc},${y - 18}" fill="${C.blue}"/>`;
  ve += anh(con, vx(dau) - 22, y - 80, 44);
  const k = { x: xa - 18, y: y + 12, w: 36, h: 40, dap: an };
  ve += o(k.x, k.y, k.w, k.h, '', 'trong');
  return { hinh: { h: y + 60, ve }, o: [k] };
}

/** Thẻ số vàng xếp hàng (ba số cho trước). */
export const theSo = (ds: number[], y = 10) =>
  ds.map((n, i) => `<rect x="${70 + i * 66}" y="${y}" width="54" height="50" rx="10" fill="${C.sun}" stroke="${C.ink}" stroke-width="2"/>` + chu(97 + i * 66, y + 34, n, { s: 24, w: 800, a: 'middle' })).join('');

/* ─────────── Tranh để chạm (chonCanh) ─────────── */
type Vat = { x: number; y: number; w: number; h: number; t: string };

/** Bé cầm chùm 6 quả bóng ghi số. */
export function canhBong(so: number[]): { hinh: Hinh; vat: Vat[] } {
  const VT = [[60, 46], [160, 36], [260, 46], [92, 112], [228, 112], [160, 100]].slice(0, so.length);
  const tay = [160, 192];
  let ve = '';
  ve += VT.map(([x, y]) => `<path d="M${x} ${y + 30} Q${(x + tay[0]) / 2 + 6} ${(y + tay[1]) / 2 + 14} ${tay[0]} ${tay[1]}" fill="none" stroke="${C.mute}" stroke-width="1.4"/>`).join('');
  ve += anh('boy', 126, 186, 68);
  ve += VT.map(([x, y], i) => anh('balloon', x - 30, y - 32, 60) + nhan(x, y - 6, so[i], 14)).join('');
  return { hinh: { h: 260, ve }, vat: VT.map(([x, y], i) => ({ x: x - 30, y: y - 36, w: 60, h: 60, t: String(so[i]) })) };
}

/** Cây táo có 6 quả ghi số. */
export function canhTao(so: number[]): { hinh: Hinh; vat: Vat[] } {
  const VT = [[74, 70], [150, 46], [230, 66], [100, 128], [180, 116], [254, 126]].slice(0, so.length);
  let ve = `<rect x="4" y="4" width="312" height="222" rx="20" fill="#eaf7df"/><rect x="146" y="150" width="30" height="70" rx="6" fill="#a9743f"/>` +
    `<ellipse cx="160" cy="94" rx="150" ry="80" fill="#7cc46b"/><ellipse cx="110" cy="70" rx="70" ry="44" fill="#8fd17c"/>`;
  // Ảnh kho có nền trắng vuông: cắt tròn, đặt trên đĩa trắng viền xanh cho gọn.
  ve += VT.map(([x, y], i) => `<clipPath id="tao${i}"><circle cx="${x}" cy="${y}" r="25"/></clipPath><circle cx="${x}" cy="${y}" r="27" fill="#fff" stroke="#3d8b37" stroke-width="2"/>` +
    `<g clip-path="url(#tao${i})">${anh('apple', x - 24, y - 24, 48)}</g>` + nhan(x + 1, y + 5, so[i], 12)).join('');
  return { hinh: { h: 230, ve }, vat: VT.map(([x, y], i) => ({ x: x - 28, y: y - 28, w: 56, h: 56, t: String(so[i]) })) };
}

/* ─────────── Ô điền ngay trên hình (dienHinh) — hàm mới cho Bài 28 ─────────── */

/** Thêm một ô số đo phía trên hình: ngoặc ôm đoạn [xa, xb], ô nét đứt ở giữa, đơn vị bên phải. */
export function oTrenHinh(h: Hinh, xa: number, xb: number, dap: number, don = 'cm'): { hinh: Hinh; o: KhungO[] } {
  const len = 56;
  const cx = (xa + xb) / 2;
  const k = { x: cx - 28, y: 4, w: 56, h: 42, dap };
  const ve = `<path d="M${xa} 60 v-6 H${xb} v6 M${cx} 54 v-6" fill="none" stroke="${C.blue}" stroke-width="1.8"/>` +
    o(k.x, k.y, k.w, k.h, '', 'trong') + chu(k.x + k.w + 6, 32, don, { s: 17, w: 700 }) +
    `<g transform="translate(0 ${len})">${h.ve}</g>`;
  return { hinh: { w: h.w, h: (h.h ?? 160) + len, ve }, o: [k] };
}

/** trenThuoc() kèm ô điền số đo của vật ở trên. */
export function trenThuocO(dai: number, t: { tu?: number; vat?: 'but' | 'bang'; mau?: string; soCm?: number } = {}) {
  const tu = t.tu ?? 0;
  const soCm = t.soCm ?? Math.min(11, Math.max(tu + dai + 1, 8));
  const x0 = Math.round((320 - soCm * CM) / 2);
  return oTrenHinh(trenThuoc(dai, { ...t, soCm }), x0 + tu * CM, x0 + (tu + dai) * CM, dai);
}
