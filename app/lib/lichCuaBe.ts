// Lịch của bé (Toán lớp 1 – Các ngày trong tuần lễ): sinh câu hỏi về thứ, ngày, tờ lịch, lịch tuần;
// và "ngày đặc biệt" bố mẹ thêm (sinh nhật, đi chơi) để bé đếm còn mấy ngày. Lưu ngày đặc biệt ở máy theo từng bé.

export type Rng = () => number;

/** Thứ theo Date.getDay(): 0 = Chủ nhật. */
export const THU = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
/** Thứ tự trong tuần lễ như sách: Thứ Hai → Chủ nhật. */
export const TUAN = [1, 2, 3, 4, 5, 6, 0];
export const thuNho = (i: number) => THU[i].replace('Thứ', 'thứ').replace('Chủ nhật', 'Chủ nhật');

export type ToLich = { thu: number; ngay: number; thang: number };
export type CauLich = {
  hoi: string;
  dung: string;
  chon: string[];
  goiY: string;
  /** Hình kèm câu: tờ lịch, hoặc dải tuần có ngày */
  toLich?: ToLich;
  tuan?: { thu: number; ngay: number }[];
};

const tron = <T,>(xs: T[], r: Rng) => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const int = (r: Rng, a: number, b: number) => a + Math.floor(r() * (b - a + 1));
/** Đáp án + nhiễu (khác nhau), xáo thứ tự. */
const voi = (r: Rng, dung: string, kho: string[], n = 3) => tron([dung, ...tron([...new Set(kho)].filter((x) => x !== dung), r).slice(0, n - 1)], r);
const THU_LIST = TUAN.map((i) => THU[i]);
const sau = (thu: number, n: number) => (((thu + n) % 7) + 7) % 7;
const soNgayThang = (thang: number, nam: number) => new Date(nam, thang, 0).getDate();

/** Sinh một câu theo dạng `kieu` (0…7). */
function cau(kieu: number, r: Rng, nam: number): CauLich {
  const t = int(r, 0, 6);
  switch (kieu) {
    case 0: {
      const d = sau(t, 1);
      return { hoi: `Hôm nay là ${thuNho(t)}. Ngày mai là thứ mấy?`, dung: THU[d], chon: voi(r, THU[d], [THU[sau(t, -1)], THU[sau(t, 2)], THU[t]]), goiY: `Ngày mai là ngày ngay sau ${thuNho(t)}.` };
    }
    case 1: {
      const d = sau(t, -1);
      return { hoi: `Hôm nay là ${thuNho(t)}. Hôm qua là thứ mấy?`, dung: THU[d], chon: voi(r, THU[d], [THU[sau(t, 1)], THU[sau(t, -2)], THU[t]]), goiY: `Hôm qua là ngày ngay trước ${thuNho(t)}.` };
    }
    case 2: {
      const x = int(r, 1, 6); // thứ Hai … thứ Bảy
      const con = 7 - x;
      return { hoi: `Hôm nay là ${thuNho(x)}. Còn mấy ngày nữa đến Chủ nhật?`, dung: String(con), chon: voi(r, String(con), ['1', '2', '3', '4', '5', '6', '7']), goiY: `Đếm từ ${thuNho(x)} sang tới Chủ nhật: mỗi ngày một ngón tay.` };
    }
    case 3: {
      const n = int(r, 2, 3);
      const d = sau(t, n);
      return { hoi: `Hôm nay là ${thuNho(t)}. ${n} ngày nữa là thứ mấy?`, dung: THU[d], chon: voi(r, THU[d], [THU[sau(t, n - 1)], THU[sau(t, n + 1)], THU[sau(t, -n)]]), goiY: `Đếm tiếp ${n} ngày sau ${thuNho(t)}.` };
    }
    case 4: {
      const thang = int(r, 1, 12);
      const ngay = int(r, 1, soNgayThang(thang, nam));
      const thu = new Date(nam, thang - 1, ngay).getDay();
      const hoiThu = r() < 0.5;
      return hoiThu
        ? { hoi: 'Tờ lịch này là thứ mấy?', dung: THU[thu], chon: voi(r, THU[thu], THU_LIST), goiY: 'Thứ ghi ở dòng dưới con số to.', toLich: { thu, ngay, thang } }
        : { hoi: 'Tờ lịch này là ngày mấy?', dung: String(ngay), chon: voi(r, String(ngay), [String(ngay + 1), String(Math.max(1, ngay - 1)), String(thang), String(ngay + 7)]), goiY: 'Ngày là con số to ở giữa tờ lịch.', toLich: { thu, ngay, thang } };
    }
    case 5: {
      // Lịch một tuần (thứ Hai → Chủ nhật) với ngày tháng; hỏi ngày của một thứ
      const dau = int(r, 1, 22);
      const tuan = TUAN.map((thu, i) => ({ thu, ngay: dau + i }));
      const k = int(r, 0, 6);
      return { hoi: `Nhìn lịch tuần: ${thuNho(tuan[k].thu)} là ngày mấy?`, dung: String(tuan[k].ngay), chon: voi(r, String(tuan[k].ngay), tuan.map((x) => String(x.ngay))), goiY: `Tìm cột ${thuNho(tuan[k].thu)} rồi đọc số bên dưới.`, tuan };
    }
    case 6:
      return { hoi: 'Một tuần lễ có mấy ngày?', dung: '7', chon: voi(r, '7', ['5', '6', '8', '10']), goiY: 'Đếm từ thứ Hai tới Chủ nhật.' };
    default:
      return r() < 0.5
        ? { hoi: 'Bé đi học từ thứ Hai đến thứ mấy?', dung: 'Thứ Sáu', chon: voi(r, 'Thứ Sáu', ['Thứ Bảy', 'Chủ nhật', 'Thứ Năm']), goiY: 'Thứ Bảy và Chủ nhật bé được nghỉ ở nhà.' }
        : { hoi: 'Ngày nào trong tuần bé được nghỉ học?', dung: 'Chủ nhật', chon: voi(r, 'Chủ nhật', ['Thứ Hai', 'Thứ Tư', 'Thứ Sáu']), goiY: 'Ngày cuối cùng của tuần lễ.' };
  }
}

/**
 * 10 câu một lượt chơi: câu đầu luôn là "Hôm nay là thứ mấy?" theo ngày thật; thêm câu "còn mấy ngày đến …"
 * cho ngày đặc biệt sắp tới (trong 1–10 ngày); còn lại xoay các dạng, không lặp liền nhau.
 */
export function taoCau(r: Rng, homNay: Date, dacBiet: NgayDacBiet[] = []): CauLich[] {
  const thu = homNay.getDay();
  const out: CauLich[] = [
    {
      hoi: 'Nhìn tờ lịch: hôm nay là thứ mấy?',
      dung: THU[thu],
      chon: voi(r, THU[thu], THU_LIST),
      goiY: 'Đọc dòng chữ dưới con số to.',
      toLich: { thu, ngay: homNay.getDate(), thang: homNay.getMonth() + 1 },
    },
  ];
  for (const d of dacBiet) {
    const con = soNgayToi(d.ngay, homNay);
    if (con >= 1 && con <= 10 && out.length < 3)
      out.push({ hoi: `Còn mấy ngày nữa đến ${d.ten}?`, dung: String(con), chon: voi(r, String(con), Array.from({ length: 12 }, (_, i) => String(i + 1))), goiY: 'Đếm từng ngày trên lịch, bắt đầu từ ngày mai.' });
  }
  const kieu = tron([0, 1, 2, 3, 4, 5, 0, 1, 4, 5, 3, 6, 7], r);
  let truoc = -1;
  for (const k of kieu) {
    if (out.length >= 10) break;
    if (k === truoc) continue;
    out.push(cau(k, r, homNay.getFullYear()));
    truoc = k;
  }
  while (out.length < 10) out.push(cau(int(r, 0, 5), r, homNay.getFullYear()));
  return out;
}

/* ─── Ngày đặc biệt ─── */

export type NgayDacBiet = { id: string; ten: string; ngay: string }; // ngay: YYYY-MM-DD
const khoa = (id: number) => `bhh_lich_cua_be_${id || 0}`;

export function soNgayToi(ngay: string, homNay = new Date()) {
  const [y, m, d] = ngay.split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(homNay.getFullYear(), homNay.getMonth(), homNay.getDate())) / 86400000);
}
export function docDacBiet(id: number): NgayDacBiet[] {
  try {
    const x = JSON.parse(localStorage.getItem(khoa(id)) || '[]');
    return Array.isArray(x) ? x : [];
  } catch {
    return [];
  }
}
export function ghiDacBiet(id: number, ds: NgayDacBiet[]) {
  try {
    localStorage.setItem(khoa(id), JSON.stringify(ds));
  } catch {
    /* bỏ qua */
  }
}
