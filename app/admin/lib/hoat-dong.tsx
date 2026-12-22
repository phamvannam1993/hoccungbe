'use client';

/* Dùng chung cho các màn "ai đang dùng": Tổng quan, Đang dùng, Trẻ em, Tài khoản.
 * Số liệu lấy từ API /admin/hoat-dong/* — mỗi ngày (giờ VN) một dòng cho mỗi bé / tài khoản có dùng. */

export type MucHoatDong = 'hom-nay' | '7' | '30' | 'lau' | 'nghi' | 'chua';

export const MUC: { v: MucHoatDong | ''; nhan: string }[] = [
  { v: '', nhan: 'Tất cả' },
  { v: 'hom-nay', nhan: 'Hôm nay' },
  { v: '7', nhan: '7 ngày' },
  { v: '30', nhan: '30 ngày' },
  { v: 'nghi', nhan: 'Nghỉ > 14 ngày' },
  { v: 'lau', nhan: 'Lâu không dùng' },
  { v: 'chua', nhan: 'Chưa thấy dùng' },
];

export type TongQuan = {
  homNay: string;
  phutDangDung: number;
  batDauGhi: string | null;
  taiKhoan: {
    tong: number;
    moi7: number;
    moi30: number;
    biKhoa: number;
    chuaCoBe?: number;
    dangNhap7?: number;
    hoatDong: { homNay: number; d7: number; d30: number };
  };
  tre: {
    tong: number;
    dangDung: number;
    chuaHoc: number;
    canNhac?: number;
    ngayNghi?: number;
    luotLamBai7?: number;
    hoatDong: { homNay: number; d7: number; d30: number };
  };
  theoNgay: { ngay: string; tre: number; taiKhoan: number }[];
  theoLop: { lop: string; tong: number; d7: number }[];
};

export type Trang<T> = { page: number; limit: number; total: number; data: T[] };

export type DongTre = {
  id: number;
  fullName: string;
  nickname: string | null;
  lop: string | null;
  gender: string | null;
  age: number | null;
  birthDate: string | null;
  status: string;
  createdAt: string;
  phuHuynh: { id: number; fullName: string; email: string; phone: string | null; status: string } | null;
  ngayCuoi: string | null;
  lanCuoi: string | null;
  soNgay30: number;
  chuoi: number;
  soBai: number;
};

export type DongTaiKhoan = {
  id: number;
  fullName: string;
  email: string;
  phone: string | null;
  role: string;
  status: string;
  createdAt: string;
  lastLoginAt: string | null;
  ngayCuoi: string | null;
  lanCuoi: string | null;
  soNgay30: number;
  soBe: number;
  cacBe?: { id: number; ten: string; lop: string | null }[];
  /** 7 ngày gần nhất (cũ → hôm nay), ngày nào nhà này có dùng. */
  ngay7?: boolean[];
  goi?: string[];
};

/** Ngày hôm nay theo giờ VN, dạng YYYY-MM-DD (khớp cột `ngay` của API). */
export function homNayVN(): string {
  return new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' }).slice(0, 10);
}

/** "5 phút trước", "hôm qua", "12 ngày trước"… từ thời điểm ISO. */
export function truoc(iso: string | null | undefined): string {
  if (!iso) return '';
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return '';
  const m = Math.max(0, Math.round((Date.now() - t) / 60000));
  if (m < 1) return 'vừa xong';
  if (m < 60) return `${m} phút trước`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} giờ trước`;
  const d = Math.round(h / 24);
  if (d === 1) return 'hôm qua';
  if (d < 45) return `${d} ngày trước`;
  return new Date(iso).toLocaleDateString('vi-VN');
}

/** Ngày giờ đầy đủ cho tooltip: "17/10/2026 14:35". */
export function gio(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

/** Mức hoạt động của một dòng, theo ngày cuối có dùng. */
export function mucCua(ngayCuoi: string | null, lanCuoi: string | null, phutDangDung = 15) {
  if (!ngayCuoi) return { nhan: 'Chưa thấy dùng', mau: 'bg-slate-100 text-slate-500' };
  const homNay = homNayVN();
  if (ngayCuoi === homNay) {
    const m = lanCuoi ? (Date.now() - new Date(lanCuoi).getTime()) / 60000 : Infinity;
    return m <= phutDangDung
      ? { nhan: 'Đang dùng', mau: 'bg-emerald-600 text-white' }
      : { nhan: 'Hôm nay', mau: 'bg-emerald-100 text-emerald-800' };
  }
  const ngay = Math.round((Date.parse(homNay) - Date.parse(ngayCuoi)) / 86_400_000);
  if (ngay < 7) return { nhan: '7 ngày', mau: 'bg-[#e3f3fa] text-[#0a5670]' };
  if (ngay < 30) return { nhan: '30 ngày', mau: 'bg-yellow-100 text-yellow-800' };
  return { nhan: 'Lâu không dùng', mau: 'bg-[#fff1e6] text-[#a33f06]' };
}

export function NhanMuc({ ngayCuoi, lanCuoi }: { ngayCuoi: string | null; lanCuoi: string | null }) {
  const m = mucCua(ngayCuoi, lanCuoi);
  return (
    <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-extrabold ${m.mau}`}>
      {m.nhan}
    </span>
  );
}

/** Lỗi apiFetch là chuỗi JSON của Nest → lấy câu thông báo. */
export function loiApi(e: unknown): string {
  if (!(e instanceof Error)) return 'Có lỗi, thử lại sau.';
  try {
    const j = JSON.parse(e.message);
    return Array.isArray(j.message) ? j.message.join(', ') : j.message || e.message;
  } catch {
    return e.message;
  }
}

/** Đọc bộ lọc từ thanh địa chỉ (để link từ màn Đang dùng mở đúng danh sách). */
export function docLoc(khoa: string[]): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const p = new URLSearchParams(window.location.search);
  return Object.fromEntries(khoa.map((k) => [k, p.get(k) ?? '']));
}

/** Ghi bộ lọc lên thanh địa chỉ (không tải lại trang) để chép link gửi người khác. */
export function ghiLoc(loc: Record<string, string | number>) {
  if (typeof window === 'undefined') return;
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(loc)) if (v !== '' && v != null && !(k === 'page' && v === 1)) p.set(k, String(v));
  const qs = p.toString();
  window.history.replaceState(null, '', `${window.location.pathname}${qs ? `?${qs}` : ''}`);
}

export const o =
  'min-h-[44px] rounded-xl border border-slate-200 bg-white px-3 text-[15px] font-semibold text-slate-800 focus:border-[#1ea3cf] focus:outline-none focus:ring-2 focus:ring-[#1ea3cf]/30';

/** Nút chọn mức hoạt động dạng thanh (giống chọn 7 / 30 ngày ở Tổng quan). */
export function ChonMuc({ gt, doi }: { gt: string; doi: (v: string) => void }) {
  return (
    <div role="group" aria-label="Mức hoạt động" className="flex flex-wrap gap-1 rounded-xl bg-white p-1 ring-1 ring-slate-200">
      {MUC.map((m) => (
        <button
          key={m.v}
          type="button"
          aria-pressed={gt === m.v}
          onClick={() => doi(m.v)}
          className={`min-h-[40px] rounded-[10px] px-3 text-sm font-extrabold ${gt === m.v ? 'bg-[#1ea3cf] text-white' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          {m.nhan}
        </button>
      ))}
    </div>
  );
}
