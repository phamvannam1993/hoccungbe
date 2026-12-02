'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { apiFetch } from '../../lib/api';

type KetQua = {
  ten: string;
  ngay: string;
  bai: { ten: string; khoa: string; dung: number; tong: number; phut: number }[];
  doc: { ten: string; diem: number }[];
};

/** Trang công khai cho cô giáo xem — mở từ link phụ huynh gửi vào nhóm lớp (hạn 7 ngày). */
export default function KetQuaClient({ token }: { token: string }) {
  const [kq, setKq] = useState<KetQua | null>(null);
  const [loi, setLoi] = useState('');

  useEffect(() => {
    void apiFetch<KetQua>(`/ket-qua-cong-khai/${encodeURIComponent(token)}`)
      .then(setKq)
      .catch((e: Error) => setLoi(e.message));
  }, [token]);

  if (loi) return <p className="px-4 py-16 text-center text-slate-600">{loi}</p>;
  if (!kq) return <p className="px-4 py-16 text-center text-slate-400">Đang tải…</p>;

  const [y, m, d] = kq.ngay.split('-');
  const dung = kq.bai.reduce((t, b) => t + b.dung, 0);
  const tong = kq.bai.reduce((t, b) => t + b.tong, 0);
  const phut = kq.bai.reduce((t, b) => t + b.phut, 0);

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-6">
      <header className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wider text-pink-700">Kết quả ôn bài ở nhà · {d}/{m}/{y}</span>
        <h1 className="kid-display text-3xl font-black text-slate-900">{/^bé(\s|$)/i.test(kq.ten) ? kq.ten : `Bé ${kq.ten}`} đã ôn bài</h1>
      </header>
      <div className="grid grid-cols-3 gap-2">
        {[
          { so: kq.bai.length, nhan: 'bài' },
          { so: `${dung}/${tong}`, nhan: 'câu đúng' },
          { so: phut, nhan: 'phút' },
        ].map((x) => (
          <div key={x.nhan} className="flex flex-col items-center rounded-2xl border border-pink-200 bg-white py-3">
            <span className="kid-display text-2xl font-black">{x.so}</span>
            <span className="text-xs text-slate-500">{x.nhan}</span>
          </div>
        ))}
      </div>
      {kq.bai.length ? (
        <ul className="flex flex-col divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
          {kq.bai.map((b, i) => (
            <li key={i} className="flex items-center justify-between gap-3 px-4 py-3">
              <span className="flex min-w-0 flex-col">
                <span className="font-bold">{b.ten}</span>
                <span className="text-xs text-slate-500">{b.khoa}</span>
              </span>
              <span className={`shrink-0 font-extrabold tabular-nums ${b.dung === b.tong ? 'text-green-700' : 'text-slate-700'}`}>
                {b.dung}/{b.tong}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-slate-600">Ngày này bé chưa làm bài nào.</p>
      )}
      {kq.doc.length > 0 && (
        <p className="text-sm text-slate-700">
          Đọc to: {kq.doc.map((x) => `"${x.ten}" ${x.diem}/100`).join(', ')}
        </p>
      )}
      <p className="text-xs text-slate-500">
        Trang này chỉ hiện tên gọi của bé và kết quả ôn bài ngày {d}/{m}. Link tự hết hạn sau 7 ngày.{' '}
        <Link href="/" className="underline">
          Bé Hay Học
        </Link>
      </p>
    </div>
  );
}
