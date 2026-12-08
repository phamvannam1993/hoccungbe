'use client';

// Dạng bài "Nghe & chạm": câu hỏi tự đọc to, bé chạm 1 trong 3 hình. Chạm sai: hình lắc nhẹ, đọc lại câu hỏi —
// không trừ sao, không đếm lỗi (nguyên tắc Vườn Mầm). Đủ các câu thì gọi onXong.
// Thêm (đợt 2): dãy hình quy luật (`day`), hình bóng (`hinhHoi.bong`), đọc từ tiếng Anh trước (`noiEn`),
// chế độ hai người (`haiNguoi`): bé và bố mẹ thay lượt trả lời.

import { useEffect, useState } from 'react';
import { speakSequence, speakText } from '../../components/edu/utils/speech';
import { tenLuaChon, type CauNghe } from '../../lib/vuonMam';
import { ChamTienDo, CoChuMau, HinhVM, NutLoa } from './chung';

export function NgheCham({ cau, onXong, haiNguoi = false }: { cau: CauNghe[]; onXong: () => void; haiNguoi?: boolean }) {
  const [i, setI] = useState(0);
  const [dung, setDung] = useState<string | null>(null);
  const [sai, setSai] = useState<{ chon: string; lan: number } | null>(null);
  const c = cau[i];

  const luot = haiNguoi ? (i % 2 === 0 ? 'Lượt của bé' : 'Lượt của bố mẹ') : '';
  const docHoi = () =>
    c.noiEn
      ? speakSequence([{ text: c.noiEn, lang: 'en' }, { text: c.noiEn, lang: 'en', speed: 0.7 }, { text: c.hoi.replace(/"[^"]*"/, '').trim(), lang: 'vi' }])
      : speakText(luot ? `${luot}. ${c.hoi}` : c.hoi);
  useEffect(() => {
    const t = setTimeout(docHoi, 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- đọc lại khi sang câu mới
  }, [c]);

  const chon = (x: string) => {
    if (dung) return;
    if (x === c.dung) {
      setDung(x);
      if (c.noiEn) speakSequence([{ text: c.noiEn, lang: 'en' }, { text: c.khen ?? 'Đúng rồi!', lang: 'vi' }]);
      else speakText(c.khen ?? 'Đúng rồi! Giỏi quá!');
      setTimeout(() => {
        if (i + 1 < cau.length) {
          setDung(null);
          setSai(null);
          setI(i + 1);
        } else onXong();
      }, 1900);
    } else {
      setSai((s) => ({ chon: x, lan: (s?.lan ?? 0) + 1 }));
      if (c.noiEn) speakSequence([{ text: 'Chưa đúng rồi. Nghe lại nhé.', lang: 'vi' }, { text: c.noiEn, lang: 'en', speed: 0.7 }]);
      else speakText(haiNguoi && i % 2 === 1 ? 'Bố mẹ trả lời chưa đúng rồi! Bé giúp bố mẹ chọn lại nhé.' : `Chưa đúng rồi. Con nghe lại nhé: ${c.hoi}`);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {haiNguoi && (
        <p className={`kid-display self-center rounded-full px-5 py-2 text-lg font-black text-white ${i % 2 === 0 ? 'bg-pink-500' : 'bg-violet-600'}`} aria-live="polite">
          {luot}
        </p>
      )}
      <div className="flex items-center gap-3">
        <NutLoa onClick={docHoi} />
        <p className="kid-display rounded-3xl border-2 border-slate-200 bg-white px-4 py-3 text-xl font-black text-slate-800 sm:text-2xl"><CoChuMau text={c.hoi} /></p>
      </div>
      {c.hinhHoi && (
        <div className="flex flex-wrap justify-center gap-2 rounded-[28px] bg-white/70 p-3" aria-label={c.hinhHoi.bong ? 'Một cái bóng' : c.hinhHoi.so > 1 ? `${c.hinhHoi.so} hình` : 'Hình câu hỏi'}>
          {Array.from({ length: c.hinhHoi.so }, (_, k) => (
            <span key={k} className={c.hinhHoi!.bong && !dung ? 'vm-bong' : ''}>
              <HinhVM x={c.hinhHoi!.x} className={c.hinhHoi!.so > 1 ? 'h-14 w-14 sm:h-16 sm:w-16' : c.hinhHoi!.bong ? 'h-36 w-36' : 'h-28 w-28'} />
            </span>
          ))}
        </div>
      )}
      {c.day && (
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-[28px] bg-white/70 p-3" aria-label="Dãy hình theo quy luật">
          {c.day.map((x, k) =>
            x === '?' ? (
              <span key={k} className="kid-display grid h-14 w-14 place-items-center rounded-2xl border-4 border-dashed border-pink-400 bg-pink-50 text-3xl font-black text-pink-600 sm:h-16 sm:w-16">
                {dung ? <HinhVM x={dung} className="h-11 w-11" /> : '?'}
              </span>
            ) : (
              <span key={k} className="grid h-14 w-14 place-items-center rounded-2xl bg-white sm:h-16 sm:w-16"><HinhVM x={x} className="h-11 w-11 sm:h-12 sm:w-12" /></span>
            ),
          )}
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
