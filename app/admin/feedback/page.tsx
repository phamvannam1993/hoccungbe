'use client';

import { useEffect, useState } from 'react';
import { Trash2, Mail, MailOpen, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { apiFetch } from '../lib/api';
import PageHeader from '../components/PageHeader';

interface FeedbackItem {
  id: number;
  name: string;
  email: string;
  message: string;
  topic?: string;
  isRead: boolean;
  createdAt: string;
  replies?: { id: number; message: string; sentBy: string | null; createdAt: string }[];
}

interface FeedbackResponse {
  items: FeedbackItem[];
  total: number;
  page: number;
  totalPages: number;
  unread?: number;
}

const TOPIC_LABELS: Record<string, string> = {
  technical: 'Kỹ thuật',
  content: 'Nội dung',
  payment: 'Thanh toán',
  suggestion: 'Góp ý',
  other: 'Khác',
};

type Loc = 'unread' | 'read' | 'all';

function ago(s: string) {
  const m = Math.max(0, Math.round((Date.now() - new Date(s).getTime()) / 60000));
  if (m < 60) return `${m} phút trước`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} giờ trước`;
  return new Date(s).toLocaleDateString('vi-VN');
}

export default function FeedbackPage() {
  const [data, setData] = useState<FeedbackResponse | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loc, setLoc] = useState<Loc>('unread');
  const [selected, setSelected] = useState<number | null>(null);
  const [reply, setReply] = useState('');
  // Góp ý vừa mở trong tab Chưa đọc: vẫn giữ trong danh sách tới khi đổi tab.
  const [keep, setKeep] = useState<number[]>([]);
  const [sending, setSending] = useState(false);

  const load = async (p = page) => {
    setLoading(true);
    try {
      const res = await apiFetch<FeedbackResponse>(`/feedback?page=${p}&limit=50`);
      setData(res);
      setPage(p);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(1); }, []);

  const handleRead = async (id: number) => {
    await apiFetch(`/feedback/${id}/read`, { method: 'PATCH' });
    setData((prev) => prev ? {
      ...prev,
      items: prev.items.map((i) => i.id === id ? { ...i, isRead: true } : i),
    } : prev);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Xóa góp ý này?')) return;
    await apiFetch(`/feedback/${id}`, { method: 'DELETE' });
    setSelected(null);
    load(page);
  };

  const items = data?.items ?? [];
  const unreadCount = data?.unread ?? items.filter((i) => !i.isRead).length;
  const shown = items.filter((i) => (loc === 'all' ? true : loc === 'unread' ? !i.isRead || keep.includes(i.id) : i.isRead));
  const current = items.find((i) => i.id === selected) ?? shown[0] ?? null;
  const totalPages = data?.totalPages ?? 1;

  const sendReply = async (it: FeedbackItem) => {
    const message = reply.trim();
    if (!message) return;
    if (!confirm(`Gửi thư trả lời tới ${it.email}?`)) return;
    setSending(true);
    try {
      const r = await apiFetch<NonNullable<FeedbackItem['replies']>[number]>(`/feedback/${it.id}/reply`, {
        method: 'POST',
        body: JSON.stringify({ message }),
      });
      setData((prev) =>
        prev
          ? { ...prev, items: prev.items.map((i) => (i.id === it.id ? { ...i, isRead: true, replies: [...(i.replies ?? []), r] } : i)) }
          : prev,
      );
      setReply('');
      toast.success(`Đã gửi trả lời tới ${it.email}`);
    } catch (e) {
      let msg = e instanceof Error ? e.message : '';
      try {
        msg = JSON.parse(msg).message ?? msg;
      } catch {}
      toast.error(`Chưa gửi được: ${msg || 'lỗi không rõ'}`);
    } finally {
      setSending(false);
    }
  };

  const mailto = (it: FeedbackItem) =>
    `mailto:${it.email}?subject=${encodeURIComponent('Bé Hay Học trả lời góp ý của bố mẹ')}&body=${encodeURIComponent(
      `${reply || 'Cảm ơn bố mẹ đã góp ý cho Bé Hay Học.'}\n\n— Góp ý của bố mẹ (${new Date(it.createdAt).toLocaleString('vi-VN')}):\n${it.message}`,
    )}`;

  const tabs: { v: Loc; label: string }[] = [
    { v: 'unread', label: `Chưa đọc · ${unreadCount}` },
    { v: 'read', label: 'Đã đọc' },
    { v: 'all', label: 'Tất cả' },
  ];

  return (
    <div className="mx-auto max-w-[1280px] space-y-5">
      <PageHeader
        title="Góp ý"
        subtitle={unreadCount > 0 ? `${unreadCount} góp ý chưa đọc` : 'Đã đọc hết'}
        actions={
          <button
            type="button"
            onClick={() => load(page)}
            disabled={loading}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-extrabold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
            Làm mới
          </button>
        }
      />

      {loading && !data ? (
        <div className="flex h-48 items-center justify-center font-bold text-slate-400">Đang tải...</div>
      ) : (
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <section aria-label="Danh sách góp ý" className="overflow-hidden rounded-[18px] border border-slate-200 bg-white">
            <div role="tablist" className="flex gap-1 border-b border-slate-200 p-2">
              {tabs.map((t) => (
                <button
                  key={t.v}
                  type="button"
                  role="tab"
                  aria-selected={loc === t.v}
                  onClick={() => { setLoc(t.v); setSelected(null); setKeep([]); }}
                  className={`min-h-[40px] rounded-[10px] px-3 text-sm font-extrabold ${loc === t.v ? 'bg-[#e3f3fa] text-[#0a5670]' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            {shown.length === 0 ? (
              <div className="flex h-40 flex-col items-center justify-center gap-2 text-slate-400">
                <Mail size={32} className="opacity-50" />
                <p className="text-sm font-bold">Không có góp ý nào ở đây</p>
              </div>
            ) : (
              <ul className="max-h-[640px] divide-y divide-slate-100 overflow-y-auto">
                {shown.map((it) => {
                  const on = current?.id === it.id;
                  return (
                    <li key={it.id}>
                      <button
                        type="button"
                        onClick={() => { setSelected(it.id); setReply(''); if (!it.isRead) { setKeep((k) => [...k, it.id]); handleRead(it.id); } }}
                        className={`flex w-full flex-col gap-1 px-4 py-3 text-left ${on ? 'bg-[#eef6fa]' : 'hover:bg-slate-50'}`}
                      >
                        <span className="flex items-center justify-between gap-2">
                          <span className={`text-xs font-black uppercase tracking-[.04em] ${it.topic === 'technical' || it.topic === 'content' ? 'text-[#a33f06]' : 'text-[#0a5670]'}`}>
                            {TOPIC_LABELS[it.topic ?? ''] ?? 'Góp ý'}
                          </span>
                          <span className="text-xs font-semibold text-slate-400">{ago(it.createdAt)}</span>
                        </span>
                        <span className={`line-clamp-2 text-sm ${it.isRead ? 'font-semibold text-slate-600' : 'font-extrabold text-slate-900'}`}>{it.message}</span>
                        <span className="text-xs font-semibold text-slate-500">{it.name} · {it.email}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
            {totalPages > 1 && (
              <div className="flex items-center justify-between border-t border-slate-200 px-4 py-2 text-sm font-bold text-slate-500">
                <span>Trang {page} / {totalPages}</span>
                <span className="flex gap-1">
                  <button type="button" disabled={page <= 1} onClick={() => load(page - 1)} className="h-10 w-10 rounded-xl hover:bg-slate-100 disabled:opacity-30" aria-label="Trang trước">‹</button>
                  <button type="button" disabled={page >= totalPages} onClick={() => load(page + 1)} className="h-10 w-10 rounded-xl hover:bg-slate-100 disabled:opacity-30" aria-label="Trang sau">›</button>
                </span>
              </div>
            )}
          </section>

          <section aria-label="Nội dung góp ý" className="rounded-[18px] border border-slate-200 bg-white p-6">
            {!current ? (
              <p className="py-16 text-center font-bold text-slate-400">Chọn một góp ý để xem.</p>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="rounded-full bg-[#fff1e6] px-2.5 py-1 text-xs font-black text-[#a33f06]">
                      {TOPIC_LABELS[current.topic ?? ''] ?? 'Góp ý'}
                    </span>
                    <h2 className="mt-2 text-xl font-black text-slate-900">{current.name}</h2>
                    <div className="text-sm font-semibold text-slate-500">
                      {current.email} · {new Date(current.createdAt).toLocaleString('vi-VN')}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(current.id)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3 text-sm font-extrabold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={16} /> Xóa
                  </button>
                </div>
                <div className="whitespace-pre-wrap rounded-xl bg-[#f7fafc] p-4 text-[15px] leading-relaxed text-slate-800">{current.message}</div>
                {current.replies?.map((r) => (
                  <div key={r.id} className="rounded-xl border border-[#cdeaf6] bg-[#eef6fa] p-4">
                    <div className="text-xs font-black uppercase tracking-[.04em] text-[#0a5670]">
                      Đã trả lời · {r.sentBy ?? 'Admin'} · {new Date(r.createdAt).toLocaleString('vi-VN')}
                    </div>
                    <div className="mt-1 whitespace-pre-wrap text-sm font-semibold text-slate-700">{r.message}</div>
                  </div>
                ))}
                <label className="flex flex-col gap-1.5 text-sm font-extrabold text-slate-700">
                  Trả lời phụ huynh (gửi email tới {current.email})
                  <textarea
                    rows={4}
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    placeholder="Cảm ơn bố mẹ đã báo, Bé Hay Học đã sửa…"
                    className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#1ea3cf] focus:outline-none focus:ring-2 focus:ring-[#1ea3cf]/30"
                  />
                </label>
                <div className="flex flex-wrap justify-end gap-2">
                  {!current.isRead && (
                    <button
                      type="button"
                      onClick={() => handleRead(current.id)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-extrabold text-slate-700 hover:bg-slate-50"
                    >
                      <MailOpen size={16} /> Đánh dấu đã đọc
                    </button>
                  )}
                  <a
                    href={mailto(current)}
                    onClick={() => { if (!current.isRead) handleRead(current.id); }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3 text-sm font-extrabold text-[#0f6f8f] hover:bg-[#eef6fa]"
                  >
                    Mở bằng ứng dụng email
                  </a>
                  <button
                    type="button"
                    disabled={sending || !reply.trim()}
                    onClick={() => sendReply(current)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#ffc93c] px-4 text-sm font-black text-[#4a2e00] hover:bg-[#ffbf1f] disabled:opacity-50"
                  >
                    <Mail size={16} /> {sending ? 'Đang gửi…' : 'Gửi trả lời'}
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
