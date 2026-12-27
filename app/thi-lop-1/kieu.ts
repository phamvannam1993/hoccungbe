// Kiểu dữ liệu tờ đề /thi-lop-1 và bước biên dịch: mẫu chữ có [[k:đáp án]] → đoạn chữ + ô trống có id,
// gom mọi ô vào `blanks` (id → loại, đáp án, bài) để PhieuThi chấm điểm. Module thường (không 'use client').

export type Kind = 'n' | 'c' | 's' | 'd' | 't' | 'w' | 'g' | 'mc' | 'eq' | 'match';
/** `dong`: số thứ tự dòng chữ chứa ô (các ô cùng một dòng mẫu [[…]]). */
export type Blank = { id: string; kind: Kind; box: boolean; ans: string[]; opts?: string[]; bai: number; any?: boolean; dong?: number };
export type Seg = string | { b: string };
export type Tpl = Seg[];
/** Ô nối: chữ, ảnh (`img`) hoặc hình emoji (`emoji`, vd. '🐟' — vẽ bằng SVG, in ra vẫn rõ). */
export type Item = { text?: string; img?: string; emoji?: string };
/** Tranh ghép: `n` hình `icon` — emoji (vd. '🍎') hoặc đường ảnh trong public (vd. '/assets/icons/meo_con.jpg'); `gach` hình cuối bị gạch chéo. */
export type Nhom = { icon: string; n: number; gach?: number };
/** Hình học tự vẽ (SVG): tròn, vuông, tam giác, chữ nhật; khối lập phương, khối hộp chữ nhật. */
export type HinhKind = 'tron' | 'vuong' | 'tamgiac' | 'chunhat' | 'lapphuong' | 'hop';

/* Khối soạn (chữ thô) */
export type RawBlock =
  | { t: 'text'; text: string; italic?: boolean; center?: boolean }
  | { t: 'lines'; items: string[]; bullet?: boolean; cols?: number; boxed?: boolean }
  | { t: 'grid'; rows: string[][]; border?: boolean }
  | { t: 'mc'; q?: string; opts: string[]; ans: number | string; cols?: number }
  | { t: 'pics'; items: { img?: string; nhom?: Nhom; cell: string }[]; framed?: boolean }
  | { t: 'arrows'; rows: { cells: string[]; labels?: string[]; shapes?: string[] }[]; shape?: 'box' | 'star' | 'pot' }
  | { t: 'trees'; items: { top: string; kids: string[] }[]; shape: 'circle' | 'square'; fill?: boolean; topShape?: 'circle' | 'square' }
  | { t: 'cols'; items: string[] }
  | { t: 'eq'; items: { img?: string; imgs?: string[]; nhom?: Nhom[]; ans: string[] | 'any' }[] }
  | { t: 'match'; top: Item[]; bottom: Item[]; pairs: (number | number[])[]; layout?: 'rows' | 'cols'; topShape?: string; bottomShape?: string }
  | { t: 'pyramid'; rows: string[][] }
  | { t: 'cards'; items: { img?: string; emoji?: string; word: string }[]; cols: number; numbered?: boolean }
  | { t: 'row'; cols: RawBlock[][]; widths?: string[] }
  /** Gạch chân: bấm các từ trong `cau`; đúng khi chọn đủ và chỉ các từ thuộc các cụm trong `dung`. */
  | { t: 'gach'; cau: string; dung: string[] }
  | { t: 'img'; src: string; w?: number }
  /** Phần viết tự do (tập chép, viết câu): ô li để viết tay, không chấm trên máy. `mau`: chữ mẫu. */
  | { t: 'viet'; dong: number; mau?: string; cursive?: boolean }
  | { t: 'nhom'; nhom: Nhom[] }
  /** Đếm hình: vẽ rời từng hình — đúng `n` hình mỗi loại, xếp lẫn theo `seed`; `w` bề rộng tối đa (px). */
  | { t: 'hinh'; items: { kind: HinhKind; n: number }[]; seed?: number; w?: number; nhan?: boolean }
  /**
   * Bài nghe (đề Tiếng Anh): `loi` là lời đọc, mỗi dòng "K: …" (người dẫn), "F: …" (giọng nữ / bạn gái),
   * "M: …" (giọng nam / bạn trai). scripts/tao-nghe-tieng-anh.ts đọc thành mp3 (mỗi đoạn đọc 2 lần);
   * bản in có mã QR mở file nghe, bản đáp án in lời đọc. `src`: URL file nghe trên S3 (ta.ts gắn từ kho-tieng-anh/nghe.json).
   */
  | { t: 'nghe'; loi: string[]; src?: string }
  /**
   * Hình vẽ do code soạn đề sinh ra (đồng hồ, đường gấp khúc, hình chữ nhật, hình thang, hình tròn…): chuỗi `<svg …>…</svg>`
   * đầy đủ, có viewBox; `w` bề rộng tối đa (px). Chỉ dùng chuỗi do file đề tự dựng, không lấy từ người dùng.
   */
  | { t: 'svg'; svg: string; w?: number };

/** `giai`: lời giải ngắn, chỉ hiện ở bản đáp án. */
export type RawBai = { title: string; diem?: number; blocks: RawBlock[]; giai?: string };
export type Kieu = 'giua-ki' | 'on-tap' | 'ct-gh' | 'ct' | 'tv-phieu' | 'tv-hk1' | 'ta';
export type RawPhieu = {
  slug: string;
  title: string; // tiêu đề SEO / danh sách
  description: string;
  mon: 'toan' | 'tieng-viet' | 'tieng-anh';
  kieu: Kieu;
  /** Dòng đầu tờ đề, vd. ['KIỂM TRA GIỮA KÌ 1', 'MÔN: TOÁN - Đề 13'] */
  head: string[];
  /** Tên phần trước bài thứ i (vd. { 0: 'I. Trắc nghiệm', 4: 'II. Tự luận' }) */
  phan?: Record<number, string>;
  bai: RawBai[];
  thoiGian?: number;
};

/* Khối đã biên dịch */
export type Block =
  | { t: 'text'; text: Tpl; italic?: boolean; center?: boolean }
  | { t: 'lines'; items: Tpl[]; bullet?: boolean; cols?: number; boxed?: boolean }
  | { t: 'grid'; rows: Tpl[][]; border?: boolean }
  | { t: 'mc'; q?: Tpl; opts: string[]; b: string; cols?: number }
  | { t: 'pics'; items: { img?: string; nhom?: Nhom; cell: Tpl }[]; framed?: boolean }
  | { t: 'arrows'; rows: { cells: Tpl[]; labels?: Tpl[]; shapes?: string[] }[]; shape?: 'box' | 'star' | 'pot' }
  | { t: 'trees'; items: { top: Tpl; kids: Tpl[] }[]; shape: 'circle' | 'square'; fill?: boolean; topShape?: 'circle' | 'square' }
  | { t: 'cols'; items: { a: string; b: string; op: string; r: Tpl }[] }
  | { t: 'eq'; items: { img?: string; imgs?: string[]; nhom?: Nhom[]; b: string }[] }
  | { t: 'match'; top: Item[]; bottom: Item[]; b: string[]; layout: 'rows' | 'cols'; topShape?: string; bottomShape?: string }
  | { t: 'pyramid'; rows: Tpl[][] }
  | { t: 'cards'; items: { img?: string; emoji?: string; word: Tpl }[]; cols: number; numbered?: boolean }
  | { t: 'row'; cols: Block[][]; widths?: string[] }
  | { t: 'gach'; tu: string[]; b: string }
  | { t: 'img'; src: string; w?: number }
  /** Phần viết tự do (tập chép, viết câu): ô li để viết tay, không chấm trên máy. `mau`: chữ mẫu. */
  | { t: 'viet'; dong: number; mau?: string; cursive?: boolean }
  | { t: 'nhom'; nhom: Nhom[] }
  | { t: 'hinh'; items: { kind: HinhKind; n: number }[]; seed?: number; w?: number; nhan?: boolean }
  /** `src`: file mp3 trên S3 để phát; `qr`: đường ngắn trên site (chuyển tiếp sang S3) để in mã QR. */
  | { t: 'nghe'; src: string; qr: string; loi: string[] }
  | { t: 'svg'; svg: string; w?: number };

/** Đường ngắn của file nghe thứ `k` (từ 1) của tờ đề `slug` — app/thi-tieng-anh/nghe/[ten] chuyển tiếp sang S3. */
export const fileNghe = (slug: string, k: number) => `/thi-tieng-anh/nghe/${slug}-${k}.mp3`;

/** `coO`: bài có ô máy chấm (bài đọc / viết tay thì không — bố mẹ chấm). */
export type Bai = { title: string; diem: number; blocks: Block[]; coO: boolean; giai?: string };
export type Phieu = Omit<RawPhieu, 'bai'> & { bai: Bai[]; blanks: Record<string, Blank>; soO: number };

const OPTS: Record<string, string[]> = { c: ['>', '<', '='], s: ['+', '−'], d: ['Đ', 'S'] };

export function compile(raw: RawPhieu): Phieu {
  const blanks: Record<string, Blank> = {};
  let n = 0;
  let bai = 0;
  let dong = 0;
  let nghe = 0;
  const add = (b: Omit<Blank, 'id' | 'bai'>) => {
    const id = `o${++n}`;
    blanks[id] = { ...b, id, bai };
    return id;
  };

  const tpl = (s: string): Tpl => {
    const out: Tpl = [];
    dong++;
    let last = 0;
    for (const m of s.matchAll(/\[\[(\w):([^\]]*)\]\]/g)) {
      if (m.index! > last) out.push(s.slice(last, m.index));
      const k = m[1].toLowerCase() as Kind;
      const box = m[1] !== m[1].toLowerCase();
      let ans = m[2].split('|');
      let opts = OPTS[k];
      if (k === 't') {
        const [a, o] = m[2].split('/');
        ans = [a];
        // Lựa chọn có chứa dấu phẩy (vd. dấu câu) → ngăn bằng "|"
        opts = o.includes('|') ? o.split('|') : o.split(',');
      }
      if (k === 's') ans = ans.map((a) => (a === '-' ? '−' : a));
      out.push({ b: add({ kind: k, box, ans, opts, dong }) });
      last = m.index! + m[0].length;
    }
    if (last < s.length) out.push(s.slice(last));
    return out;
  };

  const block = (r: RawBlock): Block => {
    switch (r.t) {
      case 'text':
        return { ...r, text: tpl(r.text) };
      case 'lines':
        return { ...r, items: r.items.map(tpl) };
      case 'grid':
        return { ...r, rows: r.rows.map((row) => row.map(tpl)) };
      case 'mc': {
        const idx = typeof r.ans === 'number' ? r.ans : r.opts.indexOf(r.ans);
        if (idx < 0) throw new Error(`Đáp án không có trong lựa chọn: ${r.q}`);
        return { t: 'mc', q: r.q ? tpl(r.q) : undefined, opts: r.opts, cols: r.cols, b: add({ kind: 'mc', box: false, ans: [String(idx)] }) };
      }
      case 'pics':
        return { ...r, items: r.items.map((i) => ({ img: i.img, nhom: i.nhom, cell: tpl(i.cell) })) };
      case 'arrows':
        return { ...r, rows: r.rows.map((row) => ({ shapes: row.shapes, labels: row.labels?.map(tpl), cells: row.cells.map(tpl) })) };
      case 'trees':
        return { ...r, items: r.items.map((i) => ({ top: tpl(i.top), kids: i.kids.map(tpl) })) };
      case 'cols':
        return {
          t: 'cols',
          items: r.items.map((s) => {
            const [a, op, b, , res] = s.split(/\s+/);
            return { a, op: op === '-' ? '−' : op, b, r: tpl(`[[n:${res}]]`) };
          }),
        };
      case 'eq':
        return {
          t: 'eq',
          items: r.items.map((i) => ({
            img: i.img,
            imgs: i.imgs,
            nhom: i.nhom,
            b: add({ kind: 'eq', box: true, ans: i.ans === 'any' ? [] : i.ans, any: i.ans === 'any' }),
          })),
        };
      case 'match':
        return {
          t: 'match',
          top: r.top,
          bottom: r.bottom,
          layout: r.layout ?? 'rows',
          topShape: r.topShape,
          bottomShape: r.bottomShape,
          b: r.pairs.map((p) => add({ kind: 'match', box: false, ans: [p].flat().map(String) })),
        };
      case 'pyramid':
        return { t: 'pyramid', rows: r.rows.map((row) => row.map(tpl)) };
      case 'cards':
        return { ...r, items: r.items.map((i) => ({ img: i.img, emoji: i.emoji, word: tpl(i.word) })) };
      case 'row':
        return { t: 'row', widths: r.widths, cols: r.cols.map((c) => c.map(block)) };
      case 'gach': {
        const tu = r.cau.split(/\s+/).filter(Boolean);
        const sach = (x: string) => x.replace(/[.,!?:;“”"()]/g, '').toLowerCase();
        const chon = new Set<number>();
        for (const cum of r.dung) {
          const c = cum.toLowerCase().split(/\s+/);
          let hit = false;
          for (let i = 0; i + c.length <= tu.length; i++) {
            if (c.every((w, k) => sach(tu[i + k]) === w)) {
              c.forEach((_, k) => chon.add(i + k));
              hit = true;
              break;
            }
          }
          if (!hit) throw new Error(`Không thấy "${cum}" trong: ${r.cau}`);
        }
        return { t: 'gach', tu, b: add({ kind: 'g', box: false, ans: [[...chon].sort((a, b) => a - b).join(',')] }) };
      }
      case 'nghe': {
        for (const l of r.loi) if (!/^[KFM]: \S/.test(l)) throw new Error(`Lời nghe phải bắt đầu bằng "K: ", "F: " hoặc "M: ": ${l}`);
        const qr = fileNghe(raw.slug, ++nghe);
        return { t: 'nghe', src: r.src ?? qr, qr, loi: r.loi };
      }
      case 'svg':
        if (!/^<svg[\s>][\s\S]*<\/svg>$/.test(r.svg.trim()) || /<script|\son\w+=/i.test(r.svg)) throw new Error('Khối svg phải là một thẻ <svg> thuần, không script');
        return r;
      case 'img':
      case 'nhom':
      case 'hinh':
      case 'viet':
        return r;
    }
  };

  // Điểm mỗi bài: `diem` khai báo → số in trên tiêu đề "(x điểm)" → chia đều phần còn lại của thang 10
  // (đề TV khai `diem: 0` cho phần đọc / viết tay nhưng đề in "(4 điểm)" → lấy số in; máy không chấm, bố mẹ chấm)
  const ghi = raw.bai.map((b) => (b.diem ? b.diem : (diemGhi(b.title) ?? b.diem)));
  const daCo = ghi.reduce<number>((s, d) => s + (d ?? 0), 0);
  const chuaCo = ghi.filter((d) => d === undefined).length;
  const moi = chuaCo ? Math.max(0, 10 - daCo) / chuaCo : 0;
  let diem = ghi.map((d) => d ?? moi);

  // Vài đề giấy cộng các bài quá 10 (vd. 13) → quy về 10, làm tròn 0,25 và GHI LẠI số trên tiêu đề
  // để điểm bé thấy trên đề đúng bằng điểm máy chấm (trước đây đề ghi 3 điểm mà máy chấm 2,31).
  const tong = diem.reduce((s, d) => s + d, 0);
  const quyDoi = tong > 10 + 1e-9;
  if (quyDoi) {
    diem = diem.map((d) => Math.round(((d * 10) / tong) * 4) / 4);
    const du = 10 - diem.reduce((s, d) => s + d, 0);
    const lon = diem.indexOf(Math.max(...diem));
    diem[lon] = Math.round((diem[lon] + du) * 4) / 4;
  }

  const bais: Bai[] = raw.bai.map((b, i) => {
    bai = i;
    const blocks = b.blocks.map(block);
    const title = quyDoi ? b.title.replace(DIEM_RE, `(${soVN(diem[i])} điểm)`) : b.title;
    return { title, diem: diem[i], blocks, coO: Object.values(blanks).some((x) => x.bai === i), ...(b.giai ? { giai: b.giai } : {}) };
  });
  return { ...raw, bai: bais, blanks, soO: n };
}

const DIEM_RE = /\(\s*([\d]+(?:[,.]\d+)?)\s*điểm\s*\)/iu;
/** Số điểm in trên tiêu đề bài, vd. "Bài 1: (3 điểm) …" → 3. */
export function diemGhi(title: string): number | undefined {
  const m = DIEM_RE.exec(title.normalize('NFC'));
  return m ? Number(m[1].replace(',', '.')) : undefined;
}
const soVN = (x: number) => String(x).replace('.', ',');

/**
 * Nhóm "ô liệt kê": trên CÙNG MỘT DÒNG, ≥2 ô cùng một bộ đáp án khác nhau (vd. "Các số lẻ là: __, __, __" mỗi ô nhận 1|3|7).
 * Mỗi giá trị chỉ được tính một lần — ghi "3, 3, 3" thì chỉ đúng một ô.
 */
/** Phép tính bé viết trong ô eq (["4","+","5","9"] hoặc ba số ["7","-","2","+","1","6"]) → "4+5=9"; sai phép tính / thiếu ô → null. */
export function khoaEq(v: string): string | null {
  const t = JSON.parse(v) as string[];
  const so = t.filter((_, i) => i % 2 === 0 && i < t.length - 1).map((x) => x.trim());
  // dấu ở vị trí lẻ, trừ ô cuối là kết quả (2 số: [a, ±, b, kq]; 3 số: [a, ±, b, ±, c, kq])
  const dau = t.filter((_, i) => i % 2 === 1 && i < t.length - 1);
  const kq = (t[t.length - 1] ?? '').trim();
  if (![...so, kq].every((x) => /^\d+$/.test(x)) || dau.some((d) => d !== '+' && d !== '-')) return null;
  let val = Number(so[0]);
  for (let i = 0; i < dau.length; i++) {
    val = dau[i] === '+' ? val + Number(so[i + 1]) : val - Number(so[i + 1]);
    if (val < 0) return null;
  }
  if (val !== Number(kq)) return null;
  return `${so.map((x, i) => (i ? dau[i - 1] : '') + Number(x)).join('')}=${Number(kq)}`;
}

/** Các ô viết phép tính cùng bài, cùng bộ đáp án ("viết hai phép cộng": mỗi ô nhận a + b hoặc b + a) — hai ô không được trùng nhau. */
export function nhomEq(blanks: Record<string, Blank>): string[][] {
  const g = new Map<string, string[]>();
  for (const b of Object.values(blanks)) {
    if (b.kind !== 'eq' || b.any || b.ans.length < 2) continue;
    const k = `${b.bai}|${[...b.ans].sort().join('|')}`;
    g.set(k, [...(g.get(k) ?? []), b.id]);
  }
  return [...g.values()].filter((ids) => ids.length >= 2 && ids.length <= blanks[ids[0]].ans.length);
}

export function nhomLietKe(blanks: Record<string, Blank>): string[][] {
  const g = new Map<string, string[]>();
  for (const b of Object.values(blanks)) {
    // Cùng bộ đáp án theo đúng thứ tự (cặp giao hoán "3|5" / "5|3" là hai ô riêng), các đáp án khác nhau
    if ((b.kind !== 'n' && b.kind !== 'w') || b.ans.length < 2 || new Set(b.ans).size < b.ans.length) continue;
    if (b.dong === undefined) continue;
    const k = `${b.dong}|${b.kind}|${b.ans.join('|')}`;
    g.set(k, [...(g.get(k) ?? []), b.id]);
  }
  return [...g.values()].filter((ids) => ids.length >= 2 && ids.length <= blanks[ids[0]].ans.length);
}

export type KetQua = {
  /** id ô → đúng/sai (đã tính luật ô liệt kê không trùng) */
  dung: Record<string, boolean>;
  /** Đáp án gợi ý cho ô sai trong nhóm liệt kê: giá trị còn thiếu (không gợi ý lại số bé đã ghi đúng) */
  goiY: Record<string, string>;
  theoBai: { diem: number; dat: number; dung: number; tong: number }[];
  diem: number;
  /** Tổng điểm máy chấm được (bỏ bài không có ô: đọc, viết… bố mẹ chấm) */
  max: number;
  /** Điểm các bài máy không chấm */
  ngoai: number;
};

export function chamPhieu(p: Pick<Phieu, 'bai' | 'blanks'>, ans: Record<string, string>): KetQua {
  const dung: Record<string, boolean> = {};
  const goiY: Record<string, string> = {};
  for (const b of Object.values(p.blanks)) dung[b.id] = dungO(b, ans[b.id]);
  for (const ids of nhomLietKe(p.blanks)) {
    const da = new Set<string>();
    const khoa = (x: string) => chuan(x).replace(/,/g, '');
    for (const id of ids) {
      if (!dung[id]) continue;
      const k = khoa(ans[id]);
      if (da.has(k)) dung[id] = false;
      else da.add(k);
    }
    const conLai = p.blanks[ids[0]].ans.filter((a) => !da.has(khoa(a)));
    for (const id of ids) if (!dung[id]) goiY[id] = conLai.shift() ?? '';
  }
  for (const ids of nhomEq(p.blanks)) {
    const da = new Set<string>();
    for (const id of ids) {
      if (!dung[id]) continue;
      const k = khoaEq(ans[id]) ?? '';
      if (da.has(k)) dung[id] = false;
      else da.add(k);
    }
  }
  const theoBai = p.bai.map((b) => ({ diem: b.coO ? b.diem : 0, dat: 0, dung: 0, tong: 0 }));
  for (const b of Object.values(p.blanks)) {
    theoBai[b.bai].tong++;
    if (dung[b.id]) theoBai[b.bai].dung++;
  }
  for (const t of theoBai) t.dat = t.tong ? (t.diem * t.dung) / t.tong : 0;
  const tron = (x: number) => Math.round(x * 1000) / 1000;
  const diem = tron(theoBai.reduce((s, t) => s + t.dat, 0));
  const max = tron(theoBai.reduce((s, t) => s + t.diem, 0));
  const ngoai = tron(p.bai.reduce((s, b) => s + (b.coO ? 0 : b.diem), 0));
  return { dung, goiY, theoBai, diem, max, ngoai };
}

/**
 * Tờ đề con: chỉ giữ các bài `chiSo` (theo thứ tự cho) của tờ `p` — dùng cho bài luyện ngắn (Lộ trình ôn thi 14 ngày).
 * Ô trống giữ nguyên id, chỉ đánh lại số bài; bỏ tiêu đề phần I/II (không còn đúng chỗ).
 */
export function catPhieu(p: Phieu, chiSo: number[], head?: string[]): Phieu {
  const moi = new Map(chiSo.map((cu, i) => [cu, i]));
  const blanks: Record<string, Blank> = {};
  for (const b of Object.values(p.blanks)) {
    const i = moi.get(b.bai);
    if (i !== undefined) blanks[b.id] = { ...b, bai: i };
  }
  return { ...p, head: head ?? p.head, phan: undefined, bai: chiSo.map((i) => p.bai[i]).filter(Boolean), blanks, soO: Object.keys(blanks).length };
}

/** Chuẩn hoá câu trả lời số/chữ để so. */
export const chuan = (s: string) => s.normalize('NFC').replace(/[’‘]/g, "'").replace(/["“”]/g, '').trim().replace(/−/g, '-').replace(/\s+/g, ' ').replace(/[.!?,]+$/, '').toLowerCase();

/** Số bé gõ: "17/6", "2 5/6" (hỗn số), "12", "3,50" → [tử, mẫu] nguyên (thập phân → mẫu 10ⁿ); không hiểu → null. */
function docSo(s: string): [number, number] | null {
  const t = s.trim().replace(/\s+/g, ' ');
  let m = /^(\d+) (\d+)\/(\d+)$/.exec(t);
  if (m) return +m[3] ? [+m[1] * +m[3] + +m[2], +m[3]] : null;
  m = /^(\d+)\/(\d+)$/.exec(t);
  if (m) return +m[2] ? [+m[1], +m[2]] : null;
  m = /^(\d+)(?:,(\d+))?$/.exec(t);
  if (m) return [Number(m[1] + (m[2] ?? '')), 10 ** (m[2]?.length ?? 0)];
  return null;
}
const luyThua10 = (n: number) => /^10*$/.test(String(n)) && n >= 10;

/**
 * Ô số so theo giá trị (lớp 5):
 * - đáp án phân số → nhận phân số chưa rút gọn, hỗn số "2 5/6", số thập phân bằng nhau;
 *   riêng đáp án là phân số thập phân (mẫu 10, 100…) thì bé cũng phải viết phân số có mẫu 10ⁿ;
 * - đáp án số thập phân → nhận "87,640" = "87,64" nhưng không nhận phân số ("viết dưới dạng số thập phân").
 */
function bangGiaTri(a: string, v: string): boolean {
  const x = docSo(a);
  const y = docSo(v);
  if (!x || !y || x[0] * y[1] !== y[0] * x[1]) return false;
  const vPhanSo = v.includes('/');
  if (a.includes('/')) return !luyThua10(x[1]) || (vPhanSo && luyThua10(y[1]));
  if (a.includes(',')) return !vPhanSo && v.includes(',');
  return false;
}

/** Số nguyên bé gõ có phân cách hàng nghìn ("6,831", "6.831", "6 831") → bỏ phân cách; dạng khác giữ nguyên. */
const boNghin = (v: string) => (/^\d{1,3}([.,\s]\d{3})+$/.test(v.trim()) ? v.replace(/[.,\s]/g, '') : v);

/** Ô `b` với câu trả lời `v` có đúng không. */
export function dungO(b: Blank, v: string | undefined): boolean {
  if (v === undefined || v === '') return false;
  if (b.kind === 'eq') {
    const k = khoaEq(v);
    if (!k) return false;
    return b.any || b.ans.includes(k);
  }
  // Ô bấm chọn (dấu, Đ/S, âm/vần): so khớp nguyên văn — chuan() bỏ dấu câu cuối nên "," và "." sẽ bị coi là như nhau
  if (b.kind === 't' || b.kind === 'c' || b.kind === 'd' || b.kind === 's') return b.ans.includes(v);
  // Ô chữ tự do: "~x" = câu trả lời chứa x (vd. "tưới cây", "đang tưới hoa")
  if (b.kind === 'w') return b.ans.some((a) => (a.startsWith('~') ? chuan(v).includes(chuan(a.slice(1))) : chuan(a) === chuan(v)));
  // Ô số: lớp 5 có số thập phân "3,5" — bé gõ dấu chấm thập phân ("3.5", bàn phím không có dấu phẩy) cũng nhận.
  // Đáp án số nguyên: chỉ bỏ dấu khi đúng là phân cách hàng nghìn ("6,831", "6.831"); "7,14" thì giữ nguyên → sai.
  if (b.kind === 'n')
    return b.ans.some((a) => {
      const vv = a.includes(',') ? v.replace(/\./g, ',') : boNghin(v);
      return chuan(a) === chuan(vv) || bangGiaTri(a, a.includes('/') ? v : vv);
    });
  return b.ans.some((a) => chuan(a) === chuan(v));
}
