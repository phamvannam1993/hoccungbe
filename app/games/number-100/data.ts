// Chủ đề 5 – Các số trong phạm vi 100 (Toán 1 Kết nối tri thức, Bài 21–24).
// Mỗi màn là một chặng 5 câu, theo 3 bậc Dễ – Vừa – Khó. Câu sinh ngẫu nhiên lúc bé bấm vào màn (chỉ chạy ở trình duyệt).

import { docSo } from '../../lib/cauTaoSo';
import type { Bac, CauChung, ThongTinMan } from '../_khung/KhungTroChoi';

export const SO_CAU = 5;

export type MaMan = 'bo-que' | 'the-doc' | 'ca-sau' | 'toa-tau' | 'bang-so' | 'ech-nhay';

export const MAN: ThongTinMan[] = [
  { ma: 'bo-que', ten: 'Bó que tính', bai: 'Bài 21', moTa: 'Bó 10 que thành 1 chục', mau: '#f59e0b' },
  { ma: 'the-doc', ten: 'Thẻ đọc số', bai: 'Bài 21', moTa: 'Ghép số với cách đọc', mau: '#ec4899' },
  { ma: 'ca-sau', ten: 'Cá sấu háu ăn', bai: 'Bài 22', moTa: 'So sánh số: >, <, =', mau: '#16a34a' },
  { ma: 'toa-tau', ten: 'Xếp toa tàu', bai: 'Bài 22', moTa: 'Xếp số từ bé đến lớn', mau: '#2563eb' },
  { ma: 'bang-so', ten: 'Bảng số bị lá che', bai: 'Bài 23', moTa: 'Tìm số theo hàng, cột', mau: '#0d9488' },
  { ma: 'ech-nhay', ten: 'Ếch nhảy tia số', bai: 'Bài 23', moTa: 'Số liền trước, liền sau', mau: '#7c3aed' },
];

/** Gợi ý 3 mức: 1–2 là lời nhắc cách làm, mức 3 thì màn tự chỉ ra đáp án. */
type Chung = CauChung;

export type CauBoQue = Chung & { loai: 'bo-que'; so: number; boSan: number };
export type CauTheDoc = Chung & {
  loai: 'the-doc';
  kieu: 'so-ra-chu' | 'chu-ra-so';
  so: number;
  chon: string[]; // chữ (so-ra-chu) hoặc số dạng chuỗi (chu-ra-so)
  dung: string;
};
export type Dau = '>' | '<' | '=';
export type CauCaSau = Chung & { loai: 'ca-sau'; a: number; b: number; dung: Dau };
export type CauToaTau = Chung & {
  loai: 'toa-tau';
  kieu: 'xep' | 'lon-nhat' | 'be-nhat';
  so: number[]; // thứ tự hiện trên sân ga
};
export type CauBangSo = Chung & { loai: 'bang-so'; hangDau: number; soHang: number; la: number[]; hoi: number };
export type CauEch = Chung & {
  loai: 'ech-nhay';
  kieu: 'lien-truoc' | 'lien-sau' | 'o-giua';
  dau: number; // số ở lá đầu tiên của đoạn tia số
  ech: number; // lá ếch đang đứng
  hoi: number; // lá trống cần điền
  chon: number[];
};

export type Cau = CauBoQue | CauTheDoc | CauCaSau | CauToaTau | CauBangSo | CauEch;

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
/** Chọn k số khác nhau do hàm f sinh ra. */
function khacNhau(k: number, f: () => number): number[] {
  const s = new Set<number>();
  let lan = 0;
  while (s.size < k && lan++ < 500) s.add(f());
  return [...s];
}

/** Sinh n câu không trùng nội dung trong lượt (theo maCau). */
function namCau<C extends CauChung>(sinh: (i: number) => C, n = SO_CAU): C[] {
  const ds: C[] = [];
  const da = new Set<string>();
  for (let i = 0; i < n; i++) {
    let c = sinh(i);
    for (let lan = 0; lan < 80 && da.has(c.maCau ?? c.de); lan++) c = sinh(i);
    da.add(c.maCau ?? c.de);
    ds.push(c);
  }
  return ds;
}
const dao = (n: number) => dv(n) * 10 + chuc(n);

/* ─────────── 1. Bó que tính ───────────
   Bậc 1: 11–20 và số tròn chục đến 50. Bậc 2: 21–69 (không tròn chục). Bậc 3: 70–99, có cả số tròn chục (đơn vị 0). */

function raBoQue(bac: Bac): CauBoQue[] {
  return namCau(() => {
    const n = bac === 1 ? (Math.random() < 0.6 ? rand(11, 20) : rand(2, 5) * 10)
      : bac === 2 ? (() => { let x; do x = rand(21, 69); while (x % 10 === 0); return x; })()
        : rand(70, 99);
    const c = chuc(n);
    const d = dv(n);
    // Số lớn thì bó sẵn bớt, bé chỉ bó 1–2 bó cuối (đỡ phải đếm cả trăm que).
    const boSan = Math.max(0, c - 2);
    return {
      loai: 'bo-que', so: n, boSan,
      maCau: `bo-que:${n}`,
      de: 'Bó mỗi 10 que thành 1 bó. Rồi điền số chục, số đơn vị và viết số.',
      goiY: [
        'Bấm "Bó 10 que" tới khi còn lại ít hơn 10 que rời.',
        d === 0 ? 'Mỗi bó là 1 chục. Không còn que rời thì đơn vị là 0.' : 'Mỗi bó là 1 chục. Đếm số bó, rồi đếm số que rời.',
      ],
      khen: `Giỏi quá! ${c} chục ${d} đơn vị là ${n}. Con bó que rất gọn.`,
    };
  });
}

/* ─────────── 2. Thẻ đọc số ───────────
   Bậc 1: 11–20 và số tròn chục, 3 thẻ. Bậc 2: số đến 99 có "mốt", "lăm", "tư", 3 thẻ.
   Bậc 3: 4 thẻ, nhiễu sát: đảo chữ số (45/54), "mươi năm"/"lăm", "mươi một"/"mốt". */

/** Các cách đọc SAI mà bé hay mắc, theo từng số. */
function docSai(n: number): string[] {
  const c = chuc(n);
  const d = dv(n);
  const CHU = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  const sai: string[] = [];
  if (c === 1) {
    if (d === 1) sai.push('mười mốt');
    if (d === 5) sai.push('mười năm');
    if (d === 0) sai.push('một mươi');
    sai.push(`một mươi ${CHU[d]}`.replace(' không', ''));
  } else {
    if (d === 1) sai.push(`${CHU[c]} mươi một`);
    if (d === 5) sai.push(`${CHU[c]} mươi năm`);
    if (d === 0) sai.push(`${CHU[c]} mười`);
    sai.push(`${CHU[c]} ${CHU[d]}`.replace(' không', ' mươi không'));
  }
  // Đảo chữ số: 41 ↔ 14.
  if (d !== 0 && d !== c) sai.push(docSo(d * 10 + c));
  sai.push(docSo(c * 10 + ((d + 2) % 10)));
  return tron([...new Set(sai)].filter((x) => x !== docSo(n)));
}

function soTheDoc(bac: Bac, i: number): number {
  if (bac === 1) return i % 2 === 0 ? rand(11, 20) : rand(2, 9) * 10;
  if (bac === 2) {
    const f = [() => rand(2, 9) * 10 + 1, () => rand(2, 9) * 10 + 5, () => rand(2, 9) * 10 + 4, () => rand(2, 9) * 10 + tron([2, 3, 6, 7, 8, 9])[0], () => rand(11, 19)];
    return f[i % f.length]();
  }
  // Bậc 3: số có cặp đảo chữ số dễ nhầm, số tận cùng 1, 5.
  const f = [() => rand(2, 9) * 10 + 5, () => rand(2, 9) * 10 + 1, () => { const c = rand(1, 8); return c * 10 + rand(c + 1, 9); }, () => { const c = rand(2, 9); return c * 10 + rand(1, c - 1); }, () => rand(11, 19)];
  return f[i % f.length]();
}

function raTheDoc(bac: Bac): CauTheDoc[] {
  const soThe = bac === 3 ? 4 : 3;
  const thu = tron([0, 1, 2, 3, 4]);
  return namCau((i) => {
    const n = soTheDoc(bac, thu[i]);
    const kieu = i % 2 === 0 ? 'so-ra-chu' : 'chu-ra-so';
    const c = chuc(n);
    const d = dv(n);
    const goiY: [string, string] = [
      d === 0
        ? 'Chữ số hàng đơn vị là 0, đây là số tròn chục.'
        : `Đọc hàng chục trước: ${c} chục đọc là "${c === 1 ? 'mười' : docSo(c * 10)}".`,
      d === 1 && c > 1
        ? 'Số 1 đứng sau "mươi" đọc là "mốt".'
        : d === 5
          ? 'Số 5 đứng sau "mươi" hay "mười" đọc là "lăm".'
          : d === 0
            ? 'Số tròn chục: chỉ đọc số chục, thêm "mươi".'
            : `Rồi đọc hàng đơn vị: ${d} đọc là "${docSo(d)}".`,
    ];
    if (kieu === 'so-ra-chu') {
      const dung = docSo(n);
      const sai = docSai(n);
      for (const x of [n + 1, n - 1, n + 10, n - 10]) if (x >= 10 && x <= 99 && !sai.includes(docSo(x)) && x !== n) sai.push(docSo(x));
      const chon = tron([dung, ...sai.slice(0, soThe - 1)]);
      return {
        loai: 'the-doc', kieu, so: n, chon, dung,
        maCau: `${kieu}:${n}`,
        de: 'Số trên thẻ đọc là gì? Chạm vào thẻ đúng.',
        goiY,
        khen: `Đúng rồi! ${n} đọc là ${dung}.`,
      };
    }
    const nhieu = [d !== 0 && d !== c ? dao(n) : n + 10 > 99 ? n - 10 : n + 10, c * 10 + ((d + 1) % 10), n + 10 <= 99 ? n + 10 : n - 10, n - 1];
    const bo = [n, ...[...new Set(nhieu)].filter((x) => x !== n && x >= 10 && x <= 99)].slice(0, soThe);
    while (bo.length < soThe) {
      const x = rand(10, 99);
      if (!bo.includes(x)) bo.push(x);
    }
    return {
      loai: 'the-doc', kieu, so: n,
      chon: tron(bo).map(String), dung: String(n),
      maCau: `${kieu}:${n}`,
      de: `Tìm số đọc là: ${docSo(n)}.`,
      goiY,
      khen: `Đúng rồi! ${docSo(n)[0].toUpperCase()}${docSo(n).slice(1)} viết là ${n}.`,
    };
  });
}

/* ─────────── 3. Cá sấu háu ăn ───────────
   Bậc 1: hai số khác chục, đến 50. Bậc 2: đến 99, có cùng chục và bằng nhau.
   Bậc 3: nhiễu gần: đảo chữ số (36/63), chục bé mà đơn vị lớn (29/41), liền nhau qua chục (59/60). */

function capCaSau(bac: Bac, i: number): [number, number] {
  if (bac === 1) {
    // Chục 1–4 (số 10–49), thỉnh thoảng số lớn là 50 — trước đây kẹp Math.min(50, …) làm nửa số câu ra 50.
    const a = rand(1, 3); const b = rand(a + 1, 4);
    return [a * 10 + rand(0, 9), Math.random() < 0.1 ? 50 : b * 10 + rand(0, 9)];
  }
  if (bac === 2) {
    switch (i % 5) {
      case 0: case 3: { const a = rand(2, 8); const b = a + rand(1, 9 - a); return [a * 10 + rand(0, 9), b * 10 + rand(0, 9)]; }
      case 1: case 4: { const c = rand(1, 9); const [x, y] = khacNhau(2, () => rand(0, 9)); return [c * 10 + x, c * 10 + y]; }
      default: { const n = rand(10, 99); return [n, n]; }
    }
  }
  switch (i % 5) {
    case 0: { const [x, y] = khacNhau(2, () => rand(1, 9)); return [x * 10 + y, y * 10 + x]; }
    case 1: { const a = rand(1, 7); return [a * 10 + rand(6, 9), (a + rand(1, 2)) * 10 + rand(0, 4)]; }
    case 2: { const c = rand(2, 9); return [c * 10 - 1, c * 10]; }
    case 3: { const c = rand(1, 9); const x = rand(0, 8); return [c * 10 + x, c * 10 + x + 1]; }
    default: { const n = rand(10, 99); return [n, n]; }
  }
}

function raCaSau(bac: Bac): CauCaSau[] {
  const thu = tron([0, 1, 2, 3, 4]);
  return namCau((i) => {
    const [x, y] = capCaSau(bac, thu[i]);
    const [a, b] = Math.random() < 0.5 ? [x, y] : [y, x];
    const dung: Dau = a > b ? '>' : a < b ? '<' : '=';
    const ten = { '>': 'lớn hơn', '<': 'bé hơn', '=': 'bằng' }[dung];
    const cungChuc = chuc(a) === chuc(b);
    return {
      loai: 'ca-sau', a, b, dung,
      de: `So sánh ${a} và ${b}. Miệng cá sấu há về số lớn hơn.`,
      goiY: [
        `So hàng chục trước: ${a} có ${chuc(a)} chục, ${b} có ${chuc(b)} chục.`,
        cungChuc
          ? `Hàng chục bằng nhau, so tiếp hàng đơn vị: ${dv(a)} và ${dv(b)}.`
          : `Số nào nhiều chục hơn thì lớn hơn, không cần so đơn vị.`,
      ],
      khen: cungChuc
        ? `Đúng! Cùng ${chuc(a)} chục, con so đơn vị: ${a} ${ten} ${b}.`
        : `Đúng! Con so chục trước: ${a} ${ten} ${b}.`,
    };
  });
}

/* ─────────── 4. Xếp toa tàu ───────────
   Bậc 1: 3 toa, số đến 50 khác chục. Bậc 2: 3–4 toa, số đến 99.
   Bậc 3: 4 toa nhiễu sát: cùng chục, đảo chữ số (45, 54, 44, 55). */

function boSoTau(bac: Bac, k: number): number[] {
  if (bac === 1) return khacNhau(4, () => rand(1, 4)).slice(0, k).map((c) => c * 10 + rand(0, 9));
  if (bac === 2) return khacNhau(k, () => rand(10, 99));
  if (Math.random() < 0.5) {
    const c = rand(1, 8); const d = rand(c + 1, 9);
    return tron([...new Set([c * 10 + d, d * 10 + c, c * 11, d * 11])]).slice(0, k);
  }
  const c = rand(1, 9);
  return khacNhau(k, () => c * 10 + rand(0, 9));
}

function raToaTau(bac: Bac): CauToaTau[] {
  const kieu: CauToaTau['kieu'][] = ['xep', 'lon-nhat', 'xep', 'be-nhat', 'xep'];
  return namCau((i) => {
    const k = kieu[i];
    const soToa = bac === 1 ? 3 : bac === 2 ? (i === 4 ? 4 : 3) : 4;
    let so = boSoTau(bac, soToa);
    if (so.length < soToa) so = khacNhau(soToa, () => rand(10, 99));
    const tang = [...so].sort((a, b) => a - b);
    const maCau = `${k}:${tang.join(',')}`;
    if (k === 'xep') {
      return {
        loai: 'toa-tau', kieu: k, so: tron(so), maCau,
        de: 'Nối các toa vào đầu tàu theo thứ tự từ bé đến lớn.',
        goiY: [
          'Tìm số bé nhất trước: so hàng chục, số nào ít chục nhất?',
          'Nếu hai số cùng chục, số nào ít đơn vị hơn thì bé hơn.',
        ],
        khen: `Tàu chạy rồi! ${tang.join(', ')}. Con so rất cẩn thận.`,
      };
    }
    const x = k === 'lon-nhat' ? tang[tang.length - 1] : tang[0];
    return {
      loai: 'toa-tau', kieu: k, so: tron(so), maCau,
      de: k === 'lon-nhat' ? 'Chạm vào toa có số lớn nhất.' : 'Chạm vào toa có số bé nhất.',
      goiY: [
        k === 'lon-nhat' ? 'Tìm số có nhiều chục nhất.' : 'Tìm số có ít chục nhất.',
        'Nếu có hai số cùng chục thì so tiếp hàng đơn vị.',
      ],
      khen: `Đúng rồi! ${x} là số ${k === 'lon-nhat' ? 'lớn' : 'bé'} nhất.`,
    };
  });
}

/* ─────────── 5. Bảng số bị lá che ───────────
   Bậc 1: bảng từ 1 đến 70, 3 lá. Bậc 2: bảng tới 100, 4 lá.
   Bậc 3: 7 lá, che cả các ô ngay cạnh lá sáng: phải nhìn hàng (số chục) và cột (số đơn vị). */

function raBangSo(bac: Bac): CauBangSo[] {
  return namCau(() => {
    const soHang = 3;
    const hangDau = rand(bac === 3 ? 1 : 0, bac === 1 ? 4 : 7) * 10 + 1; // 1, 11, …, 71 → 3 hàng tới tối đa 100
    const cuoi = hangDau + soHang * 10 - 1;
    const hoi = rand(hangDau, cuoi);
    const hang = chuc(hoi - 1) * 10; // số đầu hàng − 1: hàng 31–40 → 30
    const cot = dv(hoi) === 0 ? 10 : dv(hoi);
    let la: number[];
    if (bac === 3) {
      // Che trái, phải, trên, dưới (nếu có) rồi thêm lá ngẫu nhiên cho đủ 7.
      const ke = [cot > 1 ? hoi - 1 : 0, cot < 10 ? hoi + 1 : 0, hoi - 10, hoi + 10].filter((x) => x >= hangDau && x <= cuoi);
      const s = new Set<number>([hoi, ...ke]);
      while (s.size < 7) s.add(rand(hangDau, cuoi));
      la = [...s];
    } else {
      la = [hoi, ...khacNhau(bac === 1 ? 6 : 8, () => rand(hangDau, cuoi)).filter((x) => x !== hoi)].slice(0, bac === 1 ? 3 : 4);
    }
    const goiY: [string, string] = bac === 3
      ? [
        cot === 10 ? 'Lá sáng ở cột cuối: các số ở cột này đều là số tròn chục.' : `Các số ở cột này đều có ${cot} đơn vị.`,
        cot === 10 ? `Số tròn chục ở cuối hàng bắt đầu từ ${hang + 1}.` : `Các số ở hàng này (trừ ô cuối là số tròn chục) đều có ${chuc(hoi)} chục.`,
      ]
      : [
        // Chỉ nhắc ô bên cạnh nào đang nhìn thấy (không bị lá che).
        cot !== 1 && !la.includes(hoi - 1)
          ? `Ô bên trái là ${hoi - 1}. Đếm thêm 1.`
          : hoi - 10 >= hangDau && !la.includes(hoi - 10)
            ? `Ô phía trên là ${hoi - 10}. Xuống một hàng thì thêm 1 chục.`
            : cot !== 10 && !la.includes(hoi + 1)
              ? `Ô bên phải là ${hoi + 1}. Bớt đi 1.`
              : hoi + 10 <= cuoi && !la.includes(hoi + 10)
                ? `Ô phía dưới là ${hoi + 10}. Lên một hàng thì bớt 1 chục.`
                : cot === 10 ? 'Cột cuối là các số tròn chục.' : `Các số ở cột này đều có ${cot} đơn vị.`,
        hoi === hang + 10
          ? 'Cuối hàng là số tròn chục.'
          : hoi < 10
            ? 'Hàng đầu tiên đếm 1, 2, 3… Con đếm tới ô lá sáng.'
            : cot === 1
              ? `Ô đầu hàng có 1 đơn vị. Các số trong hàng này (trừ ô cuối) đều có ${chuc(hoi)} chục.`
              : `Hàng này bắt đầu từ ${hang + 1}. Cột ${cot} nghĩa là ${dv(hoi)} đơn vị.`,
      ];
    la.sort((a, b) => a - b);
    return {
      loai: 'bang-so', hangDau, soHang, la, hoi,
      maCau: `bang-so:${hangDau}:${hoi}:${la.join(',')}`,
      de: 'Chiếc lá đang sáng che số mấy? Nhìn hàng và cột để tìm.',
      goiY,
      khen: bac === 3 && cot !== 10
        ? `Đúng! Lá che số ${hoi}: ${chuc(hoi)} chục, ${dv(hoi)} đơn vị. Con nhìn hàng và cột rất giỏi.`
        : `Đúng! Lá che số ${hoi}. Con nhìn hàng và cột rất giỏi.`,
    };
  });
}

/* ─────────── 6. Ếch nhảy tia số ───────────
   Bậc 1: số đến 50, liền sau/liền trước, 3 lựa chọn. Bậc 2: đến 100, có "ở giữa".
   Bậc 3: qua số tròn chục (39 → 40, 60 → 59), 4 lựa chọn nhiễu sát (±10, đảo chữ số, ±2). */

function raEch(bac: Bac): CauEch[] {
  const kieu: CauEch['kieu'][] = bac === 1
    ? ['lien-sau', 'lien-truoc', 'lien-sau', 'lien-truoc', 'lien-sau']
    : ['lien-sau', 'lien-truoc', 'o-giua', 'lien-sau', 'lien-truoc'];
  return namCau((i) => {
    const k = kieu[i];
    let ech: number;
    let hoi: number;
    let dau: number;
    if (bac === 3) {
      // Số cần tìm nằm sát số tròn chục: liền sau 39 là 40, liền trước 60 là 59, giữa 49 và 51 là 50.
      const c = rand(2, k === 'lien-sau' ? 10 : 9) * 10;
      if (k === 'lien-sau') { hoi = c; ech = c - 1; }
      else if (k === 'lien-truoc') { ech = c; hoi = c - 1; }
      else { hoi = c; ech = c - 1; }
      dau = Math.min(94, Math.max(10, hoi - rand(1, 5)));
      if (ech < dau) dau = ech;
    } else {
      dau = rand(10, bac === 1 ? 44 : 93);
      // tia số 7 lá: dau … dau+6
      if (k === 'lien-sau') { ech = dau + rand(0, 5); hoi = ech + 1; }
      else if (k === 'lien-truoc') { ech = dau + rand(1, 6); hoi = ech - 1; }
      else { hoi = dau + rand(1, 5); ech = hoi - 1; }
    }
    const nhieu = bac === 3
      ? [hoi + 10 <= 100 ? hoi + 10 : hoi - 10, dv(hoi) !== 0 && dao(hoi) !== hoi ? dao(hoi) : hoi - 10, k === 'lien-truoc' ? hoi + 2 : hoi - 2, k === 'lien-truoc' ? ech + 1 : ech - 1]
      : [hoi + (Math.random() < 0.5 ? 10 : -10), k === 'lien-truoc' ? hoi + 2 : hoi - 2];
    const chon = [hoi, ...[...new Set(nhieu)].filter((x) => x !== hoi && x >= 0 && x <= 100 && x !== ech)].slice(0, bac === 3 ? 4 : 3);
    for (const x of [hoi - 3, hoi + 3, hoi - 4, hoi + 4, hoi - 5, hoi + 5]) {
      if (chon.length >= (bac === 3 ? 4 : 3)) break;
      if (x >= 0 && x <= 100 && !chon.includes(x) && x !== ech) chon.push(x);
    }
    const de =
      k === 'lien-sau' ? `Ếch đứng ở ${ech}. Lá liền sau là số mấy?`
        : k === 'lien-truoc' ? `Ếch đứng ở ${ech}. Lá liền trước là số mấy?`
          : `Số nào ở giữa ${hoi - 1} và ${hoi + 1}?`;
    return {
      loai: 'ech-nhay', kieu: k, dau, ech, hoi, chon: tron(chon),
      maCau: `${k}:${ech}:${hoi}`,
      de,
      goiY: [
        k === 'lien-truoc' ? 'Liền trước là lùi lại 1 lá, bớt đi 1.' : k === 'lien-sau' ? 'Liền sau là nhảy tới 1 lá, thêm 1.' : 'Số ở giữa là số liền sau của số bên trái.',
        k === 'lien-truoc' ? `${ech} bớt 1 là số mấy?` : k === 'lien-sau' ? `${ech} thêm 1 là số mấy?` : `${hoi - 1} thêm 1 là số mấy?`,
      ],
      khen:
        k === 'lien-truoc' ? `Đúng! Số liền trước của ${ech} là ${hoi}.`
          : k === 'lien-sau' ? `Đúng! Số liền sau của ${ech} là ${hoi}.`
            : `Đúng! ${hoi} ở giữa ${hoi - 1} và ${hoi + 1}.`,
    };
  });
}

export function raCau(ma: string, bac: Bac = 1): Cau[] {
  switch (ma as MaMan) {
    case 'bo-que': return raBoQue(bac);
    case 'the-doc': return raTheDoc(bac);
    case 'ca-sau': return raCaSau(bac);
    case 'toa-tau': return raToaTau(bac);
    case 'bang-so': return raBangSo(bac);
    case 'ech-nhay': return raEch(bac);
    default: return raBoQue(bac);
  }
}
