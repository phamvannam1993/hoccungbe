// Chủ đề 8 – Thời gian. Giờ và lịch (Toán 1 Kết nối tri thức, Bài 34–37).
// Mỗi màn là một chặng 5 câu. Câu sinh ngẫu nhiên lúc bé bấm vào màn (chỉ chạy ở trình duyệt).

import type { CauChung, ThongTinMan } from '../_khung/KhungTroChoi';

export type MaMan = 'dong-ho' | 'mot-ngay' | 'to-lich' | 'tau-bay-ngay' | 'lich-thang-5';

export const MAN: ThongTinMan[] = [
  { ma: 'dong-ho', ten: 'Đồng hồ của Hổ', bai: 'Bài 34', moTa: 'Xem giờ đúng, quay kim', mau: '#9157d6' },
  { ma: 'mot-ngay', ten: 'Một ngày của Hổ', bai: 'Bài 34', moTa: 'Nối giờ với việc làm', mau: '#ff5c92' },
  { ma: 'to-lich', ten: 'Tờ lịch bóc', bai: 'Bài 35', moTa: 'Hôm qua, hôm nay, ngày mai', mau: '#e8432f' },
  { ma: 'tau-bay-ngay', ten: 'Tàu bảy ngày', bai: 'Bài 35', moTa: 'Các ngày trong tuần', mau: '#2f93ea' },
  { ma: 'lich-thang-5', ten: 'Lịch tháng 5', bai: 'Bài 36', moTa: 'Xem lịch, tìm ngày', mau: '#1fb487' },
];

/* ─────────── ngày trong tuần ─────────── */

/** Chỉ số 0 = thứ Hai … 6 = Chủ nhật. */
export const THU = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
export const THU_NGAN = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
/** Viết giữa câu: "thứ Ba", "Chủ nhật". */
export const thu = (i: number) => (i === 6 ? 'Chủ nhật' : THU[i].replace('Thứ', 'thứ'));
const m7 = (n: number) => ((n % 7) + 7) % 7;

/** Tờ lịch tháng 5 trong bài 36: ngày 1 là thứ Tư, có 31 ngày. */
export const LECH_THANG_5 = 2;
export const SO_NGAY_THANG_5 = 31;
export const thuCuaNgay = (n: number) => m7(n - 1 + LECH_THANG_5);

/* ─────────── kiểu câu ─────────── */

export type CauDongHo = CauChung & {
  loai: 'dong-ho';
  kieu: 'doc' | 'quay';
  gio: number;
  /** doc: các giờ để chọn. quay: [giờ kim ngắn lúc đầu]. */
  chon: number[];
};

export type Viec = { gio: number; buoi: string; viec: string; anh: string; ve: 'rang' | 'hoc' | 'an' | 'bong' | 'sach' | 'ngu' };
export const VIEC: Viec[] = [
  { gio: 6, buoi: 'sáng', viec: 'đánh răng', anh: 'co-the:tooth', ve: 'rang' },
  { gio: 7, buoi: 'sáng', viec: 'đi học', anh: 'dia-diem:school', ve: 'hoc' },
  { gio: 11, buoi: 'trưa', viec: 'ăn trưa', anh: 'do-an:rice', ve: 'an' },
  { gio: 5, buoi: 'chiều', viec: 'chơi bóng', anh: 'do-choi:ball', ve: 'bong' },
  { gio: 8, buoi: 'tối', viec: 'đọc sách', anh: 'do-dung-hoc-tap:book', ve: 'sach' },
  { gio: 9, buoi: 'tối', viec: 'đi ngủ', anh: 'do-trong-nha:bed', ve: 'ngu' },
];

export type CauMotNgay = CauChung &
  (
    | { loai: 'mot-ngay'; kieu: 'noi'; viec: Viec[]; thuTuDongHo: number[] }
    | { loai: 'mot-ngay'; kieu: 'khoang'; tu: number; den: number; chon: number[] }
  );

export type CauToLich = CauChung & {
  loai: 'to-lich';
  homNay: number;
  ngay: number;
  /** +1 ngày mai, -1 hôm qua, +2 ngày kia, -2 hôm kia. */
  lech: 1 | -1 | 2 | -2;
  chon: number[];
};

export type CauTau = CauChung & {
  loai: 'tau-bay-ngay';
  kieu: 'thieu' | 'sau' | 'truoc';
  /** thieu: toa trống. sau/truoc: ngày Hổ nói. */
  moc: number;
  dung: number;
  chon: number[];
};

export type CauLich = CauChung & {
  loai: 'lich-thang-5';
  kieu: 'thu-may' | 'dau-tien' | 'cuoi-cung' | 'dem-cn';
  /** thu-may: ngày hỏi. dau-tien / cuoi-cung: thứ hỏi. */
  moc: number;
  dung: number;
  chon: number[];
};

export type Cau = CauDongHo | CauMotNgay | CauToLich | CauTau | CauLich;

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
/** Đáp án + các lựa chọn nhiễu (khác nhau, đủ k cái), trộn thứ tự. */
function boChon(dung: number, nhieu: number[], k: number, du: () => number): number[] {
  const s = new Set<number>([dung]);
  for (const x of nhieu) if (s.size < k) s.add(x);
  let lan = 0;
  while (s.size < k && lan++ < 200) s.add(du());
  return tron([...s]);
}
const gio12 = (h: number) => ((h - 1 + 12) % 12) + 1;

/* ─────────── 1. Đồng hồ của Hổ ─────────── */

function raDongHo(): CauDongHo[] {
  // Xen kẽ: đọc giờ – quay kim – đọc – quay – đọc. Câu đầu là 3 giờ như tranh trong bài.
  const gios = [3, ...tron([1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 4)];
  return gios.map((h, i) => {
    if (i % 2 === 0) {
      // Nhiễu hay gặp: đọc theo kim dài (12 giờ), đọc ngược (kim đối diện).
      const chon = boChon(h, [h === 12 ? 6 : 12, gio12(h + 6), gio12(h + 1)], 3, () => rand(1, 12));
      return {
        loai: 'dong-ho',
        kieu: 'doc',
        gio: h,
        chon,
        de: 'Đồng hồ chỉ mấy giờ?',
        goiY: ['Nhìn kim ngắn màu hồng. Kim ngắn chỉ vào số nào?', 'Kim dài chỉ số 12 là giờ đúng. Kim ngắn chỉ số mấy thì là mấy giờ.'],
        khen: `Đúng rồi! Kim dài chỉ số 12, kim ngắn chỉ số ${h}. Đồng hồ chỉ ${h} giờ.`,
      };
    }
    let batDau = rand(1, 11);
    while (batDau === h) batDau = rand(1, 11);
    return {
      loai: 'dong-ho',
      kieu: 'quay',
      gio: h,
      chon: [batDau],
      de: `Con kéo kim ngắn để đồng hồ chỉ ${h} giờ nhé.`,
      goiY: [
        'Kim ngắn là kim màu hồng. Kéo nó, hoặc chạm vào một số trên mặt đồng hồ.',
        `Kim dài đã chỉ số 12 rồi. Con đưa kim ngắn tới số ${h}, rồi bấm Xong.`,
      ],
      khen: `Giỏi quá! Kim ngắn chỉ số ${h}, kim dài chỉ số 12: đúng ${h} giờ.`,
    };
  });
}

/* ─────────── 2. Một ngày của Hổ ─────────── */

function raMotNgay(): CauMotNgay[] {
  const trongBai = [1, 2, 5].map((k) => VIEC[k]); // 7 giờ đi học, 11 giờ ăn trưa, 9 giờ đi ngủ
  const khac = () => {
    let bo = tron(VIEC).slice(0, 3);
    while (bo.every((v) => trongBai.includes(v))) bo = tron(VIEC).slice(0, 3);
    return bo.sort((a, b) => VIEC.indexOf(a) - VIEC.indexOf(b));
  };
  const noi = [trongBai, khac(), khac()].map(
    (viec): CauMotNgay => ({
      loai: 'mot-ngay',
      kieu: 'noi',
      viec,
      thuTuDongHo: tron([0, 1, 2]),
      de: 'Nối mỗi đồng hồ với việc Hổ làm. Chạm đồng hồ, rồi chạm tranh.',
      goiY: ['Đọc giờ trên đồng hồ: kim ngắn chỉ số nào?', 'Chạm vào tranh để nghe Hổ làm việc đó lúc mấy giờ, rồi tìm đồng hồ chỉ đúng giờ đó.'],
      khen: `Đúng hết rồi! ${viec.map((v) => `${v.gio} giờ ${v.buoi} Hổ ${v.viec}`).join(', ')}.`,
    }),
  );
  const khoang = (tu: number, den: number): CauMotNgay => {
    const d = den - tu;
    return {
      loai: 'mot-ngay',
      kieu: 'khoang',
      tu,
      den,
      chon: boChon(d, [d + 1, d > 1 ? d - 1 : d + 2, den], 3, () => rand(1, 6)),
      de: `Từ ${tu} giờ đến ${den} giờ là mấy giờ đồng hồ?`,
      goiY: [`Đếm từng giờ một, bắt đầu từ ${tu} giờ.`, `Từ ${tu} giờ sang ${tu + 1} giờ là 1 giờ. Đếm tiếp tới ${den} giờ xem được mấy bước.`],
      khen: `Đúng rồi! Từ ${tu} giờ đến ${den} giờ là ${d} giờ đồng hồ. Con đếm từng giờ rất giỏi.`,
    };
  };
  const d2 = rand(1, 4);
  const tu2 = rand(1, 12 - d2 - 1);
  return [...noi, khoang(7, 9), khoang(tu2, tu2 + d2)];
}

/* ─────────── 3. Tờ lịch bóc ─────────── */

const TEN_LECH: Record<number, string> = { 1: 'Ngày mai', [-1]: 'Hôm qua', 2: 'Ngày kia', [-2]: 'Hôm kia' };
export const tenLech = (l: number) => TEN_LECH[l];

function raToLich(): CauToLich[] {
  const lechs: (1 | -1 | 2 | -2)[] = [1, -1, tron([1, -1])[0] as 1 | -1, 2, -2];
  return lechs.map((lech, i) => {
    const homNay = i === 0 ? 1 : rand(0, 6); // câu đầu: "Hôm nay thứ Ba" như trong bài
    const ngay = rand(5, 25);
    const dung = m7(homNay + lech);
    // Nhiễu: đếm nhầm chiều, đếm thừa 1 ngày. Không đưa chính hôm nay vào.
    const chon = boChon(dung, [m7(homNay - lech), m7(homNay + lech + Math.sign(lech))].filter((x) => x !== homNay), 3, () => {
      let x = rand(0, 6);
      while (x === homNay) x = rand(0, 6);
      return x;
    });
    const buoc = Math.abs(lech);
    const chieu = lech > 0 ? 'tiếp' : 'lùi';
    const chuoi = Array.from({ length: buoc + 1 }, (_, k) => thu(m7(homNay + k * Math.sign(lech)))).join(', ');
    return {
      loai: 'to-lich',
      homNay,
      ngay,
      lech,
      chon,
      de: `Hôm nay là ${thu(homNay)}. ${tenLech(lech)} là thứ mấy?`,
      goiY: [
        lech === 1 ? 'Ngày mai là ngày ngay sau hôm nay.' : lech === -1 ? 'Hôm qua là ngày ngay trước hôm nay.' : lech === 2 ? 'Ngày kia là sau ngày mai, tức là 2 ngày nữa.' : 'Hôm kia là trước hôm qua, tức là 2 ngày trước.',
        `Nhìn hàng ngày trong tuần, đếm ${chieu} ${buoc} ngày từ ${thu(homNay)}.`,
      ],
      khen: `Đúng rồi! ${chuoi.charAt(0).toUpperCase()}${chuoi.slice(1)}. ${tenLech(lech)} là ${thu(dung)}. Con đếm ${chieu} ${buoc} ngày rất giỏi.`,
    };
  });
}

/* ─────────── 4. Tàu bảy ngày ─────────── */

function raTau(): CauTau[] {
  const thieu = tron([0, 1, 2, 3, 4, 5, 6]).slice(0, 3);
  const cau: CauTau[] = thieu.map((k) => ({
    loai: 'tau-bay-ngay',
    kieu: 'thieu',
    moc: k,
    dung: k,
    chon: boChon(k, [m7(k + 1), m7(k - 1)], 3, () => rand(0, 6)),
    de: 'Một toa tàu bị trống. Toa đó là ngày nào?',
    goiY: ['Các toa xếp từ thứ Hai đến Chủ nhật. Đọc các toa từ đầu tàu.', `Toa trống đứng sau ${thu(m7(k - 1))} và trước ${thu(m7(k + 1))}.`],
    khen: `Đúng rồi! ${k === 0 ? 'Thứ Hai đứng đầu' : `Sau ${thu(k - 1)} là ${thu(k)}`}. Một tuần có 7 ngày.`,
  }));
  const s = rand(0, 5);
  cau.push({
    loai: 'tau-bay-ngay',
    kieu: 'sau',
    moc: s,
    dung: s + 1,
    chon: boChon(s + 1, [s > 0 ? s - 1 : s + 2, s], 3, () => rand(0, 6)),
    de: `Sau ${thu(s)} là thứ mấy?`,
    goiY: [`Tìm toa ${thu(s)} trên đoàn tàu.`, `Nhìn toa ngay phía sau toa ${thu(s)}.`],
    khen: `Đúng rồi! Sau ${thu(s)} là ${thu(s + 1)}.`,
  });
  const t = rand(1, 6);
  cau.push({
    loai: 'tau-bay-ngay',
    kieu: 'truoc',
    moc: t,
    dung: t - 1,
    chon: boChon(t - 1, [t < 6 ? t + 1 : t - 2, t], 3, () => rand(0, 6)),
    de: `Trước ${thu(t)} là thứ mấy?`,
    goiY: [`Tìm toa ${thu(t)} trên đoàn tàu.`, `Nhìn toa ngay phía trước toa ${thu(t)}, gần đầu tàu hơn.`],
    khen: `Đúng rồi! Trước ${thu(t)} là ${thu(t - 1)}.`,
  });
  return cau;
}

/* ─────────── 5. Lịch tháng 5 ─────────── */

function raLich(): CauLich[] {
  const thuMay = (n: number): CauLich => {
    const d = thuCuaNgay(n);
    return {
      loai: 'lich-thang-5',
      kieu: 'thu-may',
      moc: n,
      dung: d,
      chon: boChon(d, [m7(d + 1), m7(d - 1)], 3, () => rand(0, 6)),
      de: `Ngày ${n} tháng 5 là thứ mấy?`,
      goiY: [`Tìm ô số ${n} trên tờ lịch.`, `Từ ô số ${n}, nhìn thẳng lên hàng trên cùng xem là thứ mấy.`],
      khen: `Đúng rồi! Ô số ${n} nằm ở cột ${THU_NGAN[d]}. Ngày ${n} tháng 5 là ${thu(d)}.`,
    };
  };
  const dauTien = (t: number): CauLich => {
    const n = m7(t - LECH_THANG_5) + 1;
    return {
      loai: 'lich-thang-5',
      kieu: 'dau-tien',
      moc: t,
      dung: n,
      chon: [],
      de: `${THU[t]} đầu tiên của tháng 5 là ngày mấy? Con chạm vào ô đó.`,
      goiY: [`Tìm cột ${THU_NGAN[t]} ở hàng trên cùng.`, `Đi xuống trong cột ${THU_NGAN[t]}, ô có số đầu tiên là ngày cần tìm.`],
      khen: `Đúng rồi! ${THU[t]} đầu tiên của tháng 5 là ngày ${n}.`,
    };
  };
  const cuoiCung = (t: number): CauLich => {
    let n = m7(t - LECH_THANG_5) + 1;
    while (n + 7 <= SO_NGAY_THANG_5) n += 7;
    return {
      loai: 'lich-thang-5',
      kieu: 'cuoi-cung',
      moc: t,
      dung: n,
      chon: [],
      de: `${THU[t]} cuối cùng của tháng 5 là ngày mấy? Con chạm vào ô đó.`,
      goiY: [`Tìm cột ${THU_NGAN[t]} ở hàng trên cùng.`, `Đi xuống hết cột ${THU_NGAN[t]}, ô có số ở dưới cùng là ngày cần tìm.`],
      khen: `Đúng rồi! ${THU[t]} cuối cùng của tháng 5 là ngày ${n}.`,
    };
  };
  const demCn: CauLich = {
    loai: 'lich-thang-5',
    kieu: 'dem-cn',
    moc: 6,
    dung: 4,
    chon: [3, 4, 5],
    de: 'Tháng 5 có mấy ngày Chủ nhật?',
    goiY: ['Chủ nhật là cột cuối cùng, số màu đỏ.', 'Chạm từng ô màu đỏ trong cột CN và đếm: một, hai…'],
    khen: 'Đúng rồi! Các ngày 5, 12, 19, 26 là Chủ nhật. Tháng 5 có 4 ngày Chủ nhật.',
  };
  const n2 = tron([3, 9, 14, 20, 23, 27, 30].filter((x) => x !== 18))[0];
  return [thuMay(18), dauTien(0), demCn, thuMay(n2), cuoiCung(tron([0, 1, 3, 5, 6])[0])];
}

export function raCau(ma: string): Cau[] {
  switch (ma as MaMan) {
    case 'dong-ho':
      return raDongHo();
    case 'mot-ngay':
      return raMotNgay();
    case 'to-lich':
      return raToLich();
    case 'tau-bay-ngay':
      return raTau();
    default:
      return raLich();
  }
}
