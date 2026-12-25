'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, ChevronDown, LogOut, Menu, Plus, X } from 'lucide-react';
import { apiFetch } from '../lib/api';
import TimKiem from './TimKiem';

type NavItem = { href: string; label: string; badge?: 'orders' | 'feedback' };
type NavGroup = { title: string; items: NavItem[] };

// Gom các trang quản trị thành 7 nhóm theo công việc (bản vẽ "Giao diện trang admin").
// Trang nào trước đây có trên menu vẫn có ở đây.
const NAV: NavGroup[] = [
  { title: '', items: [{ href: '/admin/dashboard', label: 'Tổng quan' }] },
  {
    title: 'Phụ huynh & bé',
    items: [
      { href: '/admin/users', label: 'Người dùng' },
      { href: '/admin/children', label: 'Hoạt động của bé' },
      { href: '/admin/dang-dung', label: 'Thống kê đang dùng' },
      { href: '/admin/progress', label: 'Tiến độ học' },
      { href: '/admin/rewards', label: 'Phần thưởng' },
      { href: '/admin/feedback', label: 'Góp ý', badge: 'feedback' },
    ],
  },
  {
    title: 'Bán hàng',
    items: [
      { href: '/admin/don-hang-iq', label: 'Đơn hàng', badge: 'orders' },
      { href: '/admin/ma-kich-hoat', label: 'Mã kích hoạt' },
      { href: '/admin/subscriptions', label: 'Gói đăng ký' },
    ],
  },
  {
    title: 'Nội dung học',
    items: [
      { href: '/admin/courses', label: 'Khóa học' },
      { href: '/admin/volumes', label: 'Tập' },
      { href: '/admin/topics', label: 'Chủ đề' },
      { href: '/admin/lessons', label: 'Bài học' },
      { href: '/admin/quizzes', label: 'Câu hỏi' },
      { href: '/admin/exams', label: 'Đề thi' },
      { href: '/admin/de-sach', label: 'Đề sách TV1 cuối kì 1' },
    ],
  },
  {
    title: 'Trò chơi',
    items: [
      { href: '/admin/games', label: 'Trò chơi (Quiz)' },
      { href: '/admin/mini-games', label: 'Mini game' },
      { href: '/admin/games/puzzles', label: 'Puzzle' },
      { href: '/admin/games/leaderboard', label: 'Bảng xếp hạng' },
      { href: '/admin/games/progress', label: 'Tiến độ game' },
    ],
  },
  {
    title: 'Kho tư liệu',
    items: [
      { href: '/admin/documents', label: 'Tài liệu' },
      { href: '/admin/media', label: 'Media' },
      { href: '/admin/audio-library', label: 'Âm thanh' },
      { href: '/admin/vocabulary', label: 'Từ vựng tiếng Anh' },
      { href: '/admin/audio-tu-vung', label: 'Giọng đọc từ vựng' },
      { href: '/admin/audio-iq', label: 'Giọng đọc Toán IQ' },
      { href: '/admin/am-van', label: 'Ảnh vòng tròn âm vần' },
      { href: '/admin/phonics-images', label: 'Ảnh Phonics' },
      { href: '/admin/iq-icons', label: 'Icon Toán IQ' },
      { href: '/admin/iq-emoji', label: 'Emoji Toán IQ' },
      { href: '/admin/anh-cu-ve', label: 'Ảnh cũ / ảnh vẽ' },
    ],
  },
  {
    title: 'Website',
    items: [
      { href: '/admin/articles', label: 'Bài viết' },
      { href: '/admin/categories', label: 'Danh mục' },
      { href: '/admin/seo-descriptions', label: 'Mô tả SEO' },
      { href: '/admin/he-thong', label: 'Kỹ năng · Huy hiệu · Nhiệm vụ' },
      { href: '/admin/cai-dat', label: 'Cài đặt bán hàng · quảng cáo' },
    ],
  },
];

const ALL_HREFS = NAV.flatMap((g) => g.items.map((i) => i.href));
const CLOSED_KEY = 'bhh_admin_nav_closed';

/** Mục menu khớp dài nhất, để /admin/games/puzzles không sáng luôn cả /admin/games. */
function activeHref(pathname: string) {
  return ALL_HREFS.filter((h) => pathname === h || pathname.startsWith(h + '/')).sort((a, b) => b.length - a.length)[0];
}

/** Số đơn chờ duyệt và góp ý chưa đọc, hiện cạnh mục menu. Lỗi thì thôi không hiện. */
export function useAdminCounts(enabled: boolean) {
  const [counts, setCounts] = useState<{ orders: number; feedback: number }>({ orders: 0, feedback: 0 });
  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    const load = () => {
      Promise.allSettled([
        apiFetch<{ pending: number }>('/iq-orders?status=pending&limit=1'),
        apiFetch<{ items: { isRead: boolean }[]; unread?: number }>('/feedback?page=1&limit=50'),
      ]).then(([o, f]) => {
        if (!alive) return;
        setCounts({
          orders: o.status === 'fulfilled' ? o.value.pending ?? 0 : 0,
          feedback: f.status === 'fulfilled' ? f.value.unread ?? (f.value.items ?? []).filter((x) => !x.isRead).length : 0,
        });
      });
    };
    load();
    const t = setInterval(load, 60_000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, [enabled]);
  return counts;
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [checked, setChecked] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Menu chỉ hiện sau khi kiểm tra token (lần render đầu luôn là vòng quay), nên đọc localStorage ở đây không lệch hydrate.
  const [closed, setClosed] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      return JSON.parse(localStorage.getItem(CLOSED_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const isLoginPage = pathname === '/admin/login';
  const counts = useAdminCounts(checked && !isLoginPage);
  const current = useMemo(() => activeHref(pathname), [pathname]);

  useEffect(() => {
    if (isLoginPage) {
      setChecked(true);
      return;
    }
    const token = localStorage.getItem('bhh_admin_token');
    if (!token) {
      router.replace('/admin/login');
    } else {
      setChecked(true);
    }
  }, [router, isLoginPage]);

  const toggleGroup = (title: string) => {
    setClosed((prev) => {
      const next = prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title];
      localStorage.setItem(CLOSED_KEY, JSON.stringify(next));
      return next;
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('bhh_admin_token');
    router.replace('/admin/login');
  };

  const font = { fontFamily: 'var(--font-nunito), Nunito, system-ui, sans-serif' };

  if (!checked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#eef6fa]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#1ea3cf] border-t-transparent" />
      </div>
    );
  }

  if (isLoginPage) {
    return <div style={font}>{children}</div>;
  }

  return (
    <div className="flex min-h-screen bg-[#eef6fa] text-[#13323f]" style={font}>
      {sidebarOpen && (
        <div className="fixed inset-0 z-20 bg-slate-900/40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside
        className={`fixed left-0 top-0 z-30 flex h-full w-[260px] flex-col bg-[#0f6f8f] text-white transition-transform duration-300 lg:sticky lg:z-auto lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 pb-3 pt-5">
          <Link href="/admin/dashboard" className="flex items-center gap-2.5" onClick={() => setSidebarOpen(false)}>
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-[#0f6f8f] shadow-sm">
              <BookOpen size={20} strokeWidth={2.4} />
            </span>
            <span>
              <span className="block text-[18px] font-black leading-tight text-white">Bé Hay Học</span>
              <span className="block text-xs font-bold text-[#cfe9f3]">Quản trị</span>
            </span>
          </Link>
          <button
            type="button"
            aria-label="Đóng menu"
            className="grid h-11 w-11 place-items-center rounded-xl text-[#cfe9f3] hover:bg-white/10 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav aria-label="Menu quản trị" className="admin-nav flex-1 overflow-y-auto px-3 pb-4">
          {NAV.map((g) => {
            const hasActive = g.items.some((i) => i.href === current);
            const open = !g.title || hasActive || !closed.includes(g.title);
            return (
              <div key={g.title || 'top'} className="mt-3 first:mt-1">
                {g.title && (
                  <button
                    type="button"
                    onClick={() => toggleGroup(g.title)}
                    aria-expanded={open}
                    className="flex min-h-[32px] w-full items-center justify-between rounded-lg px-3 text-[11px] font-black uppercase tracking-[.08em] text-[#9fd3e6] hover:text-white"
                  >
                    {g.title}
                    <ChevronDown size={14} className={`transition-transform ${open ? '' : '-rotate-90'}`} />
                  </button>
                )}
                {open &&
                  g.items.map((it) => {
                    const active = it.href === current;
                    const n = it.badge ? counts[it.badge] : 0;
                    return (
                      <Link
                        key={it.href}
                        href={it.href}
                        onClick={() => setSidebarOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex min-h-[38px] items-center justify-between gap-2 rounded-[10px] px-3 text-sm font-bold transition-colors ${
                          active ? 'bg-[#1ea3cf] font-extrabold text-white shadow-sm' : 'text-[#e3f3fa] hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <span className="truncate">{it.label}</span>
                        {n > 0 && (
                          <span className="shrink-0 rounded-full bg-[#ffc93c] px-2 py-0.5 text-xs font-black text-[#4a2e00]">
                            {it.badge === 'orders' ? `${n} chờ duyệt` : `${n} mới`}
                          </span>
                        )}
                      </Link>
                    );
                  })}
              </div>
            );
          })}
        </nav>

        <div className="border-t border-white/15 px-3 py-3">
          <button
            type="button"
            onClick={handleLogout}
            className="flex min-h-[44px] w-full items-center gap-3 rounded-[10px] px-3 text-sm font-bold text-[#cfe9f3] hover:bg-white/10 hover:text-white"
          >
            <LogOut size={18} />
            Đăng xuất
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-[#d6e7ef] bg-white/90 px-4 py-2.5 backdrop-blur lg:px-8">
          <button
            type="button"
            aria-label="Mở menu"
            onClick={() => setSidebarOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-xl text-slate-600 hover:bg-slate-100 lg:hidden"
          >
            <Menu size={22} />
          </button>
          <div className="min-w-0 flex-1">
            <TimKiem />
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/ma-kich-hoat"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#ffc93c] px-4 text-sm font-black text-[#4a2e00] hover:bg-[#ffbf1f]"
            >
              <Plus size={16} strokeWidth={3} />
              <span className="hidden sm:inline">Tạo mã kích hoạt</span>
              <span className="sm:hidden">Mã</span>
            </Link>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#e3f3fa] text-sm font-black text-[#0a5670]" aria-label="Admin">
              A
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1400px] flex-1 overflow-auto px-4 py-7 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
