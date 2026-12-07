'use client';

// Lời mời phụ huynh vào nhóm Zalo ngay trong app (email mời 07/12/2026 phần lớn không được mở).
//   kieu="the":    thẻ trên trang của bố mẹ (Học hôm nay, Gia đình, Góc bố mẹ Vườn Mầm). ✕ → ẩn 7 ngày, tối đa 3 lần.
//   kieu="ket-qua": một dòng ở màn kết quả sau khi bé nộp đề — lúc bố mẹ ngồi cạnh xem điểm.
// Bấm "Vào nhóm" ở bất kỳ chỗ nào → không mời nữa ở mọi chỗ. Lưu ở máy (localStorage). Báo GA: xem / bấm theo `spot`.
// Zalo không cho biết ai đã vào nhóm thật — chỉ đếm được lượt bấm.

import { useEffect, useRef, useState } from 'react';
import { CONTACT } from '../lib/contact';
import { trackZaloClick, trackZaloView } from '../lib/analytics';

const KHOA = 'bhh_moi_nhom_zalo_v1';
const AN_NGAY = 7;
const TOI_DA_AN = 3;
type TrangThai = { daBam?: number; anDen?: number; soLanAn?: number };

const doc = (): TrangThai => {
  try {
    return JSON.parse(localStorage.getItem(KHOA) || '{}') as TrangThai;
  } catch {
    return {};
  }
};
const ghi = (t: TrangThai) => {
  try {
    localStorage.setItem(KHOA, JSON.stringify(t));
  } catch {
    /* chế độ riêng tư: bỏ qua */
  }
};

export default function MoiNhomZalo({ kieu, spot, className = '' }: { kieu: 'the' | 'ket-qua'; spot: string; className?: string }) {
  const [hien, setHien] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    queueMicrotask(() => {
      const t = doc();
      if (t.daBam) return;
      if (kieu === 'the' && ((t.anDen ?? 0) > Date.now() || (t.soLanAn ?? 0) >= TOI_DA_AN)) return;
      setHien(true);
    });
  }, [kieu]);

  useEffect(() => {
    const el = ref.current;
    if (!hien || !el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((e) => {
      if (e.some((x) => x.isIntersecting)) {
        trackZaloView(spot);
        io.disconnect();
      }
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [hien, spot]);

  if (!hien) return null;

  const vao = () => {
    trackZaloClick(spot);
    ghi({ ...doc(), daBam: Date.now() });
    // Để lời mời còn trên màn tới khi bố mẹ quay lại từ Zalo thì hơi thừa — ẩn luôn.
    setTimeout(() => setHien(false), 300);
  };
  const an = () => {
    const t = doc();
    ghi({ ...t, anDen: Date.now() + AN_NGAY * 86_400_000, soLanAn: (t.soLanAn ?? 0) + 1 });
    setHien(false);
  };
  const nut = (
    <a
      href={CONTACT.zaloGroup}
      target="_blank"
      rel="noopener noreferrer"
      onClick={vao}
      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#0068ff] px-5 text-sm font-black text-white shadow-sm hover:bg-[#0057d6]"
    >
      <span className="grid h-6 w-6 place-items-center rounded-md bg-white text-[9px] font-black text-[#0068ff]" aria-hidden>Zalo</span>
      Vào nhóm
    </a>
  );

  if (kieu === 'ket-qua')
    return (
      <div ref={ref} className={`flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-blue-50 px-3 py-2 text-left ${className}`}>
        <p className="min-w-0 flex-1 text-sm font-semibold text-blue-900">
          <b>Bố mẹ ơi!</b> Nhóm Zalo phụ huynh Bé Hay Học báo đề thi, phiếu in mới mỗi tuần — vào nhóm để không bỏ lỡ.
        </p>
        {nut}
      </div>
    );

  return (
    <div ref={ref} className={`relative flex flex-wrap items-center gap-3 rounded-[22px] bg-white p-4 shadow-sm ring-2 ring-[#0068ff]/30 ${className}`}>
      <span className="grid h-12 w-12 flex-none place-items-center rounded-2xl bg-[#0068ff] text-xs font-black text-white" aria-hidden>Zalo</span>
      <span className="min-w-0 flex-1">
        <span className="block font-black text-slate-900">Nhóm Zalo phụ huynh Bé Hay Học</span>
        <span className="text-sm text-slate-500">Đề thi, phiếu in mới báo trong nhóm trước. Hỏi gì có đội Bé Hay Học trả lời.</span>
      </span>
      {nut}
      <button type="button" onClick={an} aria-label="Ẩn lời mời 7 ngày" title="Ẩn 7 ngày" className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600">
        ✕
      </button>
    </div>
  );
}
