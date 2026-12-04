'use client';

// Dạng bài "Đếm vào giỏ": nghe "Bé bỏ 4 quả táo vào giỏ nhé!", chạm từng vật trên cây để bỏ vào giỏ — mỗi lần đọc
// to số đang đếm. Bỏ thừa thì nhắc chạm vào giỏ để lấy bớt. Đủ đúng số thì sang lượt sau.

import { useEffect, useState } from 'react';
import { speakText } from '../../components/edu/utils/speech';
import { VAT } from '../../lib/vuonMamKho';
import { ChamTienDo, HinhVM, NutLoa } from './chung';

const SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai'];

export function DemVaoGio({ luot: cacLuot, onXong }: { luot: { vat: string; so: number }[]; onXong: () => void }) {
  const [luot, setLuot] = useState(0);
  const { vat, so: can } = cacLuot[luot];
  const tenVat = VAT[vat]?.ten ?? vat;
  const tong = Math.min(can + 2, 12);
  const [trongGio, setTrongGio] = useState(0);
  const [xongLuot, setXongLuot] = useState(false);
  const yeuCau = `Bé bỏ ${SO[can]} ${tenVat} vào giỏ nhé!`;

  useEffect(() => {
    const t = setTimeout(() => speakText(yeuCau), 250);
    return () => clearTimeout(t);
  }, [luot, yeuCau]);

  const sangLuotSau = () => {
    if (luot + 1 < cacLuot.length) {
      setTrongGio(0);
      setXongLuot(false);
      setLuot(luot + 1);
    } else onXong();
  };
  const bo = () => {
    if (xongLuot || trongGio >= tong) return;
    const n = trongGio + 1;
    setTrongGio(n);
    if (n === can) {
      setXongLuot(true);
      speakText(`${SO[n]} ${tenVat}! Giỏi quá!`);
      setTimeout(sangLuotSau, 2000);
    } else if (n > can) {
      speakText(`${SO[n]}. Nhiều quá rồi! Con chạm vào giỏ để lấy bớt ra nhé.`);
    } else {
      speakText(SO[n]);
    }
  };
  const layRa = () => {
    if (xongLuot || trongGio === 0) return;
    const n = trongGio - 1;
    setTrongGio(n);
    if (n === can) {
      setXongLuot(true);
      speakText(`${SO[n]} ${tenVat}! Đúng rồi!`);
      setTimeout(sangLuotSau, 2000);
    } else speakText(SO[n]);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <NutLoa onClick={() => speakText(yeuCau)} />
        <p className="kid-display rounded-3xl border-2 border-slate-200 bg-white px-4 py-3 text-xl font-black text-slate-800 sm:text-2xl">
          Bỏ <span className="text-3xl" style={{ color: 'var(--hue-purple)' }}>{can}</span> {tenVat} vào giỏ
        </p>
      </div>

      <div className="rounded-[28px] bg-white/70 p-3" aria-label={`Trên cây còn ${tong - trongGio} ${tenVat}`}>
        <div className="flex min-h-[88px] flex-wrap justify-center gap-2">
          {Array.from({ length: tong - trongGio }, (_, k) => (
            <button key={k} type="button" onClick={bo} aria-label={`Bỏ một ${tenVat} vào giỏ`} className="grid h-[72px] w-[72px] place-items-center rounded-3xl text-5xl active:scale-90">
              <HinhVM x={vat} className="h-14 w-14" />
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={layRa}
        aria-label={`Trong giỏ có ${trongGio} ${tenVat}. Chạm để lấy bớt một.`}
        className={`relative mx-auto mt-6 flex min-h-[132px] w-full max-w-md flex-wrap content-start justify-center gap-1 rounded-b-[56px] rounded-t-2xl px-4 pb-4 pt-5 text-4xl ${xongLuot ? 'vm-nay' : ''}`}
        style={{ background: '#d97706', boxShadow: 'inset 0 -12px 0 #b45309' }}
      >
        <span aria-hidden className="pointer-events-none absolute -top-9 left-[18%] right-[18%] h-12 rounded-t-full border-[7px] border-b-0" style={{ borderColor: '#b45309' }} />
        {Array.from({ length: trongGio }, (_, k) => (
          <HinhVM key={k} x={vat} className="h-10 w-10" />
        ))}
      </button>

      <p className="kid-display text-center text-6xl font-black" style={{ color: xongLuot ? 'var(--hue-green)' : 'var(--ink)' }} aria-live="polite">
        {trongGio}
      </p>
      <ChamTienDo tong={cacLuot.length} hienTai={luot} />
    </div>
  );
}
