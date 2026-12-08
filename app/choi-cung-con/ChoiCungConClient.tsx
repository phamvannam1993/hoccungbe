'use client';

import { useEffect, useState } from 'react';
import { speakEnglishSlow, speakText, unlockAudio } from '../components/edu/utils/speech';
import { chonTroChoi, monTuSubject, TEN_MON, TRO_CHOI, type TroChoi } from '../lib/choiCungCon';
import { childMastery, getCurrentChildId, listChildren, type Child } from '../lib/childData';
import { ghiChoi, lichSuChoi, ngayHomNay, type KetQuaChoi } from '../lib/giaDinh';

const KET_QUA: { v: KetQuaChoi; nhan: string; cls: string }[] = [
  { v: 1, nhan: 'Con làm tốt', cls: 'border-green-200 bg-green-50 text-green-700' },
  { v: 2, nhan: 'Hơi khó', cls: 'border-amber-200 bg-amber-50 text-amber-800' },
  { v: 3, nhan: 'Chưa chơi', cls: 'border-slate-200 bg-slate-100 text-slate-600' },
];

export default function ChoiCungConClient() {
  const [tro, setTro] = useState<TroChoi>(TRO_CHOI[0]);
  const [be, setBe] = useState<Child | null>(null);
  const [lyDo, setLyDo] = useState('');
  const [daChon, setDaChon] = useState<KetQuaChoi | null>(null);
  const [tin, setTin] = useState('');

  useEffect(() => {
    const id = getCurrentChildId();
    void (async () => {
      const [ds, ls, mastery] = await Promise.all([
        id ? listChildren().catch(() => []) : Promise.resolve([]),
        id ? lichSuChoi(id).catch(() => []) : Promise.resolve([]),
        id ? childMastery(id).catch(() => []) : Promise.resolve([]),
      ]);
      const c = ds.find((k) => k.id === id) ?? null;
      setBe(c);
      const coLam = mastery.filter((m) => m.totalCount > 0).sort((a, b) => Number(a.masteryPercent) - Number(b.masteryPercent));
      const yeu = coLam[0];
      const monYeu = monTuSubject(yeu?.subject);
      const t = chonTroChoi({ monYeu, lop: Number(c?.currentLevel) || undefined, lichSu: ls });
      setTro(t);
      const ten = c?.nickname || c?.fullName || 'con';
      setLyDo(
        yeu
          ? `Tuần này ${ten} còn nhầm ở "${yeu.skill?.name ?? TEN_MON[t.mon]}" (đúng ${Math.round(Number(yeu.masteryPercent))}%). ${t.viSao}`
          : t.viSao,
      );
      const homNay = ls.find((x) => x.ma === t.ma && x.ngay === ngayHomNay());
      if (homNay) setDaChon(homNay.diem as KetQuaChoi);
    })();
  }, []);

  const nghe = (text: string, lang: 'en' | 'vi') => {
    unlockAudio();
    if (lang === 'en') speakEnglishSlow(text);
    else speakText(text, { lang: 'vi-VN' });
  };

  const traLoi = async (v: KetQuaChoi) => {
    setDaChon(v);
    const id = getCurrentChildId();
    if (!id) {
      setTin('Tạo hồ sơ bé để con nhận sao "cùng bố mẹ" nhé.');
      return;
    }
    try {
      const sao = await ghiChoi(id, tro.ma, v);
      setTin(sao ? `Con được +${sao} sao "cùng bố mẹ"! Tối mai app chọn trò theo câu trả lời này.` : 'Đã ghi lại. Tối mai app chọn trò theo câu trả lời này.');
    } catch (e) {
      setTin(e instanceof Error ? e.message : 'Chưa ghi được, thử lại nhé');
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-5">
      <header className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wider text-orange-700">Dành cho bố mẹ</span>
        <h1 className="kid-display text-3xl font-black leading-tight text-slate-900">5 phút chơi cùng {be?.nickname || be?.fullName || 'con'} tối nay</h1>
        <p className="text-sm text-slate-600">Không cần giỏi {TEN_MON[tro.mon]}. Đọc kịch bản, làm theo là được.</p>
      </header>

      <section className="overflow-hidden rounded-[20px] border border-orange-200 bg-white">
        <div className="flex items-center justify-between gap-2 bg-orange-50 px-4 py-3">
          <h2 className="kid-display text-xl font-black text-orange-700">Trò &quot;{tro.ten}&quot;</h2>
          <span className="shrink-0 text-sm font-extrabold text-orange-700">{tro.phut} phút</span>
        </div>
        <ol className="flex flex-col gap-3 px-4 py-4 text-[15px] leading-relaxed">
          {tro.buoc.map((b, i) => (
            <li key={i} className="flex flex-col gap-2">
              <span className="flex gap-2.5">
                <span className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full bg-orange-700 text-sm font-extrabold text-white" aria-hidden>
                  {i + 1}
                </span>
                <span>{b.text}</span>
              </span>
              {b.nghe && (
                <button
                  type="button"
                  onClick={() => nghe(b.nghe!.text, b.nghe!.lang)}
                  className="ml-9 flex min-h-10 items-center gap-1.5 self-start rounded-xl border border-violet-400 bg-violet-50 px-3.5 text-sm font-extrabold text-violet-700"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M11 5L6 9H3v6h3l5 4V5z" />
                    <path d="M16 9a4 4 0 010 6" />
                  </svg>
                  Nghe cách đọc câu này
                </button>
              )}
            </li>
          ))}
          <li className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-sm">
            <b>Nếu con quên:</b> {tro.neuQuen}
          </li>
        </ol>
      </section>

      <section className="flex flex-col gap-1.5">
        <h2 className="text-[15px] font-extrabold">Vì sao trò này?</h2>
        <p className="text-sm leading-relaxed text-slate-600">{lyDo || tro.viSao}</p>
      </section>

      <section className="flex flex-col gap-2.5" aria-labelledby="ccc-hoi">
        <h2 id="ccc-hoi" className="text-center text-sm font-bold text-slate-600">
          Chơi xong, con thấy thế nào?
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {KET_QUA.map((k) => (
            <button
              key={k.v}
              type="button"
              aria-pressed={daChon === k.v}
              onClick={() => void traLoi(k.v)}
              className={`min-h-12 rounded-2xl border text-sm font-extrabold ${k.cls} ${daChon === k.v ? 'ring-2 ring-slate-900' : ''}`}
            >
              {k.nhan}
            </button>
          ))}
        </div>
        <p role="status" className="text-center text-sm text-slate-500">
          {tin || 'Con được +5 sao "cùng bố mẹ" và app chọn trò tối mai theo câu trả lời này.'}
        </p>
      </section>

      <details className="rounded-2xl border border-slate-200 bg-white p-4">
        <summary className="cursor-pointer font-bold text-slate-700">Chọn trò khác</summary>
        <ul className="mt-3 flex flex-col gap-1.5">
          {TRO_CHOI.map((t) => (
            <li key={t.ma}>
              <button type="button" onClick={() => { setTro(t); setDaChon(null); setTin(''); setLyDo(t.viSao); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-left text-sm font-bold text-orange-800 underline">
                {TEN_MON[t.mon]} · {t.ten}
              </button>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
