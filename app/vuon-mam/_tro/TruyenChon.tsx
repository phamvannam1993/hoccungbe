'use client';

// Truyện bé chọn: mỗi trang một câu đọc to + hình. Trang có lựa chọn là chỗ rẽ: bé chạm cách xử lý;
// chọn chưa hay → nghe lời giải thích rồi chọn lại (không trừ điểm). Hết truyện: nhắc bài học → xong.

import { useEffect, useState } from 'react';
import { speakText } from '../../components/edu/utils/speech';
import { truyenTheoMa } from '../../lib/vuonMamTruyen';
import { ChamTienDo, CoChuMau, HinhVM, NutLoa } from './chung';

export function TruyenChon({ truyen, onXong }: { truyen: string; onXong: () => void }) {
  const t = truyenTheoMa(truyen);
  const [i, setI] = useState(0);
  const [daChon, setDaChon] = useState<string | null>(null);
  const [lac, setLac] = useState<{ x: string; lan: number } | null>(null);
  const het = !!t && i >= t.trang.length;
  const loi = !t ? '' : het ? `Bé nhớ nhé: ${t.bai}` : t.trang[i].loi;
  useEffect(() => {
    if (!loi) return;
    const x = setTimeout(() => speakText(loi), 300);
    return () => clearTimeout(x);
  }, [loi]);
  if (!t) return <p className="text-center font-bold text-slate-500">Không tìm thấy truyện.</p>;

  if (het)
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <HinhVM x="/icons/09_huy_chuong.png" className="vm-nay h-28 w-28" />
        <p className="kid-display text-2xl font-black text-slate-800">{t.ten}</p>
        <p className="max-w-md rounded-3xl bg-amber-50 px-4 py-3 text-lg font-bold text-amber-900">{t.bai}</p>
        <button type="button" onClick={onXong} className="kid-display min-h-[56px] rounded-full px-8 text-lg font-black text-white" style={{ background: 'var(--brand-grad)' }}>
          Xong rồi
        </button>
      </div>
    );

  const tr = t.trang[i];
  const dungRoi = !tr.chon || tr.chon.some((c) => c.dung && c.x === daChon);
  const sang = () => {
    setDaChon(null);
    setLac(null);
    setI(i + 1);
  };
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <NutLoa onClick={() => speakText(loi)} />
        <p className="kid-display flex-1 rounded-3xl border-2 border-slate-200 bg-white px-4 py-3 text-xl font-black leading-snug text-slate-800">
          <CoChuMau text={tr.loi} />
        </p>
      </div>
      <div key={i} className="vm-nay flex min-h-[150px] flex-wrap items-center justify-center gap-3 rounded-[28px] bg-gradient-to-b from-sky-50 to-amber-50 p-4">
        {tr.hinh.map((h, k) => (
          <HinhVM key={k} x={h} className="h-28 w-28 sm:h-32 sm:w-32" />
        ))}
      </div>
      {tr.chon && (
        <div className="grid grid-cols-3 gap-3" role="group" aria-label="Bé chọn">
          {tr.chon.map((c) => (
            <button
              key={`${c.x}-${lac?.x === c.x ? lac.lan : 0}`}
              type="button"
              disabled={dungRoi}
              onClick={() => {
                setDaChon(c.x);
                speakText(c.phanHoi);
                if (!c.dung) setLac((s) => ({ x: c.x, lan: (s?.lan ?? 0) + 1 }));
              }}
              className={`flex flex-col items-center gap-1 rounded-[24px] border-4 bg-white p-2 shadow-[0_4px_0_#e2e8f0] ${daChon === c.x ? (c.dung ? 'border-green-400 bg-green-50' : 'vm-lac border-rose-300') : 'border-slate-200'}`}
            >
              <HinhVM x={c.x} className="h-16 w-16" />
              <span className="text-center text-sm font-black text-slate-700">{c.nhan}</span>
            </button>
          ))}
        </div>
      )}
      <button
        type="button"
        onClick={sang}
        disabled={!dungRoi}
        className="kid-display mx-auto min-h-[56px] rounded-full px-8 text-lg font-black text-white disabled:opacity-40"
        style={{ background: 'var(--brand-grad)' }}
      >
        {i + 1 < t.trang.length ? 'Trang tiếp' : 'Hết truyện'}
      </button>
      <ChamTienDo tong={t.trang.length} hienTai={i} />
    </div>
  );
}
