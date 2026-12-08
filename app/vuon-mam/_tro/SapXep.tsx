'use client';

// Việc nào trước, việc nào sau: các bức tranh xáo thứ tự, bé chạm lần lượt theo đúng thứ tự (sáng → tối, hạt → cây…).
// Chạm sai: tranh lắc nhẹ, đọc gợi ý. Mỗi lượt một dãy.

import { useEffect, useState } from 'react';
import { speakText } from '../../components/edu/utils/speech';
import { ChamTienDo, HinhVM, NutLoa } from './chung';

type Luot = { hoi: string; buoc: { x: string; ten: string }[]; thuTu: number[] };

export function SapXep({ luot: cacLuot, onXong }: { luot: Luot[]; onXong: () => void }) {
  const [luot, setLuot] = useState(0);
  const [da, setDa] = useState(0);
  const [lac, setLac] = useState<{ k: number; lan: number } | null>(null);
  const l = cacLuot[luot];
  useEffect(() => {
    const t = setTimeout(() => speakText(`${l.hoi} Bé chạm theo thứ tự nhé.`), 250);
    return () => clearTimeout(t);
  }, [l]);

  const cham = (k: number) => {
    if (da === l.buoc.length) return;
    if (k === da) {
      const n = da + 1;
      setDa(n);
      if (n === l.buoc.length) {
        speakText(`Đúng rồi! ${l.buoc.map((b) => b.ten).join(', rồi ')}.`);
        setTimeout(() => {
          if (luot + 1 < cacLuot.length) {
            setDa(0);
            setLac(null);
            setLuot(luot + 1);
          } else onXong();
        }, 3200);
      } else speakText(`${l.buoc[k].ten}. Tiếp theo là gì?`);
    } else {
      setLac((s) => ({ k, lan: (s?.lan ?? 0) + 1 }));
      speakText(da === 0 ? 'Chưa đúng. Việc nào làm đầu tiên nhỉ?' : `Chưa đúng. Sau ${l.buoc[da - 1].ten} là gì nhỉ?`);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <NutLoa onClick={() => speakText(l.hoi)} />
        <p className="kid-display rounded-3xl border-2 border-slate-200 bg-white px-4 py-3 text-xl font-black text-slate-800">{l.hoi}</p>
      </div>
      <div className="flex min-h-[72px] flex-wrap items-center justify-center gap-2 rounded-[28px] bg-white/70 p-3" aria-label="Thứ tự bé đã xếp">
        {l.buoc.map((b, k) => (
          <span key={k} className={`grid h-16 w-16 place-items-center rounded-2xl ${k < da ? 'bg-green-50 ring-2 ring-green-400' : 'border-2 border-dashed border-slate-300'}`}>
            {k < da ? <HinhVM x={b.x} className="h-12 w-12" /> : <span className="kid-display text-xl font-black text-slate-300">{k + 1}</span>}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-3" role="group" aria-label="Các bức tranh">
        {l.thuTu.map((k) => (
          <button
            key={`${luot}-${k}-${lac?.k === k ? lac.lan : 0}`}
            type="button"
            onClick={() => cham(k)}
            disabled={k < da}
            aria-label={l.buoc[k].ten}
            className={`flex aspect-square flex-col items-center justify-center gap-1 rounded-[24px] border-4 bg-white p-2 shadow-[0_4px_0_#e2e8f0] ${k < da ? 'opacity-30' : lac?.k === k ? 'vm-lac border-slate-200' : 'border-slate-200'}`}
          >
            <HinhVM x={l.buoc[k].x} className="h-[64%] w-[64%]" />
            <span className="text-center text-xs font-black text-slate-600">{l.buoc[k].ten}</span>
          </button>
        ))}
      </div>
      <ChamTienDo tong={cacLuot.length} hienTai={luot} />
    </div>
  );
}
