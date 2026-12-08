'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { isGuest } from '../../lib/childData';
import { xemTienBo, type TienBo } from '../../lib/giaDinh';

const TEN_MON: Record<string, string> = { math: 'Toán', language: 'Tiếng Việt', english: 'Tiếng Anh', other: 'Khác' };

function Thanh({ nhan, gt, mau }: { nhan: string; gt: number | null; mau: string }) {
  return (
    <div className="grid grid-cols-[70px_minmax(0,1fr)_44px] items-center gap-2 text-xs">
      <span className="text-slate-500">{nhan}</span>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-2.5 rounded-full ${mau}`} style={{ width: `${gt ?? 0}%` }} />
      </div>
      <span className="text-right font-bold tabular-nums">{gt === null ? '—' : `${gt}%`}</span>
    </div>
  );
}

/**
 * Tiến bộ của CHÍNH con: 30 ngày gần nhất so với 30 ngày trước — không bảng xếp hạng, không so với bạn.
 * Phụ huynh lo "con học có tiến bộ không" mà điểm 100 liên tục (68% lượt) không nói lên điều gì.
 */
export default function TienBoCuaCon({ childId, ten }: { childId: number; ten: string }) {
  const [tb, setTb] = useState<TienBo | null>(null);
  // Khối này chỉ hiện sau cổng bố mẹ (đã ở trình duyệt) nên đọc localStorage ngay được.
  const [khach] = useState(() => typeof window !== 'undefined' && isGuest());

  useEffect(() => {
    if (khach) return;
    void xemTienBo(childId).then(setTb).catch(() => setTb(null));
  }, [childId, khach]);

  return (
    <section className="flex flex-col gap-3 rounded-[18px] border border-slate-200 bg-white p-4" aria-labelledby="gd-tien-bo">
      <div className="flex items-baseline justify-between gap-2">
        <h2 id="gd-tien-bo" className="text-[15px] font-extrabold">
          {ten} tiến bộ thế nào
        </h2>
        <span className="text-xs text-slate-500">30 ngày này so với 30 ngày trước</span>
      </div>
      {khach && <p className="text-sm text-slate-500">Đăng nhập để xem tiến bộ theo tháng.</p>}
      {!khach && !tb && <p className="text-sm text-slate-500">Đang tính…</p>}
      {tb && !tb.mon.length && <p className="text-sm text-slate-500">Chưa đủ bài để so. Con học thêm vài ngày nhé.</p>}
      {tb?.mon.map((m) => {
        const len = m.nay.dungPct !== null && m.truoc.dungPct !== null ? m.nay.dungPct - m.truoc.dungPct : null;
        return (
          <div key={m.mon} className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-extrabold">{TEN_MON[m.mon] ?? m.mon}</span>
              <span className="text-xs text-slate-500">
                {m.nay.bai} bài ({m.nay.kho} bài mức khó) · tháng trước {m.truoc.bai} bài ({m.truoc.kho} khó)
              </span>
            </div>
            <Thanh nhan="Tháng trước" gt={m.truoc.dungPct} mau="bg-slate-400" />
            <Thanh nhan="Tháng này" gt={m.nay.dungPct} mau="bg-violet-600" />
            {len !== null && Math.abs(len) >= 3 && (
              <span className={`text-xs font-bold ${len > 0 ? 'text-green-700' : 'text-amber-700'}`}>
                {len > 0 ? `Đúng nhiều hơn ${len} điểm %` : `Đúng ít hơn ${-len} điểm % — có thể do con đang làm bài khó hơn`}
              </span>
            )}
          </div>
        );
      })}
      {tb && tb.baiTienBo.length > 0 && (
        <div className="flex flex-col gap-1">
          <span className="text-sm font-extrabold">Bài con làm lại và giỏi lên</span>
          <ul className="flex flex-col gap-1 text-sm">
            {tb.baiTienBo.map((b) => (
              <li key={b.ten} className="flex justify-between gap-2">
                <span className="min-w-0 truncate">{b.ten}</span>
                <span className="shrink-0 font-bold tabular-nums text-green-700">
                  {b.dau} → {b.tot} điểm
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {tb && (
        <p className="text-sm text-slate-700">
          <b>Tập trung:</b>{' '}
          {tb.tapTrung.phutNay === null ? (
            <>
              chưa có phiên nào. <Link href="/tap-trung" className="font-bold text-teal-700 underline">Thử phiên tập trung 10 phút</Link>
            </>
          ) : (
            `trung bình ${tb.tapTrung.phutNay} phút mỗi phiên, rời màn hình ${tb.tapTrung.roiNay} lần${tb.tapTrung.phutTruoc !== null ? ` (trước: ${tb.tapTrung.phutTruoc} phút, ${tb.tapTrung.roiTruoc} lần)` : ''}.`
          )}
        </p>
      )}
    </section>
  );
}
