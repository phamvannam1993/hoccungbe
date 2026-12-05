'use client';

// Lật thẻ trí nhớ: lật 2 thẻ, giống nhau thì giữ mở và đọc tên hình; khác thì úp lại sau 1 giây. Đủ cặp → onXong.

import { useEffect, useState } from 'react';
import { speakText } from '../../components/edu/utils/speech';
import { VAT } from '../../lib/vuonMamKho';
import { HinhVM, NutLoa } from './chung';

export function LatThe({ the, onXong }: { the: string[]; onXong: () => void }) {
  const [mo, setMo] = useState<number[]>([]);
  const [xong, setXong] = useState<number[]>([]);
  const loi = 'Bé lật hai thẻ, tìm hai hình giống nhau nhé!';
  useEffect(() => {
    const t = setTimeout(() => speakText(loi), 250);
    return () => clearTimeout(t);
  }, []);

  const lat = (k: number) => {
    if (mo.length === 2 || mo.includes(k) || xong.includes(k)) return;
    const moi = [...mo, k];
    setMo(moi);
    if (moi.length < 2) return;
    const [a, b] = moi;
    if (the[a] === the[b]) {
      const daXong = [...xong, a, b];
      setTimeout(() => {
        setXong(daXong);
        setMo([]);
        if (daXong.length === the.length) {
          speakText('Giỏi quá! Bé tìm đủ các cặp rồi!');
          setTimeout(onXong, 1600);
        } else speakText(`Đúng rồi! Hai ${VAT[the[a]]?.ten ?? 'hình'}.`);
      }, 400);
    } else setTimeout(() => setMo([]), 1000);
  };

  const cot = the.length <= 4 ? 'grid-cols-2' : the.length <= 8 ? 'grid-cols-4' : 'grid-cols-4';
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <NutLoa onClick={() => speakText(loi)} />
        <p className="kid-display rounded-3xl border-2 border-slate-200 bg-white px-4 py-3 text-xl font-black text-slate-800">Tìm hai hình giống nhau</p>
      </div>
      <div className={`mx-auto grid w-full max-w-md gap-3 ${cot}`} role="group" aria-label={`${the.length} thẻ`}>
        {the.map((x, k) => {
          const lo = mo.includes(k) || xong.includes(k);
          return (
            <button
              key={k}
              type="button"
              onClick={() => lat(k)}
              aria-label={lo ? VAT[x]?.ten ?? x : `Thẻ ${k + 1}, đang úp`}
              className={`grid aspect-square place-items-center rounded-3xl border-4 shadow-[0_4px_0_#e2e8f0] transition-transform active:translate-y-1 ${xong.includes(k) ? 'vm-nay border-green-400 bg-green-50' : lo ? 'border-slate-200 bg-white' : 'border-violet-200 bg-violet-100'}`}
            >
              {lo ? <HinhVM x={x} className="h-[76%] w-[76%]" /> : <HinhVM x="/icons/khao_sat/15_tiger_mascot.webp" className="h-1/2 w-1/2 opacity-60" />}
            </button>
          );
        })}
      </div>
      <p className="text-center text-sm font-bold text-slate-500">Đã tìm {xong.length / 2} / {the.length / 2} cặp</p>
    </div>
  );
}
