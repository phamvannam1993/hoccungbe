'use client';

// Mê cung ngón tay: bé kéo ngón tay (hoặc chạm từng ô kề bên) dẫn con vật từ góc trên tới món ăn ở góc dưới.
// Chỉ đi được qua chỗ không có tường. Đi lùi về ô vừa qua thì xoá bước đó. Tới đích → lượt sau.

import { useEffect, useRef, useState } from 'react';
import { speakText } from '../../components/edu/utils/speech';
import { diDuoc, type MeCung as MC } from '../../lib/vuonMamDe';
import { VAT } from '../../lib/vuonMamKho';
import { ChamTienDo, HinhVM, NutLoa } from './chung';

const TUONG = '4px solid #7c3aed';

export function MeCung({ luot: cacLuot, onXong }: { luot: MC[]; onXong: () => void }) {
  const [luot, setLuot] = useState(0);
  const [duong, setDuong] = useState<number[]>([0]);
  const [toi, setToi] = useState(false);
  const keo = useRef(false);
  const m = cacLuot[luot];
  const dich = m.co * m.co - 1;
  const loi = `Bé dẫn ${VAT[m.vat]?.ten ?? 'bạn'} đi tới ${VAT[m.dich]?.ten ?? 'đích'} nhé!`;
  useEffect(() => {
    const t = setTimeout(() => speakText(loi), 250);
    return () => clearTimeout(t);
  }, [loi]);

  const buoc = (j: number) => {
    if (toi) return;
    const i = duong[duong.length - 1];
    if (j === i) return;
    if (duong.length > 1 && j === duong[duong.length - 2]) return setDuong(duong.slice(0, -1));
    if (duong.includes(j) || !diDuoc(m, i, j)) return;
    const moi = [...duong, j];
    setDuong(moi);
    if (j === dich) {
      setToi(true);
      keo.current = false;
      speakText(`Giỏi quá! ${VAT[m.vat]?.ten ?? 'Bạn'} tới nơi rồi!`);
      setTimeout(() => {
        if (luot + 1 < cacLuot.length) {
          setLuot(luot + 1);
          setDuong([0]);
          setToi(false);
        } else onXong();
      }, 2000);
    }
  };
  const oDuoiNgon = (e: React.PointerEvent) => {
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-o]');
    return el ? Number(el.getAttribute('data-o')) : null;
  };

  const dau = duong[duong.length - 1];
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <NutLoa onClick={() => speakText(loi)} />
        <p className="kid-display flex flex-1 items-center gap-2 rounded-3xl border-2 border-slate-200 bg-white px-4 py-3 text-xl font-black text-slate-800">
          <HinhVM x={m.vat} className="h-10 w-10" /> → <HinhVM x={m.dich} className="h-10 w-10" />
        </p>
      </div>
      <div
        className="mx-auto grid w-full max-w-sm touch-none select-none rounded-2xl bg-white"
        style={{ gridTemplateColumns: `repeat(${m.co}, minmax(0, 1fr))`, border: TUONG, aspectRatio: '1 / 1', maxWidth: '100%' }}
        role="group"
        aria-label="Mê cung"
        onPointerDown={(e) => {
          keo.current = true;
          const j = oDuoiNgon(e);
          if (j !== null) buoc(j);
        }}
        onPointerMove={(e) => {
          if (!keo.current) return;
          const j = oDuoiNgon(e);
          if (j !== null) buoc(j);
        }}
        onPointerUp={() => (keo.current = false)}
        onPointerCancel={() => (keo.current = false)}
      >
        {m.o.map((o, k) => {
          const x = k % m.co;
          const y = Math.floor(k / m.co);
          const tren = duong.includes(k);
          return (
            <div
              key={`${luot}-${k}`}
              data-o={k}
              role="button"
              tabIndex={-1}
              aria-label={`Ô ${k + 1}`}
              className="relative grid place-items-center"
              style={{
                borderRight: o.phai && x < m.co - 1 ? TUONG : undefined,
                borderBottom: o.duoi && y < m.co - 1 ? TUONG : undefined,
                background: tren ? '#fce7f3' : undefined,
              }}
            >
              {k === dau ? (
                <HinhVM x={m.vat} className={`h-[80%] w-[80%] ${toi ? 'vm-nay' : ''}`} alt={VAT[m.vat]?.ten} />
              ) : k === dich ? (
                <HinhVM x={m.dich} className="h-[72%] w-[72%]" alt={VAT[m.dich]?.ten} />
              ) : tren ? (
                <span className="h-3 w-3 rounded-full bg-pink-400" aria-hidden />
              ) : null}
            </div>
          );
        })}
      </div>
      <ChamTienDo tong={cacLuot.length} hienTai={luot} />
    </div>
  );
}
