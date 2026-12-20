'use client';
import { toast } from 'sonner';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Eye, KeyRound, Lock, Search, Unlock } from 'lucide-react';
import DataTable from '../components/DataTable';
import Pagination from '../components/Pagination';
import PageHeader from '../components/PageHeader';
import Badge, { statusBadge } from '../components/Badge';
import { apiFetch } from '../lib/api';
import { ChonMuc, DongTaiKhoan, NhanMuc, Trang, docLoc, ghiLoc, gio, loiApi, o, truoc } from '../lib/hoat-dong';

const LIMIT = 20;
const ngay = (iso: string) => (iso ? new Date(iso).toLocaleDateString('vi-VN') : '—');

const nut =
  'inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg disabled:opacity-40';

/** Tài khoản đăng nhập: ai đang dùng, đăng nhập lần cuối, khoá / mở khoá, gửi link đặt lại mật khẩu. */
export default function UsersPage() {
  // AdminShell chỉ dựng trang sau khi kiểm token (phía máy), nên đọc bộ lọc từ URL ngay lúc khởi tạo được.
  const [loc, setLoc] = useState(() => {
    const l = docLoc(['q', 'hd', 'trangThai', 'vaiTro', 'page']);
    return { q: l.q, hd: l.hd, trangThai: l.trangThai, vaiTro: l.vaiTro, page: Math.max(1, Number(l.page) || 1) };
  });
  const [go, setGo] = useState(loc.q);
  const [kq, setKq] = useState<Trang<DongTaiKhoan> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [ban, setBan] = useState<number | null>(null);
  const luot = useRef(0);


  const tai = useCallback(async (l: typeof loc) => {
    const so = ++luot.current;
    setLoading(true);
    setError('');
    const p = new URLSearchParams({ page: String(l.page), limit: String(LIMIT) });
    for (const k of ['q', 'hd', 'trangThai', 'vaiTro'] as const) if (l[k]) p.set(k, l[k]);
    try {
      const r = await apiFetch<Trang<DongTaiKhoan>>(`/admin/hoat-dong/tai-khoan?${p}`);
      if (so === luot.current) setKq(r);
    } catch (e) {
      if (so === luot.current) setError(loiApi(e));
    } finally {
      if (so === luot.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    ghiLoc(loc);
    tai(loc);
  }, [loc, tai]);


  useEffect(() => {
    const t = setTimeout(() => setLoc((l) => (l.q === go.trim() ? l : { ...l, q: go.trim(), page: 1 })), 300);
    return () => clearTimeout(t);
  }, [go]);

  const khoa = async (u: DongTaiKhoan) => {
    const moKhoa = u.status !== 'active';
    const hoi = moKhoa
      ? `Mở khoá ${u.email}? Tài khoản đăng nhập lại được ngay.`
      : `Khoá ${u.email}?\n\nTài khoản bị đăng xuất ngay trên mọi máy và không đăng nhập lại được cho tới khi mở khoá.`;
    if (!window.confirm(hoi)) return;
    setBan(u.id);
    try {
      await apiFetch(`/users/${u.id}`, { method: 'PATCH', body: JSON.stringify({ status: moKhoa ? 'active' : 'inactive' }) });
      toast.success(moKhoa ? `Đã mở khoá ${u.email}` : `Đã khoá ${u.email}`);
      tai(loc);
    } catch (e) {
      toast.error(loiApi(e));
    } finally {
      setBan(null);
    }
  };

  const guiDatLai = async (u: DongTaiKhoan) => {
    if (!window.confirm(`Gửi email đặt lại mật khẩu tới ${u.email}?\n\nPhụ huynh bấm link trong thư để tự đặt mật khẩu mới (link dùng một lần).`)) return;
    setBan(u.id);
    try {
      await apiFetch('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email: u.email }) });
      toast.success(`Đã gửi link đặt lại mật khẩu tới ${u.email}`);
    } catch (e) {
      toast.error(loiApi(e));
    } finally {
      setBan(null);
    }
  };

  const rows = (kq?.data ?? []).map((u) => [
    <div key="ten">
      <div className="font-extrabold">{u.fullName}</div>
      <div className="text-xs font-semibold text-slate-500">{[u.email, u.phone].filter(Boolean).join(' · ')}</div>
    </div>,
    <span key="role" className="whitespace-nowrap">
      <Badge label={u.role === 'admin' ? 'Quản trị' : 'Phụ huynh'} variant={u.role === 'admin' ? 'purple' : 'blue'} />
    </span>,
    <span key="st" className="whitespace-nowrap">{statusBadge(u.status)}</span>,
    u.soBe ? (
      <Link key="be" href={`/admin/children?q=${encodeURIComponent(u.email)}`} className="font-extrabold text-[#0f6f8f] hover:underline">
        {u.soBe} bé
      </Link>
    ) : (
      <span key="be" className="text-slate-400">0</span>
    ),
    <div key="hd" className="flex flex-col items-start gap-1">
      <NhanMuc ngayCuoi={u.ngayCuoi} lanCuoi={u.lanCuoi} />
      {u.lanCuoi && (
        <span className="whitespace-nowrap text-xs font-semibold text-slate-500" title={gio(u.lanCuoi)}>
          {truoc(u.lanCuoi)}
        </span>
      )}
    </div>,
    <span key="n" className="font-extrabold">{u.soNgay30}</span>,
    /* Chưa ai đăng nhập kể từ khi máy chủ bắt đầu ghi cột này, nên nói thẳng là
       "chưa đăng nhập" thay vì một dấu gạch khó hiểu. */
    <div key="login" className="whitespace-nowrap text-sm">
      <div className="text-slate-700" title={gio(u.lastLoginAt)}>
        {u.lastLoginAt ? truoc(u.lastLoginAt) : <i className="text-slate-400">chưa đăng nhập</i>}
      </div>
      <div className="text-xs font-semibold text-slate-400">tạo {ngay(u.createdAt)}</div>
    </div>,
    <div key="tt" className="flex items-center gap-1">
      <Link href={`/admin/users/${u.id}`} className={`${nut} text-[#0f6f8f] hover:bg-[#eef6fa]`} title="Xem chi tiết" aria-label={`Xem ${u.email}`}>
        <Eye size={18} />
      </Link>
      <button
        type="button"
        disabled={ban === u.id || u.status !== 'active'}
        onClick={() => guiDatLai(u)}
        className={`${nut} text-slate-600 hover:bg-slate-100`}
        title="Gửi link đặt lại mật khẩu"
        aria-label={`Gửi link đặt lại mật khẩu cho ${u.email}`}
      >
        <KeyRound size={18} />
      </button>
      <button
        type="button"
        disabled={ban === u.id}
        onClick={() => khoa(u)}
        className={`${nut} ${u.status === 'active' ? 'text-red-600 hover:bg-red-50' : 'text-emerald-700 hover:bg-emerald-50'}`}
        title={u.status === 'active' ? 'Khoá tài khoản' : 'Mở khoá tài khoản'}
        aria-label={`${u.status === 'active' ? 'Khoá' : 'Mở khoá'} ${u.email}`}
      >
        {u.status === 'active' ? <Lock size={18} /> : <Unlock size={18} />}
      </button>
    </div>,
  ]);

  const total = kq?.total ?? 0;
  const coLoc = loc.q || loc.hd || loc.trangThai || loc.vaiTro;

  return (
    <div>
      <PageHeader
        title="Tài khoản đăng nhập"
        subtitle={loading && !kq ? 'Đang tải…' : `${total.toLocaleString('vi-VN')} tài khoản${coLoc ? ' khớp bộ lọc' : ''} · dùng gần nhất lên đầu (tính cả lúc các bé học)`}
        actions={
          <Link href="/admin/dang-dung" className="inline-flex min-h-[44px] items-center rounded-xl px-4 text-sm font-extrabold text-[#0f6f8f] ring-1 ring-slate-200 hover:bg-white">
            Xem thống kê đang dùng →
          </Link>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <label className="relative min-w-[240px] flex-1">
          <span className="sr-only">Tìm tài khoản</span>
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input id="tim-tk" value={go} onChange={(e) => setGo(e.target.value)} placeholder="Email, họ tên, số điện thoại" className={`${o} w-full pl-9`} />
        </label>
        <select id="loc-trang-thai" aria-label="Trạng thái" value={loc.trangThai} onChange={(e) => setLoc((l) => ({ ...l, trangThai: e.target.value, page: 1 }))} className={o}>
          <option value="">Mọi trạng thái</option>
          <option value="active">Đang mở</option>
          <option value="inactive">Đã khoá</option>
          <option value="banned">Bị cấm</option>
        </select>
        <select id="loc-vai-tro" aria-label="Vai trò" value={loc.vaiTro} onChange={(e) => setLoc((l) => ({ ...l, vaiTro: e.target.value, page: 1 }))} className={o}>
          <option value="">Mọi vai trò</option>
          <option value="parent">Phụ huynh</option>
          <option value="admin">Quản trị</option>
        </select>
        <ChonMuc gt={loc.hd} doi={(v) => setLoc((l) => ({ ...l, hd: v, page: 1 }))} />
      </div>

      {error && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">{error}</div>}
      <div className={loading ? 'opacity-60 transition-opacity' : ''} aria-busy={loading}>
        <DataTable
          headers={['Tài khoản', 'Vai trò', 'Trạng thái', 'Số bé', 'Dùng lần cuối', 'Số ngày dùng / 30', 'Đăng nhập cuối', 'Thao tác']}
          rows={rows}
          emptyMessage={loading ? 'Đang tải…' : 'Không có tài khoản nào khớp bộ lọc'}
        />
      </div>
      <Pagination page={loc.page} totalPages={Math.ceil(total / LIMIT)} onPageChange={(p) => setLoc((l) => ({ ...l, page: p }))} total={total} pageSize={LIMIT} />
    </div>
  );
}
