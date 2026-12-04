'use client';

// Dạng bài "Nghe & chạm": câu hỏi tự đọc to, bé chạm 1 trong 3 hình. Chạm sai: hình lắc nhẹ, đọc lại câu hỏi —
// không trừ sao, không đếm lỗi (nguyên tắc Vườn Mầm). Đủ các câu thì gọi onXong.

import { useEffect, useState } from 'react';
import { speakText } from '../../components/edu/utils/speech';
import { tenLuaChon, type CauNghe } from '../../lib/vuonMam';
import { ChamTienDo, CoChuMau, HinhVM, NutLoa } from './chung';

export function NgheCham({ cau, onXong }: { cau: CauNghe[]; onXong: () => void }) {
  const [i, setI] = useState(0);
  const [dung, setDung] = useState<string | null>(null);
  const [sai, setSai] = useState<{ chon: string; lan: number } | null>(null);
  const c = cau[i];

  useEffect(() => {
    const t = setTimeout(() => speakText(c.hoi), 250);
    return () => clearTimeout(t);
  }, [c]);

  const chon = (x: string) => {
    if (dung) return;
    if (x === c.dung) {
      setDung(x);
      speakText(c.khen ?? 'Đúng rồi! Giỏi quá!');
      setTimeout(() => {
        if (i + 1 < cau.length) {
          setDung(null);
          setSai(null);
          setI(i + 1);
        } else onXong();
      }, 1900);
    } else {
      setSai((s) => ({ chon: x, lan: (s?.lan ?? 0) + 1 }));
      speakText(`Chưa đúng rồi. Con nghe lại nhé: ${c.hoi}`);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <NutLoa onClick={() => speakText(c.hoi)} />
        <p className="kid-display rounded-3xl border-2 border-slate-200 bg-white px-4 py-3 text-xl font-black text-slate-800 sm:text-2xl"><CoChuMau text={c.hoi} /></p>
      </div>
      {c.hinhHoi && (
        <div className="flex flex-wrap justify-center gap-2 rounded-[28px] bg-white/70 p-3" aria-label={c.hinhHoi.so > 1 ? `${c.hinhHoi.so} hình` : 'Hình câu hỏi'}>
          {Array.from({ length: c.hinhHoi.so }, (_, k) => (
            <HinhVM key={k} x={c.hinhHoi!.x} className={c.hinhHoi!.so > 1 ? 'h-14 w-14 sm:h-16 sm:w-16' : 'h-28 w-28'} />
          ))}
        </div>
      )}
      <div className="grid grid-cols-3 gap-3 sm:gap-5" role="group" aria-label="Chọn hình">
        {c.chon.map((x) => {
          const laDung = dung === x;
          const laSai = sai?.chon === x;
          return (
            <button
              key={`${i}-${x}-${laSai ? sai?.lan : 0}`}
              type="button"
              onClick={() => chon(x)}
              aria-label={tenLuaChon(x)}
              className={`vm-o grid aspect-square min-h-[96px] place-items-center rounded-[28px] border-4 bg-white shadow-[0_5px_0_#e2e8f0] transition-transform active:translate-y-1 ${laDung ? 'vm-nay border-green-500 bg-green-50' : laSai ? 'vm-lac border-slate-200' : 'border-slate-200'}`}
              style={c.chu ? { fontFamily: 'var(--font-chu-mau)' } : undefined}
            >
              {c.chu ? (
                <span className="text-7xl font-bold text-slate-800 sm:text-8xl" aria-hidden>{x}</span>
              ) : (
                <HinhVM x={x} className="h-[78%] w-[78%]" />
              )}
            </button>
          );
        })}
      </div>
      <p className="kid-display min-h-[2rem] text-center text-lg font-black text-green-700" aria-live="polite">
        {dung ? <CoChuMau text={c.khen ?? 'Đúng rồi! Giỏi quá!'} /> : sai ? 'Con nghe lại nhé!' : ''}
      </p>
      <ChamTienDo tong={cau.length} hienTai={i} />
    </div>
  );
}
