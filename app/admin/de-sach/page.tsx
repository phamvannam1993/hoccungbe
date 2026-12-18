'use client';
// 🔒 20 đề sách cuối kì 1 – Tiếng Việt 1: chỉ admin xem (nội dung chép từ sách, không đưa ra trang công khai).
// Nội dung + tranh KHÔNG nằm trong mã trang này: lấy từ /api/admin/de-sach kèm token admin, máy chủ kiểm quyền rồi mới trả.
import { useCallback, useEffect, useRef, useState } from 'react';
import PhieuThi from '@/app/thi-lop-1/PhieuThi';
import type { Phieu } from '@/app/thi-lop-1/kieu';
import { getToken } from '../lib/api';

type Mode = 'lam' | 'dap-an';

export default function DeSachPage() {
  const [ds, setDs] = useState<{ n: number; title: string }[]>([]);
  const [n, setN] = useState(1);
  const [seed, setSeed] = useState<number | null>(null);
  const [phieu, setPhieu] = useState<Phieu | null>(null);
  const [mode, setMode] = useState<Mode>('lam');
  const [loi, setLoi] = useState('');

  const goi = useCallback(async (q: string) => {
    const r = await fetch(`/api/admin/de-sach${q}`, { headers: { Authorization: `Bearer ${getToken() ?? ''}` }, cache: 'no-store' });
    if (!r.ok) throw new Error(r.status === 403 ? 'Chỉ tài khoản admin mới xem được bộ đề này.' : `Lỗi ${r.status}`);
    return r.json();
  }, []);

  useEffect(() => {
    goi('').then(setDs, (e: Error) => setLoi(e.message));
  }, [goi]);

  const lan = useRef(0); // bấm nhanh nhiều đề: chỉ nhận kết quả của lần bấm cuối
  const mo = useCallback(
    (so: number) => {
      const id = ++lan.current;
      goi(`?n=${so}&seed=${Math.floor(Math.random() * 1e9)}`).then(
        (d: { seed: number; phieu: Phieu }) => {
          if (id !== lan.current) return;
          setSeed(d.seed);
          setPhieu(d.phieu);
        },
        (e: Error) => id === lan.current && setLoi(e.message),
      );
    },
    [goi],
  );

  // lần đầu mở đề 1 (setState chỉ trong callback của fetch)
  useEffect(() => {
    mo(1);
  }, [mo]);
  const chon = (so: number) => {
    setN(so);
    setPhieu(null);
    setLoi('');
    mo(so);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        <b>🔒 Chỉ admin.</b> 20 đề kiểm tra cuối kì 1 – Tiếng Việt 1 giữ nguyên nội dung sách, mỗi lần mở xáo thứ tự lựa chọn, ô chọn âm vần và hai cột nối. Không chia sẻ, không đưa lên trang công khai.
      </div>
      <div className="flex flex-wrap gap-2">
        {(ds.length ? ds : Array.from({ length: 20 }, (_, i) => ({ n: i + 1, title: '' }))).map((d) => (
          <button
            key={d.n}
            title={d.title}
            onClick={() => chon(d.n)}
            className={`h-10 w-12 rounded-lg border text-sm font-semibold ${d.n === n ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 bg-white hover:bg-slate-50'}`}
          >
            {d.n}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => chon(n)} className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">
          🔀 Xáo lại
        </button>
        <button onClick={() => setMode(mode === 'lam' ? 'dap-an' : 'lam')} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold hover:bg-slate-50">
          {mode === 'lam' ? '👁️ Xem đáp án' : '✏️ Làm bài'}
        </button>
        {seed !== null && <span className="text-xs text-slate-500">Đề {n} · mã xáo {seed}</span>}
      </div>
      {loi && <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{loi}</div>}
      {!phieu && !loi && <div className="p-6 text-sm text-slate-500">Đang tải đề…</div>}
      {phieu && <PhieuThi key={`${seed}-${mode}`} phieu={phieu} mode={mode} />}
    </div>
  );
}
