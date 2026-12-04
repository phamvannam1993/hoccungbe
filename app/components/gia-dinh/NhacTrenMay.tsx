'use client';

import { useEffect, useState } from 'react';
import { apiFetch } from '../../lib/api';

/**
 * Bật nhắc học bằng thông báo đẩy trên máy đang dùng (điện thoại bố mẹ / máy tính).
 * Chỉ 7% thông báo trong app được mở (02/12/2026) — thông báo đẩy hiện cả khi không mở web.
 * Cùng kênh này nhận báo cáo tối và nhắc đơn chờ thanh toán.
 */
type TrangThai = 'dang-xem' | 'khong-ho-tro' | 'chua-dang-nhap' | 'may-chu-chua-bat' | 'bi-chan' | 'tat' | 'bat';

function khoaVeMang(b64: string): Uint8Array {
  const dem = '='.repeat((4 - (b64.length % 4)) % 4);
  const raw = atob((b64 + dem).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

async function layDangKy(): Promise<ServiceWorkerRegistration> {
  const co = await navigator.serviceWorker.getRegistration('/');
  return co ?? navigator.serviceWorker.register('/sw.js', { scope: '/' });
}

export default function NhacTrenMay() {
  const [tt, setTt] = useState<TrangThai>('dang-xem');
  const [gio, setGio] = useState('19:00');
  const [tin, setTin] = useState('');

  useEffect(() => {
    void (async () => {
      if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return setTt('khong-ho-tro');
      if (!localStorage.getItem('bhh_token')) return setTt('chua-dang-nhap');
      const { publicKey } = await apiFetch<{ publicKey: string | null }>('/nhac/khoa').catch(() => ({ publicKey: null }));
      if (!publicKey) return setTt('may-chu-chua-bat');
      if (Notification.permission === 'denied') return setTt('bi-chan');
      const reg = await navigator.serviceWorker.getRegistration('/');
      const sub = await reg?.pushManager.getSubscription();
      setTt(sub ? 'bat' : 'tat');
    })();
  }, []);

  const bat = async (gioMoi = gio) => {
    setTin('');
    try {
      const quyen = await Notification.requestPermission();
      if (quyen !== 'granted') return setTt(quyen === 'denied' ? 'bi-chan' : 'tat');
      const { publicKey } = await apiFetch<{ publicKey: string | null }>('/nhac/khoa');
      if (!publicKey) return setTt('may-chu-chua-bat');
      const reg = await layDangKy();
      await navigator.serviceWorker.ready;
      const sub = (await reg.pushManager.getSubscription()) ?? (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: khoaVeMang(publicKey) as BufferSource }));
      await apiFetch('/nhac/dang-ky', { method: 'POST', body: JSON.stringify({ subscription: sub.toJSON(), gioNhac: gioMoi }) });
      setTt('bat');
      setTin(`Đã bật. Hổ Con nhắc lúc ${gioMoi} những ngày con chưa học.`);
    } catch (e) {
      setTin(e instanceof Error ? e.message : 'Chưa bật được thông báo');
    }
  };

  const tat = async () => {
    const reg = await navigator.serviceWorker.getRegistration('/');
    const sub = await reg?.pushManager.getSubscription();
    if (sub) {
      await apiFetch('/nhac/huy', { method: 'POST', body: JSON.stringify({ endpoint: sub.endpoint }) }).catch(() => undefined);
      await sub.unsubscribe().catch(() => undefined);
    }
    setTt('tat');
    setTin('Đã tắt nhắc trên máy này.');
  };

  const thu = async () => {
    const r = await apiFetch<{ soMay: number }>('/nhac/thu', { method: 'POST' }).catch(() => ({ soMay: 0 }));
    setTin(r.soMay ? 'Đã gửi thử — xem thông báo trên máy nhé.' : 'Chưa gửi được, thử tắt rồi bật lại.');
  };

  const ghiChu: Partial<Record<TrangThai, string>> = {
    'khong-ho-tro': 'Trình duyệt này chưa nhận được thông báo. Trên iPhone: thêm Bé Hay Học vào Màn hình chính rồi mở từ đó.',
    'chua-dang-nhap': 'Đăng nhập để nhận nhắc học và báo cáo tối trên máy này.',
    'may-chu-chua-bat': 'Máy chủ chưa bật thông báo đẩy.',
    'bi-chan': 'Trình duyệt đang chặn thông báo của Bé Hay Học. Mở cài đặt trang (biểu tượng ổ khoá) → cho phép Thông báo.',
  };

  return (
    <div className="flex flex-col gap-2 py-2">
      <div className="flex items-center justify-between gap-3">
        <span className="flex min-w-0 flex-col">
          <span className="text-[15px] font-extrabold text-slate-800">Nhắc con học trên máy này</span>
          <span className="text-xs text-slate-500">{ghiChu[tt] ?? 'Chỉ nhắc những ngày con chưa học. Báo cáo tối cũng tới đây.'}</span>
        </span>
        {(tt === 'tat' || tt === 'bat') && (
          <button
            type="button"
            role="switch"
            aria-checked={tt === 'bat'}
            aria-label="Nhắc con học trên máy này"
            onClick={() => void (tt === 'bat' ? tat() : bat())}
            className={`relative h-7 w-12 shrink-0 rounded-full transition ${tt === 'bat' ? 'bg-green-700' : 'bg-slate-300'}`}
          >
            <span className={`absolute top-[3px] h-[22px] w-[22px] rounded-full bg-white transition-all ${tt === 'bat' ? 'right-[3px]' : 'left-[3px]'}`} />
          </button>
        )}
      </div>
      {tt === 'bat' && (
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <label htmlFor="gd-gio-nhac" className="text-slate-600">
            Giờ nhắc
          </label>
          <input id="gd-gio-nhac" type="time" value={gio} onChange={(e) => setGio(e.target.value || '19:00')} onBlur={() => void bat(gio)} className="min-h-9 rounded-xl border border-slate-200 px-2 font-bold" />
          <button type="button" onClick={() => void thu()} className="font-extrabold text-violet-700 underline">
            Gửi thử
          </button>
        </div>
      )}
      {tin && (
        <p role="status" className="text-xs text-slate-600">
          {tin}
        </p>
      )}
    </div>
  );
}
