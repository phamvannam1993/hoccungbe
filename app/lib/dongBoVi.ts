'use client';

/**
 * Đồng bộ ví sao ⭐ + bộ sưu tập + nhiệm vụ tuần lên máy chủ cho tài khoản đã đăng nhập.
 *
 * Máy khách vẫn ghi localStorage trước (chạy offline, phản hồi tức thì) — module này chỉ:
 *  1. Lúc mở app: lấy ví máy chủ, GỘP vào máy (số lấy lớn hơn, danh sách lấy hợp).
 *  2. Sau mỗi lần ví đổi: chờ 1,5 giây rồi gửi cả ví lên (máy chủ cũng gộp, không ghi đè).
 * Gộp hai phía như nhau nên đổi máy, học hai máy song song hay gửi lại nhiều lần đều không mất sao.
 * Khách (chưa đăng nhập) giữ nguyên hành vi cũ: chỉ localStorage.
 */

import { apiFetch } from './api';
import { getCurrentChildId, isGuest } from './childData';
import { getOwned, setOwned } from './collection';
import { getAllClaimed, setAllClaimed } from './quests';
import { getStarState, setStarState, STARS_EVENT } from './stars';

export type ViMayChu = {
  balance: number;
  earned: number;
  spent: number;
  awarded: string[];
  owned: string[];
  claimed: Record<string, string[]>;
};

function hop(a: string[] = [], b: string[] = []): string[] {
  return [...new Set([...a, ...b])];
}

/** Ví hiện có trên máy, theo dạng máy chủ hiểu. */
export function viTrenMay(childId: number): ViMayChu {
  const s = getStarState(childId);
  return {
    balance: s.balance,
    earned: s.earned,
    spent: Math.max(0, s.earned - s.balance),
    awarded: s.awarded,
    owned: getOwned(childId),
    claimed: getAllClaimed(childId),
  };
}

/** Gộp hai ví — thuần, dùng chung cho cả kéo về lẫn kiểm thử. */
export function gopVi(a: ViMayChu, b: ViMayChu): ViMayChu {
  const earned = Math.max(a.earned, b.earned);
  const spent = Math.min(earned, Math.max(a.spent, b.spent));
  const claimed: Record<string, string[]> = { ...a.claimed };
  for (const [k, v] of Object.entries(b.claimed || {})) claimed[k] = hop(claimed[k], v);
  return { earned, spent, balance: earned - spent, awarded: hop(a.awarded, b.awarded), owned: hop(a.owned, b.owned), claimed };
}

let dangGhi = false;
const daGui = new Map<number, string>();

function ghiVaoMay(childId: number, v: ViMayChu) {
  dangGhi = true;
  try {
    setStarState(childId, { balance: v.balance, earned: v.earned, awarded: v.awarded });
    setOwned(childId, v.owned);
    setAllClaimed(childId, v.claimed);
  } finally {
    dangGhi = false;
  }
}

async function gui(childId: number) {
  const v = viTrenMay(childId);
  const json = JSON.stringify(v);
  if (daGui.get(childId) === json) return;
  const kq = await apiFetch<ViMayChu>(`/gia-dinh/con/${childId}/vi`, { method: 'PUT', body: json });
  daGui.set(childId, JSON.stringify(kq));
  // Máy chủ có thể có thêm sao từ máy khác / chơi cùng bố mẹ → kéo về luôn.
  if (JSON.stringify(gopVi(v, kq)) !== json) ghiVaoMay(childId, gopVi(v, kq));
}

/** Kéo ví máy chủ về, gộp, rồi đẩy phần máy này có thêm lên. Gọi lúc mở app/đổi bé. */
export async function dongBoVi(childId = getCurrentChildId()): Promise<void> {
  if (!childId || isGuest()) return;
  try {
    const may = viTrenMay(childId);
    const chu = await apiFetch<ViMayChu>(`/gia-dinh/con/${childId}/vi`);
    const gop = gopVi(may, chu);
    ghiVaoMay(childId, gop);
    daGui.set(childId, JSON.stringify(chu));
    await gui(childId);
  } catch {
    /* mất mạng / máy chủ cũ chưa có API — giữ ví trên máy, lần sau gộp tiếp */
  }
}

/** Lắng nghe mọi thay đổi ví trên máy và gửi lên (chờ 1,5 giây để gom nhiều lần ghi). */
export function batDongBoVi(): () => void {
  let hen: ReturnType<typeof setTimeout> | undefined;
  const khiDoi = () => {
    if (dangGhi || isGuest()) return;
    const id = getCurrentChildId();
    if (!id) return;
    clearTimeout(hen);
    hen = setTimeout(() => void gui(id).catch(() => undefined), 1500);
  };
  window.addEventListener(STARS_EVENT, khiDoi);
  void dongBoVi();
  return () => {
    clearTimeout(hen);
    window.removeEventListener(STARS_EVENT, khiDoi);
  };
}
