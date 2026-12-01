// Kho dùng chung cho MỌI tờ đề Tiếng Việt lớp 1 (de-tv.ts, de-tv-hk1.ts, de-tv-ck1-a/b.ts, de-tv-ck1-luyen.ts).
// Toàn bộ nội dung tự soạn (./co-ban.ts, ./doc-them.ts, ./hieu-them.ts, ./bai-tap-them.ts và TRANH_THEM bên dưới),
// không chép sách, đề in hay tài liệu nào; tranh là emoji (vẽ bằng SVG trong PhieuThi), không dùng ảnh cắt từ bản scan.
//
// PHAN_BO: bộ chia kho TẤT ĐỊNH (hạt giống cố định, không Math.random) cho cả 55 đề + 4 phiếu lẻ, chạy một lần lúc nạp:
// - bài đọc thành tiếng, bài đọc hiểu, bài chính tả / tập chép: mỗi bài chỉ ở ĐÚNG MỘT tờ (kho cạn → báo lỗi);
// - câu chọn tiếng, câu điền từ, từ trong lưới đọc, tranh: lấy phần tử dùng ít lần nhất → không lặp khi kho còn đủ.

import type { RawBai, RawBlock } from '../kieu';
import { KHO_CHINH_TA, KHO_CHINH_TA_CHON, KHO_DIEN, KHO_DOC, KHO_HIEU, type Dien, type Doc } from './co-ban';
import { KHO_CHINH_TA_THEM, KHO_CHON_THEM, KHO_DIEN_THEM, KHO_TRANH, KHO_TU_DOC, type Tranh } from './bai-tap-them';
import { KHO_DOC_THEM } from './doc-them';
import { KHO_HIEU_THEM, type HieuThem } from './hieu-them';

export type { Dien, Doc, Tranh };

/* ───────────── Khối soạn đề ───────────── */

/** Ô chọn: [[t:đáp án/lựa chọn 1,lựa chọn 2]] */
export const t = (ans: string, opts: string[]) => {
  if (!opts.includes(ans)) throw new Error(`Đáp án "${ans}" không có trong lựa chọn ${opts.join(',')}`);
  return `[[t:${ans}/${opts.join(',')}]]`;
};
export const doan = (ten: string, noiDung: string): RawBlock[] => [
  { t: 'text', text: ten, center: true },
  { t: 'text', text: noiDung },
];
/** Nối cột A → cột B: `dung[i]` là chỉ số ô B nối với ô A thứ i. */
export const noi = (a: string[], b: string[], dung: number[]): RawBlock => ({ t: 'match', layout: 'cols', top: a.map((text) => ({ text })), bottom: b.map((text) => ({ text })), pairs: dung, topShape: 'box', bottomShape: 'box' });
export const viet = (dong: number, mau?: string, cursive = false): RawBlock => ({ t: 'viet', dong, mau, cursive });
/** Bài không chấm trên máy (đọc thành tiếng, chính tả…). */
export const khong = (title: string, blocks: RawBlock[]): RawBai => ({ title, diem: 0, blocks });
/** Bài chấm trên máy; `p` = điểm ghi trên đề (quy về thang 10 khi ghép đề). */
export const cham = (p: number, title: string, blocks: RawBlock[]): RawBai => ({ title, diem: p, blocks });
/** Quy điểm các bài chấm về tổng 10. */
export const thang10 = (bai: RawBai[]): RawBai[] => {
  const tong = bai.reduce((s, b) => s + (b.diem ?? 0), 0);
  return bai.map((b) => ({ ...b, diem: ((b.diem ?? 0) * 10) / tong }));
};

/* ───────────── Số giả ngẫu nhiên có hạt giống ───────────── */

/** mulberry32: bộ sinh số giả ngẫu nhiên có hạt giống → [0, 1). Cùng hạt giống thì cùng dãy số. */
export const mulberry32 = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
  return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
};
export type Rng = () => number;
export const tron = <T,>(arr: readonly T[], r: Rng): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/* ───────────── Âm, vần, dấu thanh ───────────── */

const DAU_THANH = /[̣̀́̃̉]/g;
export const boDau = (s: string) => s.normalize('NFD').replace(DAU_THANH, '').normalize('NFC');
const dauCua = (s: string) => s.normalize('NFD').match(DAU_THANH)?.[0] ?? '';
const AM_DAU = ['ngh', 'ng', 'gh', 'gi', 'ch', 'tr', 'th', 'ph', 'nh', 'kh', 'qu', 'b', 'c', 'd', 'đ', 'g', 'h', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'x'];
/** Tách một tiếng (chữ thường) thành âm đầu + vần (vần giữ dấu thanh). "gì" → g + ì. */
export const tachTieng = (tieng: string) => {
  const s = tieng.normalize('NFC');
  const am = AM_DAU.find((a) => s.startsWith(a) && s.length > a.length) ?? '';
  return { am, van: s.slice(am.length) };
};
const NGUYEN_AM = 'aăâeêioôơuưy';
const CO_MU = 'ăâêôơư';
/** Đặt dấu thanh lên vần không dấu (kiểu mới): nguyên âm có mũ/móc cuối cùng; vần có âm cuối → nguyên âm cuối; còn lại nguyên âm đầu (giữa nếu 3). */
const datDau = (van: string, dau: string) => {
  if (!dau) return van;
  const c = [...van.normalize('NFC')];
  const nguyen = c.map((x, i) => (NGUYEN_AM.includes(x) ? i : -1)).filter((i) => i >= 0);
  const mu = nguyen.filter((i) => CO_MU.includes(c[i]));
  const k = mu.length ? mu[mu.length - 1] : !NGUYEN_AM.includes(c[c.length - 1]) ? nguyen[nguyen.length - 1] : nguyen.length === 3 ? nguyen[1] : nguyen[0];
  c[k] = (c[k].normalize('NFD') + dau).normalize('NFC');
  return c.join('');
};

/** Tranh có ô điền âm đầu (`am`) hoặc vần (`van`) ở tiếng cuối → chữ có ô chọn; vần mang đúng dấu thanh của tiếng. */
export const oTranh = (x: Tranh, loai: 'am' | 'van', r: Rng): string => {
  const ds = x.tu.split(' ');
  const cuoi = ds.pop()!;
  const { am, van } = tachTieng(cuoi);
  if (loai === 'am') {
    const [d, opts] = x.am!;
    return [...ds, `${t(d, tron(opts, r))}${cuoi.slice(d.length)}`].join(' ');
  }
  const dau = dauCua(van);
  return [...ds, `${am}${t(van, tron(x.van![1].map((o) => datDau(o, dau)), r))}`].join(' ');
};

/** Cặp âm đầu dễ lẫn (luật gh, ngh, k đứng trước i, e, ê) — cho phiếu phân biệt g/gh. */
export const CAP_AM: Record<string, string[]> = { g: ['g', 'gh'], gh: ['g', 'gh'], ng: ['ng', 'ngh'], ngh: ['ng', 'ngh'], c: ['c', 'k'], k: ['c', 'k'] };

/* ───────────── Kho đã gộp ───────────── */

/** Tranh bổ sung (tự soạn) để phiếu g/gh có thêm từ có gh, k, ng. */
const TRANH_THEM: Tranh[] = [
  { emoji: '🪑', tu: 'cái ghế', am: ['gh', ['g', 'gh']] },
  { emoji: '🧤', tu: 'găng tay', van: ['ay', ['ay', 'ây']] },
  { emoji: '✂️', tu: 'cái kéo', am: ['k', ['c', 'k']] },
  { emoji: '🎺', tu: 'cái kèn', am: ['k', ['c', 'k']] },
  { emoji: '🦢', tu: 'thiên nga', am: ['ng', ['ng', 'ngh']] },
  { emoji: '🧱', tu: 'viên gạch', am: ['g', ['g', 'gh']] },
  { emoji: '🪵', tu: 'khúc gỗ', am: ['g', ['g', 'gh']] },
];

export type Hieu = { ten: string; noi: string; cau: [string, string]; noi_: [string, string][]; tn?: HieuThem['tn'] };
export type Chon = { nhom: string; cau: string; them: boolean };

/** Câu "…{đúng/sai}…" → câu có ô chọn, lựa chọn xáo theo hạt giống. */
const oChon = (cau: string, r: Rng) => cau.replace(/\{([^/}]+)\/([^}]+)\}/, (_, dung: string, sai: string) => t(dung, tron([dung, ...sai.split(',')], r)));
/** " / " ngăn dòng → xuống dòng (thơ); bài chính tả mà mọi đoạn đều là câu trọn vẹn thì nối thành đoạn văn. */
const thanhTho = (s: string) => s.replace(/ \/ /g, '\n');
const thanhDoan = (s: string) => {
  const d = s.split(' / ');
  return d.every((x) => /[.!?]$/.test(x)) ? d.join(' ') : d.join('\n');
};

export const DOC: Doc[] = [...KHO_DOC, ...KHO_DOC_THEM.map((d) => ({ ...d, noi: thanhTho(d.noi) }))];
export const HIEU: Hieu[] = [...KHO_HIEU, ...KHO_HIEU_THEM];
export const CHINH_TA: string[] = [...KHO_CHINH_TA, ...KHO_CHINH_TA_THEM.map(thanhDoan)];
const rChon = mulberry32(31);
export const CHON: Chon[] = [
  ...Object.entries(KHO_CHINH_TA_CHON).flatMap(([nhom, ds]) => ds.map((cau) => ({ nhom, cau: oChon(cau, rChon), them: false }))),
  ...Object.entries(KHO_CHON_THEM).flatMap(([nhom, ds]) => ds.map((cau) => ({ nhom, cau, them: true }))),
];
export const DIEN: Dien[] = [...KHO_DIEN, ...KHO_DIEN_THEM];
export const TU_DOC: string[] = KHO_TU_DOC;
export const TRANH: Tranh[] = [...KHO_TRANH, ...TRANH_THEM];

// Kiểm tra kho lúc nạp: ô âm/vần khớp tiếng cuối, đáp án nằm trong lựa chọn, đặt dấu thanh đúng.
for (const x of TRANH) {
  const { am, van } = tachTieng(x.tu.split(' ').pop()!);
  if (x.am && (am !== x.am[0] || !x.am[1].includes(am))) throw new Error(`Tranh "${x.tu}": âm đầu ${am} ≠ ${x.am[0]}`);
  if (x.van && (boDau(van) !== x.van[0] || datDau(x.van[0], dauCua(van)) !== van || !x.van[1].includes(x.van[0]))) throw new Error(`Tranh "${x.tu}": vần ${van} ≠ ${x.van[0]}`);
}

/* ───────────── Bộ chia kho ───────────── */

class Kho<T> {
  private dem: number[];
  /** `rieng`: mỗi phần tử chỉ được dùng một lần trên toàn bộ các đề. */
  constructor(readonly ten: string, readonly ds: readonly T[], readonly rieng: boolean) {
    this.dem = ds.map(() => 0);
  }
  /** Lấy một phần tử thoả `hop`, ưu tiên phần tử dùng ít lần nhất; hoà thì rút theo `r`. */
  lay(r: Rng, hop: (x: T) => boolean = () => true): T {
    const ok = this.ds.map((_, i) => i).filter((i) => hop(this.ds[i]) && !(this.rieng && this.dem[i]));
    if (!ok.length) throw new Error(`Kho "${this.ten}" không còn phần tử phù hợp`);
    const it = Math.min(...ok.map((i) => this.dem[i]));
    const ds = ok.filter((i) => this.dem[i] === it);
    const i = ds[Math.floor(r() * ds.length)];
    this.dem[i]++;
    return this.ds[i];
  }
  /** Lấy `n` phần tử khác nhau; `hop(x, daLay)` để ràng buộc trong cùng một tờ. */
  layN(n: number, r: Rng, hop: (x: T, da: T[]) => boolean = () => true): T[] {
    const ra: T[] = [];
    while (ra.length < n) ra.push(this.lay(r, (x) => !ra.includes(x) && hop(x, ra)));
    return ra;
  }
  danhDau(x: T) {
    this.dem[this.ds.indexOf(x)]++;
  }
}

/** Các tiếng "đầu từ" phổ biến — hai tranh trùng các tiếng này vẫn phân biệt được. */
const TIENG_PHU = new Set(['con', 'cái', 'quả', 'cây', 'chiếc', 'đôi', 'bông', 'ngôi', 'viên', 'cuốn', 'chùm', 'bát', 'cốc']);
const loi = (x: Tranh) => x.tu.split(' ').filter((s) => !TIENG_PHU.has(s));
/** Hai tranh cùng tờ: khác hình, không chung tiếng chính (tránh "con gấu" – "gấu trúc", "con gà" – "gà trống"). */
const hopTranh = (x: Tranh, da: Tranh[]) => da.every((y) => y.emoji !== x.emoji && !loi(x).some((s) => loi(y).includes(s)));
const coAm = (x: Tranh, da: Tranh[]) => !!x.am && hopTranh(x, da);
const coVan = (x: Tranh, da: Tranh[]) => !!x.van && hopTranh(x, da);

/** Ô điền theo tranh: tranh + loại ô. */
export type ODien = { x: Tranh; loai: 'am' | 'van' };
/** Đề 5 phần (đề luyện, đề cuối kì): đọc thành tiếng, chính tả, đọc hiểu, nối, bài 5 (chọn tiếng / điền từ). */
export type PhanNam = { doc: Doc; hieu: Hieu; ct: string; chon?: [Chon, Chon]; dien?: Dien };
/** Đề kiểm tra học kì 1. */
export type PhanHk1 = { tu: string[]; doc: Doc; hieu: Hieu & { tn: HieuThem['tn'] }; ct: string; dien: ODien[]; noi: Tranh[]; chon: Chon };
/** Phiếu bài tập chính tả. */
export type PhanCt = { noi: Tranh[]; am: Tranh[]; van: Tranh[]; chon: Chon[] };
/** Phiếu ôn giữa kì. */
export type PhanOn = { tu: string[]; doc: Doc; hoi: Tranh[]; dien: ODien[]; chon: Chon[]; noiCau: Dien[] };

function chiaKho() {
  const kDoc = new Kho('bài đọc', DOC, true);
  const kHieu = new Kho('bài đọc hiểu', HIEU, true);
  const kCt = new Kho('bài chính tả', CHINH_TA, true);
  const kChon = new Kho('câu chọn tiếng', CHON, false);
  const kDien = new Kho('câu điền từ', DIEN, false);
  const kTu = new Kho('từ đọc', TU_DOC, false);
  const kTranh = new Kho('tranh', TRANH, false);
  const R = (bo: number, n: number) => mulberry32(bo * 1000 + n * 7919 + 2026);

  // Phiếu g/gh: tranh có tiếng mang âm đầu g/gh, ng/ngh, k rồi c (bỏ "con", "cái"…) — tối đa 24 tranh
  const uuTien = (x: Tranh) => {
    const ams = x.tu.split(' ').filter((s) => !TIENG_PHU.has(s)).map((s) => tachTieng(s).am);
    return ams.some((a) => a === 'g' || a === 'gh') ? 0 : ams.some((a) => a === 'ng' || a === 'ngh') ? 1 : ams.includes('k') ? 2 : ams.includes('c') ? 3 : 9;
  };
  const ggh = TRANH.filter((x) => uuTien(x) < 9);
  const rG = R(1, 0);
  const ghTranh: Tranh[] = [];
  for (const muc of [0, 1, 2, 3]) for (const x of tron(ggh.filter((y) => uuTien(y) === muc), rG)) if (ghTranh.length < 24 && ghTranh.every((y) => y.emoji !== x.emoji)) ghTranh.push(x);
  ghTranh.forEach((x) => kTranh.danhDau(x));

  // Hai phiếu bài tập chính tả
  const ct = [1, 2].map((p): PhanCt => {
    const r = R(2, p);
    const noi_ = kTranh.layN(6, r, hopTranh);
    const am = kTranh.layN(4, r, (x, da) => coAm(x, [...noi_, ...da]));
    const van = kTranh.layN(4, r, (x, da) => coVan(x, [...noi_, ...am, ...da]));
    const chon = kChon.layN(4, r, (x, da) => x.them && da.every((y) => y.nhom !== x.nhom));
    return { noi: noi_, am, van, chon };
  });

  // Phiếu ôn giữa kì
  const on = ((): PhanOn => {
    const r = R(3, 1);
    const tu = kTu.layN(6, r);
    const doc = kDoc.lay(r, (x) => x.noi.length <= 200);
    const hoi = kTranh.layN(3, r, (x, da) => coVan(x, da) && da.every((y) => y.van![0] !== x.van![0]));
    const am = kTranh.layN(2, r, (x, da) => coAm(x, [...hoi, ...da]));
    const van = kTranh.layN(2, r, (x, da) => coVan(x, [...hoi, ...am, ...da]));
    const chon = kChon.layN(2, r, (x, da) => x.them && da.every((y) => y.nhom !== x.nhom));
    const noiCau = kDien.layN(2, r, (x) => x.cau.every((c) => c.split('{}')[0].trim().length >= 3));
    return { tu, doc, hoi, dien: [...am.map((x) => ({ x, loai: 'am' as const })), ...van.map((x) => ({ x, loai: 'van' as const }))], chon, noiCau };
  })();

  // 23 đề kiểm tra học kì 1 (cần bài đọc hiểu có câu trắc nghiệm `tn`)
  const hk1 = Array.from({ length: 23 }, (_, i): PhanHk1 => {
    const r = R(4, i + 1);
    const tu = kTu.layN(12, r);
    const doc = kDoc.lay(r);
    const hieu = kHieu.lay(r, (x) => !!x.tn) as PhanHk1['hieu'];
    const ct_ = kCt.lay(r);
    const am = kTranh.layN(2, r, coAm);
    const van = kTranh.layN(2, r, (x, da) => coVan(x, [...am, ...da]));
    const noi_ = kTranh.layN(4, r, (x, da) => hopTranh(x, [...am, ...van, ...da]));
    const chon = kChon.lay(r, (x) => x.them);
    return { tu, doc, hieu, ct: ct_, dien: [...am.map((x) => ({ x, loai: 'am' as const })), ...van.map((x) => ({ x, loai: 'van' as const }))], noi: noi_, chon };
  });

  // Đề 5 phần: 12 đề luyện rồi 20 đề cuối kì; đề lẻ bài 5 chọn tiếng viết đúng, đề chẵn chọn từ điền chỗ trống
  const namPhan = (bo: number, soDe: number) =>
    Array.from({ length: soDe }, (_, i): PhanNam => {
      const n = i + 1;
      const r = R(bo, n);
      const a: PhanNam = { doc: kDoc.lay(r), hieu: kHieu.lay(r), ct: kCt.lay(r) };
      if (n % 2) {
        const c1 = kChon.lay(r);
        a.chon = [c1, kChon.lay(r, (x) => x !== c1 && x.nhom !== c1.nhom)];
      } else a.dien = kDien.lay(r);
      return a;
    });
  const luyen = namPhan(5, 12);
  const ck = namPhan(6, 20);

  return { ggh: ghTranh, ct, on, hk1, luyen, ck };
}

export const PHAN_BO = chiaKho();
