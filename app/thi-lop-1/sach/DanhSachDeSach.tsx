'use client';
// Ô "Đề sách cuối kì 1" trên trang /thi-lop-1: CHỈ hiện khi tài khoản đang đăng nhập là admin
// (máy chủ trả danh sách thì mới vẽ; khách / người dùng thường không thấy gì, không có link nào trong HTML).
import Link from 'next/link';
import { useEffect, useState } from 'react';
import InBoDeSach from './InBoDeSach';
import { goiDeSach } from './token';

export default function DanhSachDeSach() {
  const [ds, setDs] = useState<{ n: number; title: string }[] | null>(null);
  useEffect(() => {
    goiDeSach<{ n: number; title: string }[]>('').then(setDs, () => setDs(null));
  }, []);
  if (!ds?.length) return null;
  return (
    <section className="mb-8">
      <div className="mb-3 flex items-center gap-2">
        <span className="text-2xl">🔒</span>
        <h2 className="text-xl font-black text-purple-800 kid-display">Đề cuối kì 1 Tiếng Việt – bản sách (chỉ admin)</h2>
      </div>
      <p className="mb-4 text-sm font-medium text-purple-700/80">
        20 đề giữ nguyên nội dung sách, mỗi lần mở xáo thứ tự lựa chọn và cột nối. Chỉ tài khoản admin thấy mục này.
      </p>
      <InBoDeSach className="mb-4" />
      <div className="grid gap-3 sm:grid-cols-2">
        {ds.map((d) => (
          <Link
            key={d.n}
            href={`/thi-lop-1/sach/${d.n}`}
            className="group rounded-3xl border-4 border-amber-100 bg-white p-4 transition-transform hover:-translate-y-0.5 hover:border-amber-300"
            style={{ boxShadow: '0 6px 20px rgba(160,108,213,0.12)' }}>
            <p className="font-black leading-snug text-slate-800 group-hover:text-pink-600">Đề kiểm tra cuối kì 1 Tiếng Việt – Đề {d.n} (sách)</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold">
              <span className="rounded-full bg-amber-50 px-2.5 py-1 text-amber-700">🔒 Chỉ admin</span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700">Chấm điểm ngay</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
