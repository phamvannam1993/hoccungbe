/* Hàm dùng chung cho Bài 29–33 (cộng, trừ không nhớ trong phạm vi 100).
 * cong()/tru() tự kiểm "không nhớ": soạn sai số là tao.ts dừng ngay, đáp án luôn tính bằng máy.
 * File này không khớp mẫu bNN.ts nên tao.ts không nạp nó như một bài.
 */
import { anh, bo, C, chu, muiTen, nhan, o, que, toLich } from '../ve';

export function cong(a: number, b: number): number {
  if (a < 0 || b < 0 || a + b > 99) throw new Error(`cong: ${a} + ${b} vượt 99`);
  if ((a % 10) + (b % 10) > 9) throw new Error(`cong: ${a} + ${b} có nhớ`);
  return a + b;
}

export function tru(a: number, b: number): number {
  if (b > a) throw new Error(`tru: ${a} − ${b} ra số âm`);
  if (a % 10 < b % 10) throw new Error(`tru: ${a} − ${b} có nhớ`);
  return a - b;
}

/** Viết phép tính để hiện: "35 + 4", "48 − 6" (dấu trừ dài). */
export const pt = (a: number, op: '+' | '-', b: number) => `${a} ${op === '-' ? '−' : '+'} ${b}`;
/** Kết quả của phép tính (có kiểm không nhớ). */
export const kq = (a: number, op: '+' | '-', b: number) => (op === '+' ? cong(a, b) : tru(a, b));

/** Chuỗi mũi tên: ô giá trị (số hoặc '?') nối bằng mũi tên có nhãn phép tính ("+ 3", "− 10"). */
export function chuoi(gt: (number | string)[], nhanMuiTen: string[], y = 50, w = 320): string {
  const n = gt.length;
  const bw = n > 3 ? 46 : 56;
  const gap = (w - 20 - n * bw) / (n - 1);
  let s = '';
  gt.forEach((v, i) => {
    const x = 10 + i * (bw + gap);
    s += o(x, y, bw, 46, v === '?' ? '' : v, v === '?' ? 'trong' : i === 0 ? 'the' : 'trang', 20);
    if (i < n - 1) {
      s += muiTen(x + bw + 4, y + 23, x + bw + gap - 4, y + 23);
      s += chu(x + bw + gap / 2, y - 6, nhanMuiTen[i], { s: 15, a: 'middle', c: C.blue });
    }
  });
  return s;
}

/** Phép đặt tính bị lệch cột (số có một chữ số đặt thẳng hàng chục) — dùng cho câu đúng/sai. */
export function lechCot(x: number, y: number, a: number, op: '+' | '-', b: number, kqSai: number): string {
  const da = String(a).split('');
  return da.map((d, i) => chu(x + 30 + i * 26, y + 28, d, { s: 28, w: 800, a: 'middle' })).join('') +
    chu(x, y + 46, op === '-' ? '−' : '+', { s: 26, w: 800 }) +
    chu(x + 30, y + 62, b, { s: 28, w: 800, a: 'middle', c: C.red }) +
    `<line x1="${x + 12}" y1="${y + 72}" x2="${x + 70}" y2="${y + 72}" stroke="${C.ink}" stroke-width="2.5"/>` +
    String(kqSai).padStart(2, ' ').split('').map((d, i) => (d.trim() ? chu(x + 30 + i * 26, y + 102, d, { s: 28, w: 800, a: 'middle' }) : '')).join('');
}

/** Phép tính cột có chữ số bị che: mỗi số là chuỗi 2 kí tự, '?' là ô trống, ' ' là để trống. */
export function cotKhuyet(x: number, y: number, tren: string, op: '+' | '-', duoi: string, ketQua: string): string {
  const dong = (s: string, yy: number) =>
    s.padStart(2, ' ').split('').map((d, i) => (d === '?' ? o(x + 18 + i * 26, yy - 25, 24, 30, '?', 'trong', 16) : d.trim() ? chu(x + 30 + i * 26, yy, d, { s: 28, w: 800, a: 'middle' }) : '')).join('');
  return dong(tren, y + 28) + chu(x, y + 46, op === '-' ? '−' : '+', { s: 26, w: 800 }) + dong(duoi, y + 62) +
    `<line x1="${x + 12}" y1="${y + 72}" x2="${x + 70}" y2="${y + 72}" stroke="${C.ink}" stroke-width="2.5"/>` + dong(ketQua, y + 102);
}

/** Que tính cho phép cộng: nhóm trái (chuc bó, dv que) + nhóm phải (chuc2 bó, dv2 que). */
export function queCong(chuc: number, dv: number, chuc2: number, dv2: number, y = 30, h = 80): string {
  const rongNhom = (c: number, d: number) => c * 36 + (d ? 8 + d * 10 : 0);
  const w1 = rongNhom(chuc, dv);
  const w2 = rongNhom(chuc2, dv2);
  const tong = w1 + 40 + w2;
  const ti = Math.min(1, 300 / tong);
  let x = (320 - tong * ti) / 2;
  let s = `<g transform="translate(${x} 0) scale(${ti} 1)">`;
  x = 0;
  const nhom = (c: number, d: number) => {
    for (let i = 0; i < c; i++, x += 36) s += bo(x, y, h);
    if (d) x += 8;
    for (let i = 0; i < d; i++, x += 10) s += que(x, y, h);
  };
  nhom(chuc, dv);
  s += chu(x + 18, y + h / 2 + 10, '+', { s: 30, w: 800, a: 'middle', c: C.blue });
  x += 40;
  nhom(chuc2, dv2);
  return s + '</g>';
}

/** Que tính cho phép trừ: có chuc bó, dv que; gạch chéo bớt bc bó và bd que (tính từ bên phải). */
export function queBot(chuc: number, dv: number, bc: number, bd: number, y = 30, h = 80): string {
  const rong = chuc * 36 + (dv ? 8 + dv * 11 : 0);
  const ti = Math.min(1, 300 / rong);
  let x = 0;
  let s = `<g transform="translate(${(320 - rong * ti) / 2} 0) scale(${ti} 1)">`;
  const gach = (x1: number, w: number) => `<line x1="${x1 - 3}" y1="${y + 6}" x2="${x1 + w + 3}" y2="${y + h - 6}" stroke="${C.red}" stroke-width="3.5" stroke-linecap="round"/>`;
  for (let i = 0; i < chuc; i++, x += 36) s += bo(x, y, h) + (i >= chuc - bc ? gach(x, 30) : '');
  if (dv) x += 8;
  for (let i = 0; i < dv; i++, x += 11) s += que(x, y, h) + (i >= dv - bd ? gach(x, 5) : '');
  return s + '</g>';
}

/** Ảnh kho kèm nhãn số lượng (ví dụ cái giỏ ghi "24"). */
export const vatSo = (ten: string, x: number, y: number, co: number, t: string | number) => anh(ten, x, y, co) + nhan(x + co - 8, y + co - 8, t, 14);

/* ─────────── Thao tác ngay trên hình (Bài 35–40) ───────────
 * Mỗi hàm trả { ve, o }: chuỗi SVG có sẵn ô nét đứt, và khung các ô đó (đúng toạ độ vẽ) để đưa vào dienHinh.
 */
export type Khung = { x: number; y: number; w: number; h: number };
export type VeO = { ve: string; o: Khung[] };

/** Gắn đáp án vào từng ô theo thứ tự vẽ. */
export const voiDap = (v: VeO, ...dap: (string | number)[]) => {
  if (dap.length !== v.o.length) throw new Error(`voiDap: ${v.o.length} ô nhưng ${dap.length} đáp án`);
  return v.o.map((k, i) => ({ ...k, dap: dap[i] }));
};
/** Ghép nhiều phần hình (giữ thứ tự ô). */
export const gop = (...ds: (VeO | string)[]): VeO => ({
  ve: ds.map((d) => (typeof d === 'string' ? d : d.ve)).join(''),
  o: ds.flatMap((d) => (typeof d === 'string' ? [] : d.o)),
});

/** Ước bề rộng chữ (font Baloo 2 đậm) để căn dòng. */
const rongChu = (t: string, s: number) =>
  [...t].reduce((n, ch) => n + (ch === ' ' ? 0.22 : /[0-9]/.test(ch) ? 0.56 : /[+−=]/.test(ch) ? 0.5 : 0.56), 0) * s;

/** Một dòng chữ/phép tính có ô trống, căn giữa quanh cx; `null` là ô. y = mép trên của ô. */
export function dongO(cx: number, y: number, phan: (string | null)[], t: { s?: number; ow?: number; oh?: number; c?: string } = {}): VeO {
  const s = t.s ?? 18, ow = t.ow ?? 56, oh = t.oh ?? 44, cach = s > 24 ? 10 : 7;
  const rong = phan.map((p) => (p === null ? ow : rongChu(p, s)));
  let x = cx - (rong.reduce((a, b) => a + b, 0) + cach * (phan.length - 1)) / 2;
  let ve = '';
  const ds: Khung[] = [];
  phan.forEach((p, i) => {
    if (p === null) {
      const k = { x: Math.round(x), y, w: ow, h: oh };
      ve += o(k.x, k.y, k.w, k.h, '', 'trong');
      ds.push(k);
    } else ve += chu(x, y + oh / 2 + s * 0.36, p, { s, w: s > 24 ? 800 : 700, c: t.c });
    x += rong[i] + cach;
  });
  return { ve, o: ds };
}

/** Phép tính đặt cột cỡ lớn, mỗi chữ số kết quả một ô (rộng 36, cao 44). Chiếm x … x+112, y … y+140. */
export function cotO(x: number, y: number, a: number, op: '+' | '-', b: number): VeO {
  const k = kq(a, op, b);
  const cot = (n: number, yy: number) => String(n).padStart(2, ' ').split('').map((d, i) => (d.trim() ? chu(x + 52 + i * 42, yy, d, { s: 34, w: 800, a: 'middle' }) : '')).join('');
  const ds = String(k).padStart(2, ' ').split('').flatMap((d, i) => (d.trim() ? [{ x: x + 34 + i * 42, y: y + 96, w: 36, h: 44 }] : []));
  return {
    ve: cot(a, y + 34) + chu(x, y + 60, op === '-' ? '−' : '+', { s: 32, w: 800 }) + cot(b, y + 78) +
      `<line x1="${x + 24}" y1="${y + 88}" x2="${x + 116}" y2="${y + 88}" stroke="${C.ink}" stroke-width="2.5"/>` +
      ds.map((q) => o(q.x, q.y, q.w, q.h, '', 'trong')).join(''),
    o: ds,
  };
}

/** Tờ lịch ngày mà số ngày để trống thành ô điền. */
export function toO(x: number, y: number, w: number, thu: string, nhanTo = ''): VeO {
  const k = { x: x + w * 0.2, y: y + w * 0.36, w: w * 0.6, h: w * 0.46 };
  return { ve: toLich(x, y, w, thu, '', nhanTo) + o(k.x, k.y, k.w, k.h, '', 'trong'), o: [k] };
}
