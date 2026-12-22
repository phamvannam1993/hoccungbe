'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { apiFetch } from '../lib/api';

type OrderStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';
type Order = {
  id: number;
  code: string;
  userId: number;
  userEmail: string | null;
  userName: string | null;
  prefix: string;
  title: string;
  amount: number;
  status: OrderStatus;
  adminNote: string | null;
  expiresAt: string | null;
  reviewedBy: string | null;
  reviewedAt: string | null;
  createdAt: string;
  paidAt?: string | null;
  payRef?: string | null;
};
type ListResult = { items: Order[]; total: number; page: number; limit: number; pending: number };

const LIMIT = 50;
const REFRESH_MS = 30_000;

const TABS: { value: OrderStatus | ''; label: string }[] = [
  { value: 'pending', label: 'Chờ duyệt' },
  { value: 'approved', label: 'Đã duyệt' },
  { value: 'rejected', label: 'Từ chối' },
  { value: 'cancelled', label: 'Đã hủy' },
  { value: '', label: 'Tất cả' },
];

const STATUS: Record<OrderStatus, { label: string; cls: string }> = {
  pending: { label: 'Chờ duyệt', cls: 'bg-[#fff1e6] text-[#a33f06]' },
  approved: { label: 'Đã duyệt', cls: 'bg-emerald-100 text-emerald-700' },
  rejected: { label: 'Từ chối', cls: 'bg-red-100 text-red-700' },
  cancelled: { label: 'Đã hủy', cls: 'bg-slate-200 text-slate-600' },
};

const vnd = (n: number) => `${n.toLocaleString('vi-VN')}đ`;
const fmtDate = (s: string | null) => (s ? new Date(s).toLocaleString('vi-VN') : '—');
const fmtDay = (s: string | null) => (s ? new Date(s).toLocaleDateString('vi-VN') : '—');
/** Nội dung chuyển khoản phụ huynh thấy (mã kích hoạt, dấu cách thay gạch nối). */
const transferNote = (code: string) => code.replace(/-/g, ' ');

function errMsg(e: unknown) {
  if (!(e instanceof Error)) return '';
  try {
    const j = JSON.parse(e.message);
    return Array.isArray(j.message) ? j.message.join(', ') : j.message || e.message;
  } catch {
    return e.message;
  }
}

// Ô tìm kiếm chung mở /admin/don-hang-iq?q=MÃ: hiện thẳng đơn đó (mọi trạng thái).
export default function IqOrdersAdminPage() {
  return (
    <Suspense>
      <TheoUrl />
    </Suspense>
  );
}

function TheoUrl() {
  const q = useSearchParams().get('q')?.slice(0, 100) ?? '';
  return <IqOrdersAdmin key={q} initialQ={q} />;
}

function IqOrdersAdmin({ initialQ }: { initialQ: string }) {
  const [status, setStatus] = useState<OrderStatus | ''>(initialQ ? '' : 'pending');
  const [q, setQ] = useState(initialQ);
  const [search, setSearch] = useState(initialQ);
  const [page, setPage] = useState(1);
  const [list, setList] = useState<ListResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [busy, setBusy] = useState<number | null>(null);
  const [reload, setReload] = useState(0);

  const refresh = useCallback(() => setReload((n) => n + 1), []);
  const [payos, setPayos] = useState<boolean | null>(null);

  useEffect(() => {
    apiFetch<{ configured: boolean }>('/iq-orders/payos/status')
      .then((r) => setPayos(r.configured))
      .catch(() => setPayos(null));
  }, []);

  async function confirmWebhook() {
    try {
      const r = await apiFetch<{ ok: boolean; url: string; desc: string }>('/iq-orders/payos/confirm-webhook', { method: 'POST', body: '{}' });
      if (r.ok) toast.success(`Đã đăng ký webhook: ${r.url}`);
      else toast.error(`payOS từ chối: ${r.desc || 'kiểm tra lại khóa và URL'}`);
    } catch (e) {
      toast.error('Không đăng ký được: ' + errMsg(e));
    }
  }

  useEffect(() => {
    const params = new URLSearchParams({ page: String(page), limit: String(LIMIT) });
    if (status) params.set('status', status);
    if (search) params.set('q', search);
    let cancelled = false;
    apiFetch<ListResult>(`/iq-orders?${params}`)
      .then((l) => {
        if (cancelled) return;
        setList(l);
        setLoadError('');
      })
      .catch((e) => !cancelled && setLoadError(errMsg(e) || 'Không tải được danh sách đơn'))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [status, search, page, reload]);

  // Tự tải lại để thấy đơn mới.
  useEffect(() => {
    const t = setInterval(refresh, REFRESH_MS);
    return () => clearInterval(t);
  }, [refresh]);

  async function approve(o: Order) {
    if (!confirm(`Đã nhận đủ ${vnd(o.amount)} với nội dung "${transferNote(o.code)}"?\n\nDuyệt xong mã được kích hoạt cho ${o.userEmail ?? `tài khoản #${o.userId}`}, học 1 tháng tính từ bây giờ.`)) return;
    setBusy(o.id);
    try {
      const r = await apiFetch<Order>(`/iq-orders/${o.id}/approve`, { method: 'POST', body: JSON.stringify({}) });
      toast.success(`Đã duyệt ${o.code} — học đến ${fmtDay(r.expiresAt)}`);
      refresh();
    } catch (e) {
      toast.error('Duyệt thất bại: ' + errMsg(e));
      refresh();
    } finally {
      setBusy(null);
    }
  }

  async function reject(o: Order) {
    const note = prompt(`Từ chối đơn ${o.code}? Lý do (phụ huynh sẽ thấy):`, 'Chưa nhận được chuyển khoản');
    if (note === null) return;
    setBusy(o.id);
    try {
      await apiFetch(`/iq-orders/${o.id}/reject`, { method: 'POST', body: JSON.stringify({ note }) });
      toast.success(`Đã từ chối ${o.code}`);
      refresh();
    } catch (e) {
      toast.error('Từ chối thất bại: ' + errMsg(e));
    } finally {
      setBusy(null);
    }
  }

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Đã sao chép');
    } catch {
      toast.error('Trình duyệt chặn sao chép');
    }
  }

  const pages = list ? Math.max(1, Math.ceil(list.total / list.limit)) : 1;
  const input = 'min-h-[44px] rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold focus:border-[#1ea3cf] focus:outline-none focus:ring-2 focus:ring-[#1ea3cf]/30';

  return (
    <div className="mx-auto max-w-[1440px]">
      <div className="mb-5">
        <div className="text-[13px] font-extrabold text-slate-500">Bán hàng</div>
        <h1 className="text-[28px] font-black leading-tight text-slate-900">Đơn hàng</h1>
        <p className="mt-1 max-w-[880px] text-sm font-semibold leading-relaxed text-slate-500">
          Phụ huynh bấm Mua → đơn chờ duyệt với nội dung chuyển khoản = mã kích hoạt. Đối chiếu tiền về (đúng số tiền, đúng nội dung) rồi bấm{' '}
          <b>Duyệt</b>: mã được kích hoạt cho tài khoản mua, học 1 tháng tính từ lúc duyệt (còn hạn thì cộng nối). Phụ huynh nhận email báo.
        </p>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm">
        <span className="font-extrabold text-slate-700">payOS:</span>
        {payos === null ? (
          <span className="text-slate-400">không rõ (backend chưa có API payOS)</span>
        ) : payos ? (
          <span className="font-bold text-emerald-600">đã cấu hình — tiền về là đơn tự duyệt</span>
        ) : (
          <span className="text-amber-600">chưa cấu hình (thêm PAYOS_CLIENT_ID / PAYOS_API_KEY / PAYOS_CHECKSUM_KEY vào .env của api-hoccungbe)</span>
        )}
        {payos && (
          <button onClick={confirmWebhook} className="ml-auto min-h-[40px] rounded-[10px] bg-slate-800 px-3 text-xs font-extrabold text-white hover:bg-slate-900">
            Đăng ký webhook với payOS
          </button>
        )}
      </div>

      <div className="mb-4 flex flex-wrap items-end gap-3 border-b border-slate-200">
        {TABS.map((t) => (
          <button
            key={t.value || 'all'}
            onClick={() => {
              setStatus(t.value);
              setPage(1);
            }}
            role="tab"
            aria-selected={status === t.value}
            className={`-mb-px min-h-[44px] border-b-[3px] px-3 text-sm font-extrabold ${status === t.value ? 'border-[#1ea3cf] text-[#0a5670]' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            {t.label}
            {t.value === 'pending' && list ? (
              <span className="ml-1.5 rounded-full bg-[#fff1e6] px-2 py-0.5 text-xs font-black text-[#a33f06]">{list.pending}</span>
            ) : null}
          </button>
        ))}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSearch(q.trim());
            setPage(1);
          }}
          className="mb-2 ml-auto flex gap-2"
        >
          <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Tìm đơn" type="search" placeholder="Dán nội dung CK, mã, email…" className={`${input} w-72`} />
          <button className="min-h-[44px] rounded-xl bg-[#1ea3cf] px-4 text-sm font-black text-white hover:bg-[#0f6f8f]">Tìm</button>
        </form>
      </div>

      <div className="overflow-hidden rounded-[18px] border border-slate-200 bg-white">
        {loadError ? (
          <div className="m-4 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {loadError}
            <button onClick={refresh} className="ml-3 font-bold underline">
              Thử lại
            </button>
          </div>
        ) : loading && !list ? (
          <p className="py-10 text-center text-slate-500">Đang tải…</p>
        ) : !list?.items.length ? (
          <p className="py-10 text-center text-slate-500">{status === 'pending' ? 'Không có đơn nào chờ duyệt.' : 'Chưa có đơn nào.'}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-sm">
              <thead className="border-b border-slate-200 bg-[#f7fafc] text-left text-xs font-extrabold uppercase tracking-[.04em] text-slate-500 [&_th]:px-4 [&_th]:py-3">
                <tr>
                  <th scope="col">Nội dung CK / mã kích hoạt</th>
                  <th scope="col">Phụ huynh</th>
                  <th scope="col">Gói</th>
                  <th scope="col" className="text-right">Số tiền</th>
                  <th scope="col">Trạng thái</th>
                  <th scope="col">Tạo lúc</th>
                  <th scope="col" className="text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {list.items.map((o) => (
                  <tr key={o.id} className="border-b border-[#e6edf3] align-top last:border-b-0 hover:bg-[#f7fbfd] [&>td]:px-4 [&>td]:py-3">
                    <td>
                      <button onClick={() => copy(o.code)} className="font-mono font-bold text-slate-800 hover:text-[#0a5670]" title="Sao chép mã">
                        {transferNote(o.code)}
                      </button>
                    </td>
                    <td className="pr-3">
                      <div className="font-extrabold text-slate-800">{o.userName || '—'}</div>
                      <div className="text-xs text-slate-500">{o.userEmail ?? `#${o.userId}`}</div>
                    </td>
                    <td className="max-w-64">
                      <div className="text-slate-700">{o.title}</div>
                      <div className="font-mono text-xs text-slate-400">{o.prefix}</div>
                    </td>
                    <td className="whitespace-nowrap text-right font-black text-slate-900">{vnd(o.amount)}</td>
                    <td>
                      <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold ${STATUS[o.status].cls}`}>{STATUS[o.status].label}</span>
                      {o.status === 'approved' && <div className="mt-1 text-xs text-slate-500">Học đến {fmtDay(o.expiresAt)}</div>}
                      {o.paidAt && (
                        <div className="mt-1 text-xs font-bold text-emerald-600">
                          Đã thanh toán qua payOS{o.payRef ? ` · ${o.payRef}` : ''}
                        </div>
                      )}
                      {o.adminNote && <div className="mt-1 max-w-48 text-xs text-slate-500">{o.adminNote}</div>}
                      {o.reviewedBy && <div className="text-[11px] text-slate-400">{o.reviewedBy} · {fmtDate(o.reviewedAt)}</div>}
                    </td>
                    <td className="whitespace-nowrap text-xs font-semibold text-slate-500">{fmtDate(o.createdAt)}</td>
                    <td className="whitespace-nowrap text-right">
                      {o.status === 'pending' && (
                        <div className="flex justify-end gap-2">
                          <button
                            disabled={busy === o.id}
                            onClick={() => approve(o)}
                            className="min-h-[40px] rounded-[10px] bg-[#1ea3cf] px-4 text-sm font-black text-white hover:bg-[#0f6f8f] disabled:opacity-50"
                          >
                            {busy === o.id ? '…' : 'Duyệt'}
                          </button>
                          <button
                            disabled={busy === o.id}
                            onClick={() => reject(o)}
                            className="min-h-[40px] rounded-[10px] px-3 text-sm font-extrabold text-red-600 ring-1 ring-red-200 hover:bg-red-50 disabled:opacity-50"
                          >
                            Từ chối
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {list && list.total > LIMIT && (
          <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600">
            <span>
              {list.total.toLocaleString('vi-VN')} đơn · trang {page}/{pages}
            </span>
            <div className="flex gap-2">
              <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="min-h-[40px] rounded-[10px] border border-slate-200 px-3 font-bold hover:bg-slate-50 disabled:opacity-40">
                ← Trước
              </button>
              <button disabled={page >= pages} onClick={() => setPage((p) => p + 1)} className="min-h-[40px] rounded-[10px] border border-slate-200 px-3 font-bold hover:bg-slate-50 disabled:opacity-40">
                Sau →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
