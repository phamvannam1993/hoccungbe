'use client';

// Tìm điểm khác: hai bảng hình giống nhau, bảng dưới khác vài ô. Bé chạm ô khác ở bảng nào cũng được;
// tìm đúng thì cả hai ô được khoanh xanh. Chạm nhầm: ô lắc nhẹ. Đủ điểm khác → lượt sau.

import { useEffect, useState } from 'react';
import { speakText } from '../../components/edu/utils/speech';
import { ChamTienDo, HinhVM, NutLoa } from './chung';

type Luot = { trai: string[]; phai: string[]; khac: number[] };

export function TimDiemKhac({ luot: cacLuot, onXong }: { luot: Luot[]; onXong: () => void }) {
  const [luot, setLuot] = useState(0);
  const [thay, setThay] = useState<number[]>([]);
  const [lac, setLac] = useState<{ k: string; lan: number } | null>(null);
  const l = cacLuot[luot];
  const loi = `Hai bức tranh có ${l.khac.length} chỗ khác nhau. Bé tìm và chạm vào nhé!`;
  useEffect(() => {
    const t = setTimeout(() => speakText(loi), 250);
    return () => clearTimeout(t);
  }, [loi]);

  const cham = (k: number, bang: string) => {
    if (thay.includes(k) || thay.length === l.khac.length) return;
    if (!l.khac.includes(k)) {
      setLac((s) => ({ k: `${bang}${k}`, lan: (s?.lan ?? 0) + 1 }));
      speakText('Chỗ này giống nhau mà. Bé tìm chỗ khác nhé.');
      return;
    }
    const moi = [...thay, k];
    setThay(moi);
    if (moi.length < l.khac.length) {
      speakText(`Đúng rồi! Còn ${l.khac.length - moi.length} chỗ nữa.`);
      return;
    }
    speakText('Giỏi quá! Bé tìm đủ rồi!');
    setTimeout(() => {
      if (luot + 1 < cacLuot.length) {
        setThay([]);
        setLac(null);
        setLuot(luot + 1);
      } else onXong();
    }, 2000);
  };

  const bang = (hinh: string[], ten: string) => (
    <div className="grid grid-cols-3 gap-2 rounded-[24px] bg-white p-2 shadow-[0_4px_0_#e2e8f0]" role="group" aria-label={ten}>
      {hinh.map((x, k) => (
        <button
          key={`${luot}-${k}-${lac?.k === `${ten}${k}` ? lac.lan : 0}`}
          type="button"
          onClick={() => cham(k, ten)}
          aria-label={`${ten} ô ${k + 1}`}
          className={`grid aspect-square place-items-center rounded-2xl border-4 ${thay.includes(k) ? 'border-green-400 bg-green-50' : 'border-transparent bg-slate-50'} ${lac?.k === `${ten}${k}` ? 'vm-lac' : ''}`}
        >
          <HinhVM x={x} className="h-[78%] w-[78%]" />
        </button>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <NutLoa onClick={() => speakText(loi)} />
        <p className="kid-display flex-1 rounded-3xl border-2 border-slate-200 bg-white px-4 py-3 text-xl font-black text-slate-800">
          Tìm {l.khac.length} chỗ khác · đã tìm {thay.length}
        </p>
      </div>
      <div className="mx-auto grid w-full max-w-2xl gap-3 sm:grid-cols-2">
        {bang(l.trai, 'Tranh trên')}
        {bang(l.phai, 'Tranh dưới')}
      </div>
      <ChamTienDo tong={cacLuot.length} hienTai={luot} />
    </div>
  );
}
