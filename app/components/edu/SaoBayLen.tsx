'use client';

import { useEffect, useState } from 'react';
import { SAO_MOI_EVENT, type SaoMoi } from '../../lib/stars';

/** Lớp nổi "+N sao" khi bé vừa được thưởng ở bất kỳ trò / đề / Triệu phú nhí nào. */
export default function SaoBayLen() {
  const [moi, setMoi] = useState<(SaoMoi & { id: number }) | null>(null);

  useEffect(() => {
    let hen: ReturnType<typeof setTimeout> | undefined;
    const nghe = (e: Event) => {
      const d = (e as CustomEvent<SaoMoi>).detail;
      if (!d) return;
      setMoi({ ...d, id: Date.now() });
      clearTimeout(hen);
      hen = setTimeout(() => setMoi(null), d.hetTran ? 3200 : 2600);
    };
    window.addEventListener(SAO_MOI_EVENT, nghe);
    return () => {
      clearTimeout(hen);
      window.removeEventListener(SAO_MOI_EVENT, nghe);
    };
  }, []);

  if (!moi) return null;
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 top-20 z-[90] flex justify-center px-4">
      <div
        key={moi.id}
        className="sao-bay-len flex items-center gap-2 rounded-full border-4 border-amber-300 bg-white px-5 py-2 shadow-[0_6px_0_rgba(217,119,6,.35)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icons/11_ngoi_sao_lon.png" alt="" className="h-10 w-10" />
        {moi.hetTran ? (
          <span className="text-sm font-black text-slate-600">Hôm nay đã nhận đủ sao ở trò này — chơi tiếp cho vui nhé!</span>
        ) : (
          <span className="flex items-baseline gap-1.5">
            <span className="text-3xl font-black text-amber-600">+{moi.soSao}</span>
            <span className="text-base font-black text-amber-800">sao{moi.lyDo ? ` · ${moi.lyDo}` : ''}</span>
          </span>
        )}
      </div>
    </div>
  );
}
