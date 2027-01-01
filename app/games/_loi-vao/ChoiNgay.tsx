// Khối "Chơi để luyện" đặt dưới trang bài học / trang bài tập: dẫn thẳng vào từng màn trò chơi (?man=…).
// Component server, không JS. Bài nào hợp với màn nào thì xem ./theoBai.ts.
import Link from 'next/link';
import type { ReactNode } from 'react';
import { TRO, type MaTro, type MucChoi } from './theoBai';

export default function ChoiNgay({ muc, tieuDe }: { muc: MucChoi[]; tieuDe?: string }) {
  const nhom = muc
    .map(({ tro, man }) => {
      const t = TRO[tro as MaTro];
      const ds = t.man.filter((m) => man.includes(m.ma));
      return ds.length ? { tro, t, ds } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);
  if (!nhom.length) return null;
  const ten = tieuDe ?? (nhom.length === 1 ? `Chơi để luyện: ${nhom[0].t.ten}` : 'Chơi để luyện bài này');

  return (
    <section className="mx-auto w-full max-w-3xl px-4 pb-6">
      {nhom.map(({ tro, t }) => ('defs' in t ? <span key={tro}>{t.defs()}</span> : null))}
      <div className="rounded-3xl border-4 border-sky-200 bg-gradient-to-b from-sky-50 to-amber-50 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/khao_sat/15_tiger_mascot.webp" alt="" width={44} height={44} className="h-11 w-11 object-contain" />
          <div className="min-w-0 flex-1">
            <h2 className="kid-display text-lg font-black text-sky-900">{ten}</h2>
            <p className="text-sm font-semibold text-slate-600">Mỗi màn 5 câu, Hổ con đọc đề và nhắc cách làm. Học xong bài thì chơi luôn nhé!</p>
          </div>
        </div>
        {nhom.map(({ tro, t, ds }) => (
          <div key={tro} className="mt-3">
            {nhom.length > 1 ? <h3 className="mb-2 text-sm font-black text-sky-800">{t.ten}</h3> : null}
            <ul className={`grid gap-3 ${ds.length > 2 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2'}`}>
              {ds.map((m) => (
                <li key={m.ma}>
                  <Link
                    href={`${t.duongDan}?man=${m.ma}`}
                    className="flex h-full flex-col items-center gap-1 rounded-2xl border-4 bg-white px-2 pb-3 pt-2 text-center transition hover:-translate-y-0.5"
                    style={{ borderColor: m.mau, boxShadow: `0 4px 0 ${m.mau}` }}
                  >
                    <span className="self-start rounded-full px-2 text-[11px] font-black text-white" style={{ background: m.mau }}>{m.bai}</span>
                    <span className="grid h-16 w-16 place-items-center overflow-hidden [&>svg]:max-h-16 [&>svg]:max-w-16">{t.bieuTuong(m.ma) as ReactNode}</span>
                    <b className="text-base text-slate-900">{m.ten}</b>
                    <small className="text-xs font-bold text-slate-500">{m.moTa}</small>
                  </Link>
                </li>
              ))}
            </ul>
            {ds.length < t.man.length ? (
              <Link href={t.duongDan} className="mt-2 inline-block text-sm font-black text-sky-700 hover:underline">Xem cả {t.man.length} màn →</Link>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
