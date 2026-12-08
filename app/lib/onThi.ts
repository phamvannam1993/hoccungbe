/**
 * Ôn thi theo VÒNG và theo DẠNG CÂU cho ba sân chơi bé tiểu học hay thi:
 *   - Toán qua mạng (kiểu Violympic) — sinh bài bằng thuật toán, khó dần theo vòng;
 *   - Tiếng Việt (kiểu Trạng Nguyên) — dùng lại kho chính tả, thành ngữ, vốn từ, luyện từ và câu;
 *   - Tiếng Anh (kiểu IOE) — dùng lại kho 1.000+ từ vựng có phát âm.
 * Đề của một vòng cố định theo (môn, lớp, vòng) để làm lại vẫn là đề đó — bé thấy mình tiến bộ.
 * Không lấy câu hỏi của đề thi thật.
 */

import { CHINH_TA_TOPICS } from './chinhTa';
import { LTC_TOPICS } from './luyenTuCau';
import { THANH_NGU_GROUPS } from './thanhNgu';
import { VOCAB_TOPICS, type VocabWord } from './vocab';
import { VON_TU_TOPICS } from './vonTu';

export type CuocThi = 'toan' | 'tv' | 'ta';
export type CauOnThi = {
  kieu: string; // mã dạng câu
  de: string;
  lc: string[];
  dung: number;
  nghe?: { text: string; lang: 'en' | 'vi' };
  giaiThich?: string;
};

export const SO_VONG = 10;
export const CAU_MOI_VONG = 10;
export const PHUT_MOI_VONG = 10;
export const DIEM_QUA_VONG = 7;

export const CUOC_THI: Record<CuocThi, { ten: string; mon: string; mau: string; dang: { ma: string; ten: string }[] }> = {
  toan: {
    ten: 'Toán qua mạng',
    mon: 'Toán',
    mau: 'violet',
    dang: [
      { ma: 'chon', ten: 'Chọn đáp án đúng' },
      { ma: 'dien', ten: 'Điền số còn thiếu' },
      { ma: 'so-sanh', ten: 'So sánh > < =' },
      { ma: 'cap-bang', ten: 'Tìm phép tính bằng nhau' },
      { ma: 'sap-xep', ten: 'Sắp xếp tăng dần' },
      { ma: 'loi-van', ten: 'Toán có lời văn' },
    ],
  },
  tv: {
    ten: 'Trạng Nguyên Tiếng Việt',
    mon: 'Tiếng Việt',
    mau: 'pink',
    dang: [
      { ma: 'chinh-ta', ten: 'Chính tả' },
      { ma: 'thanh-ngu', ten: 'Điền từ vào thành ngữ' },
      { ma: 'nghia-tu', ten: 'Hiểu nghĩa của từ' },
      { ma: 'tu-cau', ten: 'Luyện từ và câu' },
    ],
  },
  ta: {
    ten: 'Tiếng Anh IOE',
    mon: 'Tiếng Anh',
    mau: 'teal',
    dang: [
      { ma: 'nghia', ten: 'Chọn nghĩa đúng' },
      { ma: 'nghe', ten: 'Nghe chọn từ' },
      { ma: 'thieu-chu', ten: 'Điền chữ còn thiếu' },
      { ma: 'tranh', ten: 'Nhìn hình chọn từ' },
    ],
  },
};

/* ── Ngẫu nhiên có hạt giống ─────────────────────────────────────────── */

export function rngTu(hat: string): () => number {
  let h = 1779033703 ^ hat.length;
  for (let i = 0; i < hat.length; i++) {
    h = Math.imul(h ^ hat.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const so = (r: () => number, min: number, max: number) => min + Math.floor(r() * (max - min + 1));
const chon = <T,>(r: () => number, ds: readonly T[]): T => ds[Math.floor(r() * ds.length)];
function tron<T>(r: () => number, ds: T[]): T[] {
  const a = [...ds];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
/** Gắn đáp án đúng vào danh sách lựa chọn đã trộn. */
function mcq(r: () => number, dung: string, sai: string[], kieu: string, de: string, them: Partial<CauOnThi> = {}): CauOnThi {
  const lc = tron(r, [dung, ...[...new Set(sai.filter((s) => s !== dung))].slice(0, 3)]);
  return { kieu, de, lc, dung: lc.indexOf(dung), ...them };
}

/* ── Toán ─────────────────────────────────────────────────────────── */

/** Phạm vi số theo lớp, nới dần theo vòng. */
function tran(lop: number, vong: number): number {
  const goc = [10, 20, 100, 1000, 10000, 100000][Math.min(5, lop)];
  return Math.round(goc * (0.5 + (vong / SO_VONG) * 0.5));
}

function phepCongTru(r: () => number, max: number): { a: number; b: number; op: '+' | '-'; kq: number } {
  if (r() < 0.5) {
    const a = so(r, 1, max - 1);
    const b = so(r, 1, max - a);
    return { a, b, op: '+', kq: a + b };
  }
  const a = so(r, 2, max);
  const b = so(r, 1, a - 1);
  return { a, b, op: '-', kq: a - b };
}

function phepTinh(r: () => number, lop: number, max: number) {
  if (lop >= 3 && r() < 0.4) {
    const a = so(r, 2, 9);
    const b = so(r, 2, lop >= 4 ? 99 : 10);
    return r() < 0.5 ? { text: `${b} × ${a}`, kq: a * b } : { text: `${a * b} : ${a}`, kq: b };
  }
  const p = phepCongTru(r, max);
  return { text: `${p.a} ${p.op} ${p.b}`, kq: p.kq };
}

const gan = (r: () => number, n: number, max: number) =>
  [n + 1, n - 1, n + 10, n - 10, n + 2, n + so(r, 3, 9)].filter((x) => x >= 0 && x <= max * 2 && x !== n).map(String);

function cauToan(kieu: string, r: () => number, lop: number, vong: number): CauOnThi {
  const max = tran(lop, vong);
  switch (kieu) {
    case 'dien': {
      const p = phepCongTru(r, max);
      const an = r() < 0.5 ? 'a' : 'b';
      const de = an === 'a' ? `? ${p.op} ${p.b} = ${p.kq}` : `${p.a} ${p.op} ? = ${p.kq}`;
      const dung = an === 'a' ? p.a : p.b;
      return mcq(r, String(dung), tron(r, gan(r, dung, max)), kieu, `Số nào điền vào dấu ?   ${de}`);
    }
    case 'so-sanh': {
      const x = phepTinh(r, lop, max);
      const y = r() < 0.3 ? x.kq : Math.max(0, x.kq + chon(r, [-2, -1, 1, 2, 10, -10]));
      const dau = x.kq > y ? '>' : x.kq < y ? '<' : '=';
      return { kieu, de: `${x.text}  …  ${y}`, lc: ['>', '<', '='], dung: ['>', '<', '='].indexOf(dau) };
    }
    case 'cap-bang': {
      const x = phepTinh(r, lop, max);
      const sai: string[] = [];
      for (let k = 0; k < 12 && sai.length < 3; k++) {
        const y = phepTinh(r, lop, max);
        if (y.kq !== x.kq && !sai.includes(y.text)) sai.push(y.text);
      }
      return mcq(r, x.text, sai, kieu, `Phép tính nào có kết quả bằng ${x.kq}?`);
    }
    case 'sap-xep': {
      const ds = [...new Set(Array.from({ length: 4 }, () => so(r, 0, max)))];
      while (ds.length < 4) ds.push(ds[ds.length - 1] + 1);
      const tang = [...ds].sort((a, b) => a - b).join(', ');
      const sai = [tron(r, ds).join(', '), [...ds].sort((a, b) => b - a).join(', '), tron(r, ds).join(', '), [ds[1], ds[0], ...ds.slice(2)].join(', ')];
      return mcq(r, tang, sai.filter((s) => s !== tang), kieu, 'Dãy số nào được xếp từ bé đến lớn?');
    }
    case 'loi-van': {
      const p = phepCongTru(r, Math.min(max, lop <= 1 ? 10 : 100));
      const ten = chon(r, ['Lan', 'Minh', 'An', 'Hoa', 'Nam']);
      const vat = chon(r, ['quả táo', 'viên bi', 'quyển vở', 'bông hoa', 'cái kẹo']);
      const de =
        p.op === '+'
          ? `${ten} có ${p.a} ${vat}, được cho thêm ${p.b} ${vat}. Hỏi ${ten} có tất cả bao nhiêu ${vat}?`
          : `${ten} có ${p.a} ${vat}, cho bạn ${p.b} ${vat}. Hỏi ${ten} còn lại bao nhiêu ${vat}?`;
      return mcq(r, String(p.kq), tron(r, [...gan(r, p.kq, max), String(p.op === '+' ? Math.abs(p.a - p.b) : p.a + p.b)]), kieu, de, {
        giaiThich: `${p.a} ${p.op} ${p.b} = ${p.kq}`,
      });
    }
    default: {
      const x = phepTinh(r, lop, max);
      return mcq(r, String(x.kq), tron(r, gan(r, x.kq, max)), 'chon', `${x.text} = ?`);
    }
  }
}

/* ── Tiếng Việt ───────────────────────────────────────────────────── */

const TAT_CA_TU = VON_TU_TOPICS.flatMap((t) => t.words);
const TAT_CA_TN = THANH_NGU_GROUPS.flatMap((g) => g.items);

function cauTV(kieu: string, r: () => number): CauOnThi {
  switch (kieu) {
    case 'chinh-ta': {
      const q = chon(r, chon(r, CHINH_TA_TOPICS).questions);
      const dungChu = q.options[q.correct];
      return mcq(r, dungChu, q.options, kieu, `Chọn chữ đúng: ${q.text}`, { giaiThich: q.explain, nghe: { text: q.word, lang: 'vi' } });
    }
    case 'thanh-ngu': {
      const tn = chon(r, TAT_CA_TN);
      const tu = tn.cau.split(' ');
      const i = so(r, 1, tu.length - 1);
      const an = tu[i].replace(/[,.]/g, '');
      const khac = TAT_CA_TN.flatMap((x) => x.cau.split(' ')).map((w) => w.replace(/[,.]/g, '')).filter((w) => w.length > 1);
      const de = tu.map((w, k) => (k === i ? '…' : w)).join(' ');
      return mcq(r, an, tron(r, khac).slice(0, 6), kieu, `Điền từ còn thiếu: "${de}"`, { giaiThich: `${tn.cau} — ${tn.nghia}` });
    }
    case 'nghia-tu': {
      const w = chon(r, TAT_CA_TU);
      return mcq(r, w.tu, tron(r, TAT_CA_TU.map((x) => x.tu)).slice(0, 6), kieu, `Từ nào có nghĩa: "${w.nghia}"`, { giaiThich: w.vd });
    }
    default: {
      const q = chon(r, chon(r, LTC_TOPICS).questions);
      return mcq(r, q.options[q.correct], q.options, 'tu-cau', q.text, { giaiThich: q.explain });
    }
  }
}

/* ── Tiếng Anh ────────────────────────────────────────────────────── */

const CO_BAN = ['dong-vat', 'mau-sac', 'con-so', 'gia-dinh', 'trai-cay', 'co-the', 'do-dung-hoc-tap', 'do-choi', 'quan-ao', 'do-an'];

function tuTheoVong(vong: number): VocabWord[] {
  const chuDe = vong <= 4 ? VOCAB_TOPICS.filter((t) => CO_BAN.includes(t.slug)) : VOCAB_TOPICS;
  return chuDe.flatMap((t) => t.words).filter((w) => /^[a-z][a-z ]{1,14}$/.test(w.en));
}

function cauTA(kieu: string, r: () => number, vong: number): CauOnThi {
  const ds = tuTheoVong(vong);
  const w = chon(r, ds);
  const khac = tron(r, ds).filter((x) => x.en !== w.en);
  switch (kieu) {
    case 'nghe':
      return mcq(r, w.en, khac.map((x) => x.en), kieu, 'Bấm nghe rồi chọn từ đúng', { nghe: { text: w.en, lang: 'en' } });
    case 'thieu-chu': {
      const viTri = [...w.en].map((c, k) => (c === ' ' ? -1 : k)).filter((k) => k >= 0);
      const i = chon(r, viTri);
      const an = w.en[i];
      const de = `${w.en.slice(0, i)}_${w.en.slice(i + 1)}`;
      const sai = tron(r, 'aeioubcdfgklmnprst'.split('')).filter((c) => c !== an);
      return mcq(r, an, sai, kieu, `Điền chữ còn thiếu: ${de}  (${w.vi})`, { nghe: { text: w.en, lang: 'en' } });
    }
    case 'tranh': {
      const coHinh = ds.filter((x) => x.emoji);
      const h = chon(r, coHinh.length ? coHinh : ds);
      return mcq(r, h.en, tron(r, coHinh).filter((x) => x.en !== h.en).map((x) => x.en), kieu, `${h.emoji || '🖼️'}  Đây là gì?`, { nghe: { text: h.en, lang: 'en' } });
    }
    default:
      return mcq(r, w.vi, khac.map((x) => x.vi), 'nghia', `"${w.en}" nghĩa là gì?`, { nghe: { text: w.en, lang: 'en' } });
  }
}

/* ── Lắp đề ───────────────────────────────────────────────────────── */

function mot(cuoc: CuocThi, kieu: string, r: () => number, lop: number, vong: number): CauOnThi {
  if (cuoc === 'toan') return cauToan(kieu, r, lop, vong);
  if (cuoc === 'tv') return cauTV(kieu, r);
  return cauTA(kieu, r, vong);
}

/** Đề một vòng: trộn đủ các dạng, cố định theo (môn, lớp, vòng). */
export function deVong(cuoc: CuocThi, lop: number, vong: number): CauOnThi[] {
  const r = rngTu(`${cuoc}:${lop}:${vong}`);
  const dang = CUOC_THI[cuoc].dang.map((d) => d.ma);
  const de: CauOnThi[] = [];
  const daCo = new Set<string>();
  for (let k = 0; de.length < CAU_MOI_VONG && k < 200; k++) {
    const c = mot(cuoc, dang[de.length % dang.length], r, lop, vong);
    if (c.lc.length < 2 || c.dung < 0 || daCo.has(`${c.de}|${c.lc[c.dung]}`)) continue;
    daCo.add(`${c.de}|${c.lc[c.dung]}`);
    de.push(c);
  }
  return de;
}

/** Luyện riêng một dạng câu (mỗi lần một đề mới). */
export function deTheoDang(cuoc: CuocThi, lop: number, kieu: string, hat = String(Date.now())): CauOnThi[] {
  const r = rngTu(`${cuoc}:${lop}:${kieu}:${hat}`);
  const de: CauOnThi[] = [];
  const daCo = new Set<string>();
  for (let k = 0; de.length < CAU_MOI_VONG && k < 200; k++) {
    const c = mot(cuoc, kieu, r, lop, 3 + (k % 5));
    if (c.lc.length < 2 || c.dung < 0 || daCo.has(`${c.de}|${c.lc[c.dung]}`)) continue;
    daCo.add(`${c.de}|${c.lc[c.dung]}`);
    de.push(c);
  }
  return de;
}
