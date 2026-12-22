'use client';
import { toast } from 'sonner';

import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Gift, KeyRound, Lock, Pencil, Unlock } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { gio, homNayVN, loiApi, o } from '../../lib/hoat-dong';
import { type ChiTietPhuHuynh, Avatar, Nhan, gopNhatKy, cheEmail, cheSdt, lucNgan, nutDo, nutPhu, so, soNgayTu, the, thapPhan } from '../../lib/nguoi-dung';

type Subscription = {
  id: string;
  planName?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
  amount?: number | string;
};

const TRANG_THAI_DON: Record<string, { nhan: string; mau: 'la' | 'vang' | 'cam' | 'xam' }> = {
  approved: { nhan: 'Đã duyệt', mau: 'la' },
  pending: { nhan: 'Chờ duyệt', mau: 'vang' },
  rejected: { nhan: 'Từ chối', mau: 'cam' },
};
const MAU_NHAT_KY: Record<string, string> = {
  hoc: 'bg-[#1ea3cf]',
  don: 'bg-[#ffc93c]',
  be: 'bg-emerald-500',
  'dang-nhap': 'bg-[#9fd6ea]',
  'tai-khoan': 'bg-slate-400',
};
const ngay = (iso: string | null | undefined) => (iso ? new Date(iso).toLocaleDateString('vi-VN') : '—');

/** Chi tiết một nhà: phụ huynh, các bé (số liệu học), gói / đơn hàng, nhật ký tài khoản. */
export default function UserDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [d, setD] = useState<ChiTietPhuHuynh | null>(null);
  const [subs, setSubs] = useState<Subscription[]>([]);
  const [error, setError] = useState('');
  const [hienDu, setHienDu] = useState(false);
  const [ban, setBan] = useState(false);
  const [sua, setSua] = useState(false);
  const [form, setForm] = useState({ fullName: '', phone: '', role: 'parent' });
  const homNay = homNayVN();

  const tai = useCallback(() => {
    apiFetch<ChiTietPhuHuynh>(`/admin/hoat-dong/phu-huynh/${id}`)
      .then((r) => {
        setD(r);
        setForm({
          fullName: r.taiKhoan.fullName ?? '',
          phone: r.taiKhoan.phone ?? '',
          role: r.taiKhoan.role,
        });
      })
      .catch((e) => setError(loiApi(e)));
  }, [id]);

  useEffect(() => {
    tai();
    // Gói đăng ký là khối phụ: lỗi ở đây không được chặn trang hồ sơ.
    apiFetch<Subscription[]>(`/subscriptions/user/${id}`)
      .then((r) => setSubs(r || []))
      .catch(() => {});
  }, [id, tai]);

  if (error) return <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-red-600">{error}</div>;
  if (!d)
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#1ea3cf] border-t-transparent" />
      </div>
    );

  const u = d.taiKhoan;
  const moKhoa = u.status !== 'active';

  const guiDatLai = async () => {
    if (!window.confirm(`Gửi email đặt lại mật khẩu tới ${u.email}?\n\nPhụ huynh bấm link trong thư để tự đặt mật khẩu mới (link dùng một lần).`)) return;
    setBan(true);
    try {
      await apiFetch('/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email: u.email }),
      });
      toast.success(`Đã gửi link đặt lại mật khẩu tới ${u.email}`);
    } catch (e) {
      toast.error(loiApi(e));
    } finally {
      setBan(false);
    }
  };

  const khoa = async () => {
    const hoi = moKhoa ? `Mở khoá ${u.email}? Tài khoản đăng nhập lại được ngay.` : `Khoá ${u.email}?\n\nTài khoản bị đăng xuất ngay trên mọi máy và không đăng nhập lại được cho tới khi mở khoá.`;
    if (!window.confirm(hoi)) return;
    setBan(true);
    try {
      await apiFetch(`/users/${u.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: moKhoa ? 'active' : 'inactive' }),
      });
      toast.success(moKhoa ? 'Đã mở khoá' : 'Đã khoá tài khoản');
      tai();
    } catch (e) {
      toast.error(loiApi(e));
    } finally {
      setBan(false);
    }
  };

  const luu = async (e: React.FormEvent) => {
    e.preventDefault();
    setBan(true);
    try {
      await apiFetch(`/users/${u.id}`, {
        method: 'PATCH',
        body: JSON.stringify(form),
      });
      toast.success('Đã lưu thông tin');
      setSua(false);
      tai();
    } catch (err) {
      toast.error(loiApi(err));
    } finally {
      setBan(false);
    }
  };

  return (
    <div className="space-y-6">
      <Link href="/admin/users" className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-extrabold text-[#0f6f8f] hover:underline">
        <ArrowLeft size={16} /> Người dùng
      </Link>

      <section aria-label="Thông tin phụ huynh" className={`${the} flex flex-wrap items-start justify-between gap-5 p-6`}>
        <div className="flex min-w-0 items-start gap-4">
          <Avatar ten={u.fullName} id={u.id} lon />
          <div className="min-w-0">
            <h1 className="text-[28px] font-black leading-tight text-[#0a5670]">{u.fullName || '(chưa đặt tên)'}</h1>
            <div className="mt-1 flex flex-wrap items-center gap-x-2 text-[15px] font-semibold text-[#4a6572]">
              <span>{hienDu ? u.email : cheEmail(u.email)}</span>
              {u.phone && <span>· {hienDu ? u.phone : cheSdt(u.phone)}</span>}
              <button type="button" onClick={() => setHienDu((v) => !v)} className="min-h-[32px] rounded-lg px-2 text-sm font-extrabold text-[#0f6f8f] underline-offset-2 hover:underline">
                {hienDu ? 'Che bớt' : 'Hiện đủ'}
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {moKhoa ? <Nhan mau="cam">Đã khoá</Nhan> : <Nhan mau="la">Đang hoạt động</Nhan>}
              {u.role === 'admin' && <Nhan mau="xam">Quản trị</Nhan>}
              <Nhan mau="xanh">Đăng ký {ngay(u.createdAt)}</Nhan>
              <Nhan mau="xanh">Đăng nhập gần nhất: {u.lastLoginAt ? lucNgan(u.lastLoginAt).toLowerCase() : 'chưa ghi nhận'}</Nhan>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={nutPhu} disabled={ban || moKhoa} onClick={guiDatLai}>
            <KeyRound size={16} /> Gửi link đặt mật khẩu
          </button>
          <Link href="/admin/ma-kich-hoat" className={nutPhu}>
            <Gift size={16} /> Tặng gói / mã
          </Link>
          <button type="button" className={nutPhu} onClick={() => setSua((v) => !v)} aria-expanded={sua}>
            <Pencil size={16} /> Sửa thông tin
          </button>
          <button type="button" className={moKhoa ? nutPhu : nutDo} disabled={ban} onClick={khoa}>
            {moKhoa ? <Unlock size={16} /> : <Lock size={16} />} {moKhoa ? 'Mở khoá' : 'Khoá tài khoản'}
          </button>
        </div>
        {sua && (
          <form onSubmit={luu} className="grid w-full gap-3 border-t border-[#e6f0f5] pt-4 sm:grid-cols-[1fr_1fr_180px_auto] sm:items-end">
            <label className="text-sm font-extrabold text-[#4a6572]">
              Họ tên
              <input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className={`${o} mt-1 w-full`} />
            </label>
            <label className="text-sm font-extrabold text-[#4a6572]">
              Số điện thoại
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={`${o} mt-1 w-full`} />
            </label>
            <label className="text-sm font-extrabold text-[#4a6572]">
              Vai trò
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className={`${o} mt-1 w-full`}>
                <option value="parent">Phụ huynh</option>
                <option value="admin">Quản trị</option>
              </select>
            </label>
            <button type="submit" disabled={ban} className="min-h-[44px] rounded-xl bg-[#0f6f8f] px-5 text-sm font-extrabold text-white hover:bg-[#0a5670] disabled:opacity-50">
              Lưu
            </button>
          </form>
        )}
      </section>

      <section aria-label="Các bé">
        <h2 className="mb-3 text-xl font-black text-[#0a5670]">Các bé ({d.cacBe.length})</h2>
        {d.cacBe.length === 0 ? (
          <div className={`${the} p-6 text-[15px] font-semibold text-[#4a6572]`}>Nhà này chưa tạo hồ sơ bé — chưa lưu được kết quả học. Có thể gửi hướng dẫn tạo hồ sơ bé cho phụ huynh.</div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {d.cacBe.map((b) => {
              const nghi = soNgayTu(b.ngayCuoi, homNay);
              const ten = b.nickname || b.fullName;
              return (
                <Link key={b.id} href={`/admin/children/${b.id}`} className={`${the} group block p-5 transition hover:border-[#9fd6ea] hover:shadow-md`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar ten={ten} id={b.id} />
                      <div className="min-w-0">
                        <div className="text-xl font-black text-[#13323f]">{ten}</div>
                        <div className="text-sm font-semibold text-[#4a6572]">
                          {[
                            b.nickname && b.nickname !== b.fullName ? b.fullName : '',
                            b.age ? `${b.age} tuổi` : '',
                            b.lop ? `lớp ${b.lop}` : 'chưa chọn lớp',
                            b.mucTieu ? `mục tiêu: ${b.mucTieu}` : '',
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </div>
                      </div>
                    </div>
                    {b.ngay7 > 0 ? <Nhan mau="la">Học {b.ngay7}/7 ngày</Nhan> : nghi != null ? <Nhan mau={nghi > 14 ? 'cam' : 'vang'}>Nghỉ {nghi} ngày</Nhan> : <Nhan mau="xam">Chưa học</Nhan>}
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {[
                      ['Đề đã làm', so(b.soDe)],
                      ['Bài học', so(b.soBai)],
                      ['Điểm TB', thapPhan(b.diemTB)],
                    ].map(([n, g]) => (
                      <div key={n} className="rounded-xl bg-[#f6fbfd] px-3 py-2.5">
                        <div className="text-xs font-extrabold text-[#4a6572]">{n}</div>
                        <div className="text-2xl font-black text-[#0a5670]">{g}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 text-sm font-semibold text-[#13323f]">
                    <strong className="font-extrabold">Gần nhất:</strong> {b.ganNhat ? `${b.ganNhat.tieuDe} · ${b.ganNhat.diem} · ${lucNgan(b.ganNhat.luc).toLowerCase()}` : 'chưa có lượt làm bài'}
                  </div>
                  <div className="mt-3 text-sm font-extrabold text-[#0f6f8f] group-hover:underline">Xem hoạt động của {ten} →</div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section aria-label="Gói và đơn hàng" className={`${the} overflow-hidden`}>
          <h2 className="px-5 pt-5 text-lg font-black text-[#0a5670]">Gói đã mua và đơn hàng</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-y border-[#d6e7ef] bg-[#f6fbfd] text-left text-xs font-extrabold uppercase tracking-[.04em] text-[#4a6572]">
                  <th scope="col" className="px-5 py-2.5">
                    Gói
                  </th>
                  <th scope="col" className="px-3 py-2.5">
                    Ngày
                  </th>
                  <th scope="col" className="px-3 py-2.5">
                    Số tiền
                  </th>
                  <th scope="col" className="px-5 py-2.5">
                    Trạng thái
                  </th>
                </tr>
              </thead>
              <tbody>
                {d.donHang.map((x) => {
                  const t = TRANG_THAI_DON[x.status] ?? {
                    nhan: x.status,
                    mau: 'xam' as const,
                  };
                  return (
                    <tr key={`d${x.id}`} className="border-b border-[#e6f0f5] last:border-0">
                      <th scope="row" className="px-5 py-3 text-left font-extrabold text-[#13323f]">
                        {x.title}
                        <div className="font-mono text-xs font-semibold text-slate-400">{x.code}</div>
                      </th>
                      <td className="whitespace-nowrap px-3 py-3" title={gio(x.createdAt)}>
                        {ngay(x.paidAt ?? x.createdAt)}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 font-bold">{so(x.amount)}đ</td>
                      <td className="px-5 py-3">
                        <Nhan mau={t.mau}>{t.nhan}</Nhan>
                      </td>
                    </tr>
                  );
                })}
                {subs.map((s) => (
                  <tr key={`s${s.id}`} className="border-b border-[#e6f0f5] last:border-0">
                    <th scope="row" className="px-5 py-3 text-left font-extrabold text-[#13323f]">
                      {s.planName || 'Gói đăng ký'}
                      <div className="text-xs font-semibold text-slate-400">đến {ngay(s.endDate)}</div>
                    </th>
                    <td className="whitespace-nowrap px-3 py-3">{ngay(s.startDate)}</td>
                    <td className="whitespace-nowrap px-3 py-3 font-bold">{s.amount != null ? `${Number(s.amount).toLocaleString('vi-VN')}đ` : '—'}</td>
                    <td className="px-5 py-3">
                      <Nhan mau={s.status === 'active' ? 'la' : 'xam'}>{s.status === 'active' ? 'Còn hạn' : s.status || '—'}</Nhan>
                    </td>
                  </tr>
                ))}
                {!d.donHang.length && !subs.length && (
                  <tr>
                    <td colSpan={4} className="px-5 py-8 text-center font-semibold text-slate-400">
                      Chưa mua gói nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-label="Nhật ký" className={`${the} p-5`}>
          <h2 className="text-lg font-black text-[#0a5670]">Nhật ký tài khoản</h2>
          <ol className="mt-3 space-y-3">
            {gopNhatKy(d.nhatKy).map((n, i) => (
              <li key={i} className="flex gap-3">
                <span aria-hidden="true" className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${MAU_NHAT_KY[n.loai] ?? 'bg-slate-300'}`} />
                <div className="min-w-0 text-sm">
                  <strong className="font-extrabold text-[#13323f]">{n.tieuDe}</strong>
                  {n.chiTiet && <span className="font-semibold text-[#4a6572]"> · {n.chiTiet}</span>}
                  <div className="text-xs font-semibold text-slate-400" title={gio(n.luc)}>
                    {lucNgan(n.luc)}
                  </div>
                </div>
              </li>
            ))}
            {!d.nhatKy.length && <li className="text-sm font-semibold text-slate-400">Chưa có gì.</li>}
          </ol>
        </section>
      </div>
    </div>
  );
}
