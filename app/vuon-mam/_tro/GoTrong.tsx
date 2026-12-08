'use client';

// Gõ trống theo đồng dao: mỗi câu đọc mẫu một lần, rồi bé gõ trống — mỗi tiếng một cái, tiếng đang gõ sáng lên.
// Tiếng trống tạo bằng Web Audio (không cần file âm thanh). Gõ hết 10 câu (bài ngắn thì hát lại từ đầu) → xong bài.

import { useEffect, useRef, useState } from 'react';
import { speakText } from '../../components/edu/utils/speech';
import { ChamTienDo, HinhVM, NutLoa } from './chung';

/** Một tiếng trống: sóng sin trầm tụt tần số nhanh + tắt dần. */
function useTrong() {
  const ctx = useRef<AudioContext | null>(null);
  return () => {
    try {
      const W = window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
      const AC = W.AudioContext ?? W.webkitAudioContext;
      if (!AC) return;
      ctx.current ??= new AC();
      const c = ctx.current;
      if (c.state === 'suspended') void c.resume();
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(150, c.currentTime);
      o.frequency.exponentialRampToValueAtTime(55, c.currentTime + 0.25);
      g.gain.setValueAtTime(0.9, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.35);
      o.connect(g).connect(c.destination);
      o.start();
      o.stop(c.currentTime + 0.4);
    } catch {
      /* máy không phát được âm thanh: vẫn chơi được bằng hình */
    }
  };
}

export function GoTrong({ bai, onXong }: { bai: { ten: string; cau: string[] }; onXong: () => void }) {
  const [cau, setCau] = useState(0);
  const [tieng, setTieng] = useState(0);
  const [nay, setNay] = useState(0);
  const go = useTrong();
  const chu = bai.cau[cau].split(/\s+/).filter(Boolean);
  const xongCau = tieng >= chu.length;
  useEffect(() => {
    const t = setTimeout(() => speakText(cau === 0 ? `Bài ${bai.ten}. Bé nghe rồi gõ trống theo từng tiếng nhé. ${bai.cau[0]}` : bai.cau[cau]), 300);
    return () => clearTimeout(t);
  }, [bai, cau]);

  const goTrong = () => {
    go();
    setNay((n) => n + 1);
    if (xongCau) return;
    const n = tieng + 1;
    setTieng(n);
    if (n < chu.length) return;
    setTimeout(() => {
      if (cau + 1 < bai.cau.length) {
        setCau(cau + 1);
        setTieng(0);
      } else {
        speakText(`Hay quá! Bé gõ trống hết bài ${bai.ten} rồi!`);
        setTimeout(onXong, 1800);
      }
    }, 700);
  };

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex w-full items-center gap-3">
        <NutLoa onClick={() => speakText(bai.cau[cau])} />
        <p className="kid-display flex-1 rounded-3xl border-2 border-slate-200 bg-white px-4 py-3 text-xl font-black text-slate-800">{bai.ten}</p>
      </div>
      <p className="flex flex-wrap justify-center gap-2" aria-live="polite">
        {chu.map((c, k) => (
          <span
            key={`${cau}-${k}`}
            className={`kid-display rounded-2xl px-3 py-2 text-2xl font-black sm:text-3xl ${k < tieng ? 'bg-amber-400 text-white' : k === tieng ? 'bg-white text-slate-800 ring-4 ring-amber-300' : 'bg-white/70 text-slate-400'}`}
          >
            {c}
          </span>
        ))}
      </p>
      <button
        key={nay}
        type="button"
        onClick={goTrong}
        aria-label="Gõ trống"
        className="vm-nay grid h-40 w-40 place-items-center rounded-full bg-amber-100 shadow-[0_8px_0_#d97706] active:translate-y-1 sm:h-48 sm:w-48"
      >
        <HinhVM x="trong" className="h-28 w-28 sm:h-32 sm:w-32" />
      </button>
      <ChamTienDo tong={bai.cau.length} hienTai={cau} />
    </div>
  );
}
