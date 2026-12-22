'use client';
import { toast } from 'sonner';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { BellRing, BookOpenCheck, KeyRound, Lock, LogIn, Search, Smile, Unlock, Users } from 'lucide-react';
import DataTable from '../components/DataTable';
import Pagination from '../components/Pagination';
import PageHeader from '../components/PageHeader';
import { apiFetch } from '../lib/api';
import { DongTaiKhoan, TongQuan, Trang, docLoc, ghiLoc, gio, homNayVN, loiApi, o, truoc } from '../lib/hoat-dong';
import { Avatar, BayNgay, DuongNho, Nhan, OSo, cheEmail, cheSdt, nutPhu, so, soNgayTu } from '../lib/nguoi-dung';

const LIMIT = 20;
const ngayNgan = (iso: string) => {
  const d = new Date(iso);
  if (!iso || Number.isNaN(d.getTime())) return '';
  const p = (n: number) => String(n).padStart(2, '0');
  const nam = d.getFullYear() === new Date().getFullYear() ? '' : `/${d.getFullYear()}`;
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}${nam}`;
};

/** Các nút lọc nhanh như bản vẽ: mỗi nút là một cặp (hd, loc) gửi lên API. */
const CHIP: { nhan: string; hd: string; loc: string }[] = [
  { nhan: 'Tất cả', hd: '', loc: '' },
  { nhan: 'Đang học (7 ngày)', hd: '7', loc: '' },
  { nhan: 'Hôm nay', hd: 'hom-nay', loc: '' },
  { nhan: 'Ngừng học > 14 ngày', hd: 'nghi', loc: '' },
  { nhan: 'Chưa tạo hồ sơ bé', hd: '', loc: 'chua-be' },
  { nhan: 'Chưa thấy dùng', hd: 'chua', loc: '' },
  { nhan: 'Đã mua gói', hd: '', loc: 'da-mua' },
];

const nut = 'inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg disabled:opacity-40';

/** Người dùng: phụ huynh và các bé của từng nhà — ai đang học, ai đã ngừng, ai cần nhắc. */
export default function UsersPage() {
  // AdminShell chỉ dựng trang sau khi kiểm token (phía máy), nên đọc bộ lọc từ URL ngay lúc khởi tạo được.
  const [loc, setLoc] = useState(() => {
    const l = docLoc(['q', 'hd', 'loc', 'trangThai', 'vaiTro', 'page']);
    return {
      q: l.q,
      hd: l.hd,
      loc: l.loc,
      trangThai: l.trangThai,
      vaiTro: l.vaiTro,
      page: Math.max(1, Number(l.page) || 1),
    };
  });
  const [go, setGo] = useState(loc.q);
  const [kq, setKq] = useState<Trang<DongTaiKhoan> | null>(null);
  const [tq, setTq] = useState<TongQuan | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [ban, setBan] = useState<number | null>(null);
  const luot = useRef(0);
  const homNay = homNayVN();

  useEffect(() => {
    apiFetch<TongQuan>('/admin/hoat-dong/tong-quan')
      .then(setTq)
      .catch(() => {});
  }, []);

  const tai = useCallback(async (l: typeof loc) => {
    const lan = ++luot.current;
    setLoading(true);
    setError('');
    const p = new URLSearchParams({
      page: String(l.page),
      limit: String(LIMIT),
    });
    for (const k of ['q', 'hd', 'loc', 'trangThai', 'vaiTro'] as const) if (l[k]) p.set(k, l[k]);
    try {
      const r = await apiFetch<Trang<DongTaiKhoan>>(`/admin/hoat-dong/tai-khoan?${p}`);
      if (lan === luot.current) setKq(r);
    } catch (e) {
      if (lan === luot.current) setError(loiApi(e));
    } finally {
      if (lan === luot.current) setLoading(false);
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
    const hoi = moKhoa ? `Mở khoá ${u.email}? Tài khoản đăng nhập lại được ngay.` : `Khoá ${u.email}?\n\nTài khoản bị đăng xuất ngay trên mọi máy và không đăng nhập lại được cho tới khi mở khoá.`;
    if (!window.confirm(hoi)) return;
    setBan(u.id);
    try {
      await apiFetch(`/users/${u.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: moKhoa ? 'active' : 'inactive' }),
      });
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
      await apiFetch('/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email: u.email }),
      });
      toast.success(`Đã gửi link đặt lại mật khẩu tới ${u.email}`);
    } catch (e) {
      toast.error(loiApi(e));
    } finally {
      setBan(null);
    }
  };

  const rows = (kq?.data ?? []).map((u) => {
    const nghi = soNgayTu(u.ngayCuoi, homNay);
    const cacBe = u.cacBe ?? [];
    return [
      <div key="ten" className="flex min-w-[220px] items-center gap-3">
        <Avatar ten={u.fullName} id={u.id} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <Link href={`/admin/users/${u.id}`} className="text-[15px] font-extrabold text-[#0f6f8f] hover:underline">
              {u.fullName || '(chưa đặt tên)'}
            </Link>
            {u.role === 'admin' && <Nhan mau="xam">Quản trị</Nhan>}
            {u.status !== 'active' && <Nhan mau="cam">Đã khoá</Nhan>}
          </div>
          <div className="text-xs font-semibold text-[#4a6572]">{[cheEmail(u.email), cheSdt(u.phone)].filter(Boolean).join(' · ')}</div>
        </div>
      </div>,
      cacBe.length ? (
        <div key="be" className="flex max-w-[220px] flex-wrap gap-1">
          {cacBe.map((b) => (
            <Link key={b.id} href={`/admin/children/${b.id}`} className="rounded-full bg-[#e3f3fa] px-2.5 py-0.5 text-xs font-extrabold text-[#0a5670] hover:bg-[#cfe9f3]">
              {b.ten}
              {b.lop ? ` · lớp ${b.lop}` : ''}
            </Link>
          ))}
        </div>
      ) : (
        <Nhan key="be" mau="vang">
          Chưa tạo hồ sơ bé
        </Nhan>
      ),
      nghi != null && nghi > 14 ? (
        <Nhan key="hd" mau={nghi > 30 ? 'cam' : 'vang'}>
          Nghỉ {nghi} ngày
        </Nhan>
      ) : u.ngay7 ? (
        <BayNgay key="hd" ngay={u.ngay7} />
      ) : (
        <span key="hd" className="text-slate-400">
          —
        </span>
      ),
      u.goi?.length ? (
        <div key="goi" className="flex max-w-[240px] flex-col gap-1">
          <span className="line-clamp-2 text-xs font-extrabold text-[#0a5670]" title={u.goi.join('\n')}>
            {u.goi[0]}
          </span>
          {u.goi.length > 1 && <span className="text-xs font-semibold text-[#4a6572]">+{u.goi.length - 1} gói khác</span>}
        </div>
      ) : (
        <span key="goi" className="text-slate-400">
          —
        </span>
      ),
      <div key="cuoi" className="whitespace-nowrap text-sm">
        <div className="font-bold text-[#13323f]" title={gio(u.lanCuoi)}>
          {u.lanCuoi ? truoc(u.lanCuoi) : <i className="font-semibold text-slate-400">chưa thấy dùng</i>}
        </div>
        <div className="text-xs font-semibold text-slate-400">đăng ký {ngayNgan(u.createdAt)}</div>
      </div>,
      <div key="tt" className="flex items-center gap-1">
        <Link href={`/admin/users/${u.id}`} className="inline-flex min-h-[40px] items-center rounded-lg px-3 text-sm font-extrabold text-[#0f6f8f] ring-1 ring-[#9fd6ea] hover:bg-[#eef6fa]">
          Xem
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
    ];
  });

  const total = kq?.total ?? 0;
  const tk = tq?.taiKhoan;
  const tre = tq?.tre;
  const pt = (a: number, b: number) => (b ? `${((a / b) * 100).toLocaleString('vi-VN', { maximumFractionDigits: 1 })}%` : '0%');
  const chon = (c: (typeof CHIP)[number]) => setLoc((l) => ({ ...l, hd: c.hd, loc: c.loc, page: 1 }));
  const dangChon = (c: (typeof CHIP)[number]) => loc.hd === c.hd && loc.loc === c.loc;

  return (
    <div>
      <PageHeader
        title="Người dùng"
        subtitle="Phụ huynh và các bé của từng nhà — ai đang học, ai đã ngừng, ai cần nhắc."
        actions={
          <Link href="/admin/dang-dung" className={nutPhu}>
            Thống kê đang dùng →
          </Link>
        }
      />

      <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        <OSo icon={<Users size={17} />} nhan="Phụ huynh" gt={tk ? so(tk.tong) : '…'} phu={tk ? `+${so(tk.moi7)} trong 7 ngày · +${so(tk.moi30)} trong 30 ngày` : ''} />
        <OSo
          icon={<LogIn size={17} />}
          nhan="Dùng trong 7 ngày"
          gt={tk ? so(tk.hoatDong.d7) : '…'}
          phu={tk ? `${pt(tk.hoatDong.d7, tk.tong)} số phụ huynh · ${so(tk.dangNhap7)} đăng nhập lại` : ''}
          them={tq && <DuongNho so={tq.theoNgay.slice(-14).map((x) => x.taiKhoan)} nhan="Số nhà có dùng mỗi ngày, 14 ngày qua" />}
        />
        <OSo icon={<Smile size={17} />} nhan="Hồ sơ bé" gt={tre ? so(tre.tong) : '…'} phu={tk ? `${so(tk.chuaCoBe)} nhà chưa tạo hồ sơ bé` : ''} />
        <OSo
          icon={<BookOpenCheck size={17} />}
          nhan="Bé học trong 7 ngày"
          gt={tre ? so(tre.hoatDong.d7) : '…'}
          phu={tre ? `${so(tre.luotLamBai7)} lượt làm bài` : ''}
          them={tq && <DuongNho so={tq.theoNgay.slice(-14).map((x) => x.tre)} nhan="Số bé học mỗi ngày, 14 ngày qua" />}
        />
        <OSo
          canhBao
          icon={<BellRing size={17} />}
          nhan="Cần nhắc"
          gt={tre ? so(tre.canNhac) : '…'}
          phu={`Bé đã học, nay nghỉ trên ${tre?.ngayNghi ?? 14} ngày`}
          them={
            <button type="button" onClick={() => setLoc((l) => ({ ...l, hd: 'nghi', loc: '', page: 1 }))} className="mt-2 min-h-[32px] text-sm font-extrabold text-[#a33f06] hover:underline">
              Xem danh sách →
            </button>
          }
        />
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <label className="relative min-w-[260px] flex-1">
          <span className="sr-only">Tìm phụ huynh</span>
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input id="tim-tk" type="search" value={go} onChange={(e) => setGo(e.target.value)} placeholder="Tên, email hoặc số điện thoại" className={`${o} w-full pl-9`} />
        </label>
        <select id="loc-vai-tro" aria-label="Vai trò" value={loc.vaiTro} onChange={(e) => setLoc((l) => ({ ...l, vaiTro: e.target.value, page: 1 }))} className={o}>
          <option value="">Mọi vai trò</option>
          <option value="parent">Phụ huynh</option>
          <option value="admin">Quản trị</option>
        </select>
        <select id="loc-trang-thai" aria-label="Trạng thái" value={loc.trangThai} onChange={(e) => setLoc((l) => ({ ...l, trangThai: e.target.value, page: 1 }))} className={o}>
          <option value="">Mọi trạng thái</option>
          <option value="active">Đang mở</option>
          <option value="inactive">Đã khoá</option>
          <option value="banned">Bị cấm</option>
        </select>
      </div>
      <div role="group" aria-label="Lọc theo hoạt động" className="mb-4 flex flex-wrap gap-2">
        {CHIP.map((c) => (
          <button
            key={c.nhan}
            type="button"
            aria-pressed={dangChon(c)}
            onClick={() => chon(c)}
            className={`min-h-[40px] rounded-full px-4 text-sm font-extrabold transition-colors ${
              dangChon(c) ? 'bg-[#0f6f8f] text-white shadow-sm' : 'bg-white text-[#0a5670] ring-1 ring-[#d6e7ef] hover:bg-[#e3f3fa]'
            }`}
          >
            {c.nhan}
            {dangChon(c) && kq ? ` · ${so(total)}` : ''}
          </button>
        ))}
      </div>

      {error && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">{error}</div>}
      <div className={loading ? 'opacity-60 transition-opacity' : ''} aria-busy={loading}>
        <DataTable headers={['Phụ huynh', 'Các bé', 'Học 7 ngày qua', 'Gói đã mua', 'Lần cuối', 'Thao tác']} rows={rows} emptyMessage={loading ? 'Đang tải…' : 'Không có ai khớp bộ lọc'} />
      </div>
      <Pagination page={loc.page} totalPages={Math.ceil(total / LIMIT)} onPageChange={(p) => setLoc((l) => ({ ...l, page: p }))} total={total} pageSize={LIMIT} />
      <p className="mt-3 text-xs font-semibold text-[#4a6572]">
        Email, số điện thoại che bớt ở danh sách — bấm Xem để mở hồ sơ đầy đủ. “Học 7 ngày qua” tính cả lúc phụ huynh tự vào lẫn lúc các bé học.
      </p>
    </div>
  );
}
