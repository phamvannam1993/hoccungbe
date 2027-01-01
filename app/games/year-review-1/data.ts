// Chủ đề 9 – Ôn tập cuối năm (Toán 1 Kết nối tri thức, Bài 38–40) và các bài Luyện tập chung.
// Mỗi màn là một chặng câu sinh ngẫu nhiên lúc bé bấm vào màn (chỉ chạy ở trình duyệt), theo 3 bậc Dễ – Vừa – Khó.

import type { Bac, CauChung, ThongTinMan } from '../_khung/KhungTroChoi';

export type MaMan = 'leo-thap' | 'cho-qua' | 'xe-buyt' | 'san-hinh' | 'dao-kho-bau';

export const MAN: ThongTinMan[] = [
  { ma: 'leo-thap', ten: 'Leo tháp 10 tầng', bai: 'Luyện tập', moTa: 'Tính nhẩm, đúng thì leo một tầng', mau: '#9157d6' },
  { ma: 'cho-qua', ten: 'Chợ quả của Hổ con', bai: 'Bài 38', moTa: 'Bài toán: chọn phép tính', mau: '#ff8a3d' },
  { ma: 'xe-buyt', ten: 'Xe buýt lên xuống', bai: 'Bài 38', moTa: 'Tính lần lượt: 5 + 2 − 3', mau: '#eab308' },
  { ma: 'san-hinh', ten: 'Săn hình trong phòng', bai: 'Bài 40', moTa: 'Tìm đồ vật theo hình', mau: '#2f93ea' },
  { ma: 'dao-kho-bau', ten: 'Đảo kho báu', bai: 'Bài 40', moTa: 'Ôn cả năm qua 5 trạm', mau: '#1fb487' },
];

export type Dau = '+' | '−';

/** an: bậc Khó, che số thứ hai (a ± ? = kq), đáp án là b. */
export type CauLeoThap = CauChung & { loai: 'leo-thap'; tang: number; soTang: number; a: number; b: number; dau: Dau; kq: number; chon: number[]; an?: boolean };

export type Qua = 'cam' | 'tao' | 'chanh';
export type CauChoQua = CauChung & {
  loai: 'cho-qua';
  /** them/bot: thêm vào, bớt đi; gop: gộp hai loại quả; tach: biết tất cả và một loại, tìm loại kia. */
  kieu: 'them' | 'bot' | 'gop' | 'tach';
  qua: Qua;
  /** Loại quả thứ hai (gop, tach). */
  qua2?: Qua;
  a: number;
  b: number;
  kq: number;
  /** 3 dòng truyện, mỗi tranh một dòng. */
  truyen: [string, string, string];
  chon: string[];
  dung: string;
  traLoi: string;
};

export type Ben = { dau: Dau; so: number };
export type CauXeBuyt = CauChung & { loai: 'xe-buyt'; dau: number; ben: [Ben, Ben]; buoc: [number, number]; chon: [number[], number[]] };

export type Hinh = 'tron' | 'vuong' | 'tamGiac' | 'chuNhat';
export type DoVat =
  | 'dongHo' | 'guong' | 'cuaSoTron' | 'dia' | 'bong' | 'banhXe'
  | 'tranhVuong' | 'cuaSoVuong' | 'hopQua' | 'khoi'
  | 'co' | 'non' | 'banhMi' | 'leu'
  | 'tranhNgang' | 'cuaSoNgang' | 'sach' | 'hopDoChoi' | 'lich';
export type CauSanHinh = CauChung & { loai: 'san-hinh'; hinh: Hinh; doVat: DoVat[] };

export type Tram = 'so' | 'tinh' | 'hinh' | 'do' | 'gio';
export type CauDao = CauChung & {
  loai: 'dao-kho-bau';
  tram: number;
  kieu: Tram;
  /** Câu hỏi in trên thẻ trạm. */
  hoi: string;
  tranh:
    | { t: 'so'; so: number[] }
    | { t: 'phep'; phep: string }
    | { t: 'hinh'; hinh: Hinh[] }
    | { t: 'thuoc'; cm: number }
    | { t: 'dongHo'; gio: number }
    | { t: 'lich'; thu: string };
  chon: string[];
  dung: string;
};

export type Cau = CauLeoThap | CauChoQua | CauXeBuyt | CauSanHinh | CauDao;

/* ─────────── tiện ích ─────────── */

const rand = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const tron = <T,>(xs: T[]): T[] => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const chuc = (n: number) => Math.floor(n / 10);
const dv = (n: number) => n % 10;
const tinh = (a: number, d: Dau, b: number) => (d === '+' ? a + b : a - b);
const docDau = (d: Dau) => (d === '+' ? 'cộng' : 'trừ');

/** 3 lựa chọn số quanh đáp án (không âm, không trùng). */
function chonSo(kq: number, k = 3, xa: number[] = [1, -1, 2, -2, 10, -10], max = 100, min = 0): number[] {
  const bo = new Set<number>([kq]);
  for (const d of tron(xa)) {
    if (bo.size >= k) break;
    if (kq + d >= min && kq + d <= max) bo.add(kq + d);
  }
  for (let x = 1; bo.size < k && x < 20; x++) {
    if (kq - x >= min) bo.add(kq - x);
    if (bo.size < k && kq + x <= max) bo.add(kq + x);
  }
  return tron([...bo]);
}

const KHOA_LUU = 'year-review-1:sao';
const maCua = (c: CauChung) => c.maCau ?? c.de;

/** Mã câu bé đã gặp gần đây ở màn (khung lưu ở `${khoaLuu}:da-gap:${ma}`). */
function daGap(ma: string): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    return new Set(JSON.parse(localStorage.getItem(`${KHOA_LUU}:da-gap:${ma}`) || '[]'));
  } catch {
    return new Set();
  }
}

/**
 * Sinh n câu cho từng vị trí (tầng tháp, trạm đảo… phụ thuộc vị trí), tránh câu trùng trong lượt và câu bé vừa gặp.
 * Khung thay câu trùng bằng câu lấy từ lượt khác — câu đó mang sai số tầng/trạm — nên ở đây tự tránh trước;
 * nếu kho đã cạn thì gắn thêm đuôi ngẫu nhiên vào mã để khung không thay.
 */
function namCau<C extends CauChung>(ma: string, n: number, sinh: (i: number) => C): C[] {
  const gap = daGap(ma);
  const ds: C[] = [];
  const dung = new Set<string>();
  for (let i = 0; i < n; i++) {
    let c = sinh(i);
    for (let lan = 0; lan < 80 && (dung.has(maCua(c)) || gap.has(maCua(c))); lan++) c = sinh(i);
    if (dung.has(maCua(c)) || gap.has(maCua(c))) c = { ...c, maCau: `${maCua(c)}#${Math.random().toString(36).slice(2, 8)}` };
    dung.add(maCua(c));
    ds.push(c);
  }
  return ds;
}

/* ─────────── 1. Leo tháp 10 tầng ───────────
   Mỗi lượt trộn cộng và trừ (nửa cộng, nửa trừ), tối đa 1 tầng "tròn chục ± tròn chục".
   Bậc 1: 3 tầng trong 10, 3 tầng hai chữ số ± một chữ số, 3 tầng hai chữ số ± hai chữ số, 1 tầng tròn chục; 3 lựa chọn.
   Bậc 2: 1 tầng trong 10, còn lại trong 100 (nhiều hai chữ số ± hai chữ số), 2 tầng tìm số còn thiếu; 4 lựa chọn.
   Bậc 3: toàn trong 100, 4 tầng tìm số còn thiếu (45 − ? = 23); 4 lựa chọn nhiễu sát (±1, ±10, đảo chữ số). */

type PhepTinh = { a: number; b: number; dau: Dau };

function phepTrong10(dau?: Dau): PhepTinh {
  if (dau ? dau === '+' : Math.random() < 0.5) {
    const a = rand(1, 9);
    return { a, b: rand(1, 10 - a), dau: '+' };
  }
  const a = rand(3, 10);
  return { a, b: rand(1, a - 1), dau: '−' };
}

/** Cộng, trừ không nhớ trong 100, theo 3 dạng của Chủ đề 7 (0 tròn chục, 1 hai chữ số ± một chữ số, 2 hai chữ số ± hai chữ số). */
function phepTrong100(dang: number, dau?: Dau): PhepTinh {
  const cong = dau ? dau === '+' : Math.random() < 0.5;
  switch (dang) {
    case 0: { // tròn chục
      const a = rand(1, 8);
      if (cong) return { a: a * 10, b: rand(1, 9 - a) * 10, dau: '+' };
      const c = rand(3, 9);
      return { a: c * 10, b: rand(1, c - 1) * 10, dau: '−' };
    }
    case 1: { // số có hai chữ số ± số có một chữ số
      const c = rand(1, 9);
      const d = rand(0, 8);
      if (cong) return { a: c * 10 + d, b: rand(1, 9 - d), dau: '+' };
      const d2 = rand(2, 9);
      return { a: c * 10 + d2, b: rand(1, d2), dau: '−' };
    }
    default: { // hai chữ số ± hai chữ số
      if (cong) {
        const c1 = rand(1, 7); const c2 = rand(1, 8 - c1);
        // Không để cả hai số tròn chục (đã có dạng 0 riêng cho tròn chục).
        const d1 = rand(0, 8); const d2 = rand(d1 === 0 ? 1 : 0, 9 - d1);
        return { a: c1 * 10 + d1, b: c2 * 10 + d2, dau: '+' };
      }
      const c1 = rand(3, 9); const c2 = rand(1, c1 - 1);
      const d1 = rand(1, 9); const d2 = rand(0, d1);
      return { a: c1 * 10 + d1, b: c2 * 10 + d2, dau: '−' };
    }
  }
}

function loiLeo({ a, b, dau }: PhepTinh, kq: number): Pick<CauChung, 'goiY' | 'khen'> {
  const cong = dau === '+';
  if ((cong ? a + b : a) <= 10) {
    return {
      goiY: [
        cong ? `Nhẩm đếm thêm: từ ${a} đếm tiếp ${b} bước.` : `Nhẩm đếm lùi: từ ${a} lùi lại ${b} bước.`,
        cong ? `Con nhớ bảng cộng: ${a} cộng ${b} bằng mấy?` : `Con nghĩ: mấy cộng ${b} thì được ${a}?`,
      ],
      khen: `Đúng rồi! ${a} ${docDau(dau)} ${b} bằng ${kq}.`,
    };
  }
  if (dv(a) === 0 && dv(b) === 0) {
    return {
      goiY: [
        `${a} là ${chuc(a)} chục, ${b} là ${chuc(b)} chục.`,
        `${chuc(a)} chục ${docDau(dau)} ${chuc(b)} chục bằng mấy chục?`,
      ],
      khen: `Đúng! Con tính theo chục: ${a} ${dau} ${b} = ${kq}.`,
    };
  }
  if (b < 10) {
    return {
      goiY: [
        `${cong ? 'Cộng' : 'Trừ'} hàng đơn vị trước: ${dv(a)} ${dau} ${b}.`,
        `Hàng chục giữ nguyên ${chuc(a)} chục.`,
      ],
      khen: `Giỏi! Con ${cong ? 'cộng' : 'trừ'} đơn vị, giữ nguyên chục: ${a} ${dau} ${b} = ${kq}.`,
    };
  }
  return {
    goiY: [
      `Tính đơn vị trước: ${dv(a)} ${dau} ${dv(b)} bằng mấy?`,
      `Rồi tính chục: ${chuc(a)} ${dau} ${chuc(b)} bằng mấy?`,
    ],
    khen: `Đúng! Đơn vị trước, chục sau: ${a} ${dau} ${b} = ${kq}.`,
  };
}

/** Lời cho câu tìm số còn thiếu: a ± ? = kq. */
function loiTim({ a, b, dau }: PhepTinh, kq: number): Pick<CauChung, 'goiY' | 'khen'> {
  const cong = dau === '+';
  return {
    goiY: dv(a) === 0 && dv(kq) === 0
      ? [cong ? `${a} thêm mấy thì được ${kq}? Con lấy ${kq} trừ ${a}.` : `${a} bớt mấy thì còn ${kq}? Con lấy ${a} trừ ${kq}.`,
        cong ? `${chuc(a)} chục thêm mấy chục thì được ${chuc(kq)} chục?` : `${chuc(a)} chục bớt mấy chục thì còn ${chuc(kq)} chục?`]
      : cong
        ? [`${a} thêm mấy thì được ${kq}? Con lấy ${kq} trừ ${a}.`, `So từng hàng: đơn vị ${dv(a)} lên ${dv(kq)}, chục ${chuc(a)} lên ${chuc(kq)}.`]
        : [`${a} bớt mấy thì còn ${kq}? Con lấy ${a} trừ ${kq}.`, `So từng hàng: đơn vị ${dv(a)} còn ${dv(kq)}, chục ${chuc(a)} còn ${chuc(kq)}.`],
    khen: `Đúng! ${a} ${dau} ${b} = ${kq}. Số còn thiếu là ${b}.`,
  };
}

const daoSo = (n: number) => dv(n) * 10 + chuc(n);

function raLeoThap(bac: Bac): CauLeoThap[] {
  type Tang = PhepTinh & { an?: boolean };
  // Dạng từng tầng: 't' trong 10, 0 tròn chục, 1 hai chữ số ± một chữ số, 2 hai chữ số ± hai chữ số; an = tìm số còn thiếu.
  type Ke = { dang: 't' | 0 | 1 | 2; an?: boolean };
  const ke: Ke[] = bac === 1
    ? [{ dang: 't' }, { dang: 't' }, { dang: 't' }, { dang: 1 }, { dang: 1 }, { dang: 0 }, { dang: 1 }, { dang: 2 }, { dang: 2 }, { dang: 2 }]
    : bac === 2
      ? [{ dang: 't' }, { dang: 1 }, { dang: 2 }, { dang: 1 }, { dang: 2 }, { dang: 1, an: true }, { dang: 2 }, { dang: 2, an: true }, { dang: 2 }, { dang: 2 }]
      : [{ dang: 1 }, { dang: 2 }, { dang: 2, an: true }, { dang: 2 }, { dang: 1, an: true }, { dang: 2 }, { dang: 2, an: true }, { dang: 2 }, { dang: 2, an: true }, { dang: 2 }];
  // Bậc 2–3 có thể thay 1 tầng bằng tầng tròn chục (tối đa 1).
  if (bac >= 2 && Math.random() < 0.5) { const j = rand(1, 9); ke[j] = { dang: 0, an: ke[j].an }; }
  const dau = tron<Dau>(['+', '+', '+', '+', '+', '−', '−', '−', '−', '−']);
  const soTang = ke.length;
  return namCau('leo-thap', soTang, (tang) => {
    const { dang, an } = ke[tang];
    const p: Tang = { ...(dang === 't' ? phepTrong10(dau[tang]) : phepTrong100(dang, dau[tang])), an };
    const kq = tinh(p.a, p.dau, p.b);
    const lon = p.a > 10 || p.b > 10 || kq > 10;
    const dapAn = p.an ? p.b : kq;
    let chon: number[];
    if (bac === 1) chon = chonSo(dapAn, 3, lon ? [1, -1, 10, -10] : [1, -1, 2], lon ? 99 : 10);
    else if (bac === 2) chon = chonSo(dapAn, 4, lon ? [1, -1, 10, -10] : [1, -1, 2, -2], lon ? 99 : 10, lon ? 1 : 0);
    else {
      // Nhiễu sát: đảo chữ số, lệch 1, lệch 1 chục.
      const bo = new Set<number>([dapAn]);
      const d = daoSo(dapAn);
      if (dapAn >= 10 && dv(dapAn) !== 0 && d !== dapAn) bo.add(d);
      for (const x of tron(dapAn % 10 === 0 && dapAn >= 10 ? [10, -10, 20, -20] : [1, -1, 10, -10])) if (bo.size < 4 && dapAn + x >= 1 && dapAn + x <= 99) bo.add(dapAn + x);
      chon = bo.size === 4 ? tron([...bo]) : chonSo(dapAn, 4, [1, -1, 2, -2], 99, 1);
    }
    return {
      loai: 'leo-thap', tang, soTang, a: p.a, b: p.b, dau: p.dau, kq, an: p.an,
      chon,
      maCau: `${p.a}${p.dau}${p.an ? '?' : p.b}=${p.an ? kq : '?'}`,
      de: p.an ? `Tầng ${tang + 1}. ${p.a} ${docDau(p.dau)} mấy bằng ${kq}?` : `Tầng ${tang + 1}. ${p.a} ${docDau(p.dau)} ${p.b} bằng mấy?`,
      ...(p.an ? loiTim(p, kq) : loiLeo(p, kq)),
    };
  });
}

/* ─────────── 2. Chợ quả của Hổ con ───────────
   Bậc 1: thêm/bớt trong 10, 3 phép tính.
   Bậc 2: trộn thêm/bớt với gộp hai loại quả và tách (biết tất cả, tìm một loại), 3 phép tính.
   Bậc 3: toàn gộp và tách, số lớn hơn (tới 10), 4 phép tính nhiễu sát (sai dấu, lệch một số, đảo hai số của phép trừ). */

const TEN_QUA: Record<Qua, string> = { cam: 'cam', tao: 'táo', chanh: 'chanh' };
/** Việc làm hợp với từng loại quả (không ai "ăn mất" chanh). */
const VIEC_BOT: Record<Qua, ((b: number) => string)[]> = {
  cam: [(b) => `Hổ cho bạn Thỏ ${b} quả.`, (b) => `Hổ ăn mất ${b} quả.`, (b) => `Hổ bán đi ${b} quả.`],
  tao: [(b) => `Hổ cho bạn Thỏ ${b} quả.`, (b) => `Hổ ăn mất ${b} quả.`, (b) => `Hổ bán đi ${b} quả.`],
  chanh: [(b) => `Hổ cho bạn Thỏ ${b} quả.`, (b) => `Hổ bán đi ${b} quả.`],
};

/** Phép tính nhiễu: đúng hai số nhưng sai dấu, hoặc đúng dấu nhưng sai một số. */
function phepNhieu(a: number, b: number, cong: boolean, k: number): string[] {
  const sai = [cong ? (a >= b ? `${a} − ${b}` : `${b} − ${a}`) : `${a} + ${b}`];
  if (cong) {
    sai.push(a + b + 1 <= 10 ? `${a} + ${b + 1}` : `${a - 1} + ${b}`);
    // Lệch số thứ nhất (hoặc bớt số thứ hai) — vẫn là phép cộng, chỉ sai một số.
    sai.push(a + b + 1 <= 10 ? `${a + 1} + ${b}` : b > 1 ? `${a} + ${b - 1}` : `${a - 2} + ${b}`);
  } else {
    // Số trừ nhầm: không trùng số bị trừ, không trùng đáp án (để khỏi lộ đáp án trên nút).
    const x = [b + 1, b - 1, b + 2, b - 2].find((n) => n >= 1 && n < a && n !== a - b);
    sai.push(x ? `${a} − ${x}` : `${b} + ${a}`);
    // Số bị trừ nhầm: lúc đầu nhớ sai 1 quả.
    const y = [a + 1, a - 1].find((n) => n <= 10 && n > b);
    if (y) sai.push(`${y} − ${b}`);
  }
  return [...new Set(sai)].filter((x) => x !== (cong ? `${a} + ${b}` : `${a} − ${b}`)).slice(0, k);
}

function raChoQua(bac: Bac): CauChoQua[] {
  const kieu: CauChoQua['kieu'][] = bac === 3
    ? tron<CauChoQua['kieu']>(['gop', 'tach', 'gop', 'tach', Math.random() < 0.5 ? 'gop' : 'tach'])
    : bac === 2
      ? tron<CauChoQua['kieu']>(['them', 'bot', 'gop', 'tach', Math.random() < 0.5 ? 'them' : 'bot'])
      : ['them', 'bot', 'them', 'bot', Math.random() < 0.5 ? 'them' : 'bot'];
  const soNhieu = bac === 3 ? 3 : 2;
  return namCau('cho-qua', 5, (i) => {
    const k = kieu[i];
    const q = tron<Qua>(['cam', 'tao', 'chanh'])[0];
    const ten = TEN_QUA[q];
    if (k === 'gop' || k === 'tach') {
      const q2 = tron((['cam', 'tao', 'chanh'] as Qua[]).filter((x) => x !== q))[0];
      const ten2 = TEN_QUA[q2];
      if (k === 'gop') {
        const a = bac === 3 ? rand(3, 7) : rand(2, 6);
        const b = bac === 3 ? rand(Math.max(2, 7 - a), 10 - a) : rand(1, 10 - a);
        const kq = a + b;
        const dung = `${a} + ${b}`;
        return {
          loai: 'cho-qua', kieu: k, qua: q, qua2: q2, a, b, kq,
          truyen: [`Hổ có ${a} quả ${ten}.`, `Hổ có ${b} quả ${ten2}.`, 'Hổ có tất cả mấy quả?'],
          chon: tron([dung, ...phepNhieu(a, b, true, soNhieu)]), dung,
          traLoi: `Hổ có tất cả ${kq} quả.`,
          de: `Hổ có ${a} quả ${ten} và ${b} quả ${ten2}. Hỏi Hổ có tất cả mấy quả? Con chọn phép tính.`,
          goiY: ['"Tất cả" là gộp hai nhóm lại. Con làm tính cộng.', `Gộp ${a} quả ${ten} với ${b} quả ${ten2}: đếm tiếp từ ${a}.`],
          khen: `Đúng rồi! ${a} + ${b} = ${kq}. Gộp hai nhóm thì con làm tính cộng.`,
        };
      }
      const a = bac === 3 ? rand(7, 10) : rand(5, 10);
      const b = bac === 3 ? rand(2, a - 2) : rand(1, a - 1);
      const kq = a - b;
      const dung = `${a} − ${b}`;
      return {
        loai: 'cho-qua', kieu: k, qua: q, qua2: q2, a, b, kq,
        truyen: [`Rổ có ${a} quả ${ten} và ${ten2}.`, `Có ${b} quả ${ten}.`, `Có mấy quả ${ten2}?`],
        chon: tron([dung, ...phepNhieu(a, b, false, soNhieu)]), dung,
        traLoi: `Có ${kq} quả ${ten2}.`,
        de: `Rổ có ${a} quả ${ten} và ${ten2}. Có ${b} quả ${ten}. Hỏi có mấy quả ${ten2}? Con chọn phép tính.`,
        goiY: [`Cả rổ có ${a} quả. Bớt đi ${b} quả ${ten} thì còn lại là ${ten2}. Con làm tính trừ.`, `Lấy ${a} trừ ${b}. Đếm lùi từ ${a}.`],
        khen: `Đúng rồi! ${a} − ${b} = ${kq}. Có ${kq} quả ${ten2}.`,
      };
    }
    if (k === 'them') {
      const a = rand(2, 7);
      const b = rand(1, Math.min(5, 10 - a));
      const kq = a + b;
      const nguoi = tron(['Mẹ cho thêm', 'Bà cho thêm', 'Hổ hái thêm'])[0];
      const dung = `${a} + ${b}`;
      return {
        loai: 'cho-qua', kieu: k, qua: q, a, b, kq,
        truyen: [`Hổ có ${a} quả ${ten}.`, `${nguoi} ${b} quả.`, 'Hổ có tất cả mấy quả?'],
        chon: tron([dung, ...phepNhieu(a, b, true, soNhieu)]), dung,
        traLoi: `Hổ có tất cả ${kq} quả ${ten}.`,
        de: `Hổ có ${a} quả ${ten}. ${nguoi} ${b} quả. Hỏi Hổ có tất cả mấy quả ${ten}? Con chọn phép tính.`,
        goiY: [
          '"Thêm", "tất cả" là gộp lại, nhiều lên. Con làm tính cộng.',
          `Lấy ${a} quả lúc đầu cộng với ${b} quả thêm vào. Đếm tiếp từ ${a}.`,
        ],
        khen: `Đúng rồi! ${a} + ${b} = ${kq}. Thêm vào thì con làm tính cộng.`,
      };
    }
    const a = rand(4, 10);
    const b = rand(1, a - 1);
    const kq = a - b;
    const viec = tron(VIEC_BOT[q])[0](b);
    const dung = `${a} − ${b}`;
    return {
      loai: 'cho-qua', kieu: k, qua: q, a, b, kq,
      truyen: [`Hổ có ${a} quả ${ten}.`, viec, 'Hổ còn lại mấy quả?'],
      chon: tron([dung, ...phepNhieu(a, b, false, soNhieu)]), dung,
      traLoi: `Hổ còn lại ${kq} quả ${ten}.`,
      de: `Hổ có ${a} quả ${ten}. ${viec} Hỏi Hổ còn lại mấy quả ${ten}? Con chọn phép tính.`,
      goiY: [
        '"Cho đi", "ăn mất", "bán đi", "còn lại" là bớt đi, ít đi. Con làm tính trừ.',
        `Lấy ${a} quả lúc đầu trừ đi ${b} quả. Đếm lùi từ ${a}.`,
      ],
      khen: `Đúng rồi! ${a} − ${b} = ${kq}. Bớt đi thì con làm tính trừ.`,
    };
  });
}

/* ─────────── 3. Xe buýt lên xuống ───────────
   Xe chỉ có 10 chỗ vẽ: mọi số trên xe trong 0–10.
   Bậc 1: trong 10, mỗi bến 1–4 bạn, 4 lựa chọn.
   Bậc 2: mỗi bến 2–5 bạn, lựa chọn có cả số nhầm dấu (lên mà trừ).
   Bậc 3: mỗi bến 3–6 bạn, luôn có một bến lên và một bến xuống hoặc hai bến cùng chiều lớn; lựa chọn có số nhầm dấu và số bỏ quên bến 1. */

function raXeBuyt(bac: Bac): CauXeBuyt[] {
  const mau: [Dau, Dau][] = tron<[Dau, Dau]>([['+', '−'], ['−', '+'], ['+', '+'], ['−', '−'], ['+', '−'], ['−', '+']]).slice(0, 5);
  const [lo, hi] = bac === 1 ? [1, 4] : bac === 2 ? [2, 5] : [3, 6];
  const [dauLo, dauHi] = bac === 1 ? [2, 8] : [3, 10];
  return namCau('xe-buyt', 5, (i) => {
    const [d1, d2] = mau[i];
    let dau = 0; let s1 = 0; let s2 = 0; let lan = 0;
    do {
      dau = rand(dauLo, dauHi);
      s1 = rand(lo, hi);
      s2 = rand(lo, hi);
      lan++;
    } while (lan < 500 && !hopLe(dau, d1, s1, d2, s2));
    if (!hopLe(dau, d1, s1, d2, s2)) { dau = 5; s1 = 2; s2 = 1; }
    const giua = tinh(dau, d1, s1);
    const cuoi = tinh(giua, d2, s2);
    const nguoc = (d: Dau): Dau => (d === '+' ? '−' : '+');
    const nhieu = (kq: number, a: number, d: Dau, s: number): number[] => {
      if (bac === 1) return chonSo(kq, 4, [1, -1, 2, -2], 10);
      // Bậc 2–3: thêm số nhầm dấu nếu hợp lệ; bậc 3 thêm số "quên bến trước" (lấy số lúc đầu tính bến 2), còn lại ±1.
      const sai = tinh(a, nguoc(d), s);
      const bo = new Set<number>([kq]);
      if (sai >= 0 && sai <= 10) bo.add(sai);
      if (bac === 3 && a !== dau) { const quen = tinh(dau, d, s); if (quen >= 0 && quen <= 10) bo.add(quen); }
      for (const x of tron([1, -1, 2, -2])) if (bo.size < 4 && kq + x >= 0 && kq + x <= 10) bo.add(kq + x);
      return tron([...bo]);
    };
    const t = (d: Dau, n: number) => (d === '+' ? `lên ${n} bạn` : `xuống ${n} bạn`);
    const bieuThuc = `${dau} ${d1} ${s1} ${d2} ${s2}`;
    return {
      loai: 'xe-buyt', dau, ben: [{ dau: d1, so: s1 }, { dau: d2, so: s2 }], buoc: [giua, cuoi],
      chon: [nhieu(giua, dau, d1, s1), nhieu(cuoi, giua, d2, s2)],
      de: `Xe có ${dau} bạn. Bến 1 ${t(d1, s1)}, bến 2 ${t(d2, s2)}. Tính lần lượt từ trái sang phải.`,
      goiY: [
        `Tính từ trái sang phải: lấy ${dau} ${d1} ${s1} trước. Lên xe là cộng, xuống xe là trừ.`,
        `Bến 1: từ ${dau} đếm ${d1 === '+' ? 'thêm' : 'lùi'} ${s1}. Bến 2: từ số vừa tìm được, đếm ${d2 === '+' ? 'thêm' : 'lùi'} ${s2}.`,
      ],
      khen: `Giỏi quá! ${bieuThuc} = ${cuoi}. Con tính lần lượt từ trái sang phải.`,
    };
  });
}

function hopLe(a: number, d1: Dau, b: number, d2: Dau, c: number) {
  const giua = tinh(a, d1, b);
  const cuoi = tinh(giua, d2, c);
  return b >= 1 && c >= 1 && giua >= 1 && giua <= 10 && cuoi >= 0 && cuoi <= 10 && !(d1 === '−' && b >= a) && !(d2 === '−' && c > giua);
}

/* ─────────── 4. Săn hình trong phòng ─────────── */

export const HINH_CUA: Record<DoVat, Hinh> = {
  dongHo: 'tron', guong: 'tron', cuaSoTron: 'tron', dia: 'tron', bong: 'tron', banhXe: 'tron',
  tranhVuong: 'vuong', cuaSoVuong: 'vuong', hopQua: 'vuong', khoi: 'vuong',
  co: 'tamGiac', non: 'tamGiac', banhMi: 'tamGiac', leu: 'tamGiac',
  tranhNgang: 'chuNhat', cuaSoNgang: 'chuNhat', sach: 'chuNhat', hopDoChoi: 'chuNhat', lich: 'chuNhat',
};

/** 8 chỗ trong phòng: 3 trên tường, 2 trên kệ, 3 dưới sàn. Mỗi chỗ có các đồ vật hợp với nó. */
export const CHO: DoVat[][] = [
  ['dongHo', 'tranhVuong', 'co', 'lich'],
  ['cuaSoVuong', 'cuaSoNgang', 'cuaSoTron'],
  ['guong', 'tranhNgang', 'co', 'tranhVuong'],
  ['dia', 'hopQua', 'non', 'sach'],
  ['non', 'sach', 'dia', 'banhMi', 'hopQua'],
  ['bong', 'khoi', 'leu', 'hopDoChoi'],
  ['banhXe', 'hopQua', 'leu', 'hopDoChoi'],
  ['bong', 'khoi', 'non', 'hopDoChoi'],
];

export const TEN_HINH: Record<Hinh, string> = { tron: 'hình tròn', vuong: 'hình vuông', tamGiac: 'hình tam giác', chuNhat: 'hình chữ nhật' };

const GOI_Y_HINH: Record<Hinh, [string, string]> = {
  tron: ['Hình tròn không có góc nào, tròn như quả bóng.', 'Nhìn trên tường, trên kệ và dưới sàn nhé.'],
  vuong: ['Hình vuông có 4 cạnh dài bằng nhau.', 'Hình dài ra một bên là hình chữ nhật, không phải hình vuông.'],
  tamGiac: ['Hình tam giác có 3 cạnh và 3 góc nhọn.', 'Tìm đồ vật có đầu nhọn như chiếc nón.'],
  chuNhat: ['Hình chữ nhật có 2 cạnh dài và 2 cạnh ngắn.', 'Hình có 4 cạnh bằng nhau là hình vuông, không tính nhé.'],
};

/* Bậc 1: cả 4 hình, 2–4 đồ vật.
   Bậc 2: hình vuông và hình chữ nhật (dễ nhầm), 3–4 đồ vật, phòng luôn có hình gây nhầm.
   Bậc 3: vuông, chữ nhật, tam giác; 4–5 đồ vật; phòng luôn có ít nhất 2 đồ vật hình gây nhầm (vuông ↔ chữ nhật; tìm tam giác thì có hình vuông). */

const NHAM: Partial<Record<Hinh, Hinh>> = { vuong: 'chuNhat', chuNhat: 'vuong', tamGiac: 'vuong' };

function raSanHinh(bac: Bac): CauSanHinh[] {
  let hinh: Hinh[];
  if (bac === 1) { const thu = tron<Hinh>(['tron', 'vuong', 'tamGiac', 'chuNhat']); hinh = [...thu, thu[0] === 'tron' ? 'vuong' : 'tron']; }
  else if (bac === 2) hinh = tron<Hinh>(['vuong', 'chuNhat', 'vuong', 'chuNhat', Math.random() < 0.5 ? 'vuong' : 'chuNhat']);
  else hinh = tron<Hinh>(['vuong', 'chuNhat', 'tamGiac', Math.random() < 0.5 ? 'vuong' : 'chuNhat', Math.random() < 0.5 ? 'chuNhat' : 'tamGiac']);
  const [it, nhieu] = bac === 1 ? [2, 4] : bac === 2 ? [3, 4] : [4, 5];
  return namCau('san-hinh', 5, (i) => {
    const h = hinh[i];
    let doVat: DoVat[] = [];
    for (let lan = 0; lan < 600; lan++) {
      doVat = CHO.map((c) => c[rand(0, c.length - 1)]);
      const dem = doVat.filter((d) => HINH_CUA[d] === h).length;
      const nham = NHAM[h] ? doVat.filter((d) => HINH_CUA[d] === NHAM[h]).length : 2;
      // Chỗ 3 và 4 đều trên kệ: không để hai đồ giống hệt nhau.
      if (dem >= it && dem <= nhieu && (bac < 2 || nham >= 2) && doVat[3] !== doVat[4] && new Set(doVat).size >= 6) break;
    }
    const n = doVat.filter((d) => HINH_CUA[d] === h).length;
    return {
      loai: 'san-hinh', hinh: h, doVat,
      maCau: `${h}:${doVat.join(',')}`,
      de: `Chạm vào mọi đồ vật có dạng ${TEN_HINH[h]}.`,
      goiY: GOI_Y_HINH[h],
      khen: `Con tìm đủ ${n} đồ vật ${TEN_HINH[h]} rồi! ${GOI_Y_HINH[h][0]}`,
    };
  });
}

/* ─────────── 5. Đảo kho báu ───────────
   Mỗi lượt đủ 5 trạm theo thứ tự. Bậc 1: số đến 100, cộng trừ không nhớ, ngày hôm qua/ngày mai.
   Bậc 2: nhiễu sát (45/54, cùng chục), tìm số còn thiếu, hình theo số cạnh, cộng trừ số đo, đồng hồ dễ nhầm (3 giờ/9 giờ), 4 lựa chọn.
   Bậc 3: như bậc 2 nhưng trạm số có câu "lớn hơn … và bé hơn …", trạm tính luôn là tìm số còn thiếu có số lẻ đơn vị,
   trạm đo luôn cộng trừ số đo, trạm giờ luôn có lựa chọn gây nhầm. */

export const TRAM: { kieu: Tram; ten: string }[] = [
  { kieu: 'so', ten: 'Số đến 100' },
  { kieu: 'tinh', ten: 'Cộng, trừ' },
  { kieu: 'hinh', ten: 'Hình phẳng' },
  { kieu: 'do', ten: 'Độ dài' },
  { kieu: 'gio', ten: 'Giờ và ngày' },
];

type PhanDao = Omit<CauDao, 'loai' | 'tram' | 'kieu'>;
const chuoi = (xs: number[]) => xs.map(String);
/** Thêm số vào bộ lựa chọn tới đủ k (trong 10–99, không trùng). */
function duSo(bo: number[], k: number, gan: number): number[] {
  const s = [...new Set(bo.filter((x) => x >= 10 && x <= 99))];
  for (let d = 1; s.length < k && d < 60; d++) {
    if (gan + d <= 99 && !s.includes(gan + d)) s.push(gan + d);
    if (s.length < k && gan - d >= 10 && !s.includes(gan - d)) s.push(gan - d);
  }
  return s.slice(0, k);
}

function tramSo(bac: Bac): PhanDao {
  const k = rand(0, 2);
  const max = bac === 1 ? 50 : 99;
  if (k === 0) {
    const lon = Math.random() < 0.5;
    let so: number[];
    if (bac === 3) {
      // 4 số nhiễu sát: cùng chục, đảo chữ số.
      const c = rand(1, 8); const d = rand(c + 1, 9);
      so = duSo([c * 10 + d, d * 10 + c, c * 10 + rand(0, 9), d * 10 + rand(0, 9)], 4, c * 10 + d);
    } else {
      so = [];
      while (so.length < 3) { const x = rand(10, max); if (!so.includes(x) && (bac === 2 || !so.some((y) => chuc(y) === chuc(x)))) so.push(x); }
    }
    so = tron(so);
    const x = lon ? Math.max(...so) : Math.min(...so);
    const tu = lon ? 'lớn nhất' : 'bé nhất';
    return {
      hoi: `Số nào ${tu}?`, tranh: { t: 'so', so }, chon: chuoi(so), dung: String(x),
      de: `Trạm số. Chạm vào số ${tu}.`,
      goiY: [`So hàng chục trước: số nào ${lon ? 'nhiều' : 'ít'} chục nhất?`, 'Nếu cùng chục thì so tiếp hàng đơn vị.'],
      khen: `Đúng! ${x} là số ${tu}. Con so hàng chục trước.`,
    };
  }
  if (k === 1) {
    // Bậc 3: số sát tròn chục (39 → 40, 60 → 59).
    const n = bac === 3 ? (Math.random() < 0.5 ? rand(1, 8) * 10 + 9 : rand(2, 9) * 10) : rand(11, max - 1);
    const sau = bac === 3 ? dv(n) === 9 : Math.random() < 0.5;
    const kq = sau ? n + 1 : n - 1;
    const sai = bac === 3
      ? duSo([sau ? n - 1 : n + 1, kq + (sau ? 10 : -10), sau ? chuc(n) * 10 + 10 + 9 : n - 10 + 1], 3, kq)
      : [sau ? n - 1 : n + 1, kq + (sau ? 10 : -10)];
    return {
      hoi: `Số liền ${sau ? 'sau' : 'trước'} của ${n} là số nào?`, tranh: { t: 'so', so: [n] },
      chon: chuoi(tron(duSo([kq, ...sai.filter((x) => x !== kq)], bac === 3 ? 4 : 3, kq))), dung: String(kq),
      de: `Trạm số. Số liền ${sau ? 'sau' : 'trước'} của ${n} là số nào?`,
      goiY: [sau ? 'Liền sau là thêm 1.' : 'Liền trước là bớt đi 1.', `${n} ${sau ? 'thêm' : 'bớt'} 1 là số mấy?`],
      khen: `Đúng! Số liền ${sau ? 'sau' : 'trước'} của ${n} là ${kq}.`,
    };
  }
  const c = rand(1, bac === 1 ? 4 : 9);
  const d = bac === 1 ? 0 : rand(1, 9);
  const n = c * 10 + d;
  const dao = d * 10 + c;
  const sai = bac === 1
    ? [n + 10, c * 10 + c === n ? n + 1 : c * 10 + c]
    : [d !== c ? dao : n + 10 > 99 ? n - 10 : n + 10, c * 10 + (d === 9 ? 8 : d + 1), ...(bac === 3 ? [c * 10 + (d === 1 ? 2 : d - 1)] : [])];
  return {
    hoi: d === 0 ? `Số gồm ${c} chục là số nào?` : `Số gồm ${c} chục và ${d} đơn vị là số nào?`, tranh: { t: 'so', so: [] },
    chon: chuoi(tron(duSo([n, ...sai.filter((x) => x !== n)], bac === 3 ? 4 : 3, n))), dung: String(n),
    de: d === 0 ? `Trạm số. Số gồm ${c} chục là số nào?` : `Trạm số. Số gồm ${c} chục và ${d} đơn vị là số nào?`,
    goiY: d === 0 ? [`${c} chục là số tròn chục.`, `Viết ${c} rồi viết chữ số 0.`] : [`Chữ số hàng chục viết trước: ${c}.`, `Rồi viết chữ số đơn vị: ${d}.`],
    khen: d === 0 ? `Đúng! ${c} chục là ${n}.` : `Đúng! ${c} chục ${d} đơn vị là ${n}.`,
  };
}

function tramTinh(bac: Bac): PhanDao {
  if (bac === 3 && Math.random() < 0.5) {
    const p = phepTrong100(rand(0, 1));
    const kq = tinh(p.a, p.dau, p.b);
    const l = loiTim(p, kq);
    return {
      hoi: 'Tìm số còn thiếu:', tranh: { t: 'phep', phep: `${p.a} ${p.dau} ? = ${kq}` },
      chon: chuoi(chonSo(p.b, 4, p.b % 10 === 0 ? [10, -10, 20, -20] : [1, -1, 10, -10], 99, 1)), dung: String(p.b),
      de: `Trạm cộng trừ. ${p.a} ${docDau(p.dau)} mấy bằng ${kq}?`,
      goiY: l.goiY, khen: l.khen,
    };
  }
  const p = bac === 1 ? (Math.random() < 0.5 ? phepTrong10() : phepTrong100(0)) : phepTrong100(bac === 2 ? rand(1, 2) : 2);
  const kq = tinh(p.a, p.dau, p.b);
  const l = loiLeo(p, kq);
  return {
    hoi: 'Tính nhẩm:', tranh: { t: 'phep', phep: `${p.a} ${p.dau} ${p.b} = ?` },
    chon: chuoi(chonSo(kq, bac === 3 ? 4 : 3, [1, -1, 10, -10])), dung: String(kq),
    de: `Trạm cộng trừ. ${p.a} ${docDau(p.dau)} ${p.b} bằng mấy?`,
    goiY: l.goiY, khen: l.khen,
  };
}

/** Cụm vị ngữ đứng sau "Hình nào …", "hình …", "Hình tròn …". */
const CANH: Record<Hinh, string> = { tron: 'không có cạnh nào', vuong: 'có 4 cạnh dài bằng nhau', tamGiac: 'có 3 cạnh', chuNhat: 'có 2 cạnh dài và 2 cạnh ngắn' };
/** Gợi ý ở trạm hình (chỉ có hình vẽ, không có đồ vật trong phòng). */
const GOI_Y_TRAM: Record<Hinh, [string, string]> = {
  tron: ['Hình tròn không có cạnh, không có góc.', 'Tìm hình có viền cong đều, tròn như quả bóng.'],
  vuong: ['Hình vuông có 4 cạnh dài bằng nhau.', 'Hình dài ra một bên là hình chữ nhật, không phải hình vuông.'],
  tamGiac: ['Hình tam giác có 3 cạnh và 3 góc.', 'Tìm hình có 3 góc nhọn như chiếc nón.'],
  chuNhat: ['Hình chữ nhật có 2 cạnh dài và 2 cạnh ngắn.', 'Hình có 4 cạnh bằng nhau là hình vuông, không chọn nhé.'],
};
/** Tả hình mà không nói tên (câu "Đây là hình gì?"). */
const TA_HINH: Record<Hinh, string> = {
  tron: 'Hình này không có cạnh nào, không có góc nào.',
  vuong: 'Hình này có 4 cạnh, các cạnh dài bằng nhau.',
  tamGiac: 'Hình này có 3 cạnh và 3 góc.',
  chuNhat: 'Hình này có 4 cạnh: 2 cạnh dài và 2 cạnh ngắn.',
};

function tramHinh(bac: Bac): PhanDao {
  const TAT: Hinh[] = ['tron', 'vuong', 'tamGiac', 'chuNhat'];
  const h = tron<Hinh>(bac === 1 ? ['tron', 'vuong', 'tamGiac'] : TAT)[0];
  if (bac === 3) {
    // Tìm hình theo số cạnh, 4 hình để chọn.
    const bo = tron(TAT);
    return {
      hoi: `Hình nào ${CANH[h]}?`, tranh: { t: 'hinh', hinh: bo }, chon: bo, dung: h,
      de: `Trạm hình. Chạm vào hình ${CANH[h]}.`,
      goiY: ['Con đếm số cạnh của từng hình.', h === 'vuong' || h === 'chuNhat' ? 'Hình vuông và hình chữ nhật đều có 4 cạnh: nhìn xem cạnh có dài bằng nhau không.'
        : h === 'tron' ? 'Tìm hình có viền cong đều, không có góc nào.' : 'Hình có 3 cạnh thì có 3 góc nhọn.'],
      khen: `Đúng rồi! ${TEN_HINH[h][0].toUpperCase()}${TEN_HINH[h].slice(1)} ${CANH[h]}.`,
    };
  }
  if (bac === 1 || Math.random() < 0.5) {
    const khac = tron((bac === 1 ? ['tron', 'vuong', 'tamGiac'] as Hinh[] : TAT).filter((x) => x !== h)).slice(0, 2);
    const bo = tron([h, ...khac]);
    return {
      hoi: `Hình nào là ${TEN_HINH[h]}?`, tranh: { t: 'hinh', hinh: bo }, chon: bo, dung: h,
      de: `Trạm hình. Chạm vào ${TEN_HINH[h]}.`,
      goiY: GOI_Y_TRAM[h],
      khen: `Đúng rồi! ${GOI_Y_TRAM[h][0]}`,
    };
  }
  const ten = tron(TAT.filter((x) => x !== h)).slice(0, 2);
  return {
    hoi: 'Đây là hình gì?', tranh: { t: 'hinh', hinh: [h] },
    chon: tron([h, ...ten]).map((x) => TEN_HINH[x]), dung: TEN_HINH[h],
    de: 'Trạm hình. Đây là hình gì?',
    goiY: [TA_HINH[h], 'Hình tròn không có cạnh. Hình tam giác có 3 cạnh. Hình vuông và hình chữ nhật có 4 cạnh.'],
    khen: `Đúng! Đây là ${TEN_HINH[h]}.`,
  };
}

function tramDo(bac: Bac): PhanDao {
  if (bac === 1 || (bac === 2 && Math.random() < 0.5)) {
    const cm = bac === 1 ? rand(3, 8) : rand(3, 10);
    return {
      hoi: 'Bút chì dài mấy xăng-ti-mét?', tranh: { t: 'thuoc', cm },
      chon: tron([cm, cm + 1, cm - 1]).map((x) => `${x} cm`), dung: `${cm} cm`,
      de: 'Trạm đo độ dài. Bút chì dài mấy xăng-ti-mét?',
      goiY: ['Đầu bút đặt ở vạch 0 của thước.', 'Nhìn đầu kia của bút chỉ vào vạch số mấy.'],
      khen: `Đúng! Bút chì dài ${cm} cm. Con đọc vạch ở đầu kia của bút.`,
    };
  }
  // Cộng, trừ số đo (bậc 3: hai chữ số ± hai chữ số).
  let x: number; let b: number; let cong: boolean;
  if (bac === 2) {
    const a = rand(1, 2) * 10 + rand(0, 5); b = rand(1, 9 - dv(a));
    cong = Math.random() < 0.5;
    x = cong ? a : a + b;
  } else {
    const p = phepTrong100(2);
    x = p.a; b = p.b; cong = p.dau === '+';
  }
  const kq = cong ? x + b : x - b;
  const nhieu = bac === 3 ? [kq, kq + 1, kq - 1, kq + 10 <= 99 ? kq + 10 : kq - 10] : [kq, kq + 1, kq + 10];
  return {
    hoi: 'Tính:', tranh: { t: 'phep', phep: `${x} cm ${cong ? '+' : '−'} ${b} cm = ?` },
    chon: tron(nhieu).map((n) => `${n} cm`), dung: `${kq} cm`,
    de: `Trạm độ dài. ${x} xăng-ti-mét ${cong ? 'cộng' : 'trừ'} ${b} xăng-ti-mét bằng bao nhiêu?`,
    goiY: ['Con tính như tính với số, rồi ghi thêm "cm".', `Tính đơn vị trước, rồi tính chục: ${x} ${cong ? '+' : '−'} ${b}.`],
    khen: `Đúng! ${x} cm ${cong ? '+' : '−'} ${b} cm = ${kq} cm.`,
  };
}

/** Trong câu viết 'thứ Tư', 'Chủ nhật'. */
const trongCau = (x: string) => x.replace('Thứ ', 'thứ ');
const THU = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];

function tramGio(bac: Bac): PhanDao {
  if (bac === 1 || Math.random() < 0.5) {
    const gio = rand(1, 12);
    const quanh = (g: number) => ((g - 1 + 12) % 12) + 1;
    // Bậc 3: thêm giờ "đối xứng" (kim ngắn ở 3 hay 9) mà bé hay nhầm.
    const sai = [...new Set([quanh(gio + 1), quanh(gio - 1), bac === 3 ? quanh(12 - gio) : quanh(gio + 5), quanh(gio + 6)].filter((x) => x !== gio))];
    return {
      hoi: 'Đồng hồ chỉ mấy giờ?', tranh: { t: 'dongHo', gio },
      chon: tron([gio, ...sai.slice(0, bac === 3 ? 3 : 2)]).map((x) => `${x} giờ`), dung: `${gio} giờ`,
      de: 'Trạm giờ. Đồng hồ chỉ mấy giờ?',
      goiY: ['Kim dài chỉ số 12 là giờ đúng.', 'Nhìn kim ngắn chỉ vào số mấy thì là mấy giờ.'],
      khen: `Đúng! Kim ngắn chỉ số ${gio}, kim dài chỉ số 12: ${gio} giờ.`,
    };
  }
  const i = rand(0, 6);
  const mai = i === 0 ? true : i === 6 ? false : Math.random() < 0.5;
  const kq = mai ? THU[i + 1] : THU[i - 1];
  // Bậc 3: có cả ngày theo hướng ngược lại (dễ nhầm hôm qua/ngày mai).
  const nguoc = mai ? THU[i - 1] : THU[i + 1];
  const sai = tron(THU.filter((x) => x !== kq && x !== THU[i] && x !== nguoc));
  const bo = bac === 3 ? (nguoc ? [nguoc, ...sai.slice(0, 2)] : sai.slice(0, 3)) : sai.slice(0, 2);
  return {
    hoi: `Hôm nay là ${trongCau(THU[i])}. ${mai ? 'Ngày mai' : 'Hôm qua'} là thứ mấy?`, tranh: { t: 'lich', thu: THU[i] },
    chon: tron([kq, ...bo]), dung: kq,
    de: `Trạm ngày. Hôm nay là ${trongCau(THU[i])}. ${mai ? 'Ngày mai' : 'Hôm qua'} là thứ mấy?`,
    goiY: ['Con đọc các ngày: thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật.', mai ? 'Ngày mai là ngày ngay sau hôm nay.' : 'Hôm qua là ngày ngay trước hôm nay.'],
    khen: `Đúng! Hôm nay ${trongCau(THU[i])} thì ${mai ? 'ngày mai' : 'hôm qua'} là ${trongCau(kq)}.`,
  };
}

/** Bậc 3 của trạm số: số nằm giữa hai số (lớn hơn 48 và bé hơn 50), 4 lựa chọn chỉ một số thoả. */
function tramSoGiua(): PhanDao {
  const kq = Math.random() < 0.5 ? rand(1, 9) * 10 : rand(1, 8) * 10 + 9;
  const lo = kq - 1; const hi = kq + 1;
  const so = tron(duSo([kq, lo, hi, kq + 10 <= 99 ? kq + 10 : kq - 10, daoSo(kq) !== kq && dv(kq) !== 0 ? daoSo(kq) : kq + 2], 4, kq));
  return {
    hoi: `Số nào lớn hơn ${lo} và bé hơn ${hi}?`, tranh: { t: 'so', so: [] }, chon: chuoi(so), dung: String(kq),
    de: `Trạm số. Số nào lớn hơn ${lo} và bé hơn ${hi}?`,
    goiY: [`Số lớn hơn ${lo} là số đứng sau ${lo}.`, `Số đó cũng phải đứng trước ${hi}. ${lo} thêm 1 là số mấy?`],
    khen: `Đúng! ${lo} < ${kq} < ${hi}. Con nhớ thứ tự các số rất giỏi.`,
  };
}

/** Bậc 3 của trạm tính: luôn tìm số còn thiếu, số có cả chục lẫn đơn vị. */
function tramTimSo(): PhanDao {
  const p = phepTrong100(rand(1, 2));
  const kq = tinh(p.a, p.dau, p.b);
  const l = loiTim(p, kq);
  const bo = new Set<number>([p.b]);
  for (const x of tron([1, -1, 10, -10, 2])) if (bo.size < 4 && p.b + x >= 1 && p.b + x <= 99) bo.add(p.b + x);
  return {
    hoi: 'Tìm số còn thiếu:', tranh: { t: 'phep', phep: `${p.a} ${p.dau} ? = ${kq}` },
    chon: chuoi(tron([...bo])), dung: String(p.b),
    de: `Trạm cộng trừ. ${p.a} ${docDau(p.dau)} mấy bằng ${kq}?`,
    goiY: l.goiY, khen: l.khen,
  };
}

function raDao(bac: Bac): CauDao[] {
  // Bậc 1–2 dùng nội dung trạm của bậc kế trên (2–3) trước đây; bậc 3 thêm dạng khó hơn ở trạm số, trạm tính, trạm đo.
  const len = (b: Bac): Bac => (b === 1 ? 2 : 3);
  const sinh: Record<Tram, (b: Bac) => PhanDao> = {
    so: (b) => (b === 3 && Math.random() < 0.4 ? tramSoGiua() : tramSo(len(b))),
    tinh: (b) => (b === 3 ? tramTimSo() : tramTinh(len(b))),
    hinh: (b) => tramHinh(len(b)),
    do: (b) => (b === 3 ? tramDo(3) : tramDo(len(b))),
    gio: (b) => tramGio(len(b)),
  };
  return namCau('dao-kho-bau', TRAM.length, (tram) => {
    const t = TRAM[tram];
    const p = sinh[t.kieu](bac);
    return { loai: 'dao-kho-bau', tram, kieu: t.kieu, ...p, maCau: `${t.kieu}:${p.hoi}:${JSON.stringify(p.tranh)}` };
  });
}

export function raCau(ma: string, bac: Bac = 1): Cau[] {
  switch (ma as MaMan) {
    case 'leo-thap': return raLeoThap(bac);
    case 'cho-qua': return raChoQua(bac);
    case 'xe-buyt': return raXeBuyt(bac);
    case 'san-hinh': return raSanHinh(bac);
    case 'dao-kho-bau': return raDao(bac);
    default: return [];
  }
}
