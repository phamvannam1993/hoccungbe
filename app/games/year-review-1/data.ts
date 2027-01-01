// Chủ đề 9 – Ôn tập cuối năm (Toán 1 Kết nối tri thức, Bài 38–40) và các bài Luyện tập chung.
// Mỗi màn là một chặng câu sinh ngẫu nhiên lúc bé bấm vào màn (chỉ chạy ở trình duyệt).

import type { CauChung, ThongTinMan } from '../_khung/KhungTroChoi';

export type MaMan = 'leo-thap' | 'cho-qua' | 'xe-buyt' | 'san-hinh' | 'dao-kho-bau';

export const MAN: ThongTinMan[] = [
  { ma: 'leo-thap', ten: 'Leo tháp 10 tầng', bai: 'Luyện tập', moTa: 'Tính nhẩm, đúng thì leo một tầng', mau: '#9157d6' },
  { ma: 'cho-qua', ten: 'Chợ quả của Hổ con', bai: 'Bài 38', moTa: 'Bài toán: chọn phép tính', mau: '#ff8a3d' },
  { ma: 'xe-buyt', ten: 'Xe buýt lên xuống', bai: 'Bài 38', moTa: 'Tính lần lượt: 5 + 2 − 3', mau: '#eab308' },
  { ma: 'san-hinh', ten: 'Săn hình trong phòng', bai: 'Bài 40', moTa: 'Tìm đồ vật theo hình', mau: '#2f93ea' },
  { ma: 'dao-kho-bau', ten: 'Đảo kho báu', bai: 'Bài 40', moTa: 'Ôn cả năm qua 5 trạm', mau: '#1fb487' },
];

export type Dau = '+' | '−';

export type CauLeoThap = CauChung & { loai: 'leo-thap'; tang: number; soTang: number; a: number; b: number; dau: Dau; kq: number; chon: number[] };

export type Qua = 'cam' | 'tao' | 'chanh';
export type CauChoQua = CauChung & {
  loai: 'cho-qua';
  kieu: 'them' | 'bot';
  qua: Qua;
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

/** 3 lựa chọn số quanh đáp án (không âm, không trùng). */
function chonSo(kq: number, k = 3, xa: number[] = [1, -1, 2, -2, 10, -10], max = 100): number[] {
  const bo = new Set<number>([kq]);
  for (const d of tron(xa)) {
    if (bo.size >= k) break;
    if (kq + d >= 0 && kq + d <= max) bo.add(kq + d);
  }
  for (let x = 1; bo.size < k && x < 20; x++) {
    if (kq - x >= 0) bo.add(kq - x);
    if (bo.size < k && kq + x <= max) bo.add(kq + x);
  }
  return tron([...bo]);
}

/* ─────────── 1. Leo tháp 10 tầng ─────────── */

type PhepTinh = { a: number; b: number; dau: Dau };

function phepTrong10(): PhepTinh {
  if (Math.random() < 0.5) {
    const a = rand(1, 9);
    return { a, b: rand(1, 10 - a), dau: '+' };
  }
  const a = rand(3, 10);
  return { a, b: rand(1, a - 1), dau: '−' };
}

/** Cộng, trừ không nhớ trong 100, theo 4 dạng của Chủ đề 7. */
function phepTrong100(dang: number): PhepTinh {
  switch (dang) {
    case 0: { // tròn chục
      const a = rand(1, 8);
      if (Math.random() < 0.5) return { a: a * 10, b: rand(1, 9 - a) * 10, dau: '+' };
      const c = rand(3, 9);
      return { a: c * 10, b: rand(1, c - 1) * 10, dau: '−' };
    }
    case 1: { // số có hai chữ số ± số có một chữ số
      const c = rand(1, 9);
      const d = rand(0, 8);
      if (Math.random() < 0.5) return { a: c * 10 + d, b: rand(1, 9 - d), dau: '+' };
      const d2 = rand(2, 9);
      return { a: c * 10 + d2, b: rand(1, d2), dau: '−' };
    }
    default: { // hai chữ số ± hai chữ số
      if (Math.random() < 0.5) {
        const c1 = rand(1, 7); const c2 = rand(1, 8 - c1);
        const d1 = rand(0, 8); const d2 = rand(0, 9 - d1);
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
  if (a <= 10 && b <= 10) {
    return {
      goiY: [
        cong ? `Nhẩm đếm thêm: từ ${a} đếm tiếp ${b} bước.` : `Nhẩm đếm lùi: từ ${a} lùi lại ${b} bước.`,
        cong ? `Con nhớ bảng cộng: ${a} cộng ${b} bằng mấy?` : `Con nghĩ: mấy cộng ${b} thì được ${a}?`,
      ],
      khen: `Đúng rồi! ${a} ${cong ? 'cộng' : 'trừ'} ${b} bằng ${kq}.`,
    };
  }
  if (dv(a) === 0 && dv(b) === 0) {
    return {
      goiY: [
        `${a} là ${chuc(a)} chục, ${b} là ${chuc(b)} chục.`,
        `${chuc(a)} chục ${cong ? 'cộng' : 'trừ'} ${chuc(b)} chục bằng ${cong ? chuc(a) + chuc(b) : chuc(a) - chuc(b)} chục.`,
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
      `Tính đơn vị trước: ${dv(a)} ${dau} ${dv(b)} = ${tinh(dv(a), dau, dv(b))}.`,
      `Rồi tính chục: ${chuc(a)} ${dau} ${chuc(b)} = ${tinh(chuc(a), dau, chuc(b))}.`,
    ],
    khen: `Đúng! Đơn vị trước, chục sau: ${a} ${dau} ${b} = ${kq}.`,
  };
}

function raLeoThap(): CauLeoThap[] {
  // 10 tầng, dễ dần lên khó: 4 câu trong 10 rồi 6 câu không nhớ trong 100.
  const phep: PhepTinh[] = [
    phepTrong10(), phepTrong10(), phepTrong10(), phepTrong10(),
    phepTrong100(0), phepTrong100(1), phepTrong100(1), phepTrong100(0), phepTrong100(2), phepTrong100(2),
  ];
  return phep.map((p, tang) => {
    const kq = tinh(p.a, p.dau, p.b);
    return {
      loai: 'leo-thap', tang, soTang: phep.length, ...p, kq,
      chon: chonSo(kq, 3, tang >= 4 ? [1, -1, 10, -10] : [1, -1, 2], tang >= 4 ? 99 : 10),
      de: `Tầng ${tang + 1}. ${p.a} ${p.dau === '+' ? 'cộng' : 'trừ'} ${p.b} bằng mấy?`,
      ...loiLeo(p, kq),
    };
  });
}

/* ─────────── 2. Chợ quả của Hổ con ─────────── */

const TEN_QUA: Record<Qua, string> = { cam: 'cam', tao: 'táo', chanh: 'chanh' };

function raChoQua(): CauChoQua[] {
  const kieu: CauChoQua['kieu'][] = ['them', 'bot', 'them', 'bot', Math.random() < 0.5 ? 'them' : 'bot'];
  const qua = tron<Qua>(['cam', 'tao', 'chanh', 'cam', 'tao']);
  return kieu.map((k, i) => {
    const q = qua[i];
    const ten = TEN_QUA[q];
    if (k === 'them') {
      const a = rand(2, 7);
      const b = rand(1, Math.min(5, 10 - a));
      const kq = a + b;
      const nguoi = tron(['Mẹ cho thêm', 'Bà cho thêm', 'Hổ hái thêm'])[0];
      const dung = `${a} + ${b}`;
      const sai2 = a >= b ? `${a} − ${b}` : `${b} − ${a}`;
      return {
        loai: 'cho-qua', kieu: k, qua: q, a, b, kq,
        truyen: [`Hổ có ${a} quả ${ten}.`, `${nguoi} ${b} quả.`, 'Hổ có tất cả mấy quả?'],
        chon: tron([dung, sai2, `${kq} + ${b}`]),
        dung,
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
    const viec = tron([`Hổ cho bạn Thỏ ${b} quả.`, `Hổ ăn mất ${b} quả.`, `Hổ bán đi ${b} quả.`])[0];
    const dung = `${a} − ${b}`;
    return {
      loai: 'cho-qua', kieu: k, qua: q, a, b, kq,
      truyen: [`Hổ có ${a} quả ${ten}.`, viec, 'Hổ còn lại mấy quả?'],
      chon: tron([dung, `${a} + ${b}`, `${kq} + ${b}`]),
      dung,
      traLoi: `Hổ còn lại ${kq} quả ${ten}.`,
      de: `Hổ có ${a} quả ${ten}. ${viec} Hỏi Hổ còn lại mấy quả ${ten}? Con chọn phép tính.`,
      goiY: [
        '"Cho đi", "ăn mất", "còn lại" là bớt đi, ít đi. Con làm tính trừ.',
        `Lấy ${a} quả lúc đầu trừ đi ${b} quả. Đếm lùi từ ${a}.`,
      ],
      khen: `Đúng rồi! ${a} − ${b} = ${kq}. Bớt đi thì con làm tính trừ.`,
    };
  });
}

/* ─────────── 3. Xe buýt lên xuống ─────────── */

function raXeBuyt(): CauXeBuyt[] {
  const mau: [Dau, Dau][] = [['+', '−'], ['−', '+'], ['+', '+'], ['+', '−'], ['−', '−']];
  return mau.map(([d1, d2]) => {
    let dau = 0; let s1 = 0; let s2 = 0; let lan = 0;
    do {
      dau = rand(2, 8);
      s1 = d1 === '+' ? rand(1, Math.min(4, 10 - dau)) : rand(1, Math.min(4, dau - 1));
      const giua = tinh(dau, d1, s1);
      s2 = d2 === '+' ? rand(1, Math.min(4, Math.max(1, 10 - giua))) : rand(1, Math.min(4, Math.max(1, giua)));
      lan++;
    } while (lan < 200 && !hopLe(dau, d1, s1, d2, s2));
    const giua = tinh(dau, d1, s1);
    const cuoi = tinh(giua, d2, s2);
    const t = (d: Dau, n: number) => (d === '+' ? `lên ${n} bạn` : `xuống ${n} bạn`);
    const bieuThuc = `${dau} ${d1} ${s1} ${d2} ${s2}`;
    return {
      loai: 'xe-buyt', dau, ben: [{ dau: d1, so: s1 }, { dau: d2, so: s2 }], buoc: [giua, cuoi],
      chon: [chonSo(giua, 4, [1, -1, 2, -2], 10), chonSo(cuoi, 4, [1, -1, 2, -2], 10)],
      de: `Xe có ${dau} bạn. Bến 1 ${t(d1, s1)}, bến 2 ${t(d2, s2)}. Tính lần lượt từ trái sang phải.`,
      goiY: [
        `Tính từ trái sang phải: lấy ${dau} ${d1} ${s1} trước.`,
        `${dau} ${d1} ${s1} = ${giua}. Rồi lấy ${giua} ${d2} ${s2}.`,
      ],
      khen: `Giỏi quá! ${bieuThuc} = ${cuoi}. Con tính lần lượt từ trái sang phải.`,
    };
  });
}

function hopLe(a: number, d1: Dau, b: number, d2: Dau, c: number) {
  const giua = tinh(a, d1, b);
  const cuoi = tinh(giua, d2, c);
  return b >= 1 && c >= 1 && giua >= 0 && giua <= 10 && cuoi >= 0 && cuoi <= 10 && !(d1 === '−' && b >= a) && !(d2 === '−' && c > giua);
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

function raSanHinh(): CauSanHinh[] {
  const thu = tron<Hinh>(['tron', 'vuong', 'tamGiac', 'chuNhat']);
  const hinh = [...thu, thu[0] === 'tron' ? 'vuong' : 'tron'] as Hinh[];
  return hinh.map((h) => {
    let doVat: DoVat[] = [];
    for (let lan = 0; lan < 400; lan++) {
      doVat = CHO.map((c) => c[rand(0, c.length - 1)]);
      const dem = doVat.filter((d) => HINH_CUA[d] === h).length;
      // Chỗ 3 và 4 đều trên kệ: không để hai đồ giống hệt nhau.
      if (dem >= 2 && dem <= 4 && doVat[3] !== doVat[4] && new Set(doVat).size >= 6) break;
    }
    const n = doVat.filter((d) => HINH_CUA[d] === h).length;
    return {
      loai: 'san-hinh', hinh: h, doVat,
      de: `Chạm vào mọi đồ vật có dạng ${TEN_HINH[h]}.`,
      goiY: GOI_Y_HINH[h],
      khen: `Con tìm đủ ${n} đồ vật ${TEN_HINH[h]} rồi! ${GOI_Y_HINH[h][0]}`,
    };
  });
}

/* ─────────── 5. Đảo kho báu ─────────── */

export const TRAM: { kieu: Tram; ten: string }[] = [
  { kieu: 'so', ten: 'Số đến 100' },
  { kieu: 'tinh', ten: 'Cộng, trừ' },
  { kieu: 'hinh', ten: 'Hình phẳng' },
  { kieu: 'do', ten: 'Độ dài' },
  { kieu: 'gio', ten: 'Giờ và ngày' },
];

type PhanDao = Omit<CauDao, 'loai' | 'tram' | 'kieu'>;
const chuoi = (xs: number[]) => xs.map(String);

function tramSo(): PhanDao {
  const k = rand(0, 2);
  if (k === 0) {
    const so = tron([...new Set([rand(10, 99), rand(10, 99), rand(10, 99)])]);
    while (so.length < 3) { const x = rand(10, 99); if (!so.includes(x)) so.push(x); }
    const lon = Math.max(...so);
    return {
      hoi: 'Số nào lớn nhất?', tranh: { t: 'so', so }, chon: chuoi(so), dung: String(lon),
      de: 'Trạm số. Chạm vào số lớn nhất.',
      goiY: ['So hàng chục trước: số nào nhiều chục nhất?', 'Nếu cùng chục thì so tiếp hàng đơn vị.'],
      khen: `Đúng! ${lon} là số lớn nhất. Con so hàng chục trước.`,
    };
  }
  if (k === 1) {
    const n = rand(11, 89);
    const sau = Math.random() < 0.5;
    const kq = sau ? n + 1 : n - 1;
    return {
      hoi: `Số liền ${sau ? 'sau' : 'trước'} của ${n} là số nào?`, tranh: { t: 'so', so: [n] },
      chon: chuoi(tron([kq, sau ? n - 1 : n + 1, kq + (sau ? 10 : -10)])), dung: String(kq),
      de: `Trạm số. Số liền ${sau ? 'sau' : 'trước'} của ${n} là số nào?`,
      goiY: [sau ? 'Liền sau là thêm 1.' : 'Liền trước là bớt đi 1.', `${n} ${sau ? 'thêm' : 'bớt'} 1 là số mấy?`],
      khen: `Đúng! Số liền ${sau ? 'sau' : 'trước'} của ${n} là ${kq}.`,
    };
  }
  const c = rand(1, 9); const d = rand(1, 9);
  const n = c * 10 + d;
  return {
    hoi: `Số gồm ${c} chục và ${d} đơn vị là số nào?`, tranh: { t: 'so', so: [] },
    chon: chuoi(tron([n, c === d ? n + 10 > 99 ? n - 10 : n + 10 : d * 10 + c, c * 10 + (d === 9 ? 8 : d + 1)])), dung: String(n),
    de: `Trạm số. Số gồm ${c} chục và ${d} đơn vị là số nào?`,
    goiY: [`Chữ số hàng chục viết trước: ${c}.`, `Rồi viết chữ số đơn vị: ${d}.`],
    khen: `Đúng! ${c} chục ${d} đơn vị là ${n}.`,
  };
}

function tramTinh(): PhanDao {
  const p = phepTrong100(rand(1, 2));
  const kq = tinh(p.a, p.dau, p.b);
  const l = loiLeo(p, kq);
  return {
    hoi: 'Tính nhẩm:', tranh: { t: 'phep', phep: `${p.a} ${p.dau} ${p.b} = ?` },
    chon: chuoi(chonSo(kq, 3, [1, -1, 10, -10])), dung: String(kq),
    de: `Trạm cộng trừ. ${p.a} ${p.dau === '+' ? 'cộng' : 'trừ'} ${p.b} bằng mấy?`,
    goiY: l.goiY, khen: l.khen,
  };
}

function tramHinh(): PhanDao {
  const h = tron<Hinh>(['tron', 'vuong', 'tamGiac', 'chuNhat'])[0];
  if (Math.random() < 0.5) {
    const khac = tron((['tron', 'vuong', 'tamGiac', 'chuNhat'] as Hinh[]).filter((x) => x !== h)).slice(0, 2);
    const bo = tron([h, ...khac]);
    return {
      hoi: `Hình nào là ${TEN_HINH[h]}?`, tranh: { t: 'hinh', hinh: bo }, chon: bo, dung: h,
      de: `Trạm hình. Chạm vào ${TEN_HINH[h]}.`,
      goiY: GOI_Y_HINH[h],
      khen: `Đúng rồi! ${GOI_Y_HINH[h][0]}`,
    };
  }
  const ten = tron((['tron', 'vuong', 'tamGiac', 'chuNhat'] as Hinh[]).filter((x) => x !== h)).slice(0, 2);
  return {
    hoi: 'Đây là hình gì?', tranh: { t: 'hinh', hinh: [h] },
    chon: tron([h, ...ten]).map((x) => TEN_HINH[x]), dung: TEN_HINH[h],
    de: 'Trạm hình. Đây là hình gì?',
    goiY: GOI_Y_HINH[h],
    khen: `Đúng! Đây là ${TEN_HINH[h]}.`,
  };
}

function tramDo(): PhanDao {
  if (Math.random() < 0.5) {
    const cm = rand(3, 10);
    return {
      hoi: 'Bút chì dài mấy xăng-ti-mét?', tranh: { t: 'thuoc', cm },
      chon: tron([cm, cm + 1, cm - 1]).map((x) => `${x} cm`), dung: `${cm} cm`,
      de: 'Trạm đo độ dài. Bút chì dài mấy xăng-ti-mét?',
      goiY: ['Đầu bút đặt ở vạch 0 của thước.', 'Nhìn đầu kia của bút chỉ vào vạch số mấy.'],
      khen: `Đúng! Bút chì dài ${cm} cm. Con đọc vạch ở đầu kia của bút.`,
    };
  }
  const a = rand(1, 2) * 10 + rand(0, 5); const b = rand(1, 9 - dv(a));
  const cong = Math.random() < 0.5;
  const x = cong ? a : a + b;
  const kq = cong ? a + b : a;
  return {
    hoi: 'Tính:', tranh: { t: 'phep', phep: `${x} cm ${cong ? '+' : '−'} ${b} cm = ?` },
    chon: tron([kq, kq + 1, kq + 10]).map((n) => `${n} cm`), dung: `${kq} cm`,
    de: `Trạm độ dài. ${x} xăng-ti-mét ${cong ? 'cộng' : 'trừ'} ${b} xăng-ti-mét bằng bao nhiêu?`,
    goiY: ['Con tính như tính với số, rồi ghi thêm "cm".', `${x} ${cong ? '+' : '−'} ${b} = ?`],
    khen: `Đúng! ${x} cm ${cong ? '+' : '−'} ${b} cm = ${kq} cm.`,
  };
}

/** Trong câu viết 'thứ Tư', 'Chủ nhật'. */
const trongCau = (x: string) => x.replace('Thứ ', 'thứ ');
const THU = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];

function tramGio(): PhanDao {
  if (Math.random() < 0.5) {
    const gio = rand(1, 12);
    const sai = tron([gio === 12 ? 1 : gio + 1, gio === 1 ? 12 : gio - 1, (gio + 5) % 12 || 12].filter((x) => x !== gio));
    return {
      hoi: 'Đồng hồ chỉ mấy giờ?', tranh: { t: 'dongHo', gio },
      chon: tron([gio, ...[...new Set(sai)].slice(0, 2)]).map((x) => `${x} giờ`), dung: `${gio} giờ`,
      de: 'Trạm giờ. Đồng hồ chỉ mấy giờ?',
      goiY: ['Kim dài chỉ số 12 là giờ đúng.', 'Nhìn kim ngắn chỉ vào số mấy thì là mấy giờ.'],
      khen: `Đúng! Kim ngắn chỉ số ${gio}, kim dài chỉ số 12: ${gio} giờ.`,
    };
  }
  const i = rand(0, 5);
  const mai = Math.random() < 0.5 || i === 0;
  const kq = mai ? THU[i + 1] : THU[i - 1];
  const sai = THU.filter((x) => x !== kq && x !== THU[i]);
  return {
    hoi: `Hôm nay là ${trongCau(THU[i])}. ${mai ? 'Ngày mai' : 'Hôm qua'} là thứ mấy?`, tranh: { t: 'lich', thu: THU[i] },
    chon: tron([kq, ...tron(sai).slice(0, 2)]), dung: kq,
    de: `Trạm ngày. Hôm nay là ${trongCau(THU[i])}. ${mai ? 'Ngày mai' : 'Hôm qua'} là thứ mấy?`,
    goiY: ['Con đọc các ngày: thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật.', mai ? 'Ngày mai là ngày ngay sau hôm nay.' : 'Hôm qua là ngày ngay trước hôm nay.'],
    khen: `Đúng! Hôm nay ${trongCau(THU[i])} thì ${mai ? 'ngày mai' : 'hôm qua'} là ${trongCau(kq)}.`,
  };
}

function raDao(): CauDao[] {
  const sinh: Record<Tram, () => PhanDao> = { so: tramSo, tinh: tramTinh, hinh: tramHinh, do: tramDo, gio: tramGio };
  return TRAM.map((t, tram) => ({ loai: 'dao-kho-bau', tram, kieu: t.kieu, ...sinh[t.kieu]() }));
}

export function raCau(ma: string): Cau[] {
  switch (ma as MaMan) {
    case 'leo-thap': return raLeoThap();
    case 'cho-qua': return raChoQua();
    case 'xe-buyt': return raXeBuyt();
    case 'san-hinh': return raSanHinh();
    case 'dao-kho-bau': return raDao();
    default: return [];
  }
}
