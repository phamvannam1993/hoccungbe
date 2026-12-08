'use client';

// Đi chợ giúp mẹ: mẹ dặn mua mấy món (hình + số), bé chạm món ở sạp để bỏ vào giỏ, chạm trong giỏ để bỏ ra,
// rồi bấm "Xong rồi". Đủ đúng số mỗi món, không mua thừa thì sang lượt sau.

import { useEffect, useState } from 'react';
import { speakText } from '../../components/edu/utils/speech';
import { VAT } from '../../lib/vuonMamKho';
import { ChamTienDo, HinhVM, NutLoa } from './chung';

const SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm'];
type Luot = { can: { x: string; so: number }[]; sap: string[] };

export function DiCho({ luot: cacLuot, onXong }: { luot: Luot[]; onXong: () => void }) {
  const [luot, setLuot] = useState(0);
  const [gio, setGio] = useState<string[]>([]);
  const [dung, setDung] = useState(false);
  const l = cacLuot[luot];
  const dan = `Mẹ dặn mua ${l.can.map((c) => `${SO[c.so]} ${VAT[c.x]?.ten}`).join(' và ')}.`;
  useEffect(() => {
    const t = setTimeout(() => speakText(dan), 250);
    return () => clearTimeout(t);
  }, [dan]);

  const dem = (x: string) => gio.filter((g) => g === x).length;
  const xong = () => {
    const thieu = l.can.find((c) => dem(c.x) < c.so);
    const thua = gio.find((g) => dem(g) > (l.can.find((c) => c.x === g)?.so ?? 0));
    if (!thieu && !thua) {
      setDung(true);
      speakText('Giỏi quá! Bé mua đủ rồi. Mẹ cảm ơn bé!');
      setTimeout(() => {
        if (luot + 1 < cacLuot.length) {
          setGio([]);
          setDung(false);
          setLuot(luot + 1);
        } else onXong();
      }, 2200);
    } else if (thua) speakText(`Bé mua thừa ${VAT[thua].ten} rồi. Chạm vào giỏ để bỏ bớt nhé.`);
    else speakText(`Còn thiếu ${VAT[thieu!.x].ten}. Mẹ dặn mua ${SO[thieu!.so]} ${VAT[thieu!.x].ten}.`);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <NutLoa onClick={() => speakText(dan)} />
        <div className="flex flex-wrap gap-2 rounded-3xl border-2 border-slate-200 bg-white px-3 py-2" aria-label="Mẹ dặn mua">
          {l.can.map((c) => (
            <span key={c.x} className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1">
              <HinhVM x={c.x} className="h-9 w-9" />
              <span className="kid-display text-2xl font-black text-slate-800" style={{ fontFamily: 'var(--font-chu-mau)' }}>× {c.so}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5" role="group" aria-label="Sạp hàng">
        {l.sap.map((x) => (
          <button key={x} type="button" onClick={() => !dung && (setGio([...gio, x]), speakText(VAT[x]?.ten ?? ''))} aria-label={`Mua ${VAT[x]?.ten}`} className="grid aspect-square place-items-center rounded-[24px] border-4 border-slate-200 bg-white shadow-[0_4px_0_#e2e8f0] active:translate-y-1">
            <HinhVM x={x} className="h-[72%] w-[72%]" />
          </button>
        ))}
      </div>
      <div className={`flex min-h-[110px] flex-wrap content-start justify-center gap-1 rounded-b-[48px] rounded-t-2xl px-4 pb-4 pt-4 ${dung ? 'vm-nay' : ''}`} style={{ background: '#d97706', boxShadow: 'inset 0 -10px 0 #b45309' }} aria-label={`Giỏ có ${gio.length} món`}>
        {gio.map((x, k) => (
          <button key={k} type="button" onClick={() => !dung && setGio(gio.filter((_, j) => j !== k))} aria-label={`Bỏ ${VAT[x]?.ten} ra`} className="rounded-xl bg-white/90 p-1">
            <HinhVM x={x} className="h-10 w-10" />
          </button>
        ))}
      </div>
      <button type="button" onClick={xong} disabled={dung || !gio.length} className="kid-display mx-auto min-h-[56px] rounded-full px-8 text-lg font-black text-white disabled:opacity-40" style={{ background: 'var(--brand-grad)' }}>
        Xong rồi
      </button>
      <ChamTienDo tong={cacLuot.length} hienTai={luot} />
    </div>
  );
}
