'use client';

// Bé nói tên hình: hiện một hình, bé bấm micro và nói tên. Nhận giọng nói bằng chức năng sẵn có của trình duyệt (useNoi).
// Trình duyệt không nghe được, hoặc nghe 2 lần chưa khớp → hiện nút cho bố mẹ xác nhận "Bé nói đúng rồi".

import { useEffect, useState } from 'react';
import { speakText } from '../../components/edu/utils/speech';
import { useNoi } from '../../lib/useNoi';
import { VAT } from '../../lib/vuonMamKho';
import { ChamTienDo, HinhVM, NutLoa } from './chung';

const LOAI_TU = /^(con|cái|chiếc|quả|trái|củ|bông|cây|ông|bà|cô|chú|bác|đôi|tờ|bức|ngôi|cuốn|quyển)\s+/u;
const sach = (s: string) => s.normalize('NFC').toLowerCase().replace(/[.,!?;:"“”]/g, '').replace(/\s+/g, ' ').trim();
/** Bé nói "mèo" hay "con mèo" đều được: so phần lõi (bỏ loại từ đầu). */
export const khopTen = (noi: string, ten: string) => {
  const n = sach(noi);
  const loi = sach(ten).replace(LOAI_TU, '');
  return n.includes(loi) || n.includes(sach(ten));
};

export function BeNoi({ hinh, onXong }: { hinh: string[]; onXong: () => void }) {
  const [i, setI] = useState(0);
  const [lan, setLan] = useState(0);
  const [dung, setDung] = useState(false);
  const { coHoTro, dangNghe, chu, tamThoi, loi, batDau, dung: dungNghe } = useNoi('vi-VN');
  const x = hinh[i];
  const ten = VAT[x]?.ten ?? '';
  const hoi = 'Đây là gì? Bé nói to lên nhé!';
  useEffect(() => {
    const t = setTimeout(() => speakText(hoi), 250);
    return () => clearTimeout(t);
  }, [i]);

  const qua = () => {
    setDung(true);
    speakText(`Đúng rồi! ${ten.charAt(0).toUpperCase()}${ten.slice(1)}.`);
    setTimeout(() => {
      setDung(false);
      setLan(0);
      if (i + 1 < hinh.length) setI(i + 1);
      else onXong();
    }, 1900);
  };

  // Nghe xong một lần (chu đã chốt) → chấm
  useEffect(() => {
    if (dangNghe || !chu || dung) return;
    const t = setTimeout(() => {
      if (khopTen(chu, ten)) qua();
      else {
        setLan((n) => n + 1);
        speakText(`Hổ Con nghe là "${chu}". Bé nói lại nhé!`);
      }
    }, 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- chỉ chấm khi có câu nói mới
  }, [chu, dangNghe]);

  const choBoMe = !coHoTro || lan >= 2 || !!loi;
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex w-full items-center gap-3">
        <NutLoa onClick={() => speakText(hoi)} />
        <p className="kid-display flex-1 rounded-3xl border-2 border-slate-200 bg-white px-4 py-3 text-xl font-black text-slate-800">Bé nói tên hình</p>
      </div>
      <div className={`grid h-48 w-48 place-items-center rounded-[32px] bg-white shadow-[0_6px_0_#e2e8f0] ${dung ? 'vm-nay ring-4 ring-green-400' : ''}`}>
        <HinhVM x={x} className="h-40 w-40" alt={dung ? ten : 'Hình cần nói tên'} />
      </div>
      <p className="min-h-[2rem] text-center text-xl font-black text-slate-700" aria-live="polite">
        {dung ? ten : tamThoi || chu || (dangNghe ? 'Hổ Con đang nghe…' : '')}
      </p>
      {coHoTro && (
        <button
          type="button"
          onClick={() => (dangNghe ? dungNghe() : batDau())}
          disabled={dung}
          aria-label={dangNghe ? 'Dừng nghe' : 'Bấm rồi nói'}
          className={`grid h-24 w-24 place-items-center rounded-full text-4xl text-white shadow-[0_6px_0_#be185d55] ${dangNghe ? 'animate-pulse bg-rose-500' : ''}`}
          style={dangNghe ? undefined : { background: 'var(--brand-grad)' }}
        >
          <span aria-hidden>🎤</span>
        </button>
      )}
      {loi && <p className="text-center text-sm font-bold text-rose-600">{loi}</p>}
      {choBoMe && !dung && (
        <div className="flex flex-col items-center gap-2 rounded-3xl bg-amber-50 p-3 text-center">
          <p className="text-sm font-bold text-amber-800">{coHoTro ? 'Bố mẹ nghe bé nói nhé:' : 'Máy này chưa nghe được giọng nói. Bố mẹ nghe bé nói rồi bấm:'}</p>
          <div className="flex flex-wrap justify-center gap-2">
            <button type="button" onClick={qua} className="min-h-[48px] rounded-full bg-green-500 px-5 font-black text-white">Bé nói đúng rồi</button>
            <button type="button" onClick={() => speakText(`Đây là ${ten}. Bé nói theo nhé: ${ten}.`)} className="min-h-[48px] rounded-full border-2 border-amber-300 bg-white px-5 font-black text-amber-800">Nghe gợi ý</button>
          </div>
        </div>
      )}
      <ChamTienDo tong={hinh.length} hienTai={i} />
    </div>
  );
}
