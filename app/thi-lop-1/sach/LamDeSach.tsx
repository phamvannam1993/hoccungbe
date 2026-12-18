'use client';
// Làm đề sách số n như các đề /thi-lop-1 khác (điền, nối, nộp bài, chấm điểm), chỉ admin.
// Nội dung lấy từ /api/admin/de-sach sau khi máy chủ kiểm quyền — không nằm trong mã trang.
// Nút In cả bộ 20 đề (InBoDeSach) + nút In đề này như các đề khác (in đúng tờ đang xáo trên màn), đều có thể kèm đáp án.
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import InDeAdmin from '../InDeAdmin';
import PhieuThi from '../PhieuThi';
import type { Phieu } from '../kieu';
import InBoDeSach from './InBoDeSach';
import { goiDeSach } from './token';

export default function LamDeSach({ n }: { n: number }) {
  const [phieu, setPhieu] = useState<Phieu | null>(null);
  const [seed, setSeed] = useState(0);
  const [trang, setTrang] = useState<'tai' | 'xong' | 'cam'>('tai');
  const lan = useRef(0);

  const mo = useCallback(() => {
    const id = ++lan.current;
    goiDeSach<{ seed: number; phieu: Phieu }>(`?n=${n}&seed=${Math.floor(Math.random() * 1e9)}`).then(
      (d) => {
        if (id !== lan.current) return;
        if (!d) return setTrang('cam');
        setSeed(d.seed);
        setPhieu(d.phieu);
        setTrang('xong');
      },
      () => id === lan.current && setTrang('cam'),
    );
  }, [n]);

  useEffect(() => {
    mo();
  }, [mo]);

  if (trang === 'cam')
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <p className="text-5xl">🔒</p>
        <p className="mt-3 font-bold text-slate-700">Không tìm thấy trang.</p>
        <Link href="/thi-lop-1" className="mt-4 inline-block text-sm font-bold text-pink-600 underline">Về Thi thử lớp 1</Link>
      </div>
    );

  return (
    <>
      <section className="mx-auto w-full max-w-3xl px-4 pt-5">
        <nav className="mb-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-sky-700">Trang chủ</Link>
          <span className="mx-2">/</span>
          <Link href="/thi-lop-1" className="hover:text-sky-700">Thi thử lớp 1</Link>
          <span className="mx-2">/</span>
          <span className="text-slate-700">Đề sách {n}</span>
        </nav>
        <h1 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">Đề kiểm tra cuối kì 1 Tiếng Việt – Đề {n} (sách)</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">🔒 Chỉ admin thấy</span>
          {n > 1 && <Link href={`/thi-lop-1/sach/${n - 1}`} className="rounded-lg border border-slate-200 bg-white px-3 py-1 font-semibold hover:bg-slate-50">← Đề {n - 1}</Link>}
          {n < 20 && <Link href={`/thi-lop-1/sach/${n + 1}`} className="rounded-lg border border-slate-200 bg-white px-3 py-1 font-semibold hover:bg-slate-50">Đề {n + 1} →</Link>}
          <button
            onClick={() => {
              setTrang('tai');
              mo();
            }}
            className="rounded-lg bg-emerald-600 px-3 py-1 font-semibold text-white hover:bg-emerald-700">
            🔀 Xáo đề, làm lại
          </button>
        </div>
        <InBoDeSach className="mt-3" />
      </section>
      {trang === 'tai' || !phieu ? (
        <p className="py-16 text-center text-sm text-slate-500">Đang tải đề…</p>
      ) : (
        <>
          <InDeAdmin key={`in-${seed}`} phieu={phieu} daKiemAdmin />
          <PhieuThi key={seed} phieu={phieu} />
        </>
      )}
    </>
  );
}
