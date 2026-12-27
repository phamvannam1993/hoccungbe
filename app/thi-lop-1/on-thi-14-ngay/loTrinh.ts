// Lộ trình ôn thi cuối kì 1 lớp 1 — 14 ngày, mỗi ngày khoảng 15 phút.
//   Ngày 1–11: 3 câu Toán (đề cuối học kì 1 số d) + đọc hiểu Tiếng Việt (đề cuối kì 1 số d) + làm lại câu sai hôm trước.
//   Ngày 12–14: đề trọn vẹn — Toán, Tiếng Việt, Toán.
// Còn ít hơn 14 ngày tới ngày thi thì bắt đầu ở giữa lộ trình (còn 8 ngày → từ ngày 7), 3 ngày đề trọn vẹn luôn giữ.
// Tiến độ lưu ở máy theo từng bé (localStorage), như Vườn Mầm. Xong một ngày: +1 sao.

import { addStars } from '../../lib/stars';
import type { KetQua, Phieu } from '../kieu';

export const SO_NGAY = 14;
/** Ngày cuối cùng còn là ngày luyện ngắn; từ ngày sau là đề trọn vẹn. */
export const NGAY_LUYEN = 11;

/** 3 câu Toán mỗi ngày (chỉ số bài 0…13 trong đề: 8 câu trắc nghiệm rồi 6 bài tự luận): xoay vòng để ngày nào cũng có trắc nghiệm lẫn tự luận. */
export const CAU_TOAN: number[][] = [
  [0, 1, 8], [2, 3, 9], [4, 5, 10], [6, 7, 11], [0, 3, 12],
  [1, 4, 13], [2, 6, 8], [5, 7, 10], [0, 4, 9], [3, 6, 11], [1, 7, 12],
];
/** Phần máy chấm được của đề Tiếng Việt cuối kì 1: đọc hiểu (có bài đọc), nối, chọn tiếng viết đúng. */
export const CAU_TV = [2, 3, 4];

/** Dạng bài của 11 câu / bài đề Toán cuối học kì 1 (thống kê "con hay sai dạng nào"). */
const DANG_TOAN = ['Phép tính ba số', 'Lớn nhất, bé nhất, thứ tự', 'Phép tính đúng, kết quả cho trước', 'Hình, khối', 'Số điền ô trống', 'Dấu >, <, =', 'Bài toán có lời văn', 'Tranh, hình ghép, vị trí', 'Tính', 'Số?', 'Sắp xếp, lớn nhất, bé nhất', 'Đúng sai, điền dấu', 'Xem tranh viết phép tính', 'Bài vận dụng'];
const DANG_TV: Record<number, string> = { 2: 'Đọc hiểu', 3: 'Nối theo bài đọc', 4: 'Chọn tiếng viết đúng' };

export type MaViec = 'toan' | 'tv' | 'de' | 'sai-toan' | 'sai-tv';
export type KQ = { diem: number; max: number; at: string; theoBai: { dang: string; dung: number; tong: number; goc: number }[] };
export type LoTrinh = {
  ngayThi: string; // YYYY-MM-DD
  batDau: number; // ngày đầu của lộ trình (1…12)
  kq: Record<string, KQ>; // `${ngay}:${viec}`
  sao: number[]; // các ngày đã nhận sao
};
export type NgayDe = { ngay: number; toan?: Phieu; tv?: Phieu; de?: Phieu; mon?: 'toan' | 'tieng-viet' };

const khoa = (id: number) => `bhh_on_thi_ck1_${id || 0}`;
export const LO_TRINH_EVENT = 'bhh:on-thi-ck1';

export function ngayCua(d = new Date()) {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
/** Số ngày từ hôm nay tới ngày thi (ngày thi trừ hôm nay, theo lịch). */
export function conLai(ngayThi: string, homNay = new Date()) {
  const [y, m, d] = ngayThi.split('-').map(Number);
  const a = Date.UTC(homNay.getFullYear(), homNay.getMonth(), homNay.getDate());
  return Math.round((Date.UTC(y, m - 1, d) - a) / 86400000);
}

export function docLoTrinh(id: number): LoTrinh | null {
  if (typeof window === 'undefined') return null;
  try {
    const x = JSON.parse(localStorage.getItem(khoa(id)) || 'null') as LoTrinh | null;
    return x && x.ngayThi ? { ...x, kq: x.kq ?? {}, sao: x.sao ?? [] } : null;
  } catch {
    return null;
  }
}
function ghi(id: number, t: LoTrinh | null) {
  try {
    if (t) localStorage.setItem(khoa(id), JSON.stringify(t));
    else localStorage.removeItem(khoa(id));
    window.dispatchEvent(new Event(LO_TRINH_EVENT));
  } catch {
    /* chế độ riêng tư: bỏ qua */
  }
}

export function taoLoTrinh(id: number, ngayThi: string): LoTrinh {
  // Còn n ngày tới ngày thi → n ngày ôn (ngày thi không làm). Còn ≥ 14 ngày → đủ lộ trình.
  const n = Math.max(3, Math.min(SO_NGAY, conLai(ngayThi)));
  const t: LoTrinh = { ngayThi, batDau: SO_NGAY - n + 1, kq: {}, sao: [] };
  ghi(id, t);
  return t;
}
export const xoaLoTrinh = (id: number) => ghi(id, null);
export function doiNgayThi(id: number, t: LoTrinh, ngayThi: string) {
  const moi = { ...t, ngayThi };
  ghi(id, moi);
  return moi;
}

/** Các việc của một ngày (câu sai lấy từ ngày trước đó). */
export function viecCuaNgay(t: LoTrinh, d: NgayDe, truoc?: NgayDe): { ma: MaViec; ten: string; phieu: Phieu }[] {
  const out: { ma: MaViec; ten: string; phieu: Phieu }[] = [];
  if (d.de) out.push({ ma: 'de', ten: d.mon === 'toan' ? 'Đề Toán trọn vẹn (40 phút)' : 'Đề Tiếng Việt (phần làm trên máy)', phieu: d.de });
  if (d.toan) out.push({ ma: 'toan', ten: '3 câu Toán', phieu: d.toan });
  if (d.tv) out.push({ ma: 'tv', ten: 'Đọc hiểu Tiếng Việt', phieu: d.tv });
  if (truoc && d.ngay > t.batDau) {
    for (const [ma, mon] of [['toan', 'sai-toan'], ['tv', 'sai-tv'], ['de', truoc.mon === 'tieng-viet' ? 'sai-tv' : 'sai-toan']] as const) {
      const kq = t.kq[`${truoc.ngay}:${ma}`];
      const goc = ma === 'toan' ? truoc.toan : ma === 'tv' ? truoc.tv : truoc.de;
      if (!kq || !goc) continue;
      const sai = kq.theoBai.map((b, i) => (b.tong && b.dung < b.tong ? i : -1)).filter((i) => i >= 0).slice(0, 3);
      if (!sai.length || out.some((v) => v.ma === mon)) continue;
      out.push({ ma: mon, ten: `Làm lại câu sai hôm trước (${mon === 'sai-toan' ? 'Toán' : 'Tiếng Việt'})`, phieu: catLai(goc, sai) });
    }
  }
  return out;
}
/** Tờ đề chỉ gồm các bài `sai` (chỉ số trong tờ `p`) — p đã là tờ con nên đánh lại bài theo thứ tự. */
function catLai(p: Phieu, sai: number[]): Phieu {
  const moi = new Map(sai.map((cu, i) => [cu, i]));
  const blanks: Phieu['blanks'] = {};
  for (const b of Object.values(p.blanks)) {
    const i = moi.get(b.bai);
    if (i !== undefined) blanks[b.id] = { ...b, bai: i };
  }
  return { ...p, head: ['LÀM LẠI CÂU SAI', `${p.head[0].replace('ÔN THI CUỐI KÌ 1 – ', '').toLowerCase().replace(/^./, (c) => c.toUpperCase())} · ${p.mon === 'toan' ? 'Toán' : 'Tiếng Việt'}`, ''], phan: undefined, bai: sai.map((i) => p.bai[i]), blanks, soO: Object.keys(blanks).length };
}

/** Dạng của bài thứ i trong tờ con (theo câu gốc của đề). */
function dangCua(d: NgayDe, ma: MaViec, i: number, p: Phieu): string {
  const cau = /^Câu (\d+)/.exec(p.bai[i]?.title ?? '');
  if (cau && p.mon === 'toan') return DANG_TOAN[Number(cau[1]) - 1] ?? 'Toán';
  const baiTL = /^Bài (\d+)/.exec(p.bai[i]?.title ?? '');
  if (baiTL && p.mon === 'toan') return DANG_TOAN[8 + Number(baiTL[1]) - 1] ?? 'Toán';
  const so = /^(\d+)\./.exec(p.bai[i]?.title ?? '');
  if (so) return DANG_TV[Number(so[1]) - 1] ?? 'Tiếng Việt';
  return ma.includes('tv') ? 'Tiếng Việt' : 'Toán';
}

/** Ghi kết quả một việc; đủ việc trong ngày lần đầu → +1 sao. Trả về true nếu vừa xong ngày. */
export function ghiKetQua(id: number, t: LoTrinh, d: NgayDe, ma: MaViec, p: Phieu, kq: KetQua, tatCaViec: MaViec[]): { t: LoTrinh; xongNgay: boolean } {
  const moi: LoTrinh = {
    ...t,
    kq: {
      ...t.kq,
      [`${d.ngay}:${ma}`]: {
        diem: Math.round(kq.diem * 100) / 100,
        max: kq.max,
        at: ngayCua(),
        theoBai: kq.theoBai.map((b, i) => ({ dang: dangCua(d, ma, i, p), dung: b.dung, tong: b.tong, goc: i })),
      },
    },
  };
  const xongNgay = tatCaViec.every((m) => moi.kq[`${d.ngay}:${m}`]) && !moi.sao.includes(d.ngay);
  if (xongNgay) {
    moi.sao = [...moi.sao, d.ngay];
    if (id) addStars(id, 1);
  }
  ghi(id, moi);
  return { t: moi, xongNgay };
}

/** Dạng bài con hay sai nhất (tỉ lệ ô sai, cần ít nhất 4 ô đã làm). */
export function dangHaySai(t: LoTrinh) {
  const g = new Map<string, { dung: number; tong: number }>();
  for (const kq of Object.values(t.kq))
    for (const b of kq.theoBai) {
      const x = g.get(b.dang) ?? { dung: 0, tong: 0 };
      x.dung += b.dung;
      x.tong += b.tong;
      g.set(b.dang, x);
    }
  return [...g]
    .filter(([, x]) => x.tong >= 4)
    .map(([dang, x]) => ({ dang, dung: x.dung, tong: x.tong, tiLe: x.dung / x.tong }))
    .sort((a, b) => a.tiLe - b.tiLe);
}
