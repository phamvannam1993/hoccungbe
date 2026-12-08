'use client';

/**
 * Phần "Gia đình": cài đặt bố mẹ đặt cho từng bé (giờ học, giờ ngủ, báo cáo tối, giao bài,
 * quà thật, đồng ý dữ liệu) + chơi cùng con + điểm đọc. Tài khoản → máy chủ (/gia-dinh/con/:id);
 * khách → localStorage (vẫn dùng được giờ học/giờ ngủ/quà, chỉ không có báo cáo qua mail).
 * Bản cài đặt gần nhất luôn được giữ trên máy để chặn giờ ngủ chạy cả khi mất mạng.
 */

import { apiFetch } from './api';
import { deleteChild, isGuest } from './childData';
import { addStars, getStarState } from './stars';

export type BaiGiao = { lessonId: number; title: string; href?: string; doneAt?: string };
export type QuaBoMe = { id: string; title: string; stars: number; baoDuAt?: string; traoAt?: string };
export type CaiDat = {
  childId: number;
  phutMoiLan: number;
  gioDiNgu: string | null;
  baoCaoToi: boolean;
  lechTuan: number;
  baiGiao: BaiGiao[];
  qua: QuaBoMe[];
  dongYAt: string | null;
  beDongY: boolean;
};

export const CAI_DAT_EVENT = 'bhh:cai-dat';
const KEY = (id: number) => `bhh_gd_${id}`;

export function caiDatMacDinh(childId: number): CaiDat {
  return { childId, phutMoiLan: 20, gioDiNgu: null, baoCaoToi: true, lechTuan: 0, baiGiao: [], qua: [], dongYAt: null, beDongY: false };
}

/** Bản trên máy (đồng bộ, dùng được ngay khi render). */
export function caiDatTrenMay(childId: number): CaiDat {
  if (typeof window === 'undefined' || !childId) return caiDatMacDinh(childId);
  try {
    const raw = localStorage.getItem(KEY(childId));
    return raw ? { ...caiDatMacDinh(childId), ...(JSON.parse(raw) as Partial<CaiDat>) } : caiDatMacDinh(childId);
  } catch {
    return caiDatMacDinh(childId);
  }
}

function luuTrenMay(c: CaiDat) {
  try {
    localStorage.setItem(KEY(c.childId), JSON.stringify(c));
    window.dispatchEvent(new CustomEvent(CAI_DAT_EVENT));
  } catch {
    /* bỏ qua */
  }
}

function chuanHoa(childId: number, r: Partial<CaiDat>): CaiDat {
  return { ...caiDatMacDinh(childId), ...r, childId, baiGiao: r.baiGiao ?? [], qua: r.qua ?? [] };
}

export async function docCaiDat(childId: number): Promise<CaiDat> {
  if (isGuest()) return caiDatTrenMay(childId);
  try {
    const c = chuanHoa(childId, await apiFetch<Partial<CaiDat>>(`/gia-dinh/con/${childId}/cai-dat`));
    luuTrenMay(c);
    return c;
  } catch {
    return caiDatTrenMay(childId);
  }
}

/** Sửa cài đặt. `qua[i].traoAt = true` nghĩa là "vừa trao quà" (máy chủ ghi giờ). */
export async function suaCaiDat(
  childId: number,
  sua: Partial<Omit<CaiDat, 'qua' | 'dongYAt'>> & { qua?: Array<Omit<QuaBoMe, 'traoAt'> & { traoAt?: string | boolean }>; dongY?: boolean },
): Promise<CaiDat> {
  if (isGuest()) {
    const cu = caiDatTrenMay(childId);
    const { dongY, qua, ...con } = sua;
    const c: CaiDat = {
      ...cu,
      ...con,
      dongYAt: dongY && !cu.dongYAt ? new Date().toISOString() : cu.dongYAt,
      qua: qua
        ? qua.map((q) => ({
            ...q,
            id: q.id || `q${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
            traoAt: q.traoAt === true ? new Date().toISOString() : typeof q.traoAt === 'string' ? q.traoAt : undefined,
          }))
        : cu.qua,
    };
    luuTrenMay(c);
    return c;
  }
  const c = chuanHoa(childId, await apiFetch<Partial<CaiDat>>(`/gia-dinh/con/${childId}/cai-dat`, { method: 'PATCH', body: JSON.stringify(sua) }));
  luuTrenMay(c);
  return c;
}

/** Bé báo bố mẹ đã đủ sao (tài khoản → bố mẹ nhận thông báo trong app). */
export async function baoDuSao(childId: number, quaId: string): Promise<void> {
  if (isGuest()) {
    const c = caiDatTrenMay(childId);
    const q = c.qua.find((x) => x.id === quaId);
    if (q && getStarState(childId).earned >= q.stars && !q.baoDuAt) {
      q.baoDuAt = new Date().toISOString();
      luuTrenMay(c);
    }
    return;
  }
  await apiFetch(`/gia-dinh/con/${childId}/qua/${encodeURIComponent(quaId)}/bao-du`, { method: 'POST' });
  await docCaiDat(childId);
}

/* ── Chơi cùng con ──────────────────────────────────────────────────── */

export type KetQuaChoi = 1 | 2 | 3; // 1 con làm tốt · 2 hơi khó · 3 chưa chơi
export type LuotChoi = { ma: string; ngay: string; diem: KetQuaChoi };
const KEY_CHOI = (id: number) => `bhh_choi_${id}`;

export function ngayHomNay(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function choiTrenMay(childId: number): LuotChoi[] {
  try {
    return JSON.parse(localStorage.getItem(KEY_CHOI(childId)) || '[]') as LuotChoi[];
  } catch {
    return [];
  }
}

export async function lichSuChoi(childId: number): Promise<LuotChoi[]> {
  if (isGuest()) return choiTrenMay(childId);
  try {
    return await apiFetch<LuotChoi[]>(`/gia-dinh/con/${childId}/choi-cung`);
  } catch {
    return choiTrenMay(childId);
  }
}

/** Ghi kết quả. Trả về số sao "cùng bố mẹ" vừa nhận (5 lần đầu trong ngày, 0 nếu đã nhận). */
export async function ghiChoi(childId: number, ma: string, ketQua: KetQuaChoi): Promise<number> {
  const ngay = ngayHomNay();
  const ds = choiTrenMay(childId).filter((x) => !(x.ma === ma && x.ngay === ngay));
  const daNhan = ds.some((x) => x.ngay === ngay && x.diem < 3);
  try {
    localStorage.setItem(KEY_CHOI(childId), JSON.stringify([{ ma, ngay, diem: ketQua }, ...ds].slice(0, 60)));
  } catch {
    /* bỏ qua */
  }
  if (isGuest()) {
    if (ketQua < 3 && !daNhan) {
      addStars(childId, 5);
      return 5;
    }
    return 0;
  }
  const truoc = getStarState(childId).earned;
  const r = await apiFetch<{ vi: { earned: number } }>(`/gia-dinh/con/${childId}/choi-cung`, { method: 'POST', body: JSON.stringify({ ma, ketQua }) });
  const them = Math.max(0, r.vi.earned - truoc);
  if (them) addStars(childId, them); // ví máy chủ đã cộng — cộng vào máy cho khớp (gộp lấy max nên không nhân đôi)
  return them;
}

/* ── Điểm đọc ──────────────────────────────────────────────────────── */

export async function ghiDiemDoc(childId: number, d: { ma: string; ten: string; diem: number; tuSai: string[]; giay: number }) {
  if (isGuest() || !childId) return;
  try {
    await apiFetch(`/gia-dinh/con/${childId}/doc`, { method: 'POST', body: JSON.stringify(d) });
  } catch {
    /* điểm đọc là phụ — lỗi mạng thì thôi */
  }
}

/* ── Báo cáo tối / dữ liệu ─────────────────────────────────────────── */

export type BaoCaoToi = {
  ten: string;
  ngay: string;
  soBai: number;
  phut: number;
  tongCau: number;
  tongDung: number;
  gioi?: string;
  canOn?: string;
  cauSai: string[];
  doc: { ten: string; diem: number }[];
  choiCung: boolean;
  tapTrung?: { phut: number; roiMan: number; phien: number } | null;
};

export const xemBaoCaoToi = (childId: number, ngay?: string) =>
  apiFetch<BaoCaoToi>(`/gia-dinh/con/${childId}/bao-cao-toi${ngay ? `?ngay=${ngay}` : ''}`);

export const guiThuBaoCao = (childId: number) =>
  apiFetch<{ mail: boolean; app: boolean }>(`/gia-dinh/con/${childId}/bao-cao-toi/gui-thu`, { method: 'POST' });

export const xuatDuLieu = (childId: number) => apiFetch<unknown>(`/gia-dinh/con/${childId}/du-lieu`);

export async function xoaDuLieuBe(childId: number) {
  if (isGuest()) await deleteChild(childId);
  else await apiFetch(`/gia-dinh/con/${childId}/du-lieu`, { method: 'DELETE' });
  for (const k of [KEY(childId), KEY_CHOI(childId)]) {
    try {
      localStorage.removeItem(k);
    } catch {
      /* bỏ qua */
    }
  }
}

/* ── Tuần học trên lớp ─────────────────────────────────────────────── */

/**
 * Tuần thứ mấy của năm học (1–35). Năm học bắt đầu thứ Hai của tuần chứa 5/9.
 * Nghỉ Tết ~2 tuần không tính tuần học (từ giữa tháng 1 đến giữa tháng 2 trừ 2).
 * Bố mẹ chỉnh lệch ±4 tuần nếu lớp nhanh/chậm hơn.
 */
export function tuanHoc(d = new Date(), lech = 0): number {
  const nam = d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1; // từ tháng 8
  const khaiGiang = new Date(nam, 8, 5);
  const thu = (khaiGiang.getDay() + 6) % 7; // 0 = thứ Hai
  const dau = new Date(nam, 8, 5 - thu);
  let tuan = Math.floor((d.getTime() - dau.getTime()) / (7 * 86_400_000)) + 1;
  const tet = new Date(nam + 1, 1, 1); // ~ đầu tháng 2
  if (d > tet) tuan -= 2;
  return Math.max(1, Math.min(35, tuan + lech));
}

export type BaiTrenLop = { id: number; title: string; href: string };

/** Bài học của lớp theo môn, đúng thứ tự khoá (= thứ tự sách giáo khoa). */
export async function baiTheoLop(lop: string): Promise<{ toan: BaiTrenLop[]; tv: BaiTrenLop[] }> {
  try {
    const cr = await apiFetch<unknown>('/courses?limit=500');
    const ds = (Array.isArray(cr) ? cr : ((cr as { data?: unknown[] })?.data ?? [])) as Array<{ id: number; slug?: string; title?: string; courseType?: string; isPublished?: boolean }>;
    const trongLop = ds.filter((c) => c?.isPublished && String(c?.title ?? '').toLowerCase().includes(`lớp ${lop}`));
    const lay = async (c?: (typeof ds)[number]) => {
      if (!c) return [];
      const r = await apiFetch<Array<{ id: number; slug?: string; title?: string; isPublished?: boolean }>>(`/lessons?courseId=${c.id}&slim=1`);
      return (Array.isArray(r) ? r : [])
        .filter((l) => l.isPublished !== false)
        .map((l) => ({ id: l.id, title: l.title ?? `Bài #${l.id}`, href: c.slug && l.slug ? `/${c.slug}/${l.slug}` : `/lessons/${l.id}` }));
    };
    const [toan, tv] = await Promise.all([lay(trongLop.find((c) => c.courseType === 'math')), lay(trongLop.find((c) => c.courseType === 'language'))]);
    return { toan, tv };
  } catch {
    return { toan: [], tv: [] };
  }
}

const BAI_CHUNG = /luyện tập chung|^(bài\s*\d+[.:]\s*)?ôn tập/i;

/**
 * Bài đúng tuần: chia đều danh sách bài của khoá cho 35 tuần. Rơi vào bài "Luyện tập chung / Ôn tập"
 * (không có chủ đề riêng) thì lấy bài có chủ đề gần nhất, ưu tiên bài ngay trước (vừa học trên lớp).
 */
export function baiCuaTuan<T extends { title?: string }>(ds: T[], tuan: number): T | undefined {
  if (!ds.length) return undefined;
  const i = Math.min(ds.length - 1, Math.floor(((tuan - 1) / 35) * ds.length));
  for (let d = 0; d < ds.length; d++) {
    for (const k of [i - d, i + d]) {
      const b = ds[k];
      if (b && !BAI_CHUNG.test(b.title ?? '')) return b;
    }
  }
  return ds[i];
}

/* ── Phiên tập trung ───────────────────────────────────────────────── */

export type PhienTapTrung = { giay: number; roiMan: number; vong: number; schulteGiay?: number | null; nghePhanTram?: number | null; batDau: number };
const KEY_TT = (id: number) => `bhh_tt_${id}`;

function ttTrenMay(childId: number): PhienTapTrung[] {
  try {
    return JSON.parse(localStorage.getItem(KEY_TT(childId)) || '[]') as PhienTapTrung[];
  } catch {
    return [];
  }
}

/** Lưu phiên (máy + máy chủ nếu đăng nhập). Trả về số sao vừa nhận (+2 khi đủ 10 phút, 1 lần/ngày). */
export async function ghiTapTrung(childId: number, p: PhienTapTrung): Promise<number> {
  try {
    localStorage.setItem(KEY_TT(childId), JSON.stringify([p, ...ttTrenMay(childId)].slice(0, 60)));
  } catch {
    /* bỏ qua */
  }
  if (p.giay < 30) return 0;
  if (isGuest()) {
    const khoa = `bhh_tt_sao_${childId}_${ngayHomNay()}`;
    if (p.giay >= 540 && !localStorage.getItem(khoa)) {
      localStorage.setItem(khoa, '1');
      addStars(childId, 2);
      return 2;
    }
    return 0;
  }
  const truoc = getStarState(childId).earned;
  const r = await apiFetch<{ vi: { earned: number } }>(`/gia-dinh/con/${childId}/tap-trung`, { method: 'POST', body: JSON.stringify(p) });
  const them = Math.max(0, r.vi.earned - truoc);
  if (them) addStars(childId, them);
  return them;
}

export async function lichSuTapTrung(childId: number): Promise<PhienTapTrung[]> {
  if (isGuest()) return ttTrenMay(childId);
  try {
    const r = await apiFetch<Array<{ ma: string; chiTiet: Omit<PhienTapTrung, 'batDau'> }>>(`/gia-dinh/con/${childId}/tap-trung`);
    return r.map((x) => ({ ...x.chiTiet, batDau: Number(x.ma) }));
  } catch {
    return ttTrenMay(childId);
  }
}

/* ── Bằng chứng tiến bộ ────────────────────────────────────────────── */

type SoKy = { dungPct: number | null; bai: number; kho: number };
export type TienBo = {
  mon: { mon: string; nay: SoKy; truoc: SoKy }[];
  baiTienBo: { ten: string; dau: number; tot: number; lan: number }[];
  tapTrung: { phutNay: number | null; phutTruoc: number | null; roiNay: number | null; roiTruoc: number | null };
};
export const xemTienBo = (childId: number) => apiFetch<TienBo>(`/gia-dinh/con/${childId}/tien-bo`);

/** Tạo link kết quả hôm nay để gửi cô (hạn 7 ngày). Trả về đường dẫn đầy đủ. */
export async function taoLinkGuiCo(childId: number): Promise<string> {
  const r = await apiFetch<{ token: string }>(`/gia-dinh/con/${childId}/gui-co`, { method: 'POST' });
  return `${window.location.origin}/ket-qua/${r.token}`;
}
