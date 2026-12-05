'use client';

// Tiến độ Vườn Mầm — lưu ở máy (localStorage) theo từng bé, như sao thưởng (stars.ts).
// Gồm: số lần xong từng bài, nhật ký (để Góc bố mẹ thống kê theo 5 lĩnh vực), sổ sticker, số giây chơi mỗi ngày
// và giới hạn phút/ngày bố mẹ đặt. Bé chưa có hồ sơ (khách) dùng khoá của bé 0.

import { addStars } from './stars';
import type { Bai, LinhVuc } from './vuonMam';

/** 24 sticker = ảnh sẵn có trong public: 10 con vật dễ thương (assets/icons) + 14 huy hiệu, quà, hổ con (icons). */
export const STICKER = [
  '/assets/icons/su_tu_con.jpg', '/assets/icons/gau_truc.jpg', '/assets/icons/meo_con.jpg', '/assets/icons/ky_lan.jpg',
  '/assets/icons/cun_con.jpg', '/assets/icons/chim_canh_cut.jpg', '/assets/icons/tho_trang.jpg', '/assets/icons/khung_long.jpg',
  '/assets/icons/cao_nho.jpg', '/assets/icons/rong_nho.jpg',
  '/icons/05_ho_con_sieu_nhan.png', '/icons/06_ho_con_doc_sach.png', '/icons/07_tho_trang_doc_sach.png', '/icons/09_huy_chuong.png',
  '/icons/10_ngoi_sao_vua.png', '/icons/03_cup_thanh_tich.png', '/icons/04_huy_hieu_ngoi_sao.png', '/icons/09_hop_qua_xanh.png',
  '/icons/04_hop_qua_do.png', '/icons/01_huy_hieu_cap_5.png', '/icons/02_huy_hieu_ngon_lua.png', '/icons/11_may_bay_giay.png',
  '/icons/12_dam_may.png', '/icons/11_ngoi_sao_lon.png',
];

export type TienDo = {
  xong: Record<string, number>;
  nhatKy: { ngay: string; ma: string; lv: LinhVuc }[];
  sticker: string[];
  giay: Record<string, number>;
  gioiHanPhut: number | null;
  lop?: string;
  /** Chủ đề bố mẹ chọn tay (mã trong CHU_DE); trống = theo tháng. */
  chuDe?: string | null;
  /** Thẻ thói quen: ngày → mã các việc bé đã làm. */
  thoiQuen?: Record<string, string[]>;
  /** Tuần (ngày thứ Hai) đã nhận sticker thưởng thói quen. */
  tuanThuong?: string[];
};

const RONG: TienDo = { xong: {}, nhatKy: [], sticker: [], giay: {}, gioiHanPhut: null };
const khoa = (childId: number) => `bhh_vuon_mam_${childId || 0}`;
export const TIEN_DO_EVENT = 'bhh:vuon-mam';

/** Ngày theo giờ máy, dạng YYYY-MM-DD. */
export function ngayCua(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function docTienDo(childId: number): TienDo {
  if (typeof window === 'undefined') return { ...RONG };
  try {
    const x = JSON.parse(localStorage.getItem(khoa(childId)) || 'null') as Partial<TienDo> | null;
    return { ...RONG, ...(x ?? {}), xong: x?.xong ?? {}, nhatKy: x?.nhatKy ?? [], sticker: x?.sticker ?? [], giay: x?.giay ?? {} };
  } catch {
    return { ...RONG };
  }
}

function ghi(childId: number, t: TienDo) {
  try {
    localStorage.setItem(khoa(childId), JSON.stringify(t));
    window.dispatchEvent(new Event(TIEN_DO_EVENT));
  } catch {
    /* hết chỗ / chế độ riêng tư: bỏ qua, bé vẫn chơi được */
  }
}

/** Bé chơi xong một bài: ghi nhật ký, +1 sao (bé có hồ sơ), lần đầu xong bài thì tặng một sticker mới. Trả sticker mới (nếu có). */
export function ghiXongBai(childId: number, bai: Pick<Bai, 'ma' | 'linhVuc'>): string | null {
  const t = docTienDo(childId);
  const lanDau = !t.xong[bai.ma];
  t.xong[bai.ma] = (t.xong[bai.ma] ?? 0) + 1;
  t.nhatKy = [...t.nhatKy, { ngay: ngayCua(), ma: bai.ma, lv: bai.linhVuc }].slice(-400);
  let moi: string | null = null;
  if (lanDau) {
    moi = STICKER.find((s) => !t.sticker.includes(s)) ?? null;
    if (moi) t.sticker = [...t.sticker, moi];
  }
  ghi(childId, t);
  if (childId) addStars(childId, 1);
  return moi;
}

export function congGiay(childId: number, giay: number) {
  if (giay <= 0) return;
  const t = docTienDo(childId);
  const n = ngayCua();
  t.giay = { ...t.giay, [n]: (t.giay[n] ?? 0) + giay };
  ghi(childId, t);
}

export const phutHomNay = (t: TienDo) => Math.floor((t.giay[ngayCua()] ?? 0) / 60);

export function datChuDe(childId: number, chuDe: string | null) {
  const t = docTienDo(childId);
  t.chuDe = chuDe;
  ghi(childId, t);
}

/** Bật / tắt một việc tốt trong ngày. Đủ mọi việc trong ngày → +1 sao (một lần mỗi ngày). */
export function datThoiQuen(childId: number, ngay: string, viec: string, co: boolean, tongViec: number): { duNgay: boolean } {
  const t = docTienDo(childId);
  const ds = new Set(t.thoiQuen?.[ngay] ?? []);
  const truoc = ds.size;
  if (co) ds.add(viec); else ds.delete(viec);
  t.thoiQuen = { ...(t.thoiQuen ?? {}), [ngay]: [...ds] };
  ghi(childId, t);
  const duNgay = ds.size === tongViec && truoc < tongViec;
  if (duNgay && childId) addStars(childId, 1);
  return { duNgay };
}

/** Sticker thưởng tuần (thẻ thói quen): mỗi tuần một lần, trả sticker mới hoặc null nếu đã nhận / hết sticker. */
export function nhanThuongTuan(childId: number, tuan: string): string | null {
  const t = docTienDo(childId);
  if (t.tuanThuong?.includes(tuan)) return null;
  const moi = STICKER.find((x) => !t.sticker.includes(x)) ?? null;
  t.tuanThuong = [...(t.tuanThuong ?? []), tuan];
  if (moi) t.sticker = [...t.sticker, moi];
  ghi(childId, t);
  return moi;
}

export function datGioiHan(childId: number, phut: number | null) {
  const t = docTienDo(childId);
  t.gioiHanPhut = phut;
  ghi(childId, t);
}

/** Lớp mẫu giáo chọn tay (bé chưa có hồ sơ, hoặc hồ sơ đang là lớp 1–5). */
export function datLopChon(childId: number, lop: string) {
  const t = docTienDo(childId);
  t.lop = lop;
  ghi(childId, t);
}

/** Đã chơi hết số phút bố mẹ cho phép hôm nay. */
export const hetGio = (t: TienDo) => t.gioiHanPhut != null && phutHomNay(t) >= t.gioiHanPhut;

/** Số bài xong theo lĩnh vực trong 7 ngày gần nhất (tính cả hôm nay). */
export function thongKeTuan(t: TienDo, homNay = new Date()): Record<LinhVuc, number> {
  const tu = new Date(homNay);
  tu.setDate(tu.getDate() - 6);
  const moc = ngayCua(tu);
  const kq: Record<LinhVuc, number> = { 'nhan-thuc': 0, 'ngon-ngu': 0, 'the-chat': 0, 'tinh-cam': 0, 'tham-my': 0 };
  for (const x of t.nhatKy) if (x.ngay >= moc) kq[x.lv] += 1;
  return kq;
}
