'use client';

/* Phần dùng chung cho 3 màn Người dùng → Chi tiết phụ huynh → Hoạt động của bé
 * (theo bản vẽ "Quản lý người dùng & hoạt động của bé"). */

import type { ReactNode } from 'react';

export type LuotHoc = {
  loai: 'de' | 'bai';
  id: number;
  luc: string;
  tieuDe: string;
  duongDan: string | null;
  mon: string;
  diem: string;
  phanTram: number | null;
  giay: number | null;
  sai: string[];
};

export type BeCuaNha = {
  id: number;
  fullName: string;
  nickname: string | null;
  lop: string | null;
  age: number | null;
  gender: string | null;
  mucTieu: string | null;
  createdAt: string;
  ngay7: number;
  ngayCuoi: string | null;
  chuoi: number;
  soDe: number;
  soBai: number;
  diemTB: number | null;
  ganNhat: LuotHoc | null;
};

export type ChiTietPhuHuynh = {
  taiKhoan: {
    id: number;
    fullName: string;
    email: string;
    phone: string | null;
    role: string;
    status: string;
    createdAt: string;
    lastLoginAt: string | null;
  };
  cacBe: BeCuaNha[];
  donHang: {
    id: number;
    code: string;
    title: string;
    amount: number;
    status: string;
    createdAt: string;
    paidAt: string | null;
    expiresAt: string | null;
  }[];
  nhatKy: { luc: string; loai: string; tieuDe: string; chiTiet?: string }[];
};

export type ChiTietBe = {
  be: {
    id: number;
    fullName: string;
    nickname: string | null;
    lop: string | null;
    age: number | null;
    gender: string | null;
    mucTieu: string | null;
    createdAt: string;
    batDauHoc: string | null;
    phuHuynh: { id: number; fullName: string | null; email: string | null } | null;
  };
  kpi: {
    giayTuanNay: number;
    giayTuanTruoc: number;
    luot7: number;
    de7: number;
    bai7: number;
    diemTB30: number | null;
    chuoi: number;
    chuoiDaiNhat: number;
    huyHieu: number;
    huyHieuMoi: string | null;
    tongLuot: number;
  };
  lich: { ngay: string; soLan: number | null }[];
  theoMon: { mon: string; luot: number; phanTram: number }[];
  dangYeu: { ten: string; phanTram: number; luot: number }[];
  ganDay: LuotHoc[];
};

/** trang.nguyen@gmail.com → "tra•••@gmail.com" — không để lộ đủ trên màn danh sách. */
export function cheEmail(e: string | null | undefined): string {
  if (!e) return '';
  const [ten, mien] = e.split('@');
  if (!mien) return e.slice(0, 3) + '•••';
  return `${ten.slice(0, Math.min(3, Math.max(1, ten.length - 2)))}•••@${mien}`;
}

/** 0912345218 → "09•• ••• 218". */
export function cheSdt(p: string | null | undefined): string {
  const s = (p ?? '').replace(/\D/g, '');
  if (s.length < 6) return p ?? '';
  return `${s.slice(0, 2)}•• ••• ${s.slice(-3)}`;
}

/** 1860 giây → "31 phút"; 8100 → "2 giờ 15". */
export function thoiLuong(giay: number | null | undefined): string {
  if (!giay) return '—';
  const p = Math.round(giay / 60);
  if (p < 60) return `${Math.max(1, p)} phút`;
  const g = Math.floor(p / 60);
  const du = p % 60;
  return du ? `${g} giờ ${String(du).padStart(2, '0')}` : `${g} giờ`;
}

/** "Hôm nay 07:55", "Hôm qua 19:20", "19/12 20:05". */
export function lucNgan(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  const gio = d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  const ngay = (x: Date) => x.toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
  const hom = new Date();
  if (ngay(d) === ngay(hom)) return `Hôm nay ${gio}`;
  if (ngay(d) === ngay(new Date(hom.getTime() - 86_400_000))) return `Hôm qua ${gio}`;
  const p = (n: number) => String(n).padStart(2, '0');
  const nam = d.getFullYear() === hom.getFullYear() ? '' : `/${d.getFullYear()}`;
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}${nam} ${gio}`;
}

/** Số ngày từ ngày VN `ngay` (YYYY-MM-DD) tới hôm nay. */
export function soNgayTu(ngay: string | null | undefined, homNay: string): number | null {
  if (!ngay) return null;
  return Math.round((Date.parse(homNay) - Date.parse(ngay)) / 86_400_000);
}

export const so = (n: number | null | undefined) => (n ?? 0).toLocaleString('vi-VN');
export const thapPhan = (n: number | null | undefined) => (n == null ? '—' : n.toLocaleString('vi-VN', { maximumFractionDigits: 1 }));

export const the = 'rounded-2xl border border-[#d6e7ef] bg-white shadow-[0_1px_2px_rgba(15,111,143,.06)]';
export const nutChinh =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0f6f8f] px-4 text-sm font-extrabold text-white hover:bg-[#0a5670] disabled:opacity-50';
export const nutPhu =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#9fd6ea] bg-white px-4 text-sm font-extrabold text-[#0f6f8f] hover:bg-[#eef6fa] disabled:opacity-50';
export const nutDo =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#f3c9b0] bg-white px-4 text-sm font-extrabold text-[#a33f06] hover:bg-[#fff1e6] disabled:opacity-50';

/** Ô số liệu trên cùng: nhãn, số lớn, dòng phụ. `nhan` màu cam cho ô cần chú ý. */
export function OSo({ nhan, gt, phu, canhBao }: { nhan: string; gt: ReactNode; phu?: ReactNode; canhBao?: boolean }) {
  return (
    <div className={`${the} p-4 ${canhBao ? 'border-[#f3c9b0] bg-[#fffaf6]' : ''}`}>
      <div className={`text-[13px] font-extrabold ${canhBao ? 'text-[#a33f06]' : 'text-[#4a6572]'}`}>{nhan}</div>
      <div className={`mt-1 text-[30px] font-black leading-none ${canhBao ? 'text-[#a33f06]' : 'text-[#0a5670]'}`}>{gt}</div>
      {phu != null && <div className="mt-1.5 text-[13px] font-semibold text-[#4a6572]">{phu}</div>}
    </div>
  );
}

/** Nhãn nhỏ bo tròn. */
export function Nhan({ children, mau = 'xanh' }: { children: ReactNode; mau?: 'xanh' | 'la' | 'cam' | 'xam' | 'vang' }) {
  const m = {
    xanh: 'bg-[#e3f3fa] text-[#0a5670]',
    la: 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200',
    cam: 'bg-[#fff1e6] text-[#a33f06]',
    xam: 'bg-slate-100 text-slate-600',
    vang: 'bg-[#fff6d6] text-[#7a5300]',
  }[mau];
  return <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-extrabold ${m}`}>{children}</span>;
}

/** 7 chấm: ngày nào có học thì tô đậm (cũ → hôm nay). */
export function BayNgay({ ngay }: { ngay: boolean[] }) {
  const n = ngay.filter(Boolean).length;
  return (
    <div className="flex items-center gap-1" role="img" aria-label={`${n} trên 7 ngày có học`} title={`${n}/7 ngày có học`}>
      {ngay.map((co, i) => (
        <span key={i} className={`h-3.5 w-3.5 rounded-[4px] ${co ? 'bg-[#1ea3cf]' : 'bg-[#e3eef3]'}`} />
      ))}
    </div>
  );
}

/** Chữ cái đầu cho ô tròn đại diện. */
export function chuDau(ten: string | null | undefined): string {
  const t = (ten ?? '').trim().split(/\s+/).filter(Boolean);
  if (!t.length) return '?';
  return ((t.length > 1 ? t[t.length - 2][0] : '') + t[t.length - 1][0]).toUpperCase();
}
