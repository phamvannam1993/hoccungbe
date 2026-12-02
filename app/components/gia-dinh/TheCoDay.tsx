'use client';

import { theCoDay } from '../../lib/coDay';

/** Thẻ gập "Bố mẹ đọc 30 giây: cô dạy thế này" trên trang bài học. */
export default function TheCoDay({ tenBai, mon }: { tenBai: string; mon?: string | null }) {
  const the = theCoDay(tenBai, mon);
  if (!the) return null;
  return (
    <details className="group mb-4 rounded-3xl border border-amber-200 bg-amber-50/80 px-4 py-3 sm:px-6">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-extrabold text-amber-900">
        <span>👩‍🏫 Bố mẹ đọc 30 giây: cô dạy bài này thế nào?</span>
        <span className="text-sm transition group-open:rotate-180" aria-hidden>
          ▾
        </span>
      </summary>
      <div className="mt-3 grid gap-3 text-sm leading-relaxed text-slate-800 sm:grid-cols-3">
        <div className="flex flex-col gap-1">
          <b className="text-amber-900">Cô dạy thế này</b>
          {the.coDay.map((x) => (
            <p key={x}>{x}</p>
          ))}
        </div>
        <div className="flex flex-col gap-1">
          <b className="text-rose-800">Con hay sai</b>
          <ul className="list-disc pl-4">
            {the.haySai.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-1">
          <b className="text-teal-800">Hỏi con thay vì nói đáp án</b>
          <ul className="list-disc pl-4">
            {the.hoiCon.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-2 text-xs text-slate-500">Chủ đề: {the.chuDe}. Theo cách dạy của sách giáo khoa mới (chương trình 2018).</p>
    </details>
  );
}
