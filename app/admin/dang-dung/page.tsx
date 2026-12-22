'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '../lib/api';
import { TongQuan, loiApi } from '../lib/hoat-dong';

const card = 'rounded-[18px] border border-slate-200 bg-white';
const so = (n: number) => n.toLocaleString('vi-VN');
const pt = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : '—');
const ngayNgan = (s: string) => `${s.slice(8, 10)}/${s.slice(5, 7)}`;

function O({ href, nhan, gt, phu, nhan2 }: { href: string; nhan: string; gt: number; phu: string; nhan2?: string }) {
  return (
    <Link href={href} className={`${card} flex flex-col gap-1 p-5 hover:border-[#9fd6ea]`}>
      <span className="text-[13px] font-extrabold text-slate-500">{nhan}</span>
      <span className="text-[30px] font-black leading-tight">{so(gt)}</span>
      <span className="text-sm font-bold text-slate-500">{phu}</span>
      {nhan2 && <span className="mt-auto pt-1 text-sm font-extrabold text-[#0f6f8f]">{nhan2} →</span>}
    </Link>
  );
}

/** Ai đang dùng: bé học và tài khoản phụ huynh hôm nay / 7 / 30 ngày, biểu đồ 30 ngày, theo lớp. */
export default function DangDungPage() {
  const [d, setD] = useState<TongQuan | null>(null);
  const [error, setError] = useState('');
  const [luc, setLuc] = useState('');

  const tai = useCallback(
    () =>
      apiFetch<TongQuan>('/admin/hoat-dong/tong-quan').then(
        (r) => {
          setD(r);
          setError('');
          setLuc(new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }));
        },
        (e) => setError(loiApi(e)),
      ),
    [],
  );

  useEffect(() => {
    tai();
    const t = setInterval(tai, 60_000);
    return () => clearInterval(t);
  }, [tai]);

  if (!d) {
    return error ? (
      <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">{error}</div>
    ) : (
      <div className="flex h-64 items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#1ea3cf] border-t-transparent" />
      </div>
    );
  }

  const { tre, taiKhoan: tk } = d;
  const max = Math.max(1, ...d.theoNgay.map((x) => Math.max(x.tre, x.taiKhoan)));
  const maxLop = Math.max(1, ...d.theoLop.map((x) => x.tong));
  const uocTinh = (ngay: string) => !d.batDauGhi || ngay < d.batDauGhi;
  const coUocTinh = d.theoNgay.some((x) => uocTinh(x.ngay));

  return (
    <div className="mx-auto flex max-w-[1280px] flex-col gap-5">
      <section className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-black leading-tight text-slate-900">
            {tre.dangDung ? `${so(tre.dangDung)} bé đang học ngay lúc này` : `${so(tre.hoatDong.homNay)} bé đã học hôm nay`}
          </h1>
          <p className="mt-1 text-sm font-semibold text-slate-500">
            “Đang học” = có hoạt động trong {d.phutDangDung} phút gần nhất · cập nhật {luc} · tự làm mới mỗi phút
          </p>
        </div>
        <button
          type="button"
          onClick={tai}
          className="min-h-[44px] rounded-xl px-4 text-sm font-extrabold text-[#0f6f8f] ring-1 ring-slate-200 hover:bg-white"
        >
          Làm mới
        </button>
      </section>
      {error && <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">{error}</div>}

      <section aria-label="Trẻ đang dùng">
        <h2 className="mb-2 text-lg font-black">Trẻ đang dùng · {so(tre.tong)} hồ sơ bé</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <O href="/admin/children?hd=hom-nay" nhan="Học hôm nay" gt={tre.hoatDong.homNay} phu={`${pt(tre.hoatDong.homNay, tre.tong)} số bé`} nhan2="Xem danh sách" />
          <O href="/admin/children?hd=7" nhan="Học trong 7 ngày" gt={tre.hoatDong.d7} phu={`${pt(tre.hoatDong.d7, tre.tong)} số bé`} nhan2="Xem danh sách" />
          <O href="/admin/children?hd=30" nhan="Học trong 30 ngày" gt={tre.hoatDong.d30} phu={`${pt(tre.hoatDong.d30, tre.tong)} số bé`} nhan2="Xem danh sách" />
          <O href="/admin/children?hd=chua" nhan="Tạo hồ sơ nhưng chưa học" gt={tre.chuaHoc} phu="Có thể nhắc phụ huynh" nhan2="Xem danh sách" />
        </div>
      </section>

      <section aria-label="Tài khoản đang dùng">
        <h2 className="mb-2 text-lg font-black">Tài khoản phụ huynh · {so(tk.tong)} tài khoản</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <O href="/admin/users?vaiTro=parent&hd=hom-nay" nhan="Dùng hôm nay" gt={tk.hoatDong.homNay} phu="Tự vào hoặc có bé học" nhan2="Xem danh sách" />
          <O href="/admin/users?vaiTro=parent&hd=7" nhan="Dùng trong 7 ngày" gt={tk.hoatDong.d7} phu={`${pt(tk.hoatDong.d7, tk.tong)} số tài khoản`} nhan2="Xem danh sách" />
          <O href="/admin/users?vaiTro=parent&hd=30" nhan="Dùng trong 30 ngày" gt={tk.hoatDong.d30} phu={`${pt(tk.hoatDong.d30, tk.tong)} số tài khoản`} nhan2="Xem danh sách" />
          <O href="/admin/users?vaiTro=parent" nhan="Đăng ký mới" gt={tk.moi7} phu={`7 ngày · ${so(tk.moi30)} trong 30 ngày${tk.biKhoa ? ` · ${so(tk.biKhoa)} đang khoá` : ''}`} />
        </div>
      </section>

      <section className={`${card} p-5`} aria-label="30 ngày gần nhất">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-black">30 ngày gần nhất</h2>
          <div className="flex gap-4 text-sm font-bold text-slate-600">
            <span className="flex items-center gap-1.5"><i className="inline-block h-3 w-3 rounded-sm bg-[#1ea3cf]" />Bé học</span>
            <span className="flex items-center gap-1.5"><i className="inline-block h-3 w-3 rounded-sm bg-[#ffc93c]" />Tài khoản dùng</span>
          </div>
        </div>
        <div className="mt-4 overflow-x-auto">
          <div className="flex h-[220px] min-w-[640px] items-end gap-1" role="img" aria-label="Số bé học và số tài khoản dùng mỗi ngày trong 30 ngày">
            {d.theoNgay.map((x) => (
              <div
                key={x.ngay}
                className={`flex h-full flex-1 flex-col justify-end ${uocTinh(x.ngay) ? 'opacity-50' : ''}`}
                title={`${ngayNgan(x.ngay)}: ${x.tre} bé học, ${x.taiKhoan} tài khoản dùng${uocTinh(x.ngay) ? ' (ước tính)' : ''}`}
              >
                <div className="flex flex-1 items-end justify-center gap-[2px]">
                  <div className="w-1/2 rounded-t bg-[#1ea3cf]" style={{ height: `${(x.tre / max) * 100}%` }} />
                  <div className="w-1/2 rounded-t bg-[#ffc93c]" style={{ height: `${(x.taiKhoan / max) * 100}%` }} />
                </div>
                <div className={`mt-1 text-center text-[11px] font-bold ${x.ngay === d.homNay ? 'text-slate-900' : 'text-slate-400'}`}>
                  {x.ngay === d.homNay ? 'Nay' : x.ngay.slice(8, 10)}
                </div>
              </div>
            ))}
          </div>
        </div>
        {coUocTinh && (
          <p className="mt-3 text-sm font-semibold text-slate-500">
            {d.batDauGhi
              ? `Cột mờ (trước ${ngayNgan(d.batDauGhi)}) là ước tính từ dữ liệu cũ, thấp hơn thực tế vì bài làm lại bị ghi đè.`
              : 'Cột mờ là ước tính từ dữ liệu cũ (thấp hơn thực tế vì bài làm lại bị ghi đè); số đếm chính xác bắt đầu từ lần dùng đầu tiên sau khi cập nhật.'}
          </p>
        )}
      </section>

      <section className={`${card} p-5`} aria-label="Theo lớp">
        <h2 className="text-lg font-black">Theo lớp · học trong 7 ngày / tổng số bé</h2>
        <div className="mt-3 flex flex-col gap-2">
          {d.theoLop.map((x) => (
            <Link
              key={x.lop}
              href={`/admin/children?lop=${encodeURIComponent(x.lop)}&hd=7`}
              className="grid grid-cols-[110px_minmax(0,1fr)_96px] items-center gap-3 rounded-lg py-1 hover:bg-[#f3f9fc]"
            >
              <span className="text-sm font-extrabold">{x.lop === '?' ? 'Chưa chọn lớp' : `Lớp ${x.lop}`}</span>
              <span className="relative h-5 overflow-hidden rounded-full bg-slate-100">
                <span className="absolute inset-y-0 left-0 rounded-full bg-[#cfe9f4]" style={{ width: `${(x.tong / maxLop) * 100}%` }} />
                <span className="absolute inset-y-0 left-0 rounded-full bg-[#1ea3cf]" style={{ width: `${(x.d7 / maxLop) * 100}%` }} />
              </span>
              <span className="text-right text-sm font-extrabold">{so(x.d7)} / {so(x.tong)}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
