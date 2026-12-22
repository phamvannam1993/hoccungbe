'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { BellRing, BookOpenCheck, Eye, Moon, Search, Sun } from 'lucide-react';
import DataTable from '../components/DataTable';
import Pagination from '../components/Pagination';
import PageHeader from '../components/PageHeader';
import { Avatar, DuongNho, OSo, cheEmail, so } from '../lib/nguoi-dung';
import type { TongQuan } from '../lib/hoat-dong';
import { apiFetch } from '../lib/api';
import { ChonMuc, DongTre, NhanMuc, Trang, docLoc, ghiLoc, gio, loiApi, o, truoc } from '../lib/hoat-dong';

const LIMIT = 20;
const LOP = ['1', '2', '3', '4', '5'];

/** Quản lý trẻ: ai đang học, học lần cuối khi nào, của phụ huynh nào. Dòng mới học nhất lên đầu. */
export default function ChildrenPage() {
  // AdminShell chỉ dựng trang sau khi kiểm token (phía máy), nên đọc bộ lọc từ URL ngay lúc khởi tạo được.
  const [loc, setLoc] = useState(() => {
    const l = docLoc(['q', 'hd', 'lop', 'page']);
    return { q: l.q, hd: l.hd, lop: l.lop, page: Math.max(1, Number(l.page) || 1) };
  });
  const [go, setGo] = useState(loc.q);
  const [kq, setKq] = useState<Trang<DongTre> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tq, setTq] = useState<TongQuan | null>(null);
  useEffect(() => {
    apiFetch<TongQuan>('/admin/hoat-dong/tong-quan')
      .then(setTq)
      .catch(() => {});
  }, []);
  const tre = tq?.tre;
  const loc1 = (hd: string) => () => setLoc((l) => ({ ...l, hd, page: 1 }));
  const nutXem = (hd: string) => (
    <button type="button" onClick={loc1(hd)} className="mt-2 min-h-[32px] text-sm font-extrabold text-[#0f6f8f] hover:underline">
      Lọc danh sách →
    </button>
  );
  const luot = useRef(0);

  const tai = useCallback(async (l: typeof loc) => {
    const so = ++luot.current;
    setLoading(true);
    setError('');
    const p = new URLSearchParams({ page: String(l.page), limit: String(LIMIT) });
    if (l.q) p.set('q', l.q);
    if (l.hd) p.set('hd', l.hd);
    if (l.lop) p.set('lop', l.lop);
    try {
      const r = await apiFetch<Trang<DongTre>>(`/admin/hoat-dong/tre?${p}`);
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

  // Gõ tìm: đợi ngừng gõ 300ms mới gọi API.
  useEffect(() => {
    const t = setTimeout(() => setLoc((l) => (l.q === go.trim() ? l : { ...l, q: go.trim(), page: 1 })), 300);
    return () => clearTimeout(t);
  }, [go]);

  const rows = (kq?.data ?? []).map((c) => [
    <div key="ten" className="flex items-center gap-3">
      <Avatar ten={c.nickname || c.fullName} id={c.id} />
      <div className="min-w-0">
        <Link href={`/admin/children/${c.id}`} className="font-extrabold text-[#0f6f8f] hover:underline">
          {c.fullName}
        </Link>
        <div className="text-xs font-semibold text-slate-500">{[c.nickname, c.age != null ? `${c.age} tuổi` : null].filter(Boolean).join(' · ') || '—'}</div>
      </div>
    </div>,
    c.lop ? (
      `Lớp ${c.lop}`
    ) : (
      <i key="l" className="text-slate-400">
        chưa chọn
      </i>
    ),
    c.phuHuynh ? (
      <Link key="ph" href={`/admin/users/${c.phuHuynh.id}`} className="block hover:text-[#0f6f8f]">
        <div className="font-bold">{c.phuHuynh.fullName}</div>
        <div className="text-xs font-semibold text-slate-500">{cheEmail(c.phuHuynh.email)}</div>
      </Link>
    ) : (
      '—'
    ),
    <div key="hd" className="flex flex-col items-start gap-1">
      <NhanMuc ngayCuoi={c.ngayCuoi} lanCuoi={c.lanCuoi} />
      {c.lanCuoi && (
        <span className="whitespace-nowrap text-xs font-semibold text-slate-500" title={gio(c.lanCuoi)}>
          {truoc(c.lanCuoi)}
        </span>
      )}
    </div>,
    <span key="n" className="font-extrabold">
      {c.soNgay30}
    </span>,
    c.chuoi ? `${c.chuoi} ngày` : '—',
    c.soBai.toLocaleString('vi-VN'),
    <Link
      key="xem"
      href={`/admin/children/${c.id}`}
      aria-label={`Xem ${c.fullName}`}
      className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#0f6f8f] hover:bg-[#eef6fa]"
    >
      <Eye size={18} />
    </Link>,
  ]);

  const total = kq?.total ?? 0;

  return (
    <div>
      <PageHeader
        title="Hoạt động của bé"
        subtitle={loading && !kq ? 'Đang tải…' : `${total.toLocaleString('vi-VN')} bé${loc.hd || loc.q || loc.lop ? ' khớp bộ lọc' : ''} · bé học gần nhất lên đầu`}
        actions={
          <Link href="/admin/dang-dung" className="inline-flex min-h-[44px] items-center rounded-xl px-4 text-sm font-extrabold text-[#0f6f8f] ring-1 ring-slate-200 hover:bg-white">
            Xem thống kê đang dùng →
          </Link>
        }
      />

      <div className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
        <OSo icon={<Sun size={17} />} nhan="Học hôm nay" gt={tre ? so(tre.hoatDong.homNay) : '…'} phu={tre ? `${so(tre.dangDung)} bé đang học ngay lúc này` : ''} them={nutXem('hom-nay')} />
        <OSo
          icon={<BookOpenCheck size={17} />}
          nhan="Học trong 7 ngày"
          gt={tre ? so(tre.hoatDong.d7) : '…'}
          phu={tre ? `trên ${so(tre.tong)} hồ sơ · ${so(tre.luotLamBai7)} lượt làm bài` : ''}
          them={tq && <DuongNho so={tq.theoNgay.slice(-14).map((x) => x.tre)} nhan="Số bé học mỗi ngày, 14 ngày qua" />}
        />
        <OSo icon={<Moon size={17} />} nhan="Tạo hồ sơ nhưng chưa học" gt={tre ? so(tre.chuaHoc) : '…'} phu="nên gửi hướng dẫn bắt đầu" them={nutXem('chua')} />
        <OSo
          canhBao
          icon={<BellRing size={17} />}
          nhan="Cần nhắc"
          gt={tre ? so(tre.canNhac) : '…'}
          phu={`đã học, nay nghỉ trên ${tre?.ngayNghi ?? 14} ngày`}
          them={
            <button type="button" onClick={loc1('nghi')} className="mt-2 min-h-[32px] text-sm font-extrabold text-[#a33f06] hover:underline">
              Lọc danh sách →
            </button>
          }
        />
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <label className="relative min-w-[240px] flex-1">
          <span className="sr-only">Tìm bé hoặc phụ huynh</span>
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input id="tim-tre" value={go} onChange={(e) => setGo(e.target.value)} placeholder="Tên bé, biệt danh, email / tên / SĐT phụ huynh" className={`${o} w-full pl-9`} />
        </label>
        <select id="loc-lop" aria-label="Lớp" value={loc.lop} onChange={(e) => setLoc((l) => ({ ...l, lop: e.target.value, page: 1 }))} className={o}>
          <option value="">Mọi lớp</option>
          {LOP.map((x) => (
            <option key={x} value={x}>
              Lớp {x}
            </option>
          ))}
          <option value="?">Chưa chọn lớp</option>
        </select>
        <ChonMuc gt={loc.hd} doi={(v) => setLoc((l) => ({ ...l, hd: v, page: 1 }))} />
      </div>

      {error && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">{error}</div>}
      <div className={loading ? 'opacity-60 transition-opacity' : ''} aria-busy={loading}>
        <DataTable
          headers={['Bé', 'Lớp', 'Phụ huynh', 'Dùng lần cuối', 'Số ngày học / 30', 'Chuỗi', 'Bài đã làm', '']}
          rows={rows}
          emptyMessage={loading ? 'Đang tải…' : 'Không có bé nào khớp bộ lọc'}
        />
      </div>
      <Pagination page={loc.page} totalPages={Math.ceil(total / LIMIT)} onPageChange={(p) => setLoc((l) => ({ ...l, page: p }))} total={total} pageSize={LIMIT} />
    </div>
  );
}
