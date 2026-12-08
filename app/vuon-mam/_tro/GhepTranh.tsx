'use client';

// Ghép tranh: ảnh tĩnh cắt thành 4 / 6 / 9 mảnh bị xáo. Bé chạm một mảnh (sáng viền) rồi chạm mảnh khác để đổi chỗ.
// Mảnh nằm đúng chỗ hiện viền xanh. Đủ mảnh đúng → tranh hiện liền, sang tranh sau. Có nút xem tranh gốc.

import { useEffect, useState } from 'react';
import { speakText } from '../../components/edu/utils/speech';
import { ChamTienDo, NutLoa } from './chung';

type Luot = { tranh: string; thuTu: number[] };
const LUOI: Record<4 | 6 | 9, [number, number]> = { 4: [2, 2], 6: [3, 2], 9: [3, 3] };

export function GhepTranh({ luot: cacLuot, manh, onXong }: { luot: Luot[]; manh: 4 | 6 | 9; onXong: () => void }) {
  const [luot, setLuot] = useState(0);
  const [thuTu, setThuTu] = useState(cacLuot[0].thuTu);
  const [chon, setChon] = useState<number | null>(null);
  const [xemGoc, setXemGoc] = useState(false);
  const [xong, setXong] = useState(false);
  const [cot, hang] = LUOI[manh];
  const l = cacLuot[luot];
  const loi = 'Bé chạm hai mảnh để đổi chỗ, ghép lại cho thành bức tranh nhé!';
  useEffect(() => {
    const t = setTimeout(() => speakText(loi), 250);
    return () => clearTimeout(t);
  }, []);

  const cham = (k: number) => {
    if (xong) return;
    if (chon === null) return setChon(k);
    if (chon === k) return setChon(null);
    const moi = [...thuTu];
    [moi[chon], moi[k]] = [moi[k], moi[chon]];
    setThuTu(moi);
    setChon(null);
    if (moi.every((p, i) => p === i)) {
      setXong(true);
      speakText('Giỏi quá! Bé ghép xong bức tranh rồi!');
      setTimeout(() => {
        if (luot + 1 < cacLuot.length) {
          setLuot(luot + 1);
          setThuTu(cacLuot[luot + 1].thuTu);
          setXong(false);
        } else onXong();
      }, 2200);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <NutLoa onClick={() => speakText(loi)} />
        <p className="kid-display flex-1 rounded-3xl border-2 border-slate-200 bg-white px-4 py-3 text-xl font-black text-slate-800">Ghép lại bức tranh</p>
        <button
          type="button"
          onPointerDown={() => setXemGoc(true)}
          onPointerUp={() => setXemGoc(false)}
          onPointerLeave={() => setXemGoc(false)}
          onClick={() => setXemGoc((v) => !v)}
          aria-label="Xem tranh gốc"
          className="grid h-[72px] w-[72px] flex-none place-items-center overflow-hidden rounded-2xl border-4 border-amber-300 bg-white"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- ảnh tĩnh trong /public */}
          <img src={l.tranh} alt="" className="h-full w-full object-cover" draggable={false} />
        </button>
      </div>
      <div
        className={`mx-auto grid w-full max-w-sm overflow-hidden rounded-[24px] bg-white shadow-[0_6px_0_#e2e8f0] ${xong ? 'vm-nay gap-0' : 'gap-1 p-1'}`}
        style={{ gridTemplateColumns: `repeat(${cot}, minmax(0, 1fr))`, aspectRatio: `${cot} / ${hang}`, maxWidth: '100%' }}
        role="group"
        aria-label={`Tranh ${manh} mảnh`}
      >
        {(xemGoc ? thuTu.map((_, i) => i) : thuTu).map((p, k) => {
          const x = p % cot;
          const y = Math.floor(p / cot);
          return (
            <button
              key={k}
              type="button"
              onClick={() => cham(k)}
              aria-label={`Mảnh ${k + 1}${p === k ? ', đúng chỗ' : ''}`}
              aria-pressed={chon === k}
              className={`h-full w-full ${xong ? '' : 'rounded-lg'} ${chon === k ? 'ring-4 ring-pink-400 ring-inset' : p === k && !xong ? 'ring-2 ring-green-400 ring-inset' : ''}`}
              style={{
                backgroundImage: `url(${l.tranh})`,
                backgroundSize: `${cot * 100}% ${hang * 100}%`,
                backgroundPosition: `${cot > 1 ? (x / (cot - 1)) * 100 : 0}% ${hang > 1 ? (y / (hang - 1)) * 100 : 0}%`,
              }}
            />
          );
        })}
      </div>
      <ChamTienDo tong={cacLuot.length} hienTai={luot} />
    </div>
  );
}
