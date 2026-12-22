'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { apiFetch } from '../lib/api';

type KetQua = {
  users: { id: number; fullName: string; email: string; phone?: string | null }[];
  orders: { id: number; code: string; userEmail: string | null; userName: string | null; title: string; status: string }[];
  lessons: { id: number; title: string; slug: string }[];
  articles: { id: number; title: string; slug: string }[];
};
type Dong = { nhom: string; href: string; chinh: string; phu: string };

const TRANG_THAI: Record<string, string> = { pending: 'Chờ duyệt', approved: 'Đã duyệt', rejected: 'Từ chối', cancelled: 'Đã hủy' };

/** Ô tìm kiếm chung trên thanh trên cùng: phụ huynh, đơn hàng, bài học, bài viết (API GET /admin/search). */
export default function TimKiem() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const [kq, setKq] = useState<KetQua | null>(null);
  const [mo, setMo] = useState(false);
  const [chon, setChon] = useState(0);
  const [dang, setDang] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const hop = useRef<HTMLDivElement>(null);

  // ⌘K / Ctrl+K để vào ô tìm
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        input.current?.focus();
        setMo(true);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (hop.current && !hop.current.contains(e.target as Node)) setMo(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClick);
    };
  }, []);

  useEffect(() => {
    const t = q.trim();
    if (t.length < 2) return;
    let alive = true;
    const id = setTimeout(() => {
      setDang(true);
      apiFetch<KetQua>(`/admin/search?q=${encodeURIComponent(t)}`)
        .then((r) => alive && (setKq(r), setChon(0)))
        .catch(() => alive && setKq(null))
        .finally(() => alive && setDang(false));
    }, 250);
    return () => {
      alive = false;
      clearTimeout(id);
    };
  }, [q]);

  const dong = useMemo<Dong[]>(() => {
    if (!kq || q.trim().length < 2) return [];
    return [
      ...kq.users.map((u) => ({ nhom: 'Phụ huynh', href: `/admin/users/${u.id}`, chinh: u.fullName || u.email, phu: [u.email, u.phone].filter(Boolean).join(' · ') })),
      ...kq.orders.map((o) => ({
        nhom: 'Đơn hàng',
        href: `/admin/don-hang-iq?q=${encodeURIComponent(o.code)}`,
        chinh: `${o.code} · ${o.title}`,
        phu: `${o.userName || o.userEmail || '—'} · ${TRANG_THAI[o.status] ?? o.status}`,
      })),
      ...kq.lessons.map((l) => ({ nhom: 'Bài học', href: `/admin/lessons/${l.id}`, chinh: l.title, phu: l.slug })),
      ...kq.articles.map((a) => ({ nhom: 'Bài viết', href: `/admin/articles/${a.id}`, chinh: a.title, phu: a.slug })),
    ];
  }, [kq, q]);

  const di = (d: Dong) => {
    setMo(false);
    setQ('');
    setKq(null);
    router.push(d.href);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setMo(false);
      input.current?.blur();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setChon((c) => Math.min(c + 1, dong.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setChon((c) => Math.max(c - 1, 0));
    } else if (e.key === 'Enter' && dong[chon]) {
      e.preventDefault();
      di(dong[chon]);
    }
  };

  const hien = mo && q.trim().length >= 2;

  return (
    <div ref={hop} className="relative w-full max-w-[460px]">
      <label className="flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-[#f7fafc] px-3 focus-within:border-[#1ea3cf] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#1ea3cf]/25">
        <Search size={18} className="shrink-0 text-slate-500" aria-hidden />
        <span className="sr-only">Tìm kiếm</span>
        <input
          ref={input}
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setMo(true);
          }}
          onFocus={() => setMo(true)}
          onKeyDown={onKeyDown}
          placeholder="Tìm phụ huynh, mã đơn, bài học…"
          role="combobox"
          aria-expanded={hien}
          aria-controls="tim-kiem-ket-qua"
          aria-activedescendant={hien && dong[chon] ? `tk-${chon}` : undefined}
          className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400"
        />
        <kbd className="hidden rounded-md border border-slate-200 bg-white px-1.5 text-[11px] font-bold text-slate-500 md:inline">⌘K</kbd>
      </label>

      {hien && (
        <div id="tim-kiem-ket-qua" role="listbox" className="absolute left-0 right-0 top-[calc(100%+6px)] z-40 max-h-[70vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white py-2 shadow-lg">
          {dang && !dong.length ? (
            <p className="px-4 py-3 text-sm font-bold text-slate-400">Đang tìm…</p>
          ) : !dong.length ? (
            <p className="px-4 py-3 text-sm font-bold text-slate-400">Không thấy kết quả cho “{q.trim()}”.</p>
          ) : (
            dong.map((d, i) => (
              <div key={d.href + i}>
                {(i === 0 || dong[i - 1].nhom !== d.nhom) && (
                  <div className="px-4 pb-1 pt-2 text-[11px] font-black uppercase tracking-[.08em] text-slate-500">{d.nhom}</div>
                )}
                <button
                  id={`tk-${i}`}
                  type="button"
                  role="option"
                  aria-selected={i === chon}
                  onMouseEnter={() => setChon(i)}
                  onClick={() => di(d)}
                  className={`flex w-full flex-col px-4 py-2 text-left ${i === chon ? 'bg-[#eef6fa]' : ''}`}
                >
                  <span className="truncate text-sm font-extrabold text-slate-900">{d.chinh}</span>
                  <span className="truncate text-xs font-semibold text-slate-500">{d.phu}</span>
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
