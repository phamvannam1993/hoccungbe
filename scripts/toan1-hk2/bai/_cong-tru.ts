/* Hàm dùng chung cho Bài 29–33 (cộng, trừ không nhớ trong phạm vi 100).
 * cong()/tru() tự kiểm "không nhớ": soạn sai số là tao.ts dừng ngay, đáp án luôn tính bằng máy.
 * File này không khớp mẫu bNN.ts nên tao.ts không nạp nó như một bài.
 */
import { anh, bo, C, chu, muiTen, nhan, o, que } from '../ve';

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
