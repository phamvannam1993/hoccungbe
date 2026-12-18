'use client';

import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import PageHeader from '../components/PageHeader';
import { apiFetch, getToken } from '../lib/api';

type CaiDat = {
  key: string;
  label: string;
  description: string;
  value: boolean;
  isDefault: boolean;
  updatedBy: string | null;
  updatedAt: string | null;
};

// Bật cờ nào cần xác nhận lại vì ảnh hưởng pháp lý / tiền.
const CAN_XAC_NHAN: Record<string, string> = {
  BAN_TREN_WEB:
    'Bật Bán trên web: phụ huynh tạo đơn và thấy QR thanh toán ngay trên web. Chỉ bật khi Bộ Công Thương đã xác nhận thông báo website TMĐT. Bật?',
  GHI_DON_LIEN_HE: 'Bật ghi đơn: phụ huynh bấm Liên hệ mua sẽ tạo đơn chờ duyệt trên web. Bật?',
};

function errMsg(e: unknown) {
  if (!(e instanceof Error)) return 'Lỗi không rõ';
  try {
    const j = JSON.parse(e.message);
    return Array.isArray(j.message) ? j.message.join(', ') : j.message || e.message;
  } catch {
    return e.message;
  }
}

export default function CaiDatPage() {
  const [list, setList] = useState<CaiDat[] | null>(null);
  const [loadError, setLoadError] = useState('');
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(() => {
    apiFetch<CaiDat[]>('/settings')
      .then((r) => {
        setList(r);
        setLoadError('');
      })
      .catch((e) => setLoadError(errMsg(e)));
  }, []);

  useEffect(load, [load]);

  async function doi(c: CaiDat) {
    const next = !c.value;
    if (next && CAN_XAC_NHAN[c.key] && !confirm(CAN_XAC_NHAN[c.key])) return;
    setBusy(c.key);
    try {
      const r = await apiFetch<CaiDat[]>(`/settings/${c.key}`, { method: 'PATCH', body: JSON.stringify({ value: next }) });
      setList(r);
      // Xoá cache phía web để trang công khai đổi ngay.
      const lm = await fetch('/api/cai-dat/lam-moi', { method: 'POST', headers: { Authorization: `Bearer ${getToken()}` } }).catch(() => null);
      toast.success(`${next ? 'Đã bật' : 'Đã tắt'}: ${c.label}${lm?.ok ? '' : ' — chưa làm mới được trang web, thử bấm lại'}`);
    } catch (e) {
      toast.error('Không lưu được: ' + errMsg(e));
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="mx-auto max-w-[880px]">
      <PageHeader title="Cài đặt" subtitle="Bật / tắt bán hàng và quảng cáo trên web. Đổi xong có hiệu lực ngay." />

      {loadError ? (
        <div className="rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-700">
          {loadError}
          <button type="button" onClick={load} className="ml-3 underline">
            Thử lại
          </button>
        </div>
      ) : !list ? (
        <p className="py-10 text-center font-bold text-slate-400">Đang tải…</p>
      ) : (
        <section className="rounded-[18px] border border-slate-200 bg-white px-5">
          {list.map((c, i) => (
            <div key={c.key} className={`flex items-center justify-between gap-4 py-4 ${i ? 'border-t border-slate-100' : ''}`}>
              <div className="min-w-0">
                <div className="text-[15px] font-extrabold text-slate-900">{c.label}</div>
                <div className="mt-0.5 text-sm font-semibold text-slate-500">{c.description}</div>
                <div className="mt-1 text-xs font-semibold text-slate-400">
                  {c.isDefault
                    ? 'Đang dùng mặc định'
                    : `${c.updatedBy ?? 'Admin'} đổi lúc ${c.updatedAt ? new Date(c.updatedAt).toLocaleString('vi-VN') : '—'}`}
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={c.value}
                aria-label={c.label}
                disabled={busy === c.key}
                onClick={() => doi(c)}
                className={`relative h-8 w-[52px] shrink-0 rounded-full transition-colors disabled:opacity-50 ${c.value ? 'bg-[#1ea3cf]' : 'bg-slate-300'}`}
              >
                <span
                  className={`absolute top-1 h-6 w-6 rounded-full bg-white transition-[left] ${c.value ? 'left-6' : 'left-1'}`}
                />
              </button>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
