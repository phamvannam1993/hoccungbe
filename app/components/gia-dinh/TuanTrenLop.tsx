'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { type Child } from '../../lib/childData';
import { baiCuaTuan, baiTheoLop, CAI_DAT_EVENT, caiDatTrenMay, docCaiDat, suaCaiDat, tuanHoc, type BaiTrenLop, type CaiDat } from '../../lib/giaDinh';

/**
 * "Tuần này trên lớp": bài bố mẹ giao (đứng đầu) + bài Toán/Tiếng Việt đúng tuần của trường,
 * và hai tuần sắp tới. Tuần tính từ lịch năm học, bố mẹ chỉnh lệch trong phần Gia đình.
 * `daLamHomNay` = các lessonId bé đã làm hôm nay → đánh dấu xong.
 */
export default function TuanTrenLop({ child, daLamHomNay }: { child: Child; daLamHomNay: Set<number> }) {
  const [cd, setCd] = useState<CaiDat>(() => caiDatTrenMay(child.id));
  const [bai, setBai] = useState<{ toan: BaiTrenLop[]; tv: BaiTrenLop[] } | null>(null);
  const lop = child.currentLevel || '1';

  useEffect(() => {
    const nap = () => setCd(caiDatTrenMay(child.id));
    void docCaiDat(child.id).then(setCd);
    void baiTheoLop(lop).then(setBai);
    window.addEventListener(CAI_DAT_EVENT, nap);
    return () => window.removeEventListener(CAI_DAT_EVENT, nap);
  }, [child.id, lop]);

  // Bé đã làm bài bố mẹ giao → đánh dấu xong (bố mẹ thấy dấu ✓ trong Gia đình).
  useEffect(() => {
    if (!cd.baiGiao.some((b) => !b.doneAt && daLamHomNay.has(b.lessonId))) return;
    const luc = new Date().toISOString();
    void suaCaiDat(child.id, { baiGiao: cd.baiGiao.map((b) => (!b.doneAt && daLamHomNay.has(b.lessonId) ? { ...b, doneAt: luc } : b)) })
      .then(setCd)
      .catch(() => undefined);
  }, [cd.baiGiao, daLamHomNay, child.id]);

  const tuan = tuanHoc(new Date(), cd.lechTuan);
  const toan = bai && baiCuaTuan(bai.toan, tuan);
  const tv = bai && baiCuaTuan(bai.tv, tuan);
  const giao = cd.baiGiao.filter((b) => !b.doneAt);
  const viec = [
    ...giao.map((b) => ({ id: b.lessonId, ten: b.title, phu: 'Bố mẹ giao', href: b.href ?? `/lessons/${b.lessonId}` })),
    ...(toan && !giao.some((b) => b.lessonId === toan.id) ? [{ id: toan.id, ten: `Toán · ${toan.title}`, phu: `Ôn bài cô dạy tuần ${tuan}`, href: toan.href }] : []),
    ...(tv && !giao.some((b) => b.lessonId === tv.id) ? [{ id: tv.id, ten: `Tiếng Việt · ${tv.title}`, phu: `Bài tuần ${tuan}`, href: tv.href }] : []),
  ];
  const sapToi = bai
    ? [1, 2].map((d) => ({ tuan: tuan + d, ten: baiCuaTuan(bai.toan, tuan + d)?.title ?? baiCuaTuan(bai.tv, tuan + d)?.title })).filter((x) => x.ten && x.tuan <= 35)
    : [];
  const tieuDe = [toan?.title, tv?.title].filter(Boolean).join(' · ');

  if (!bai || (!viec.length && !tieuDe)) return null;

  return (
    <section className="mt-3 flex flex-col gap-3 rounded-[22px] bg-white p-4 shadow-sm ring-1 ring-teal-100 sm:mt-4 sm:p-5" aria-labelledby="tuan-tren-lop">
      <div className="flex flex-col gap-1.5 rounded-[18px] bg-teal-700 p-4 text-white">
        <span className="text-xs font-bold uppercase tracking-wider opacity-90">Tuần {tuan} trên lớp</span>
        <h2 id="tuan-tren-lop" className="kid-display text-xl font-black leading-snug">
          {tieuDe ? `Tuần này con học: ${tieuDe}` : 'Bài bố mẹ giao hôm nay'}
        </h2>
        <p className="text-xs opacity-90">
          Bé Hay Học tự chuyển theo tuần của trường.{' '}
          <Link href="/gia-dinh" className="font-bold underline">
            Bố mẹ chỉnh
          </Link>{' '}
          nếu lớp học nhanh hoặc chậm hơn.
        </p>
      </div>
      <ul className="flex flex-col gap-2">
        {viec.map((v) => {
          const xong = daLamHomNay.has(v.id);
          return (
            <li key={`${v.id}-${v.phu}`}>
              <Link href={v.href} className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 ${xong ? 'border-teal-100' : 'border-2 border-teal-700'}`}>
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${xong ? 'bg-green-700 text-white' : 'border-2 border-teal-700'}`} aria-hidden>
                  {xong && '✓'}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="font-extrabold text-slate-900">{v.ten}</span>
                  <span className="text-xs text-slate-500">{xong ? 'Đã học hôm nay' : v.phu}</span>
                </span>
                {!xong && <span className="rounded-xl bg-teal-700 px-3 py-1.5 text-sm font-extrabold text-white">Học</span>}
              </Link>
            </li>
          );
        })}
      </ul>
      {(toan || tv) && (
        <Link
          href={`/trieu-phu-nhi?lop=${lop}&bai=${[toan?.id, tv?.id].filter(Boolean).join(',')}`}
          className="flex items-center justify-between gap-3 rounded-2xl bg-amber-50 px-4 py-3 font-extrabold text-amber-900 ring-1 ring-amber-200"
        >
          <span>🏆 Chơi Triệu phú nhí với bài tuần này</span>
          <span aria-hidden>→</span>
        </Link>
      )}
      {sapToi.length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          {sapToi.map((s) => (
            <div key={s.tuan} className="flex flex-col gap-0.5 rounded-2xl border border-slate-200 p-3">
              <span className="text-xs font-bold text-slate-500">TUẦN {s.tuan}</span>
              <span className="text-sm font-bold text-slate-800">{s.ten}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
