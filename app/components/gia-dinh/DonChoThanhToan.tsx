'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { apiFetch } from '../../lib/api';

type Don = { code: string; title: string; amount: number; status: string; checkoutUrl?: string | null; prefix?: string };

const KHOA_AN = 'bhh_an_don';
// Chỉ hiện ở trang chủ và trang của bố mẹ — không chen vào lúc bé đang học / chơi.
const TRANG_BO_ME = ['/gia-dinh', '/bao-cao', '/dashboard', '/progress', '/tien-do', '/ho-so-be', '/goi-tai-lieu', '/bai-viet'];
const laTrangBoMe = (p: string) => p === '/' || TRANG_BO_ME.some((x) => p.startsWith(x));
const KHOA_HOI = 'bhh_hoi_don_luc';

/**
 * Dải nhắc "đơn còn chờ thanh toán" cho tài khoản đã đăng nhập. 25/25 người có đơn chờ chưa từng trả tiền
 * (02/12/2026): bấm Mua rồi đi mất. Hỏi API tối đa 10 phút/lần; bấm × thì ẩn đơn đó trong phiên.
 */
export default function DonChoThanhToan() {
  const path = usePathname();
  const [don, setDon] = useState<Don | null>(null);
  const [dang, setDang] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('bhh_token') || !laTrangBoMe(path)) return;
    let an: string[] = [];
    try {
      an = JSON.parse(sessionStorage.getItem(KHOA_AN) || '[]') as string[];
      const luc = Number(sessionStorage.getItem(KHOA_HOI) || 0);
      if (Date.now() - luc < 10 * 60_000 && !sessionStorage.getItem('bhh_don_cho')) return;
    } catch {
      /* bỏ qua */
    }
    let alive = true;
    void apiFetch<Don[]>('/iq-orders/me')
      .then((ds) => {
        const cho = (Array.isArray(ds) ? ds : []).find((d) => d.status === 'pending' && !an.includes(d.code)) ?? null;
        try {
          sessionStorage.setItem(KHOA_HOI, String(Date.now()));
          if (cho) sessionStorage.setItem('bhh_don_cho', '1');
          else sessionStorage.removeItem('bhh_don_cho');
        } catch {
          /* bỏ qua */
        }
        if (alive) setDon(cho);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [path]);

  if (!don || !laTrangBoMe(path)) return null;

  const an = () => {
    try {
      const ds = JSON.parse(sessionStorage.getItem(KHOA_AN) || '[]') as string[];
      sessionStorage.setItem(KHOA_AN, JSON.stringify([...ds, don.code]));
    } catch {
      /* bỏ qua */
    }
    setDon(null);
  };
  const huy = async () => {
    setDang(true);
    try {
      await apiFetch(`/iq-orders/me/${encodeURIComponent(don.code)}/cancel`, { method: 'POST' });
      sessionStorage.removeItem('bhh_don_cho');
      setDon(null);
    } catch {
      setDang(false);
    }
  };
  const trang = don.prefix?.startsWith('DL') ? '/goi-tai-lieu' : '/khoa-hoc-iq';

  return (
    <div role="status" className="fixed inset-x-0 bottom-16 z-[58] px-3 lg:bottom-4" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="mx-auto flex max-w-xl items-center gap-2 rounded-2xl border border-pink-200 bg-white py-2 pl-3 pr-1 shadow-lg">
        <p className="line-clamp-2 min-w-0 flex-1 text-xs leading-snug sm:text-sm">
          <b>{don.title}</b> ({don.amount.toLocaleString('vi-VN')}đ) chờ thanh toán — trả xong mở khoá ngay.
        </p>
        <a href={don.checkoutUrl || trang} className="shrink-0 rounded-xl bg-pink-700 px-3 py-2 text-xs font-extrabold text-white sm:text-sm">
          Thanh toán
        </a>
        <button type="button" disabled={dang} onClick={() => void huy()} className="shrink-0 px-1 text-xs font-bold text-slate-500 underline">
          Huỷ
        </button>
        <button type="button" onClick={an} aria-label="Ẩn nhắc này" className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-lg text-slate-400">
          ×
        </button>
      </div>
    </div>
  );
}
