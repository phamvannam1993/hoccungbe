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
export function OSo({ nhan, gt, phu, canhBao, icon, them }: { nhan: string; gt: ReactNode; phu?: ReactNode; canhBao?: boolean; icon?: ReactNode; them?: ReactNode }) {
  return (
    <div className={`${the} p-4 ${canhBao ? 'border-[#f3c9b0] bg-[#fffaf6]' : ''}`}>
      <div className="flex items-center gap-2">
        {icon && (
          <span aria-hidden="true" className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${canhBao ? 'bg-[#fff1e6] text-[#a33f06]' : 'bg-[#e3f3fa] text-[#0f6f8f]'}`}>
            {icon}
          </span>
        )}
        <div className={`text-[13px] font-extrabold ${canhBao ? 'text-[#a33f06]' : 'text-[#4a6572]'}`}>{nhan}</div>
      </div>
      <div className={`mt-2 text-[30px] font-black leading-none ${canhBao ? 'text-[#a33f06]' : 'text-[#0a5670]'}`}>{gt}</div>
      {phu != null && <div className="mt-1.5 text-[13px] font-semibold text-[#4a6572]">{phu}</div>}
      {them}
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
  // Bỏ phần số / ký hiệu ("Nam 1993" → N, không phải N1).
  const t = (ten ?? '').trim().split(/\s+/).filter((w) => /^\p{L}/u.test(w));
  if (!t.length) return '?';
  return ((t.length > 1 ? t[t.length - 2][0] : '') + t[t.length - 1][0]).toUpperCase();
}

const MAU_AVATAR = [
  'bg-[#e3f3fa] text-[#0a5670]',
  'bg-[#fff1e6] text-[#a33f06]',
  'bg-emerald-50 text-emerald-800',
  'bg-[#fff6d6] text-[#7a5300]',
  'bg-violet-50 text-violet-800',
  'bg-rose-50 text-rose-800',
];

/** Ô tròn chữ cái đầu, màu cố định theo id để cùng một người luôn cùng màu. */
export function Avatar({ ten, id, lon }: { ten: string | null | undefined; id: number; lon?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center font-black ${MAU_AVATAR[Math.abs(id) % MAU_AVATAR.length]} ${
        lon ? 'h-16 w-16 rounded-2xl text-xl' : 'h-9 w-9 rounded-full text-[13px]'
      }`}
    >
      {chuDau(ten)}
    </span>
  );
}

/** Đường xu hướng nhỏ (không trục) cho ô số liệu. */
export function DuongNho({ so: ds, nhan }: { so: number[]; nhan: string }) {
  if (ds.length < 2) return null;
  const max = Math.max(1, ...ds);
  const w = 120;
  const h = 32;
  const pts = ds.map((v, i) => `${((i / (ds.length - 1)) * w).toFixed(1)},${(h - 2 - (v / max) * (h - 4)).toFixed(1)}`);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-2 h-8 w-full max-w-[140px]" role="img" aria-label={nhan}>
      <polygon points={`0,${h} ${pts.join(' ')} ${w},${h}`} className="fill-[#1ea3cf]/15" />
      <polyline points={pts.join(' ')} fill="none" className="stroke-[#1ea3cf]" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

export type NhanXet = { mau: 'tot' | 'chu-y' | 'thuong'; chu: string };
const THU_DAY = ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy', 'Chủ nhật'];

/** Vài câu nhận xét nhanh từ số liệu của bé, để admin không phải tự đọc lịch và bảng. */
export function nhanXetBe(d: ChiTietBe): NhanXet[] {
  const ten = d.be.nickname || d.be.fullName;
  const ra: NhanXet[] = [];
  const daQua = d.lich.filter((x) => x.soLan != null);
  const coHoc = daQua.filter((x) => (x.soLan ?? 0) > 0);
  if (!coHoc.length) {
    ra.push({ mau: 'chu-y', chu: `${ten} chưa học buổi nào trong 8 tuần qua — nên nhắc phụ huynh cho bé bắt đầu.` });
    return ra;
  }
  const cuoi = coHoc[coHoc.length - 1].ngay;
  const nghi = Math.round((Date.parse(daQua[daQua.length - 1].ngay) - Date.parse(cuoi)) / 86_400_000);
  const tuanNay = daQua.slice(-7).filter((x) => (x.soLan ?? 0) > 0).length;
  if (nghi >= 4) ra.push({ mau: 'chu-y', chu: `Đã nghỉ ${nghi} ngày (học lần cuối ${new Date(cuoi).toLocaleDateString('vi-VN')}) — nên nhắc học.` });
  else if (tuanNay >= 4) ra.push({ mau: 'tot', chu: `Học đều: ${tuanNay}/7 ngày gần nhất có học.` });
  else ra.push({ mau: 'thuong', chu: `${tuanNay}/7 ngày gần nhất có học, ${coHoc.length}/56 ngày trong 8 tuần.` });

  const theoThu = Array(7).fill(0);
  d.lich.forEach((x, i) => {
    if ((x.soLan ?? 0) > 0) theoThu[i % 7]++;
  });
  const thu = theoThu.indexOf(Math.max(...theoThu));
  if (coHoc.length >= 4 && theoThu[thu] >= 2) ra.push({ mau: 'thuong', chu: `Hay học nhất vào ${THU_DAY[thu]} — hợp để gửi nhắc vào ngày này.` });

  if (d.kpi.chuoi >= 3) ra.push({ mau: 'tot', chu: `Đang giữ chuỗi ${d.kpi.chuoi} ngày liền.` });
  const manh = [...d.theoMon].filter((m) => m.luot >= 2).sort((a, b) => b.phanTram - a.phanTram)[0];
  if (manh && manh.phanTram >= 80) ra.push({ mau: 'tot', chu: `${manh.mon} làm tốt: đúng ${manh.phanTram}% sau ${manh.luot} lượt.` });
  const yeu = d.dangYeu[0];
  if (yeu) ra.push({ mau: 'chu-y', chu: `Cần ôn ${yeu.ten}: mới đúng ${yeu.phanTram}% số ô.` });
  return ra.slice(0, 4);
}

/** Gộp các mốc nhật ký liền nhau cùng một bài học ("… · bài tập 9", "… · bài tập 8") thành một dòng. */
export function gopNhatKy<T extends { loai: string; tieuDe: string; chiTiet?: string; luc: string }>(ds: T[]): (T & { soLan: number })[] {
  const goc = (t: string) => t.replace(/ · bài tập \d+$/, '');
  const ra: (T & { soLan: number })[] = [];
  for (const x of ds) {
    const truoc = ra[ra.length - 1];
    if (truoc && x.loai === 'hoc' && truoc.loai === 'hoc' && goc(truoc.tieuDe) === goc(x.tieuDe) && goc(x.tieuDe) !== x.tieuDe) {
      truoc.soLan++;
      continue;
    }
    ra.push({ ...x, soLan: 1 });
  }
  return ra.map((x) => (x.soLan > 1 ? { ...x, tieuDe: `${goc(x.tieuDe)} · ${x.soLan} bài tập`, chiTiet: undefined } : x));
}
