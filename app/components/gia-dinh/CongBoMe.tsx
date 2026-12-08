'use client';

import { useEffect, useId, useState } from 'react';

/**
 * Cổng bố mẹ: phép nhân hai chữ số × một chữ số — người lớn tính nhẩm được, bé lớp 1–2 thì chưa.
 * Không lưu mật khẩu nên không có gì để quên; mỗi lần mở là một phép mới.
 */
function phepMoi(): [number, number] {
  return [12 + Math.floor(Math.random() * 17), 3 + Math.floor(Math.random() * 6)];
}

export default function CongBoMe({ tieuDe = 'Khu dành cho bố mẹ', onMo, onHuy }: { tieuDe?: string; onMo: () => void; onHuy?: () => void }) {
  // Phép sinh sau khi mở trên trình duyệt — sinh lúc render thì máy chủ và trình duyệt ra số khác nhau.
  const [[a, b], setPhep] = useState<[number, number]>([0, 0]);
  useEffect(() => {
    const t = setTimeout(() => setPhep(phepMoi()), 0);
    return () => clearTimeout(t);
  }, []);
  const [nhap, setNhap] = useState('');
  const [sai, setSai] = useState(false);
  const id = useId();

  const kiem = (e: React.FormEvent) => {
    e.preventDefault();
    if (a && Number(nhap) === a * b) return onMo();
    setSai(true);
    setNhap('');
    setPhep(phepMoi());
  };

  return (
    <form onSubmit={kiem} className="mx-auto flex w-full max-w-sm flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{tieuDe}</p>
      <label htmlFor={id} className="kid-display text-2xl font-black text-slate-900">
        {a ? `${a} × ${b} = ?` : '… × … = ?'}
      </label>
      <p className="text-sm text-slate-600">Bố mẹ nhập kết quả để mở.</p>
      <input
        id={id}
        inputMode="numeric"
        autoComplete="off"
        value={nhap}
        onChange={(e) => {
          setNhap(e.target.value.replace(/\D/g, '').slice(0, 4));
          setSai(false);
        }}
        className="min-h-12 rounded-2xl border border-slate-300 px-4 text-lg font-bold focus:border-violet-500 focus:outline-none"
        aria-invalid={sai}
        aria-describedby={sai ? `${id}-sai` : undefined}
      />
      {sai && (
        <p id={`${id}-sai`} className="text-sm font-bold text-rose-700">
          Chưa đúng, thử phép mới nhé.
        </p>
      )}
      <div className="flex gap-2">
        <button type="submit" className="min-h-11 flex-1 rounded-2xl bg-slate-900 font-black text-white">
          Mở
        </button>
        {onHuy && (
          <button type="button" onClick={onHuy} className="min-h-11 rounded-2xl border border-slate-200 px-4 font-bold text-slate-600">
            Thôi
          </button>
        )}
      </div>
    </form>
  );
}
