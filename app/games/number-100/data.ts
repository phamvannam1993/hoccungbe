// Chủ đề 5 – Các số trong phạm vi 100 (Toán 1 Kết nối tri thức, Bài 21–24).
// Mỗi màn là một chặng 5 câu. Câu sinh ngẫu nhiên lúc bé bấm vào màn (chỉ chạy ở trình duyệt).

import { docSo } from '../../lib/cauTaoSo';

export const SO_CAU = 5;

export type MaMan = 'bo-que' | 'the-doc' | 'ca-sau' | 'toa-tau' | 'bang-so' | 'ech-nhay';

export type ThongTinMan = { ma: MaMan; ten: string; bai: string; moTa: string; mau: string };

export const MAN: ThongTinMan[] = [
  { ma: 'bo-que', ten: 'Bó que tính', bai: 'Bài 21', moTa: 'Bó 10 que thành 1 chục', mau: '#f59e0b' },
  { ma: 'the-doc', ten: 'Thẻ đọc số', bai: 'Bài 21', moTa: 'Ghép số với cách đọc', mau: '#ec4899' },
  { ma: 'ca-sau', ten: 'Cá sấu háu ăn', bai: 'Bài 22', moTa: 'So sánh số: >, <, =', mau: '#16a34a' },
  { ma: 'toa-tau', ten: 'Xếp toa tàu', bai: 'Bài 22', moTa: 'Xếp số từ bé đến lớn', mau: '#2563eb' },
  { ma: 'bang-so', ten: 'Bảng số bị lá che', bai: 'Bài 23', moTa: 'Tìm số theo hàng, cột', mau: '#0d9488' },
  { ma: 'ech-nhay', ten: 'Ếch nhảy tia số', bai: 'Bài 23', moTa: 'Số liền trước, liền sau', mau: '#7c3aed' },
];

/** Gợi ý 3 mức: 1–2 là lời nhắc cách làm, mức 3 thì màn tự chỉ ra đáp án. */
type Chung = { de: string; goiY: [string, string]; khen: string };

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

/* ─────────── 1. Bó que tính ─────────── */

function raBoQue(): CauBoQue[] {
  // Chặng 1: 11–20 và số tròn chục, rồi mới tới số lớn hơn.
  const so = [rand(11, 19), rand(2, 9) * 10, rand(21, 49), rand(31, 69), rand(51, 99)];
  return so.map((n) => {
    const c = chuc(n);
    const d = dv(n);
    // Số lớn thì bó sẵn bớt, bé chỉ bó 1–2 bó cuối (đỡ phải đếm cả trăm que).
    const boSan = Math.max(0, c - 2);
    return {
      loai: 'bo-que',
      so: n,
      boSan,
      de: 'Bó mỗi 10 que thành 1 bó. Rồi điền số chục, số đơn vị và viết số.',
      goiY: [
        'Bấm "Bó 10 que" tới khi còn lại ít hơn 10 que rời.',
        'Mỗi bó là 1 chục. Đếm số bó, rồi đếm số que rời.',
      ],
      khen: `Giỏi quá! ${c} chục ${d} đơn vị là ${n}. Con bó que rất gọn.`,
    };
  });
}

/* ─────────── 2. Thẻ đọc số ─────────── */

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
  return tron([...new Set(sai)].filter((s) => s !== docSo(n)));
}

function raTheDoc(): CauTheDoc[] {
  // Nhóm số hay đọc nhầm: tận cùng 1 (mốt), 5 (lăm), tròn chục, 11–19.
  const nhom = [
    () => rand(2, 9) * 10 + 1,
    () => rand(2, 9) * 10 + 5,
    () => rand(11, 19),
    () => rand(2, 9) * 10,
    () => rand(2, 9) * 10 + tron([2, 3, 6, 7, 8, 9])[0],
  ];
  return tron(nhom).map((f, i) => {
    const n = f();
    const kieu = i % 2 === 0 ? 'so-ra-chu' : 'chu-ra-so';
    const c = chuc(n);
    const d = dv(n);
    const goiY: [string, string] = [
      `Đọc hàng chục trước: ${c} chục đọc là "${c === 1 ? 'mười' : docSo(c * 10)}".`,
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
      const chon = tron([dung, ...docSai(n).slice(0, 2)]);
      return {
        loai: 'the-doc', kieu, so: n, chon, dung,
        de: 'Số trên thẻ đọc là gì? Chạm vào thẻ đúng.',
        goiY,
        khen: `Đúng rồi! ${n} đọc là ${dung}.`,
      };
    }
    const nhieu = [n, d !== 0 && d !== c ? d * 10 + c : n + 10 > 99 ? n - 10 : n + 10, c * 10 + ((d + 1) % 10)];
    const bo = [...new Set(nhieu)];
    while (bo.length < 3) {
      const x = rand(10, 99);
      if (!bo.includes(x)) bo.push(x);
    }
    return {
      loai: 'the-doc', kieu, so: n,
      chon: tron(bo).map(String), dung: String(n),
      de: `Tìm số đọc là: ${docSo(n)}.`,
      goiY,
      khen: `Đúng rồi! ${docSo(n)} viết là ${n}.`,
    };
  });
}

/* ─────────── 3. Cá sấu háu ăn ─────────── */

function raCaSau(): CauCaSau[] {
  const cap: [number, number][] = [];
  // khác chục
  { const a = rand(2, 8); const b = a + rand(1, 9 - a); cap.push([a * 10 + rand(0, 9), b * 10 + rand(0, 9)]); }
  // cùng chục, khác đơn vị
  { const c = rand(1, 9); const [x, y] = khacNhau(2, () => rand(0, 9)); cap.push([c * 10 + x, c * 10 + y]); }
  // đảo chữ số 36 – 63
  { const [x, y] = khacNhau(2, () => rand(1, 9)); cap.push([x * 10 + y, y * 10 + x]); }
  // bằng nhau
  { const n = rand(10, 99); cap.push([n, n]); }
  // chục bé hơn nhưng đơn vị lớn hơn: 29 và 41
  { const a = rand(1, 7); cap.push([a * 10 + rand(6, 9), (a + rand(1, 2)) * 10 + rand(0, 4)]); }

  return tron(cap).map(([x, y]) => {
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
          : `${chuc(a) > chuc(b) ? a : b} nhiều chục hơn nên lớn hơn.`,
      ],
      khen: cungChuc
        ? `Đúng! Cùng ${chuc(a)} chục, con so đơn vị: ${a} ${ten} ${b}.`
        : `Đúng! Con so chục trước: ${a} ${ten} ${b}.`,
    };
  });
}

/* ─────────── 4. Xếp toa tàu ─────────── */

function raToaTau(): CauToaTau[] {
  const bo = (k: number, lo: number, hi: number) => khacNhau(k, () => rand(lo, hi));
  const cau: CauToaTau[] = [];
  const xep = (so: number[]): CauToaTau => ({
    loai: 'toa-tau', kieu: 'xep', so: tron(so),
    de: 'Nối các toa vào đầu tàu theo thứ tự từ bé đến lớn.',
    goiY: [
      'Tìm số bé nhất trước: so hàng chục, số nào ít chục nhất?',
      'Nếu hai số cùng chục, số nào ít đơn vị hơn thì bé hơn.',
    ],
    khen: `Tàu chạy rồi! ${[...so].sort((a, b) => a - b).join(', ')}. Con so rất cẩn thận.`,
  });
  cau.push(xep(bo(3, 10, 50)));
  { const c = rand(2, 8); cau.push(xep(khacNhau(3, () => c * 10 + rand(0, 9)))); }
  cau.push(xep(bo(4, 10, 99)));
  const chon = (kieu: 'lon-nhat' | 'be-nhat'): CauToaTau => {
    const so = bo(4, 10, 99);
    const x = kieu === 'lon-nhat' ? Math.max(...so) : Math.min(...so);
    return {
      loai: 'toa-tau', kieu, so,
      de: kieu === 'lon-nhat' ? 'Chạm vào toa có số lớn nhất.' : 'Chạm vào toa có số bé nhất.',
      goiY: [
        kieu === 'lon-nhat' ? 'Tìm số có nhiều chục nhất.' : 'Tìm số có ít chục nhất.',
        'Nếu có hai số cùng chục thì so tiếp hàng đơn vị.',
      ],
      khen: `Đúng rồi! ${x} là số ${kieu === 'lon-nhat' ? 'lớn' : 'bé'} nhất.`,
    };
  };
  cau.push(chon('lon-nhat'), chon('be-nhat'));
  return [cau[0], cau[3], cau[1], cau[4], cau[2]];
}

/* ─────────── 5. Bảng số bị lá che ─────────── */

function raBangSo(): CauBangSo[] {
  return Array.from({ length: SO_CAU }, (_, i) => {
    const soHang = 3;
    const hangDau = rand(i < 2 ? 0 : 1, 7) * 10 + 1; // 1, 11, …, 71 → 3 hàng tới tối đa 100
    const cuoi = hangDau + soHang * 10 - 1;
    const la = khacNhau(4, () => rand(hangDau, cuoi));
    const hoi = la[0];
    const hang = chuc(hoi - 1) * 10; // số đầu hàng − 1: hàng 31–40 → 30
    const cot = dv(hoi) === 0 ? 10 : dv(hoi);
    return {
      loai: 'bang-so', hangDau, soHang, la: la.sort((a, b) => a - b), hoi,
      de: 'Chiếc lá đang sáng che số mấy? Nhìn hàng và cột để tìm.',
      goiY: [
        cot !== 1
          ? `Ô bên trái là ${hoi - 1}. Đếm thêm 1.`
          : hoi - 10 >= hangDau
            ? `Ô phía trên là ${hoi - 10}. Xuống một hàng thì thêm 1 chục.`
            : `Ô bên phải là ${hoi + 1}. Bớt đi 1.`,
        hoi === hang + 10
          ? `Cuối hàng là số tròn chục: ${hoi}.`
          : `Hàng này bắt đầu từ ${hang + 1}. Các số trong hàng đều có ${chuc(hoi)} chục, cột ${cot} nghĩa là ${dv(hoi)} đơn vị.`,
      ],
      khen: `Đúng! Lá che số ${hoi}. Con nhìn hàng và cột rất giỏi.`,
    };
  });
}

/* ─────────── 6. Ếch nhảy tia số ─────────── */

function raEch(): CauEch[] {
  const kieu: CauEch['kieu'][] = ['lien-sau', 'lien-truoc', 'o-giua', 'lien-sau', 'lien-truoc'];
  return kieu.map((k, i) => {
    const dau = rand(i < 2 ? 10 : 20, 93);
    // tia số 7 lá: dau … dau+6
    let ech: number;
    let hoi: number;
    if (k === 'lien-sau') { ech = dau + rand(0, 5); hoi = ech + 1; }
    else if (k === 'lien-truoc') { ech = dau + rand(1, 6); hoi = ech - 1; }
    else { hoi = dau + rand(1, 5); ech = hoi - 1; }
    const chon = tron([...new Set([hoi, hoi + (Math.random() < 0.5 ? 10 : -10), k === 'lien-truoc' ? hoi + 2 : hoi - 2])]
      .filter((x) => x >= 0 && x <= 100));
    while (chon.length < 3) chon.push(hoi + chon.length + 2);
    const de =
      k === 'lien-sau' ? `Ếch đứng ở ${ech}. Lá liền sau là số mấy?`
        : k === 'lien-truoc' ? `Ếch đứng ở ${ech}. Lá liền trước là số mấy?`
          : `Số nào ở giữa ${hoi - 1} và ${hoi + 1}?`;
    return {
      loai: 'ech-nhay', kieu: k, dau, ech, hoi, chon: tron(chon),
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

export function raCau(ma: MaMan): Cau[] {
  switch (ma) {
    case 'bo-que': return raBoQue();
    case 'the-doc': return raTheDoc();
    case 'ca-sau': return raCaSau();
    case 'toa-tau': return raToaTau();
    case 'bang-so': return raBangSo();
    case 'ech-nhay': return raEch();
  }
}

/** 0 lần sai cả chặng → 3 sao; 1–3 → 2 sao; nhiều hơn → 1 sao. */
export const tinhSao = (soSai: number) => (soSai === 0 ? 3 : soSai <= 3 ? 2 : 1);
