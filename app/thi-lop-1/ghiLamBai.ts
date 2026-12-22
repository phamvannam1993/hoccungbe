'use client';

import { apiFetch } from '../lib/api';
import { getCurrentChildId, isGuest } from '../lib/childData';
import type { KetQua } from './kieu';

/** Bé nộp bài → lưu lượt làm lên máy chủ (bảng thi_lam_bai) để bố mẹ và admin xem lại.
 *  Chỉ khi đã đăng nhập và có bé đang học; lỗi mạng thì bỏ qua, không làm phiền bé. */
export function ghiLamBai(kq: KetQua, o: { daLam: number; soO: number; batDau: number }) {
  if (typeof window === 'undefined' || isGuest()) return;
  const childId = getCurrentChildId();
  if (!childId || kq.max <= 0 || o.daLam === 0) return; // nộp giấy trắng thì không lưu
  const tieuDe = document.title.split(' | ')[0].trim();
  const giay = Math.round((Date.now() - o.batDau) / 1000);
  void apiFetch('/thi/lam-bai', {
    method: 'POST',
    body: JSON.stringify({
      childId,
      duongDan: window.location.pathname,
      tieuDe,
      diem: Math.round(kq.diem * 4) / 4,
      max: kq.max,
      theoBai: kq.theoBai,
      daLam: o.daLam,
      soO: o.soO,
      // Để máy mở qua đêm thì không tính: trên 3 giờ coi như không biết.
      thoiGianGiay: giay > 0 && giay <= 3 * 3600 ? giay : undefined,
    }),
  }).catch(() => {});
}
