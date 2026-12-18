'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { apiFetch } from '../lib/api';

type Order = {
  id: number;
  code: string;
  userId: number;
  userEmail: string | null;
  userName: string | null;
  title: string;
  amount: number;
  status: 'pending' | 'approved' | 'rejected' | 'cancelled';
  expiresAt: string | null;
  reviewedAt: string | null;
  paidAt?: string | null;
  createdAt: string;
};
type OrderList = { items: Order[]; total: number; pending: number };
type Feedback = { id: number; name: string; message: string; topic?: string; isRead: boolean; createdAt: string };
type Countable = { data?: unknown[]; total?: number; items?: unknown[] } | unknown[];

const RANGES = [
  { days: 7, label: '7 ngày' },
  { days: 30, label: '30 ngày' },
];
const TOPIC: Record<string, string> = {
  technical: 'Báo lỗi kỹ thuật',
  content: 'Báo lỗi nội dung',
  payment: 'Thanh toán',
  suggestion: 'Đề xuất',
  other: 'Khác',
};

const vnd = (n: number) => `${n.toLocaleString('vi-VN')}đ`;
const transferNote = (code: string) => code.replace(/-/g, ' ');

function ago(s: string) {
  const m = Math.max(0, Math.round((Date.now() - new Date(s).getTime()) / 60000));
  if (m < 60) return `${m} phút trước`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} giờ trước`;
  const d = Math.round(h / 24);
  return d === 1 ? 'hôm qua' : `${d} ngày trước`;
}

function count(v: Countable | undefined) {
  if (!v) return null;
  if (Array.isArray(v)) return v.length;
  if (typeof v.total === 'number') return v.total;
  if (Array.isArray(v.data)) return v.data.length;
  if (Array.isArray(v.items)) return v.items.length;
  return null;
}

function errMsg(e: unknown) {
  if (!(e instanceof Error)) return '';
  try {
    const j = JSON.parse(e.message);
    return Array.isArray(j.message) ? j.message.join(', ') : j.message || e.message;
  } catch {
    return e.message;
  }
}

const card = 'rounded-[18px] border border-slate-200 bg-white';

export default function DashboardPage() {
  const [pending, setPending] = useState<OrderList | null>(null);
  const [approved, setApproved] = useState<Order[]>([]);
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [unreadTotal, setUnreadTotal] = useState<number | null>(null);
  const [totals, setTotals] = useState<{ users: number | null; children: number | null }>({ users: null, children: null });
  const [days, setDays] = useState(7);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<number | null>(null);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let alive = true;
    Promise.allSettled([
      apiFetch<OrderList>('/iq-orders?status=pending&limit=5'),
      apiFetch<OrderList>('/iq-orders?status=approved&limit=200'),
      apiFetch<{ items: Feedback[]; unread?: number }>('/feedback?page=1&limit=50'),
      apiFetch<Countable>('/users?page=1&limit=1'),
      apiFetch<Countable>('/children?page=1&limit=1'),
    ]).then(([p, a, f, u, c]) => {
      if (!alive) return;
      setPending(p.status === 'fulfilled' ? p.value : null);
      setApproved(a.status === 'fulfilled' ? a.value.items ?? [] : []);
      setFeedback(f.status === 'fulfilled' ? f.value.items ?? [] : []);
      setUnreadTotal(f.status === 'fulfilled' ? f.value.unread ?? null : null);
      setTotals({
        users: u.status === 'fulfilled' ? count(u.value) : null,
        children: c.status === 'fulfilled' ? count(c.value) : null,
      });
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [reload]);

  const stats = useMemo(() => {
    const since = Date.now() - days * 86400000;
    const before = since - days * 86400000;
    const at = (o: Order) => new Date(o.reviewedAt ?? o.paidAt ?? o.createdAt).getTime();
    const now = approved.filter((o) => at(o) >= since);
    const prev = approved.filter((o) => at(o) >= before && at(o) < since);
    const sum = (l: Order[]) => l.reduce((s, o) => s + (o.amount || 0), 0);
    const revenue = sum(now);
    const prevRevenue = sum(prev);
    const change = prevRevenue > 0 ? Math.round(((revenue - prevRevenue) / prevRevenue) * 100) : null;
    return { revenue, change, orders: now.length };
  }, [approved, days]);

  const unread = feedback.filter((f) => !f.isRead);
  const unreadCount = unreadTotal ?? unread.length;
  const bugReports = unread.filter((f) => f.topic === 'technical' || f.topic === 'content').length;
  const pendingCount = pending?.pending ?? 0;
  const oldest = pending?.items?.length ? pending.items[pending.items.length - 1] : null;
  const todo = (pendingCount > 0 ? 1 : 0) + (unreadCount > 0 ? 1 : 0);
  const todayRaw = new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' });
  const today = todayRaw.charAt(0).toUpperCase() + todayRaw.slice(1);

  const approve = useCallback(async (o: Order) => {
    if (!confirm(`Đã nhận đủ ${vnd(o.amount)} với nội dung "${transferNote(o.code)}"?\n\nDuyệt xong mã được kích hoạt cho ${o.userEmail ?? `tài khoản #${o.userId}`}, học 1 tháng tính từ bây giờ.`)) return;
    setBusy(o.id);
    try {
      const r = await apiFetch<Order>(`/iq-orders/${o.id}/approve`, { method: 'POST', body: JSON.stringify({}) });
      toast.success(`Đã duyệt ${o.code}${r.expiresAt ? ` — học đến ${new Date(r.expiresAt).toLocaleDateString('vi-VN')}` : ''}`);
    } catch (e) {
      toast.error('Duyệt thất bại: ' + errMsg(e));
    } finally {
      setBusy(null);
      setReload((n) => n + 1);
    }
  }, []);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#1ea3cf] border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-[1280px] flex-col gap-5">
      <section className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-black leading-tight text-slate-900">
            {todo > 0 ? `Hôm nay có ${todo} việc cần xử lý` : 'Hôm nay chưa có việc cần xử lý'}
          </h1>
          <p className="mt-1 text-sm font-semibold text-slate-500">{today}</p>
        </div>
        <div role="group" aria-label="Khoảng thời gian" className="flex gap-1 rounded-xl bg-white p-1 ring-1 ring-slate-200">
          {RANGES.map((r) => (
            <button
              key={r.days}
              type="button"
              aria-pressed={days === r.days}
              onClick={() => setDays(r.days)}
              className={`min-h-[40px] rounded-[10px] px-4 text-sm font-extrabold ${days === r.days ? 'bg-[#1ea3cf] text-white' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </section>

      <section aria-label="Việc cần làm" className="grid gap-3 md:grid-cols-3">
        <Link href="/admin/don-hang-iq" className={`${card} flex flex-col gap-1 p-5 hover:border-[#9fd6ea]`}>
          <span className="text-xs font-black tracking-[.06em] text-[#a33f06]">ĐƠN CHỜ DUYỆT</span>
          <span className="text-[26px] font-black">{pendingCount} đơn</span>
          <span className="text-sm font-bold text-slate-500">
            {oldest ? `Cũ nhất ${ago(oldest.createdAt)} · Duyệt ngay →` : 'Không có đơn nào đang chờ'}
          </span>
        </Link>
        <Link href="/admin/feedback" className={`${card} flex flex-col gap-1 p-5 hover:border-[#9fd6ea]`}>
          <span className="text-xs font-black tracking-[.06em] text-[#0a5670]">GÓP Ý CHƯA ĐỌC</span>
          <span className="text-[26px] font-black">{unreadCount} góp ý</span>
          <span className="text-sm font-bold text-slate-500">
            {unreadCount ? `${bugReports} báo lỗi · Xem →` : 'Đã đọc hết'}
          </span>
        </Link>
        <Link href="/admin/ma-kich-hoat" className={`${card} flex flex-col gap-1 p-5 hover:border-[#9fd6ea]`}>
          <span className="text-xs font-black tracking-[.06em] text-slate-500">MÃ KÍCH HOẠT</span>
          <span className="text-[26px] font-black">Tạo mã</span>
          <span className="text-sm font-bold text-slate-500">Cho phụ huynh mua qua Zalo →</span>
        </Link>
      </section>

      <section aria-label="Số liệu" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className={`${card} p-5`}>
          <div className="text-[13px] font-extrabold text-slate-500">Doanh thu {days} ngày</div>
          <div className="mt-1 text-[26px] font-black">{vnd(stats.revenue)}</div>
          <div className={`text-sm font-bold ${stats.change == null ? 'text-slate-400' : stats.change >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
            {stats.change == null ? 'Kỳ trước chưa có doanh thu' : `${stats.change >= 0 ? '▲' : '▼'} ${Math.abs(stats.change)}% so với kỳ trước`}
          </div>
        </div>
        <div className={`${card} p-5`}>
          <div className="text-[13px] font-extrabold text-slate-500">Đơn đã duyệt {days} ngày</div>
          <div className="mt-1 text-[26px] font-black">{stats.orders}</div>
          <div className="text-sm font-bold text-slate-400">Đơn Toán IQ, gói in</div>
        </div>
        <div className={`${card} p-5`}>
          <div className="text-[13px] font-extrabold text-slate-500">Phụ huynh</div>
          <div className="mt-1 text-[26px] font-black">{totals.users?.toLocaleString('vi-VN') ?? '—'}</div>
          <div className="text-sm font-bold text-slate-400">Tổng tài khoản</div>
        </div>
        <div className={`${card} p-5`}>
          <div className="text-[13px] font-extrabold text-slate-500">Trẻ em</div>
          <div className="mt-1 text-[26px] font-black">{totals.children?.toLocaleString('vi-VN') ?? '—'}</div>
          <div className="text-sm font-bold text-slate-400">Hồ sơ bé đã tạo</div>
        </div>
      </section>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        <section className={`${card} overflow-hidden`}>
          <div className="flex items-center justify-between px-5 py-4">
            <h2 className="text-lg font-black">Đơn chờ duyệt</h2>
            <Link href="/admin/don-hang-iq" className="text-sm font-extrabold text-[#0f6f8f] hover:text-[#0a5670]">
              Tất cả đơn hàng →
            </Link>
          </div>
          {pending?.items?.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-y border-slate-200 bg-[#f7fafc] text-left text-xs font-extrabold uppercase tracking-[.04em] text-slate-500">
                    <th scope="col" className="w-[18%] px-4 py-3">Mã đơn</th>
                    <th scope="col" className="w-[30%] px-4 py-3">Phụ huynh</th>
                    <th scope="col" className="w-[26%] px-4 py-3">Gói</th>
                    <th scope="col" className="w-[12%] px-4 py-3 text-right">Số tiền</th>
                    <th scope="col" className="w-[14%] px-4 py-3">Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {pending.items.map((o) => (
                    <tr key={o.id} className="border-b border-[#e6edf3] last:border-b-0">
                      <th scope="row" className="px-4 py-3 text-left font-mono text-[13px] font-bold">{o.code}</th>
                      <td className="px-4 py-3">
                        <div className="font-extrabold">{o.userName || `Tài khoản #${o.userId}`}</div>
                        <div className="text-xs font-semibold text-slate-500">
                          {o.userEmail ?? '—'} · {ago(o.createdAt)}
                        </div>
                      </td>
                      <td className="px-4 py-3">{o.title}</td>
                      <td className="px-4 py-3 text-right font-extrabold">{vnd(o.amount)}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            disabled={busy === o.id}
                            onClick={() => approve(o)}
                            className="min-h-[40px] rounded-[10px] bg-[#1ea3cf] px-3 text-sm font-black text-white hover:bg-[#0f6f8f] disabled:opacity-50"
                          >
                            Duyệt
                          </button>
                          <Link
                            href="/admin/don-hang-iq"
                            className="inline-flex min-h-[40px] items-center rounded-[10px] px-3 text-sm font-extrabold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
                          >
                            Xem
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="border-t border-slate-100 px-5 py-10 text-center font-bold text-slate-400">Không có đơn nào chờ duyệt.</p>
          )}
        </section>

        <section className={`${card} p-5`}>
          <h2 className="text-lg font-black">Góp ý chưa đọc</h2>
          <div className="mt-3 flex flex-col gap-3">
            {unread.slice(0, 3).map((f) => (
              <div key={f.id} className="rounded-xl bg-[#f7fafc] p-3">
                <div className="text-xs font-black uppercase tracking-[.04em] text-[#0a5670]">
                  {TOPIC[f.topic ?? ''] ?? 'Góp ý'} · {ago(f.createdAt)}
                </div>
                <div className="mt-1 line-clamp-2 text-sm font-semibold text-slate-700">{f.message}</div>
              </div>
            ))}
            {!unread.length && <p className="py-4 text-sm font-bold text-slate-400">Không có góp ý mới.</p>}
            <Link href="/admin/feedback" className="text-sm font-extrabold text-[#0f6f8f] hover:text-[#0a5670]">
              Xem tất cả góp ý →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
