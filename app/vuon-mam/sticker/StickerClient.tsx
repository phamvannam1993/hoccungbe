'use client';

// Sổ sticker: mỗi trò Vườn Mầm chơi xong lần đầu tặng một sticker. Ô còn trống hiện dấu hỏi.

import Link from 'next/link';
import { speakText, unlockAudio } from '../../components/edu/utils/speech';
import { STICKER } from '../../lib/vuonMamTienDo';
import { useBeVuonMam } from '../_tro/useBeVuonMam';
import { HinhVM } from '../_tro/chung';

export default function StickerClient() {
  const { child, tienDo, sanSang } = useBeVuonMam();
  if (!sanSang || !tienDo) return <div className="h-80 animate-pulse rounded-[28px] bg-white/70" aria-label="Đang tải sổ sticker" />;
  const ten = child?.nickname || child?.fullName?.split(' ').pop() || 'Bé';
  const co = new Set(tienDo.sticker);
  return (
    <div className="grid gap-4">
      <p className="kid-display text-xl font-black text-slate-700">
        {ten} có {tienDo.sticker.length} / {STICKER.length} sticker
      </p>
      <div className="grid grid-cols-4 gap-3 rounded-[28px] bg-white p-4 sm:grid-cols-6">
        {STICKER.map((s) =>
          co.has(s) ? (
            <button key={s} type="button" onClick={() => { unlockAudio(); speakText('Sticker của bé đây!'); }} className="vm-o grid aspect-square place-items-center overflow-hidden rounded-3xl p-1" style={{ background: 'var(--hue-purple-soft)' }} aria-label="Sticker đã có">
              <HinhVM x={s} className="h-full w-full rounded-2xl" />
            </button>
          ) : (
            <span key={s} className="grid aspect-square place-items-center rounded-3xl text-2xl font-black text-slate-300" style={{ background: 'repeating-linear-gradient(45deg,#f1f5f9 0 8px,#fff 8px 16px)' }} aria-label="Ô sticker còn trống">
              ?
            </span>
          ),
        )}
      </div>
      <p className="text-sm font-bold text-slate-500">
        Muốn đổi sao lấy quà thật bố mẹ hứa? Xem <Link href="/lang-cua-be" className="underline">Làng của bé</Link>.
      </p>
      <Link href="/vuon-mam" className="kid-display inline-flex min-h-[56px] w-fit items-center rounded-full px-6 text-lg font-black text-white" style={{ background: 'var(--brand-grad)' }}>
        Về Vườn Mầm
      </Link>
    </div>
  );
}
