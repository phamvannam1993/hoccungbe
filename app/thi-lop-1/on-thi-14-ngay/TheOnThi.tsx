'use client';

// Thẻ nhỏ "Ôn thi cuối kì 1" cho trang Học hôm nay: có lộ trình → đếm ngược ngày thi + ngày cần làm;
// chưa có mà bé lớp 1 đang mùa thi (tháng 11 – 1) → mời bắt đầu. Ngoài mùa / lớp khác: không hiện gì.

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { conLai, docLoTrinh, LO_TRINH_EVENT, SO_NGAY, type LoTrinh } from './loTrinh';

export default function TheOnThi({ childId, lop }: { childId: number; lop?: string | null }) {
  const [t, setT] = useState<LoTrinh | null | undefined>(undefined);
  const [thang, setThang] = useState(0);
  useEffect(() => {
    const doc = () => setT(docLoTrinh(childId));
    queueMicrotask(() => {
      doc();
      setThang(new Date().getMonth() + 1);
    });
    window.addEventListener(LO_TRINH_EVENT, doc);
    return () => window.removeEventListener(LO_TRINH_EVENT, doc);
  }, [childId]);

  if (t === undefined) return null;
  if (!t) {
    if (lop !== '1' || ![11, 12, 1].includes(thang)) return null;
    return (
      <Link href="/thi-lop-1/on-thi-14-ngay" className="mt-3 flex items-center gap-3 rounded-[22px] bg-white p-4 shadow-sm ring-2 ring-pink-100 hover:ring-pink-300">
        <span className="text-3xl" aria-hidden>🗓️</span>
        <span className="min-w-0 flex-1">
          <span className="block font-black text-slate-900">Ôn thi cuối kì 1 trong 14 ngày</span>
          <span className="text-sm text-slate-500">Mỗi ngày 15 phút: 3 câu Toán, đọc hiểu, làm lại câu sai.</span>
        </span>
        <span className="shrink-0 rounded-full bg-pink-500 px-4 py-2 text-sm font-black text-white">Bắt đầu</span>
      </Link>
    );
  }
  const con = conLai(t.ngayThi);
  if (con < 0) return null;
  const nenLam = Math.min(SO_NGAY, Math.max(t.batDau, SO_NGAY - con + 1));
  const daXong = t.sao.includes(nenLam);
  return (
    <Link href="/thi-lop-1/on-thi-14-ngay" className="mt-3 flex items-center gap-3 rounded-[22px] bg-white p-4 shadow-sm ring-2 ring-pink-100 hover:ring-pink-300">
      <span className="grid h-14 w-14 flex-none place-items-center rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 text-center leading-none text-white">
        <span>
          <span className="block text-2xl font-black">{con}</span>
          <span className="text-[10px] font-bold">ngày</span>
        </span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-black text-slate-900">{con === 0 ? 'Hôm nay bé thi cuối kì 1. Cố lên!' : `Còn ${con} ngày nữa thi cuối kì 1`}</span>
        <span className="text-sm text-slate-500">{daXong ? `Bé đã xong ngày ${nenLam} của lộ trình. Giỏi lắm!` : `Hôm nay làm ngày ${nenLam}/${SO_NGAY} · khoảng 15 phút`}</span>
      </span>
      {!daXong && con > 0 ? <span className="shrink-0 rounded-full bg-pink-500 px-4 py-2 text-sm font-black text-white">Làm ngay</span> : null}
    </Link>
  );
}
