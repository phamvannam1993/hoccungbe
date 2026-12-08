'use client';

// Đưa con vật về nhà: mỗi lượt một con hiện to, bé chạm đúng "nhà" (trang trại, dưới nước, bầu trời, trong rừng).
// Con về đúng nhà thì xuất hiện trong nhà đó. Chạm sai: nhà lắc nhẹ, đọc gợi ý.

import { useEffect, useState } from 'react';
import { speakText } from '../../components/edu/utils/speech';
import { VAT } from '../../lib/vuonMamKho';
import { ChamTienDo, HinhVM, NutLoa } from './chung';

type Nha = { nhom: string; ten: string; anh: string };

export function VeNha({ nha, con, onXong }: { nha: Nha[]; con: string[]; onXong: () => void }) {
  const [i, setI] = useState(0);
  const [daVe, setDaVe] = useState<Record<string, string[]>>({});
  const [lac, setLac] = useState<{ n: string; lan: number } | null>(null);
  const [cho, setCho] = useState(false);
  const x = con[i];
  const nhaDung = nha.find((n) => VAT[x]?.nhom.includes(n.nhom as never));
  const hoi = `${VAT[x]?.ten ?? ''} sống ở đâu nhỉ?`;
  useEffect(() => {
    const t = setTimeout(() => speakText(hoi.charAt(0).toUpperCase() + hoi.slice(1)), 250);
    return () => clearTimeout(t);
  }, [hoi]);

  const chon = (n: Nha) => {
    if (cho) return;
    if (n === nhaDung) {
      setCho(true);
      setDaVe((d) => ({ ...d, [n.nhom]: [...(d[n.nhom] ?? []), x] }));
      speakText(`Đúng rồi! ${VAT[x].ten} sống ở ${n.ten.toLowerCase()}.`);
      setTimeout(() => {
        setCho(false);
        setLac(null);
        if (i + 1 < con.length) setI(i + 1);
        else onXong();
      }, 1900);
    } else {
      setLac((s) => ({ n: n.nhom, lan: (s?.lan ?? 0) + 1 }));
      speakText(`Chưa đúng. ${VAT[x].ten} không sống ở ${n.ten.toLowerCase()} đâu.`);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <NutLoa onClick={() => speakText(hoi)} />
        <p className="kid-display rounded-3xl border-2 border-slate-200 bg-white px-4 py-3 text-xl font-black text-slate-800">Đưa {VAT[x]?.ten} về nhà</p>
      </div>
      <div className="grid place-items-center rounded-[28px] bg-white/70 p-3">
        {!cho && <HinhVM x={x} className="vm-nay h-28 w-28" alt={VAT[x]?.ten} />}
        {cho && <span className="h-28" />}
      </div>
      <div className={`grid gap-3 ${nha.length > 2 ? 'grid-cols-2' : 'grid-cols-2'}`} role="group" aria-label="Các ngôi nhà">
        {nha.map((n) => (
          <button
            key={`${n.nhom}-${lac?.n === n.nhom ? lac.lan : 0}`}
            type="button"
            onClick={() => chon(n)}
            aria-label={n.ten}
            className={`flex min-h-[128px] flex-col items-center gap-1 rounded-[24px] border-4 bg-white p-2 shadow-[0_4px_0_#e2e8f0] ${lac?.n === n.nhom ? 'vm-lac border-slate-200' : 'border-slate-200'}`}
          >
            <span className="flex items-center gap-2">
              <HinhVM x={n.anh} className="h-12 w-12" />
              <span className="kid-display text-lg font-black text-slate-700">{n.ten}</span>
            </span>
            <span className="flex min-h-[40px] flex-wrap justify-center gap-1">
              {(daVe[n.nhom] ?? []).map((v) => (
                <HinhVM key={v} x={v} className="h-9 w-9" />
              ))}
            </span>
          </button>
        ))}
      </div>
      <ChamTienDo tong={con.length} hienTai={i} />
    </div>
  );
}
