/* Thi đấu theo khoá học: bảng xếp hạng + Đấu trường (API /thi-dau của api-hoccungbe). */
import { apiFetch } from './api';

export type KyXepHang = 'tuan' | 'thang' | 'moi';
export const TEN_KY: Record<KyXepHang, string> = { tuan: 'Tuần này', thang: 'Tháng này', moi: 'Mọi lúc' };

export type DongXepHang = { hang: number; ten: string; avatarUrl: string | null; diem: number; soBaiTap: number; giay: number; laToi?: boolean };
export type BangXepHang = {
  khoa: { slug: string; title: string };
  ky: KyXepHang;
  tu: string | null;
  tong: number;
  items: DongXepHang[];
  toi: (DongXepHang & { conThieu: number; banTren: string | null }) | null;
};

export function layXepHang(slug: string, ky: KyXepHang, childId: number, limit = 20) {
  const q = new URLSearchParams({ ky, limit: String(limit) });
  if (childId) q.set('childId', String(childId));
  return apiFetch<BangXepHang>(`/thi-dau/xep-hang/${encodeURIComponent(slug)}?${q}`);
}

export type CauDau = { id: number; text: string; imageUrl: string | null; options: { key: string; text: string }[]; correct: string };
export type TranDau = {
  khoa: { slug: string; title: string };
  bai: { lessonId: number; title: string; exerciseNumber: number };
  cau: CauDau[];
  doiThu: { loai: 'bong' | 'robot'; ten: string; avatarUrl: string | null; tiLeDung: number; giayMoiCau: number; dungSai: Record<string, boolean> };
};

export function layTran(slug: string, childId: number) {
  const q = childId ? `?childId=${childId}` : '';
  return apiFetch<TranDau>(`/thi-dau/tran/${encodeURIComponent(slug)}${q}`);
}

/** Ảnh đại diện mặc định (kho ảnh có sẵn) chọn theo tên để mỗi bé một ảnh ổn định. */
export function anhMacDinh(ten: string): string {
  let h = 0;
  for (const c of ten) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return `/avatars/avatar-be-0${(h % 8) + 1}.webp`;
}

export const dinhDiem = (n: number) => n.toLocaleString('vi-VN');

/* Thành tích Đấu trường lưu trên máy (chưa có bảng riêng trên server). */
export type ThanhTichDau = { thang: number; thua: number; chuoi: number; chuoiMax: number };
const KHOA_TT = 'bhh_dau_truong_v1';
export function docThanhTich(childId: number): ThanhTichDau {
  try {
    const all = JSON.parse(localStorage.getItem(KHOA_TT) || '{}') as Record<string, ThanhTichDau>;
    return all[String(childId || 0)] ?? { thang: 0, thua: 0, chuoi: 0, chuoiMax: 0 };
  } catch {
    return { thang: 0, thua: 0, chuoi: 0, chuoiMax: 0 };
  }
}
export function ghiKetQua(childId: number, thang: boolean): ThanhTichDau {
  const t = docThanhTich(childId);
  const moi: ThanhTichDau = thang
    ? { thang: t.thang + 1, thua: t.thua, chuoi: t.chuoi + 1, chuoiMax: Math.max(t.chuoiMax, t.chuoi + 1) }
    : { thang: t.thang, thua: t.thua + 1, chuoi: 0, chuoiMax: t.chuoiMax };
  try {
    const all = JSON.parse(localStorage.getItem(KHOA_TT) || '{}') as Record<string, ThanhTichDau>;
    all[String(childId || 0)] = moi;
    localStorage.setItem(KHOA_TT, JSON.stringify(all));
  } catch { /* trình duyệt chặn lưu → bỏ qua */ }
  return moi;
}

/** Hạng Đấu trường theo số trận thắng (mùa = toàn bộ thời gian, lưu trên máy). */
export function hangDau(thang: number): { ten: string; mau: string; toiHangSau: number | null; tenSau: string | null } {
  const BAC = [
    { ten: 'Đồng', mau: '#b45309', can: 0 },
    { ten: 'Bạc', mau: '#64748b', can: 5 },
    { ten: 'Vàng', mau: '#ca8a04', can: 15 },
    { ten: 'Kim cương', mau: '#0891b2', can: 35 },
  ];
  let i = 0;
  while (i + 1 < BAC.length && thang >= BAC[i + 1].can) i++;
  const sau = BAC[i + 1];
  return { ten: BAC[i].ten, mau: BAC[i].mau, toiHangSau: sau ? sau.can - thang : null, tenSau: sau?.ten ?? null };
}
