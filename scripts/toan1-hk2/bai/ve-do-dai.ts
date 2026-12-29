/* Hình dùng chung cho các bài độ dài (Bài 25–28). Không phải file bài (tao.ts chỉ đọc bNN.ts). */
import type { Hinh } from '../kieu';
import { anh, bang, butChi, C, chu, thuoc } from '../ve';

/** 1 cm trên hình = 24 px (khớp vạch của thuoc()). */
export const CM = 24;

const gach = (x: number, y1: number, y2: number) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${C.blue}" stroke-width="1.5" stroke-dasharray="3 3"/>`;

/** Vật đặt trên thước kẻ: đầu vật ở vạch `tu`, dài `dai` cm. */
export function trenThuoc(dai: number, t: { tu?: number; vat?: 'but' | 'bang'; mau?: string; soCm?: number; nhan?: string } = {}): Hinh {
  const tu = t.tu ?? 0;
  const soCm = t.soCm ?? Math.min(11, Math.max(tu + dai + 1, 8));
  if (tu + dai > soCm || soCm > 11) throw new Error(`trenThuoc: vật vượt thước (${tu}+${dai} > ${soCm})`);
  const x0 = Math.round((320 - soCm * CM) / 2);
  const xa = x0 + tu * CM;
  const xb = xa + dai * CM;
  const vat = t.vat === 'bang' ? bang(xa, 40, dai * CM, t.mau ?? C.red, 16) : butChi(xa, 41, dai * CM, t.mau ?? C.sun);
  return { h: 116, ve: (t.nhan ? chu(xa, 30, t.nhan, { s: 14 }) : '') + vat + gach(xa, 34, 66) + gach(xb, 34, 66) + thuoc(x0, 66, soCm, CM) };
}

/** Xếp chồng nhiều hình trenThuoc() thành một hình, nhãn A, B, C… bên trái (thay cho hình lựa chọn quá nhỏ). */
export function chongThuoc(ds: Hinh[], nhan = 'ABCDEFGH'): Hinh {
  const buoc = 86;
  return {
    h: ds.length * buoc,
    ve: ds
      .map((h, i) => `<g transform="translate(0 ${i * buoc - 28})">${h.ve}</g>` + chu(12, i * buoc + 26, nhan[i], { s: 16, w: 800, a: 'middle' }) +
        (i ? `<line x1="6" y1="${i * buoc - 3}" x2="314" y2="${i * buoc - 3}" stroke="${C.line}" stroke-width="1.2" stroke-dasharray="5 4"/>` : ''))
      .join(''),
  };
}

/** Nhiều băng nối tiếp trên cùng một thước: mỗi đoạn [từ vạch, đến vạch, màu]. */
export function doanTrenThuoc(ds: [number, number, string][], soCm = 11): Hinh {
  const x0 = Math.round((320 - soCm * CM) / 2);
  let s = '';
  for (const [a, b, mau] of ds) s += bang(x0 + a * CM, 40, (b - a) * CM, mau, 16) + gach(x0 + a * CM, 34, 66) + gach(x0 + b * CM, 34, 66);
  return { h: 116, ve: s + thuoc(x0, 66, soCm, CM) };
}

/** Các băng trên lưới ô vuông (1 ô = 24 px). `tu` = ô bắt đầu (0 = sát mép trái). */
export function luoiBang(ds: { dai: number; tu?: number; mau: string; ten?: string }[], soO = 10): Hinh {
  const o = 24;
  const coTen = ds.some((d) => d.ten);
  const x0 = Math.round((320 - soO * o) / 2) + (coTen ? 14 : 0);
  let s = '';
  ds.forEach((d, i) => {
    const y = 10 + i * 34;
    for (let k = 0; k < soO; k++) s += `<rect x="${x0 + k * o}" y="${y}" width="${o}" height="${o}" fill="#fff" stroke="${C.line}"/>`;
    s += `<rect x="${x0 + (d.tu ?? 0) * o + 1}" y="${y + 5}" width="${d.dai * o - 2}" height="14" rx="5" fill="${d.mau}" stroke="${C.ink}" stroke-width="1.2"/>`;
    if (d.ten) s += chu(x0 - 16, y + 18, d.ten, { s: 15, w: 800, a: 'middle' });
  });
  return { h: 20 + ds.length * 34, ve: s };
}

/** Tháp xếp khối: mỗi khối 18 px, tên ở dưới. */
export function thap(ds: { n: number; ten: string; mau: string }[]): Hinh {
  const max = Math.max(...ds.map((d) => d.n));
  const h = max * 18 + 44;
  const buoc = 320 / ds.length;
  let s = `<line x1="10" y1="${h - 26}" x2="310" y2="${h - 26}" stroke="${C.mute}" stroke-width="2"/>`;
  ds.forEach((d, i) => {
    const x = buoc * i + buoc / 2 - 16;
    for (let k = 0; k < d.n; k++) s += `<rect x="${x}" y="${h - 26 - (k + 1) * 18}" width="32" height="18" rx="3" fill="${d.mau}" stroke="${C.ink}" stroke-width="1.3"/>`;
    s += chu(x + 16, h - 8, d.ten, { s: 15, a: 'middle' });
  });
  return { h, ve: s };
}

/** Cây (ảnh kho) cao thấp khác nhau, đứng cùng mặt đất. `cao` tính bằng px (≤ 130). */
export function hangCay(ds: { cao: number; ten: string }[]): Hinh {
  const h = 170;
  const buoc = 320 / ds.length;
  let s = `<line x1="10" y1="${h - 26}" x2="310" y2="${h - 26}" stroke="#3d9b48" stroke-width="3"/>`;
  ds.forEach((d, i) => {
    const cx = buoc * i + buoc / 2;
    s += anh('tree', cx - d.cao / 2, h - 26 - d.cao, d.cao, d.cao) + chu(cx, h - 7, d.ten, { s: 15, a: 'middle' });
  });
  return { h, ve: s };
}

/** Một bút chì nằm ngang dài `dai` px (dùng làm hình lựa chọn). */
export const motBut = (dai: number, mau = C.sun): Hinh => ({ w: 320, h: 44, ve: butChi(20, 15, dai, mau) });
/** Một băng giấy nằm ngang dài `dai` px (dùng làm hình lựa chọn). */
export const motBang = (dai: number, mau = C.red): Hinh => ({ w: 320, h: 40, ve: bang(20, 13, dai, mau, 14) });

/** Các băng/bút có nhãn chữ bên trái, đầu trái thẳng hàng (hoặc lệch theo `tu` px). */
export function cacBang(ds: { dai: number; ten: string; mau: string; tu?: number; but?: boolean }[]): Hinh {
  let s = '';
  ds.forEach((d, i) => {
    const y = 14 + i * 34;
    s += chu(22, y + 13, d.ten, { s: 16, w: 800, a: 'middle' });
    s += d.but ? butChi(40 + (d.tu ?? 0), y, d.dai, d.mau) : bang(40 + (d.tu ?? 0), y, d.dai, d.mau, 14);
  });
  return { h: 20 + ds.length * 34, ve: s };
}

/** Bút chì dài bằng `n` vật đơn vị (cục tẩy / kẹp giấy) xếp ngay bên dưới. */
export function doBangVat(n: number, vat: 'eraser' | 'kep', mau = C.sun): Hinh {
  const o = 30;
  const x0 = Math.round((320 - n * o) / 2);
  let s = butChi(x0, 24, n * o, mau) + gach(x0, 18, 84) + gach(x0 + n * o, 18, 84);
  for (let i = 0; i < n; i++) {
    const x = x0 + i * o;
    s += vat === 'eraser'
      ? anh('eraser', x + 1, 52, 28, 28)
      : `<path d="M${x + 4} ${66} h20 a5 5 0 0 0 0 -10 h-18 a3.5 3.5 0 0 0 0 7 h15" fill="none" stroke="${C.mute}" stroke-width="2.2" stroke-linecap="round"/>`;
  }
  return { h: 96, ve: s };
}

/** Sơ đồ đoạn thẳng phần – tổng: hai đoạn nối tiếp (nhãn trên), ngoặc tổng ở dưới. */
export function soDo(a: number | string, b: number | string, tong: number | string, ty: [number, number]): Hinh {
  const W = 260;
  const wa = Math.round((W * ty[0]) / (ty[0] + ty[1]));
  const x0 = 30;
  const nhan = (v: number | string) => (v === '?' ? '? cm' : `${v} cm`);
  const mau = (v: number | string) => (v === '?' ? C.red : C.ink);
  return {
    h: 120,
    ve:
      `<rect x="${x0}" y="40" width="${wa}" height="18" fill="${C.sky}" stroke="${C.ink}" stroke-width="1.5"/>` +
      `<rect x="${x0 + wa}" y="40" width="${W - wa}" height="18" fill="${C.peach}" stroke="${C.ink}" stroke-width="1.5"/>` +
      chu(x0 + wa / 2, 30, nhan(a), { s: 16, a: 'middle', c: mau(a) }) +
      chu(x0 + wa + (W - wa) / 2, 30, nhan(b), { s: 16, a: 'middle', c: mau(b) }) +
      `<path d="M${x0} 68 v8 h${W} v-8 M${x0 + W / 2} 76 v8" fill="none" stroke="${C.ink}" stroke-width="1.8"/>` +
      chu(x0 + W / 2, 106, nhan(tong), { s: 16, a: 'middle', c: mau(tong) }),
  };
}

/** Cột đứng cạnh thước dọc (0 → max cm, 12 px mỗi cm). */
export function cotDo(ds: { cao: number; ten: string; mau: string }[], max = 10): Hinh {
  const d = 12;
  const day = 24 + max * d;
  let s = `<line x1="46" y1="${day}" x2="46" y2="${day - max * d}" stroke="${C.ink}" stroke-width="2"/>`;
  for (let i = 0; i <= max; i++) {
    s += `<line x1="40" y1="${day - i * d}" x2="52" y2="${day - i * d}" stroke="${C.ink}" stroke-width="1.4"/>`;
    if (i % 2 === 0) s += chu(32, day - i * d + 4, i, { s: 11, a: 'middle' });
    s += `<line x1="52" y1="${day - i * d}" x2="310" y2="${day - i * d}" stroke="${C.line}" stroke-width="0.8" stroke-dasharray="2 4"/>`;
  }
  const buoc = 250 / ds.length;
  ds.forEach((c, i) => {
    const x = 64 + i * buoc + buoc / 2 - 18;
    s += `<rect x="${x}" y="${day - c.cao * d}" width="36" height="${c.cao * d}" fill="${c.mau}" stroke="${C.ink}" stroke-width="1.4"/>` + chu(x + 18, day + 18, c.ten, { s: 14, a: 'middle' });
  });
  return { h: day + 26, ve: s };
}
